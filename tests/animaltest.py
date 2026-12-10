"""Hayvan stilleri, rastgele kedi duvar sıçrayışı ve köpek kemik ödülü."""
import asyncio, json, os
from playwright.async_api import async_playwright

URL = os.environ.get("KL_URL", "http://127.0.0.1:8766/_kl_test.html")
BROWSER = os.environ.get("KL_BROWSER_PATH", "/usr/bin/google-chrome")

async def main():
    async with async_playwright() as p:
        browser = await p.chromium.launch(executable_path=BROWSER, args=["--no-sandbox", "--use-gl=swiftshader", "--enable-unsafe-swiftshader"])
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
          g.kittens=[{x:cx,y:cy,px:cx,py:cy,kind:0,dir:1,clock:750,cool:999999,el:null}];
          window.__animalOldRandom=Math.random;Math.random=()=>0;__kl.pets.kittens();Math.random=window.__animalOldRandom;
        }""")
        cat = await page.evaluate("()=>{const s=document.querySelector('#mazeGrid .maze-kitten svg');return {x:__kl.game.kittens[0].x,y:__kl.game.kittens[0].y,target:window.__catTarget,hop:!!document.querySelector('#mazeGrid .maze-kitten.is-hopping'),filter:s&&getComputedStyle(s).filter}}")
        await page.evaluate("""()=>{
          const g=__kl.game,h=g.ctx||0,p=h===g.ctx?g.player:g.heroes[h];
          g.trail=g.trail||[];g.trail[h]=[{x:p.x,y:p.y},{x:p.x,y:p.y}];g.gemBag=0;
          g.dog={hero:h,bonesFound:0,idleMs:0,lastCell:null,nextDigAt:0,digUntil:g.worldMs-1};__kl.pets.dog();
        }""")
        dog = await page.evaluate("()=>({bones:__kl.game.dog.bonesFound,gems:__kl.game.gemBag,found:!!document.querySelector('#mazeGrid .maze-dog-follower.is-bone-found')})")
        await page.evaluate("()=>{const g=__kl.game;g.gemBag=4;g.dog={hero:g.ctx||0,bonesFound:0,idleMs:5000,lastCell:'0,0',nextDigAt:0,digUntil:g.worldMs-1};g.online={role:'host'};__kl.pets.dog()}")
        online = await page.evaluate("()=>({gems:__kl.game.gemBag,bones:__kl.game.dog.bonesFound})")
        result = {"style": style, "cat": cat, "dog": dog, "online": online, "errors": errors[:5]}
        print(json.dumps(result, ensure_ascii=False))
        ok = style["count"] == 4 and style["value"] == "moon" and style["body"] == "moon" and cat["filter"] and "hue-rotate" in cat["filter"] and cat["x"] == cat["target"]["x"] and cat["y"] == cat["target"]["y"] and cat["hop"] and dog["bones"] == 1 and dog["gems"] == 1 and dog["found"] and online == {"gems": 4, "bones": 0} and not errors
        print("ANIMALSONUC", "OK" if ok else "HATA")
        await browser.close()
        raise SystemExit(0 if ok else 1)

asyncio.run(main())
