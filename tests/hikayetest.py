"""Hikâye testi: online kampanyada 1–200 dünya başı/sonu, atla, ayar ve final;
41 sahnenin 83 paneli hatasız çiziliyor; telefon (dikey/yatay) ve bilgisayarda taşma yok."""
import os, asyncio
from playwright.async_api import async_playwright
URL = os.environ.get("KL_URL", "http://127.0.0.1:8766/_kl_test.html")
SHOTS = os.environ.get("KL_SHOTS", "/tmp/kl_shots")
FLOW = """async ()=>{ const sleep=ms=>new Promise(r=>setTimeout(r,ms)); const o={}; const ov=()=>!document.getElementById('ovStory').hidden;
 localStorage.clear(); __kl.storyTest=true; __kl.store.storySeen={}; __kl.store.story=true;
 __kl.start(101); await sleep(300); o.introOpen=ov(); o.introBeforeGame=!(__kl.game&&__kl.game.adv&&__kl.game.adv.level===101);
 o.cap1=document.getElementById('storyCap').textContent;
 document.getElementById('storyNext').click(); await sleep(50); document.getElementById('storyNext').click(); await sleep(300);
 o.closed=!ov(); o.gameStarted=Boolean(__kl.game&&__kl.game.adv&&__kl.game.adv.level===101);
 __kl.start(101); await sleep(200); o.noRepeat=!ov();
 __kl.start(111); await sleep(200); o.intro2=ov(); document.getElementById('storySkip').click(); await sleep(250); o.skipStarts=Boolean(__kl.game&&__kl.game.adv&&__kl.game.adv.level===111)&&!ov();
 __kl.store.story=false; __kl.start(121); await sleep(200); o.offNoStory=!ov()&&__kl.game.adv.level===121; __kl.store.story=true;
 __kl.storyShow(['g20b','final']); await sleep(100); let n=0; while(ov()&&n<10){ document.getElementById('storyNext').click(); n++; await sleep(30);} o.finalPanels=n;
 __kl.storyList(); await sleep(50); o.listItems=document.querySelectorAll('#storyList button').length; document.getElementById('storySkip').click();
 __kl.storyTest=false; return o; }"""
ALL = """async ()=>{ const sleep=ms=>new Promise(r=>setTimeout(r,ms)); let panels=0; __kl.storyTest=true;
 for (const k of Object.keys(__kl.STORY)) { __kl.storyShow([k]); for (let p=0;p<__kl.STORY[k].length;p++){ await sleep(60); panels++; if(p<__kl.STORY[k].length-1) document.getElementById('storyNext').click(); } document.getElementById('storySkip').click(); }
 __kl.storyTest=false; return panels; }"""
FIT = """()=>{ const b=document.querySelector('#ovStory .story-box').getBoundingClientRect(); return {w:b.width,h:b.height,ok:b.top>=-1&&b.left>=-1&&b.bottom<=innerHeight+1&&b.right<=innerWidth+1}; }"""
async def main():
    async with async_playwright() as p:
        br = await p.chromium.launch(executable_path=os.environ.get("KL_BROWSER_PATH", "/usr/bin/google-chrome"), args=["--no-sandbox", "--mute-audio", "--use-gl=swiftshader", "--enable-unsafe-swiftshader"])
        errs = []; res = {}; fails = []
        for name, vp in [("tel", {"width": 390, "height": 844}), ("yatay", {"width": 844, "height": 390}), ("pc", {"width": 1280, "height": 800})]:
            pg = await br.new_page(viewport=vp)
            pg.on("pageerror", lambda e: errs.append(str(e)))
            pg.on("console", lambda m: m.type == "error" and "GL Driver" not in m.text and errs.append(m.text[:200]))
            await pg.goto(URL); await pg.wait_for_timeout(500)
            if name == "tel":
                res["akis"] = await pg.evaluate(FLOW); res["panel"] = await pg.evaluate(ALL)
                f = res["akis"]
                for k in ("introOpen", "introBeforeGame", "closed", "gameStarted", "noRepeat", "intro2", "skipStarts", "offNoStory"):
                    if not f.get(k): fails.append(k)
                if f.get("finalPanels") != 5: fails.append("final %s" % f.get("finalPanels"))
                if f.get("listItems", 0) < 4: fails.append("liste %s" % f.get("listItems"))
                if res["panel"] != 83: fails.append("panel %s" % res["panel"])
                keys = await pg.evaluate("()=>Object.keys(__kl.STORY)")
                if len(keys) != 41 or not all(k in keys for k in ("coopIntro", "c10b", "g11a", "g20b", "final")): fails.append("hikaye araligi %s" % len(keys))
            await pg.evaluate("()=>{__kl.storyTest=true; __kl.storyShow(['g18a']);}"); await pg.wait_for_timeout(700)
            fit = await pg.evaluate(FIT); res[name] = fit
            if not fit["ok"]: fails.append("tasma " + name)
            os.makedirs(SHOTS, exist_ok=True); await pg.screenshot(path=SHOTS + "/hikaye_" + name + ".png")
            await pg.close()
        print(res)
        print("HIKAYESONUC", "OK" if not fails and not errs else "HATA", fails, errs[:4])
        await br.close()
asyncio.run(main())
