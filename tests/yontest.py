import asyncio, os, base64, io
from playwright.async_api import async_playwright
from PIL import Image, ImageOps, ImageChops

"""Yürüme yönü (12 Aralık): sola yürüyen kahraman sola bakmalı.
Her karakter stilinde ve iki kahramanda yana yürüme resmi sağa ve sola bakışla çizilir:
sola bakış, sağa bakışın aynası olmalı; ikisi aynı olmamalı (eski hatada çift çevirme yüzünden sola bakış = sağa bakıştı)."""
URL = os.environ.get("KL_URL", "http://127.0.0.1:8766/_kl_test.html")
STILLER = ["v1", "v2", "v3", "piksel", "gercekci", "blok", "oyuncak"]


def img(data):
    return Image.open(io.BytesIO(base64.b64decode(data.split(",", 1)[1]))).convert("RGBA")


def fark(a, b):
    d = ImageChops.difference(a, b).convert("L")
    return sum(d.histogram()[i] * i for i in range(256)) / (255.0 * a.width * a.height)


async def main():
    res = {}; bad = []
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=os.environ.get("KL_BROWSER_PATH", "/usr/bin/google-chrome"), args=["--no-sandbox", "--mute-audio"])
        pg = await b.new_page()
        errs = []; pg.on("pageerror", lambda e: errs.append(str(e)[:200]))
        await pg.goto(URL); await pg.wait_for_timeout(900)
        for st in STILLER:
            for kh in ("bulut", "gunes"):
                await pg.evaluate("([k,s])=>__kl.heroBuf(k,1,s)", [kh, st]); await pg.wait_for_timeout(150)  # ısınma (piksel resmi ilk çizimde yüklenir)
                sag = img(await pg.evaluate("([k,s])=>__kl.heroBuf(k,1,s)", [kh, st]))
                sol = img(await pg.evaluate("([k,s])=>__kl.heroBuf(k,-1,s)", [kh, st]))
                ayna = fark(ImageOps.mirror(sol), sag)   # ~0 olmalı
                ayni = fark(sol, sag)                    # belirgin olmalı (yan görünüş simetrik değil)
                ok = ayna < 0.004 and ayni > ayna * 3 + 0.002
                res[st + "/" + kh] = (round(ayna, 4), round(ayni, 4), ok)
                if not ok: bad.append(st + "/" + kh)
        await b.close()
    for k, v in res.items(): print(k, v)
    if errs: print("errors", errs); bad.append("pageerror")
    print("YONTEST", "OK" if not bad else "FAIL " + ",".join(bad))

asyncio.run(main())
