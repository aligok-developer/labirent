import asyncio, subprocess, time, os, sys, tempfile, socket, statistics
from playwright.async_api import async_playwright

"""Online doğrudan bağlantı (WebRTC DataChannel) testi — Faz L1.
Relay uzak bir sunucuyu taklit eder (her ileti DELAY_MS=150 ms gecikir; gidiş-dönüş ≈ 300 ms).
1) İki tarayıcı profili odaya girer, ağ göstergesi "⚡ doğrudan" olur.
2) Ev sahibinin hamlesi misafirde ne kadar sürede görünür: doğrudan yol ile relay yolu karşılaştırılır.
3) Doğrudan bağlantı zorla kapatılır: oyun relay'e düşer, hamleler akmaya devam eder (veri kaybı yok).
4) RTC'si kapalı istemci (eski tarayıcı) relay ile oynamaya devam eder.
Çıktı: ONLINEP2P OK ... / ONLINEP2P FAIL ..."""
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
def _free():
    s = socket.socket(); s.bind(("127.0.0.1", 0)); p = s.getsockname()[1]; s.close(); return p
RP, WP = _free(), _free()
D = tempfile.mkdtemp(prefix="klp2p_")
_html = open(os.path.join(ROOT, "dist", "_kl_test.html"), encoding="utf-8").read()
_html = _html.replace("wss://labirent-relay.betteraligok.workers.dev", "ws://127.0.0.1:%d" % RP).replace("https://labirent-relay.betteraligok.workers.dev/healthz", "http://127.0.0.1:%d/healthz" % RP).replace("wss://labirent-eu.onrender.com", "ws://127.0.0.1:%d" % RP).replace("https://labirent-eu.onrender.com/healthz", "http://127.0.0.1:%d/healthz" % RP).replace("wss://labirent.onrender.com", "ws://127.0.0.1:%d" % RP).replace("https://labirent.onrender.com/healthz", "http://127.0.0.1:%d/healthz" % RP)
open(os.path.join(D, "index.html"), "w", encoding="utf-8").write(_html)
# Bütün RTCPeerConnection'ları yakala (zorla kapatma adımı için); yerel testte STUN gerekmez
INIT = """(()=>{ const P=window.RTCPeerConnection; if(!P) return; window.__pcs=[];
window.RTCPeerConnection=function(cfg){ const pc=new P({iceServers:[]}); window.__pcs.push(pc); return pc; };
window.RTCPeerConnection.prototype=P.prototype; })();"""
NORTC = "window.__klNoRtc=true;"
PPOS = "()=>{const gg=__kl.game,i=1-gg.online.myIdx,hh=(i===gg.ctx?gg.player:gg.heroes[i]);return hh.x+','+hh.y}"
POS = "()=>{const gg=__kl.game,i=gg.online.myIdx,hh=(i===gg.ctx?gg.player:gg.heroes[i]);return hh.x+','+hh.y}"

async def chip(pg):
    return await pg.evaluate("()=>{const c=document.getElementById('netChip'); return c? (c.hidden?'(hidden)':c.innerText.replace(/\\s+/g,' ')):'(none)'}")

async def prep(pg):
    await pg.goto("http://127.0.0.1:%d/index.html" % WP); await pg.wait_for_timeout(800)
    await pg.evaluate("()=>{document.querySelectorAll('.overlay').forEach(o=>o.hidden=true);}")
    await pg.evaluate("()=>document.getElementById('pickDuo').click()")
    await pg.wait_for_timeout(500)

async def connect(h, g):
    await prep(h); await prep(g)
    await h.evaluate("()=>document.getElementById('coopHost').click()")
    await h.wait_for_function("()=>document.querySelector('.coop-code')", timeout=15000)
    code = await h.evaluate("()=>document.querySelector('.coop-code').textContent")
    await g.fill("#coopCode", code); await g.click("#coopJoin")
    await h.wait_for_function("()=>/Bağlandınız/.test(document.querySelector('#coopOnlineArea').innerText)", timeout=20000)
    await h.evaluate("()=>document.querySelector('.coop-continue').click()")
    await g.wait_for_function("()=>window.__kl&&__kl.game&&__kl.game.online&&__kl.game.online.role==='guest'", timeout=15000)
    await h.wait_for_timeout(900)
    for pg in (h, g): await pg.evaluate("()=>document.querySelectorAll('.overlay').forEach(o=>o.hidden=true)")

async def lag(h, g, n=8):
    """Ev sahibi bir adım atar; misafirin ekranında ev sahibi kahramanı yer değiştirene kadar geçen süre."""
    out = []
    keys = ["ArrowRight", "ArrowDown", "ArrowLeft", "ArrowUp"]
    for i in range(n * 3):
        if len(out) >= n: break
        before_h = await h.evaluate(POS)
        before_g = await g.evaluate(PPOS)
        t0 = await h.evaluate("()=>Date.now()")
        await h.keyboard.press(keys[i % 4])
        await h.wait_for_timeout(30)
        if await h.evaluate(POS) == before_h: continue  # duvar: adım yok
        try:
            await g.wait_for_function("(b)=>(" + PPOS + ")()!==b", arg=before_g, timeout=4000, polling=5)
        except Exception:
            out.append(9999); continue
        t1 = await g.evaluate("()=>Date.now()")
        out.append(t1 - t0)
        await h.wait_for_timeout(250)
    return out

async def main():
    rs = subprocess.Popen(["node", "server.js"], cwd=os.path.join(ROOT, "online"), env=dict(os.environ, PORT=str(RP), DELAY_MS="150"), stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    web = subprocess.Popen([sys.executable, "-m", "http.server", str(WP), "--bind", "127.0.0.1"], cwd=D, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    time.sleep(1.2)
    res = {}; fails = []
    def check(name, cond):
        res[name] = cond
        if not cond: fails.append(name)
    try:
        async with async_playwright() as p:
            b = await p.chromium.launch(executable_path=os.environ.get("KL_BROWSER_PATH", "/usr/bin/google-chrome"), args=["--no-sandbox", "--mute-audio"])
            errs = []
            # --- A) doğrudan yol
            hc = await b.new_context(viewport={"width": 900, "height": 800}, locale="tr-TR")
            gc = await b.new_context(viewport={"width": 900, "height": 800}, locale="tr-TR")
            for c in (hc, gc): await c.add_init_script(INIT)
            h = await hc.new_page(); g = await gc.new_page()
            for pg, n in ((h, 'H'), (g, 'G')): pg.on("pageerror", lambda e, n=n: errs.append(n + ':' + str(e)))
            await connect(h, g)
            await h.keyboard.press("ArrowRight"); await h.wait_for_timeout(400)
            try:
                await h.wait_for_function("()=>/doğrudan/.test(document.getElementById('netChip').innerText)", timeout=15000)
                await g.wait_for_function("()=>/doğrudan/.test(document.getElementById('netChip').innerText)", timeout=15000)
            except Exception: pass
            res['chip_host'] = await chip(h); res['chip_guest'] = await chip(g)
            check('p2p_open', 'doğrudan' in res['chip_host'] and 'doğrudan' in res['chip_guest'])
            p2p = await lag(h, g)
            res['lag_p2p'] = p2p
            # misafirin hamlesi ev sahibinde (ve geri onay) — ters yön de akıyor mu
            gb = await g.evaluate(POS); moved = False
            for k in ("ArrowLeft", "ArrowUp", "ArrowRight", "ArrowDown"):
                await g.keyboard.press(k); await g.wait_for_timeout(400)
                if await h.evaluate(PPOS) != gb: moved = True; break
            check('guest_move_reaches_host_p2p', moved)
            # --- zorla kapat: relay'e düşmeli ve oyun sürmeli
            await h.evaluate("()=>window.__pcs.forEach(pc=>{try{pc.close()}catch(e){}})")
            await g.evaluate("()=>window.__pcs.forEach(pc=>{try{pc.close()}catch(e){}})")
            await h.wait_for_timeout(1500)
            res['chip_after_close'] = await chip(h)
            check('fallback_relay_chip', 'sunucu' in res['chip_after_close'])
            fb = await lag(h, g, 4)
            res['lag_fallback'] = fb
            check('fallback_moves_flow', len(fb) >= 3 and max(fb) < 4000)
            await hc.close(); await gc.close()
            # --- B) yalnız relay (RTC kapalı istemci)
            hc = await b.new_context(viewport={"width": 900, "height": 800}, locale="tr-TR")
            gc = await b.new_context(viewport={"width": 900, "height": 800}, locale="tr-TR")
            for c in (hc, gc): await c.add_init_script(NORTC)
            h = await hc.new_page(); g = await gc.new_page()
            for pg, n in ((h, 'H2'), (g, 'G2')): pg.on("pageerror", lambda e, n=n: errs.append(n + ':' + str(e)))
            await connect(h, g)
            await h.keyboard.press("ArrowRight"); await h.wait_for_timeout(1500)
            res['chip_relay'] = await chip(h)
            check('relay_only_chip', 'sunucu' in res['chip_relay'])
            rel = await lag(h, g)
            res['lag_relay'] = rel
            await b.close()
            res['errors'] = errs
            check('no_page_errors', not errs)
            mp, mr = statistics.median(p2p) if p2p else 9999, statistics.median(rel) if rel else 0
            res['median_ms'] = {'p2p': mp, 'relay': mr}
            check('p2p_faster', len(p2p) >= 5 and mp < mr * 0.75)  # aynı makinede iki tarayıcı CPU paylaşıyor; gerçek ağda fark çok daha büyük
    finally:
        rs.kill(); web.kill()
    for k, v in res.items(): print(k, v)
    print(("ONLINEP2P OK" if not fails else "ONLINEP2P FAIL " + ",".join(fails)) + " median p2p=%sms relay=%sms" % (res.get('median_ms', {}).get('p2p'), res.get('median_ms', {}).get('relay')))

asyncio.run(main())
