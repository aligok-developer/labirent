# BAŞLA — Labirent

Her yapay zekâ ajanı (Claude, Codex, Gemini, Copilot, Cursor…) işe **bu dosyayla** başlar. Bütün belgeler bu klasördedir; projede başka .md yoktur (kökte yalnız `README.md` ve ajan yönlendirmeleri `AGENTS.md`/`CLAUDE.md`/`GEMINI.md`).

## 1. Okuma sırası (gerisini okuma)
1. Bu dosya.
2. `FAZ_PLANI.md` → Bölüm 0 (sıradaki faz + **kilit**), 2 (klasörler, ad standardı, kurallar), 3 (derleme/test/teslim), 3b (tasarruf), sonra yalnız sıradaki fazın bölümü.
3. İşe göre gerekirse: `PLATFORMLAR.md` (paketleme), `SEZON2_PLAN.md` (bölüm/mekanik), `SES_PLANI.md` (ses), `HIKAYE_PLANI.md` (hikâye, sahne ve animasyon kuralları), `KUTUPHANELER.md` (yeni kütüphane, lisans), `GORSEL_ARASTIRMA.md` (görsel), `YOL_HARITASI.md` (büyük resim, geçmiş).
4. Kodda bir şey ararken dosyaları baştan okuma: `grep -n` kullan.

## 2. Çok-ajan kuralları (sapma olmasın)
1. **Tek plan:** Yalnız `FAZ_PLANI.md`'deki sıradaki fazı yap. Plan dışı iş isteği gelirse önce plana madde olarak ekle, sonra yap.
2. **Kilit ve kontrol noktası:** Başlarken `FAZ_PLANI.md` Bölüm 0'daki **"Aktif çalışma"** satırını ve **"Son devir noktası (Checkpoint)"** tablosunu kontrol et, işe başlarken kilidi doldur, bitince güncelle ve `_boş_` yap.
3. **Tek kaynak:** Bu klasör (`11-labirent/proje`, GitHub deposu `aligok-developer/labirent`) projenin tek kaynağıdır; kod `src/`, belgeler `plan/` içinde. Kök `11-labirent/` altında yedek, çalışma kopyası veya geçici betik tutulmaz.
4. **Tek standart:** Ad kuralları `FAZ_PLANI.md` Bölüm 2'de; `python tools/yapi_denetle.py` → `YAPI OK` olmadan iş bitmez.
5. **Kanıt olmadan "bitti" yok:** Oyun kodu değiştiyse (ilk seferde `npm ci`) `python tools/build.py dist`, `python tools/build.py docs`, ilgili Playwright + Node/CJS testleri + `yapi_denetle.py` tamamen ✅. Bitmiş fazı `[x]` yap, günlüğe satır ekle, "Uygulama notları" ve "Son devir noktası"nı güncelle.
6. **Gizlilik ve lisans:** Projede gerçek kişi adı, kişisel içerik ya da telifli müzik/görsel olmaz. Kahraman adlarını oyuncu yazar (`NM()`); yeni kütüphane/varlık lisansı `plan/KUTUPHANELER.md`'ye yazılır.
7. Kullanıcıyla **Türkçe**, kısa konuş; token ve süre dikkatli harcanır.
8. **Git commit standardı ve GitHub katkı kimliği:**
   - Tüm commit mesajları `<Kapsam>: <Büyük harfle başlayan net Türkçe özet>` biçiminde olmalıdır (ör. `L11: Karakter Atölyesi ve çift kanallı WebRTC P2P`, `Plan: Tasarım sistemi ve faz kilidi güncellendi`). Sondaki nokta kullanılmaz; İngilizce, küçük harfli özet veya ASCII Türkçe karakter (`s/c/g/o/u/i`) ile commit atılmaz.
   - Commit'leri `aligok-developer` GitHub profiline bağlamak için doğrulanmış no-reply e-postasını kullan: `176768828+aligok-developer@users.noreply.github.com`.
   - Commit oluşturmadan önce `git config --local user.name "aligok-developer"` ve `git config --local user.email "176768828+aligok-developer@users.noreply.github.com"` ayarla; `git var GIT_AUTHOR_IDENT` ve `git var GIT_COMMITTER_IDENT` ile doğrula. `devhub@local` görünüyorsa commit etme (`GIT_AUTHOR_EMAIL` / `GIT_COMMITTER_EMAIL` ortam değişkenleri eziyor olabilir).
   - Kullanıcı açıkça istemedikçe geçmişi yeniden yazma, force-push yapma veya mevcut yorumları silme/değiştirme.

## 3. Ajan devir ve yarım kalan işi devralma protokolü (Multi-Agent Handoff)
Bir yapay zekâ ajanı (veya model sürümü) yanıtı yarım bıraksa ya da kotaya/oturuma takılsa bile bir sonraki ajan tam kaldığı yerden devam edebilmelidir:
1. İlk iş `git status`, `git diff --stat` ve `git log -n 5 --oneline` çalıştırıp `FAZ_PLANI.md` Bölüm 0 (`Aktif çalışma` + `Son devir noktası`) ile karşılaştır.
2. Eğer yarım kalmış değişiklik varsa (ör. `src/` düzenlenmiş ama `docs/index.html` eşlenmemiş veya testler koşulmamışsa), önce yarım kalan işi tamamlayıp test kapısından geçir (`dist/index.html` === `docs/index.html`), ardından `FAZ_PLANI.md`'deki devir tablosunu güncelle ve kilidi `_boş_` yap.
3. Çalışma ortamı bilgisi:
   - Windows Playwright için yerel Chromium yolu gerekirse `KL_BROWSER_PATH` ortam değişkeniyle verilir (ör. `.../ms-playwright/chromium-*/chrome-win64/chrome.exe`).
   - Aktif bulut adresleri: GitHub Pages `https://aligok-developer.github.io/labirent/` · Cloudflare Pages `https://labirent.pages.dev/` · Cloudflare Workers Relay + TURN `wss://labirent-relay.betteraligok.workers.dev` (`/healthz`, `/ice`).
   - Her zaman kullanıcıya güncel canlı adresleri (`docs/index.html` + CF Pages deploy) eşitlenmiş biçimde teslim et.
