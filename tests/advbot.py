import os
import asyncio, json, sys
from playwright.async_api import async_playwright
LEVEL_PATH = sys.argv[1] if len(sys.argv) > 1 else os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'levels', 'w11_final.json')
with open(LEVEL_PATH, encoding='utf-8-sig') as f:
    L=json.load(f)
BOT="""async ({lv, macro})=>{
 const sleep=ms=>new Promise(r=>setTimeout(r,ms));
 __kl.start(lv); await sleep(150);
 const g0=__kl.game; if(!g0||!g0.adv) return {ok:false,err:'start'};
 const D={U:[0,-1],R:[1,0],D:[0,1],L:[-1,0]};
 const pos=i=>{const g=__kl.game; return i===g.ctx?g.player:g.heroes[i];};
 function path(i,tx,ty){ const g=__kl.game; const s=pos(i); const K=(x,y)=>x+','+y; const prev={}; prev[K(s.x,s.y)]=null; const q=[[s.x,s.y]];
   const ok=(x,y)=>{ if(!g.grid[y]||g.grid[y][x]!==0) return false; if(g.adv.crates.some(c=>c.x===x&&c.y===y)) return false; const o=g.objects[K(x,y)];
     if(o){ if(o.type==='hole'||o.type==='emitter'||o.type==='detector'||o.type==='fan'||o.type==='thorn'||o.type==='seed') return false; if(o.type==='twall'&&!o.open) return false; if(o.type==='tlever'&&!(x===tx&&y===ty)) return false; if(o.type==='pdoor'&&!o.open) return false; if(o.type==='water'&&i===1) return false; } return true; };
   const isIce=(x,y)=>{const o=g.objects[K(x,y)]; return o&&o.type==='ice';};
   while(q.length){ const [x,y]=q.shift(); if(x===tx&&y===ty){ const out=[]; let k=K(x,y); while(prev[k]){ out.push(prev[k][1]); k=prev[k][0]; } return out.reverse(); }
     for(const d of 'URDL'){ let nx=x+D[d][0], ny=y+D[d][1]; const po=g.objects[K(nx,ny)]; if(po&&po.type==='aportal'){ const mine=po.who==='both'||(po.who==='gunes')===(i===1); if(!mine||!po.to||g.adv.crates.some(c=>c.x===po.to.x&&c.y===po.to.y)) continue; const tx2=po.to.x, ty2=po.to.y; if(K(tx2,ty2) in prev) continue; prev[K(tx2,ty2)]=[K(x,y),d]; q.push([tx2,ty2]); continue; } if(!ok(nx,ny)) continue; let gd=0; while(isIce(nx,ny)&&ok(nx+D[d][0],ny+D[d][1])&&gd<40){ nx+=D[d][0]; ny+=D[d][1]; gd++; } { const BF=(x,y)=>{ if(!g.grid[y]||g.grid[y][x]!==0||g.adv.crates.some(c=>c.x===x&&c.y===y)) return false; const o=g.objects[K(x,y)]; if(!o) return true; if(o.type==='pdoor'||o.type==='twall') return o.open; if(o.type==='water') return i!==1; return !['hole','emitter','detector','fan','aportal','tlever','thorn','seed'].includes(o.type); }; for(let z=0;z<40;z++){ const bo=g.objects[K(nx,ny)]; if(!bo||bo.type!=='abelt') break; const rv=g.adv.tog&&g.adv.tog.B===1; const bd=rv?[-bo.d[0],-bo.d[1]]:bo.d; if(!BF(nx+bd[0],ny+bd[1])) break; nx+=bd[0]; ny+=bd[1]; } } if(i===0&&g.adv.wind&&g.adv.wind[K(nx,ny)]){ const wd=g.adv.wind[K(nx,ny)]; const al=pos(1); for(let z=0;z<30;z++){ const bx=nx+wd[0], by=ny+wd[1]; const bo=g.objects[K(bx,by)]; if(!g.grid[by]||g.grid[by][bx]!==0||g.adv.crates.some(c=>c.x===bx&&c.y===by)||(al.x===bx&&al.y===by)) break; if(bo&&(['emitter','detector','fan','aportal','tlever','shard','hole','thorn','seed'].includes(bo.type)||((bo.type==='pdoor'||bo.type==='twall')&&!bo.open))) break; nx=bx; ny=by; } } if(K(nx,ny) in prev) continue; prev[K(nx,ny)]=[K(x,y),d]; q.push([nx,ny]); } }
   return null; }
 let steps=0;
 async function step(i,d){ __kl.use(i); const g=__kl.game; g.activeHero=i; __kl.move(D[d][0],D[d][1]); steps++; await sleep(4); }
 for(const m of macro){
   const g=__kl.game; if(!g||g.complete) break;
   const i=m[0]==='a'?0:1;
   const tgt=m[1]==='walk'?m[2]:m[2];
   if(m[1]==='lever'){ const p0=pos(i); if(p0.x===tgt[0]&&p0.y===tgt[1]){ for(const d of 'URDL'){ const nx=p0.x+D[d][0], ny=p0.y+D[d][1]; const o=g.objects[nx+','+ny]; if(g.grid[ny]&&g.grid[ny][nx]===0&&!g.adv.crates.some(c=>c.x===nx&&c.y===ny)&&!(o&&(o.type==='hole'||(o.type==='twall'&&!o.open)||o.type==='aportal'||o.type==='tlever'||(o.type==='water'&&i===1)||(o.type==='pdoor'&&!o.open)))){ await step(i,d); break; } } } }
   let pth=[];
   for(let guard=0; guard<300; guard++){ const p0=pos(i); if(p0.x===tgt[0]&&p0.y===tgt[1]) break; const pp=path(i,tgt[0],tgt[1]); if(!pp||!pp.length){ pth=null; break;} pth.push(pp[0]); await step(i,pp[0]); }
   if(!pth) return {ok:false,err:'yol yok',m, at:[pos(i).x,pos(i).y], other:[pos(1-i).x,pos(1-i).y], crates:JSON.stringify(g.adv.crates.map(c=>[c.x,c.y])), steps};
   const p=pos(i); if(p.x!==tgt[0]||p.y!==tgt[1]) return {ok:false,err:'varamadı',m,at:[p.x,p.y],path:(pth||[]).join(''),other:[pos(1-i).x,pos(1-i).y],doors:Object.entries(g.objects).filter(([k,o])=>o.type==='pdoor').map(([k,o])=>k+':'+o.open),steps};
   if(m[1]==='burn'||m[1]==='water'){ await step(i,m[3]); }
   if(m[1]==='push'){ const pp0=pos(i), dd=D[m[3]], dx2=pp0.x+2*dd[0], dy2=pp0.y+2*dd[1], o=pos(1-i);
     if(o.x===dx2&&o.y===dy2){ for(const d2 of 'URDL'){ const nx=o.x+D[d2][0], ny=o.y+D[d2][1]; if(nx===pp0.x+dd[0]&&ny===pp0.y+dd[1]) continue; if(nx===pp0.x&&ny===pp0.y) continue; const ob=g.objects[nx+','+ny]; if(!g.grid[ny]||g.grid[ny][nx]!==0||g.adv.crates.some(c=>c.x===nx&&c.y===ny)) continue; if(ob&&(['hole','emitter','detector','fan','thorn','seed','aportal','tlever','ice'].includes(ob.type)||((ob.type==='pdoor'||ob.type==='twall')&&!ob.open)||(ob.type==='water'&&i===0))) continue; await step(1-i,d2); break; } }
     await step(i,m[3]); }
   if(m[1]==='mag'){ __kl.use(i); g.activeHero=i; document.getElementById('btnMagnet').click(); await sleep(4); await step(i,m[3]); }
 }
 await sleep(2600);
 const g=__kl.game;
 return {ok: Boolean(g&&g.complete), steps, secs:g&&g.seconds, stars: (JSON.parse(localStorage.getItem('labirent.kayit.v1')||'{}').adv||{}).stars};
}"""
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path=os.environ.get("KL_BROWSER_PATH", "/usr/bin/google-chrome"),args=["--no-sandbox", "--mute-audio"])
    pg=await (await b.new_context(viewport={"width":390,"height":844})).new_page(); errs=[]
    pg.on("pageerror",lambda e:errs.append(str(e)))
    await pg.goto(os.environ.get("KL_URL","http://127.0.0.1:8766/_kl_test.html")); await pg.wait_for_timeout(400)
    res={}
    for k in sorted(L,key=int):
      macro=[[m[0],m[1],list(m[2])]+list(m[3:]) for m in L[k]['macro']]
      r=await pg.evaluate(BOT,{"lv":int(k),"macro":macro})
      res[k]=r; print(k,L[k]['name'],{x:r.get(x) for x in ('ok','steps','err','m','at','path','other','doors')},flush=True)
      await pg.evaluate("()=>{document.querySelectorAll('.overlay').forEach(o=>o.hidden=true)}")
    json.dump(res,open(sys.argv[2] if len(sys.argv)>2 else '/tmp/advbot.json','w'))
    print("ERR",errs[:5]); await b.close()
asyncio.run(main())
