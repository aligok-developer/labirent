# Labirent — Android/iOS öncesi kalite ve içerik planı

Tarih: 10 Aralık 2026  
Kapsam: Web masaüstü + dokunmatik web. Android/iOS paket fazı bu planın kabulünden sonra.

## Amaç

Mobil cihazda klavye kısayollarına ihtiyaç bırakmadan tüm yetenekleri kullanılabilir yapmak; online iki oyuncuda oda sahibinin seçtiği görünümü iki tarafta tutarlı göstermek; kampanyayı 1. bölümden başlatmak; tehdit, hayvan, müzik ve hikâye katmanlarını bölüm akışına bağlamak; editör ve karakter/hayvan atölyelerini tamamlamak.

## Uygulama sırası

### K1 — Dokunmatik yetenek çarkı ve kontrol standardı

- `btnAbility` mobilde görünür, en az 52 px dokunma alanına sahip olur.
- Düğmeye dokununca altıgen/yuvarlak yetenek çarkı açılır; her yetenek simgesi, adı, kalan hakkı ve kısa açıklaması görünür.
- Çark dışına dokunma, Esc ve geri hareketi çarkı kapatır.
- Klavye `Space/E/Y` yolları aynı tek komut fonksiyonuna bağlanır; mobil ve masaüstü farklı davranmaz.
- Yön seçen yeteneklerde çark kapandıktan sonra dört yön dokunmatik seçim paneli açılır.
- Online misafir yetenek isteği host’a güvenli giriş kuyruğu üzerinden gider; host onayı olmadan yerel durum değiştirilmez.
- Dokunmatik, yatay ve dar ekran testleri eklenir.

### K2 — Online görünüm ve kampanya başlangıcı

- Odayı kuran oyuncunun karakter stili, arena stili ve karakter tarifi oda durumuna eklenir.
- Guest kendi yerel görünümünü oynanış boyunca kullanmaz; host’un görünüm paketini uygular.
- Paket yalnız görsel alanları içerir; isim, kayıt ve kişisel ayarlar korunur.
- Online hikâye kampanyası tek akıştır: tek başlık, tek ilerleme çubuğu ve tek bölüm seçimiyle 1. bölümden başlar, 200. bölümde biter.
- 101–200 içerikleri aynı kampanyanın sonraki bölümleridir; “Macera”, “Sezon 2” veya ayrı başlangıç başlığı online ekranda gösterilmez.
- Host bölüm seçimini 1–200 ortak ilerleme kaydından yapar; guest her zaman host’un seçtiği bölüm ve stili izler.
- Eski odalarda paket yoksa güvenli varsayılan görünüm kullanılır.

### K3 — Tehdit ve kaçış davranışları

- Hayalet/canavarlar yalnız dekor olmaz; görüş, devriye, uyarı, takip ve kaçış durumları tanımlanır.
- Her tehdit için okunabilir telegraph animasyonu, çarpışma sonucu ve kaçış yolu bulunur.
- Bölüm çözülebilirliği korunur: tehditler kritik yolu kalıcı ve rastgele kapatmaz.
- 3 öğretici bölüm + her dünyada en az 2 tehditli bölüm hazırlanır.
- Dokunmatik testte tehditten kaçış için yön okları ve yakın tehdit uyarısı görünür.

### K4 — Hikâye yönetmeni, anlatıcı ve müzik akışı

- 1–200 aralığında dünya giriş/çıkışları ve seçili ara bölümlerde kısa anlatıcı sahneleri tetiklenir.
- Anlatıcı karakteri kod çizimi olarak tasarlanır; mevcut Unutkan Gölge hikâyesiyle çelişmez.
- Sahne 10–25 saniye aralığında, atlanabilir ve tekrar izlenebilir olur.
- Müzik tablosu dünya, tehdit, kaçış ve hikâye durumlarına ayrılır; geçişlerde ses kesilmesi/çakışması engellenir.
- Her dünyada en az bir hikâye olayı ve bir özel müzik geçişi test edilir.

### K5 — Hayvanlar ve atölye

- Kedi/köpek görsel stili, renkleri, aksesuarı ve animasyon profili karakter stili sisteminden bağımsız seçilebilir.
- Hayvan davranışları durum makinesiyle çeşitlenir: gezinme, durma, kazma, kemik/nesne bulma, zıplama, üst/alt kat geçişi ve oyuncuya tepki.
- Rastgelelik yalnız kozmetik ve güvenli alanlarda kullanılır; çözüm yolunu bozmaz.
- Hayvan atölyesinde ön/arka/yan önizleme, animasyon oynatıcı, kaydet/varsayılana dön ve mobil taşma testi bulunur.

### K6 — Editör ve yayın temizliği

- Editörde mobil araç çubuğu, dokunmatik sürükleme, yakınlaştırma, geri al/ileri al ve test et akışı tamamlanır.
- Kaydedilen bölüm kodu kaynak projeye değil kullanıcı verisine yazılır; dışarıda geçici/çöp klasör bırakılmaz.
- Test sayfaları tek bir `docs/_kl_test.html` kaynağından üretilir.
- Gereksiz üretilmiş dosyalar `.gitignore` altında kalır; kaynak ve plan dışında yeni klasör açılmaz.

## Kabul ölçütleri

- Mobil webde yeteneklerin tamamı klavye olmadan kullanılabilir.
- Host görünümü guest’te aynı görünür; eski odalar açılmaya devam eder.
- Online 1. bölümden başlayıp en az 3 bölüm birlikte tamamlanır.
- Tehditli bölümlerde oyuncu kaçabilir; çözücü testleri bozulmaz.
- 1–200 hikâye tetikleyicileri, anlatıcı sahneleri ve müzik geçişleri test edilir.
- Kedi ve köpek atölyesi ile animasyonları üç ekran boyutunda taşmaz.
- `GFAZ`, `YAPI`, `DIL`, `HIKAYE`, `ERISIM`, `HD`, `MUZIK`, `MINI`, online canlı smoke ve yeni mobil testleri geçer.

## Karar bekleyen köşe

1. Online hikâye modu kesin kararı: 1’den 200’e tek başlık, tek akış; 101–200 ayrı online başlangıç veya başlık olmayacak.
2. Hayvanların rastgele davranışları bulmaca çözümünü etkilemeyecek, yalnız güvenli alanlarda görsel ve küçük yan etkileşim üretecek şekilde planlandı. Hayvanın çözüm yolunu fiziksel olarak değiştirmesi istenirse her bölüm için deterministik davranış tohumu ve çözücü güncellemesi gerekir.

## Uygulama kaydı

- 10 Aralık 2026: Kullanıcının mobil yetenek, online görünüm, başlangıç, tehdit, hikâye, müzik, hayvan ve editör istekleri bu plan altında toplandı.
- 10 Aralık 2026: K1 mobil yetenek çarkı, K2 host görünümü ve tek 1–200 online hikâye akışı uygulandı; `FAZ_K_DENETIM_MATRISI.md` ile kanıt/test eşlemesi kaydedildi. Hikâye testi yeni `coopIntro` panellerine göre güncellendi; derleme, yapı, GFAZ, hikâye ve müzik kontrolleri tekrarlandı.
