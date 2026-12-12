import asyncio, subprocess, time, os, sys, tempfile, socket
from playwright.async_api import async_playwright

"""Online kenar durumları (L14): gerçek relay + iki tarayıcı profili, hikâye bölümü.
1) Misafirin sekmesi aniden kapanır: ev sahibi bunu görür ve süreyi bekletir; misafir yeni sekmeyle "Odaya geri dön" der,
   aynı bölüme döner, oyun sürer, hamleler akar, iki tarafın konumu aynı.
2) Ev sahibi oyun ortasında sayfayı yeniler: "Odaya geri dön" ile odasına döner, misafir odada kalır, oyun sürer
   (bölüm aynı, iki taraf aynı bölümde, hamleler akar)."""
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
def _free():
    s = socket.socket(); s.bind(("127.0.0.1", 0)); p = s.getsockname()[1]; s.close(); return p
RP, WP = _free(), _free()
D = tempfile.mkdtemp(prefix="kledge_")
_html = open(os.path.join(ROOT, "dist", "_kl_test.html"), encoding="utf-8").read()
_html = _html.replace("wss://labirent-relay.betteraligok.workers.dev", "ws://127.0.0.1:%d" % RP).replace("https://labirent-relay.betteraligok.workers.dev/healthz", "http://127.0.0.1:%d/healthz" % RP).replace("wss://labirent-eu.onrender.com", "ws://127.0.0.1:%d" % RP).replace("https://labirent-eu.onrender.com/healthz", "http://127.0.0.1:%d/healthz" % RP).replace("wss://labirent.onrender.com", "ws://127.0.0.1:%d" % RP).replace("https://labirent.onrender.com/healthz", "http://127.0.0.1:%d/healthz" % RP)
open(os.path.join(D, "index.html"), "w", encoding="utf-8").write(_html)
POS = "()=>{const gg=__kl.game,i=gg.online.myIdx,hh=(i===gg.ctx?gg.player:gg.heroes[i]);return hh.x+','+hh.y}"
HIDE = "()=>document.querySelectorAll('.overlay').forEach(o=>o.hidden=true)"
ST = "()=>({p:!!__kl.game.paused,ov:!document.getElementById('ovPause').hidden,s:__kl.game.seconds,sub:document.getElementById('pauseSub').textContent})"

async def prep(pg):
    await pg.goto("http://127.0.0.1:%d/index.html" % WP); await pg.wait_for_timeout(800)
    await pg.evaluate(HIDE)
    await pg.evaluate("()=>document.getElementById('pickDuo').click()")
    await pg.wait_for_timeout(500)

async def try_moves(pg):
    moved = 0
    for k in ["ArrowRight", "ArrowDown", "ArrowLeft", "ArrowUp"] * 2:
        b = await pg.evaluate(POS); await pg.keyboard.press(k); await pg.wait_for_timeout(260)
        if await pg.evaluate(POS) != b: moved += 1
        if moved >= 2: break
    return moved

BOTH = "()=>{const g=__kl.game;return [0,1].map(i=>{const h=(i===g.ctx?g.player:g.heroes[i]);return h.x+','+h.y}).join('|')}"

async def same(h, g, js, tries=30):
    a = b = None
    for _ in range(tries):
        a = await h.evaluate(js); b = await g.evaluate(js)
        if a == b: return True, a, b
        await h.wait_for_timeout(150)
    return False, a, b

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
            h = await hc.new_page(); g = await gc.new_page(); errs = []
            IGN = ("ERR_INTERNET_DISCONNECTED", "net::", "WebSocket")
            for pg, n in ((h, 'H'), (g, 'G')): pg.on("pageerror", lambda e, n=n: errs.append(n + ':' + str(e)))
            await prep(h); await prep(g)
            await h.evaluate("()=>document.getElementById('coopHost').click()")
            print("ADIM 1", flush=True)
            await h.wait_for_function("()=>document.querySelector('.coop-code')", timeout=15000)
            code = await h.evaluate("()=>document.querySelector('.coop-code').textContent")
            await g.fill("#coopCode", code); await g.click("#coopJoin")
            print("ADIM 2", flush=True)
            await h.wait_for_function("()=>document.querySelector('.coop-continue')&&__kl.online().partner", timeout=20000)
            await h.evaluate("()=>document.querySelector('.coop-continue').click()")
            print("ADIM 3", flush=True)
            await g.wait_for_function("()=>window.__kl&&__kl.game&&__kl.game.online&&__kl.game.online.role==='guest'&&!__kl.game.complete", timeout=15000)
            for pg in (h, g): await pg.evaluate(HIDE)
            await h.wait_for_timeout(800); await try_moves(h)
            level0 = await h.evaluate("()=>__kl.game.level")
            # 1) misafirin sekmesi aniden kapanır (telefon kilitlendi, uygulama kapandı), sonra yeni sekmeyle döner
            gsession = await g.evaluate("()=>JSON.stringify(Object.fromEntries(Object.keys(sessionStorage).map(k=>[k,sessionStorage.getItem(k)])))")
            await g.close()
            held = False
            for _ in range(60):
                await h.wait_for_timeout(250)
                if await h.evaluate("()=>!!(__kl.game.netHold||__kl.game.paused)"): held = True; break
            s0 = await h.evaluate("()=>__kl.game.seconds"); await h.wait_for_timeout(2500); s1 = await h.evaluate("()=>__kl.game.seconds")
            res['guest_gone'] = [held, s0, s1, await h.evaluate("()=>(document.querySelector('.net-chip,#netChip')||{}).textContent||''")]
            check('host_holds_when_guest_gone', held and s1 == s0)
            g = await gc.new_page(); g.on("pageerror", lambda e: errs.append('G2:' + str(e)))
            await g.goto("http://127.0.0.1:%d/index.html" % WP); await g.wait_for_timeout(300)
            await g.evaluate("(j)=>{const o=JSON.parse(j);for(const k in o)sessionStorage.setItem(k,o[k])}", gsession)
            await g.reload(); await g.wait_for_timeout(900); await g.evaluate(HIDE)
            await g.evaluate("()=>document.getElementById('pickDuo').click()"); await g.wait_for_timeout(600)
            gb = await g.evaluate("()=>{const b=document.getElementById('coopRejoin'); if(b){b.click(); return true} return false}")
            check('guest_has_rejoin', gb)
            print("ADIM 4", flush=True)
            await g.wait_for_function("()=>window.__kl&&__kl.game&&__kl.game.online&&__kl.game.online.role==='guest'&&!__kl.game.complete", timeout=20000)
            await g.evaluate(HIDE)
            back = False
            for _ in range(60):
                await h.wait_for_timeout(250)
                if await h.evaluate("()=>!__kl.game.netHold && !__kl.game.paused"): back = True; break
            check('host_resumes_when_guest_back', back)
            check('same_level_after_guest_back', await g.evaluate("()=>__kl.game.level") == level0)
            gm = await try_moves(g)
            ok, a, c = await same(h, g, BOTH)
            res['after_guest_back'] = [gm, a, c]
            check('guest_moves_after_back', gm >= 1)
            check('positions_same_after_guest_back', ok)
            # 2) ev sahibi sayfayı yeniler
            await h.reload(); await h.wait_for_timeout(1500)
            await h.evaluate(HIDE)
            await h.evaluate("()=>document.getElementById('pickDuo').click()"); await h.wait_for_timeout(600)
            btn = await h.evaluate("()=>{const b=document.getElementById('coopRejoin'); if(b){b.click(); return b.textContent.trim()} return null}")
            res['host_rejoin_button'] = btn
            check('host_has_rejoin', bool(btn))
            print("ADIM 5", flush=True)
            await h.wait_for_function("()=>window.__kl&&__kl.online().role==='host'&&__kl.online().partner", timeout=20000)
            # ev sahibi bölümü yeniden başlatır (oda ekranından "Devam")
            if not await h.evaluate("()=>__kl.game&&__kl.game.online&&!__kl.game.complete"):
                print("ADIM 6", flush=True)
                await h.wait_for_function("()=>document.querySelector('.coop-continue')&&__kl.online().partner", timeout=10000)
                await h.evaluate("()=>document.querySelector('.coop-continue').click()")
            print("ADIM 7", flush=True)
            await h.wait_for_function("()=>__kl.game&&__kl.game.online&&!__kl.game.complete", timeout=10000)
            print("ADIM 8", flush=True)
            await g.wait_for_function("(l)=>__kl.game&&__kl.game.online&&__kl.game.level===l&&!__kl.game.complete", arg=level0, timeout=15000)
            for pg in (h, g): await pg.evaluate(HIDE)
            check('same_level_after_host_reload', await h.evaluate("()=>__kl.game.level") == level0)
            await h.wait_for_timeout(600); hm = await try_moves(h); gm2 = await try_moves(g)
            ok2, a2, c2 = await same(h, g, BOTH)
            res['after_host_reload'] = [hm, gm2, a2, c2]
            check('moves_after_host_reload', hm >= 1 and gm2 >= 1)
            check('positions_same_after_host_reload', ok2)
            await b.close()
            res['errors'] = [e for e in errs if not any(x in e for x in IGN)]
            check('no_page_errors', not res['errors'])
    finally:
        rs.kill(); web.kill()
    for k, v in res.items(): print(k, v)
    print("ONLINEEDGE OK" if not fails else "ONLINEEDGE FAIL " + ",".join(fails))

asyncio.run(main())
