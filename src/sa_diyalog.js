      // ---------- L18.2d Konuşma / altyazı sistemi (seslendirme yerine) ----------
      // HIKAYE_PLANI Bölüm 13. Kaynaklı ilkeler:
      //  · Konuşanı belirt, görsel gösterge ver, yazı boyutu %200'e kadar (Xbox Erişilebilirlik Kılavuzu XAG 104).
      //  · Daktilo hızı karakter başına 30–50 ms, ayarlanabilir; dokun = önce tamamla, sonra ilerle; kutu ekranın en çok ~%30'u
      //    (diyalog kutusu tasarım rehberi, abratabia.com; EarthBound yavaş/orta/hızlı ayarı).
      //  · Karakter başına "blip" sesi: boşluk ve noktalamada sessiz, noktalamada duraklama, aynı kelime her seferinde aynı perde
      //    (heyheythere "Dialogue Blips" geliştirici notları). Bizde blip harf başına değil ÜNLÜ başına çalar → hece ritmi.
      //  · Vurgu / dalga / titreme metin efektleri (çizgi roman ve konsol RPG geleneği; işaretleme *vurgu* ~dalga~ ^titreme^).
      // Bu dosya yalnız çizim ve zamanlamayı bilir; panel akışı sa_sayfa.js'tedir.
      var DY_HIZ = { yavas: 58, orta: 40, hizli: 24 };       // ms / harf
      var DY_OKU = { yavas: 9, orta: 12, hizli: 16 };         // okuma hızı (harf / sn) — çocuk okuru için yavaş taban
      var DY_SES = {
        // dalga, taban frekans, süre, düzey, perde yayılımı (yarım ton), formant (Hz), kayma, titreşim
        gunes: { w: "sawtooth", f: 520, d: .062, v: .085, yay: 5, fmt: 1220, glide: 1.12 },
        bulut: { w: "triangle", f: 390, d: .075, v: .09, yay: 3, fmt: 780, glide: 1.04 },
        murekkep: { w: "square", f: 720, d: .042, v: .052, yay: 7, fmt: 1750, glide: 1.18 },
        golge: { w: "sine", f: 265, d: .125, v: .065, yay: 2, fmt: 920, glide: .94, vib: 1 },
        kronikor: { w: "triangle", f: 310, d: .08, v: .075, yay: 2, fmt: 680, glide: .96 },
        makas: { w: "sawtooth", f: 220, d: .09, v: .07, yay: 4, fmt: 1500, glide: .84 },
        pirpir: { w: "sine", f: 860, d: .05, v: .06, yay: 6, fmt: 2100, glide: 1.24 },
        yanki: { w: "sine", f: 470, d: .1, v: .035, yay: 1, fmt: 1100, glide: .98 }
      };
      var DY_UNLU = /[aeıioöuüâîûAEIİOÖUÜ]/;
      function dyAyar() {
        var h = store.yaziHiz in DY_HIZ ? store.yaziHiz : "orta", b = [1, 1.5, 2].indexOf(store.yaziBoy) >= 0 ? store.yaziBoy : 1;
        return { hiz: h, ms: DY_HIZ[h], oku: DY_OKU[h], boy: b };
      }
      // işaretli metni parçala: [{c, ef, w}] (w = kelime sırası); işaretler görünmez
      var DY_CACHE = {};
      function dyParca(metin) {
        if (DY_CACHE[metin]) return DY_CACHE[metin];
        var out = [], ef = "", w = 0, onceki = " ";
        for (var i = 0; i < metin.length; i += 1) {
          var c = metin.charAt(i), e = c === "*" ? "vurgu" : c === "~" ? "dalga" : c === "^" ? "titre" : "";
          if (e) { ef = ef === e ? "" : e; continue; }
          if (/\s/.test(c) && !/\s/.test(onceki)) w += 1;
          out.push({ c: c, ef: ef, w: w }); onceki = c;
        }
        // her harfin görünme anı (ms): noktalamadan sonra duraklama
        var t = 0;
        out.forEach(function (p, j) {
          p.an = t;
          var dur = /[,;:]/.test(p.c) ? 5 : /[.!?]/.test(p.c) ? 9 : p.c === "…" ? 11 : /\s/.test(p.c) ? .6 : 1;
          if (/[.!?…]/.test(p.c) && out[j + 1] && /[.!?…]/.test(out[j + 1].c)) dur = .5;
          t += dur;
        });
        out.toplam = t;
        DY_CACHE[metin] = out; return out;
      }
      function dyDuz(metin) { return metin.replace(/[*~^]/g, ""); }
      // görünen harf sayısı (gerçek zamandan): ms/harf birimi × duraklama katsayıları
      function dyGorunen(P, gecenMs, ms) { var u = gecenMs / ms, n = 0; while (n < P.length && P[n].an <= u) n += 1; return n; }
      function dyBitisMs(P, ms) { return P.toplam * ms; }
      // kelimenin perdesi: aynı kelime hep aynı perde (karma)
      function dyKarma(s) { var h = 2166136261; for (var i = 0; i < s.length; i += 1) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0) / 4294967295; }
      // Celeste / Animal Crossing tarzı formant filtreli ve perde kaymalı karakter sesi
      function dyBlip(kim, P, i) {
        if (!soundEnabled || !P[i] || !DY_UNLU.test(P[i].c)) return;
        var S = DY_SES[kim] || DY_SES.bulut, kel = "", j;
        for (j = 0; j < P.length; j += 1) if (P[j].w === P[i].w) kel += P[j].c;
        var hece = 0; for (j = 0; j < i; j += 1) if (P[j].w === P[i].w && DY_UNLU.test(P[j].c)) hece += 1;
        var yt = Math.round((dyKarma(kel.toLowerCase() + hece) - .5) * 2 * S.yay), f = S.f * Math.pow(2, yt / 12);
        var glide = S.glide || 1.05;
        if (/[!]/.test(kel)) { f *= 1.09; glide = Math.max(glide, 1.16); }
        else if (/[?]/.test(kel) && hece > 0) { f *= 1.1; glide = 1.22; }
        else if (/[.]/.test(kel) && i > P.length - 5) glide = .92;
        try {
          var c = getAudio();
          if (!c) return;
          var t0 = c.currentTime, dur = S.d, v = S.v * (P[i].ef === "vurgu" ? 1.32 : 1);
          var osc = c.createOscillator(), flt = c.createBiquadFilter(), g = c.createGain();
          osc.type = S.w; osc.frequency.setValueAtTime(f, t0);
          osc.frequency.exponentialRampToValueAtTime(Math.max(80, f * glide), t0 + dur * .82);
          flt.type = "bandpass"; flt.frequency.setValueAtTime(S.fmt || 1000, t0); flt.Q.setValueAtTime(S.vib ? 2.2 : 3.2, t0);
          g.gain.setValueAtTime(.0001, t0); g.gain.linearRampToValueAtTime(v, t0 + .007);
          g.gain.exponentialRampToValueAtTime(.0001, t0 + dur);
          osc.connect(flt); flt.connect(g); g.connect(typeof sfxBus !== "undefined" && sfxBus ? sfxBus : c.destination);
          osc.start(t0); osc.stop(t0 + dur + .015);
          if (S.vib) {
            var o2 = c.createOscillator(), g2 = c.createGain();
            o2.type = "sine"; o2.frequency.setValueAtTime(f * 2, t0 + .018);
            g2.gain.setValueAtTime(.0001, t0 + .018); g2.gain.linearRampToValueAtTime(v * .28, t0 + .03);
            g2.gain.exponentialRampToValueAtTime(.0001, t0 + dur * 1.15);
            o2.connect(g2); g2.connect(typeof sfxBus !== "undefined" && sfxBus ? sfxBus : c.destination);
            o2.start(t0 + .018); o2.stop(t0 + dur * 1.2);
          }
        } catch (e) {}
      }
      // Nintendo / arcade UI ses efektleri (kutu açılma pop, satır ilerleme chime, tamamlama tıkı, şaşırma)
      function dySfx(tur) {
        if (!soundEnabled) return;
        try {
          var c = getAudio(); if (!c) return;
          var bus = typeof sfxBus !== "undefined" && sfxBus ? sfxBus : c.destination, t0 = c.currentTime;
          function p(f0, f1, dur, w, v, dt) {
            var o = c.createOscillator(), g = c.createGain(), s = t0 + (dt || 0);
            o.type = w || "triangle"; o.frequency.setValueAtTime(f0, s);
            if (f1 !== f0) o.frequency.exponentialRampToValueAtTime(Math.max(40, f1), s + dur);
            g.gain.setValueAtTime(.0001, s); g.gain.linearRampToValueAtTime(v, s + .006);
            g.gain.exponentialRampToValueAtTime(.0001, s + dur);
            o.connect(g); g.connect(bus); o.start(s); o.stop(s + dur + .015);
          }
          if (tur === "ac") p(300, 560, .055, "triangle", .075, 0);
          else if (tur === "tamam") p(540, 620, .028, "triangle", .045, 0);
          else if (tur === "ileri") { p(660, 660, .045, "triangle", .065, 0); p(880, 920, .075, "triangle", .07, .042); }
          else if (tur === "sasir") { p(280, 740, .09, "sawtooth", .055, 0); p(740, 520, .08, "triangle", .05, .085); }
          else if (tur === "yildiz") { p(784, 784, .08, "sine", .05, 0); p(988, 988, .08, "sine", .052, .055); p(1175, 1175, .09, "sine", .055, .11); p(1568, 1568, .18, "sine", .06, .165); }
          else if (tur === "sayfa") { p(240, 420, .09, "sine", .038, 0); p(420, 310, .1, "triangle", .03, .06); }
          else if (tur === "korku") { p(110, 52, .32, "sawtooth", .09, 0); p(680, 940, .11, "square", .045, .02); p(940, 410, .18, "sawtooth", .05, .11); }
          else if (tur === "sayfaCevir") {
            if (!c._kagitBuf) {
              var len = Math.round(c.sampleRate * .24), buf = c.createBuffer(1, len, c.sampleRate), ch = buf.getChannelData(0), prev = 0;
              for (var ki = 0; ki < len; ki += 1) { var n0 = Math.random() * 2 - 1; prev = prev * .55 + n0 * .45; ch[ki] = prev; }
              c._kagitBuf = buf;
            }
            var ns = c.createBufferSource(), flt = c.createBiquadFilter(), gn = c.createGain();
            ns.buffer = c._kagitBuf;
            flt.type = "bandpass"; flt.Q.setValueAtTime(1.5, t0);
            flt.frequency.setValueAtTime(900, t0); flt.frequency.exponentialRampToValueAtTime(2500, t0 + .1); flt.frequency.exponentialRampToValueAtTime(950, t0 + .23);
            gn.gain.setValueAtTime(.001, t0); gn.gain.linearRampToValueAtTime(.075, t0 + .04); gn.gain.exponentialRampToValueAtTime(.0005, t0 + .23);
            ns.connect(flt); flt.connect(gn); gn.connect(bus); ns.start(t0); ns.stop(t0 + .24);
            p(135, 68, .07, "sine", .042, .14);
          }
        } catch (e) {}
      }
      // karakter rengi: atölye tasarımı varsayılandan farklıysa tasarımın en canlı rengi, yoksa karakterin kimlik rengi
      var DY_KIMLIK = { gunes: "#f07438", bulut: "#48b4eb", murekkep: "#3b478f", golge: "#8b88d8", kronikor: "#c8963e", makas: "#963028", pirpir: "#5cd87a", yanki: "#b9a596" };
      function dyDoygun(hex) {
        var m = /^#?([0-9a-f]{6})$/i.exec(hex || ""); if (!m) return -1;
        var n = parseInt(m[1], 16), r = (n >> 16) / 255, g = (n >> 8 & 255) / 255, b = (n & 255) / 255, mx = Math.max(r, g, b), mn = Math.min(r, g, b);
        return mx === 0 ? 0 : (mx - mn) / mx * (.4 + mx * .6);
      }
      function dyRenk(kim) {
        if (kim !== "gunes" && kim !== "bulut") return DY_KIMLIK[kim] || "#6a5a7a";
        try {
          var L = hdHeroLook(kim), D = HD_DEF[kim];
          if (L && (L.hair !== D.hair || L.cloth !== D.cloth)) {
            var aday = [L.cloth, L.hair, L.pants].filter(Boolean).sort(function (a, b) { return dyDoygun(b) - dyDoygun(a); })[0];
            if (dyDoygun(aday) > .25) return aday;
          }
        } catch (e) {}
        return DY_KIMLIK[kim];
      }
      function dyAd(kim) {
        if (kim === "gunes" || kim === "bulut") return NM(kim);
        return sCev(kim === "murekkep" ? "Mürekkep" : kim === "golge" ? "Kül" : kim === "kronikor" ? "Demirgaga" : kim === "makas" ? "Kırpık" : kim === "pirpir" ? "Pırpır" : "Yankı");
      }
      function dyKoyu(hex) { var d = dyDoygun(hex), m = /^#?([0-9a-f]{6})$/i.exec(hex || ""); if (!m) return true; var n = parseInt(m[1], 16); return ((n >> 16) * .299 + (n >> 8 & 255) * .587 + (n & 255) * .114) < 150 || d < 0; }

      // balon: titrek el çizgisi (her çizimde değil, satır başına sabit tohumla; kaynamayan, el yapımı kenar)
      function dyKenar(x, bx, by, bw, bh, rr, kuyruk, tohum, titrek, diken) {
        var nokta = [], adim = diken ? Math.max(10, diken * 1.25) : 16;
        var ekle = function (px, py) { var k = dyKarma(tohum + ":" + nokta.length) - .5; nokta.push([px + k * titrek, py + (dyKarma(tohum + "y" + nokta.length) - .5) * titrek]); };
        var yay = function (cx, cy, a0, a1) { for (var i = 0; i <= 4; i += 1) { var a = a0 + (a1 - a0) * i / 4; ekle(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr); } };
        var cizgi = function (x0, y0, x1, y1) { var n = Math.max(1, Math.round(Math.hypot(x1 - x0, y1 - y0) / adim)); for (var i = 1; i < n; i += 1) ekle(x0 + (x1 - x0) * i / n, y0 + (y1 - y0) * i / n); };
        yay(bx + rr, by + rr, Math.PI, Math.PI * 1.5); cizgi(bx + rr, by, bx + bw - rr, by);
        yay(bx + bw - rr, by + rr, -Math.PI / 2, 0); cizgi(bx + bw, by + rr, bx + bw, by + bh - rr);
        yay(bx + bw - rr, by + bh - rr, 0, Math.PI / 2);
        if (kuyruk) { cizgi(bx + bw - rr, by + bh, kuyruk[0] + kuyruk[3], by + bh); nokta.push([kuyruk[0] + kuyruk[3], by + bh]); nokta.push([kuyruk[1], kuyruk[2]]); nokta.push([kuyruk[0] - kuyruk[3] * .7, by + bh]); cizgi(kuyruk[0] - kuyruk[3] * .7, by + bh, bx + rr, by + bh); }
        else cizgi(bx + bw - rr, by + bh, bx + rr, by + bh);
        yay(bx + rr, by + bh - rr, Math.PI / 2, Math.PI); cizgi(bx, by + bh - rr, bx, by + rr);
        // bağırma/telaş balonu: kenar dikenli (çizgi roman "patlama" balonu); kuyruk noktaları dokunulmaz
        if (diken) {
          var mx = bx + bw / 2, my = by + bh / 2, kq = kuyruk ? [kuyruk[0] + kuyruk[3], kuyruk[1], kuyruk[0] - kuyruk[3] * .7] : [];
          x.beginPath();
          nokta.forEach(function (p, i) {
            var kuy = kuyruk && Math.abs(p[1] - (by + bh)) < 1 && kq.indexOf(p[0]) >= 0 || (kuyruk && p[0] === kuyruk[1] && p[1] === kuyruk[2]);
            var dx = p[0] - mx, dy = (p[1] - my) * bw / Math.max(1, bh), dl = Math.hypot(dx, dy) || 1, k = !kuy && i % 2 ? diken * (.7 + dyKarma(tohum + "d" + i) * .6) : 0;
            var X = p[0] + dx / dl * k, Y = p[1] + dy / dl * k * bh / Math.max(1, bw) * 1.6;
            if (i) x.lineTo(X, Y); else x.moveTo(X, Y);
          });
          x.closePath(); return;
        }
        x.beginPath(); x.moveTo(nokta[0][0], nokta[0][1]);
        for (var i = 1; i < nokta.length; i += 1) { var p = nokta[i - 1], q = nokta[i]; x.quadraticCurveTo(p[0], p[1], (p[0] + q[0]) / 2, (p[1] + q[1]) / 2); }
        x.closePath();
      }
      var DY_FONT = '"KL Baloo","Baloo 2",system-ui,-apple-system,"Segoe UI",sans-serif';
      var DY_SFX_FONT = '"KL Bangers",Impact,"Arial Black",sans-serif';
      // çizgi roman ses yazısı (FIRT!, HAP!): Bangers, kalın kontur, eğik, yaylanarak belirir
      function dySesYazi(x, metin, cx, cy, boy, u, renk, aci) {
        if (u <= 0 || u >= 1) return;
        var k = u < .18 ? sBack(u / .18) : 1, a = u > .7 ? 1 - (u - .7) / .3 : 1;
        x.save(); x.translate(cx, cy - u * boy * .4); x.rotate(aci || -.12); x.scale(k, k); x.globalAlpha = a;
        x.font = boy + "px " + DY_SFX_FONT; x.textAlign = "center"; x.textBaseline = "middle"; x.lineJoin = "round";
        x.lineWidth = boy * .22; x.strokeStyle = "#1a1030"; x.strokeText(metin, 0, 0);
        x.fillStyle = renk || "#ffd23f"; x.fillText(metin, 0, 0);
        x.fillStyle = "rgba(255,255,255,.45)"; x.save(); x.beginPath(); x.rect(-boy * 4, -boy * .6, boy * 8, boy * .45); x.clip(); x.fillText(metin, 0, 0); x.restore();
        x.restore();
      }
      // duygu simgeleri (L18.2e): ifade değişince başın üstünde zıplayan manga/çizgi roman işaretleri
      function dyDuyguCiz(x, tur, cx, cy, boy, u, t) {
        if (u <= 0 || u >= 1) return;
        var k = sinemaReduced ? 1 : (u < .22 ? sBack(u / .22) : 1), a = u > .74 ? 1 - (u - .74) / .26 : 1;
        var yuz = sinemaReduced ? 0 : (tur === "ter" ? u * boy * .55 : -Math.sin(u * Math.PI) * boy * .28);
        x.save(); x.translate(cx, cy + yuz); x.scale(k, k); x.globalAlpha = a;
        x.lineCap = "round"; x.lineJoin = "round";
        var r = boy * .5;
        if (tur === "unlem") {
          x.rotate(.12);
          x.lineWidth = r * .55; x.strokeStyle = "#1a1030";
          x.beginPath(); x.moveTo(0, -r * .95); x.lineTo(0, r * .2); x.stroke();
          x.beginPath(); x.arc(0, r * .72, r * .28, 0, 7); x.fillStyle = "#1a1030"; x.fill();
          x.lineWidth = r * .3; x.strokeStyle = "#ff4d5a";
          x.beginPath(); x.moveTo(0, -r * .95); x.lineTo(0, r * .2); x.stroke();
          x.fillStyle = "#ffd23f"; x.beginPath(); x.arc(0, r * .72, r * .16, 0, 7); x.fill();
        } else if (tur === "soru") {
          x.rotate(-.08);
          x.lineWidth = r * .52; x.strokeStyle = "#1a1030";
          x.beginPath(); x.arc(0, -r * .42, r * .46, 1.05 * Math.PI, .38 * Math.PI); x.lineTo(0, r * .22); x.stroke();
          x.fillStyle = "#1a1030"; x.beginPath(); x.arc(0, r * .72, r * .26, 0, 7); x.fill();
          x.lineWidth = r * .28; x.strokeStyle = "#b58cff";
          x.beginPath(); x.arc(0, -r * .42, r * .46, 1.05 * Math.PI, .38 * Math.PI); x.lineTo(0, r * .22); x.stroke();
          x.fillStyle = "#efe4ff"; x.beginPath(); x.arc(0, r * .72, r * .15, 0, 7); x.fill();
        } else if (tur === "ter") {
          x.beginPath(); x.moveTo(0, -r * .95); x.bezierCurveTo(r * .65, -r * .1, r * .62, r * .85, 0, r * .85);
          x.bezierCurveTo(-r * .62, r * .85, -r * .65, -r * .1, 0, -r * .95); x.closePath();
          x.fillStyle = "#5ec8ff"; x.fill(); x.lineWidth = r * .18; x.strokeStyle = "#1a1030"; x.stroke();
          x.fillStyle = "rgba(255,255,255,.78)"; x.beginPath(); x.ellipse(-r * .18, r * .05, r * .11, r * .24, -.25, 0, 7); x.fill();
        } else if (tur === "ofke") {
          var p = sinemaReduced ? 1 : 1 + Math.sin(t * 22) * .08; x.scale(p, p);
          [0, 1, 2, 3].forEach(function (q) {
            x.save(); x.rotate(q * Math.PI / 2 + .22);
            x.beginPath(); x.moveTo(r * .18, -r * .78); x.quadraticCurveTo(r * .22, -r * .22, r * .78, -r * .18);
            x.lineWidth = r * .36; x.strokeStyle = "#1a1030"; x.stroke();
            x.lineWidth = r * .18; x.strokeStyle = "#ff4455"; x.stroke();
            x.restore();
          });
        } else if (tur === "parilti") {
          [[0, 0, 1, 0], [-r * .85, -r * .5, .52, .4], [r * .8, r * .45, .45, .8]].forEach(function (s, idx) {
            var sp = sinemaReduced ? 1 : .82 + .25 * Math.sin(t * 14 + idx * 2);
            x.save(); x.translate(s[0], s[1]); x.rotate(s[3] + (sinemaReduced ? 0 : t * 1.4)); x.scale(s[2] * sp, s[2] * sp);
            x.beginPath(); for (var j = 0; j < 8; j += 1) { var ang = j * Math.PI / 4, rr = j % 2 ? r * .26 : r * .88; if (j) x.lineTo(Math.cos(ang) * rr, Math.sin(ang) * rr); else x.moveTo(Math.cos(ang) * rr, Math.sin(ang) * rr); }
            x.closePath(); x.fillStyle = idx ? "#fff2a8" : "#ffd23f"; x.fill(); x.lineWidth = r * .14; x.strokeStyle = "#1a1030"; x.stroke();
            x.restore();
          });
        } else if (tur === "nota") {
          var j = sinemaReduced ? 0 : Math.sin(t * 11) * r * .14;
          x.translate(0, j); x.rotate(-.12);
          x.strokeStyle = "#1a1030"; x.fillStyle = "#1a1030"; x.lineWidth = r * .36;
          x.beginPath(); x.moveTo(-r * .05, r * .42); x.lineTo(-r * .05, -r * .72); x.quadraticCurveTo(r * .58, -r * .52, r * .62, -r * .08); x.stroke();
          x.beginPath(); x.ellipse(-r * .3, r * .48, r * .38, r * .27, -.35, 0, 7); x.fill();
          x.strokeStyle = "#ff96d6"; x.fillStyle = "#ff96d6"; x.lineWidth = r * .18;
          x.beginPath(); x.moveTo(-r * .05, r * .42); x.lineTo(-r * .05, -r * .72); x.quadraticCurveTo(r * .58, -r * .52, r * .62, -r * .08); x.stroke();
          x.beginPath(); x.ellipse(-r * .3, r * .48, r * .26, r * .18, -.35, 0, 7); x.fill();
        } else if (tur === "ucnokta") {
          for (var d = 0; d < 3; d += 1) {
            var du = sKis((u - d * .08) / .18); if (du <= 0) continue;
            var dy = sinemaReduced ? 0 : -Math.sin(Math.min(1, du) * Math.PI) * r * .28;
            x.fillStyle = "#1a1030"; x.beginPath(); x.arc((d - 1) * r * .68, dy, r * .28, 0, 7); x.fill();
            x.fillStyle = "#f4ead7"; x.beginPath(); x.arc((d - 1) * r * .68, dy, r * .16, 0, 7); x.fill();
          }
        }
        x.restore();
      }
      // odak çizgileri (L18.2e): büyük olay anında merkezden dışa ışınsal çizgi roman vurgusu
      function dyOdakCiz(x, cx, cy, u, renk, tohum) {
        if (u <= 0 || u >= 1) return;
        var a = u < .18 ? u / .18 : 1 - (u - .18) / .82;
        var n = 24, r1 = 270 + u * 60, r2 = 980;
        x.save(); x.globalAlpha = a * (sinemaReduced ? .18 : .24); x.fillStyle = renk || "#fff4cc";
        for (var i = 0; i < n; i += 1) {
          var k = dyKarma((tohum || "o") + i), ang = i / n * Math.PI * 2 + (k - .5) * .12;
          var ic = r1 * (.78 + dyKarma((tohum || "o") + "r" + i) * .48), w = .012 + k * .022;
          x.beginPath();
          x.moveTo(cx + Math.cos(ang) * ic, cy + Math.sin(ang) * ic);
          x.lineTo(cx + Math.cos(ang - w) * r2, cy + Math.sin(ang - w) * r2);
          x.lineTo(cx + Math.cos(ang + w) * r2, cy + Math.sin(ang + w) * r2);
          x.closePath(); x.fill();
        }
        x.restore();
      }
