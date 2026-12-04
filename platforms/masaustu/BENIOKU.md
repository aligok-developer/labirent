# Masaüstü sürümü (Windows .exe · Linux · macOS)

Oyunun kendisi tek bir HTML dosyasıdır; masaüstü sürümü onu Electron penceresinde açar. İnternet gerekmez, kayıtlar uygulamanın kendi deposunda kalır.

## Paket üretme

Gerekenler: Node.js 20+, Python 3.

```bash
cd platforms/masaustu
npm install
npm run paket:windows   # cikti/Kalbimin Labirenti-win32-x64/KalbiminLabirenti.exe
npm run paket:linux     # cikti/Kalbimin Labirenti-linux-x64/KalbiminLabirenti
npm run paket:mac       # macOS'ta çalıştırılmalı (imzalama için)
```

`paketle.js` önce `tools/build.py` ile oyunu derler, sonra Electron 45 ile paketler.

## Kullanım
- **F11** ya da **Alt+Enter**: tam ekran.
- Dış bağlantılar sistem tarayıcısında açılır; oyun penceresi başka sayfaya gitmez.
- Güvenlik: `contextIsolation`, `sandbox`, Node erişimi kapalı.

## Test
`tools/test_all.sh`, `node_modules` kuruluysa uygulamayı ekransız (xvfb) açar ve oyunun, PixiJS'in ve ses motorunun hatasız yüklendiğini doğrular.

## Notlar
- Boyut: Electron yaklaşık 100 MB'tır (sıkıştırılmış). Daha küçük kurulum için ileride **Tauri** değerlendirilebilir (yol haritası, Faz 8).
- Windows'ta ilk açılışta SmartScreen "tanınmayan uygulama" uyarısı çıkabilir. Kod imzalama sertifikası alınınca bu uyarı kalkar.
