# Rastgele Bölüm Oynanış Standartları

Bu sözleşme, Android/iOS paketlerinden bağımsız olarak web, masaüstü ve online üretimde geçerlidir. Aynı tohum aynı haritayı üretir; kalite ölçümü üretim sırasında `plan.quality` alanına yazılır.

## Zorunlu kurallar

| Ölçüm | Standart | Gerekçe |
|---|---:|---|
| Başlangıç → kalp minimum yolu | Bölüm 3+ için 8 karo | İlk dakikada biten veya anlamsız harita oluşmasını önler |
| Anahtar → ilgili kapı yol sırası | Anahtar kapıdan önce, en az 3 path-attach aralığı | Oyuncuya keşif/ödül ritmi verir |
| Altın anahtar → sandık | En az 6 karo BFS mesafesi | Sandık anahtarının dibinde doğmasını engeller |
| Zorunlu engel yoğunluğu | Yolun %42’sini aşmaz | Sürekli kilit/engel duvarı oluşmasını önler |
| Başlangıç çevresi | İlk 3 karo içinde tehdit/zehir yok | Oyuncuya güvenli öğrenme alanı bırakır |
| Toplanabilir yan dal | En az 1 erişilebilir dal | Harita yalnızca düz çözüm koridoru olmaz |
| Online determinism | Host tohumu guest’e aynen gönderilir | İki oyuncuda farklı harita oluşmaz |

## Üretim ve test davranışı

- Üretici anahtar adayını kapıdan en az üç yol-attach geriye seçer; kısa haritalarda güvenli minimuma düşer.
- `plan.quality.ok` false ise bu bir yayın kabul hatasıdır; bölüm yeniden üretim/seed sweep testine alınır.
- Standartlar bulmacanın çözümünü fiziksel olarak değiştirmez; yalnızca rastgele yerleşimin güvenli sınırlar içinde kalmasını sağlar.
- Tehditler başlangıç alanından ayrıştırılır; gölge/ruh gibi hareketli tehditler oyuncunun kaçış koridorunu tamamen kapatamaz.

## Kabul testleri

1. 1–100 rastgele tek oyunculu bölüm: her seed için `quality.ok` ve çözüm yolu.
2. 1–100 co-op bölüm: aynı seed ile host/guest grid ve nesne özeti eşit.
3. 101–200 Macera: mevcut macro/solver testleri ve ipucu testleri yeşil.
4. En az 10.000 seed sweep: kalite ihlali, başlangıç tehdidi ve erişilemeyen zorunlu nesne sayısı sıfır.

## Son doğrulama · 10 Aralık 2026

`tests/gameplaytest.py`: **10.200/10.200** örnek geçti (tek oyunculu 5.100, co-op 5.100); kalite ihlali ve aynı tohum tekrarı 0. En yüksek yeniden deneme solo 11, co-op 18 oldu; sınır 24.

