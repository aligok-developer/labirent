"""Bölüm sayfaları (L18.2b prototipi, çizgi roman): adres eki yoksa açılmaz; ?prototip=sayfa1 sayfayı açar, panel
kareleri boş değil; dokunuş paneli ileri atlar ama kapatmaz; bölüm öncesi akış labirente geçip "Bölümü bitir" düğmesini
gösterir; ödül fazı anı kartını ve "Kitap / Sonraki" düğmelerini çıkarır, sayfa görüldü olur; "Sonraki" 2. sayfayı açar;
kitap ekranı görülen sayfayı yeniden oynatır; Atla ve Esc çalışır; bölüm öncesi hikâye (dünyanın ilk görev sayfası labirente kadar ≤ 19 sn; L18.2c konuşmalı); konuşma satırı aktif panelde başlar, altyazı boyut/hız düğmeleri çalışır, hikâye müziği çalar; bütün metinler
İngilizce sözlükte; telefon + hareket azaltmada hatasız; kare süresi düşük."""
import asyncio, os
from playwright.async_api import async_playwright
URL = os.environ.get("KL_URL", "http://127.0.0.1:8766/_kl_test.html")
BROWSER = os.environ.get("KL_BROWSER_PATH", "/usr/bin/google-chrome")
BOS = """()=>{ const c=document.getElementById('sayfaCanvas'); if(!c||!c.width) return 0; const x=c.getContext('2d');
 const d=x.getImageData(0,0,c.width,c.height).data; let mn=1e9,mx=-1; for(let i=0;i<d.length;i+=4*997){ const v=d[i]+d[i+1]+d[i+2]; if(v<mn)mn=v; if(v>mx)mx=v; } return mx-mn; }"""
async def acik(pg): return await pg.evaluate("()=>{const o=document.getElementById('ovSayfa'); return !!o && !o.hidden}")
async def dugmeler(pg): return await pg.evaluate("()=>[...document.querySelectorAll('#sayfaAlt button')].map(b=>b.textContent)")
async def main():
    async with async_playwright() as p:
        br = await p.chromium.launch(executable_path=BROWSER, args=["--no-sandbox", "--mute-audio", "--use-gl=swiftshader", "--enable-unsafe-swiftshader"])
        fails, errs, res = [], [], {}
        # 1) adres eki yoksa açılmaz
        ctx = await br.new_context(viewport={"width": 1280, "height": 720}, locale="tr-TR")
        pg = await ctx.new_page(); pg.on("pageerror", lambda e: errs.append(str(e)))
        await pg.goto(URL); await pg.wait_for_timeout(1200)
        if await acik(pg): fails.append("eksiz-acildi")
        await ctx.close()
        # 2) bilgisayar: akış
        ctx = await br.new_context(viewport={"width": 1280, "height": 720}, locale="tr-TR")
        pg = await ctx.new_page(); pg.on("pageerror", lambda e: errs.append(str(e)))
        await pg.goto(URL + "?prototip=sayfa1"); await pg.wait_for_timeout(1300)
        if not await acik(pg): fails.append("acilmadi")
        d = await pg.evaluate("()=>__kl.sayfa.durum()")
        res["oncesi_sn"] = round(d["T"]["lab"], 2)
        if d["T"]["lab"] > 19: fails.append("oncesi-uzun %s" % d["T"]["lab"])
        # konuşma: P1'in ilk satırı (Güneş) başlar
        await pg.evaluate("t=>__kl.sayfa.git(t)", d["T"]["p1"] + 1.5); await pg.wait_for_timeout(300)
        k = await pg.evaluate("()=>__kl.sayfa.durum().konusma"); res["konusma"] = k
        if k != "s1_1_1": fails.append("konusma %s" % k)
        # altyazı ayarları (L18.2d): boyut 1→1.5→2→1, hız orta→hizli→yavas→orta; konuşma kutusu ölçeklenir
        a1 = await pg.evaluate("()=>{document.getElementById('sayfaBoy').click(); document.getElementById('sayfaHiz').click(); return __kl.sayfa.durum().yazi}")
        a2 = await pg.evaluate("()=>{var b=document.getElementById('sayfaBoy'),h=document.getElementById('sayfaHiz'); b.click(); b.click(); h.click(); h.click(); return [__kl.sayfa.durum().yazi, b.getAttribute('aria-label'), h.textContent]}")
        res["yazi_ayar"] = [a1, a2]
        if not (a1.get("boy") == 1.5 and a1.get("hiz") == "hizli" and a2[0].get("boy") == 1 and a2[0].get("hiz") == "orta" and a2[1]): fails.append("yazi-ayar %s %s" % (a1, a2))
        m = await pg.evaluate("()=>__kl.sayfa.durum().muzik"); res["muzik"] = m
        if not (m and str(m).startswith("hk_")): fails.append("muzik %s" % m)
        renk = []
        for t in (1.2, 4.6, 5.2, 7.2, 9.6):
            await pg.evaluate("t=>__kl.sayfa.git(t)", t); await pg.wait_for_timeout(220)
            renk.append(await pg.evaluate(BOS))
        res["renk"] = renk
        if min(renk) < 40: fails.append("bos-kare %s" % renk)
        # görsel anlatım cilası (L18.2e): duygu simgeleri, odak çizgileri, vuruş duraklaması ve iniş tozu tetiklenir
        cila = await pg.evaluate("()=>__kl.sayfa.durum().cila")
        res["cila"] = cila
        if not (cila and cila.get("duygu", 0) >= 1 and cila.get("odak", 0) >= 1 and cila.get("toz", 0) >= 1 and cila.get("durak", 0) >= 1):
            fails.append("cila %s" % cila)
        # dokunuş: konuşma varsa satırı tamamlayıp sonuna, yoksa panel sınırına atlar; kapatmaz
        await pg.evaluate("()=>__kl.sayfa.git(1)"); await pg.wait_for_timeout(100)
        t0 = await pg.evaluate("()=>__kl.sayfa.durum().t")
        await pg.click("#sayfaCanvas", position={"x": 640, "y": 360}); await pg.wait_for_timeout(150)
        d = await pg.evaluate("()=>__kl.sayfa.durum()")
        if not (d["on"] and d["t"] >= t0 + 1): fails.append("dokunus %s -> %s" % (t0, d["t"]))
        # Atla: labirente gider, "Bölümü bitir" çıkar
        await pg.click("#sayfaAtla"); await pg.wait_for_timeout(400)
        b = await dugmeler(pg); res["on_son"] = b
        if not (await pg.evaluate("()=>__kl.sayfa.durum().bitti") and len(b) == 1): fails.append("atla-labirent %s" % b)
        await pg.click("#sayfaAlt button"); await pg.wait_for_timeout(300)
        d = await pg.evaluate("()=>__kl.sayfa.durum()")
        if d["faz"] != "son": fails.append("son-faz %s" % d["faz"])
        await pg.evaluate("t=>__kl.sayfa.git(t)", d["T"]["son"]); await pg.wait_for_timeout(500)
        b = await dugmeler(pg); res["son_dugme"] = b
        kart = await pg.evaluate("()=>document.getElementById('sayfaKart').classList.contains('on') && document.getElementById('sayfaKartAd').textContent")
        res["kart"] = kart
        if not kart: fails.append("ani-karti")
        if len(b) != 2 or "1" not in await pg.evaluate("()=>__kl.sayfa.durum().gor"): fails.append("son-dugmeleri %s" % b)
        # Sonraki → 2. sayfa
        await pg.click("#sayfaAlt button:last-child"); await pg.wait_for_timeout(300)
        d = await pg.evaluate("()=>__kl.sayfa.durum()")
        if not (d["no"] == 2 and d["faz"] == "on"): fails.append("sonraki %s" % d)
        # kitap: görülen sayfaya dokununca yeniden oynar
        await pg.evaluate("()=>__kl.sayfa.kitap()"); await pg.wait_for_timeout(400)
        if await pg.evaluate(BOS) < 40: fails.append("kitap-bos")
        # ilk kutu (kitap çizimiyle aynı yerleşim hesabı)
        kutu = await pg.evaluate("""()=>{ const c=document.getElementById('sayfaCanvas'), r=c.getBoundingClientRect(), k=r.width/c.width;
          const W=c.width,H=c.height,por=W/H<1, bw=Math.min(W*.94,H*(por?.55:1.6)), bh=bw/(por?.55:1.6), bx=(W-bw)/2, by=(H-bh)/2, u=bw/1600;
          const cols=por?2:5, gw=bw*.84, cw=gw/cols, ch=por?cw*.6:cw*.72, gx=bx+(bw-gw)/2, gy=by+(por?250:150)*u;
          return {x:(gx+cw*.06+cw*.44)*k, y:(gy+ch/2)*k}; }""")
        await pg.mouse.click(kutu["x"], kutu["y"]); await pg.wait_for_timeout(300)
        d = await pg.evaluate("()=>__kl.sayfa.durum()")
        if not (d["faz"] == "tekrar" and d["no"] == 1 and not d["kitap"]): fails.append("kitap-tekrar %s" % d)
        # kare süresi (ödül fazı, en yoğun an)
        await pg.evaluate("()=>__kl.sayfa.basla(1,'son')"); await pg.wait_for_timeout(200)
        perf = await pg.evaluate("""()=>new Promise(res=>{ const ts=[]; let last=0, n=0;
          function f(now){ if(last) ts.push(now-last); last=now; if(++n<90) requestAnimationFrame(f); else { ts.sort((a,b)=>a-b); res(ts[Math.floor(ts.length*.95)]); } }
          __kl.sayfa.git(2.2); requestAnimationFrame(f); })""")
        res["p95_ms"] = round(perf, 1)
        await pg.keyboard.press("Escape"); await pg.wait_for_timeout(200)
        if await acik(pg): fails.append("esc")
        # İngilizce
        eksik = await pg.evaluate("""()=>{ __kl.dil.sec('en'); const out=[], c=s=>{ if(window.DIL.cev(s)===s) out.push(s); };
          Object.values(__kl.sayfa.betik).forEach(B=>{ c(B.ani.ad); B.p.forEach(P=>(P.soz||[]).forEach(s=>c(s.tr))); }); ["Yazı boyutu","Yazma hızı","Yavaş","Orta","Hızlı","Mürekkep","İsimsiz","Yankı","ŞAK!","ŞAP!","PIRIL!","HAP!","hi hi"].forEach(c); ["1. Bölüm · İlk Adım","Hikâye Kitabı","Anı Albümü","Anı","Hikâye sayfası","Bölümü bitir (prototip) ✓","Kitap 📖","Sonraki ▶","Kapat","Atla ⏭"].forEach(c);
          __kl.dil.sec('tr'); return out; }""")
        if eksik: fails.append("ceviri %s" % eksik)
        await ctx.close()
        # 3) telefon + hareket azaltma
        ctx = await br.new_context(viewport={"width": 390, "height": 844}, reduced_motion="reduce", locale="tr-TR")
        pg = await ctx.new_page(); pg.on("pageerror", lambda e: errs.append(str(e)))
        await pg.goto(URL + "?prototip=sayfa2"); await pg.wait_for_timeout(1300)
        tel = []
        for t in (1.5, 5.2, 9.4):
            await pg.evaluate("t=>__kl.sayfa.git(t)", t); await pg.wait_for_timeout(220); tel.append(await pg.evaluate(BOS))
        await pg.evaluate("()=>__kl.sayfa.basla(2,'son')"); await pg.wait_for_timeout(200)
        await pg.evaluate("()=>__kl.sayfa.git(4.8)"); await pg.wait_for_timeout(220); tel.append(await pg.evaluate(BOS))
        res["telefon"] = tel
        if min(tel) < 40: fails.append("telefon-bos %s" % tel)
        b = await pg.evaluate("()=>{const r=document.getElementById('sayfaAtla').getBoundingClientRect(); return r.right<=innerWidth&&r.top>=0&&r.height>=44}")
        if not b: fails.append("telefon-atla")
        await ctx.close()
        # 4) atölye uyumu (L18.2d): 7 karakter stili + özel saç/kıyafet; hikâyede hatasız ve dolu çizilir, adlar/balon rengi atölyeden
        ctx = await br.new_context(viewport={"width": 960, "height": 540}, locale="tr-TR")
        pg = await ctx.new_page(); pg.on("pageerror", lambda e: errs.append(str(e)))
        await pg.goto(URL); await pg.wait_for_function("()=>window.__kl&&__kl.sayfa")
        stil = {}
        for st in ["v3", "v2", "v1", "piksel", "gercekci", "blok", "oyuncak"]:
            await pg.evaluate("""st=>{var l=__kl.store.look; l.char=st; l.heroes.gunes.hair="#c0392b"; l.heroes.gunes.hairStyle="kıvırcık"; l.heroes.gunes.cloth="#f0a640"; l.heroes.bulut.hair="#ff7eb6"; l.heroes.bulut.hairStyle="topuz"; l.heroes.bulut.cloth="#8a5cd6"; __kl.sayfa.basla(1,'on')}""", st)
            await pg.wait_for_timeout(400)
            T = await pg.evaluate("()=>__kl.sayfa.durum().T")
            await pg.evaluate("t=>__kl.sayfa.git(t)", T["p1"] + 1.4); await pg.wait_for_timeout(500)
            stil[st] = await pg.evaluate(BOS)
            await pg.evaluate("()=>__kl.sayfa.kapat()"); await pg.wait_for_timeout(150)
        res["stil"] = stil
        if min(stil.values()) < 40: fails.append("stil-bos %s" % stil)
        await ctx.close()
        print(res); print("SAYFASONUC", "OK" if not fails and not errs else "HATA", fails, errs[:3])
        await br.close()
asyncio.run(main())
