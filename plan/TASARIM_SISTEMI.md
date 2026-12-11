# Labirent — Tasarım Sistemi ve UI/UX Standardı

Bu belge oyunun web, masaüstü ve mobil arayüzündeki bütün ekranların **tek bir görsel dil** ve **simetrik yerleşim** altında kalması için kanonik standarttır (`Faz L6–L10`).

## 1. Estetik kimlik: Obsidian Observatory & Carved Brass Diorama

Oyunun tahtasında PixiJS/Canvas 2D ile çizilen taş/ahşap zemin, sıcak fener ışığı ve su/ateş kontrastı arayüz panellerinin de tasarım dilidir. Yapay zekâ şablonu izlenimi veren koyu indigo-mor neonlar ve rastgele emojiler arayüz kromunda kullanılmaz.

| Rol | Değer / Kural | Gerekçe |
|---|---|---|
| Ana zemin | `#0d1019` → `#141927` (`--el-bg`) | Taş/ahşap diorama tahtasını öne çıkaran sakin koyu zemin |
| Kart / panel yüzeyi | `#1b2132` → `#121622` (`--el-panel`) | Yalnız ince sıcak taş çerçeve `1px solid rgba(226,212,178,.18)` |
| Birincil vurgu | `#eab348` (`--el-gold`, koyu bronz yazı `#271503`) | Pirinç/altın birincil çağrı (`btn-gold`) |
| Element aksanları | Ateş `#f07438`, Su `#48b4eb` | Yalnız karakter, element ve kural anlatımında |
| Yasak desenler | Çoklu gökkuşağı kenarlıklar (`#b44bff`), dev bulanık CSS küreler (`.title-orb`), UI düğmelerinde sistem emojileri | "AI ürünü" görünümünü kesin olarak önler |

## 2. Simge ve tipografi disiplini

- Tüm arayüz düğmeleri, durum rozetleri, HUD istatistikleri ve sekmeler **yalnız çevrimdışı vektör SVG** (`src/semboller.svg` `#ui-*` + `.ui-ic`) veya CSS geometrik işaretçileri (`.net-dot`) kullanır.
- Oyun içi ifade balonları ve hikâye nesneleri (ör. sahne emojileri veya koleksiyon ikonları) haricinde sistem emojisi bulundurulmaz.
- Sayısal sayaçlar (`net-ms`, zaman, adım, kod) `tabular-nums` veya eşit aralıklı monospace font kullanır; kart başlıkları ve düğme yükseklikleri (`min-height: 44px`) dokunmatik hedef standardına uyar.

## 3. Simetri ve ekran yerleşim kuralları

- **Düzenleyici (`#screenEditor`):** Masaüstünde (`>= 900px`) tahta sütunu ve araç/palet sütunu eşit ağırlıklı (`minmax(0,1fr) minmax(0,1fr)`) ve aynı dikey hizadadır; üst çubuk dengelidir; araç düğmeleri sabit sütunlu eşit ızgara (`repeat(4, minmax(0,1fr))` / `repeat(5, minmax(0,1fr))`), alt aksiyonlar eşit sütunlu simetrik satırlardır.
- **Karakter Atölyesi (`#ovSkin`):** Üst şerit `1fr auto 1fr` (Kahraman seçimi · Mod sekmesi · Bakış açısı); gövde (`#ovSkin .skin-body`) kendi içinde kayar, alt aksiyon şeridi (`#ovSkin .skin-actions`) **asla liste üstüne bindirilmez**. Tema önizleme tuvali (`#skinStilPrev`) panelin obsidiyen yüzeyine gömülüdür (dışarı taşan açık bej kutu yok). Kategori etiketleri kırpılmadan sarılır (`flex-wrap: wrap`).
- **Ayarlar & Dil seçici (`#langPick`):** Dil düğmeleri yan yana segmentli tek satırda hizalanır; dikey yığılma olmaz.
- **Birlikte Oyna (`#screenCoop`):** Kartlar sade tek hiyerarşidedir (`Oda kur` birincil altın, katıl/paylaş ikincil); tekrarlayan açıklama satırları yoktur.
- **Oyun Tahtası (`#screenGame`):** HD ışık haritası (`hdLightmap`) yalnızca taş tahta sınırları içinde kesilir; `#mazeGrid` çevresinde dikdörtgen leke taşmaz.
