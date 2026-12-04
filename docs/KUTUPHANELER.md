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
- [x] Oyuncu özelleştirmesi: saç rengi ve modeli, ten, kıyafet, aksesuar; animasyon Canlı/Sade. Ayar kayıtta saklanır. Varsayılan görünüm "Klasik".
- [x] Yeni test: `tests/hdtest.py` (panel, HD açma, Macera + mini oyunda PixiJS çizimi, konsol hatası yok).

## 6. Önerilen yol
1. Laboratuvardaki vektör karakteri ve canlı animasyonu oyuna "Yeni görünüm" seçeneği olarak bağla (eski görünüm seçilebilir kalır).
2. Çizimi PixiJS'e taşı: ışık, parıltı, parçacık, kamera yakınlaştırma.
3. SpriteCook bağlanınca dünya karoları ve nesneler için konsept + karo setleri üret; en iyisini seç.
4. Karakter için Rive'a geç (ya da Meshy ile 3B'den 2B'ye kare üret) ve karşılaştır.
