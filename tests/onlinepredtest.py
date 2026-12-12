"""Online: misafir hareket tahmini (150 ms gecikmeli relay), aynı ağdaki odalar listesi ve
claude.ai ortamında ortak relay tercihi. Gerçek relay (online/server.js, DELAY_MS) + iki ayrı profil."""
import asyncio, subprocess, time, json, os, sys, tempfile, shutil, socket, random
from playwright.async_api import async_playwright

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
def _free():
    s = socket.socket(); s.bind(("127.0.0.1", 0)); p = s.getsockname()[1]; s.close(); return p
RP, WP = _free(), _free()
D = tempfile.mkdtemp(prefix="klpred_")
_html = open(os.path.join(ROOT, "dist", "_kl_test.html"), encoding="utf-8").read()
_html = _html.replace("wss://labirent-relay.betteraligok.workers.dev", "ws://127.0.0.1:%d" % RP).replace("https://labirent-relay.betteraligok.workers.dev/healthz", "http://127.0.0.1:%d/healthz" % RP).replace("wss://labirent-eu.onrender.com", "ws://127.0.0.1:%d" % RP).replace("https://labirent-eu.onrender.com/healthz", "http://127.0.0.1:%d/healthz" % RP).replace("wss://labirent.onrender.com", "ws://127.0.0.1:%d" % RP).replace("https://labirent.onrender.com/healthz", "http://127.0.0.1:%d/healthz" % RP)
open(os.path.join(D, "index.html"), "w", encoding="utf-8").write(_html)
URL = "http://127.0.0.1:%d/index.html" % WP
POS = "i=>{const g=__kl.game; const h=(i===g.ctx?g.player:g.heroes[i]); return [h.x,h.y]}"
MY = "()=>__kl.game.online.myIdx"

async def prep(pg, claude=False):
    if claude:
        await pg.add_init_script("window.claude={use:()=>Promise.reject(new Error('no-room'))};")
    await pg.goto(URL); await pg.wait_for_timeout(800)
    await pg.evaluate("()=>{document.querySelectorAll('.overlay').forEach(o=>o.hidden=true); document.getElementById('pickDuo').click();}")

async def main():
    relay = subprocess.Popen(["node", "server.js"], cwd=os.path.join(ROOT, "online"), env=dict(os.environ, PORT=str(RP), DELAY_MS="75"), stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    web = subprocess.Popen([sys.executable, "-m", "http.server", str(WP), "--bind", "127.0.0.1"], cwd=D, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    time.sleep(1.2)
    out, fails = {}, []
    def check(n, c):
        out[n] = c
        if not c: fails.append(n)
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=os.environ.get("KL_BROWSER_PATH", "/usr/bin/google-chrome"), args=["--no-sandbox", "--mute-audio"])
        hc = await b.new_context(viewport={"width": 390, "height": 844}, locale="tr-TR")
        gc = await b.new_context(viewport={"width": 390, "height": 844}, locale="tr-TR")
        h = await hc.new_page(); g = await gc.new_page(); errs = []
        for pg, n in ((h, 'H'), (g, 'G')): pg.on("pageerror", lambda e, n=n: errs.append(n + ':' + str(e)))
        await prep(h); await prep(g, claude=True)   # misafir "claude.ai" ortamında
        await g.wait_for_timeout(800)
        check('claude_env_uses_relay', await g.evaluate("()=>!document.querySelector('.coop-status') || !/açılamadı/.test(document.querySelector('#coopOnlineArea').innerText)"))
        await h.evaluate("()=>document.getElementById('coopHost').click()")
        await h.wait_for_function("()=>document.querySelector('.coop-code')", timeout=15000)
        code = await h.evaluate("()=>document.querySelector('.coop-code').textContent")
        try:
            await g.wait_for_function("c=>[...document.querySelectorAll('.coop-room')].some(b=>b.dataset.code===c)", arg=code, timeout=12000); ok = True
        except Exception: ok = False
        check('nearby_room_listed', ok)
        await g.evaluate("c=>[...document.querySelectorAll('.coop-room')].find(b=>b.dataset.code===c).click()", code)
        await g.wait_for_timeout(2500)
        check('joined_from_nearby', 'Bağlandınız' in await g.evaluate("()=>document.querySelector('#coopOnlineArea').innerText"))
        await h.evaluate("()=>document.querySelector('.coop-continue').click()")
        await g.wait_for_function("()=>window.__kl&&__kl.game&&__kl.game.online&&__kl.game.online.role==='guest'", timeout=10000)
        await h.wait_for_timeout(1200)
        for pg in (h, g): await pg.evaluate("()=>document.querySelectorAll('.overlay').forEach(o=>o.hidden=true)")
        await h.keyboard.press("ArrowRight"); await h.wait_for_timeout(600)
        gi = await g.evaluate(MY)
        # 1) tahmin: yerel görüntü hemen değişmeli (relay 75 ms x 4 sekme = ~300 ms tur)
        fast = []
        for k in ["ArrowRight", "ArrowDown", "ArrowLeft", "ArrowUp", "ArrowRight", "ArrowDown", "ArrowLeft", "ArrowUp"]:
            before = await g.evaluate(POS, gi); t0 = time.time(); await g.keyboard.press(k)
            for _ in range(60):
                if await g.evaluate(POS, gi) != before: fast.append(round((time.time() - t0) * 1000)); break
                await g.wait_for_timeout(5)
            await g.wait_for_timeout(450)
        out['guest_visual_ms'] = fast
        check('prediction_fast', len(fast) >= 2 and sorted(fast)[len(fast)//2] < 150)  # tahminsiz tur ~300 ms
        # 2) hızlı karışık tuşlar (duvara çarpmalar dahil) sonrası iki taraf aynı yerde olmalı
        random.seed(3)
        for _ in range(30):
            await g.keyboard.press(random.choice(["ArrowRight", "ArrowDown", "ArrowLeft", "ArrowUp"])); await g.wait_for_timeout(60)
        await g.wait_for_timeout(1500)
        hp = await h.evaluate(POS, gi); gp = await g.evaluate(POS, gi)
        out['after_burst_host_guest'] = [hp, gp]
        check('consistent_after_burst', hp == gp)
        hh = await h.evaluate("()=>JSON.stringify(__kl.game.heroes.map(x=>[x.x,x.y]))")
        gg = await g.evaluate("()=>{const g=__kl.game; return JSON.stringify(g.heroes.map((x,i)=>i===g.ctx?[g.player.x,g.player.y]:[x.x,x.y]))}")
        check('both_heroes_match', hh == gg)
        out['errors'] = errs[:5]; check('no_errors', not errs)
        await b.close()
    relay.kill(); web.kill(); shutil.rmtree(D, ignore_errors=True)
    print(json.dumps(out, ensure_ascii=False))
    print("ONLINEPRED " + ("OK" if not fails else "FAIL " + ",".join(fails)))
asyncio.run(main())
