"""Seslendirme dosyaları (L18.2c) — replikleri çıkarır, betiği yazar, ElevenLabs ile ses üretir.

Replik kaynağı: src/sa_sayfa.js (soz satırları, kimlik s<sayfa>_<panel>_<sıra>) ve src/sa_sahne.js açılış sahnesi
(kimlik a0_<sıra>, sıra 1'den). İngilizce metin levels/dil_en.json → sozluk. Çıktı: ses/<dil>/<kimlik>.mp3
(build.py bunları dist/ ve docs/ içine kopyalar ve SESL_DOSYA listesini doldurur; oyun dosyası olan repliği çalar).

Kullanım:
  python tools/ses_uret.py liste                 # bütün replikler (tr + en), eksik çeviri ve eksik dosya
  python tools/ses_uret.py betik                 # plan/SESLENDIRME_BETIGI.md içindeki replik tablosunu yeniler
  python tools/ses_uret.py aday gunes tr         # ElevenLabs ses kitaplığında karaktere uygun adaylar
  python tools/ses_uret.py uret [--dil tr|en] [--kim gunes] [--id s1_1_1] [--yeniden]

Anahtar: ELEVENLABS_API_KEY ortam değişkeni ya da depo DIŞINDA ~/.labirent/elevenlabs_anahtar.txt.
Anahtar hiçbir zaman yazdırılmaz, depoya girmez. Karakter sesleri ses/sesler.json (ses kimlikleri + yönetmen notu).
Gerçek sanatçı kaydı gelirse: aynı adla ses/<dil>/<kimlik>.mp3 olarak koymak yeter (üretim aracı gerekmez).
"""
import json, os, re, sys, urllib.request, urllib.error, urllib.parse

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SES = os.path.join(ROOT, 'ses')
API = 'https://api.elevenlabs.io'


def _js_str(s):
    return json.loads('"' + s.replace('\\"', '\u0001').replace('"', '\\"').replace('\u0001', '\\"') + '"')


def replikler():
    """[{id, kim, ton, tr, en, yer}] sırayla."""
    sozluk = json.load(open(os.path.join(ROOT, 'levels', 'dil_en.json'), encoding='utf-8')).get('sozluk', {})
    out = []
    sayfa = open(os.path.join(ROOT, 'src', 'sa_sayfa.js'), encoding='utf-8').read()
    for m in re.finditer(r'\{[^{}]*?kim: "(\w+)", id: "(\w+)", tr: "((?:[^"\\]|\\.)*)"([^{}]*)\}', sayfa):
        ton = re.search(r'ton: "(\w+)"', m.group(4))
        out.append({'id': m.group(2), 'kim': m.group(1), 'ton': ton.group(1) if ton else '', 'tr': _js_str(m.group(3)), 'yer': 'sayfa'})
    sahne = open(os.path.join(ROOT, 'src', 'sa_sahne.js'), encoding='utf-8').read()
    a = sahne.index('soz: ['); b = sahne.index(']', a)
    for i, m in enumerate(re.finditer(r'kim: "(\w+)", tr: "((?:[^"\\]|\\.)*)"([^}]*)\}', sahne[a:b])):
        out.append({'id': 'a0_%d' % (i + 1), 'kim': m.group(1), 'ton': 'fisilti' if 'fisilti: true' in m.group(3) else '', 'tr': _js_str(m.group(2)), 'yer': 'açılış'})
    for r in out:
        r['en'] = sozluk.get(r['tr'], '')
    ids = [r['id'] for r in out]
    assert len(ids) == len(set(ids)), 'yinelenen replik kimliği'
    return out


def ayar():
    p = os.path.join(SES, 'sesler.json')
    return json.load(open(p, encoding='utf-8'))


def anahtar():
    k = os.environ.get('ELEVENLABS_API_KEY', '').strip()
    if not k:
        p = os.path.join(os.path.expanduser('~'), '.labirent', 'elevenlabs_anahtar.txt')
        if os.path.exists(p):
            k = open(p, encoding='utf-8').read().strip()
    if not k:
        sys.exit('ElevenLabs anahtarı yok: ELEVENLABS_API_KEY ya da ~/.labirent/elevenlabs_anahtar.txt')
    return k


def istek(yol, veri=None, ikili=False):
    req = urllib.request.Request(API + yol, data=None if veri is None else json.dumps(veri).encode('utf-8'),
                                 headers={'xi-api-key': anahtar(), 'Content-Type': 'application/json', 'Accept': 'audio/mpeg' if ikili else 'application/json'},
                                 method='POST' if veri is not None else 'GET')
    try:
        with urllib.request.urlopen(req, timeout=120) as r:
            b = r.read()
            return b if ikili else json.loads(b.decode('utf-8'))
    except urllib.error.HTTPError as e:
        sys.exit('ElevenLabs hatası %s: %s' % (e.code, e.read().decode('utf-8', 'replace')[:400]))


def metin(r, dil, model):
    t = r[dil]
    if 'v3' in model:
        # v3 ses etiketleri: önce ses/yonetmen.json satır notu, yoksa tona göre (fısıltı / telaş)
        yp = os.path.join(SES, 'yonetmen.json')
        Y = json.load(open(yp, encoding='utf-8')) if os.path.exists(yp) else {}
        etiket = Y.get(r['id']) or {'fisilti': '[whispers]', 'telas': '[panicked]'}.get(r['ton'], '')
        if etiket:
            parca = etiket.split(' ... ')
            if len(parca) == 1:
                t = parca[0] + ' ' + t
            else:  # "a ... b": b etiketi cümlenin ortasındaki duraksamadan (…) sonra
                i = t.find('…', 1)
                t = parca[0] + ' ' + (t[:i + 1] + ' ' + parca[1] + ' ' + t[i + 1:].lstrip() if i > 0 else t)
    return t


def uret(args):
    A = ayar(); model = A.get('model', 'eleven_v3')
    dil_l = [args[args.index('--dil') + 1]] if '--dil' in args else ['tr', 'en']
    kim = args[args.index('--kim') + 1] if '--kim' in args else None
    tek = args[args.index('--id') + 1] if '--id' in args else None
    yeniden = '--yeniden' in args
    n = 0
    for r in replikler():
        if (kim and r['kim'] != kim) or (tek and r['id'] != tek):
            continue
        for dil in dil_l:
            if not r[dil]:
                print('çeviri yok, atlandı:', r['id'], dil); continue
            hedef = os.path.join(SES, dil, r['id'] + '.mp3')
            if os.path.exists(hedef) and not yeniden:
                continue
            K = A['karakter'].get(r['kim'], {})
            if K.get('kaynak'):
                K = dict(A['karakter'][K['kaynak']], ayar=K.get('ayar', A['karakter'][K['kaynak']].get('ayar', {})))
            vid = K.get(dil) or K.get('tr')
            if not vid:
                print('ses kimliği yok (ses/sesler.json):', r['kim'], dil); continue
            vs = dict(A.get('ayar', {})); vs.update(K.get('ayar', {}))
            b = istek('/v1/text-to-speech/%s?output_format=mp3_44100_128' % urllib.parse.quote(vid),
                      {'text': metin(r, dil, model), 'model_id': model, 'voice_settings': vs}, ikili=True)
            os.makedirs(os.path.dirname(hedef), exist_ok=True)
            open(hedef, 'wb').write(b); n += 1
            print('yazıldı', dil, r['id'], len(b), 'bayt')
    print('toplam yeni dosya:', n)


def aday(args):
    kim, dil = args[0], (args[1] if len(args) > 1 else 'tr')
    K = ayar()['karakter'][kim]
    q = {'page_size': 12, 'language': dil}
    q.update(K.get('arama', {}))
    d = istek('/v1/shared-voices?' + urllib.parse.urlencode(q))
    for v in d.get('voices', []):
        print(v.get('voice_id'), '|', v.get('name'), '|', v.get('gender'), v.get('age'), v.get('accent'), '|', (v.get('description') or '')[:90])


def liste():
    R = replikler(); eksik = 0
    for r in R:
        dosya = ''.join(d if os.path.exists(os.path.join(SES, d, r['id'] + '.mp3')) else '-' for d in ('tr', 'en'))
        print('%-7s %-9s %-8s [%s] %s | %s' % (r['id'], r['kim'], r['ton'], dosya, r['tr'], r['en'] or '(ÇEVİRİ YOK)'))
        eksik += 0 if r['en'] else 1
    print(len(R), 'replik ·', eksik, 'eksik çeviri')


def betik():
    p = os.path.join(ROOT, 'plan', 'SESLENDIRME_BETIGI.md')
    t = open(p, encoding='utf-8').read()
    a = t.index('<!-- REPLIKLER:BAS -->'); b = t.index('<!-- REPLIKLER:SON -->')
    ad = {'gunes': 'Turuncu (Güneş)', 'bulut': 'Mavi (Bulut)', 'golge': 'Gölge', 'murekkep': 'Mürekkep', 'yanki': 'Yankı'}
    ton = {'fisilti': 'fısıltı', 'telas': 'telaşlı', '': ''}
    satir = ['| Kimlik | Yer | Karakter | Ton | Türkçe | English |', '|---|---|---|---|---|---|']
    for r in replikler():
        satir.append('| `%s` | %s | %s | %s | %s | %s |' % (r['id'], r['yer'], ad.get(r['kim'], r['kim']), ton.get(r['ton'], r['ton']), r['tr'], r['en']))
    t = t[:a] + '<!-- REPLIKLER:BAS -->\n' + '\n'.join(satir) + '\n' + t[b:]
    open(p, 'w', encoding='utf-8').write(t)
    print('betik güncellendi:', len(satir) - 2, 'replik')


if __name__ == '__main__':
    k = sys.argv[1] if len(sys.argv) > 1 else 'liste'
    {'liste': lambda: liste(), 'betik': lambda: betik(), 'uret': lambda: uret(sys.argv[2:]), 'aday': lambda: aday(sys.argv[2:])}[k]()
