import asyncio, subprocess, time, os, sys, tempfile, socket
from playwright.async_api import async_playwright

"""Online ortak duraklatma testi (L13, 11 Aralık — kullanıcı: "biri durdurunca öbürü oynamaya devam edebiliyor").
Gerçek relay + iki tarayıcı profili, hikâye bölümü:
1) Misafir durdurur → ev sahibinde de duraklatma menüsü açılır, oyun durur (süre ilerlemez), ev sahibinin ve misafirin hamlesi işlenmez.
2) Ev sahibi "Devam" der → iki tarafta menü kapanır, iki taraf da yürür.
3) Ev sahibi durdurur → misafirde menü açılır; misafir devam der → ikisi sürer.
4) Misafir durdurup sayfayı yeniler: döndüğünde durdurma iki tarafta sürer, misafirin "Devam"ı ikisini de bırakır."""
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
def _free():
    s = socket.socket(); s.bind(("127.0.0.1", 0)); p = s.getsockname()[1]; s.close(); return p
RP, WP = _free(), _free()
D = tempfile.mkdtemp(prefix="klpause_")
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
            for pg, n in ((h, 'H'), (g, 'G')): pg.on("pageerror", lambda e, n=n: errs.append(n + ':' + str(e)))
            await prep(h); await prep(g)
            await h.evaluate("()=>document.getElementById('coopHost').click()")
            await h.wait_for_function("()=>document.querySelector('.coop-code')", timeout=15000)
            code = await h.evaluate("()=>document.querySelector('.coop-code').textContent")
            await g.fill("#coopCode", code); await g.click("#coopJoin")
            await h.wait_for_function("()=>document.querySelector('.coop-continue') && document.querySelectorAll('.coop-minibtn').length>0", timeout=20000)
            await h.evaluate("()=>document.querySelector('.coop-continue').click()")
            await g.wait_for_function("()=>window.__kl&&__kl.game&&__kl.game.online&&__kl.game.online.role==='guest'&&!__kl.game.complete", timeout=15000)
            for pg in (h, g): await pg.evaluate(HIDE)
            await h.wait_for_timeout(800)
            await try_moves(h)  # oyun ilk hamleyle başlar (süre işler)
            await h.wait_for_function("()=>__kl.game.started", timeout=10000)
            await g.wait_for_timeout(600)
            # 1) misafir durdurur
            await g.evaluate("()=>document.getElementById('btnPause').click()")
            await h.wait_for_function("()=>!document.getElementById('ovPause').hidden", timeout=5000)
            hs0 = await h.evaluate(ST); await h.wait_for_timeout(2300); hs1 = await h.evaluate(ST)
            res['host_after_guest_pause'] = [hs0, hs1]
            check('host_pause_menu_opens', hs1['ov'] and 'durdurdu' in hs1['sub'])
            check('host_game_paused', hs1['p'] and hs1['s'] == hs0['s'])
            await h.evaluate("()=>document.getElementById('ovPause').hidden=true")  # menü gizlense bile oyun durmalı
            hb = await h.evaluate(POS); await h.keyboard.press("ArrowRight"); await h.keyboard.press("ArrowDown"); await h.wait_for_timeout(500)
            check('host_cannot_move_while_paused', await h.evaluate(POS) == hb)
            await h.evaluate("()=>document.getElementById('ovPause').hidden=false")
            # 2) ev sahibi devam der
            await h.evaluate("()=>document.getElementById('pauseResume').click()")
            await g.wait_for_function("()=>document.getElementById('ovPause').hidden && !__kl.game.paused", timeout=5000)
            await h.wait_for_function("()=>!__kl.game.paused", timeout=5000)
            check('both_resume', True)
            hm = await try_moves(h); gm = await try_moves(g)
            res['moves_after_resume'] = [hm, gm]
            check('both_move_after_resume', hm >= 1 and gm >= 1)
            s0 = await h.evaluate("()=>__kl.game.seconds"); await h.wait_for_timeout(2200)
            check('timer_runs_after_resume', await h.evaluate("()=>__kl.game.seconds") > s0)
            # 3) ev sahibi durdurur, misafir devam der
            await h.evaluate("()=>document.getElementById('btnPause').click()")
            await g.wait_for_function("()=>!document.getElementById('ovPause').hidden", timeout=5000)
            gb = await g.evaluate(POS)
            await g.evaluate("()=>document.getElementById('ovPause').hidden=true")
            await g.keyboard.press("ArrowLeft"); await g.keyboard.press("ArrowUp"); await g.wait_for_timeout(600)
            check('guest_cannot_move_while_host_paused', await g.evaluate(POS) == gb)
            await g.evaluate("()=>{document.getElementById('ovPause').hidden=false;document.getElementById('pauseResume').click()}")
            await h.wait_for_function("()=>document.getElementById('ovPause').hidden && !__kl.game.paused", timeout=5000)
            check('guest_resume_releases_host', True)
            # 4) Misafir durdurur, sonra sayfayı yeniler ve odaya döner: ev sahibi hâlâ durmuş, yeni gelen misafir de bunu görür;
            #    misafir devam deyince ikisi sürer (yeni gelenin sıra numarası 1'den başlar, eskisiyle karışmamalı)
            await g.evaluate("()=>document.getElementById('btnPause').click()")
            await h.wait_for_function("()=>!document.getElementById('ovPause').hidden && __kl.game.paused", timeout=5000)
            await g.reload(); await g.wait_for_timeout(1500)
            await g.evaluate(HIDE)
            await g.evaluate("()=>document.getElementById('pickDuo').click()"); await g.wait_for_timeout(600)
            btn = await g.evaluate("()=>{const b=document.getElementById('coopInviteJoin')||document.getElementById('coopRejoin'); if(b){b.click();return b.id+'|'+b.textContent.trim()} return null}")
            res['rejoin_button'] = btn
            await g.wait_for_function("()=>window.__kl&&__kl.game&&__kl.game.online&&__kl.game.online.role==='guest'", timeout=15000)
            await g.wait_for_function("()=>!document.getElementById('ovPause').hidden && __kl.game.paused", timeout=8000)
            check('rejoined_guest_sees_pause', True)
            check('host_still_paused_after_guest_rejoin', await h.evaluate("()=>__kl.game.paused"))
            await g.evaluate("()=>document.getElementById('pauseResume').click()")
            await h.wait_for_function("()=>document.getElementById('ovPause').hidden && !__kl.game.paused", timeout=6000)
            check('rejoined_guest_resume_releases_host', True)
            gm2 = await try_moves(g)
            check('rejoined_guest_moves', gm2 >= 1)
            await b.close()
            res['errors'] = errs
            check('no_page_errors', not errs)
    finally:
        rs.kill(); web.kill()
    for k, v in res.items(): print(k, v)
    print("ONLINEPAUSE OK" if not fails else "ONLINEPAUSE FAIL " + ",".join(fails))

asyncio.run(main())
