import os
import asyncio, json, sys
from playwright.async_api import async_playwright
SOLVER=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'solver.js')).read()
BROWSER=os.environ.get("KL_BROWSER_PATH", "/usr/bin/google-chrome")
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path=BROWSER,args=["--no-sandbox"])
    pg=await b.new_page(); errs=[]; pg.on("pageerror",lambda e:errs.append(str(e)))
    await pg.goto(os.environ.get("KL_URL","http://127.0.0.1:8766/_kl_test.html")); await pg.wait_for_timeout(300)
    allr=[]
    for mode in (sys.argv[1].split(",") if len(sys.argv)>1 else ["easy","medium","hard"]):
      for coop in ([True] if "coop" in sys.argv else [False,True]):
        for salt in ([0,1] if True else [0]):
          await pg.evaluate("m=>__kl.setMode(m)",mode)
          r=await pg.evaluate(SOLVER,{"levels":list(range(1,101)),"coop":coop,"salt":salt})
          bad=[x for x in r if x['issues']]
          print(mode,"coop" if coop else "solo","salt",salt,"bad",len(bad),"/",len(r), flush=True)
          for x in bad[:12]: print("   ",x['L'],'duo' if x['duo'] else '',x['issues'])
          allr+= [dict(x,mode=mode,coop=coop) for x in r]
    report_path=os.environ.get("KL_AUDIT_REPORT",os.path.join(os.path.dirname(os.path.abspath(__file__)),'res.json'))
    with open(report_path,'w',encoding='utf-8') as report: json.dump(allr,report)
    print("ERR",errs[:5]); await b.close()
asyncio.run(main())
