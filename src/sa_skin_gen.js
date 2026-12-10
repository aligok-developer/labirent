      // ===== Hazır karakter üreticisi: tarif (saç, ten, kıyafet, aksesuar) → 26×36 piksel ön/arka/yan =====
      var GEN_W = 26, GEN_H = 36;
      function hexMix(a, b, t) {
        var pa = parseInt(a.slice(1), 16), pb = parseInt(b.slice(1), 16);
        var r = Math.round(((pa >> 16) & 255) * (1 - t) + ((pb >> 16) & 255) * t);
        var g = Math.round(((pa >> 8) & 255) * (1 - t) + ((pb >> 8) & 255) * t);
        var bl = Math.round((pa & 255) * (1 - t) + (pb & 255) * t);
        return "#" + [r, g, bl].map(function (n) { return ("0" + n.toString(16)).slice(-2); }).join("");
      }
      function dk(c, t) { return hexMix(c, "#000000", t == null ? .22 : t); }
      function lt(c, t) { return hexMix(c, "#ffffff", t == null ? .25 : t); }

      var GEN_SKINS = ["#ffe0c8", "#f5c7a1", "#e0a878", "#c68a5c", "#9a6440", "#6e4429"];
      var GEN_HAIRC = ["#141018", "#4a2c1a", "#8a5a2b", "#e8c46a", "#d4562a", "#ff6fb0", "#2bb6ff", "#8e5cff", "#d9dbe8", "#2f9e5b"];
      var GEN_EYES = ["#2a1c14", "#2a6fd6", "#2f9e5b", "#7a3cff"];
      var GEN_HAIRS = [
        { id: "short", t: "Kısa" }, { id: "spiky", t: "Diken" }, { id: "buzz", t: "Kazınmış" }, { id: "mohawk", t: "Mohikan" }, { id: "curly", t: "Kıvırcık" },
        { id: "long", t: "Uzun" }, { id: "bob", t: "Küt" }, { id: "pony", t: "At kuyruğu" }, { id: "buns", t: "Topuz" }, { id: "braids", t: "Örgü" },
        { id: "sidepart", t: "Yana tarama" }, { id: "undercut", t: "Yanları kazınmış" }, { id: "manbun", t: "Arka topuz" }, { id: "afro", t: "Afro" },
        { id: "wavy", t: "Dalgalı" }, { id: "twintails", t: "İkiz kuyruk" }, { id: "sidepony", t: "Yan kuyruk" }, { id: "pixie", t: "Kısa kesim" }
      ];
      var GEN_OUTFITS = [
        { id: "tee", t: "Günlük", e: "👕" }, { id: "hoodie", t: "Kapüşonlu", e: "🧥" }, { id: "jacket", t: "Ceket", e: "🧑‍🎤" }, { id: "sweater", t: "Kazak", e: "🧶" },
        { id: "school", t: "Okul", e: "🎒" }, { id: "sport", t: "Spor", e: "⚽" }, { id: "winter", t: "Kışlık", e: "🧣" }, { id: "suit", t: "Takım", e: "🤵" },
        { id: "overalls", t: "Tulum", e: "👖" }, { id: "dress", t: "Elbise", e: "👗" }, { id: "gown", t: "Balo", e: "👑" }, { id: "leather", t: "Deri", e: "🖤" },
        { id: "robe", t: "Büyücü cüppesi", e: "🧙" }, { id: "armor", t: "Zırh", e: "🛡️" }, { id: "labcoat", t: "Önlük", e: "🥼" }, { id: "chef", t: "Aşçı", e: "👨‍🍳" },
        { id: "astro", t: "Astronot", e: "🚀" }, { id: "fire", t: "İtfaiyeci", e: "🚒" }, { id: "trench", t: "Trençkot", e: "🕵️" }, { id: "kimono", t: "Kimono", e: "🎎" },
        { id: "tutu", t: "Bale", e: "🩰" }, { id: "apron", t: "Ressam", e: "🎨" }
      ];
      var GEN_ACCS = [
        { id: "none", t: "Yok", e: "∅" }, { id: "glasses", t: "Gözlük", e: "👓" }, { id: "cap", t: "Şapka", e: "🧢" }, { id: "bow", t: "Fiyonk", e: "🎀" },
        { id: "crown", t: "Taç", e: "👑" }, { id: "phones", t: "Kulaklık", e: "🎧" }, { id: "flower", t: "Çiçek", e: "🌸" }, { id: "band", t: "Saç bandı", e: "➰" },
        { id: "witch", t: "Cadı şapkası", e: "🧹" }, { id: "wizard", t: "Büyücü şapkası", e: "🪄" }, { id: "chefhat", t: "Aşçı şapkası", e: "🍳" }, { id: "helmet", t: "Miğfer", e: "⚔️" },
        { id: "astrohelm", t: "Uzay kaskı", e: "👩‍🚀" }, { id: "firehelm", t: "İtfaiye kaskı", e: "⛑️" }, { id: "beret", t: "Bere", e: "🎨" }, { id: "beanie", t: "Ponponlu bere", e: "🧶" },
        { id: "catears", t: "Kedi kulağı", e: "🐱" }, { id: "halo", t: "Hale", e: "😇" }, { id: "eyepatch", t: "Göz bandı", e: "🏴‍☠️" }, { id: "partyhat", t: "Parti şapkası", e: "🥳" },
        { id: "goggles", t: "Kayak gözlüğü", e: "🥽" }, { id: "wings", t: "Kanatlar", e: "🪽" }, { id: "detective", t: "Fötr şapka", e: "🎩" }
      ];
      var GEN_CATS = [{ id: "all", t: "Tümü" }, { id: "gunluk", t: "☕ Günlük" }, { id: "fantastik", t: "🪄 Fantastik" }, { id: "meslek", t: "🧑‍🔬 Meslekler" }, { id: "spor", t: "🎤 Spor ve Sahne" }, { id: "ozel", t: "🎉 Özel Gün" }];
      var GEN_PRESETS = [
        { t: "Mavi Dalga", c: "gunluk", r: { sex: "f", skin: 1, hair: "long", hairC: "#2bb6ff", eye: 1, outfit: "dress", colA: "#ffd34d", colB: "#ff8a2a", acc: "flower" } },
        { t: "Ateş Çocuğu", c: "gunluk", r: { sex: "m", skin: 2, hair: "spiky", hairC: "#d4562a", eye: 0, outfit: "hoodie", colA: "#ff8a2a", colB: "#3b5a8c", acc: "none" } },
        { t: "Pembe Topuz", c: "gunluk", r: { sex: "f", skin: 0, hair: "buns", hairC: "#ff6fb0", eye: 3, outfit: "school", colA: "#ffffff", colB: "#26305e", acc: "none" } },
        { t: "Kitap Kurdu", c: "gunluk", r: { sex: "m", skin: 1, hair: "short", hairC: "#4a2c1a", eye: 0, outfit: "sweater", colA: "#2f9e5b", colB: "#b0905a", acc: "glasses" } },
        { t: "Gece Müziği", c: "gunluk", r: { sex: "f", skin: 3, hair: "bob", hairC: "#141018", eye: 0, outfit: "jacket", colA: "#7a3cff", colB: "#1b1b24", acc: "phones" } },
        { t: "Kampçı", c: "gunluk", r: { sex: "m", skin: 3, hair: "short", hairC: "#8a5a2b", eye: 2, outfit: "tee", colA: "#d8263a", colB: "#3b5a8c", acc: "band" } },
        { t: "Kahve Molası", c: "gunluk", r: { sex: "f", skin: 2, hair: "sidepony", hairC: "#4a2c1a", eye: 0, outfit: "sweater", colA: "#e0a23a", colB: "#3a3f5c", acc: "beret" } },
        { t: "Kaykaycı", c: "gunluk", r: { sex: "m", skin: 4, hair: "undercut", hairC: "#141018", eye: 0, outfit: "hoodie", colA: "#2f9e5b", colB: "#26305e", acc: "beanie" } },
        { t: "Kar Prensesi", c: "fantastik", r: { sex: "f", skin: 0, hair: "pony", hairC: "#d9dbe8", eye: 1, outfit: "winter", colA: "#7fd8c8", colB: "#d8263a", acc: "none" } },
        { t: "Saray Balosu", c: "fantastik", r: { sex: "f", skin: 2, hair: "long", hairC: "#e8c46a", eye: 3, outfit: "gown", colA: "#c08bff", colB: "#ffd34d", acc: "crown" } },
        { t: "Cadı", c: "fantastik", r: { sex: "f", skin: 1, hair: "wavy", hairC: "#8e5cff", eye: 2, outfit: "robe", colA: "#3a2560", colB: "#ffd34d", acc: "witch" } },
        { t: "Büyücü", c: "fantastik", r: { sex: "m", skin: 2, hair: "manbun", hairC: "#d9dbe8", eye: 1, outfit: "robe", colA: "#2a3f9a", colB: "#ffd34d", acc: "wizard" } },
        { t: "Şövalye", c: "fantastik", r: { sex: "m", skin: 1, hair: "sidepart", hairC: "#e8c46a", eye: 1, outfit: "armor", colA: "#c3cadc", colB: "#d8263a", acc: "helmet" } },
        { t: "Melek", c: "fantastik", r: { sex: "f", skin: 0, hair: "wavy", hairC: "#e8c46a", eye: 1, outfit: "dress", colA: "#ffffff", colB: "#bfe6ff", acc: "halo" } },
        { t: "Korsan", c: "fantastik", r: { sex: "m", skin: 3, hair: "curly", hairC: "#141018", eye: 0, outfit: "leather", colA: "#5a1a1a", colB: "#ffd34d", acc: "eyepatch" } },
        { t: "Kedi Kız", c: "fantastik", r: { sex: "f", skin: 1, hair: "pixie", hairC: "#141018", eye: 2, outfit: "dress", colA: "#ff8fbf", colB: "#26305e", acc: "catears" } },
        { t: "Peri", c: "fantastik", r: { sex: "f", skin: 0, hair: "twintails", hairC: "#7fd8c8", eye: 1, outfit: "tutu", colA: "#8fe08a", colB: "#ff8fbf", acc: "wings" } },
        { t: "Doktor", c: "meslek", r: { sex: "f", skin: 2, hair: "bob", hairC: "#4a2c1a", eye: 0, outfit: "labcoat", colA: "#3aa6a0", colB: "#3a3f5c", acc: "glasses" } },
        { t: "Aşçı", c: "meslek", r: { sex: "m", skin: 3, hair: "short", hairC: "#141018", eye: 0, outfit: "chef", colA: "#ffffff", colB: "#d8263a", acc: "chefhat" } },
        { t: "Astronot", c: "meslek", r: { sex: "f", skin: 4, hair: "pony", hairC: "#141018", eye: 0, outfit: "astro", colA: "#e6ebf7", colB: "#1f6fe0", acc: "astrohelm" } },
        { t: "İtfaiyeci", c: "meslek", r: { sex: "m", skin: 2, hair: "buzz", hairC: "#4a2c1a", eye: 0, outfit: "fire", colA: "#3a3628", colB: "#d8263a", acc: "firehelm" } },
        { t: "Ressam", c: "meslek", r: { sex: "f", skin: 1, hair: "braids", hairC: "#d4562a", eye: 2, outfit: "apron", colA: "#ffffff", colB: "#3b6fb0", acc: "beret" } },
        { t: "Dedektif", c: "meslek", r: { sex: "m", skin: 1, hair: "sidepart", hairC: "#4a2c1a", eye: 0, outfit: "trench", colA: "#c8a46a", colB: "#3a3328", acc: "detective" } },
        { t: "Sahaların Yıldızı", c: "spor", r: { sex: "m", skin: 4, hair: "buzz", hairC: "#141018", eye: 0, outfit: "sport", colA: "#1f6fe0", colB: "#ffffff", acc: "cap" } },
        { t: "Rock Yıldızı", c: "spor", r: { sex: "m", skin: 2, hair: "mohawk", hairC: "#2f9e5b", eye: 2, outfit: "leather", colA: "#18161e", colB: "#c0c6e0", acc: "none" } },
        { t: "Balerin", c: "spor", r: { sex: "f", skin: 0, hair: "buns", hairC: "#4a2c1a", eye: 0, outfit: "tutu", colA: "#ffd6e6", colB: "#ff8fbf", acc: "none" } },
        { t: "DJ", c: "spor", r: { sex: "m", skin: 5, hair: "afro", hairC: "#141018", eye: 0, outfit: "hoodie", colA: "#7a3cff", colB: "#18161e", acc: "phones" } },
        { t: "Kayakçı", c: "spor", r: { sex: "f", skin: 1, hair: "twintails", hairC: "#e8c46a", eye: 1, outfit: "winter", colA: "#ff5f9e", colB: "#ffffff", acc: "goggles" } },
        { t: "Samuray", c: "spor", r: { sex: "m", skin: 2, hair: "manbun", hairC: "#141018", eye: 0, outfit: "kimono", colA: "#8a1a2a", colB: "#141018", acc: "none" } },
        { t: "Parti Kraliçesi", c: "ozel", r: { sex: "f", skin: 3, hair: "twintails", hairC: "#ff6fb0", eye: 3, outfit: "dress", colA: "#ffd34d", colB: "#7a3cff", acc: "partyhat" } },
        { t: "Parti Çocuğu", c: "ozel", r: { sex: "m", skin: 1, hair: "short", hairC: "#8a5a2b", eye: 1, outfit: "suit", colA: "#26283a", colB: "#ff5f9e", acc: "partyhat" } },
        { t: "Pembe Şıklık", c: "ozel", r: { sex: "f", skin: 2, hair: "wavy", hairC: "#d4562a", eye: 2, outfit: "dress", colA: "#d8263a", colB: "#ff8fbf", acc: "flower" } },
        { t: "Bayram Kimonosu", c: "ozel", r: { sex: "f", skin: 0, hair: "buns", hairC: "#141018", eye: 0, outfit: "kimono", colA: "#ff8fbf", colB: "#ffd34d", acc: "flower" } },
        { t: "Saray Prensi", c: "ozel", r: { sex: "m", skin: 2, hair: "sidepart", hairC: "#141018", eye: 1, outfit: "suit", colA: "#2a3f9a", colB: "#ffd34d", acc: "crown" } }
      ];
      var GEN_DEFAULT = {
        bulut: { sex: "f", skin: 1, hair: "long", hairC: "#141018", eye: 0, outfit: "jacket", colA: "#52776d", colB: "#d7b36d", acc: "none" },
        gunes: { sex: "m", skin: 2, hair: "short", hairC: "#141018", eye: 0, outfit: "jacket", colA: "#52776d", colB: "#d7b36d", acc: "none" }
      };

      // Renk tonu kaydırma (hue shifting): gölgeler maviye/mora, ışıklar sıcak sarıya kayar → düz kararmadan çok daha canlı
      function hxHsl(c) {
        var n = parseInt(c.slice(1), 16), r = ((n >> 16) & 255) / 255, g = ((n >> 8) & 255) / 255, b = (n & 255) / 255;
        var mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2, h = 0, s = 0, d = mx - mn;
        if (d > 0) {
          s = d / (1 - Math.abs(2 * l - 1));
          if (mx === r) h = 60 * (((g - b) / d) % 6); else if (mx === g) h = 60 * ((b - r) / d + 2); else h = 60 * ((r - g) / d + 4);
        }
        return { h: (h + 360) % 360, s: Math.min(1, s), l: l };
      }
      function hslHx(h, s, l) {
        h = ((h % 360) + 360) % 360; s = Math.max(0, Math.min(1, s)); l = Math.max(0, Math.min(1, l));
        var c = (1 - Math.abs(2 * l - 1)) * s, x = c * (1 - Math.abs((h / 60) % 2 - 1)), m = l - c / 2, rgb;
        if (h < 60) rgb = [c, x, 0]; else if (h < 120) rgb = [x, c, 0]; else if (h < 180) rgb = [0, c, x]; else if (h < 240) rgb = [0, x, c]; else if (h < 300) rgb = [x, 0, c]; else rgb = [c, 0, x];
        return "#" + rgb.map(function (v) { return ("0" + Math.round((v + m) * 255).toString(16)).slice(-2); }).join("");
      }
      function hueToward(h, target, amt) { var d = ((target - h + 540) % 360) - 180; return h + (d > 0 ? 1 : -1) * Math.min(Math.abs(d), amt); }
      function genShade(c, t) {
        t = t == null ? .22 : t;
        // serin mor-laciverte doğru karıştır (rengin kendisi korunur, gölge hafif maviye kayar)
        var o = hxHsl(c), warm = o.s > .15 && (o.h < 50 || o.h > 330);
        return hexMix(c, warm ? "#3a1a3e" : "#1e1844", Math.min(.9, t * 1.12));
      }
      function genLight(c, t) {
        t = t == null ? .25 : t;
        return hexMix(c, "#fff3d2", t);
      }

      function genChar(r) {
        var dk = genShade, lt = genLight;
        var skin = GEN_SKINS[r.skin] || GEN_SKINS[1], skinD = dk(skin, .14), H = r.hairC || "#141018", Hl = lt(H, .28), Hd = dk(H, .25);
        var eye = GEN_EYES[r.eye] || GEN_EYES[0], A = r.colA || "#52776d", B = r.colB || "#d7b36d";
        var female = r.sex === "f", outfit = r.outfit || "tee";
        var lower = { tee: "pants", hoodie: "pants", jacket: "pants", sweater: "pants", school: female ? "skirt" : "pants", sport: "shorts", winter: "pants", suit: "pants", overalls: "pants", dress: "dress", gown: "gown", leather: "pants", robe: "robe", armor: "pants", labcoat: "pants", chef: "pants", astro: "pants", fire: "pants", trench: "pants", kimono: "robe", tutu: "tutu", apron: "pants" }[outfit] || "pants";
        var pantsC = { tee: B, hoodie: B, jacket: "#2a3350", sweater: B, school: B, sport: B, winter: "#3a3f5c", suit: A, overalls: B, leather: "#1d1b24", armor: "#8a92aa", labcoat: B, chef: "#2b2d3a", astro: "#e6ebf7", fire: "#3a3628", trench: "#3a3328", apron: B }[outfit] || B;
        var longSleeve = ["hoodie", "jacket", "sweater", "winter", "suit", "leather", "school", "robe", "armor", "labcoat", "chef", "astro", "fire", "trench", "kimono"].indexOf(outfit) >= 0;
        var sleeveC = { jacket: A, leather: A, suit: A, school: "#ffffff", overalls: "#ffffff", armor: "#c3cadc", labcoat: "#f4f6fb", chef: "#f4f6fb", astro: "#e6ebf7", fire: "#3a3628", trench: "#c8a46a" }[outfit] || A;
        var shoeC = outfit === "gown" || outfit === "tutu" ? B : (outfit === "sport" || outfit === "astro" ? "#ffffff" : (outfit === "suit" || outfit === "leather" || outfit === "fire" ? "#141018" : (outfit === "armor" ? "#7a8298" : "#4a2c1a")));

        function blank() { var g = []; for (var i = 0; i < GEN_W * GEN_H; i += 1) g.push(null); return g; }
        function make(view) {
          var g = blank();
          function set(x, y, c) { if (x >= 0 && y >= 0 && x < GEN_W && y < GEN_H && c) g[y * GEN_W + x] = c; }
          function rect(x0, y0, x1, y1, c) { for (var y = y0; y <= y1; y += 1) for (var x = x0; x <= x1; x += 1) set(x, y, c); }
          function get(x, y) { return x >= 0 && y >= 0 && x < GEN_W && y < GEN_H ? g[y * GEN_W + x] : null; }
          var side = view === "side", back = view === "back";

          // ---------- uzun saçın arkası (gövdenin arkasında kalır) ----------
          if (!side && (r.hair === "long" || r.hair === "braids" && back)) {
            if (r.hair === "long") { rect(6, 8, 19, back ? 23 : 21, H); rect(7, back ? 24 : 22, 18, back ? 24 : 22, H); }
          }
          if (side && r.hair === "long") { rect(7, 8, 12, 23, H); set(8, 24, H); set(9, 24, H); }
          if (side && r.hair === "pony") { rect(6, 9, 8, 18, H); rect(5, 12, 6, 16, H); set(7, 19, H); }
          if (back && r.hair === "pony") { rect(12, 15, 13, 25, H); rect(11, 17, 14, 22, H); }
          if (r.hair === "wavy") {
            if (side) { rect(7, 8, 12, 22, H); for (var wy = 9; wy <= 23; wy += 2) set(6, wy, H); set(9, 23, H); set(10, 24, H); }
            else { rect(6, 8, 19, back ? 23 : 21, H); for (var wy2 = 9; wy2 <= (back ? 24 : 22); wy2 += 2) { set(5, wy2, H); set(20, wy2 + 1, H); } if (back) { rect(7, 24, 18, 24, H); for (var wx = 8; wx <= 17; wx += 3) set(wx, 25, H); } }
          }
          if (r.hair === "twintails") {
            if (side) { rect(6, 7, 8, 17, H); set(7, 18, H); }
            else { rect(3, 7, 6, 17, H); rect(19, 7, 22, 17, H); set(4, 18, H); set(5, 18, H); set(20, 18, H); set(21, 18, H); for (var ty = 9; ty <= 16; ty += 3) { set(4, ty, Hd); set(21, ty, Hd); } }
          }
          if (r.hair === "sidepony") {
            if (side) { rect(6, 7, 8, 16, H); }
            else if (back) { rect(5, 6, 7, 16, H); set(6, 17, H); }
            else { rect(19, 6, 21, 16, H); set(20, 17, H); set(20, 9, Hd); set(20, 13, Hd); }
          }
          if (r.acc === "wings") {
            var WG = lt(B, .45), WGd = lt(B, .15);
            if (side) { rect(4, 15, 9, 20, WG); rect(5, 21, 8, 24, WG); rect(5, 16, 8, 16, WGd); }
            else if (back) { rect(2, 14, 11, 21, WG); rect(14, 14, 23, 21, WG); rect(3, 22, 10, 25, WG); rect(15, 22, 22, 25, WG); for (var fx2 = 3; fx2 <= 10; fx2 += 3) { set(fx2, 20, WGd); set(25 - fx2, 20, WGd); } }
            else { rect(2, 15, 5, 22, WG); rect(20, 15, 23, 22, WG); rect(3, 23, 5, 25, WG); rect(20, 23, 22, 25, WG); set(3, 18, WGd); set(22, 18, WGd); }
          }

          // ---------- bacaklar / alt giyim ----------
          if (side) {
            if (lower === "pants") { rect(10, 27, 15, 32, pantsC); rect(12, 29, 12, 32, dk(pantsC, .18)); }
            else if (lower === "shorts") { rect(10, 27, 15, 29, pantsC); rect(11, 30, 14, 32, skin); }
            else if (lower === "skirt") { rect(9, 27, 16, 29, pantsC); rect(11, 30, 14, 32, skin); }
            else if (lower === "dress") { rect(9, 27, 16, 30, A); rect(8, 30, 17, 30, A); rect(11, 31, 14, 32, skin); }
            else if (lower === "robe") { rect(9, 27, 16, 33, A); rect(15, 27, 16, 33, dk(A, .15)); rect(9, 33, 16, 33, B); }
            else if (lower === "tutu") { rect(8, 27, 17, 28, B); rect(7, 28, 18, 28, lt(B, .3)); rect(11, 29, 14, 32, lt(A, .55)); }
            else { rect(8, 27, 17, 33, A); rect(7, 31, 18, 33, A); rect(9, 29, 9, 33, lt(A, .2)); }
            if (lower !== "gown") { rect(10, lower === "robe" ? 34 : 33, 17, 34, shoeC); rect(10, 34, 17, 34, dk(shoeC, .3)); }
          } else {
            if (lower === "pants") {
              rect(8, 27, 12, 32, pantsC); rect(13, 27, 17, 32, pantsC);
              rect(12, 29, 13, 32, dk(pantsC, .22)); rect(17, 27, 17, 32, dk(pantsC, .12));
            } else if (lower === "shorts") {
              rect(8, 27, 17, 29, pantsC); rect(12, 29, 13, 29, dk(pantsC, .22));
              rect(9, 30, 11, 32, skin); rect(14, 30, 16, 32, skin);
            } else if (lower === "skirt") {
              rect(8, 27, 17, 27, pantsC); rect(7, 28, 18, 28, pantsC); rect(6, 29, 19, 29, pantsC);
              for (var px = 7; px <= 18; px += 2) set(px, 29, dk(pantsC, .2));
              rect(9, 30, 11, 32, female ? lt(skin, .05) : skin); rect(14, 30, 16, 32, skin);
            } else if (lower === "dress") {
              rect(8, 27, 17, 27, A); rect(7, 28, 18, 28, A); rect(6, 29, 19, 30, A); rect(6, 30, 19, 30, dk(A, .15));
              rect(9, 31, 11, 32, skin); rect(14, 31, 16, 32, skin);
            } else if (lower === "robe") {
              rect(8, 27, 17, 33, A); rect(7, 30, 18, 33, A); rect(12, 27, 13, 33, dk(A, .18)); rect(17, 27, 18, 33, dk(A, .14)); rect(7, 33, 18, 33, B);
              set(9, 29, lt(A, .6)); set(15, 31, lt(A, .6)); set(10, 32, lt(A, .6));
            } else if (lower === "tutu") {
              rect(6, 27, 19, 27, B); rect(5, 28, 20, 28, lt(B, .3)); for (var tx = 5; tx <= 20; tx += 2) set(tx, 29, lt(B, .15));
              rect(9, 29, 11, 32, lt(A, .55)); rect(14, 29, 16, 32, lt(A, .55));
            } else {
              rect(8, 27, 17, 28, A); rect(7, 29, 18, 30, A); rect(6, 31, 19, 32, A); rect(5, 33, 20, 33, A); rect(5, 33, 20, 33, dk(A, .18));
              set(9, 30, lt(A, .55)); set(15, 31, lt(A, .55)); set(12, 32, lt(A, .55)); set(17, 29, lt(A, .55));
            }
            if (lower === "robe") { rect(8, 34, 11, 34, shoeC); rect(14, 34, 17, 34, shoeC); }
            else if (lower !== "gown") {
              var sx0 = lower === "pants" ? 7 : 8, sx1 = lower === "pants" ? 12 : 11;
              if (lower === "tutu") { sx0 = 9; sx1 = 11; }
              rect(sx0, 33, sx1, 34, shoeC); rect(25 - sx1, 33, 25 - sx0, 34, shoeC);
              rect(sx0, 34, sx1, 34, dk(shoeC, .3)); rect(25 - sx1, 34, 25 - sx0, 34, dk(shoeC, .3));
              set(sx0 + 1, 33, lt(shoeC, .35)); set(26 - sx1, 33, lt(shoeC, .35));
            } else { rect(8, 34, 11, 34, shoeC); rect(14, 34, 17, 34, shoeC); }
          }

          // ---------- gövde ----------
          var T = outfit === "school" || outfit === "overalls" ? "#ffffff" : A;
          if (outfit === "suit") T = A;
          if (outfit === "armor") T = "#c3cadc";
          if (outfit === "labcoat" || outfit === "chef") T = "#f4f6fb";
          if (outfit === "astro") T = "#e6ebf7";
          if (outfit === "fire") T = "#3a3628";
          if (outfit === "trench") T = "#c8a46a";
          var coatLong = outfit === "winter" || outfit === "labcoat" || outfit === "trench";
          if (side) {
            rect(10, 18, 15, coatLong ? 28 : 26, T);
            rect(15, 18, 15, coatLong ? 28 : 26, dk(T, .14));
            if (outfit === "overalls") { rect(10, 21, 15, 26, B); set(13, 18, B); set(13, 19, B); set(13, 20, B); }
            if (outfit === "dress" || outfit === "gown") rect(10, 26, 15, 26, B);
            if (outfit === "hoodie" || outfit === "winter") { rect(9, 17, 11, 21, dk(T, .2)); }
            if (outfit === "suit") { rect(14, 18, 15, 22, "#ffffff"); set(15, 19, B); }
            if (outfit === "school") { rect(15, 18, 15, 23, B); }
            if (outfit === "winter") { rect(11, 17, 16, 19, B); rect(15, 20, 16, 23, B); }
            if (outfit === "armor") { rect(10, 21, 15, 21, dk(T, .2)); rect(10, 24, 15, 24, dk(T, .2)); rect(14, 19, 15, 22, B); }
            if (outfit === "labcoat") { rect(15, 18, 15, 28, A); }
            if (outfit === "chef") { set(15, 20, "#5a5f70"); set(15, 23, "#5a5f70"); }
            if (outfit === "astro") { rect(8, 18, 9, 25, "#c8cfe2"); rect(14, 20, 15, 22, B); }
            if (outfit === "fire") { rect(10, 22, 15, 22, "#ffd34d"); rect(10, 25, 15, 25, "#ffd34d"); }
            if (outfit === "trench") { rect(10, 24, 15, 24, dk(T, .3)); rect(15, 18, 15, 23, dk(T, .25)); }
            if (outfit === "kimono") { rect(14, 18, 15, 20, "#ffffff"); rect(10, 24, 15, 25, B); }
            if (outfit === "robe") { rect(10, 25, 15, 25, B); }
            if (outfit === "apron") { rect(13, 20, 15, 30, B); }
            // kol
            rect(12, 18, 13, 24, longSleeve ? sleeveC : skin);
            if (!longSleeve) rect(12, 18, 13, 20, sleeveC === "#ffffff" && outfit !== "overalls" ? sleeveC : T);
            rect(12, 24, 13, 24, dk(longSleeve ? sleeveC : skin, .15));
            rect(12, 25, 13, 26, skin);
          } else {
            rect(8, 18, 17, coatLong ? 28 : 26, T);
            rect(17, 18, 17, coatLong ? 28 : 26, dk(T, .14)); rect(8, 18, 8, coatLong ? 28 : 26, lt(T, .1));
            // kollar
            var slv = longSleeve ? sleeveC : skin;
            rect(6, 18, 7, 24, slv); rect(18, 18, 19, 24, slv);
            if (!longSleeve) { rect(6, 18, 7, 20, outfit === "overalls" ? "#ffffff" : T); rect(18, 18, 19, 20, outfit === "overalls" ? "#ffffff" : T); }
            if (outfit === "dress" || outfit === "gown") { rect(6, 18, 7, 19, lt(A, .2)); rect(18, 18, 19, 19, lt(A, .2)); }
            rect(19, 18, 19, 24, dk(slv, .14));
            rect(6, 25, 7, 26, skin); rect(18, 25, 19, 26, skin);
            if (outfit === "winter") { rect(6, 25, 7, 26, B); rect(18, 25, 19, 26, B); }
            if (!back) {
              if (outfit === "tee" || outfit === "sport") { rect(11, 18, 14, 18, skin); }
              if (outfit === "sport") { rect(8, 18, 8, 26, B); rect(17, 18, 17, 26, B); rect(12, 21, 13, 23, B); }
              if (outfit === "hoodie") { rect(10, 23, 15, 25, dk(T, .14)); set(11, 19, "#ffffff"); set(11, 20, "#ffffff"); set(14, 19, "#ffffff"); set(14, 20, "#ffffff"); rect(10, 18, 15, 18, dk(T, .2)); }
              if (outfit === "jacket" || outfit === "leather") {
                rect(11, 18, 14, 26, outfit === "leather" ? "#2b2933" : B);
                rect(10, 18, 10, 26, dk(A, .2)); rect(15, 18, 15, 26, dk(A, .2));
                if (outfit === "leather") { for (var zy = 19; zy <= 25; zy += 1) set(12 + (zy % 2), zy, B); }
              }
              if (outfit === "sweater") { rect(8, 21, 17, 21, lt(A, .35)); rect(8, 24, 17, 24, lt(A, .35)); rect(11, 18, 14, 18, dk(A, .2)); rect(6, 21, 7, 21, lt(A, .35)); rect(18, 21, 19, 21, lt(A, .35)); }
              if (outfit === "school") { rect(12, 18, 13, 24, B === "#ffffff" ? "#d8263a" : (female ? "#d8263a" : B)); set(12, 25, "#d8263a"); rect(11, 18, 11, 18, "#e8e8f0"); rect(14, 18, 14, 18, "#e8e8f0"); }
              if (outfit === "winter") { rect(9, 17, 16, 19, B); rect(15, 20, 16, 24, B); rect(15, 24, 16, 24, dk(B, .2)); set(12, 22, dk(A, .35)); set(12, 25, dk(A, .35)); rect(12, 20, 12, 28, dk(A, .2)); }
              if (outfit === "suit") { rect(11, 18, 14, 23, "#ffffff"); rect(12, 18, 13, 19, B); rect(12, 20, 12, 22, B); rect(10, 18, 10, 26, dk(A, .25)); rect(15, 18, 15, 26, dk(A, .25)); }
              if (outfit === "overalls") { rect(10, 21, 15, 26, B); rect(10, 18, 10, 21, B); rect(15, 18, 15, 21, B); set(10, 21, "#ffd34d"); set(15, 21, "#ffd34d"); rect(11, 23, 14, 24, dk(B, .15)); }
              if (outfit === "dress") { rect(8, 26, 17, 26, B); rect(11, 18, 14, 18, skin); set(12, 26, lt(B, .4)); }
              if (outfit === "gown") { rect(8, 26, 17, 26, B); rect(10, 18, 15, 18, skin); set(12, 21, lt(A, .6)); set(14, 23, lt(A, .6)); set(10, 24, lt(A, .6)); }
              if (outfit === "robe") { rect(11, 18, 14, 19, dk(A, .25)); rect(8, 25, 17, 25, B); set(10, 21, lt(A, .6)); set(15, 22, lt(A, .6)); set(12, 23, "#ffd34d"); }
              if (outfit === "armor") { rect(9, 20, 16, 20, dk(T, .18)); rect(9, 23, 16, 23, dk(T, .18)); rect(11, 19, 14, 22, B); set(12, 20, lt(B, .5)); rect(6, 18, 7, 19, dk(T, .15)); rect(18, 18, 19, 19, dk(T, .15)); rect(8, 26, 17, 26, "#5a6278"); }
              if (outfit === "labcoat") { rect(11, 18, 14, 27, A); rect(10, 18, 10, 28, dk(T, .15)); rect(15, 18, 15, 28, dk(T, .15)); rect(16, 22, 17, 23, dk(T, .08)); set(11, 21, "#5a6278"); set(11, 22, "#5a6278"); set(12, 23, "#5a6278"); set(13, 23, "#8a92aa"); }
              if (outfit === "chef") { rect(10, 18, 15, 18, B); [20, 22, 24].forEach(function (yy) { set(10, yy, "#8a92aa"); set(15, yy, "#8a92aa"); }); rect(9, 24, 16, 27, "#ffffff"); rect(9, 24, 16, 24, B); }
              if (outfit === "astro") { rect(10, 20, 15, 23, B); set(11, 21, "#ffd34d"); set(13, 21, "#ff5f9e"); set(14, 22, "#7fd8ff"); rect(8, 25, 17, 25, "#8a92aa"); rect(6, 23, 7, 24, B); rect(18, 23, 19, 24, B); }
              if (outfit === "fire") { rect(8, 22, 17, 22, "#ffd34d"); rect(8, 25, 17, 25, "#ffd34d"); rect(6, 22, 7, 22, "#ffd34d"); rect(18, 22, 19, 22, "#ffd34d"); rect(12, 18, 13, 26, "#22201a"); }
              if (outfit === "trench") { rect(11, 18, 14, 20, dk(T, .3)); rect(10, 18, 10, 28, dk(T, .22)); rect(15, 18, 15, 28, dk(T, .22)); rect(8, 24, 17, 24, dk(T, .35)); set(12, 24, "#ffd34d"); set(11, 21, dk(T, .45)); set(14, 21, dk(T, .45)); set(11, 26, dk(T, .45)); set(14, 26, dk(T, .45)); }
              if (outfit === "kimono") { set(11, 18, "#ffffff"); set(12, 19, "#ffffff"); set(13, 20, "#ffffff"); set(14, 18, "#ffffff"); rect(8, 24, 17, 25, B); set(12, 24, lt(B, .5)); rect(5, 19, 5, 24, A); rect(20, 19, 20, 24, A); set(9, 21, lt(A, .5)); set(16, 22, lt(A, .5)); }
              if (outfit === "tutu") { rect(10, 18, 15, 18, skin); rect(9, 21, 16, 21, lt(A, .3)); }
              if (outfit === "apron") { rect(11, 18, 14, 18, skin); rect(10, 20, 15, 30, B); set(10, 19, B); set(15, 19, B); set(11, 23, "#d8263a"); set(14, 25, "#2f9e5b"); set(12, 27, "#1f6fe0"); set(13, 22, "#ffd34d"); }
            } else {
              if (outfit === "hoodie" || outfit === "winter") { rect(9, 17, 16, 20, dk(T, .18)); rect(10, 21, 15, 21, dk(T, .18)); }
              if (outfit === "overalls") { rect(10, 18, 10, 24, B); rect(15, 18, 15, 24, B); rect(9, 24, 16, 26, B); }
              if (outfit === "dress" || outfit === "gown") rect(8, 26, 17, 26, B);
              if (outfit === "winter") { rect(9, 17, 16, 19, B); }
              if (outfit === "robe" || outfit === "kimono") { rect(8, 24, 17, 25, B); }
              if (outfit === "armor") { rect(9, 20, 16, 20, dk(T, .18)); rect(9, 23, 16, 23, dk(T, .18)); }
              if (outfit === "astro") { rect(9, 19, 16, 25, "#c8cfe2"); rect(10, 20, 15, 21, B); }
              if (outfit === "fire") { rect(8, 22, 17, 22, "#ffd34d"); rect(8, 25, 17, 25, "#ffd34d"); }
              if (outfit === "trench") { rect(8, 24, 17, 24, dk(T, .35)); rect(12, 25, 13, 28, dk(T, .2)); }
              if (outfit === "apron") { rect(12, 19, 13, 25, B); }
            }
          }

          // ---------- boyun ve kafa ----------
          if (side) {
            rect(12, 16, 14, 17, skinD);
            rect(10, 7, 17, 15, skin); rect(11, 6, 16, 6, skin); rect(11, 16, 16, 16, skin); rect(18, 11, 18, 12, skin);
            rect(11, 11, 12, 12, skinD);
          } else {
            rect(11, 16, 14, 17, skinD);
            rect(8, 7, 17, 15, skin); rect(9, 6, 16, 6, skin); rect(9, 16, 16, 16, skin);
            rect(7, 11, 7, 12, skinD); rect(18, 11, 18, 12, skinD);
          }

          // ---------- yüz ----------
          var EYE_D = hexMix(eye, "#000000", .45), EYE_W = "#ffffff", MOUTH = female ? "#c9506a" : hexMix(skin, "#4a1c1c", .5), BLUSH = hexMix(skin, "#ff7a8a", .4);
          if (!back) {
            if (side) {
              set(16, 10, EYE_W); set(16, 11, eye); set(15, 11, dk(skin, .08));
              if (female) { set(17, 9, "#141018"); }
              set(18, 12, dk(skin, .12)); // burun
              set(17, 14, MOUTH); set(16, 14, dk(skin, .2));
              set(15, 13, BLUSH);
            } else {
              // göz: üstte parlama + iris, altta göz bebeği
              set(9, 10, eye); set(10, 10, EYE_W); set(9, 11, EYE_D); set(10, 11, eye);
              set(15, 10, eye); set(16, 10, EYE_W); set(15, 11, EYE_D); set(16, 11, eye);
              if (female) { set(8, 9, "#141018"); set(8, 10, "#141018"); set(17, 9, "#141018"); set(17, 10, "#141018"); }
              set(12, 12, dk(skin, .1)); // burun gölgesi
              set(9, 13, BLUSH); set(16, 13, BLUSH);
              // küçük gülümseme
              set(11, 13, dk(skin, .22)); set(14, 13, dk(skin, .22)); rect(12, 14, 13, 14, MOUTH);
            }
          }
          // ---------- saç (ön katman) ----------
          var hs = r.hair;
          function cap(y0) {
            if (side) { rect(10, y0, 17, 7, H); rect(9, y0 + 1, 10, 13, H); rect(11, 8, 13, 9, H); rect(14, 8, 17, 8, H); rect(12, y0, 15, y0, Hl); }
            else { rect(9, y0, 16, y0, H); rect(8, y0 + 1, 17, 8, H); rect(7, y0 + 2, 18, 8, H); rect(8, 9, 10, 9, H); rect(15, 9, 17, 9, H); rect(10, y0 + 1, 13, y0 + 1, Hl); }
          }
          if (back) {
            var bottom = { short: 14, spiky: 14, buzz: 12, mohawk: 12, curly: 16, long: 23, bob: 16, pony: 14, buns: 15, braids: 15, sidepart: 14, undercut: 12, manbun: 13, afro: 15, wavy: 15, twintails: 14, sidepony: 14, pixie: 13 }[hs] || 14;
            rect(8, 5, 17, 6, H); rect(7, 7, 18, Math.min(bottom, 16), H); if (bottom > 16) rect(6, 8, 19, bottom, H);
            rect(10, 6, 13, 6, Hl);
            if (hs === "spiky") { [8, 10, 13, 15, 17].forEach(function (x) { set(x, 4, H); }); set(10, 3, H); set(15, 3, H); }
            if (hs === "mohawk") { rect(12, 1, 13, 6, Hl); rect(8, 7, 17, 12, dk(skin, .05)); rect(12, 1, 13, 12, H); }
            if (hs === "buzz") { rect(8, 9, 17, 12, hexMix(H, skin, .55)); }
            if (hs === "curly") { rect(6, 3, 19, 15, H); for (var cx = 6; cx <= 19; cx += 2) { set(cx, 2, H); set(cx + 1, 16, H); } }
            if (hs === "buns") { rect(6, 2, 8, 4, H); rect(17, 2, 19, 4, H); set(7, 2, Hl); set(18, 2, Hl); }
            if (hs === "braids") { rect(9, 16, 10, 25, H); rect(15, 16, 16, 25, H); for (var by = 17; by <= 24; by += 2) { set(9, by, Hd); set(16, by, Hd); } set(9, 25, B); set(10, 25, B); set(15, 25, B); set(16, 25, B); }
            if (hs === "pony") { rect(11, 14, 14, 15, B); }
            if (hs === "undercut") { rect(7, 9, 18, 12, hexMix(H, skin, .55)); rect(8, 3, 17, 8, H); rect(10, 3, 14, 3, Hl); }
            if (hs === "manbun") { rect(11, 1, 14, 4, H); set(12, 1, Hl); rect(11, 5, 14, 5, B); }
            if (hs === "afro") { rect(5, 2, 20, 15, H); for (var ax = 5; ax <= 20; ax += 2) { set(ax, 1, H); set(ax + 1, 16, H); } set(4, 6, H); set(21, 6, H); set(4, 11, H); set(21, 11, H); rect(9, 3, 12, 3, Hl); }
            if (hs === "twintails") { set(6, 8, B); set(19, 8, B); }
            if (hs === "sidepony") { set(7, 7, B); }
          } else if (side) {
            if (hs === "buzz") { rect(10, 6, 16, 7, hexMix(H, skin, .3)); rect(10, 5, 15, 5, H); rect(10, 8, 11, 10, hexMix(H, skin, .4)); }
            else if (hs === "mohawk") { rect(10, 6, 16, 7, hexMix(H, skin, .55)); rect(11, 1, 15, 5, H); rect(12, 1, 14, 2, Hl); }
            else if (hs === "undercut") { rect(10, 7, 16, 8, hexMix(H, skin, .55)); rect(10, 3, 17, 6, H); rect(15, 6, 18, 7, H); rect(12, 3, 15, 3, Hl); rect(10, 9, 11, 11, hexMix(H, skin, .5)); }
            else {
              cap(hs === "curly" ? 3 : (hs === "afro" ? 2 : 5));
              if (hs === "spiky") { set(11, 4, H); set(13, 3, H); set(15, 4, H); set(17, 5, H); set(9, 5, H); }
              if (hs === "curly") { rect(8, 3, 17, 9, H); rect(7, 5, 10, 15, H); for (var cy = 3; cy <= 15; cy += 2) set(6 + (cy % 4 ? 0 : 1), cy, H); }
              if (hs === "bob") { rect(8, 6, 11, 16, H); set(12, 15, H); }
              if (hs === "buns") { rect(8, 2, 10, 4, H); set(9, 2, Hl); rect(9, 6, 10, 12, H); }
              if (hs === "braids") { rect(8, 6, 10, 15, H); rect(8, 16, 9, 23, H); for (var sy = 17; sy <= 22; sy += 2) set(8, sy, Hd); set(8, 24, B); set(9, 24, B); }
              if (hs === "pony") { rect(9, 7, 10, 9, B); }
              if (hs === "sidepart") { rect(13, 4, 17, 5, H); set(17, 6, H); rect(14, 4, 16, 4, Hl); }
              if (hs === "manbun") { rect(8, 2, 10, 4, H); set(9, 2, Hl); set(10, 5, B); }
              if (hs === "afro") { rect(7, 1, 18, 9, H); rect(6, 3, 11, 15, H); for (var ay = 2; ay <= 14; ay += 2) set(5, ay, H); rect(11, 2, 14, 2, Hl); }
              if (hs === "twintails" || hs === "sidepony") { set(8, 7, B); }
              if (hs === "pixie") { rect(14, 8, 17, 9, H); }
            }
          } else {
            if (hs === "buzz") { rect(8, 6, 17, 7, hexMix(H, skin, .3)); rect(9, 5, 16, 5, H); rect(7, 8, 7, 10, hexMix(H, skin, .4)); rect(18, 8, 18, 10, hexMix(H, skin, .4)); }
            else if (hs === "mohawk") { rect(8, 6, 17, 7, hexMix(H, skin, .55)); rect(11, 1, 14, 6, H); rect(12, 1, 13, 2, Hl); }
            else {
              cap(hs === "curly" ? 3 : 5);
              if (hs === "short" || hs === "spiky" || hs === "pony") { rect(7, 9, 7, 12, H); rect(18, 9, 18, 12, H); }
              if (hs === "spiky") { [8, 10, 13, 15, 17].forEach(function (x) { set(x, 4, H); }); set(10, 3, H); set(15, 3, H); set(13, 3, Hl); }
              if (hs === "curly") { rect(6, 3, 19, 8, H); rect(6, 9, 7, 15, H); rect(18, 9, 19, 15, H); for (var c2 = 6; c2 <= 19; c2 += 2) set(c2, 2, H); set(5, 6, H); set(20, 6, H); set(5, 10, H); set(20, 10, H); rect(9, 9, 16, 9, H); }
              if (hs === "long") { rect(6, 8, 7, 21, H); rect(18, 8, 19, 21, H); rect(7, 9, 7, 21, Hd); rect(18, 9, 18, 21, Hd); }
              if (hs === "bob") { rect(6, 8, 7, 15, H); rect(18, 8, 19, 15, H); set(7, 16, H); set(18, 16, H); }
              if (hs === "buns") { rect(6, 2, 8, 4, H); rect(17, 2, 19, 4, H); set(7, 2, Hl); set(18, 2, Hl); rect(7, 9, 7, 13, H); rect(18, 9, 18, 13, H); }
              if (hs === "braids") { rect(6, 8, 7, 15, H); rect(18, 8, 19, 15, H); rect(6, 16, 7, 23, H); rect(18, 16, 19, 23, H); for (var fy = 17; fy <= 22; fy += 2) { set(6, fy, Hd); set(19, fy, Hd); } rect(6, 24, 7, 24, B); rect(18, 24, 19, 24, B); }
              if (hs === "pony") { rect(18, 4, 19, 6, B); }
              if (hs === "sidepart") { rect(7, 9, 7, 12, H); rect(18, 9, 18, 11, H); rect(8, 9, 13, 9, H); set(8, 10, H); set(9, 10, H); set(12, 5, Hd); set(12, 6, Hd); rect(13, 6, 16, 6, Hl); }
              if (hs === "manbun") { rect(7, 9, 7, 11, H); rect(18, 9, 18, 11, H); rect(11, 1, 14, 3, H); set(12, 1, Hl); rect(11, 4, 14, 4, B); }
              if (hs === "afro") { rect(5, 2, 20, 8, H); rect(5, 9, 7, 14, H); rect(18, 9, 20, 14, H); for (var ax2 = 5; ax2 <= 20; ax2 += 2) set(ax2, 1, H); set(4, 5, H); set(21, 5, H); set(4, 10, H); set(21, 10, H); rect(8, 9, 17, 9, H); rect(9, 3, 13, 3, Hl); }
              if (hs === "wavy") { rect(6, 8, 7, 21, H); rect(18, 8, 19, 21, H); rect(7, 9, 7, 20, Hd); rect(18, 9, 18, 20, Hd); }
              if (hs === "twintails") { rect(7, 9, 7, 12, H); rect(18, 9, 18, 12, H); set(6, 8, B); set(19, 8, B); }
              if (hs === "sidepony") { rect(7, 9, 7, 12, H); rect(18, 9, 18, 11, H); set(19, 6, B); set(18, 7, B); }
              if (hs === "pixie") { rect(7, 9, 7, 11, H); rect(18, 9, 18, 10, H); rect(8, 9, 12, 9, H); set(8, 10, H); set(9, 10, H); }
            }
          }
          // saç dokusu: kafa üstünde ince koyu tutamlar
          if (!back && !side && ["short", "spiky", "long", "bob", "pony", "buns", "braids", "sidepart", "manbun", "wavy", "twintails", "sidepony", "pixie"].indexOf(hs) >= 0) { set(10, 7, Hd); set(14, 6, Hd); set(16, 8, Hd); }

          // kaşlar: alnı açık saç modellerinde
          if (!back && ["buzz", "mohawk", "undercut", "manbun", "afro"].indexOf(hs) >= 0) {
            var BRW = dk(H === "#d9dbe8" ? "#8a8fa8" : H, .1);
            if (side) { rect(16, 9, 17, 9, BRW); }
            else if (get(9, 9) === skin || get(10, 9) === skin) { set(9, 9, BRW); set(10, 9, BRW); set(15, 9, BRW); set(16, 9, BRW); }
          }
          // saç parlaması: iri saç kütlelerinde çapraz ışık tutamları
          if (!side && !back && ["long", "wavy", "bob", "braids", "twintails"].indexOf(hs) >= 0) { set(7, 12, Hl); set(7, 13, Hl); set(18, 15, Hl); }
          if (back && hs === "afro") { set(9, 9, Hl); set(10, 10, Hl); set(11, 11, Hl); set(15, 8, Hl); set(16, 9, Hl); }

          // ---------- aksesuar ----------
          var acc = r.acc;
          if (acc === "glasses" && !back) {
            var GL = "#3a6fd8";
            if (side) { rect(15, 9, 17, 9, GL); set(15, 10, GL); set(17, 10, GL); rect(11, 9, 14, 9, GL); }
            else { GL = "#33407a"; rect(9, 9, 10, 9, GL); rect(15, 9, 16, 9, GL); set(8, 10, GL); set(11, 10, GL); set(14, 10, GL); set(17, 10, GL); rect(12, 10, 13, 10, GL); set(8, 11, GL); set(11, 11, GL); set(14, 11, GL); set(17, 11, GL); rect(9, 12, 10, 12, GL); rect(15, 12, 16, 12, GL); }
          }
          if (acc === "cap") {
            var capC = B === "#ffffff" ? "#d8263a" : B;
            if (side) { rect(10, 3, 17, 6, capC); rect(17, 6, 20, 6, dk(capC, .2)); set(12, 3, lt(capC, .3)); }
            else { rect(8, 3, 17, 6, capC); rect(7, 5, 18, 6, capC); if (!back) rect(8, 7, 17, 7, dk(capC, .25)); rect(12, 2, 13, 2, dk(capC, .2)); set(10, 4, lt(capC, .3)); }
          }
          if (acc === "bow") { var bc = "#ff5f9e"; if (side) { rect(9, 3, 11, 5, bc); set(10, 4, dk(bc)); } else { rect(14, 3, 16, 5, bc); rect(18, 3, 20, 5, bc); rect(17, 4, 17, 4, dk(bc)); } }
          if (acc === "crown") { var cc = "#ffd34d"; if (side) { rect(11, 3, 16, 4, cc); set(11, 2, cc); set(13, 2, cc); set(16, 2, cc); set(13, 3, "#d8263a"); } else { rect(9, 3, 16, 4, cc); [9, 11, 14, 16].forEach(function (x) { set(x, 2, cc); }); set(12, 1, cc); set(13, 1, cc); set(12, 3, "#2bb6ff"); set(13, 3, "#d8263a"); } }
          if (acc === "phones") { var pc = "#1b1b24"; if (side) { rect(10, 4, 16, 4, pc); rect(11, 9, 13, 13, pc); set(12, 11, "#ff5f9e"); } else { rect(8, 3, 17, 3, pc); rect(7, 4, 7, 8, pc); rect(18, 4, 18, 8, pc); rect(5, 9, 7, 13, pc); rect(18, 9, 20, 13, pc); set(6, 11, "#ff5f9e"); set(19, 11, "#ff5f9e"); } }
          if (acc === "flower") { var fc = "#ff8fbf"; var fx = side ? 10 : 17, fy2 = 6; set(fx, fy2 - 1, fc); set(fx - 1, fy2, fc); set(fx + 1, fy2, fc); set(fx, fy2 + 1, fc); set(fx, fy2, "#ffd34d"); }
          if (acc === "band") { var bdc = B === "#ffffff" ? "#d8263a" : (B === "#3b5a8c" ? "#ffd34d" : B); if (side) rect(10, 6, 17, 6, bdc); else rect(7, 6, 18, 6, bdc); }

          var HATC = dk(B === "#ffffff" ? A : B, .1);
          if (acc === "witch" || acc === "wizard") {
            var hc = acc === "witch" ? "#2a1f3d" : "#2a3f9a", band = acc === "witch" ? "#7a3cff" : "#ffd34d";
            var ox = side ? 2 : 0;
            rect(5 + ox, 6, 20 + ox, 7, hc); rect(8 + ox, 5, 17 + ox, 5, band); rect(9 + ox, 4, 16 + ox, 4, hc); rect(10 + ox, 3, 15 + ox, 3, hc); rect(11 + ox, 2, 14 + ox, 2, hc); rect(12 + ox, 1, 14 + ox, 1, hc); set(14 + ox, 0, hc); set(15 + ox, 0, hc);
            if (acc === "wizard") { set(11 + ox, 3, "#ffd34d"); set(14 + ox, 2, "#ffd34d"); set(13 + ox, 4, "#fff3a0"); }
          }
          if (acc === "chefhat") { if (side) { rect(10, 1, 17, 5, "#ffffff"); rect(10, 6, 17, 6, "#d8dce8"); } else { rect(8, 1, 17, 5, "#ffffff"); set(8, 1, null); rect(7, 2, 18, 4, "#ffffff"); rect(8, 6, 17, 6, "#d8dce8"); set(10, 2, "#e8ecf5"); set(14, 3, "#e8ecf5"); } }
          if (acc === "helmet") { var HM = "#b8c0d8", HMd = "#7a8298"; if (back) { rect(7, 3, 18, 15, HM); rect(12, 2, 13, 15, HMd); } else if (side) { rect(9, 3, 18, 14, HM); rect(15, 10, 18, 10, "#141018"); rect(9, 3, 12, 14, HMd); rect(12, 1, 15, 2, B); } else { rect(7, 3, 18, 9, HM); rect(8, 10, 17, 10, "#141018"); rect(7, 10, 7, 14, HM); rect(18, 10, 18, 14, HM); rect(12, 3, 13, 9, HMd); rect(11, 1, 14, 2, B); set(12, 11, HM); set(13, 11, HM); } }
          if (acc === "astrohelm") { var RG = "#dfe6f5"; [[9,2],[10,2],[11,2],[12,2],[13,2],[14,2],[15,2],[16,2],[7,3],[8,3],[17,3],[18,3],[6,4],[19,4],[5,5],[20,5],[5,6],[20,6],[4,7],[21,7],[4,8],[21,8],[4,9],[21,9],[4,10],[21,10],[4,11],[21,11],[4,12],[21,12],[4,13],[21,13],[5,14],[20,14],[5,15],[20,15],[6,16],[19,16],[7,17],[18,17]].forEach(function (pp) { set(pp[0], pp[1], RG); }); if (!back) { set(18, 5, "#ffffff"); set(19, 6, "#ffffff"); } else rect(7, 4, 18, 15, "#c8cfe2"); }
          if (acc === "firehelm") { var FH = "#d8263a"; if (side) { rect(9, 3, 17, 6, FH); rect(7, 6, 20, 7, FH); set(13, 2, "#ffd34d"); } else { rect(8, 2, 17, 6, FH); rect(6, 7, 19, 7, dk(FH, .2)); if (!back) { rect(11, 3, 14, 5, "#ffd34d"); set(12, 4, FH); } rect(12, 1, 13, 1, FH); } }
          if (acc === "beret") { var BR = HATC; if (side) { rect(10, 3, 17, 5, BR); set(9, 4, BR); set(13, 2, BR); } else { rect(8, 3, 18, 5, BR); rect(7, 4, 7, 5, BR); set(12, 2, BR); set(13, 2, BR); } }
          if (acc === "beanie") { var BN = HATC; if (side) { rect(10, 2, 17, 6, BN); rect(10, 7, 17, 7, lt(BN, .3)); rect(13, 0, 14, 1, "#ffffff"); } else { rect(8, 2, 17, 6, BN); rect(7, 7, 18, 7, lt(BN, .3)); for (var bx2 = 9; bx2 <= 16; bx2 += 2) set(bx2, 4, dk(BN, .15)); rect(12, 0, 13, 1, "#ffffff"); } }
          if (acc === "catears") { var CE = H, CP = "#ff9cc4"; if (side) { rect(12, 2, 14, 4, CE); set(13, 3, CP); } else { rect(7, 2, 9, 5, CE); rect(16, 2, 18, 5, CE); set(8, 3, CP); set(8, 4, CP); set(17, 3, CP); set(17, 4, CP); set(7, 1, CE); set(18, 1, CE); } }
          if (acc === "halo") { var HL2 = "#ffe680"; rect(10, 0, 15, 0, HL2); set(9, 1, HL2); set(16, 1, HL2); rect(10, 2, 15, 2, HL2); }
          if (acc === "eyepatch" && !back) { if (side) { rect(15, 10, 17, 11, "#141018"); rect(10, 9, 15, 9, "#141018"); } else { rect(14, 10, 16, 11, "#141018"); rect(8, 9, 17, 9, "#141018"); set(7, 10, "#141018"); } }
          if (acc === "partyhat") { var P1 = "#ff5f9e", P2 = "#ffd34d"; for (var py = 0; py <= 5; py += 1) { var hw = Math.floor(py / 2); for (var px2 = 12 - hw; px2 <= 13 + hw; px2 += 1) set(px2 + (side ? 1 : 0), py + 1, (py + px2) % 2 ? P1 : P2); } set(12 + (side ? 1 : 0), 0, "#7fd8ff"); set(13 + (side ? 1 : 0), 0, "#7fd8ff"); }
          if (acc === "goggles") { var GG = "#2a2f45", LN = "#7fd8ff"; if (back) rect(7, 9, 18, 10, GG); else if (side) { rect(10, 9, 17, 9, GG); rect(15, 9, 17, 11, GG); set(16, 10, LN); } else { rect(7, 9, 18, 9, GG); rect(8, 9, 11, 12, GG); rect(14, 9, 17, 12, GG); rect(9, 10, 10, 11, LN); rect(15, 10, 16, 11, LN); set(9, 10, "#ffffff"); set(15, 10, "#ffffff"); } }
          if (acc === "detective") { var DT = "#4a3a2a"; if (side) { rect(9, 2, 17, 5, DT); rect(7, 6, 20, 6, DT); rect(9, 5, 17, 5, "#1b1b24"); } else { rect(8, 2, 17, 5, DT); rect(6, 6, 19, 6, DT); rect(8, 5, 17, 5, "#1b1b24"); rect(11, 2, 14, 2, dk(DT, .2)); } }

          // ---------- ışık ve gölge: sol üstten gelen ışık, bölge bazlı 3 ton ----------
          var N = GEN_W * GEN_H, src = g.slice(), comp = [], cinfo = [];
          for (var ci = 0; ci < N; ci += 1) comp.push(-1);
          for (var si = 0; si < N; si += 1) {
            if (!src[si] || comp[si] >= 0) continue;
            var id = cinfo.length, col = src[si], stack = [si], inf = { n: 0, x0: 99, x1: -1, y0: 99, y1: -1 };
            comp[si] = id;
            while (stack.length) {
              var q = stack.pop(), qx = q % GEN_W, qy = (q - qx) / GEN_W;
              inf.n += 1; if (qx < inf.x0) inf.x0 = qx; if (qx > inf.x1) inf.x1 = qx; if (qy < inf.y0) inf.y0 = qy; if (qy > inf.y1) inf.y1 = qy;
              [[qx - 1, qy], [qx + 1, qy], [qx, qy - 1], [qx, qy + 1]].forEach(function (nq) {
                if (nq[0] < 0 || nq[1] < 0 || nq[0] >= GEN_W || nq[1] >= GEN_H) return;
                var ni = nq[1] * GEN_W + nq[0];
                if (comp[ni] < 0 && src[ni] === col) { comp[ni] = id; stack.push(ni); }
              });
            }
            cinfo.push(inf);
          }
          var gs = function (x, y) { return x >= 0 && y >= 0 && x < GEN_W && y < GEN_H ? src[y * GEN_W + x] : null; };
          var isHair = function (c) { return c === H || c === Hl || c === Hd; };
          for (var y0 = 0; y0 < GEN_H; y0 += 1) for (var x0 = 0; x0 < GEN_W; x0 += 1) {
            var i0 = y0 * GEN_W + x0, c0 = src[i0];
            if (!c0) continue;
            var inf0 = cinfo[comp[i0]];
            if (inf0.n < 8) continue;                     // göz, düğme gibi küçük ayrıntılar olduğu gibi kalır
            if (c0 === skin && y0 < 17) continue;         // yüz temiz kalsın
            var w0 = inf0.x1 - inf0.x0 + 1;
            var up = gs(x0, y0 - 1) === c0, dn = gs(x0, y0 + 1) === c0, lf = gs(x0 - 1, y0) === c0, rt = gs(x0 + 1, y0) === c0;
            var band = w0 >= 5 && x0 >= inf0.x1 - Math.max(0, Math.round(w0 * .2) - 1);
            if (!rt && !dn && w0 >= 3) g[i0] = dk(c0, .26);                  // en koyu köşe
            else if (!rt || band) g[i0] = dk(c0, rt ? .1 : .16);             // gölge tarafı
            else if (!up && x0 <= inf0.x0 + w0 * .7) g[i0] = lt(c0, .16);   // ışık alan üst kenar
            else if (!lf && w0 >= 3) g[i0] = lt(c0, .08);                    // ışık alan sol kenar
            else if (!dn) g[i0] = dk(c0, .1);                                // alt kenar
          }
          // ---------- düşen gölgeler / ortam kapanması ----------
          var sh = function (x, y, t) { var c = gs(x, y); if (c && x >= 0 && y >= 0 && x < GEN_W && y < GEN_H) g[y * GEN_W + x] = dk(g[y * GEN_W + x] || c, t); };
          if (!back) {
            // saç alnın üstüne gölge düşürür (yalnız saçın hemen altındaki ilk ten pikseli)
            for (var fx = side ? 10 : 8; fx <= (side ? 17 : 17); fx += 1) for (var fy = 5; fy <= 12; fy += 1) {
              if (gs(fx, fy) === skin && isHair(gs(fx, fy - 1))) { sh(fx, fy, .13); break; }
            }
            // yan saçın sağına düşen gölge (ışık soldan)
            for (var fy2 = 8; fy2 <= 15; fy2 += 1) for (var fx2 = 7; fx2 <= 12; fx2 += 1) {
              if (gs(fx2, fy2) === skin && isHair(gs(fx2 - 1, fy2))) { sh(fx2, fy2, .1); break; }
            }
          }
          // çene göğse gölge düşürür
          if (!back) for (var nx = side ? 11 : 10; nx <= 15; nx += 1) if (gs(nx, 18) && gs(nx, 17) && !isHair(gs(nx, 18))) sh(nx, 18, .12);
          // kol ile gövdeyi ayır: aynı renkse gövdenin kol yanı kararır
          if (!side) for (var ay0 = 19; ay0 <= 24; ay0 += 1) {
            if (gs(7, ay0) && gs(7, ay0) === gs(8, ay0) && !isHair(gs(8, ay0))) sh(8, ay0, .14);
            if (gs(18, ay0) && gs(18, ay0) === gs(17, ay0) && !isHair(gs(17, ay0))) sh(17, ay0, .1);
          }
          // gövdenin altı bacaklara gölge düşürür
          if (lower === "pants" || lower === "shorts") for (var lx = 8; lx <= 17; lx += 1) if (gs(lx, 27)) sh(lx, 27, .12);
          // ---------- uzun saçta tutam çizgileri ----------
          if (hs === "long" || hs === "wavy") {
            var STR = back ? [[9, 13, 17], [12, 15, 21], [15, 12, 16], [17, 17, 21], [7, 16, 20]] : (side ? [[9, 14, 18], [11, 17, 21], [8, 19, 22]] : []);
            STR.forEach(function (st) { for (var sy2 = st[1]; sy2 <= st[2]; sy2 += 1) if (isHair(gs(st[0], sy2))) g[sy2 * GEN_W + st[0]] = dk(H, .2); });
          }
          // ---------- saç parlaklık halkası (anime "angel ring") ----------
          var ringStyles = ["short", "long", "bob", "pony", "buns", "braids", "sidepart", "wavy", "twintails", "sidepony", "pixie", "spiky", "manbun", "curly"];
          if (ringStyles.indexOf(hs) >= 0 && !(acc && ["cap", "witch", "wizard", "chefhat", "helmet", "firehelm", "beret", "beanie", "detective", "astrohelm"].indexOf(acc) >= 0)) {
            var HS = lt(H, .26), HS2 = lt(H, .44);
            var ringY = hs === "curly" ? 4 : 6;
            if (side) { [[12, ringY], [13, ringY], [14, ringY], [15, ringY + 1]].forEach(function (p) { if (isHair(gs(p[0], p[1]))) g[p[1] * GEN_W + p[0]] = HS; }); if (isHair(gs(13, ringY))) g[ringY * GEN_W + 13] = HS2; }
            else if (!back) { [[9, ringY + 1], [10, ringY], [11, ringY], [12, ringY], [13, ringY + 1]].forEach(function (p) { if (isHair(gs(p[0], p[1]))) g[p[1] * GEN_W + p[0]] = HS; }); if (isHair(gs(11, ringY))) g[ringY * GEN_W + 11] = HS2; }
            else { [[9, 7], [10, 6], [11, 6], [12, 6], [13, 6], [14, 7]].forEach(function (p) { if (isHair(gs(p[0], p[1]))) g[p[1] * GEN_W + p[0]] = HS; }); }
          }
          // ---------- dış çizgi: seçici (sel-out) — ışık tarafında yumuşak, gölge tarafında koyu ----------
          var OUT = "#1a1325", copy = g.slice();
          var gc = function (x, y) { return x >= 0 && y >= 0 && x < GEN_W && y < GEN_H ? copy[y * GEN_W + x] : null; };
          for (var y = 0; y < GEN_H; y += 1) for (var x = 0; x < GEN_W; x += 1) {
            if (copy[y * GEN_W + x]) continue;
            var nbU = gc(x, y - 1), nbL = gc(x - 1, y), nbR = gc(x + 1, y), nbD = gc(x, y + 1);
            var nb = nbU || nbL || nbR || nbD;
            if (!nb) continue;
            // gövdenin altında/sağında kalan çizgi koyu, üstünde/solunda kalan (ışık alan) daha açık
            var heavy = Boolean(nbU) || Boolean(nbL), lightSide = !heavy && (Boolean(nbD) || Boolean(nbR));
            g[y * GEN_W + x] = hexMix(dk(nb, .55), OUT, heavy ? .7 : (lightSide ? .38 : .5));
          }
          return g;
        }
        return { front: make("front"), back: make("back"), side: make("side") };
      }
