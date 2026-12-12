# Hikâye kitabı — "Unutkan Gölge" (Faz L18.1)

> Durum: **taslak, kullanıcı onayı bekliyor** (12 Aralık 2026, Claude). Onaylanınca L18.2 (konuşmalı sahne prototipi) bu belgeye göre yapılır.
> Bu belge hikâyenin, karakterlerin ve **sahne/animasyon dilinin** tek kaynağıdır. Kod: `src/sa_story.js` (metinler), `src/sa_sinema.js` (sahne motoru), `src/sa_tepki.js` (balonlar).

## 0. Kurallar
1. **Özgünlük:** It Takes Two'nun (ya da başka bir oyunun) hikâyesi, karakterleri, sahneleri, replikleri ve görselleri kopyalanmaz. Yalnız şu anlatım teknikleri örnek alınır: hikâye oynanışın içinde akar · iki kahraman sürekli konuşur ve birlikte değişir · her dünyanın oyun kuralı o dünyanın duygusunu taşır · dünya sonunda doruk an vardır.
2. **Gizlilik:** gerçek kişi adı, kişisel içerik yok. Kahraman adlarını oyuncu yazar (`{A}` mavi, `{L}` turuncu); kişilik **türe** bağlıdır (mavi = Bulut türü, turuncu = Güneş türü), ada değil.
3. **Hedef kitle:** her yaş. Korku yok, kötü karakter yok: Gölge "kötü" değil, yalnız ve korkmuş.
4. **Kısa ve oynanışa saygılı:** sahne başına en çok 4–6 replik. "Atla" her zaman çalışır. Hikâye ayarı kapalıysa hiçbir hikâye öğesi (sahne, bölüm içi replik, Gölge görünmesi) çıkmaz.
5. **Başlangıç (kullanıcı kararı, 12 Aralık):** hikâye **her modda Sezon 1'in 1. bölümünden** başlar: tek kişilik Sezon 1'de 1. bölüm açılmadan önce açılış sahnesi (`s1a`), online/Birlikte kampanyasında bugünkü `coopIntro` (Faz K2: "İlk sahne 1. bölümde açılır"). Hikâyesiz başlayan mod kalmaz.
6. **İki dil:** her metin TR + EN (`levels/dil_en.json`); EN düz ve sıcak, birebir değil anlamca çeviri.

## 1. Karakterler

### Mavi kahraman (Bulut türü, `{A}`)
- **Oyundaki doğası:** hafif; suda yüzer, rüzgâr onu sürükler, tohumları sular, buzu suya çevirir.
- **Kişilik:** sakin, planlı, temkinli. Önce bakar, sonra adım atar. Haritayı o okur. Esprisi kuru ve tatlı.
- **Zaafı:** fazla düşünür, bazen hiç başlayamaz. "Ya yanlış olursa?" der.
- **Yayı (arc):** plan yapmanın yanında **güvenip atlamayı** öğrenir. Sonlara doğru ilk adımı atan o olur.
- **Hareket dili:** yumuşak, süzülen; düşünürken çenesine dokunur, başını yana eğer; sevinci küçük bir zıplama + dönüş.

### Turuncu kahraman (Güneş türü, `{L}`)
- **Oyundaki doğası:** ağır ve güçlü; ateşten etkilenmez, buzu eritir, demir sandığı iter, dikeni yakar, mıknatısı kullanır; suya giremez.
- **Kişilik:** cesur, aceleci, sıcak kalpli, çabuk heyecanlanır. "Hadi!" diye koşar.
- **Zaafı:** dinlemeden dalar, sonra geri dönmek zorunda kalır.
- **Yayı:** durup **dinlemeyi ve beklemeyi** öğrenir. Sonlara doğru "Sen söyle, ben beklerim" der.
- **Hareket dili:** sıçrayan, enerjik; heyecanlanınca yerinde zıplar, kollarını açar; hayal kırıklığında omuzları düşer, ayağıyla yere vurur.

### İkisi birlikte
- Birbirini tamamlayan ikili: biri planlar, öbürü dener. Başta küçük atışmalar ("Bekle!" / "Bekleyemem!"), sonra birbirinin cümlesini tamamlarlar.
- **Ortak işaretleri:** beşlik (🙌). Hikâye boyunca beşlik "güven" anlamına gelir; ilk beşlik 1. dünyanın sonunda, finalde ikisi Gölge'yle "üçlük" yapar.

### Unutkan Gölge
- **Ne:** unutulan anların biriktiği yerden doğmuş küçük, mor bir varlık. Kendi anısı yok; o yüzden ne olduğunu bilmiyor.
- **Neden anıları alıyor:** başkalarının anılarına sahip olunca "biri olabileceğini" sanıyor. Kötülük değil, yalnızlık.
- **Yayı:** korku → merak → yardım → arkadaşlık → kendi anısını kazanıp yıldız olur (mevcut final korunur).
- **Hareket dili:** titreyen kenarlar, birden küçülüp büyüme, köşelerden bakma, kaçarken iz bırakan mor duman; iyileştikçe kenarları yumuşar, rengi mordan griye, griden pembeye döner (mevcut metinlerle uyumlu).
- **Sesi:** başta fısıltı ve yarım cümleler, sonra tam ve aydınlık cümleler.

## 2. Büyük yay ve iki yarı

| Yarı | Bölümler | Ana soru | Gölge | Kahramanlar |
|---|---|---|---|---|
| **1. yarı — Sezon 1, tek kişilik** (`s1`–`s10`, YENİ) | 1–100 (Sezon 1) | "Kaybettiğini nasıl bulursun?" | Anıları dağıtır, iki arkadaşı ayırır; 2. dünyada gölgeleri (korkuları) peşlerine takılır; yavaş yavaş yaklaşır. | Mavi yalnız yola çıkar, 3. dünyada turuncuyla yeniden buluşur; sonra birlikte. |
| **1. yarı — Birlikte, iki kişilik** (`c1`–`c10`) | 1–100 (Birlikte kampanyası) | "Birlikte yürümek nedir?" | Anıları saklar, kahramanları izler, yavaş yavaş yaklaşır; sonunda ona bir anı parçası verilir. | Atışan ikili → birbirini bekleyen ikili. |
| **2. yarı — Macera** (`g11`–`g20`) | 101–200 | "Bir anı nasıl senin olur?" | Verilen parçanın **solduğunu** görüp panikler, bütün anıları toplayıp kaçar. Sonunda anlar: anı almakla değil, **birlikte yaşamakla** olur. | Güvenen ikili → Gölge'yi de aralarına alan üçlü. |

**İki anlatım, tek yay:** 1. yarı iki şekilde oynanabilir: tek kişilik Sezon 1 (`s`) ya da online/Birlikte (`c`). Dünyalar farklı ama Gölge'nin yayı aynı sırayla ilerler (dünya 1: görünür ve kaçar … dünya 10: anı parçasını alır); ikisi de Macera'daki köprü sahnesine bağlanır. Sahnelerin olay ayrıntıları dünyaya göre değişir, duygu basamakları ortaktır.

**Köprü (bugünkü tutarsızlığın çözümü):** şu an `c10b`'de Gölge iyiye dönüyor, `g11a`'da ise sebepsiz yere anıları yeniden çalıyor. Öneri: `g11a` başına kısa bir sahne: Gölge'nin elindeki anı parçası solmaya başlar → "Kaybedersem yine hiçbir şey olurum!" → panikle bütün anıları toplar ve kaçar. Böylece 2. yarı öncekinin devamı olur ve final ("Gölge bir yıldıza dönüştü") anlam kazanır: ona ilk kez **kendi** anısı, yani kahramanlarla birlikte yaşadığı macera kalır.

> Not: tek kişilik Sezon 1'in bugün hikâye sahnesi yok (yalnız online kampanya 1. bölümde açılıyor). Bu taslakla Sezon 1'e 21 sahne eklenir (`s1a` açılış + 10 dünya × giriş/son); Bölüm 4'e bakın.

## 3. Sahne ve animasyon dili (kullanıcı şartı: hareketlilik çok iyi aktarılmalı)

### 3a. Oyunculuk ilkeleri (her karakter hareketinde)
1. **Hazırlık:** her büyük hareketten önce ters yönde küçük bir hazırlık (zıplamadan önce çömelme, koşmadan önce geri yaslanma). 0,1–0,2 sn.
2. **Ezilip uzama:** iniş-kalkışta gövde ezilir/uzar; hacim korunur (genişlik × yükseklik ≈ sabit).
3. **Devam eden hareket:** durunca saç/bulut kenarı/ışınlar bir an daha sallanır; Gölge'nin duman kuyruğu gecikir.
4. **Zamanlama ve yavaşlama:** hareketler doğrusal değil; başta hızlanır, sonda yavaşlar (ease-in/out). Komik anlarda kısa durak (0,3 sn "donma") sonra hızlı tepki.
5. **Abartı ölçülü:** duygu her zaman gövdeyle de görünür (yalnız yüz değil): sevinç = yukarı açılan kollar, üzüntü = düşen omuzlar ve yavaş adım.
6. **Bakış önce gelir:** karakter bir şeye dönmeden önce gözleri döner, sonra baş, sonra gövde.
7. **Asla donuk kalma:** konuşmayan karakter de nefes alır, göz kırpar, konuşana bakar, arada küçük tepki verir (baş sallama, şaşırma).

### 3b. Poz ve hareket kitaplığı (L18.2'de stilden bağımsız uygulanır)
`bekle` (nefes + göz kırpma) · `konuş` (hafif zıplama + el hareketi) · `düşün` (baş eğme, çeneye dokunma) · `şaşır` (geri sıçrama + büyüyen gözler) · `sevin` (çömel → zıpla → dön) · `üzül` (omuz düşer, yavaş nefes) · `göster` (kol uzatma, parmak yönü) · `fısılda` (öne eğilme, küçük adım) · `koş-gir/çık` · `sarıl` · `beşlik` · `omuz silk` · `etrafa bak` · `parmak ucunda yürü` · `irkil`.
Gölge'ye özel: `köşeden bak` · `küçül-kaç` · `titre` · `şekil değiştir` · `yavaşça yaklaş` · `renk değiştir` · `parılda`.
> Not (L17.3 kararı): 7 karakter stilinin çizimleri ayrı; kol pozları her çizime ayrı eklenmez. Pozlar **gövde dönüşümleriyle** (eğme, ezme, zıplama, dönme, yön) + stilden bağımsız katmanlarla (balon, efekt, el/kol işareti, duygu simgesi) verilir.

### 3c. Kamera dili
- **Açılış planı:** her dünya girişi geniş planla başlar (dünyanın süsleri, ışık), sonra karakterlere yaklaşır.
- **İkili plan:** iki kahraman yan yana; konuşmalar çoğunlukla burada.
- **Yakın plan:** önemli replikte kamera konuşana yaklaşır (%15–25), konuşma bitince geri açılır.
- **Takip:** koşan karakteri kamera hafif gecikmeyle izler.
- **Sarsıntı:** yalnız büyük anlarda (kapı çökmesi, fırtına), kısa ve hafif. `prefers-reduced-motion` açıksa sarsıntı, hızlı yaklaşma ve parlama kapalı; kesme geçişi kullanılır.
- **Geçişler:** sahneler arası yumuşak kararma ya da süpürme; aynı mekânda kesme yok, kamera hareketi var.

### 3d. Efekt dili
- **Anı kalbi:** iner, parlar, ışın yayar, iki kahramanın arasında süzülüp göğe çıkar (her dünya sonunda aynı "imza" hareket, dünya rengine göre).
- **Gölge izi:** mor duman, kaçarken uzayan kuyruk; iyileştikçe kıvılcıma dönüşür.
- **Dünya atmosferi:** her dünyanın kendi parçacığı (alev kıvılcımı, kar, yaprak, sis, yıldız); konuşma sırasında da hareket eder.
- **Konuşma balonu:** "pop" diye açılır (ezilip uzama), konuşana yapışık kuyruk, yazı daktilo gibi akar, kapanırken küçülür.

### 3e. Ses ve ritim (`SES_PLANI.md` ile uyumlu)
- Konuşmada seslendirme yok; her karakterin kısa "konuşma tıkırtısı" (mavi yumuşak, turuncu parlak, Gölge fısıltı).
- Sahne müziği dünya temasından sade bir ara ezgi; doruk anlarda yükselir.

## 4. Dünyalar: duygu teması, oyun kuralı, doruk an

### 1. yarı — Sezon 1, tek kişilik (1–100) — YENİ
Oyun zaten bu hikâyeyi taşıyor: oyuncu Bulut'la yürür, her bölümün sonunda Güneş kalpte bekler ve sarılırlar; 3. dünyanın ilk bölümü "İlk Buluşma". Hikâye bu iskeletin üstüne kurulur.

**`s1a` — Açılış sahnesi (1. bölümden önce, hikâyenin ilk karesi):** Kalp Haritası'nda bir akşam; iki arkadaş fenerlerin altında yan yana. Gökte anı ışıkları süzülüyor. Mor bir duman geçer (Gölge), ışıklar dağılır, rüzgâr ikisini ayırır: turuncu labirentin derinine, mavi girişe savrulur. Mavi tek başına kalır, uzaktan turuncunun ışığını görür. Mavi (yumruğunu sıkar): "Bekle beni. Geliyorum." → 1. bölüm başlar. (Animasyon: geniş plan → ikili plan → savrulma, kamera takibi, mor duman, ışık parçacıkları; en hareketli sahne.)

| # | Dünya | Duygu teması | Oyun kuralının taşıdığı anlam | Gölge (5. bölüm) | Doruk an (10. bölüm sonu) |
|---|---|---|---|---|---|
| s1 | 🔥 Kayıp Tapınak | **Yalnız ilk adım (cesaret)** | Sis yürüdükçe açılır, ateşten ıslak geçilir: korkulan yol yürüyünce açılır. | Tapınak sütununun arkasından bakar, mavinin yalnızlığını izler. | "Kalbin Kalesi": turuncunun sesi duyulur ama kapı kapanır; ilk anı döner. |
| s2 | 🔮 Kristal Mağara | **Korkulara ışık tutmak** | Gölgeler kovalar, ışık onları dondurur (oyundaki "Gölge Avcısı"). Bunlar Gölge'nin korkuları. | Gölgelerin arasında kendisi de korkar; mavi ışığı ona da tutar. | Kristalin içinde turuncunun yansıması: "Çok yakınım!" |
| s3 | 👫 İkimiz Bir Arada | **Yeniden buluşmak** | İlk kez iki kahraman: ancak birlikte bitiyor. | Buluşmayı uzaktan görür, şaşırır ("Birbirlerini aramışlar…"). | **Buluşma sahnesi** (1. yarının en duygusal anı): koşu, sarılma, ilk beşlik. |
| s4 | 🎸 Rock Sahnesi | **Kendini ifade etmek** | Sahne, ışık ve kapılar: herkesin bir rolü var. | Işıklar yanınca sahnede yakalanır, donakalır. | Gölge'nin içinden küçük bir ezgi yükselir. |
| s5 | 🐈 Şehir Sokakları | **Başkasına göz kulak olmak** | Kayıp kediler, kalabalık sokaklar: kimse geride kalmaz. | Kedilerle oynarken görünür, kaçmayı unutur. | Kediler Gölge'ye sokulur; ilk kez güvende hisseder. |
| s6 | ❄️ Buz Krallığı | **Kontrolü bırakmak** | Buzda durulamaz; kayarken birbirine güvenmek gerekir. | Buzda kayıp düşer, gizlice güler. | Mavi, plan yapmadan ilk kez kayar. |
| s7 | 🌲 Gölge Ormanı | **Korkuyla yüzleşmek** | Fener kısık; birbirinin ışığını izlemek gerekir. | Karanlıkta kahramanlar ondan, o onlardan korkar; ikisi de kaçar (komik an). | Gölge karanlıkta tek olmadığını anlar. |
| s8 | 🌀 Portal Kulesi | **Ayrı düşünce bile bağlı kalmak** | Portallar ikiliyi ayırır; yine buluşurlar. | Yanlış portaldan çıkıp kahramanların arasına düşer. | "Ayrı kapılar, aynı yer." Gölge ilk kez yaklaşır. |
| s9 | ⚡ Kaos Labirenti | **Birlikte zorluğa dayanmak** | Her şey bir arada. | Kaçmaz: tehlikeyi önceden gösterir (ilk yardım). | Gölge "Ben de geleyim mi?" diye sorar. |
| s10 | 🎉 Festival Kalbi | **Affetmek ve kabul** | Son sınav; festival yeniden yanar. | Son anının başında bekler. | Kahramanlar ona bir anı parçası verir; festival fenerleri yanar → Macera köprüsü. |

### 1. yarı — Birlikte, iki kişilik (online, 1–100)
| # | Dünya | Duygu teması | Oyun kuralının taşıdığı anlam | Gölge (5. bölüm) | Doruk an (10. bölüm sonu) |
|---|---|---|---|---|---|
| c1 | 🤝 El Ele | **Sıra beklemek** | Biri plakada beklerken öbürü geçer: beklemek de yardımdır. | Kapının üstünden bakar, kaçar. | İlk beşlik. Gölge uzaktan görür. |
| c2 | 🔥 Alev ile Damla | **Farklılık güçtür** | Turuncu alevden geçer, mavi söndürür; ikisi ayrı ayrı yapamaz. | Alevin arkasında titrer, ısınmaya çalışır. | Turuncu "Sen olmasan geçemezdim" der (ilk kez). |
| c3 | ❄️ Buz ve Alev | **Kontrolü bırakmak** | Buzda durulamaz; kayarken birbirine güvenmek gerekir. | Buz pistinde kayıp düşer, gizlice güler. | Mavi, plan yapmadan ilk kez kayar. |
| c4 | 🎸 Rock Festivali | **Kendini ifade etmek** | Kulis anahtarları, sahne kapıları: herkesin bir rolü var. | Işıklar yanınca sahnede yakalanır, donakalır. | Gölge'nin içinden küçük bir ezgi yükselir. |
| c5 | 🐈 Şehir Buluşması | **Başkasına göz kulak olmak** | Zamanlı turnikeler, kayıp kediler: kimse geride kalmaz. | Kedilerle oynarken görünür, kaçmayı unutur. | Kediler Gölge'ye sokulur; ilk kez güvende hisseder. |
| c6 | 🌲 Gölge Ormanı | **Korkuyla yüzleşmek** | Karanlık yoğun; birbirinin ışığını takip etmek gerekir. | Karanlıkta kahramanlar ondan korkar, o onlardan; ikisi de kaçar (komik an). | Gölge karanlıkta tek olmadığını anlar. |
| c7 | 🌀 Portal Çılgınlığı | **Ayrı düşünce bile bağlı kalmak** | Portallar ikiliyi ayırır; yine buluşurlar. | Yanlış portaldan çıkıp kahramanların arasına düşer. | "Ayrı kapılar, aynı yer" fikri doğar. |
| c8 | 🔮 Kristal Kalpler | **Işığını paylaşmak** | Zifiri karanlıkta kristaller feneri büyütür. | Kristal ışığında rengi bir an pembeleşir. | Gölge ilk kez kahramanlara yaklaşır. |
| c9 | ⚡ Fırtına | **Birlikte zorluğa dayanmak** | Her şey bir arada, sürekli değişen yollar. | Kaçmaz: tehlikeyi önceden gösterir (ilk yardım). | Gölge "Ben de geleyim mi?" diye sorar. |
| c10 | 🏆 Büyük Final | **Affetmek ve kabul** | En zor labirentler, en büyük buluşma. | Son anının başında bekler. | Kahramanlar ona bir anı parçası verir. (mevcut `c10b`) |

### 2. yarı — Macera (101–200)
| # | Dünya | Duygu teması | Oyun kuralının taşıdığı anlam | Gölge (105. vb.) | Doruk an |
|---|---|---|---|---|---|
| g11 | ⚙️ Çark Atölyesi | **Panik ve sabır** | Sandık it, çukuru doldur, takılınca geri al: acele bozar, sabır onarır. | Dişlilerin arasında solan parçasını tamir etmeye çalışır. | "Geri al"ın da bir hak olduğunu öğrenirler; Gölge biraz sakinleşir. |
| g12 | 🪞 Ayna Sarayı | **Kendini görmek** | Işığı aynayla yönlendirmek; yansıma doğruyu gösterir. | Aynalarda yansıması yok: üzülür. | Kahramanların yansımasında Gölge de görünür: "Bizimle." |
| g13 | 🧪 Buzul Laboratuvarı | **Donmuş duygular** | Buzda kayıp engele çarpmak; buz köprüsü kurmak. | İlk kez üşür, titrer. | Mavi buzu çözer, turuncu ısıtır; Gölge ısınmayı öğrenir. |
| g14 | 🌀 Portal Fabrikası | **Güven** | Herkesin kendi portalı; ışık diğerinin odasına geçer. | Portallarda kaybolur; kahramanlar onu da bulur. | "Kaybolsan da seni buluruz." |
| g15 | 🕰️ Saat Kulesi | **Zaman ve unutma korkusu** | Şalter duvarları değiştirir; her hamlenin bir bedeli var. | Saatleri durdurmaya çalışır ("Zaman anıları siler!"). | "Biz unutmazsak anılar kaybolmaz." Saatler yeniden çalışır. |
| g16 | 🧲 Mıknatıs Madeni | **Ait olmak** | Turuncu demiri kendine çeker; her şey bir şeye çekilir. | Saklanır ama anılar ona doğru çekilir. | "Ben de bir şeye çekilmek isterdim." |
| g17 | 🌬️ Rüzgâr Vadisi | **Destek olmak** | Rüzgâr hafif maviyi sürükler, ağır turuncu siper olur. | Rüzgârda savrulur; turuncu siper olur. | Turuncu elini uzatır, Gölge tutar (ilk temas). |
| g18 | 🌱 Sihirli Bahçe | **Yaratmak** | Turuncu dikeni yakar, mavi tohumu sular; birlikte büyütürler. | Dokunduğu yerde çiçek açar, şaşırır. | "Sen de güzel şeyler yapabiliyorsun." |
| g19 | 🛰️ Yıldız İstasyonu | **Dilek ve umut** | Tek yönlü bantlar: geri dönüş yok, ileri bakmak gerek. | Yıldızlara bakar: "Her yıldız bir anı mı?" | Gölge el sallar; bir dilek tutar. |
| g20 | 🏰 Kalbin Sarayı | **Kendi anını yaşamak** | Bütün kuralların toplamı: birlikte öğrenilen her şey. | Sarayın ortasında yalnız oturur. | Kahramanlar bütün anıları geri verir; asıl hediye birlikte yaşadıkları maceradır. → Final: üçlük, Gölge yıldız olur. |

## 5. Sahne kalıpları (L18.2'de 41 sahneye uygulanır)

**Dünya girişi (`a`):** geniş plan (dünya) → kahramanlar koşarak girer → kısa karşılıklı replik (dünyanın kuralı + duygu teması) → Gölge'nin izi/kaçışı → kamera çıkışa döner.
**Dünya sonu (`b`):** anı kalbi iner (imza hareket) → ikili tepki (sevinç / beşlik) → Gölge'nin dönüşen hâli → bir sonraki dünyaya bakış.

**Örnek (yalnız ton için, son metin L18.2'de):**
- `c2a` — Alev ile Damla:
  - `{L}` (zıplayarak): "Alevler mi? Hadi, ben geçerim!"
  - `{A}` (kolundan tutar): "Bekle. Sen geçersin ama ben… buhar olurum."
  - `{L}` (durur, düşünür): "O zaman ben yolu açarım, sen söndürürsün?"
  - `{A}` (gülümser): "İşte plan bu."
  - Gölge alevin arkasından bakar, ısınmaya çalışır, kıvılcım sıçrayınca kaçar.
- `g11a` başı (köprü sahnesi):
  - Gölge'nin elindeki ışık parçası titrer, söner gibi olur.
  - Gölge (fısıltı): "Hayır… hayır, kaybolma…"
  - Kamera haritaya açılır: bütün anı ışıkları Gölge'ye doğru akar, Gölge kaçar.
  - `{A}`: "Yine mi?" · `{L}`: "Bu sefer kızgın değil. Korkmuş."

## 6. Bölüm içi replikler (L18.3)
- **Tetikler:** ilk anahtar · bir kahraman uzun süre bekletildi · ikili uzun süre ayrı kaldı · takılma (geri al kullanıldı) · son elmas · çıkışa yaklaşma · ilk kez yeni nesne (portal, ayna, buz…).
- **Kurallar:** en az 25 sn arayla; aynı replik bir oturumda tekrarlanmaz; bulmacanın çözümünü **söylemez**, yalnız his ve kişilik taşır; online'da iki tarafta aynı (gönderilen olay, rastgele değil).
- **Örnek ton:** `{L}`: "Bekliyorum… bekliyorum… tamam, bekliyorum!" · `{A}`: "Bir saniye, kafamda çiziyorum." · Gölge (uzaktan, yalnız 5. bölümlerde): "…onlar hep birlikte."

## 7. Uygulama sırası (FAZ_PLANI L18 ile aynı)
1. **L18.1** bu belge → kullanıcı onayı. (Sezon 1 tek kişilik 21 yeni sahne de bu kapsamda; tetik: Sezon 1 dünyasının ilk bölümü ilk kez açılırken giriş, 10. bölümü ilk kez bitince son sahne — Macera ile aynı kural.)
2. **L18.2 prototip:** tek sahne (`s1a` açılış sahnesi: en hareketli sahne olduğu için animasyon ölçütünü en iyi o sınar) konuşma balonu + kamera + poz kitaplığından 5–6 hareket → kullanıcı görür, "devam" derse 41 mevcut sahne + 21 Sezon 1 sahnesi + köprü sahnesi (TR+EN).
3. **L18.3** bölüm içi replikler.
4. **L18.4** Gölge'nin bölümlerde görünmesi + doruk bölümler.
5. **L18.5** (isteğe bağlı) ortak küçük seçimler.
