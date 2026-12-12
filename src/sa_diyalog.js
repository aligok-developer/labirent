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
        // dalga, taban frekans, süre, düzey, perde yayılımı (yarım ton), titreşim
        gunes: { w: "triangle", f: 560, d: .055, v: .045, yay: 5 },
        bulut: { w: "sine", f: 410, d: .07, v: .05, yay: 3 },
        murekkep: { w: "square", f: 780, d: .035, v: .022, yay: 7 },
        golge: { w: "sine", f: 235, d: .11, v: .028, yay: 2, vib: 1 },
        yanki: { w: "sine", f: 470, d: .09, v: .018, yay: 1 }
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
      function dyBlip(kim, P, i) {
        if (!soundEnabled || !P[i] || !DY_UNLU.test(P[i].c)) return;
        var S = DY_SES[kim] || DY_SES.bulut, kel = "", j;
        for (j = 0; j < P.length; j += 1) if (P[j].w === P[i].w) kel += P[j].c;
        var hece = 0; for (j = 0; j < i; j += 1) if (P[j].w === P[i].w && DY_UNLU.test(P[j].c)) hece += 1;
        var yt = Math.round((dyKarma(kel.toLowerCase() + hece) - .5) * 2 * S.yay), f = S.f * Math.pow(2, yt / 12);
        if (/[!]/.test(kel)) f *= 1.08; if (/[?]/.test(kel) && hece > 0) f *= 1.12;
        try {
          tone(f, S.d, S.w, S.v * (P[i].ef === "vurgu" ? 1.35 : 1));
          if (S.vib) tone(f * 1.5, S.d * .8, "sine", S.v * .35, .02);
        } catch (e) {}
      }
      // karakter rengi: atölye tasarımı varsayılandan farklıysa tasarımın en canlı rengi, yoksa karakterin kimlik rengi
      var DY_KIMLIK = { gunes: "#ff8a1f", bulut: "#3aa8ff", murekkep: "#3b2f8f", golge: "#9b6be0", yanki: "#b9a596" };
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
        return sCev(kim === "murekkep" ? "Mürekkep" : kim === "golge" ? "Gölge" : "Yankı");
      }
      function dyKoyu(hex) { var d = dyDoygun(hex), m = /^#?([0-9a-f]{6})$/i.exec(hex || ""); if (!m) return true; var n = parseInt(m[1], 16); return ((n >> 16) * .299 + (n >> 8 & 255) * .587 + (n & 255) * .114) < 150 || d < 0; }

      // balon: titrek el çizgisi (her çizimde değil, satır başına sabit tohumla; kaynamayan, el yapımı kenar)
      function dyKenar(x, bx, by, bw, bh, rr, kuyruk, tohum, titrek) {
        var nokta = [], adim = 16;
        var ekle = function (px, py) { var k = dyKarma(tohum + ":" + nokta.length) - .5; nokta.push([px + k * titrek, py + (dyKarma(tohum + "y" + nokta.length) - .5) * titrek]); };
        var yay = function (cx, cy, a0, a1) { for (var i = 0; i <= 4; i += 1) { var a = a0 + (a1 - a0) * i / 4; ekle(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr); } };
        var cizgi = function (x0, y0, x1, y1) { var n = Math.max(1, Math.round(Math.hypot(x1 - x0, y1 - y0) / adim)); for (var i = 1; i < n; i += 1) ekle(x0 + (x1 - x0) * i / n, y0 + (y1 - y0) * i / n); };
        yay(bx + rr, by + rr, Math.PI, Math.PI * 1.5); cizgi(bx + rr, by, bx + bw - rr, by);
        yay(bx + bw - rr, by + rr, -Math.PI / 2, 0); cizgi(bx + bw, by + rr, bx + bw, by + bh - rr);
        yay(bx + bw - rr, by + bh - rr, 0, Math.PI / 2);
        if (kuyruk) { cizgi(bx + bw - rr, by + bh, kuyruk[0] + kuyruk[3], by + bh); nokta.push([kuyruk[0] + kuyruk[3], by + bh]); nokta.push([kuyruk[1], kuyruk[2]]); nokta.push([kuyruk[0] - kuyruk[3] * .7, by + bh]); cizgi(kuyruk[0] - kuyruk[3] * .7, by + bh, bx + rr, by + bh); }
        else cizgi(bx + bw - rr, by + bh, bx + rr, by + bh);
        yay(bx + rr, by + bh - rr, Math.PI / 2, Math.PI); cizgi(bx, by + bh - rr, bx, by + rr);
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
