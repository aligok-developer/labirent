"""Kullanıcıya görünen Türkçe metinleri kaynaklardan toplar (Faz H2 — İngilizce dil desteği).

Kullanım:
  python tools/metin_cikar.py            # levels/metinler.json üretir, özet basar
  python tools/metin_cikar.py --liste    # bütün adayları ekrana basar

Toplananlar: sa_body.html metin düğümleri + aria-label/title/placeholder/alt,
src/*.js dizgi sabitleri (bağlamıyla), levels/levels.json name/intro.
Çıktı: levels/metinler.json  {"entries": [{id, tr, kaynak, baglam}], "birlestirme": [...], "sablon": [...]}
"""
import os, re, sys, json

ROOT = os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
SRC = os.path.join(ROOT, 'src')

# --- aday süzgeci -----------------------------------------------------------
ATTRS = ('aria-label', 'title', 'placeholder', 'alt')
TURKCE = set('çğıöşüÇĞİÖŞÜâîû')
CODE_IZ = re.compile(r'^(?:[.#@]|https?:|data:|var |function|const |let |return|if \(|else|\d+px|<|/|\\)')
CSS_IZ = re.compile(r'px|rgba?\(|gradient|translate|scale|rotate|var\(--|cubic-bezier|@media|@keyframes|:last-child|:first-child|nth-child')
CSS_SELECTOR = re.compile(r'^[a-z0-9_:.#\-\[\]()>+~, ]+$')
# teknik tanıtıcılar: camelCase, kimlik adları, seçiciler (gerçek metin değil)
KIMLIK = re.compile(r'^[a-z][A-Za-z0-9_$]*(?:[A-Z][A-Za-z0-9_$]*)+$')
KIMLIK2 = re.compile(r'^(?:btn|tgl|ov|res|col|ed|skin|mini|party|maze|pick|cont|season|world|level|game|story|screen|title|star|board|blue|gl|coop|ability|hint|undo|swap|magnet|b|bg|ico|nav|w|wb|map|p|s|t)[A-Z0-9][A-Za-z0-9_$\-]*$')
SECICI = re.compile(r'[#>~+]|:last-child|:first-child|\.[a-z][a-z0-9\-]*[ ,]')


def elenmis(s, kaynak_tipi):
    s = s.strip()
    if len(s) < 2 or len(s) > 500:
        return True
    if not re.search(r'[A-Za-zÇĞİÖŞÜçğıöşü]', s):
        return True
    if CODE_IZ.match(s) or CSS_IZ.search(s):
        return True
    if '%%' in s or '{' in s or '}' in s or '\\u' in s:
        return True
    if kaynak_tipi == 'js':
        if KIMLIK.match(s) or KIMLIK2.match(s):
            return True
        if SECICI.search(s) and ' ' in s and not re.search(r'[ÇĞİÖŞÜçğıöşü]', s):
            return True
        # boşluksuz, küçük harf, Türkçe karakter yok → anahtar/sınıf
        if ' ' not in s and not (set(s) & TURKCE) and s == s.lower():
            return True
    if CSS_SELECTOR.match(s) and not (set(s) & TURKCE) and ' ' not in s and len(s) < 30:
        return True
    return False


class Toplayici:
    def __init__(self):
        self.entries = []
        self.index = {}       # tr -> entry
        self.birlestirme = []  # parçalı (dinamik) dizgiler
        self.sablon = []       # ${...} içeren şablonlar

    def ekle(self, tr, kaynak, baglam, tip='metin'):
        tr = tr.strip()
        if elenmis(tr, tip):
            return
        e = self.index.get(tr)
        if e:
            if kaynak not in e['kaynaklar']:
                e['kaynaklar'].append(kaynak)
            return
        e = {'id': 'm%03d' % (len(self.entries) + 1), 'tr': tr,
             'kaynak': kaynak, 'kaynaklar': [kaynak], 'baglam': baglam}
        self.entries.append(e)
        self.index[tr] = e


def satir_no(s, pos):
    return s.count('\n', 0, pos) + 1


def baglam(s, pos, n=90):
    a = max(0, pos - n)
    b = min(len(s), pos + n)
    c = s[a:b].replace('\n', ' ⏎ ')
    return ('…' if a else '') + c + ('…' if b < len(s) else '')


# --- HTML -------------------------------------------------------------------
def html_tara(t):
    s = open(os.path.join(SRC, 'sa_body.html'), encoding='utf-8').read()
    # metin düğümleri
    for m in re.finditer(r'>([^<>]+)<', s):
        parca = m.group(1)
        if not parca.strip():
            continue
        # satır içi ayrı etiketlerle bölünmüş metinleri kendi düğümü olarak al
        t.ekle(parca, 'src/sa_body.html:%d' % satir_no(s, m.start()), 'metin düğümü', 'html')
    # nitelikler
    for a in ATTRS:
        for m in re.finditer(r'\b' + a + r'="([^"]*)"', s):
            t.ekle(m.group(1), 'src/sa_body.html:%d' % satir_no(s, m.start()), a, 'html')


# --- JS ---------------------------------------------------------------------
JS_DIZGI = re.compile(r'''(?:"((?:[^"\\\n]|\\.)*)"|'((?:[^'\\\n]|\\.)*)'|`((?:[^`\\]|\\.)*)`)''', re.S)


def js_coz(s):
    def yer(m):
        e = m.group(1)
        if e is None:
            return m.group(0)
        try:
            return e.encode('utf-8').decode('unicode_escape')
        except Exception:
            return e
    return re.sub(r'\\(u[0-9a-fA-F]{4}|x[0-9a-fA-F]{2}|.)', yer, s)


def js_tara(t):
    for ad in sorted(os.listdir(SRC)):
        if not ad.endswith('.js') or ad == 'vendor':
            continue
        yol = os.path.join(SRC, ad)
        s = open(yol, encoding='utf-8').read()
        # yorumları kabaca at (dizgi içindeki // bozulmasın diye yalnız satır başı yorumları)
        for m in JS_DIZGI.finditer(s):
            g = m.group(0)
            govde = m.group(1) or m.group(2) or m.group(3) or ''
            deger = js_coz(govde)
            if '${' in deger:
                t.sablon.append({'kaynak': 'src/%s:%d' % (ad, satir_no(s, m.start())), 'tr': deger,
                                 'baglam': baglam(s, m.start())})
                continue
            # birleştirme (parçalı metin) tespiti
            once = s[max(0, m.start() - 30):m.start()].rstrip()
            sonra = s[m.end():m.end() + 30].lstrip()
            parcali = once.endswith('+') or sonra.startswith('+')
            if parcali and not elenmis(deger, 'js'):
                t.birlestirme.append({'kaynak': 'src/%s:%d' % (ad, satir_no(s, m.start())), 'tr': deger,
                                      'baglam': baglam(s, m.start())})
                continue
            t.ekle(deger, 'src/%s:%d' % (ad, satir_no(s, m.start())), baglam(s, m.start()), 'js')


# --- json -------------------------------------------------------------------
def levels_tara(t):
    yol = os.path.join(ROOT, 'levels', 'levels.json')
    ver = json.load(open(yol, encoding='utf-8'))
    for k in sorted(ver):
        b = ver[k]
        if b.get('name'):
            t.ekle(b['name'], 'levels/levels.json:' + k + '.name', 'bölüm adı', 'json')
        if b.get('intro'):
            t.ekle(b['intro'], 'levels/levels.json:' + k + '.intro', 'bölüm girişi', 'json')


def main():
    t = Toplayici()
    html_tara(t)
    js_tara(t)
    levels_tara(t)
    cikti = {'entries': t.entries, 'birlestirme': t.birlestirme, 'sablon': t.sablon}
    yol = os.path.join(ROOT, 'levels', 'metinler.json')
    json.dump(cikti, open(yol, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    print('metinler.json:', len(t.entries), 'metin,', len(t.birlestirme), 'birleştirme,', len(t.sablon), 'şablon')
    if '--liste' in sys.argv:
        for e in t.entries:
            print(e['id'], '|', e['kaynak'], '|', e['tr'].replace('\n', ' ⏎ '))


if __name__ == '__main__':
    main()
