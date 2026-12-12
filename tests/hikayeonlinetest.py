"""İki tarayıcı: 1. bölüm giriş sahnesi ve sonraki dünya sahnesi hosttan misafire ulaşır."""
import asyncio, os
from playwright.async_api import async_playwright

URL = os.environ.get("KL_URL", "http://127.0.0.1:8766/_kl_test.html")
BROWSER = os.environ.get("KL_BROWSER_PATH", "/usr/bin/google-chrome")

async def main():
    async with async_playwright() as p:
        browser = await p.chromium.launch(executable_path=BROWSER, args=["--no-sandbox", "--mute-audio", "--use-gl=swiftshader", "--enable-unsafe-swiftshader"])
        context = await browser.new_context(viewport={"width": 900, "height": 700})
        await context.add_init_script(path=os.path.join(os.path.dirname(os.path.abspath(__file__)), "mockroom.js"))
        host, guest = await context.new_page(), await context.new_page()
        errors = []
        for page in (host, guest):
            page.on("pageerror", lambda error: errors.append(str(error)))
            await page.goto(URL, wait_until="domcontentloaded")
            await page.wait_for_timeout(400)
            await page.evaluate("()=>{__kl.storyTest=true; __kl.store.story=true; __kl.store.storySeen={}; document.querySelectorAll('.overlay').forEach(x=>x.hidden=true); document.getElementById('pickDuo').click();}")
        await host.wait_for_timeout(600)
        await host.evaluate("()=>document.getElementById('coopHost').click()")
        await guest.wait_for_timeout(1000)
        if await guest.locator(".coop-room").count() == 0:
            await guest.wait_for_timeout(1000)
        await guest.locator(".coop-room").first.click(timeout=5000)
        await host.wait_for_timeout(1200)
        await host.evaluate("()=>__kl.coopNext(1)")
        await host.wait_for_timeout(1400)
        await guest.wait_for_timeout(300)
        intro = await asyncio.gather(
            host.evaluate("()=>({open:!document.getElementById('ovStory').hidden,key:document.getElementById('storyCap').textContent,level:__kl.game&&__kl.game.level})"),
            guest.evaluate("()=>({open:!document.getElementById('ovStory').hidden,key:document.getElementById('storyCap').textContent,level:__kl.game&&__kl.game.level})")
        )
        for page in (host, guest):
            await page.evaluate("()=>{if(!document.getElementById('ovStory').hidden)document.getElementById('storySkip').click();}")
        await host.wait_for_function("()=>__kl.game&&__kl.game.online&&__kl.game.level===1",timeout=8000)
        await guest.wait_for_function("()=>__kl.game&&__kl.game.online&&__kl.game.level===1",timeout=8000)
        campaign = await asyncio.gather(
            host.evaluate("()=>{const g=__kl.game;return {role:g.online.role,level:g.level,size:g.size,grid:g.grid.map(r=>r.join('')).join('|'),objects:Object.keys(g.objects).sort().map(k=>k+':'+g.objects[k].type).join(';')}}"),
            guest.evaluate("()=>{const g=__kl.game;return {role:g.online.role,level:g.level,size:g.size,grid:g.grid.map(r=>r.join('')).join('|'),objects:Object.keys(g.objects).sort().map(k=>k+':'+g.objects[k].type).join(';')}}")
        )
        await host.evaluate("()=>__kl.storyCampaign(['c2a'])")
        await host.wait_for_timeout(450)
        next_scene = await asyncio.gather(
            host.evaluate("()=>({open:!document.getElementById('ovStory').hidden,title:document.getElementById('storyTitle').textContent,text:document.getElementById('storyCap').textContent})"),
            guest.evaluate("()=>({open:!document.getElementById('ovStory').hidden,title:document.getElementById('storyTitle').textContent,text:document.getElementById('storyCap').textContent})")
        )
        result = {"intro": intro, "campaign": campaign, "next": next_scene, "errors": errors[:4]}
        print(result)
        ok = all(x["open"] and x["level"] == 1 and "200" in intro[0]["key"] for x in intro) and intro[0]["key"] == intro[1]["key"] and campaign[0]["role"] == "host" and campaign[1]["role"] == "guest" and campaign[0]["level"] == campaign[1]["level"] == 1 and campaign[0]["grid"] == campaign[1]["grid"] and campaign[0]["objects"] == campaign[1]["objects"] and all(x["open"] for x in next_scene) and next_scene[0]["text"] == next_scene[1]["text"] and not errors
        print("HIKAYEONLINE", "OK" if ok else "HATA")
        await browser.close()
        raise SystemExit(0 if ok else 1)

asyncio.run(main())
