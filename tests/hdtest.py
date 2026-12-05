import asyncio, sys
from playwright.async_api import async_playwright
import os
URL=os.environ.get("KL_URL","http://127.0.0.1:8766/_kl_test.html")
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox","--use-gl=angle","--use-angle=swiftshader","--enable-unsafe-swiftshader"])
    pg=await b.new_page(viewport={"width":390,"height":844},device_scale_factor=3)
    errs=[];pg.on("pageerror",lambda e:errs.append(str(e)));pg.on("console",lambda m: m.type=="error" and errs.append(m.text[:200]))
    await pg.goto(URL); await pg.wait_for_timeout(700)
    await pg.evaluate("()=>{try{localStorage.clear()}catch(e){}}")
    await pg.reload(); await pg.wait_for_timeout(700)
    await pg.evaluate("()=>__kl.start(171)"); await pg.wait_for_timeout(1500)
    varsayilan=await pg.evaluate("()=>{const f=document.querySelector('#mazeGrid .kl-hd-floor');return [__kl.store.look.mode, !!f && f.width>100 && getComputedStyle(f).display!=='none']}")
    await pg.evaluate("()=>{__kl.store.look.mode='klasik'}"); await pg.wait_for_timeout(400)
    klasik=await pg.evaluate("()=>{const f=document.querySelector('#mazeGrid .kl-hd-floor');return !document.body.classList.contains('kl-hd') && (!f || getComputedStyle(f).display==='none')}")
    await pg.evaluate("()=>{__kl.store.look.mode='hd'}"); await pg.wait_for_timeout(300)
    print("varsayilan",varsayilan,"klasik",klasik)
    # bütün arena × karakter stilleri hatasız çizilmeli
    stiller=[]
    for ar in ["diorama","pastel","gece"]:
      for ch in ["v3","v2","v1"]:
        await pg.evaluate("([a,c])=>{__kl.store.look.arena=a;__kl.store.look.char=c;}",[ar,ch]); await pg.wait_for_timeout(250)
        stiller.append(await pg.evaluate("()=>{const f=document.querySelector('#mazeGrid .kl-hd-floor');return !!f&&f.width>100}"))
    await pg.evaluate("()=>{__kl.store.look.arena='diorama';__kl.store.look.char='v3';}")
    print("stiller", stiller)
    # panel
    await pg.evaluate("()=>{document.getElementById('btnSettings')&&document.getElementById('btnSettings').click();}")
    await pg.wait_for_timeout(300)
    ok=await pg.evaluate("()=>!!document.getElementById('btnLook')")
    await pg.evaluate("()=>{document.getElementById('btnLook').click();}"); await pg.wait_for_timeout(400)
    await pg.evaluate("()=>{[...document.querySelectorAll('#lkMode .lk-chip')][1].click(); [...document.querySelectorAll('#lkAcc .lk-chip')][1].click();}")
    await pg.wait_for_timeout(600); await pg.screenshot(path=os.environ.get("KL_SHOTS","/tmp")+"/hd_panel.png")
    mode=await pg.evaluate("()=>__kl.store.look.mode+'/'+__kl.store.look.heroes.bulut.acc")
    await pg.evaluate("()=>{document.getElementById('lkClose').click();}")
    await pg.evaluate("()=>__kl.start(171)"); await pg.wait_for_timeout(2500)
    eng=await pg.evaluate("()=>{const l=document.querySelector('.kl-hd-layer');return l&&l.dataset.engine}")
    shots=0
    for i,d in enumerate([(1,0),(1,0),(0,1),(1,0)]):
      await pg.evaluate("([a,b])=>__kl.move(a,b)",list(d)); await pg.wait_for_timeout(70)
    # mini oyun
    await pg.evaluate("()=>__kl.mini('gems','bulut')"); await pg.wait_for_timeout(1500)
    await pg.screenshot(path=os.environ.get("KL_SHOTS","/tmp")+"/hd_mini.png")
    print("btnLook",ok,"mode",mode,"engine",eng)
    print("HDSONUC", "OK" if (ok and mode=="hd/kurdele" and eng=="pixi" and varsayilan==["hd",True] and klasik and all(stiller) and not errs) else "HATA", errs)
    await b.close()
asyncio.run(main())
