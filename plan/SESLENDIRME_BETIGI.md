# Seslendirme betiği (L18.2c) — İPTAL (L18.2d)

> **ARŞİV — UYGULAMA ADIMLARI GEÇERSİZ.** 13 Aralık 2026'da seslendirme/TTS iptal edildi. Aşağıdaki sağlayıcı, oyuncu seçimi ve üretim notları yalnız tarihsel kayıttır; anahtar, hesap, ses dosyası veya üretim aracı hazırlamayın/kullanmayın. Güncel karar altyazı ve görsel anlatımdır: `plan/HIKAYE_PLANI.md` Bölüm 13 ve `plan/SES_PLANI.md` Bölüm 8. Bu dosyadaki replik tablosu da eski taslaktır; güncel oyun metinleri `src/sa_sayfa.js` ve `levels/dil_en.json` içindedir.

> Kullanıcı kararı (13 Aralık 2026): **"En iyi sese ihtiyacımız var, en iyisi hangisiyse onunla devam et."**
> Cihaz sentezi reddedildi ("Seslendirme berbat"). Yol:
> 1. **Şimdi:** ElevenLabs (araştırmada Türkçe + İngilizce, duygu ve karakter sesi kalitesinde en güçlü bulut seçeneği; `eleven_v3` modeli fısıltı/telaş gibi ses etiketlerini anlar). Ticari kullanım için **ücretli plan** gerekir. Hesap ve anahtar kullanıcıda.
> 2. **Son hâl (en iyisi):** gerçek seslendirme sanatçıları; bu betik onlar için de oyuncu seçimi ve kayıt listesidir. Yazılı izin şart (gizlilik); sanatçı adı oyunda yalnız izinle "Emeği geçenler"de.
>
> İki yolda da dosya adı aynı: `ses/<dil>/<kimlik>.mp3` (`tr`, `en`). `tools/build.py` dosyaları yayına kopyalar ve oyuna bildirir; dosyası olan replik seslendirilir, olmayan balon + yazı tıkırtısıyla kalır.

## 1. Nasıl üretilir (ElevenLabs)

1. Kullanıcı ElevenLabs'te **ücretli** (ticari izinli) hesap açar, bir API anahtarı oluşturur.
2. Anahtar depoya **girmez**: ortam değişkeni `ELEVENLABS_API_KEY` ya da depo dışındaki `~/.labirent/elevenlabs_anahtar.txt`.
3. Ses seçimi: `python tools/ses_uret.py aday <karakter> tr` (kitaplıkta adaylar) → kimlikler `ses/sesler.json` içine (`tr`, `en`).
4. Deneme: `python tools/ses_uret.py uret --id s1_1_1` → dinle → beğenilmezse ses ya da `ayar` değişir, `--yeniden`.
5. Hepsi: `python tools/ses_uret.py uret` → `python tools/build.py` ve `python tools/build.py docs` → test → yayın.
6. Replik eklenince: `python tools/ses_uret.py liste` (eksik çeviri ve dosya) ve `python tools/ses_uret.py betik` (bu tabloyu yeniler).

## 1a. Sağlayıcı değişti: Cartesia (13 Aralık 2026)

Kullanıcı ElevenLabs yerine **Cartesia** hesabı açıp anahtarını verdi (anahtar depo dışında `~/.labirent/cartesia_anahtar.txt`, ortam değişkeni `CARTESIA_API_KEY`). Cartesia Sonic 3.6: Türkçe (`tr`) ve İngilizce var; **ücretsiz plan yalnız deneme/kişisel kullanım**, ticari lisans en ucuz **Pro planda (~5 $/ay, 100.000 karakter)** — ElevenLabs Starter'dan ucuz ve daha çok karakter. Hazır Türkçe sesler (Leyla, Elif, Taylan, Kerem) yetişkin; çocuk sesi yok, model her sesi Türkçe konuşturabiliyor. Duygu etiketleri yalnız İngilizcede; Türkçede duygu metinden çıkarılır, fısıltı = kısık + yavaş, gülme = `[laughter]`. Araç: `python tools/ses_uret.py deneme <klasör> <id,…> <ses_kimliği:ad,…> tr` aday karşılaştırması; seçilen kimlikler `ses/sesler.json` içine. **Yayına konacak dosyalar ancak Pro plan alındıktan sonra üretilir** (ücretsiz plan çıktısı ticari kullanılamaz).

**Kullanıcı geri bildirimi (13 Aralık 2026):** Cartesia adayları (Leyla, Elif, Taylan, Kerem, Corey, Kira, Eden, Madison) "hepsi çok AI vari". Sebep: hazır sesler yetişkin ve müşteri hizmetleri için tasarlanmış, çocuk oyunculuğu yok. Sıradaki seçenekler: Gemini TTS (stil talimatıyla yönlendirme) denemesi ve/veya gerçek insan kaydı (izinli tanıdıklar ya da serbest sanatçı; oyun içi kayıt aracı).

## 1b. Maliyet (araştırma, 13 Aralık 2026) — mümkün olan en ucuz yasal yol

Kullanıcı sordu: "Ücretli hesap açsak para vermeden seslerin tamamını elde edebilir miyiz, ya da ücretsiz hesapla sürekli deneme hesapları açarak çözebilir miyiz? Mümkün olduğunca ucuza halletmeliyiz."

- **Ücretsiz hesap(lar) olmaz.** ElevenLabs koşullarına göre ücretsiz kullanım yalnız ticari olmayan amaçlar içindir; ücretsiz planda üretilen ses (ücretli dönemden önce ya da sonra) ticari kullanılamaz ve atıf ister. Kaç hesap açılırsa açılsın çıktı satılan/yayımlanan oyunda kullanılamaz; limitleri aşmak için çoklu hesap da kuralları dolanmak olur. **Bu yol kullanılmaz.**
- **Ücretli plan, kısa süre:** en küçük ücretli plan (Starter) ayda yaklaşık 6 $ (ilk ay kampanyalı olabilir), 30.000 karakter, ticari lisans. Ücretli dönemde üretilen ses, abonelik bitince de ticari kullanılmaya devam eder (ikincil kaynaklar ElevenLabs yardım merkezini böyle aktarıyor; satın almadan önce resmî sayfadan doğrulanacak). İptal dönem sonunda geçerli olur, kullanılmayan kredi yanar, iade yok.
- **Hesap:** şimdiki 33 replik TR+EN = **1.734 karakter** (etiketler ve yeniden çekimlerle ≈ 5.000). 200 sayfa + 44 sahne tamamlanınca tahmin ≈ 190.000 karakter (yeniden çekimle ≈ 300.000).
- **Plan:** (1) şimdi **1 ay Starter** → 1–2. sayfa + açılış, sesleri seç ve dinlet; iptal. (2) Bütün betik yazılıp onaylanınca **tek ay** daha büyük bir plan (ya da birkaç ay Starter) → hepsini toplu üret → iptal. Sesler `ses/` içinde kalıcı; tekrar ödeme gerekmez.
- **Tamamen ücretsiz ve ticari izinli seçenekler (yedek):** Google Cloud TTS (Chirp 3 HD için aylık 1 milyon karakter ücretsiz; Türkçe ses varlığı doğrulanmadı) ve Microsoft Azure sinir ağı sesleri (aylık 500.000 karakter ücretsiz). İkisi de kart ister, duygu/karakter oyunculuğu ElevenLabs'ten zayıf; ElevenLabs beğenilmezse ya da bütçe sıfırsa denenir.

## 2. Oyuncu seçimi (yönetmen notları)

**Kullanıcı kararı (13 Aralık 2026):** kısa (dikenli) saçlı, açılışta solda duran **Turuncu erkek çocuk**; uzun mavi saçlı, açılışta sağda duran **Mavi kız çocuk**. Ses **insan gibi** olmalı: "yapay bir çeviri sesi gibi olmasın". Bu yüzden her satırın ayrı oyunculuk notu var (`ses/yonetmen.json`, v3 etiketleri: [excited], [whispers], [hesitant] …); cümle ortasındaki duraksamadan sonra ikinci not (ör. "Kusursuz… [hesitant] neredeyse").

| Karakter | Ses | Yönetmen notu |
|---|---|---|
| Turuncu (Güneş) | Erkek çocuk, parlak | Enerjik, coşkulu, hızlı; cümle sonları yukarı çıkar; heyecanlanınca nefes nefese. |
| Mavi (Bulut) | Kız çocuk, sıcak | Sakin, düşünceli, tane tane; plan yapan, güven veren; arada gülümseme duyulur. |
| Gölge | Çok yumuşak | Utangaç, yalnız, merakla fısıldar; **korkutucu değil**. Hep son kelimeyi yankılar (dramatik ironi: kendi sesi yok, başkalarınınkini ödünç alır). |
| Mürekkep (rehber) | Çizgi film karakteri | Titiz, telaşlı, hızlı, biraz kendini beğenmiş ama sevimli; panikleyince sesi incelir; görev verirken masalcı tonu. |
| Yankı | Seslenenin sesi | Ayrı oyuncu yok; Turuncu'nun sesi, oyunda kısık çalınır. |

Ton sütunu: **fısıltı** = `[whispers]`, **telaşlı** = `[panicked]` (ElevenLabs v3 ses etiketi; sanatçıya yönetmen notu).

## 3. Replikler

<!-- REPLIKLER:BAS -->
| Kimlik | Yer | Karakter | Ton | Türkçe | English |
|---|---|---|---|---|---|
| `s1_1_1` | sayfa | Turuncu (Güneş) |  | Buldum! Anılardan biri burada! | Found it! One of the memories is here! |
| `s1_1_2` | sayfa | Mavi (Bulut) |  | Bir saniye… kafamda çiziyorum. | One second… I'm drawing it in my head. |
| `s1_1_3` | sayfa | Mürekkep | telaşlı | Durun! Sayfam daha bitmedi! | Wait! My page isn't finished yet! |
| `s1_2_1` | sayfa | Mürekkep |  | Ben Mürekkep. Bu kitabı ben çiziyorum. | I'm Ink. I'm the one drawing this book. |
| `s1_2_2` | sayfa | Mürekkep |  | Şenliğin on anısı kayboldu. Hepsini bulun! | The festival's ten memories are lost. Find them all! |
| `s1_2_3` | sayfa | Turuncu (Güneş) |  | On mu? Hadi, başlayalım! | Ten? Come on, let's start! |
| `s1_2_4` | sayfa | Mürekkep | telaşlı | Aaa! Sayfama leke düştü! | Oh no! A blot fell on my page! |
| `s1_2_5` | sayfa | Gölge | fısıltı | …leke… | …blot… |
| `s1_2_6` | sayfa | Mavi (Bulut) |  | İz labirente gidiyor. Ben yolu çizerim, sen ışığı tut. | The trail leads into the maze. I'll draw the path, you hold the light. |
| `s1_3_1` | sayfa | Turuncu (Güneş) |  | Bir anı tamam! | One memory done! |
| `s1_3_2` | sayfa | Mürekkep |  | Bir sayfa bitti, dokuz kaldı. Kusursuz… neredeyse. | One page done, nine to go. Perfect… almost. |
| `s1_3_3` | sayfa | Gölge | fısıltı | …neredeyse… | …almost… |
| `s1_3_4` | sayfa | Mavi (Bulut) |  | O leke… bizi taklit mi ediyor? | That blot… is it copying us? |
| `s1_3_5` | sayfa | Mürekkep | telaşlı | Lekeler taklit etmez! …Değil mi? | Blots don't copy! …Do they? |
| `s2_1_1` | sayfa | Turuncu (Güneş) |  | Hey! Kimse var mı? | Hey! Is anybody there? |
| `s2_1_2` | sayfa | Yankı | fısıltı | …var mı… var mı… | …there… there… |
| `s2_1_3` | sayfa | Mavi (Bulut) |  | Yankı! Bir daha yap, bir daha! | An echo! Do it again, again! |
| `s2_2_1` | sayfa | Mavi (Bulut) |  | Merhabaaa! | Hellooo! |
| `s2_2_2` | sayfa | Turuncu (Güneş) |  | Yankımız… geri gelmedi? | Our echo… didn't come back? |
| `s2_2_3` | sayfa | Gölge | fısıltı | …hi hi… | …hee hee… |
| `s2_2_4` | sayfa | Mürekkep |  | Yankılar sayfadan kaçamaz. Peşinden! | Echoes can't escape the page. After it! |
| `s2_3_1` | sayfa | Turuncu (Güneş) |  | Merhaba! | Hello! |
| `s2_3_2` | sayfa | Yankı | fısıltı | …merhaba… merhaba… | …hello… hello… |
| `s2_3_3` | sayfa | Gölge | fısıltı | …merhaba… | …hello… |
| `s2_3_4` | sayfa | Turuncu (Güneş) |  | O… bize merhaba mı dedi? | Did it… just say hello to us? |
| `s2_3_5` | sayfa | Mürekkep | telaşlı | Not: lekeler konuşmaz. Bunu listeden… sileyim. | Note: blots don't talk. Let me… erase that from the list. |
| `a0_1` | açılış | Turuncu (Güneş) |  | Bu gece bütün anılar parlıyor! | All the memories are shining tonight! |
| `a0_2` | açılış | Mavi (Bulut) |  | Hepsini haritama işaretledim. | I've marked every one on my map. |
| `a0_3` | açılış | Turuncu (Güneş) |  | Hepsini mi? Benim ilk zıplayışımı da mı? | Every one? Even my very first jump? |
| `a0_4` | açılış | Mavi (Bulut) |  | Onu iki kere işaretledim. | I marked that one twice. |
| `a0_5` | açılış | Gölge | fısıltı | …benim de… olsaydı… | …if only… I had one too… |
| `a0_6` | açılış | Turuncu (Güneş) |  | Hadi, toplayalım! | Come on, let's gather them! |
| `a0_7` | açılış | Mavi (Bulut) |  | Bekle, önce… | Wait, first… |
<!-- REPLIKLER:SON -->
