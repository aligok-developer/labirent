"""Mobil web yetenek çarkı: Macera yeteneği görünür, yön seçilir ve atılma çalışır."""
import asyncio, json, os
from playwright.async_api import async_playwright

URL = os.environ.get("KL_URL", "http://127.0.0.1:8766/_kl_test.html")
BROWSER = os.environ.get("KL_BROWSER_PATH", "/usr/bin/google-chrome")

async def main():
    async with async_playwright() as p:
        browser = await p.chromium.launch(executable_path=BROWSER, args=["--no-sandbox", "--use-gl=swiftshader", "--enable-unsafe-swiftshader"])
        context = await browser.new_context(viewport={"width": 390, "height": 844}, device_scale_factor=2, has_touch=True, is_mobile=True)
        page = await context.new_page()
        errors = []
        page.on("pageerror", lambda e: errors.append(str(e)))
        await page.goto(URL, wait_until="domcontentloaded")
        await page.wait_for_timeout(500)
        await page.evaluate("()=>{document.querySelectorAll('.overlay').forEach(x=>x.hidden=true); __kl.start(171);}")
        await page.wait_for_timeout(700)
        before = await page.evaluate("""()=>{
          const g=__kl.game, b=document.getElementById('btnAbility'), r=b.getBoundingClientRect();
          g.started=true; g.paused=false; g.complete=false; g.transitioning=false; g.abilityLeft=2;
          g.player.x=1; g.player.y=1; g.prevCell={x:1,y:1}; g.facing='down';
          if(g.heroes[g.ctx]) {g.heroes[g.ctx].x=1;g.heroes[g.ctx].y=1;g.heroes[g.ctx].facing='down';}
          [[1,1],[2,1],[3,1]].forEach(([x,y])=>{g.grid[y][x]=0;delete g.objects[x+','+y];});
          return {adv:Boolean(g.adv), hidden:b.hidden, display:getComputedStyle(b).display, rect:{x:r.x,y:r.y,w:r.width,h:r.height}, wheel:!!document.getElementById('abilityWheel')};
        }""")
        await page.locator("#btnAbility").tap()
        await page.wait_for_timeout(80)
        opened = await page.evaluate("()=>!document.getElementById('abilityWheel').hidden")
        await page.locator("#abilityWheel [data-wheel-dir=right]").tap()
        await page.wait_for_timeout(60)
        selected = await page.evaluate("()=>({dir:__kl.game.facing,pressed:document.querySelector('#abilityWheel [data-wheel-dir=right]').getAttribute('aria-pressed')})")
        await page.locator("#abilityWheelUse").tap()
        await page.wait_for_timeout(500)
        after = await page.evaluate("()=>({x:__kl.game.player.x,y:__kl.game.player.y,left:__kl.game.abilityLeft,wheelHidden:document.getElementById('abilityWheel').hidden})")
        result = {"before": before, "opened": opened, "selected": selected, "after": after, "errors": errors[:4]}
        print(json.dumps(result, ensure_ascii=False))
        ok = before["adv"] and not before["hidden"] and before["display"] != "none" and before["rect"]["w"] >= 40 and opened and selected["dir"] == "right" and selected["pressed"] == "true" and after["x"] == 3 and after["left"] == 1 and after["wheelHidden"] and not errors
        print("YETENEKMOBILSONUC", "OK" if ok else "HATA")
        await browser.close()
        raise SystemExit(0 if ok else 1)

asyncio.run(main())
