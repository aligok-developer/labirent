# Seslendirme betiği (L18.2c)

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

## 2. Oyuncu seçimi (yönetmen notları)

Kahramanların cinsiyeti hikâyede belirlenmedi. Sesler çocuk/genç ses olarak seçilir; kullanıcı isterse belirler.

| Karakter | Ses | Yönetmen notu |
|---|---|---|
| Turuncu (Güneş) | Genç, parlak | Enerjik, coşkulu, hızlı; cümle sonları yukarı çıkar; heyecanlanınca nefes nefese. |
| Mavi (Bulut) | Genç, sıcak | Sakin, düşünceli, tane tane; plan yapan, güven veren; arada gülümseme duyulur. |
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
