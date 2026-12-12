      // ===================== YENİ GÖRÜNÜM: kahraman çizimi (v2) =====================
      // Vektör "chibi" karakter. Gölgelendirme: her parça kendi dış çizgisi ve sağ-alt yarım ay
      // gölgesiyle (cel shading) çizilir; ışık sol üstten gelir. Göz bebeği kahramanın ışık renginde.
      // Hareket: yürüme döngüsü (bacak-kol salınımı, adım sekmesi, baş gecikmesi), saç yayı,
      // nefes, göz kırpma, etrafa bakma, çarpınca yüz buruşturma, kazanınca zıplama.
      // (0,0) ayakların ortası; s = karakterin boy birimi.
      function hdDrawChibi(x, look, a, s, now, eye, st) {
        // st: "v2" (keskin cel gölge) | "v3" (yumuşak boya gölgesi, renkli kenar ışığı, iri göz)
        var soft = st === "v3";
        var O = "#2a1838", lw = Math.max(1.2, s * (soft ? .026 : .03)), live = a.live;
        var rim = eye ? hdShade(eye, .55) : "#ffffff";
        var eyeC = eye || "#5a3a8a";
        var P = a.pers || { bob: 1, calm: 0 };
        var wAmt = a.walkAmt != null ? a.walkAmt : (a.moving ? 1 : 0);
        var walk = Math.sin(a.phase) * wAmt;               // yumuşak zarflı yürüme adımı
        var stepping = a.moving || wAmt > .06;
        var bv = stepping && live ? hdBob(a.tv || 0) * wAmt : 0;   // gövde yaylanması
        var bvH = stepping && live ? hdBob((a.tv || 0) - .09) * wAmt : 0;  // baş gövdeyi biraz geriden izler
        var br = live && !a.moving ? Math.sin(now / 640 + (P.calm ? 1.7 : 0)) : 0;
        var breathe = Math.tanh(br * 2.2) / Math.tanh(2.2); // nefeste uçlarda bekler, eşit salınım değil
        var cheer = a.cheer > 0, jump = cheer ? Math.abs(Math.sin(a.cheer * 7.5)) * s * .2 : 0;
        var hopY = a.hop > 0 ? Math.sin((1 - a.hop / .45) * Math.PI) * s * .07 : 0;
        var wince = a.sq > .18;
        var bob = (live ? bv * s * .03 * P.bob : 0) + jump + hopY;
        var back = a.dirY < 0, side = a.dirY === 0 && (a.moving || a.hold);
        var sw = a.hairO * s;
        var pants = hdShade(look.cloth, -.45), clothD = hdShade(look.cloth, -.2), skinD = hdShade(look.skin, -.16), hairD = hdShade(look.hair, -.28), hairL = hdShade(look.hair, .38);
        var lookX = live && !a.moving ? (a.lookX || 0) : 0;
        x.save();
        x.lineJoin = "round"; x.lineCap = "round"; x.lineWidth = lw; x.strokeStyle = O;
        x.translate(0, -bob);
        var sqx = 1 + a.sq * .16 + breathe * .006, sqy = 1 - a.sq * .2 + breathe * .012;
        x.scale(sqx * (1 - .16 * (a.turnK || 0)), sqy * (1 + .06 * (a.turnK || 0)));
        if (live && stepping && !back) x.rotate((side ? a.face * .09 * wAmt : 0) + walk * .02);
        // parça: dolgu + sağ-alt yarım ay gölge + dış çizgi
        function part(path, fill, dark, gx, gy, gr) {
          path(); x.fillStyle = fill; x.fill();
          if (dark && !soft) { x.save(); path(); x.clip(); x.fillStyle = dark; x.beginPath(); x.arc(gx, gy, gr, 0, 7); x.fill(); x.restore(); }
          if (dark && soft) {
            x.save(); path(); x.clip();
            // yumuşak gölge: sağ-alttan yayılan degrade
            var g = x.createRadialGradient(gx, gy, 0, gx, gy, gr * 1.35);
            g.addColorStop(0, dark); g.addColorStop(.55, hdAlpha(dark, .55)); g.addColorStop(1, hdAlpha(dark, 0));
            x.fillStyle = g; x.fillRect(gx - gr * 2, gy - gr * 2, gr * 4, gr * 4);
            // sol üstte kahramanın ışık renginde ince kenar ışığı
            if (fill !== look.skin) {
              x.translate(lw * 1.3, lw * 1.1); path(); x.translate(-lw * 1.3, -lw * 1.1);
              x.lineWidth = lw * 1.5; x.strokeStyle = hdAlpha(rim, .32); x.globalCompositeOperation = "screen"; x.stroke(); x.globalCompositeOperation = "source-over";
            }
            x.restore();
          }
          path(); x.lineWidth = lw; x.strokeStyle = soft ? hdShade(fill, -.62) : O; x.stroke(); x.strokeStyle = O;
        }
        function ell(cx, cy, rx, ry, rot) { return function () { x.beginPath(); x.ellipse(cx, cy, rx, ry, rot || 0, 0, 7); }; }
        function rr(X, Y, w, h, r) { return function () { hdRR(x, X, Y, w, h, r); }; }
        // ---- arka saç (uzun saç ve at kuyruğu başın arkasında kalır) ----
        if (look.hairStyle === "uzun") {
          var hb = function () {
            x.beginPath(); x.moveTo(-s * .29, -s * .86);
            x.bezierCurveTo(-s * .38 - sw * .5, -s * .66, -s * .36 - sw, -s * .48, -s * .3 - sw * 1.2, -s * .36);
            x.quadraticCurveTo(-s * .2 - sw, -s * .32, -s * .12 - sw, -s * .37);
            x.quadraticCurveTo(0 - sw, -s * .31, s * .12 - sw, -s * .37);
            x.quadraticCurveTo(s * .2 - sw, -s * .32, s * .3 - sw * 1.2, -s * .36);
            x.bezierCurveTo(s * .36 - sw, -s * .48, s * .38 - sw * .5, -s * .66, s * .29, -s * .86);
            x.closePath();
          };
          part(hb, look.hair, hairD, s * .25 - sw, -s * .3, s * .3);
        }
        if (look.hairStyle === "at" && !back) {
          x.save(); x.translate(s * .2, -s * .98); x.rotate(.5 - sw * 4 + (live ? Math.sin(now / 320) * .07 : 0));
          part(ell(s * .02, s * .16, s * .09, s * .22, .1), look.hair, hairD, s * .1, s * .3, s * .16);
          x.restore();
        }
        // ---- bacaklar ----
        var legA = (live ? .55 : .3) * walk, sp = stepping ? Math.sin(Math.PI * (a.dist || 0)) * wAmt : 0, lift = live ? Math.max(0, sp) * s * .042 : 0, lift2 = live ? Math.max(0, -sp) * s * .042 : 0;
        function leg(sx, ang, up) {
          x.save(); x.translate(sx, -s * .27); x.rotate(ang);
          part(rr(-s * .055, 0, s * .11, s * .2 - up, s * .045), pants, hdShade(pants, -.25), s * .07, s * .15, s * .1);
          part(ell(s * .012, s * .205 - up, s * .078, s * .05), "#f4f1ec", "#c9c2d6", s * .04, s * .26 - up, s * .06);
          x.fillStyle = look.cloth; x.fillRect(-s * .066, s * .225 - up, s * .156, s * .018);
          x.restore();
        }
        if (side) { leg(s * .01, -legA * 1.3, lift2); leg(-s * .01, legA * 1.3, lift); }
        else { leg(-s * .085, legA * .28, lift2 + Math.max(0, live ? -walk * s * .028 : 0)); leg(s * .085, -legA * .28, lift + Math.max(0, live ? walk * s * .028 : 0)); }
        // ---- kanatlar (gövdenin arkasında) ----
        if (look.acc === "kanat" && typeof stilDrawWings === "function") stilDrawWings(x, s, side, a.face, now, live);
        // ---- kollar (arkadaki kol gövdeden önce) ----
        var armSw = cheer ? 0 : (live ? walk * .7 : 0);
        function arm(sx, ang, front) {
          x.save(); x.translate(sx, -s * .47); x.rotate(ang);
          part(rr(-s * .05, -s * .02, s * .1, s * .21, s * .05), front ? look.cloth : clothD, hdShade(look.cloth, -.32), s * .06, s * .16, s * .09);
          part(ell(0, s * .21, s * .052, s * .05), look.skin, skinD, s * .03, s * .24, s * .05);
          x.restore();
        }
        var armL = cheer ? 2.5 + Math.sin(a.cheer * 15) * .2 : -armSw + .12, armR = cheer ? -2.5 - Math.sin(a.cheer * 15) * .2 : armSw - .12;
        // L18.2 sahne pozları: yönetmen kol açısını verebilir (yalnız hikâye sahnelerinde dolu; oyunda boş)
        if (a.kolL != null) armL = a.kolL;
        if (a.kolR != null) armR = a.kolR;
        if (side) arm(-s * .02, a.face > 0 ? -armSw * .9 : armSw * .9, false);
        else arm(-s * .19, armL, true);
        // ---- etek / cüppe eteği ----
        if (look.skirt) {
          part(function () {
            x.beginPath();
            x.moveTo(-s * .185, -s * .27); x.lineTo(s * .185, -s * .27);
            x.lineTo(s * .26, -s * .12); x.quadraticCurveTo(0, -s * .09, -s * .26, -s * .12);
            x.closePath();
          }, look.cloth, clothD, s * .22, -s * .12, s * .24);
        }
        // ---- gövde (kapüşonlu üst) ----
        var torso = function () {
          x.beginPath(); x.moveTo(-s * .16, -s * .52); x.lineTo(s * .16, -s * .52);
          x.quadraticCurveTo(s * .21, -s * .5, s * .2, -s * .4); x.lineTo(s * .205, -s * .27);
          x.quadraticCurveTo(s * .2, -s * .22, s * .15, -s * .22); x.lineTo(-s * .15, -s * .22);
          x.quadraticCurveTo(-s * .2, -s * .22, -s * .205, -s * .27); x.lineTo(-s * .2, -s * .4);
          x.quadraticCurveTo(-s * .21, -s * .5, -s * .16, -s * .52); x.closePath();
        };
        x.save(); if (side) x.scale(.82, 1);
        part(torso, look.cloth, clothD, s * .2, -s * .24, s * .2);
        if (!back) {
          // yaka, fermuar, cep
          x.fillStyle = "#fbf7f2"; x.beginPath(); x.moveTo(-s * .07, -s * .52); x.quadraticCurveTo(0, -s * .44, s * .07, -s * .52); x.closePath(); x.fill(); x.stroke();
          x.strokeStyle = hdShade(look.cloth, -.38); x.lineWidth = lw * .8; x.beginPath(); x.moveTo(0, -s * .46); x.lineTo(0, -s * .23); x.stroke();
          x.beginPath(); x.moveTo(-s * .12, -s * .33); x.quadraticCurveTo(0, -s * .3, s * .12, -s * .33); x.stroke();
          x.strokeStyle = O; x.lineWidth = lw;
        } else {
          x.fillStyle = clothD; x.beginPath(); x.ellipse(0, -s * .47, s * .13, s * .06, 0, 0, 7); x.fill(); x.stroke();
        }
        x.fillStyle = hdShade(look.cloth, -.3); x.fillRect(-s * .19, -s * .255, s * .38, s * .03);
        x.restore();
        if (side) arm(s * .02, a.face > 0 ? armSw * .9 : -armSw * .9, true);
        else arm(s * .19, armR, true);
        // ---- baş (hareket ederken hafif gecikir) ----
        var lag = live ? (a.moving && side ? -a.face * s * .012 : 0) + Math.sin(now / 760) * s * .004 : 0;
        x.save(); x.translate(lag, live && a.moving ? -(bvH - bv) * s * .014 * P.bob : 0);
        var hx = 0, hy = -s * .755;
        var head = function () { x.beginPath(); x.ellipse(hx, hy, s * .275, s * .255, 0, 0, 7); };
        part(head, look.skin, skinD, hx + s * .3, hy + s * .22, s * .24);
        var fx = side ? a.face * s * .06 : lookX * s * .04;
        // L18.2 yüz ifadesi (yalnız hikâye sahnelerinde dolu): sevinc, mutlu, uzgun, saskin, kizgin, kararli, utangac; a.agiz 0–1 konuşma
        var ifd = a.ifade || "", happyE = cheer || ifd === "sevinc", agiz = a.agiz || 0;
        var bt = ifd === "kizgin" ? .022 : ifd === "kararli" ? .01 : ifd === "uzgun" ? -.018 : ifd === "utangac" ? -.008 : 0;
        var bUp = ifd === "saskin" ? s * .032 : ifd === "uzgun" ? s * .008 : 0;
        if (!back) {
          // kulaklar
          if (!side) { x.fillStyle = look.skin; [-1, 1].forEach(function (k) { x.beginPath(); x.ellipse(k * s * .27, hy + s * .03, s * .04, s * .055, 0, 0, 7); x.fill(); x.stroke(); }); part(head, look.skin, skinD, hx + s * .3, hy + s * .22, s * .24); }
          // yanaklar
          x.fillStyle = ifd === "utangac" ? "rgba(255,90,130,.75)" : "rgba(255,120,150,.45)";
          [-1, 1].forEach(function (k) { if (side && k !== a.face) return; x.beginPath(); x.ellipse(fx + k * s * .165, hy + s * .085, s * .05 * (ifd === "utangac" ? 1.3 : 1), s * .028, 0, 0, 7); x.fill(); });
          // gözler
          var ey = hy + s * .02, ex = s * .105;
          [-1, 1].forEach(function (k) {
            if (side && k !== a.face) return;
            var cx = fx + k * ex * (side ? .7 : 1);
            if (a.blink > 0 || (happyE && !wince)) {
              x.strokeStyle = O; x.lineWidth = lw * 1.1; x.beginPath();
              if (happyE) { x.moveTo(cx - s * .045, ey + s * .01); x.quadraticCurveTo(cx, ey - s * .05, cx + s * .045, ey + s * .01); }
              else { x.moveTo(cx - s * .045, ey); x.quadraticCurveTo(cx, ey + s * .025, cx + s * .045, ey); }
              x.stroke(); return;
            }
            if (wince) { x.strokeStyle = O; x.lineWidth = lw * 1.1; x.beginPath(); x.moveTo(cx - s * .04 * k, ey - s * .03); x.lineTo(cx + s * .035 * k, ey); x.lineTo(cx - s * .04 * k, ey + s * .03); x.stroke(); return; }
            var ek = (soft ? 1.16 : 1) * (ifd === "saskin" ? 1.22 : 1);
            x.fillStyle = O; x.beginPath(); x.ellipse(cx, ey, s * .052 * ek, s * .07 * ek, 0, 0, 7); x.fill();
            var gi = x.createLinearGradient(0, ey - s * .06, 0, ey + s * .06); gi.addColorStop(0, hdShade(eyeC, -.35)); gi.addColorStop(1, hdShade(eyeC, .25));
            x.fillStyle = gi; x.beginPath(); x.ellipse(cx + lookX * s * .012, ey + s * .008 * ek, s * .038 * ek, s * .054 * ek, 0, 0, 7); x.fill();
            if (soft) { x.fillStyle = hdAlpha(rim, .55); x.beginPath(); x.ellipse(cx + lookX * s * .012, ey + s * .04 * ek, s * .026 * ek, s * .014 * ek, 0, 0, 7); x.fill(); }
            x.fillStyle = "#fff"; x.beginPath(); x.ellipse(cx - s * .016 * ek + lookX * s * .01, ey - s * .025 * ek, s * .019 * ek, s * .023 * ek, 0, 0, 7); x.fill();
            x.beginPath(); x.arc(cx + s * .018, ey + s * .026, s * .009, 0, 7); x.fill();
            x.strokeStyle = O; x.lineWidth = lw * (soft ? 1.6 : 1.2); x.beginPath(); x.moveTo(cx - s * .058 * ek, ey - s * .045 * ek); x.quadraticCurveTo(cx, ey - s * .088 * ek, cx + s * .058 * ek, ey - s * .05 * ek); x.stroke(); x.lineWidth = lw;
          });
          // kaşlar
          x.strokeStyle = hairD; x.lineWidth = lw * .95;
          [-1, 1].forEach(function (k) { if (side && k !== a.face) return; var cx = fx + k * ex * (side ? .7 : 1), by = hy - s * .085 - (cheer ? s * .02 : 0) - bUp, ib = (k < 0 ? -bt : bt) * s; x.beginPath(); x.moveTo(cx - s * .04, by + (wince ? k * s * .012 : 0) + ib); x.quadraticCurveTo(cx, by - s * .018, cx + s * .04, by - (wince ? k * s * .012 : 0) - ib); x.stroke(); });
          // ağız
          x.strokeStyle = O; x.lineWidth = lw * .9;
          var mx = fx + (side ? a.face * s * .03 : 0), my = hy + s * .115;
          if (agiz > .05 && !cheer) { x.fillStyle = "#b8324f"; x.beginPath(); x.ellipse(mx, my + s * .008, s * (ifd === "saskin" ? .022 : .03), s * (.006 + .03 * agiz), 0, 0, 7); x.fill(); x.stroke(); }
          else if (ifd === "saskin") { x.fillStyle = "#b8324f"; x.beginPath(); x.ellipse(mx, my + s * .01, s * .02, s * .028, 0, 0, 7); x.fill(); x.stroke(); }
          else if (ifd === "uzgun") { x.beginPath(); x.moveTo(mx - s * .032, my + s * .018); x.quadraticCurveTo(mx, my - s * .016, mx + s * .032, my + s * .018); x.stroke(); }
          else if (ifd === "kizgin") { x.beginPath(); x.moveTo(mx - s * .03, my + s * .012); x.lineTo(mx + s * .03, my + s * .006); x.stroke(); }
          else if (ifd === "kararli") { x.beginPath(); x.moveTo(mx - s * .03, my); x.quadraticCurveTo(mx + s * .005, my + s * .016, mx + s * .036, my - s * .012); x.stroke(); }
          else if (ifd === "mutlu" || ifd === "utangac") { x.beginPath(); x.moveTo(mx - s * .042, my - s * .008); x.quadraticCurveTo(mx, my + s * .042, mx + s * .042, my - s * .008); x.stroke(); }
          else if (cheer || ifd === "sevinc") { x.fillStyle = "#b8324f"; x.beginPath(); x.moveTo(mx - s * .05, my - s * .01); x.quadraticCurveTo(mx, my + s * .075, mx + s * .05, my - s * .01); x.closePath(); x.fill(); x.stroke(); x.fillStyle = "#ff8fa8"; x.beginPath(); x.ellipse(mx, my + s * .03, s * .022, s * .012, 0, 0, 7); x.fill(); }
          else if (wince) { x.beginPath(); x.moveTo(mx - s * .03, my + s * .01); x.lineTo(mx - s * .01, my - s * .005); x.lineTo(mx + s * .01, my + s * .01); x.lineTo(mx + s * .03, my - s * .005); x.stroke(); }
          else if (a.moving) { x.fillStyle = "#b8324f"; x.beginPath(); x.ellipse(mx, my + s * .005, s * .018, s * .014, 0, 0, 7); x.fill(); x.stroke(); }
          else { x.beginPath(); x.moveTo(mx - s * .03, my - s * .005); x.quadraticCurveTo(mx, my + s * .025, mx + s * .03, my - s * .005); x.stroke(); }
          x.strokeStyle = O; x.lineWidth = lw;
        }
        // ---- ön saç ----
        hdHairFront(x, look, s, hx, hy, sw, back, side, a, now, live, hairD, hairL, O, lw, part);
        // ---- aksesuar ----
        if (typeof stilDrawHeadAcc === "function") stilDrawHeadAcc(x, look, s, hx, hy, fx, back, side, a.face, O, lw, part, ell);
        x.restore();
        x.restore();
      }
      function hdAlpha(hex, a) { var n = parseInt(hex.slice(1), 16); return "rgba(" + (n >> 16) + "," + (n >> 8 & 255) + "," + (n & 255) + "," + a + ")"; }
      function hdHairFront(x, look, s, hx, hy, sw, back, side, a, now, live, hairD, hairL, O, lw, part) {
        var st = look.hairStyle, f = side ? a.face : 0;
        var cap;
        if (back) {
          cap = function () { x.beginPath(); x.ellipse(hx, hy - s * .02, s * .295, s * .28, 0, 0, 7); };
          part(cap, look.hair, hairD, hx + s * .2, hy + s * .2, s * .3);
          x.strokeStyle = hairD; x.lineWidth = lw * .8; x.beginPath(); x.moveTo(hx, hy - s * .28); x.quadraticCurveTo(hx - s * .05, hy, hx - s * .02, hy + s * .2); x.moveTo(hx - s * .14, hy - s * .22); x.quadraticCurveTo(hx - s * .2, hy, hx - s * .16, hy + s * .16); x.moveTo(hx + s * .14, hy - s * .22); x.quadraticCurveTo(hx + s * .18, hy, hx + s * .15, hy + s * .16); x.stroke();
          x.strokeStyle = O; x.lineWidth = lw;
          if (st === "at") { x.save(); x.translate(hx, hy - s * .1); x.rotate(-sw * 4 + (live ? Math.sin(now / 320) * .08 : 0)); part(function () { x.beginPath(); x.ellipse(0, s * .2, s * .1, s * .2, 0, 0, 7); }, look.hair, hairD, s * .08, s * .32, s * .14); x.restore(); }
          if (st === "topuz") part(function () { x.beginPath(); x.arc(hx, hy - s * .28, s * .1, 0, 7); }, look.hair, hairD, hx + s * .07, hy - s * .22, s * .09);
          return;
        }
        if (st === "diken") {
          cap = function () {
            x.beginPath(); x.moveTo(hx - s * .285, hy + s * .02);
            x.lineTo(hx - s * .32 - sw, hy - s * .15); x.lineTo(hx - s * .26 - sw, hy - s * .2); x.lineTo(hx - s * .29 - sw, hy - s * .3);
            x.lineTo(hx - s * .17 - sw, hy - s * .3); x.lineTo(hx - s * .16 - sw * 1.2, hy - s * .4); x.lineTo(hx - s * .05 - sw, hy - s * .33);
            x.lineTo(hx + s * .02 - sw * 1.2, hy - s * .43); x.lineTo(hx + s * .09 - sw, hy - s * .33); x.lineTo(hx + s * .2 - sw * 1.2, hy - s * .38);
            x.lineTo(hx + s * .2 - sw, hy - s * .27); x.lineTo(hx + s * .31 - sw, hy - s * .24); x.lineTo(hx + s * .27 - sw, hy - s * .13);
            x.lineTo(hx + s * .29, hy + s * .02);
            x.quadraticCurveTo(hx + s * .2, hy - s * .1, hx + s * .14 + f * s * .03, hy - s * .07);
            x.lineTo(hx + s * .1 + f * s * .03, hy - s * .13); x.lineTo(hx + s * .04 + f * s * .03, hy - s * .06);
            x.lineTo(hx - s * .02 + f * s * .03, hy - s * .14); x.lineTo(hx - s * .08 + f * s * .03, hy - s * .06);
            x.lineTo(hx - s * .14 + f * s * .03, hy - s * .12); x.quadraticCurveTo(hx - s * .22, hy - s * .08, hx - s * .285, hy + s * .02);
            x.closePath();
          };
        } else if (st === "kıvırcık") {
          cap = function () {
            x.beginPath();
            var pts = [[-.27, -.02], [-.3, -.14], [-.25, -.26], [-.14, -.33], [0, -.36], [.14, -.33], [.25, -.26], [.3, -.14], [.27, -.02]];
            x.moveTo(hx + pts[0][0] * s, hy + pts[0][1] * s);
            for (var i = 1; i < pts.length; i += 1) { var p0 = pts[i - 1], p1 = pts[i]; x.quadraticCurveTo(hx + (p0[0] + p1[0]) * .5 * s * 1.18 - sw * .4, hy + (p0[1] + p1[1]) * .5 * s * 1.18, hx + p1[0] * s - sw * .3, hy + p1[1] * s); }
            x.quadraticCurveTo(hx + s * .16, hy - s * .1, hx + s * .08, hy - s * .14); x.quadraticCurveTo(hx, hy - s * .08, hx - s * .08, hy - s * .14); x.quadraticCurveTo(hx - s * .16, hy - s * .1, hx - s * .27, hy - s * .02);
            x.closePath();
          };
        } else {
          // uzun, at, topuz: yumuşak kâkül + yan tutamlar
          var sideLong = st === "uzun";
          cap = function () {
            x.beginPath(); x.moveTo(hx - s * .29, hy + (sideLong ? s * .2 : s * .04));
            x.bezierCurveTo(hx - s * .34, hy - s * .18, hx - s * .22, hy - s * .34, hx, hy - s * .34);
            x.bezierCurveTo(hx + s * .22, hy - s * .34, hx + s * .34, hy - s * .18, hx + s * .29, hy + (sideLong ? s * .2 : s * .04));
            x.quadraticCurveTo(hx + s * .24 - sw * .5, hy + (sideLong ? s * .02 : -s * .02), hx + s * .22, hy - s * .1);
            x.quadraticCurveTo(hx + s * .16 + f * s * .03 - sw * .3, hy - s * .02, hx + s * .1 + f * s * .03, hy - s * .1);
            x.quadraticCurveTo(hx + s * .03 + f * s * .03 - sw * .3, hy - s * .03, hx - s * .03 + f * s * .03, hy - s * .12);
            x.quadraticCurveTo(hx - s * .1 + f * s * .03 - sw * .3, hy - s * .02, hx - s * .16 + f * s * .03, hy - s * .1);
            x.quadraticCurveTo(hx - s * .24 - sw * .5, hy + (sideLong ? s * .02 : -s * .02), hx - s * .29, hy + (sideLong ? s * .2 : s * .04));
            x.closePath();
          };
        }
        part(cap, look.hair, hairD, hx + s * .26, hy + s * .02, s * .26);
        // parlak saç halkası
        x.strokeStyle = hairL; x.lineWidth = lw * 1.4;
        x.beginPath(); x.moveTo(hx - s * .17, hy - s * .25); x.quadraticCurveTo(hx - s * .05, hy - s * .31, hx + s * .06, hy - s * .29); x.stroke();
        x.lineWidth = lw * .9; x.beginPath(); x.moveTo(hx + s * .1, hy - s * .28); x.lineTo(hx + s * .14, hy - s * .26); x.stroke();
        x.strokeStyle = O; x.lineWidth = lw;
        if (st === "topuz") part(function () { x.beginPath(); x.arc(hx + s * .02, hy - s * .38, s * .1, 0, 7); }, look.hair, hairD, hx + s * .09, hy - s * .32, s * .09);
      }
      // --- Klasik Chibi (v1): sade dış çizgili chibi karakter ---
      function hdDrawChibiV1(x, look, a, s, now) {
        var O = "#1b1230", lw = Math.max(1.4, s * .034), live = a.live;
        var wAmt = a.walkAmt != null ? a.walkAmt : (a.moving ? 1 : 0);
        var walk = Math.sin(a.phase) * wAmt, walk2 = Math.abs(walk);
        var breathe = live && !a.moving ? Math.sin(now / 520) * .012 : 0;
        var cheerJ = a.cheer > 0 ? Math.abs(Math.sin(a.cheer * 9)) * s * .22 : 0;
        var bob = (live ? walk2 * s * .05 : 0) + cheerJ;
        var lean = live && a.dirY === 0 ? a.face * .07 * wAmt : 0;
        var back = a.dirY < 0, side = a.dirY === 0 && (a.moving || a.hold);
        var pants = hdShade(look.cloth, -.5), sw = a.hairO * s;
        x.save(); x.lineJoin = "round"; x.lineCap = "round"; x.strokeStyle = O; x.lineWidth = lw;
        x.translate(0, -bob);
        x.scale(1 + a.sq * .18 + breathe * .3, 1 - a.sq * .22 + breathe);
        x.rotate(lean);
        function R(px, py, w, h, r, f) { hdRR(x, px, py, w, h, r); x.fillStyle = f; x.fill(); x.stroke(); }
        if (look.hairStyle === "uzun") { x.beginPath(); x.moveTo(-s * .3, -s * .95); x.quadraticCurveTo(-s * .4 - sw * .6, -s * .55, -s * .27 - sw, -s * .4); x.lineTo(s * .27 - sw, -s * .4); x.quadraticCurveTo(s * .4 - sw * .6, -s * .55, s * .3, -s * .95); x.closePath(); x.fillStyle = look.hair; x.fill(); x.stroke(); }
        if (look.hairStyle === "at") { x.save(); x.translate(0, -s * .95); x.rotate(-sw * 3 + (live ? Math.sin(now / 300) * .05 : 0)); x.beginPath(); x.ellipse(s * .02 - sw, s * .12, s * .1, s * .24, 0, 0, 7); x.fillStyle = look.hair; x.fill(); x.stroke(); x.restore(); }
        var legA = live ? walk * .58 : walk * .3;
        function leg(sx, ang, liftPx) { x.save(); x.translate(sx, -s * .24 - (liftPx || 0)); x.rotate(ang); R(-s * .07, 0, s * .14, s * .24, s * .05, pants); x.fillStyle = O; hdRR(x, -s * .08, s * .18, s * .16, s * .07, s * .03); x.fill(); x.restore(); }
        if (side) { leg(-s * .01, legA * 1.15); leg(s * .01, -legA * 1.15); }
        else { leg(-s * .1, legA * .25, live ? Math.max(0, -walk) * s * .035 : 0); leg(s * .1, -legA * .25, live ? Math.max(0, walk) * s * .035 : 0); }
        if (look.acc === "kanat" && typeof stilDrawWings === "function") stilDrawWings(x, s, side, a.face, now, live);
        function arm(sx, ang) { x.save(); x.translate(sx, -s * .48); x.rotate(ang); R(-s * .06, 0, s * .12, s * .23, s * .06, look.cloth); x.beginPath(); x.arc(0, s * .23, s * .055, 0, 7); x.fillStyle = look.skin; x.fill(); x.stroke(); x.restore(); }
        var armA = a.cheer > 0 ? -2.6 : (live ? -walk * .65 : 0);
        if (side) arm(-s * .02, -armA); else arm(-s * .22, a.cheer > 0 ? 2.6 : -armA);
        x.save(); if (side) x.scale(.84, 1);
        if (look.skirt) {
          x.beginPath(); x.moveTo(-s * .21, -s * .26); x.lineTo(s * .21, -s * .26); x.lineTo(s * .29, -s * .1); x.lineTo(-s * .29, -s * .1); x.closePath();
          x.fillStyle = look.cloth; x.fill(); x.stroke();
        }
        R(-s * .2, -s * .53, s * .4, s * .33, s * .1, look.cloth);
        if (!back && !side) { x.fillStyle = hdShade(look.cloth, .35); x.fillRect(-s * .045, -s * .5, s * .09, s * .27); }
        x.fillStyle = hdShade(look.cloth, -.22); x.fillRect(-s * .19, -s * .27, s * .38, s * .04);
        x.restore();
        if (side) arm(s * .02, armA); else arm(s * .22, armA);
        var lag = live ? (a.moving && a.dirY === 0 ? -a.face * s * .015 : 0) + Math.sin(now / 700) * s * .004 : 0;
        x.save(); x.translate(lag, 0);
        x.beginPath(); x.arc(0, -s * .78, s * .27, 0, 7); x.fillStyle = look.skin; x.fill(); x.stroke();
        if (!back) {
          var ex = side ? a.face * s * .05 : 0;
          x.fillStyle = O;
          if (a.blink > 0) { x.beginPath(); x.moveTo(-s * .14 + ex, -s * .74); x.lineTo(-s * .06 + ex, -s * .74); x.moveTo(s * .06 + ex, -s * .74); x.lineTo(s * .14 + ex, -s * .74); x.stroke(); }
          else {
            x.beginPath(); x.ellipse(-s * .1 + ex, -s * .74, s * .036, s * .052, 0, 0, 7); x.fill(); x.beginPath(); x.ellipse(s * .1 + ex, -s * .74, s * .036, s * .052, 0, 0, 7); x.fill();
            x.fillStyle = "#fff"; x.beginPath(); x.arc(-s * .09 + ex, -s * .757, s * .014, 0, 7); x.fill(); x.beginPath(); x.arc(s * .11 + ex, -s * .757, s * .014, 0, 7); x.fill();
          }
          x.fillStyle = "rgba(255,110,140,.45)"; x.beginPath(); x.ellipse(-s * .17 + ex, -s * .665, s * .045, s * .025, 0, 0, 7); x.fill(); x.beginPath(); x.ellipse(s * .17 + ex, -s * .665, s * .045, s * .025, 0, 0, 7); x.fill();
          x.strokeStyle = O; x.lineWidth = lw * .8; x.beginPath();
          if (a.cheer > 0) { x.arc(ex, -s * .67, s * .06, .1, 3.04); x.fillStyle = "#b8324f"; x.fill(); } else x.arc(ex, -s * .66, s * .04, .2, 2.9);
          x.stroke();
        }
        x.lineWidth = lw; x.strokeStyle = O; x.beginPath();
        if (look.hairStyle === "diken") { x.moveTo(-s * .28, -s * .76); x.lineTo(-s * .3 - sw, -s * .96); x.lineTo(-s * .18 - sw, -s * 1.04); x.lineTo(-s * .08 - sw, -s * 1.11); x.lineTo(s * .04 - sw, -s * 1.07); x.lineTo(s * .16 - sw, -s * 1.11); x.lineTo(s * .26 - sw, -s * 1.0); x.lineTo(s * .29, -s * .78); x.quadraticCurveTo(s * .1, -s * .92, -s * .06, -s * .86); x.quadraticCurveTo(-s * .18, -s * .9, -s * .28, -s * .76); }
        else if (back) { x.arc(0, -s * .8, s * .29, Math.PI * .92, Math.PI * 2.08); }
        else { x.moveTo(-s * .29, -s * .74); x.quadraticCurveTo(-s * .32, -s * 1.1, 0, -s * 1.08); x.quadraticCurveTo(s * .32, -s * 1.1, s * .29, -s * .74); x.quadraticCurveTo(s * .12 - sw, -s * .9, -s * .02 - sw, -s * .84); x.quadraticCurveTo(-s * .16 - sw, -s * .92, -s * .29, -s * .74); }
        x.closePath(); x.fillStyle = look.hair; x.fill(); x.stroke();
        x.strokeStyle = hdShade(look.hair, .35); x.lineWidth = lw * 1.1; x.beginPath(); x.moveTo(-s * .14, -s * 1.0); x.quadraticCurveTo(-s * .02, -s * 1.05, s * .1, -s * 1.0); x.stroke();
        x.strokeStyle = O;
        if (typeof stilDrawHeadAcc === "function") {
          var v1Part = function (path, fill) { path(); x.fillStyle = fill; x.fill(); x.stroke(); };
          var v1Ell = function (cx, cy, rx, ry, rot) { return function () { x.beginPath(); x.ellipse(cx, cy, rx, ry, rot || 0, 0, 7); }; };
          stilDrawHeadAcc(x, look, s, 0, -s * .78, side ? a.face * s * .05 : 0, back, side, a.face, O, lw, v1Part, v1Ell);
        }
        x.restore();
        x.restore();
      }

