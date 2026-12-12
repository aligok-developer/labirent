"""Faz H1: renk körlüğü simgeleri, yön tuşu konumu (sol/orta/sağ el), oyun kolu eşlemesi (tek/iki kol, menüde gezinme)."""
import os, asyncio
from playwright.async_api import async_playwright
URL = os.environ.get("KL_URL", "http://127.0.0.1:8766/_kl_test.html")
JS = """async ()=>{ const sleep=ms=>new Promise(r=>setTimeout(r,ms)); const o={}; const q=s=>document.querySelectorAll(s).length;
 let lv=0; for(let l=101;l<=200&&!lv;l++){ __kl.start(l); await sleep(40); if(Object.values(__kl.game.objects).some(x=>x.type==='pplate')) lv=l; }
 o.lv=lv; await sleep(200); o.symOn=q('#mazeGrid .er-sym');
 document.getElementById('tglCb').click(); __kl.start(lv); await sleep(200); o.symOff=q('#mazeGrid .er-sym'); document.getElementById('tglCb').click();
 // el
 document.querySelector('[data-ctl=pad]').click(); document.querySelector('#erHand [data-el=sol]').click(); const d=document.querySelector('.maze-dpad'); __kl.start(101); await sleep(200);
 const r1=d.getBoundingClientRect(); o.sol=document.body.classList.contains('el-sol'); o.solX=Math.round(r1.left);
 document.querySelector('#erHand [data-el=sag]').click(); await sleep(50); const r2=d.getBoundingClientRect(); o.sagX=Math.round(r2.left);
 document.querySelector('#erHand [data-el=orta]').click(); document.querySelector('[data-ctl=edge]').click();
 // kol: tek kol, ikili bölüm
 __kl.start(101); await sleep(300); const g=__kl.game; g.started=true; document.querySelectorAll('.overlay').forEach(x=>x.hidden=true);
 const ec=document.getElementById('edgeCoach'); if(ec) ec.hidden=true;
 const P=i=>{const gg=__kl.game; const h=i===gg.ctx?gg.player:gg.heroes[i]; return h.x+','+h.y;};
 __kl.erPadN(1); const a0=P(0); __kl.erPress(0,'right'); await sleep(250); o.pad1move=P(0)!==a0;
 __kl.erPress(0,'a'); await sleep(80); o.swap=(__kl.game.activeHero||0)===1; const b0=P(1); __kl.erPress(0,'left'); await sleep(250); o.pad1hero2=P(1)!==b0;
 __kl.erPadN(2); const b1=P(1); __kl.erPress(1,'right'); await sleep(250); o.pad2=P(1)!==b1;
 __kl.erPress(0,'start'); await sleep(100); o.pause=!document.getElementById('ovPause').hidden;
 const f0=document.activeElement; __kl.erPress(0,'down'); await sleep(30); o.menuFocus=document.activeElement!==f0 && document.getElementById('ovPause').contains(document.activeElement);
 __kl.erPress(0,'b'); await sleep(100); o.unpause=document.getElementById('ovPause').hidden;
 return o; }"""
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=os.environ.get("KL_BROWSER_PATH", "/usr/bin/google-chrome"), args=["--no-sandbox", "--mute-audio"])
        pg = await b.new_page(viewport={"width": 390, "height": 844}, has_touch=True, is_mobile=True)
        errs = []; pg.on("pageerror", lambda e: errs.append(str(e)))
        await pg.goto(URL); await pg.wait_for_timeout(500)
        o = await pg.evaluate(JS); print(o)
        ok = o["lv"] and o["symOn"] > 0 and o["symOff"] == 0 and o["sol"] and o["solX"] < o["sagX"] - 40 and all(o[k] for k in ("pad1move", "swap", "pad1hero2", "pad2", "pause", "menuFocus", "unpause"))
        print("ERISIMSONUC", "OK" if ok and not errs else "HATA", errs[:3])
        await b.close()
asyncio.run(main())
