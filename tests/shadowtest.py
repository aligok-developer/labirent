import asyncio, os
from playwright.async_api import async_playwright

URL = os.environ.get("KL_URL", "http://127.0.0.1:8766/_kl_test.html")
BROWSER = os.environ.get("KL_BROWSER_PATH", "/usr/bin/google-chrome")

async def main():
    async with async_playwright() as p:
        browser = await p.chromium.launch(executable_path=BROWSER, args=["--no-sandbox", "--mute-audio"])
        page = await browser.new_page()
        errors = []
        page.on("pageerror", lambda error: errors.append(str(error)))
        await page.goto(URL, wait_until="domcontentloaded")
        result = await page.evaluate("""() => {
          localStorage.clear(); __kl.setMode('easy'); __kl.start(5);
          const g=__kl.game, api=__kl.enemies;
          g.duo=false; g.ctx=0; g.heroes=g.heroes.slice(0,1); g.player.x=7; g.player.y=4;
          g.size=9; g.grid=Array.from({length:9},(_,y)=>Array.from({length:9},(_,x)=>(x===0||y===0||x===8||y===8)?1:0));
          g.grid[4][3]=1; g.objects={}; g.wisps=[]; g.vents=[]; g.explored=Array.from({length:9},()=>Array(9).fill(false));
          g.complete=false; g.online=null; g.boostSteps=0; g.freezeUntil=0;
          const s={x:2,y:4,spawn:{x:2,y:4},alive:true,awake:true,stunUntil:0,lastSeen:{x:7,y:4},lostAt:0};
          g.shadows=[s];
          const aroundWall=api.nextStep(s);
          s.lastSeen={x:6,y:4}; s.lostAt=1000; g.worldMs=5000; g.shadowClock=api.tuning(g.mode).shadowStep;
          api.tick(); const escaped=!s.awake&&s.lastSeen===null&&s.lostAt===0;
          g.player.x=5; g.player.y=4; g.worldMs=6000; g.shadowClock=api.tuning(g.mode).shadowStep;
          api.tick(); const reacquired=s.awake&&s.lastSeen.x===5&&s.lastSeen.y===4;
          const speeds=['easy','medium','hard'].map(m=>api.tuning(m).shadowStep);
          return {api:!!api,aroundWall,escaped,reacquired,speeds,near:!!s.el&&s.el.classList.contains('is-near')};
        }""")
        print(result)
        print("GOLGETEST", "OK" if result["api"] and result["aroundWall"] == {"x":2,"y":3} and result["escaped"] and result["reacquired"] and result["speeds"] == [1100,900,760] and not errors else "HATA", errors)
        await browser.close()
        raise SystemExit(0 if result["api"] and result["aroundWall"] == {"x":2,"y":3} and result["escaped"] and result["reacquired"] and result["speeds"] == [1100,900,760] and not errors else 1)

asyncio.run(main())
