"""Faz B: her Macera bölümünde makro çözümü gerçek oyunda oynatır, her makro adımdan
önceki nesne durumu özetini (hintSig) kaydeder ve levels.json'a `hs` olarak yazar.
Kullanım: python tools/build.py dist && (dist'i 8780'de sun) && python tools/ipucu_hazirla.py
Not: levels.json'daki macro değişirse yeniden çalıştırılmalı; ipucutest.py doğrular."""
import os, sys, json, asyncio
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'tests'))
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
src = open(os.path.join(ROOT, 'tests', 'advbot.py'), encoding='utf-8').read()
BOT = src.split('BOT="""', 1)[1].split('"""', 1)[0]
BOT = BOT.replace("let steps=0;", "let steps=0; const sigs=[];", 1)
BOT = BOT.replace(" for(const m of macro){\n   const g=__kl.game; if(!g||g.complete) break;", " for(const m of macro){\n   const g=__kl.game; if(!g||g.complete) break; sigs.push(__kl.hintSig());", 1)
BOT = BOT.replace("return {ok: Boolean(g&&g.complete), steps", "return {ok: Boolean(g&&g.complete), sigs, steps", 1)
assert BOT.count('sigs') == 3, BOT.count('sigs')
from playwright.async_api import async_playwright
async def main():
    P = os.path.join(ROOT, 'levels', 'levels.json')
    L = json.load(open(P, encoding='utf-8'))
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=os.environ.get("KL_BROWSER_PATH", "/usr/bin/google-chrome"), args=["--no-sandbox"])
        pg = await (await b.new_context(viewport={"width": 390, "height": 844})).new_page()
        await pg.goto(os.environ.get("KL_URL", "http://127.0.0.1:8780/_kl_test.html")); await pg.wait_for_timeout(500)
        bad = []
        secilen = [k.strip() for k in os.environ.get("KL_LEVELS", "").split(",") if k.strip()]
        for k in sorted(secilen or L.keys(), key=int):
            if k not in L: raise KeyError("Bilinmeyen bölüm: " + k)
            macro = [[m[0], m[1], list(m[2])] + list(m[3:]) for m in L[k]['macro']]
            r = await pg.evaluate(BOT, {"lv": int(k), "macro": macro})
            sigs = r.get('sigs') or []
            if not r.get('ok') or len(sigs) != len(macro): bad.append((k, r.get('ok'), len(sigs), len(macro))); continue
            L[k]['hs'] = sigs
            await pg.evaluate("()=>{document.querySelectorAll('.overlay').forEach(o=>o.hidden=true)}")
        await b.close()
    print('hata:', bad)
    if bad: sys.exit(1)
    json.dump(L, open(P, 'w', encoding='utf-8'), ensure_ascii=False)
    print('yazıldı', len(L))
asyncio.run(main())
