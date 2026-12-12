import asyncio, sys, json
from playwright.async_api import async_playwright
import os
URL=os.environ.get("KL_URL","http://127.0.0.1:8766/_kl_test.html")
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path=os.environ.get("KL_BROWSER_PATH", "/usr/bin/google-chrome"),args=["--no-sandbox", "--mute-audio","--use-gl=angle","--use-angle=swiftshader","--enable-unsafe-swiftshader"])
    out={}
    for name in ["iPhone 13","Pixel 7","iPhone SE","Galaxy Tab S4"]:
      for land in [False,True]:
        dev=dict(p.devices[name]); 
        if land: dev["viewport"]={"width":dev["viewport"]["height"],"height":dev["viewport"]["width"]}
        dev.pop("default_browser_type",None)
        ctx=await b.new_context(**dev); pg=await ctx.new_page()
        errs=[]; pg.on("pageerror",lambda e:errs.append(str(e)))
        await pg.goto(URL, wait_until="domcontentloaded", timeout=15000); await pg.wait_for_timeout(600)
        await pg.evaluate("()=>__kl.start(171)"); await pg.wait_for_timeout(1800)
        p0=await pg.evaluate("()=>[__kl.game.player.x,__kl.game.player.y]")
        # dokunmatik: sağ ok düğmesine dokun
        btn=await pg.query_selector("[data-maze-dir='right']")
        if btn:
          try:
            await btn.tap(timeout=3000); await pg.wait_for_timeout(400); await btn.tap(timeout=3000); await pg.wait_for_timeout(400)
          except Exception as e:
            errs.append("dokunma: " + str(e)[:160])
        p1=await pg.evaluate("()=>[__kl.game.player.x,__kl.game.player.y]")
        ov=await pg.evaluate("()=>document.documentElement.scrollWidth>innerWidth+1")
        lay=await pg.evaluate("()=>{const l=document.querySelector('.kl-hd-layer');return l&&l.dataset.engine}")
        key=f"{name}{' yatay' if land else ''}"
        await pg.screenshot(path=os.environ.get("KL_SHOTS","/tmp")+f"/mob_{key.replace(' ','_')}.png")
        out[key]={"btn":bool(btn),"hareket":p0!=p1,"tasma":ov,"motor":lay,"hata":errs}
        await ctx.close()
    print(json.dumps(out,ensure_ascii=False))
    ok=all(v["btn"] and v["hareket"] and not v["tasma"] and v["motor"] in ("pixi","2d") and not v["hata"] for v in out.values())
    print("MOBILSONUC", "OK" if ok else "HATA"); await b.close()
asyncio.run(main())
