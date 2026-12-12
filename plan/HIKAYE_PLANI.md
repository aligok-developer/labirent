# Hikâye kitabı — "Unutkan Gölge" (Faz L18.1, sürüm 3)

> **v3 (13 Aralık 2026):** kullanıcı her bölüme özgü, çizgi roman okur gibi bir hikâye akışı istedi. Anlatım **Storyteller** (bölüm bölüm çizgi roman sayfaları) ve **Gorogoa** (yazısız, yalnız resim ve panel geçişleriyle anlatım) örnek alınarak, bölüm ilerleyişi **PocketGamer.biz** bulmaca ilkeleriyle (hızlı görünür ilerleme, cezasız hata, sonraki bölüme zahmetsiz başlama) kurulur: bkz. **Bölüm 10**. Bölüm 0–9 geçerli kalır (hikâye, karakterler, dünyalar, sahne dili); 10, her bölümün kendi sayfasını ekler.
> Önceki durum: **taslak v2, kullanıcı onaylandı** (12 Aralık 2026, Claude). v1'e kullanıcının iki düzeltmesi işlendi: (1) hikâye Sezon 1'in 1. bölümünden başlar; (2) **tek bir hikâye** vardır: tek başına (karakter değiştirerek) ya da arkadaşla oynansın, 1. bölümden 200. bölüme aynı hikâye akar. Kullanıcı ayrıca dört ana önerinin (karakterler, köprü, animasyon, dünyalar) "daha da iyi" hâle getirilmesini istedi: hepsi bu sürümde derinleştirildi.
> Bu belge hikâyenin, karakterlerin ve **sahne/animasyon dilinin** tek kaynağıdır. Kod: `src/sa_story.js` (metinler), `src/sa_sinema.js` (sahne motoru), `src/sa_tepki.js` (balonlar).

## 0. Kurallar
1. **Özgünlük:** It Takes Two'nun (ya da başka bir oyunun) hikâyesi, karakterleri, sahneleri, replikleri ve görselleri kopyalanmaz. Yalnız anlatım teknikleri örnek alınır: hikâye oynanışın içinde akar · iki kahraman sürekli konuşur ve birlikte değişir · ilişkinin gerçek bir sınavı olur (kopuş ve barışma) · her dünyanın kuralı o dünyanın duygusunu taşır · dünya sonunda doruk an vardır.
2. **Tek hikâye, her oyun biçimi:** hikâye bölüm numarasına bağlıdır, oyun biçimine değil. Tek başına (iki kahraman arasında geçiş yaparak), aynı cihazda ya da online arkadaşla oynansın, aynı sahneler aynı sırayla gelir. Metinler "iki kahraman" üzerinden yazılır; kimin hangi kahramanı yönettiği hikâyeyi değiştirmez.
3. **Baştan sona:** ilk sahne 1. bölüm açılmadan önce, final 200. bölümden sonra. Hikâyesiz başlayan mod kalmaz.
4. **Gizlilik:** gerçek kişi adı, kişisel içerik yok. Kahraman adlarını oyuncu yazar (`{A}` mavi, `{L}` turuncu); kişilik **türe** bağlıdır (mavi = Bulut türü, turuncu = Güneş türü), ada değil.
5. **Herkes için:** korku yok, kötü karakter yok. Gölge kötü değil; yalnız ve korkmuş.
6. **Oynanışa saygı:** sahne başına 4–8 replik, "Atla" her zaman çalışır; hikâye ayarı kapalıysa hiçbir hikâye öğesi çıkmaz; bölüm içi replikler bulmacanın çözümünü söylemez.
7. **İki dil:** her metin TR + EN (`levels/dil_en.json`), anlamca çeviri.

## 1. Tek hikâyenin yapısı: 4 perde, 20 dünya, 200 bölüm

| Perde | Bölümler | Ana soru | Kahramanlar | Gölge |
|---|---|---|---|---|
| **I. Yola çıkış** | 1–50 (dünya 1–5) | "Birlikte yürümek nedir?" | Şenlik gecesi anılar dağılır; ikisi yola çıkar. Farklılıkları önce sorun, sonra güç olur. İlk beşlik. | Anıları dağıtan mor duman; izler, kaçar, merak eder. |
| **II. Kopuş ve barışma** | 51–100 (dünya 6–10) | "Güven kırılınca ne olur?" | 6. dünyada ilk büyük kavga: turuncu dinlemeden dalar, mavi buzda mahsur kalır; birbirlerine kırılırlar. 7. dünyada karanlıkta birbirlerini ararlar → özür ve barışma. Daha güçlü bir ikili olurlar. | Kavgayı görür, korkar ("Ben de hep yalnız kalırım…"); barışmayı görünce ilk kez yardım eder. 100. bölümde ona bir anı parçası verilir. |
| **III. Gölge'nin sırrı** | 101–150 (dünya 11–15) | "Gölge kim?" | Kendilerinden emin bir ikili; ama ipuçları onları rahatsız eder: Gölge'nin sakladığı anılardan bazıları **kendi unuttukları anlardır.** | Verilen parça solar, panikler, bütün anıları toplayıp kaçar (köprü). 15. dünyada **sır açılır** (Bölüm 2). |
| **IV. Kendi anın** | 151–200 (dünya 16–20) | "Bir anı nasıl senin olur?" | Gölge'yi kovalamayı bırakıp onu aralarına almaya karar verirler. | Korku → güven → üçlü. Final: kendi anısını kazanır, yıldız olur. |

**Neden daha iyi (v1'e göre):** v1'de iki ayrı anlatım vardı (tek kişilik / Birlikte) ve 100. bölümde hikâye "bitip yeniden başlıyordu". v2'de tek bir yay var. Ortada gerçek bir ilişki sınavı (II. perde) ve bir sır (III. perde) var. Böylece 200 bölüm boyunca merak ve duygu yükseliyor.

## 2. Gölge'nin sırrı (III. perdenin doruğu, 150. bölüm)
- Gölge, iki arkadaşın **birlikte yaşayıp da paylaşmayı unuttukları anlardan** doğmuştur: birbirini beklemedikleri, teşekkür etmeyi unuttukları, "sonra konuşuruz" deyip konuşmadıkları küçük anlar. Bu anlar bir yere gitmemiş, birikip küçük, mor, yalnız bir varlığa dönüşmüş.
- Bu yüzden Gölge'nin kendi anısı yoktur ve bu yüzden en çok **bu iki kahramanın** anılarına çekilir.
- İpuçları erken başlar: 2. dünyada Gölge'nin gözleri mavi-turuncu parlar · 6. dünyadaki kavgadan sonra Gölge biraz büyür · 7. dünyadaki barışmadan sonra küçülür ve rengi açılır · 12. dünyada aynada kahramanların yansımasının arasında belirir · 15. dünyada Saat Kulesi'nde unutulmuş anlar (1. dünyadan sahneler) saatlerde geri oynar.
- **Açılış (150):** kahramanlar saatlerde kendi unuttukları anları görür. Mavi: "Bu… bizim anımız." Turuncu: "Onu biz yalnız bıraktık." Kızmazlar; utanır, sonra karar verirler: "Onu yakalamayacağız. Onu bulacağız."
- **Final (200):** anıları geri almak yerine Gölge'yle **yeni bir anı** yaşarlar: üçlük (ilk beşliğin üç kişilik hâli). Gölge'nin ilk kendi anısı bu olur ve yıldıza dönüşür; Kalp Haritası'nda artık onların yanında parlar. (Mevcut final metniyle uyumlu, anlamı derinleşir.)

## 3. Karakterler

### Mavi kahraman (Bulut türü, `{A}`)
- **Oyundaki doğası:** hafif; suda yüzer, rüzgâr onu sürükler, tohumları sular, buzu suya çevirir; ıslakken ateşten geçer.
- **Kişilik:** sakin, planlı, temkinli; haritayı o okur; esprisi kuru ve tatlı.
- **İstediği:** her şeyin yolunda gitmesi. **Korkusu:** yanlış yapıp arkadaşını hayal kırıklığına uğratmak.
- **Zaafı:** fazla düşünür, bazen hiç başlayamaz ("Ya yanlış olursa?").
- **Yayı:** plan yapmanın yanında güvenip atlamayı öğrenir. II. perdede kavgada ilk sesini yükselten o olur ("Hiç dinlemiyorsun!"); IV. perdede ilk adımı atan o olur.
- **Simge eşyası:** küçük, katlanır bir harita; her dünyanın sonunda haritaya bir anı yıldızı çizer (sahneler arası süreklilik).
- **Tekrarlayan şakası:** "Bir saniye, kafamda çiziyorum." Turuncu: "Çizdin mi?" "…Hâlâ çiziyorum."
- **Hareket dili:** yumuşak, süzülen; düşünürken başını yana eğer, çenesine dokunur; sevinci küçük zıplama + dönüş; üzgünken bulut kenarları sarkar.

### Turuncu kahraman (Güneş türü, `{L}`)
- **Oyundaki doğası:** ağır ve güçlü; ateşten etkilenmez, buzu eritir, demir sandık iter, dikeni yakar, mıknatısı kullanır; suya giremez.
- **Kişilik:** cesur, aceleci, sıcak kalpli, çabuk heyecanlanır ("Hadi!").
- **İstediği:** hemen bir şey yapmak, kimseyi bekletmemek. **Korkusu:** işe yaramamak, geride kalmak.
- **Zaafı:** dinlemeden dalar, sonra geri dönmek zorunda kalır.
- **Yayı:** durup dinlemeyi ve beklemeyi öğrenir. II. perdede kavgaya o yol açar ve ilk özür dileyen de o olur; IV. perdede "Sen söyle, ben beklerim" der.
- **Simge eşyası:** avucunda taşıdığı küçük bir ışık (fener gibi); karanlık dünyalarda ikisinin yolunu o aydınlatır. Kavgada ışığı söner, barışmada yeniden yanar.
- **Tekrarlayan şakası:** sabırsızlıkla sayar: "Üç… iki… bir… tamam, dört… beş…"
- **Hareket dili:** sıçrayan, enerjik; heyecanlanınca yerinde zıplar, kollarını açar; kızınca ışınları dikleşir; üzgünken omuzları düşer, ayağıyla yere vurur.

### İkisi birlikte
- Biri planlar, öbürü dener. Başta küçük atışmalar ("Bekle!" / "Bekleyemem!"), II. perdede gerçek kavga, sonra birbirinin cümlesini tamamlayan ikili.
- **İlişki basamakları:** ilk beşlik (dünya 3) · ilk "teşekkür ederim" (dünya 4) · ilk kavga (dünya 6) · ilk özür ve sarılma (dünya 7) · birbirine ilk "sana güveniyorum" (dünya 9) · Gölge'ye ilk el uzatma (dünya 17) · üçlük (final).
- **Ortak işaretleri:** beşlik (🙌) = güven. Kavgadan sonra beşlik tutmaz (eller kaçar; komik ve hüzünlü an), barışmada geri gelir.

### Unutkan Gölge
- **Ne:** paylaşılmayı unutulmuş anlardan doğmuş küçük, mor bir varlık (sır: Bölüm 2). Kendi anısı yok.
- **Neden anıları alıyor:** başkalarının anılarına sahip olunca "biri olabileceğini" sanıyor.
- **Yayı:** korku → merak → yardım → panik (köprü) → güven → arkadaşlık → yıldız.
- **Görsel yayı:** mor ve titrek kenarlı → kavgadan sonra büyür ve koyulaşır → barışmadan sonra küçülür, griye çalar → sır açılınca kenarları yumuşar → pembeleşir → yıldız ışığı.
- **Sesi:** başta fısıltı ve yarım cümleler ("…neden… birlikte…"), sonra tam ve aydınlık cümleler.

## 4. Oyun biçimleri ve dünyalar: tek hikâye nasıl her yerde aynı akar
- Bölüm 101–200 her biçimde aynı dünyalar → sahneler doğrudan bağlanır.
- Bölüm 1–100'de tek kişilik Sezon 1 (`MAZE_WORLDS`) ile online/Birlikte (`COOP_WORLDS`) dünya **sırası** farklıdır. Beş dünyanın teması aynı yerde (1 tapınak, 4 rock, 5 şehir, 9 kaos, 10 kalp), beşi farklı (2, 3, 6, 7, 8).
- **Çözüm:** hikâye **dünya sırasına** (1–10) bağlıdır, temaya değil. Her dünyanın olayı, duygusu ve Gölge anı her biçimde aynıdır; yalnız **dekor ve en çok bir cümle** o biçimin dünyasına uyar (ör. 6. dünya Sezon 1'de "Buz Krallığı", Birlikte'de "Gölge Ormanı": kavga her ikisinde de olur, mavinin mahsur kaldığı yer buz ya da sis olur). Farklı temalı 5 dünya için sahne başına küçük bir dekor değişkesi yazılır.
- Tek kişilik Sezon 1'in 1–2. dünyasında yalnız mavi oynanır, turuncu her bölümün sonunda kalpte bekler. Hikâyede bu "turuncu önden gidip yolu kolaçan eder, mavi yetişir" diye anlatılır; Birlikte'de ikisi zaten yan yanadır. Hiçbir replik "yalnızsın" ya da "birliktesiniz" diye biçime özel bir şey söylemez.
- (Alternatif, daha büyük iş: Sezon 1 ile Birlikte'nin dünya sırasını eşitlemek. Önerilmiyor: bölüm ilerlemesi ve kayıtlar etkilenir.)

## 5. 20 dünya: duygu, kural, Gölge anı, doruk an

Dekor kolonu: **S** = tek kişilik Sezon 1 dünyası, **B** = Birlikte dünyası (aynıysa tek yazılır).

| # | Dekor | Duygu | Kuralın taşıdığı anlam | Gölge (5. bölüm) | Doruk an (10. bölüm sonu) |
|---|---|---|---|---|---|
| 1 | 🔥 Kayıp Tapınak / 🤝 El Ele | **İlk adım** | Yol yürüdükçe açılır; biri bekler, öbürü geçer. | Sütun arkasından bakar, kaçar. | İlk anı döner; mavi haritaya ilk yıldızı çizer. |
| 2 | S 🔮 Kristal Mağara · B 🔥 Alev ile Damla | **Farklılık güçtür** | S: ışık gölgeleri dondurur · B: biri alevden geçer, öbürü söndürür. | Gözleri bir an mavi-turuncu parlar (ilk ipucu). | Turuncu: "Sen olmasan geçemezdim" (ilk kez). |
| 3 | S 👫 İkimiz Bir Arada · B ❄️ Buz ve Alev | **Birbirine güvenmek** | Ancak birlikte bitiyor / buzda birbirine güvenerek kaymak. | Buluşmalarını uzaktan izler, şaşırır. | **İlk beşlik.** |
| 4 | 🎸 Rock Sahnesi / Festivali | **Kendini ifade etmek** | Sahne, ışık, kapılar: herkesin rolü var. | Işıklar yanınca sahnede yakalanır, donakalır. | İlk "teşekkür ederim"; Gölge'nin içinden bir ezgi yükselir. |
| 5 | 🐈 Şehir Sokakları / Buluşması | **Göz kulak olmak** | Kayıp kediler, zamanlı turnikeler: kimse geride kalmaz. | Kedilerle oynarken görünür, kaçmayı unutur. | Kediler Gölge'ye sokulur. **I. perde sonu.** |
| 6 | S ❄️ Buz Krallığı · B 🌲 Gölge Ormanı | **Acele ve kırgınlık** | Buzda/karanlıkta acele eden hata yapar. | Kavgayı görür, büyür ve koyulaşır. | **İlk kavga:** turuncu dinlemeden dalar, mavi mahsur kalır; "Hiç dinlemiyorsun!" Beşlik tutmaz. Ayrı yürürler. |
| 7 | S 🌲 Gölge Ormanı · B 🌀 Portal Çılgınlığı | **Özür ve barışma** | Karanlıkta/portallarda birbirini bulmak. | Kahramanları birbirine doğru yönlendirir (ilk yardım). | **Barışma:** turuncunun ışığı yeniden yanar, özür, sarılma, beşlik geri gelir. Gölge küçülür, grileşir. |
| 8 | S 🌀 Portal Kulesi · B 🔮 Kristal Kalpler | **Işığını paylaşmak** | Ayrı yollar, aynı yer / kristaller feneri büyütür. | Kahramanların ışığında rengi bir an pembeleşir. | "Ayrı kapılar, aynı yer." Gölge ilk kez yaklaşır. |
| 9 | ⚡ Kaos Labirenti / Fırtına | **Birlikte dayanmak** | Her şey bir arada. | Kaçmaz: tehlikeyi önceden gösterir. | Birbirine ilk "sana güveniyorum"; Gölge "Ben de geleyim mi?" |
| 10 | 🎉 Festival Kalbi / 🏆 Büyük Final | **Kabul** | Son sınav; şenlik yeniden yanar. | Son anının başında bekler. | Kahramanlar ona bir anı parçası verir; fenerler yanar. **II. perde sonu.** |
| 11 | ⚙️ Çark Atölyesi | **Panik ve sabır** | Sandık it, takılınca geri al: acele bozar, sabır onarır. | Solan parçasını dişlilerle tamir etmeye çalışır. | "Geri al da bir haktır." Gölge biraz sakinleşir. |
| 12 | 🪞 Ayna Sarayı | **Kendini görmek** | Işığı aynayla yönlendirmek. | Yansıması yok; kahramanların yansımasının arasında belirir (ipucu). | "Neden bizim yansımamızda?" Soru akılda kalır. |
| 13 | 🧪 Buzul Laboratuvarı | **Donmuş duygular** | Buzda kaymak, buz köprüsü kurmak. | İlk kez üşür, titrer. | Mavi buzu çözer, turuncu ısıtır; Gölge ısınmayı öğrenir. |
| 14 | 🌀 Portal Fabrikası | **Güven** | Herkesin kendi portalı; ışık öbürünün odasına geçer. | Portallarda kaybolur; kahramanlar onu da bulur. | "Kaybolsan da seni buluruz." |
| 15 | 🕰️ Saat Kulesi | **Unutmak ve hatırlamak** | Şalter duvarları değiştirir; her hamlenin bir bedeli var. | Saatleri durdurmaya çalışır. | **Sır açılır** (Bölüm 2): saatlerde kendi unuttukları anlar. "Onu yakalamayacağız, bulacağız." **III. perde sonu.** |
| 16 | 🧲 Mıknatıs Madeni | **Ait olmak** | Turuncu demiri kendine çeker. | Saklanır ama anılar ona çekilir. | "Ben de bir şeye çekilmek isterdim." |
| 17 | 🌬️ Rüzgâr Vadisi | **Destek olmak** | Rüzgâr maviyi sürükler, turuncu siper olur. | Rüzgârda savrulur. | Turuncu elini uzatır, Gölge tutar (ilk temas). |
| 18 | 🌱 Sihirli Bahçe | **Yaratmak** | Biri dikeni yakar, öbürü tohumu sular. | Dokunduğu yerde çiçek açar, şaşırır. | "Sen de güzel şeyler yapabiliyorsun." |
| 19 | 🛰️ Yıldız İstasyonu | **Umut** | Tek yönlü bantlar: ileri bakmak. | Yıldızlara bakar: "Her yıldız bir anı mı?" | Gölge kendi yıldızını diler. |
| 20 | 🏰 Kalbin Sarayı | **Kendi anın** | Birlikte öğrenilen her kural bir arada. | Sarayın ortasında yalnız oturur. | Anılar geri verilir; asıl hediye birlikte yaşanan an: **üçlük** → final, Gölge yıldız olur. **IV. perde sonu.** |

## 6. Sahne ve animasyon dili (kullanıcı şartı: hareketlilik çok iyi aktarılmalı)

### 6a. Oyunculuk ilkeleri (her karakter hareketinde)
1. **Hazırlık:** her büyük hareketten önce ters yönde küçük hazırlık (zıplamadan önce çömelme). 0,1–0,2 sn.
2. **Ezilip uzama:** iniş-kalkışta gövde ezilir/uzar; hacim korunur.
3. **Devam eden hareket:** durunca bulut kenarı/ışınlar bir an daha sallanır; Gölge'nin duman kuyruğu gecikir.
4. **Zamanlama:** hızlanıp yavaşlayan hareket; komik anda 0,3 sn "donma", sonra hızlı tepki.
5. **Duygu gövdede:** sevinç = yukarı açılan kollar, üzüntü = düşen omuzlar ve yavaş adım; yalnız yüz değil.
6. **Bakış önce gelir:** önce gözler, sonra baş, sonra gövde döner.
7. **Asla donuk kalma:** konuşmayan karakter nefes alır, göz kırpar, konuşana bakar, küçük tepkiler verir.
8. **Yüz ifadeleri:** göz ve ağız biçimleri (mutlu, üzgün, şaşkın, kızgın, utangaç, kararlı) + yanak kızarması + göz parıltısı; ifade değişimi 0,15 sn geçişle (ani değil).

### 6b. Poz ve hareket kitaplığı
`bekle` (nefes + göz kırpma) · `konuş` (hafif zıplama + el) · `düşün` · `şaşır` · `sevin` (çömel → zıpla → dön) · `üzül` · `kız` (ışın/kenar dikleşir, ayak vurma) · `utan` (bakışı kaçırma, küçülme) · `göster` · `fısılda` · `koş-gir/çık` · `sarıl` · `beşlik` · `beşlik-kaçır` (kavga sonrası) · `omuz silk` · `etrafa bak` · `parmak ucunda` · `irkil` · `kayıp düş` · `el uzat`.
Gölge'ye özel: `köşeden bak` · `küçül-kaç` · `titre` · `büyü-koyulaş` · `şekil değiştir` · `yavaşça yaklaş` · `renk değiştir` · `parılda` · `yıldıza dönüş`.
> Not (L17.3 kararı): 7 karakter stilinin çizimleri ayrı; kol pozları her çizime ayrı eklenmez. Pozlar **gövde dönüşümleri** (eğme, ezme, zıplama, dönme, yön) + **stilden bağımsız katmanlar** (kol/el işaretleri, yüz ifadesi katmanı, balon, efekt, duygu simgesi) ile verilir. L18.2 prototipi bu yaklaşımın yeterince canlı görünüp görünmediğini sınar; yetmezse karakter başına hafif "oyunculuk kolları" katmanı önerilir.

### 6c. Kamera dili
- **Açılış planı:** her dünya girişi geniş planla başlar (dünyanın süsleri, ışık, parçacıklar), sonra karakterlere yaklaşır.
- **İkili plan:** konuşmaların çoğu.
- **Yakın plan:** önemli replikte kamera konuşana yaklaşır (%15–25), sonra açılır.
- **Takip ve kaydırma:** koşanı hafif gecikmeyle izler; sahne içinde yatay kaydırma ile yeni mekân açılır.
- **Derinlik:** 3–4 katmanlı arka plan farklı hızlarda kayar (paralaks); önde bulanık süs katmanı.
- **Sarsıntı:** yalnız büyük anlarda, kısa ve hafif.
- **Geçişler:** yumuşak kararma, süpürme ya da dünyanın simgesiyle açılan daire; aynı mekânda kesme yerine kamera hareketi.
- **Erişilebilirlik:** `prefers-reduced-motion` açıksa sarsıntı, hızlı yaklaşma ve parlama kapalı; kesme geçişi kullanılır.

### 6d. Işık ve efekt dili
- **Anı kalbi (imza hareket):** iner, parlar, ışın yayar, iki kahramanın arasında süzülür, mavi haritaya yıldız olarak düşer.
- **Duygu ışığı:** sahnenin ışık rengi duyguya göre değişir (kavga = soğuk ve loş, barışma = sıcak gün doğumu, sır = mor alacakaranlık).
- **Gölge izi:** mor duman, kaçarken uzayan kuyruk; iyileştikçe kıvılcıma, sonunda yıldız tozuna dönüşür.
- **Dünya atmosferi:** her dünyanın kendi parçacığı (kıvılcım, kar, yaprak, sis, yıldız); konuşma sırasında da hareket eder.
- **Konuşma balonu:** "pop" diye açılır, konuşana yapışık kuyruk, yazı daktilo gibi akar; duyguya göre biçim (fısıltı = kesik çizgi, bağırma = sivri kenar, Gölge = titrek mor).

### 6e. Sahne betiği (hepsini tutarlı ve hızlı üretmek için)
Her sahne bir **zaman çizelgesi** olarak yazılır: `t` anında kim ne yapar (`poz`, `yürü`, `ifade`, `söyle`), kamera ne yapar (`yaklaş`, `kaydır`, `sars`), ışık/efekt ne olur. Böylece 60'tan fazla sahne aynı kalitede, aynı motorla oynar; çeviri yalnız `söyle` satırlarını etkiler. (L18.2 prototipi bu betik biçimini de sınar.)

### 6f. Ses ve ritim (`SES_PLANI.md` ile uyumlu)
- Seslendirme yok; her karakterin kısa "konuşma tıkırtısı" (mavi yumuşak, turuncu parlak, Gölge fısıltı); duyguya göre perde değişir.
- Sahne müziği dünya temasından sade bir ara ezgi; doruk anlarda yükselir, kavgada susar.

### 6g. Kalite ölçütü (prototip ve her sahne için)
- Telefonda akıcı (hedef 60, en az 30 kare/sn), takılma yok; ilk kare hızlı.
- Her sahnede en az: bir kamera hareketi, iki farklı poz, bir yüz ifadesi değişimi, dünyaya özgü parçacık.
- Konuşmayan karakter hiçbir anda donuk değil.
- 7 karakter stilinin hepsinde ve 3 arena stilinde doğru görünüm.

## 7. Sahne kalıpları ve örnek
**Dünya girişi:** geniş plan → kahramanlar girer (dünyanın ilk kuralını gösteren bir hareketle) → karşılıklı replik (kural + duygu) → Gölge'nin izi → kamera çıkışa döner.
**Dünya sonu:** anı kalbi (imza hareket) → ilişki basamağı (beşlik, teşekkür, kavga, barışma…) → Gölge'nin değişen hâli → sonraki dünyaya bakış.

**Açılış sahnesi (1. bölümden önce, hikâyenin ilk karesi):** Kalp Haritası'nda şenlik akşamı; iki arkadaş fenerlerin altında. Gökte anı ışıkları. Turuncu: "Bu gece bütün anılar parlıyor!" Mavi haritasını açar: "Hepsini işaretledim." Mor bir duman süzülür, ışıklar söner ve labirentlere dağılır. Turuncu (hemen koşar): "Hadi, toplayalım!" Mavi: "Bekle, önce…" Turuncu çoktan koşmuştur; mavi iç çeker, gülümser, peşinden gider. Uzakta mor duman köşeden bakar. (Geniş plan → ikili plan → karanlığa dönüş, parçacık patlaması, kamera takibi.) → 1. bölüm.

**Örnek: 6. dünya sonu (kavga):** Anı kalbi iner; turuncu sevinçle koşar, ışığı çarpıp kalbi düşürür, kalp çatlar. Mavi (sesi titrer): "Bekle dedim. Hep bekle diyorum!" Turuncu: "Ben sadece yardım etmek istedim!" Sessizlik; ışık soğur. Beşlik için uzanan eller kaçar. İkisi sırt sırta, ayrı yönlere döner. Gölge köşede büyür, koyulaşır: "…hep böyle mi biter?"

## 8. Bölüm içi replikler (L18.3)
- **Tetikler:** ilk anahtar · bir kahraman uzun süre bekletildi · ikili uzun süre ayrı kaldı · geri al kullanıldı · son elmas · çıkışa yaklaşma · ilk kez yeni nesne.
- **Perdeye göre ton:** I. perde neşeli atışma · II. perde 6. dünyada kısa ve soğuk ("…Tamam.") · 7. dünyadan sonra sıcak ve şakacı · IV. perdede Gölge de katılır.
- **Kurallar:** en az 25 sn arayla; aynı replik bir oturumda tekrarlanmaz; çözüm söylenmez; online'da iki tarafta aynı (olay gönderilir, rastgele seçim değil).
- **Örnek ton:** `{L}`: "Bekliyorum… bekliyorum… tamam, bekliyorum!" · `{A}`: "Bir saniye, kafamda çiziyorum." · Gölge (5. bölümlerde, uzaktan): "…onlar hep birlikte."

## 9. Sahne sayısı ve uygulama sırası
- **Sahneler:** açılış + 20 dünya × (giriş + son) + köprü (101 başı) + sır (150) + final = **44 sahne**; bölüm 1–100'deki 5 farklı temalı dünya için dekor değişkeleri. Bugünkü 41 sahne yeniden yazılır (silinmez, yerine geçer).
- **Tetik:** her oyun biçiminde aynı: dünyanın ilk bölümü ilk kez açılırken giriş, 10. bölümü ilk kez bitince son sahne; 1. bölümden önce açılış, 200'den sonra final. "Görüldü" kaydı biçimden bağımsız (aynı oyuncu tek başına izlediği sahneyi online'da yeniden izlemek zorunda kalmaz; "Hikâye" listesinden istediğini yeniden izler).
1. **L18.1** bu belge → kullanıcı onayı.
2. **L18.2 prototip:** açılış sahnesi (en hareketli sahne, animasyon ölçütünü en iyi o sınar) + sahne betiği + yüz ifadeleri + poz kitaplığından 6–8 hareket → kullanıcı görür, "devam" derse 44 sahne (TR+EN).
3. **L18.3** bölüm içi replikler.
4. **L18.4** Gölge'nin bölümlerde görünmesi + doruk bölümler.
5. **L18.5** (isteğe bağlı) ortak küçük seçimler.

## 10. Bölüm sayfaları (v3): her bölüm bir çizgi roman sayfası

Kullanıcı kararı (13 Aralık): hikâye **ilk kaynak (Storyteller)** ve **üçüncü kaynak (Gorogoa)** gibi anlatılır; bölüm ilerleyişi **PocketGamer.biz** ilkeleriyle sürer. Özgünlük kuralı (0.1) bu oyunlar için de geçerli: yalnız anlatım tekniği örnek alınır; sahne, karakter, çizim, bulmaca kopyalanmaz.

### 10a. Örnek alınan teknik → bizdeki karşılığı
| Kaynak | Teknik | Labirent'te |
|---|---|---|
| Storyteller | Hikâye bölümlere (chapter) ayrılmış, her bölüm birkaç sayfa, her sayfa birkaç panel; sayfa bitince "tamam" hissi. | **Hikâye Kitabı:** 20 dünya = 20 bölüm, her oyun bölümü = 1 sayfa (200 sayfa). Sayfa 3 panel. Kitap ekranında sayfalar dolar. |
| Storyteller | Oyuncu panele parça koyarak hikâyeyi tamamlar. | Dünya başına 1 kez (5. sayfa, Gölge bölümü) **panel seçimi**: 2–3 resim karosundan birini panele sürükle; yanlışı yok, her seçim tatlı bir sonuç verir (cezasız). |
| Gorogoa | Söz yok; hikâye resim, hareket ve **panelden panele geçiş** ile anlatılır; bir panelin ayrıntısına yakınlaşınca o ayrıntı yeni sahne olur. | Sayfalar **yazısız**: balonlarda yalnız resim simgesi (harita, yıldız, kalp, soru, ünlem, nota, Gölge'nin anı ışığı). Okuma bilmeyen çocuk da anlar, 200 sayfada çeviri yükü yok. **İmza geçiş:** son panelde kamera mavinin haritasına (ya da anı ışığına) yakınlaşır, haritanın çizgileri labirentin duvarına dönüşür → bölüm başlar. Hikâyeden oyuna yükleme ekranı hissi olmadan geçilir. |
| PocketGamer.biz | Hızlı ve görünür ilerleme. | Sayfa ikiye bölünür: **2 panel bölümden önce, 3. panel (sonuç) bölüm bitince ödül olarak açılır.** Anı geri döner, anı albümüne eklenir, kitapta sayfa dolar, "Bölüm 3 · 4/10" ilerlemesi görünür. |
| PocketGamer.biz | Hata cezasız, yeniden deneme hemen. | Bölüm tekrarında, yanlışta, geri almada hikâye **tekrar gösterilmez**; hiçbir panel kaybı/ceza anlatmaz. |
| PocketGamer.biz | Sonraki bölüme başlamak zahmetsiz. | Bölüm öncesi paneller **en çok 6–8 sn**, kendiliğinden akar, dokununca hızlanır, ⏭ ile atlanır; bir kez görülen sayfa bir daha kendiliğinden açılmaz (kitaptan yeniden izlenir). Ödül panelinin üstünde doğrudan **Sonraki ▶**. Konuşmalı büyük sahneler (44 sahne, Bölüm 9) yalnız dünya başı ve sonunda (10 bölümde bir). Hikâye ayarı kapalıysa hiçbiri çıkmaz. |

### 10b. Her bölümün kancası: Gölge'nin aldığı küçük anı
- Her bölümde Gölge iki kahramandan **bir küçük anı** kapar (ör. turuncunun kahkahası, haritadaki bir yol, beşlik sesi, bir şarkının nakaratı, ilk kar tanesi). Anı, o bölümün labirent kalbinde bekler.
- **Panel 1:** kahramanlar o anıyı yaşıyor (dünyanın dekorunda, 1–2 sn'lik hareket). **Panel 2:** Gölge'nin gölgesi süzülür, anı ışığı kopar ve labirente kaçar; kahramanlar birbirine bakar (ünlem/soru balonu) → haritaya yakınlaşma → bölüm.
- **Panel 3 (ödül):** anı ışığı geri gelir, kahramanlar onu yeniden yaşar; çoğu sayfada Gölge'nin o anıya **tepkisi** (taklit eder, gülümser, utanıp kaçar). 200 anı **Anı Albümü**nde birikir (çocuklar biriktirmeyi sever; tek başına da arkadaşla da aynı albüm).
- Anılar dünyanın duygusuna bağlıdır (Bölüm 5 tablosu): 6. dünyada anılar soğuk ve kırık (kavga), 7. dünyada barışma anıları. Böylece 10 sayfa, dünyanın büyük sahnesine doğru yükselir.

### 10c. Dünya içindeki 10 sayfanın kalıbı
1 giriş (büyük sahne sonrası ilk sayfa, kuralı gösteren hareket) · 2–4 yükseliş (kural + atışma + anı) · **5 Gölge sayfası** (Bölüm 5'teki Gölge anı; panel seçimi burada) · 6–8 zorlaşma · 9 gerilim (doruğa bakış) · 10 doruk (sonra büyük dünya-sonu sahnesi). Her sayfanın verisi kısa: `{dunya, sayfa, ani:{ikon, ad TR/EN}, p1, p2, p3}`; her panel = sahne yönetmeninin (`sa_sahne.js`) birkaç saniyelik küçük betiği (dekor, kamera çerçevesi, oyuncu pozları, simge balonu, Gölge hareketi). Dekor ve eşyalar dünya başına ortak.

### 10d. Gölge'nin oyunculuğu (kullanıcı: "gölgenin hareketleri, animasyonları, replikleri gelişmeli")
- **Hareket dili:** uzar/kısalır, eriyip yere yayılır, kapı aralığından süzülür, 3–4 küçük gölgeye bölünüp yeniden birleşir, ışıktan kaçarken kenarları titrer; mutlu olunca hafifçe zıplar, kenarlarından küçük mor kıvılcım çıkar.
- **Yüz:** iki parlak göz + kaş gibi duman kıvrımı; meraklı (gözler büyür, başını yana eğer), yaramaz (göz kırpar), mahcup (gözler aşağı, küçülür), yalnız (gözler kısılır, rengi solar), sevinç (gözler yay olur).
- **Taklit şakası (her dünyada en az 2 sayfa):** kahramanların hareketini yarım saniye geç ve beceriksizce taklit eder (beşliği kendi kendine yapar, haritayı ters tutar, turuncu gibi zıplayıp düşer).
- **Replik:** sayfalarda yazı yok, Gölge balonu yalnız simge (yarım silik yıldız, soru, kırık kalp…). Büyük sahnelerde fısıltı ve **yankı**: son kelimeyi tekrarlar ("…birlikte… birlikte…"); IV. perdede yankı kaybolur, tam cümle kurar (yay: unutkan → hatırlayan).
- **Görsel yay** Bölüm 3'teki gibi (mor/titrek → koyu → gri → pembe → yıldız); her sayfa Gölge'yi o dünyanın renginde çizer.

### 10e. Uygulama
- **L18.2b prototip (hazır, 13 Aralık; canlıda `?prototip=sayfa1`, `sayfa2`, `kitap`):** 1. ve 2. bölüm sayfaları (anı kancası, yazısız simge balonlar, haritaya yakınlaşıp labirente geçiş, bölüm sonu ödül paneli, Hikâye Kitabı ekranında 2 sayfa, Gölge'nin yeni hareketleri) → kullanıcı onayı.
- Onaydan sonra: 1. dünyanın 10 sayfası → kullanıcı görür → kalan 190 sayfa dünya dünya (her dünya bir teslim, TR+EN anı adları) + 44 büyük sahne.
- Ölçüt: bölüm öncesi süre ≤ 8 sn; kare süresi p95 < 4 ms; telefon dikeyde paneller okunur; çocuk okumadan sayfayı anlatabilmeli (kullanıcı testi).

