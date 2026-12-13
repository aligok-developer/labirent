import os, tempfile
import asyncio, json
from playwright.async_api import async_playwright
IDS=["gems","mirror","sled","hide","rhythm","sumo","paint","tag","tron"]
async def main():
  shots = os.environ.get("KL_SHOTS", tempfile.gettempdir())
  os.makedirs(shots, exist_ok=True)
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path=os.environ.get("KL_BROWSER_PATH", "/usr/bin/google-chrome"),args=["--no-sandbox", "--mute-audio"])
    pg=await (await b.new_context(viewport={"width":390,"height":844},device_scale_factor=2)).new_page(); errs=[]
    pg.on("pageerror",lambda e:errs.append(str(e)))
    await pg.goto(os.environ.get("KL_URL","http://127.0.0.1:8766/_kl_test.html")); await pg.wait_for_timeout(300)
    # Derin mekanik kontrolleri
    deep=await pg.evaluate("""async()=>{const sl=ms=>new Promise(r=>setTimeout(r,ms)); document.querySelectorAll('.overlay').forEach(o=>o.hidden=true);
      const out={};
      __kl.mini('gems','bot'); await sl(180); let g=__kl.game;
      out.gemsNoCrateOverlap=!Object.keys(g.objects).filter(k=>g.objects[k].type==='rheart').some(k=>{const [x,y]=k.split(',').map(Number);return g.adv.crates.some(c=>c.x===x&&c.y===y);});
      __kl.mini('rhythm','bot'); await sl(180); g=__kl.game;
      out.rhythmSym=Boolean(g.objects['4,1']&&g.objects['4,1'].open&&g.objects['13,5']&&g.objects['13,5'].open);
      out.miniNoAbility=document.getElementById('btnAbility').hidden;
      __kl.mini('mirror','bot'); await sl(180); g=__kl.game;
      out.mirrorSynced=Object.keys(g.mini.beam).length>0 && !(g.beam&&g.beam['6,6']);
      __kl.mini('sled','bot'); await sl(180); g=__kl.game;
      out.sledIceOk=Object.keys(g.objects).some(k=>g.objects[k].type==='rheart'&&g.objects[k].ice);
      __kl.mini('sumo','bot'); await sl(180); g=__kl.game;
      out.sumoGoals=document.querySelectorAll('.sumo-goal-a').length===4 && document.querySelectorAll('.sumo-goal-l').length===4;
      __kl.mini('tag','bot'); await sl(180);
      const ea=document.querySelector('#mazeGrid .maze-actor.is-ebe');
      out.ebeVisible=Boolean(ea && ea.querySelector('.ebe-tag') && Number(getComputedStyle(ea).zIndex)>=45);
      __kl.mini('tron','bot'); await sl(100); g=__kl.game;
      __kl.use(0); __kl.move(1,0); await sl(220); __kl.move(0,1); __kl.move(-1,0); await sl(280);
      out.tronNoBackSnap=g.mini.alive;
      return out;}""")
    print("DEEP",json.dumps(deep,ensure_ascii=False))
    assert all(deep.values()), f"Deep mini check failed: {deep}"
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
    for id in ("mirror","paint","tag","tron","rhythm","sled","sumo"):
      await pg.evaluate("()=>document.querySelectorAll('.overlay').forEach(o=>o.hidden=true)")
      await pg.evaluate("""async(id)=>{const sl=ms=>new Promise(r=>setTimeout(r,ms)); __kl.mini(id,'bot'); await sl(100); const g=__kl.game; for(let t=0;t<14;t++){ __kl.use(0); __kl.move(t%4<2?1:0, t%4<2?0:1); await sl(150);} }""", id)
      await pg.wait_for_timeout(300)
      await pg.locator("#mazeGrid").screenshot(path=os.path.join(shots, f"mini_{id}.png"))
    print("ERR",errs[:5]); assert not errs, errs
    await b.close()
asyncio.run(main())
