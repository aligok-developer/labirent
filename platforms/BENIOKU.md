# Platformlar

| Klasör | Ne üretir | Nerede derlenir |
|---|---|---|
| `web/` | GitHub Pages klasörü + itch.io zip | Her yerde (Python) |
| `masaustu/` | Windows .exe, Linux, macOS (Electron 45) | Her yerde (Node); `node paketle.js win32` |
| `mobil/` | Android APK/AAB ve iOS (Capacitor 9) | Android Studio / Xcode |

Hepsi aynı oyunu kullanır: önce `python tools/build.py dist`. Her klasörün kendi `BENIOKU.md` dosyası var.
