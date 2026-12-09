"""Çeviri parçalarını birleştirip levels/dil_en.json üretir (Faz H2).

Kullanım:
  python tools/metin_cikar.py                       # levels/metinler.json (id'li envanter)
  python tools/ceviri_birlestir.py <klasör>         # klasördeki cikti*.json → levels/dil_en.json

Çeviri dosyaları: {"m001": "English text", ...} (anahtar = metinler.json id'si).
Çıktı: {"surum": 1, "sozluk": {"<türkçe metin>": "<ingilizce>"}}
Kahraman adları sözlük anahtarında {A} (Bulut) ve {L} (Güneş) yer tutucusuna çevrilir;
src/sa_dil.js çalışırken aynı biçime getirip arar.
"""
import os, re, sys, json, glob

ROOT = os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
AD_RE = re.compile(r"(?<![A-Za-zÇĞİÖŞÜçğıöşü])Bulut(?:'[a-zçğıöşü]+)?(?![A-Za-zÇĞİÖŞÜçğıöşü])")
GUNES_RE = re.compile(r"(?<![A-Za-zÇĞİÖŞÜçğıöşü])Güneş(?:'[a-zçğıöşü]+)?(?![A-Za-zÇĞİÖŞÜçğıöşü])")

# tutarlılık: adlar/pet adları tek biçim
DUZELT = {
    'Fındık': 'Hazel', 'Pamuk': 'Cotton', 'Bal': 'Honey', 'Ponçik': 'Fluffy',
    'Fıstık': 'Peanut', 'Tarçın': 'Cinnamon', 'Paşa': 'Pasha', 'Minnak': 'Tiny',
    'Pıtır': 'Pitter', 'Güneş': '{L}', 'Bulut': '{A}',
}


def anahtar(tr):
    s = AD_RE.sub('{A}', tr)
    s = GUNES_RE.sub('{L}', s)
    s = re.sub(r'\s+', ' ', s).strip()
    return s


def duzelt(en):
    # İngilizce çeviri içindeki tutarsız pet adlarını eşitle
    for k, v in DUZELT.items():
        if k in ('Güneş', 'Bulut'):
            continue
        en = re.sub(r'(?<![A-Za-z])' + re.escape(k) + r'(?![A-Za-z])', v, en)
    return en


def main():
    klasor = sys.argv[1] if len(sys.argv) > 1 else os.path.join(ROOT, 'ceviri')
    inv_yolu = os.path.join(ROOT, 'levels', 'metinler.json')
    if not os.path.exists(inv_yolu):
        print('önce tools/metin_cikar.py çalıştır: levels/metinler.json yok')
        return 1
    envanter = json.load(open(inv_yolu, encoding='utf-8'))['entries']
    tr_by_id = {e['id']: e['tr'] for e in envanter}

    en_by_id = {}
    dosyalar = sorted(glob.glob(os.path.join(klasor, 'cikti*.json')))
    if not dosyalar:
        print('çeviri dosyası bulunamadı:', klasor)
        return 1
    for yol in dosyalar:
        veri = json.load(open(yol, encoding='utf-8'))
        for k, v in veri.items():
            if not isinstance(v, str) or not v.strip():
                continue
            en_by_id[k] = v
        print(os.path.basename(yol), len(veri))

    sozluk = {}
    eksik, cakisma = [], []
    for eid, tr in tr_by_id.items():
        en = en_by_id.get(eid)
        if en is None:
            eksik.append(tr)
            continue
        ana = anahtar(tr)
        if not ana:
            continue
        if ana in sozluk and sozluk[ana] != en:
            cakisma.append((ana, sozluk[ana], en))
            continue
        sozluk[ana] = duzelt(en)

    # aynı metin farklı id'lerde olabilir; sözlükte tek anahtar yeter
    cikti = {'surum': 1, 'sozluk': dict(sorted(sozluk.items()))}
    yol = os.path.join(ROOT, 'levels', 'dil_en.json')
    json.dump(cikti, open(yol, 'w', encoding='utf-8'), ensure_ascii=False, indent=0)
    print('dil_en.json:', len(sozluk), 'çeviri')
    if eksik:
        print('ÇEVRİLMEYEN', len(eksik), 'örnek:', eksik[:5])
    if cakisma:
        print('ÇAKIŞMA', len(cakisma), 'örnek:', cakisma[:3])
    return 0


if __name__ == '__main__':
    sys.exit(main())
