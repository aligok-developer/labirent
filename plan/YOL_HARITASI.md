# Labirent — Büyüme Yol Haritası (v1 · Aralık 2026)

Bu belge ürün hedeflerini ve geçmiş denetim notlarını tutar; güncel iş sırası `FAZ_PLANI.md` içindedir. Sezon 2 şartnamesinin (`SEZON2_PLAN.md`) yerine geçmez.

## 0. Güncel durum · 10 Aralık 2026

- Web sürümü ücretsiz GitHub Pages'te çalışır; bu turdaki kaynak değişiklikleri henüz push edilmedi. Android/iOS kullanıcı kararıyla en son aşamada.
- Online hikâye 1–200 tek akış; mobil web yetenek çarkı, karakter/hayvan stili eşitlemesi ve hayvan davranışları uygulandı.
- Kontroller: 10.200 rastgele üretim örneği, 8 mobil cihaz/yönü, iki tarayıcı online 1. bölüm ve 101/142/172/194 Macera bitirişleri geçti.
- Kalan kalite kapıları `FAZ_PLANI.md` Faz K3'te izleniyor. Alt/üst labirent katları proje veri modelinde henüz yok; kedi şu an aynı katta tek duvar aşabiliyor. Katlı yapı tasarımı netleşmeli.

> Bu belgenin 2. ve 4. bölümlerindeki “bugünkü durum” ve “eksikler” tabloları ilk denetimin tarihsel kaydıdır; güncel durum olarak okunmamalıdır.

---

## 1. Hedef

Labirent'ni kişisel bir hediye oyunundan **web, mobil (Android/iOS) ve PC'de (Windows .exe) yayınlanabilen**, GitHub'da düzenli tutulan, iki kişilik bir bulmaca-labirent oyununa büyütmek.

- **Tür:** Ateş ve Su gibi iki karakterli, It Takes Two gibi her dünyada yeni mekanik getiren, Portal 2 gibi iletişime dayalı ortak bulmaca oyunu.
- **Ayırt edici yanımız:** Izgara tabanlı, el yapımı ve **çözücüyle kanıtlanmış** bulmacalar. Tek kişi karakter değiştirerek, iki kişi aynı cihazda ya da online oynayabiliyor.

## 2. İlk denetim envanteri (tarihsel kayıt)

| Alan | Durum |
|---|---|
| İçerik | Sezon 1: 100 bölüm (rastgele üretimli, 1200 harita denetimi). Sezon 2: 100 el yapımı bölüm (101–200), 10 dünya, 10 mini oyun. |
| Doğrulama | Python makro çözücü (`adv/msolver2.py`), oyun içi Playwright botu, ekran taraması, Sezon 1 denetimi. Hepsi elle çalıştırılıyor. |
| Kod | Tek HTML dosyası (~1,1 MB). `build.py` 15+ parça dosyayı tek bir fonksiyon kapsamına yapıştırıyor. Davranış "sarmalayıcı" (wrapper) zincirleriyle genişletilmiş. |
| Online | Yalnız claude.ai artifact'inin `window.claude.use("room")` API'si üstünde çalışıyor. **claude.ai dışında (web sitesi, mobil, exe) online çalışmaz.** Skor tablosu da artifact veritabanına bağlı. |
| Karakterler | 26×36 piksel ızgaradan üretilen SVG; ön/arka/yan 3 görünüm, göz kırpma var. **Yürüme animasyonu yok:** karakter kareler arasında 0,14 sn'lik düz bir kaymayla ilerliyor. |
| Ses | Sentezlenmiş kısa efektler. Gerçek müzik yok ("Müzik" ayarı var ama içerik az). |
| Hikâye | Yok. Dünyaların adları ve tek satırlık bölüm girişleri var, ama bağlayan bir anlatı yok. |
| Dil | Yalnız Türkçe. |
| Depo | Git yok. Çalışma klasöründe yüzlerce yedek ve ekran görüntüsü var. |

## 3. Rakip ve emsal analizi (oyuncu yorumlarından)

| Oyun | Oyuncuların sevdiği | Oyuncuların şikâyeti | Bize dersi |
|---|---|---|---|
| **Ateş ve Su serisi** (web + mobil) | Nostalji, iki kişilik takım işi, elmas toplama | Bazı bölümler "imkânsız" zor ve hiç ipucu yok. Mobilde kontroller kafa karıştırıcı ve gecikmeli. Online'da partner bulmak zor, kopmalar. Reklam ve para kazanma şikâyetleri. Online, kontrolcü desteği eksik. Yavaş karakter hareketi. | Kademeli **ipucu sistemi**, iyi **mobil kontrol**, **reklamsız** model, partner yokken **bot/tek kişi** modu, akıcı hareket. |
| **It Takes Two** | Her dünyada yeni mekanik, iki oyuncuya farklı araçlar, araya serpiştirilmiş rekabetçi mini oyunlar, "kanepede" konuşturan tasarım | Hikâye tahmin edilebilir, diyaloglar unutulur. Rehber karakter (Dr. Hakim) sinir bozucu. | Mekanik çeşitliliği doğru yol. **Hikâye kısa, samimi ve araya giren değil**. Can sıkan rehber karakter yok. |
| **Split Fiction** | Her bölüm yeni bir şey, iki karaktere bölüm bölüm farklı güçler, cilalı her parça | Tek başına oynanamıyor, tempo yer yer aşırı hızlı | Asimetrik yetenekleri bölüm bölüm değiştir. Tek kişi modumuz (karakter değiştirme) bir artı, korunmalı. |
| **Portal 2 co-op** | İşaret (ping) ve jestlerle konuşmadan anlaşma | — | Araştırma: oyuncular sesli sohbeti tercih ediyor ama **ortak işaretlerin eş zamanlı eylemler için gerekli** olduğunu düşünüyor. Bizdeki 📍 işaret ve emoji çubuğu doğru yönde, geliştirilecek. |
| **Pico Park** | Basit kurallar, kaos, kahkaha, arkadaşlık sınavı | İçerik sınırlı, online zayıf | Basit kural + sosyal kaos güçlü bir formül. Mini oyunlarımız bunu taşıyabilir. |
| **Unravel Two** | Güzel sunum, iki karakterin birbirine bağlı olması | Kısa, kolay, online yok. Bulmacaların bir kısmı tek kişi için tasarlanmış gibi. Tek kişi modu daha az keyifli. | **"Peşinden gelen" (tagalong) tuzağından kaçın**: her bölümde iki karakter de işe yaramalı. |
| **Biped** | Sevimli, çiftlerin birlikte oynaması, aksesuar/şapka toplama | Kısa, PS4'te online yok, bazı bölümler yalnız co-op'ta | Kozmetik ödüller (şapka/aksesuar) motivasyon katıyor. Bizde Karakter Atölyesi var, ödüllerle bağlanabilir. |
| **Inside / Unravel (anlatım)** | Hiç diyalog olmadan, ortamla ve eylemle hikâye anlatmak | — | Bizim için en uygun anlatım: **sözsüz ya da çok az metinli**, çevre ve kısa çizgi-roman aralarıyla. |

**Bulmaca tasarımı ilkeleri (araştırmadan):**
- İpucu **isteğe bağlı ve kademeli** olmalı: önce yön göster, cevabı en son ver. "Takıldım" anını süre ya da tekrar eden başarısızlıkla algıla.
- "Kapı" tipi co-op'tan (biri işi yapar, öbürü kapıda bekler) kaçın. İki oyuncuya **tamamlayıcı eylemler** ver.
- Hareket hissi (game feel): ivmelenme, toz bulutu, sıkışma-esneme (squash & stretch), sesle senkron. Bunlar mekaniği değiştirmeden oyunu "canlı" gösterir.

## 4. Eksikler (öncelik sırasıyla)

### A. Oyuncunun ilk 10 saniyede gördükleri
1. **Karakter animasyonu yok.** Yürüme döngüsü, adım tozu, başlarken eğilme, dururken hafif sıkışma, bekleme nefesi yok.
2. **Hikâye yok.** Oyuncu neden labirentte olduğunu bilmiyor.
3. **Müzik yok**, efektler çok basit.

### B. Oynanış kalitesi
4. Sezon 2'nin son dünyaları kolay (22–67 adım). 121–128 orta zorlukta.
5. **İpucu sistemi** Sezon 2'de yoktu (8 Aralık 2026'da eklendi). Çözücümüz çözümü zaten biliyor, bu yüzden kademeli ipucu verebiliriz.
6. Ertelenen mekanikler:
   - Ritimli kapılar ve karakterlere özel zaman yetenekleri
   - Bantta mavi/turuncu kahraman ayrımı
   - Rüzgâr yönünü çeviren şalter ve sandık sürükleme
   - Portalı değiştiren şalter
   - Final kaçış sahnesi
7. Mini oyunların bilgisayar rakibi basit, oyunlar dengelenmedi.

### C. Platform
8. **Online, claude.ai dışında çalışmıyor.** Kendi bağlantı katmanımız gerekiyor: önce eşler arası (WebRTC), sonra gerekirse sunucu.
9. Mobil kontroller: kaydırma ve yön tuşu seçenekleri, sol/sağ el düzeni, büyük dokunma alanları (en az 44×44 pt).
10. Paketleme: Windows .exe, Android, iOS. GitHub Pages ve itch.io'da web sürümü.
11. Kayıtlar yalnız tarayıcıda. Dışa ve içe aktarma ile bulut kaydı yok.

### D. Mühendislik
12. Depo yok, test ve CI yok, testler elle çalışıyor.
13. Sarmalayıcı zincirleri yüzünden isim çakışmaları oluyor (örnek: "belt" hatası). Modüler yapıya ve otomatik testlere ihtiyaç var.
14. Tek 1,1 MB dosya. Mobilde açılış süresi ve bellek ölçülmedi.

### E. Erişilebilirlik ve dil
15. Renk körlüğü: plaka ve kapılar yalnız renkle ayrılıyor; şekil/simge eklenmeli.
16. İngilizce dil desteği yok. Global yayın için gerekli.
17. Bazı yeni metinler oyuncunun yazdığı isim (NM) yerine sabit isim yazıyor → genel sürümde hepsi NM'ye bağlanacak.

### F. Yayın kararı gerektirenler
18. ✅ **Gerçek isimler ve kişisel içerik:** Herkese açık sürümde yok; yalnız kişisel sürümde.
19. Para kazanma modeli: ücretsiz, ücretli ya da reklamlı. Araştırmada reklam ve para kazanma en çok şikâyet edilen konulardan biri.

## 5. Hikâye önerisi (taslak)

**Ton:** Sıcak, esprili, kısa. Pixar tadında ama It Takes Two'nun "zorla ders veren rehber" hatası yok. Metin en aza indirilir; anlatım çoğunlukla resimle.

**Ana fikir — "Unutkan Gölge":** İki kahramanın (isimlerini oyuncular kendisi yazar) ortak anıları, anıların saklandığı Kalp Haritası'nda birer parlayan elmas olarak durur. Bir gece sessiz, aslında kötü olmayan **Unutkan Gölge** (her şeyi unutan, yalnız kalmış bir varlık) anıları toplayıp labirentlere saklar, çünkü kendi anısı yoktur.
- **Sezon 1 (anılar):** Her dünya bir ortak anı. El Ele, Rock Festivali, Şehir Buluşması, Gölge Ormanı… Elmaslar anı kartlarını açar.
- **Sezon 2 (macera):** Gölge, anıları korumak için makinelerin ve tapınakların dünyasına kaçar: Çark Atölyesi'nden Kalbin Sarayı'na. Her dünyanın sonunda Gölge'den kısa bir sahne gelir; Gölge giderek yumuşar.
- **Final (Kalbin Sarayı):** İkili, Gölge'ye kendi anılarından bir parça vererek onu iyileştirir. Gölge bir **yıldıza** dönüşür; final sahnesi.

**Anlatım araçları:**
1. **Dünya arası çizgi roman:** Her dünya başında ve sonunda 2–4 karelik, sözsüz ya da tek satırlık sahne. Atlanabilir.
2. **Anı kartları:** Elmasların hepsi toplanınca açılan küçük resim + tek cümle. Koleksiyonda görünür.
3. **Çevre:** Harita süsleri ve dünya temaları hikâyeyi destekler. Gölge'nin ayak izleri, yarım kalmış eşyalar gibi.
4. **Kişisel sürüm ayrı:** Kişiye özel içerik (notlar, isimler, kutlamalar, özel şarkı) yalnız arşivdeki kişisel sürümdedir. Herkese açık sürümde hiçbir gerçek isim yoktur; oyuncular ilk açılışta iki kahramanın adını kendisi yazar. Kişisel anılara dayanan dünya adları genel sürümde genel adlarla değiştirilir.

## 6. Görsel yön (sanat yönetimi) — ÖNCELİK 1

### 6.1 Bugünkü görselin sorunları (ekran görüntülerinden)
1. **Karışık ölçek:** Karakterler 26×36 piksel çizim ama hücre boyutuna göre 1,3–2,2 kat gibi **tam sayı olmayan** oranlarla büyüyor. Pikseller her ekranda farklı boyutta ve yer yer bulanık. Nesneler (diken, tohum, sandık) pürüzsüz vektör SVG, yani piksel değil. Aynı sahnede iki farklı sanat dili var.
2. **"Web sayfası" hissi:** Her nesnenin arkasında mavi/mor kare zemin var. Duvarlar aynı CSS desenin tekrarı. Derinlik yok: duvarın ön yüzü, gölgesi ve nesne gölgesi yok.
3. **Işık yok:** Sahnenin her yeri eşit parlak. Göz neye bakacağını bilemiyor.
4. **Animasyon yok:** Karakterler kayıyor; su, rüzgâr ve bant dışında sahne durgun.
5. **Kimlik yok:** Ekran görüntüsünden oyunun "bu oyun" olduğu anlaşılmıyor.

### 6.2 Emsaller ve onlardan farkımız
| Oyun | Görsel imzası | Bizim almayacağımız | Bizim alacağımız ilke |
|---|---|---|---|
| Dead Cells | 3B modelden üretilen, akıcı, çok kareli piksel animasyon | Karanlık gotik ton, aksiyon hızı | Çok kareli, akıcı animasyonun "canlılık" hissi |
| Hades | Okunabilirlik önce; siluet ve renk hiyerarşisi oyunun aracı | Elle boyanmış izometrik stil | **Renk hiyerarşisi:** sıcak = etkileşim, soğuk = zemin/arka plan |
| It Takes Two | Oyuncak ölçeğinde 3B dünya, her dünya bambaşka | 3B | Her dünyanın kendine ait renk paleti ve malzemesi |
| Sea of Stars / Eastward | Modern piksel: piksel sanatı + dinamik ışık | RPG ölçeği | **Piksel sanat + dinamik ışık** |
| Monument Valley | Her ekran duvara asılabilecek bir tablo; bulmaca alanı dışında sadelik | Soyut, yalnız bir karakter | Ekran = **kompozisyon**: bulmaca ortada, çerçeve sakin |
| Ateş ve Su | Ateş/su iki renk kimliği | Düz, eski Flash görünümü | İki karakter = iki renk |

**Farkımız — "Işıklı Piksel Diorama · İki Işık":**
- Her bölüm, yukarıdan 3/4 açıyla bakılan küçük bir **piksel diorama**: duvarların üst ve ön yüzü, zemine düşen gölge, karo varyasyonları.
- **İki ışık imzası:** Mavi kahraman serin mavi, turuncu kahraman sıcak turuncu bir ışık taşır. Sahne hafif karanlıktır ve iki ışık birbirine yaklaştıkça renkler **pembeye** karışır. Kalp her zaman pembe parlar. Bu hem hikâyeyi (iki yarım, tek kalp) hem bulmacayı (nereye bakmalıyım) destekler. Rakiplerin hiçbirinde bu yok.
- **"Anı solgunluğu" (ileride):** Kahramanların uzağındaki yerler hafif soluk durur, yaklaştıkça canlanır. Hikâyedeki "unutulan anılar" fikrinin görsel karşılığıdır. Sezon 2'de sis yok, bu yalnız bir renk efekti olur.
- **Tek piksel dili:** Karakter, karo, nesne ve efekt aynı piksel ölçeğinde ve tam sayı büyütmeyle çizilir.

### 6.3 Teknik karar
- **Canvas 2D çizici:** Zemin, duvar, nesne, ışık ve efekt tek bir `<canvas>`'ta, 24×24 piksellik karolarla ve **tam sayı ölçekle** (×2, ×3 …) çizilir.
  - Karakter ızgarası 26×36 olduğu için 24 piksellik karo, karakterle aynı piksel boyunu verir.
  - Canvas DOM'dan hızlıdır, ışık ve parçacık için uygundur ve web/mobil/exe'de aynı çalışır.
- Arayüz (menüler, HUD, kartlar) DOM'da kalır.
- **Geçiş güvenli yapılır:** Yeni çizici önce oyun mantığına dokunmadan bugünkü durumu (`mazeGame`) okuyup çizer. Eski çizici ayarlardan seçilebilir kalır, bütün testler iki çizicide de koşar.
- **Karo seti:** Her dünya için 1 palet + zemin (4 varyasyon), duvar (üst/ön/köşe otomatik bağlantı), su, çukur ve dünya nesneleri. Hepsi kodla çizilen piksel tarifleri (dosya gerektirmez, Karakter Atölyesi'yle uyumlu).
- **Kanıt:** `docs/gorsel/stil_bahce.html` — bölüm 180'in önerilen stilde çizimi.

### 6.4 Stil adayları (seçim bekliyor)
Aynı bölüm (180) üç yönde çizildi: `docs/gorsel/stiller.html#A|#B|#C` ve `docs/gorsel/uc_stil_karsilastirma.png`.

| Aday | Özet | Güçlü yanı | Zayıf yanı |
|---|---|---|---|
| **A · Işıklı Diorama** | Hafif karanlık sahne, iki renkli ışık, ateşböcekleri | Atmosfer ve "iki ışık" imzası en güçlü | Küçük telefon ekranında karanlık alanlar zor okunabilir |
| **B · Pastel Anı Defteri** | Kâğıt doku, krem zemin, kalın mor dış çizgi, pastel renkler | En okunaklı, mobilde en temiz; hikâyedeki "anı defteri" fikriyle uyumlu | Işık imzası zayıf; sahne daha düz |
| **C · Gün Batımı Diorama** | Daha yüksek duvarlar, uzun gölgeler, sıcak renk filtresi, kenar ışığı | En "3B" ve sıcak görünüm | Sıcak filtre dünya paletlerini birbirine benzetebilir |

Seçim kullanıcıda. Karma da mümkün: B'nin okunurluğu (dış çizgi, açık zemin) + A'nın iki ışık parlaması.

## 6b. Karakter animasyon planı

Araştırma özeti: Yürüme döngüsü için 4–8 kare yeterli, küçük piksel karakterlerde 4 kare yaygın. Adımda 1 piksel yukarı-aşağı sallanma (bob) hareketi çok canlandırır. Sıkışma-esneme hacmi koruyarak uygulanmalı. Toz bulutu, ses ve hareketin senkronu "juice" etkisinin temelidir. Tutarlı piksel ölçeği şart: farklı ölçekte pikseller yan yana kötü görünür.

**Yapılacaklar (karakter):**
1. **Yürüme döngüsü:** 26×36 ızgaradan her görünüm (ön/arka/yan) için 4 kare **otomatik türetilir**. Bacak bölgesi (alt satırlar) sol/sağ yarıda 1 piksel kaydırılır, gövde 1 piksel sallanır, kollar 1 piksel salınır. Karakter Atölyesi'nde çizilen özel görünümlere de otomatik uygulanır.
2. **Hareket:** Kareler arası geçiş korunur, ama geçiş boyunca yürüme kareleri `steps()` ile oynar (piksel hissi bozulmaz).
   - Başlarken hareket yönüne hafif eğilme.
   - Dururken 1 karelik sıkışma.
   - Tuş basılı tutulunca sürekli yürüme.
3. **Efektler:**
   - Her adımda küçük toz pikselleri (zemine göre renk: buzda kırağı, suda damla, kumda toz).
   - Çarpınca kısa sarsıntı + toz (zaten bir "bump" var, güçlendirilir).
   - Sandık iterken itme pozu.
4. **Boşta:** Nefes alma (1 px), ara sıra etrafa bakma; mevcut göz kırpma korunur.
5. **Duygu anları:** Kalpte buluşma, elmas toplama, düşme ya da çarpma için kısa pozlar.
6. **Çözünürlük:** Karakter ızgarası 26×36 kalır, ölçek tutarlı tutulur. Daha büyük bir ızgaraya geçmek bütün çizimleri yeniden yapmayı gerektirir; animasyon sorunu çözülünce yeniden değerlendirilir.
7. **Ortam:** Zemin karolarında 2–3 varyasyon ve dünya başına küçük canlı ayrıntılar (kelebek, buhar, yaprak). Performans bütçesine uyulur.

## 7. Platform ve dağıtım planı

| Hedef | Araç | Notlar |
|---|---|---|
| **Web** | GitHub Pages + itch.io | GitHub Actions ile otomatik yayın. itch.io'ya `butler` ile yükleme. |
| **Windows .exe** | **Electron 45** (şimdi, `platforms/masaustu`); Tauri 2 boyut için sonra | Sistem WebView'ini kullanır, kurulum boyutu birkaç MB. Electron ~100+ MB. Steam'e çıkılacaksa Steamworks entegrasyonu için Electron yeniden değerlendirilir. |
| **Android** | **Capacitor 8** | Google Play'de yeni uygulamalar ve güncellemeler 31 Ağustos 2026'dan beri API 36'yı hedeflemek zorunda; Capacitor 8 bunu karşılıyor. 13 Kasım 2023'ten sonra açılmış kişisel geliştirici hesapları için 12 test kullanıcısıyla 14 gün kapalı test şart. Hesap ücreti 25 $ (tek sefer). |
| **iOS** | Capacitor 8 | Mac ve Xcode 26 gerekir (ya da bulut derleme). Apple'ın "ince WebView" reddine karşı yerel his (titreşim, kayıt, ekran) eklenmeli. |
| **Steam** (sonra) | Tauri ya da Electron | Oyun başına 100 $ Steam Direct ücreti, 1.000 $ gelirden sonra geri alınabilir. |
| **Online** | Bağlantı katmanı | 1) claude.ai odası (bugünkü), 2) **WebRTC eşler arası** (PeerJS benzeri, oda koduyla), 3) gerekirse WebSocket sunucusu (Colyseus/PartyKit). Ev sahibi otoriter yapımız eşler arası modele zaten uygun. |
| **Kayıt** | localStorage + dışa/içe aktarma kodu | Mobilde Capacitor Preferences. Bulut kaydı sonra. |

**Depo yapısı (öneri):**
```
labirent/
  src/        oyun kaynakları (bugünkü sa_*.js, maze_v3.*, sa_body.html)
  levels/     Sezon 2 bölüm verisi (JSON)
  tools/      build, çözücü, üreticiler, bot
  tests/      Playwright testleri (bot, ekran taraması, S1 denetimi, mini, online)
  platforms/  tauri/, capacitor/
  docs/       YOL_HARITASI.md, SEZON2_PLAN.md, tasarım notları
  .github/workflows/  build + test + Pages
```

## 8. Faz planı

Her faz şu kurala uyar: **önce kontrol listesi geçer, sonra yayınlanır, sonra bu belge güncellenir.**

**Her fazda tekrar eden zorunlu kontroller:**
1. 100 Macera bölümü botla gerçek oyunda bitirilir (100/100).
2. Sezon 1'in 1200 haritalık denetimi temiz geçer (12× "bad 0/100").
3. Ekran taraması (telefon, yatay ekran, bilgisayar) konsol hatası ve taşma olmadan geçer.
4. Mini oyun ve turnuva testi geçer.
5. İki sekmeli online testi geçer (Sezon 1 ve Macera).
6. Değişen her görsel için ekran görüntüsüyle göz kontrolü yapılır.

### Faz 0 — Depo ve test altyapısı
- Temiz depo klasörü (yedekler ve ekran görüntüleri hariç), README, .gitignore, lisans önerisi.
- Tek komutluk test: `tools/test_all.sh` yukarıdaki 5 kontrolü sırayla çalıştırır ve özet verir.
- GitHub Actions: derleme + hızlı testler + Pages'e yayın (depo bağlanınca).
- **Kabul:** Depodan sıfırdan derlenen dosya, yayındaki dosyayla aynı. `test_all` yeşil.

### Faz 1 — Görsel temel: Işıklı Piksel Diorama (öncelik)
- 1a: Canvas çizici (zemin, duvar, gölge, ışık), ayarlarda "Klasik / Yeni görünüm" seçimi. İlk hedef: Sezon 2'nin 10 dünyası için palet ve karo seti.
- 1b: Nesnelerin piksel sürümleri (sandık, ayna, buz, portal, şalter, vantilatör, diken, tohum, bant…).
- 1c: Karakter animasyonu ve hareket hissi (Bölüm 6b), canvas'ta aynı piksel ölçeğinde.
- 1d: Sezon 1 dünyaları ve mini oyunlar yeni çiziciye taşınır.
- **Kabul:** Her dünyanın önce/sonra ekran görüntüsü. Telefon ölçüsünde 60 fps'e yakın. Bütün regresyonlar iki çizicide de geçiyor. Renk körlüğü simgeleri yeni çizicide de var.

### Faz 1c ayrıntısı — Karakter animasyonu ve hareket hissi
- Bölüm 6b'deki 1–5. maddeler.
- **Kabul:** Yürüme 4 kare ve 4 yönde. Telefon ölçüsünde 60 fps'e yakın, uzun karelerde takılma yok. Online partnerde de animasyon oynuyor. Karakter Atölyesi çizimleri bozulmuyor. Bütün regresyonlar geçiyor.

### Faz 2 — Hikâye
- Gölge karakteri ve sahneler. Dünya arası çizgi roman kareleri (SVG/piksel, sözsüz). Anı kartları koleksiyonu. Final sahnesi.
- Bütün metinler tek bir metin tablosunda (çeviriye hazır).
- **Kabul:** Her dünyanın giriş ve çıkış sahnesi var, atlanabiliyor. Kişisel ve genel sürüm ayrımı çalışıyor.

### Faz 3 — Zorluk ve ipucu sistemi
- Çözücü destekli **3 kademeli ipucu**:
  1. İlgili nesneyi parlat.
  2. Sıradaki makro hamleyi göster.
  3. Yolu çiz.
- "Takıldın mı?" uyarısı: uzun süre ya da çok geri alma sonrası.
- Dünya 17–20 ve 121–128 yeniden tasarlanır. Hedef: dünyanın 8–10. bölümleri ≥ 80 adım ve en az bir "tuzak" (yanlış sıra = geri al).
- **Kabul:** Çözücü + bot 100/100. Her dünyada zorluk eğrisi raporu. İpucu her bölümde doğru hamleyi gösteriyor (botla doğrulanır).

### Faz 4 — Ertelenen mekanikler
- Ritimli kapılar (çözücü yerine zaman adımlı simülasyon ve botla doğrulanır).
- Karakter yetenekleri: turuncu kahraman zamanı dondurur, mavi kahraman bir şalteri geri sarar.
- Bant ayrımı. Rüzgâr yön şalteri ve sandık sürükleme. Portal şalteri.
- Final kaçış sahnesi (yükselen su).
- **Kabul:** Her yeni mekaniğe 3 öğretici bölüm. Bot ile doğrulama.

### Faz 5 — Kontroller, erişilebilirlik, dil
- Mobil: kaydırma / yön tuşu / iki parmak seçenekleri, sol/sağ el, titreşim ayarı.
- Oyun kolu (Gamepad API) desteği, iki kol ile aynı ekranda.
- Renk körlüğü simgeleri, yazı boyutu, hareket azaltma (zaten kısmen var).
- İngilizce çeviri altyapısı ve ilk çeviri.
- **Kabul:** Bütün ekranlar iki dilde taşmasız. Kolla bir bölüm baştan sona oynanabiliyor.

### Faz 6 — Bağımsız online
- Bağlantı katmanı soyutlaması. WebRTC eşler arası mod (oda kodu, yeniden bağlanma). Mini oyunlar online.
- **Kabul:** claude.ai dışında iki tarayıcı arasında Macera + mini oyun oynanıyor. Kopup yeniden bağlanınca oyun kaldığı yerden sürüyor.

### Faz 7 — Ses ve müzik (ayrıntı: `docs/SES_PLANI.md`)
- Efektler: ZzFX (MIT, kodla üretilir, dosyasız) + gerekirse Kenney CC0 paketleri.
- Müzik: kendi bestemiz (BeepBox / ZzFXM). "İki Ses" katmanları: kahramanlar yaklaştıkça iki katman birleşir. Ana tema dünya başına farklı çalgıyla çalar.
- Yapay zekâ müziği ana tema için kullanılmaz (lisans ve şartlar belirsiz). CC0 hazır müzik yalnız geçici.
- ~40 efektlik liste, müzik/efekt için ayrı ses ayarları.
- **Kabul:** Lisans listesi `docs/` altında. Mobilde ses gecikmesi yok.

### Faz 8 — Paketleme
- Tauri ile Windows .exe/.msi. Capacitor ile Android (AAB, API 36). iOS projesi.
- itch.io ve GitHub Pages otomatik yayını.
- **Kabul:** Exe bir Windows makinesinde açılıyor. Android emülatörde baştan sona bir bölüm. Kayıt korunuyor.

### Faz 9 — Yayın ve geri bildirim
- Mağaza görselleri, tanıtım videosu, gizlilik politikası, Play kapalı testi (12 kişi / 14 gün), hata bildirme butonu.

## 9. Açık kararlar (kullanıcıdan)
1. ✅ **Karar verildi:** Herkese açık sürümde hiçbir isim yok; oyuncular kahraman adlarını kendisi yazar. Kişisel sürüm ayrı tutulur.
2. GitHub deposu: adı, açık mı özel mi, lisans.
3. Para modeli (öneri: reklamsız; ücretsiz web + ücretli mağaza sürümü ya da tamamen ücretsiz).
4. Steam şimdi mi, sonra mı.
5. ✅ **Karar verildi:** kişisel sürümdeki şarkı dosyası yalnız kişisel sürümde kalır; herkese açık projeden çıkarılır. Ses ve müzik `docs/SES_PLANI.md` planıyla elde edilecek.
6. Görsel stil: şimdilik Diorama + Pastel Boyama varsayılan; Pastel defter, Gece ışıkları, Çizgi Roman, Mini Karikatür, Piksel Sanatı, Uzun Figür, Küp Blok ve Oyuncak Figür oyuncu seçeneği olarak duruyor. Nihai karar kullanıcıda.

> Not: Masaüstü klasörüne uzaktan `.github/` yazılamıyor (korumalı klasör). CI dosyası `tools/ci/ci.yml` olarak duruyor; GitHub'a yüklerken `.github/workflows/ci.yml` konumuna taşınacak.

## 10. İlerleme
- [x] Araştırma ve analiz (bu belge)
- [x] Faz 0 — Depo ve test altyapısı
- [x] Görsel araştırma ve stil denemeleri (prototipler uygulandı, geçici `docs/gorsel/` arşivi temizlendi)
- [x] Üç stil adayı (A/B/C) karşılaştırması
- [x] Ses ve müzik araştırması ve planı (`docs/SES_PLANI.md`)
- [x] Genel/kişisel sürüm ayrımı: `Masaüstü\Labirent` isimsiz ve şarkısız (ilk açılışta isim girişi); kişisel sürüm `Masaüstü\Labirent_Ozel` (genelleştirme betiği + isim denetimi). Genel sürümde bütün testler geçti.
- [x] 9 Aralık 2026: kişisel sürüm projeden çıkarıldı (kullanıcının arşivinde). Tek kaynak `11-labirent\proje` (bu depo).
- [x] Masaüstü proje klasörü: `Masaüstü\Labirent` (kaynaklar, bölümler, testler, belgeler, oynanabilir `dist/index.html`)
- [x] Faz 1 ön adım — Yeni görünüm (HD karakter + canlı animasyon + özelleştirme) ve PixiJS (`docs/KUTUPHANELER.md`)
- [x] Faz 1 — Görsel temel, ana bölüm (Aralık 2026): **"Oyuncak Diorama"** arena ve yeni karakter varsayılan görünüm oldu. Klasik piksel görünüm ayarlardan seçilebilir.
  - Arena (`src/sa_arena.js`): 20 dünyanın her birine kendi zemin ve duvar malzemesi (taş döşeme, toprak patika, tahta, buz, metal, kristal, mermer, çit, tuğla, kar, pasta, hoparlör). Duvarlar 3/4 açıyla yükseltilmiş bloklar (üst yüz, ön yüz, zemine düşen gölge, köşe yumuşatma). Oyun alanından uzak duvarlar yumuşakça kararır. Cihazın piksel yoğunluğunda çizilir, değişmedikçe yeniden çizilmez.
  - Karakter (`src/sa_hero.js`): yeni vektör chibi tasarım. Sağ-alt yarım ay gölgeyle cel shading, renkli dış çizgi, iki parlak noktalı göz, kaş ve ağız ifadeleri (gülme, çarpınca yüz buruşturma, kazanınca sevinç), ön/arka/yan görünüm, yürüme döngüsü, saç yayı, nefes, göz kırpma, etrafa bakma. Saç modeli 5 (uzun, kısa, at kuyruğu, topuz, kıvırcık), aksesuar 4 (kurdele, bere, gözlük, taç).
  - Atmosfer: dünyaya göre kar, taç yaprağı, yaprak, kıvılcım, parıltı ya da toz parçacıkları (PixiJS).
  - Güvenlik: WebGL açılamazsa ya da çok yavaşsa Canvas 2D'ye kendiliğinden geçer.
- [x] Nota Spreyi (genel sürüm): sprey kutusu; sıkınca renkli boya bulutu, sprey sesi ve o dünyanın ana temasından melodi. Parti modunda da aynı.
- [x] Platform testleri `tools/test_all.sh` içinde: Chrome (bilgisayar), mobil (iPhone 13, iPhone SE, Pixel 7, Galaxy Tab; dikey ve yatay, dokunma), Safari motoru (WebKitGTK), masaüstü uygulaması (Electron).
- [x] Stil seçenekleri (Aralık 2026, karar oyuncuya bırakıldı): Ayarlar → Görünüm ve karakterler.
  - Arena stili: **Diorama** (varsayılan) · **Pastel defter** (kâğıt zemin, kalın çizgi, sade duvar) · **Gece ışıkları** (loş sahne, kahraman ışıkları büyük ve parlak).
  - Karakter stili: **Pastel Boyama** (`v3`, varsayılan; boya gibi gölge, kahraman renginde kenar ışığı, iri göz) · **Çizgi Roman** (`v2`) · **Mini Karikatür** (`v1`) · **Piksel Sanatı** · **Uzun Figür** · **Küp Blok** · **Oyuncak Figür**.
  - Görsel prototipler sonradan canlı oyuna geçirildi ve geçici `docs/gorsel/` denemeleri depo temizliğinde kaldırıldı.
- [x] Nesneler yeni görünümde: su ve buz kare kare değil, kıyı çizgili tek yüzey (dere, göl); ayakta duran ve toplanan nesneler biraz büyük, koyu dış çizgili ve zemin gölgeli.
- [x] Görsel araştırma raporu (Aralık 2026, `claude/gorsel-arastirma-raporu.md`) ve uygulaması:
  - **Yürüyüş karoya bağlı:** faz zamanla değil kat edilen mesafeyle ilerler; karo başına bir ayak basışı, iki karoda tam döngü; durunca ayak karo merkezinde basar.
  - **Asimetrik yaylanma:** basışta çöker, hızla yükselir, geçişte en tepede (düz sinüs değil). Önden bakışta öne atılan ayak uzun, arkadaki kalkık; yandan ±36° adım.
  - **Gecikme zinciri:** baş gövdeyi geriden izler, saç yayı kahramana göre farklı.
  - **Geçişler:** başlarken esneme, varışta ezilme + toz, duvara çarpınca ezilme + göz kırpma + 4 parçacık toz, köşe dönüşünde ölçek sekmesi ve göz kırpma.
  - **Kişilik:** Mavi kahraman daha sekişli ve sık zıplar, turuncu daha sakin; boşta birbirine bakarlar, nefes uçlarda bekler.
  - **Işık katmanı:** sahnenin üstüne çarp (multiply) karışımıyla çizilen yarım çözünürlüklü ışık haritası. Her dünyanın renk havası; kahraman ışıkları ve parlayan nesneler (kalp, mücevher, anahtar, kristal, portal, ateş) etraflarını aydınlatır. Gece stilinde sahne loş, ışıklar geniş.
  - **Canlı çevre:** suyun üstünde kayan parıltılar; kahraman yaklaşınca toplanabilir ve etkileşimli nesneler büyüyüp parlar.
  - Ertelendi: arena + nesnelerin tek Pixi sahnesine taşınması (5–8 gün, riskli; ışık katmanı aynı görsel kazancın çoğunu verdi), poz düzenleme paneli, bloom/minyatür bulanıklığı.
- [ ] Faz 1 kalanlar: en görünür nesnelerin (sandık, kasa, kapı, plaka) yeni stile özel çizimleri; mini oyun arenaları için özel malzemeler; nihai stil kararı.
- [x] Faz 2 — Hikâye: "Unutkan Gölge", online kampanyada bölüm 1–200'ü kapsayan 41 sahne/83 panel; atlanabilir, ayarlardan kapatılır ve yeniden izlenir. Anı kartları ertelendi.
- [x] Faz 3 — Zorluk ve ipucu sistemi: **ipucu sistemi ve zorluk/fizik standartları tamamlandı** (`src/sa_hint.js` 💡 3 kademe + `tests/ipucutest.py` 100/100; `tests/fiziktest.py` 300/300; `tests/gameplaytest.py` 10.200/10.200). Ayrıntı: `plan/FAZ_PLANI.md`.
- [x] Faz 4 — Ertelenen mekanikler (Faz G; rüzgâr, yetenek, bant, portal ve 200 sonrası kaçış)
- [x] Faz 5 — Kontroller, erişilebilirlik, dil: renk körlüğü simgeleri, sol/sağ el yön tuşu, gamepad, mobil yetenek çarkı ve İngilizce arayüz.
- [x] Faz 6 — Bağımsız online (relay, yeniden bağlanma, oda kapasitesi ve canlı smoke)
- [x] Faz 7 — Ses ve müzik: ZzFX/ZzFXM (MIT) ile her dünyanın kodla bestelenmiş müziği; telifli müzik yok. `muziktest.py` geçti.
- [~] Faz 8 — Paketleme: **Windows .exe ve Linux paketi hazır** (`platforms/masaustu`, Electron 45). Linux paketi ekransız açılış testinden geçti; Windows .exe bu ortamda çalıştırılamadı, gerçek Windows'ta denenmeli. **Platformlar ayrıldı** (`platforms/web`, `platforms/masaustu`, `platforms/mobil`). Android + iOS Capacitor 9 projesi hazır; APK Android Studio'da derlenir (`platforms/mobil/BENIOKU.md`).
- [x] Faz 9 — Yayın ve geri bildirim (GitHub Pages ücretsiz yayın; canlı HTTP ve smoke kontrolleri)
- [x] Faz K1/K2 — Mobil web yetenek çarkı ve online 1–200 hikâye/görünüm eşitlemesi.
- [x] Faz K3 — Web regresyonları, Cloudflare Edge yayını ve canlı P2P doğrulamaları: güncel sıra `plan/FAZ_PLANI.md` içinde.
