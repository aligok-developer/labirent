# Görsel ve Animasyon Kütüphaneleri (araştırma · Aralık 2026)

Hedef: Karakterler ve arena her ekranda net, animasyonlar akıcı ve canlı olsun. Oyun web, mobil (Capacitor) ve exe'de (Tauri) aynı kodla çalışmaya devam etsin.

## 1. Çizim motoru
| Seçenek | Ne verir | Lisans | Karar |
|---|---|---|---|
| **PixiJS v8** | En hızlı 2B web çizicisi (WebGL/WebGPU), filtreler (bloom, glow, renk ayarı), blend modları, özel shader | MIT | **Önerilen.** Bugünkü oyun mantığına dokunmadan yalnız çizim katmanı olarak eklenir. |
| Phaser 4 | Tam oyun motoru (sahne, fizik, ses, kamera), yeni WebGL çizici, nesnelere filtreler | MIT | Güçlü ama oyunu baştan yazmayı gerektirir; mevcut 200 bölümlük mantık zaten çalışıyor. Gerekmiyor. |
| Canvas 2D (bugünkü deneme) | Ek kütüphane yok | — | Prototip için yeterli. Işık/parıltı/parçacık arttıkça PixiJS'e geçilir. |

## 2. Karakter animasyonu
| Seçenek | Ne verir | Maliyet | Karar |
|---|---|---|---|
| **Kodla iskelet animasyonu** (laboratuvardaki) | Kemik açıları, sıkışma-esneme, saç/kıyafet yay fiziği, göz kırpma, kutlama. Renk ve parça özelleştirmesi kodla. | Ücretsiz | **Şimdi.** Oyuncu özelleştirmesiyle en uyumlu yol. |
| **Rive** | Editörde kemik, mesh, IK ile karakter; durum makinesi (yürü/dur/it/sevin); veriyle renk değiştirme | Runtime MIT, ücretsiz | **Sonraki adım (önerilen).** Animasyon kalitesini profesyonel seviyeye çıkarır. Karakteri Rive editöründe çizmek gerekir (insan ya da serbest çizer). |
| Spine | Oyun sektörünün standart 2B iskelet animasyonu, hazır saç/kıyafet fiziği | Editör 69 $ / 379 $ (tek sefer) | Rive yetmezse. |
| Lottie | Arayüz animasyonları (menü, kutlama) | Ücretsiz | İsteğe bağlı, arayüz için. |

## 3. Claude'a eklenen / eklenebilecek araçlar
| Araç | Durum | Ne için |
|---|---|---|
| **SpriteCook** eklentisi | Hesaba eklendi; araçları bu oturuma henüz bağlanmadı (bir kez giriş gerekiyor) | Yapay zekâyla sprite, karo seti, arayüz kiti ve kısa animasyon üretimi. Karakter konseptleri ve dünya karoları için. |
| **Meshy** (3B) | Bu ortamda mevcut | 3B karakter + iskelet + yürüme animasyonu üretip 2B kareye çevirmek (Dead Cells yöntemi). Daha "premium" görünüm için alternatif yol. |
| Unity becerileri | Mevcut | Oyun ileride Unity'ye taşınırsa. Şimdilik gerekmiyor. |

## 4. Oyuncu ayarları (planlanan)
- **Karakter görünümü:** Vektör (HD) · Yumuşak piksel · Keskin piksel.
- **Animasyon:** Canlı · Sade (düşük güç ve hareket azaltma).
- **Özelleştirme:** Saç rengi ve modeli, ten, kıyafet, aksesuar (Karakter Atölyesi'ne eklenecek).

## 5. Yapılanlar
- [x] **PixiJS 8.23 eklendi** (`src/vendor/pixi.min.js`, MIT). Tek dosyalı derlemeye gömülü; ağ gerektirmez (web, mobil, exe).
- [x] **Yeni görünüm (HD)** oyunda: Ayarlar → "Görünüm ve karakterler". Vektör karakter, canlı iskelet animasyonu (yürüme, eğilme, saç yayı, sıkışma-esneme, göz kırpma, kazanınca kutlama), PixiJS ile ışık halesi, yumuşak gölge (BlurFilter) ve parçacıklar. PixiJS açılamazsa Canvas 2D ile aynı çizim.
- [x] Oyuncu özelleştirmesi: saç rengi ve modeli, ten, kıyafet, aksesuar; animasyon Canlı/Sade. Ayar kayıtta saklanır. Varsayılan görünüm artık "Yeni görünüm" (v2), Klasik seçilebilir.
- [x] Yeni test: `tests/hdtest.py` (panel, HD açma, Macera + mini oyunda PixiJS çizimi, konsol hatası yok).

- [x] **Aralık 2026 · görseller baştan:** yeni arena (`sa_arena.js`) ve yeni karakter (`sa_hero.js`). Ayrıntı: `YOL_HARITASI.md` İlerleme.
- [x] **ZzFX / ZzFXM** (MIT) müzik ve efekt üreteci: telifsiz, dosyasız, dünya başına özgün tema.
- [x] **Electron 45** (MIT) masaüstü paketi: Windows .exe ve Linux.
- [x] Test araçları: WebKitGTK WebDriver (Safari motoru), Playwright mobil cihaz profilleri, `tests/fiziktest.py`.
- [x] **Lucide vektör simge seti** (ISC/MIT) geometrilerinden derlenmiş çevrimdışı `#ui-*` `<symbol>` takımı (`src/semboller.svg`) ve editör SVG simgeleri (`ED_CUSTOM_SVG`); dış ağ gerektirmez.
- [x] **Cloudflare Edge altyapısı** (`online/cf_worker.js`, Durable Objects WebSocket Hibernation, Cloudflare Calls TURN `/ice` + Cloudflare Pages `https://labirent.pages.dev/`) ve Obsidian & Carved Brass tasarım sistemi (`plan/TASARIM_SISTEMI.md`).

### Araştırma notları (Aralık 2026)
| Seçenek | Bulgu | Karar |
|---|---|---|
| pixi-filters 6.x | PixiJS 8 için resmî filtre paketi (bloom, glow, outline…), MIT | Gerekirse eklenecek; şu an PixiJS'in kendi filtreleri yetiyor, paket boyutu (~210 KB) bu yüzden eklenmedi. |
| Spine (spine-pixi-v8) | Çalışma zamanı bile dağıtım için **ücretli Spine lisansı** istiyor | Şimdilik hayır. |
| Rive (webgl2 runtime) | Çalışma zamanı MIT, ama karakterin Rive editöründe çizilmesi gerekiyor | Bir çizerle çalışılırsa sonraki adım. |
| PixiJS 3D (@pixi/3d, beta) | 2B ile 3B aynı sahnede; 3B model gerekir | Meshy ile model üretilirse değerlendirilebilir. |
| SpriteCook | Konsept üretiyor, ama bu ortamdan dosya indirilemiyor (ağ izni) | İndirme izni verilirse karo/nesne konseptleri için. |

### Seslendirme araştırması (13 Aralık 2026, L18.2c; uygulanmadı)
| Kaynak | Dil | Lisans | Karar |
|---|---|---|---|
| Web Speech API (`speechSynthesis`) | Cihazdaki TR/EN sesler | Tarayıcı özelliği, dosya yok | **Kullanılmıyor**; kullanıcı robotik bulduğu için seslendirme/TTS iptal edildi |
| Piper `tr_TR-dfki-medium` | TR | CC BY-NC-SA 4.0 (ticari değil) | **Kullanılamaz** |
| Coqui XTTS-v2 | çok dilli | Ticari olmayan model lisansı | **Kullanılamaz** |
| F5-TTS-Turkish | TR | CC BY-NC 4.0 | **Kullanılamaz** |
| Pocket TTS Turkish | TR | CC BY 4.0 (atıf şart) | Aday, denenmedi |
| EMA Lightning / FreyaTTS-small | TR | Apache-2.0 olduğu bildiriliyor | Aday, model kartı doğrulanmalı |
| Kokoro | EN | Apache-2.0 | Aday (yalnız İngilizce) |
Kaynak: ssdnodes.com "open-source Turkish TTS models compared", Hugging Face model kartları, readium.org Web Speech notları. Bu adayların hiçbiri projeye eklenmedi; geçerli karar `HIKAYE_PLANI.md` Bölüm 13'teki altyazı ve görsel anlatımdır.

## 6. Önerilen yol (güncel)
1. ✅ Yeni karakter ve arena oyunda, varsayılan görünüm.
2. Nesneleri (sandık, ayna, portal, şalter…) yeni stile uygun yeniden çiz.
3. Karakter için Rive'a geçiş: bir çizerle Rive editöründe kemikli karakter + durum makinesi; oyun tarafı hazır (renkler veriyle bağlanır).
4. SpriteCook indirme izni verilirse dünya karoları için konsept üretip karşılaştır.

## 7. Yazı tipleri ve altyazı (L18.2d · 13 Aralık 2026)
| Öğe | Ne için | Lisans | Kaynak |
|---|---|---|---|
| **Baloo 2** (EkType) 800/600 | Konuşma balonu, başlıklar, sayfa düğmeleri | SIL OFL 1.1 | github.com/google/fonts (ofl/baloo2) |
| **Bangers** (Vernon Adams) | Çizgi roman ses yazıları (ŞAK!, PIRIL!) | SIL OFL 1.1 | github.com/google/fonts (ofl/bangers) |
| Elenen: Chewy, Fredoka, Lilita One | — | OFL | Türkçe harf eksik ya da dosya bozuk |

- Alt küme (Latin + Türkçe + noktalama) woff2, `src/vendor/fontlar/`; `tools/build.py` base64 gömer (çevrimdışı çalışır); lisans metinleri `*_ofl.txt`.
- Altyazı motoru kendi kodumuz (`src/sa_diyalog.js`, ek kütüphane yok); kuralların kaynakları `HIKAYE_PLANI.md` Bölüm 13.1–13.5.
- Seslendirme seçenekleri (ElevenLabs, Cartesia, cihaz sentezi) **iptal**: kullanıcı "hepsi çok yapay zekâ gibi" deyip altyazıyı seçti.
