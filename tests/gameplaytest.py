"""Seed sweep for generated campaign/co-op levels and their published quality contract."""
import asyncio, json, os
from playwright.async_api import async_playwright

URL = os.environ.get("KL_URL", "http://127.0.0.1:8766/_kl_test.html")
BROWSER = os.environ.get("KL_BROWSER_PATH", "/usr/bin/google-chrome")
SWEEP = r"""() => {
  const failures=[], counts={solo:0,coop:0}, maxAttempts={solo:1,coop:1}, repeats=[];
  for(const coop of [false,true]) for(const mode of ['easy','medium','hard']) for(let level=1;level<=100;level++) for(let si=1;si<=17;si++){
    const seed=level*1009+si*7919+(coop?17011:0)+(mode==='medium'?31013:mode==='hard'?62027:0);
    const r=__kl.inspectStage(level,seed,mode,coop);
    if(!r||!r.quality||!r.quality.ok) { if(failures.length<30) failures.push({coop,mode,level,seed,r}); continue; }
    const k=coop?'coop':'solo'; counts[k]++; maxAttempts[k]=Math.max(maxAttempts[k],r.attempts);
    if(si===1&&level%20===0){const r2=__kl.inspectStage(level,seed,mode,coop); if(!r2||r.signature!==r2.signature) repeats.push({coop,mode,level,seed});}
  }
  return {failures,counts,maxAttempts,repeats,total:2*3*100*17};
}"""

async def main():
    async with async_playwright() as p:
        browser = await p.chromium.launch(executable_path=BROWSER, args=["--no-sandbox", "--mute-audio"])
        page = await browser.new_page()
        page.set_default_timeout(180000)
        await page.goto(URL, wait_until="domcontentloaded", timeout=30000)
        result = await page.evaluate(SWEEP)
        print(json.dumps(result, ensure_ascii=False))
        ok = not result["failures"] and not result["repeats"] and sum(result["counts"].values()) == result["total"]
        print("OYUNSTANDARTSONUC", "OK" if ok else "HATA")
        await browser.close()
        raise SystemExit(0 if ok else 1)

asyncio.run(main())
