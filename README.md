# 👫 Labirent

İki kişilik bulmaca-labirent oyunu. İki kahraman (isimlerini oyuncular verir) ayrı noktalardan başlar ve kalpte buluşmak için birbirine yardım eder. Tek kişi karakter değiştirerek, iki kişi aynı cihazda ya da online oynayabilir. Tek atlas, 20 dünyada 1–200 arası ilerleyen bir kampanya sunar: 1–100 rastgele üretilen labirentler, 101–200 el yapımı Macera bulmacalarıdır.

- **Kampanya · 1–100:** 10 dünya, sıralı bölüm açma.
- **Macera · 101–200:** 10 dünya, 100 el yapımı bulmaca. Sandık, ayna-ışık, buz, portal, şalter, mıknatıs, rüzgâr, sihirli bahçe ve taşıyıcı bant mekanikleri var.
- **Mini oyunlar:** 9 iki kişilik yarışma ve bir Final Turnuvası.
- **Online:** Oda kodu ya da davet bağlantısıyla iki cihazdan birlikte oynama (`online/cf_worker.js` Cloudflare Workers + Durable Objects sıfır-uyku aktarıcı + Cloudflare Calls TURN `/ice` destekli WebRTC P2P; yedek `online/server.js`).
- **Canlı adresler:** Cloudflare Pages (`https://labirent.pages.dev/`) · GitHub Pages (`https://aligok-developer.github.io/labirent/`).

## Klasörler

| Klasör | İçerik |
|---|---|
| `src/` | Oyunun kaynak parçaları (`sa_*.js` modüller, `maze_v3.*` labirent çekirdeği, CSS, HTML gövdesi, `vendor/` dış kütüphaneler) |
| `levels/` | Macera 101–200 bulmacaları (ASCII harita + makro çözüm + ipucu özetleri), bölüm verileri ve kanonik İngilizce sözlük `levels/dil_en.json` |
| `tools/` | `build.py` (tek HTML üretir), `test_all.sh`, `yapi_denetle.py` (ad standardı), `ipucu_hazirla.py`, bölüm çözücüsü `solver/` |
| `tests/` | Playwright testleri: bölüm botu, fizik (`fiziktest.py`), 10.200 tohumluk rastgele kalite (`gameplaytest.py`), ipucu, ekran taraması, mini oyunlar, online (sahte oda + gerçek relay + canlı P2P), mobil, WebKit ve rastgele kampanya haritası denetimi |
| `online/` | Online aktarıcılar (`cf_worker.js` Cloudflare Workers/Durable Objects + `wrangler.toml`, `server.js` Node/Render yedeği) |
| `docs/` | GitHub Pages yayını (`docs/index.html` = `dist/index.html` ile eşit derlenmiş oyun) |
| `platforms/` | `web/` (Pages, itch.io) · `masaustu/` (Windows .exe, Electron) · `mobil/` (Android + iOS, Capacitor) |
| `plan/` | Bütün belgeler: `BASLA.md` (giriş), `FAZ_PLANI.md`, `OYNANIS_STANDARTLARI.md`, `TASARIM_SISTEMI.md`, `YOL_HARITASI.md`, `PLATFORMLAR.md`… |

Kurallar: .md belgeler yalnız `plan/` içinde; klasör ve dosya adları küçük harf, rakam ve `_` (araçların zorunlu kıldığı `package.json` vb. hariç); `tools/yapi_denetle.py` denetler.

## Derleme

```bash
npm ci                           # bir kez: derleme araçları (esbuild, PixiJS; sürümler package.json'da sabit)
python3 tools/build.py dist      # dist/index.html (yayın, küçültülmüş) + dist/_kl_test.html (test kancalı)
npm run pixi                     # yalnız PixiJS sürümü değişirse: src/vendor/pixi.min.js'i yeniden üretir
```

Hata ayıklarken küçültmesiz derleme: `KL_KUCULTME=0 python3 tools/build.py dist`.

## Test

Gerekenler: Python 3.11+, `playwright` (Python) ve Chrome/Chromium.

```bash
bash tools/test_all.sh           # tam regresyon (~25 dk)
bash tools/test_all.sh hizli     # kısa sürüm
```

Testin ölçtükleri:
- 100 Macera bölümünün botla gerçek oyunda bitirilmesi
- Telefon, yatay ekran ve bilgisayarda ekran taraması
- Mini oyunlar ve turnuva akışı
- Online: iki sekme (sahte oda), gerçek relay ile uçtan uca (davet, kopma algılama, gecikme, trafik), hareket tahmini, relay protokolü ve kapasitesi
- Yeni görünüm (PixiJS), müzik, mobil cihazlar (dokunma), Safari motoru (WebKit), masaüstü uygulaması
- Rastgele üretilen kampanya haritalarının 1200 tohumluk denetimi

## Yayın

Derledikten sonra `dist/index.html` dosyasını `docs/index.html` olarak kopyala (`python tools/build.py docs`). main'e gönderince GitHub Pages ve `.github/workflows/cloudflare_yayin.yml` ile Cloudflare Pages (`labirent.pages.dev`) + aktarıcı (`labirent-relay`) kendiliğinden yayınlanır ve canlıda doğrulanır.

> Ajan devam/devir kuralları için [`plan/BASLA.md`](plan/BASLA.md) ve aktif durum noktası için [`plan/FAZ_PLANI.md`](plan/FAZ_PLANI.md) dosyasına bakın.

## Yeni bölüm doğrulama

```bash
cd tools/solver && python3 msolver2.py ../../levels/w20_final.json
```

## Yol haritası

Bkz. [`plan/YOL_HARITASI.md`](plan/YOL_HARITASI.md) ve derleme/paketleme için [`plan/PLATFORMLAR.md`](plan/PLATFORMLAR.md). Yapay zekâ ajanları [`plan/BASLA.md`](plan/BASLA.md) ile başlar.
