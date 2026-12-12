      // ---------- L18.2b Bölüm sayfaları (çizgi roman) — prototip ----------
      // HIKAYE_PLANI Bölüm 10: her bölüm bir sayfa, 3 panel. Anlatım Storyteller (sayfa sayfa) + Gorogoa (yazısız,
      // panelden panele geçiş, ayrıntıya yakınlaşıp yeni sahneye girme); ilerleyiş PocketGamer.biz ilkeleri:
      // bölümden önce 2 panel (kısa, atlanır), 3. panel bölüm bitince ödül, anı albümü, cezasız tekrar.
      // Sahne yönetmeninin (sa_sahne.js) iz, yumuşatma ve poz araçlarını kullanır. Oyunun normal akışına bağlı değil:
      // ?prototip=sayfa1 | sayfa2 | kitap ile açılır.
      var SAYFA = { on: false, raf: 0, t0: 0, last: 0, no: 1, faz: "on", a: {}, fx: [], olay: {}, bitti: false, gor: {}, harita: null, kitapOn: false, hiz: 1, tt: 0 };
      var SAYFA_YER = 520, SAYFA_BOY = 190;
      var SAYFA_POZ = {
        cakR: function (lt) { // sağdakine beşlik (sağ kol)
          if (lt < .22) { var u = sOut(lt / .22); return { sy: 1 - .05 * u, sx: 1 + .04 * u, kolR: -2.1 * u, kolL: .2 * u }; }
          if (lt < .36) { var v = sOut((lt - .22) / .14); return { dx: 20 * v, rot: .08 * v, kolR: -2.5, kolL: .3, sy: 1.04 }; }
          if (lt < .55) return { dx: 20, rot: .08, kolR: -2.5, kolL: .3 };
          var d = sEase((lt - .55) / .45); return { dx: 20 * (1 - d), rot: .08 * (1 - d), kolR: -2.5 + 2.4 * d, kolL: .3 - .3 * d };
        },
        cakL: function (lt) { var p = SAYFA_POZ.cakR(lt); return { sy: p.sy, sx: p.sx, dx: -(p.dx || 0), rot: -(p.rot || 0), kolL: -(p.kolR || 0), kolR: -(p.kolL || 0) }; },
        seslen: function (lt) {
          var u = sOut(lt / .2), puls = lt > .2 && lt < 1.1 ? Math.sin((lt - .2) * 18) * .02 : 0, son = lt > 1.1 ? sEase((lt - 1.1) / .4) : 0;
          return { kolL: -2.5 * u * (1 - son), kolR: 2.5 * u * (1 - son), sy: 1 + (.05 + puls) * u * (1 - son), dy: -4 * u * (1 - son), agiz: lt > .2 && lt < 1.1 ? 1 : 0 };
        },
        bekle: SAHNE_POZ.bekle, sevin: SAHNE_POZ.sevin, hop: SAHNE_POZ.hop, harita: SAHNE_POZ.harita, sasir: SAHNE_POZ.sasir,
        irkil: SAHNE_POZ.irkil, comel: SAHNE_POZ.comel, of: SAHNE_POZ.of
      };

      // ---- sayfa betikleri (1. dünya, 1. ve 2. bölüm) ----
      var SAYFA_BETIK = {
        1: {
          ani: { ad: "İlk beşlik", ikon: "el" }, dekor: "tapinak",
          p: [
            { sure: 2.6, kamera: { x: 500, y: 330, z: 1.12 },
              oyuncular: {
                bulut: { x: [[0, 395]], poz: [[0, "bekle"], [.35, "cakR"], [1.35, "sevin"]], ifade: [[0, "mutlu"], [.75, "sevinc"]], bak: [[0, 1]] },
                gunes: { x: [[0, 605]], poz: [[0, "bekle"], [.35, "cakL"], [1.4, "sevin"]], ifade: [[0, "mutlu"], [.75, "sevinc"]], bak: [[0, -1]] }
              },
              ani: { x: [[0, 500], [.72, 500], [1.6, 500, "o"]], y: [[0, 300], [.72, 300], [1.6, 205, "o"], [3, 195]], a: [[0, 0], [.72, 0], [.8, 1]] },
              olay: [{ t: .72, tur: "cak", x: 500, y: 300 }],
              simge: [{ t: 1.45, d: 1, kim: "gunes", k: "nota" }, { t: 1.65, d: .9, kim: "bulut", k: "yildiz" }]
            },
            { sure: 3.7, kamera: { x: 560, y: 330, z: 1.06 },
              oyuncular: {
                bulut: { x: [[0, 395]], poz: [[0, "bekle"], [2, "cakR"], [2.95, "harita"]], ifade: [[0, "mutlu"], [2.55, "saskin"], [3, "kararli"]], bak: [[0, 1], [2.7, .4]] },
                gunes: { x: [[0, 605]], poz: [[0, "bekle"], [2.05, "cakL"], [2.8, "of"]], ifade: [[0, "mutlu"], [2.55, "saskin"], [3.2, "uzgun"]], bak: [[0, -1], [2.7, -.3]] }
              },
              // yere yayılmış gölge sürünür → kalkar, merakla anıya bakar → duman kollarıyla çeker → yutar, göz kırpar → yeniden yayılıp kapıya (kahramanların arkasından) kaçar
              golge: { x: [[0, 1010], [.8, 790, "o"], [2.05, 790], [2.3, 780], [2.75, 505, "i"]], y: [[0, 520], [2.05, 520], [2.75, 505]], r: [[0, 58], [2.3, 58], [2.75, 30]],
                a: [[0, .95], [2.65, .95], [2.8, 0]], sx: [[0, 2.2], [.8, 2.2], [1, .85, "b"], [1.15, 1.05], [1.3, 1], [2.05, 1], [2.3, 2.2, "i"]], sy: [[0, .28], [.8, .28], [1, 1.2, "b"], [1.15, .95], [1.3, 1], [2.05, 1], [2.3, .28, "i"]],
                ifade: [[0, "merak"], [1.75, "yaramaz"], [2.05, "sevinc"]], bak: [[0, -1], [1, -.8], [1.75, .6], [2.05, -1]], parla: [[0, 0], [1.6, 0], [1.7, 1]],
                kol: [[0, 0], [1.1, 0], [1.3, 1], [1.75, 1], [1.9, 0]], kolA: [[0, 0], [1.3, 0], [1.55, .75, "o"], [1.75, .3]], egil: [[0, 0], [1.75, 0], [1.85, -.18], [2.05, 0]], arka: 2.15 },
              ani: { x: [[0, 500], [1.3, 500], [1.7, 790, "i"]], y: [[0, 195], [1.3, 195], [1.7, 440, "i"]], a: [[0, 1], [1.66, 1], [1.72, 0]] },
              olay: [{ t: 1.7, tur: "yut", x: 790, y: 445 }, { t: 1.85, tur: "kikir", x: 790, y: 420 }, { t: 2.55, tur: "puf", x: 500, y: 300 }],
              simge: [{ t: 2.7, d: .95, kim: "gunes", k: "soru" }, { t: 2.8, d: .85, kim: "bulut", k: "soru" }, { t: 3.25, d: .45, kim: "bulut", k: "unlem" }]
            },
            { sure: 4.4, kamera: { x: 540, y: 400, z: 1.18 },
              oyuncular: {
                bulut: { x: [[0, 395]], poz: [[0, "bekle"], [.55, "cakR"], [1.45, "sevin"], [3.4, "bekle"]], ifade: [[0, "saskin"], [.5, "sevinc"], [3.3, "mutlu"]], bak: [[0, .2], [.5, 1], [3.2, 1]] },
                gunes: { x: [[0, 605]], poz: [[0, "bekle"], [.55, "cakL"], [1.5, "sevin"], [3.4, "comel"]], ifade: [[0, "saskin"], [.5, "sevinc"], [3.3, "mutlu"]], bak: [[0, -.2], [.5, -1], [3.2, 1]] }
              },
              golge: { x: [[0, 920], [1.8, 920], [2.2, 812, "o"], [3.55, 812], [3.85, 930, "i"]], y: [[0, 520]], r: [[0, 58]], a: [[0, 0], [1.8, 0], [2.1, .95], [3.6, .95], [3.85, 0]],
                sx: [[0, 1], [2.85, 1], [2.95, 1.12], [3.05, 1]], sy: [[0, 1], [2.85, 1], [2.95, .86], [3.05, 1]],
                egil: [[0, 0], [2.95, 0], [3.1, .45, "o"], [3.35, .1, "b"]], ifade: [[0, "merak"], [2.95, "sevinc"], [3.2, "mahcup"]], bak: [[0, -1]],
                kol: [[0, 0], [2.3, 0], [2.5, 1]], kolA: [[0, 0], [2.55, 0], [2.88, 1, "i"], [3.1, .2]], parla: [[0, 0]] },
              ani: { x: [[0, 500], [.75, 500, "o"]], y: [[0, 380], [.75, 300, "o"], [2, 230], [4.4, 220]], a: [[0, 0], [.1, 1]] },
              olay: [{ t: .92, tur: "cak", x: 500, y: 300, buyuk: 1 }, { t: 2.9, tur: "cakMini", x: 812, y: 462 }],
              simge: [{ t: 1.9, d: 1, kim: "gunes", k: "kalp" }, { t: 3.3, d: 1, kim: "bulut", k: "soru" }]
            }
          ]
        },
        2: {
          ani: { ad: "Yankı", ikon: "ses" }, dekor: "salon",
          p: [
            { sure: 3, kamera: { x: 500, y: 330, z: 1.1 },
              oyuncular: {
                bulut: { x: [[0, 335]], poz: [[0, "bekle"], [1.75, "sevin"]], ifade: [[0, "mutlu"], [1.6, "sevinc"]], bak: [[0, .4], [.9, 0], [1.6, 1]] },
                gunes: { x: [[0, 665]], poz: [[0, "seslen"], [1.8, "hop"]], ifade: [[0, "sevinc"]], bak: [[0, 0], [1.6, -1]] }
              },
              olay: [{ t: .3, tur: "dalga", x: 665, y: 330, hx: 500, hy: 330, n: 3 }, { t: 1.15, tur: "dalga", x: 500, y: 330, hx: 520, hy: 360, n: 2, geri: 1 }],
              simge: [{ t: .35, d: .9, kim: "gunes", k: "ses" }, { t: 1.2, d: .8, kim: "kapi", k: "ses", x: 500, y: 300, kucuk: 1 }, { t: 2, d: .9, kim: "bulut", k: "nota" }]
            },
            { sure: 3.4, kamera: { x: 500, y: 340, z: 1.06 },
              oyuncular: {
                bulut: { x: [[0, 335]], poz: [[0, "seslen"], [2.75, "harita"]], ifade: [[0, "sevinc"], [1.9, "saskin"], [2.8, "kararli"]], bak: [[0, 0], [1.9, .2]] },
                gunes: { x: [[0, 665]], poz: [[0, "bekle"], [2.05, "sasir"]], ifade: [[0, "mutlu"], [1.9, "saskin"]], bak: [[0, -.5], [1.3, 0]] }
              },
              golge: { x: [[0, 500], [2.2, 500], [2.8, 590, "i"]], y: [[0, 415]], r: [[0, 34]], a: [[0, 0], [.8, 0], [1.05, .95], [2.4, .95], [2.8, 0]],
                sx: [[0, 1], [1.2, 1], [1.3, 1.25, "o"], [1.45, .9], [1.6, 1]], sy: [[0, 1], [1.2, 1], [1.3, .8, "o"], [1.45, 1.1], [1.6, 1]],
                ifade: [[0, "merak"], [1.3, "sevinc"], [2, "yaramaz"]], bak: [[0, 0], [2.1, 1]], parla: [[0, 0], [1.25, 0], [1.35, 1]], kol: [[0, 0]], karanlik: 1 },
              olay: [{ t: .3, tur: "dalga", x: 335, y: 330, hx: 500, hy: 380, n: 3, yutul: 1 }, { t: 1.6, tur: "kikir", x: 500, y: 380 }],
              simge: [{ t: .35, d: .9, kim: "bulut", k: "ses" }, { t: 2.2, d: .9, kim: "gunes", k: "soru" }, { t: 2.85, d: .8, kim: "bulut", k: "unlem" }]
            },
            { sure: 4.4, kamera: { x: 440, y: 400, z: 1.12 },
              oyuncular: {
                bulut: { x: [[0, 335]], poz: [[0, "seslen"], [1.6, "sevin"], [3, "sasir"]], ifade: [[0, "kararli"], [1.4, "sevinc"], [2.95, "saskin"], [3.6, "mutlu"]], bak: [[0, 0], [2.85, -1]] },
                gunes: { x: [[0, 665]], poz: [[0, "seslen"], [1.65, "sevin"], [3.05, "sasir"]], ifade: [[0, "kararli"], [1.4, "sevinc"], [2.95, "saskin"], [3.6, "utangac"]], bak: [[0, 0], [2.85, -1]] }
              },
              golge: { x: [[0, 110], [2.25, 110], [2.55, 220, "o"], [3.55, 220], [3.8, 110, "i"]], y: [[0, 470]], r: [[0, 44]], a: [[0, 0], [2.25, 0], [2.5, .9], [3.55, .9], [3.8, 0]],
                ifade: [[0, "merak"], [2.6, "sevinc"], [3.3, "mahcup"]], bak: [[0, 1]], egil: [[0, 0], [2.5, .2]], parla: [[0, 0]], kol: [[0, 0]], karanlik: 1 },
              olay: [{ t: .3, tur: "dalga", x: 510, y: 330, hx: 500, hy: 330, n: 3 }, { t: 1.15, tur: "dalga", x: 500, y: 330, hx: 510, hy: 360, n: 3, geri: 1 }, { t: 2.45, tur: "dalga", x: 230, y: 420, hx: 470, hy: 340, n: 1, mor: 1 }],
              simge: [{ t: 1.25, d: .8, kim: "kapi", k: "ses", x: 500, y: 300 }, { t: 2.55, d: 1, kim: "golge", k: "ses", mor: 1, kucuk: 1 }, { t: 3.6, d: .9, kim: "gunes", k: "kalp" }]
            }
          ]
        }
      };
      var SAYFA_DUNYA = { ad: "1. Bölüm · İlk Adım", sayfa: 10 };

      // ---- düzen: yatayda üstte iki panel + altta geniş panel; dikeyde alt alta (webtoon gibi) ----
      function sayfaDuzen(W, H) {
        if (W / H < 1) return { PW: 900, PH: 2290, r: [[30, 90, 840, 700], [30, 814, 840, 700], [30, 1538, 840, 700]] };
        return { PW: 1600, PH: 1000, r: [[40, 84, 748, 452], [812, 84, 748, 452], [40, 560, 1520, 404]] };
      }
      function sayfaGenis(r, m) { return [r[0] - m, r[1] - m, r[2] + m * 2, r[3] + m * 2]; }
      function sayfaKarisik(a, b, k) { return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k, a[3] + (b[3] - a[3]) * k]; }
      function sayfaHash(i) { var s = Math.sin(i * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); }

      // ---- dekor (panel düzlemi 1000×600, zemin 520) ----
      function sayfaMesale(x, X, Y, t, s) {
        var fl = Math.sin(t * 13 + X) * .5 + Math.sin(t * 7.3 + X * .3) * .5;
        var g = x.createRadialGradient(X, Y - 20, 4, X, Y - 20, 150 * s); g.addColorStop(0, "rgba(255,190,100,.42)"); g.addColorStop(1, "rgba(255,140,60,0)");
        x.fillStyle = g; x.fillRect(X - 150 * s, Y - 170 * s, 300 * s, 300 * s);
        x.fillStyle = "#4a3426"; x.fillRect(X - 6 * s, Y - 6 * s, 12 * s, 34 * s); x.fillStyle = "#6b4a34"; x.fillRect(X - 10 * s, Y - 10 * s, 20 * s, 8 * s);
        x.fillStyle = "#ff8a2a"; x.beginPath(); x.moveTo(X - 10 * s, Y - 10 * s); x.quadraticCurveTo(X - 12 * s, Y - 30 * s, X + fl * 4 * s, Y - (46 + fl * 6) * s); x.quadraticCurveTo(X + 12 * s, Y - 28 * s, X + 10 * s, Y - 10 * s); x.fill();
        x.fillStyle = "#ffe08a"; x.beginPath(); x.moveTo(X - 5 * s, Y - 11 * s); x.quadraticCurveTo(X - 5 * s, Y - 24 * s, X + fl * 2 * s, Y - (32 + fl * 4) * s); x.quadraticCurveTo(X + 6 * s, Y - 22 * s, X + 5 * s, Y - 11 * s); x.fill();
      }
      function sayfaTaslar(x, X0, Y0, X1, Y1, h, renk, tohum) {
        for (var y = Y0, row = 0; y < Y1; y += h, row += 1) {
          var w = h * 1.9, off = row % 2 ? w * .5 : 0;
          for (var X = X0 - off, i = 0; X < X1; X += w, i += 1) {
            var k = sayfaHash(tohum + row * 31 + i) * .14 - .07;
            x.fillStyle = hdShade(renk, k); x.fillRect(Math.max(X0, X) + 2, y + 2, Math.min(X1, X + w) - Math.max(X0, X) - 4, Math.min(h, Y1 - y) - 4);
          }
        }
      }
      function sayfaSutun(x, X, Y0, Y1, w, renk) {
        x.fillStyle = hdShade(renk, -.25); x.fillRect(X - w / 2 - 10, Y0 - 18, w + 20, 18); x.fillRect(X - w / 2 - 10, Y1 - 16, w + 20, 16);
        var g = x.createLinearGradient(X - w / 2, 0, X + w / 2, 0); g.addColorStop(0, hdShade(renk, .1)); g.addColorStop(.5, renk); g.addColorStop(1, hdShade(renk, -.35));
        x.fillStyle = g; x.fillRect(X - w / 2, Y0, w, Y1 - Y0 - 16);
        x.strokeStyle = "rgba(0,0,0,.12)"; x.lineWidth = 2; for (var i = 1; i < 4; i += 1) { x.beginPath(); x.moveTo(X - w / 2 + w * i / 4, Y0); x.lineTo(X - w / 2 + w * i / 4, Y1 - 16); x.stroke(); }
      }
      function sayfaSarmasik(x, X, Y, n, t) {
        x.strokeStyle = "#3f7a3a"; x.lineWidth = 4; x.beginPath(); x.moveTo(X, Y);
        for (var i = 1; i <= n; i += 1) x.lineTo(X + Math.sin(i * 1.3 + t * 1.2) * 6, Y + i * 22);
        x.stroke(); x.fillStyle = "#58a04e";
        for (var j = 1; j <= n; j += 1) { x.beginPath(); x.ellipse(X + Math.sin(j * 1.3 + t * 1.2) * 6 + (j % 2 ? 8 : -8), Y + j * 22 - 6, 8, 5, j % 2 ? .5 : -.5, 0, 7); x.fill(); }
      }
      function sayfaKapi(x, X, Y, w, h, t) {
        var g = x.createLinearGradient(0, Y - h, 0, Y); g.addColorStop(0, "#0c0816"); g.addColorStop(1, "#1d1428");
        x.fillStyle = g; x.beginPath(); x.moveTo(X - w / 2, Y); x.lineTo(X - w / 2, Y - h + w / 2); x.arc(X, Y - h + w / 2, w / 2, Math.PI, 0); x.lineTo(X + w / 2, Y); x.fill();
        x.strokeStyle = "#8a6d52"; x.lineWidth = 8; x.stroke();
        // içeride uzak labirent: iki solgun duvar çizgisi
        x.strokeStyle = "rgba(170,140,220," + (.12 + .05 * Math.sin(t * 2)) + ")"; x.lineWidth = 3; x.beginPath(); x.moveTo(X - w * .3, Y - h * .35); x.lineTo(X + w * .1, Y - h * .35); x.lineTo(X + w * .1, Y - h * .55); x.stroke();
      }
      function sayfaDekor(x, tur, t, P) {
        if (tur === "tapinak") {
          var g = x.createLinearGradient(0, -200, 0, 520); g.addColorStop(0, "#2d2350"); g.addColorStop(.55, "#8a4f78"); g.addColorStop(.85, "#f2a46a"); g.addColorStop(1, "#ffcf8a");
          x.fillStyle = g; x.fillRect(-600, -400, 2200, 1000);
          for (var i = 0; i < 18; i += 1) { x.fillStyle = "rgba(255,240,220," + (.3 + .3 * Math.sin(t * 2 + i)) + ")"; x.beginPath(); x.arc(sayfaHash(i) * 1400 - 200, sayfaHash(i + 9) * 160 - 120, 1.6, 0, 7); x.fill(); }
          x.fillStyle = "#3a2c48"; x.beginPath(); x.moveTo(-600, 430); for (var j = 0; j <= 16; j += 1) x.lineTo(-600 + j * 140, 380 - sayfaHash(j + 3) * 70); x.lineTo(1600, 600); x.lineTo(-600, 600); x.fill();
          // basamaklı tapınak cephesi
          var tc = "#a88a6a";
          [[160, 840, 250], [220, 780, 180], [290, 710, 120]].forEach(function (k, ii) { sayfaTaslar(x, k[0], k[2], k[1], ii === 0 ? 520 : k[2] + 70, 34, hdShade(tc, -ii * .05), ii * 50); });
          sayfaKapi(x, 500, 520, 150, 200, t);
          sayfaSutun(x, 300, 250, 520, 54, "#b89a78"); sayfaSutun(x, 700, 250, 520, 54, "#b89a78");
          sayfaMesale(x, 300, 300, t, 1); sayfaMesale(x, 700, 300, t, 1);
          sayfaSarmasik(x, 190, 250, 6, t); sayfaSarmasik(x, 812, 250, 5, t + 2);
        } else {
          x.fillStyle = "#1d1626"; x.fillRect(-600, -400, 2200, 1000);
          sayfaTaslar(x, -200, 40, 1200, 520, 40, "#5a4a5e", 7);
          var dg = x.createRadialGradient(500, 340, 60, 500, 340, 640); dg.addColorStop(0, "rgba(0,0,0,0)"); dg.addColorStop(1, "rgba(8,4,16,.7)");
          x.fillStyle = dg; x.fillRect(-600, -400, 2200, 1000);
          sayfaKapi(x, 500, 520, 170, 240, t);
          sayfaMesale(x, 330, 310, t, 1); sayfaMesale(x, 670, 310, t, 1);
        }
        // zemin
        var zg = x.createLinearGradient(0, 520, 0, 700); zg.addColorStop(0, tur === "tapinak" ? "#7a5e48" : "#3a2e3c"); zg.addColorStop(1, tur === "tapinak" ? "#3e2e26" : "#18121e");
        x.fillStyle = zg; x.fillRect(-600, 520, 2200, 400);
        x.strokeStyle = "rgba(0,0,0,.2)"; x.lineWidth = 2;
        for (var k2 = -6; k2 < 18; k2 += 1) { x.beginPath(); x.moveTo(k2 * 90, 520); x.lineTo(k2 * 90 + (k2 * 90 - 500) * .5, 700); x.stroke(); }
        x.beginPath(); x.moveTo(-600, 560); x.lineTo(1600, 560); x.moveTo(-600, 615); x.lineTo(1600, 615); x.stroke();
      }
      // ön plan: Gölge'nin saklandığı iki sütun
      function sayfaOnPlan(x, tur, t) {
        var c = tur === "tapinak" ? "#8f7558" : "#4a3c4e";
        sayfaSutun(x, 130, -80, 610, 92, c); sayfaSutun(x, 905, -80, 610, 92, c);
        if (tur === "tapinak") { x.fillStyle = "#4f8a44"; for (var i = 0; i < 9; i += 1) { var gx = 40 + i * 120 + sayfaHash(i) * 40; x.beginPath(); x.moveTo(gx - 14, 600); x.quadraticCurveTo(gx - 6 + Math.sin(t * 2 + i) * 4, 560, gx, 548); x.quadraticCurveTo(gx + 4, 572, gx + 14, 600); x.fill(); } }
      }

      // ---- kahraman (sahne yönetmeninin sahneKahraman'ının panel sürümü) ----
      function sayfaDurum(id, type) {
        return SAYFA.a[id] || (SAYFA.a[id] = { key: type, moving: false, still: 1, phase: 0, face: 1, dirY: 1, sq: 0, hairO: 0, hairV: 0, blink: 0, blinkT: 1 + Math.random() * 2, cheer: 0, live: true, dist: 0, tv: 0, turnK: 0, hop: 0, walkAmt: 0, pers: HD_DEF[type].pers, lookX: 0 });
      }
      function sayfaKahraman(x, pi, type, O, t, dt) {
        var a = sayfaDurum(pi + type, type);
        var px = sIz(O.x, t), hz = (sIz(O.x, t + .06) - px) / .06, moving = Math.abs(hz) > 25;
        var pz = sAdim(O.poz, t), P = (SAYFA_POZ[pz.v] || SAYFA_POZ.bekle)(pz.lt) || {};
        var bk = sIz(O.bak, t);
        a.live = !sinemaReduced; a.moving = moving; a.dirY = moving ? 0 : 1; a.hold = false;
        if (moving) { a.dist += dt / .16; a.walkAmt = Math.min(1, a.walkAmt + dt * 12); } else { a.dist = 0; a.walkAmt = Math.max(0, a.walkAmt - dt * 8); }
        a.tv = a.dist - Math.floor(a.dist); a.phase = Math.PI * a.dist + Math.PI / 2;
        a.lookX += (bk - a.lookX) * Math.min(1, dt * 9);
        if (a.live) { a.hairV += (-a.hairO * 60 - a.hairV * 7) * dt; a.hairO += a.hairV * dt; }
        a.blinkT -= dt; if (a.blinkT < 0) { a.blink = .12; a.blinkT = 1.8 + Math.random() * 2.6; } a.blink = Math.max(0, a.blink - dt);
        a.ifade = sAdim(O.ifade, t).v || "";
        a.kolL = moving ? null : (P.kolL != null ? P.kolL : null); a.kolR = moving ? null : (P.kolR != null ? P.kolR : null);
        a.agiz = P.agiz ? .55 + .45 * Math.abs(Math.sin(t * 14)) : 0;
        var s = SAYFA_BOY, dy = P.dy || 0, X = px + (P.dx || 0);
        x.fillStyle = "rgba(10,4,18,.32)"; x.beginPath(); x.ellipse(px, SAYFA_YER + 3, s * .26 * (1 + dy / s * .9), s * .055, 0, 0, 7); x.fill();
        x.save(); x.translate(X, SAYFA_YER + dy);
        if (P.rot) x.rotate(P.rot);
        x.scale(P.sx || 1, P.sy || 1);
        if (moving && hz < 0) x.scale(-1, 1);
        try { hdDrawHero(x, hdHeroLook(type), a, s, performance.now(), hdEye(HD_DEF[type].light)); } catch (e) {}
        x.restore();
        if (type === "bulut" && P.harita > 0) { var hy = SAYFA_YER + dy - s * .42; sahneHarita(x, X, hy, P.harita * .62, t); SAYFA.haritaYer = { x: X, y: hy, u: P.harita }; }
        if (type === "gunes" && !P.agiz) sahneIsik(x, X + s * .4, SAYFA_YER + dy - s * .4, t, .7);
        return { x: X, y: SAYFA_YER + dy - s * 1.12 };
      }

      // ---- Unutkan Gölge: yeni hareket dili (uzar/yayılır, eğilir, duman kolları, yüz ifadesi) ----
      function sayfaGolgeCiz(x, cx, cy, r, t, g) {
        var ifd = g.ifade || "", sx = g.sx || 1, sy = g.sy || 1, wob = Math.sin(t * 2.4) * r * .04;
        x.save(); x.translate(cx, cy); x.rotate(g.egil || 0); x.scale(sx, sy);
        var hl = x.createRadialGradient(0, -r * .5, r * .2, 0, -r * .5, r * 2.2); hl.addColorStop(0, "rgba(170,110,240," + (.3 + .35 * (g.parla || 0)) + ")"); hl.addColorStop(1, "rgba(120,60,200,0)");
        x.fillStyle = hl; x.fillRect(-r * 2.2, -r * 2.7, r * 4.4, r * 4.4);
        // duman kolları (arkada başlar, öne kavuşur)
        if (g.kol > 0) {
          var kA = g.kolA || 0;
          [-1, 1].forEach(function (k) {
            var bx = k * r * .85, by = -r * .35, ex = k * r * (1.25 - 1.15 * kA), ey = -r * (.2 + .75 * kA) + Math.sin(t * 5 + k) * r * .06;
            x.strokeStyle = "rgba(60,36,96," + (.9 * g.kol) + ")"; x.lineWidth = r * .2; x.lineCap = "round";
            x.beginPath(); x.moveTo(bx, by); x.quadraticCurveTo(k * r * 1.45, -r * (.05 + .6 * kA), ex, ey); x.stroke();
            x.fillStyle = "rgba(80,50,120," + g.kol + ")"; x.beginPath(); x.arc(ex, ey, r * .14, 0, 7); x.fill();
          });
        }
        var c1 = storyMix([40, 26, 70], [226, 150, 196], g.mood || 0), c2 = storyMix([14, 8, 28], [150, 90, 150], g.mood || 0);
        var bg = x.createRadialGradient(-r * .25, -r * .6, r * .1, 0, -r * .35, r * 1.3);
        bg.addColorStop(0, "rgba(" + c1 + ",.97)"); bg.addColorStop(.75, "rgba(" + c2 + ",.9)"); bg.addColorStop(1, "rgba(" + c2 + ",.15)");
        x.fillStyle = bg; x.beginPath(); x.moveTo(-r, 0);
        x.bezierCurveTo(-r * 1.08, -r * 1.25, r * 1.08, -r * 1.25, r, 0);
        for (var i = 0; i <= 8; i += 1) { var px = r - i * r / 4, py = (i % 2 ? r * .2 : r * .02) + Math.sin(t * 5 + i * 1.3) * r * .06; x.lineTo(px, py); }
        x.closePath(); x.fill();
        if (g.parla > 0) { x.fillStyle = "rgba(255,214,120," + (.35 * g.parla * (.7 + .3 * Math.sin(t * 9))) + ")"; x.beginPath(); x.arc(0, -r * .35, r * .32, 0, 7); x.fill(); }
        // yüz
        var bak = (g.bak || 0) * r * .14, eyeC = "255,226,150", bl = (t % 3.7) < .1 ? .15 : 1;
        var ek = ifd === "merak" ? 1.3 : ifd === "mahcup" ? .8 : 1, edy = ifd === "mahcup" ? r * .12 : 0;
        [-1, 1].forEach(function (k) {
          var ex = k * r * .3 + bak, ey = -r * .55 + wob + edy;
          var eg = x.createRadialGradient(ex, ey, 0, ex, ey, r * .32); eg.addColorStop(0, "rgba(" + eyeC + ",.6)"); eg.addColorStop(1, "rgba(" + eyeC + ",0)");
          x.fillStyle = eg; x.fillRect(ex - r * .32, ey - r * .32, r * .64, r * .64);
          x.fillStyle = "rgb(" + eyeC + ")"; x.strokeStyle = "rgb(" + eyeC + ")"; x.lineWidth = r * .07; x.lineCap = "round";
          if (ifd === "sevinc" || (ifd === "yaramaz" && k > 0)) { x.beginPath(); x.arc(ex, ey + r * .05, r * .1, 1.1 * Math.PI, 1.9 * Math.PI); x.stroke(); }
          else { x.beginPath(); x.ellipse(ex, ey, r * .1 * ek, r * .15 * ek * bl * (ifd === "mahcup" ? .6 : 1), 0, 0, 7); x.fill(); }
          // duman kaşı
          var kt = ifd === "merak" ? -.25 : ifd === "yaramaz" ? .3 : ifd === "mahcup" ? -.4 : 0, kby = ey - r * (ifd === "merak" ? .34 : .26);
          x.strokeStyle = "rgba(150,110,210,.75)"; x.lineWidth = r * .05; x.beginPath(); x.moveTo(ex - r * .12, kby + k * kt * r * .1); x.quadraticCurveTo(ex, kby - r * .05, ex + r * .12, kby - k * kt * r * .1); x.stroke();
        });
        if (ifd === "yaramaz" || ifd === "sevinc") { x.strokeStyle = "rgba(255,226,150,.85)"; x.lineWidth = r * .05; x.beginPath(); x.arc(bak * .5 + (ifd === "yaramaz" ? r * .08 : 0), -r * .3, r * .13, .15 * Math.PI, .85 * Math.PI); x.stroke(); }
        if (ifd === "mahcup") { x.fillStyle = "rgba(255,140,190,.35)"; [-1, 1].forEach(function (k) { x.beginPath(); x.ellipse(k * r * .42 + bak, -r * .3, r * .1, r * .06, 0, 0, 7); x.fill(); }); }
        x.restore();
      }
      function sayfaGolge(x, pi, G, t) {
        var al = sIz(G.a, t); if (al <= .01) return null;
        var gx = sIz(G.x, t), gy = sIz(G.y, t), r = sIz(G.r, t), v = (sIz(G.x, t + .05) - gx) / .05;
        if (Math.abs(v) > 120 && Math.random() < .6) sayfaFx({ pi: pi, k: "duman", x: gx - Math.sign(v) * r * .5, y: gy - r * .3 + (Math.random() - .5) * r * .5, vx: -v * .1, vy: -14, t: 0, life: .7, r: r * .45 });
        x.save(); x.globalAlpha = al;
        sayfaGolgeCiz(x, gx, gy, r, t, { sx: G.sx ? sIz(G.sx, t) : 1, sy: G.sy ? sIz(G.sy, t) : 1, egil: G.egil ? sIz(G.egil, t) : 0, ifade: sAdim(G.ifade, t).v, bak: sIz(G.bak, t), parla: sIz(G.parla, t), kol: sIz(G.kol, t), kolA: G.kolA ? sIz(G.kolA, t) : 0, mood: .15 });
        x.restore();
        return { x: gx, y: gy - r * 1.4 * (G.sy ? sIz(G.sy, t) : 1) };
      }

      // ---- anı ışığı ----
      function sayfaAni(x, pi, A, t) {
        var al = sIz(A.a, t); if (al <= .01) return;
        var ax = sIz(A.x, t), ay = sIz(A.y, t) + Math.sin(t * 3) * 5, v = Math.hypot(sIz(A.x, t + .05) - ax, sIz(A.y, t + .05) - sIz(A.y, t)) / .05;
        if ((v > 60 || Math.random() < .08) && SAYFA.fx.length < 220) sayfaFx({ pi: pi, k: "kivilcim", x: ax, y: ay, vx: (Math.random() - .5) * 40, vy: (Math.random() - .5) * 40 - 10, t: 0, life: .6, r: 2.5, c: "255,214,120" });
        x.save(); x.globalAlpha = al; x.globalCompositeOperation = "lighter";
        var g = x.createRadialGradient(ax, ay, 0, ax, ay, 62); g.addColorStop(0, "rgba(255,230,160,.9)"); g.addColorStop(.35, "rgba(255,190,90,.45)"); g.addColorStop(1, "rgba(255,150,60,0)");
        x.fillStyle = g; x.fillRect(ax - 62, ay - 62, 124, 124);
        x.fillStyle = "#fff6d8"; x.beginPath(); x.arc(ax, ay, 12 + Math.sin(t * 6) * 1.5, 0, 7); x.fill();
        x.restore();
      }

      // ---- simge balonları (yazısız; HIKAYE_PLANI 10a) ----
      function sayfaSimgeIc(x, k, s, t, mor) {
        x.lineCap = "round"; x.lineJoin = "round";
        var ink = mor ? "#e2ccff" : "#3a2448";
        if (k === "soru") { x.strokeStyle = ink; x.lineWidth = s * .16; x.beginPath(); x.arc(0, -s * .18, s * .22, 1.05 * Math.PI, .45 * Math.PI); x.lineTo(0, s * .14); x.stroke(); x.fillStyle = ink; x.beginPath(); x.arc(0, s * .34, s * .08, 0, 7); x.fill(); }
        else if (k === "unlem") { x.strokeStyle = "#d8343e"; x.lineWidth = s * .18; x.beginPath(); x.moveTo(0, -s * .4); x.lineTo(0, s * .12); x.stroke(); x.fillStyle = "#d8343e"; x.beginPath(); x.arc(0, s * .34, s * .09, 0, 7); x.fill(); }
        else if (k === "kalp") { var p = 1 + Math.sin(t * 9) * .06; x.save(); x.scale(p, p); x.fillStyle = "#ff5c8a"; x.beginPath(); x.moveTo(0, s * .35); x.bezierCurveTo(-s * .55, -s * .05, -s * .3, -s * .5, 0, -s * .2); x.bezierCurveTo(s * .3, -s * .5, s * .55, -s * .05, 0, s * .35); x.fill(); x.restore(); }
        else if (k === "yildiz") { x.save(); x.rotate(t * 1.5); x.fillStyle = "#ffbf2e"; x.beginPath(); for (var i = 0; i < 10; i += 1) { var a = i * Math.PI / 5 - Math.PI / 2, rr = i % 2 ? s * .17 : s * .4; x.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); } x.closePath(); x.fill(); x.restore(); }
        else if (k === "nota") { var j = Math.sin(t * 8) * s * .05; x.fillStyle = ink; x.strokeStyle = ink; x.lineWidth = s * .09; x.beginPath(); x.ellipse(-s * .14, s * .22 + j, s * .14, s * .1, -.4, 0, 7); x.fill(); x.beginPath(); x.moveTo(-s * .02, s * .2 + j); x.lineTo(-s * .02, -s * .34 + j); x.quadraticCurveTo(s * .2, -s * .26 + j, s * .26, -s * .08 + j); x.stroke(); }
        else if (k === "ses") { x.strokeStyle = mor ? "#c9a6ff" : "#ff8a3c"; x.lineWidth = s * .09; for (var w = 0; w < 3; w += 1) { var ph = (t * 1.6 + w / 3) % 1; x.globalAlpha = 1 - ph * .6; x.beginPath(); x.arc(-s * .3, 0, s * (.15 + .45 * ((w / 3 + t * .9) % 1)), -.7, .7); x.stroke(); } x.globalAlpha = 1; x.fillStyle = mor ? "#c9a6ff" : "#ff8a3c"; x.beginPath(); x.arc(-s * .3, 0, s * .09, 0, 7); x.fill(); }
        else if (k === "el") { x.fillStyle = "#ffd36a"; x.save(); x.rotate(-.3); x.beginPath(); x.ellipse(0, s * .08, s * .2, s * .24, 0, 0, 7); x.fill(); for (var f = 0; f < 4; f += 1) { x.beginPath(); x.ellipse(-s * .15 + f * s * .1, -s * .18, s * .05, s * .14, 0, 0, 7); x.fill(); } x.restore(); }
      }
      function sayfaSimge(x, b, sp, t, s) {
        var lt = t - s.t, kap = s.t + s.d - t; if (lt < 0 || kap < 0 || !sp) return;
        var k = Math.min(1.12, sBack(lt / .24)) * (kap < .18 ? sEase(kap / .18) : 1), R = s.kucuk ? 30 : 40;
        var bx = sp.x + (s.kim === "gunes" ? 40 : s.kim === "bulut" ? -40 : 0), by = sp.y - R - 10 - Math.sin(lt * 4) * 3;
        x.save(); x.translate(bx, by); x.scale(k, k);
        x.fillStyle = s.mor ? "rgba(40,24,66,.95)" : "rgba(255,252,244,.98)"; x.strokeStyle = s.mor ? "#a77bd8" : (SAHNE_RENK[s.kim] || "#6a5a7a"); x.lineWidth = 4;
        x.beginPath(); x.arc(0, 0, R, .62 * Math.PI, .38 * Math.PI); x.lineTo((sp.x - bx) * .45, R + 14); x.closePath();
        x.shadowColor = "rgba(0,0,0,.3)"; x.shadowBlur = 10; x.shadowOffsetY = 3; x.fill(); x.shadowColor = "transparent"; x.stroke();
        sayfaSimgeIc(x, s.k, R * 1.25, t, s.mor);
        x.restore();
      }
      function sayfaSes(k) {
        if (!soundEnabled) return;
        try {
          if (k === "pop") tone(700 + Math.random() * 120, .05, "sine", .03);
          else if (k === "cak") { tone(1250, .04, "square", .028); tone(1650, .07, "triangle", .03); }
          else if (k === "puf") tone(180, .12, "sine", .03);
          else if (k === "yut") { tone(520, .08, "sine", .03); window.setTimeout(function () { tone(340, .12, "sine", .025); }, 70); }
          else if (k === "dalga") tone(440, .1, "triangle", .025);
          else if (k === "geri") tone(330, .1, "triangle", .015);
          else if (k === "kikir") [0, 90, 180].forEach(function (d, i) { window.setTimeout(function () { tone(300 + (i % 2) * 70, .05, "sine", .02); }, d); });
          else if (k === "ani") [0, 110, 220].forEach(function (d, i) { window.setTimeout(function () { tone([660, 880, 1100][i], .12, "sine", .03); }, d); });
        } catch (e) {}
      }
      function sayfaFx(p) { if (SAYFA.fx.length < 260) SAYFA.fx.push(p); }
      function sayfaOlay(pi, P, t) {
        (P.olay || []).forEach(function (o, i) {
          var id = SAYFA.faz + pi + "_" + i; if (SAYFA.olay[id] || t < o.t) return; SAYFA.olay[id] = 1;
          if (o.tur === "cak" || o.tur === "cakMini") {
            var n = o.tur === "cakMini" ? 8 : o.buyuk ? 28 : 16, cc = o.tur === "cakMini" ? "200,160,255" : null;
            for (var j = 0; j < n; j += 1) { var an = j / n * 7 + Math.random() * .3, sp = (o.tur === "cakMini" ? 70 : 150) + Math.random() * 160; sayfaFx({ pi: pi, k: "kivilcim", x: o.x, y: o.y, vx: Math.cos(an) * sp, vy: Math.sin(an) * sp - 40, t: 0, life: .5 + Math.random() * .4, r: 3 + Math.random() * 3, c: cc || ["255,214,110", "255,160,200", "140,210,255"][j % 3], yer: 1 }); }
            sayfaFx({ pi: pi, k: "halka", x: o.x, y: o.y, t: 0, life: .35, r: o.tur === "cakMini" ? 20 : 46, c: cc || "255,240,200" });
            sayfaSes("cak"); if (o.buyuk) { SAYFA.sars = .5; sayfaSes("ani"); }
          } else if (o.tur === "puf") { for (var q = 0; q < 6; q += 1) sayfaFx({ pi: pi, k: "toz", x: o.x + (Math.random() - .5) * 20, y: o.y, vx: (Math.random() - .5) * 60, vy: -20 - Math.random() * 30, t: 0, life: .7, r: 8 }); sayfaSes("puf"); }
          else if (o.tur === "yut") { sayfaFx({ pi: pi, k: "halka", x: o.x, y: o.y, t: 0, life: .3, r: 30, c: "200,160,255" }); sayfaSes("yut"); }
          else if (o.tur === "kikir") { for (var z = 0; z < 5; z += 1) sayfaFx({ pi: pi, k: "kivilcim", x: o.x + (Math.random() - .5) * 40, y: o.y - 20, vx: (Math.random() - .5) * 50, vy: -60 - Math.random() * 40, t: 0, life: .7, r: 2.5, c: "200,160,255" }); sayfaSes("kikir"); }
          else if (o.tur === "dalga") {
            for (var w = 0; w < o.n; w += 1) sayfaFx({ pi: pi, k: "dalga", x: o.x, y: o.y, hx: o.hx, hy: o.hy, t: -w * .16, life: o.geri ? .7 : .85, geri: o.geri, mor: o.mor, yutul: o.yutul });
            sayfaSes(o.geri ? "geri" : "dalga");
          }
        });
      }
      function sayfaFxCiz(x, pi, dt) {
        SAYFA.fx.forEach(function (p) {
          if (p.pi !== pi) return;
          var k = Math.max(0, p.t / p.life); if (p.t < 0) return;
          if (p.k === "kivilcim") { var px = p.x + p.vx * p.t, py = p.y + p.vy * p.t + (p.yer ? 220 * p.t * p.t : 0); x.fillStyle = "rgba(" + p.c + "," + (1 - k) + ")"; x.beginPath(); x.arc(px, py, p.r * (1 - k * .5), 0, 7); x.fill(); }
          else if (p.k === "halka") { x.strokeStyle = "rgba(" + p.c + "," + (1 - k) + ")"; x.lineWidth = 6 * (1 - k) + 1; x.beginPath(); x.arc(p.x, p.y, p.r * (.4 + k * 1.6), 0, 7); x.stroke(); }
          else if (p.k === "toz") { x.fillStyle = "rgba(190,180,200," + (.5 * (1 - k)) + ")"; x.beginPath(); x.arc(p.x + p.vx * p.t, p.y + p.vy * p.t, p.r * (1 + k), 0, 7); x.fill(); }
          else if (p.k === "duman") { var dr = p.r * (1 + k), dx = p.x + p.vx * p.t, dy2 = p.y + p.vy * p.t, dg = x.createRadialGradient(dx, dy2, 0, dx, dy2, dr); dg.addColorStop(0, "rgba(110,60,160," + (.35 * (1 - k)) + ")"); dg.addColorStop(1, "rgba(60,30,100,0)"); x.fillStyle = dg; x.fillRect(dx - dr, dy2 - dr, dr * 2, dr * 2); }
          else if (p.k === "dalga") {
            // ses halkası: kaynaktan hedefe doğru büyüyerek gider; yutulursa hedefte küçülüp kaybolur
            var u = sOut(k), cx = p.x + (p.hx - p.x) * u, cy = p.y + (p.hy - p.y) * u, rr = p.geri ? 70 - 40 * u : 24 + 60 * u;
            if (p.yutul && k > .6) rr *= Math.max(0, 1 - (k - .6) / .4) * 1.4;
            x.strokeStyle = p.mor ? "rgba(200,160,255," + (1 - k * .7) + ")" : "rgba(255,190,110," + (p.geri ? .7 * (1 - k) : 1 - k * .6) + ")";
            x.lineWidth = p.geri ? 3 : 5; x.beginPath(); x.arc(cx, cy, Math.max(1, rr), -.9, .9); x.stroke(); x.beginPath(); x.arc(cx, cy, Math.max(1, rr), Math.PI - .9, Math.PI + .9); x.stroke();
          }
        });
      }

      // ---- panel ----
      function sayfaPanelM(rect, P, S, ox, oy) {
        var sc = Math.min(Math.max(rect[2] / 1000, rect[3] / 600), rect[3] / 380) * P.kamera.z;
        return { a: S * sc, e: ox + S * (rect[0] + rect[2] / 2 - P.kamera.x * sc), f: oy + S * (rect[1] + rect[3] / 2 - P.kamera.y * sc), sc: sc };
      }
      function sayfaPanel(x, B, pi, t, dt, rect, S, ox, oy, durum, canli) {
        var P = B.p[pi], m = sayfaPanelM(rect, P, S, ox, oy), X0 = ox + rect[0] * S, Y0 = oy + rect[1] * S, RW = rect[2] * S, RH = rect[3] * S;
        x.save(); x.setTransform(1, 0, 0, 1, 0, 0);
        x.beginPath(); x.rect(X0, Y0, RW, RH); x.clip();
        if (durum === "muhur") {
          // açılmamış ödül paneli: anı burada dönecek
          var g = x.createLinearGradient(X0, Y0, X0, Y0 + RH); g.addColorStop(0, "#2a1d44"); g.addColorStop(1, "#140e22"); x.fillStyle = g; x.fillRect(X0, Y0, RW, RH);
          var cx = X0 + RW / 2, cy = Y0 + RH / 2, rr = Math.min(RW, RH) * .16, pu = .85 + .15 * Math.sin(performance.now() / 300);
          var og = x.createRadialGradient(cx, cy, 0, cx, cy, rr * 2.2 * pu); og.addColorStop(0, "rgba(255,214,120,.35)"); og.addColorStop(1, "rgba(255,214,120,0)"); x.fillStyle = og; x.fillRect(cx - rr * 3, cy - rr * 3, rr * 6, rr * 6);
          x.strokeStyle = "rgba(255,230,170,.7)"; x.setLineDash([rr * .25, rr * .18]); x.lineWidth = Math.max(2, rr * .08); x.beginPath(); x.arc(cx, cy, rr, 0, 7); x.stroke(); x.setLineDash([]);
          x.translate(cx, cy); sayfaSimgeIc(x, B.ani.ikon, rr * 1.1, performance.now() / 1000, true);
          x.restore(); return;
        }
        x.setTransform(m.a, 0, 0, m.a, m.e + (SAYFA.ox || 0), m.f + (SAYFA.oy || 0));
        if (canli) sayfaOlay(pi, P, t);
        sayfaDekor(x, B.dekor, t, P);
        var pos = {};
        var gArka = P.golge && (P.golge.karanlik || (P.golge.arka != null && t >= P.golge.arka));
        if (gArka) pos.golge = sayfaGolge(x, pi, P.golge, t);
        pos.bulut = sayfaKahraman(x, pi, "bulut", P.oyuncular.bulut, t, dt);
        pos.gunes = sayfaKahraman(x, pi, "gunes", P.oyuncular.gunes, t, dt);
        if (P.ani) sayfaAni(x, pi, P.ani, t);
        if (P.golge && !gArka) pos.golge = sayfaGolge(x, pi, P.golge, t);
        sayfaFxCiz(x, pi, dt);
        sayfaOnPlan(x, B.dekor, t);
        (P.simge || []).forEach(function (s) { sayfaSimge(x, null, s.kim === "kapi" ? { x: s.x, y: s.y } : pos[s.kim], t, s); if (canli && t >= s.t && !SAYFA.olay["s" + SAYFA.faz + pi + s.t]) { SAYFA.olay["s" + SAYFA.faz + pi + s.t] = 1; sayfaSes("pop"); } });
        if (durum === "acil") { x.setTransform(1, 0, 0, 1, 0, 0); x.fillStyle = "rgba(20,14,34," + (1 - SAYFA.acil) + ")"; x.fillRect(X0, Y0, RW, RH); }
        x.restore();
        return m;
      }
      // duran panel: bir kez ayrı tuvale çizilir, sonra kopyalanır (ölçek %5 adımlarla; kamera geçişinde birkaç kez yenilenir)
      var SAYFA_SAKLI = {};
      function sayfaSakli(x, B, no, i, lt, rect, S, ox, oy) {
        var Sq = Math.max(.05, Math.ceil(S * 20) / 20), key = [no, i, lt.toFixed(2), rect.join(","), Sq].join("|"), c = SAYFA_SAKLI[no + "_" + i];
        if (!c || c.key !== key) {
          var cv = (c && c.cv) || document.createElement("canvas"), w = Math.max(1, Math.ceil(rect[2] * Sq)), h = Math.max(1, Math.ceil(rect[3] * Sq));
          if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
          var cx = cv.getContext("2d"); cx.setTransform(1, 0, 0, 1, 0, 0); cx.clearRect(0, 0, w, h);
          var ox0 = SAYFA.ox, oy0 = SAYFA.oy; SAYFA.ox = 0; SAYFA.oy = 0;
          sayfaPanel(cx, B, i, lt, 0, rect, Sq, -rect[0] * Sq, -rect[1] * Sq, "", false);
          SAYFA.ox = ox0; SAYFA.oy = oy0;
          c = SAYFA_SAKLI[no + "_" + i] = { key: key, cv: cv };
        }
        x.setTransform(1, 0, 0, 1, 0, 0); x.drawImage(c.cv, ox + rect[0] * S, oy + rect[1] * S, rect[2] * S, rect[3] * S);
      }
      function sayfaCerceve(x, rect, S, ox, oy, aktif) {
        x.setTransform(1, 0, 0, 1, 0, 0);
        x.strokeStyle = "#231a2e"; x.lineWidth = Math.max(2, 7 * S); x.lineJoin = "round";
        x.strokeRect(ox + rect[0] * S, oy + rect[1] * S, rect[2] * S, rect[3] * S);
        if (!aktif) { x.fillStyle = "rgba(244,234,215,.18)"; x.fillRect(ox + rect[0] * S, oy + rect[1] * S, rect[2] * S, rect[3] * S); }
      }

      // ---- labirent (haritanın çizgileri labirent duvarına dönüşür) ----
      function sayfaLabirent(x, W, H, u, t, no) {
        var cols = 11, rows = 7, seed = no * 17, cell = [], walls = [];
        for (var i = 0; i < cols * rows; i += 1) cell.push(0);
        var st = [0], rnd = function () { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; };
        var vis = {}; vis[0] = 1; var path = [];
        while (st.length) {
          var c = st[st.length - 1], cx = c % cols, cy = Math.floor(c / cols), nb = [];
          [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(function (d) { var nx = cx + d[0], ny = cy + d[1]; if (nx >= 0 && ny >= 0 && nx < cols && ny < rows && !vis[ny * cols + nx]) nb.push(ny * cols + nx); });
          if (!nb.length) { st.pop(); continue; }
          var n = nb[Math.floor(rnd() * nb.length)]; vis[n] = 1; path.push([c, n]); st.push(n);
        }
        var open = {}; path.forEach(function (p) { open[Math.min(p[0], p[1]) + "_" + Math.max(p[0], p[1])] = 1; });
        for (var y = 0; y <= rows; y += 1) for (var X = 0; X < cols; X += 1) { if (y === 0 || y === rows || !open[((y - 1) * cols + X) + "_" + (y * cols + X)]) walls.push([X, y, X + 1, y]); }
        for (var X2 = 0; X2 <= cols; X2 += 1) for (var y2 = 0; y2 < rows; y2 += 1) { if (X2 === 0 || X2 === cols || !open[(y2 * cols + X2 - 1) + "_" + (y2 * cols + X2)]) walls.push([X2, y2, X2, y2 + 1]); }
        var cs = Math.min(W * .86 / cols, H * .7 / rows), ox = (W - cs * cols) / 2, oy = (H - cs * rows) / 2 + H * .04;
        x.setTransform(1, 0, 0, 1, 0, 0);
        var bg = x.createRadialGradient(W / 2, H / 2, 0, W / 2, H / 2, Math.max(W, H) * .7); bg.addColorStop(0, "#2a2040"); bg.addColorStop(1, "#110c1e"); x.fillStyle = bg; x.fillRect(0, 0, W, H);
        x.strokeStyle = "#c9a882"; x.lineWidth = Math.max(3, cs * .14); x.lineCap = "round";
        var nShow = Math.floor(walls.length * sEase(u));
        for (var w = 0; w < nShow; w += 1) { var q = walls[(w * 7) % walls.length]; x.beginPath(); x.moveTo(ox + q[0] * cs, oy + q[1] * cs); x.lineTo(ox + q[2] * cs, oy + q[3] * cs); x.stroke(); }
        if (u > .7) {
          var al = sEase((u - .7) / .3), hx = ox + (cols >> 1) * cs + cs / 2, hy = oy + (rows >> 1) * cs + cs / 2;
          x.globalAlpha = al; x.translate(hx, hy); sayfaSimgeIc(x, "kalp", cs * .8, t, false); x.setTransform(1, 0, 0, 1, 0, 0);
          x.fillStyle = "#4ab8ff"; x.beginPath(); x.arc(ox + cs / 2, oy + cs / 2, cs * .28, 0, 7); x.fill();
          x.fillStyle = "#ff9a3c"; x.beginPath(); x.arc(ox + cs * (cols - .5), oy + cs * (rows - .5), cs * .28, 0, 7); x.fill();
          x.globalAlpha = 1;
        }
        return { cs: cs };
      }

      // ---- akış ----
      // faz "on": P1 → P2 → haritaya yakınlaş → labirent (bölüm başlar). faz "son": sayfa → mühür açılır → P3 → bütün sayfa + anı kartı.
      // faz "tekrar": kitaptan yeniden izleme (P1 → P2 → P3, labirent yok).
      function sayfaZaman(B) {
        var p = B.p, T = { };
        if (SAYFA.faz === "on") { T.p1 = .25; T.g1 = T.p1 + p[0].sure; T.p2 = T.g1 + .45; T.z = T.p2 + p[1].sure; T.lab = T.z + 1; T.son = T.lab + .9; }
        else if (SAYFA.faz === "son") { T.ac = .45; T.g = T.ac + .7; T.p3 = T.g + .75; T.cik = T.p3 + p[2].sure; T.son = T.cik + 1; }
        else { T.p1 = .35; T.g1 = T.p1 + p[0].sure; T.p2 = T.g1 + .5; T.g2 = T.p2 + p[1].sure; T.p3 = T.g2 + .7; T.cik = T.p3 + p[2].sure; T.son = T.cik + 1; }
        return T;
      }
      function sayfaCiz(c, t, dt) {
        var B = SAYFA_BETIK[SAYFA.no], x = c.getContext("2d"), W = c.width, H = c.height, D = sayfaDuzen(W, H), T = sayfaZaman(B), R = D.r;
        var tam = [0, 0, D.PW, D.PH + 110], foc = function (i) { return sayfaGenis(R[i], 26); }, view, lt = [0, 0, 0], durum = ["", "", "muhur"], aktif = -1, mazeU = -1;
        var mv = sinemaReduced ? function (u) { return u < .5 ? 0 : 1; } : sEase;
        SAYFA.sars = Math.max(0, (SAYFA.sars || 0) - dt * 1.8); var sh = sinemaReduced ? 0 : SAYFA.sars * SAYFA.sars * 14 * Math.min(W, H) / 900;
        SAYFA.ox = (Math.random() - .5) * sh; SAYFA.oy = (Math.random() - .5) * sh;
        if (SAYFA.faz === "on") {
          lt = [t - T.p1, t - T.p2, 0];
          if (t < T.g1) { view = foc(0); aktif = 0; }
          else if (t < T.p2) { view = sayfaKarisik(foc(0), foc(1), mv((t - T.g1) / (T.p2 - T.g1))); aktif = 1; }
          else if (t < T.z) { view = foc(1); aktif = 1; }
          else {
            aktif = 1; lt[1] = B.p[1].sure;
            var hp = SAYFA.haritaPage || [R[1][0] + R[1][2] * .4, R[1][1] + R[1][3] * .6, 60];
            var hedef = [hp[0] - hp[2] * 1.6, hp[1] - hp[2], hp[2] * 3.2, hp[2] * 2];
            view = sayfaKarisik(foc(1), hedef, sIn((t - T.z) / (T.lab - T.z)) * .97);
            if (t > T.lab - .45) mazeU = (t - (T.lab - .45)) / 1.4;
          }
        } else if (SAYFA.faz === "son") {
          lt = [B.p[0].sure, B.p[1].sure, t - T.p3]; durum[2] = t < T.ac ? "muhur" : t < T.g ? "acil" : "";
          SAYFA.acil = sKis((t - T.ac) / (T.g - T.ac));
          if (t >= T.ac && !SAYFA.olay.muhur) { SAYFA.olay.muhur = 1; sayfaSes("ani"); for (var j = 0; j < 30; j += 1) { var r2 = R[2], an = Math.random() * 7; SAYFA.muhurFx = SAYFA.muhurFx || []; SAYFA.muhurFx.push({ x: r2[0] + r2[2] / 2, y: r2[1] + r2[3] / 2, vx: Math.cos(an) * (120 + Math.random() * 260), vy: Math.sin(an) * (80 + Math.random() * 160), t: 0 }); } }
          if (t < T.g) view = tam; else if (t < T.p3) view = sayfaKarisik(tam, foc(2), mv((t - T.g) / (T.p3 - T.g))); else if (t < T.cik) view = foc(2); else view = sayfaKarisik(foc(2), tam, mv((t - T.cik) / (T.son - T.cik)));
          aktif = t >= T.g ? 2 : -1; if (t < T.g) lt[2] = 0;
          if (t < .45) mazeU = 1 + (1 - t / .45) * 0 - 0, SAYFA.mazeOut = 1 - t / .45; else SAYFA.mazeOut = 0;
        } else {
          lt = [t - T.p1, t - T.p2, t - T.p3]; durum[2] = "";
          if (t < T.g1) { view = foc(0); aktif = 0; } else if (t < T.p2) { view = sayfaKarisik(foc(0), foc(1), mv((t - T.g1) / (T.p2 - T.g1))); aktif = 1; }
          else if (t < T.g2) { view = foc(1); aktif = 1; } else if (t < T.p3) { view = sayfaKarisik(foc(1), foc(2), mv((t - T.g2) / (T.p3 - T.g2))); aktif = 2; }
          else if (t < T.cik) { view = foc(2); aktif = 2; } else { view = sayfaKarisik(foc(2), tam, mv((t - T.cik) / (T.son - T.cik))); aktif = 2; }
        }
        var S = Math.min(W / view[2], H / view[3]), ox = W / 2 - (view[0] + view[2] / 2) * S, oy = H / 2 - (view[1] + view[3] / 2) * S;
        // kâğıt sayfa
        x.setTransform(1, 0, 0, 1, 0, 0); x.fillStyle = "#1a1424"; x.fillRect(0, 0, W, H);
        x.fillStyle = "#f4ead7"; x.fillRect(ox, oy, D.PW * S, D.PH * S);
        x.fillStyle = "rgba(160,120,80,.06)"; for (var d = 0; d < 40; d += 1) x.fillRect(ox + sayfaHash(d) * D.PW * S, oy + sayfaHash(d + 40) * D.PH * S, 3 * S, 3 * S);
        // başlık + ilerleme (Storyteller gibi bölüm/sayfa)
        x.fillStyle = "#3a2a46"; x.font = "700 " + (30 * S) + "px Georgia,serif"; x.textBaseline = "middle"; x.textAlign = "left";
        x.fillText(sCev(SAYFA_DUNYA.ad), ox + R[0][0] * S, oy + 46 * S);
        for (var pp = 0; pp < SAYFA_DUNYA.sayfa; pp += 1) {
          var dolu = SAYFA.gor[pp + 1] || (pp + 1 === SAYFA.no && SAYFA.faz !== "on" && (SAYFA.faz === "tekrar" || t > T.cik)), px = ox + (D.PW - 40 - (SAYFA_DUNYA.sayfa - pp) * 34) * S, py = oy + 46 * S;
          x.fillStyle = dolu ? "#ffb43c" : pp + 1 === SAYFA.no ? "#cdb8e8" : "#d9ccb8"; x.beginPath(); x.arc(px, py, (pp + 1 === SAYFA.no ? 11 : 8) * S, 0, 7); x.fill();
        }
        // paneller
        var ms = [];
        for (var i = 0; i < 3; i += 1) {
          var st = durum[i]; if (i === 2 && SAYFA.faz === "on") st = "muhur";
          var lti = Math.max(0, Math.min(B.p[i].sure, lt[i]));
          if (i === aktif || st) ms[i] = sayfaPanel(x, B, i, lti, i === aktif ? dt : 0, R[i], S, ox, oy, st, i === aktif);
          else sayfaSakli(x, B, SAYFA.no, i, lti, R[i], S, ox, oy);
          sayfaCerceve(x, R[i], S, ox, oy, i === aktif || aktif < 0);
        }
        // haritanın sayfa konumu (yakınlaşma hedefi): P2 sonunda mavinin haritası
        if (SAYFA.faz === "on" && SAYFA.haritaYer && aktif === 1 && t < T.z) {
          var P2 = B.p[1], m2 = sayfaPanelM(R[1], P2, 1, 0, 0);
          SAYFA.haritaPage = [m2.e + SAYFA.haritaYer.x * m2.a, m2.f + SAYFA.haritaYer.y * m2.a, 48 * m2.a];
        }
        if (SAYFA.muhurFx) { x.setTransform(1, 0, 0, 1, 0, 0); SAYFA.muhurFx = SAYFA.muhurFx.filter(function (p) { p.t += dt; return p.t < .9; }); SAYFA.muhurFx.forEach(function (p) { x.fillStyle = "rgba(255,214,120," + (1 - p.t / .9) + ")"; x.beginPath(); x.arc(ox + (p.x + p.vx * p.t) * S, oy + (p.y + p.vy * p.t + 200 * p.t * p.t) * S, 4 * S + 1, 0, 7); x.fill(); }); }
        SAYFA.fx = SAYFA.fx.filter(function (p) { p.t += dt; return p.t < p.life; });
        // labirente geçiş / labirentten dönüş
        if (mazeU >= 0 && SAYFA.faz === "on") { x.save(); x.globalAlpha = sKis(mazeU * 2.2); sayfaLabirent(x, W, H, sKis(mazeU), t, SAYFA.no); x.restore(); }
        if (SAYFA.faz === "son" && SAYFA.mazeOut > 0) { x.save(); x.globalAlpha = SAYFA.mazeOut; sayfaLabirent(x, W, H, 1, t, SAYFA.no); x.restore(); }
        // giriş kararması
        if (SAYFA.faz !== "son" && t < .25) { x.setTransform(1, 0, 0, 1, 0, 0); x.fillStyle = "rgba(0,0,0," + (1 - t / .25) + ")"; x.fillRect(0, 0, W, H); }
        return T;
      }

      // ---- Hikâye Kitabı ekranı: dünyanın 10 sayfası + Anı Albümü ----
      function sayfaKitapCiz(c) {
        var x = c.getContext("2d"), W = c.width, H = c.height, t = performance.now() / 1000, por = W / H < 1;
        x.setTransform(1, 0, 0, 1, 0, 0); x.fillStyle = "#1a1424"; x.fillRect(0, 0, W, H);
        var bw = Math.min(W * .94, H * (por ? .55 : 1.6)), bh = bw / (por ? .55 : 1.6), bx = (W - bw) / 2, by = (H - bh) / 2, u = bw / 1600;
        x.fillStyle = "#f4ead7"; x.fillRect(bx, by, bw, bh);
        x.fillStyle = "#3a2a46"; x.font = "700 " + (por ? 64 : 40) * u + "px Georgia,serif"; x.textAlign = "center"; x.textBaseline = "middle";
        x.fillText(sCev("Hikâye Kitabı"), bx + bw / 2, by + (por ? 110 : 60) * u);
        x.font = "600 " + (por ? 44 : 28) * u + "px Georgia,serif"; x.fillText(sCev(SAYFA_DUNYA.ad), bx + bw / 2, by + (por ? 190 : 110) * u);
        var cols = por ? 2 : 5, rows = por ? 5 : 2, gw = bw * .84, cw = gw / cols, ch = por ? cw * .6 : cw * .72, gx = bx + (bw - gw) / 2, gy = by + (por ? 250 : 150) * u;
        SAYFA.kitapHit = [];
        for (var i = 0; i < SAYFA_DUNYA.sayfa; i += 1) {
          var X = gx + (i % cols) * cw + cw * .06, Y = gy + Math.floor(i / cols) * (ch + 16 * u), w = cw * .88, h = ch, no = i + 1, var_ = SAYFA_BETIK[no], gor = SAYFA.gor[no];
          x.fillStyle = gor ? "#fffaf0" : "#e4d8c4"; x.fillRect(X, Y, w, h); x.strokeStyle = "#231a2e"; x.lineWidth = Math.max(2, 4 * u); x.strokeRect(X, Y, w, h);
          if (gor && var_) {
            // küçük sayfa: üç panelin son kareleri
            var mini = sayfaDuzen(1600, 1000), s2 = Math.min(w / mini.PW, h / mini.PH), o2x = X + (w - mini.PW * s2) / 2, o2y = Y + (h - mini.PH * s2) / 2;
            for (var k = 0; k < 3; k += 1) { sayfaSakli(x, var_, no, k, var_.p[k].sure, mini.r[k], s2, o2x, o2y); sayfaCerceve(x, mini.r[k], s2, o2x, o2y, true); }
          } else {
            x.fillStyle = "rgba(58,42,70,.35)"; x.font = "700 " + 36 * u + "px Georgia,serif"; x.fillText(String(no), X + w / 2, Y + h / 2);
          }
          SAYFA.kitapHit.push([X, Y, w, h, no]);
        }
        // anı albümü
        var ay = gy + rows * (ch + 16 * u) + (por ? 40 : 24) * u;
        x.fillStyle = "#3a2a46"; x.font = "600 " + (por ? 40 : 26) * u + "px Georgia,serif"; x.fillText(sCev("Anı Albümü"), bx + bw / 2, ay);
        for (var j = 0; j < SAYFA_DUNYA.sayfa; j += 1) {
          var ax = bx + bw / 2 + (j - 4.5) * (por ? 130 : 90) * u, cy2 = ay + (por ? 90 : 62) * u, rr = (por ? 46 : 30) * u, b2 = SAYFA_BETIK[j + 1];
          x.fillStyle = SAYFA.gor[j + 1] ? "#2a1d44" : "#d9ccb8"; x.beginPath(); x.arc(ax, cy2, rr, 0, 7); x.fill();
          if (SAYFA.gor[j + 1] && b2) { x.save(); x.translate(ax, cy2); sayfaSimgeIc(x, b2.ani.ikon, rr * 1.2, t, true); x.restore(); }
        }
      }

      // ---- oynatıcı ----
      function sayfaKur() {
        if ($("ovSayfa")) return;
        var st = document.createElement("style");
        st.textContent = "#ovSayfa{position:fixed;inset:0;z-index:81;background:#1a1424}#ovSayfa[hidden]{display:none}#ovSayfa canvas{width:100%;height:100%;display:block;touch-action:manipulation;cursor:pointer}" +
          "#ovSayfa .sayfa-ust{position:absolute;top:max(10px,env(safe-area-inset-top));right:max(10px,env(safe-area-inset-right));display:flex;gap:8px}" +
          "#ovSayfa .sayfa-alt{position:absolute;bottom:max(16px,env(safe-area-inset-bottom));left:0;right:0;display:flex;gap:10px;justify-content:center;flex-wrap:wrap;padding:0 10px}" +
          "#ovSayfa .btn{min-height:44px;background:rgba(20,16,32,.82);color:#fff3e0;border:1px solid rgba(255,220,170,.4);border-radius:999px;padding:8px 18px;font:600 15px system-ui,sans-serif;cursor:pointer}" +
          "#ovSayfa .btn:focus-visible{outline:3px solid #ffd36a;outline-offset:2px}" +
          "#ovSayfa .sayfa-kart{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%) scale(.6);opacity:0;transition:transform .45s cubic-bezier(.3,1.6,.5,1),opacity .3s;background:#2a1d44;color:#fff3e0;border:3px solid #ffd36a;border-radius:22px;padding:18px 34px;font:700 clamp(20px,5.5vw,30px) Georgia,serif;text-align:center;white-space:nowrap;box-shadow:0 10px 40px rgba(0,0,0,.5);pointer-events:none}" +
          "#ovSayfa .sayfa-kart.on{transform:translate(-50%,-50%) scale(1);opacity:1}#ovSayfa .sayfa-kart small{display:block;font:600 16px system-ui,sans-serif;color:#ffd36a;margin-bottom:4px}";
        document.head.appendChild(st);
        var ov = document.createElement("div");
        ov.id = "ovSayfa"; ov.hidden = true; ov.setAttribute("role", "dialog"); ov.setAttribute("aria-modal", "true"); ov.setAttribute("aria-label", "Hikâye sayfası");
        ov.innerHTML = '<canvas id="sayfaCanvas" aria-hidden="true"></canvas><p id="sayfaSr" aria-live="polite" style="position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)"></p>' +
          '<div class="sayfa-ust"><button id="sayfaAtla" class="btn" type="button">Atla ⏭</button></div>' +
          '<div class="sayfa-kart" id="sayfaKart"><small id="sayfaKartUst"></small><span id="sayfaKartAd"></span></div>' +
          '<div class="sayfa-alt" id="sayfaAlt"></div>';
        document.body.appendChild(ov);
        $("sayfaAtla").addEventListener("click", sayfaAtla);
        // dokunuş: o an oynayan paneli bitirir (sonraki panele geçer) — kısa ve kontrol oyuncuda
        $("sayfaCanvas").addEventListener("click", function (e) {
          if (SAYFA.kitapOn) {
            var r = e.target.getBoundingClientRect(), k = e.target.width / r.width, px = (e.clientX - r.left) * k, py = (e.clientY - r.top) * k;
            (SAYFA.kitapHit || []).forEach(function (h) { if (SAYFA.gor[h[4]] && px > h[0] && px < h[0] + h[2] && py > h[1] && py < h[1] + h[3]) sayfaBasla(h[4], "tekrar"); });
            return;
          }
          var T = SAYFA.T; if (!T) return;
          var t = SAYFA.t, sinir = [T.g1, T.z, T.g2, T.cik, T.lab, T.son].filter(function (v) { return v && v > t + .05; }).sort(function (a, b) { return a - b; })[0];
          if (sinir) SAYFA.t0 -= (sinir - t) * 1000;
        });
        document.addEventListener("keydown", function (e) { if (!$("ovSayfa").hidden && e.key === "Escape") { e.preventDefault(); e.stopPropagation(); sayfaKapat(); } }, true);
      }
      function sayfaDugmeler(list) {
        var alt = $("sayfaAlt"); alt.innerHTML = "";
        list.forEach(function (d) { var b = document.createElement("button"); b.className = "btn"; b.type = "button"; b.textContent = sCev(d[0]); b.addEventListener("click", d[1]); alt.appendChild(b); });
        if (alt.firstChild) try { alt.lastChild.focus({ preventScroll: true }); } catch (e) {}
      }
      function sayfaBasla(no, faz) {
        if (!SAYFA_BETIK[no]) return;
        sayfaKur();
        SAYFA.no = no; SAYFA.faz = faz || "on"; SAYFA.a = {}; SAYFA.fx = []; SAYFA.olay = {}; SAYFA.muhurFx = []; SAYFA.bitti = false; SAYFA.kitapOn = false;
        SAYFA.haritaPage = null; SAYFA.haritaYer = null; SAYFA.last = 0; SAYFA.t0 = performance.now(); SAYFA.on = true;
        $("ovSayfa").hidden = false; $("sayfaAtla").hidden = false; $("sayfaKart").classList.remove("on"); sayfaDugmeler([]);
        $("sayfaSr").textContent = sCev("Hikâye sayfası") + " " + no + ": " + sCev(SAYFA_BETIK[no].ani.ad);
        if (!SAYFA.raf) SAYFA.raf = window.requestAnimationFrame(sayfaDongu);
      }
      function sayfaDongu(now) {
        SAYFA.raf = 0;
        if (!SAYFA.on || $("ovSayfa").hidden) return;
        var c = $("sayfaCanvas"), dpr = Math.min(2, window.devicePixelRatio || 1);
        var w = Math.round(c.clientWidth * dpr), h = Math.round(c.clientHeight * dpr), k = Math.min(1, 2400 / Math.max(w, 1));
        w = Math.round(w * k); h = Math.round(h * k);
        if (w > 0 && (c.width !== w || c.height !== h)) { c.width = w; c.height = h; }
        var dt = SAYFA.last ? Math.min(.05, (now - SAYFA.last) / 1000) : .016; SAYFA.last = now;
        if (SAYFA.kitapOn) { try { sayfaKitapCiz(c); } catch (e) { if (window.console) console.warn("kitap", e); } SAYFA.raf = window.requestAnimationFrame(sayfaDongu); return; }
        var T = sayfaZaman(SAYFA_BETIK[SAYFA.no]), t = Math.min(T.son, (now - SAYFA.t0) / 1000); SAYFA.t = t; SAYFA.T = T;
        try { sayfaCiz(c, t, dt); } catch (e) { if (window.console) console.warn("sayfa", e); }
        if (t >= T.son && !SAYFA.bitti) sayfaBitti();
        SAYFA.raf = window.requestAnimationFrame(sayfaDongu);
      }
      function sayfaBitti() {
        SAYFA.bitti = true; $("sayfaAtla").hidden = true;
        var no = SAYFA.no, B = SAYFA_BETIK[no];
        if (SAYFA.faz === "on") {
          // prototip: burada gerçek bölüm oynanır; düğme bölüm bitişini taklit eder
          sayfaDugmeler([["Bölümü bitir (prototip) ✓", function () { sayfaBasla(no, "son"); }]]);
        } else {
          var yeni = !SAYFA.gor[no]; SAYFA.gor[no] = 1;
          if (SAYFA.faz === "son") {
            $("sayfaKartUst").textContent = sCev("Anı") + " " + no + " / 200"; $("sayfaKartAd").textContent = sCev(B.ani.ad);
            $("sayfaKart").classList.add("on"); if (yeni) sayfaSes("ani");
            window.setTimeout(function () { $("sayfaKart").classList.remove("on"); }, 2200);
          }
          var d = [["Kitap 📖", sayfaKitap]];
          if (SAYFA_BETIK[no + 1]) d.push(["Sonraki ▶", function () { sayfaBasla(no + 1, "on"); }]); else d.push(["Kapat", sayfaKapat]);
          sayfaDugmeler(d);
        }
      }
      function sayfaAtla() {
        // ⏭: bölüm öncesinde labirente, ödülde sayfanın sonuna gider
        var T = SAYFA.T; if (!T) return;
        SAYFA.t0 = performance.now() - T.son * 1000;
      }
      function sayfaKitap() {
        sayfaKur(); SAYFA.kitapOn = true; SAYFA.on = true; $("ovSayfa").hidden = false; $("sayfaAtla").hidden = true; $("sayfaKart").classList.remove("on");
        sayfaDugmeler([["Kapat", sayfaKapat]]);
        if (!SAYFA.raf) SAYFA.raf = window.requestAnimationFrame(sayfaDongu);
      }
      // zamanda git (test ve "yeniden"): geri sarınca olaylar yeniden tetiklenir, bitiş düğmeleri kalkar
      function sayfaGit(t) {
        if (SAYFA.kitapOn) return;
        if (t < (SAYFA.t || 0)) { SAYFA.olay = {}; SAYFA.fx = []; SAYFA.muhurFx = []; }
        if (SAYFA.bitti && SAYFA.T && t < SAYFA.T.son) { SAYFA.bitti = false; $("sayfaAtla").hidden = false; $("sayfaKart").classList.remove("on"); sayfaDugmeler([]); }
        SAYFA.t0 = performance.now() - t * 1000;
      }
      function sayfaKapat() { SAYFA.on = false; SAYFA.kitapOn = false; if ($("ovSayfa")) $("ovSayfa").hidden = true; }
      (function sayfaInit() {
        var q = /[?&]prototip=(sayfa[0-9]+|kitap)/.exec(location.search);
        if (q) window.setTimeout(function () { if (q[1] === "kitap") { SAYFA.gor = { 1: 1, 2: 1 }; sayfaKitap(); } else sayfaBasla(+q[1].slice(5), "on"); }, 400);
        window.setTimeout(function () {
          if (window.__kl) window.__kl.sayfa = { basla: sayfaBasla, kapat: sayfaKapat, kitap: sayfaKitap, betik: SAYFA_BETIK, git: sayfaGit, olc: function (t, n) { var c = $("sayfaCanvas"), s = performance.now(); for (var i = 0; i < n; i += 1) sayfaCiz(c, t, .016); return (performance.now() - s) / n; }, durum: function () { return { on: SAYFA.on, no: SAYFA.no, faz: SAYFA.faz, t: SAYFA.t, bitti: SAYFA.bitti, kitap: SAYFA.kitapOn, gor: Object.keys(SAYFA.gor), T: SAYFA.T }; } };
        }, 0);
      })();
