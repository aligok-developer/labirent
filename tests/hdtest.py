import asyncio, sys
from playwright.async_api import async_playwright
import os
URL=os.environ.get("KL_URL","http://127.0.0.1:8766/_kl_test.html")
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path=os.environ.get("KL_BROWSER_PATH", "/usr/bin/google-chrome"),args=["--no-sandbox","--use-gl=angle","--use-angle=swiftshader","--enable-unsafe-swiftshader"])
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
    nesneler=await pg.evaluate("""()=>{const ts=['chest','kchest','box','raft','gate','ldoor','pdoor','hgate','tgate','lgate','lever','tlever','mirror','plate','hplate','pplate','iceblock','crystal','portal','aportal'];
      const svg=(t)=>__kl.objSvg(t); const hd=ts.filter(t=>typeof svg(t)==='string'&&svg(t).includes('class=\"kl-object-material\"')).length>=10;
      __kl.store.look.mode='klasik';const klasik=ts.every(t=>!String(svg(t)||'').includes('kl-object-material'));
      __kl.store.look.mode='hd';return [hd,klasik];}""")
    print("varsayilan",varsayilan,"klasik",klasik)
    print("nesneler",nesneler)
    # bütün arena × karakter stilleri hatasız çizilmeli
    stiller=[]
    for ar in ["diorama","pastel","gece"]:
      for ch in ["v3","v2","v1","piksel","gercekci","blok","oyuncak"]:
        await pg.evaluate("([a,c])=>{__kl.store.look.arena=a;__kl.store.look.char=c;}",[ar,ch]); await pg.wait_for_timeout(250)
        stiller.append(await pg.evaluate("()=>{const f=document.querySelector('#mazeGrid .kl-hd-floor');return !!f&&f.width>100}"))
    await pg.evaluate("()=>{__kl.store.look.arena='diorama';__kl.store.look.char='v3';}")
    print("stiller", stiller)
    # her karakter stili önden/yandan/arkadan, yürürken ve dururken boş olmayan çizim üretmeli
    cizim=await pg.evaluate("""async()=>{const S=__kl.stil,out={};S.look().char='piksel';for(const d of [1,0,-1])S.hero(document.createElement('canvas').getContext('2d'),S.heroLook('bulut'),{key:'bulut',moving:false,dirY:d,face:1,hold:true},10,1000,'#333');await new Promise(r=>setTimeout(r,400));
      for(const st of S.list){S.look().char=st[0];let ok=true;for(const d of [1,0,-1])for(const mv of [true,false]){const c=document.createElement('canvas');c.width=200;c.height=240;const x=c.getContext('2d');x.translate(100,225);
        const a={key:'bulut',moving:mv,hold:true,dist:.3,tv:.3,phase:Math.PI*.3+Math.PI/2,face:1,dirY:d,sq:0,hairO:0,hairV:0,blink:0,cheer:0,live:true,lookX:0,turnK:0,hop:0,pers:{bob:1,hair:1,calm:0}};
        try{S.hero(x,S.heroLook('bulut'),a,120,1000,'#333');}catch(e){ok=false;}
        const px=x.getImageData(0,0,200,240).data;let n=0;for(let i=3;i<px.length;i+=4)if(px[i]>0)n++;if(n<800)ok=false;}
       out[st[0]]=ok;} S.look().char='v3'; return out;}""")
    print("cizim", cizim)
    stiller += list(cizim.values())
    # Atölye'de seçilen karakter (tarif) bütün stillere yansımalı
    await pg.evaluate("""()=>{localStorage.setItem('kalbiminLabirenti.genel.v1.skins.r',JSON.stringify({bulut:{sex:'m',skin:1,hair:'sidepart',hairC:'#e8c46a',eye:1,outfit:'armor',colA:'#c3cadc',colB:'#d8263a',acc:'helmet'}}));localStorage.setItem('kalbiminLabirenti.genel.v1.skins.g',JSON.stringify({bulut:{front:true,back:true,side:true}}));}""")
    await pg.reload(); await pg.wait_for_timeout(600)
    tarif=await pg.evaluate("()=>{const L=__kl.stil.heroLook('bulut');return L.hair==='#e8c46a'&&L.cloth==='#c3cadc'&&L.pants==='#d8263a'}")
    await pg.evaluate("()=>{localStorage.removeItem('kalbiminLabirenti.genel.v1.skins.r');localStorage.removeItem('kalbiminLabirenti.genel.v1.skins.g');}")
    print("tarif", tarif); stiller.append(tarif)
    # menü resimleri (#pixel-avatar-* sembolleri) seçili stile uymalı; piksel stilde ve klasik görünümde asıl piksel geri gelmeli
    sembol=await pg.evaluate("""()=>{const S=__kl.stil,L=S.look(),q=id=>!!document.querySelector('#'+id+' [data-stil]');
      const orj=S.orj('pixel-avatar-bulut');L.mode='hd';L.char='blok';S.semboller();
      const a=q('pixel-avatar-bulut')&&q('pixel-avatar-gunes-side')&&q('pixel-avatar-bulut-back');
      L.char='piksel';S.semboller();const b=!q('pixel-avatar-bulut')&&document.getElementById('pixel-avatar-bulut').innerHTML===orj;
      L.char='v3';S.semboller();const c=q('pixel-avatar-bulut');L.mode='klasik';S.semboller();const d=!q('pixel-avatar-bulut');
      L.mode='hd';S.semboller();return [a,b,c,d,orj.length>50];}""")
    print("sembol", sembol); stiller += sembol
    # Atölye'de stil seçici ve canlı önizleme
    await pg.evaluate("()=>document.getElementById('btnSkin').click()"); await pg.wait_for_timeout(700)
    atolye=await pg.evaluate("""()=>{const n=document.querySelectorAll('#skinStilChips .skin-chip').length;const c=document.getElementById('skinStilPrev');
      const px=c.getContext('2d').getImageData(0,0,c.width,c.height).data;let k=0;for(let i=3;i<px.length;i+=4)if(px[i]>0)k++;return [n===7,k>2000];}""")
    await pg.evaluate("()=>{const b=document.getElementById('skinCancel');b&&b.click();}"); await pg.wait_for_timeout(300)
    print("atolye", atolye); stiller += atolye
    # panel
    await pg.evaluate("()=>{document.getElementById('btnSettings')&&document.getElementById('btnSettings').click();}")
    await pg.wait_for_timeout(300)
    ok=await pg.evaluate("()=>!!document.getElementById('btnLook')")
    await pg.evaluate("()=>{document.getElementById('btnLook').click();}"); await pg.wait_for_timeout(400)
    pet=await pg.evaluate("()=>{const bs=[...document.querySelectorAll('#lkPet .lk-chip')];if(bs.length!==4)return false;bs[2].click();return __kl.stil.look().petStyle==='moon'&&document.body.dataset.petStyle==='moon'}")
    await pg.evaluate("()=>{[...document.querySelectorAll('#lkMode .lk-chip')][1].click(); [...document.querySelectorAll('#lkAcc .lk-chip')][1].click();}")
    await pg.wait_for_timeout(600); await pg.screenshot(path=os.environ.get("KL_SHOTS","/tmp")+"/hd_panel.png")
    mode=await pg.evaluate("()=>__kl.store.look.mode+'/'+__kl.store.look.heroes.bulut.acc")
    await pg.evaluate("()=>{document.getElementById('lkClose').click();document.getElementById('settingsClose').click();document.getElementById('btnEditor').click();}")
    await pg.wait_for_timeout(350)
    editor=await pg.evaluate("()=>{const s=document.getElementById('screenEditor'),g=document.querySelector('#screenEditor .ed-grid'),t=document.querySelector('#edThemes .ed-chip'),c=document.querySelector('#screenEditor .ed-fog .ed-chip'),tool=document.querySelector('#screenEditor .ed-tool');return {visible:!!s&&!s.hidden,grid:!!g&&g.clientWidth>160,overflow:document.documentElement.scrollWidth>innerWidth+1,theme:t&&t.getBoundingClientRect().height,chip:c&&c.getBoundingClientRect().height,tool:tool&&tool.getBoundingClientRect().height}}")
    await pg.screenshot(path=os.environ.get("KL_SHOTS","/tmp")+"/editor_mobile.png")
    await pg.evaluate("()=>document.getElementById('edBack').click()")
    await pg.evaluate("()=>__kl.start(171)"); await pg.wait_for_timeout(2500)
    eng=await pg.evaluate("()=>{const l=document.querySelector('.kl-hd-layer');return l&&l.dataset.engine}")
    shots=0
    for i,d in enumerate([(1,0),(1,0),(0,1),(1,0)]):
      await pg.evaluate("([a,b])=>__kl.move(a,b)",list(d)); await pg.wait_for_timeout(70)
    # mini oyun
    await pg.evaluate("()=>__kl.mini('gems','bulut')"); await pg.wait_for_timeout(1500)
    await pg.screenshot(path=os.environ.get("KL_SHOTS","/tmp")+"/hd_mini.png")
    editorok=editor["visible"] and editor["grid"] and not editor["overflow"] and editor["theme"]>=44 and editor["chip"]>=44 and editor["tool"]>=62
    print("btnLook",ok,"mode",mode,"engine",eng,"pet",pet,"editor",editor)
    print("HDSONUC", "OK" if (ok and pet and editorok and mode=="hd/kurdele" and eng=="pixi" and varsayilan==["hd",True] and klasik and nesneler==[True,True] and all(stiller) and not errs) else "HATA", errs)
    await b.close()
asyncio.run(main())
