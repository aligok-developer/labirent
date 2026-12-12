# Ses ve Müzik Planı (v1 · Aralık 2026)

## 1. Bugünkü durum
- Oyundaki bütün efektler kodla üretiliyor: Web Audio osilatörleri (`tone`, `noise`), dosya yok. Efekt ve müzik için ayrı ses kanalları (`sfxBus`, `musicBus`) zaten var.
- Müzik, dünya başına ölçek değiştiren 16 adımlık basit bir arpej. Tekdüze ve kısa sürede bıktırıyor.
- Tek ses dosyası kişisel sürümdeki şarkı dosyası. **Karar:** Yalnız kişisel sürümde kalacak. Herkese açık projede ve mağaza sürümlerinde olmayacak.

## 2. Nereden elde edeceğiz? (araştırma)
| Kaynak | Ne verir | Lisans | Artı | Eksi |
|---|---|---|---|---|
| **ZzFX** (Frank Force) | Kodla üretilen efektler. Tarayıcıdaki Sound Designer'da tasarlanıp tek satırlık parametre dizisi olarak koda konur | MIT | Dosya yok, 1 KB'tan küçük. Tek dosyalı web sürümünü bozmaz; web, mobil ve exe'de birebir aynı | Gerçek kayıt (foley) sesi değil, "retro" karakterde |
| **ZzFXM** (Keith Clark) | ZzFX tabanlı küçük müzik çalıcı + tracker | MIT | Müzik de dosyasız, çok küçük | Besteyi bizim yapmamız gerekir |
| **Kenney ses paketleri** (Interface Sounds 100, UI Audio 50, RPG Audio 50, Impact, Digital…) | Hazır kayıtlı efektler: tık, kutu, ayak sesi, metal, kapı | CC0 (kamu malı, ticari serbest, atıf gerekmez) | Kaliteli, hemen kullanılır | Dosya boyutu; başka oyunlarda da duyulur |
| **OpenGameArt CC0 müzik** (ör. Juhani Junkala "Chiptune Adventures", MatiasVME "Chiptune Loops") | Hazır döngü müzikler | CC0 (her parçanın sayfası tek tek kontrol edilir) | Ücretsiz, hızlı | Kimliği bize ait değil; başka oyunlarda da çalıyor |
| **BeepBox / JummBox** | Tarayıcıda çalışan ücretsiz besteleme aracı, WAV dışa aktarımı | Yaptığımız beste bizim | Özgün tema, kimlik | Zaman ister |
| **Suno (yapay zekâ müzik)** | Hızlı tam şarkı | Yalnız ücretli planda (Pro/Premier) ve Suno'dan resmi indirilen parçalarda ticari kullanım. Ücretsiz planda yapılanlar sonradan ticariye dönmüyor | Hızlı | Aylık ücret, indirme kotası, telif tescili belirsiz, şartlar sık değişiyor. Ana tema için önerilmez |
| **Serbest besteci** (itch.io, Fiverr) | Profesyonel özgün müzik | Sözleşmeyle bize devredilir | En iyi kalite | Ücretli. Yayın aşamasına (Faz 9) ertelenir |

## 3. Karar önerisi
1. **Efektler:** ZzFX ana yöntem. Tek dosya mimarisi korunur, ek dosya gerekmez. UI tıkları ve birkaç foley sesi için Kenney CC0 yedek olarak tutulur. Exe ve mobilde dosya olarak eklenebilir.
2. **Müzik:** Kendi bestemiz. Önce BeepBox ile, gerekirse ZzFXM ile koda çevrilir.
   - **"İki Ses" imzası:** Görsel yöndeki "iki ışık" fikrinin müzikteki karşılığı. Mavi kahramanın bir melodi katmanı, turuncu kahramanın bir bas/ritim katmanı olur. Kahramanlar birbirine yaklaştıkça iki katman birleşir ve tam akor (pembe an) duyulur. Kalbe ulaşınca ana tema tamamlanır.
   - **Dünya başına varyasyon:** Aynı ana tema, her dünyada farklı çalgı ve tempoyla çalar (bahçe = yumuşak, istasyon = mekanik ritim, saray = görkemli).
3. **Hazır CC0 müzik** yalnız geçici yer tutucu olarak kullanılır; yayından önce özgün müzikle değiştirilir.
4. **Yapay zekâ müziği** kullanılmaz. Kullanılırsa yalnız ücretli planda üretilen ve indirme kaydı saklanan parçalar olur.

## 4. Ses listesi (ilk sürüm, ~40 efekt)
- **Hareket:** adım (zemin türüne göre: toprak, taş, su, buz, yaprak), kayma, buzda kayış, düşme, iniş.
- **Etkileşim:** kutu itme, demir kutu, kapı açılma/kapanma, düğme, kol, mıknatıs çekişi, portal, ışınlanma.
- **Dünya:** rüzgâr (fan), taşıma bandı, diken yanması, tohum filizlenmesi, su sıçraması, köprü, ateş, buz kırılması.
- **Ödül:** elmas, kalp, anahtar, sandık, yıldız, bölüm bitişi (kısa jingle), dünya bitişi (uzun jingle).
- **Arayüz:** tıklama, üzerine gelme, menü açılma/kapanma, hata, geri alma, ipucu.
- **Online / iki oyuncu:** "ping/işaret" sesi (Portal 2'deki işaretleme gibi), ortak başarı sesi.

## 5. Teknik kurallar
- Ses ayarları: müzik ve efekt için ayrı kaydırıcı, tamamen kapatma, kayıtta saklama.
- Mobil: ses ilk dokunuşta açılır (bugün de böyle). Efektler önceden üretilip önbellekte tutulur, gecikme olmaz.
- Biçim: dosya gerekiyorsa OGG + M4A (iOS uyumluluğu için). Tek dosyalı web sürümünde prosedürel ses.
- Erişilebilirlik: önemli sesli olayların görsel karşılığı da olur (ör. titreşim çizgisi, ikon).

## 6. Lisans takibi
- `docs/SES_LISANSLARI.md`: her dış dosya için kaynak bağlantısı, yazar, lisans, indirme tarihi. Kenney paketlerinin `license.txt` dosyası saklanır.
- Herkese açık depoya yalnız lisansı belgelenmiş dosya girer. kişisel sürümdeki şarkı dosyası ve kişisel içerik `.gitignore` ile dışarıda kalır.

## 7. İş sırası (Faz 7)
1. ZzFX'i ekle, mevcut `tone`/`noise` efektlerini ZzFX karşılıklarıyla değiştir. Eski sistem yedek kalsın.
2. Ses listesindeki efektleri tasarla, ses ayarlarını ekle.
3. Ana temayı ve "İki Ses" katman sistemini yaz, sonra dünya varyasyonlarını.
4. Test: masaüstü ve mobilde gecikme ölçümü, ses kapalıyken hiçbir hata olmaması.

## 8. Seslendirme (karakter konuşmaları, TR + EN) — 13 Aralık 2026
- Kullanıcı şartı: karakterler Türkçe ve İngilizce **seslendirilmiş** konuşur (L18.2c). Ayrıntılı tasarım: `HIKAYE_PLANI.md` Bölüm 12.
- Kod: `src/sa_seslendirme.js` (replik kimliği → ses dosyası, yoksa cihaz sentezi, yoksa tıkırtı; karakter ses profilleri; konuşma sırasında müzik kısma; ağız hareketi).
- Ses dosyası yolu: `ses/<dil>/<kimlik>.ogg` (henüz dosya yok; kaynak kararı kullanıcıda: cihaz sentezi / açık kaynak yapay zekâ / ücretli bulut / gerçek sanatçı).
- Lisans: her ses dosyası kaynağı ve lisansı `KUTUPHANELER.md`'ye ve bu bölüme yazılır; ticari kullanıma kapalı modellerle (ör. Piper `tr_TR-dfki`, Coqui XTTS-v2, F5-TTS-Turkish) üretilmiş ses kullanılmaz.

