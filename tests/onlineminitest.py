import asyncio, subprocess, time, os, sys, tempfile, socket
from playwright.async_api import async_playwright

"""Online mini oyun testi — Faz L2.
Gerçek relay + iki tarayıcı profili. Ev sahibi odada 5 online mini oyun düğmesini görür, Boya Savaşı'nı açar;
misafirde aynı oyun açılır, 3-2-1 geri sayımda hamle yok sayılır, sonra iki taraf da oynar:
misafirin boyadığı kareler ev sahibinde, ev sahibininki misafirde görünür; skorlar eşleşir.
Süre bitince iki tarafta sonuç ekranı; misafirde rövanş düğmesi kilitli, ev sahibinde rövanş online yeni oyun açar.
Işık Yılanları'nda misafirin yön değişimi ev sahibinin yılanına işlenir."""
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
def _free():
    s = socket.socket(); s.bind(("127.0.0.1", 0)); p = s.getsockname()[1]; s.close(); return p
RP, WP = _free(), _free()
D = tempfile.mkdtemp(prefix="klmini_")
_html = open(os.path.join(ROOT, "dist", "_kl_test.html"), encoding="utf-8").read()
_html = _html.replace("wss://labirent-relay.betteraligok.workers.dev", "ws://127.0.0.1:%d" % RP).replace("https://labirent-relay.betteraligok.workers.dev/healthz", "http://127.0.0.1:%d/healthz" % RP).replace("wss://labirent-eu.onrender.com", "ws://127.0.0.1:%d" % RP).replace("https://labirent-eu.onrender.com/healthz", "http://127.0.0.1:%d/healthz" % RP).replace("wss://labirent.onrender.com", "ws://127.0.0.1:%d" % RP).replace("https://labirent.onrender.com/healthz", "http://127.0.0.1:%d/healthz" % RP)
open(os.path.join(D, "index.html"), "w", encoding="utf-8").write(_html)
POS = "()=>{const gg=__kl.game,i=gg.online.myIdx,hh=(i===gg.ctx?gg.player:gg.heroes[i]);return hh.x+','+hh.y}"

async def prep(pg):
    await pg.goto("http://127.0.0.1:%d/index.html" % WP); await pg.wait_for_timeout(800)
    await pg.evaluate("()=>{document.querySelectorAll('.overlay').forEach(o=>o.hidden=true);}")
    await pg.evaluate("()=>document.getElementById('pickDuo').click()")
    await pg.wait_for_timeout(500)

async def walk(pg, n=6):
    moved = 0
    for k in ["ArrowRight", "ArrowDown", "ArrowLeft", "ArrowUp"] * 3:
        if moved >= n: break
        b = await pg.evaluate(POS); await pg.keyboard.press(k); await pg.wait_for_timeout(260)
        if await pg.evaluate(POS) != b: moved += 1
    return moved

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
            b = await p.chromium.launch(executable_path=os.environ.get("KL_BROWSER_PATH", "/usr/bin/google-chrome"), args=["--no-sandbox"])
            hc = await b.new_context(viewport={"width": 390, "height": 844}, locale="tr-TR")
            gc = await b.new_context(viewport={"width": 390, "height": 844}, locale="tr-TR")
            h = await hc.new_page(); g = await gc.new_page(); errs = []
            for pg, n in ((h, 'H'), (g, 'G')): pg.on("pageerror", lambda e, n=n: errs.append(n + ':' + str(e)))
            await prep(h); await prep(g)
            await h.evaluate("()=>document.getElementById('coopHost').click()")
            await h.wait_for_function("()=>document.querySelector('.coop-code')", timeout=15000)
            code = await h.evaluate("()=>document.querySelector('.coop-code').textContent")
            await g.fill("#coopCode", code); await g.click("#coopJoin")
            await h.wait_for_function("()=>document.querySelectorAll('.coop-minibtn').length>=5", timeout=20000)
            res['mini_buttons'] = await h.evaluate("()=>[...document.querySelectorAll('.coop-minibtn')].map(b=>b.dataset.mini)")
            check('five_online_minis', res['mini_buttons'] == ["gems", "sled", "paint", "tag", "tron"])
            SH = os.environ.get("KL_SHOTS", "/tmp")
            await h.evaluate("()=>document.querySelector('.coop-minis').scrollIntoView()"); await h.screenshot(path=os.path.join(SH, "online_mini_coop.png"))
            check('guest_has_no_mini_buttons', await g.evaluate("()=>document.querySelectorAll('.coop-minibtn').length===0"))
            # ---- Boya Savaşı
            await h.evaluate("()=>document.querySelector('.coop-minibtn[data-mini=paint]').click()")
            await g.wait_for_function("()=>window.__kl&&__kl.game&&__kl.game.kind==='mini'&&__kl.game.online&&__kl.game.online.role==='guest'", timeout=15000)
            for pg in (h, g): await pg.evaluate("()=>document.querySelectorAll('.overlay').forEach(o=>o.hidden=true)")
            # geri sayımda hamle yok sayılır
            b0 = await g.evaluate(POS); await g.keyboard.press("ArrowRight"); await g.keyboard.press("ArrowDown"); await g.wait_for_timeout(500)
            res['during_countdown'] = await h.evaluate("()=>({wait:!!__kl.game.miniWait,started:__kl.game.started})")
            check('countdown_blocks', res['during_countdown']['wait'] and not res['during_countdown']['started'] and await g.evaluate(POS) == b0)
            await h.wait_for_function("()=>__kl.game.started && !__kl.game.miniWait", timeout=8000)
            await g.wait_for_function("()=>__kl.game.started", timeout=8000)
            gm = await walk(g, 5); hm = await walk(h, 5)
            await g.screenshot(path=os.path.join(SH, "online_mini_guest.png"))
            await g.wait_for_timeout(900)
            st_h = await h.evaluate("()=>{const g=__kl.game;const p=Object.values(g.mini.paint);return {a:p.filter(v=>v===0).length,b:p.filter(v=>v===1).length,sc:g.race.scores.slice()}}")
            st_g = await g.evaluate("()=>{const g=__kl.game;const p=Object.values(g.mini.paint);return {a:p.filter(v=>v===0).length,b:p.filter(v=>v===1).length,sc:g.race.scores.slice(),cls:document.querySelectorAll('#mazeGrid .paint-a').length+document.querySelectorAll('#mazeGrid .paint-l').length}}")
            res['moves'] = [hm, gm]; res['paint_host'] = st_h; res['paint_guest'] = st_g
            check('both_moved', hm >= 3 and gm >= 3)
            check('paint_synced', st_h['a'] == st_g['a'] and st_h['b'] == st_g['b'] and st_h['a'] >= 2 and st_h['b'] >= 2 and st_h['sc'] == st_g['sc'])
            check('paint_drawn_on_guest', st_g['cls'] >= st_g['a'] + st_g['b'] - 1)
            # bitiş
            await h.evaluate("()=>__kl.finish(true,'time')")
            await g.wait_for_function("()=>__kl.game.complete", timeout=8000)
            await g.wait_for_timeout(400)
            res['result_guest'] = await g.evaluate("()=>({t:document.getElementById('resNext').textContent,d:document.getElementById('resNext').disabled,l:document.getElementById('resLevels').textContent})")
            res['result_host'] = await h.evaluate("()=>({t:document.getElementById('resNext').textContent,a:document.getElementById('resNext').dataset.action})")
            check('guest_rematch_locked', res['result_guest']['d'] and 'ev sahibi' in res['result_guest']['t'])
            check('host_rematch_online', res['result_host']['a'] == 'mini-online')
            # ---- rövanş yerine Işık Yılanları: misafirin yön değişimi
            await h.evaluate("()=>{document.querySelectorAll('.overlay').forEach(o=>o.hidden=true);}")
            await h.evaluate("()=>{const o=__kl.online();}")
            ep0 = await g.evaluate("()=>__kl.online().curEp")
            await h.evaluate("()=>document.getElementById('resNext').click()")
            await g.wait_for_function("(e)=>__kl.online().curEp!==e && __kl.game.kind==='mini' && !__kl.game.complete", arg=ep0, timeout=10000)
            check('rematch_reaches_guest', True)
            await h.wait_for_function("()=>__kl.game.started && !__kl.game.miniWait", timeout=8000)
            await h.evaluate("()=>__kl.finish(true,'time')"); await g.wait_for_function("()=>__kl.game.complete", timeout=8000)
            await h.evaluate("()=>{document.querySelectorAll('.overlay').forEach(o=>o.hidden=true); document.getElementById('resLevels').click()}")
            await h.wait_for_timeout(600)
            await h.evaluate("()=>document.querySelector('.coop-minibtn[data-mini=tron]').click()")
            await g.wait_for_function("()=>__kl.game.kind==='mini' && __kl.game.mini.id==='tron' && !__kl.game.complete", timeout=10000)
            await h.wait_for_function("()=>__kl.game.started && !__kl.game.miniWait", timeout=8000)
            gi = await g.evaluate("()=>__kl.game.online.myIdx")
            before = await h.evaluate("(i)=>__kl.game.mini.dir[i].join(',')", gi)
            want = "0,1" if before != "0,1" and before != "0,-1" else "1,0"
            await g.keyboard.press({"0,1": "ArrowDown", "1,0": "ArrowRight"}[want]); await g.wait_for_timeout(600)
            after = await h.evaluate("(i)=>__kl.game.mini.dir[i].join(',')", gi)
            res['tron_dir'] = [before, after, want]
            check('tron_guest_turns', after == want)
            await b.close()
            res['errors'] = errs
            check('no_page_errors', not errs)
    finally:
        rs.kill(); web.kill()
    for k, v in res.items(): print(k, v)
    print("ONLINEMINI OK" if not fails else "ONLINEMINI FAIL " + ",".join(fails))

asyncio.run(main())
