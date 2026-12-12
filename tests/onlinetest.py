import os
import asyncio, json, re
from playwright.async_api import async_playwright
src=open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'advbot.py'), encoding='utf-8').read()
pathfn=src[src.index(' function path(i,tx,ty){'):src.index(' let steps=0;')]
HELP="()=>{ const D={U:[0,-1],R:[1,0],D:[0,1],L:[-1,0]}; const pos=i=>{const g=__kl.game; return i===g.ctx?g.player:g.heroes[i];}; "+pathfn+" window.__path=path; window.__pos=pos; }"
KEY={'U':'ArrowUp','R':'ArrowRight','D':'ArrowDown','L':'ArrowLeft'}
L=json.load(open(os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))),'levels','levels.json'), encoding='utf-8'))
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path=os.environ.get("KL_BROWSER_PATH", "/usr/bin/google-chrome"),args=["--no-sandbox", "--mute-audio"])
    ctx=await b.new_context(viewport={"width":390,"height":844})
    await ctx.add_init_script(path=os.path.join(os.path.dirname(os.path.abspath(__file__)),"mockroom.js"))
    h=await ctx.new_page(); gp=await ctx.new_page(); errs=[]
    for pg,n in ((h,'H'),(gp,'G')): pg.on("pageerror",lambda e,n=n:errs.append(n+':'+str(e)))
    for pg in (h,gp):
      await pg.goto(os.environ.get("KL_URL","http://127.0.0.1:8766/_kl_test.html")); await pg.wait_for_timeout(500)
      await pg.evaluate("()=>{document.querySelectorAll('.overlay').forEach(o=>o.hidden=true); document.getElementById('pickDuo').click();}")
    await h.wait_for_timeout(800)
    await h.evaluate("()=>{ if(__kl.stil){__kl.stil.look().petStyle='moon';__kl.stil.look().char='blok'} const c=document.querySelector('.coop-ch[data-ch=bulut]'); if(c) c.click(); document.getElementById('coopHost').click(); }")
    await gp.wait_for_timeout(1500)
    ok=await gp.evaluate("()=>{ const r=document.querySelector('.coop-room'); if(!r) return 'no-room'; r.click(); return 'clicked'; }")
    print('guest join', ok)
    await h.wait_for_timeout(1500)
    print('host status', await h.evaluate("()=>document.querySelector('.coop-status')&&document.querySelector('.coop-status').textContent"))
    try: await gp.wait_for_function("()=>__kl.store.look.petStyle==='moon'&&__kl.store.look.char==='blok'",timeout=6000)
    except Exception: pass
    pet_style=await gp.evaluate("()=>__kl.store.look.petStyle")
    print('guest pet style',pet_style)
    print('adv btn', await h.evaluate("()=>{const b=document.getElementById('coopAdv'); if(!b) return false; b.click(); return true;}"))
    for lv in ['101','142','172','194']:
      await h.evaluate("l=>__kl.start(l)", int(lv)); await h.wait_for_timeout(1500)
      st=await gp.evaluate("()=>{const g=__kl.game; return g&&{kind:g.kind,level:g.level,online:g.online,kicker:document.getElementById('gameKicker').textContent}}")
      print('guest state', st)
      await h.evaluate(HELP); 
      macro=L[lv]['macro']; hostIdx=0
      for m in macro:
        i=0 if m[0]=='a' else 1; page=h if i==hostIdx else gp
        tgt=m[2]
        for guard in range(80):
          pos=await h.evaluate("i=>{const p=__pos(i); return [p.x,p.y]}", i)
          if pos==list(tgt): break
          d=await h.evaluate("a=>{const r=__path(a[0],a[1],a[2]); return r&&r[0]}", [i,tgt[0],tgt[1]])
          if not d: print('no path',m,pos); break
          await page.keyboard.press(KEY[d]); await page.wait_for_timeout(140 if page is gp else 40)
        if m[1] in ('push','burn','water'):
          await page.keyboard.press(KEY[m[3]]); await page.wait_for_timeout(160)
        if m[1]=='lever':
          pass
      await h.wait_for_timeout(2500)
      r=await h.evaluate("()=>({complete:__kl.game.complete,title:document.getElementById('resultTitle').textContent,next:document.getElementById('resNext').dataset.action})")
      r2=await gp.evaluate("()=>({complete:__kl.game.complete,title:document.getElementById('resultTitle').textContent,next:document.getElementById('resNext').dataset.action,crates:JSON.stringify(__kl.game.adv.crates.map(c=>[c.x,c.y]))})")
      print(lv,'host',r,'guest',r2)
      await h.evaluate("()=>document.querySelectorAll('.overlay').forEach(o=>o.hidden=true)")
      await gp.evaluate("()=>document.querySelectorAll('.overlay').forEach(o=>o.hidden=true)")
    style=await gp.evaluate("()=>__kl.store.look.char")
    if pet_style!="moon" or style!="blok": errs.append("host-appearance-not-synced")
    print("ERR",errs[:6],"HOST_STYLE_OK",style=="blok","PET_STYLE_OK",pet_style=="moon"); await b.close()
    if errs: raise SystemExit(1)
asyncio.run(main())
