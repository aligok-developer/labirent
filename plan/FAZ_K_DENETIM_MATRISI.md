# Faz K — Kullanıcı İstekleri Denetim Matrisi

Son denetim: 2026-12-10. Bu belge, uzun gereksinim metnindeki her maddeyi proje içindeki kanıt ve kabul testiyle eşleştirir.

| Gereksinim | Durum | Proje kanıtı | Kabul kontrolü |
|---|---|---|---|
| Mobilde klavyesiz yetenek kullanımı | Uygulandı | `src/sa_body.html` `#abilityWheel`, `src/sa_app_tail.js` dokunmatik çark | `tests/mobiltest.py`, dokunmatik/klavyesiz smoke |
| Yetenek çarkında yön seçimi ve kapatma | Uygulandı | `src/maze_v3.css`, `abilityWheel` yön düğmeleri | Düğmeler 44px+, Escape/dış alan kapatma |
| Oda sahibinin karakter görünümünün eşlenmesi | Uygulandı | `onlineLookPacket`, `applyOnlineLook`, host presence | İki tarayıcı online smoke |
| Online kampanyanın tek 1–200 akışı | Uygulandı | `Hikâye kampanyası · 1–200`, `coopIntro`, 101 devamı | Başlangıç 1, 100 sonrası 101, başlıkta ayrı sezon yok |
| Hikâyenin 1. bölümde başlaması | Uygulandı | `sa_story.js` `coopIntro`, `startCoop` sarmalayıcısı | Oda sahibi 1. bölümü açınca giriş sahnesi |
| 101–200'de ara dünya hikâyeleri | Uygulandı | `g11a…g20b`, `advStart` ve `finishMazeLevel` bağları | 101, 111… ve dünya sonları |
| Hayalet/ruh kaçış ve karşı oyun | Mevcut mekanik denetlendi | `mazeWorldTick`, `mazeShadowNextStep`, ıslatma/dondurma | Tehdit uyarısı, kovalamaca, kaçış/karşı yetenek |
| Müzik | Uygulandı | `src/sa_app_head.js` WebAudio dünya temaları | `MUZIKSONUC`, müzik aç/kapat |
| Hayvan stilleri | Kısmi | Kedi SVG varyantları ve koleksiyon kaydı mevcut | Hayvan seçimi/uygulaması için editör UI denetimi |
| Hayvan davranış çeşitliliği | Kısmi | `mazeKittenTick` rastgele hareket/koklama | Güvenli rastgele hareket; katlar arası fizik davranışı ayrıca tasarım kararı |
| Editör/karakter tasarım eksikleri | Denetimde | `sa_app_tail.js` editör akışı ve gömülü tasarım bileşenleri | Editör açılışı, kaydetme, önizleme, mobil erişim |
| Planın proje içinde tutulması | Uygulandı | `plan/FAZ_K_2026_12_MOBIL_HIKAYE_PLAN.md`, bu matris | Git izlenebilirliği |
| Temiz yayın ve test | Uygulandı/tekrarlanıyor | `tools/build.py`, `tools/yapi_denetle.py`, canlı smoke | dist/docs üretimi, yapı/dil/erişim testleri |

## Bilinçli tasarım sınırı

“Kedinin alt labirentten üst kata fiziksel zıplaması” mevcut tek katmanlı ızgara modelinde doğrudan uygulanırsa çarpışma ve çevrimiçi deterministik senkron bozulur. Bu nedenle ilk sürümde güvenli, görünür ve deterministik rastgele hayvan davranışı korunur; çok katlı fizik davranışı ayrı bir mekanik tasarımına ayrılmıştır.
