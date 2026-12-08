# Mobil sürüm (Android + iOS, Capacitor 9)

Oyunun kendisi `dist/index.html`; bu klasör onu telefon uygulamasına saran kabuktur. Oyun kodunda mobil için özel bir değişiklik yoktur:
- Android geri tuşu oyunda bir adım geri gider (duraklat / pencere kapat), ana ekranda uygulamadan çıkar (`sa_app_tail.js`, `popstate`).
- Uygulama arka plana geçince oyun duraklar, ses susar; kayıt cihazdaki WebView depolamasında kalır.

Gerekenler: Node.js 24+ (Capacitor CLI şartı), Android için **Android Studio** (SDK 37), iOS için **Mac + Xcode 26**.

## Android
```
cd KalbiminLabirenti(_Ozel)/proje        # ya da genel sürümün kökü
python tools/build.py dist
cd platforms/mobil
npm install
npm run esitle        # dist/index.html → www/ → android/ ve ios/
npm run android       # Android Studio'yu açar
```
Android Studio'da: telefonu USB hata ayıklamayla bağla ya da emülatör aç → ▶ Run. APK: Build → Build Bundle(s)/APK(s) → Build APK(s).
Play Store için: Build → Generate Signed Bundle (AAB) → yeni anahtar deposu oluştur (**anahtar dosyasını ve şifresini kaybetme**). Hedef SDK 37 (Play'in API 36+ şartını karşılar). Kişisel geliştirici hesaplarında yayından önce 12 test kullanıcısıyla 14 günlük kapalı test gerekir.

## iOS
Mac'te: `npm run esitle && npm run ios` → Xcode'da takım (Apple Developer hesabı) seç → ▶ Run.

## Notlar
- Uygulama kimliği: `com.kalbiminlabirenti.oyun` (`capacitor.config.json`). Sürüm numarası: `android/app/build.gradle` (versionCode/versionName) ve Xcode.
- Simge ve açılış ekranı henüz varsayılan Capacitor görselleri (Faz D2: `@capacitor/assets` ile üretilecek).
- `www/`, `android/app/src/main/assets/public/`, `ios/App/App/public/` üretilir; genel sürüme kopyalanmaz.
