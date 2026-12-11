"""Canlı (yayındaki) online testi — gerçek site + gerçek relay, farklı tarayıcı ve makinelerden.

Kullanım:
  python tests/canlitest.py --mode pair  --browsers chromium,firefox,webkit
      Bu makinede tarayıcı çiftleri (ev sahibi ↔ misafir) yayındaki siteden oda kurar, katılır,
      1. bölümü birlikte oynar. Ölçülenler: oda kurma/katılma süresi, bağlantı yolu (⚡ doğrudan / ☁️ sunucu),
      misafir hamlesinin ev sahibine ve ev sahibi hamlesinin misafire ulaşma süresi, sayfa hataları.
  python tests/canlitest.py --mode guest --code ABCD --browser firefox --sure 150
      Başka bir makinede kurulmuş odaya misafir olarak katılır, ev sahibi bölümü başlatınca hamle yapar,
      bağlantı yolunu ve süreleri yazar (makineler arası deneme).
Çıktı: son satır "CANLI OK ..." ya da "CANLI HATA ..."; ayrıntı JSON olarak yazdırılır.
GitHub'da: .github/workflows/canli_test.yml (Actions → "Canlı çok tarayıcılı test" → Run workflow).
"""
import argparse, asyncio, json, os, sys, time
from playwright.async_api import async_playwright

SITE = os.environ.get("KL_SITE", "https://aligok-developer.github.io/labirent/")
HEALTH = os.environ.get("KL_HEALTH", "https://labirent-relay.betteraligok.workers.dev/healthz")
SHOTS = os.environ.get("KL_SHOTS", "canli_shots")
SNAP = "()=>[...document.querySelectorAll('#mazeGrid .maze-actor')].map(a=>a.style.getPropertyValue('--ax')+','+a.style.getPropertyValue('--ay')).join('|')"
CHIP = "()=>{const c=document.getElementById('netChip');return c&&!c.hidden?c.innerText.replace(/\\s+/g,' '):''}"
AREA = "()=>{const s=document.getElementById('coopOnlineArea');return s?s.innerText.replace(/\\s+/g,' ').slice(0,160):''}"
WATCH = """()=>{window.__kb=(%s)();window.__kc=[];clearInterval(window.__kw);
  window.__kw=setInterval(()=>{const s=(%s)();if(s!==window.__kb){window.__kc.push(Date.now());window.__kb=s;}},4);}""" % (SNAP, SNAP)


async def open_page(br, name):
    ctx = await br.new_context(viewport={"width": 900, "height": 820}, locale="tr-TR")
    pg = await ctx.new_page()
    errs = []
    pg.on("pageerror", lambda e: errs.append(name + " pageerror: " + str(e)[:160]))
    pg.on("console", lambda m: m.type == "error" and "Failed to load resource" not in m.text and errs.append(name + " console: " + m.text[:160]))
    return ctx, pg, errs


async def hide_overlays(pg):
    await pg.evaluate("()=>document.querySelectorAll('.overlay').forEach(o=>o.hidden=true)")


async def moves(actor, watcher, n=8):
    """actor sayfasında tuşa basar; watcher sayfasında değişikliğin görüldüğü an ile farkı (ms) döndürür.
    İki sayfa aynı makinede olduğundan saatler ortaktır."""
    out = []
    keys = ["ArrowRight", "ArrowDown", "ArrowLeft", "ArrowUp"]
    await watcher.evaluate(WATCH)
    for i in range(n * 3):
        if len(out) >= n:
            break
        before = await actor.evaluate(SNAP)
        seen0 = await watcher.evaluate("()=>window.__kc.length")
        t0 = await actor.evaluate("()=>Date.now()")
        await actor.keyboard.press(keys[i % 4])
        await actor.wait_for_timeout(60)
        if await actor.evaluate(SNAP) == before:
            continue  # duvar
        try:
            await watcher.wait_for_function("(n)=>window.__kc.length>n", arg=seen0, timeout=5000, polling=10)
            t1 = await watcher.evaluate("(n)=>window.__kc[n]", seen0)
            out.append(t1 - t0)
        except Exception:
            out.append(None)
        await actor.wait_for_timeout(350)
    return out


async def pair(p, hb, gb, res):
    name = hb + "→" + gb
    r = {"pair": name}
    res.append(r)
    h_kw = {"args": ["--no-sandbox"]} if hb == "chromium" else {}
    g_kw = {"args": ["--no-sandbox"]} if gb == "chromium" else {}
    if hb == "chromium" and os.environ.get("KL_BROWSER_PATH"):
        h_kw["executable_path"] = os.environ["KL_BROWSER_PATH"]
    if gb == "chromium" and os.environ.get("KL_BROWSER_PATH"):
        g_kw["executable_path"] = os.environ["KL_BROWSER_PATH"]
    H = await getattr(p, hb).launch(**h_kw)
    G = H if gb == hb else await getattr(p, gb).launch(**g_kw)
    hctx, h, herr = await open_page(H, hb + "(ev sahibi)")
    gctx, g, gerr = await open_page(G, gb + "(misafir)")
    try:
        await h.goto(SITE + "?canli=" + str(int(time.time())), wait_until="domcontentloaded")
        await h.wait_for_timeout(1500)
        await hide_overlays(h)
        await h.evaluate("()=>document.getElementById('pickDuo').click()")
        await h.wait_for_timeout(600)
        await hide_overlays(h)
        t0 = time.time()
        await h.evaluate("()=>document.getElementById('coopHost').click()")
        await h.wait_for_function("()=>{const c=document.querySelector('.coop-code');return c&&/Bekleniyor|Oda kodun/.test(document.getElementById('coopOnlineArea').innerText)}", timeout=170000)
        r["oda_kurma_sn"] = round(time.time() - t0, 2)
        code = await h.evaluate("()=>document.querySelector('.coop-code').textContent")
        r["kod"] = code
        await g.goto(SITE + "?canli=" + str(int(time.time())) + "#oda=" + code, wait_until="domcontentloaded")
        await g.wait_for_timeout(1500)
        await hide_overlays(g)
        await g.wait_for_selector("#coopInviteJoin", timeout=20000)
        t1 = time.time()
        await g.evaluate("()=>document.getElementById('coopInviteJoin').click()")
        await h.wait_for_function("()=>/Bağlandınız/.test(document.getElementById('coopOnlineArea').innerText)", timeout=60000)
        r["katilma_sn"] = round(time.time() - t1, 2)
        await h.evaluate("()=>document.querySelector('.coop-continue').click()")
        await g.wait_for_function("()=>{const t=document.getElementById('gameStageName');return t&&t.textContent.length>0&&!document.getElementById('screenGame').hidden}", timeout=20000)
        await h.wait_for_timeout(1200)
        await hide_overlays(h); await hide_overlays(g)
        await h.keyboard.press("ArrowRight")  # oyunu başlat
        for _ in range(40):
            await h.wait_for_timeout(250)
            if "doğrudan" in await h.evaluate(CHIP) and "doğrudan" in await g.evaluate(CHIP):
                break
        r["rozet_ev"] = await h.evaluate(CHIP)
        r["rozet_misafir"] = await g.evaluate(CHIP)
        r["yol"] = "doğrudan" if "doğrudan" in r["rozet_ev"] else ("sunucu" if "sunucu" in r["rozet_ev"] else "?")
        r["misafir_hamlesi_ev_sahibinde_ms"] = await moves(g, h, 6)
        r["ev_hamlesi_misafirde_ms"] = await moves(h, g, 6)
        # Rozet (son 5 ölçümün ortancası) hamlelerden sonra yeniden okunur: hissedilen gecikmeyle tutarlı olmalı
        await h.wait_for_timeout(6000)
        r["rozet_ev_sonra"] = await h.evaluate(CHIP)
        r["rozet_misafir_sonra"] = await g.evaluate(CHIP)
        os.makedirs(SHOTS, exist_ok=True)
        await g.screenshot(path=os.path.join(SHOTS, "misafir_" + name.replace("→", "_") + ".png"))
        ok_g = [x for x in r["misafir_hamlesi_ev_sahibinde_ms"] if x is not None]
        ok_h = [x for x in r["ev_hamlesi_misafirde_ms"] if x is not None]
        r["ok"] = len(ok_g) >= 4 and len(ok_h) >= 4 and max(ok_g + ok_h) < 3000
    except Exception as e:
        r["ok"] = False
        r["hata"] = str(e)[:300]
        try:
            os.makedirs(SHOTS, exist_ok=True)
            await h.screenshot(path=os.path.join(SHOTS, "hata_ev_" + name.replace("→", "_") + ".png"))
            await g.screenshot(path=os.path.join(SHOTS, "hata_misafir_" + name.replace("→", "_") + ".png"))
            r["alan_ev"] = await h.evaluate(AREA); r["alan_misafir"] = await g.evaluate(AREA)
        except Exception:
            pass
    r["hatalar"] = herr + gerr
    if r["hatalar"]:
        r["ok"] = False
    await hctx.close(); await gctx.close()
    await H.close()
    if G is not H:
        await G.close()


async def guest(p, code, bname, sure, res):
    r = {"misafir": bname, "kod": code}
    res.append(r)
    b_kw = {"args": ["--no-sandbox"]} if bname == "chromium" else {}
    if bname == "chromium" and os.environ.get("KL_BROWSER_PATH"):
        b_kw["executable_path"] = os.environ["KL_BROWSER_PATH"]
    B = await getattr(p, bname).launch(**b_kw)
    ctx, g, errs = await open_page(B, bname + "(misafir)")
    try:
        await g.goto(SITE + "?canli=" + str(int(time.time())) + "#oda=" + code, wait_until="domcontentloaded")
        await g.wait_for_timeout(1500)
        await hide_overlays(g)
        await g.wait_for_selector("#coopInviteJoin", timeout=30000)
        t1 = time.time()
        await g.evaluate("()=>document.getElementById('coopInviteJoin').click()")
        await g.wait_for_function("()=>/Bağlandınız/.test(document.getElementById('coopOnlineArea').innerText)", timeout=170000)
        r["katilma_sn"] = round(time.time() - t1, 2)
        await g.wait_for_function("()=>!document.getElementById('screenGame').hidden", timeout=sure * 1000)
        await g.wait_for_timeout(1500)
        await hide_overlays(g)
        r["bolum"] = await g.evaluate("()=>document.getElementById('gameStageName').textContent")
        for _ in range(60):
            await g.wait_for_timeout(250)
            if "doğrudan" in await g.evaluate(CHIP):
                break
        r["rozet"] = await g.evaluate(CHIP)
        # Kendi hamleleri: ev sahibi onayladıkça HUD'daki hamle sayısı artar
        before = await g.evaluate("()=>document.getElementById('mazeMovesValue').textContent")
        stamps = []
        for i, k in enumerate(["ArrowRight", "ArrowDown", "ArrowLeft", "ArrowUp"] * 5):
            await g.keyboard.press(k)
            stamps.append(int(time.time() * 1000))
            await g.wait_for_timeout(700)
        r["hamle_once"] = before
        r["hamle_sonra"] = await g.evaluate("()=>document.getElementById('mazeMovesValue').textContent")
        r["basis_zamanlari"] = stamps
        rozetler = []
        for _ in range(10):
            rozetler.append(await g.evaluate(CHIP))
            await g.wait_for_timeout(1000)
        r["rozet_ornekleri"] = rozetler
        os.makedirs(SHOTS, exist_ok=True)
        await g.screenshot(path=os.path.join(SHOTS, "misafir_" + bname + "_" + code + ".png"))
        r["ok"] = "Bağlı" in r["rozet"] and r["hamle_sonra"] != before
    except Exception as e:
        r["ok"] = False
        r["hata"] = str(e)[:300]
        try:
            r["alan"] = await g.evaluate(AREA)
            os.makedirs(SHOTS, exist_ok=True)
            await g.screenshot(path=os.path.join(SHOTS, "hata_misafir_" + bname + "_" + code + ".png"))
        except Exception:
            pass
    r["hatalar"] = errs
    await ctx.close(); await B.close()


async def sw_check(p, bname, res):
    """L15: yayındaki sitede service worker kurulur, ikinci açılış önbellekten gelir, ağ yokken de açılır."""
    r = {"pair": "sw-" + bname, "ok": False}
    br = await getattr(p, bname).launch()
    try:
        ctx = await br.new_context(viewport={"width": 900, "height": 820}, locale="tr-TR")
        pg = await ctx.new_page()
        await pg.goto(SITE, wait_until="load")
        r["kayit"] = await pg.evaluate("""async()=>{for(let i=0;i<75;i++){const g=await navigator.serviceWorker.getRegistration();if(g&&g.active)return true;await new Promise(x=>setTimeout(x,200));}return false;}""")
        t0 = time.time(); await pg.reload(wait_until="load"); r["ikinci_acilis_ms"] = round((time.time() - t0) * 1000)
        r["kontrol"] = await pg.evaluate("()=>!!navigator.serviceWorker.controller")
        await ctx.set_offline(True)
        await pg.reload(wait_until="load")
        r["cevrimdisi"] = await pg.evaluate("()=>document.title.length>0 && !!document.getElementById('pickDuo')")
        await ctx.set_offline(False)
        r["surum"] = await pg.evaluate("()=>(document.querySelector('meta[name=kl-surum]')||{}).content||''")
        r["ok"] = bool(r["kayit"] and r["kontrol"] and r["cevrimdisi"])
    except Exception as e:
        r["hata"] = str(e)[:200]
    finally:
        await br.close()
    if not r["ok"] and bname == "webkit":
        r["uyari"] = "WebKit (Linux) service worker desteği sınırlı: başarısızlık hata sayılmaz"; r["ok"] = True
    res.append(r)


async def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--mode", default="pair")
    ap.add_argument("--browsers", default="chromium,firefox,webkit")
    ap.add_argument("--code", default="")
    ap.add_argument("--browser", default="firefox")
    ap.add_argument("--sure", type=int, default=150)
    a = ap.parse_args()
    res = []
    async with async_playwright() as p:
        if a.mode == "pair":
            bs = [b.strip() for b in a.browsers.split(",") if b.strip()]
            pairs = [(bs[i], bs[(i + 1) % len(bs)]) for i in range(len(bs))] if len(bs) > 1 else [(bs[0], bs[0])]
            for hb, gb in pairs:
                await pair(p, hb, gb, res)
            for b in bs:
                await sw_check(p, b, res)
        else:
            codes = [c.strip().upper() for c in a.code.split(",") if c.strip()]
            bnames = [b.strip() for b in a.browser.split(",") if b.strip()]
            await asyncio.gather(*[guest(p, c, bnames[i % len(bnames)], a.sure, res) for i, c in enumerate(codes)])
    print(json.dumps(res, ensure_ascii=False, indent=1))
    bad = [r for r in res if not r.get("ok")]
    print(("CANLI OK " if not bad else "CANLI HATA ") + " · ".join((r.get("pair") or (r.get("misafir", "") + ":" + r.get("kod", ""))) + "=" + ("ok" if r.get("ok") else "hata") for r in res))
    sys.exit(0 if not bad else 1)


asyncio.run(main())
