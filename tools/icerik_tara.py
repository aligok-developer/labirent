"""Genel sürüm içerik taraması: projede kişisel ya da romantik iz kalmasın.

Kullanım: python3 tools/icerik_tara.py   → temizse son satır "ICERIK OK", değilse bulunan satırlar ve "ICERIK FAIL".
CI (.github/workflows/ci.yml) ve tools/test_all.sh bu betiği çalıştırır.

Desenler kaçış dizileriyle (emoji) ve ROT13 ile (sözcükler) yazılıdır: bu ifadeler dosyada düz metin olarak görünmesin.
Bilerek kalması gereken bir satır (ör. eski kayıt anahtarını taşıyan kod) aynı satırda "icerik-izin" notu taşır.
Kalp (kalbe ulaş, kalp anahtarı, Kalp Avı) oyunun hedef nesnesidir; taranmaz.
"""
import codecs, glob, os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

EMOJI = [
    "\U0001F49E", "\U0001F495", "\U0001F496", "\U0001F48B", "\U0001F618",  # iç içe kalpler, iki kalp, parlayan kalp, öpücük izi, öpücük
    "\U0001F498", "\U0001F49D", "\U0001F491", "\U0001F48F", "\U0001F970",  # oklu kalp, kurdeleli kalp, çift, öpüşen çift, kalpli yüz
    "\U0001F60D", "\U0001F382",                                            # kalp gözlü yüz, doğum günü pastası
]
# Eski metinler, eski oyun adı, eski gerçek yer ve evcil hayvan adları. Liste ROT13 ile ve ASCII dışı harfler
# kaçış dizisiyle yazılıdır (codecs.decode(..., "rot13") ile çözülür); böylece yasak ifadeler dosyada düz okunmaz.
WORDS = [codecs.decode(w, "rot13") for w in [
    "Xnih\u015fghahm", "XNIH\u015eGHAHM", "Zhgyh l\u0131yyne", "ZHGYH LVYYNE", "Qb\u011fhz t\u00fca", "Qb\u011fhz T\u00fca",
    "qb\u011fhz t\u00fca", "QB\u011eHZ T\u00dcA", "N\u015fx\u0131z", "N\u015eXVZ", "n\u015fx\u0131z", "Fritvyvz",
    "fritvyvz", "QB\u011eQHA", "xnyovzva", "Xnyovzva", "XNYO\u0130Z\u0130A", "Naxnen",
    "naxnen", "NAXNEN", "Xnzc\u00fcf", "xnzc\u00fcf", "S\u0131aq\u0131x", "s\u0131aq\u0131x",
    "Tbyqra Cn\u015fn",
]]
PATTERN = re.compile("|".join(re.escape(x) for x in EMOJI + WORDS))

FILES = ["dist/index.html", "docs/index.html", "README.md", "online/server.js", "online/render.yaml",
         "platforms/mobil/capacitor.config.json", "platforms/mobil/package.json", "platforms/masaustu/package.json"]
GLOBS = ["src/*.js", "src/*.html", "src/*.css", "levels/*.json", "plan/*.md", ".github/workflows/*.yml",
         "platforms/mobil/android/app/src/main/res/values/*.xml", "platforms/mobil/android/app/build.gradle"]
SKIP = {"levels/metinler.json"}  # src'den üretilen metin envanteri (kod bağlamı içerir); kaynağı zaten taranıyor


def main():
    paths = [p for p in FILES if os.path.exists(os.path.join(ROOT, p))]
    for g in GLOBS:
        paths += sorted(os.path.relpath(p, ROOT) for p in glob.glob(os.path.join(ROOT, g)))
    paths = [p.replace(os.sep, "/") for p in dict.fromkeys(paths) if p.replace(os.sep, "/") not in SKIP]
    hits = 0
    # Küçültülmüş derlemelerde (dist/docs) "icerik-izin" notları silinir: kaynakta izinli satırlarda geçen
    # eşleşmeler kadarına izin verilir, fazlası bulgu sayılır.
    izinli = {}
    for g in ["src/*.js", "src/*.html", "src/*.css"]:
        for p in glob.glob(os.path.join(ROOT, g)):
            with open(p, encoding="utf-8", errors="replace") as fh:
                for line in fh:
                    if "icerik-izin" in line:
                        for m in PATTERN.finditer(line):
                            izinli[m.group(0)] = izinli.get(m.group(0), 0) + 1
    for rel in paths:
        if rel.endswith("src/vendor") or "/vendor/" in rel:
            continue
        kalan = dict(izinli) if rel in ("dist/index.html", "docs/index.html") else {}
        with open(os.path.join(ROOT, rel), encoding="utf-8", errors="replace") as fh:
            for n, line in enumerate(fh, 1):
                if "icerik-izin" in line:
                    continue
                for m in PATTERN.finditer(line):
                    if kalan.get(m.group(0), 0) > 0:
                        kalan[m.group(0)] -= 1
                        continue
                    s = max(0, m.start() - 40)
                    print("%s:%d: …%s…" % (rel, n, line[s:m.end() + 40].strip()))
                    hits += 1
    print("taranan dosya: %d, bulgu: %d" % (len(paths), hits))
    print("ICERIK OK" if not hits else "ICERIK FAIL")
    return 1 if hits else 0


if __name__ == "__main__":
    sys.exit(main())
