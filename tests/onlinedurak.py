import asyncio, subprocess, time, os, sys, tempfile, socket
from playwright.async_api import async_playwright

"""(eski açıklama) — Faz L2 (10 oyunun hepsi).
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
_html = open(os.path.join(os.environ.get("KL_DIST", os.path.join(ROOT, "dist")), "_kl_test.html"), encoding="utf-8").read()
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


YAKIN = """async()=>{const g=__kl.game, st=g.station, i=g.online.myIdx; const D=[[0,-1],[1,0],[0,1],[-1,0]];
  const k=D.map(d=>({x:st.x+d[0],y:st.y+d[1],d})).filter(c=>g.grid[c.y]&&g.grid[c.y][c.x]===0&&!g.objects[c.x+','+c.y])[0];
  g.player.x=k.x; g.player.y=k.y; g.explored[st.y][st.x]=true; g.started=true; __kl.move(-k.d[0],-k.d[1]); await new Promise(r=>setTimeout(r,400));
  const p=g.player; return Math.abs(p.x-st.x)+Math.abs(p.y-st.y);}"""
KART = "()=>{const c=document.getElementById('durakKart');return c&&!c.hidden?{k:document.getElementById('durakKicker').textContent,t:document.getElementById('durakAcikOdul').textContent,b:[...c.querySelectorAll('button')].map(x=>x.textContent)}:null}"

async def main():
    rs = subprocess.Popen(["node", "server.js"], cwd=os.path.join(ROOT, "online"), env=dict(os.environ, PORT=str(RP)), stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    web = subprocess.Popen([sys.executable, "-m", "http.server", str(WP), "--bind", "127.0.0.1"], cwd=D, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    time.sleep(1.2)
    ok = True
    def kontrol(ad, kosul, bilgi=""):
        nonlocal ok
        print(("OK  " if kosul else "HATA") + " " + ad + " " + str(bilgi)); ok = ok and bool(kosul)
    try:
        async with async_playwright() as p:
            b = await p.chromium.launch(executable_path=os.environ.get("KL_BROWSER_PATH", "/usr/bin/google-chrome"), args=["--no-sandbox", "--mute-audio"])
            hc = await b.new_context(viewport={"width": 1100, "height": 800}, locale="tr-TR")
            gc = await b.new_context(viewport={"width": 1100, "height": 800}, locale="tr-TR")
            h = await hc.new_page(); g = await gc.new_page(); errs = []
            for pg, n in ((h, 'H'), (g, 'G')): pg.on("pageerror", lambda e, n=n: errs.append(n + ':' + str(e)))
            await prep(h); await prep(g)
            for pg in (h, g): await pg.evaluate("()=>{__kl.store.durak={}; __kl.store.gems=5;}")
            await h.evaluate("()=>document.getElementById('coopHost').click()")
            await h.wait_for_function("()=>document.querySelector('.coop-code')", timeout=15000)
            code = await h.evaluate("()=>document.querySelector('.coop-code').textContent")
            await g.fill("#coopCode", code); await g.click("#coopJoin")
            await h.wait_for_function("()=>__kl.online().partner", timeout=20000)
            await h.evaluate("()=>__kl.coopNext(4)")
            await g.wait_for_function("()=>__kl.game&&__kl.game.kind==='coop'&&__kl.game.online&&__kl.game.online.role==='guest'", timeout=15000)
            for pg in (h, g): await pg.evaluate(HIDE_OVERLAYS)
            await h.wait_for_timeout(800)
            ok_st, sh, sg = await same(h, "()=>JSON.stringify(__kl.game.station)", g)
            kontrol("durak iki tarafta ayni", ok_st and sh != "null" and sh is not None, [sh, sg])
            # 1) Ev sahibi davet eder, misafir katılır
            d = await h.evaluate(YAKIN)
            kontrol("ev sahibi durakta", d <= 1, d)
            await h.keyboard.press("e"); await h.wait_for_timeout(200)
            kh = await h.evaluate(KART)
            kontrol("ev sahibi bekliyor", kh and kh["k"] == "DAVET GÖNDERİLDİ", kh)
            await g.wait_for_function("()=>{const c=document.getElementById('durakKart');return c&&!c.hidden}", timeout=6000)
            kg = await g.evaluate(KART)
            kontrol("misafire davet geldi", kg and kg["k"] == "ARKADAŞIN ÇAĞIRIYOR" and any("Katıl" in x for x in kg["b"]), kg)
            # bekleme kartında ev sahibi yürüyebilir (oyun durmaz)
            hp = await h.evaluate("()=>__kl.game.paused")
            kontrol("davet oyunu durdurmaz", not hp, hp)
            ep0 = await g.evaluate("()=>__kl.online().curEp")
            gpos0 = await g.evaluate(BOTH)
            await g.keyboard.press("Enter")
            await h.wait_for_function("()=>__kl.game.kind==='mini'", timeout=8000)
            await g.wait_for_function("(e)=>__kl.online().curEp!==e && __kl.game.kind==='mini'", arg=ep0, timeout=10000)
            mm = [await pg.evaluate("()=>({id:__kl.game.mini.id, d:!!__kl.game.durak})") for pg in (h, g)]
            kontrol("ikisi de mini oyunda", mm[0]["id"] == "gems" and mm[1]["id"] == "gems" and mm[0]["d"] and mm[1]["d"], mm)
            await ready(h, g)
            await walk(g, 2)
            hr, gr = await end_game(h, g)
            kontrol("sonuc: ev sahibi Bolume don", hr["a"] == "durak-don" and "+2" in hr["t"], hr)
            kontrol("sonuc: misafir bekler", gr["d"] and "ev sahibi" in gr["t"], gr)
            await h.evaluate("()=>document.getElementById('resNext').click()")
            await g.wait_for_function("(e)=>__kl.online().curEp===e && __kl.game.kind==='coop'", arg=ep0, timeout=10000)
            await h.wait_for_timeout(700)
            dn = [await pg.evaluate("()=>({kind:__kl.game.kind, lv:__kl.game.level, gems:__kl.store.gems, kayit:__kl.store.durak, sonuc:!document.getElementById('ovResult').hidden, ekran:!document.getElementById('screenGame').hidden})") for pg in (h, g)]
            kontrol("ikisi de bolume dondu", all(x["kind"] == "coop" and x["lv"] == 4 and not x["sonuc"] and x["ekran"] for x in dn), dn)
            kontrol("ikisine de +2", all(x["gems"] == 7 and x["kayit"].get("coop:4") == 1 for x in dn), dn)
            ok_p, ph, pg_ = await same(h, BOTH, g)
            kontrol("konumlar esit", ok_p, [ph, pg_, gpos0])
            # dönüşten sonra misafirin hamlesi ev sahibine işler
            m = await walk(g, 2); await g.wait_for_timeout(700)
            ok_p2, ph2, pg2 = await same(h, BOTH, g)
            kontrol("donuste misafir hareketi esit", m >= 1 and ok_p2, [m, ph2, pg2])
            # 2) Misafir davet eder, ev sahibi "Şimdi değil"
            await h.evaluate("""()=>{const g=__kl.game, st=g.station, o=1-g.online.myIdx; const D=[[0,-1],[1,0],[0,1],[-1,0]];
              const k=D.map(d=>({x:st.x+d[0],y:st.y+d[1]})).filter(c=>g.grid[c.y]&&g.grid[c.y][c.x]===0&&!g.objects[c.x+','+c.y]&&!(c.x===g.player.x&&c.y===g.player.y))[0]||st;
              g.heroes[o].x=k.x; g.heroes[o].y=k.y;}""")
            await g.wait_for_function("()=>{const g=__kl.game,st=g.station;return Math.abs(g.player.x-st.x)+Math.abs(g.player.y-st.y)<=1}", timeout=6000)
            await g.wait_for_timeout(300)
            await g.keyboard.press("e")
            await h.wait_for_function("()=>{const c=document.getElementById('durakKart');return c&&!c.hidden}", timeout=6000)
            kh = await h.evaluate(KART)
            kontrol("ev sahibine davet", kh and kh["k"] == "ARKADAŞIN ÇAĞIRIYOR", kh)
            await h.keyboard.press("Escape")
            await g.wait_for_function("()=>document.getElementById('durakAcikOdul').textContent.indexOf('istemedi')>=0", timeout=6000)
            kontrol("misafir reddi gordu", True)
            kk = await h.evaluate("()=>({kind:__kl.game.kind, kart:!document.getElementById('durakKart').hidden})")
            kontrol("ret sonrasi oyun suruyor", kk["kind"] == "coop" and not kk["kart"], kk)
            # 3) Online Macera: sandıklı bölümde durak → mini → dönüş; sandıklar iki tarafta aynı
            ep1 = await g.evaluate("()=>__kl.online().curEp")
            await h.evaluate("()=>__kl.coopNext(104)")
            await g.wait_for_function("(e)=>__kl.online().curEp!==e && __kl.game.kind==='adv'", arg=ep1, timeout=15000)
            for pg in (h, g): await pg.evaluate(HIDE_OVERLAYS)
            await h.wait_for_timeout(800)
            d = await h.evaluate(YAKIN)
            ep2 = await g.evaluate("()=>__kl.online().curEp")
            await h.keyboard.press("e")
            await g.wait_for_function("()=>{const c=document.getElementById('durakKart');return c&&!c.hidden}", timeout=6000)
            await g.keyboard.press("Enter")
            await g.wait_for_function("(e)=>__kl.online().curEp!==e && __kl.game.kind==='mini'", arg=ep2, timeout=10000)
            await ready(h, g)
            await end_game(h, g)
            await h.evaluate("()=>document.getElementById('resNext').click()")
            await g.wait_for_function("(e)=>__kl.online().curEp===e && __kl.game.kind==='adv'", arg=ep2, timeout=10000)
            ok_c, ch, cg = await same(h, CRATES, g)
            ad = [await pg.evaluate("()=>({kind:__kl.game.kind, lv:__kl.game.level, el:document.querySelectorAll('#mazeGrid .adv-crate').length, n:__kl.game.adv.crates.length})") for pg in (h, g)]
            kontrol("online macera donusu", d <= 1 and ok_c and all(x["kind"] == "adv" and x["lv"] == 104 and x["el"] == x["n"] for x in ad), [d, ch, cg, ad])
            m = await walk(g, 2); await g.wait_for_timeout(700)
            ok_p3, a3, b3 = await same(h, BOTH, g)
            kontrol("macera donusunde hareket esit", m >= 1 and ok_p3, [m, a3, b3])
            kontrol("sayfa hatasi yok", not errs, errs[:3])
            await b.close()
    finally:
        rs.terminate(); web.terminate()
    print("ONLINEDURAK " + ("OK" if ok else "HATA"))
asyncio.run(main())
