import asyncio, subprocess, time, os, sys, tempfile, socket
from playwright.async_api import async_playwright

"""Uyuyan sunucu testi (ücretsiz Render'ın uykudan kalkmasını taklit eder).
Relay kapalıyken ev sahibi oda kurar: hata vermeden "Sunucu uyanıyor… N sn" görünür;
relay 25 sn sonra açılınca oda kendiliğinden kurulur ve misafir katılabilir."""
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
def _free():
    s = socket.socket(); s.bind(("127.0.0.1", 0)); p = s.getsockname()[1]; s.close(); return p
RP, WP = _free(), _free()
D = tempfile.mkdtemp(prefix="klwake_")
_html = open(os.path.join(ROOT, "dist", "_kl_test.html"), encoding="utf-8").read()
_html = _html.replace("wss://labirent-relay.betteraligok.workers.dev", "ws://127.0.0.1:%d" % RP).replace("https://labirent-relay.betteraligok.workers.dev/healthz", "http://127.0.0.1:%d/healthz" % RP).replace("wss://labirent-eu.onrender.com", "ws://127.0.0.1:%d" % RP).replace("https://labirent-eu.onrender.com/healthz", "http://127.0.0.1:%d/healthz" % RP).replace("wss://labirent.onrender.com", "ws://127.0.0.1:%d" % RP).replace("https://labirent.onrender.com/healthz", "http://127.0.0.1:%d/healthz" % RP)
open(os.path.join(D, "index.html"), "w", encoding="utf-8").write(_html)

async def area(pg):
    return await pg.evaluate("()=>{const s=document.querySelector('#coopOnlineArea');return s?s.innerText.replace(/\\s+/g,' ').slice(0,200):''}")

async def main():
    web = subprocess.Popen([sys.executable, "-m", "http.server", str(WP), "--bind", "127.0.0.1"], cwd=D, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    rs = None; res = {}; fails = []
    def check(n, c):
        res[n] = c
        if not c: fails.append(n)
    try:
        time.sleep(1)
        async with async_playwright() as p:
            b = await p.chromium.launch(executable_path=os.environ.get("KL_BROWSER_PATH", "/usr/bin/google-chrome"), args=["--no-sandbox", "--mute-audio"])
            h = await (await b.new_context(viewport={"width": 390, "height": 844}, locale="tr-TR")).new_page()
            g = await (await b.new_context(viewport={"width": 390, "height": 844}, locale="tr-TR")).new_page()
            errs = []
            h.on("pageerror", lambda e: errs.append(str(e)))
            for pg in (h, g):
                await pg.goto("http://127.0.0.1:%d/index.html" % WP); await pg.wait_for_timeout(700)
                await pg.evaluate("()=>{document.querySelectorAll('.overlay').forEach(o=>o.hidden=true);document.getElementById('pickDuo').click()}")
            await h.wait_for_timeout(800)
            t0 = time.time()
            await h.evaluate("()=>document.getElementById('coopHost').click()")
            await h.wait_for_timeout(6000)
            res['while_asleep'] = await area(h)
            check('shows_waking', 'uyanıyor' in res['while_asleep'] and 'sn' in res['while_asleep'])
            check('no_error_while_waking', 'ulaşılamadı' not in res['while_asleep'] and 'yanıt vermedi' not in res['while_asleep'])
            await h.wait_for_timeout(19000)
            rs = subprocess.Popen(["node", "server.js"], cwd=os.path.join(ROOT, "online"), env=dict(os.environ, PORT=str(RP)), stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
            try:
                await h.wait_for_function("()=>document.querySelector('.coop-code')", timeout=30000)
                ok = True
            except Exception:
                ok = False
            res['room_after_s'] = round(time.time() - t0, 1)
            check('room_created_after_wake', ok)
            if ok:
                code = await h.evaluate("()=>document.querySelector('.coop-code').textContent")
                await g.fill("#coopCode", code); await g.click("#coopJoin")
                try:
                    await h.wait_for_function("()=>/Bağlandınız/.test(document.querySelector('#coopOnlineArea').innerText)", timeout=20000); j = True
                except Exception: j = False
                check('guest_joins', j)
            res['errors'] = errs
            check('no_page_errors', not errs)
            await b.close()
    finally:
        web.kill()
        if rs: rs.kill()
    for k, v in res.items(): print(k, v)
    print("ONLINEWAKE OK" if not fails else "ONLINEWAKE FAIL " + ",".join(fails))

asyncio.run(main())
