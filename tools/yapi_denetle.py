"""Klasör ve dosya adı standardını denetler (bkz. plan/FAZ_PLANI.md → Adlandırma standardı).
Kullanım: python tools/yapi_denetle.py   (proje kökü otomatik bulunur). Çıkış 0 = uygun."""
import os, re, sys
ROOT = os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
# araçların zorunlu kıldığı adlar ve üretilen/dış klasörler denetim dışı
SKIP_DIRS = {'.git', '.github', 'node_modules', 'dist', '__pycache__', 'cikti', 'www'}
SKIP_PATHS = {'platforms/mobil/android', 'platforms/mobil/ios', 'platforms/masaustu/oyun'}
FIXED = {'README.md', '.gitignore', 'package.json', 'package-lock.json', 'capacitor.config.json'}
DIR_RE = re.compile(r'[a-z0-9_]+'); FILE_RE = re.compile(r'[a-z0-9_]+(\.[a-z0-9]+)+')
DOC_RE = re.compile(r'[A-Z0-9_]+\.md')
bad = []
for d, ds, fs in os.walk(ROOT):
    rel = os.path.relpath(d, ROOT).replace(os.sep, '/')
    ds[:] = [x for x in ds if x not in SKIP_DIRS and (rel + '/' + x).lstrip('./') not in SKIP_PATHS]
    for x in ds:
        if not DIR_RE.fullmatch(x): bad.append((rel + '/' + x).lstrip('./') + '/  (klasör: küçük harf, rakam, _)')
    for f in fs:
        p = (rel + '/' + f).lstrip('./')
        if f in FIXED: continue
        if f.endswith('.md'):
            if not (rel == 'docs' and DOC_RE.fullmatch(f)): bad.append(p + '  (.md yalnız plan/ klasöründe; projede yalnız README.md)')
        elif not FILE_RE.fullmatch(f): bad.append(p + '  (dosya: küçük harf, rakam, _, nokta)')
plan = os.path.join(ROOT, '..', 'plan')
if os.path.isdir(plan):
    for f in os.listdir(plan):
        if not DOC_RE.fullmatch(f): bad.append('plan/' + f + '  (plan dosyası: BUYUK_HARF.md)')
for b in bad: print('UYGUNSUZ', b)
print('YAPI', 'OK' if not bad else 'HATA %d' % len(bad))
sys.exit(1 if bad else 0)
