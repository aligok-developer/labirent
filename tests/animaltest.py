"""Hayvan stilleri ve davranışları (Faz L3, L16 sakin hayvanlar): kedi duvarın üstünden aşar, duvarın üstüne çıkar;
köpek kediyi kovalamaz, havlamaz; kahraman durunca köpek oturur, uzun durunca uyur, kahraman yürüyünce kalkar;
kedi uyurken yerinden kıpırdamaz; kahraman yakında durunca kedi yanına gelip sokulur;
köpek kazıp kemik bulur, kazı izi kalır; online köpek ödülü yok."""
import asyncio, json, os
from playwright.async_api import async_playwright

URL = os.environ.get("KL_URL", "http://127.0.0.1:8766/_kl_test.html")
BROWSER = os.environ.get("KL_BROWSER_PATH", "/usr/bin/google-chrome")

async def main():
    async with async_playwright() as p:
        browser = await p.chromium.launch(executable_path=BROWSER, args=["--no-sandbox", "--mute-audio", "--use-gl=swiftshader", "--enable-unsafe-swiftshader"])
        page = await browser.new_page(viewport={"width": 390, "height": 844})
        errors = []
        page.on("pageerror", lambda e: errors.append(str(e)))
        await page.goto(URL, wait_until="domcontentloaded")
        await page.wait_for_timeout(500)
        await page.evaluate("()=>{document.querySelectorAll('.overlay').forEach(x=>x.hidden=true);__kl.start(1)}")
        await page.wait_for_timeout(350)
        await page.evaluate("()=>{document.getElementById('btnSettings').click()}")
        await page.wait_for_timeout(100)
        await page.evaluate("()=>{document.getElementById('btnLook').click()}")
        await page.wait_for_timeout(200)
        style = await page.evaluate("()=>{const a=[...document.querySelectorAll('#lkPet .lk-chip')];a[2]?.click();return {count:a.length,value:__kl.stil.look().petStyle,body:document.body.dataset.petStyle}}")
        await page.evaluate("()=>{document.getElementById('lkClose').click();document.getElementById('settingsClose')?.click()}")
        await page.evaluate("""()=>{
          const g=__kl.game, cx=Math.floor(g.size/2), cy=Math.floor(g.size/2);
          g.complete=false;g.paused=false;g.transitioning=false;g.online=null;g.vents=[];g.wisps=[];g.shadows=[];
          for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){
            g.grid[cy+dy][cx+dx]=1;delete g.objects[(cx+dx)+','+(cy+dy)];
            g.grid[cy+2*dy][cx+2*dx]=1;delete g.objects[(cx+2*dx)+','+(cy+2*dy)];
          }
          g.grid[cy][cx]=0;g.grid[cy][cx+2]=0;delete g.objects[cx+','+cy];delete g.objects[(cx+2)+','+cy];
          g.explored[cy][cx+2]=true;g.worldMs=10000;window.__catTarget={x:cx+2,y:cy};
          g.kittens=[{x:cx,y:cy,px:cx,py:cy,z:0,kind:0,dir:1,clock:1000,cool:999999,rest:null,love:1e12,el:null}];
          window.__klPetRand=(()=>{const a=[0.5,0.2];let i=0;return ()=>a[Math.min(i++,a.length-1)]})();__kl.pets.kittens();
        }""")
        cat = await page.evaluate("()=>{const s=document.querySelector('#mazeGrid .maze-kitten svg');return {x:__kl.game.kittens[0].x,y:__kl.game.kittens[0].y,target:window.__catTarget,hop:!!document.querySelector('#mazeGrid .maze-kitten.is-hopping'),filter:s&&getComputedStyle(s).filter}}")
        # Duvarın üstüne çıkma: yanında duvar varken düşük zar → z=1 ve is-on-wall
        climb = await page.evaluate("""()=>{const g=__kl.game,k=g.kittens[0];k.hopping=false;k.hopUntil=0;k.clock=1000;window.__klPetRand=(()=>{const a=[0.5,0];let i=0;return ()=>a[Math.min(i++,a.length-1)]})();__kl.pets.kittens();
          const el=document.querySelector('#mazeGrid .maze-kitten');return {z:k.z,wall:g.grid[k.y][k.x]===1,cls:!!(el&&el.classList.contains('is-on-wall'))}}""")
        # Sakin hayvanlar (L16): köpek yakındaki kediyi kovalamaz; kahraman durunca oturur, uzun durunca uyur, yürüyünce kalkar;
        # uyuyan kedi kıpırdamaz; kahraman yakında durunca kedi yanına gelip sokulur.
        calm = await page.evaluate("""()=>{const g=__kl.game,h=g.ctx||0,p=h===g.ctx?g.player:g.heroes[h];g.started=true;window.__klPetRand=()=>0.99;
          for(let y=0;y<g.size;y++)for(let x=0;x<g.size;x++)g.explored[y][x]=true;
          let spot=null;for(const d of [[3,0],[-3,0],[0,3],[0,-3],[2,1],[1,2],[2,0],[0,2]]){const x=p.x+d[0],y=p.y+d[1];if(g.grid[y]&&g.grid[y][x]===0&&!g.objects[x+','+y]){spot={x,y};break;}}
          if(!spot) return {err:'no-spot'};
          const k=g.kittens[0];Object.assign(k,{x:spot.x,y:spot.y,px:spot.x,py:spot.y,z:0,hopping:false,hopUntil:0,rest:null,love:1e12,clock:0});
          g.trail=g.trail||[];g.trail[h]=[{x:p.x,y:p.y},{x:p.x,y:p.y}];
          g.dog={hero:h,bonesFound:2,idleMs:0,lastCell:null,nextDigAt:0,digUntil:0};g.online=null;const el=g.board.dog;
          for(let i=0;i<5;i++) __kl.pets.dog();
          const noChase=!('chase' in g.dog) && !el.classList.contains('is-chasing') && !el.classList.contains('is-barking') && k.x===spot.x && k.y===spot.y;
          for(let i=0;i<30;i++) __kl.pets.dog();
          const sits=el.classList.contains('is-sitting') && !el.classList.contains('is-sleeping');
          g.dog.stillMs=9950; __kl.pets.dog();
          const sleeps=el.classList.contains('is-sleeping') && !el.classList.contains('is-sitting');
          // kahraman bir adım atar (konumu değişir): köpek kalkar
          const op={x:p.x,y:p.y}; p.x=p.x===spot.x?p.x:p.x+(spot.x>p.x?1:spot.x<p.x?-1:0); if(p.x===op.x) p.y+=spot.y>p.y?1:-1; __kl.pets.dog();
          const wakes=!el.classList.contains('is-sleeping') && !el.classList.contains('is-sitting'); p.x=op.x; p.y=op.y;
          // uyuyan kedi kıpırdamaz
          window.__klPetRand=()=>0; k.rest=null; k.clock=1000; const kx=k.x,ky=k.y; for(let i=0;i<12;i++) __kl.pets.kittens(); window.__klPetRand=()=>0.99;
          const kel=document.querySelector('#mazeGrid .maze-kitten'); const catSleeps=k.x===kx&&k.y===ky&&kel.classList.contains('is-sleeping');
          // kahraman yakında durunca kedi gelip sokulur
          g.paused=true;
          // kahramana duvarsız düz yoldan 3 kare uzaktaki bir yer (kısa yoldan gelebilsin)
          let yer=null; for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){ let ok=true; for(let s=1;s<=3;s++){const x=p.x+dx*s,y=p.y+dy*s; if(!(g.grid[y]&&g.grid[y][x]===0&&!g.objects[x+','+y])) ok=false;} if(ok){yer={x:p.x+dx*3,y:p.y+dy*3};break;} }
          if(!yer){ for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){const x=p.x+dx*2,y=p.y+dy*2,mx=p.x+dx,my=p.y+dy; if(g.grid[y]&&g.grid[y][x]===0&&g.grid[my][mx]===0&&!g.objects[x+','+y]&&!g.objects[mx+','+my]){yer={x,y};break;}} }
          if(!yer){ for(let y=1;y<g.size-1 && !yer;y++) for(let x=1;x<g.size-4 && !yer;x++){ if([0,1,2,3].every(d=>g.grid[y][x+d]===0&&!g.objects[(x+d)+','+y])){ p.x=x; p.y=y; yer={x:x+3,y}; } } }
          Object.assign(k,{x:yer.x,y:yer.y,px:yer.x,py:yer.y,z:0,hopping:false,hopUntil:0,rest:null,love:0,clock:0});
          g.petStill=g.heroes.map((hh,hi)=>{const q=hi===(g.ctx||0)?g.player:g.heroes[hi]; return {x:q.x,y:q.y,ms:2000};}); let came=false;
          for(let i=0;i<80 && !came;i++){ __kl.pets.kittens(); came=k.love>g.worldMs && (g.petStill||[]).some(o=>o&&Math.abs(k.x-o.x)+Math.abs(k.y-o.y)===1); }
          const grooming=document.querySelector('#mazeGrid .maze-kitten').classList.contains('is-grooming');
          g.paused=false; window.__klPetRand=null; return {noChase,sits,sleeps,wakes,catSleeps,came,grooming}}""")
        await page.evaluate("""()=>{
          const g=__kl.game,h=g.ctx||0,p=h===g.ctx?g.player:g.heroes[h];
          g.trail=g.trail||[];g.trail[h]=[{x:p.x,y:p.y},{x:p.x,y:p.y}];g.gemBag=0;
          g.dog={hero:h,bonesFound:0,idleMs:0,lastCell:null,nextDigAt:0,digUntil:g.worldMs-1};__kl.pets.dog();
        }""")
        dog = await page.evaluate("()=>({bones:__kl.game.dog.bonesFound,gems:__kl.game.gemBag,found:!!document.querySelector('#mazeGrid .maze-dog-follower.is-bone-found'),mark:!!document.querySelector('#mazeGrid .maze-dig-mark')})")
        await page.evaluate("()=>{const g=__kl.game;g.gemBag=4;g.dog={hero:g.ctx||0,bonesFound:0,idleMs:5000,lastCell:'0,0',nextDigAt:0,digUntil:g.worldMs-1};g.online={role:'host'};__kl.pets.dog()}")
        online = await page.evaluate("()=>({gems:__kl.game.gemBag,bones:__kl.game.dog.bonesFound})")
        result = {"style": style, "cat": cat, "climb": climb, "calm": calm, "dog": dog, "online": online, "errors": errors[:5]}
        print(json.dumps(result, ensure_ascii=False))
        ok = style["count"] == 4 and style["value"] == "moon" and style["body"] == "moon" and cat["filter"] and "hue-rotate" in cat["filter"] and cat["x"] == cat["target"]["x"] and cat["y"] == cat["target"]["y"] and cat["hop"] and climb["z"] == 1 and climb["wall"] and climb["cls"] and all(calm.get(k) for k in ("noChase", "sits", "sleeps", "wakes", "catSleeps", "came", "grooming")) and dog["bones"] == 1 and dog["gems"] == 1 and dog["found"] and dog["mark"] and online == {"gems": 4, "bones": 0} and not errors
        print("ANIMALSONUC", "OK" if ok else "HATA")
        await browser.close()
        raise SystemExit(0 if ok else 1)

asyncio.run(main())
