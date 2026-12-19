# Hikâye kitabı — "İsimsiz Yıldız" (Faz L18.1, sürüm 5)

> **v5 (13 Aralık 2026 — kullanıcı yaratıcı yönü):** "Unutkan Gölge" ve fener fikri yerine çok daha güçlü, oyunun kendi yıldız (`★`) ve gökyüzü evrenine oturan yeni çekirdek:
> - **Çalınanlar = Anı Yıldızları:** Paylaşılan her güzel anı gökyüzünde parlayan bir **Anı Yıldızı** olur (Bulut'un haritasındaki takımyıldızlar). Mürekkep gökyüzünün **Yıldız Atlası**'nı çizer.
> - **Yeni karakter = `İsimsiz` (hayalet örtüsü giymiş Soluk Yıldız):** Dışarıdan bakınca mor-lacivert hayalet örtüsü giymiş yaramaz bir hayalet sanılır. Oysa örtünün altında **ışığı sönmüş, unutulan anılardan doğmuş minik ve çatlak bir yıldız** saklıdır (Scooby-Doo maske açılışı + Ters Yüz solan anılar hissi). Utandığı için örtü giyer; parlak bir Anı Yıldızı yuttuğunda **örtünün içinden bir anlığına altın yıldız silüeti parlar** (erken görsel ipucu!), sonra ödünç ışık yine söner.
> - **Büyük açılış (150. bölüm):** Örtü düşer; altından canavar değil, Mürekkep'in *"yamuk / yarım kalmış"* diye atlastan sildiği unutulmuş anıların soluk yıldızı çıkar.
> - **Final (200. bölüm):** Ödünç ışık değil, üçünün birlikte yaşadığı yeni anı onu kendi içinden yakar; Bulut'un haritasındaki boş köşeye yerleşir. *(Adı şimdilik `İsimsiz` / `Nameless`; ileride tek satırdan kalıcı ad verilebilir.)*
> **v4 (13 Aralık 2026, aynı gün):** kullanıcı sayfa biçimini beğendi ama şunları istedi: (1) **Türkçe ve İngilizce seslendirme şart**, karakterler konuşmalı (It Takes Two'daki gibi); (2) hikâye **daha karmaşık** olmalı, basite indirgenmemeli; (3) It Takes Two'daki konuşan rehber gibi **kahramanlarla konuşup onlara amaç veren** bir karakter; (4) karakterler **daha hareketli**. → Bölüm 11 (rehber Mürekkep, üç iplik, dünya görevleri, hareket kuralları) ve Bölüm 12 (seslendirme). Bölüm 10'daki "yazısız" ilkesi kalktı: sayfalar **konuşmalı** (balon = altyazı + ses); simge balonları yalnız sözsüz tepkiler için kalır. Gölge'nin sırrı (Bölüm 2) Mürekkep'le birleşti (11a).
> **v3 (13 Aralık 2026):** kullanıcı her bölüme özgü, çizgi roman okur gibi bir hikâye akışı istedi. Anlatım **Storyteller** (bölüm bölüm çizgi roman sayfaları) ve **Gorogoa** (yazısız, yalnız resim ve panel geçişleriyle anlatım) örnek alınarak, bölüm ilerleyişi **PocketGamer.biz** bulmaca ilkeleriyle (hızlı görünür ilerleme, cezasız hata, sonraki bölüme zahmetsiz başlama) kurulur: bkz. **Bölüm 10**. Bölüm 0–9 geçerli kalır (hikâye, karakterler, dünyalar, sahne dili); 10, her bölümün kendi sayfasını ekler.
> Önceki durum: **taslak v2, kullanıcı onaylandı** (12 Aralık 2026, Claude). v1'e kullanıcının iki düzeltmesi işlendi: (1) hikâye Sezon 1'in 1. bölümünden başlar; (2) **tek bir hikâye** vardır: tek başına (karakter değiştirerek) ya da arkadaşla oynansın, 1. bölümden 200. bölüme aynı hikâye akar. Kullanıcı ayrıca dört ana önerinin (karakterler, köprü, animasyon, dünyalar) "daha da iyi" hâle getirilmesini istedi: hepsi bu sürümde derinleştirildi.
> Bu belge hikâyenin, karakterlerin ve **sahne/animasyon dilinin** tek kaynağıdır. Kod: `src/sa_story.js` (metinler), `src/sa_sinema.js` (sahne motoru), `src/sa_tepki.js` (balonlar).

> **Uygulama durumu (15 Aralık 2026):** 1–200 bölüm sayfaları ve dünya anı kartları mevcut akışta çalışır. `src/sa_tepki.js`, kampanya sırasında ilk anahtar, 25 saniye ayrı kalma, tekrarlayan duvar çarpması, son elmas, kalbe yaklaşma ve gölge karşılaşmasında kısa olay replikleri gösterir. Dört perdeye ayrılmış replikler aynı perde/olay için bir kez gösterilir; hikâye kapalıysa çıkmaz, çevrimiçi oyunda ev sahibi olayı gönderir ve misafir aynı repliği görür. Her dünyanın 5. bölümü (5, 15, …, 195) keşfedilebilir, yolu değiştirmeyen bir gölge karşılaşması ve yıldız izi içerir. Seslendirme/TTS iptal edilmiştir; altyazı ve görsel anlatım geçerlidir. Ayrıntı ve kabul kapsamı `plan/FAZ_PLANI.md` L18.3–L18.4'tedir.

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
- **Uygulanan tetikler:** ilk anahtar · iki kahramanın 25 sn ayrı kalması · en az dört duvar çarpması · son elmas · kalbe yaklaşma · 5. bölümde gölgeyle karşılaşma. Uzun boşta kalma, geri alma ve yeni nesne tetikleri bu sürümde yoktur.
- **Perdeye göre ton:** I. perde meraklı ve sıcak · II. perde temkinli, ilişki gerilimini gözeten · III. perde anıların izini süren · IV. perde birlikte karar veren. Her perde için olay başına özgün kısa satır bulunur.
- **Kurallar:** konuşmalar arasında en az 25 sn; aynı perde/olay satırı tekrar gösterilmez; bulmaca çözümü söylenmez; hikâye ayarı kapalıysa replik ve gölge çıkmaz; çevrimiçi oyunda olay ev sahibinden gönderilir, rastgele seçilmez.
- **Uygulama:** `src/sa_tepki.js` ve `levels/dil_en.json`; erişilebilir konuşma balonları ve çevrimiçi alıcı doğrulaması `tests/tepkitest.py` ile sınanır.

## 9. Sahne sayısı ve uygulama sırası
- **Sahneler:** açılış + 20 dünya × (giriş + son) + köprü (101 başı) + sır (150) + final = **44 sahne**; bölüm 1–100'deki 5 farklı temalı dünya için dekor değişkeleri. Bugünkü 41 sahne yeniden yazılır (silinmez, yerine geçer).
- **Tetik:** her oyun biçiminde aynı: dünyanın ilk bölümü ilk kez açılırken giriş, 10. bölümü ilk kez bitince son sahne; 1. bölümden önce açılış, 200'den sonra final. "Görüldü" kaydı biçimden bağımsız (aynı oyuncu tek başına izlediği sahneyi online'da yeniden izlemek zorunda kalmaz; "Hikâye" listesinden istediğini yeniden izler).
1. **L18.1** bu belge → kullanıcı onayı.
2. **L18.2 prototip:** açılış sahnesi (en hareketli sahne, animasyon ölçütünü en iyi o sınar) + sahne betiği + yüz ifadeleri + poz kitaplığından 6–8 hareket → kullanıcı görür, "devam" derse 44 sahne (TR+EN).
3. **L18.3** bölüm içi replikler — tamamlandı; kapsam yukarıda.
4. **L18.4** Gölge'nin bölümlerde görünmesi + doruk bölümler — 5. bölüm karşılaşması eklendi; 10. bölüm sayfaları ve dünya sonu anı kartları `sa_sayfa.js`/`sa_ani.js` ile sürer.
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
- Ölçüt: bölüm öncesi süre ≤ 8 sn (L18.2c güncellemesi: konuşmalı sayfalarda dünyanın ilk görev sayfası ≤ 19 sn, diğerleri ≤ 16 sn; her an Atla ve dokunuşla satır atlama); kare süresi p95 < 4 ms; telefon dikeyde paneller okunur; çocuk okumadan sayfayı anlatabilmeli (kullanıcı testi).

## 11. v4: rehber karakter, daha karmaşık hikâye, daha hareketli karakterler

### 11a. Rehber: **Mürekkep** (özgün karakter)
- **Ne:** Hikâye Kitabı'nın hokkasında yaşayan, kitabın sayfalarını çizen küçük bir **mürekkep damlası**. Başında kalem ucundan bir şapka, kuyruğu küçük bir **silgi**. Konuşurken etrafa minik mürekkep damlaları sıçrar; heyecanlanınca harfleri havaya saçılır.
- **Özgünlük notu:** It Takes Two'daki rehber, ilişki öğütleri veren konuşan bir kitaptır. Mürekkep kitap değil, kitabın içindeki **çizerdir**; derdi ilişkiyi düzeltmek değil, sayfayı **kusursuz** bitirmektir. O oyundan yalnız teknik alınır: kahramanlarla konuşan, her dünyada onlara amaç veren, kendi yayı olan bir rehber. Görünüş, kişilik, replik ve sahneler bize aittir.
- **Kişilik:** titiz, telaşlı, liste sever, "temiz son" ister; çok hızlı konuşur, her şeyi yeniden çizmek ister. Komik yanı: kahramanlar sayfayı "bozunca" silgisiyle düzeltmeye çalışır, olmaz; kendi çizdiği oklar ters döner.
- **İstediği:** kitabı şenlikten önce kusursuz ve eksiksiz bitirmek. **Korkusu:** dağınıklık ve boş sayfa. **Zaafı:** "kitaba yakışmaz" bulduğu beceriksiz, küçük anları **siler**.
- **Sırrı (Gölge'nin sırrıyla birleşir, Bölüm 2'yi tamamlar):** iki kahramanın paylaşmayı unuttuğu küçük anlar (beklemedikleri, teşekkür etmedikleri, "sonra konuşuruz" dedikleri anlar) kitapta beceriksiz göründüğü için Mürekkep onları yıllarca silmiştir. **Silinen mürekkep yok olmamış, birikip Gölge olmuştur.** 150. bölümde sır açılınca sorumluluk üçünündür: kahramanlar o anları yaşayıp unutmuş, Mürekkep silmiştir.
- **Yayı:** kusursuzluk → kabul. I. perdede Gölge'ye "bir leke, sileriz" der. II. perdede kavga sayfasını silmek ister, kahramanlar sonunda izin vermez ("O sayfa da bizim"). III. perde sonunda itiraf eder. IV. perdede silgisini bırakır; finalde **kitabın son sayfasını boş bırakır ve kahramanlara verir** (iki oyuncu son sayfayı birlikte çizer → L18.5).
- **Hareket dili (çizgi roman dilinin oyunu):** damla gibi zıplar, **panel çerçevesinden taşar** ve kenara tutunarak sarkar, panelden panele atlar; kızınca kaynar ve fokurdar; utanınca yayılıp incelir; kalemiyle havada çizdiği şey sahnede gerçek olur (ok, köprü, soru işareti).
- **Sesi:** hızlı, tiz-orta, telaşlı; cümle sonunda kendini düzeltir ("…yani, şey, doğru söylemek gerekirse…"). Balonu mürekkep lekeli.
- **Oyunla bağı:** her dünyanın ilk sayfasında görev listesi açar (11b); 5. bölümlerde Gölge izine dair yorum yapar; bölüm içinde seyrek ipucu verir ama çözümü söylemez (L18.3); 10. bölümde görevi "tamam" diye işaretler; hikâye kitabı ekranının sunucusudur.

### 11b. Dünya görevleri: her dünyanın bir amacı, bir ikili sınavı ve bir dönemeci var
| # | Mürekkep'in görevi (amaç) | İkilinin sınavı | Dönemeç (gizem ipliği) |
|---|---|---|---|
| 1 | "Şenliğin 10 anısını bulun, 1. bölüm kapansın!" | İlk kez birlikte yol bulmak: biri harita, biri ışık. | Gölge'yi ilk kez görürler; Mürekkep "Bir leke, sileriz" der. Kahramanlar emin değil. |
| 2 | Anıları renklerine göre sıralamak (Mürekkep'in listesi). | Birbirinin yeteneğine güvenmek. | Gölge'nin gözleri mavi-turuncu parlar; Mürekkep görmezden gelir (ilk şüphe). |
| 3 | Köprü sayfasını tamamlamak. | **İlk beşlik.** Mürekkep "Beşlik planda yoktu!" der, sonra onu büyük çizer. | Mürekkep ilk kez plansız bir şeyi sever. |
| 4 | Sahnenin kayıp nakaratlarını toplamak. | İlk "teşekkür ederim". | Gölge'nin içinden ezgi; Mürekkep kendi kendine "Bu ezgiyi… ben mi silmiştim?" diye mırıldanır (yalnız oyuncu duyar: dramatik ironi). |
| 5 | Kayıp kedileri evlerine götürmek. | Kimseyi geride bırakmamak. | Kediler Gölge'ye sokulur; Mürekkep Gölge'yi silmeye çalışır, **silgi işlemez**. **I. perde sonu.** |
| 6 | Mürekkep acele ettirir: "Şenlik yaklaşıyor, hızlanın!" | Acele → **ilk kavga**. | Mürekkep kavga sayfasını silmek ister; kırgın ikili "Sil!" der; sayfa silinir, **Gölge büyür** (oyuncu silinen mürekkebin Gölge'ye aktığını görür). |
| 7 | Görev yok: kitap karardı, Mürekkep ne yapacağını bilmez. | Karanlıkta birbirini bulmak, özür, barışma. | Barışınca silinen kavga sayfası geri çizilir: "O sayfa da bizim." Gölge küçülür. |
| 8 | Işığı paylaştırmak. | Ayrı yollar, aynı yer. | Mürekkep liste yerine ilk kez sorar: "Siz ne istersiniz?" |
| 9 | Fırtınada dağılan sayfaları toplamak. | Birbirine "sana güveniyorum". | Gölge sayfa toplamaya yardım eder; Mürekkep teşekkür etmekte zorlanır. |
| 10 | 1. cildi (100 sayfa) kapatmak. | Kabul. | Gölge'ye bir anı parçası verilir; kitabın kenarında Mürekkep'in çizdiği minik bir Gölge görülür. Kitabın arkasında kilitli 2. cilt; Mürekkep'in silgisi titrer. **II. perde sonu.** |
| 11 | Kitabın baskı çarkını onarmak. | Sabır (geri al). | Mürekkep: "Geri almak, silmekten farklı mı?" |
| 12 | Aynalardaki eksik yansımaları çizmek. | Kendini görmek. | Gölge'nin yansıması yok; aynada Mürekkep'in silgisi görünür (ipucu). |
| 13 | Donmuş sayfaları çözmek. | Kavgayı açıkça konuşmak (olgunlaşma). | Bir sayfada silgi izi; Mürekkep titrer. |
| 14 | Kaybolan Gölge'yi bulmak. | Güven. | Mavi, Mürekkep'in sakladığı "silinecekler" listesini bulur (iki planlı karakterin çatışması). |
| 15 | Saatleri durdurmak. | Unutmak/hatırlamak. | **Sır:** saatlerde silinmiş anlar oynar; Mürekkep itiraf eder: "Onları ben sildim. Kusursuz olsun istedim." Kahramanlar: "Biz de onu yalnız bıraktık." **III. perde sonu.** |
| 16 | Görevi ilk kez kahramanlar koyar: Gölge'ye ait olacağı bir yer bulmak. | Ait olmak. | Mürekkep silgisini ilk kez bırakır. |
| 17 | Rüzgârda kitabı tutmak. | Destek olmak. | Mürekkep savrulur; **Gölge onu yakalar** (ilk kez Gölge kurtarır). |
| 18 | Plansız, "dağınık" bir bahçe yaratmak. | Birlikte yaratmak. | Mürekkep dağınıklığın güzel olabileceğini öğrenir; Gölge'nin dokunduğu yerde çiçek açar. |
| 19 | Gölge için yıldız haritası çizmek. | Umut. | Mürekkep son sayfayı boş bırakmaya karar verir. |
| 20 | Kalbin Sarayı: anıları geri vermek. | Kendi anın. | Anılar geri verilir ama asıl hediye yeni anıdır: **üçlük**; Gölge yıldız olur, Mavi'nin haritasındaki 1. dünyadan beri boş köşeye yerleşir. Mürekkep son sayfayı oyunculara bırakır. **Final.** |

### 11c. Hikâyeyi karmaşıklaştıran katmanlar
- **Üç iplik:** A = anılar ve görev (dış amaç), B = ikili ilişki (iç yolculuk), C = gizem (Gölge + Mürekkep'in sırrı). Her sayfa en az bir ipliği, her dünya üçünü de ilerletir.
- **Dramatik ironi:** oyuncu, kahramanlardan önce görür. Bazı sayfaların köşesindeki minik panelde Mürekkep bir şeyi siler ve damla Gölge'ye doğru akar; kahramanlar görmez.
- **Uzun bağlar (ekme → hasat):** kediler (5 → 16'da geri gelir) · rock nakaratları (4'te toplanır → 19'da tam şarkı, Gölge de söyler) · Mavi'nin haritasındaki boş köşe (1 → 20) · Turuncu'nun ışığı (6'da söner → 7'de yanar → 20'de Gölge'ye bir parça verir) · Mürekkep'in listesi (her dünyada değişir, 16'da kahramanlar yazar).
- **Karakter yayları birbirine çarpar:** Mavi ↔ Mürekkep (iki planlı: önce dost, 14'te çatışma, 18'de birlikte plansızlık) · Turuncu ↔ Gölge (ikisi de "geride kalmaktan" korkar; 17'de el uzatan Turuncu).
- **Mizah her sayfada:** tekrar eden şakalar (Mavi'nin "kafamda çiziyorum", Turuncu'nun "üç… iki… bir… dört…", Mürekkep'in ters dönen okları, Gölge'nin gecikmeli taklitleri). Hüzünlü sayfadan sonra mutlaka hafif bir sayfa.

### 11d. Hareket kuralları (kullanıcı: "karakterler daha hareketli")
- Her panelde en az bir **yer değiştirme** (yürü, koş, zıpla, sürün, uç) ya da **panel içi kamera hareketi** (kaydırma, yakınlaşma); duran panel yok.
- Konuşan karakter konuşurken hareket eder (el kol, ağırlık aktarma, bakış); dinleyen tepki verir (baş sallama, kaş, irkilme).
- Kovalamaca ve koşu panellerinde hız çizgileri ve toz; düşme ve çarpmada ezilip uzama.
- Mürekkep panel çerçevesinden taşar; Gölge panelden panele "sızar" (çerçevenin altından geçer).
- Poz kitaplığına eklenecekler: `yuru`, `kos`, `zipla`, `isaret`, `elsalla`, `kafakasi`, `omuzsilk`, `sarilma`, `dusun`, `gul`.

## 12. Seslendirme (Türkçe + İngilizce zorunlu; kullanıcı şartı 13 Aralık) — İPTAL, yerine Bölüm 13
- **Replik kimliği:** her replik `s<sayfa>_<panel>_<sıra>` (sayfalar) ya da `<sahne>_<sıra>` (büyük sahneler) kimliğini, TR + EN metnini, konuşanı ve tonunu (fısıltı, bağırma, gülerek, telaşlı) taşır. Metinler `dil_en.json`'da, kimlikler betikte.
- **Çalma sırası:** (1) varsa ses dosyası `ses/<dil>/<kimlik>.ogg` (önceden üretilmiş ya da kaydedilmiş) → (2) yoksa balon ve konuşma tıkırtısı. Cihazın konuşma sentezi (Web Speech API) yalnız geliştirici denemesi için `?cihazsesi=1` ile açılır: **kullanıcı 13 Aralık 2026'da dinledi ve "Seslendirme berbat" dedi**, varsayılan kapalı. **Balon (altyazı) her zaman görünür.**
- **Karakter ses profilleri:** Turuncu: hızlı, yüksek perde, enerjik · Mavi: sakin, orta perde, yumuşak · Gölge: fısıltı, alçak, yankılı (IV. perdede netleşir) · Mürekkep: çok hızlı, tiz, telaşlı.
- **Senkron:** ağız hareketi sesin sürdüğü sürece; balon yazımı sesin uzunluğuna göre; panel sesi bitmeden sonraki panele geçmez (dokunuş sesi keser ve geçer); konuşma sırasında müzik kısılır.
- **Ayarlar:** "Seslendirme" açık/kapalı + ses düzeyi; seslendirme dili oyun diliyle aynı.
- **Ses kaynağı seçenekleri (karar kullanıcıda, altyapı hepsine hazır):**
  | Seçenek | Kalite | Lisans / maliyet | Durum |
  |---|---|---|---|
  | a) Cihaz sentezi (Web Speech) | Cihaza göre değişir, robotik olabilir; bazı Android tarayıcılarında yok, iOS en iyi sesleri vermez | Ücretsiz, dosya yok | **Reddedildi (13 Aralık, kullanıcı: "berbat")**; yalnız `?cihazsesi=1` geliştirici denemesi |
  | b) Açık kaynak yapay zekâ ile önceden üretilmiş dosyalar | İyi | Ticari kullanıma uygun Türkçe model az: Piper `tr_TR-dfki` CC BY-NC-SA (ticari değil, kullanılamaz), Coqui XTTS-v2 ve F5-TTS-Turkish ticari değil; adaylar Pocket TTS Turkish (CC BY 4.0, atıf), EMA Lightning / FreyaTTS-small (Apache-2.0 bildiriliyor, doğrulanmalı); İngilizce Kokoro (Apache-2.0) | Lisans doğrulanıp `KUTUPHANELER.md`'ye yazılmadan kullanılmaz |
  | c) Ücretli bulut seslendirme | Çok iyi | Ticari lisans ücretli plana bağlı; hesap ve ücret kullanıcıda | Kullanıcı kararı |
  | d) Gerçek seslendirme sanatçıları | En iyi (It Takes Two'daki gibi) | Ücret, sözleşme, kayıt; gerçek kişi sesi için yazılı izin şart (gizlilik kuralı) | Kullanıcı kararı |
- **Boyut:** yaklaşık 200 sayfa × 6 replik + 44 sahne × 8 ≈ 1.550 replik × 2 dil; Opus ile replik başına 10–20 KB → 30–60 MB. Tek HTML'ye gömülmez: dünya başına paket, isteğe bağlı indirme, service worker önbelleği; mobil paketlerde ilk dünya gömülü.

**Eski karar notu (13 Aralık 2026, geçersiz):** ElevenLabs ve gerçek sanatçı seçenekleri araştırılmıştı; bunlar uygulanmadı. Kullanıcı seslendirmeyi iptal edip altyazı ve görsel hikâye anlatımını seçti. `src/sa_seslendirme.js`, üretim aracı ve ses dosyaları kaldırıldı; ses sentezi veya seslendirme hesabı kullanılmıyor. Geçerli karar ve uygulama: Bölüm 13.


## 13. Altyazı, hikâye müziği, canlı karakterler, atölye uyumu (L18.2d · 13 Aralık 2026)

> Kullanıcı: "Ses olayından vazgeçtim, bunun yerine altyazı geçsin; arkada o olaya, yazıya uygun melodide müzikleri çok iyi ayarlayalım; altyazıları araştır, Nintendo vs. nasıl yapıyorsa öyle yapalım … Karakter Atölyesi'nde kişi farklı bir karakter tasarlarsa mecburen öyle hikâyede yer almalı … aşırı süper ultra mega arcade oyun hissi … yapay zekâ ürünü gibi hissettiren şeyler olmamalı … kaynaklı belirt."

**Karar:** seslendirme tamamen kaldırıldı (Bölüm 12 iptal; `src/sa_seslendirme.js`, `tools/ses_uret.py`, `ses/` silindi, geçmişte `dc9d9f7`). Yerine Nintendo tarzı yazılarak beliren altyazı + konuşma sesi (blip) + olaya bağlı müzik geldi. Kod: `src/sa_diyalog.js` (altyazı motoru), `src/sa_sayfa.js` (sayfalar), `src/sa_music.js` (temalar), `src/sa_sahne.js` (açılış).

### 13.1 Altyazı kuralları (kaynaklı)
| Kural | Uygulama | Kaynak |
|---|---|---|
| Konuşan her zaman belli | Balonun üstünde karakterin **kendi renginde** ad etiketi; ad oyuncunun verdiği ad (`NM`), renk atölyedeki saç/kıyafet renginden (`dyRenk`) | Xbox Accessibility Guidelines **XAG 104** (konuşanı belirt) — learn.microsoft.com/gaming/accessibility/guidelines |
| Yazı büyütülebilir | `Aa` düğmesi %100 → %150 → %200 (`store.yaziBoy`) | XAG 104 (altyazıyı %200'e kadar büyütme) |
| Harf harf yazma, ayarlanır hız | Yavaş 58 / Orta 40 / Hızlı 24 ms/harf (`store.yaziHiz`, `✎` düğmesi) | abratabia.com diyalog arayüzü notları (30–50 ms/harf); EarthBound "Text Speed" seçeneği (yavaş/orta/hızlı) |
| Dokun = önce tamamla, sonra ilerle | Yazarken dokunuş satırı tamamlar; tamamsa sonraki satıra geçer | abratabia.com (tamamla-sonra-ilerle) |
| Okuma süresi kadar bekle | Satır bitince en az max(0,9 sn, harf ÷ okuma hızı) panel durur; ▼ işareti zıplar | abratabia.com; okuma hızı 9/12/16 harf/sn |
| Noktalamada duraklama | `, ; :` kısa, `. ! ? …` uzun durak (`dyParca`) | heyheythere "Dialogue Blips" devlog |
| Kutu ekranın küçük bölümü | Balon genişliği ≤ 14 em, karakterin başının üstünde; uzun stiller için yükseklik stile göre (`boyK`) | abratabia.com (kutu ≤ ekranın %30–35'i) |
| Ekran okuyucu | Gizli `#sayfaSr` canlı bölgesine "Ad: metin" | XAG 104 / WCAG |

### 13.2 Konuşma sesi (blip) — "konuşuyor gibi ama yapay ses değil"
- Her karakterin kendi dalga biçimi ve perde aralığı (`DY_SES`): Güneş parlak üçgen, Bulut yumuşak sinüs, Mürekkep hızlı kare, Gölge alçak ve yavaş, Yankı fısıltı.
- Yalnız **ünlülerde** ses; boşluk ve noktalama sessiz. **Aynı kelime her seferinde aynı perde** (kelime + hece karması, FNV) → konuşma "dil gibi" tutarlı duyulur, rastgele bip gibi değil. Kaynak: heyheythere "Dialogue Blips" (aynı kelime aynı perde, boşlukları atla, noktalamada dur).
- Atla/sarma ile geçilen satır sessiz.

### 13.3 Metin efektleri (işaretleme)
`*vurgu*` karakter renginde ve hafif zıplar · `~dalga~` dalgalanır · `^titre^` titrer; yeni beliren harf küçük bir sıçrama yapar. Fısıltı/Yankı: kesik çizgili balon, ince yazı.

### 13.4 Hikâye müziği (olaya bağlı)
- Yöntem: **yatay yeniden sıralama** (panel/olay değişince tema geçer) + **dikey katman** (karakterin ilk sözünde kısa motifi müziğin üstünde çalar). Kaynak: GDC 2021 "Sackboy: A Big Adventure" müzik konuşması (yatay + dikey karma), gamedeveloper.com özeti.
- Temalar (`MUS_THEMES`, ZzFXM ile kodla üretilir, telifsiz): `hk_senlik` şenlik (104 bpm, miksolidyen, flüt) · `hk_gorev` görev/kararlılık (116, majör) · `hk_gizem` gizem (74, minör, çan) · `hk_yanki` yankı/mağara (84, lidyen) · `hk_zafer` zafer (122, majör, çip).
- Panel başına `muzik`, panel içinde olay (`tur:"muzik"`) ile anlık geçiş: ör. sayfa 1'de Gölge belirince `hk_gizem`, görev verilince `hk_gorev`.
- Motifler (`SAYFA_MOTIF`): Mürekkep yükselen kıvrak 4 nota, Gölge inen yumuşak 3 nota, Güneş/Bulut iki notalık imza.
- Sayfa açıkken oyun müziği bekler; kapanınca yumuşak söner.

### 13.5 Canlı karakterler
- Dinleyen konuşana döner ve yeni sözde başını sallar (`nod`); konuşan konuşma pozunda, ağız hareketli.
- Arcade "juice" ilkeleri (sonraki sayfalarda da kural): hazırlık → hareket → ezilme/uzama, büyük olayda 60–120 ms durma (hit-stop), sarsıntı karesi (trauma²). Kaynaklar: Jonasson & Purho "Juice it or lose it" (GDC Europe 2012); gamedeveloper.com "Squeezing more juice out of your game design"; dev.to Godot kamera sarsıntısı (trauma²).
- Çizgi roman ses yazıları (Bangers yazı tipi): ŞAK! (çak), ŞAP! (sıçrama), PIRIL! (parıltı), HAP! (yutma), hi hi (kıkırdama); İngilizceleri sözlükte.

### 13.6 Karakter Atölyesi uyumu (zorunlu)
- Sayfalar ve açılış kahramanları `hdDrawHero(hdHeroLook(type))` ile çizer: önce atölye **tarifi**, yoksa **çizilmiş ızgara**, yoksa panel renkleri; stil `store.look.char` (7 stil: v3, v2, v1, piksel, gercekci, blok, oyuncak).
- Balon ad rengi atölye renginden, ad oyuncunun verdiği addan.
- Uzun stillerde (Uzun Figür, Oyuncak, Küp) balon başın üstüne çıkar (`boyK`).
- Test: `tests/sayfatest.py` bölüm 4 — 7 stil × değiştirilmiş saç/kıyafet/saç modeli; her biri hatasız ve dolu kare.

### 13.7 Yazı tipleri (gömülü, çevrimdışı, OFL)
- **Baloo 2** (EkType, SIL OFL 1.1) 800 + 600 → balon, başlık, düğmeler. **Bangers** (Vernon Adams, SIL OFL 1.1) → ses yazıları. Kaynak: github.com/google/fonts.
- Latin + Türkçe harfler + noktalama alt kümesi, woff2, `tools/build.py` base64 gömer (`KL Baloo`, `KL Bangers`); lisans metinleri `src/vendor/fontlar/*_ofl.txt`, lisans yorumu çıktıda korunur.
- Denenip elenen: Chewy (indirme bozuk), Fredoka ve Lilita One (Türkçe harf eksik).

### 13.8 "Yapay zekâ ürünü gibi durmasın" ilkeleri
1. Sistem yazı tipi yok; karakterli, elle çizilmiş hisli yazı tipi.
2. Kusursuz geometri yok: balon kenarı tohumlu **titrek el çizgisi** (`dyKenar`), ad etiketi hafif eğik, yarım ton (halftone) baskı gölgesi.
3. Sentetik insan sesi yok; oyunlara özgü blip dili.
4. Her karakterin kendi rengi, sesi, motifi, hareket dili; ezber kalıp değil.
5. Müzik kodla bestelenir ve olaya göre değişir; hazır stok müzik yok.

### 13.9 Görsel anlatım cilası (L18.2e)
Seslendirme olmadan sahnenin bütün duygusu ve ritmi görsel dilden okunur:
1. **Duygu simgeleri (manga/çizgi roman işaretleri):** Karakterin ifadesi değişince başının üstünde zıplayarak beliren elle çizilmiş simgeler (`dyDuyguCiz`) — `saskin` → `!`, `merak` → `?`, `telas` → ter damlası, `kizgin` → öfke damarı, `sevinc` → parıltı, `yaramaz` → nota, `uzgun`/`mahcup`/`utangac` → üç nokta.
2. **Odak çizgileri + vuruş duraklaması (hit-stop) + sarsıntı:** Büyük olaylarda (`sicra`, `yut`, `parilti`, `cak`) 60–90 ms zaman duraklaması (`SAYFA.durak`), merkezden dışa ışınsal odak çizgileri (`dyOdakCiz`) ve `trauma²` kamera sarsıntısı. Hareket azaltmada duraklama ve sarsıntı kapalı.
3. **İniş tozu ve ezilme:** Koşup duran, zıplayıp inen kahramanlarda ve düşen/zıplayan Mürekkep'te ayak altında toz bulutu + kısa fren/iniş ezilmesi.
4. **Atmosfer:** Panel içine sıcak ışık huzmeleri, ışıkta süzülen deterministik toz zerreleri ve kenar gölgesi (vinyet) ile derinlik.
5. **Dikenli bağırma balonu:** `ton: "telas"` konuşmalarında `dyKenar(..., diken)` ile patlama/bağırma kenarı ve buna uyumlu yarım ton gölge.

## 14. Diyalog ve anlatı kalite standardı (her yaş için derinlik)
Kullanıcı geri bildirimi (13 Aralık): *"Küçük büyük yetişkin fark etmeksizin içine çekmeli, meraklandırmalı ve heyecanlandırmalı."*
1. **Çift katmanlı anlatım:** Çocuklar fiziksel komedi, Mürekkep'in telaşı ve Gölge'nin yaramaz taklitlerine güler; yetişkinler alt metindeki gizemi (Mürekkep neyi saklıyor, Gölge neden başkalarının sıcak sözlerini çalıyor?) ve iki kahramanın arasındaki ince dostluğu hisseder.
2. **Düz görev metni yasak:** "On anı kayboldu, hepsini bulun" gibi kuru yönlendirme yerine her satır karakterin **kişiliğini, zaafını veya gizemini** taşır (Mürekkep'in kusursuzluk takıntısı ve silgi refleksi, Bulut'un kuru esprisi ve tedbiri, Güneş'in kıvılcımlı sabırsızlığı, Gölge'nin yarım ama dokunaklı fısıltıları).
3. **Soru bırak, hemen açıklama:** Her sayfa (özellikle 3. ödül paneli) küçük bir gizem kancasıyla kapanır — oyuncu bir sonraki sayfada ne olacağını merak eder.
4. **Görsel ritimle bütünleşik metin:** Sayfa repliklerinde `sa_diyalog.js` metin efektleri (`*vurgu*`, `~dalga~`, `^titreme^`) dozunda kullanılarak ton, gerilim ve fısıltı görsel olarak hissedilir; sabit kahraman adı geçmez (oyuncunun verdiği adlara uyumlu).
5. **Doğal İngilizce:** `dil_en.json` çevirileri kelime kelime değil, aynı mizah ve gizem tonunu koruyan doğal İngilizce deyimlerle yazılır.
