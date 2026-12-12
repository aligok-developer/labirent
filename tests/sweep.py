import os
import asyncio, json
from playwright.async_api import async_playwright
URL=os.environ.get("KL_URL","http://127.0.0.1:8766/_kl_test.html")
CHECK="""()=>{
 const out={overflowX: document.documentElement.scrollWidth>innerWidth+1, small:[], clipped:[]};
 for(const el of document.querySelectorAll('button,a,input,[role=button]')){
   if(el.closest('[hidden]')) continue; const r=el.getBoundingClientRect(); if(!r.width) continue;
   if((r.width<36||r.height<36) && !el.classList.contains('skin-sw')) out.small.push((el.id||el.className||el.tagName).toString().slice(0,30)+' '+Math.round(r.width)+'x'+Math.round(r.height));
 }
 for(const el of document.querySelectorAll('h1,h2,h3,p,small,b,span,button')){
   if(el.closest('[hidden]')) continue; const r=el.getBoundingClientRect(); if(!r.width) continue;
   if(el.scrollWidth>el.clientWidth+2 && getComputedStyle(el).overflow!=='visible') out.clipped.push((el.id||el.className||el.tagName).toString().slice(0,30));
   if(r.right>innerWidth+1 || r.left< -1) out.clipped.push('offscreen:'+(el.id||el.className||el.tagName).toString().slice(0,30));
 }
 out.small=[...new Set(out.small)].slice(0,12); out.clipped=[...new Set(out.clipped)].slice(0,12); return out;}"""
async def shot(pg,tag,name):
  await pg.wait_for_timeout(350)
  r=await pg.evaluate(CHECK); await pg.screenshot(path=os.path.join(os.environ.get('KL_SHOTS','/tmp/kl_shots'),f"sw_{tag}_{name}.png"))
  print(tag,name,json.dumps(r,ensure_ascii=False))
async def run(w,h,touch,tag):
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path=os.environ.get("KL_BROWSER_PATH", "/usr/bin/google-chrome"),args=["--no-sandbox", "--mute-audio"])
    ctx=await b.new_context(viewport={"width":w,"height":h},has_touch=touch,is_mobile=touch); pg=await ctx.new_page(); errs=[]
    pg.on("pageerror",lambda e:errs.append(str(e))); pg.on("console",lambda m: errs.append(m.text) if m.type in("error","warning") and "GL Driver Message" not in m.text else None)  # tarayıcının GPU sürücü bildirimi uygulama hatası değildir
    await pg.goto(URL); await shot(pg,tag,"title")
    for btn,name in [("#btnLevels","levels")]:
      await pg.click(btn); await shot(pg,tag,name)
      await pg.go_back() if False else None
    await pg.evaluate("()=>{document.querySelectorAll('.screen').forEach(s=>s.hidden=s.id!=='screenTitle')}")
    for ov in ["ovSettings","ovHow","ovCollection"]:
      await pg.evaluate(f"()=>openOverlay('{ov}')") if await pg.evaluate("()=>typeof openOverlay==='function'") else await pg.evaluate(f"()=>{{document.getElementById('{ov}').hidden=false}}")
      await shot(pg,tag,ov)
      await pg.evaluate(f"()=>{{document.getElementById('{ov}').hidden=true}}")
    await pg.evaluate("()=>__kl.start(1)"); await shot(pg,tag,"game1")
    await pg.keyboard.press("Escape"); await shot(pg,tag,"pause")
    await pg.evaluate("()=>{document.getElementById('ovPause').hidden=true}")
    await pg.evaluate("()=>__kl.start(48)"); await shot(pg,tag,"game48")
    print(tag,"ERR",errs or "none"); await b.close()
async def main():
  await run(390,844,True,"ph"); await run(844,390,True,"ls"); await run(1440,900,False,"pc")
asyncio.run(main())
