import asyncio, subprocess, time, os, sys, tempfile, socket
from playwright.async_api import async_playwright

"""Hız (L15): "Oda kur" için önden açılan aktarıcı bağlantısı (gerçek Node relay, iki tarayıcı profili).
1) Birlikte Oyna ekranı açılınca tam bir aktarıcı bağlantısı önden açılır.
2) "Oda kur"a basınca yeni bağlantı açılmaz, önden açılan kullanılır; oda kodu o bağlantının odasıdır.
3) Misafir koda katılır, oyun başlar, hamleler akar (önden açılan bağlantı normal oda gibi çalışır).
4) Önden açılan bağlantı kullanılmadan ekrandan çıkılsa bile hata yok; oda kur süresi raporlanır."""
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
def _free():
    s = socket.socket(); s.bind(("127.0.0.1", 0)); p = s.getsockname()[1]; s.close(); return p
RP, WP = _free(), _free()
D = tempfile.mkdtemp(prefix="klsoket_")
_html = open(os.path.join(ROOT, "dist", "_kl_test.html"), encoding="utf-8").read()
_html = _html.replace("wss://labirent-relay.betteraligok.workers.dev", "ws://127.0.0.1:%d" % RP).replace("https://labirent-relay.betteraligok.workers.dev/healthz", "http://127.0.0.1:%d/healthz" % RP)
open(os.path.join(D, "index.html"), "w", encoding="utf-8").write(_html)
SAY = """()=>{ if (window.__ws) return; window.__ws = []; const O = window.WebSocket;
  window.WebSocket = function (u, p) { const w = p === undefined ? new O(u) : new O(u, p); window.__ws.push({u: String(u), t: performance.now()}); return w; };
  window.WebSocket.prototype = O.prototype; ['CONNECTING','OPEN','CLOSING','CLOSED'].forEach(k => window.WebSocket[k] = O[k]); }"""
ODALAR = "()=>(window.__ws||[]).filter(x=>/[?&]room=kl-[a-z0-9]{4}(&|$)/.test(x.u)).map(x=>x.u.split('room=')[1])"
HIDE = "()=>document.querySelectorAll('.overlay').forEach(o=>o.hidden=true)"
POS = "()=>{const gg=__kl.game,i=gg.online.myIdx,hh=(i===gg.ctx?gg.player:gg.heroes[i]);return hh.x+','+hh.y}"


async def main():
    rs = subprocess.Popen(["node", "server.js"], cwd=os.path.join(ROOT, "online"), env=dict(os.environ, PORT=str(RP)), stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    web = subprocess.Popen([sys.executable, "-m", "http.server", str(WP), "--bind", "127.0.0.1"], cwd=D, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    time.sleep(1.2)
    res = {}; fails = []
    def check(name, cond):
        res[name] = cond
        if not cond: fails.append(name)
    try:
        async with async_playwright() as p:
            b = await p.chromium.launch(executable_path=os.environ.get("KL_BROWSER_PATH", "/usr/bin/google-chrome"), args=["--no-sandbox", "--mute-audio"])
            hc = await b.new_context(viewport={"width": 390, "height": 844}, locale="tr-TR")
            gc = await b.new_context(viewport={"width": 390, "height": 844}, locale="tr-TR")
            for c in (hc, gc): await c.add_init_script("(" + SAY + ")()")
            h = await hc.new_page(); g = await gc.new_page(); errs = []
            for pg, n in ((h, 'H'), (g, 'G')): pg.on("pageerror", lambda e, n=n: errs.append(n + ':' + str(e)))
            for pg in (h, g):
                await pg.goto("http://127.0.0.1:%d/index.html" % WP); await pg.wait_for_timeout(800)
                await pg.evaluate(HIDE); await pg.evaluate("()=>document.getElementById('pickDuo').click()")
            await h.wait_for_timeout(1500)
            once = await h.evaluate(ODALAR)
            check('ekran_acilinca_bir_oda_baglantisi', len(once) == 1)
            t0 = time.time()
            await h.evaluate("()=>document.getElementById('coopHost').click()")
            await h.wait_for_function("()=>document.querySelector('.coop-code')", timeout=15000)
            res['oda_kur_ms'] = round((time.time() - t0) * 1000)
            sonra = await h.evaluate(ODALAR)
            code = await h.evaluate("()=>document.querySelector('.coop-code').textContent.trim()")
            check('oda_kurunca_yeni_baglanti_yok', len(sonra) == 1)
            check('kod_onden_acilan_odanin', bool(once) and once[0] == "kl-" + code.lower())
            await g.fill("#coopCode", code); await g.click("#coopJoin")
            await h.wait_for_function("()=>document.querySelector('.coop-continue')&&__kl.online().partner", timeout=20000)
            await h.evaluate("()=>document.querySelector('.coop-continue').click()")
            DURUM = "()=>{const o=__kl.online();return {status:o.status,role:o.role,partner:!!o.partner,ep:o.ep,curEp:o.curEp,lastLv:o.lastLv,screen:[...document.querySelectorAll('[id^=screen]')].filter(s=>!s.hidden).map(s=>s.id).join(','),game:!!(__kl.game&&__kl.game.online),area:(document.getElementById('coopOnlineArea')||{}).innerText?.slice(0,120),net:(document.getElementById('netChip')||{}).innerText}}"
            try:
                await g.wait_for_function("()=>window.__kl&&__kl.game&&__kl.game.online&&__kl.game.online.role==='guest'&&!__kl.game.complete", timeout=15000)
            except Exception:
                print("TAKILDI ev", await h.evaluate(DURUM)); print("TAKILDI misafir", await g.evaluate(DURUM)); raise
            for pg in (h, g): await pg.evaluate(HIDE)
            await h.wait_for_timeout(800)
            moved = 0
            for k in ["ArrowRight", "ArrowDown", "ArrowLeft", "ArrowUp"] * 2:
                b0 = await h.evaluate(POS); await h.keyboard.press(k); await h.wait_for_timeout(260)
                if await h.evaluate(POS) != b0: moved += 1
            await h.wait_for_timeout(600)
            check('hamleler_akiyor', moved > 0)
            check('iki_tarafta_ayni_konum', await h.evaluate(POS) == await g.evaluate("()=>{const gg=__kl.game,i=gg.online.myIdx===0?1:0,hh=(i===gg.ctx?gg.player:gg.heroes[i]);return hh.x+','+hh.y}"))
            # misafir tarafı da ekranı açınca önden bağlantı açmıştı; katılırken o bağlantıyı değil kodun odasını kullandı
            gl = await g.evaluate(ODALAR)
            check('misafir_kodun_odasina_baglandi', ("kl-" + code.lower()) in gl)
            # ekranı açıp kurmadan çıkmak hata vermez
            k = await b.new_context(viewport={"width": 390, "height": 844}); await k.add_init_script("(" + SAY + ")()")
            q = await k.new_page(); q.on("pageerror", lambda e: errs.append('Q:' + str(e)))
            await q.goto("http://127.0.0.1:%d/index.html" % WP); await q.wait_for_timeout(600)
            await q.evaluate(HIDE); await q.evaluate("()=>document.getElementById('pickDuo').click()"); await q.wait_for_timeout(800)
            await q.evaluate("()=>document.getElementById('coopBack').click()"); await q.wait_for_timeout(500)
            res['errors'] = errs
            check('hata_yok', not errs)
            await b.close()
    finally:
        rs.terminate(); web.terminate()
    for kk, v in res.items(): print(kk, v)
    print("ONSOKET", "OK" if not fails else "FAIL " + ",".join(fails))

asyncio.run(main())
