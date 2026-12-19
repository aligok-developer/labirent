# Labirent · Sezon 2 "Macera" — Uygulama Şartnamesi (prompt)

> **Tarihsel uygulama şartnamesi:** Oyuncuya sunulan deneyim artık tek bir 1–200 atlasıdır; Sezon 1/2 sekmeleri kaldırılmıştır. Bu belgede geçen "Sezon 2" ve sekme adımları, eski uygulama/varlık ayrımını ve geçmiş faz kayıtlarını anlatır; güncel arayüz talimatı değildir. Güncel kampanya durumu `plan/FAZ_PLANI.md` L20 ve `plan/HIKAYE_PLANI.md` içinde tutulur.

## Görev
Mevcut 10 dünyalık oyuna (100 bölüm) dokunmadan, ondan belirgin biçimde farklı, **daha zor, daha etkileşimli ve daha maceralı** 10 yeni dünya ekle: **Dünya 11–20, her biri 10 bölüm (101–200)**. İlham kaynakları: Ateş ve Su serisinin sonraki oyunları ve It Takes Two. Ama isim, görsel ve karakter kopyalanmayacak; yalnızca tasarım ilkeleri alınacak.

### İlham kaynaklarından alınacak ilkeler
- **Seri gibi büyüme (Ateş ve Su serisi):** Her oyunda yeni bir tapınak, yeni bir ana mekanik geliyordu: ışık ve ayna, buz, kristal ışınlayıcı. Son oyun hepsini karıştırıyordu. → Her dünyada **bir yeni ana mekanik** olacak, sonraki dünyalar öncekileri de karıştıracak. Final dünyası hepsini bir araya getirecek.
- **Asimetrik roller (It Takes Two):** İki karakterin her bölümde farklı araçları olur ve ilerlemek için ikisi birleştirilmek zorundadır. → Her dünyada Güneş ile Bulut'a **farklı birer yetenek** verilecek.
- **Mini oyunlar (It Takes Two):** Hikâyenin içine iki kişilik yarışma mini oyunları serpiştirilmiş. → Her dünyada **bir mini oyun** açılacak. Hepsi ayrı bir menüden de oynanabilecek.

## Sezon 2 kuralları (Sezon 1'den farkları)
1. **Aydınlık:** Sis ve fener yok, labirentin tamamı en baştan görünür.
2. **Hamle sınırı yok:** HAMLE göstergesi yok. Süre sınırı da yok, sadece yıldız için hedef süre var.
3. **Yıldızlar:** ⭐ bölümü bitir · ⭐ bütün kırmızı ve mavi elmasları topla · ⭐ hedef sürenin altında bitir.
4. **Her bölüm iki kahramanlı:** Güneş ile Bulut ayrı noktalardan başlar ve ikisi de kalbe ulaşmalıdır.
   - Tek oyuncu ⇄ ile karakter değiştirerek oynar.
   - İki kişi aynı cihazda (ok tuşları + WASD) ya da online oynar.
5. **El yapımı bölümler:** Bölümler rastgele üretilmez. Her bölüm elle tasarlanmış sabit bir bulmacadır ve her açılışta aynıdır.
6. **↶ Geri al:** Sınırsız geri alma ve "Baştan başla". İtme bulmacalarında takılınca sıkışıp kalınmasın diye şart.
7. **Kilit:** Sezon 2, 100. bölüm (herhangi bir zorlukta) bitince açılır. Geliştirme için `ALL_LEVELS_OPEN` bayrağıyla erkenden açılabilir.
8. Sezon 1'in ilerlemesi, sürprizi ve partisi **hiç değişmez**.

## Dünyalar (her biri yeni bir mekanik ve asimetrik iki yetenek getirir)
| # | Dünya | Ana mekanik | Güneş | Bulut | Mini oyun |
|---|---|---|---|---|---|
| 11 | Çark Atölyesi | İtilebilir sandıklar: çukuru doldur, plakayı basılı tut (sandık çekilirse kapı kapanır) | Ağır demir sandığı da itebilir | Yalnız tahta sandık; tahta sandık suda yüzüp köprü olur | Elmas Kapışması |
| 12 | Ayna Sarayı | İtilebilir aynalar, renkli ışın kapıları, karakterler ışını keser | Kırmızı ışın onun kapısını açar | Mavi ışın onun kapısını açar | Ayna Düellosu |
| 13 | Buzul Laboratuvarı | Kayan buz blokları, donan su | Buzu eritir | Suyu dondurup köprü yapar | Kızak Yarışı |
| 14 | Portal Fabrikası | Portal çiftleri; sandık ve ışın da portaldan geçer; şalter portalı değiştirir | Turuncu portalları kullanır | Mavi portalları kullanır | Portal Saklambaç |
| 15 | Saat Kulesi | Şalterle açılıp kapanan duvarlar, ritimli kapılar, aynı anda basılması gereken iki plaka | Zamanı 3 sn dondurur | Kapıyı bir tur geri sarar | Ritim Düellosu |
| 16 | Mıknatıs Madeni | Metal sandıkları uzaktan çek ya da it | Çeker (+) | İter (−) | Sandık Sumo |
| 17 | Rüzgâr Vadisi | Vantilatörler karakteri ve sandığı sürükler, şalterle yönü değişir | Rüzgâra karşı yürüyebilir | Rüzgârla iki kare uçar | Boya Savaşı |
| 18 | Sihirli Bahçe | Sulanan tohum sarmaşık köprüye dönüşür, dikenler yanar | Dikenleri yakar | Tohum sular | Ebelemece |
| 19 | Yıldız İstasyonu | Taşıyıcı bantlar, tek yönlü kapılar, bantları ters çeviren yerçekimi düğmesi | Bandı durdurur | Bandı ters çevirir | Işık Yılanları (Tron) |
| 20 | Kalbin Sarayı | Bütün mekanikler + yükselen dalgadan kaçış sekansı + son bulmaca | Hepsi | Hepsi | Final Turnuvası |

**Zorluk eğrisi.** Her dünyada:
- Bölüm 1–3 mekaniği öğretir.
- Bölüm 4–7 mekaniği önceki dünyalarınkilerle karıştırır.
- Bölüm 8–9 zor bulmacalardır.
- Bölüm 10 dünyanın büyük sınavıdır.

Bölümlerin en kısa çözümü dünyadan dünyaya uzar.

## Mini oyunlar
- **Oyuncular:** Aynı cihazda iki kişi ya da online. Tek kişiyle oynanırsa basit bir bilgisayar rakibi.
- **Süre ve sonuç:** 30–90 saniye sürer. Kazanan, Güneş–Bulut puan tablosuna işlenir.
- **Erişim:** Mini oyun, dünyasındaki bir istasyonda bulunarak açılır. Açıldıktan sonra "Mini Oyunlar" menüsünden istenildiği zaman oynanabilir.

## Uygulama aşamaları (sırasıyla; her aşamanın kontrolü geçmeden sonrakine geçilmez)
- **0.** Bu şartname.
- **1.** Altyapı:
  - El yapımı bölüm formatı (ASCII harita), yükleyici
  - İki ayrı başlangıç noktası, aydınlık + hamlesiz kurallar, yıldız kuralları
  - Sezon 2 ilerleme kaydı, kilit
  - Harita sekmesi ve 10 dünyanın teması
  - Tam durum uzayı çözücüsü
  - ↶ Geri al
- **2.** Dünya 11 ve mini oyun çerçevesi + Elmas Kapışması.
- **3–11.** Dünya 12–20, her biri kendi mekaniği, 10 bölümü ve mini oyunuyla.
- **12.** Online ve iki kişilik uyum, son denetim, yayın.

## Kabul kontrolleri (her aşamada)
1. **Çözücü:** Her bölüm, iki kahramanın konumları + sandıklar + şalterler üzerinde tam arama yapan çözücüyle çözülebilir. En kısa çözüm uzunluğu raporlanır.
2. **Çözülemez durum:** Bir bölümün çözülemez bir duruma düşmesi ancak ↶ Geri al ile kurtarılabiliyorsa kabul edilir. Bu durumda oyun "Takıldın mı? ↶" ipucu gösterir.
3. **Bot:** Her bölüm, çözücünün bulduğu çözüm gerçek oyunda adım adım oynatılarak bitirilir.
4. **Ekranlar:** Telefon, yatay ekran ve bilgisayarda taşma ya da konsol hatası olmaz.
5. **Sezon 1:** 1200 harita denetimi aynen geçer. İlerleme, sürpriz ve parti bozulmaz.
6. **Türkçe:** Bütün metinler Türkçe. Kişiye özel isimler (TX) yeni metinlerde de çalışır.

## İlerleme
- [x] 0. Şartname
- [x] 1. Altyapı:
  - El yapımı ASCII bölüm formatı, iki ayrı başlangıç
  - Aydınlık, hamle sınırı yok
  - Yıldızlar: bitir / elmas / hedef süre
  - ↶ Geri al (Z), Sezon 1 / Sezon 2 sekmeleri, macera ilerleme kaydı
  - Makro çözücü (`tools/solver/msolver2.py`), oyun içi çözüm botu
- [x] 2. Dünya 11 Çark Atölyesi:
  - Tahta/demir sandık, çukur, suya sal, renkli plaka-kapı
  - 10 bölüm. Hepsi çözücüyle kanıtlandı ve gerçek oyunda botla bitirildi (12–100 adım).
- [x] 2b. Mini oyun çerçevesi + Elmas Kapışması:
  - Macera haritasında "🎮 Mini Oyunlar"; aynı cihazda iki kişi ya da bilgisayara karşı
  - Genel Güneş–Bulut skoru, rövanş
- [x] 3. Dünya 12 Ayna Sarayı:
  - İtilebilir aynalar (/ ve \), ışık kaynakları, renkli ışık sensörleri; sensör yandıkça kapı açık
  - Sandıklar ışını keser, kahramanlar kesmez
  - 10 bölüm. Hepsi çözücü + oyun içi botla doğrulandı (26–114 adım).
  - Mini oyunu (Ayna Düellosu) sonraki turda.
- [x] 4. Dünya 13 Buzul Laboratuvarı:
  - Buzlu zemin (kayma), buz blok
  - Bulut iter, blok engele kadar kayar. Güneş dokununca blok erir.
  - Blok suya girince suyu dondurur, çukura girince doldurur.
  - 10 bölüm. Çözücü v2 (`adv/msolver2.py`, kayma destekli) + oyun içi botla 10/10 doğrulandı.
  - Not: 121–128 orta zorlukta. 129 "Tek Geçit" ve 130 "Buzul Laboratuvarı" zor.
- [x] 5. Dünya 14 Portal Fabrikası:
  - Numaralı portal çiftleri: 🟠 yalnız Güneş, 🔵 yalnız Bulut, ⚪ ikisi de geçer.
  - Sandık portala itilince öbür uçtan aynı yönde bir kare ileri çıkar; çukura ya da suya düşebilir.
  - Işık portaldan geçer.
  - 10 bölüm (14–72 adım). Çözücü + adım adım yeniden planlayan botla 10/10 doğrulandı.
  - Kontrol sırasında bulunan hata: sandık portalın üstünde kalıyordu. Çıkışta bir kare ileri gidecek biçimde düzeltildi.
- [x] 6. Dünya 15 Saat Kulesi:
  - 🔴/🔵 şalterler. Her basışta o renkteki kule duvarları yer değiştirir.
  - Yükselecek duvarın üstünde kahraman ya da sandık varsa şalter dönmez (kama).
  - Kule duvarları ışığı da keser. İki plakalı kapılar, portal, kanal ve buzla karışık.
  - 10 bölüm (13–71 adım). Çözücü (şalter durumu dahil) + botla 10/10 doğrulandı.
  - Ritimli (zamana bağlı) kapılar ve iki karakterin özel zaman yetenekleri ertelendi: çözücüyle kanıtlamak çok pahalı.
- [x] 7. Dünya 16 Mıknatıs Madeni:
  - 🧲 düğmesi (E/M): yön seçilir, mıknatıs o yöne ateşlenir. Işın suyun ve plakaların üstünden geçer; kahraman ve elmas keser.
  - Güneş ilk demir sandığı yanına çeker. Bulut iter, sandık engele kadar kayar, çukuru doldurur.
  - 10 bölüm. Her biri mıknatıssız çözülemez olarak seçildi. Çözücü + botla 10/10 doğrulandı (v27).
- [x] 8. Dünya 17 Rüzgâr Vadisi:
  - Vantilatör hattı hafif Bulut'u engele kadar sürükler. Ağır Güneş etkilenmez, rüzgârı gövdesiyle keser (kalkan); sandıklar ve elmaslar da keser.
  - Bulut çukurun önünde durur. 🔴 şalter bütün vantilatörleri kapatır (kule duvarlarıyla birlikte).
  - 10 elle tasarlanmış bölüm (27–54 adım): kalkan, sandık perdesi, şalter penceresi, rüzgâr cebi + plaka, rüzgârlı sal.
  - Çözücüye rüzgâr eklendi (her hamle sonrası savrulma normalize edilir, hat hücrelerinde kesin konum). Bot rüzgârı hesaba katıyor. 10/10 doğrulandı (v28).
- [x] 9. Dünya 18 Sihirli Bahçe:
  - 🌱 Tohum: Bulut dokunup sular, sarmaşık o yönde ardışık çukurların üstünde köprü olur. Güneş tohumu sulayamaz.
  - 🌵 Diken: kimse geçemez. Güneş dokununca yanar; ateş bitişik diken ve sarmaşıklara yayılır, yanan sarmaşığın çukuru geri açılır. Sarmaşıkta biri ya da sandık varsa ateş yakılamaz.
  - Sıra bulmacaları (önce yak sonra sula), sulama yönü tuzağı, sarmaşık üstünden sandık, şalter, rüzgâr ve salla karışık 10 bölüm (27–67 adım). Çözücü + botla 10/10 (v29).
  - Ek düzeltme: Sezon 2 bölüm açılış kartı yanlışlıkla "KOLAY · ≤ N hamle" gösteriyordu. Artık "MACERA · BÖLÜM N" ve hedef süre gösteriyor.
  - Çözücü: itilen sandığın yolundaki ortak bir kare yana çekilebiliyor; bot da aynısını yapıyor.
- [x] 10. Dünya 19 Yıldız İstasyonu (bölüm 181–190):
  - ⚙️ Taşıyıcı bant: üstüne basan kahramanı bandın sonuna kadar taşır, tersine yürünmez. Sandıklar banda çıkamaz ama önünü keser. Bant suya dökülürse Bulut suya kadar gider, Güneş kıyıda durur.
  - 🔵 şalter bütün bantları ters çevirir (X/W duvarlarıyla birlikte).
  - Bant + plaka cebi, sandık durağı, diken/tohum durağı, demir sandıkla çukur, iki şalter. 10 bölüm (22–46 adım). Çözücü + botla 10/10 (v30).
  - Kontrolde yakalanan hata: Sezon 1'in kendi "belt" nesnesiyle isim çakışması 1200 harita denetimini bozuyordu. Macera bandı "abelt" olarak ayrıldı, denetim yeniden 12× temiz.
- [x] 11. Dünya 20 Kalbin Sarayı (191–200):
  - Bütün mekaniklerin karışımı: portal + plaka + sandık, buz + bant, diken + rüzgâr, bant durağı + rüzgâr kalkanı + sal, buz + rüzgâr + tohum, şalter + portal, perde + nehir + tohum, rüzgâr cebi + bant + iki plaka, mıknatıs + bant + diken/tohum.
  - Final 200: bant cebi, ters şalter, rüzgâr kalkanı, sal ve tohum. 200 bitince özel final kartı ("Kalbin Sarayı sizin! 👑").
  - 10 bölüm (24–61 adım). Çözücü (mıknatıs açık) + botla 10/10 (v31).
  - Denetimde bulunan eski hata: 122, 131 ve 151'de birer elmas ulaşılamaz odadaydı (3. yıldız alınamıyordu). Ulaşılabilir kareye taşındı, bölümler yeniden çözüldü.
  - Yükselen dalgadan kaçış sekansı ertelendi (zamana bağlı, çözücüyle kanıtlanamaz).
  - Toplam: Sezon 2'nin 100 bölümü (101–200) hazır.
- [x] 11b. Mini oyunlar (10/10, v32). Hepsi aynı cihazda iki kişi ya da bilgisayara karşı oynanır, genel Güneş–Bulut skoruna işlenir:
  - 💎 Elmas Kapışması: sandık itip elmas topla.
  - 🪞 Ayna Düellosu: ışına yakalanan 1 elmas kaybeder ve başa döner. Aynaları itip ışını çevir.
  - 🛷 Kızak Yarışı: buz arenada kayarak elmas topla.
  - 🌀 Portal Saklambaç: portallı arenada ebelemece.
  - 🥁 Ritim Düellosu: duvarlar 1,5 sn'de bir iner kalkar.
  - 🧲 Sandık Sumo: sandığı rakibin çukurlarına it, gol olsun.
  - 🎨 Boya Savaşı: en çok kareyi boya.
  - 🏃 Ebelemece: ebe değilken geçen her saniye puan.
  - 🐍 Işık Yılanları: iz bırakan yılanlar, çarpan kaybeder.
  - 🏆 Final Turnuvası: rastgele 3 oyun art arda, şampiyon kartı.
  - Ek düzeltme: ilk hamle itme/yakma/mıknatıs olunca "Hazır!" yazısı ekranda kalıyordu, giderildi.
- [x] 12. Online uyumu (Macera online), son denetim (v33):
  - Birlikte Oyna → oda kur/katıl → ev sahibinde "🧭 Sezon 2 · Macera'yı birlikte oyna". Ev sahibi bölümü seçer, partnerde aynı anda açılır. Herkes kendi karakterini yönetir.
  - Ev sahibi otoriter: sandıklar, şalter durumu, mıknatıs nişanı ve yalnız değişen nesneler (fark kodlaması) gönderilir. Durum paketi en fazla ~1,2 KB (önce 3,9 KB'a çıkıyordu).
  - Mıknatıs nişanı artık kahramana özel (ikisi aynı anda nişan alamaz). Online'da geri al kapalı; yeniden başlatma, sonraki bölüm ve tekrar yalnız ev sahibinde. Partner "⏳ Partnerin sonraki bölümü açıyor…" görür.
  - Test: iki sekmeli sahte oda ile 101, 142, 161, 172, 181 ve 194 karşılıklı tuşlarla bitirildi. Sezon 1 online birlikte oyna da yeniden denendi.
  - Son denetim: 100 Macera bölümü botla 100/100, 10 mini oyun + turnuva akışı, ekran taraması hatasız, Sezon 1'in 1200 haritası 12× temiz.
- Ertelenenler: ritimli kapılar, karakterlere özel zaman yetenekleri, yükselen dalgadan kaçış sekansı (zamana bağlı olduğu için çözücüyle kanıtlanamıyor), mini oyunların online sürümü.
