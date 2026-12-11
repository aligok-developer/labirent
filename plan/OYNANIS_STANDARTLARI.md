# Rastgele Bölüm Oynanış Standartları

Bu sözleşme, Android/iOS paketlerinden bağımsız olarak web, masaüstü ve online üretimde geçerlidir. Aynı tohum aynı haritayı üretir; tüm ölçütler üretim sırasında `plan.quality` alanına yazılır.

## Zorunlu kurallar (`Faz L7`)

| Ölçüm | Standart | Gerekçe |
|---|---|---|
| Başlangıç → kalp minimum yolu (`minGoalPath`) | Bölüm 1–2: `10` karo · Bölüm 3+ (`easy/medium/hard`): `18 / 22 / 26` karo | 15×15 tahtada çeyreğe gelmeden erken bitişi önler |
| Yol dönüş sayısı (`minPathTurns`) | Bölüm 3+ için en az `5` 90° dönüş | Düz koridorla anında biten tekdüze rotaları önler |
| Yan kol zenginliği (`minCollectibleBranches`) | Bölüm 3+ için en az `2` ödüllü yan dal | Keşif ve risk-ödül dengesi sağlar |
| Renkli/Kalp anahtar → ilgili kapı | En az `5` yol-attach aralığı **ve** `>= 7` gerçek BFS adımı **ve** `>= 3` Manhattan mesafesi **ve zorunlu yan dalda** (`onPath === false`) | Kapının hemen yanında anahtar doğmasını kesin olarak önler |
| Şalter → renkli kapı (`lever -> ldoor`) | En az `5` yol-attach aralığı **ve** `>= 7` BFS adımı **ve zorunlu yan dalda** | Şalteri kapının dibine koymaz |
| Altın anahtar → sandık/kafes | En az `8` karo BFS mesafesi | Sandık anahtarının dibinde doğmasını engeller |
| Buz / İtici Bant güvenliği | Yalnız `openCount === 2` (düz duvarlı koridor), asla kavşak/T-dönüşünde değil; bitişi ve lav/zehir komşusu yasak | Yatayda kayarken dikey çıkışa/kalbe dönememe (softlock) hatasını kökünden çözer |
| Lav güvenliği | Yalnız `openCount === 2` koridorda; giriş ve iniş karoları temiz zemin (`!ice/belt/lava/poison/engel`) | Atlama sonrası sıkışmayı/ölümü önler |
| Zorunlu engel yoğunluğu | Yolun `%42`’sini aşmaz | Sürekli kilit/engel duvarı oluşmasını önler |
| Başlangıç çevresi | İlk `3` karo içinde tehdit/zehir yok | Oyuncuya güvenli başlangıç alanı bırakır |
| Tam fizik doğrulaması (`physicsSolvable`) | Buz kayması, bant, lav atlama, ateş/su/kova, buz bloğu, anahtar, sandık, şalter, plaka, ayna/ışık, çöken zemin ve portalı simüle eden durum-uzayı çözücü `true` döner | Gerçekten geçilemeyen (imkânsız) harita üretimini %0'a indirir |
| Online determinizm | Host tohumu misafire aynen gönderilir | İki oyuncuda farklı harita oluşmaz |
| Dolanılan engel (`bypassable-blocker`) | Çözüm yolundaki engel (kapı, kilitli kapı, zamanlı kapı, ışık kapısı, kum saati kapısı, ateş, lav, buz bloğu) kaldırıldığında kalbe başka yoldan ulaşılabiliyorsa bölüm yeniden üretilir | Oyuncunun yanından dolaşıp geçtiği engel anlamsızdır |
| Boş engel (`blocker-guards-nothing`) | Yol dışındaki engel kaldırıldığında hiçbir ödüle (elmas, sandık, anahtar, kafes, şalter, plaka…) yeni erişim açılmıyorsa bölüm yeniden üretilir | Boş köşeyi kapatan kapı oyuncuyu yanıltır |
| Kavşakta lav (`lava-at-junction`) | Lav 3 ya da daha çok açık komşulu karede olmaz | Lav, koridorda düz çizgide atlanacak bir engeldir (Bulut lavdan düz atlar) |
| Zamanlı kapı plakası | Plaka, zamanlı kapıya yol boyunca 2–9 / 2–8 / 2–6 adım uzaklıkta yerleşir (kolay / orta / zor; `plateSteps`), kapı 11 / 8 / 6 sn açık kalır (`plateTime`); denetim lav atlamasını da hesaba katar | Kapı kapanmadan yetişilebilmeli |

## Üretim ve test davranışı

- `plan.quality.ok` false ise aday tohum reddedilir (`qualityAttempts: 48` denemeye kadar yenilenir); yayında `quality.ok === false` kabul hatasıdır.
- `tests/gameplaytest.py` (10.200 rastgele solo + co-op bölüm) ve `tests/fiziktest.py` (yatay/dikey buz-lav kesişim, yakın anahtar, kısa yol ve imkânsız sahne regresyon testleri) zorunlu yayın kapısıdır.

## Kabul testleri

1. `tests/gameplaytest.py`: 1–100 rastgele tek oyunculu ve co-op bölüm (10.200 tohum), sıfır `quality.issues`, sıfır çözümsüzlük.
2. `tests/fiziktest.py`: Buz kayması + dikey çıkış, lav + buz ayırımı, kapı-anahtar uzaklık garantisi, erken bitiş engeli ve `physicsSolvable` doğrulama testleri.
3. 101–200 Macera: `tests/advbot.py` ve `tests/ipucutest.py` yeşil.
4. `tests/bolumtest.py --tur 2 --bos`: kahramana duyarlı denetim (`tests/s1audit/kahraman.js`) — Bulut lavdan düz atlar, Güneş suya giremez, kum saati süresi, kavşakta lav, dolanılan/boş engel; 1–100 × tek/iki kişi × 3 zorluk × 2 tur.
