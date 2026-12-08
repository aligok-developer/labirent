"""Web paketi: dist/index.html → cikti/ (GitHub Pages klasörü + itch.io zip).
Kullanım (proje kökünden): python tools/build.py dist && python platforms/web/paketle.py"""
import os, shutil, zipfile
K = os.path.dirname(os.path.abspath(__file__))
src = os.path.join(K, '..', '..', 'dist', 'index.html')
if not os.path.exists(src): raise SystemExit('Önce derle: python tools/build.py dist')
out = os.path.join(K, 'cikti'); site = os.path.join(out, 'site')
shutil.rmtree(out, ignore_errors=True); os.makedirs(site)
shutil.copy2(src, os.path.join(site, 'index.html'))
open(os.path.join(site, '.nojekyll'), 'w').close()
z = os.path.join(out, 'kalbimin_labirenti_web.zip')
with zipfile.ZipFile(z, 'w', zipfile.ZIP_DEFLATED) as f: f.write(src, 'index.html')
print('hazır:', site, 've', z, os.path.getsize(z), 'bayt')
