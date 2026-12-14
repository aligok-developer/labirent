
      // ---------- L18.2 Sahne yönetmeni (prototip: açılış sahnesi) ----------
      // Kurallar: plan/HIKAYE_PLANI.md Bölüm 6. Her sahne bir zaman çizelgesidir (SAHNE_BETIK): oyuncuların konumu,
      // pozu, yüz ifadesi ve bakışı; kamera (konum, yakınlık, sarsıntı); ışık (soğukluk, karanlık); konuşmalar ve olaylar.
      // Tam ekran sinematik oynar; karakterler oyundaki çizimle (hdDrawHero) çizilir. Prototip: ?prototip=acilis
      var SAHNE = { on: false, raf: 0, t0: 0, last: 0, key: "", a: {}, fx: [], orb: [], typed: {}, force: {}, bitti: false, sars: 0 };
      var SAHNE_VW = 1600, SAHNE_VH = 900, SAHNE_YER = 770, SAHNE_BOY = 300;
      function sKis(u) { return Math.max(0, Math.min(1, u)); }
      function sEase(u) { u = sKis(u); return u * u * (3 - 2 * u); }
      function sOut(u) { u = sKis(u); return 1 - Math.pow(1 - u, 3); }
      function sIn(u) { u = sKis(u); return u * u * u; }
      function sBack(u) { u = sKis(u); var c = 1.70158; return 1 + (c + 1) * Math.pow(u - 1, 3) + c * Math.pow(u - 1, 2); }
      var SAHNE_EASE = { e: sEase, o: sOut, i: sIn, b: sBack, l: function (u) { return sKis(u); } };
      // sayı izi: [[zaman, değer, yumuşatma?], ...] (yumuşatma: e/o/i/b/l, varsayılan e)
      function sIz(kf, t) {
        if (!kf || !kf.length) return 0;
        if (t <= kf[0][0]) return kf[0][1];
        for (var i = 1; i < kf.length; i += 1) {
          if (t < kf[i][0]) { var a = kf[i - 1], b = kf[i]; return a[1] + (b[1] - a[1]) * (SAHNE_EASE[b[2] || "e"])((t - a[0]) / (b[0] - a[0])); }
        }
        return kf[kf.length - 1][1];
      }
      // adım izi: o ana kadarki son değer ve başlangıç zamanı
      function sAdim(kf, t) {
        var v = null, t0 = 0;
        if (kf) for (var i = 0; i < kf.length && kf[i][0] <= t; i += 1) { v = kf[i][1]; t0 = kf[i][0]; }
        return { v: v, t0: t0, lt: t - t0 };
      }
      function sCev(s) { return window.DIL && window.DIL.cev ? window.DIL.cev(s) : s; }

      // ---- pozlar: yerel zamana (lt) göre gövde dönüşümü + kol açıları (Bölüm 6a ilkeleri) ----
      // kolL artı = sol kol dışa/yukarı, kolR eksi = sağ kol dışa/yukarı; kolların içe dönmesi ters işaret
      var SAHNE_POZ = {
        bekle: function () { return {}; },
        sevin: function (lt) {
          if (lt < .16) { var c = sOut(lt / .16); return { sx: 1 + .14 * c, sy: 1 - .16 * c, kolL: .3, kolR: -.3 }; }               // hazırlık: çömel
          if (lt < .62) { var u = (lt - .16) / .46; return { dy: -Math.sin(u * Math.PI) * 74, sx: .92, sy: 1.1, kolL: 2.6, kolR: -2.6 }; } // zıpla, uza
          if (lt < .8) { var l = 1 - (lt - .62) / .18; return { sx: 1 + .12 * l, sy: 1 - .14 * l, kolL: 2.3, kolR: -2.3 }; }             // iniş: ezil
          var d = sEase((lt - .8) / .5); return { kolL: 2.3 - 2.15 * d, kolR: -2.3 + 2.15 * d };                                              // kollar iner
        },
        hop: function (lt) {
          var u = sKis(lt / .42); return { dy: -Math.sin(u * Math.PI) * 30, sy: 1 + .05 * Math.sin(u * Math.PI), kolL: .5 * (1 - u), kolR: -.5 * (1 - u) };
        },
        harita: function (lt) { var u = sOut(lt / .45); return { kolL: .1 - .95 * u, kolR: -.1 + .95 * u, harita: u }; },
        katla: function (lt) { var u = sEase(lt / .5); return { kolL: -.85 + .9 * u, kolR: .85 - .9 * u, harita: 1 - u }; },
        sasir: function (lt) {
          var u = sKis(lt / .14), back = lt < .5 ? Math.sin(Math.min(1, lt / .3) * Math.PI / 2) : 1;
          return { dx: -14 * back, dy: -Math.sin(u * Math.PI) * 26, sx: lt < .14 ? .9 : 1, sy: lt < .14 ? 1.12 : 1, kolL: .8 * back, kolR: -.8 * back };
        },
        irkil: function (lt) { var k = Math.max(0, 1 - lt / .9); return { rot: Math.sin(lt * 46) * .035 * k, sx: 1 - .04 * k, sy: 1 - .03 * k, kolL: -.35 * k, kolR: .35 * k }; },
        comel: function (lt) { var u = sOut(lt / .22); return { sx: 1 + .12 * u, sy: 1 - .15 * u, rot: .14 * u, kolL: .6 * u, kolR: .6 * u }; },
        uzan: function (lt) { var u = sOut(lt / .25); return { rot: .1 * u, dx: 10 * u, kolL: .25, kolR: -1.45 * u - .1 }; },
        of: function (lt) {
          var u = Math.sin(Math.min(1, lt / 1.1) * Math.PI);
          return { sy: 1 - .07 * u, sx: 1 + .03 * u, dy: 6 * u, kolL: .04, kolR: -.04 };
        },
        konus: function (lt) { return { dy: -Math.abs(Math.sin(lt * 8)) * 4, kolR: -.35 - .25 * Math.sin(lt * 5), kolL: .15 }; },
        karar: function (lt) { var u = sBack(lt / .35); return { sy: 1 + .04 * u, kolR: -2.4 * u, kolL: .2 }; }        // yumruk havaya
      };

      // ---- betik: açılış sahnesi (hikâyenin ilk karesi; HIKAYE_PLANI Bölüm 7) ----
      var SAHNE_BETIK = {
        acilis: {
          sure: 37,
          baslik: [[1.2, 5.2, "GÖLGE KAPISI", "buyuk"], [33.4, 36.6, "1. Bölüm", "kucuk"]],
          kamera: {
            x: [[0, 800], [6, 800], [12, 800], [17, 860], [19.5, 1010, "o"], [22.2, 1060], [23, 960, "o"], [25, 820], [27.6, 900], [28.6, 820], [31, 820], [36, 980]],
            y: [[0, 230], [6.2, 590], [12, 610], [17, 600], [22, 560], [25, 610], [31, 610], [36, 520]],
            z: [[0, 1.2], [6.2, 1.02], [12.2, 1.26], [16.4, 1.26], [18.6, 1.04], [22.2, 1.0], [24.6, 1.22], [30.6, 1.26], [36, .86]]
          },
          soguk: [[0, 0], [16.4, 0], [19, .65], [24, .8], [30, .55], [36, .45]],
          karanlik: [[0, 0], [19.8, 0], [22, .5], [23, .38], [36, .3]],
          fener: { sonmeBas: 20.1, ara: .13 },
          ruzgar: [[0, 0], [16.3, 0], [17, 1, "o"], [19.5, .7], [22.5, 1.2], [24, .1], [37, .05]],
          girdap: { bas: 19.8, son: 22.2, x: 1290, y: 470 },
          oyuncular: {
            gunes: {
              x: [[0, 950], [26.85, 950], [28.3, 1980, "i"]],
              poz: [[0, "bekle"], [5.25, "sevin"], [7.6, "konus"], [8.1, "bekle"], [11, "konus"], [13.5, "bekle"], [15.75, "sevin"], [17.9, "bekle"], [18.35, "sasir"], [19.5, "irkil"], [21.2, "irkil"], [24.4, "bekle"], [25.1, "karar"], [26.55, "comel"], [26.85, "bekle"]],
              ifade: [[0, "mutlu"], [5.25, "sevinc"], [6.4, "mutlu"], [11, "saskin"], [11.9, "mutlu"], [15.75, "sevinc"], [17, "mutlu"], [18.1, "saskin"], [24.3, "uzgun"], [25, "kararli"]],
              bak: [[0, -.6], [5.25, 0], [8.2, -1], [11, -.8], [17.9, 1], [24.2, -1], [25.1, 0]]
            },
            bulut: {
              x: [[0, 650], [27.3, 650], [27.6, 664], [30.9, 664], [31.1, 640], [32.9, 1980, "i"]],
              poz: [[0, "bekle"], [8.2, "harita"], [11, "harita"], [13.8, "harita"], [16.2, "bekle"], [18.45, "sasir"], [19.6, "irkil"], [21.3, "irkil"], [24.4, "bekle"], [27.2, "uzan"], [28.9, "bekle"], [29.25, "of"], [30.45, "katla"], [31, "comel"], [31.2, "bekle"]],
              ifade: [[0, "mutlu"], [13.8, "utangac"], [15.9, "sevinc"], [17, "mutlu"], [18.2, "saskin"], [24.3, "uzgun"], [27.2, "saskin"], [28.9, "uzgun"], [30.15, "mutlu"]],
              bak: [[0, .6], [5.4, .9], [8.2, 0], [9.6, .7], [13.8, .4], [17.75, 1], [24.2, 1], [27.2, 1], [29.2, .2], [30.2, 1]]
            },
            golge: {
              x: [[0, 1800], [17.1, 1800], [19.5, 1290, "o"], [22.3, 1290], [23.8, 1900, "i"], [31.6, 210], [36, 210]],
              y: [[0, 610], [17.1, 610], [19.5, 590], [19.8, 600], [21.6, 520, "o"], [22.3, 560], [23.8, 470], [31.6, 655], [36, 655]],
              r: [[0, 84], [19.6, 84], [21.4, 112, "o"], [22.3, 84], [23.8, 70], [31.6, 36], [36, 36]],
              a: [[0, 0], [17.1, 0], [18.3, 1], [23.6, 1], [23.8, 0], [31.6, 0], [32.4, .9], [35.2, .9], [36.2, 0]],
              mod: [[0, "peek"], [19.5, "sit"], [22.25, "flee"], [31.6, "peek"]],
              mood: [[0, 0]]
            }
          },
          soz: [
            { t: 5.45, kim: "gunes", tr: "Bak! Bu gece gökyüzündeki bütün anı korları alev gibi yanıyor!", d: 2.5 },
            { t: 8.4, kim: "bulut", tr: "Hepsini işaretledim. Bir tek şu sağ köşe… tamamen karanlık.", d: 2.4 },
            { t: 11.05, kim: "gunes", tr: "İlk tökezleyip kahkahaya boğulduğumuz gecenin kıvılcımı da orada mı?", d: 2.6 },
            { t: 13.9, kim: "bulut", tr: "En tepeye koydum. O gece hiç sönmesin diye.", d: 2.0 },
            { t: 20.3, kim: "golge", tr: "…soğuk… benim korumu söndürdüler… kimse bakmadı…", d: 2.1, fisilti: true },
            { t: 25.2, kim: "gunes", tr: "HAYALETTTT!!! Bütün ışıkları yutup kaçıyor— peşinden!", d: 1.5 },
            { t: 27.25, kim: "bulut", tr: "Bekle, o hayalet örtüsünün içi kıpkırmızı yandı— of, yine daldın!", d: 1.4 }
          ],
          olay: [{ t: 22.2, tur: "patlama" }, { t: 26.8, tur: "toz", kim: "gunes" }, { t: 31.05, tur: "toz", kim: "bulut" }]
        }
      };

      // ---- sahne nesneleri ----
      function sahneOrbKur() {
        var o = [], cols = ["120,200,255", "255,170,90", "255,150,200", "255,226,140"];
        for (var i = 0; i < 30; i += 1) {
          o.push({ bx: 120 + ((i * 197) % 1360), by: 120 + ((i * 89) % 330), ph: i * 1.7, r: 7 + (i % 4) * 2.5, c: cols[i % 4],
            hx: 140 + ((i * 263) % 1320), hy: 620 + ((i * 37) % 70) });
        }
        return o;
      }
      function sahneFx(p) { if (SAHNE.fx.length < 260) SAHNE.fx.push(p); }
      function sahneToz(x0, yon) {
        for (var i = 0; i < 12; i += 1) sahneFx({ k: "toz", x: x0 + (Math.random() - .5) * 40, y: SAHNE_YER - 4, vx: -yon * (60 + Math.random() * 140), vy: -(20 + Math.random() * 60), t: 0, life: .6 + Math.random() * .5, r: 8 + Math.random() * 10 });
      }

      // ---- çizim: katmanlar ----
      function sahneKatman(x, W, H, sc, cx, cy, p) {
        // p: paralaks katsayısı (1 = sahne düzlemi); kameranın bu katmandaki merkezi
        var mx = SAHNE_VW / 2 + (cx - SAHNE_VW / 2) * p, my = SAHNE_VH / 2 + (cy - SAHNE_VH / 2) * p;
        x.setTransform(sc, 0, 0, sc, W / 2 - mx * sc + SAHNE.ox, H / 2 - my * sc + SAHNE.oy);
      }
      function sahneGok(x, W, H, t, soguk) {
        var g = x.createLinearGradient(0, 0, 0, H);
        g.addColorStop(0, sahneKarisim([22, 18, 52], [8, 12, 32], soguk)); g.addColorStop(.55, sahneKarisim([70, 40, 96], [24, 30, 70], soguk)); g.addColorStop(1, sahneKarisim([150, 82, 92], [40, 46, 90], soguk));
        x.setTransform(1, 0, 0, 1, 0, 0); x.fillStyle = g; x.fillRect(0, 0, W, H);
      }
      function sahneKarisim(a, b, k) { return "rgb(" + [0, 1, 2].map(function (i) { return Math.round(a[i] + (b[i] - a[i]) * k); }).join(",") + ")"; }
      function sahneYildizlar(x, t) {
        for (var i = 0; i < 90; i += 1) {
          var sx = (i * 173) % 2200 - 300, sy = (i * 61) % 520 - 120, tw = .35 + .5 * Math.sin(t * (1 + i % 3) + i);
          x.fillStyle = "rgba(255,250,235," + Math.max(0, tw) + ")"; x.fillRect(sx, sy, i % 7 ? 2.2 : 3.4, i % 7 ? 2.2 : 3.4);
        }
        // ay
        var mg = x.createRadialGradient(1260, 120, 10, 1260, 120, 170); mg.addColorStop(0, "rgba(255,240,215,.5)"); mg.addColorStop(1, "rgba(255,240,215,0)");
        x.fillStyle = mg; x.fillRect(1060, -80, 400, 400);
        x.fillStyle = "#fff1d6"; x.beginPath(); x.arc(1260, 120, 46, 0, 7); x.fill();
        x.fillStyle = "rgba(230,210,180,.5)"; x.beginPath(); x.arc(1246, 108, 9, 0, 7); x.arc(1276, 134, 6, 0, 7); x.fill();
      }
      function sahneTepeler(x, renk, taban, gen, faz, adim) {
        x.fillStyle = renk; x.beginPath(); x.moveTo(-800, 1400);
        for (var j = -800; j <= 2400; j += adim) x.lineTo(j, taban - (Math.sin(j * .0042 + faz) * .5 + .5) * gen - Math.sin(j * .011 + faz * 2) * gen * .18);
        x.lineTo(2400, 1400); x.closePath(); x.fill();
      }
      function sahneLabirent(x, t) {
        // uzak tepelerde labirent duvarları (oyunun dünyası) + dağılan anıların düştüğü ışıklar
        x.fillStyle = "rgba(30,20,52,.55)";
        for (var i = 0; i < 26; i += 1) { var lx = -300 + i * 92, ly = 548 - (Math.sin(lx * .0042 + 1.1) * .5 + .5) * 70; x.fillRect(lx, ly - 18 - (i % 3) * 8, 52 + (i % 4) * 14, 6); x.fillRect(lx + (i % 2) * 40, ly - 30, 6, 30); }
      }
      function sahneFenerler(x, t, B, ruz) {
        var x0 = 150, x1 = 1450, y0 = 300, n = 9, son = B.fener;
        x.strokeStyle = "rgba(20,12,30,.75)"; x.lineWidth = 3;
        x.beginPath(); x.moveTo(x0, y0); x.quadraticCurveTo((x0 + x1) / 2, y0 + 120 + Math.sin(t * 2) * 6 * ruz, x1, y0); x.stroke();
        x.fillStyle = "rgba(20,12,30,.85)"; x.fillRect(x0 - 8, y0 - 10, 12, SAHNE_YER - y0 + 10); x.fillRect(x1 - 4, y0 - 10, 12, SAHNE_YER - y0 + 10);
        for (var i = 0; i < n; i += 1) {
          var u = (i + 1) / (n + 1), px = x0 + (x1 - x0) * u, py = y0 + 4 * u * (1 - u) * 120 + Math.sin(t * 2) * 6 * ruz * 4 * u * (1 - u);
          var sal = Math.sin(t * 2.3 + i) * (.06 + .35 * ruz), on = 1;
          var ts = son.sonmeBas + i * son.ara;
          if (t > ts - .45 && t < ts) on = Math.random() < .5 ? .25 : 1;           // titreme
          else if (t >= ts) on = 0;
          x.save(); x.translate(px, py); x.rotate(sal);
          if (on > 0) {
            var g = x.createRadialGradient(0, 34, 2, 0, 34, 110); g.addColorStop(0, "rgba(255,190,110," + (.42 * on) + ")"); g.addColorStop(1, "rgba(255,160,90,0)");
            x.fillStyle = g; x.fillRect(-110, -76, 220, 220);
          }
          x.strokeStyle = "rgba(20,12,30,.8)"; x.lineWidth = 2; x.beginPath(); x.moveTo(0, 0); x.lineTo(0, 14); x.stroke();
          x.fillStyle = on > 0 ? ["#ffd36a", "#ffe08a", "#9fd4ff", "#ffb35c"][i % 4] : "#241a30";
          x.beginPath(); for (var k5 = 0; k5 < 10; k5 += 1) { var a5 = k5 * Math.PI / 5 - Math.PI / 2, r5 = k5 % 2 ? 9 : 21; if (k5) x.lineTo(Math.cos(a5) * r5, 34 + Math.sin(a5) * r5); else x.moveTo(Math.cos(a5) * r5, 34 + Math.sin(a5) * r5); } x.closePath(); x.fill();
          if (on > 0) { x.fillStyle = "rgba(255,252,230," + (.8 * on) + ")"; x.beginPath(); x.arc(0, 34, 5, 0, 7); x.fill(); }
          x.restore();
        }
      }
      function sahneOrblar(x, t, B) {
        var G = B.girdap, burst = t >= G.son;
        if (t > G.bas && t < G.son + .4) {
          var gu = t < G.son ? sEase((t - G.bas) / (G.son - G.bas)) : 1 - (t - G.son) / .4, gr = 40 + gu * 70;
          var gg = x.createRadialGradient(G.x, G.y, 0, G.x, G.y, gr); gg.addColorStop(0, "rgba(255,214,132," + (.2 * gu) + ")"); gg.addColorStop(.55, "rgba(150,115,215," + (.12 * gu) + ")"); gg.addColorStop(1, "rgba(40,25,80,0)");
          x.fillStyle = gg; x.fillRect(G.x - gr, G.y - gr, gr * 2, gr * 2);
        }
        SAHNE.orb.forEach(function (o, i) {
          var fx = o.bx + Math.sin(t * .6 + o.ph) * 24, fy = o.by - ((t * 14 + o.ph * 30) % 60) + Math.sin(t * 1.1 + o.ph) * 10, px, py, al = .85, r = o.r;
          if (t > G.bas && !burst) {
            var u = sKis((t - G.bas) / (G.son - G.bas)), ang = o.ph + t * (2.5 + u * 6), rad = (1 - sOut(u)) * 220 + 78;
            var sx = G.x + Math.cos(ang) * rad, sy = G.y + Math.sin(ang) * rad * .44, cv = sEase(u * 2.2);
            px = fx + (sx - fx) * cv; py = fy + (sy - fy) * cv; r = o.r * (1 - u * .35);
            if (cv > .05) { x.strokeStyle = "rgba(" + o.c + "," + (.16 * cv) + ")"; x.lineWidth = Math.max(1, r * .36); x.beginPath(); x.moveTo(px, py); x.lineTo(px - Math.sin(ang) * 12, py + Math.cos(ang) * 6); x.stroke(); }
          } else if (burst) {
            var v = sOut((t - G.son) / 1.6);
            px = G.x + (o.hx - G.x) * v; py = G.y + (o.hy - G.y) * v - Math.sin(v * Math.PI) * 220; r = o.r * (1 - v * .7); al = .9;
            if (v < 1) { x.strokeStyle = "rgba(" + o.c + "," + (.3 * (1 - v)) + ")"; x.lineWidth = r; x.beginPath(); x.moveTo(px, py); x.lineTo(px - (o.hx - G.x) * .06, py + 26 * (1 - v)); x.stroke(); }
            else al = .4 + .4 * Math.sin(t * 3 + i);       // uzak labirentlerde parlayan dağılmış anılar
          } else { px = fx; py = fy; }
          var g = x.createRadialGradient(px, py, 0, px, py, r * 2.1); g.addColorStop(0, "rgba(" + o.c + "," + (al * .75) + ")"); g.addColorStop(.4, "rgba(" + o.c + "," + (al * .28) + ")"); g.addColorStop(1, "rgba(" + o.c + ",0)");
          x.fillStyle = g; x.fillRect(px - r * 2.1, py - r * 2.1, r * 4.2, r * 4.2);
          x.fillStyle = "rgba(255,252,230," + al + ")"; x.beginPath();
          for (var s5 = 0; s5 < 10; s5 += 1) { var as = s5 * Math.PI / 5 - Math.PI / 2, rs = s5 % 2 ? r * .36 : r * .88; if (s5) x.lineTo(px + Math.cos(as) * rs, py + Math.sin(as) * rs); else x.moveTo(px + Math.cos(as) * rs, py + Math.sin(as) * rs); }
          x.closePath(); x.fill();
        });
      }
      function sahneZemin(x, t, B, soguk) {
        var zg = x.createLinearGradient(0, SAHNE_YER - 30, 0, SAHNE_YER + 140);
        zg.addColorStop(0, sahneKarisim([76, 52, 92], [40, 44, 80], soguk)); zg.addColorStop(.25, sahneKarisim([48, 30, 60], [26, 26, 52], soguk)); zg.addColorStop(1, "#140c20");
        x.fillStyle = zg; x.beginPath(); x.moveTo(-600, SAHNE_YER - 12);
        for (var j = -600; j <= 2200; j += 80) x.lineTo(j, SAHNE_YER - 12 - Math.sin(j * .006) * 10);
        x.lineTo(2200, 4000); x.lineTo(-600, 4000); x.closePath(); x.fill();
        // patika: tepelere uzanan açık renkli yol
        x.fillStyle = sahneKarisim([110, 80, 110], [56, 60, 100], soguk); x.globalAlpha = .45;
        x.beginPath(); x.moveTo(380, SAHNE_YER + 140); x.quadraticCurveTo(900, SAHNE_YER + 10, 1500, SAHNE_YER - 8); x.lineTo(1560, SAHNE_YER - 2); x.quadraticCurveTo(1000, SAHNE_YER + 40, 760, SAHNE_YER + 140); x.closePath(); x.fill(); x.globalAlpha = 1;
        // fener ışığının yere düşen havuzu (fenerler sönünce kaybolur)
        var son = B.fener.sonmeBas, isik = t < son ? 1 : Math.max(0, 1 - (t - son) / 1.4);
        if (isik > 0) { var pg = x.createRadialGradient(800, SAHNE_YER + 20, 40, 800, SAHNE_YER + 20, 620); pg.addColorStop(0, "rgba(255,180,110," + (.22 * isik) + ")"); pg.addColorStop(1, "rgba(255,150,90,0)"); x.fillStyle = pg; x.fillRect(180, SAHNE_YER - 120, 1240, 300); }
        // taşlar ve küçük çiçekler
        for (var i = 0; i < 16; i += 1) {
          var sx = -200 + i * 137 + (i % 3) * 23, sy = SAHNE_YER + 18 + (i * 29) % 60;
          if (i % 3 === 0) { x.fillStyle = "rgba(255," + (170 + (i % 2) * 60) + ",200,.75)"; x.beginPath(); x.arc(sx, sy - 8, 5, 0, 7); x.fill(); x.strokeStyle = "rgba(60,110,70,.8)"; x.lineWidth = 2; x.beginPath(); x.moveTo(sx, sy); x.lineTo(sx, sy - 6); x.stroke(); }
          else { x.fillStyle = "rgba(20,12,30,.5)"; x.beginPath(); x.ellipse(sx, sy, 14 + (i % 4) * 4, 6, 0, 0, 7); x.fill(); }
        }
      }
      function sahneCimen(x, t, ruz) {
        x.fillStyle = "#120c1e";
        x.fillRect(-600, SAHNE_YER + 48, 2800, 4000);
        x.strokeStyle = "#120c1e"; x.lineWidth = 5; x.lineCap = "round";
        for (var i = 0; i < 70; i += 1) {
          var gx = -500 + i * 40 + (i % 3) * 9, gh = 34 + (i * 17) % 40, sw = Math.sin(t * 2.6 + i * .7) * (5 + 18 * ruz) + 10 * ruz;
          x.beginPath(); x.moveTo(gx, SAHNE_YER + 52); x.quadraticCurveTo(gx + sw * .4, SAHNE_YER + 52 - gh * .6, gx + sw, SAHNE_YER + 52 - gh); x.stroke();
        }
      }

      // ---- oyuncular ----
      function sahneDurum(type) {
        return SAHNE.a[type] || (SAHNE.a[type] = { key: type, moving: false, still: 1, phase: 0, face: 1, dirY: 1, sq: 0, hairO: 0, hairV: 0, blink: 0, blinkT: 2, cheer: 0, live: true, dist: 0, tv: 0, turnK: 0, hop: 0, walkAmt: 0, pers: HD_DEF[type].pers, lookX: 0 });
      }
      function sahneKahraman(x, type, B, t, dt, konusan) {
        var O = B.oyuncular[type], a = sahneDurum(type);
        var px = sIz(O.x, t), nx = sIz(O.x, t + .06), hiz = (nx - px) / .06, moving = Math.abs(hiz) > 25;
        var pz = sAdim(O.poz, t), P = (SAHNE_POZ[pz.v] || SAHNE_POZ.bekle)(pz.lt) || {};
        if (konusan && !moving && (pz.v === "bekle" || pz.v === "konus")) P = Object.assign({}, P, SAHNE_POZ.konus(t));
        var bk = sIz(O.bak, t);
        a.live = !sinemaReduced;
        a.moving = moving; a.dirY = moving ? 0 : 1; a.face = 1; a.hold = false;
        if (moving) { a.dist += dt / (Math.abs(hiz) > 380 ? .09 : .16); a.walkAmt = Math.min(1, a.walkAmt + dt * 12); }
        else { a.walkAmt = Math.max(0, a.walkAmt - dt * 10); }
        a.tv = a.dist - Math.floor(a.dist); a.phase = Math.PI * a.dist + Math.PI / 2;
        var flipL = moving && hiz < 0;
        a.lookX += ((flipL ? .8 : bk) - a.lookX) * Math.min(1, dt * 10);
        if (a.live) { a.hairV += (-a.hairO * 60 - a.hairV * 7) * dt + (moving ? Math.sin(a.phase) * .004 : 0) + (SAHNE.ruz || 0) * .02 * dt * 60 * Math.sin(t * 7); a.hairO += a.hairV * dt; }
        a.blinkT -= dt; if (a.blinkT < 0) { a.blink = .12; a.blinkT = 1.8 + Math.random() * 2.6; } a.blink = Math.max(0, a.blink - dt);
        a.ifade = sAdim(O.ifade, t).v || "";
        a.kolL = moving ? null : (P.kolL != null ? P.kolL : null); a.kolR = moving ? null : (P.kolR != null ? P.kolR : null);
        a.agiz = konusan && SAHNE.yaziyor ? Math.abs(Math.sin(t * 17)) : 0;
        var s = SAHNE_BOY, dy = P.dy || 0, X = px + (P.dx || 0) * (bk >= 0 ? 1 : -1);
        // gölge
        x.fillStyle = "rgba(8,4,18,.38)"; x.beginPath(); x.ellipse(px, SAHNE_YER + 4, s * .26 * (1 + dy / s * .9), s * .06, 0, 0, 7); x.fill();
        x.save(); x.translate(X, SAHNE_YER + dy);
        if (moving) x.rotate((hiz > 0 ? 1 : -1) * .07);
        if (P.rot) x.rotate(P.rot * (bk >= 0 ? 1 : -1));
        x.scale(P.sx || 1, P.sy || 1);
        if (moving && hiz < 0) x.scale(-1, 1);
        try { hdDrawHero(x, hdHeroLook(type), a, s, performance.now(), hdEye(HD_DEF[type].light)); } catch (e) {}
        x.restore();
        // simge eşyaları: Bulut'un haritası, Güneş'in avucundaki ışık
        if (type === "bulut" && P.harita > 0) sahneHarita(x, X, SAHNE_YER + dy - s * .42, P.harita, t);
        if (type === "gunes") sahneIsik(x, X + s * (moving ? -.2 : .3), SAHNE_YER + dy - s * (moving ? .55 : .62), t, SAHNE.gunesIsik);
        return { x: X, y: SAHNE_YER + dy - s * ({ gercekci: 1.34, oyuncak: 1.42, blok: 1.12 }[hdLook().char] || 1.08) };
      }
      function sahneHarita(x, cx, cy, u, t) {
        x.save(); x.translate(cx, cy); x.rotate(-.05); x.scale(1, Math.max(.05, u));
        x.fillStyle = "#f3e2bf"; x.strokeStyle = "#5a3e2e"; x.lineWidth = 3;
        x.beginPath(); x.rect(-62, -40, 124, 80); x.fill(); x.stroke();
        x.strokeStyle = "rgba(90,62,46,.35)"; x.beginPath(); x.moveTo(-20, -40); x.lineTo(-20, 40); x.moveTo(22, -40); x.lineTo(22, 40); x.stroke();
        x.strokeStyle = "rgba(200,80,110,.75)"; x.setLineDash([6, 5]); x.beginPath(); x.moveTo(-48, 22); x.bezierCurveTo(-20, -30, 16, 28, 46, -18); x.stroke(); x.setLineDash([]);
        for (var i = 0; i < 4; i += 1) { var sx = -40 + i * 28, sy = -14 + (i % 2) * 22; x.fillStyle = "rgba(255,180,60," + (.6 + .4 * Math.sin(t * 4 + i)) + ")"; x.beginPath(); x.arc(sx, sy, 4, 0, 7); x.fill(); }
        x.restore();
      }
      function sahneIsik(x, cx, cy, t, guc) {
        guc = guc == null ? 1 : guc;
        var r = 9 + Math.sin(t * 3.2) * 1.5, by = cy + Math.sin(t * 2) * 5;
        var g = x.createRadialGradient(cx, by, 0, cx, by, 46); g.addColorStop(0, "rgba(255,200,110," + (.55 * guc) + ")"); g.addColorStop(1, "rgba(255,150,60,0)");
        x.fillStyle = g; x.fillRect(cx - 46, by - 46, 92, 92);
        x.fillStyle = "rgba(255,244,210," + (.4 + .6 * guc) + ")"; x.beginPath(); x.arc(cx, by, r * (.5 + .5 * guc), 0, 7); x.fill();
      }
      function sahneGolge(x, B, t, dt) {
        var O = B.oyuncular.golge, al = sIz(O.a, t);
        if (al <= .01) return null;
        var gx = sIz(O.x, t), gy = sIz(O.y, t), r = sIz(O.r, t), md = sAdim(O.mod, t).v || "sit";
        var nx = sIz(O.x, t + .05), v = (nx - gx) / .05;
        if (Math.abs(v) > 80 && Math.random() < .7) sahneFx({ k: "duman", x: gx - Math.sign(v) * r * .6, y: gy - r * .2 + (Math.random() - .5) * r * .6, vx: -v * .08, vy: -10 - Math.random() * 20, t: 0, life: .9, r: r * (.3 + Math.random() * .3) });
        x.save(); x.globalAlpha = al;
        var st = 1 + (r - 70) / 120;
        x.translate(gx, gy); x.scale(1 / Math.max(.8, st) * (Math.abs(v) > 80 ? 1.15 : 1), st * (Math.abs(v) > 80 ? .9 : 1)); x.translate(-gx, -gy);
        var hg = x.createRadialGradient(gx, gy - r * .4, r * .3, gx, gy - r * .4, r * 2.1); hg.addColorStop(0, "rgba(160,100,230,.32)"); hg.addColorStop(1, "rgba(120,60,200,0)");
        x.fillStyle = hg; x.fillRect(gx - r * 2.1, gy - r * 2.5, r * 4.2, r * 4.2);
        if (typeof sayfaGolgeCiz === "function") {
          var gPar = t > 11.5 && t < 17 ? .85 : 0;
          sayfaGolgeCiz(x, gx, gy, r * .88, t, { ifade: t > 11.5 ? "yaramaz" : "merak", bak: v < -20 ? -1 : 1, parla: gPar, sx: 1, sy: 1 });
        } else { try { storyGolge(x, gx, gy, r, t, sIz(O.mood, t), md); } catch (e) {} }
        x.restore();
        return { x: gx, y: gy - r * 1.3 };
      }

      // ---- konuşma balonları (ekran düzleminde: her ekranda okunur) ----
      var SAHNE_RENK = { gunes: "#ff9a3c", bulut: "#4ab8ff", golge: "#a77bd8" };
      function sahneBalon(x, W, H, sc, b, bas, t, s) {
        var lt = t - s.t, kap = s.t + s.d + sahneOkuma(s) - t;
        if (lt < 0 || kap < 0) return;
        var full = sCev(s.tr), Pm = typeof dyParca === "function" ? dyParca(full) : null;
        var n = SAHNE.force[s.t] || sinemaReduced ? full.length : Math.min(full.length, Math.floor(Math.max(0, lt - .06) * 30));
        if (n > (SAHNE.typed[s.t] || 0)) {
          if (typeof dyBlip === "function" && Pm) { for (var bi = (SAHNE.typed[s.t] || 0); bi < n; bi += 1) dyBlip(s.kim, Pm, bi); }
          else sahneTik(s.kim, full.charAt(n - 1));
          SAHNE.typed[s.t] = n;
        }
        if (n < full.length) SAHNE.yaziyor = true;
        var u = Math.min(W, H) / 720, por = W < H;
        var bw = Math.min(W * (por ? .94 : .86), 1020), fs = Math.round(Math.max(16, (por ? 20 : 23) * u));
        var bustSz = Math.round(Math.min(por ? 124 : 184, bw * .22)), pad = Math.round(Math.max(15, 20 * u));
        var txtMaxW = Math.max(130, bw - pad * 2.8 - (bustSz + pad * 1.15));
        x.save(); x.setTransform(1, 0, 0, 1, 0, 0);
        x.font = (s.fisilti ? "600 " : "800 ") + fs + "px " + DY_FONT;
        var lines = sahneSatir(x, full, txtMaxW), maxBh = Math.round(H * .33);
        while (fs > 13 && (lines.length > 3 || lines.length * fs * 1.32 + pad * 2 > maxBh)) {
          fs -= 1; x.font = (s.fisilti ? "600 " : "800 ") + fs + "px " + DY_FONT; lines = sahneSatir(x, full, txtMaxW);
        }
        var bh = Math.min(maxBh, Math.max(Math.round(112 * u) + pad * 1.4, lines.length * fs * 1.32 + pad * 2));
        var bx = (W - bw) / 2, by = H - bh - Math.max(14, 22 * u), rr = Math.round(5 * u);
        var out = kap < .2 ? sEase(kap / .2) : 1, pop = sinemaReduced ? 1 : (.88 + .12 * sBack(Math.min(1, lt / .18))) * out;
        x.translate(bx + bw / 2, by + bh / 2); x.scale(pop, pop); x.translate(-(bx + bw / 2), -(by + bh / 2));
        if (s.fisilti && !sinemaReduced) x.translate(Math.sin(t * 26) * 1.2, 0);
        x.fillStyle = "rgba(10,8,6,.58)"; stilRR(x, bx + 4, by + 6, bw, bh, rr + 2); x.fill();
        var bg = x.createLinearGradient(bx, by, bx, by + bh);
        bg.addColorStop(0, s.kim === "golge" ? "#e4dbd2" : "#ead8ae");
        bg.addColorStop(1, s.kim === "golge" ? "#c7b8ac" : "#cbb37e");
        if (typeof dyKenar === "function") dyKenar(x, bx, by, bw, bh, rr + 4, null, "sh" + s.t, 2.0, 0);
        else stilRR(x, bx, by, bw, bh, rr + 2);
        x.fillStyle = bg; x.fill();
        x.lineWidth = Math.max(2.6, 3.2 * u); x.strokeStyle = "#2b1f15";
        if (s.fisilti) x.setLineDash([8 * u, 6 * u]);
        x.stroke(); x.setLineDash([]);
        x.strokeStyle = "rgba(96,68,36,.16)"; x.lineWidth = 1;
        for (var ry3 = by + 22 * u; ry3 < by + bh - 12 * u; ry3 += 18 * u) { x.beginPath(); x.moveTo(bx + 16, ry3); x.lineTo(bx + bw - 16, ry3); x.stroke(); }
        if (typeof sayfaBantCiz === "function") {
          sayfaBantCiz(x, bx + bw - 22 * u, by + 4 * u, 34 * u, 11 * u, .45);
          sayfaBantCiz(x, bx + 22 * u, by + 4 * u, 34 * u, 11 * u, -.42);
        }
        [[bx + 8 * u, by + 8 * u], [bx + bw - 8 * u, by + 8 * u], [bx + 8 * u, by + bh - 8 * u], [bx + bw - 8 * u, by + bh - 8 * u]].forEach(function (rv3) {
          x.fillStyle = "#b8843a"; x.beginPath(); x.arc(rv3[0], rv3[1], 2.3 * u, 0, 7); x.fill();
          x.strokeStyle = "#24170d"; x.lineWidth = .9; x.stroke();
        });
        var sagPortre = s.kim === "golge", tx0 = bx + pad;
        if (typeof sayfaPortreCiz === "function") {
          var slideU = sinemaReduced ? 1 : sBack(Math.min(1, lt / .21));
          var bpx = (sagPortre ? (bx + bw - pad * .6 - bustSz) : (bx + pad * .6)) + (1 - slideU) * (sagPortre ? 90 : -90);
          var bpy = by + bh - bustSz - Math.round(10 * u);
          sayfaPortreCiz(x, s.kim, bpx, bpy, bustSz, t, n < full.length, s.fisilti ? "merak" : "mutlu", t > 11.5 && t < 17 ? .85 : 0);
          if (!sagPortre) tx0 = bx + pad * 1.6 + bustSz;
        }
        var ad = (typeof dyAd === "function" ? dyAd(s.kim) : s.kim).toUpperCase();
        var plCol = s.kim === "gunes" ? "#915324" : s.kim === "bulut" ? "#345e7d" : s.kim === "golge" ? "#4e3f64" : "#5e4c3a";
        var afs = Math.round(fs * .68); x.font = "800 " + afs + "px " + DY_FONT;
        var aw = x.measureText(ad).width + afs * 1.8, ah = afs * 1.58, axx = sagPortre ? (bx + bw - pad * 1.6 - bustSz - aw) : tx0, ayy = by - ah * .62;
        x.fillStyle = "rgba(12,8,5,.5)"; stilRR(x, axx + 2, ayy + 3, aw, ah, 3); x.fill();
        x.fillStyle = plCol; stilRR(x, axx, ayy, aw, ah, 3); x.fill();
        x.lineWidth = Math.max(2, 2.4 * u); x.strokeStyle = "#1b120b"; stilRR(x, axx, ayy, aw, ah, 3); x.stroke();
        x.fillStyle = "#dfb262";
        [axx + 6 * u, axx + aw - 6 * u].forEach(function (rx4) { x.beginPath(); x.arc(rx4, ayy + ah / 2, 1.9 * u, 0, 7); x.fill(); });
        x.fillStyle = "#f9edd4";
        x.textBaseline = "middle"; x.textAlign = "center"; x.fillText(ad, axx + aw / 2, ayy + ah / 2 + 1);
        x.font = (s.fisilti ? "600 " : "800 ") + fs + "px " + DY_FONT;
        x.fillStyle = s.fisilti ? "#4a3868" : "#241910"; x.textBaseline = "middle"; x.textAlign = "left";
        var kalan = n, tyStart = by + (bh - lines.length * fs * 1.32) / 2 + fs * .66;
        lines.forEach(function (l, i) { var g = l.slice(0, Math.max(0, kalan)); kalan -= l.length + 1; x.fillText(g, tx0, tyStart + i * fs * 1.32); });
        x.restore();
      }
      function sahneOkuma(s) { return Math.max(.9, sCev(s.tr).split(/\s+/).length * .18); }
      function sahneSatir(x, txt, maxW) {
        var w = txt.split(" "), out = [], cur = "";
        w.forEach(function (p) { var tst = cur ? cur + " " + p : p; if (x.measureText(tst).width > maxW && cur) { out.push(cur); cur = p; } else cur = tst; });
        if (cur) out.push(cur); return out;
      }
      // konuşma tıkırtısı: mavi yumuşak, turuncu parlak, Gölge fısıltı (oyunun ses ayarına uyar)
      function sahneTik(kim, ch) {
        if (!soundEnabled || !ch || /\s|[.,!?…]/.test(ch) || (SAHNE.tikN = (SAHNE.tikN || 0) + 1) % 2) return;
        try {
          var f = kim === "gunes" ? 520 : kim === "bulut" ? 360 : 240;
          tone(f * (.92 + Math.random() * .16), kim === "golge" ? .07 : .045, kim === "bulut" ? "sine" : kim === "golge" ? "sine" : "triangle", kim === "golge" ? .025 : .035);
        } catch (e) {}
      }
      function sahneBaslik(x, W, H, B, t) {
        // Tüm bölüm adları ve başlıklar Machinarium dikişli parşömen ve pirinç perçinli plaka stilinde
        (B.baslik || []).forEach(function (bl) {
          if (t < bl[0] || t > bl[1]) return;
          var u = sEase((t - bl[0]) / .5) * sEase((bl[1] - t) / .5), big = bl[3] === "buyuk";
          var fs = Math.round(Math.min(W, H * 1.7) * (big ? .052 : .029));
          var txt = sCev(bl[2]).toUpperCase();
          x.save(); x.setTransform(1, 0, 0, 1, 0, 0); x.globalAlpha = u;
          x.font = "800 " + fs + "px " + DY_FONT;
          var tw = x.measureText(txt).width, padX = fs * 1.15, padY = fs * .44;
          var bw = tw + padX * 2, bh = fs + padY * 2;
          var bx = (W - bw) / 2, by = H * (big ? .24 : .16) - bh / 2 - (1 - u) * 14, rr = Math.max(4, fs * .14);
          x.fillStyle = "rgba(8,5,3,.68)"; stilRR(x, bx + 5, by + 7, bw, bh, rr); x.fill();
          var pl = x.createLinearGradient(bx, by, bx, by + bh);
          pl.addColorStop(0, big ? "#efe1be" : "#e5d3a4"); pl.addColorStop(1, big ? "#cbb078" : "#bfa36a");
          x.fillStyle = pl; stilRR(x, bx, by, bw, bh, rr); x.fill();
          if (typeof sayfaTaramaCiz === "function") sayfaTaramaCiz(x, bx + 4, by + 4, bw - 8, bh - 8, 8, "rgba(74,48,22,.12)", .65);
          x.strokeStyle = "#22160d"; x.lineWidth = big ? 3.4 : 2.6; stilRR(x, bx, by, bw, bh, rr); x.stroke();
          x.strokeStyle = "#a3702c"; x.lineWidth = 1.4; stilRR(x, bx + 4, by + 4, bw - 8, bh - 8, Math.max(2, rr - 2)); x.stroke();
          [[bx + 10, by + 10], [bx + bw - 10, by + 10], [bx + 10, by + bh - 10], [bx + bw - 10, by + bh - 10]].forEach(function (rv) {
            x.fillStyle = "#c8963e"; x.strokeStyle = "#22160d"; x.lineWidth = 1;
            x.beginPath(); x.arc(rv[0], rv[1], Math.max(2.2, fs * .06), 0, 7); x.fill(); x.stroke();
          });
          x.fillStyle = "#24170d"; x.textAlign = "center"; x.textBaseline = "middle";
          x.fillText(txt, bx + bw / 2, by + bh / 2 + 1.5);
          x.restore();
        });
      }

      // ---- kare ----
      function sahneCiz(c, key, t, dt) {
        var B = SAHNE_BETIK[key], x = c.getContext("2d"), W = c.width, H = c.height;
        var por = W / H < 1.05, sc = (por ? W / (SAHNE_VW * .5) : Math.min(W / SAHNE_VW, H / SAHNE_VH * 1.06)) * sIz(B.kamera.z, t);
        var cx = sIz(B.kamera.x, t), cy = sIz(B.kamera.y, t);
        // dikey ekran: zemin ekranın ~%66'sına gelsin (altta boş karanlık kalmasın), kamera dikey izi oranla korunur
        if (por) cy = cy + (SAHNE_YER - (H * .66 - H / 2) / sc - 610);
        var soguk = sIz(B.soguk, t), kar = sIz(B.karanlik, t), ruz = sIz(B.ruzgar, t);
        SAHNE.ruz = ruz; SAHNE.yaziyor = false; SAHNE.gunesIsik = t < 20.4 ? 1 : t < 24.6 ? .25 : Math.min(1, .25 + (t - 24.6) * 1.2);
        // sarsıntı (hareket azaltmada yok)
        SAHNE.sars = Math.max(0, SAHNE.sars - dt * 1.6);
        var sh = sinemaReduced ? 0 : SAHNE.sars * SAHNE.sars * 18 * Math.min(W, H) / 900;
        SAHNE.ox = (Math.random() - .5) * sh; SAHNE.oy = (Math.random() - .5) * sh;
        (B.olay || []).forEach(function (o) {
          if (SAHNE.olay[o.t] || t < o.t) return; SAHNE.olay[o.t] = 1;
          if (o.tur === "patlama") { SAHNE.sars = 1; SAHNE.flas = 1; for (var i = 0; i < 40; i += 1) { var an = Math.random() * 7; sahneFx({ k: "kivilcim", x: B.girdap.x, y: B.girdap.y, vx: Math.cos(an) * (200 + Math.random() * 500), vy: Math.sin(an) * (200 + Math.random() * 400) - 120, t: 0, life: .8 + Math.random() * .7, r: 3 + Math.random() * 4, c: ["255,200,120", "200,160,255", "255,150,200"][i % 3] }); } }
          if (o.tur === "toz") sahneToz(sIz(B.oyuncular[o.kim].x, t), 1);
        });
        sahneGok(x, W, H, t, soguk);
        sahneKatman(x, W, H, sc, cx, cy, .15); sahneYildizlar(x, t);
        sahneKatman(x, W, H, sc, cx, cy, .35); sahneTepeler(x, sahneKarisim([60, 34, 80], [26, 26, 60], soguk), 560, 90, 1.1, 40); sahneLabirent(x, t);
        sahneKatman(x, W, H, sc, cx, cy, .65); sahneTepeler(x, sahneKarisim([44, 24, 58], [20, 20, 46], soguk), 680, 70, 2.6, 50);
        // karanlık önce arka plana iner; anılar, fenerler ve Gölge'nin gözleri karanlıkta parlar
        if (kar > 0) { x.setTransform(1, 0, 0, 1, 0, 0); x.fillStyle = "rgba(4,4,16," + kar + ")"; x.fillRect(0, 0, W, H); }
        sahneKatman(x, W, H, sc, cx, cy, 1);
        // hortum ve dağılma sırasında anılar Gölge'nin önünde (yoksa gövdesinin arkasında kaybolur)
        var onde = t > B.girdap.bas && t < B.girdap.son + 1.8;
        if (!onde) { x.globalCompositeOperation = "lighter"; sahneOrblar(x, t, B); x.globalCompositeOperation = "source-over"; }
        sahneFenerler(x, t, B, ruz);
        sahneZemin(x, t, B, soguk);
        var konusan = null;
        (B.soz || []).forEach(function (s) { if (t >= s.t && t < s.t + s.d) konusan = s.kim; });
        var pos = { golge: sahneGolge(x, B, t, dt) };
        pos.bulut = sahneKahraman(x, "bulut", B, t, dt, konusan === "bulut");
        pos.gunes = sahneKahraman(x, "gunes", B, t, dt, konusan === "gunes");
        if (onde) { x.globalCompositeOperation = "lighter"; sahneOrblar(x, t, B); x.globalCompositeOperation = "source-over"; }
        // parçacıklar
        SAHNE.fx = SAHNE.fx.filter(function (p) { p.t += dt; return p.t < p.life; });
        SAHNE.fx.forEach(function (p) {
          var k = p.t / p.life, px = p.x + p.vx * p.t, py = p.y + p.vy * p.t + (p.k === "kivilcim" ? 260 * p.t * p.t : 0);
          if (p.k === "toz") { x.fillStyle = "rgba(200,170,190," + (.45 * (1 - k)) + ")"; x.beginPath(); x.arc(px, py, p.r * (1 + k * 1.4), 0, 7); x.fill(); }
          else if (p.k === "duman") { var dr = p.r * (1 + k * 1.2), dg = x.createRadialGradient(px, py, 0, px, py, dr); dg.addColorStop(0, "rgba(110,60,160," + (.32 * (1 - k)) + ")"); dg.addColorStop(1, "rgba(60,30,100,0)"); x.fillStyle = dg; x.fillRect(px - dr, py - dr, dr * 2, dr * 2); }
          else { x.fillStyle = "rgba(" + p.c + "," + (1 - k) + ")"; x.beginPath(); x.arc(px, py, p.r * (1 - k * .6), 0, 7); x.fill(); }
        });
        sahneKatman(x, W, H, sc, cx, cy, 1.3); sahneCimen(x, t, ruz);
        // ışık: soğukluk + karanlık + kenar karartma
        x.setTransform(1, 0, 0, 1, 0, 0);
        if (kar > 0) { x.fillStyle = "rgba(4,4,16," + (kar * .45) + ")"; x.fillRect(0, 0, W, H); }
        var vg = x.createRadialGradient(W / 2, H * .55, Math.min(W, H) * .3, W / 2, H * .55, Math.max(W, H) * .75);
        vg.addColorStop(0, "rgba(0,0,0,0)"); vg.addColorStop(1, "rgba(0,0,10,.55)"); x.fillStyle = vg; x.fillRect(0, 0, W, H);
        if (SAHNE.flas > 0 && !sinemaReduced) { x.fillStyle = "rgba(255,235,255," + (SAHNE.flas * .7) + ")"; x.fillRect(0, 0, W, H); }
        SAHNE.flas = Math.max(0, (SAHNE.flas || 0) - dt * 2.2);
        // sinema bantları (diyalog kutusunun altında kalır) + hikâye müziği
        var bar = (por ? H * .045 : H * .05) * sEase(t / 1.2);
        x.fillStyle = "#000"; x.fillRect(0, 0, W, bar); x.fillRect(0, H - bar, W, bar);
        if (store.music && typeof musPlay === "function") {
          var mk = t < 8.5 ? "hk_senlik" : "hk_gizem";
          if (MUS.key !== mk && (!SAHNE.mDene || performance.now() - SAHNE.mDene > 700)) { SAHNE.mDene = performance.now(); musPlay(mk); }
        }
        // portreli arcade diyalog kutusu ve başlıklar: ekran düzleminde
        var ekran = function (p) { return p ? { x: W / 2 + (p.x - cx) * sc + SAHNE.ox, y: H / 2 + (p.y - cy) * sc + SAHNE.oy } : null; };
        (B.soz || []).forEach(function (s) { var p = ekran(pos[s.kim]); if (p) sahneBalon(x, W, H, sc, p, null, t, s); });
        sahneBaslik(x, W, H, B, t);
        var fade = Math.max(1 - sEase(t / 1.4), sEase((t - (B.sure - 1)) / 1));
        if (fade > 0) { x.fillStyle = "rgba(0,0,0," + fade + ")"; x.fillRect(0, 0, W, H); }
      }

      // ---- oynatıcı ----
      function sahneKur() {
        if ($("ovSahne")) return;
        var st = document.createElement("style");
        st.textContent = "#ovSahne{position:fixed;inset:0;z-index:80;background:#120d09;display:flex;align-items:center;justify-content:center}" +
          "#ovSahne[hidden]{display:none}#ovSahne canvas{width:100%;height:100%;display:block;cursor:pointer;touch-action:manipulation}" +
          "#ovSahne .sahne-ust{position:absolute;top:max(10px,env(safe-area-inset-top));right:max(10px,env(safe-area-inset-right));display:flex;gap:8px}" +
          "#ovSahne .sahne-son{position:absolute;bottom:14%;left:0;right:0;display:flex;gap:10px;justify-content:center}" +
          "#ovSahne .btn{min-height:44px;background:linear-gradient(180deg,#e7d2a2,#c6a76c);color:#24170d;border:2px solid #2b1d12;border-radius:6px;padding:6px 15px;font:800 14px \"KL Baloo\",system-ui,sans-serif;letter-spacing:.03em;text-transform:uppercase;cursor:pointer;box-shadow:inset 0 1px 0 rgba(255,248,228,.5),0 3px 0 #140d08}" +
          "#ovSahne .btn:hover{filter:brightness(1.06);border-color:#6d4720}#ovSahne .btn:active{transform:translateY(2px);box-shadow:0 1px 0 #140d08}" +
          "#ovSahne #sahneKapat{background:linear-gradient(180deg,#f3c45d,#d99c2b);color:#271503;border-color:#2b1d12;box-shadow:inset 0 1px 0 rgba(255,248,220,.55),0 3px 0 #5b3706}" +
          "#ovSahne .btn:focus-visible{outline:3px solid #eab348;outline-offset:2px}";
        document.head.appendChild(st);
        var ov = document.createElement("div");
        ov.id = "ovSahne"; ov.hidden = true; ov.setAttribute("role", "dialog"); ov.setAttribute("aria-modal", "true"); ov.setAttribute("aria-label", "Hikâye");
        ov.innerHTML = '<canvas id="sahneCanvas" aria-hidden="true"></canvas><p id="sahneSr" class="sr-only" aria-live="polite" style="position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)"></p>' +
          '<div class="sahne-ust"><button id="sahneAtla" class="btn" type="button">Atla ⏭</button></div>' +
          '<div class="sahne-son" id="sahneSon" hidden><button id="sahneYeniden" class="btn" type="button">↺ Yeniden izle</button><button id="sahneKapat" class="btn" type="button">Devam ▶</button></div>';
        document.body.appendChild(ov);
        $("sahneAtla").addEventListener("click", sahneKapat);
        $("sahneKapat").addEventListener("click", sahneKapat);
        $("sahneYeniden").addEventListener("click", function () { sahneOynat(SAHNE.key, SAHNE.done); });
        // dokunuş: yazılmakta olan balonu tamamlar
        $("sahneCanvas").addEventListener("click", function () {
          var t = SAHNE.t, B = SAHNE_BETIK[SAHNE.key];
          (B.soz || []).forEach(function (s) { if (t >= s.t && t < s.t + s.d + sahneOkuma(s)) SAHNE.force[s.t] = 1; });
        });
        document.addEventListener("keydown", function (e) {
          if ($("ovSahne").hidden) return;
          if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); sahneKapat(); }
        }, true);
      }
      function sahneOynat(key, done) {
        if (!SAHNE_BETIK[key]) return;
        sahneKur();
        SAHNE.key = key; SAHNE.done = done || null; SAHNE.a = {}; SAHNE.fx = []; SAHNE.orb = sahneOrbKur(); SAHNE.typed = {}; SAHNE.force = {}; SAHNE.olay = {};
        SAHNE.bitti = false; SAHNE.sars = 0; SAHNE.flas = 0; SAHNE.last = 0; SAHNE.t0 = performance.now(); SAHNE.on = true;
        $("ovSahne").hidden = false; $("sahneSon").hidden = true;
        $("sahneSr").textContent = (SAHNE_BETIK[key].soz || []).map(function (s) { return sCev(s.tr); }).join(" ");
        try { $("sahneAtla").focus({ preventScroll: true }); } catch (e) {}
        if (!SAHNE.raf) SAHNE.raf = window.requestAnimationFrame(sahneDongu);
      }
      function sahneDongu(now) {
        SAHNE.raf = 0;
        if (!SAHNE.on || $("ovSahne").hidden) return;
        var c = $("sahneCanvas"), dpr = Math.min(2, window.devicePixelRatio || 1);
        var w = Math.round(c.clientWidth * dpr), h = Math.round(c.clientHeight * dpr), k = Math.min(1, 2400 / Math.max(w, 1));
        w = Math.round(w * k); h = Math.round(h * k);
        if (w > 0 && (c.width !== w || c.height !== h)) { c.width = w; c.height = h; }
        var dt = SAHNE.last ? Math.min(.05, (now - SAHNE.last) / 1000) : .016; SAHNE.last = now;
        var B = SAHNE_BETIK[SAHNE.key], t = Math.min(B.sure, (now - SAHNE.t0) / 1000); SAHNE.t = t;
        try { sahneCiz(c, SAHNE.key, t, dt); } catch (e) { if (window.console) console.warn("sahne", e); }
        if (t >= B.sure && !SAHNE.bitti) { SAHNE.bitti = true; $("sahneSon").hidden = false; try { $("sahneKapat").focus({ preventScroll: true }); } catch (e) {} }
        SAHNE.raf = window.requestAnimationFrame(sahneDongu);
      }
      function sahneKapat() {
        SAHNE.on = false; if ($("ovSahne")) $("ovSahne").hidden = true;
        var d = SAHNE.done; SAHNE.done = null; if (d) d();
      }
      (function sahneInit() {
        var q = /[?&]prototip=([a-z]+)/.exec(location.search);
        if (q && SAHNE_BETIK[q[1]]) {
          var go = function () { window.setTimeout(function () { sahneOynat(q[1]); }, 400); };
          if (document.readyState === "complete") go(); else window.addEventListener("load", go);
        }
        window.setTimeout(function () {
          if (window.__kl) window.__kl.sahne = {
            oynat: sahneOynat, kapat: sahneKapat, betik: SAHNE_BETIK,
            git: function (t) { SAHNE.t0 = performance.now() - t * 1000; SAHNE.olay = {}; (SAHNE_BETIK[SAHNE.key].olay || []).forEach(function (o) { if (o.t < t) SAHNE.olay[o.t] = 1; }); },
            durum: function () { return { on: SAHNE.on, t: SAHNE.t, key: SAHNE.key, bitti: SAHNE.bitti, fx: SAHNE.fx.length }; }
          };
        }, 0);
      })();
