import os
import asyncio
from playwright.async_api import async_playwright
S=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'duo.js')).read()
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox"])
    pg=await b.new_page(); await pg.goto(os.environ.get("KL_URL","http://127.0.0.1:8766/_kl_test.html")); await pg.wait_for_timeout(300)
    for mode in ["easy","medium","hard"]:
      await pg.evaluate("m=>__kl.setMode(m)",mode)
      for salt in [0,1,2]:
        r=await pg.evaluate(S,{"levels":list(range(1,101)),"salt":salt})
        bad=[x['L'] for x in r if not x['ok']]
        print(mode,salt,"impossible:",bad)
    await b.close()
asyncio.run(main())
