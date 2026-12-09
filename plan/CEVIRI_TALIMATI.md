# Çeviri talimatı — Kalbimin Labirenti (TR → EN)

Proje: "Kalbimin Labirenti" / "My Heart's Maze" — iki kahramanlı, aile dostu, sıcak tonlu bir bulmaca-labirent oyunu (tek dosya HTML). Arayüz Türkçe; şimdi İngilizce dil desteği (Faz H2) ekleniyor. Görevin: sana verilen JSON dosyasındaki Türkçe arayüz metinlerini **İngilizceye** çevirmek.

## Kurallar
1. **Üslup:** sıcak, sevecen, kısa ve doğal oyun arayüzü dili. Emir kipi kısa ("Find the key", "Undo"). Ünlem/tutku abartısı yok, çeviri kokusu yok.
2. **Emoji ve simgeleri aynen koru** (💎, ★, 🧭, 🔥, 💧, ↔, ▶, ↶ …). Yerlerini değiştirme.
3. **Sayıları, süreleri, `#ffffff` gibi renk kodlarını, oyun içi değişkenleri** aynen bırak (örn. "15 × 15 maze", "#2bb6ff", "0/300").
4. **Kahraman adları:** `Bulut` = su kahramanı, `Güneş` = ateş kahramanı. Çeviride bunları **`{A}`** (Bulut) ve **`{L}`** (Güneş) olarak yaz. Oyuncu bu adları kendisi yazdığı için çeviriye sabit isim koymuyoruz. Örnek: "Bulut'a ulaştın!" → "You reached {A}!"; "Güneş alevlerden geçer" → "{L} walks through flames". Türkçe ekleri ("Bulut'a", "Güneş'in") İngilizcede karşılıksızdır; sadece {A}/{L} yaz, ekini çevirme.
5. **Uzunluk:** Arayüz taşmasın diye çeviri çoğunlukla Türkçe metinden **daha uzun olmasın**; düğmeler/kısa etiketler çok kısa olsun. Uzun açıklamalar en fazla ~%20 uzayabilir.
6. **Büyük harf:** Bölüm/dünya adları Başlık Biçimi (Title Case). Düğme metinleri cümle biçimi (Sentence case). TAMAMI BÜYÜK yazılmışsa (DÜNYA gibi) İngilizcede de tamamı büyük.
7. Teknik/dahili görünen dizgiler (örn. "b, span:last-child", "Enter", renk adları) çevrilmez; aynen kopyalanır. Ama gerçek arayüz metni gibi görünen her şeyi çevir.
8. Türkçe'ye özgü deyimleri doğal İngilizce karşılığıyla ver ("El Ele" → "Hand in Hand", "Şalter" → "Switch", "Geri al" → "Undo").
9. **Yer tutucular:** `{A}`, `{L}` dışında metinde `%s`, `{}` gibi özel dizgi varsa aynen bırak.
10. Bölüm girişleri (intro) ve hikâye metinleri kısa öykü dili; oyuncuya "sen" diye hitap et.

## Sözlük (tutarlı kullan)
Kalp=Heart · Macera=Adventure · Bölüm=Level · Dünya=World · Sezon=Season · Yıldız=Star · Elmas=Gem/Gems · Hamle=Move(s) · Süre=Time · İpucu=Hint · Geri al=Undo · Yeniden başlat=Restart · Duraklat=Pause · Devam et=Resume · Ayarlar=Settings · Nasıl oynanır=How to play · Bölümler=Levels · Günlük=Daily · Sonsuz=Endless · Editör=Editor · Karakter=Character · Koleksiyon=Collection · Skor tablosu=Leaderboard · Ses efektleri=Sound effects · Müzik=Music · Titreşim=Vibration · Zorluk=Difficulty · Kolay=Easy · Orta=Medium · Zor=Hard · Anahtar=Key · Sandık=Crate · Kilitli kapı=Locked door · Kale=Castle · Saray=Palace · Mağara=Cave · Atölye=Workshop · Laboratuvar=Laboratory · Fabrika=Factory · Kule=Tower · Bahçe=Garden · Orman=Forest · Rüzgâr=Wind · Buz=Ice · Ateş=Fire · Su=Water · Lav=Lava · Ayna=Mirror · Portal=Portal · Şalter=Switch · Plaka=Plate · Bant=Belt/conveyor (kısa metinde "Belt") · Mıknatıs=Magnet · Diken=Thorn · Tohum=Seed · Nehir=River · Kanal=Canal · Fıskiye=Geyser/Sprinkler (alev fıskiyesi = flame geyser) · Ruh=Spirit · Gölge=Shadow · Zaman=Time · Kristal=Crystal · Yavru kedi=Kitten · Köpek=Dog · Çanta=Bag · Islaklık=Wetness · Mesafe=Distance · Hedef=Target · Görev=Mission · Rekor=Record · Rozet=Badge · Atla=Skip · İleri=Next · Kapat=Close · Tamam=OK · Vazgeç=Cancel · Kaydet=Save · Sıfırla=Reset.

## Çıktı
- Girdi dosyasını oku: sana verilen `girdiN.json` (alanlar: `id`, `tr`, `kaynak`, `yer`).
- **Her girdi için** çeviri üret; hiçbirini atlama. Aynı `id` sırasıyla bir JSON **nesnesi** yaz: `{"m001": "English text", ...}`.
- Çıktı dosyası: sana verilen `ciktiN.json` (aynı klasörde). UTF-8, `ensure_ascii=False`. Python ile yazabilirsin:
  `python -c "import json; ..."`
- Dosyayı yazdıktan sonra `python -c "import json;d=json.load(open(...));print(len(d))"` ile doğrula ve sayıyı bildir.
- Başka hiçbir dosyayı değiştirme. Son cevabında yalnız: yazılan dosya yolu, çeviri sayısı, varsa çeviremediğin/şüpheli id'ler.
