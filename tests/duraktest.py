# L16 (4): Bölüm içi mini oyun durakları. Durak yalnız 4. ve 8. bölümlerde; yanına gelip E → kart → mini oyun →
# "Bölüme dön": aynı bölüm nesnesi, aynı konum, +2 elmas yalnız ilk seferde; "Şimdi değil" oyunu sürdürür.
import os, asyncio, json
from playwright.async_api import async_playwright

GIT = """async(kur)=>{const sl=ms=>new Promise(r=>setTimeout(r,ms));
  document.querySelectorAll('.overlay').forEach(o=>o.hidden=true);
  eval(kur); await sl(250);
  const g=__kl.game; if(!g) return {err:'oyun yok'}; if(!g.station) return {yok:true, station:g.station, level:g.level, kind:g.kind};
  const st=g.station, N=g.size, K=(x,y)=>x+','+y;
  // Test kısayolu: durağın bir komşusuna ışınla, sonra gerçek hamleyle durağın üstüne yürü
  const D=[[0,-1],[1,0],[0,1],[-1,0]];
  const kom=D.map(d=>({x:st.x+d[0],y:st.y+d[1],d})).filter(c=>g.grid[c.y]&&g.grid[c.y][c.x]===0&&!g.objects[K(c.x,c.y)]&&!(g.adv&&g.adv.crates.some(cr=>cr.x===c.x&&cr.y===c.y)))[0];
  if(!kom) return {err:'komsu yok', st};
  g.player.x=kom.x; g.player.y=kom.y; g.explored[st.y][st.x]=true; g.started=true;
  __kl.move(-kom.d[0], -kom.d[1]); await sl(250);
  const p=g.player; return {st:{x:st.x,y:st.y,id:st.id}, oyuncu:{x:p.x,y:p.y}, yakin:Math.abs(p.x-st.x)+Math.abs(p.y-st.y), kind:g.kind, duo:g.duo};
}"""

async def main():
  ok = True
  def kontrol(ad, kosul, bilgi=""):
    nonlocal ok
    print(("OK  " if kosul else "HATA") + " " + ad + (" " + json.dumps(bilgi, ensure_ascii=False) if bilgi != "" else ""))
    ok = ok and bool(kosul)
  async with async_playwright() as p:
    b = await p.chromium.launch(executable_path=os.environ.get("KL_BROWSER_PATH", "/usr/bin/google-chrome"), args=["--no-sandbox", "--mute-audio"])
    pg = await (await b.new_context(viewport={"width": 1280, "height": 860}, locale="tr-TR")).new_page(); errs = []
    pg.on("pageerror", lambda e: errs.append(str(e)))
    await pg.goto(os.environ.get("KL_URL", "http://127.0.0.1:8766/_kl_test.html")); await pg.wait_for_timeout(400)
    await pg.evaluate("()=>{__kl.store.durak={}; __kl.store.gems=10;}")

    # 1) Durak yalnız 4. ve 8. bölümde
    var = {}
    for lv in (3, 4, 5, 8, 14, 98):
      r = await pg.evaluate("async(l)=>{document.querySelectorAll('.overlay').forEach(o=>o.hidden=true); __kl.start(l); await new Promise(r=>setTimeout(r,120)); const g=__kl.game; return g.station? g.station.id : null;}", lv)
      var[lv] = r
    kontrol("durak yerleri", var[3] is None and var[5] is None and var[4] == "gems" and var[8] == "gems" and var[14] == "mirror" and var[98] == "final", var)

    # 2) Tek kişilik bölüm: yaklaş → E → kart (oyun durur) → Esc → oyun sürer
    r = await pg.evaluate(GIT, "__kl.start(4)")
    kontrol("duraga yuruyus", r.get("yakin", 9) <= 1, r)
    await pg.wait_for_timeout(350)
    chip = await pg.evaluate("()=>{const c=document.getElementById('durakChip'); return c && !c.hidden ? c.textContent : null}")
    kontrol("E balonu gorunur", chip and "Elmas" in chip, chip)
    await pg.keyboard.press("e"); await pg.wait_for_timeout(200)
    k = await pg.evaluate("()=>({kart:!document.getElementById('durakKart').hidden, dur:__kl.game.paused, baslik:document.getElementById('durakBaslik').textContent, dugme:[...document.querySelectorAll('#durakDugmeler button')].map(b=>b.textContent)})")
    kontrol("kart acildi, oyun durdu", k["kart"] and k["dur"] and k["baslik"] == "Elmas Kapışması", k)
    await pg.keyboard.press("Escape"); await pg.wait_for_timeout(150)
    k = await pg.evaluate("()=>({kart:!document.getElementById('durakKart').hidden, dur:__kl.game.paused})")
    kontrol("simdi degil: kart kapandi, oyun suruyor", not k["kart"] and not k["dur"], k)

    # 3) Katıl → mini oyun → bitir → Bölüme dön: aynı bölüm, aynı yer, +2 elmas
    once = await pg.evaluate("()=>{const g=__kl.game; window.__eskiG=g; return {x:g.player.x,y:g.player.y,moves:g.moves,sec:g.seconds,gems:__kl.store.gems,level:g.level}}")
    await pg.keyboard.press("e"); await pg.wait_for_timeout(150)
    await pg.keyboard.press("Enter"); await pg.wait_for_timeout(400)
    m = await pg.evaluate("()=>({kind:__kl.game.kind, id:__kl.game.mini&&__kl.game.mini.id, who:__kl.game.mini&&__kl.game.mini.who, kicker:document.getElementById('gameKicker').textContent})")
    kontrol("mini oyun basladi (bilgisayara karsi)", m["kind"] == "mini" and m["id"] == "gems" and m["who"] == "bot" and m["kicker"].startswith("DURAK"), m)
    await pg.evaluate("()=>__kl.finish(true,'time')"); await pg.wait_for_timeout(600)
    s = await pg.evaluate("()=>({next:document.getElementById('resNext').textContent, act:document.getElementById('resNext').dataset.action, lv:document.getElementById('resLevels').hidden, acik:!document.getElementById('ovResult').hidden})")
    kontrol("sonuc: Bolume don +2", s["acik"] and s["act"] == "durak-don" and "+2" in s["next"] and s["lv"], s)
    await pg.click("#resNext"); await pg.wait_for_timeout(500)
    son = await pg.evaluate("()=>{const g=__kl.game; return {ayni:g===window.__eskiG, x:g.player.x,y:g.player.y,moves:g.moves,sec:g.seconds,gems:__kl.store.gems,kind:g.kind,paused:g.paused,hucre:document.querySelectorAll('#mazeGrid .maze-cell').length, n:g.size*g.size, durak:!!document.querySelector('#mazeGrid .maze-durak.is-done'), ekran:!document.getElementById('screenGame').hidden, kayit:__kl.store.durak, kicker:document.getElementById('gameKicker').textContent}}")
    kontrol("bolume donus ayni hal", son["ayni"] and son["x"] == once["x"] and son["y"] == once["y"] and son["moves"] == once["moves"] and son["kind"] == "campaign" and not son["paused"] and son["ekran"] and son["hucre"] == son["n"], {"once": once, "son": son})
    kontrol("odul +2 ve durak isaretli", son["gems"] == once["gems"] + 2 and son["durak"] and son["kayit"].get("s1:4") == 1 and not son["kicker"].startswith("DURAK"), son)
    await pg.wait_for_timeout(600)
    sure = await pg.evaluate("()=>__kl.game.seconds")
    kontrol("sure yeniden akiyor", sure >= son["sec"], [son["sec"], sure])
    # oyuna devam edilebiliyor (hamle işler)
    mv = await pg.evaluate("async()=>{const g=__kl.game, m0=g.moves; for(const d of [[1,0],[-1,0],[0,1],[0,-1]]){__kl.move(d[0],d[1]); await new Promise(r=>setTimeout(r,180));} return [m0,g.moves]}")
    kontrol("donuste hamle isliyor", mv[1] > mv[0], mv)

    # 4) İkinci kez: ödül yok
    r = await pg.evaluate(GIT, "__kl.start(4)")
    await pg.keyboard.press("e"); await pg.wait_for_timeout(150)
    await pg.keyboard.press("Enter"); await pg.wait_for_timeout(300)
    g0 = await pg.evaluate("()=>__kl.store.gems")
    await pg.evaluate("()=>__kl.finish(true,'time')"); await pg.wait_for_timeout(500)
    nx = await pg.evaluate("()=>document.getElementById('resNext').textContent")
    await pg.click("#resNext"); await pg.wait_for_timeout(400)
    g1 = await pg.evaluate("()=>__kl.store.gems")
    kontrol("ikinci kez odul yok", "+2" not in nx and g1 == g0, [nx, g0, g1])

    # 5) Duraklatmadan "Bölümler" mini oyunda → bölüme döner (ödülsüz)
    await pg.evaluate("()=>{__kl.store.durak={}}")
    r = await pg.evaluate(GIT, "__kl.start(8)")
    await pg.keyboard.press("e"); await pg.wait_for_timeout(150)
    await pg.keyboard.press("Enter"); await pg.wait_for_timeout(300)
    g0 = await pg.evaluate("()=>__kl.store.gems")
    await pg.evaluate("()=>document.getElementById('pauseLevels').click()"); await pg.wait_for_timeout(400)
    r5 = await pg.evaluate("()=>({kind:__kl.game.kind, level:__kl.game.level, gems:__kl.store.gems, kayit:__kl.store.durak})")
    kontrol("mini oyundan cikis bolume doner", r5["kind"] == "campaign" and r5["level"] == 8 and r5["gems"] == g0 and not r5["kayit"].get("s1:8"), r5)

    # 6) Macera (iki kahraman, aynı cihaz): kart "Birlikte oyna"; duo başlar; dönüşte sandıklar yerinde
    r = await pg.evaluate(GIT, "__kl.adv(104)")
    kontrol("macera duragi", r.get("st", {}).get("id") == "gems" and r.get("yakin", 9) <= 1, r)
    await pg.wait_for_timeout(350)
    await pg.keyboard.press("e"); await pg.wait_for_timeout(150)
    dug = await pg.evaluate("()=>[...document.querySelectorAll('#durakDugmeler button')].map(b=>b.textContent)")
    kontrol("ikili kart secenekleri", any("Birlikte" in d for d in dug) and any("Bilgisayar" in d for d in dug), dug)
    cr0 = await pg.evaluate("()=>JSON.stringify(__kl.game.adv.crates.map(c=>[c.x,c.y]))")
    await pg.keyboard.press("Enter"); await pg.wait_for_timeout(300)
    w = await pg.evaluate("()=>__kl.game.mini && __kl.game.mini.who")
    kontrol("birlikte oyna", w == "duo", w)
    await pg.evaluate("()=>__kl.finish(true,'time')"); await pg.wait_for_timeout(500)
    await pg.click("#resNext"); await pg.wait_for_timeout(500)
    a = await pg.evaluate("()=>({kind:__kl.game.kind, cr:JSON.stringify(__kl.game.adv.crates.map(c=>[c.x,c.y])), el:document.querySelectorAll('#mazeGrid .adv-crate').length, n:__kl.game.adv.crates.length, adv:document.getElementById('screenGame').classList.contains('is-adv')})")
    kontrol("macera donusu sandiklar", a["kind"] == "adv" and a["cr"] == cr0 and a["el"] == a["n"] and a["adv"], a)
    await pg.screenshot(path="/tmp/durak_adv.png")

    # 7) Final turnuvası durağı (dünya 10): üç tur bitmeden "Bölüme dön" çıkmaz
    await pg.evaluate("()=>{__kl.store.durak={}}")
    r = await pg.evaluate(GIT, "__kl.start(94)")
    kontrol("final duragi", r.get("st", {}).get("id") == "final", r)
    await pg.keyboard.press("e"); await pg.wait_for_timeout(150)
    await pg.keyboard.press("Enter"); await pg.wait_for_timeout(300)
    akis = []
    for t in range(3):
      await pg.evaluate("()=>__kl.finish(true,'time')"); await pg.wait_for_timeout(500)
      act = await pg.evaluate("()=>document.getElementById('resNext').dataset.action")
      akis.append(act)
      await pg.click("#resNext"); await pg.wait_for_timeout(450)
    fin = await pg.evaluate("()=>({kind:__kl.game.kind, level:__kl.game.level, kayit:__kl.store.durak})")
    kontrol("turnuva uc tur sonra donus", akis == ["mini-tour", "mini-tour", "durak-don"] and fin["kind"] == "campaign" and fin["level"] == 94 and fin["kayit"].get("s1:94") == 1, {"akis": akis, "fin": fin})

    kontrol("sayfa hatasi yok", not errs, errs[:3])
    print("DURAK " + ("OK" if ok else "HATA"))
    await b.close()
asyncio.run(main())
