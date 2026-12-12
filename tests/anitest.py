"""Anı kartları (L17.4 / C2): bir dünyanın 10 bölümünde elmaslar toplanınca kart açılır; 3 yıldızlı eski bölümler sayılır;
son bölüm elmaslarla bitince "Yeni anı!" penceresi açılır (dünya sonu hikâyesi varsa ondan sonra); Koleksiyon'da 20 kart,
kilitliler tıklanmaz; açık kart sahnesi hatasız çizilir; İngilizcede kart metni çevrilir; telefonda taşma yok."""
import asyncio, os
from playwright.async_api import async_playwright
URL = os.environ.get("KL_URL", "http://127.0.0.1:8766/_kl_test.html")
BROWSER = os.environ.get("KL_BROWSER_PATH", "/usr/bin/google-chrome")
AKIS = """async ()=>{ const sleep=ms=>new Promise(r=>setTimeout(r,ms)); const r={}; const ov=id=>!document.getElementById(id)?.hidden;
 localStorage.clear(); __kl.store.story=false; __kl.store.aniGem={}; document.querySelectorAll('.overlay').forEach(x=>x.hidden=true);
 r.basta=!__kl.ani.acik(0);
 // eski oyuncu: Sezon 1 dünya 2'nin 10 bölümü 3 yıldız
 const m=__kl.store.mode||'easy'; __kl.store.progress[m]=__kl.store.progress[m]||{stars:{}}; for(let n=11;n<=20;n++) __kl.store.progress[m].stars[n]=3;
 r.ucYildiz=__kl.ani.acik(1);
 // dünya 1: 9 bölüm kayıtlı, 10. bölüm elmaslarla bitiyor
 for(let n=1;n<=9;n++) __kl.store.aniGem['s'+n]=1; r.dokuzKapali=!__kl.ani.acik(0);
 __kl.start(10); await sleep(500); document.querySelectorAll('.overlay').forEach(x=>x.hidden=true);
 const g=__kl.game; r.tur=g.kind+':'+g.level; g.totalShards=Math.max(1,g.totalShards||0); g.shards=g.totalShards;
 __kl.finish(true); await sleep(2400);
 r.yeniAcildi=ov('ovAni'); r.yeniYazi=!document.getElementById('aniYeni').hidden; r.cumle=document.getElementById('aniCumle').textContent;
 r.acik0=__kl.ani.acik(0); document.getElementById('aniKapat').click(); await sleep(200); r.kapandi=!ov('ovAni');
 document.querySelectorAll('.overlay').forEach(x=>x.hidden=true);
 document.getElementById('btnCollection').click(); await sleep(300);
 const bs=[...document.querySelectorAll('#aniList button')]; r.kart=bs.length; r.acikKart=bs.filter(b=>!b.classList.contains('kilitli')).length;
 r.sayac=document.getElementById('aniSayac').textContent;
 bs[5].click(); await sleep(200); r.kilitliTiklanmaz=!ov('ovAni');
 bs[1].click(); await sleep(600); r.kartAcik=ov('ovAni'); r.yeniYok=document.getElementById('aniYeni').hidden;
 const c=document.getElementById('aniCanvas'), x=c.getContext('2d').getImageData(c.width/2|0,c.height/2|0,1,1).data; r.cizildi=x[3]>0;
 const b=document.querySelector('#ovAni .ani-kutu').getBoundingClientRect(); r.sigar=b.left>=-1&&b.right<=innerWidth+1&&b.bottom<=innerHeight+1;
 document.getElementById('aniKapat').click(); return r; }"""
async def main():
    async with async_playwright() as p:
        br = await p.chromium.launch(executable_path=BROWSER, args=["--no-sandbox", "--mute-audio", "--use-gl=swiftshader", "--enable-unsafe-swiftshader"])
        pg = await br.new_page(viewport={"width": 390, "height": 844}); errs = []
        pg.on("pageerror", lambda e: errs.append(str(e)))
        await pg.goto(URL); await pg.wait_for_timeout(600)
        r = await pg.evaluate(AKIS)
        en = await pg.evaluate("async ()=>{ __kl.dil.sec('en'); await new Promise(r=>setTimeout(r,100)); __kl.ani.goster(0,false); await new Promise(r=>setTimeout(r,200)); const t=document.getElementById('aniCumle').textContent, h=document.getElementById('aniBaslik').textContent; document.getElementById('aniKapat').click(); __kl.dil.sec('tr'); return {t:t,h:h}; }")
        fails = [k for k in ("basta", "ucYildiz", "dokuzKapali", "yeniAcildi", "yeniYazi", "acik0", "kapandi", "kilitliTiklanmaz", "kartAcik", "yeniYok", "cizildi", "sigar") if r.get(k) is not True]
        if r.get("kart") != 20: fails.append("kart %s" % r.get("kart"))
        if r.get("acikKart") != 2: fails.append("acikKart %s" % r.get("acikKart"))
        if "tapınağın" not in r.get("cumle", ""): fails.append("cumle")
        if "temple" not in en["t"] or "Memory" not in en["h"]: fails.append("ingilizce %s" % en)
        print(r, en); print("ANISONUC", "OK" if not fails and not errs else "HATA", fails, errs[:3])
        await br.close()
asyncio.run(main())
