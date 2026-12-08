# 💞 Kalbimin Labirenti

İki kişilik bulmaca-labirent oyunu. İki kahraman (isimlerini oyuncular verir) ayrı noktalardan başlar ve kalpte buluşmak için birbirine yardım eder. Tek kişi karakter değiştirerek, iki kişi aynı cihazda ya da online oynayabilir.

- **Sezon 1:** 10 dünya, 100 bölüm.
- **Sezon 2 · Macera:** 10 dünya, 100 el yapımı bulmaca (101–200). Sandık, ayna-ışık, buz, portal, şalter, mıknatıs, rüzgâr, sihirli bahçe ve taşıyıcı bant mekanikleri var.
- **Mini oyunlar:** 10 iki kişilik yarışma ve bir Final Turnuvası.

## Klasörler

| Klasör | İçerik |
|---|---|
| `src/` | Oyunun kaynak parçaları (`sa_*.js` modüller, `maze_v3.*` labirent çekirdeği, CSS, HTML gövdesi, `vendor/` dış kütüphaneler) |
| `levels/` | Sezon 2 bölümleri (ASCII harita + çözücünün bulduğu makro çözüm + ipucu özetleri) |
| `tools/` | `build.py` (tek HTML üretir), `test_all.sh`, `yapi_denetle.py` (ad standardı), `ipucu_hazirla.py`, bölüm çözücüsü `solver/` |
| `tests/` | Playwright testleri: bölüm botu, ipucu, ekran taraması, mini oyunlar, online, mobil, WebKit, Sezon 1 denetimi |
| `platforms/` | `web/` (Pages, itch.io) · `masaustu/` (Windows .exe, Electron) · `mobil/` (Android + iOS, Capacitor) |
| `docs/` | Belgeler (`PLATFORMLAR.md`, `YOL_HARITASI.md`…) ve `gorsel/` denemeleri |

Kurallar: klasör ve dosya adları küçük harf, rakam ve `_` (araçların zorunlu kıldığı `package.json` vb. hariç); `tools/yapi_denetle.py` denetler.

## Derleme

```bash
python3 tools/build.py dist      # dist/index.html (yayın) + dist/_kl_test.html (test kancalı)
```

## Test

Gerekenler: Python 3.11+, `playwright` (Python) ve Chrome/Chromium.

```bash
bash tools/test_all.sh           # tam regresyon (~15 dk)
bash tools/test_all.sh hizli     # kısa sürüm
```

Testin ölçtükleri:
- 100 Macera bölümünün botla gerçek oyunda bitirilmesi
- Telefon, yatay ekran ve bilgisayarda ekran taraması
- Mini oyunlar ve turnuva akışı
- İki sekmeli online test
- Yeni görünüm (PixiJS), müzik, mobil cihazlar (dokunma), Safari motoru (WebKit), masaüstü uygulaması
- Sezon 1'in 1200 haritalık denetimi

## Yeni bölüm doğrulama

```bash
cd tools/solver && python3 msolver2.py ../../levels/w20_final.json
```

## Yol haritası

Bkz. [`docs/YOL_HARITASI.md`](docs/YOL_HARITASI.md) ve derleme/paketleme için [`docs/PLATFORMLAR.md`](docs/PLATFORMLAR.md).
