# Platformlar — derleme ve paketleme

Hepsi aynı oyunu kullanır: önce `python tools/build.py dist` (çıktı: `dist/index.html`). Kod `platforms/<platform>/` altında, derlenmiş paketler `paketler/<platform>/` altında durur (git'e girmez).

| Klasör | Ne üretir | Nerede derlenir |
|---|---|---|
| `platforms/web/` | GitHub Pages klasörü + itch.io zip | Her yerde (Python) |
| `platforms/masaustu/` | Windows .exe, Linux, macOS (Electron 45) | Her yerde (Node) |
| `platforms/mobil/` | Android APK/AAB ve iOS (Capacitor 9) | Android Studio / Xcode |

Paket adı standardı: `labirent_<sürüm>_<platform>.zip` (ör. `paketler/windows/labirent_v38_windows.zip`).

## Web
Oyun tek bir `index.html` dosyasıdır; sunucu gerektirmez (çift tıklayınca da açılır).

```
python tools/build.py dist            # proje kökünden
python platforms/web/paketle.py       # cikti/site/ ve cikti/labirent_web.zip
```

- **GitHub Pages:** `docs/index.html` dosyası ana daldan doğrudan yayınlanır (`https://aligok-developer.github.io/labirent/`). Paketleme için `cikti/site/` klasörü de `platforms/web/paketle.py` ile üretilir.
- **Cloudflare Pages:** `dist/index.html` üretim kenar sunumuna Direct Upload ile eşitlenir (`https://labirent.pages.dev/`).
- **itch.io:** "HTML" türünde proje aç, `labirent_web.zip` yükle, "This file will be played in the browser" seç, boyut 1280×800 ve "Fullscreen button" açık.
- **Online mod:** `wss://labirent-relay.betteraligok.workers.dev` (Cloudflare Workers + Durable Objects sıfır uyku + `/ice` TURN destekli WebRTC P2P), `online/` içindeki yedek Node/Render relay ile birlikte tüm HTTP/HTTPS ve masaüstü sürümlerinde çalışır.
- `cikti/` üretilir, elle düzenlenmez ve depoya girmez.

## Masaüstü (Windows .exe · Linux · macOS)
Oyunun kendisi tek bir HTML dosyasıdır; masaüstü sürümü onu Electron penceresinde açar. İnternet gerekmez, kayıtlar uygulamanın kendi deposunda kalır.

### Paket üretme

Gerekenler: Node.js 20+, Python 3.

```bash
cd platforms/masaustu
npm install
npm run paket:windows   # cikti/Labirent-win32-x64/Labirent.exe
npm run paket:linux     # cikti/Labirent-linux-x64/Labirent
npm run paket:mac       # macOS'ta çalıştırılmalı (imzalama için)
```

`paketle.js` önce `tools/build.py` ile oyunu derler, sonra Electron 45 ile paketler.

### Kullanım
- **F11** ya da **Alt+Enter**: tam ekran.
- Dış bağlantılar sistem tarayıcısında açılır; oyun penceresi başka sayfaya gitmez.
- Güvenlik: `contextIsolation`, `sandbox`, Node erişimi kapalı.

### Test
`tools/test_all.sh`, `node_modules` kuruluysa uygulamayı ekransız (xvfb) açar ve oyunun, PixiJS'in ve ses motorunun hatasız yüklendiğini doğrular.

### Notlar
- Boyut: Electron yaklaşık 100 MB'tır (sıkıştırılmış). Daha küçük kurulum için ileride **Tauri** değerlendirilebilir (yol haritası, Faz 8).
- Windows'ta ilk açılışta SmartScreen "tanınmayan uygulama" uyarısı çıkabilir. Kod imzalama sertifikası alınınca bu uyarı kalkar.

## Mobil (Android + iOS, Capacitor 9)
Oyunun kendisi `dist/index.html`; bu klasör onu telefon uygulamasına saran kabuktur. Oyun kodunda mobil için özel bir değişiklik yoktur:
- Android geri tuşu oyunda bir adım geri gider (duraklat / pencere kapat), ana ekranda uygulamadan çıkar (`sa_app_tail.js`, `popstate`).
- Uygulama arka plana geçince oyun duraklar, ses susar; kayıt cihazdaki WebView depolamasında kalır.

Gerekenler: Node.js 24+ (Capacitor CLI şartı), Android için **Android Studio** (SDK 37), iOS için **Mac + Xcode 26**.

### Android
```
cd proje
python tools/build.py dist
cd platforms/mobil
npm install
npm run esitle        # dist/index.html → www/ → android/ ve ios/
npm run android       # Android Studio'yu açar
```
Android Studio'da: telefonu USB hata ayıklamayla bağla ya da emülatör aç → ▶ Run. APK: Build → Build Bundle(s)/APK(s) → Build APK(s).
Play Store için: Build → Generate Signed Bundle (AAB) → yeni anahtar deposu oluştur (**anahtar dosyasını ve şifresini kaybetme**). Hedef SDK 37 (Play'in API 36+ şartını karşılar). Kişisel geliştirici hesaplarında yayından önce 12 test kullanıcısıyla 14 günlük kapalı test gerekir.

### iOS
Mac'te: `npm run esitle && npm run ios` → Xcode'da takım (Apple Developer hesabı) seç → ▶ Run.

### Notlar
- Uygulama kimliği: `io.github.aligokdeveloper.labirent` (10 Aralık 2026'da eski oyun adını taşıyan kimlikten geçildi; uygulama mağazaya hiç çıkmadığı için kimse etkilenmedi) (`capacitor.config.json`). Sürüm numarası: `android/app/build.gradle` (versionCode/versionName) ve Xcode.
- Simge ve açılış ekranı henüz varsayılan Capacitor görselleri (Faz D2: `@capacitor/assets` ile üretilecek).
- `www/`, `android/app/src/main/assets/public/`, `ios/App/App/public/` üretilir; depoya girmez (.gitignore).
