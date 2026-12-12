import asyncio, os, random, sys
from playwright.async_api import async_playwright

"""Rastgele kullanıcı ("maymun") testi: görünen düğmelere, kartlara ve tahtaya rastgele dokunur, tuşlara basar;
her sayfa hatasını (JavaScript istisnası) ve konsol hatasını kaydeder. Telefon (dokunmatik) ve masaüstü, iki dil.
Kullanım: python3 tests/maymuntest.py [adim=600] [tohum=1]"""
URL = os.environ.get("KL_URL", "http://127.0.0.1:8766/_kl_test.html")
STEPS = int(sys.argv[1]) if len(sys.argv) > 1 else 600
SEED = int(sys.argv[2]) if len(sys.argv) > 2 else 1
IGNORE = ("net::ERR", "Failed to load resource", "WebSocket", "workers.dev", "ERR_TUNNEL", "ERR_CONNECTION", "favicon")
KEYS = ["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "w", "a", "s", "d", "Escape", "Enter", " ", "h", "e", "z", "Tab"]
PICK = """(r)=>{const els=[...document.querySelectorAll('button,[role=button],a[href],.lv-node,.level-node,input[type=checkbox],select,.maze-cell')]
 .filter(e=>{if(e.disabled)return false;const b=e.getBoundingClientRect();if(b.width<4||b.height<4||b.bottom<0||b.top>innerHeight||b.right<0||b.left>innerWidth)return false;
 if(e.closest('[hidden]'))return false;const id=(e.id||'')+' '+(e.className||'')+' '+(e.textContent||'');
 if(/coopHost|coopJoin|share|paylaş|Paylaş|resetAll|Sıfırla|reset-all|Kopyala|copy|download|indir/i.test(id))return false;return true});
 if(!els.length)return null;const e=els[Math.floor(r*els.length)];const b=e.getBoundingClientRect();return [b.left+b.width/2,b.top+b.height/2,(e.id||e.className||e.tagName)+'|'+(e.textContent||'').trim().slice(0,30)]}"""

async def run(p, name, ctxopts, lang, rnd, errs):
    b = await p.chromium.launch(executable_path=os.environ.get("KL_BROWSER_PATH", "/usr/bin/google-chrome"), args=["--no-sandbox", "--mute-audio"])
    ctx = await b.new_context(locale=lang, **ctxopts)
    pg = await ctx.new_page()
    last = []
    pg.on("pageerror", lambda e: errs.append((name, "pageerror", str(e)[:300], list(last[-6:]))))
    pg.on("console", lambda m: m.type == "error" and not any(x in m.text for x in IGNORE) and errs.append((name, "console", m.text[:300], list(last[-6:]))))
    pg.on("dialog", lambda d: asyncio.ensure_future(d.dismiss()))
    await pg.goto(URL); await pg.wait_for_timeout(900)
    for i in range(STEPS):
        r = rnd.random()
        try:
            if r < 0.62:
                t = await pg.evaluate(PICK, rnd.random())
                if t:
                    last.append("tık " + t[2])
                    if ctxopts.get("has_touch"): await pg.touchscreen.tap(t[0], t[1])
                    else: await pg.mouse.click(t[0], t[1])
            elif r < 0.95:
                k = rnd.choice(KEYS); last.append("tuş " + k); await pg.keyboard.press(k)
            else:
                last.append("geri"); await pg.evaluate("()=>history.length>1&&0")
            await pg.wait_for_timeout(rnd.choice([30, 60, 120, 250]))
        except Exception as ex:
            if "Target" in str(ex) or "closed" in str(ex): break
            last.append("istisna " + str(ex)[:80])
        if not pg.url.startswith(URL.split("?")[0].rsplit("/", 1)[0]):
            last.append("sayfa dışı " + pg.url); await pg.goto(URL); await pg.wait_for_timeout(600)
    await b.close()

async def main():
    rnd = random.Random(SEED); errs = []
    async with async_playwright() as p:
        for name, opts, lang in (("telefon-tr", {"viewport": {"width": 390, "height": 844}, "has_touch": True, "is_mobile": True}, "tr-TR"),
                                 ("masaustu-en", {"viewport": {"width": 1280, "height": 860}}, "en-US"),
                                 ("yatay-tr", {"viewport": {"width": 844, "height": 390}, "has_touch": True, "is_mobile": True}, "tr-TR")):
            await run(p, name, opts, lang, rnd, errs)
    seen = set()
    for e in errs:
        k = (e[1], e[2][:120])
        if k in seen: continue
        seen.add(k); print("HATA", e[0], e[1], e[2], "\n   son adımlar:", e[3])
    print("MAYMUN OK adım=%d×3" % STEPS if not errs else "MAYMUN FAIL %d hata (%d farklı)" % (len(errs), len(seen)))

asyncio.run(main())
