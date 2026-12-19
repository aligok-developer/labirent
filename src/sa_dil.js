// ================= DİL / LANGUAGE (Faz H2) =================
// Türkçe metin kaynakta kalır. DIL_SOZLUK (build'de levels/dil_en.json'dan gömülür)
// tam metin → İngilizce eşlemesi tutar; DIL_KALIP sayı/isim içeren dinamik metinleri çevirir.
// Metin düğümleri ve aria-label/title/placeholder/alt nitelikleri MutationObserver ile çevrilir;
// oyun kodu Türkçe üretmeye devam eder. "tr" seçilince özgün metinler geri konur.
(function () {
  var DIL_ETKIN = typeof DIL_SOZLUK === "object" && DIL_SOZLUK !== null;

  function dilKaydet() { try { saveStore(); } catch (e) {} }

  // Oyuncunun verdiği adları (ve kaynakta sabit kalmış Bulut/Güneş adlarını) {A}/{L} yer tutucularına çevirir; Türkçe eklerini atar.
  // Sözlük anahtarları da aynı biçimde üretilir (tools/ceviri_birlestir.py).
  function dilNorm(s) {
    if (s == null) return s;
    s = String(s);
    var a = NM("bulut"), l = NM("gunes");
    var adlar = [[a, "{A}"], [l, "{L}"]];
    if (a !== "Bulut" && l !== "Bulut") adlar.push(["Bulut", "{A}"]);
    if (l !== "Güneş" && a !== "Güneş") adlar.push(["Güneş", "{L}"]);
    adlar.sort(function (x, y) { return y[0].length - x[0].length; });
    adlar.forEach(function (p) {
      var ad = p[0];
      if (!ad) return;
      var kacis = ad.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      var re = new RegExp("(^|[^A-Za-zÇĞİÖŞÜçğıöşü])" + kacis + "(?:'[a-zçğıöşü]+)?(?![A-Za-zÇĞİÖŞÜçğıöşü])", "g");
      s = s.replace(re, function (m, on) { return on + p[1]; });
    });
    return s.replace(/\s+/g, " ").trim();
  }

  function dilAdlariGeri(s) {
    if (s == null) return s;
    s = String(s);
    return s.replace(/\{A\}/g, NM("bulut")).replace(/\{L\}/g, NM("gunes"));
  }

  function dilParcaCev(s) {
    var r = dilCev(s);
    if (r !== s) return r;
    var m = s.match(/^([^\w\sÇĞİÖŞÜçğıöşü]+)\s+(.+)$/);
    if (m) {
      var r2 = dilCev(m[2]);
      if (r2 !== m[2]) return m[1] + " " + r2;
    }
    return s;
  }

  function dilParcalarCev(s) {
    return s.split(" · ").map(dilParcaCev).join(" · ");
  }

  // Sayı/isim/renk içeren dinamik metinler: [kalıp, işleyici(m)] — işleyici null dönerse sonraki denenir
  var DIL_KALIP = [
    // Macera duraklatma: süre ve yıldız hedefi
    [/^Bölüm (\d+) · (.+) · Süre (\d+:\d+)( · ★≤\d+:\d+)?$/, function (m) { return "Level " + m[1] + " · " + dilCev(m[2]) + " · Time " + m[3] + (m[4] || ""); }],
    // Başlık & harita etiketleri
    [/^(KOLAY|ORTA|ZOR) · BÖLÜM$/, function (m) { return { KOLAY: "EASY", ORTA: "MEDIUM", ZOR: "HARD" }[m[1]] + " · LEVEL"; }],
    [/^(?:🌐\s*)?(ONLINE · )?BÖLÜM (\d+) · (.+)$/, function (m) { return (m[1] ? "ONLINE · " : "") + "LEVEL " + m[2] + " · " + dilCev(m[3]); }],
    [/^(?:🌐\s*)?Online · Bölüm (\d+) · (.+)$/, function (m) { return "Online · Level " + m[1] + " · " + dilParcalarCev(m[2]); }],
    [/^(?:👫\s*)?BİRLİKTE · BÖLÜM (\d+) · (.+)$/, function (m) { return "CO-OP · LEVEL " + m[1] + " · " + dilCev(m[2]); }],
    [/^(?:👫\s*)?Birlikte · Bölüm (\d+) · (.+)$/, function (m) { return "Together · Level " + m[1] + " · " + dilParcalarCev(m[2]); }],
    [/^(?:✏️\s*)?ÖZEL BÖLÜM · (.+)$/, function (m) { return "CUSTOM LEVEL · " + dilCev(m[1]); }],
    [/^(?:✏️\s*)?Özel bölüm · (.+)$/, function (m) { return "Custom level · " + dilCev(m[1]); }],
    [/^(?:📅\s*)?GÜNLÜK · (.+)$/, function (m) { return "DAILY · " + m[1]; }],
    [/^GÜNLÜK LABİRENT · (.+)$/, function (m) { return "DAILY MAZE · " + m[1]; }],
    [/^Günlük Labirent · (.+)$/, function (m) { return "Daily Maze · " + m[1]; }],
    [/^(?:♾️\s*)?ODA (\d+) · (.+)$/, function (m) { return "ROOM " + m[1] + " · " + dilCev(m[2]); }],
    [/^Sonsuz Tapınak · Oda (\d+)$/, function (m) { return "Endless Temple · Room " + m[1]; }],
    [/^(?:🧭\s*)?MACERA · BÖLÜM (\d+)$/, function (m) { return "ADVENTURE · LEVEL " + m[1]; }],
    [/^(?:🧭\s*)?MACERA (\d+)$/, function (m) { return "ADVENTURE " + m[1]; }],
    [/^(?:🌐\s*)?ONLINE · MACERA · BÖLÜM (\d+)$/, function (m) { return "ONLINE · ADVENTURE · LEVEL " + m[1]; }],
    [/^(?:🌐\s*)?ONLINE · (\d+)$/, function (m) { return "ONLINE · LEVEL " + m[1]; }],
    [/^ONLINE · (.+)$/, function (m) { return "ONLINE · " + dilParcalarCev(m[1]); }],
    [/^(.+) bekliyor · ([A-Z0-9]+) → Katıl$/, function (m) { return dilCev(m[1]) + " waiting · " + m[2] + " → Join"; }],
    [/^İleri atıl · (\d+) (hak|left)$/, function (m) { return "Dash ahead · " + m[1] + " left"; }],
    [/^(?:🧭\s*)?Macera · (.+) · Bölüm (\d+) · (.+)$/, function (m) { return "Adventure · " + dilCev(m[1]) + " · Level " + m[2] + " · " + dilCev(m[3]); }],

    // Tek haritada Macera'nın ilk dünyası: "MACERA · 11. DÜNYA" (L16) & Mühür Kutuları (L19)
    [/^MACERA · (\d+)\. (.+)$/, function (m) { return "ADVENTURE · " + m[1] + ". " + dilCev(m[2]); }],
    [/^(\d+)\. Dünya Mühür Kutusu$/, function (m) { return "World " + m[1] + " Seal Box"; }],
    [/^(\d+)\. Dünya · Açık$/, function (m) { return "World " + m[1] + " · Open"; }],
    [/^(\d+)\. Dünya$/, function (m) { return "World " + m[1]; }],
    [/^Dünya (\d+)$/, function (m) { return "World " + m[1]; }],
    [/^(.+) · Mühür$/, function (m) { return dilCev(m[1]) + " · Seal"; }],
    [/^(.+) Mühür Kutusu$/, function (m) { return dilCev(m[1]) + " Seal Box"; }],
    // "1. DÜNYA", "11. Tapınak" gibi numaralı dünya etiketleri
    [/^(\d+)\. (.+)$/, function (m) { var r = dilCev(m[2]); return r === m[2] ? (m[2] === m[2].toUpperCase() ? m[1] + ". " + r : null) : m[1] + ". " + r; }],
    // Hikâye başlığı: "⚙️ Çark Atölyesi · Başlangıç"
    [/^([^\sA-Za-z0-9ÇĞİÖŞÜçğıöşü]+) (.+) · (Başlangıç|Son)$/, function (m) { return m[1] + " " + dilCev(m[2]) + " · " + (m[3] === "Başlangıç" ? "Beginning" : "End"); }],

    // Anı kartları (L17.4): "🏰 Kalbin Sarayı · Anı 20/20", "Kalbin Sarayı · 3/10"
    [/^([^\sA-Za-z0-9ÇĞİÖŞÜçğıöşü]+) (.+) · Anı (\d+)\/20$/, function (m) { return m[1] + " " + dilCev(m[2]) + " · Memory " + m[3] + "/20"; }],
    [/^(.+) · (\d+)\/10$/, function (m) { var r = dilCev(m[1]); return r === m[1] ? null : r + " · " + m[2] + "/10"; }],

    // Bölüm kartları / HUD / sonuç
    [/^Bölüm (\d+), (.+), (\d+) yıldız$/, function (m) { return "Level " + m[1] + ", " + dilCev(m[2]) + ", " + m[3] + " stars"; }],
    [/^Bölüm (\d+)\/(\d+) · ★ (\d+)\/(\d+)$/, function (m) { return "Level " + m[1] + "/" + m[2] + " · ★ " + m[3] + "/" + m[4]; }],
    [/^(\d+) · (.+) · (.+)$/, function (m) { return "Level " + m[1] + " · " + dilParcalarCev(m[2] + " · " + m[3]); }],
    [/^Bölüm (\d+) · (.+)$/, function (m) { return "Level " + m[1] + " · " + dilParcalarCev(m[2]); }],
    [/^Bölüm (\d+)$/, function (m) { return "Level " + m[1]; }],
    [/^▶ Bölüm (\d+) · (.+)$/, function (m) { return "▶ Level " + m[1] + " · " + dilParcaCev(m[2]); }],
    [/^Kalan süre (.+)$/, function (m) { return "Time left " + m[1]; }],
    [/^Tamamlandı\. (\d+) yıldız\.$/, function (m) { return "Completed. " + m[1] + " stars."; }],
    [/^✓ Bitti · (★+) · (.+)$/, function (m) { return "✓ Done · " + m[1] + " · " + m[2]; }],
    [/^Rekor: (\d+) oda$/, function (m) { return "Record: " + m[1] + " rooms"; }],
    [/^(\d+) oda geçtin · Rekor: (\d+)$/, function (m) { return m[1] + " rooms cleared · Record: " + m[2]; }],
    [/^(\d+) (adım|hamle)$/, function (m) { return m[1] + " " + (m[2] === "adım" ? "steps" : "moves"); }],
    [/^(\d+) elmas$/, function (m) { return m[1] + " gems"; }],
    [/^Yeni: (.+)$/, function (m) { return "New: " + dilCev(m[1]); }],
    [/^Yeni dünya: (.+?)( →)?$/, function (m) { return "New world: " + dilCev(m[1]) + (m[2] || ""); }],

    // Hedefler & Yıldızlar
    [/^★ (Buluş|Kalbe ulaş) +· +★ (.+?) +· +★ ≤ (.+)$/, function (m) { return "★ " + (m[1] === "Buluş" ? "Meet" : "Reach the heart") + " · ★ " + dilCev(m[2]) + " · ★ ≤ " + dilCev(m[3]); }],
    [/^([★☆✕]) Tüm elmaslar \((\d+)\/(\d+)\)$/, function (m) { return m[1] + " All gems (" + m[2] + "/" + m[3] + ")"; }],
    [/^([★☆✕]) (.+)$/, function (m) { var r = dilCev(m[2]); return r !== m[2] ? m[1] + " " + r : null; }],
    [/^Süre ★≤(.+)$/, function (m) { return "Time ★≤" + m[1]; }],
    [/^Hamle ★≤(\d+)$/, function (m) { return "Moves ★≤" + m[1]; }],
    [/^★ ≤ (.+) sürede bitir$/, function (m) { return "Finish in ★ ≤ " + m[1]; }],

    // İpuçları (Macera + S1)
    [/^İpucu \((\d+) hak\)$/, function (m) { return "Hint (" + m[1] + " left)"; }],
    [/^İpucu satın al: (\d+) elmas$/, function (m) { return "Buy hint: " + m[1] + " gems"; }],
    [/^İpucu, (\d+)\. kademe$/, function (m) { return "Hint, tier " + m[1]; }],
    [/^İpucu (\d+)\. kademe\. (.+)$/, function (m) { return "Hint tier " + m[1] + ". " + dilCev(m[2]); }],
    [/^(\{A\}|\{L\}): sandığı ([↑→↓←]) it$/, function (m) { return m[1] + ": push crate " + m[2]; }],
    [/^(\{A\}|\{L\}): şaltere bas$/, function (m) { return m[1] + ": step on the switch"; }],
    [/^(\{A\}|\{L\}): suya gir ([↑→↓←])$/, function (m) { return m[1] + ": enter water " + m[2]; }],
    [/^(\{A\}|\{L\}): dikenleri yak ([↑→↓←])$/, function (m) { return m[1] + ": burn thorns " + m[2]; }],
    [/^(.+): aynı cihazda oyna$/, function (m) { return dilCev(m[1]) + ": play on one device"; }],
    [/^(.+): bilgisayara karşı oyna$/, function (m) { return dilCev(m[1]) + ": play against the computer"; }],
    [/^Oyna: (.+)$/, function (m) { return "Play: " + m[1]; }],
    [/^Düzenle: (.+)$/, function (m) { return "Edit: " + m[1]; }],
    [/^(?:· )?(\d+) yıldız$/, function (m) { return "· " + m[1] + (m[1] === "1" ? " star" : " stars"); }],
    [/^Renk: (.+)$/, function (m) { var r = dilCev(m[1]); return r === m[1] ? null : "Colour: " + r; }],
    [/^(.+ \(E\)) · (.+)$/, function (m) { var a = dilCev(m[1]), b = dilCev(m[2]); return a === m[1] || b === m[2] ? null : a + " · " + b; }],
    [/^(.+) \(E\)$/, function (m) { var r = dilCev(m[1]); return r === m[1] ? null : r + " (E)"; }],
    [/^(\{A\}|\{L\}): 🧲 mıknatısı aç \(E\), sonra ([↑→↓←])$/, function (m) { return m[1] + ": turn on magnet (E), then " + m[2]; }],
    [/^(\{A\}|\{L\}): parlayan yere yürü$/, function (m) { return m[1] + ": walk to the glowing tile"; }],
    [/^💡 (.+) · tekrar dokun: daha fazla$/, function (m) { return "💡 " + dilCev(m[1]) + " · tap again: more"; }],
    [/^💡 Bu düzen çözümden uzaklaştı · ↶ (\d+) kez geri al$/, function (m) { return "💡 Off the solution path · ↶ undo " + m[1] + " times"; }],
    [/^İpucu: bu düzen çözümden uzaklaştı\. (\d+) kez geri al\.$/, function (m) { return "Hint: off the solution path. Undo " + m[1] + " times."; }],
    [/^İpucu gösterildi\. Süreden 5 saniye düşüldü\. (\d+) ipucu hakkın kaldı\.$/, function (m) { return "Hint shown. 5 seconds taken off the clock. " + m[1] + " hints left."; }],

    // Oyun tahtası & kahramanlar & duyurular
    [/^(\d+) çarpı (\d+) labirent\. \{A\} kalbe doğru ilerler\. Sisli alanlar keşfedilmemiştir\. Ok tuşları, WASD, kaydırma veya yön düğmeleriyle ilerle\.$/, function (m) { return m[1] + " by " + m[2] + " maze. {A} moves toward the heart. Foggy areas are unexplored. Move with arrow keys, WASD, swipe, or direction buttons."; }],
    [/^Karakter değiştir\. Şu an: (.+)$/, function (m) { return "Switch character. Current: " + m[1]; }],
    [/^(.+) seçildi\.$/, function (m) { return m[1] + " selected."; }],
    [/^\{A\} (uzaklık|mesafe)$/, function () { return "{A} distance"; }],
    [/^\{L\} (uzaklık|mesafe)$/, function () { return "{L} distance"; }],
    [/^\{A\} ulaştın! 🎉$/, function () { return "You reached {A}! 🎉"; }],
    [/^\{L\} ulaştın! 🎉$/, function () { return "You reached {L}! 🎉"; }],
    [/^\{A\} ulaş$/, function () { return "Reach {A}"; }],
    [/^\{L\} ulaş$/, function () { return "Reach {L}"; }],
    [/^İkili bölüm: ⇄ ile karakter değiştir\. Klavyede (.+) ok tuşları, (.+) WASD\.$/, function (m) { return "Two-player level: switch with ⇄. Keyboard: " + m[1] + " arrows, " + m[2] + " WASD."; }],
    [/^↶ Geri al \(Z\) · ⇄ karakter değiştir · Klavyede (.+) ok tuşları, (.+) WASD\.$/, function (m) { return "↶ Undo (Z) · ⇄ switch · Keyboard: " + m[1] + " arrows, " + m[2] + " WASD."; }],
    [/^İkili bölüm · ⇄ ile değiştir · (.+) oklar, (.+) WASD\.$/, function (m) { return "Co-op · ⇄ switch · " + m[1] + " arrows, " + m[2] + " WASD."; }],
    [/^İkili bölüm · dokun veya kaydır, ⇄ ile kahraman değiştir\.$/, function () { return "Co-op · tap or swipe, use ⇄ to switch hero."; }],
    [/^Dokun veya kaydır · ⇄ değiştir · Geri al \/ İpucu\.$/, function () { return "Tap or swipe · ⇄ switch · Undo / Hint."; }],
    [/^(.+) modu\. Bölüm (\d+): ([^.]+)\. (.+) Süre (.+) saniye\.$/, function (m) { return dilCev(m[1]) + " mode. Level " + m[2] + ": " + dilCev(m[3]) + ". " + dilCev(m[4]) + " Time " + m[5] + " seconds."; }],
    [/^([^.]+)\. (.+) Süre (\d+) saniye\.$/, function (m) { return dilCev(m[1]) + ". " + dilCev(m[2]) + " Time " + m[3] + " seconds."; }],
    [/^([^.]+)\. (.+) süre, (\d+) hamle hakkı\.$/, function (m) { return dilCev(m[1]) + ". " + m[2] + " time, " + m[3] + " moves."; }],
    [/^Duvar çarpması\. (\d+) hamle kaldı\.$/, function (m) { return "Wall bump. " + m[1] + " moves left."; }],
    [/^Duvara çarptın\. (\d+) hamle cezası uygulandı\.$/, function (m) { return "Hit a wall. " + m[1] + " move penalty applied."; }],
    [/^(.+) (\d+) hamle ve (\d+) saniye kaybettin\.$/, function (m) { return dilCev(m[1]) + " Lost " + m[2] + " moves and " + m[3] + " seconds."; }],
    [/^(\d+) sn$/, function (m) { return m[1] + " s"; }],
    [/^(.+) · Tur (\d+)\/(\d+)$/, function (m) { return dilCev(m[1]) + " · Round " + m[2] + "/" + m[3]; }],
    [/^⏳ Kapılar (\d+) sn açık!$/, function (m) { return "⏳ Doors open " + m[1] + "s!"; }],
    [/^Plakaya bastın\. Kristal kapılar (\d+) saniye açık\.$/, function (m) { return "Pressed plate. Crystal doors open " + m[1] + "s."; }],
    [/^Islandın\. (\d+) adım boyunca ateşten korunursun\.$/, function (m) { return "You're wet. Protected from fire for " + m[1] + " steps."; }],
    [/^Sandığı açtın: (\d+) elmas ve (.+)\.$/, function (m) { return "Opened chest: " + m[1] + " gems and " + dilCev(m[2]) + "."; }],
    [/^💨 Atılma ×(\d+)$/, function (m) { return "💨 Dash ×" + m[1]; }],
    [/^(.+) · (\d+) hak$/, function (m) { return dilCev(m[1]) + " · " + m[2] + " left"; }],
    [/^Bir can gitti · Kalan: (.+)$/, function (m) { return "Lost 1 life · Left: " + m[1]; }],
    [/^Cüzdan: 💎 (\d+)(?: · Çanta: 💎 (\d+))?$/, function (m) { return "Wallet: 💎 " + m[1] + (m[2] ? " · Bag: 💎 " + m[2] : ""); }],
    [/^(?:💎\s*)?(\d+) · \+(\d+) (saniye|hamle)$/, function (m) { return m[1] + " · +" + m[2] + " " + (m[3] === "saniye" ? "sec" : "moves"); }],

    // Macera nesne mesajları
    [/^🌱 Tohum: (.+) sulayabilir$/, function (m) { return "🌱 Seed: " + m[1] + " can water it"; }],
    [/^🌵 Diken! Yalnız (.+) yakabilir$/, function (m) { return "🌵 Thorns! Only " + m[1] + " can burn them"; }],
    [/^🔩 Demir sandığı yalnız (.+) itebilir$/, function (m) { return "🔩 Only " + m[1] + " can push the iron crate"; }],
    [/^([🟠🔵]) Bu portal yalnız (.+) içindir$/, function (m) { return m[1] + " This portal is only for " + m[2]; }],
    [/^([🔴🔵]) Bunu (.+) toplar$/, function (m) { return m[1] + " Only " + m[2] + " can collect this"; }],
    [/^([🟣🟩]) Kapalı! Şalteri bul$/, function (m) { return m[1] + " Locked! Find the switch"; }],
    [/^([🟢🟣🟠]) Plaka basılı$/, function (m) { return m[1] + " Plate pressed"; }],
    [/^([🟢🟣🟠]) Kapalı! Aynı renk plakalar basılı olmalı$/, function (m) { return m[1] + " Locked! Matching color plates must be pressed"; }],
    [/^([🔴🔵]) Şalter (açık|kapalı)$/, function (m) { return m[1] + " Switch " + (m[2] === "açık" ? "on" : "off"); }],
    [/^🔛 Şalter! ([🟪🟩]) kapılar açıldı$/, function (m) { return "🔛 Switch! " + m[1] + " doors opened"; }],
    [/^Kilitli! ([^ ]+) anahtar bul$/, function (m) { return "Locked! Find the " + m[1] + " key"; }],
    [/^🔒 ([^!]+) kafeste! 🔑 bul$/, function (m) { return "🔒 " + dilCev(m[1]) + " is caged! Find 🔑"; }],
    [/^🔓 ([^!]+) kurtuldu! 🤚✨$/, function (m) { return "🔓 " + dilCev(m[1]) + " rescued! 🤚✨"; }],
    [/^🤚✨ ([^!]+) seni takip ediyor!$/, function (m) { return "🤚✨ " + dilCev(m[1]) + " is following you!"; }],
    [/^(.+) seni buldu ve peşinden geliyor\.$/, function (m) { return dilCev(m[1]) + " found you and is following."; }],
    [/^(.+) kafesten kurtuldu ve peşinden geliyor\.$/, function (m) { return dilCev(m[1]) + " is freed from the cage and following."; }],
    [/^(.+) kafeste\. Altın anahtarla kurtarabilirsin\.$/, function (m) { return dilCev(m[1]) + " is caged. Rescue with the golden key."; }],
    [/^(.+) kuyruğunu sallayarak peşine takıldı\.$/, function (m) { return dilCev(m[1]) + " wagged its tail and followed you."; }],

    // Editör & Koleksiyon & Atölye & Parti
    [/^✅ Çözülebilir · en kısa yol (\d+) adım · (\d+) nesne$/, function (m) { return "✅ Solvable · shortest path " + m[1] + " steps · " + m[2] + " objects"; }],
    [/^✅ Bölüm yüklendi: (.+)$/, function (m) { return "✅ Level loaded: " + m[1]; }],
    [/^(?:👣\s*)?([\d.,]+) adım · (?:⏱️\s*)?(.+) · (?:🏁\s*)?(\d+) bölüm · (?:🐾\s*)?(\d+) (?:kez sevdin|sevgi)$/, function (m) { return m[1] + " steps · " + m[2] + " · " + m[3] + " levels · " + m[4] + " pets"; }],
    [/^Solo (\d+) çal$/, function (m) { return "Play solo " + m[1]; }],
    [/^Çalma listesi: kısa melodi \+ (\d+) şarkı \(sprey buldukça sırayla çalar\)$/, function (m) { return "Playlist: short melody + " + m[1] + " songs (plays in order per spray)"; }],
    [/^(Ön|Arka|Yan) görünümünü düzenle$/, function (m) { return "Edit " + { Ön: "front", Arka: "back", Yan: "side" }[m[1]] + " view"; }],
    [/^Hazır karakterler \(dokun, (.+) bu hâle gelsin\)$/, function (m) { return "Preset characters (tap to turn " + m[1] + " into this)"; }],
    [/^Şu an (.+) özgün çizimiyle\. Bir seçenek seçince hazır karakter(?:e| sistemine) geçer; (?:✏️ )?Çiz(?: sekmesinden| ile sonra)? rötuş yapabilirsin\.$/, function (m) { return m[1] + " currently uses original art. Pick a preset to customize; refine anytime in the Draw tab."; }],
    [/^Saç rengi (#[0-9a-fA-F]{3,8})$/, function (m) { return "Hair color " + m[1]; }],
    [/^Göz rengi (#[0-9a-fA-F]{3,8})$/, function (m) { return "Eye color " + m[1]; }],
    [/^Kıyafet ana rengi (#[0-9a-fA-F]{3,8})$/, function (m) { return "Main outfit color " + m[1]; }],
    [/^İkinci renk \((.+)\) (#[0-9a-fA-F]{3,8})$/, function (m) { return "Secondary color (" + dilCev(m[1]) + ") " + m[2]; }],
    [/^(Saç|Ten|Gözler|Kıyafet|Alt|Aksesuar) (.+)$/, function (m) { return dilCev(m[1]) + " " + dilCev(m[2]); }],
    [/^Renk (#?[0-9a-zA-Z]+)$/, function (m) { return "Color " + m[1]; }],
    [/^(.+)\. Sevmek için dokun\.$/, function (m) { return dilCev(m[1]) + ". Tap to pet."; }],
    [/^⭐ Neşe (\d+)%$/, function (m) { return "⭐ Joy " + m[1] + "%"; }],

    // Mini oyunlar & Online
    [/^(?:💧\s*)?\{A\} (\d+)\s*·\s*(\d+) \{L\}(?:\s*🔥)?$/, function (m) { return "{A} " + m[1] + " · " + m[2] + " {L}"; }],
    [/^(?:💧\s*)?(.+?) (\d+)\s*·\s*(\d+) (.+?)(?:\s*🔥)?(?:\s*·\s*(?:🤝\s*|Berabere\s*)(\d+))?$/, function (m) { return m[1] + " " + m[2] + " · " + m[3] + " " + m[4] + (m[5] ? " · Ties " + m[5] : ""); }],
    [/^(?:🎮\s*)?MİNİ OYUN · (\d+) SN$/, function (m) { return "MINI GAME · " + m[1] + " SEC"; }],
    [/^(\d+) hamle kaldı\.$/, function (m) { return m[1] + " moves left."; }],
    [/^(\S+) (.+?) · (.+) · (.+) · Genel: (\d+)–(\d+)$/, function (m) { return m[1] + " " + dilCev(m[2]) + " · " + dilCev(m[3]) + " · " + dilCev(m[4]) + " · Overall: " + m[5] + "–" + m[6]; }],
    [/^DURAK · MİNİ OYUN · (\d+) SN$/, function (m) { return "STOP · MINI GAME · " + m[1] + " SEC"; }],
    [/^(.+) mini oyununa katıl$/, function (m) { return "Join the " + dilCev(m[1]) + " mini game"; }],
    [/^(.+) durağı\. Katılmak için E\.$/, function (m) { return dilCev(m[1]) + " stop. Press E to join."; }],
    [/^(?:🏆\s*)?FİNAL TURNUVASI · TUR (\d+\/\d+)$/, function (m) { return "FINAL TOURNAMENT · ROUND " + m[1]; }],
    [/^(\d+) saniye! (.+)$/, function (m) { return m[1] + " seconds! " + dilCev(m[2]); }],
    [/^60 saniye! (?:Haritadaki )?[Kk]alpleri topla; en çok toplayan ya da (\d+) kalbe ilk ulaşan kazanır\.$/, function (m) { return "60 seconds! Collect hearts; highest score or first to " + m[1] + " wins."; }],
    [/^Yarış! En çok kalbi toplayan kazanır · (\d+) kalbe ulaşan anında kazanır\.$/, function (m) { return "Race! Most hearts wins · first to " + m[1] + " hearts wins instantly."; }],
    [/^(?:🏁\s*)?Kalp Avı · (.+) (\d+) ❤ · (.+) (\d+) ❤$/, function (m) { return "Heart Hunt · " + m[1] + " " + m[2] + " ❤ · " + m[3] + " " + m[4] + " ❤"; }],
    [/^(?:🏁\s*)?Kalp Avı · (.+) (\d+) – (\d+) (.+) · Kalan süre (.+)$/, function (m) { return "Heart Hunt · " + m[1] + " " + m[2] + " – " + m[3] + " " + m[4] + " · Time left " + m[5]; }],
    [/^(.+) kazandı! 🏆$/, function (m) { return m[1] + " won! 🏆"; }],
    [/^(.+) şampiyon! 🏆👑$/, function (m) { return m[1] + " is champion! 🏆👑"; }],
    [/^(?:🏆\s*)?Sonraki tur \((\d+\/\d+)\) →$/, function (m) { return "Next round (" + m[1] + ") →"; }],
    [/^Turnuva: 💧 (\d+) – (\d+) 🔥$/, function (m) { return "Tournament: 💧 " + m[1] + " – " + m[2] + " 🔥"; }],
    [/^Final Turnuvası: 💧 (\d+) – (\d+) 🔥$/, function (m) { return "Final Tournament: 💧 " + m[1] + " – " + m[2] + " 🔥"; }],
    [/^🐍 Işık Yılanları · (.+) · Genel: (\d+–\d+)$/, function (m) { return "🐍 Light Snakes · " + dilCev(m[1]) + " · Overall: " + m[2]; }],
    [/^(.+) ize çarptı!$/, function (m) { return m[1] + " hit a trail!"; }],
    [/^(.+) · (.+) (\d+)(sn|kare|💎|⚽|🏆) · (.+) (\d+)(sn|kare|💎|⚽|🏆) · Genel: (\d+–\d+)$/, function (m) {
      var u = function (x) { return x === "sn" ? "s" : x === "kare" ? " tiles" : x; };
      return dilCev(m[1]) + " · " + m[2] + " " + m[3] + u(m[4]) + " · " + m[5] + " " + m[6] + u(m[7]) + " · Overall: " + m[8];
    }],
    [/^⚽ GOL! (.+)$/, function (m) { return "⚽ GOAL! " + m[1]; }],
    [/^🎮 Ebe: (.+)$/, function (m) { return "🎮 It: " + m[1]; }],
    [/^Sen: 💧 (.+) · Rakip: 🔥 (.+) \(bilgisayar\)\. (.+)$/, function (m) { return "You: 💧 " + m[1] + " · Rival: 🔥 " + m[2] + " (CPU). " + dilCev(m[3]); }],
    [/^(.+): ok tuşları · (.+): WASD\. (.+)$/, function (m) { return m[1] + ": arrow keys · " + m[2] + ": WASD. " + dilCev(m[3]); }],
    [/^(?:🛠️\s*)?Yakında · (.+) ile gelecek$/, function (m) { return "Coming soon · arrives with " + dilCev(m[1]); }],
    [/^(?:🔒\s*)?Açmak için: (.+) · 5\. bölüm$/, function (m) { return "Unlock: " + dilCev(m[1]) + " · level 5"; }],
    [/^(?:🔒\s*)?(.+) 5\. bölümü bitir$/, function (m) { return "Finish " + dilCev(m[1]) + " level 5"; }],
    [/^Emoji gönder (.+)$/, function (m) { return "Send emoji " + m[1]; }],
    [/^Online: sen (.+) · arkadaşın (.+)\. Kalpte buluşun!$/, function (m) { return "Online: you " + m[1] + " · partner " + m[2] + ". Meet at the heart!"; }],
    [/^(?:🌐\s*)?Online: yalnız kendi karakterini \((.+)\) yönetirsin\. Geri al kapalı; yeniden başlatmayı ev sahibi yapar\.$/, function (m) { return "Online: you only control your character (" + m[1] + "). Undo is off; host restarts."; }],
    [/^(?:🌐\s*)?Online: yalnız kendi karakterini \((.+)\) yönetirsin\. (.+)$/, function (m) { return "Online: you only control your character (" + m[1] + "). " + dilCev(m[2]); }],
    [/^≤ (\d+) hamle \((\d+)\)$/, function (m) { return "≤ " + m[1] + " moves (" + m[2] + ")"; }],
    [/^Oyun ikiniz için de durdu · (.+)$/, function (m) { return "The game is paused for both of you · " + dilCev(m[1]); }],
    [/^(.+) oyunu durdurdu · ikiniz için de durdu$/, function (m) { return m[1] + " paused the game · it is paused for both of you"; }],
    [/^(.+) odasına bağlanılıyor…$/, function (m) { return "Connecting to room " + m[1] + "…"; }],
    [/^Bu bölümde: (.+)$/, function (m) { return "In this level: " + dilCev(m[1]); }],

    // Genel: "N. Bölüm", L19 Mühür Kutuları
    [/^(\d+)\. Bölüm$/, function (m) { return m[1] + ". Level"; }],
    [/^Basınç: %(\d+)(?: · Kaynak \((\d+),(\d+)\) → Çekirdek \((\d+),(\d+)\))?$/, function (m) { return "Pressure: " + m[1] + "%" + (m[2] ? " · Source (" + m[2] + "," + m[3] + ") → Core (" + m[4] + "," + m[5] + ")" : ""); }],
    [/^Halka (\d+) (sola|sağa)$/, function (m) { return "Ring " + m[1] + (m[2] === "sola" ? " left" : " right"); }],
    [/^Ayna \((\d+),(\d+)\) (.+)$/, function (m) { return "Mirror (" + m[1] + "," + m[2] + ") " + m[3]; }],
    [/^Vana \((\d+),(\d+)\)$/, function (m) { return "Valve (" + m[1] + "," + m[2] + ")"; }],
    [/^Nota (.+)$/, function (m) { return "Note " + m[1]; }],
    [/^✦ (\d+) sır$/, function (m) { return "✦ " + m[1] + " secrets"; }],
    [/^Keşif İzleri: (\d+)$/, function (m) { return "Discovery Traces: " + m[1]; }],

    // Başta tek emoji olan ifadeler ("👫 İlk İtiş", "💎 Elmas Kapışması", "💡 {A}: ...")
    [/^([^\w\sÇĞİÖŞÜçğıöşü]+)\s+(.+)$/, function (m) {
      var r = DIL_ETKIN && Object.prototype.hasOwnProperty.call(DIL_SOZLUK, m[2]) ? DIL_SOZLUK[m[2]] : dilKalip(m[2]);
      return r != null ? m[1] + " " + r : null;
    }]
  ];

  function dilKalip(t) {
    for (var i = 0; i < DIL_KALIP.length; i += 1) {
      var m = t.match(DIL_KALIP[i][0]);
      if (m) {
        try { var r = DIL_KALIP[i][1](m); if (r != null) return r; } catch (e) {}
      }
    }
    return null;
  }

  // Metni İngilizceye çevirir; sözlükte yoksa Türkçe döner (diltest.py eksikleri raporlar).
  function dilCev(s) {
    if (store.lang !== "en" || s == null) return s;
    var t = dilNorm(s);
    if (!t) return s;
    var out = null;
    if (DIL_ETKIN && Object.prototype.hasOwnProperty.call(DIL_SOZLUK, t)) out = DIL_SOZLUK[t];
    if (out == null) out = dilKalip(t);
    if (out == null) return s;
    return dilAdlariGeri(out);
  }

  var DIL_ATLA = "script,style,canvas,noscript,template,[data-dil-yok],[translate=no]";
  function dilAtla(el) {
    if (!el || !el.closest) return true;
    if (el.closest(DIL_ATLA)) return true;
    // SVG içindeki süs yazıları (ör. parti flamaları) çevrilmez
    if (el.closest("svg") && !el.closest("button,a")) return true;
    return false;
  }

  // --- metin düğümleri ---
  function dilMetin(n) {
    if (!n || n.nodeType !== 3) return;
    var cur = n.nodeValue;
    if (cur == null || !/\S/.test(cur)) return;
    if (n.__dilYazLang === store.lang && n.__dilYaz !== undefined && cur === n.__dilYaz) return; // kendi yazdığımız metin
    if (n.parentElement && dilAtla(n.parentElement)) return;
    var en;
    if (store.lang === "en" && cur.trim() === "Orta" && n.parentElement && n.parentElement.closest && n.parentElement.closest("#erHand")) {
      en = "Center";
    } else {
      en = dilCev(cur);
    }
    if (en !== cur) {
      if (/^\s/.test(cur) && !/^\s/.test(en)) en = " " + en;
      if (/\s$/.test(cur) && !/\s$/.test(en)) en = en + " ";
    }
    n.__dilTr = cur;
    n.__dilEn = en;
    n.__dilYazLang = store.lang;
    if (store.lang === "en" && en !== cur) { n.__dilYaz = en; n.nodeValue = en; }
    else { n.__dilYaz = cur; }
  }

  // --- nitelikler ---
  var DIL_NITELIK = ["aria-label", "title", "placeholder", "alt"];
  function dilNitelik(el) {
    if (!el || el.nodeType !== 1 || !el.getAttribute) return;
    for (var i = 0; i < DIL_NITELIK.length; i += 1) {
      var a = DIL_NITELIK[i];
      if (!el.hasAttribute(a)) continue;
      var cur = el.getAttribute(a);
      if (cur == null || !/\S/.test(cur)) continue;
      var kayit = el.__dilA || (el.__dilA = {});
      var r = kayit[a];
      if (r && r.lang === store.lang && r.yaz === cur) continue;       // zaten işlendi
      r = kayit[a] = { tr: cur, en: dilCev(cur), lang: store.lang };
      if (store.lang === "en" && r.en !== cur) { r.yaz = r.en; el.setAttribute(a, r.en); }
      else { r.yaz = cur; }
    }
  }

  var DIL_GORUNEN = { 1: 1, 9: 1, 11: 1 };
  function dilUygula(kok) {
    if (!DIL_ETKIN || !kok) return;
    if (kok.nodeType === 3) { dilMetin(kok); return; }
    if (!DIL_GORUNEN[kok.nodeType]) return;
    if (kok.nodeType === 1) { if (dilAtla(kok)) return; dilNitelik(kok); }
    var yur = document.createTreeWalker(kok, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT, null);
    var n = yur.nextNode();
    while (n) {
      if (n.nodeType === 3) dilMetin(n);
      else { if (!dilAtla(n)) dilNitelik(n); }
      n = yur.nextNode();
    }
  }

  // Bütün çevirileri özgün Türkçeye döndürür (dil değiştirirken)
  function dilGeriAl() {
    if (!document.body) return;
    var yur = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT, null);
    var n = yur.nextNode();
    while (n) {
      if (n.nodeType === 3) {
        if (n.__dilTr !== undefined) { n.nodeValue = n.__dilTr; n.__dilYaz = n.__dilTr; n.__dilYazLang = "tr"; }
      } else if (n.__dilA) {
        Object.keys(n.__dilA).forEach(function (a) {
          var r = n.__dilA[a]; if (r.tr !== undefined) { r.yaz = r.tr; r.lang = "tr"; try { n.setAttribute(a, r.tr); } catch (e) {} }
        });
      }
      n = yur.nextNode();
    }
  }

  var dilGozlemci = null;
  function dilIzle() {
    if (dilGozlemci || !document.body) return;
    dilGozlemci = new MutationObserver(function (kayitlar) {
      if (!DIL_ETKIN) return;
      for (var i = 0; i < kayitlar.length; i += 1) {
        var k = kayitlar[i];
        if (k.type === "childList") {
          for (var j = 0; j < k.addedNodes.length; j += 1) dilUygula(k.addedNodes[j]);
        } else if (k.type === "characterData") { dilMetin(k.target); }
        else if (k.type === "attributes") { dilNitelik(k.target); }
      }
    });
    dilGozlemci.observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: DIL_NITELIK });
  }

  function dilDugmeler() {
    var kok = document.getElementById("langPick");
    if (!kok) return;
    Array.prototype.forEach.call(kok.querySelectorAll("[data-lang]"), function (b) {
      b.setAttribute("aria-pressed", String(store.lang === b.dataset.lang));
      b.addEventListener("click", function () { dilSec(b.dataset.lang); });
    });
  }

  function dilBaslik() {
    var t = document.querySelector("head title");
    if (!t) return;
    if (t.__dilTr === undefined) { t.__dilTr = t.textContent; t.__dilEn = dilCev(t.__dilTr); }
    t.textContent = (store.lang === "en" ? t.__dilEn : t.__dilTr) || t.textContent;
  }

  function dilSec(l) {
    l = l === "en" ? "en" : "tr";
    if (store.lang === l) return;
    store.lang = l;
    if (!store.namesSet) {
      if (l === "en" && store.names.bulut === "Bulut" && store.names.gunes === "Güneş") {
        store.names.bulut = "Cloud"; store.names.gunes = "Sun";
      } else if (l === "tr" && store.names.bulut === "Cloud" && store.names.gunes === "Sun") {
        store.names.bulut = "Bulut"; store.names.gunes = "Güneş";
      }
    }
    dilKaydet();
    document.documentElement.lang = l === "en" ? "en" : "tr";
    try { syncNames(); } catch (e) {}
    try { renderTitle(); } catch (e) {}
    dilGeriAl();
    if (l === "en") { dilUygula(document.body); }
    dilBaslik();
    dilDugmeler();
    try { sound(l === "en" ? 660 : 520, .05, "triangle"); } catch (e) {}
  }

  // Dışarıya küçük bir API (testler ve ileride gerekirse oyun kodu için)
  var DIL = {
    get lang() { return store.lang; },
    sec: dilSec,
    cev: dilCev,
    norm: dilNorm,
    uygula: function () { dilUygula(document.body); dilBaslik(); },
    sozlukBoyu: function () { return DIL_ETKIN ? Object.keys(DIL_SOZLUK).length : 0; }
  };
  window.DIL = DIL;

  function dilBaslat() {
    document.documentElement.lang = store.lang === "en" ? "en" : "tr";
    var st = document.createElement("style");
    st.id = "kl-dil-stil";
    st.textContent = "#langPick{display:inline-flex;gap:4px;flex-wrap:nowrap;width:auto;padding:4px;border-radius:12px;background:rgba(0,0,0,.32);border:1px solid rgba(226,212,178,.16)}#langPick .btn{width:auto;flex:0 0 auto;min-height:36px;padding:0 12px;border:0;border-radius:9px;background:transparent;box-shadow:none;color:var(--el-muted);font-size:13px}#langPick .btn[aria-pressed=\"true\"]{background:rgba(234,179,72,.16);color:#f6dc9c;box-shadow:inset 0 0 0 1px rgba(234,179,72,.55)}";
    document.head.appendChild(st);
    dilDugmeler();
    if (store.lang === "en") { dilUygula(document.body); dilBaslik(); }
    dilIzle();
  }
  dilBaslat();

  window.setTimeout(function () {
    if (!window.__kl) return;
    window.__kl.dil = DIL;
    window.__kl.ui = {
      open: openOverlay, close: closeOverlay, pause: openPause,
      finish: function (ok) { if (mazeGame) finishMazeLevel(ok !== false); },
      goLevels: goLevels, goTitle: goTitle, goCoop: goCoop
    };
  }, 0);
}());
