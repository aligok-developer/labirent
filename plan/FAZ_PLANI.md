# Labirent — Faz Planı (yapay zekâ ajanları için çalışma planı)

> **Bu dosya projenin tek çalışma planıdır.** Bu klasörde hangi yapay zekâ ajanı (Claude, Codex, Gemini, Copilot…) çalışırsa çalışsın:
> 1. `plan/BASLA.md`'den başlar, sonra bu dosyanın Bölüm 0, 2, 3, 3b ve sıradaki fazın bölümünü okur; bütün projeyi baştan okumaz.
> 2. **"Sıradaki faz"** bölümündeki fazı alır ve yalnız onu yapar.
> 3. Fazın **kabul ölçütleri** ve **zorunlu kontroller** geçmeden fazı bitmiş saymaz.
> 4. Bitirince bu dosyada fazın durumunu `[x]` yapar, **İlerleme günlüğü**ne tarihli bir satır ekler ve "Sıradaki faz"ı günceller.
> 5. Plan yetersiz kalırsa (eksik adım, yanlış varsayım) önce bu dosyayı düzeltir, sonra devam eder.
>
> Son güncelleme: 11 Aralık 2026 · Yayındaki sürüm: v46 (Cloudflare Pages + GitHub Pages senkron)

---

## 0. Sıradaki faz ve Devir Kontrol Noktası (Checkpoint)

**→ Sıradaki aktif / kalan fazlar:**
1. **`[ ] Faz D1–D3` — kullanıcı kararıyla bekletiliyor (11 Aralık: "iOS ve Android, öncesi kusursuz olana kadar beklesin").** Önce `L14` (kusursuzluk turu) sürer. — Android Studio cihaz doğrulaması, `@capacitor/assets` uygulama simgesi ve imzalı AAB / mağaza paketi + Linux/macOS `webkittest.py` & gerçek Windows `.exe` testi (kullanıcı / yerel cihaz ortamında).
2. **`[~] Faz L15 — Hız ve gecikme` (kullanıcı kararı 11 Aralık: "bundan sonrası tamamen hız; oyuncu fark etmese bile en iyisini yapıyoruz").** Ayrıntı ve sıra: Bölüm 4, L15. (Hazır galeri önizlemesi L14'te bitti.)
3. **Yayın tamamen otomatik:** main'e her gönderimde GitHub Pages kendisi, Cloudflare Pages (`labirent.pages.dev`) ve aktarıcı (`labirent-relay`) `.github/workflows/cloudflare_yayin.yml` ile yayınlanır ve canlıda doğrulanır (`/ice` ≤ 4 adres, Pages içeriği `docs/index.html` ile aynı). Depo sırrı `CLOUDFLARE_API_TOKEN` (Pages: Edit + Workers Scripts: Edit) 11 Aralık'ta eklendi. Elle yayın betiği kullanıcı kararıyla kaldırıldı.

**Aktif çalışma (kilit):** `_boş_`
> Bir ajan işe başlarken buraya `ajan adı · faz · tarih saat` yazar, bitirince `_boş_` yapar. Doluysa ve 24 saatten yeni ise ya da kesinti/yarım kalma varsa yeni ajan `plan/BASLA.md` Bölüm 3'e göre devir tablosunu ve `git status`'u okuyup kaldığı adımdan devam eder.

### Son devir noktası (Checkpoint — bir sonraki ajan/sürüm için)
| Alan | Durum |
|---|---|
| **Tek kaynak & Repo** | `11-labirent/proje` (`https://github.com/aligok-developer/labirent`, dal: `main`) · Kök `11-labirent/` altında geçici klasör bırakılmaz |
| **Son tamamlanan faz** | `L13` (online ortak duraklatma) ve `L12` (10 mini oyunun hepsi + Final Turnuvası online); öncesi `L11` (Karakter Atölyesi & Stil adlandırması, çift kanallı `kl-rt` WebRTC P2P, SVG/CSS/depo temizliği; tüm yerel/online/çözücü testleri yeşil) · `v46` |
| **Aktif bulut uçları** | Relay+TURN: `wss://labirent-relay.betteraligok.workers.dev` (`/healthz`, `/ice`) · CF Pages: `https://labirent.pages.dev/` · GH Pages: `https://aligok-developer.github.io/labirent/` |
| **Kritik kod kuralları** | `STIL_LIST` ID'leri (`v3,v2,v1,piksel,gercekci,blok,oyuncak`) & `#ovLook` API'si (`#lkMode`, `#lkAcc` `'kurdele'`) `tests/hdtest.py` tarafından test edilir; tüm UI dizgeleri `levels/dil_en.json` içinde olmalı (`diltest.py`); odak gezinme seçicileri `<use href>` eşleşmesin diye `a[href], area[href]` kullanır (`sa_erisim.js`) |
| **Sonraki tam adım** | Faz `D1–D3` (Android Studio cihaz doğrulaması, `@capacitor/assets`, imzalı AAB / gerçek Windows `.exe` / Linux `webkittest.py`) veya Backlog (Hazır galeri önizlemesi) |

---

## 1. Proje özeti

- **Oyun:** İki kahramanlı (mavi ve turuncu ışıklı), ızgara tabanlı, yukarıdan 3/4 bakışlı bulmaca-labirent oyunu. Sezon 1 (100 bölüm, rastgele üretimli) + Macera (101–200, el yapımı, 10 dünya); online hikâye kampanyası 1'den 200'e tek akış olarak ilerler.
- **Teknoloji:** Tek dosyalık HTML. Kaynaklar parça parça (`src/*.js`, `src/*.css`, `src/sa_body.html`), `tools/build.py` hepsini tek dosyaya birleştirir. Çizim: Canvas 2D (arena) + PixiJS 8.23 (kahramanlar, ışık, parçacık) + DOM SVG (nesneler). Müzik/efekt: ZzFX/ZzFXM (kodla üretilir, dosya yok).
- **Hedef platformlar:** Web, mobil (Android/iOS), Windows .exe.

## 2. Klasörler ve kurallar

```
11-labirent/
  proje/                    ← TEK KAYNAK = git deposu (GitHub adı: labirent)
    AGENTS.md, CLAUDE.md, GEMINI.md  ← araçların kendiliğinden okuduğu yönlendirme → plan/BASLA.md
    README.md               ← depo ön sayfası
    plan/                   ← BÜTÜN .md BELGELERİ: BASLA, FAZ_PLANI (bu dosya), YOL_HARITASI, SEZON2_PLAN,
                              SES_PLANI, KUTUPHANELER, PLATFORMLAR, GORSEL_ARASTIRMA
    src/  levels/  tests/  online/  docs/index.html  dist/ (üretilir)  .github/workflows/ci.yml
    tools/                  ← build.py, test_all.sh, yapi_denetle.py, ipucu_hazirla.py, solver/
    platforms/web/  platforms/masaustu/  platforms/mobil/   ← ayrıntı: plan/PLATFORMLAR.md
    paketler/<platform>/    ← derlenmiş yayın paketleri (git'e girmez, .gitignore)
```
> 9 Aralık 2026'ya kadar bir "kişisel sürüm" (`ozel/`) ve ondan üretilen "genel sürüm" vardı. Kişisel sürüm kullanıcının arşivine alındı; **artık tek proje var** ve bütün geliştirme platformlara (web, masaüstü, mobil) yöneliktir. Eski kişisel/genel ayrımına dair notlar yalnız tarihçedir.

**Adlandırma standardı (tek standart; `tools/yapi_denetle.py` denetler, `test_all.sh` içinde koşar):**
- Klasör ve dosya adları: **küçük harf, rakam ve `_`**, Türkçe karakter ve boşluk yok (`sa_hint.js`, `w11_final.json`, `pixi_lisans.txt`).
- Belgeler: yalnız `plan/` içinde, **BUYUK_HARF_ALT_CIZGI.md**. Kökte yalnız `README.md` ve `AGENTS.md`/`CLAUDE.md`/`GEMINI.md`.
- Araçların zorunlu kıldığı adlar istisna: `package.json`, `package-lock.json`, `capacitor.config.json`, `.gitignore`, `.github/`; üretilen klasörler (`platforms/mobil/android|ios`, `dist`, `cikti`, `www`, `node_modules`) denetlenmez.
- Kaynak önekleri: oyun modülü `src/sa_<konu>.js`, labirent çekirdeği `src/maze_v3.*`, test `tests/<konu>test.py`, araç `tools/<nesne>_<fiil>.py`.
- Paketler: `paketler/<platform>/labirent_<sürüm>_<platform>.zip`.
- Yeni metin/değişken adlarında Türkçe tercih edilir; mevcut İngilizce kod adları yeniden adlandırılmaz.

**Kurallar:**
1. Gerçek kişi adı, kişisel içerik, telifli müzik/görsel projeye girmez. Kahraman adlarını oyuncu ilk açılışta yazar (`src/sa_genel.js`, `NM()`); metinlerde sabit ad yerine `NM("bulut")`/`NM("gunes")` (iç kimlikler) kullanılır.
2. Müzik ZzFXM ile kodla bestelenir (`src/sa_music.js`). Yeni kütüphane/varlık → lisansı `plan/KUTUPHANELER.md`'ye.
3. `KL_GENEL` bayrağı (`src/sa_app_head.js`) her zaman `true`; kaldırılabilir ama acele yok.

## 3. Derleme, test ve teslim (her fazda)

**Derleme:**
```
cd proje
python tools/build.py dist         # dist/index.html (oyun) + dist/_kl_test.html (test kancalı)
```

**Zorunlu kontroller** — `bash tools/test_all.sh` (Linux/macOS ya da Windows'ta Git Bash; Python 3, `pip install playwright`, Google Chrome gerekir). Hepsi ✅ olmalı:
1. 100 Macera bölümü botla gerçek oyunda bitiyor (10 dünya × 10/10).
2. Ad ve klasör standardı; ekran taraması (telefon, yatay, bilgisayar): konsol hatası ve taşma yok.
3. Mini oyunlar · Online (iki sekme) · Yeni görünüm · Müzik · İpucu · Hikâye · Erişilebilirlik.
4. Mobil (4 cihaz × dikey/yatay) · Safari motoru (WebKit; varsa) · Masaüstü uygulaması (Electron; `platforms/masaustu/node_modules` kuruluysa).
5. Sezon 1 denetimi 12/12.
6. Değişen her görsel için ekran görüntüsüyle göz kontrolü.

Testlerin süresi ~20 dk. **Test sürerken kaynak dosyaları değiştirme.**

**Teslim:**
- Derleme: `python tools/build.py dist` ve `python tools/build.py docs` (`docs/index.html` = `dist/index.html` eşitliği `ci.yml`'de zorunludur).
- Git: her faz temiz commitlerle `origin/main` üzerine işlenir (`plan/BASLA.md` commit standardı: `<Kapsam>: <Büyük harfle başlayan Türkçe özet>`, sondaki nokta yok). GitHub Pages (`https://aligok-developer.github.io/labirent/`) ve Cloudflare Pages (`wrangler pages deploy`) eşitlenir; aktarıcı değiştiyse `online/` içinden `wrangler deploy` koşulur.
- Bu dosyada fazı `[x]` yap, Bölüm 7'ye satır ekle, Bölüm 0'daki "Son devir noktası"nı güncelle ve kilidi `_boş_` yap.

## 3b. Tasarruf kuralları (tekrar etme, gereksiz iş yapma)
- **Değişen ne ise onu test et.** Oyun kodu (`src/`, `levels/`, `tools/build.py`) değiştiyse tam `test_all.sh` veya eşdeğeri tam Playwright/Node kapısı koşulur. Yalnız `platforms/` veya belge değiştiyse `yapi_denetle.py` + o platformun duman testi yeter.
- Dosya okumadan önce `git grep -n` ile ilgili yeri bul; büyük dosyaları baştan okuma. "Yapılan (uygulama notları)" kısımları kodu yeniden keşfetmemek için yazıldı.
- `paketler/` içindeki büyük zipleri her fazda yenileme; yalnız yayın öncesi ya da kullanıcı isteyince.
- Çevre: Windows oturumlarında yerel Chromium yolu `KL_BROWSER_PATH` ile geçilir; `res.json` vb. test çıktıları `.gitignore` kapsamındadır ve depoya eklenmez.

## 4. Fazlar (öncelik sırasıyla)

Durum: `[ ]` yapılmadı · `[~]` devam ediyor · `[x]` bitti

### Faz L — Kullanıcı istekleri, 10–11 Aralık 2026 (L0 → L11)

**Kaynak:** Kullanıcının 10–11 Aralık iyileştirme talepleri. **Kural:** Devam eden işlerde kesinti olmaması için her faz değişikliği canlı doğrulanır ve `Son devir noktası` güncellenir.

**Devralan ajan için:** Kaldığın yer Bölüm 0'daki aktif kilit ve aşağıda `[~]` işaretli en üst fazdır. Commit mesajları `plan/BASLA.md` kuralına uyar.

#### [x] L0 — GitHub eşitleme ve izlenebilir iş akışı
- **Sorun:** 10 Aralık K5 temizliği masaüstüne yazıldı ama commit/push edilmedi. GitHub'da başlıkta ve final kartında hâlâ romantik emoji vardı. Keepalive iş akışı da GitHub'a hiç çıkmadı (sunucu uyuyor).
- **Yapılacak:** (1) K5 + L işleri commit'lenir ve push edilir. (2) `.github/workflows/ci.yml`: her push'ta derleme, `yapi_denetle.py`, relay protokol/kapasite testleri. Kullanıcı sonuçları GitHub Actions'ta görür. (3) `online_keepalive.yml` GitHub'a çıkar.
- **Engel:** Claude'un bu depoya push yetkisi yok (GitHub App kurulu değil). Kullanıcı ya uygulamayı kurar ya da masaüstünde `git add -A && git commit && git push` çalıştırır.
- **Durum ve sıradaki adım:** Bitti (10 Aralık 19:45): Claude GitHub uygulaması kuruldu, K4+K5 push edildi, `ci.yml` her push'ta derleme + yapı + içerik taraması + relay testlerini koşuyor. Bundan sonra her adım ayrı commit.

#### [x] L1 — Online gecikme ve eşzamanlı oda kapasitesi
- **Ölçülen nedenler:** Relay Render Oregon'da (İstanbul'dan gidiş-dönüş ≈ 200 ms). Misafir hamlesi misafir → relay → ev sahibi → relay → misafir yolunu izler; onay ≈ 2 RTT ≈ 400 ms. Ücretsiz Render 15 dk boşta uyur (ilk bağlantı 30–60 sn); keepalive push edilmediği için çalışmadı.
- **Çözüm:** (a) Relay yalnız buluşma/yedek olur. İki oyuncu WebRTC DataChannel ile doğrudan bağlanır (ücretsiz STUN). NAT geçilemezse otomatik relay'e döner. (b) Ağ göstergesi yolu gösterir: `⚡ Doğrudan` / `☁️ Sunucu`. (c) Frankfurt servisi kullanıcı hesabıyla açılır (`online/render.yaml`). (d) Yük testi: ücretsiz makinede kaç eşzamanlı oda taşınır ölçülür ve buraya yazılır.
- **Kabul:** İki tarayıcıda yerel relay ile DataChannel açılır, oyun durumu onunla akar. Relay kapatılırsa oyun sürer. DataChannel kapanırsa relay'e düşer, veri kaybı olmaz. Eski sunucu sürümüyle eski davranış korunur. `test_all.sh` online testleri ✅.
- **Uygulama notları:** `online/server.js` v3: `rtc` iletisi (16 KB sınırı) yalnız odadaki öteki oyuncuya gider; `presence` + `quiet:1` saklanır ama iletilmez. `src/sa_online.js` `makeSignalApi`: ev sahibi `peer-joined` gelince teklif (offer) yapar; ICE için Google + Cloudflare STUN; 10 sn'de açılmazsa relay'de kalınır. Açıkken her yama DataChannel'dan gider, sunucuya 600 ms'de bir yalnız kayıt yaması (`quiet`) gider. Her yama `_s` sıra numarası taşır; alıcı anahtar bazında en yeniyi tutar (iki yoldan gelenler karışmaz). DataChannel kapanınca biriken yama relay'den iletilir. `window.__klNoRtc=true` RTC'yi kapatır (test/eski davranış). Ağ göstergesi: `⚡ doğrudan` / `☁️ sunucu`; doğrudan yolda ms değeri iki oyuncu arasıdır.
- **Ölçüm (`tests/onlinep2ptest.py`, relay her iletiyi 150 ms geciktirir):** ev sahibi hamlesinin misafirde görünmesi medyan doğrudan ≈ 130 ms, relay ≈ 250 ms (aynı makinede iki tarayıcı, CPU paylaşımlı; gerçek ağda fark daha büyük: İstanbul–Oregon relay ≈ 200–400 ms, Türkiye içi doğrudan ≈ 20–60 ms). Zorla kapatınca relay'e düşüp akış sürüyor; RTC'siz istemci relay ile oynuyor.
- **Kapasite (`node tools/relay_yuk_olc.cjs <oda> relay|p2p`):** Bu makinede 300 oda relay modunda 1 çekirdeğin %13,5'i (oda başına ≈ 0,00045 çekirdek), doğrudan modda %4,4 (≈ 0,00015). Render ücretsiz (0,1 çekirdek, %70 hedef) tahmini: relay ≈ 150 eşzamanlı oda (300 oyuncu), doğrudan bağlantılarla ≈ 450 oda; yazılım sınırı 500 oda / 1000 bağlantı. Doğrudan bağlanamayan oyuncu oranı (simetrik NAT, ~%10–20) relay'de kalır.
- **10 Aralık 22:20 — bağlantı düzeltmesi (kullanıcı: "oda kurmak çok uzun sürüyor, Sunucu yanıt vermedi hatası"):** Neden: ücretsiz Render servisi 15 dk boşta kalınca uyuyor, uyanması ~1 dk; istemci 65 sn bekleyip hata veriyordu (Render günlüğünde 16:48–18:55 UTC arası uyku, 18:55'te uyanma görüldü). Yapılanlar: (1) Render MCP ile Frankfurt'ta `labirent-eu` servisi açıldı (srv-dcdfi961egvs73a9mqjg); kullanıcının bilgisayarından ölçüm: ping 240 ms → 47 ms, odaya katılma ~1 sn → 0,24 sn. (2) `server.js` kendi adresine 10 dk'da bir istek atar (03:00–07:00 TR hariç; aylık ~620 saat < 750), `/healthz` `up` (çalışma süresi) verir. (3) Eski Oregon servisi (`labirent`) eski paketler için açık, `KEEPALIVE=0` (uyur). (4) İstemci: oyun açılınca sunucuyu uyandırmaya başlar, 150 sn'ye kadar bekler, "☁️ Sunucu uyanıyor… N sn" gösterir, bağlantı düşerse bir kez kendisi yeniden dener. (5) `tests/onlinewaketest.py`: relay kapalıyken oda kurma → uyanma ekranı, 25 sn sonra relay açılınca oda kurulur, misafir katılır. GitHub keepalive iş akışı da Frankfurt'u ve aynı saat aralığını kullanır.
- **11 Aralık 2026 — doğrudan WebSocket + 33 sn donma düzeltmesi:** Kullanıcı Brave'de uyanık sunucuda bile "☁️ Sunucu uyanıyor… 33 sn" ekranında takılma bildirdi. Neden: `joinRoom()` WebSocket açmadan önce `wakeSignalServer()`'ın `fetch(/healthz)` yanıtını zorunlu bekliyordu (`30 sn` AbortController zaman aşımı + `150 sn` döngü; sayfa açılışında takılan `fetch` oda kurmaya basınca da bekletiyordu). Ayrıca `.github.io`/`localhost` dışındaki kökenlerde `getRoomApi()` 3 sn bekliyordu; `peer-joined` sonrası `rtcStart` 150 ms bekliyordu. Düzeltme: (1) `joinRoom()` artık önden `/healthz` beklemeden doğrudan `WebSocket` açar (6 sn deneme aşımı, 2,5 sn'yi aşarsa "Sunucu uyanıyor…" görünür, 1,4 sn arayla dener; `/healthz` yalnız arka planda bloklamayan ısıtma atar). (2) `getRoomApi()` claude dışı kökenlerde 0 ms; `pollNearby` çift çağrısı engellendi; `rtcStart(true)` 0 ms + `iceCandidatePoolSize: 2`. (3) `online/server.js` sessiz pencere `3-7` → `5-6` (TR), `.github/workflows/online_keepalive.yml` güncellendi. (4) Sıfır-uyku alternatif olarak `online/cf_worker.js` + `online/wrangler.toml` (Cloudflare Workers + Durable Objects) eklendi.
- **Durum ve sıradaki adım:** Kod + testler bitti, test_all koşusu ve canlı (Render) deneme L5'te. Sıradaki: L2–L4 prototipleri.

#### [x] L2 — Mini oyunlar: online, denge, yeni oyunlar (ilk 5 online + denge tamamlandı)
- **Mevcut:** `ONLINE_MINIS = gems, sled, paint, tag, tron` çevrim içi akışa alındı; 3-2-1 geri sayım, rövanş kilidi ve öğretici kartlar tamamlandı.
- **Not:** Eski `docs/gorsel/prototip_l2_l4.html` denemesi oyuna aktarıldı ve prototip arşivi L11 temizliğinde kaldırıldı. Kalan 5 mini oyunun online sürümü (`ayna`, `portal`, `ritim`, `sumo`, `turnuva`) Backlog (`L12`) altına alındı. Test: `tests/onlineminitest.py`.

#### [x] L3 — Evcil hayvan davranışları (prototip önce)
- **Mevcut:** Kediler rastgele gezer, ara sıra tek duvarın üstünden sıçrar. Köpek kahramanı izler, 5 sn durunca kazıp kemik bulur (+1 elmas). Online'da köpek kapalı.
- **İstenen:** Kedilerin duvar üstlerine/oradan oraya atlaması, köpeğin labirentte kazması, köpeğin kedileri kovalaması (kediler kaçar, duvar üstüne çıkar), oyuncuya tepkiler. Kural: çözüm yolunu bozmaz. Online'da ev sahibinin tohumuyla deterministik olur.

- **Özet (onaylı, 10 Aralık):** `src/maze_v3.js`: `petRand()` bölüm tohumlu sözde rastgele (test: `window.__klPetRand`); kedi `z` (0 yer, 1 duvar üstü): yerden yandaki iç duvara çıkar, duvar üstünde duvardan duvara yürür, aradaki boşluğun üstünden öteki duvara atlar, yere iner; yerdeyken tek duvarın üstünden aşma korundu. Kaçan kedi (`flee`) hızlanır, yanında duvar varsa üstüne çıkar. Köpek (`mazeDogChaseTick`): görünür, yerdeki kedi 4 kare içindeyse kovalar (`dog.chase`, 250 ms/adım), kedi duvara çıkınca 1,3 sn havlar ve 25 sn bekleme ile kahramanın yanına döner. Kazı sonunda zeminde `maze-dig-mark`. Test: `tests/animaltest.py`.

#### [x] L4 — Sabit yetenek daireleri (LoL / Dead Cells düzeni) (prototip önce)
- **Mevcut (K1):** Tek "yetenek" düğmesi bir çark açıyor.
- **İstenen:** Ekranın sağ altında sürekli görünen yuvarlak yetenek düğmeleri: simge, bekleme süresi halkası, kalan hak, kısayol harfi. Mobilde dokunma, masaüstünde fare ya da klavye (Space/E/Y + 1-2-3). Yön isteyen yetenekte sürükleyerek nişan (mobil) ya da yön tuşu.

- **Uygulama notları (onaylı, 10 Aralık):** Prototip Obsidian & Brass kenar oku diline uyarlandı; büyük dairenin rengi dünya yeteneğine göre. `src/sa_body.html` `#actionDial` (`.maze-board-area`'nın kardeşi): `btnUndo`, `btnHint`, `btnMagnet`, `btnAbility`; yetenek çarkı ve CSS'i kaldırıldı. `src/sa_app_tail.js`: `useAbilityToward(yön)`, 22 px'ten uzun sürükleme yön seçer; misafir yönü `dialAimDir` ile gider. Test: `tests/abilitymobiletest.py`.

#### [x] L5 — Tam test, optimizasyon, Cloudflare & GitHub Pages yayını
- **Tamamlananlar:** L6 (Cloudflare Edge + TURN + Pages) → L10 test kapıları tam geçti, Render geçişi L6'da Cloudflare Workers Durable Object ile değiştirildi, canlı iki tarayıcı P2P doğrulamaları `canlitest.py` ile tamamlandı. (L2'nin opsiyonel kalan 5 mini oyunu `L12` Backlog'a aktarıldı; Windows `.exe` gerçek cihaz testi D1–D3 ile beraber izlenir.)

### [x] Faz A — Windows paketlerini yenile (0,5 gün) — 8 Aralık 2026; Windows'ta açılış kullanıcı teyidi bekliyor
**Amaç:** v37 görünümünü (yeni yürüyüş, ışık katmanı, stiller) Windows'ta denemek.
**Adımlar:**
1. `ozel/platforms/masaustu` → `npm install` → `npm run paket:windows` (kişisel) ve aynısını genel klasörde.
2. `cikti/Labirent-win32-x64/` klasörlerini zip'le: `labirent_<sürüm>_windows_ozel.zip`, `labirent_<sürüm>_windows.zip`. `paketler/windows/` altına koy.
3. Linux paketini xvfb ile açıp `KL_TEST=1` duman testi (oyun, PixiJS, ses yüklendi, hata yok).
**Kabul:** Zip'ler `paketler/windows/` içinde; genel zip'in `app.asar` dosyasında gerçek isim yok (`grep`). Kullanıcı Windows'ta açtığını teyit eder (teyit edilemezse not düş).

### [x] Faz B — İpucu sistemi (Faz 3 / 3–5 gün) — 8 Aralık 2026
**Amaç:** Takılan oyuncuya cevabı hemen vermeden yardım. Araştırma: ipucu isteğe bağlı ve kademeli olmalı (Ateş ve Su şikâyeti: "imkânsız bölümler, ipucu yok").
**Veri:** Her Macera bölümünde çözücünün doğruladığı makro çözüm oyunun içinde var: `levels/levels.json` → `macro: [[kahraman, "push"|"walk"|…, [x,y], yön], …]` (derlemede `%%ADVLEVELS%%` ile gömülür, `src/sa_adventure.js`).
**Tasarım:**
1. **İpucu düğmesi** (💡) Macera HUD'unda; 3 kademe, her kademe ayrı dokunuşla açılır:
   - K1 "Nereye bakmalı?": sıradaki makro hamlenin hedef nesnesi/karosu yumuşakça parlar (ışık katmanında ekstra ışık + nabız).
   - K2 "Ne yapmalı?": hangi kahraman, hangi nesne, hangi yön — ok/hayalet kahraman gösterimi.
   - K3 "Yolu göster": sıradaki makro adımın tam yolu çizilir (BFS ile hesaplanan karo yolu).
2. **İlerleme takibi:** Oyuncunun durumu makro çözümün kaçıncı adımına uyuyor? Her makro adımdan sonraki beklenen durum (nesne konumları) önceden simüle edilir; oyuncunun durumu en uzun eşleşen öneke eşlenir. Eşleşme yoksa ("farklı yoldan gitti") ipucu: "Bu düzen çözümden uzaklaştı. ↶ Geri al ile şu ana dön" ve geri alınması gereken adım sayısını göster.
3. **"Takıldın mı?" uyarısı:** 90 sn ilerleme yok ya da 6+ geri alma → 💡 düğmesi hafifçe parlar (zorlamaz, açılır pencere yok).
4. Ayar: "İpuçları: Açık/Kapalı". İstatistik: bölüm sonunda kullanılan ipucu sayısı (yıldız/puan cezası yok; isteğe bağlı rozet "İpucusuz").
5. Sezon 1 (rastgele bölümler): BFS ile kısa yol ipucu (yalnız K3), çünkü makro veri yok.
**Testler:** `tests/ipucutest.py` — her Macera bölümünde: başlangıçta K1/K2/K3 doğru hamleyi gösteriyor; botun ilk N adımından sonra ipucu bir sonraki makro adımla eşleşiyor; sapma durumunda geri-al önerisi çıkıyor. `test_all.sh`'e ekle.
**Kabul:** 100/100 bölümde ipucu, botla doğrulanmış doğru hamleyi gösteriyor; konsol hatası yok; mobilde düğme ≥44 px.
**Yapılan (uygulama notları — sonraki ajan için):**
- Kod: `src/sa_hint.js` (build.py'de `sa_hd.js`'den önce eklenir). Ayar: `store.hints` (Ayarlar → "İpuçları"), `tglHints`.
- Veri: `levels.json` her bölümde `hs` = her makro adımdan **önceki** nesne durumu özeti (8 haneli FNV). Özet kahramanlardan bağımsızdır: sandıklar (id, x, y, ayna), nesnelerin varlığı/türü, kol (`tlever.on`) ve `tog`. Kırıklar ve basınç plakaları sayılmaz.
- **`macro` ya da bölüm haritası değişirse** `python tools/ipucu_hazirla.py` çalıştırılmalı (dist 8780'de sunulurken; `KL_URL` ile değiştirilebilir). `ipucutest.py` eski `hs`'yi yakalar.
- Eşleştirme: özet `hs` içinde aranır; aynı düzen bloğunda tamamlanmış yürüyüşler atlanır (`g.adv.hintI` mandalı). Eşleşme yoksa geri alma yığını taranır → "↶ N kez geri al" (yoksa "↻ baştan dene"), ilgili düğme parlar.
- Kademeler: K1 halka (ışık katmanında da parlar: `HD_EMIT` içinde `.kl-hint-ring`), K2 kahraman halkası + yön oku + metin, K3 yol noktaları. Rozet bir sonraki kademeyi gösterir. Ceza yok; sayaç `g.adv.hintsUsed`.
- "Takıldın mı?": 90 sn özet ilerlemezse ya da 6 geri almadan sonra 💡 hafifçe parlar (`kl-hint-nudge`).
- Sezon 1'deki eski BFS ipucu (haklar, +5 sn, elmasla satın alma) aynen duruyor. Online Macera'da 💡 gizli.
- Oyun üst çubuğu düğmeleri telefonda 44 px; 380 px'ten dar ekranlarda (iPhone SE) başlık sığsın diye 40 px.
- Yapılmayan (isteğe bağlı): "İpucusuz" rozeti / bölüm sonu ipucu istatistiği.

### [x] Faz C — Hikâye "Unutkan Gölge" (Faz 2 / 5–8 gün) — 9 Aralık 2026 (anı kartları C2'ye ertelendi)
**Amaç:** Oyuncu neden labirentte olduğunu bilsin; sözsüz, kısa, atlanabilir.
**Tasarım (yol haritasındaki taslak):** İki kahramanın anıları Kalp Haritası'nda elmas olarak durur; yalnız ve kötü olmayan Unutkan Gölge anıları labirentlere saklar. Sezon 2'de Gölge makinelerin ve tapınakların dünyasına kaçar; her dünyanın sonunda biraz yumuşar; finalde kahramanlar ona kendi anılarından bir parça verir, Gölge yıldıza dönüşür.
**Adımlar:**
1. Metin tablosu `src/sa_story.js`: bütün hikâye metinleri tek yerde (çeviriye hazır; genel/kişisel farkları `CONTENT` ile).
2. Gölge karakteri: kod çizimi (yumuşak, yuvarlak, iki parlak göz, saydam kenar) — `sa_hero.js` tarzında, PixiJS'te.
3. Dünya arası sahne oynatıcısı: 2–4 karelik sözsüz/tek satırlık "çizgi roman" kartları (kod çizimi + mevcut karakterler), her dünya başında ve sonunda. "Atla" düğmesi; ayarlardan kapatılabilir.
4. Anı kartları: dünyanın elmasları toplanınca açılan kart (küçük sahne + tek cümle), "Anılar" koleksiyon ekranı.
5. Final sahnesi (200. bölüm sonrası).
**Kabul:** 10 dünya × giriş/çıkış sahnesi; atlanabiliyor; genel sürümde isim yok; mobilde taşma yok; testler yeşil.

**Yapılan (uygulama notları):**
- `src/sa_story.js` (build.py'de `sa_hint.js`'den sonra). `STORY` tablosu: 1–100 işbirliği akışı için 20 sahne, Macera 101–200 için 20 sahne ve final = **41 sahne, 83 panel**. Metinlerde `{A}`/`{L}` oyuncunun verdiği adlarla değişir.
- Çizim tamamen kod: dünya renkli arka plan + dünya simgesi + kahramanlar (`hdDrawHero`, HD karakterleri) + Gölge (`storyGolge`, `mood` 0→1 ile koyu mordan pembeye yumuşar) + elmaslar/yıldız. Sahne türleri: harita, kacis, bakis, iz, ani, veris, yildiz, son.
- Tetik: `advStart` sarılır → dünyanın ilk bölümü ilk kez açılırken başlangıç sahnesi, kapanınca bölüm başlar. `finishMazeLevel` sarılır → dünyanın 10. bölümü ilk kez bitince sonuç penceresinin üstünde son sahnesi; 200'de ardından final. Her sahne bir kez (`store.storySeen`); yarışta kapalıdır, online hikâyede host için 1. bölüm açılışı ve Macera dünya geçişleri aktiftir, guest aynı sahneyi tekrar oynatmaz.
- Ayarlar: "Hikâye sahneleri" (`store.story`, `tglStory`), "Hikâyeyi yeniden izle" (`btnStoryList`, görülen sahneler listesi). Atla, ileri, tuval dokunuşu, Esc/Enter/→.
- Test sayfasında (`_kl_test.html`) sahneler yalnız `__kl.storyTest=true` iken çıkar (botlar takılmasın). Test: `tests/hikayetest.py` (akış, atla, ayar, final, liste, 83 panel, 3 ekranda taşma yok).
- **C2 (ertelendi):** Anı kartları (dünyanın elmasları toplanınca kart) ve "Anılar" koleksiyonu; Sezon 1 dünyaları için ayrı anı sahneleri. Online 1–200 açılış hikâyesi ve host tetikleri tamamlandı.

### [~] Faz D — Platformlara ayırma + Android/iOS paketi (Faz 8b / 2–4 gün) — proje hazır, cihaz testi kullanıcıda
**Amaç:** Telefona kurulabilir sürüm.
**Yapılan (8 Aralık 2026):** `platforms/` web / masaustu / mobil olarak ayrıldı. `platforms/mobil/` Capacitor 9.1.1 projesi (`android/` hedef SDK 37, min 26; `ios/` SPM). Web varlığı `npm run esitle` ile `dist/index.html`'den kopyalanır (`hazirla.js`). Geri tuşu için eklenti gerekmedi: oyun zaten `history`/`popstate` ile geri tuşunu yakalıyor (`sa_app_tail.js`). Arka plana geçince duraklama ve kayıt zaten var. `platforms/web/paketle.py` Pages klasörü + itch.io zip üretir. `genellestir.py` üretilen `www/`, `assets/public`, `ios/App/App/public`, derleme klasörlerini atlar; `denetle.py` ikili dosyaları da tarar.
**Engel:** Bulut ortamında Android SDK / Gradle / Maven indirilemiyor (403) → APK burada derlenemez. Capacitor CLI Node 24 ister (bulutta `npm i node@24` ile çözüldü).
**Kalan:** (D1) Kullanıcı Android Studio'da `platforms/mobil` → Run; bir Macera bölümünü bitirip kaydın korunduğunu teyit eder. (D2) Uygulama simgesi ve açılış ekranı (`@capacitor/assets`, 1024 px simge kaynağı gerekir). (D3) İmzalı AAB — anahtar kullanıcıda kalır.
**Eski adımlar (başvuru):** ekran yönü serbest; titreşim (Haptics) isteğe bağlı; kayıt localStorage → Capacitor Preferences'a yedek (gerekirse).
**Not/Risk:** Android SDK ve Gradle indirmesi Claude'un bulut ortamında engellenebilir. Engellenirse paket kullanıcının bilgisayarında Android Studio ile derlenir; ajan proje dosyalarını ve adım adım `BENIOKU.md`'yi hazırlar.
**Kabul:** Emülatörde ya da telefonda bir Macera bölümü baştan sona; kayıt korunuyor; Play yükleme gereksinimleri (API 36, imzalama) belgelenmiş.

### [x] Faz E — Karakter stilleri ve yürüyüş düzeltmesi — 9 Aralık 2026
**Kullanıcı kararı:** Piksel görünüm kalsın; yeni çizim de güzel; ama (1) yürüyüş hatalı, (2) Atölye'de seçilen/rastgele karakterler yeni çizimde görünmüyor, (3) oyuncu stil seçebilsin: piksel, şimdiki çizim, gerçekçi, blok, oyuncak figür ("eski karakteri yeni grafikle gösterme").
**Yapılan (uygulama notları):**
- **Yürüyüş hatası:** Kahraman her karo arasında durunca hemen öne dönüyordu (yatay yürürken yan/ön titremesi). `sa_hd.js` `hdUpdate`: durunca `HD_HOLD` (0,9 sn) boyunca son yöne bakar (`a.hold`), sonra öne döner; `sa_hero.js` ve ayna çevirme `a.hold`'a bakar.
- **Tek karakter tanımı → her stil:** `src/sa_stil.js` `hdHeroLook(type)`: Atölye tarifi (`skinRecipes`) > Atölye'de elle çizilmiş piksel ızgaradan okunan renkler (`stilFromGrid`: saç/ten/kıyafet/pantolon) > Görünüm panelindeki renkler. Tarif eşlemesi: saç rengi, saç modeli (`STIL_HAIR`), ten, göz rengi, kıyafet (`colA`), pantolon (`colB`), etek (`STIL_SKIRT`), aksesuar (`STIL_ACC`).
- **Stiller** (`STIL_LIST`; L11 güncellemesiyle tutarlı adlar): **Pastel Boyama** (`v3`, varsayılan), **Çizgi Roman** (`v2`), **Mini Karikatür** (`v1`), **Piksel Sanatı** (`piksel`), **Uzun Figür** (`gercekci`), **Küp Blok** (`blok`), **Oyuncak Figür** (`oyuncak`). Hepsi aynı hareket verisini kullanır (`stilMotion`: adım, yaylanma, ön/yan/arka, göz kırpma, sevinç). Marka karakteri kopyası yok; genel biçimler.
- "Klasik piksel" **görünüm** (arena dahil eski görünüm) ayrı olarak duruyor.
- Uzun stillerde isim etiketi yukarı alınır (`body.kl-stil-uzun`).
- Test: `tests/hdtest.py` 7 stil × 3 arena, her stil 3 yön × yürürken/dururken boş olmayan çizim, Atölye tarifinin görünüme geçmesi.
**E2:** [x] Atölye'de stil seçici + seçili stilde canlı önizleme; [x] başlık/menü/oyuncu seçimi/ayar avatarları seçili stilde (`#pixel-avatar-*` sembolleri `stilSemboller()` ile değişir, asıl piksel `STIL_ORJ`'de; piksel stil ve klasik görünüm aslını geri koyar). [ ] Hazır karakter galerisindeki küçük resimler hâlâ piksel. [ ] Stil başına ince ayar (kullanıcı geri bildirimiyle).

### [x] Faz F — Nesne çizimleri (2–4 gün, Faz E'den sonra) — 9 Aralık 2026
Sandık/kasa, kapı, plaka, şalter, ayna, portal, kristal/buz nesnelerine yeni görünümde nesne türüne uygun malzeme ayrıntıları eklendi. Klasik görünüm temel SVG'leri aynen kullanır; HD'de daha önce oluşturulmuş ekler klasik moda geçince gizlenir. Mini oyunlar da ortak `mazeObjSvg` üreticisini kullanır.
**Yapılan (uygulama notları):**
- `src/sa_hd.js` içinde `mazeObjSvg` son kez sarılır; aktif HD modunda ilgili SVG'ye `kl-object-material` ayrıntı grubu eklenir. Sandık/kasa/raf: tahta damarları ve köşe çivileri; kapılar: çerçeve perçinleri; plakalar: kabartma halkası; şalterler: taban parıltısı; ayna: yüzey yansımaları; buz/kristal: ışık kırıkları; portal: ikinci iç halka.
- `body:not(.kl-hd)` bu ayrıntı grubunu saklar; klasik görünümdeki temel çizim ve davranış değişmez. Yeni stil kapalıyken SVG ekleri hiç üretilmez.
- `tests/hdtest.py` yeni nesne ailelerinin HD’de ek SVG ayrıntısı aldığını, klasik modda üretmediğini kontrol eder.
- Görsel kontrol: bölüm 119’da yeni görünüm ve nesne katmanı incelendi.
- **Kontrol kısıtı:** `python tools/build.py dist` ve `python tools/yapi_denetle.py` geçti. Tam `bash tools/test_all.sh` Windows oturumunda çalıştırılamadı (`bash` kurulu değil); `tests/hdtest.py` de `/usr/bin/google-chrome` sabit yolu nedeniyle başlatılamadı. Windows tarayıcısında oyun görsel olarak açılıp incelendi.

### [x] Faz G — Ertelenen mekanikler (Faz 4) — 9 Aralık 2026
**Kapsam denetimi (başlangıç):** Bazı taslak maddelerinin parçaları mevcut, ancak hedef davranış eksik. Ritim yalnız mini oyunda var; Macera yetenekleri `mazeAbility` sarmalayıcısında kapalı; vantilatör şalteri yön değiştirmek yerine rüzgârı kapatıyor; bantlar tek global ters çevirme durumunu kullanıyor; portallar sabit eşleşiyor; 200. bölüm yükselen sudan kaçış olmadan bitiyor.
**Kabul:** Kalan her mekanik için 3 öğretici bölüm, çözücü ve gerçek-oyun bot doğrulaması; final kaçış akışı 200. bölümden sonra tamamlanır. Var olan 101–200 bölüm aralığı korunur; yeni mekanikler ilgili dünyaların başlangıç bölümlerine yerleştirilir.
**Yapılan:** `@` yön değiştiren vantilatör, kurallı Macera `İleri atıl` yeteneği, A/B grubu yerel bantlar (`V`/`C`), B şalteriyle çoklu portal döngüsü ve 200 sonrası yükselen su kaçış sekansı eklendi. Çözücü parser’ları ve gerçek oyun akışları eşlendi. Öğretici/final veri zinciri 164/168/170, 188/189/190 ve 191/196/200 bölümlerinde korunuyor. `tests/gfaztest.py`, build ve YAPI denetimi geçti.

### [x] Faz H1 — Kontroller ve erişilebilirlik (Faz 5) — 9 Aralık 2026
**Yapılan (uygulama notları):** `src/sa_erisim.js` (build.py'de `sa_story.js`'den sonra).
- Renk körlüğü simgeleri: `mazeObjSvg` sarılır; renkli `pplate`/`pdoor`/`detector` SVG'lerine şekil eklenir (yeşil ●, mor ▲, turuncu ■). Ayar `store.cbSymbols` (`tglCb`, varsayılan açık).
- Yön tuşu (pad) konumu: Ayarlar → Kontroller altında Sol el / Orta / Sağ el (`store.hand`, `body.el-sol|el-sag`); yatayda pad tahtanın soluna/sağına geçer. Kaydırma ve kenar okları zaten vardı (`store.controls` edge/pad).
- Oyun kolu (Gamepad API): 1. kol mavi kahraman (oklar), 2. kol turuncu kahraman (WASD); tek kolla ikili bölümde A ile kahraman değişir ve yön aktif kahramana gider. A = değiştir / menüde seç, B = geri al / menüde kapat, X = ipucu, Y = yetenek, Start = duraklat, Back = yeniden başlat; menülerde yönlerle odak gezer. Tuş olayları klavye işleyicisine gönderilerek yapılır (tek kontrol yolu).
- Test: `tests/erisimtest.py`.

### [x] Faz H2 — İngilizce dil desteği — 9 Aralık 2026
**Tasarım:** `src/sa_dil.js` — `store.lang` ("tr"/"en", ilk açılışta tarayıcı dili). Türkçe metin kaynakta kalır; İngilizce sözlük (`DIL_SOZLUK`: tam metin → çeviri, ve `DIL_KALIP`: `"Bölüm (\d+)" → "Level $1"`, ipuçları, HUD, hikâye başlıkları, mini oyun ve online iletiler). Çevirmen: `MutationObserver` metin düğümlerini ve `aria-label`/`title`/`placeholder`/`alt` niteliklerini sözlükten çevirir (oyun kodu değişmez). Bölüm adları/girişleri (`levels.json` name/intro), hikâye (`STORY`), dünya adları ayrı tablolarla. Kişisel metinler yalnız kişisel sürümde; genel sürümde `CONTENT` karşılıkları da sözlüğe girer.
**Adımlar:** 1) Metin çıkarıcı `tools/metin_cikar.py` (sa_body.html + JS dizgeleri → `levels/metinler.json`). 2) Çeviri birleştirici `tools/ceviri_birlestir.py` → `levels/dil_en.json` (1579 girdi). 3) Ayarlar → Dil (`#langPick`). 4) Test: `tests/diltest.py` İngilizcede ekran taraması + taşma + 100 Macera + 21 hikâye + TR↔EN geçişi.
**Kabul:** Ana ekranlar, ayarlar, oyun HUD'u, sonuç, Macera bölüm adları ve hikâye İngilizce; taşma yok; test_all ✅.
**Yapılan (uygulama notları):**
- `src/sa_dil.js` (`tools/build.py` içinde `DIL_SOZLUK_JS` + `sa_dil.js` olarak `sa_genel.js` sonrasına eklenir). `dilNorm` hem oyuncunun verdiği kahraman adlarını (`NM`) hem de kaynakta sabit kalmış `"Bulut"`/`"Güneş"` adlarını `{A}`/`{L}` yer tutucularına çevirir; satır içi etiketler (`<b>`) arasındaki boşluklar korunur, `#erHand` içindeki `"Orta"` düğmesi bağlamsal olarak `"Center"` olur.
- `src/sa_app_head.js` ve `src/sa_genel.js`: ilk açılış dili `en` ise ve özel isim girilmediyse varsayılan adlar `"Cloud"` / `"Sun"` olur; `dilSec` özelleştirilmemiş varsayılan adları `Bulut`/`Güneş` ↔ `Cloud`/`Sun` olarak günceller.
- `src/maze_v3.css`: 420 px altında `.game-title small` (`🧭 ADVENTURE · LEVEL 101`) tek satıra sığacak şekilde ayarlandı.
- Test: `tests/diltest.py` son taraması (`DILSONUC OK`: 1.422 görünür metin, 0 çevrilmemiş, 0 taşma, 0 hata); `tools/test_all.sh` içine eklendi. Dar başlık alanında bölüm türü yerine kısa simge + bölüm numarası kullanılır.
- (10 Aralık 2026: `ceviri/arsiv_2026_12_09/` eski kişisel metinler içerdiği için silindi.) Kaynak girdi/çıktı parçaları `ceviri/arsiv_2026_12_09/` altına, çeviri talimatı `plan/CEVIRI_TALIMATI.md` konumuna taşındı. Bunlar çalışma arşividir; sonradan gözden geçirilmiş çevirileri ve ek sözlük girdilerini içeren kanonik dosya `levels/dil_en.json`'dır. Arşiv parçalarından birleştiriciyle doğrudan üretmek kanonik sözlüğü eksiltir.

### [x] Faz I — Bağımsız online (Faz 6) — 10 Aralık 2026
**Kapsam:** claude.ai oda API'sine bağlı mevcut online akışını bağımsız taşıma katmanına ayırmak; WebRTC eşler arası oda kodu, yeniden bağlanma ve mini oyun aktarımı.
**Başlangıç denetimi:** `src/sa_online.js` içinde oda kodu, sıra numaralı giriş kuyruğu, host snapshot'ı, konumlanan misafir durumu ve bölüm geçişi mevcut. Eksik parça, `window.claude.use("room")` yokken kullanılacak bağımsız sinyalleşme/taşıma sağlayıcısıdır.
**Kabul:** Claude oda API'si olmadan oda oluşturma/katılma, bağlantı kopup yeniden bağlanma, Macera ve mini oyun durum senkronu; iki tarayıcı botu.
**Uygulama notları:** Faz I kilidi alındı. Windows uyumluluğu için online bot testindeki sabit `/tmp/advbot.py` yolu ve UTF-8 okuma düzeltildi. Edge ile iki sekme online denemesi 101/142/172/194 Macera bölümlerinde `ERR []` ve host/guest tamamlandı. Ücretsiz Render Web Service kuruldu: `https://labirent.onrender.com/healthz` → `{"ok":true}`. İstemci, Claude oda API'si yoksa bu WebSocket relay'e (`wss://labirent.onrender.com`) düşecek şekilde bağlandı. Render ücretsiz servisleri boşta uyuyabildiği için istemci yeniden bağlanması zorunlu; gerçek iki cihaz online kabul testi sonraki kontrol adımıdır. Android/iOS, imzalama ve mağazalar son aşamaya ertelendi.
**Canlı bağlantı düzeltme işi (9 Aralık 2026):** Kullanıcı iki ayrı tarayıcıda aynı oda kodunda bekleme sorunu bildirdi. İstemci artık `joined` onayı gelmeden odayı hazır saymıyor; `full`, rol çakışması ve bağlantı hataları görünür hata veriyor. Sunucu ping/pong ile kopuk soketleri temizliyor, eski istemcilerin rol bilgisini ilk varlık mesajından tanıyor ve durum yamalarını oyuncu bazında birleştiriyor. Oda ekranı Render servisini önceden uyandırıyor. `tests/live_online_smoke.py` Opera+Brave ve Edge+Brave ile iki ayrı süreçte host/guest bağlantısını, 2 saniye altı bağlanmayı ve üçüncü oyuncuda oda dolu yanıtını doğruluyor. Yerel relay testi onay, durum birleştirme, eski istemci uyumu, kapasite ve temizlik kontrollerinde başarılı. Faz I kabulü tamamlandı.

### [x] Faz J — GitHub ve ücretsiz web yayını (Faz 0 + 9)
GitHub public repo ve GitHub Pages ücretsiz statik yayın kuruldu. Depo: https://github.com/aligok-developer/labirent · Pages: https://aligok-developer.github.io/labirent/ . Pages build durumu `built`; canlı smoke kontrolü HTTP 200 ve giriş başlığı `Labirent` olarak doğrulandı. `tests/diltest.py` ve `tests/gfaztest.py` başarılı. Bağımsız online sinyalleşme için ücretsiz Render Web Service Faz I'in kalan dış-hesap adımıdır. Özel alan adı, Android/iOS imzalama, Play/App Store ve ücretli mağaza işleri bütçe oluşunca yapılacak.

### [x] Faz K1 — Mobil web yetenek çarkı — 10 Aralık 2026
Macera `İleri atıl` yeteneğinin dokunmatik düğmesi görünür; çarktan yön seçilince kahramanın bakış yönü ve atılma yönü güncellenir. Çevrim içi misafir yön seçimini ev sahibine iletir. `tests/abilitymobiletest.py`: 390×844, 44×44 px düğme, yön seçimi ve iki karo atılma geçti.

### [x] Faz K2 — 1–200 çevrim içi hikâye kampanyası ve görünüm eşitlemesi — 10 Aralık 2026
1–100 birlikte oynama ile 101–200 Macera tek çevrim içi kampanya akışıdır. İlk sahne 1. bölümde açılır; host ve misafir ilk bölümde aynı seed, grid ve nesne imzasını alır. Dünya geçişi hosttan misafire eşitlenir. Oda sahibinin karakter ve hayvan görünümünü misafir de kullanır. `tests/hikayeonlinetest.py` ve `tests/onlinetest.py` iki tarayıcıda geçti.

### [x] Faz K3 — Web yayını kalite taraması — 10–11 Aralık 2026
L6–L10 kapsamlarında tamamlandı: ipucu botu (100/100 + 74/74 sapma), tam Macera botları (100/100), S1 denetimi (1.200/1.200), editör/atölye görsel taramaları, GitHub Pages + Cloudflare Pages yayınları ve canlı çok tarayıcılı online testleri yeşil. (Eski `FAZ_K_*` anlık belge kopyaları tek kaynak ilkesi gereği temizlendi.)

**Kapsam notu:** Harita şu anda tek katmanlı `grid[y][x]` kullanıyor. Kediye eklenen sıçrayış aynı katmanda tek duvarı aşar; alt/üst katman arasında gerçek geçiş için çok katmanlı harita ve editör/veri biçimi tasarımı gerekir. Bu bölüm dikey katlı harita olarak mı, yalnız evcil hayvanın kullanacağı ayrı üst geçit olarak mı tasarlanmalı, henüz kararlaştırılmadı.

### [x] Faz K5 — Kişisel içeriğin tamamen çıkarılması ve tam denetim düzeltmeleri — 10 Aralık 2026
Kullanıcı kararı: kişisel sürüm yalnız arşivde; genel projede parti ve kutlama dahil hiçbir kişisel içerik kalmaz.
- **Çıkarılanlar:** `src/sa_party.js` derlemeden ve projeden çıkarıldı (parti ekranı, kutlama yazısı, mektup, parti kedileri). 100. bölüm finali (`ovBirthday`, pasta, kutlama melodisi `BIRTHDAY_TUNE`/`playBirthdaySong`), başlıktaki parti düğmesi, `giftUnlocked/partySeen/coopPartySeen` kayıt alanları, kişisel şarkı/çalma listesi sistemi (`BLUE_HAIR_AUDIO_FILE`, `customSongs`, `loadBlueBuffer`, gizli "Özel melodi" ayarı, `KL_GENEL` bayrağı) silindi. "Kalp" dünyasının arka plan müziği artık kutlama melodisi değil, kendi dizisi (`WORLD_MUSIC.heart`). 100. bölüm bitince normal sonuç ekranı.
- **Genelleştirilenler:** Dünya 5 gerçek şehir adı yerine "Şehir Sokakları" (Meydan, Uzun Cadde, Göl Parkı, Metro İstasyonu, Saat Kulesi, Kütüphane, Çarşı, Gece Parkı, Eski Sokaklar, Şehrin Kalbi); iki kişilik "Şehir Buluşması". Dünya 10 → "Festival Kalbi" (Festival Sabahı, Şeker Kokusu, Fenerler Yanıyor, Sürpriz Kutusu, Festival Gecesi). Evcil hayvan adları genelleştirildi: Boncuk, Minnoş, Karamel (eski kayıtlar bozulmasın diye koddaki iç kimlikler değişmedi; oyunda görünmez). Rock dünyasının İngilizce adları Türkçe. Bölüm 20'nin yinelenen adı "Mağaranın Sırrı".
- **Denetimden düzeltilenler:** Atölye'de "Vazgeç" düğmesini tuvalin örtmesi (katman sırası), Macera duraklatmada "Kalan süre 16666666:40" (artık süre + ★ hedefi), Macera'da H tuşu ipucu açıyor, Macera ad/girişleri oyuncu adlarıyla (`TX`), `TX`/`nameDat` "-nki" eki ve harfle bitmeyen adlar (`nameCore`), 3. yıldız kuralı metni, elmas/mücevher, buz bloğu, kum saati, Rüzgâr, şalter/kol, ev sahibi/oda sahibi, `levels.json` 17 giriş (yazım, tekrar #114/#118, harita uyumsuzluğu #158, "durak taşı"), mini oyun kart metinleri kurallarla uyumlu, oyuncu seçimi sayıları (200 bölüm), günlük labirent tarihi okunur biçimde, ipucu duyurusu ("düşüldü"), isim penceresinde tek hitap ve gerçek ad uyarısı.
- **Erişilebilirlik/okunabilirlik:** HUD etiketleri 7 px → 10 px, tahta ad etiketleri en az 10 px, her ekranda `role="main"` ve `h1`, "Nasıl oynanır" listesi klavyeyle kaydırılabilir, bölüm düğmelerinin adı görünen metinle başlar (WCAG 2.5.3), emoji/renk/düzenle/mini oyun düğmelerine anlamlı adlar (renkler "mavi" gibi okunur), Geri al/Yinele etiketleri, `aria-pressed`. "Nasıl oynanır" sayfasına Macera bölümü (16 mekanik); bildirim simgeleri (sensör, su) düzeltildi.
- **Diğer:** Birlikte Oyna ve düzenleyici ekranlarındaki yatay taşma (360–390 px), yeni görünümde çizim DPR'si en fazla 2 (telefonda 2–3 kat hızlı), meta açıklama + Open Graph etiketleri.
- **Açık kalan (kullanıcı kararı):** Uygulama kimliği ve paket adı eski oyun adını taşıyordu → 10 Aralık'ta (L5) `io.github.aligokdeveloper.labirent` ve `labirent-*` yapıldı. Atölye'de çok sayıda 34–40 px çip (dokunma hedefi önerisi 44 px) ve 11–12 px yardımcı yazılar.

### [x] Faz K4 — Online sağlamlık, davet bağlantısı, genel sürüm için sarılma — 10 Aralık 2026
Kullanıcı isteği (Claude). Denetim: `claude/online-denetim.md` (proje belgeleri).
- **Anında gönderim + trafik:** Ev sahibi, partnerin hamlesini işler işlemez ve kendi hamlesinden hemen sonra durumu yollar (110 ms tur beklenmez). Saat alanları (`wispClock`, `secMs`, `worldMs`) tek başına gönderim sebebi değil; durum yalnız değişince, en geç 1 sn'de bir; yalnız değişen alanlar (5 sn'de bir tam durum, yeni/geri gelen partnere hemen tam durum). Misafir onaylanan hamleleri tekrar yollamaz (`ia`/`is`). Ölçüm (yerel): misafir adım gecikmesi 120–165 → 31–84 ms; boşta trafik 5 sn'de 74 KB → ~2,7 KB.
- **Davet bağlantısı:** `…/#oda=KOD`; ev sahibinde 📤 Davet gönder (navigator.share) ve 🔗 Bağlantıyı kopyala. Bağlantıyla açılınca doğrudan Birlikte Oyna'da davet kartı. Windows paketi/claude.ai'den paylaşılan bağlantı herkese açık Pages adresini kullanır. Aynı sekmede sayfa yenilenirse "↩ Odaya geri dön".
- **Kopma ve korumalar:** İstemci 4 sn'de bir ping; pong destekleyen sunucuda 9 sn sessizlik = kopuk (yarım açık bağlantı ~12 sn'de algılanır, önce dakikalar). Görünür olunca ve `online` olayında anında yoklama/yeniden bağlanma; artan bekleme (1,5–6 sn). Bağlanırken "Vazgeç/Odadan çık". Oyun içi bağlantı göstergesi (`#netChip`: bağlı + ms / yenileniyor / partner yok / partner ayrıldı). Partner kopunca ya da uygulamayı arka plana alınca (ve ev sahibi arka plandayken) oyun bekletilir, bekleme sırasındaki eski hamleler uygulanmaz. Ev sahibi sayfayı yenileyip dönerse misafir oda ekranına alınır.
- **Sunucu (`online/server.js` v2):** ping/pong; aynı oturum kimliğiyle (`pid`, sekme başına) yeniden katılan oyuncu eski kopuk soketin yerine geçer (partnere "ayrıldı" gitmez); yeni misafir yanlış koda `no-room` alır (eski istemciler eskisi gibi); yalnız yama iletilir; ileti hız sınırı (40/sn, 80 yığın), IP başına 16 bağlantı ve dakikada 40 katılma; isteğe bağlı `ALLOWED_ORIGINS`; kapanışta 1012 ile istemcilere yeniden bağlan sinyali. Eski istemcilerle uyumlu. **Yayın için Render'da yeniden kurulum (deploy) gerekir.**
- **Genel sürüm temizliği (romantik içerik):** Öpücük tamamen kaldırıldı; buluşma sahnesi yan yana gelip iki kez sevinçle hoplama (`hug-lean-*`), kalp yağmuru yerine ⭐ ve 🎉, ses `playHug` (neşeli hop melodisi). "Sevdiğin/sevdiğine" → "arkadaşın/arkadaşına", görünür "partner" → "arkadaş", Kavuşma metni → "Buluştunuz". Kalp işaretleri → 👫/🤝/😺/✨. Online emojiler: 👋 🎉 👍 😂 👀 🆘. Dünya/bölüm adları: Portal Aşkı → Portal Çılgınlığı, Sonsuza Dek → Büyük Final (Söz, Cesaret, Hatıralar, Yol Arkadaşı, Uzaklar Yakın, Buluşma, İki Kahraman, Sonsuz Yol, Fenerler, Final), kutlama sabahı adı → Kutlama Sabahı, Sonsuza Kadar → Son Kapı. 100. bölüm finali: 🏆, zafer sesi (kutlama melodisi yok). Kalp, oyunun hedef nesnesi olarak (kalbe ulaş, kalp anahtarı, Kalp Avı) kaldı. İngilizce sözlük aynı şekilde güncellendi; `tools/metin_cikar.py` envanteri yenilendi. Kişisel sürüm yalnız masaüstündeki arşivde (projede yok).
- **Ekran taşması:** Birlikte Oyna ekranı 390 px telefonda 21 px yana taşıyordu (ızgara öğeleri içeriğe göre genişliyordu); `minmax(0,1fr)` + `min-width:0` ile giderildi.
- **Testler:** yeni `tests/relayprotocol.cjs` ve `tests/onlinerelaytest.py` (gerçek relay + iki profil: davet, yanlış kod, gecikme, trafik, bekletme, SIGSTOP ile yarım açık bağlantı, relay yeniden başlatma, yenileyip dönme) `test_all.sh`'ye eklendi. `relaycapacity.cjs` IP sınırını gevşeterek çalışır.
- **Misafir hareket tahmini:** Misafir kesin güvenli adımları (boş zemin, elmas/anahtar/kristal/plaka; düşman/sandık yok, buzda değil) ev sahibini beklemeden çizer; ev sahibi yalnız *işlediği* hamleleri onaylar (`ia`), misafir onaylanmamış adımları her durumda yeniden uygular, tahmin edilemeyen adımdan sonra onay gelene kadar tahmin yapmaz. 150 ms gecikmeli relay ile görüntü gecikmesi ~300 ms → ~20–90 ms; 30 hızlı karışık tuştan sonra iki taraf aynı kare.
- **Aynı ağdaki odalar:** Relay'de "Açık odalar" yerine `GET /nearby`: aynı genel IP'deki bekleyen odalar (aynı Wi-Fi'daki iki cihaz). Aynı IP'den 3'ten fazla oda varsa (okul/yurt ağı, mobil operatör NAT'ı) yabancılar görünmesin diye liste boş.
- **claude.ai ↔ web/Windows:** claude.ai'de relay'e 2,5 sn içinde ulaşılabiliyorsa ortak relay kullanılır (herkes aynı odalarda buluşur); ulaşılamazsa Claude oda API'si. Testler (`tests/mockroom.js`) `__klPreferClaudeRoom` ile sahte odada kalır.
- **Kullanıcıya kalan tek adım:** Frankfurt'ta yeni Render servisi (hesap gerekir) — `online/render.yaml` başındaki talimat. Origin kısıtı (`ALLOWED_ORIGINS`) bilerek kapalı: Windows paketi/claude.ai kökenleri bozulmasın.

### [x] Faz L6 — Cloudflare Edge Tam Geçişi (Relay + TURN + Pages) ve Tasarım Temeli — 11 Aralık 2026
**Kapsam:** Sıfır uykulu `online/cf_worker.js` + Durable Objects WebSocket Hibernation + kısa ömürlü Cloudflare Calls TURN (`/ice` fallback) + `<link rel="preconnect">`, `dist/index.html` için **Cloudflare Pages** hızlı kenar yayını (`https://labirent.pages.dev/`, `docs/index.html` ile eşit), çevrimdışı Lucide vektör simge seti (`src/semboller.svg` `#ui-*`), HD `hdLightmap()` dikdörtgen taşma hatası (`src/sa_hd.js`) ve `#langPick` dikey yığılma (`src/sa_dil.js`) düzeltmeleri.
**Doğrulama (11 Aralık 2026):** Worker + TURN gizli anahtarları canlıda (`/healthz` `ok:true, edge:"cf", turn:true`, 53–68 ms; `/ice` 3 ICE sunucusu, ~66 ms; canlı WS aktarım RTT medyan ~54 ms); `https://labirent.pages.dev/` canlı HTTP 200 (`cf-ray: *-IST`); yerel protokol + kapasite + 7 E2E online testi tam geçti (`relayprotocol`, `relaycapacity` 500 oda / 1000 bağlantı, `onlinewaketest`, `onlinepredtest`, `onlineminitest`, `onlinerelaytest`, `onlinep2ptest` medyan P2P 54,5 ms, `onlinetest`, `hikayeonlinetest`).

### [x] Faz L7 — Rastgele Labirent Fizik Doğrulaması, Sıkışmasız Buz/Lav ve Kalite Standartları — 11 Aralık 2026
**Kapsam:** Kullanıcı geri bildirimindeki 3 üretim hatasını çözmek ve `plan/OYNANIS_STANDARTLARI.md` sözleşmesini yükseltmek:
1. Labirentin çeyreğine gelmeden bitmesini önlemek (`SA` `MAZE_MODES` `minGoalDistance` `12/16/20`, Bölüm 3+ için `minGoalPathFor` `18/22/26`, `minPathTurns >= 5`, `minCollectibleBranches >= 2`).
2. Kapı/şalter anahtarının kapı dibinde veya ana koridor üstünde doğmasını tamamen engellemek (`minKeyGatePathGap >= 5`, `minKeyGateBfsDist >= 7`, `minKeyGateManhattan >= 3`, kesin yan-dal yerleşimi; altın anahtar-sandık arası BFS `>= 8`).
3. Yatay buz/bant kayması veya lav yüzünden dikey çıkışa dönememe/sıkışma hatalarını düzeltmek: `ice`/`belt`/`lava` yalnız 2 komşulu düz duvarlı koridorlara kısıtlandı, runtime `moveMazePlayer()` buz kayması lav/zehir öncesinde duruyor (`!isGunes`), her harita `verifyMazePhysics` tam durum-uzayı çözücüsünden geçiyor.
**Doğrulama (11 Aralık 2026):** `tests/fiziktest.py` (`checked: 300, errs: []`, `FIZIKTEST OK`), `tests/gameplaytest.py` (`total: 10200, failures: [], repeats: []`, `OYUNSTANDARTSONUC OK`), `tests/s1audit/run.py` (`12/12` `bad 0 / 100` = 1.200 harita), `tests/advbot.py` (`w11_final`–`w20_final` 100/100 Macera bölümü) ve `tests/ipucutest.py` (100/100 bölüm + 74/74 sapma) tam geçti.

### [x] Faz L8 — Simetrik Editör & Karakter Atölyesi, Tasarım Sistemi ve Çok Yollu Canlı Doğrulama — 11 Aralık 2026
**Kapsam:** `plan/TASARIM_SISTEMI.md` (**Smoked Obsidian & Carved Brass Diorama**) ile neon/indigo/emoji UI kalıntıları kaldırıldı; `#screenEditor` eşit 2 kolonlu düzen + 4 sütunlu araç gridi + SVG araç simgeleri (`ED_CUSTOM_SVG`), `#ovSkin` (Atölye) çakışmayan tam boy canlı önizleme (`aspect-ratio: 16/22`) ve simetrik araç ızgarası ile yenilendi; commit standardı `plan/BASLA.md` içine eklendi (`<Kapsam>: <Büyük harfle başlayan net Türkçe özet>`) ve depo geçmişi bu standarda getirildi.
**Doğrulama (11 Aralık 2026):** `yapi_denetle.py`, `diltest.py` (`esiz=1235, cevrilmemis=0, tasma=0`), `hdtest.py`, `erisimtest.py`, `mobiltest.py` (8 cihaz/yön), `sweep.py` (`ERR none`, 0 yatay taşma), `minitest.py`, `gfaztest.py`, `shadowtest.py`, `animaltest.py`, `abilitymobiletest.py`, `muziktest.py`, `hikayetest.py`; canlı `https://labirent.pages.dev/` üzerinde `live_online_smoke.py` (2,53 sn) ve `canlitest.py` (`oda_kurma_sn: 0.48`, `katilma_sn: 1.29`, P2P doğrudan hamle 6–25 ms, `CANLI OK chromium→chromium=ok`). *(Not: Windows oturumu nedeniyle Linux-özgü `webkittest.py` ve `Electron` xvfb testi atlandı.)*

### [x] Faz L9 — Atari Obsidyen Bütünlüğü, Tekrar Temizliği ve Ekran Sadeleştirmesi — 11 Aralık 2026
**Kapsam:** 18 ekran ve modal boyunca kalan tüm mor/indigo ve gökkuşağı UI kalıntıları temizlendi (`theme.css`, `sa_base.css`, `maze_v3.css`, `sa_story.js`, `sa_hd.js`): `#mazeGrid` gökkuşağı `::before` halesi kaldırıldı, tüm `world-band`, `.action-dial`, `.pick-card` (kartuş aksan şeritli), `.level-map`/`.map-node`, `.solo-list`, `#ovBoard` aktif sekme/zorluk düğmeleri, `#ovLook` (`2` sütunlu Atölye bağlantılı), `#ovSettings` (ölü gizli melodi satırı + artık `</div>` ve yinelenen kontrol sınıfları temizlendi; 3 sütunlu zorluk satırı), `#ovContinue` (`#ui-gem`) ve `home-console-open` sınıfları tek Obsidian/Brass kimliğine birleştirildi. Oyun başlangıç şeridi `.maze-stage-banner` alt kenara indirilerek tahtayı kapatması önlendi; `#edgeCoach` banner ile çakışmıyor; `#touchHint` dokunmatik cihazda `WASD` metnini gizliyor; `Escape` ile ek katmanlar (`ovPlayers`, `ovCollection`, `ovBoard`, `ovMini`, `ovLook`, `ovSkin`) kapanıyor. Ölüm/kalan CSS kuralları (`mode-tabs`, `mode-tab`, `level-node`, `title-modes`, `mode-big`) kaldırıldı; `semboller.svg` + `WORLD_ICONS` / `MINI_ICONS` vektörleriyle arayüz kromundaki işletim sistemi emojileri temizlendi.
**Doğrulama (11 Aralık 2026):** `yapi_denetle.py` (`YAPI OK`), `relayprotocol.cjs`, `relaycapacity.cjs` (`500/1000`), `diltest.py` (`esiz=1212, cevrilmemis=0, tasma=0`), `hdtest.py`, `erisimtest.py`, `mobiltest.py` (`8/8`), `sweep.py` (`pc ERR none`), `fiziktest.py` (`300/300`), `gameplaytest.py` (`10.200/10.200`), `gfaztest.py`, `minitest.py`, `shadowtest.py`, `animaltest.py`, `abilitymobiletest.py`, `muziktest.py`, `hikayetest.py`; 7 online E2E testi (`onlinewaketest`, `onlinepredtest`, `onlineminitest`, `onlinerelaytest`, `onlinep2ptest` medyan P2P 49,5 ms, `onlinetest`, `hikayeonlinetest`); `ipucutest.py` (`74` sapma), `s1audit/run.py` (`1.200/1.200`), `advbot.py` (`w11_final`, `w12_sorted`, `w13_final`–`w20_final` `100/100`); `dist/index.html` = `docs/index.html` (`SHA-256` eşit). *(Not: Windows oturumu nedeniyle Linux-özgü `webkittest.py` ve `Electron` xvfb testi atlandı.)*

### [x] Faz L10 — Yürüyüş/Animasyon Onarımı, Stil Adlandırma, Atölye Tasarımı ve Ölü Kod Temizliği — 11 Aralık 2026
**Kapsam:**
1. **Karakter Yürüyüşü ve Animasyon (`sa_hd.js`, `sa_hero.js`, `sa_stil.js`, `sa_anim.js`):** Tek karelik dur-kalk adımlarda oluşan bacak ışınlanması (`a.walkAmt` yumuşatma zarfı ve `a.parity` sol/sağ adım sırası), yeni bölüm açılışında eski koordinat sıçraması (`a.gameRef !== mazeGame`), duruş sonrası ani dönüş (`turnK` + `blink`), `hdDrawChibiV1` yan yürüyüş kol/gövde sıralaması, `stilBlok` tek parça sabit ayakkabı çubuğu, `stilOyuncak` kalça kopması, `stilGercekci` dikey yürüyüşte donuk bacaklar, `stilPiksel` `-w1/w2/w3` kare önbellek yüklemesi ve Klasik yan yürüme (`sa_anim.js` `w1/w3` zıt adım) düzeltildi.
2. **Stil Adlandırmaları ve Görünüm (`sa_stil.js`, `sa_hd.js`, `sa_dil.js`, `dil_en.json`):** `STIL_LIST` net ve tutarlı adlara geçirildi (`Yumuşak Chibi`, `Çizgi Roman`, `Klasik Chibi`, `Retro Piksel`, `İnce Figür`, `Küp Blok`, `Oyuncak Figür`); `#ovLook` kipleri `Piksel Modu` / `HD Görünüm` ve arenalar `Taş Diorama` / `Pastel Defter` / `Gece Feneri` olarak adlandırıldı.
3. **Karakter Atölyesi (`#ovSkin` — `sa_body.html`, `sa_skin.js`, `sa_skin_gen.js`, `sa_stil.js`, `maze_v3.css`):** Mobil alt aksiyon çubuğu taşma/üst üste binme hatası `2` sütun + tam genişlik `Kaydet` ızgarasıyla giderildi; `Hazır` modunda gereksiz piksel tuvali gizlenip `11` sütunluk tam genişlik önayar ızgarası açıldı (`#skinPreview` `Çiz` sütununun altına taşındı); `#skinStilPrev` (`Oto / Ön / Yan / Arka` açı düğmeleri + dokununca zıplama + `Bulut`'un mavi saç tutarsızlığı düzeltmesi) zenginleştirildi; kıyafet/aksesuar/yüz düğmelerindeki `22+` sistem emojisi temizlendi.
4. **Geçişler, Düğmeler ve Ölü Kod Temizliği (`sa_base.css`, `sa_online.js`, `sa_app_tail.js`, `sa_adventure.js`, `sa_mini.js`, `maze_v3.js`, `sa_skin_gen.js`):** `.screen:not([hidden])` ekran giriş geçişi ve `#mazeGrid.has-collected-heart` bölüm sonu parlaması eklendi; `#screenCoop` sağ kontrol kartına tuş başlıkları ve tekil `"Tüm bölümler · 1–200"` düğmesi konuldu; gezinme düğmelerindeki emojiler temizlendi; kullanılmayan fonksiyon (`getMazeWorld`, `renderMazePreview`, `chEmoji`, `hslHx`, `hueToward`) ve ölü CSS kuralları (`.maze-goal-portal`, `.is-clearing`, `.file-btn`, `.title-orb`) kaldırıldı.
**Doğrulama (11 Aralık 2026):** `yapi_denetle.py`, `relayprotocol.cjs`, `relaycapacity.cjs` (`500/1000`), `SHA_MATCH True` (`dist` = `docs`); `diltest.py` (`esiz=1168, cevrilmemis=0, tasma=0`), `hdtest.py` (`HDSONUC OK []`), `erisimtest.py`, `mobiltest.py` (`8/8`), `sweep.py` (`pc ERR none`), `fiziktest.py` (`300/300`), `gameplaytest.py` (`10.200/10.200`), `gfaztest.py`, `minitest.py`, `shadowtest.py`, `animaltest.py`, `abilitymobiletest.py`, `muziktest.py`, `hikayetest.py`; `7` online E2E testi (`onlinewaketest`, `onlinepredtest` `3–10 ms`, `onlineminitest`, `onlinerelaytest`, `onlinep2ptest` medyan `85.5 ms`, `onlinetest`, `hikayeonlinetest`); `ipucutest.py` (`74` sapma), `s1audit/run.py` (`1.200/1.200`), `advbot.py` (`100/100`). *(Not: Windows oturumu nedeniyle Linux-özgü `webkittest.py` ve `Electron` xvfb testi atlandı.)*

### [x] Faz L11 — Karakter Atölyesi & Stil Yenilemesi, Çift Kanallı WebRTC P2P (`kl-rt`), Görsel Pürüz & Depo Temizliği — 11 Aralık 2026
**Kapsam:**
1. **Karakter Atölyesi (`#ovSkin`), Stil Adlandırması & `#ovLook` Eşitlemesi (`sa_stil.js`, `sa_skin.js`, `sa_hero.js`, `sa_hd.js`, `sa_body.html`, `maze_v3.css`):**
   - `STIL_LIST` adları net, tutarlı ve tekrar içermeyecek biçimde güncellendi (`Pastel Boyama`, `Çizgi Roman`, `Mini Karikatür`, `Piksel Sanatı`, `Uzun Figür`, `Küp Blok`, `Oyuncak Figür`).
   - `#ovSkin` `Vazgeç` (`#skinCancel`) artık açılıştaki stil + görünüm (`origLook`) değişimini de gerçek anlamda geri alır; çip seçimi diske yalnızca `Kaydet` anında yazılır.
   - `↶ Geri al` / `↷ Yinele` artık hem `Hazır` hem `Çiz` kipinde görünür ve piksel ızgarasıyla birlikte `recipes[ch]` tarifini de geri yükler (`skinSnapshotFor`).
   - Önizleme (`#skinStilPrev`) her zaman `Ön` bakışla başlar (`STIL_AT.openAt`), uzun stiller için dinamik ölçek kullanır; `Hazır → Çiz` geçişinde `stilAtolyeLook` tarifi düşürmez.
   - `STIL_ACC` ile `sa_hero.js` / `sa_stil.js` üzerinde tüm aksesuarlar (`kulak`, `hale`, `kulaklık`, `kanat`, `cadı`, `aşçı`, `kask`, `parti`, `bant`, `kayak`, `taç`, `gözlük`, `kurdele`, `şapka`) ve `L.skirt` etek/cüppe çizimleri bütün HD stillerde desteklendi.
   - Desktop (`1280×860` `Çiz` tuvali + açı önizlemesi sığacak biçimde dinamik `skinResize()`) ve mobil (`390×844` yatay kompakt `.skin-stil` ve 2×2 `.skin-top`) yerleşimleri sıkılaştırıldı; `.ed-theme`, `.ed-chip` ve `.skin-top .skin-chip` hedef yüksekliği `44 px` tutuldu.
   - `#ovLook` kahraman renk/saç/aksesuar seçimleri `skinRecipes` aktifken atölye tarifiyle senkronize çalışır, `Piksel Modu`'nda etkisiz satırları soluklaştırır.
2. **Düşük Gecikmeli Çift Kanallı WebRTC & İş Akışları (`sa_online.js`, `.github/workflows/*`):**
   - `rtcStart` içinde güvenilir `"kl"` (`ordered: true`) kanalına ek olarak başlık-sırası kilitlemesi (HOL blocking) olmayan `"kl-rt"` (`ordered: false, maxRetransmits: 0`) gerçek zamanlı hareket/delta kanalı eklendi (`85 ms` unacked güvenilir yedek telafili).
   - Misafir istemci tarafı tahmini (`predFree`) Bulut için `water`, Güneş için `fire` ve kalıcı açık kapılarla genişletildi (`0 ms` yerel görsel tepki); `iceCandidatePoolSize: 4`, `0 ms` başlangıç ön ısıtması (`wakeSignalServer` / `fetchIceServers`) ve `1000 ms` mini oyun geri sayım adımı ayarlandı.
   - `.github/workflows/canli_test.yml` ve `online_keepalive.yml` içindeki eski Render URL güncellemesi mevcut `gh` OAuth belirtecinde `workflow` kapsamı bulunmadığı için bu push'a alınmadı (`Bilinen açık` olarak kullanıcı yetkisine bırakıldı).
3. **Görsel Pürüz, Erişilebilirlik, Ölü CSS ve Depo Temizliği:**
   - `sa_erisim.js` içinde SVG `<use href="#ui-...">` düğmelerinin `[href]` seçicisiyle karışmasını önleyen `a[href], area[href]` ve `offsetParent != null` düzeltmesi (`menuFocus: True`).
   - `semboller.svg` çift `#ui-gem` tanımı kaldırıldı; `.maze-toast` HUD çakışması giderildi (`top: 148px` masaüstü, `52px` yatay); `theme.css`, `sa_base.css`, `maze_v3.css` içindeki kullanılmayan eski CSS sınıfları (`.home-*`, `.arcade-screen`, `.world-tabs`, `.coop-cta`, `.maze-love-note`, `.ability-wheel-dirs`, `.hero-edit`, `.title-row`) ve `maze_v3.js` ölü `oc()` temizlendi.
   - Kök `11-labirent/` altındaki geçici/eski artıkları (`_calisma`, `online`, `canli_shots`, `labirent_esitle.*`), `stash@{0}`, `ceviri/arsiv_2026_12_09/`, `docs/gorsel/`, `online/render.yaml`, eski adlı v40 Windows paketi kaldırıldı; `tests/s1audit/res.json` `.gitignore`'a alındı; çok-ajan devir belgeleri (`BASLA.md`, `YOL_HARITASI.md`, `FAZ_PLANI.md`, `README.md`) güncellendi.
**Doğrulama (11 Aralık 2026, son düzenleme sonrası):** `yapi_denetle.py` (`YAPI OK`), `dist/index.html` = `docs/index.html` (`2.392.465` bayt, `SHA-256: 794a2579495343ef`); `relayprotocol.cjs`, `relaycapacity.cjs` (`500` oda / `1.000` bağlantı); `7` online E2E testi (`onlinewaketest`, `onlinepredtest` `ONLINEPRED OK` `[6, 7, 5, 9]` ms, `onlineminitest` `ONLINEMINI OK`, `onlinerelaytest`, `onlinep2ptest` medyan P2P `115,0 ms` vs relay `205,0 ms`, `onlinetest`, `hikayeonlinetest`); `hdtest` (`HDSONUC OK []`), `diltest` (`esiz=1168, cevrilmemis=0, tasma=0, hata=0`), `erisimtest` (`menuFocus: True, ERISIMSONUC OK []`), `mobiltest` (`8/8` cihaz/yön), `sweep` (`pc ERR none`), `minitest`, `gfaztest`, `shadowtest`, `animaltest`, `abilitymobiletest`, `muziktest`, `hikayetest`, `fiziktest` (`300/300`), `gameplaytest` (`10.200/10.200`), `ipucutest` (`100/100` bölüm, `74` sapma, `IPUCUSONUC OK`), `s1audit/run.py` (`12/12` `bad 0 / 100` = `1.200` harita), `advbot.py` (`w11_final`–`w20_final` `100/100` Macera bölümü); masaüstü & mobil `#ovSkin`/`#ovLook`/`#screenEditor` ekran görüntüleri temiz. *(Not: Windows oturumu nedeniyle Linux-özgü `webkittest.py` ve Electron `xvfb` testi atlandı.)*

### [x] Faz L12 — Kalan 5 mini oyun ve Final Turnuvası online — 11 Aralık 2026 (Claude)
- 10–11 Aralık'ta yazılıp push edilemeden kalan Claude işleri (yerel yedek dal) Antigravity/Gemini'nin L6–L11 tabanına taşındı: `ONLINE_MINIS` 10 kimlik (ayna, portal saklambaç, ritim, sumo, Final Turnuvası dahil). Final: ev sahibinin tur bilgisi (`miniTourInfo()` → `{i, n, w}`) `lastLv.tour` / `g.mini.tour` ile misafire gider; misafir "Tur i/3", turnuva skoru ve şampiyonu görür; sonraki turu ev sahibi başlatır (`mini-online-tour`, `mini-online-final`). Saklambaç/ebelemecede ebe işareti misafirde çizilir; Ayna'da puan ışını (`g.mini.beam`) ve ekrandaki çizgi (`g.beam`) misafirde aynı. Buton metinleri L8 tasarım diline uygun (emoji yok).
- Aynı taşımayla: bölüm üretimine üç anlam kuralı (`bypassable-blocker`, `blocker-guards-nothing`, `lava-at-junction`; L7 fizik çözücüsünün üstüne) + kahramana duyarlı `tests/bolumtest.py`; kişisel iz temizliği (kayıt anahtarı `labirent.kayit.v1` ve taşıma testi `tests/kayittest.py`, tema kimliği `sehir`, uygulama kimliği `io.github.aligokdeveloper.labirent`, sözlükte kullanılmayan eski metinler silindi) ve `tools/icerik_tara.py` (CI + test_all).
- Doğrulama: `onlineminitest.py` 10 oyun + 3 turluk final OK; `gameplaytest.py` 10.200 seed OK (en çok 18 deneme, sınır 48); `bolumtest.py` uyarısız.

### [x] Faz L13 — Online ortak duraklatma — 11 Aralık 2026 (Claude)
- Kullanıcı bildirdi: online'da biri durdurunca öbürü oynamaya devam edebiliyordu (duraklatma yalnız yerel menüydü, "Online oyunda süre durmaz").
- Çözüm (`sa_online.js` `onlineSetPause`/`readSharedPause`, `sa_app_tail.js` `openPause`/`resumeGame`): durum `pz` alanıyla (+n durdur, -n devam) karşıya gider; iki tarafta menü açılır, ev sahibi oyunu bekletir (süre ve hamleler durur), misafirin hamlesi gönderilmez; kim "Devam" derse ikisi için de sürer. Hata: ev sahibinin `netHold` bayrağı anlık görüntüyle misafire kopyalanıyordu → `SNAP_SKIP`.
- Test: `tests/onlinepausetest.py` (test_all'da).
- Gecikme notu (kullanıcı ~30 ms gördü): yerel testlerde hamle gecikmesi birkaç ms, 10 Aralık canlı çok tarayıcılı testte 9–85 ms, İstanbul ↔ ABD makineler arası ~131–147 ms. 30 ms aynı ülkedeki iki oyuncu için iyi bir değerdir; misafir hamlesi zaten yerelde anında tahmin edilir.

### [~] Faz L14 — Kusursuzluk turu (oyun mağazaya hazır olmadan önce) — 11 Aralık 2026 (Claude)
- **Kullanıcı kararı:** iOS ve Android (D1–D3) oyun kusursuz olana kadar bekler.
- **Canlı doğrulama (11 Aralık 17:40, kullanıcının bilgisayarındaki tarayıcı, yayındaki GitHub Pages):** Cloudflare aktarıcısı `/healthz` 75–117 ms (uyku yok), oda kurma 0,59 sn, katılma 0,26 sn, bağlantı `doğrudan` 4 ms; ortak duraklatma canlıda iki yönde çalıştı.
- **Bulunan ve düzeltilenler:** (1) İngilizce'de çevrilmemiş metinler: duraklatma menüsünde "≤ N hamle (M)", bölüm açılış kartında "★ ≤ N hamle", Koleksiyon'da "Solo listesi". `diltest.py` yalnız Türkçe harfli metinleri yakalıyordu → sık Türkçe sözcük listesi eklendi. (2) "Nasıl yürünür?" anlatım kartı klavyeyle hamlede kapanmıyordu (dokunmatik ekranlı dizüstünde tahta görünmüyordu) → ok/WASD ile de kapanır. (3) `canli_test.yml` ve sağlık denetimi hâlâ eski Render adresini kullanıyordu → Cloudflare; keepalive saatlik sağlık denetimine dönüştü (Cloudflare uyumaz).
- **Yeni test:** `tests/maymuntest.py` (rastgele kullanıcı: telefon/masaüstü/yatay, iki dil, görünen düğmelere ve tahtaya rastgele dokunuş + tuş; her JS hatasını son adımlarıyla yazar). 4 tohum × 2.100 adım = 8.400 adımda hata 0; test_all'da 1.200 adım.
- **11 Aralık akşam — online kusurlar (canlı çok tarayıcılı testle bulundu, hepsi düzeltildi ve canlıda doğrulandı):** (4) Firefox "5+ STUN/TURN adresi aday aramayı yavaşlatır" hatası veriyordu (aktarıcının `/ice` yanıtında 10 adres) → istemcide `trimIce` ile 4 adres (tek STUN, TURN UDP/TCP 3478, TURNS 443); aynısı `cf_worker.js`'te (wrangler deploy bekliyor). (5) Gecikme rozeti tek ölçümü ve tam durumları taşıyan yavaş kanalı ölçüyordu (rozet 332–734 ms, gerçek hamle 20–40 ms) → hamlelerin gittiği `kl-rt` kanalında, son 5 ölçümün ortancası; ısınma ölçümü atılır. Canlıda rozet artık 1–44 ms. (6) Yeniden bağlanan oyuncunun duraklatma sıra numarası eskisiyle çakışabiliyordu → katılımda sıfırlanır, süren duraklatma yeni gelene bildirilir (`onlinepausetest` 4. senaryo). (7) `canli_test.yml`: GitHub runner'ında apt kurulumu iki kez takıldı → resmî Playwright imajı (`mcr.microsoft.com/playwright/python:v1.63.0-noble`), Firefox için `HOME=/root`, Cloudflare'in Python istemcisini engellemesine karşı tarayıcı kimliği.
- **Canlı sonuç (11 Aralık 19:30, yayındaki site + Cloudflare):** chromium→firefox, firefox→webkit, webkit→chromium: oda 0,36–0,62 sn, katılma 0,24–0,28 sn, `doğrudan`, hamle 9–49 ms, sayfa hatası yok.
- **11 Aralık gece — sıradaki işler kapandı:** (8) Online kenar durumları: `tests/onlineedgetest.py` (misafir sekmesi aniden kapanır → ev sahibi süreyi tutar, yeni sekmede `coopRejoin` aynı bölüme döner, hamleler ve konumlar eşit; ev sahibi yenilenir → `.coop-continue` ile aynı bölüm). Chrome'un çevrimdışı öykünmesi localhost'u kesmediği için o senaryo bunlarla değiştirildi. (9) Firefox: `canli_test.yml` ile 3 tarayıcı çiftinde canlıda doğrulandı. (10) Hazır galeri: Atölye'deki hazır karakter kartları seçili stilde çiziliyor (`stilPresetThumbs`, ortak kırpma, 104×144, stil+tarif önbelleği); stil çipi galeriyi yeniden çizer; Piksel stilinde eski önizleme. (11) Cloudflare aktarıcısı + Pages yayınlandı (yukarıda madde 3).
- **Tam test (11 Aralık 22:14):** bütün satırlar ✅, ❌ yok (Electron ve Sezon 1 denetimi 12/12 dahil).
- **Açık kalan:** gerçek cihazda kare hızı ölçümü. Tarayıcı paneli gizliyken ölçüm ~35 fps çıktı ama gizli panel tarayıcı tarafından yavaşlatıldığı için güvenilir değil; takılma görülmedi, kodda fps sınırı yok. Görünür pencerede ya da telefonda ölçülmeli.

### [~] Faz L15 — Hız ve gecikme — 11 Aralık 2026 (Claude)
- **Hedef:** açılış süresi, ilk etkileşim, tekrar açılış ve online gecikme ölçülerek en aza indirilir. Her adım önce ölçülür, sonra değiştirilir, sonra yeniden ölçülür.
- **Başlangıç ölçümü (kullanıcının bilgisayarı, labirent.pages.dev, 11 Aralık 22:50):** sayfa 2.387 KB (gzip 639 KB); sunucu ilk yanıt 230–680 ms, indirme 100–135 ms, DOMContentLoaded 590–1.050 ms. GitHub Pages ile Cloudflare Pages arasında oyuncunun fark edeceği fark yok (ortanca 120 / 195 ms, GitHub dalgalı). Online: doğrudan bağlantıda hamle 9–49 ms, rozet 1–44 ms.
- **Online yol incelemesi:** hamleler zaten anında `kl-rt` (sırasız) kanalından gidiyor, misafir kendi hamlesini tahminle anında çiziyor, ev sahibi gelen hamleyi işler işlemez sonucu yolluyor (110 ms turunu beklemiyor). Kalan gecikme ağın kendisi; kodda bekletme yok.
- **Adım 1 — küçültme (yapıldı):** `tools/build.py` uygulama betiğini ve stilleri esbuild ile küçültür (sürüm `package.json`'da sabit: esbuild 0.28.2; CI `npm ci` ile aynı çıktıyı üretir; `KL_KUCULTME=0` ile kapatılır). Uygulama betiği 1.234 → 817 KB.
- **Adım 2 — PixiJS yalnız kullanılan parçalar (yapıldı):** oyun Pixi'den yalnız Application (WebGL), Container, Sprite, Texture, Graphics, BlurFilter kullanıyor. `tools/pixi_kur.mjs` (`npm run pixi`) bunları içeren, WebGPU ve Canvas çizicisi çıkarılmış paketi üretir: 912 → 473 KB. WebGL açılmazsa oyun zaten Canvas 2D ile çizer (`hdInitPixi` hata yolu). CI, `src/vendor/pixi.min.js`'in betiğin çıktısıyla aynı olduğunu denetler. `hdtest`: `engine pixi`, OK.
- **Sonuç (adım 1+2):** sayfa 2.387 → 1.486 KB, gzip 639 → 454 KB (−%29).
- **Adım 3 — anında açılış + sürüm uyumu (yapıldı):** derleme sayfanın içerik özetini `<meta name="kl-surum">`'a ve `sw.js`'e yazar (`tools/build.py`, `src/sw.js`, `src/sa_hiz.js`). Service worker yalnız yayındaki https sitelerinde kayıt olur (yerelde/paketlerde yalnız `?sw=1` ile): sayfayı önbellekten anında verir, arka planda yenisini indirir; yeni sürüm bir sonraki açılışta gelir, ağ yoksa oyun yine açılır. Online'da her oyuncu varlık bilgisinde `v` (sürüm) yollar; farklıysa eski taraf sunucudaki yeni sayfayı oyunun önbelleklerine yazıp kendini yeniler (iki farklı sürüm aynı odada oynamaz). CI `docs/sw.js`'i de denetler. Test: `tests/swtest.py` (kayıt, ikinci açılış SW'den, çevrimdışı açılış, yeni sürüm gelişi, el sıkışma ile yenilenme, yerelde kayıt yok).
- **Adım 4 — açılışta ana iş parçacığı (yapıldı):** profil (4× yavaşlatılmış işlemci): en pahalı iş Atölye kapalıyken çizilen Hazır galeri (15 karakter) ve menü resimlerinin (40 kare) her açılışta yeniden çizilmesiydi. Galeri artık yalnız Atölye açıkken çizilir; menü resimleri WebP olarak tarayıcıda saklanır (`kl.stilSem.v1`, ~210 KB; PNG ile 907 KB'tı) ve aynı stil/görünümde yeniden çizilmez. Yerel ölçüm (4× yavaş işlemci): meşgul süre ~1.360 → ~1.000 ms, DOMContentLoaded ~1.100 → ~800 ms.
- **Yan bulgu:** ilk açılıştaki isim ekranında "Mavi kahraman / Turuncu kahraman" İngilizce'de çevrilmemişti; `diltest` test sürümünde bu ekranı görmüyordu ve aksansız Türkçe sözcükleri tanımıyordu. Çeviri eklendi, `diltest` ekranı elle açıp tarıyor, sözcük listesi genişledi (eksik çeviriyle HATA, düzeltmeyle OK doğrulandı).
- **Canlı doğrulama (12 Aralık, GitHub canlı testi):** service worker Chromium, Firefox ve WebKit'te kuruluyor, ikinci açılış önbellekten (131–183 ms, ABD'deki GitHub makinesinden); çevrimdışı açılış Chromium ve Firefox'ta çalışıyor (Linux WebKit'te Playwright çevrimdışı yenilemesi iç hata veriyor, uyarı sayılır; `tests/canlitest.py` `sw_check`). Claude masaüstü uygulamasının tarayıcı paneli service worker'ı hiç desteklemiyor (iki sitede de "unknown error"), oyuncuyu etkilemez.
- **Adım 5 — oyun içi (yapıldı):** hamle işleme 2,5 ms (4× yavaş işlemcide 12 ms). Profilde her karede tahta ölçümü (`hdArenaGeom`, bütün hücrelerde `offsetTop`) yapılıp sonucu en çok 90 ms'de bir kullanılıyordu: ölçüm zaman denetiminden sonraya alındı (5 sn yürüyüşte 308 → 34 ms). HD katmanının stili her karede yazılıyor, hemen ardından kahraman konumu okunuyordu (her karede zorunlu düzen): önce okuma, sonra yalnız değişince yazma. Kalan ~0,6 ms/kare düzen maliyeti kahramanların CSS geçişiyle hareket etmesinden; kaldırmak çizim sisteminin konumu oyun durumundan hesaplamasını gerektirir (değmez). Bulut ortamında GPU olmadığı için kare süresi ölçülemiyor; gerçek cihazda ölçülmeli.
- **Adım 6 — aktarıcı yolu (yapıldı):** kullanıcının bilgisayarından Cloudflare aktarıcısına gidiş-dönüş 48–55 ms (ortanca 49): doğrudan bağlantı kurulamasa da hamle ~50 ms'de karşıya ulaşır. İlk bağlantı açılışı 469 ms'ydi ve "Oda kur" beklemesinin (canlıda 0,59 sn) çoğuydu. Birlikte Oyna ekranı açılınca bir oda kodu önden seçilip bağlantısı arka planda açılıyor; "Oda kur" bu hazır bağlantıyı kullanıyor (55 sn kullanılmazsa kapanır; başka odaya katılınca hemen kapanır). Test: `tests/onsokettest.py` (ekran açılınca tek bağlantı, oda kurunca yeni bağlantı yok, kod önden açılan odanın, misafir katılır, hamleler akar; özellik kapalıyken HATA verdiği doğrulandı).
- **Kenar testi takılması çözüldü (gerçek kusur):** `onlineedgetest` takımda ara ara 15 sn beklemede takılıyordu. Adım numarası ve durum dökümüyle bulundu: "Devam" düğmesi odada arkadaş yokken de duruyor; test (ve oyuncu) arkadaş tam bağlanmadan basınca ev sahibi **yerel** oyun başlatıyor, arkadaş lobide bekleyip kalıyordu. Düzeltme: odadayken arkadaş bağlı değilse `coopNext` yerel oyun başlatmaz, "Arkadaşın odaya katılınca bölüm ikinizde birden başlar" der. Testler "Devam"a arkadaş bağlanınca basıyor. Ayrıca önden bağlantı yerel sayfada gerçek sunucuya açılmıyor (testte konsol hatası veriyordu; uyandırma kuralıyla aynı). Yeni iletilerin İngilizcesi eklendi (sürüm güncelleme iletileri dahil).
- **Canlı sonuç (12 Aralık 01:50, GitHub canlı testi, 3 tarayıcı çifti):** "Oda kur" 0,36–0,62 sn → **0,02–0,04 sn**; katılma 0,20–0,31 sn; yol doğrudan, hamle sonrası rozet 2–24 ms; service worker üç tarayıcıda OK. Tam test 88 yeşil, kırmızı yok.
- **Sıradaki adım (kullanıcıyla):** (7) gerçek cihazda ölçüm: kullanıcının bilgisayarında görünür pencerede kare hızı, telefonda açılış süresi. Bulut ortamında GPU olmadığı için bunlar burada ölçülemiyor.

### Ertelenen teknik işler (fırsat olunca / L12 Backlog)
- Arena + nesneler + kahramanları **tek PixiJS sahnesi**ne taşıma (5–8 gün, riskli; ışık katmanı şimdilik yeterli).
- Masaüstünde parlama (bloom) ve minyatür (tilt-shift) bulanıklığı; 3 kalite kademesi.
- Poz düzenleme paneli (yön başına anahtar pozları veri olarak düzenleme).

## 5. Bitmiş olanlar (özet)
- Sezon 1 (100) + Sezon 2 Macera (100) + 10 mini oyun + online + parti modu.
- Genel/kişisel sürüm ayrımı (isimsiz genel sürüm, isim giriş ekranı, denetim).
- Yeni görünüm: Oyuncak Diorama arena (20 dünya malzemesi), Pastel Boyama/Çizgi Roman/Mini Karikatür/Piksel Sanatı/Uzun Figür/Küp Blok/Oyuncak Figür karakter stilleri, Pastel defter ve Gece ışıkları stilleri, su/buz tek yüzey, nesnelere gölge ve tepki.
- Yürüyüş karoya bağlı, asimetrik yaylanma, geçişler, kişilik; ışık katmanı ve dünya renk havası.
- Telifsiz müzik (ZzFXM, dünya başına tema), Nota spreyi.
- Electron masaüstü paketi; çok platformlu test seti.
- Ayrıntı: `plan/YOL_HARITASI.md`, `plan/KUTUPHANELER.md`, `plan/SES_PLANI.md`, `plan/SEZON2_PLAN.md`, `plan/GORSEL_ARASTIRMA.md`.

## 6. Bilinen açıklar
- Windows .exe gerçek bir Windows'ta henüz doğrulanmadı.
- Firefox: canlıda `canli_test.yml` ile doğrulandı (11 Aralık); yerel test_all hâlâ yalnız Chromium.
- Video kayıtları bulut ortamında GPU olmadığı için takılgan görünüyor; gerçek akıcılık cihazda ölçülmeli.

## 7. İlerleme günlüğü
| Tarih | Ajan | Faz | Not |
|---|---|---|---|
| 2026-12-09 | Codex | F | HD nesnelerine malzeme ayrıntıları eklendi (sandık/kasa, kapı, plaka, şalter, ayna, portal, buz/kristal); klasik görünüm korunuyor. Derleme + YAPI OK; tam test ortamın sabit Bash/Chrome yolları nedeniyle çalıştırılamadı, tarayıcıda bölüm 119 görsel kontrolü yapıldı. |
| 2026-12-09 | Codex | G (devam) | `@` yön değiştiren vantilatör oyun ve çözücüye eklendi; 164. bölüm öğreticisi güncellendi. Gerçek oyun botu + ipucu özeti yenileme başarılı; derleme ve YAPI OK. |
| 2026-12-09 | Codex | G | Rüzgâr yönü, Macera yeteneği, yerel bant grupları, döngüsel portallar ve 200 sonrası kaçış akışı tamamlandı. `tests/gfaztest.py`, build ve YAPI OK. |
| 2026-12-09 | Gemini | H2 | İngilizce dil desteği tamamlandı: `sa_dil.js` (`MutationObserver` + `DIL_KALIP`), `levels/dil_en.json` (1579 girdi), `metin_cikar.py`/`ceviri_birlestir.py`, Ayarlar → Dil, İngilizce varsayılan adlar (`Cloud`/`Sun`), `diltest.py` (1409 görünür dizge 0 eksik, 0 taşma). |
| 2026-12-08 | Claude | — | Faz planı oluşturuldu. Genel deponun git geçmişinden isimli görsel temizlendi (yedek alındı). |
| 2026-12-09 | Claude | E2 | Kullanıcı stilleri göremedi: stil yalnız oyun alanında ve Görünüm panelindeydi, menüler piksel kalmıştı. Bütün menü resimleri seçili stile bağlandı, Atölye'ye stil seçici + önizleme eklendi. hdtest'e sembol ve Atölye denetimi. Yayın v42. |
| 2026-12-09 | Claude | E | Yürüyüş titremesi düzeltildi; 7 karakter stili (piksel, yumuşak, keskin, önceki, gerçekçi, blok, oyuncak); Atölye karakteri her stile geçiyor. Yayın v41 (artık genel sürüm). |
| 2026-12-09 | Claude | — | Paketler projeye alındı (`proje/paketler/`, git dışı). Windows paketi v40 (genel sürüm) yenilendi; eski v37 paketleri ve `ozel/` silindi, kişisel sürüm kullanıcıya tek HTML olarak verildi. |
| 2026-12-09 | Claude | — | Tek proje: kişisel sürüm kullanıcı arşivine alındı; `11-labirent/proje` (git deposu) tek kaynak, belgeler `proje/plan/` içinde. Geliştirme yalnız platformlara yönelik. |
| 2026-12-09 | Claude | H1 | Renk körlüğü simgeleri, sol/orta/sağ el yön tuşu, oyun kolu (iki kol, menü gezinme). `erisimtest.py`; test_all ✅. Faz H ikiye bölündü; H2 (İngilizce) sırada. Yayın v40. |
| 2026-12-09 | Claude | C | Hikâye "Unutkan Gölge": 21 kod çizimi sahne (10 dünya başı/sonu + final), Gölge karakteri, atlanabilir, ayar + yeniden izle. `hikayetest.py`; test_all kişisel+genel ✅. Yayın v39. |
| 2026-12-08 | Claude | — | Yapı yeniden kuruldu: `ozel/` tek seviye (eski `ozel/proje` + `genellestir` → `tools/genel/`), bütün .md'ler `plan/`'da (platform BENIOKU'ları → `PLATFORMLAR.md`, OZEL_BENIOKU → `BASLA.md`), tek ad standardı + `tools/yapi_denetle.py`, çok-ajan kilidi. |
| 2026-12-08 | Claude | — | Klasörler sadeleşti: `ozel/`, `genel/`, `plan/` (bütün plan belgeleri), `paketler/<platform>/`; adlandırma standardı; tekrar eden/eski dosyalar `_silinecek/` (DUZENLE.bat). |
| 2026-12-08 | Claude | D | Proje platformlara ayrıldı (web / masaustu / mobil). Capacitor 9 Android + iOS projesi hazır; APK bulutta derlenemiyor (SDK indirmesi engelli) → Android Studio adımları `plan/PLATFORMLAR.md`. Silinecek 4 artık için `_silinecek/TASI.bat`. Plan'a tasarruf kuralları (3b) eklendi. |
| 2026-12-08 | Claude | B | İpucu sistemi: 💡 3 kademe, sapmada geri-al önerisi, takılma parlaması, ayar. `ipucutest.py` 100/100 bölüm + sapma 74/74 + arayüz; test_all 20/20 (kişisel ve genel). |
| 2026-12-08 | Claude | A | v37 Windows paketleri `paketler/` içinde. Linux paketleri xvfb duman testinden geçti (oyun, PixiJS, ses, hata yok). Genel paket isim taraması 0. |
| 2026-12-09 | Codex | I | Oda girişi sunucu `joined` onayını bekliyor; dolu oda hatası görünür; varlık yamaları oyuncu bazında birleştiriliyor; pong gelmeyen soketler temizleniyor. Önceki açık sekmeler için rol alanı olmadan katılım da destekleniyor. Online ekranı Render'ı erkenden uyandırıyor. Opera/Brave ve Edge/Brave canlı denemeleri iki tarafı da bağladı (2,08 sn ve 1,58 sn); oda doluyken hata doğrulandı. Yerel relay protokol testi: onay, durum birleştirme, eski istemci uyumu, kapasite ve temizlik OK. Tam test_all ilk denemesi Windows cp1254 JSON okuma hatasında kesildi; UTF-8 ayarıyla yeniden çalıştırılacak. |
| 2026-12-10 | Claude | K4 | Genel sürüm temizliği: öpücük ve romantik metin/emoji kaldırıldı (buluşmada hoplama + yıldız, partner→arkadaş, dünya adları), kapalı parti ve final kutlama içeriği nötr; Birlikte Oyna 21 px taşma giderildi. Online: anında durum gönderimi ve değişen-alan yamaları (misafir gecikmesi yerelde ~50 ms, boşta trafik ~%96 az), davet bağlantısı + paylaş/kopyala + odaya geri dön, ping/pong ile hızlı kopma algılama, oyun içi bağlantı göstergesi, partner yok/arka plandayken bekletme, sunucu v2 (yer değiştirme, no-room, hız/IP sınırı, yama iletimi). Genel sürümde öpücük → sarılma + hoplama. Yeni relayprotocol, onlinerelaytest ve onlinepredtest testleri. Misafir hareket tahmini, aynı ağdaki odalar, claude.ai'de ortak relay. |
| 2026-12-10 | Claude | K5 | Kişisel içerik tamamen çıkarıldı (parti, kutlama finali ve melodisi, kişisel şarkı sistemi, gerçek yer ve evcil hayvan adları); gece denetiminin P0/P1 bulguları düzeltildi (Atölye düğmesi, Macera duraklatma süresi, H tuşu, Macera adları, ad ekleri, metin/terim tutarlılığı, 7 px yazılar, axe: main/h1/kaydırma/etiket uyumu); ekran taşmaları; DPR ≤ 2; meta etiketleri. |
| 2026-12-10 | Claude | L | Faz L açıldı (gecikme/kapasite, mini oyun, hayvan, yetenek daireleri). Tespit: K5 değişiklikleri GitHub'a hiç push edilmemişti; önceki sohbette "commit/push yaptım" denmişti, doğru değildi. |
| 2026-12-10 | Claude | L0–L1 | GitHub App kuruldu; K4+K5 ve L1 push edildi (CI yeşil). WebRTC doğrudan bağlantı: 150 ms gecikmeli relay testinde medyan 250 → 130 ms; kapasite ölçümü planda. L2–L4 prototipi sunuldu. |
| 2026-12-10 | Claude | L2–L4 | Prototip onaylandı ve oyunun görsel diline uyarlanarak uygulandı: yetenek daireleri (çark kaldırıldı), duvar üstü kediler + köpek kovalaması + kazı izi, 5 online mini oyun (geri sayım, rövanş). Online rozet yerleşimi ve misafir başlık kartı hatası düzeltildi. test_all 34/34. |
| 2026-12-11 | Gemini | L1 | Online bağlantı 33 sn donma/yavaşlık hatası çözüldü: önden `fetch(/healthz)` bloklaması kaldırılıp doğrudan WebSocket açılışına geçildi (6 sn deneme, 2,5 sn sonrası uyanma göstergesi), `getRoomApi` 3 sn beklemesi ve `rtcStart` 150 ms gecikmesi kaldırıldı; `online/server.js` sessiz pencere `5-6` TR'ye daraltıldı; sıfır-uyku Cloudflare Workers Durable Object seçeneği (`online/cf_worker.js`, `online/wrangler.toml`) eklendi; `docs/` yeniden derlenip pushlandı. |
| 2026-12-11 | Gemini | L6 | Cloudflare Edge tam geçişi: Worker v3 + Durable Objects Hibernation + Cloudflare Calls TURN (`/ice`), Cloudflare Pages (`https://labirent.pages.dev/`) yayını, `<link rel="preconnect">`, çevrimdışı Lucide SVG simge seti (`src/semboller.svg`), `hdLightmap()` clip (`sa_hd.js`) ve `#langPick` satır düzeni (`sa_dil.js`). Canlı çok yollu hız testi: `/healthz` ~53 ms, `/ice` ~66 ms, WS relay ~54 ms; 9 online test yeşil. |
| 2026-12-11 | Gemini | L7 | Rastgele labirent fizik ve zorluk standartları (`plan/OYNANIS_STANDARTLARI.md`): Bölüm 3+ `minGoalPathFor` `18/22/26`, `minPathTurns >= 5`, `minKeyGatePathGap >= 5`, `minKeyGateBfsDist >= 7`, `minKeyGateManhattan >= 3` kesin yan-dal yerleşimi, `ice`/`belt`/`lava` yalnız 2-komşulu duvarlı koridorlara sınırlı, runtime lav öncesi duruş ve tam durum-uzayı `verifyMazePhysics` doğrulayıcısı (`src/maze_v3.js`). `fiziktest.py` 300/300, `gameplaytest.py` 10.200/10.200, `s1audit` 1.200/1.200, `advbot` 100/100, `ipucutest` 100/100 geçti. |
| 2026-12-11 | Gemini | L8 | Obsidian & Carved Brass tasarım sistemi (`plan/TASARIM_SISTEMI.md`): neon/indigo/emoji UI kalıntıları kaldırıldı; `#screenEditor` eşit 2 kolon + 4 sütunlu araç gridi + `ED_CUSTOM_SVG`, `#ovSkin` (Atölye) çakışmayan tam boy önizleme ve simetrik düzen ile yenilendi; canlı CF Pages `canlitest` (0,48 sn oda kurma, 1,29 sn katılma, P2P 6–25 ms) ve tüm Windows Chromium testleri yeşil; commit geçmişi `BASLA.md` standardına uyarlandı. |
| 2026-12-11 | Gemini | L9 | Tüm 18 ekran ve modal Atari Obsidyen / Pirinç tasarım diline birleştirildi: `#mazeGrid` gökkuşağı kenarlığı, dünya bantları, `.action-dial`, `.pick-card` (kartuş aksan şeridi), `#ovBoard`, `#ovLook`, `#ovSettings`, `#ovStory`, `.level-map`, `.solo-list` temizlendi; ölü CSS kuralları (`mode-tab`, `level-node`, `mode-big`) ve ölü HTML satırları çıkarıldı; `WORLD_ICONS`/`MINI_ICONS` + `#ui-*` vektörleriyle UI kromu sadeleştirildi; `.maze-stage-banner` alt kenara alınarak tahta açılışı serbest bırakıldı; tüm yerel/online/çözücü Windows testleri (`diltest` 1212, `gameplaytest` 10200, `s1audit` 1200, `advbot` 100/100) geçti, `v44` canlıya alındı. |
| 2026-12-11 | Gemini | L10 | Yürüyüş/animasyon döngüleri (`sa_hd.js` yumuşak adım zarfı ve sol/sağ sıra, yeni bölüm sıfırlaması, dönüş tetiklemesi; `sa_hero.js` `v1` yan profil; `sa_stil.js` `stilBlok`/`stilOyuncak`/`stilGercekci`/`stilPiksel` kare yürüyüşü; `sa_anim.js` yan kare kontrastı), karakter stil adları (`Yumuşak Chibi`–`Oyuncak Figür`), Karakter Atölyesi (`#ovSkin` mobil alt çubuk ızgarası, `Hazır`/`Çiz` görünüm ayrımı, `#skinStilPrev` açı seçici + `Bulut` mavi saç tutarlılığı, 22+ emoji temizliği), ekran geçişleri ve ölü fonksiyon/CSS temizliği tamamlandı; tüm Windows/online/çözücü testleri (`diltest` 1168, `hdtest` OK, `s1audit` 1200, `advbot` 100/100) geçti, `v45` yayınına hazır. |
| 2026-12-11 | Gemini | L11 | Karakter Atölyesi (`Vazgeç` tam geri alımı, `Hazır`/`Çiz` `Geri al`/`Yinele` + tarif geri yükleme, 23 aksesuar + `L.skirt`, `Ön` başlangıç açısı, `1280×860` / `390×844` sığdırma) ve tutarlı `STIL_LIST` adlandırmaları (`Pastel Boyama`–`Oyuncak Figür`, `#ovLook` eşitlemesi); çift kanallı WebRTC (`kl` + `ordered:false` `"kl-rt"` + `85 ms` yedek telafi, genişletilmiş misafir `predFree`, `iceCandidatePoolSize: 4`, `0 ms` ön ısıtma); `sa_erisim.js` `<use href>` odak düzeltmesi, `.maze-toast` HUD ayrımı, çift `#ui-gem`, ölü CSS/JS ve depo/kök klasör temizliği (`_calisma`, `online`, `stash@{0}`, eski zip/arşivler); çok-ajan devir protokolü (`BASLA.md`, `FAZ_PLANI.md` Bölüm 0). Tüm 24 temel + 3 ağır/çözücü test yeşil (`gameplaytest` 10200, `s1audit` 1200, `advbot` 100/100, `ipucutest` 100/100). |
| 2026-12-11 | Claude | L12, L13 | Push edilmemiş 10–11 Aralık işleri yeni tabana taşındı (5 mini oyun + Final online, bölüm anlam kuralları, kişisel iz temizliği, içerik tarayıcı); online ortak duraklatma (biri durdurunca ikisi de durur) + `onlinepausetest.py`. Tam test: 40/40 ✅ (Electron dahil). |
| 2026-12-11 | Claude | L14 | Online kenar durumu testi, Hazır galeri seçili stilde, Cloudflare yayın betiği (onay bekler, eşitleme takılmaz); kullanıcı onayıyla aktarıcı + Pages yayınlandı (`/ice` 4 adres). Tam test ✅, ❌ yok. Açık: gerçek cihazda fps. |
| 2026-12-12 | Claude | L15 | Hız: sayfa −%29 (esbuild + yalnız kullanılan PixiJS), service worker ile anında/çevrimdışı açılış + online sürüm uyumu, açılışta gereksiz çizimler kaldırıldı, oyun içinde her karedeki düzen hesabı kaldırıldı, "Oda kur" 0,5 → 0,03 sn (önden bağlantı). Gerçek kusur: odada arkadaş yokken Devam yerel oyun başlatıyordu. Tam test 88 ✅. Açık: gerçek cihazda kare hızı. |
| 2026-12-11 | Claude | L14 | Kusursuzluk turu: çeviri boşlukları, klavyede kapanmayan anlatım kartı, Firefox ICE uyarısı (10 → 4 adres), yanlış gecikme rozeti (734 → gerçek 1–44 ms), yeniden bağlananın duraklatması, canlı test iş akışı (Playwright imajı). Yeni: maymuntest (8.400 adım, hata 0). Tam test 41/41, canlı 3 tarayıcı çifti OK. |
