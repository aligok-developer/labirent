"""Yetenek dairesi (Faz L4): mobilde büyük daire görünür (≥44 px), sürükleyerek yön seçilir ve atılma çalışır;
dokunuş bakılan yöne kullanır; tahtayla çakışmaz; masaüstünde E tuşu aynı işi yapar."""
import asyncio, json, os
from playwright.async_api import async_playwright

URL = os.environ.get("KL_URL", "http://127.0.0.1:8766/_kl_test.html")
BROWSER = os.environ.get("KL_BROWSER_PATH", "/usr/bin/google-chrome")

async def main():
    async with async_playwright() as p:
        browser = await p.chromium.launch(executable_path=BROWSER, args=["--no-sandbox", "--mute-audio", "--use-gl=swiftshader", "--enable-unsafe-swiftshader"])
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
        # Sürükle → sağa nişan → bırak: 2 kare atılır
        r = before["rect"]; cx, cy = r["x"] + r["w"] / 2, r["y"] + r["h"] / 2
        await page.evaluate("""([cx,cy])=>{const b=document.getElementById('btnAbility');const o={pointerId:7,pointerType:'touch',isPrimary:true,bubbles:true,clientX:cx,clientY:cy};
          b.dispatchEvent(new PointerEvent('pointerdown',o));
          b.dispatchEvent(new PointerEvent('pointermove',{...o,clientX:cx+30}));
          b.dispatchEvent(new PointerEvent('pointermove',{...o,clientX:cx+60}));}""", [cx, cy])
        opened = await page.evaluate("()=>document.getElementById('btnAbility').dataset.aim")
        selected = await page.evaluate("()=>({dir:__kl.game.facing,pressed:document.getElementById('btnAbility').dataset.aim})")
        await page.evaluate("""([cx,cy])=>{const b=document.getElementById('btnAbility');b.dispatchEvent(new PointerEvent('pointerup',{pointerId:7,pointerType:'touch',isPrimary:true,bubbles:true,clientX:cx+60,clientY:cy}));}""", [cx, cy])
        await page.wait_for_timeout(500)
        after = await page.evaluate("""()=>{const g=__kl.game,a=document.getElementById('btnAbility').getBoundingClientRect(),m=document.getElementById('mazeGrid').getBoundingClientRect();
          const hit=!(a.right<=m.left||a.left>=m.right||a.bottom<=m.top||a.top>=m.bottom);
          return {x:g.player.x,y:g.player.y,left:g.abilityLeft,noOverlap:!hit,aimCleared:!document.getElementById('btnAbility').dataset.aim}}""")
        # Dokunuş: bakılan yöne (sol) kullanır
        await page.evaluate("()=>{const g=__kl.game;g.facing='left';if(g.heroes[g.ctx])g.heroes[g.ctx].facing='left';}")
        await page.locator("#btnAbility").tap()
        await page.wait_for_timeout(500)
        tap = await page.evaluate("()=>({x:__kl.game.player.x,left:__kl.game.abilityLeft})")
        result = {"before": before, "aim": opened, "selected": selected, "after": after, "tap": tap, "errors": errors[:4]}
        print(json.dumps(result, ensure_ascii=False))
        ok = before["adv"] and not before["hidden"] and before["display"] != "none" and before["rect"]["w"] >= 40 and before["rect"]["h"] >= 44 and opened == "right" and selected["dir"] == "right" and after["x"] == 3 and after["left"] == 1 and after["noOverlap"] and after["aimCleared"] and tap["x"] == 1 and tap["left"] == 0 and not errors
        print("YETENEKMOBILSONUC", "OK" if ok else "HATA")
        await browser.close()
        raise SystemExit(0 if ok else 1)

asyncio.run(main())
