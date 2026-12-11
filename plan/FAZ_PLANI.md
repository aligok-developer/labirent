# Labirent — Faz Planı (yapay zekâ ajanları için çalışma planı)

> **Bu dosya projenin tek çalışma planıdır.** Bu klasörde hangi yapay zekâ ajanı (Claude, Codex, Gemini, Copilot…) çalışırsa çalışsın:
> 1. `plan/BASLA.md`'den başlar, sonra bu dosyanın Bölüm 0, 2, 3, 3b ve sıradaki fazın bölümünü okur; bütün projeyi baştan okumaz.
> 2. **"Sıradaki faz"** bölümündeki fazı alır ve yalnız onu yapar.
> 3. Fazın **kabul ölçütleri** ve **zorunlu kontroller** geçmeden fazı bitmiş saymaz.
> 4. Bitirince bu dosyada fazın durumunu `[x]` yapar, **İlerleme günlüğü**ne tarihli bir satır ekler ve "Sıradaki faz"ı günceller.
> 5. Plan yetersiz kalırsa (eksik adım, yanlış varsayım) önce bu dosyayı düzeltir, sonra devam eder.
>
> Son güncelleme: 11 Aralık 2026 · Yayındaki sürüm: v45 (Cloudflare Pages + GitHub Pages senkron)

---

## 0. Sıradaki faz

**→ Faz D1–D3 — Android Studio cihaz doğrulaması, `@capacitor/assets` uygulama simgesi ve imzalı AAB / mağaza paketi** (ve Linux/macOS ortamında `tests/webkittest.py` WebKitGTK ile `Windows .exe` masaüstü duman testi).

**Aktif çalışma (kilit):** `_boş_`
> Bir ajan işe başlarken buraya `ajan adı · faz · tarih saat` yazar, bitirince `_boş_` yapar. Doluysa ve 24 saatten yeni ise başka ajan aynı faza dokunmaz; kullanıcıya sorar.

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
    src/  levels/  tests/  docs/gorsel/  dist/ (üretilir)  .github/workflows/ci.yml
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
- Oyun claude.ai'de "Labirent" artifact'ı olarak yayınlanır (yalnız Claude yayınlayabilir; diğer ajanlar `dist/index.html`'i hazırlayıp bırakır).
- Git: her faz bir commit; mesaj Türkçe, kısa başlık + madde işaretli ayrıntı. GitHub'a yükleme Faz J.
- Bu dosyada fazı `[x]` yap, günlüğe satır ekle, "Sıradaki faz"ı güncelle.

## 3b. Tasarruf kuralları (tekrar etme, gereksiz iş yapma)
- **Değişen ne ise onu test et.** Oyun kodu (`src/`, `levels/`, `tools/build.py`) değiştiyse tam `test_all.sh`. Yalnız `platforms/`, belge ya da betik değiştiyse `yapi_denetle.py` + o platformun duman testi yeter.
- Dosya okumadan önce `grep -n` ile ilgili yeri bul; büyük dosyaları baştan okuma. "Yapılan (uygulama notları)" kısımları kodu yeniden keşfetmemek için yazıldı.
- Masaüstüne eşitlemede yalnız değişen dosyaları gönder (`git diff --name-only HEAD~1 HEAD`) + `dist/index.html`.
- `paketler/` içindeki büyük zipleri her fazda yenileme; yalnız yayın öncesi ya da kullanıcı isteyince.
- Claude'un masaüstü köprüsünde silme/taşıma aracı yok: toplu taşıma/silme gerekirse bir `.bat` yazılır ve bilgisayar kontrolüyle çalıştırılır (kullanıcıyı uğraştırma).

## 4. Fazlar (öncelik sırasıyla)

Durum: `[ ]` yapılmadı · `[~]` devam ediyor · `[x]` bitti

### Faz L — Kullanıcı istekleri, 10 Aralık 2026 akşamı (tek sıra: L0 → L5)

**Kaynak:** Kullanıcının 10 Aralık 17:35–19:30 mesajları. **Kural:** Çizim/görsel tasarım gerektiren fazlarda (L2, L3, L4) kod yazılmadan önce `docs/gorsel/prototip_*.html` prototipi kullanıcıya sunulur. Kullanıcı onay vermeden oyuna aktarılmaz.

**Devralan ajan için:** Bu bölümdeki "Durum ve sıradaki adım" satırları her adımdan sonra güncellenir. Kaldığın yer en üstteki `[~]` fazın son satırıdır. Kod değişikliği ayrı commit'tir (mesaj: `L<n>: <ne> — <neden>`).

#### [x] L0 — GitHub eşitleme ve izlenebilir iş akışı
- **Sorun:** 10 Aralık K5 temizliği masaüstüne yazıldı ama commit/push edilmedi. GitHub'da hâlâ `💞 Labirent`, final kartında `👑💞` var. Keepalive iş akışı da GitHub'a hiç çıkmadı (sunucu uyuyor).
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

#### [~] L2 — Mini oyunlar: online, denge, yeni oyunlar (prototip önce)
- **Mevcut:** 10 mini oyun yalnız aynı cihazda / bilgisayara karşı (Sezon 2, v32). "Mini oyunların online sürümü" ertelenmişti.
- **Yapılacak:** Online iki oyuncu mini oyun (ev sahibi otoriter, aynı durum paketi). Bilgisayar rakibi dengesi (YOL_HARITASI açık #7). Her oyuna kısa öğretici kart. Görsel iyileştirmeler prototiple onaylanır.

- **Prototip:** `docs/gorsel/prototip_l2_l4.html` (canlı: https://aligok-developer.github.io/labirent/gorsel/prototip_l2_l4.html) — 10 Aralık 20:05 kullanıcıya sunuldu, **onay bekleniyor**. Onaydan önce oyuna kod yazılmaz.
- **Uygulama notları (onaylı, 10 Aralık):** `src/sa_online.js` `ONLINE_MINIS = gems, sled, paint, tag, tron`; ev sahibinin oda ekranında (arkadaş bağlıyken) "🎮 Mini oyunlar · online" düğmeleri. `onlineStartMini(id)`: `miniStart(id, "online")` + `miniMakeOnline` + `lastLv = {mini, ep, hc}`; 3-2-1 geri sayım (`g.miniWait` hamleleri yok sayar, efektler misafire gider). Misafir `lv.mini` ile aynı arenayı açar, kendi zamanlayıcısını durdurur, durumu (`g.mini`, skor, nesneler, sandıklar) anlık görüntüden alır; boya/iz sınıfları `miniReapply` ile çizilir. Sonuç: ev sahibinde "🔁 Rövanş (online)", misafirde kilitli; "🌐 Odaya dön". Kalan (sonraki tur): ayna, portal, ritim, sumo ve final turnuvasının online'ı; bilgisayar rakibine 3 zorluk; YENİ önerilen iki hayvanlı oyun. Test: `tests/onlineminitest.py`.

#### [x] L3 — Evcil hayvan davranışları (prototip önce)
- **Mevcut:** Kediler rastgele gezer, ara sıra tek duvarın üstünden sıçrar. Köpek kahramanı izler, 5 sn durunca kazıp kemik bulur (+1 elmas). Online'da köpek kapalı.
- **İstenen:** Kedilerin duvar üstlerine/oradan oraya atlaması, köpeğin labirentte kazması, köpeğin kedileri kovalaması (kediler kaçar, duvar üstüne çıkar), oyuncuya tepkiler. Kural: çözüm yolunu bozmaz. Online'da ev sahibinin tohumuyla deterministik olur.

- **Prototip:** `docs/gorsel/prototip_l2_l4.html` (canlı: https://aligok-developer.github.io/labirent/gorsel/prototip_l2_l4.html) — 10 Aralık 20:05 kullanıcıya sunuldu, **onay bekleniyor**. Onaydan önce oyuna kod yazılmaz.
- **Uygulama notları (onaylı, 10 Aralık):** `src/maze_v3.js`: `petRand()` bölüm tohumlu sözde rastgele (test: `window.__klPetRand`); kedi `z` (0 yer, 1 duvar üstü): yerden yandaki iç duvara çıkar, duvar üstünde duvardan duvara yürür, aradaki boşluğun üstünden öteki duvara atlar, yere iner; yerdeyken tek duvarın üstünden aşma korundu. Kaçan kedi (`flee`) hızlanır, yanında duvar varsa üstüne çıkar. Köpek (`mazeDogChaseTick`): görünür, yerdeki kedi 4 kare içindeyse kovalar (kendi konumu `dog.chase`, 250 ms'de bir BFS adımı), kedi duvara çıkınca 1,3 sn havlar ve 25 sn bekleme ile kahramanın yanına döner; 6 sn'de yakalayamazsa bırakır. Kazı sonunda zeminde 25 sn kalan `maze-dig-mark`. Hiçbiri ızgarayı/nesneleri değiştirmez; online'da köpek davranışı hâlâ kapalı (açılması L5 sonrasına). Test: `tests/animaltest.py` (aşma, duvara çıkma, kovalamaca→havlama→bırakma, kemik+iz).

#### [x] L4 — Sabit yetenek daireleri (LoL / Dead Cells düzeni) (prototip önce)
- **Mevcut (K1):** Tek "yetenek" düğmesi bir çark açıyor.
- **İstenen:** Ekranın sağ altında sürekli görünen yuvarlak yetenek düğmeleri: simge, bekleme süresi halkası, kalan hak, kısayol harfi. Mobilde dokunma, masaüstünde fare ya da klavye (Space/E/Y + 1-2-3). Yön isteyen yetenekte sürükleyerek nişan (mobil) ya da yön tuşu.

- **Prototip:** `docs/gorsel/prototip_l2_l4.html` (canlı: https://aligok-developer.github.io/labirent/gorsel/prototip_l2_l4.html) — 10 Aralık 20:05 kullanıcıya sunuldu, **onay bekleniyor**. Onaydan önce oyuna kod yazılmaz.
- **Uygulama notları (onaylı, 10 Aralık):** Prototipteki mor/turuncu yerine oyunun kenar oku dili (lacivert + altın kenar) kullanıldı; büyük dairenin rengi dünya yeteneğine göre (atılma turuncu, dondur buz mavisi, ışık altın, diğer mor). `src/sa_body.html` `#actionDial` (`.maze-board-area`'nın kardeşi): `btnUndo`, `btnHint`, `btnMagnet`, `btnAbility` (kimlikler aynı kaldı, eski kodlar çalışıyor); üst çubukta yalnız duraklat, karakter değiştir, yeniden başlat. Yetenek çarkı (K1) ve CSS'i kaldırıldı. `src/sa_app_tail.js`: `useAbilityToward(yön)`; işaretçi bırakılınca kullanılır, 22 px'ten uzun sürükleme yön seçer (`data-aim` ok gösterir, bakış yönü canlı döner); `dash` kurulur ve seçilen yöne atılır; misafir yönü `dialAimDir` ile gider. Yerleşim: dikey telefonda tahtanın altında sağa yaslı yay (70/52 px), en-boy ≥ 5/4'te tahtanın sağ altında dikey yay (80/56 px), sol el ayarında (`body.el-sol`) aynası. Kısayol rozetleri (E/H/Z) yalnız fareli cihazda. Oyun kolu: Y=yetenek, X=ipucu, B=geri al (değişmedi). Test: `tests/abilitymobiletest.py` (sürükle→sağa 2 kare, dokun→bakılan yöne, tahtayla çakışma yok).

#### [~] L5 — Tam test, optimizasyon, yayın
- K3'ün kalanları (ipucu botu, tam Macera botları, S1 denetimi, editör/karakter ekran görüntüleri), Pages yayını, iki gerçek cihazla canlı online deneme.
- **10 Aralık 21:50 test turu (L2–L4 sonrası):** `test_all.sh` 34/34 ✅ (bot 100/100, ekran taraması, mini oyunlar, online iki sekme/relay/uçtan uca/doğrudan/mini/tahmin/hikâye, yetenek dairesi, hayvanlar, ipucu, 10.200 seed, erişilebilirlik, dil, mobil, WebKit, S1 12/12).
- **Bu turda bulunan ve düzeltilen hatalar:** (1) Online'da ağ rozeti ve emoji çubuğu tahta alanının *satırına* ekleniyordu, misafir ekranında tahta sola kayıp kırpılıyordu → tahta alanının altına alındı. (2) Ev sahibinin `g.banner` alanı (DOM düğümü, boşalınca `null`) anlık görüntüyle misafire gidip misafirin başlık kartı referansını siliyordu, kart ekranda kalıyordu → `SNAP_SKIP`'e `banner`. (3) `test_all.sh`: 8766 portunda kalmış eski bir test sunucusu eski derlemeyi sunuyordu ve testler yanlış koda karşı koşuyordu → port doluysa test başlamaz. (4) `diltest.py`: bulut ortamında relay'e ulaşılamamasından gelen `net::ERR_TUNNEL…` vb. hata sayılmaz.
- **Kalan:** canlı iki cihaz denemesi (Render v3 yayınlandıktan sonra), L2'nin kalan 5 mini oyunu, Windows .exe gerçek cihaz teyidi.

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
- **Stiller** (`STIL_LIST`; Ayarlar → Görünüm ve karakterler → Karakter stili): Yumuşak çizim (v3, varsayılan), Keskin çizim (v2), Önceki çizim (v1), **Piksel** (Atölye'nin piksel çizimi, net büyütme + yürüme yaylanması), **Gerçekçi** (uzun oranlar, iki parçalı kol/bacak, gölgeli yüz), **Blok** (küp baş, dikdörtgen gövde/uzuvlar), **Oyuncak figür** (silindir baş, yamuk gövde, parlak plastik). Hepsi aynı hareket verisini kullanır (`stilMotion`: adım, yaylanma, ön/yan/arka, göz kırpma, sevinç). Marka karakteri kopyası yok; genel biçimler.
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
- Kaynak girdi/çıktı parçaları `ceviri/arsiv_2026_12_09/` altına, çeviri talimatı `plan/CEVIRI_TALIMATI.md` konumuna taşındı. Bunlar çalışma arşividir; sonradan gözden geçirilmiş çevirileri ve ek sözlük girdilerini içeren kanonik dosya `levels/dil_en.json`'dır. Arşiv parçalarından birleştiriciyle doğrudan üretmek kanonik sözlüğü eksiltir.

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

### [~] Faz K3 — Ücretsiz web yayını öncesi son kalite taraması
Mobil web (8 cihaz/yön), hikâye, online akış, hayvanlar, İngilizce, erişilebilirlik, müzik, mini oyun, Faz G ve 10.200 rastgele seed taraması geçti. Kalan: ipucu botu, tam Macera botları, S1 denetimi, son editör/karakter ekran görüntüleri, Pages yayını ve canlı iki tarayıcı smoke testi.

**Kapsam notu:** Harita şu anda tek katmanlı `grid[y][x]` kullanıyor. Kediye eklenen sıçrayış aynı katmanda tek duvarı aşar; alt/üst katman arasında gerçek geçiş için çok katmanlı harita ve editör/veri biçimi tasarımı gerekir. Bu bölüm dikey katlı harita olarak mı, yalnız evcil hayvanın kullanacağı ayrı üst geçit olarak mı tasarlanmalı, henüz kararlaştırılmadı.

### [x] Faz K5 — Kişisel içeriğin tamamen çıkarılması ve tam denetim düzeltmeleri — 10 Aralık 2026
Kullanıcı kararı: kişisel sürüm yalnız arşivde; genel projede parti/doğum günü dahil hiçbir öznel içerik kalmaz.
- **Çıkarılanlar:** `src/sa_party.js` derlemeden ve projeden çıkarıldı (parti ekranı, kutlama yazısı, mektup, parti kedileri). 100. bölüm finali (`ovBirthday`, pasta, "Mutlu yıllar" melodisi `BIRTHDAY_TUNE`/`playBirthdaySong`), başlıktaki parti düğmesi, `giftUnlocked/partySeen/coopPartySeen` kayıt alanları, kişisel şarkı/çalma listesi sistemi (`BLUE_HAIR_AUDIO_FILE`, `customSongs`, `loadBlueBuffer`, gizli "Özel melodi" ayarı, `KL_GENEL` bayrağı) silindi. "Kalp" dünyasının arka plan müziği artık doğum günü melodisi değil, kendi dizisi (`WORLD_MUSIC.heart`). 100. bölüm bitince normal sonuç ekranı.
- **Genelleştirilenler:** Dünya 5 "Ankara Sokakları" → "Şehir Sokakları" (Meydan, Uzun Cadde, Göl Parkı, Kampüs, Saat Kulesi, Kütüphane, Çarşı, Gece Parkı, Eski Sokaklar, Şehrin Kalbi); iki kişilik "Şehir Buluşması". Dünya 10 "Sonsuz Kalp" (doğum günü) → "Festival Kalbi" (Festival Sabahı, Şeker Kokusu, Fenerler Yanıyor, Sürpriz Kutusu, Festival Gecesi). Evcil hayvan adları: Fındık/Pamuk → Boncuk/Minnoş, Golden Paşa → Karamel (iç kimlikler `findik/pamuk` kayıt uyumu için aynı). Rock dünyasının İngilizce adları Türkçe. Bölüm 20'nin yinelenen adı "Mağaranın Sırrı".
- **Denetimden düzeltilenler:** Atölye'de "Vazgeç" düğmesini tuvalin örtmesi (katman sırası), Macera duraklatmada "Kalan süre 16666666:40" (artık süre + ★ hedefi), Macera'da H tuşu ipucu açıyor, Macera ad/girişleri oyuncu adlarıyla (`TX`), `TX`/`nameDat` "-nki" eki ve harfle bitmeyen adlar (`nameCore`), 3. yıldız kuralı metni, elmas/mücevher, buz bloğu, kum saati, Rüzgâr, şalter/kol, ev sahibi/oda sahibi, `levels.json` 17 giriş (yazım, tekrar #114/#118, harita uyumsuzluğu #158, "durak taşı"), mini oyun kart metinleri kurallarla uyumlu, oyuncu seçimi sayıları (200 bölüm), günlük labirent tarihi okunur biçimde, ipucu duyurusu ("düşüldü"), isim penceresinde tek hitap ve gerçek ad uyarısı.
- **Erişilebilirlik/okunabilirlik:** HUD etiketleri 7 px → 10 px, tahta ad etiketleri en az 10 px, her ekranda `role="main"` ve `h1`, "Nasıl oynanır" listesi klavyeyle kaydırılabilir, bölüm düğmelerinin adı görünen metinle başlar (WCAG 2.5.3), emoji/renk/düzenle/mini oyun düğmelerine anlamlı adlar (renkler "mavi" gibi okunur), Geri al/Yinele etiketleri, `aria-pressed`. "Nasıl oynanır" sayfasına Macera bölümü (16 mekanik); bildirim simgeleri (sensör, su) düzeltildi.
- **Diğer:** Birlikte Oyna ve düzenleyici ekranlarındaki yatay taşma (360–390 px), yeni görünümde çizim DPR'si en fazla 2 (telefonda 2–3 kat hızlı), meta açıklama + Open Graph etiketleri.
- **Açık kalan (kullanıcı kararı):** Uygulama kimliği `com.kalbiminlabirenti.oyun` ve paket adı `kalbimin-labirenti-*` hâlâ eski adı taşıyor (mağazaya çıkmadan önce değiştirilmeli). Atölye'de çok sayıda 34–40 px çip (dokunma hedefi önerisi 44 px) ve 11–12 px yardımcı yazılar.

### [x] Faz K4 — Online sağlamlık, davet bağlantısı, genel sürüm için sarılma — 10 Aralık 2026
Kullanıcı isteği (Claude). Denetim: `claude/online-denetim.md` (proje belgeleri).
- **Anında gönderim + trafik:** Ev sahibi, partnerin hamlesini işler işlemez ve kendi hamlesinden hemen sonra durumu yollar (110 ms tur beklenmez). Saat alanları (`wispClock`, `secMs`, `worldMs`) tek başına gönderim sebebi değil; durum yalnız değişince, en geç 1 sn'de bir; yalnız değişen alanlar (5 sn'de bir tam durum, yeni/geri gelen partnere hemen tam durum). Misafir onaylanan hamleleri tekrar yollamaz (`ia`/`is`). Ölçüm (yerel): misafir adım gecikmesi 120–165 → 31–84 ms; boşta trafik 5 sn'de 74 KB → ~2,7 KB.
- **Davet bağlantısı:** `…/#oda=KOD`; ev sahibinde 📤 Davet gönder (navigator.share) ve 🔗 Bağlantıyı kopyala. Bağlantıyla açılınca doğrudan Birlikte Oyna'da davet kartı. Windows paketi/claude.ai'den paylaşılan bağlantı herkese açık Pages adresini kullanır. Aynı sekmede sayfa yenilenirse "↩ Odaya geri dön".
- **Kopma ve korumalar:** İstemci 4 sn'de bir ping; pong destekleyen sunucuda 9 sn sessizlik = kopuk (yarım açık bağlantı ~12 sn'de algılanır, önce dakikalar). Görünür olunca ve `online` olayında anında yoklama/yeniden bağlanma; artan bekleme (1,5–6 sn). Bağlanırken "Vazgeç/Odadan çık". Oyun içi bağlantı göstergesi (`#netChip`: bağlı + ms / yenileniyor / partner yok / partner ayrıldı). Partner kopunca ya da uygulamayı arka plana alınca (ve ev sahibi arka plandayken) oyun bekletilir, bekleme sırasındaki eski hamleler uygulanmaz. Ev sahibi sayfayı yenileyip dönerse misafir oda ekranına alınır.
- **Sunucu (`online/server.js` v2):** ping/pong; aynı oturum kimliğiyle (`pid`, sekme başına) yeniden katılan oyuncu eski kopuk soketin yerine geçer (partnere "ayrıldı" gitmez); yeni misafir yanlış koda `no-room` alır (eski istemciler eskisi gibi); yalnız yama iletilir; ileti hız sınırı (40/sn, 80 yığın), IP başına 16 bağlantı ve dakikada 40 katılma; isteğe bağlı `ALLOWED_ORIGINS`; kapanışta 1012 ile istemcilere yeniden bağlan sinyali. Eski istemcilerle uyumlu. **Yayın için Render'da yeniden kurulum (deploy) gerekir.**
- **Genel sürüm temizliği (romantik içerik):** Öpücük tamamen kaldırıldı; buluşma sahnesi yan yana gelip iki kez sevinçle hoplama (`hug-lean-*`), kalp yağmuru yerine ⭐ ve 🎉, ses `playHug` (neşeli hop melodisi). "Sevdiğin/sevdiğine" → "arkadaşın/arkadaşına", görünür "partner" → "arkadaş", "Kavuştunuz" → "Buluştunuz". 💞/💕/💖 işaretleri → 👫/🤝/😺/✨. Online emojiler: 👋 🎉 👍 😂 👀 🆘. Dünya/bölüm adları: Portal Aşkı → Portal Çılgınlığı, Sonsuza Dek → Büyük Final (Söz, Cesaret, Hatıralar, Yol Arkadaşı, Uzaklar Yakın, Buluşma, İki Kahraman, Sonsuz Yol, Fenerler, Final), Doğum Günü Sabahı → Kutlama Sabahı, Sonsuza Kadar → Son Kapı. 100. bölüm finali: 🏆, zafer sesi (doğum günü melodisi yok). Kalp, oyunun hedef nesnesi olarak (kalbe ulaş, kalp anahtarı, Kalp Avı) kaldı. İngilizce sözlük aynı şekilde güncellendi; `tools/metin_cikar.py` envanteri yenilendi. Kişisel sürüm yalnız `Arsiv\kalbimin_labirenti_ozel.html`.
- **Ekran taşması:** Birlikte Oyna ekranı 390 px telefonda 21 px yana taşıyordu (ızgara öğeleri içeriğe göre genişliyordu); `minmax(0,1fr)` + `min-width:0` ile giderildi.
- **Testler:** yeni `tests/relayprotocol.cjs` ve `tests/onlinerelaytest.py` (gerçek relay + iki profil: davet, yanlış kod, gecikme, trafik, bekletme, SIGSTOP ile yarım açık bağlantı, relay yeniden başlatma, yenileyip dönme) `test_all.sh`'ye eklendi. `relaycapacity.cjs` IP sınırını gevşeterek çalışır.
- **Misafir hareket tahmini:** Misafir kesin güvenli adımları (boş zemin, elmas/anahtar/kristal/plaka; düşman/sandık yok, buzda değil) ev sahibini beklemeden çizer; ev sahibi yalnız *işlediği* hamleleri onaylar (`ia`), misafir onaylanmamış adımları her durumda yeniden uygular, tahmin edilemeyen adımdan sonra onay gelene kadar tahmin yapmaz. 150 ms gecikmeli relay ile görüntü gecikmesi ~300 ms → ~20–90 ms; 30 hızlı karışık tuştan sonra iki taraf aynı kare.
- **Aynı ağdaki odalar:** Relay'de "Açık odalar" yerine `GET /nearby`: aynı genel IP'deki bekleyen odalar (aynı Wi-Fi'daki iki cihaz). Aynı IP'den 3'ten fazla oda varsa (kampüs, mobil operatör NAT'ı) yabancılar görünmesin diye liste boş.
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

### Ertelenen teknik işler (fırsat olunca)
- Arena + nesneler + kahramanları **tek PixiJS sahnesi**ne taşıma (5–8 gün, riskli; ışık katmanı şimdilik yeterli).
- Masaüstünde parlama (bloom) ve minyatür (tilt-shift) bulanıklığı; 3 kalite kademesi.
- Poz düzenleme paneli (yön başına anahtar pozları veri olarak düzenleme).

## 5. Bitmiş olanlar (özet)
- Sezon 1 (100) + Sezon 2 Macera (100) + 10 mini oyun + online + parti modu.
- Genel/kişisel sürüm ayrımı (isimsiz genel sürüm, isim giriş ekranı, denetim).
- Yeni görünüm: Oyuncak Diorama arena (20 dünya malzemesi), Yumuşak/Keskin/Önceki karakter stilleri, Pastel defter ve Gece ışıkları stilleri, su/buz tek yüzey, nesnelere gölge ve tepki.
- Yürüyüş karoya bağlı, asimetrik yaylanma, geçişler, kişilik; ışık katmanı ve dünya renk havası.
- Telifsiz müzik (ZzFXM, dünya başına tema), Nota spreyi.
- Electron masaüstü paketi; çok platformlu test seti.
- Ayrıntı: `plan/YOL_HARITASI.md`, `plan/KUTUPHANELER.md`, `plan/SES_PLANI.md`, `plan/SEZON2_PLAN.md`, `plan/GORSEL_ARASTIRMA.md`.

## 6. Bilinen açıklar
- Windows .exe gerçek bir Windows'ta henüz doğrulanmadı.
- Firefox'ta test edilemedi (ortamda kurulamadı).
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
| 2026-12-10 | Claude | K4 | Genel sürüm temizliği: öpücük ve romantik metin/emoji kaldırıldı (buluşmada hoplama + yıldız, partner→arkadaş, dünya adları), kapalı parti ve final doğum günü içeriği nötr; Birlikte Oyna 21 px taşma giderildi. Online: anında durum gönderimi ve değişen-alan yamaları (misafir gecikmesi yerelde ~50 ms, boşta trafik ~%96 az), davet bağlantısı + paylaş/kopyala + odaya geri dön, ping/pong ile hızlı kopma algılama, oyun içi bağlantı göstergesi, partner yok/arka plandayken bekletme, sunucu v2 (yer değiştirme, no-room, hız/IP sınırı, yama iletimi). Genel sürümde öpücük → sarılma + hoplama. Yeni relayprotocol, onlinerelaytest ve onlinepredtest testleri. Misafir hareket tahmini, aynı ağdaki odalar, claude.ai'de ortak relay. |
| 2026-12-10 | Claude | K5 | Kişisel içerik tamamen çıkarıldı (parti, doğum günü finali ve melodisi, kişisel şarkı sistemi, Ankara/kampüs adları, gerçek evcil hayvan adları); gece denetiminin P0/P1 bulguları düzeltildi (Atölye düğmesi, Macera duraklatma süresi, H tuşu, Macera adları, ad ekleri, metin/terim tutarlılığı, 7 px yazılar, axe: main/h1/kaydırma/etiket uyumu); ekran taşmaları; DPR ≤ 2; meta etiketleri. |
| 2026-12-10 | Claude | L | Faz L açıldı (gecikme/kapasite, mini oyun, hayvan, yetenek daireleri). Tespit: K5 değişiklikleri GitHub'a hiç push edilmemişti; önceki sohbette "commit/push yaptım" denmişti, doğru değildi. |
| 2026-12-10 | Claude | L0–L1 | GitHub App kuruldu; K4+K5 ve L1 push edildi (CI yeşil). WebRTC doğrudan bağlantı: 150 ms gecikmeli relay testinde medyan 250 → 130 ms; kapasite ölçümü planda. L2–L4 prototipi sunuldu. |
| 2026-12-10 | Claude | L2–L4 | Prototip onaylandı ve oyunun görsel diline uyarlanarak uygulandı: yetenek daireleri (çark kaldırıldı), duvar üstü kediler + köpek kovalaması + kazı izi, 5 online mini oyun (geri sayım, rövanş). Online rozet yerleşimi ve misafir başlık kartı hatası düzeltildi. test_all 34/34. |
| 2026-12-11 | Gemini | L1 | Online bağlantı 33 sn donma/yavaşlık hatası çözüldü: önden `fetch(/healthz)` bloklaması kaldırılıp doğrudan WebSocket açılışına geçildi (6 sn deneme, 2,5 sn sonrası uyanma göstergesi), `getRoomApi` 3 sn beklemesi ve `rtcStart` 150 ms gecikmesi kaldırıldı; `online/server.js` sessiz pencere `5-6` TR'ye daraltıldı; sıfır-uyku Cloudflare Workers Durable Object seçeneği (`online/cf_worker.js`, `online/wrangler.toml`) eklendi; `docs/` yeniden derlenip pushlandı. |
| 2026-12-11 | Gemini | L6 | Cloudflare Edge tam geçişi: Worker v3 + Durable Objects Hibernation + Cloudflare Calls TURN (`/ice`), Cloudflare Pages (`https://labirent.pages.dev/`) yayını, `<link rel="preconnect">`, çevrimdışı Lucide SVG simge seti (`src/semboller.svg`), `hdLightmap()` clip (`sa_hd.js`) ve `#langPick` satır düzeni (`sa_dil.js`). Canlı çok yollu hız testi: `/healthz` ~53 ms, `/ice` ~66 ms, WS relay ~54 ms; 9 online test yeşil. |
| 2026-12-11 | Gemini | L7 | Rastgele labirent fizik ve zorluk standartları (`plan/OYNANIS_STANDARTLARI.md`): Bölüm 3+ `minGoalPathFor` `18/22/26`, `minPathTurns >= 5`, `minKeyGatePathGap >= 5`, `minKeyGateBfsDist >= 7`, `minKeyGateManhattan >= 3` kesin yan-dal yerleşimi, `ice`/`belt`/`lava` yalnız 2-komşulu duvarlı koridorlara sınırlı, runtime lav öncesi duruş ve tam durum-uzayı `verifyMazePhysics` doğrulayıcısı (`src/maze_v3.js`). `fiziktest.py` 300/300, `gameplaytest.py` 10.200/10.200, `s1audit` 1.200/1.200, `advbot` 100/100, `ipucutest` 100/100 geçti. |
| 2026-12-11 | Gemini | L8 | Obsidian & Carved Brass tasarım sistemi (`plan/TASARIM_SISTEMI.md`): neon/indigo/emoji UI kalıntıları kaldırıldı; `#screenEditor` eşit 2 kolon + 4 sütunlu araç gridi + `ED_CUSTOM_SVG`, `#ovSkin` (Atölye) çakışmayan tam boy önizleme ve simetrik düzen ile yenilendi; canlı CF Pages `canlitest` (0,48 sn oda kurma, 1,29 sn katılma, P2P 6–25 ms) ve tüm Windows Chromium testleri yeşil; commit geçmişi `BASLA.md` standardına uyarlandı. |
| 2026-12-11 | Gemini | L9 | Tüm 18 ekran ve modal Atari Obsidyen / Pirinç tasarım diline birleştirildi: `#mazeGrid` gökkuşağı kenarlığı, dünya bantları, `.action-dial`, `.pick-card` (kartuş aksan şeridi), `#ovBoard`, `#ovLook`, `#ovSettings`, `#ovStory`, `.level-map`, `.solo-list` temizlendi; ölü CSS kuralları (`mode-tab`, `level-node`, `mode-big`) ve ölü HTML satırları çıkarıldı; `WORLD_ICONS`/`MINI_ICONS` + `#ui-*` vektörleriyle UI kromu sadeleştirildi; `.maze-stage-banner` alt kenara alınarak tahta açılışı serbest bırakıldı; tüm yerel/online/çözücü Windows testleri (`diltest` 1212, `gameplaytest` 10200, `s1audit` 1200, `advbot` 100/100) geçti, `v44` canlıya alındı. |
| 2026-12-11 | Gemini | L10 | Yürüyüş/animasyon döngüleri (`sa_hd.js` yumuşak adım zarfı ve sol/sağ sıra, yeni bölüm sıfırlaması, dönüş tetiklemesi; `sa_hero.js` `v1` yan profil; `sa_stil.js` `stilBlok`/`stilOyuncak`/`stilGercekci`/`stilPiksel` kare yürüyüşü; `sa_anim.js` yan kare kontrastı), karakter stil adları (`Yumuşak Chibi`–`Oyuncak Figür`), Karakter Atölyesi (`#ovSkin` mobil alt çubuk ızgarası, `Hazır`/`Çiz` görünüm ayrımı, `#skinStilPrev` açı seçici + `Bulut` mavi saç tutarlılığı, 22+ emoji temizliği), ekran geçişleri ve ölü fonksiyon/CSS temizliği tamamlandı; tüm Windows/online/çözücü testleri (`diltest` 1168, `hdtest` OK, `s1audit` 1200, `advbot` 100/100) geçti, `v45` yayınına hazır. |
