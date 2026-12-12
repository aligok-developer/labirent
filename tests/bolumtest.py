"""Bölüm denetimi (1–100): kahramana duyarlı oynanabilirlik ve anlamlı yerleşim.

tests/s1audit/kahraman.js her bölümü oyunun kendi kurallarıyla çözer (Bulut lavdan atlar, Güneş suya giremez,
kum saati kapısına süre içinde yetişilmeli, alev için ıslaklık mesafesi…) ve şunları raporlar:
  issues: HEDEF_ULASILAMAZ, ULASILAMAYAN <eşya>, TGATE_COK_UZAK, LAV_KAVSAKTA
  warns : BOS_ENGEL (duvar olsa da hiçbir şey kaybedilmeyen engel) — yalnız --bos ile
Kullanım: python tests/bolumtest.py [--tur 3] [--bos] [--mod easy,medium,hard]
Çıktı: BOLUMSONUC OK / BOLUMSONUC HATA <sayılar>"""
import asyncio, json, os, sys, argparse, collections
from playwright.async_api import async_playwright

HERE = os.path.dirname(os.path.abspath(__file__))
SOLVER = open(os.path.join(HERE, "s1audit", "kahraman.js"), encoding="utf-8").read()
URL = os.environ.get("KL_URL", "http://127.0.0.1:8766/_kl_test.html")
BROWSER = os.environ.get("KL_BROWSER_PATH", "/usr/bin/google-chrome")


async def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--tur", type=int, default=3, help="her bölüm/mod/tür için kaç farklı tohum")
    ap.add_argument("--bos", action="store_true", help="anlamsız engel uyarılarını da hesapla (yavaş)")
    ap.add_argument("--mod", default="easy,medium,hard")
    ap.add_argument("--bolum", default="1-100")
    ap.add_argument("--rapor", default=os.environ.get("KL_BOLUM_RAPOR", ""))
    ap.add_argument("--goster", default="", help="tek bölümü çiz: mod,solo|coop,bölüm,tur")
    a = ap.parse_args()
    lo, hi = [int(x) for x in a.bolum.split("-")]
    levels = list(range(lo, hi + 1))
    counts = collections.Counter(); wcounts = collections.Counter(); examples = collections.defaultdict(list)
    total = 0; allr = []
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=BROWSER, args=["--no-sandbox", "--mute-audio"])
        pg = await b.new_page(); errs = []
        pg.on("pageerror", lambda e: errs.append(str(e)[:200]))
        await pg.goto(URL); await pg.wait_for_timeout(400)
        if a.goster:
            m, kind, L, t = a.goster.split(",")
            await pg.evaluate("m=>__kl.setMode(m)", m)
            r = await pg.evaluate(SOLVER, {"levels": [], "coop": kind == "coop", "mode": m, "seed0": 1000 + int(t) * 104729, "pointless": False, "dumpOne": int(L)})
            x = r[0]; print(x["dump"]); print(json.dumps(x["audit"], ensure_ascii=False)); print(x["heroes"]); print(x["objs"][:1500])
            await b.close(); return
        for mode in a.mod.split(","):
            await pg.evaluate("m=>__kl.setMode(m)", mode)
            for coop in (False, True):
                for t in range(a.tur):
                    r = await pg.evaluate(SOLVER, {"levels": levels, "coop": coop, "mode": mode, "seed0": 1000 + t * 104729, "pointless": a.bos})
                    for x in r:
                        total += 1
                        x.update(mode=mode, coop=coop)
                        allr.append(x)
                        for i in x["issues"]:
                            cat = i.split(" ")[0].split("@")[0]
                            counts[cat] += 1
                            if len(examples[cat]) < 6:
                                examples[cat].append("%s %s L%d tohum=%d: %s" % (mode, "coop" if coop else "solo", x["L"], x["seed"], i))
                        for w in x["warns"]:
                            cat = w.split(" ")[0] + " " + w.split(" ")[1].split("@")[0]
                            wcounts[cat] += 1
                            if len(examples[cat]) < 4:
                                examples[cat].append("%s %s L%d tohum=%d: %s" % (mode, "coop" if coop else "solo", x["L"], x["seed"], w))
                    bad = sum(1 for x in r if x["issues"])
                    print(mode, "coop" if coop else "solo", "tur", t, "sorunlu", bad, "/", len(r), flush=True)
        await b.close()
    if a.rapor:
        with open(a.rapor, "w", encoding="utf-8") as f: json.dump(allr, f, ensure_ascii=False)
    print("Toplam bölüm denemesi:", total)
    for cat, n in counts.most_common(): print("SORUN", cat, n); [print("   ", e) for e in examples[cat]]
    for cat, n in wcounts.most_common(): print("UYARI", cat, n); [print("   ", e) for e in examples[cat]]
    print("ERR", errs[:3])
    print(("BOLUMSONUC OK" if not counts and not errs else "BOLUMSONUC HATA " + json.dumps(dict(counts), ensure_ascii=False)) + " deneme=" + str(total))
    sys.exit(0 if not counts and not errs else 1)


asyncio.run(main())
