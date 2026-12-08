# Web sürümü

Oyun tek bir `index.html` dosyasıdır; sunucu gerektirmez (çift tıklayınca da açılır).

```
python tools/build.py dist            # proje kökünden
python platforms/web/paketle.py       # cikti/site/ ve cikti/kalbimin-labirenti-web.zip
```

- **GitHub Pages:** `cikti/site/` içeriğini `gh-pages` dalına ya da depo ayarlarında Pages kaynağı olan klasöre koy. CI taslağı: `tools/ci/ci.yml`.
- **itch.io:** "HTML" türünde proje aç, `kalbimin-labirenti-web.zip` yükle, "This file will be played in the browser" seç, boyut 1280×800 ve "Fullscreen button" açık.
- **Online mod** yalnız claude.ai içinde çalışır (Faz I: bağımsız online).
- `cikti/` üretilir, elle düzenlenmez ve genel sürüme kopyalanmaz.
