import os
import asyncio, json
from playwright.async_api import async_playwright
IDS=["gems","mirror","sled","hide","rhythm","sumo","paint","tag","tron"]
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path=os.environ.get("KL_BROWSER_PATH", "/usr/bin/google-chrome"),args=["--no-sandbox", "--mute-audio"])
    pg=await (await b.new_context(viewport={"width":390,"height":844},device_scale_factor=2)).new_page(); errs=[]
    pg.on("pageerror",lambda e:errs.append(str(e)))
    await pg.goto(os.environ.get("KL_URL","http://127.0.0.1:8766/_kl_test.html")); await pg.wait_for_timeout(300)
    for id in IDS+["final"]:
      r=await pg.evaluate("""async(id)=>{const sl=ms=>new Promise(r=>setTimeout(r,ms)); document.querySelectorAll('.overlay').forEach(o=>o.hidden=true);
        __kl.mini(id,'bot'); await sl(150); const g=__kl.game; if(!g||!g.mini) return {err:'nostart'}; g.timeLimit=Math.min(g.timeLimit,7);
        const D=[[1,0],[0,1],[-1,0],[0,-1]];
        for(let t=0;t<60 && !g.complete;t++){ __kl.use(0); g.activeHero=0; const d=D[Math.floor(Math.random()*4)]; __kl.move(d[0],d[1]); await sl(130); }
        await sl(1500);
        return {id:g.mini.id, complete:g.complete, scores:g.race.scores, title:document.getElementById('resultTitle').textContent, sub:document.getElementById('resultSub').textContent, next:document.getElementById('resNext').dataset.action, seconds:g.seconds};}""", id)
      print(json.dumps(r,ensure_ascii=False))
    r=await pg.evaluate("""async()=>{const sl=ms=>new Promise(r=>setTimeout(r,ms)); const out=[]; for(let k=0;k<2;k++){ const b=document.getElementById('resNext'); out.push(b.dataset.action); b.click(); await sl(200); const g=__kl.game; g.timeLimit=3; for(let t=0;t<30&&!g.complete;t++){ __kl.use(0); __kl.move(1,0); await sl(130);} await sl(1500); out.push(document.getElementById('resultTitle').textContent+' | '+document.getElementById('resultNote').textContent); } return out;}""")
    print(r)
    for id in ("mirror","paint","tag","tron","rhythm","sled"):
      await pg.evaluate("()=>document.querySelectorAll('.overlay').forEach(o=>o.hidden=true)")
      await pg.evaluate("""async(id)=>{const sl=ms=>new Promise(r=>setTimeout(r,ms)); __kl.mini(id,'bot'); await sl(100); const g=__kl.game; for(let t=0;t<14;t++){ __kl.use(0); __kl.move(t%4<2?1:0, t%4<2?0:1); await sl(150);} }""", id)
      await pg.wait_for_timeout(300)
      await pg.locator("#mazeGrid").screenshot(path=f"/tmp/mini_{id}.png")
    print("ERR",errs[:5]); await b.close()
asyncio.run(main())
