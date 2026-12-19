import os
"""Faz H2: İngilizce dil desteği — otomatik dil algılama, tüm ekranlarda sıfır çevrilmemiş metin,
Macera bölüm adları & hikâye sahneleri, TR↔EN geçişi ve telefon/yatay/PC taşma denetimi."""
import asyncio, functools, http.server, json, os, tempfile, threading
from playwright.async_api import async_playwright
import re
# Ağa çıkışı kısıtlı ortamlarda (bulut test makinesi) online sunucuya ulaşılamaması oyun hatası değildir
NET_ENV = re.compile(r"net::ERR_(TUNNEL_CONNECTION_FAILED|NAME_NOT_RESOLVED|INTERNET_DISCONNECTED|PROXY_CONNECTION_FAILED|CONNECTION_REFUSED|CONNECTION_RESET|ADDRESS_UNREACHABLE)")

ROOT = os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
URL = os.environ.get("KL_URL")
SHOTS = os.environ.get("KL_SHOTS", os.path.join(tempfile.gettempdir(), "kl_shots"))

TOPLA = """()=>{
 const out=[];
 const gorunur = el => { if(!el) return false; if(el.closest('[hidden]')) return false; const s=getComputedStyle(el); if(s.display==='none'||s.visibility==='hidden') return false; const r=el.getBoundingClientRect(); return r.width>0&&r.height>0; };
 const yur = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
 let n;
 while((n=yur.nextNode())){
   const p=n.parentElement; if(!p) continue;
   if(p.closest('script,style,canvas,noscript,svg')) continue;
   if(!gorunur(p)) continue;
   const t=n.nodeValue.replace(/\\s+/g,' ').trim();
   if(t) out.push(['metin', t]);
 }
 for(const el of document.querySelectorAll('[aria-label],[title],[placeholder],[alt]')){
   if(el.closest('script,style,canvas,noscript')) continue;
   if(!gorunur(el)) continue;
   for(const a of ['aria-label','title','placeholder','alt']){
     const v=el.getAttribute(a); if(v) out.push([a, v]);
   }
 }
 return out; }"""

OVERFLOW_CHECK = """()=>{
 const out={overflowX: document.documentElement.scrollWidth>innerWidth+1, clipped:[]};
 for(const el of document.querySelectorAll('h1,h2,h3,p,small,b,span,button')){
   if(el.closest('[hidden],.sr-only,.world-chips,.skin-presets,.ready-cats,.ed-themes')) continue;
   const r=el.getBoundingClientRect(); if(!r.width) continue;
   if(el.scrollWidth>el.clientWidth+2 && getComputedStyle(el).overflow!=='visible')
     out.clipped.push((el.id||el.className||el.tagName).toString().slice(0,30)+':'+el.textContent.trim().slice(0,25));
   if((r.right>innerWidth+1 || r.left<-1))
     out.clipped.push('offscreen:'+(el.id||el.className||el.tagName).toString().slice(0,30));
 }
 out.clipped=[...new Set(out.clipped)].slice(0,12);
 return out;
}"""

PROPER_TR = set()  # genel sürümde özel yer adı yok
TR_CHARS = set("çğıöşüÇĞİÖŞÜâîû")
# Türkçe harf içermeyen sık Türkçe sözcükler (ör. "≤ 31 hamle", "Solo listesi" bu yüzden kaçmıştı)
TR_WORDS = {"hamle", "hamleler", "listesi", "oyun", "oyunu", "oyuna", "ve", "ile", "bir", "sonra", "devam", "kapat", "tamam",
            "geri", "kalp", "kalbe", "yeni", "hazir", "yok", "var", "tur", "oda", "odaya", "katil", "sen", "ben", "kez", "kere",
            "en", "son", "sana", "seni", "bana", "ama", "daha", "kadar", "yine", "hep", "gibi", "bu", "da", "de", "mi",
            "kahraman", "kahramanlar", "mavi", "turuncu", "kirmizi", "sari", "yesil", "mor", "pembe", "beyaz", "siyah",
            "ayarlar", "oyna", "basla", "bolum", "dunya", "harita", "karakter", "arkadas", "ses", "muzik", "yardim", "ipucu"}
WORD_RE = re.compile(r"[A-Za-z']+")


def tarayici_sec():
    if os.path.exists("/usr/bin/google-chrome"):
        return {"executable_path": "/usr/bin/google-chrome", "args": ["--no-sandbox", "--headless=new"]}
    win_chr = os.path.expandvars(r"%LOCALAPPDATA%\ms-playwright\chromium-1228\chrome-win64\chrome.exe")
    if os.path.exists(win_chr):
        return {"executable_path": win_chr, "args": ["--no-sandbox", "--headless=new"]}
    return {"args": ["--no-sandbox"]}


def sunucu_ac():
    dist = os.path.join(ROOT, "dist")
    h = functools.partial(http.server.SimpleHTTPRequestHandler, directory=dist)
    srv = http.server.ThreadingHTTPServer(("127.0.0.1", 0), h)
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    return srv, f"http://127.0.0.1:{srv.server_address[1]}/_kl_test.html"


async def bekle(pg, ms=220):
    await pg.wait_for_timeout(ms)


async def tik(pg, sec):
    el = await pg.query_selector(sec)
    if el:
        try:
            await el.click(timeout=1500)
            return True
        except Exception:
            return False
    return False


async def tara(pg, durum, sonuc, overflows):
    for tip, metin in await pg.evaluate(TOPLA):
        sonuc[(durum, tip, metin)] = True
    ov = await pg.evaluate(OVERFLOW_CHECK)
    if ov["overflowX"] or ov["clipped"]:
        overflows.append((durum, ov))


async def main():
    srv = None
    url = URL
    if not url:
        srv, url = sunucu_ac()

    sonuc = {}
    overflows = []
    errs = []
    fails = []

    try:
        async with async_playwright() as p:
            br = await p.chromium.launch(**tarayici_sec())

            # 1) Telefon (en-US ilk açılış): tüm ekranlar + çeviri + taşma
            ctx = await br.new_context(viewport={"width": 390, "height": 844}, locale="en-US", has_touch=True, is_mobile=True)
            pg = await ctx.new_page()
            pg.on("pageerror", lambda e: errs.append(str(e)))
            pg.on("console", lambda m: m.type == "error" and "GL Driver" not in m.text and not NET_ENV.search(m.text) and errs.append(m.text[:160]))
            await pg.goto(url); await bekle(pg, 600)
            # İlk açılıştaki isim ekranı (L15'te bulunan çevrilmemiş etiketler) diğer ekranlardan önce taranır
            # (test sürümünde kendiliğinden açılmaz: elle gösterilip taranır, sonra gizlenir)
            await pg.evaluate("()=>{const o=document.getElementById('ovNames'); if(o) o.hidden=false}"); await bekle(pg, 200)
            await tara(pg, "ilk_isim_ekrani", sonuc, overflows)
            await pg.evaluate("()=>{const o=document.getElementById('ovNames'); if(o) o.hidden=true}")

            init = await pg.evaluate("() => ({lang:__kl.dil.lang, hlang:document.documentElement.lang, title:document.title, dict:__kl.dil.sozlukBoyu(), a:document.getElementById('nameBulut').value, l:document.getElementById('nameGunes').value})")
            if init["lang"] != "en" or init["hlang"] != "en" or init["title"] != "Maze":
                fails.append(f"init:{init}")
            if init["a"] != "Cloud" or init["l"] != "Sun" or init["dict"] < 1500:
                fails.append(f"init_names_dict:{init}")

            await tara(pg, "baslik", sonuc, overflows)
            os.makedirs(SHOTS, exist_ok=True)
            await pg.screenshot(path=os.path.join(SHOTS, "dil_tel_baslik.png"))

            for ad, sec, kapat in [("ayarlar", "#btnSettings", "#settingsClose"),
                                   ("nasil", "#btnHow", "#howClose"),
                                   ("koleksiyon", "#btnCollection", "#colClose"),
                                   ("skor", "#btnBoard", "#boardClose")]:
                if await tik(pg, sec):
                    await bekle(pg)
                    await tara(pg, ad, sonuc, overflows)
                    if ad == "ayarlar" and await tik(pg, "#btnLook"):
                        await bekle(pg, 250); await tara(pg, "gorunum", sonuc, overflows); await tik(pg, "#lkClose"); await bekle(pg, 150)
                    await tik(pg, kapat); await bekle(pg, 150)

            await tik(pg, "#btnPlay"); await bekle(pg); await tara(pg, "oyuncu_secimi", sonuc, overflows)
            await tik(pg, "#pickDuo"); await bekle(pg, 250); await tara(pg, "birlikte", sonuc, overflows)
            await tik(pg, "#coopBack"); await bekle(pg, 200)

            await tik(pg, "#btnLevels"); await bekle(pg, 350); await tara(pg, "bolumler_s1", sonuc, overflows)
            await pg.evaluate("()=>{const s=__kl.store; s.progress.easy.stars[100]=3; s.progress.easy.unlocked=100;}")
            await tik(pg, "#levelsBack"); await bekle(pg, 100); await tik(pg, "#btnLevels"); await bekle(pg, 400)
            await pg.evaluate("()=>{const w=document.getElementById('world-sec-11'); if(w) w.scrollIntoView({block:'start'});}")
            await bekle(pg, 250); await tara(pg, "bolumler_macera", sonuc, overflows)
            await pg.screenshot(path=os.path.join(SHOTS, "dil_tel_macera.png"))
            if await tik(pg, ".adv-mini-btn"):
                await bekle(pg, 250); await tara(pg, "mini_menu", sonuc, overflows)
                await tik(pg, "#miniClose"); await bekle(pg, 150)
            await tik(pg, "#levelsBack"); await bekle(pg, 150)

            await tik(pg, "#btnSkin"); await bekle(pg, 500); await tara(pg, "atolye", sonuc, overflows)
            await tik(pg, "#skinCancel"); await bekle(pg, 150)
            await tik(pg, "#btnEditor"); await bekle(pg, 300); await tara(pg, "editor", sonuc, overflows)
            await tik(pg, "#edBack"); await bekle(pg, 150)

            # Hikâye 21 sahne çeviri kontrolü
            await pg.evaluate("()=>{__kl.storyTest=true; __kl.storyShow(['g11a']);}"); await bekle(pg, 300)
            await tara(pg, "hikaye_g11a", sonuc, overflows)
            await pg.evaluate("()=>{__kl.storyShow(['final']);}"); await bekle(pg, 300)
            await tara(pg, "hikaye_final", sonuc, overflows)
            await tik(pg, "#storySkip"); await bekle(pg, 150)
            await pg.evaluate("()=>{__kl.storyList();}"); await bekle(pg, 150)
            await tara(pg, "hikaye_liste", sonuc, overflows)
            await tik(pg, "#storySkip"); await bekle(pg, 150)

            # Oyun içi Macera + İpucu + Duraklat + Sonuç + S1 + Mini + Parti
            await pg.evaluate("()=>{__kl.storyTest=false; __kl.start(101)}"); await bekle(pg, 650)
            await tara(pg, "oyun_macera", sonuc, overflows)
            await pg.screenshot(path=os.path.join(SHOTS, "dil_tel_oyun.png"))
            for k in (1, 2, 3):
                await tik(pg, "#btnHint"); await bekle(pg, 200); await tara(pg, f"ipucu_{k}", sonuc, overflows)
            await tik(pg, "#btnPause"); await bekle(pg, 200); await tara(pg, "duraklat", sonuc, overflows)
            await pg.evaluate("()=>{__kl.ui.finish(true)}"); await bekle(pg, 450); await tara(pg, "sonuc", sonuc, overflows)
            await pg.evaluate("()=>{__kl.start(1)}"); await bekle(pg, 500); await tara(pg, "oyun_s1", sonuc, overflows)
            await pg.evaluate("()=>{__kl.ui.finish(true)}"); await bekle(pg, 450); await tara(pg, "sonuc_s1", sonuc, overflows)
            if await pg.evaluate("()=>typeof MINI_AKTIF!=='undefined'&&MINI_AKTIF"):
                await pg.evaluate("()=>{__kl.mini('gems','bot')}"); await bekle(pg, 500); await tara(pg, "mini_oyun", sonuc, overflows)
                # L16 mini oyun durağı: balon, kart, durak mini oyunu, "Bölüme dön"
                await pg.evaluate("""async()=>{document.querySelectorAll('.overlay').forEach(o=>o.hidden=true); __kl.store.durak={}; __kl.start(4); await new Promise(r=>setTimeout(r,300));
                  const g=__kl.game, st=g.station; if(!st) return; const D=[[0,-1],[1,0],[0,1],[-1,0]];
                  const k=D.map(d=>({x:st.x+d[0],y:st.y+d[1],d})).filter(c=>g.grid[c.y]&&g.grid[c.y][c.x]===0&&!g.objects[c.x+','+c.y])[0];
                  g.player.x=k.x; g.player.y=k.y; g.explored[st.y][st.x]=true; g.started=true; __kl.move(-k.d[0],-k.d[1]);}"""); await bekle(pg, 500)
                await tara(pg, "durak_balon", sonuc, overflows)
                await pg.evaluate("()=>{const c=document.getElementById('durakChip'); if(c) c.click()}"); await bekle(pg, 400); await tara(pg, "durak_kart", sonuc, overflows)
                await pg.keyboard.press("Enter"); await bekle(pg, 500); await tara(pg, "durak_mini", sonuc, overflows)
                await pg.evaluate("()=>{__kl.ui.finish(true)}"); await bekle(pg, 500); await tara(pg, "durak_sonuc", sonuc, overflows)
            await tik(pg, "#resNext"); await bekle(pg, 400)
            await pg.evaluate("()=>{__kl.start(100); __kl.ui.finish(true)}"); await bekle(pg, 450); await tara(pg, "final_100", sonuc, overflows)

            # Macera 100 bölüm adları/girişleri + 21 hikâye metni sözlük denetimi
            lv_data = json.load(open(os.path.join(ROOT, "levels", "levels.json"), encoding="utf-8"))
            adv_list = [[k, lv_data[k].get("name", ""), lv_data[k].get("intro", "")] for k in sorted(lv_data) if 101 <= int(k) <= 200]
            adv_miss = await pg.evaluate("""(advList)=>{
              const miss=[];
              for(const [l, nm, intr] of advList){
                if(nm && __kl.dil.cev(nm)===nm) miss.push('name:'+l+':'+nm);
                if(intr && __kl.dil.cev(intr)===intr) miss.push('intro:'+l);
              }
              for(const k of Object.keys(__kl.STORY)){
                for(const p of __kl.STORY[k]){
                  const tx=p[1].replace(/\\{A\\}/g,__kl.store.names.bulut).replace(/\\{L\\}/g,__kl.store.names.gunes);
                  if(__kl.dil.cev(tx)===tx) miss.push('story:'+k);
                }
              }
              return miss;
            }""", adv_list)
            if adv_miss:
                fails.append(f"adv_story_untranslated:{len(adv_miss)}:{adv_miss[:5]}")

            # TR <-> EN geçişi
            await pg.evaluate("()=>{__kl.dil.sec('tr')}"); await bekle(pg, 150)
            t1 = await pg.evaluate("()=>({l:__kl.dil.lang, t:document.title, p:document.getElementById('btnPlay').textContent})")
            await pg.evaluate("()=>{__kl.dil.sec('en')}"); await bekle(pg, 150)
            t2 = await pg.evaluate("()=>({l:__kl.dil.lang, t:document.title, p:document.getElementById('btnPlay').textContent})")
            if t1 != {"l": "tr", "t": "Labirent", "p": "OYNA"} or t2 != {"l": "en", "t": "Maze", "p": "PLAY"}:
                fails.append(f"toggle:{t1}->{t2}")

            await ctx.close()

            # 2) Yatay telefon & PC taşma kontrolü
            for tag, vp in [("yatay", {"width": 844, "height": 390}), ("pc", {"width": 1280, "height": 800})]:
                c2 = await br.new_context(viewport=vp, locale="en-US")
                p2 = await c2.new_page()
                p2.on("pageerror", lambda e: errs.append(str(e)))
                await p2.goto(url); await bekle(p2, 450)
                await tara(p2, f"{tag}_baslik", sonuc, overflows)
                await p2.evaluate("()=>{__kl.start(101)}"); await bekle(p2, 500)
                await tara(p2, f"{tag}_oyun", sonuc, overflows)
                await c2.close()

            await br.close()
    finally:
        if srv:
            srv.shutdown()

    tr_kalan = []
    for (d, tip, m) in sorted(sonuc):
        if m == "Türkçe":
            continue
        if any(p in m for p in PROPER_TR) and ("Level " in m or m in PROPER_TR):
            continue
        if set(m) & TR_CHARS or any(w.lower() in TR_WORDS and w.lower() not in ("en",) for w in WORD_RE.findall(m)):
            tr_kalan.append((d, tip, m))

    print(f"DIL_RAPOR esiz={len({m for (_, _, m) in sonuc})} cevrilmemis={len(tr_kalan)} tasma={len(overflows)} hata={len(errs)}")
    if tr_kalan:
        print("CEVRILMEMIS:", tr_kalan[:10])
    if overflows:
        print("TASMA:", overflows[:10])
    if fails:
        print("BASARISIZ:", fails)
    ok = not tr_kalan and not overflows and not errs and not fails
    print("DILSONUC", "OK" if ok else "HATA", errs[:3])
    raise SystemExit(0 if ok else 1)


asyncio.run(main())
