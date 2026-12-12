import asyncio, subprocess, time, os, sys, tempfile, socket
from playwright.async_api import async_playwright

"""Online mini oyun testi — Faz L2 (10 oyunun hepsi).
Gerçek relay + iki tarayıcı profili. Ev sahibi odada 10 online mini oyun düğmesini görür (Final Turnuvası dahil); misafir görmez.
- Boya Savaşı: 3-2-1 geri sayımda hamle yok sayılır; boyalar ve skor iki tarafta aynı; misafirde rövanş kilitli,
  ev sahibinde rövanş online yeni oyun açar.
- Işık Yılanları: misafirin yön değişimi ev sahibinin yılanına işlenir.
- Elmas, Ayna, Kızak, Saklambaç, Ritim, Sumo, Ebelemece: misafirin hamleleri ev sahibine işlenir; iki kahramanın yeri ve
  skor iki tarafta aynı; sonuçta misafirin düğmesi kilitli, başlık iki tarafta aynı.
- Ayna Düellosu: misafirde çizilen ışın kareleri ev sahibinin ışınıyla birebir aynı; ışın kısalınca eski kareler silinir.
- Portal Saklambaç: ebe işareti misafirde doğru kahramanda; ebe değişince işaret öbür kahramana taşınır.
- Ritim Düellosu: inip kalkan duvarlar misafirde de ev sahibiyle aynı durumdan geçer.
- Sandık Sumo: sandıklar, gol ve golden sonra gelen yeni sandık iki tarafta aynı.
- Final Turnuvası: üç tur; "Tur i/3" ve turnuva skoru misafirde de görünür, sonraki turu ev sahibi başlatır,
  sonda iki tarafta aynı şampiyon."""
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
def _free():
    s = socket.socket(); s.bind(("127.0.0.1", 0)); p = s.getsockname()[1]; s.close(); return p
RP, WP = _free(), _free()
D = tempfile.mkdtemp(prefix="klmini_")
_html = open(os.path.join(ROOT, "dist", "_kl_test.html"), encoding="utf-8").read()
_html = _html.replace("wss://labirent-relay.betteraligok.workers.dev", "ws://127.0.0.1:%d" % RP).replace("https://labirent-relay.betteraligok.workers.dev/healthz", "http://127.0.0.1:%d/healthz" % RP).replace("wss://labirent-eu.onrender.com", "ws://127.0.0.1:%d" % RP).replace("https://labirent-eu.onrender.com/healthz", "http://127.0.0.1:%d/healthz" % RP).replace("wss://labirent.onrender.com", "ws://127.0.0.1:%d" % RP).replace("https://labirent.onrender.com/healthz", "http://127.0.0.1:%d/healthz" % RP)
open(os.path.join(D, "index.html"), "w", encoding="utf-8").write(_html)
POS = "()=>{const gg=__kl.game,i=gg.online.myIdx,hh=(i===gg.ctx?gg.player:gg.heroes[i]);return hh.x+','+hh.y}"
BOTH = "()=>{const g=__kl.game;return [0,1].map(i=>{const h=(i===g.ctx?g.player:g.heroes[i]);return h.x+','+h.y}).join('|')}"
SC = "()=>__kl.game.race.scores.join(',')"
BEAM_STATE = "()=>Object.keys(__kl.game.mini.beam).sort().join(';')"
BEAM_DOM = "()=>{const g=__kl.game,s=g.size;return [...g.board.cells].map((c,i)=>c.classList.contains('mini-beam')?(i%s)+','+Math.floor(i/s):null).filter(Boolean).sort().join(';')}"
# Ekranda görünen ışın çizgisi (g.beam: sandık-aynalarla yansıyan yol, hücre sınıfı beam-h/v/hv/m)
LINE_STATE = "()=>{const b=__kl.game.beam||{};return Object.keys(b).map(k=>k+':'+b[k]).sort().join(';')}"
LINE_DOM = "()=>{const g=__kl.game,s=g.size;return [...g.board.cells].map((c,i)=>{const m=c.className.match(/\\bbeam-(\\w+)/);return m?(i%s)+','+Math.floor(i/s)+':'+m[1]:null}).filter(Boolean).sort().join(';')}"
EBE_GUEST = "()=>{const g=__kl.game;return g.mini.ebe+'|'+g.heroes.map(h=>!!(h.els&&h.els.actor&&h.els.actor.querySelector('.ebe-tag'))).join(',')}"
TWALLS = "()=>{const g=__kl.game;return Object.keys(g.objects).filter(k=>g.objects[k].type==='twall').sort().map(k=>k+':'+(g.objects[k].open?1:0)).join(';')}"
CRATES = "()=>__kl.game.adv.crates.map(c=>c.x+','+c.y).sort().join(';')"
RESULT = "()=>{const q=id=>document.getElementById(id);return {t:q('resNext').textContent,a:q('resNext').dataset.action||'',d:q('resNext').disabled,title:q('resultTitle').textContent,note:q('resultNote').hidden?'':q('resultNote').textContent}}"
HIDE_OVERLAYS = "()=>document.querySelectorAll('.overlay').forEach(o=>o.hidden=true)"

async def prep(pg):
    await pg.goto("http://127.0.0.1:%d/index.html" % WP); await pg.wait_for_timeout(800)
    await pg.evaluate(HIDE_OVERLAYS)
    await pg.evaluate("()=>document.getElementById('pickDuo').click()")
    await pg.wait_for_timeout(500)

async def walk(pg, n=6):
    moved = 0
    for k in ["ArrowRight", "ArrowDown", "ArrowLeft", "ArrowUp"] * 3:
        if moved >= n: break
        b = await pg.evaluate(POS); await pg.keyboard.press(k); await pg.wait_for_timeout(260)
        if await pg.evaluate(POS) != b: moved += 1
    return moved

async def same(h, js_h, g, js_g=None, tries=25, gap=100):
    """İki tarafta aynı değeri bekler (anlık görüntü birkaç on ms gecikebilir)."""
    a = b = None
    for _ in range(tries):
        a = await h.evaluate(js_h); b = await g.evaluate(js_g or js_h)
        if a == b: return True, a, b
        await h.wait_for_timeout(gap)
    return False, a, b

async def ready(h, g):
    for pg in (h, g): await pg.evaluate(HIDE_OVERLAYS)
    await h.wait_for_function("()=>__kl.game.started && !__kl.game.miniWait", timeout=8000)
    await g.wait_for_function("()=>__kl.game.started", timeout=8000)

async def from_room(h, g, mid):
    """Ev sahibi odaya döner ve mini oyunu başlatır; misafirde aynı oyun açılana kadar bekler."""
    ep0 = await g.evaluate("()=>__kl.online().curEp")
    await h.evaluate("()=>{document.querySelectorAll('.overlay').forEach(o=>o.hidden=true);const gg=__kl.game;if(gg&&gg.kind==='mini'&&gg.complete)document.getElementById('resLevels').click();}")
    await h.wait_for_timeout(600)
    await h.wait_for_function("(m)=>document.querySelector('.coop-minibtn[data-mini='+m+']')", arg=mid, timeout=8000)
    await h.evaluate("(m)=>document.querySelector('.coop-minibtn[data-mini='+m+']').click()", mid)
    await g.wait_for_function("(e)=>__kl.online().curEp!==e && __kl.game && __kl.game.kind==='mini' && !__kl.game.complete", arg=ep0, timeout=10000)
    await ready(h, g)

async def end_game(h, g, scores=None):
    js = "()=>{const g=__kl.game;" + ("if(!g.complete)g.race.scores=%s;" % scores if scores else "") + "__kl.finish(true,'time')}"
    await h.evaluate(js)
    await g.wait_for_function("()=>__kl.game.complete", timeout=8000)
    await g.wait_for_timeout(400)
    return await h.evaluate(RESULT), await g.evaluate(RESULT)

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
            await h.wait_for_function("()=>document.querySelectorAll('.coop-minibtn').length>=10", timeout=20000)
            res['mini_buttons'] = await h.evaluate("()=>[...document.querySelectorAll('.coop-minibtn')].map(b=>b.dataset.mini)")
            check('ten_online_minis', res['mini_buttons'] == ["gems", "mirror", "sled", "hide", "rhythm", "sumo", "paint", "tag", "tron", "final"])
            SH = os.environ.get("KL_SHOTS", "/tmp")
            await h.evaluate("()=>document.querySelector('.coop-minis').scrollIntoView()"); await h.screenshot(path=os.path.join(SH, "online_mini_coop.png"))
            check('buttons_fit', await h.evaluate("()=>[...document.querySelectorAll('.coop-minibtn')].every(b=>b.scrollWidth<=b.clientWidth+1 && b.getBoundingClientRect().right<=innerWidth)"))
            check('guest_has_no_mini_buttons', await g.evaluate("()=>document.querySelectorAll('.coop-minibtn').length===0"))
            # ---- Boya Savaşı
            await h.evaluate("()=>document.querySelector('.coop-minibtn[data-mini=paint]').click()")
            await g.wait_for_function("()=>window.__kl&&__kl.game&&__kl.game.kind==='mini'&&__kl.game.online&&__kl.game.online.role==='guest'", timeout=15000)
            for pg in (h, g): await pg.evaluate(HIDE_OVERLAYS)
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
            hr, gr = await end_game(h, g)
            res['result_guest'] = gr; res['result_host'] = hr
            check('guest_rematch_locked', gr['d'] and 'ev sahibi' in gr['t'])
            check('host_rematch_online', hr['a'] == 'mini-online')
            check('paint_same_title', hr['title'] == gr['title'])
            # ---- rövanş: ev sahibi düğmeye basınca misafirde yeni oyun açılır
            await h.evaluate(HIDE_OVERLAYS)
            ep0 = await g.evaluate("()=>__kl.online().curEp")
            await h.evaluate("()=>document.getElementById('resNext').click()")
            await g.wait_for_function("(e)=>__kl.online().curEp!==e && __kl.game.kind==='mini' && !__kl.game.complete", arg=ep0, timeout=10000)
            check('rematch_reaches_guest', True)
            await h.wait_for_function("()=>__kl.game.started && !__kl.game.miniWait", timeout=8000)
            await end_game(h, g)
            # ---- Işık Yılanları: misafirin yön değişimi
            await from_room(h, g, 'tron')
            check('tron_on_guest', await g.evaluate("()=>__kl.game.mini.id==='tron'"))
            gi = await g.evaluate("()=>__kl.game.online.myIdx")
            before = await h.evaluate("(i)=>__kl.game.mini.dir[i].join(',')", gi)
            want = "0,1" if before != "0,1" and before != "0,-1" else "1,0"
            await g.keyboard.press({"0,1": "ArrowDown", "1,0": "ArrowRight"}[want]); await g.wait_for_timeout(600)
            after = await h.evaluate("(i)=>__kl.game.mini.dir[i].join(',')", gi)
            res['tron_dir'] = [before, after, want]
            check('tron_guest_turns', after == want)
            await end_game(h, g)
            # ---- Öbür oyunlar: misafirin hamlesi, konumlar, skor, sonuç + oyuna özel eşitleme
            for mid in ["gems", "mirror", "sled", "hide", "rhythm", "sumo", "tag"]:
                await from_room(h, g, mid)
                check(mid + '_on_guest', await g.evaluate("(m)=>__kl.game.mini.id===m", mid))
                if mid == "mirror":
                    await h.wait_for_timeout(700)
                    ok, hb, gb = await same(h, BEAM_STATE, g, BEAM_DOM)
                    res['mirror_beam0'] = len(hb.split(';')) if hb else 0
                    check('mirror_beam_drawn_on_guest', ok and bool(hb))
                    # Işının üstüne sandık koy: ışın kısalır, misafirde eski ışın kareleri silinmeli
                    k = await h.evaluate("()=>{const g=__kl.game;const occ=[0,1].map(i=>{const p=(i===g.ctx?g.player:g.heroes[i]);return p.x+','+p.y});const ks=Object.keys(g.mini.beam).filter(x=>occ.indexOf(x)<0);if(!ks.length)return null;const p=ks[0].split(',').map(Number);g.adv.crates.push({id:9901,x:p[0],y:p[1],heavy:false});return ks[0]}")
                    if k: await h.wait_for_function("(b)=>Object.keys(__kl.game.mini.beam).sort().join(';')!==b", arg=hb, timeout=3000)
                    ok2, hb2, gb2 = await same(h, BEAM_STATE, g, BEAM_DOM)
                    res['mirror_beam1'] = len(hb2.split(';')) if hb2 else 0
                    check('mirror_beam_cleared_on_guest', bool(k) and ok2 and k not in (hb2 or '').split(';') and len((hb2 or '').split(';')) < len(hb.split(';')))
                    # Çizgi ev sahibinin hamlesinden sonra yeniden hesaplanır (gerçek oyunda sandık yalnız itilerek yer değiştirir)
                    for key in ["ArrowDown", "ArrowLeft", "ArrowUp", "ArrowRight"]:
                        await h.keyboard.press(key); await h.wait_for_timeout(250)
                        if k and not await h.evaluate("(k)=>!!(__kl.game.beam&&__kl.game.beam[k])", k): break
                    ok3, hl, gl = await same(h, LINE_STATE, g, LINE_DOM)
                    res['mirror_line'] = [len(hl.split(';')) if hl else 0, ok3]
                    check('mirror_line_synced_on_guest', ok3 and bool(hl) and (k + ':') not in hl)
                    await h.screenshot(path=os.path.join(SH, "online_mini_mirror_host.png"))
                    await g.screenshot(path=os.path.join(SH, "online_mini_mirror_guest.png"))
                if mid == "hide":
                    e0 = await h.evaluate("()=>{__kl.game.mini.tagCool=1e12;return __kl.game.mini.ebe}")
                    want0 = "%d|%s" % (e0, "true,false" if e0 == 0 else "false,true")
                    ok, _, ge = await same(h, "()=>'%s'" % want0, g, EBE_GUEST)
                    check('hide_ebe_mark_on_guest', ok)
                    e1 = await h.evaluate("()=>{const m=__kl.game.mini;m.ebe=1-m.ebe;return m.ebe}")
                    want1 = "%d|%s" % (e1, "true,false" if e1 == 0 else "false,true")
                    ok2, _, ge2 = await same(h, "()=>'%s'" % want1, g, EBE_GUEST)
                    res['hide_ebe'] = [want0, ge, want1, ge2]
                    check('hide_ebe_mark_moves_on_guest', ok2)
                if mid == "rhythm":
                    hs, gs = set(), set()
                    for _ in range(30):
                        hs.add(await h.evaluate(TWALLS)); gs.add(await g.evaluate(TWALLS)); await h.wait_for_timeout(120)
                    res['rhythm_states'] = [len(hs), len(gs)]
                    check('rhythm_walls_move_on_guest', len(gs) >= 2 and gs <= hs)
                if mid == "sumo":
                    ok, _, _ = await same(h, CRATES, g)
                    check('sumo_crates_synced', ok)
                    n0 = await h.evaluate("()=>__kl.game.adv.crates.length")
                    hole = await h.evaluate("()=>{const g=__kl.game;const k=g.mini.holes[0];g.objects[k]={type:'filled'};return k}")
                    await h.keyboard.press("ArrowUp")  # hamleden sonra gol denetimi (ev sahibinde)
                    await h.wait_for_function("()=>__kl.game.race.scores[0]+__kl.game.race.scores[1]>=1", timeout=3000)
                    okg, hsc, gsc = await same(h, SC, g)
                    await h.wait_for_function("(n)=>__kl.game.adv.crates.length>n", arg=n0, timeout=4000)
                    okc, _, _ = await same(h, CRATES, g)
                    okh = await g.evaluate("(k)=>__kl.game.objects[k]&&__kl.game.objects[k].type==='hole'", hole)
                    res['sumo'] = [hsc, gsc, okc, okh]
                    check('sumo_goal_and_new_crate_on_guest', okg and okc and okh)
                gm = await walk(g, 3)
                okp, pa, pb = await same(h, BOTH, g)
                oks, sa, sb = await same(h, SC, g)
                res[mid + '_sync'] = [gm, pa, pb, sa, sb]
                check(mid + '_guest_moves', gm >= 2)
                check(mid + '_positions_synced', okp)
                check(mid + '_scores_synced', oks)
                hr, gr = await end_game(h, g)
                check(mid + '_result', gr['d'] and 'ev sahibi' in gr['t'] and hr['a'] == 'mini-online' and hr['title'] == gr['title'])
            # ---- Final Turnuvası: üç tur
            await from_room(h, g, 'final')
            res['final'] = []
            for rnd in range(3):
                gt = await g.evaluate("()=>({t:__kl.game.mini.tour,name:document.getElementById('gameStageName').textContent,id:__kl.game.mini.id})")
                ht = await h.evaluate("()=>({name:document.getElementById('gameStageName').textContent,id:__kl.game.mini.id})")
                tag = "Tur %d/3" % (rnd + 1)
                check('final_r%d_tour_on_guest' % (rnd + 1), bool(gt['t']) and gt['t'].get('i') == rnd and gt['t'].get('n') == 3 and tag in gt['name'] and tag in ht['name'] and gt['id'] == ht['id'])
                hr, gr = await end_game(h, g, "[3,1]")
                res['final'].append([ht['id'], hr['title'], hr['note'], gr['note'], gr['t']])
                check('final_r%d_same_score' % (rnd + 1), hr['note'] and hr['note'] == gr['note'] and hr['title'] == gr['title'] and gr['d'])
                if rnd < 2:
                    check('final_r%d_next_round' % (rnd + 1), hr['a'] == 'mini-online-tour' and 'Sonraki turu' in gr['t'])
                    await h.evaluate(HIDE_OVERLAYS)
                    ep0 = await g.evaluate("()=>__kl.online().curEp")
                    await h.evaluate("()=>document.getElementById('resNext').click()")
                    await g.wait_for_function("(e)=>__kl.online().curEp!==e && __kl.game.kind==='mini' && !__kl.game.complete", arg=ep0, timeout=10000)
                    await ready(h, g)
                else:
                    await g.screenshot(path=os.path.join(SH, "online_final_guest.png"))
                    check('final_champion_same', hr['a'] == 'mini-online-final' and ('şampiyon' in gr['title'] or 'berabere' in gr['title']) and gr['note'].startswith('Final Turnuvası'))
            await b.close()
            res['errors'] = errs
            check('no_page_errors', not errs)
    finally:
        rs.kill(); web.kill()
    for k, v in res.items(): print(k, v)
    print("ONLINEMINI OK" if not fails else "ONLINEMINI FAIL " + ",".join(fails))

asyncio.run(main())
