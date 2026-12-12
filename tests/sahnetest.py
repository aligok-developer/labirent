"""Sahne yönetmeni (L18.2 prototipi, açılış sahnesi): ?prototip=acilis tam ekran sahneyi açar, adres eki yoksa açmaz;
farklı anlarda tuval boş değil; konuşma balonu dokununca tamamlanır; sahne sonunda "Yeniden izle / Devam" çıkar,
"Yeniden izle" baştan oynatır, "Atla" ve Esc kapatır; bütün replikler İngilizce sözlükte; hareket azaltmada ve telefonda hatasız."""
import asyncio, os
from playwright.async_api import async_playwright
URL = os.environ.get("KL_URL", "http://127.0.0.1:8766/_kl_test.html")
BROWSER = os.environ.get("KL_BROWSER_PATH", "/usr/bin/google-chrome")
BOS = """()=>{ const c=document.getElementById('sahneCanvas'); if(!c||!c.width) return 0; const x=c.getContext('2d');
 const d=x.getImageData(0,0,c.width,c.height).data; let mn=1e9,mx=-1; for(let i=0;i<d.length;i+=4*997){ const v=d[i]+d[i+1]+d[i+2]; if(v<mn)mn=v; if(v>mx)mx=v; } return mx-mn; }"""
async def acik(pg): return await pg.evaluate("()=>{const o=document.getElementById('ovSahne'); return !!o && !o.hidden}")
async def main():
    async with async_playwright() as p:
        br = await p.chromium.launch(executable_path=BROWSER, args=["--no-sandbox", "--mute-audio", "--use-gl=swiftshader", "--enable-unsafe-swiftshader"])
        fails, errs, res = [], [], {}
        # 1) adres eki yoksa sahne açılmaz
        pg = await br.new_page(viewport={"width": 1280, "height": 720})
        pg.on("pageerror", lambda e: errs.append(str(e)))
        await pg.goto(URL); await pg.wait_for_timeout(1200)
        if await acik(pg): fails.append("eksiz-acildi")
        await pg.close()
        # 2) bilgisayar: oynatma, kareler, balon, son, yeniden, atla
        pg = await br.new_page(viewport={"width": 1280, "height": 720})
        pg.on("pageerror", lambda e: errs.append(str(e)))
        await pg.goto(URL + "?prototip=acilis"); await pg.wait_for_timeout(1400)
        if not await acik(pg): fails.append("acilmadi")
        renk = []
        for t in (3, 9.5, 18.6, 21.2, 22.8, 27.6, 34):
            await pg.evaluate("t=>__kl.sahne.git(t)", t); await pg.wait_for_timeout(260)
            renk.append(await pg.evaluate(BOS))
        res["renk"] = renk
        if min(renk) < 40: fails.append("bos-kare %s" % renk)
        # balon: yazılırken dokununca tamamlanır (durum bozulmaz, hata yok)
        await pg.evaluate("()=>__kl.sahne.git(8.45)"); await pg.wait_for_timeout(60)
        await pg.click("#sahneCanvas", position={"x": 640, "y": 360}); await pg.wait_for_timeout(120)
        d = await pg.evaluate("()=>__kl.sahne.durum()")
        if not d["on"]: fails.append("tiklama-kapatti")
        # son: düğmeler çıkar
        await pg.evaluate("()=>__kl.sahne.git(36.95)"); await pg.wait_for_timeout(600)
        son = await pg.evaluate("()=>!document.getElementById('sahneSon').hidden && __kl.sahne.durum().bitti")
        res["son"] = son
        if not son: fails.append("son-dugmeleri")
        await pg.click("#sahneYeniden"); await pg.wait_for_timeout(400)
        d = await pg.evaluate("()=>__kl.sahne.durum()")
        if not (d["on"] and d["t"] < 2 and not d["bitti"]): fails.append("yeniden %s" % d)
        await pg.click("#sahneAtla"); await pg.wait_for_timeout(200)
        if await acik(pg): fails.append("atla")
        await pg.evaluate("()=>__kl.sahne.oynat('acilis')"); await pg.wait_for_timeout(300)
        await pg.keyboard.press("Escape"); await pg.wait_for_timeout(200)
        if await acik(pg): fails.append("esc")
        # İngilizce: bütün replikler ve başlıklar sözlükte
        eksik = await pg.evaluate("""()=>{ const B=__kl.sahne.betik.acilis, out=[]; __kl.dil.sec('en');
          B.soz.forEach(s=>{ if(window.DIL.cev(s.tr)===s.tr) out.push(s.tr); }); B.baslik.forEach(b=>{ if(window.DIL.cev(b[2])===b[2]) out.push(b[2]); });
          __kl.dil.sec('tr'); return out; }""")
        if eksik: fails.append("ceviri %s" % eksik)
        await pg.close()
        # 3) telefon + hareket azaltma
        ctx = await br.new_context(viewport={"width": 390, "height": 844}, reduced_motion="reduce")
        pg = await ctx.new_page(); pg.on("pageerror", lambda e: errs.append(str(e)))
        await pg.goto(URL + "?prototip=acilis"); await pg.wait_for_timeout(1400)
        tel = []
        for t in (6.5, 22.4, 30):
            await pg.evaluate("t=>__kl.sahne.git(t)", t); await pg.wait_for_timeout(260); tel.append(await pg.evaluate(BOS))
        res["telefon"] = tel
        if min(tel) < 40: fails.append("telefon-bos %s" % tel)
        b = await pg.evaluate("()=>{const r=document.getElementById('sahneAtla').getBoundingClientRect(); return r.right<=innerWidth&&r.top>=0&&r.height>=44}")
        if not b: fails.append("telefon-atla")
        await ctx.close()
        print(res); print("SAHNESONUC", "OK" if not fails and not errs else "HATA", fails, errs[:3])
        await br.close()
asyncio.run(main())
