
      // ---------- Karakter stilleri (Faz E) ----------
      // Tek karakter tanımı (Karakter Atölyesi tarifi ya da çizilmiş piksel ızgara) → seçilen stilde çizim.
      // Stiller: v3 Pastel Boyama · v2 Çizgi Roman · v1 Mini Karikatür · piksel Piksel Sanatı · gercekci Uzun Figür · blok Küp Blok · oyuncak Oyuncak Figür
      var STIL_LIST = [["v3", "Pastel Boyama"], ["v2", "Çizgi Roman"], ["v1", "Mini Karikatür"], ["piksel", "Piksel Sanatı"], ["gercekci", "Uzun Figür"], ["blok", "Küp Blok"], ["oyuncak", "Oyuncak Figür"]];
      var STIL_HAIR = { long: "uzun", wavy: "uzun", braids: "uzun", twintails: "at", pony: "at", sidepony: "at", buns: "topuz", manbun: "topuz", curly: "kıvırcık", afro: "kıvırcık" };
      var STIL_ACC = {
        bow: "kurdele", flower: "kurdele", band: "kurdele",
        catears: "kulak",
        crown: "taç",
        halo: "hale",
        glasses: "gözlük",
        goggles: "kayak",
        phones: "kulaklık",
        wings: "kanat",
        eyepatch: "bant",
        witch: "cadı", wizard: "cadı",
        chefhat: "aşçı",
        helmet: "kask", astrohelm: "kask", firehelm: "kask",
        partyhat: "parti",
        cap: "şapka", beret: "şapka", beanie: "şapka", detective: "şapka"
      };
      var STIL_SKIRT = { dress: 1, gown: 1, tutu: 1, robe: 1, kimono: 1 };
      function stilDrawWings(x, s, side, face, now, live) {
        var fl = live ? Math.sin((now || 0) / 210) * .12 : 0;
        [-1, 1].forEach(function (k) {
          if (side && k !== -face) return;
          x.save(); x.translate(side ? -face * s * .14 : k * s * .15, -s * .42);
          x.rotate(k * (.28 + fl));
          x.fillStyle = "rgba(186,238,255,.52)"; x.strokeStyle = "rgba(110,190,235,.85)"; x.lineWidth = Math.max(1, s * .02);
          x.beginPath(); x.ellipse(k * s * .13, -s * .06, s * .16, s * .085, k * .25, 0, 7); x.fill(); x.stroke();
          x.beginPath(); x.ellipse(k * s * .1, s * .06, s * .11, s * .06, -k * .2, 0, 7); x.fill(); x.stroke();
          x.restore();
        });
      }
      function stilDrawHeadAcc(x, look, s, hx, hy, fx, back, side, face, O, lw, part, ell) {
        var acc = look.acc;
        if (!acc || acc === "yok") return;
        if (acc === "kurdele") {
          x.save(); x.translate(hx + (side ? -face * s * .12 : s * .2), hy - s * .22); x.rotate(side ? 0 : .35);
          part(ell(-s * .075, 0, s * .075, s * .05, -.2), "#ff5f9e", "#d23a78", -s * .03, s * .04, s * .06);
          part(ell(s * .075, 0, s * .075, s * .05, .2), "#ff5f9e", "#d23a78", s * .12, s * .04, s * .06);
          part(ell(0, 0, s * .03, s * .035), "#ff8fbd", null);
          x.restore();
        } else if (acc === "kulak") {
          [-1, 1].forEach(function (k) {
            if (side && k !== face) return;
            var ex = hx + (side ? face * s * .04 : k * s * .17), ey = hy - s * .22;
            part(function () { x.beginPath(); x.moveTo(ex - s * .075, ey + s * .03); x.lineTo(ex + k * s * .02, ey - s * .16); x.lineTo(ex + s * .075, ey + s * .02); x.closePath(); }, "#262030", "#14101c", ex, ey, s * .08);
            x.fillStyle = "#ff8fb8"; x.beginPath(); x.moveTo(ex - s * .035, ey + s * .01); x.lineTo(ex + k * s * .015, ey - s * .1); x.lineTo(ex + s * .035, ey + s * .01); x.closePath(); x.fill();
          });
        } else if (acc === "şapka") {
          part(function () { x.beginPath(); x.moveTo(hx - s * .29, hy - s * .1); x.quadraticCurveTo(hx - s * .3, hy - s * .38, hx, hy - s * .39); x.quadraticCurveTo(hx + s * .3, hy - s * .38, hx + s * .29, hy - s * .1); x.closePath(); }, hdShade(look.cloth || "#e94f4f", .05), hdShade(look.cloth || "#e94f4f", -.28), hx + s * .25, hy - s * .05, s * .25);
          x.fillStyle = "#fff"; x.fillRect(hx - s * .29, hy - s * .14, s * .58, s * .05); x.strokeRect(hx - s * .29, hy - s * .14, s * .58, s * .05);
          part(ell(hx, hy - s * .4, s * .055, s * .05), "#fff", "#d8d4e4", hx + s * .03, hy - s * .37, s * .04);
        } else if (acc === "cadı") {
          part(function () { x.beginPath(); x.ellipse(hx, hy - s * .2, s * .37, s * .065, 0, 0, 7); }, "#332250", "#1e1233", hx + s * .12, hy - s * .18, s * .22);
          part(function () { x.beginPath(); x.moveTo(hx - s * .21, hy - s * .21); x.lineTo(hx + s * .04, hy - s * .56); x.lineTo(hx + s * .21, hy - s * .21); x.closePath(); }, "#442c6b", "#261642", hx + s * .12, hy - s * .28, s * .2);
          x.fillStyle = "#ffd34d"; x.fillRect(hx - s * .19, hy - s * .26, s * .38, s * .04);
        } else if (acc === "aşçı") {
          part(function () { x.beginPath(); x.roundRect ? x.roundRect(hx - s * .22, hy - s * .34, s * .44, s * .18, s * .05) : x.rect(hx - s * .22, hy - s * .34, s * .44, s * .18); }, "#f8fafc", "#cbd5e1", hx + s * .1, hy - s * .2, s * .22);
          [-.12, 0, .12].forEach(function (dx) { part(ell(hx + dx * s, hy - s * .39, s * .12, s * .1), "#ffffff", "#e2e8f0", hx + dx * s, hy - s * .36, s * .1); });
        } else if (acc === "kask") {
          part(function () { x.beginPath(); x.arc(hx, hy - s * .08, s * .305, Math.PI, Math.PI * 2); x.lineTo(hx + s * .305, hy - s * .02); x.lineTo(hx - s * .305, hy - s * .02); x.closePath(); }, "#d6deee", "#8fa0bc", hx + s * .18, hy - s * .14, s * .25);
          if (!back) {
            x.fillStyle = "rgba(120,210,255,.45)"; x.strokeStyle = O; x.lineWidth = lw * .8;
            x.beginPath(); x.roundRect ? x.roundRect(hx + (side ? face * s * .04 : -s * .19), hy - s * .06, side ? s * .24 : s * .38, s * .13, s * .04) : x.rect(hx - s * .18, hy - s * .06, s * .36, s * .13);
            x.fill(); x.stroke(); x.lineWidth = lw;
          }
        } else if (acc === "parti") {
          part(function () { x.beginPath(); x.moveTo(hx - s * .16, hy - s * .22); x.lineTo(hx, hy - s * .54); x.lineTo(hx + s * .16, hy - s * .22); x.closePath(); }, "#ff5f9e", "#c92b6b", hx + s * .08, hy - s * .25, s * .16);
          part(ell(hx, hy - s * .55, s * .045, s * .045), "#ffd34d", "#e0a520", hx, hy - s * .55, s * .04);
        } else if (acc === "gözlük" && !back) {
          x.lineWidth = lw * .95; x.strokeStyle = O; var gy = hy + s * .02, gx = fx;
          x.fillStyle = "rgba(200,230,255,.28)";
          [-1, 1].forEach(function (k) { if (side && k !== face) return; x.beginPath(); x.arc(gx + k * s * .105 * (side ? .7 : 1), gy, s * .075, 0, 7); x.fill(); x.stroke(); });
          if (!side) { x.beginPath(); x.moveTo(gx - s * .03, gy - s * .01); x.quadraticCurveTo(gx, gy - s * .03, gx + s * .03, gy - s * .01); x.stroke(); }
          x.lineWidth = lw;
        } else if (acc === "kayak" && !back) {
          x.lineWidth = lw * .95; x.strokeStyle = O; var gy2 = hy - s * .12;
          x.fillStyle = "#ff8a2a"; x.beginPath(); x.roundRect ? x.roundRect(hx - s * .24, gy2, s * .48, s * .11, s * .04) : x.rect(hx - s * .24, gy2, s * .48, s * .11); x.fill(); x.stroke();
        } else if (acc === "bant" && !back) {
          x.strokeStyle = O; x.lineWidth = lw * .7; x.beginPath(); x.moveTo(hx - s * .25, hy - s * .08); x.lineTo(hx + s * .25, hy + s * .08); x.stroke();
          x.fillStyle = "#18141c"; x.beginPath(); x.ellipse(fx + (side ? face : 1) * s * .105 * (side ? .7 : 1), hy + s * .02, s * .065, s * .075, 0, 0, 7); x.fill(); x.stroke();
          x.lineWidth = lw;
        } else if (acc === "kulaklık") {
          x.strokeStyle = "#22293d"; x.lineWidth = lw * 1.9;
          x.beginPath(); x.arc(hx, hy - s * .02, s * .29, Math.PI, Math.PI * 2); x.stroke();
          x.lineWidth = lw;
          [-1, 1].forEach(function (k) { if (side && k !== face) return; part(ell(hx + (side ? face * s * .02 : k * s * .29), hy + s * .02, s * .055, s * .09), "#ff5f9e", "#b92865", hx + k * s * .29, hy + s * .04, s * .06); });
        } else if (acc === "taç") {
          part(function () { x.beginPath(); x.moveTo(hx - s * .14, hy - s * .25); x.lineTo(hx - s * .16, hy - s * .4); x.lineTo(hx - s * .07, hy - s * .31); x.lineTo(hx, hy - s * .43); x.lineTo(hx + s * .07, hy - s * .31); x.lineTo(hx + s * .16, hy - s * .4); x.lineTo(hx + s * .14, hy - s * .25); x.closePath(); }, "#ffd34d", "#e0a520", hx + s * .12, hy - s * .22, s * .14);
          x.fillStyle = "#ff5f9e"; x.beginPath(); x.arc(hx, hy - s * .3, s * .025, 0, 7); x.fill();
        } else if (acc === "hale") {
          x.save(); x.strokeStyle = "#ffd34d"; x.lineWidth = Math.max(1.8, lw * 1.45); x.shadowColor = "rgba(255,211,77,.85)"; x.shadowBlur = 8;
          x.beginPath(); x.ellipse(hx, hy - s * .36, s * .2, s * .055, 0, 0, 7); x.stroke();
          x.restore();
        }
      }
      function stilHex(c) { return /^#[0-9a-f]{6}$/i.test(c || "") ? c : null; }
      // Piksel ızgaradan renkleri okur ("yükseltme"): saç = üst satırlar, ten = yüz, kıyafet = gövde, pantolon = bacaklar
      function stilFromGrid(grid) {
        function most(y0, y1, x0, x1, not) {
          var n = {};
          for (var y = y0; y <= y1; y += 1) for (var x = x0; x <= x1; x += 1) { var c = grid[y * 26 + x]; if (c && not.indexOf(c) < 0) n[c] = (n[c] || 0) + 1; }
          var best = null; for (var k in n) if (!best || n[k] > n[best]) best = k; return best;
        }
        var skin = most(10, 14, 9, 16, []), hair = most(1, 6, 5, 20, [skin]), cloth = most(19, 26, 6, 19, [skin, hair]), pants = most(28, 32, 7, 18, [skin, cloth]);
        var longHair = Boolean(hair && (grid[16 * 26 + 5] === hair || grid[16 * 26 + 20] === hair));
        return { hair: stilHex(hair) || "#3a2a20", skin: stilHex(skin) || "#f5c7a1", cloth: stilHex(cloth) || "#5e7d74", pants: stilHex(pants), hairStyle: longHair ? "uzun" : "diken", acc: "yok", eyeC: null };
      }
      function stilFromRecipe(r) {
        return {
          hair: stilHex(r.hairC) || "#3a2a20", skin: (typeof GEN_SKINS !== "undefined" && GEN_SKINS[r.skin]) || "#f5c7a1",
          cloth: stilHex(r.colA) || "#5e7d74", pants: stilHex(r.colB), skirt: Boolean(STIL_SKIRT[r.outfit]),
          hairStyle: STIL_HAIR[r.hair] || "diken", acc: STIL_ACC[r.acc] || "yok",
          eyeC: (typeof GEN_EYES !== "undefined" && GEN_EYES[r.eye]) || null
        };
      }
      // Bir kahramanın görünümü: Atölye tarifi > çizilmiş ızgara > görünüm panelindeki renkler
      var STIL_CACHE = {};
      function hdHeroLook(type) {
        var base = hdLook().heroes[type], src = null, key = "";
        try {
          var rc = typeof skinRecipes !== "undefined" && skinRecipes[type];
          var gv = typeof skinGenViews !== "undefined" && skinGenViews[type] && skinGenViews[type].front;
          var saved = typeof skinSaved !== "undefined" && skinSaved[type] && skinSaved[type].front;
          if (rc && (gv || !saved)) { key = "r" + JSON.stringify(rc); src = "r"; }
          else if (saved) { key = "g" + JSON.stringify(saved); src = "g"; }
        } catch (e) { src = null; }
        if (!src) return base;
        var c = STIL_CACHE[type];
        if (!c || c.k !== key) {
          var lk = src === "r" ? stilFromRecipe(skinRecipes[type]) : stilFromGrid(skinDecode(skinSaved[type].front));
          c = STIL_CACHE[type] = { k: key, look: lk };
        }
        return c.look;
      }
      // ---------- ortak hareket değerleri ----------
      function stilMotion(a, s, now) {
        var live = a.live !== false, mv = Boolean(a.moving && live);
        var wAmt = live ? (a.walkAmt != null ? a.walkAmt : (mv ? 1 : 0)) : 0;
        var w = Math.sin(a.phase || 0) * wAmt;
        var stepping = mv || wAmt > .05;
        var bob = stepping ? (typeof hdBob === "function" ? hdBob(a.tv || 0) * wAmt : Math.sin((a.tv || 0) * 6.28) * wAmt) * s * .025 : Math.sin(now / 650) * s * .006;
        var hop = a.hop > 0 ? Math.sin((1 - a.hop / .45) * Math.PI) * s * .12 : 0;
        var cheer = a.cheer > 0 ? Math.abs(Math.sin(a.cheer * 9)) * s * .08 : 0;
        return { w: w, mv: stepping, bob: bob + hop + cheer, back: a.dirY < 0, side: a.dirY === 0 && (a.moving || a.hold), sq: a.sq || 0, blink: a.blink > 0 };
      }
      // L18.2 hikâye sahnesi yüz ifadesi (a.ifade, a.agiz); boşsa stiller eski yüzünü çizer
      function stilIfade(a) {
        var f = a.ifade || "";
        return { f: f, happy: a.cheer > 0 || f === "sevinc", agiz: a.agiz || 0,
          bt: f === "kizgin" ? .7 : f === "kararli" ? .35 : f === "uzgun" ? -.6 : f === "utangac" ? -.25 : 0,
          bUp: f === "saskin" ? 1 : f === "uzgun" ? .25 : 0, ek: f === "saskin" ? 1.25 : 1 };
      }
      // ağız: w genişlik birimi; çizdiyse true döner
      function stilAgiz(x, mx, my, w, I, renk, ic) {
        if (I.agiz > .05) { x.fillStyle = ic; x.beginPath(); x.ellipse(mx, my, w * (I.f === "saskin" ? .55 : .8), w * (.15 + .7 * I.agiz), 0, 0, 7); x.fill(); return true; }
        if (!I.f) return false;
        x.strokeStyle = renk; x.fillStyle = ic; x.lineWidth = Math.max(.6, w * .28); x.lineCap = "round"; x.beginPath();
        if (I.f === "saskin") { x.ellipse(mx, my, w * .45, w * .6, 0, 0, 7); x.fill(); return true; }
        if (I.f === "uzgun") x.arc(mx, my + w * .9, w * .9, 1.25 * Math.PI, 1.75 * Math.PI);
        else if (I.f === "kizgin") { x.moveTo(mx - w * .8, my + w * .15); x.lineTo(mx + w * .8, my - w * .05); }
        else if (I.f === "kararli") { x.moveTo(mx - w * .75, my); x.lineTo(mx + w * .75, my); }
        else if (I.f === "sevinc") { x.moveTo(mx - w, my - w * .2); x.quadraticCurveTo(mx, my + w * 1.5, mx + w, my - w * .2); x.closePath(); x.fill(); }
        else x.arc(mx, my - w * .35, w * .85, .2 * Math.PI, .8 * Math.PI);
        x.stroke(); return true;
      }
      function stilKol(a, k, side, an) {
        var v = k < 0 ? a.kolL : a.kolR;
        if (v == null) return an;
        return side ? -Math.abs(v) : v;
      }
      function stilRR(x, X, Y, W, H, r) { x.beginPath(); if (x.roundRect) x.roundRect(X, Y, W, H, r); else x.rect(X, Y, W, H); }
      // ---------- Blok ----------
      function stilBlok(x, L, a, s, now, eye) {
        var m = stilMotion(a, s, now), u = s / 26, pants = L.pants || hdShade(L.cloth, -.45), shoe = hdShade(pants, -.35);
        var sk = L.skin, skD = hdShade(sk, -.15), hr = L.hair, hrD = hdShade(hr, -.25), cl = L.cloth, clD = hdShade(cl, -.2);
        function box(X, Y, W, H, c, cd) { x.fillStyle = c; x.fillRect(X, Y, W, H); x.fillStyle = cd; x.fillRect(X + W - Math.max(1, W * .18), Y, Math.max(1, W * .18), H); x.fillStyle = "rgba(255,255,255,.12)"; x.fillRect(X, Y, W, Math.max(1, u * .6)); }
        if (L.acc === "kanat") stilDrawWings(x, s * .75, m.side, a.face, now, a.live);
        x.save(); x.translate(0, -m.bob); x.scale(1 + m.sq * .1, 1 - m.sq * .1);
        if (m.side) {
          var ang = m.w * .55;
          function limb(px, py, ang2, W, H, c, cd, foot) { x.save(); x.translate(px, py); x.rotate(ang2); box(-W / 2, 0, W, H, c, cd); if (foot) { x.fillStyle = shoe; x.fillRect(-W / 2, H - u * 1.4, W, u * 1.4); } x.restore(); }
          limb(0, -12 * u, -ang, 4 * u, 12 * u, hdShade(pants, -.15), shoe, 1);
          limb(0, -24 * u, ang, 4 * u, 12 * u, clD, clD);
          box(-2 * u, -24 * u, 4 * u, 12 * u, cl, clD);
          limb(0, -12 * u, ang, 4 * u, 12 * u, pants, shoe, 1);
          box(-4 * u, -32 * u, 8 * u, 8 * u, sk, skD);
          x.fillStyle = hr; x.fillRect(-4 * u, -32 * u, 8 * u, 2 * u); x.fillRect(-4 * u, -32 * u, 3 * u, 6 * u);
          if (L.hairStyle === "uzun" || L.hairStyle === "at") x.fillRect(-5 * u, -30 * u, 2 * u, 8 * u);
          x.fillStyle = "#fff"; x.fillRect(1.6 * u, -28 * u, 1.6 * u, 1.2 * u); x.fillStyle = L.eyeC || eye || "#2a1c14"; x.fillRect(2.4 * u, -28 * u, .8 * u, m.blink ? .3 * u : 1.2 * u);
          limb(0, -23 * u, -ang, 4 * u, 12 * u, cl, clD);
          x.fillStyle = sk; x.save(); x.translate(0, -23 * u); x.rotate(-ang); x.fillRect(-2 * u, 9.5 * u, 4 * u, 2.5 * u); x.restore();
        } else {
          var lo = m.w * 1.9 * u, lL = Math.max(0, lo) * .85, lR = Math.max(0, -lo) * .85;
          box(-4 * u, -12 * u - lL, 4 * u, 12 * u, hdShade(pants, lL > .2 ? -.08 : 0), hdShade(pants, -.22));
          box(0, -12 * u - lR, 4 * u, 12 * u, hdShade(pants, lR > .2 ? -.08 : 0), hdShade(pants, -.22));
          x.fillStyle = shoe;
          x.fillRect(-4 * u, -1.5 * u - lL, 3.8 * u, 1.5 * u);
          x.fillRect(.2 * u, -1.5 * u - lR, 3.8 * u, 1.5 * u);
          if (L.skirt) { x.fillStyle = cl; x.beginPath(); x.moveTo(-4.6 * u, -14 * u); x.lineTo(4.6 * u, -14 * u); x.lineTo(5.5 * u, -7 * u); x.lineTo(-5.5 * u, -7 * u); x.fill(); }
          box(-4 * u, -24 * u, 8 * u, 12 * u, cl, clD);
          [-1, 1].forEach(function (k) {
            var sw = m.w * k * 1.2 * u, kv = k < 0 ? a.kolL : a.kolR;
            if (kv != null) { x.save(); x.translate(k * 6 * u, -23 * u); x.rotate(kv); box(-2 * u, -1 * u, 4 * u, 12 * u, cl, clD); x.fillStyle = sk; x.fillRect(-2 * u, 8.5 * u, 4 * u, 2.5 * u); x.restore(); return; }
            box(k < 0 ? -8 * u : 4 * u, -24 * u - sw * .3, 4 * u, 12 * u, cl, clD); x.fillStyle = sk; x.fillRect(k < 0 ? -8 * u : 4 * u, -14.5 * u - sw * .3, 4 * u, 2.5 * u);
          });
          box(-4 * u, -32 * u, 8 * u, 8 * u, m.back ? hr : sk, m.back ? hrD : skD);
          x.fillStyle = hr; x.fillRect(-4 * u, -32 * u, 8 * u, 2 * u);
          if (!m.back) {
            x.fillRect(-4 * u, -30 * u, 1 * u, 2 * u); x.fillRect(3 * u, -30 * u, 1 * u, 2 * u);
            if (L.hairStyle === "uzun") { x.fillRect(-4.6 * u, -30 * u, 1.2 * u, 9 * u); x.fillRect(3.4 * u, -30 * u, 1.2 * u, 9 * u); }
            var ey = -28 * u, BI = stilIfade(a), eh = m.blink || BI.f === "sevinc" ? .3 * u : 1.2 * u;
            [-1, 1].forEach(function (k) {
              x.fillStyle = "#fff"; x.fillRect(k < 0 ? -3 * u : 1 * u, ey, 2 * u, 1.2 * u); x.fillStyle = L.eyeC || eye || "#2a1c14"; x.fillRect(k < 0 ? -2 * u : 1 * u, ey + 1.2 * u - eh, 1 * u, eh);
              if (BI.bt || BI.bUp) { x.fillStyle = hrD; var bo = BI.bt * k * .5 * u; x.fillRect((k < 0 ? -3 : 1) * u, ey - 1 * u - BI.bUp * .5 * u - Math.max(0, -bo), 1 * u, .6 * u); x.fillRect((k < 0 ? -2 : 2) * u, ey - 1 * u - BI.bUp * .5 * u - Math.max(0, bo), 1 * u, .6 * u); }
            });
            var md = hdShade(sk, -.35);
            if (BI.agiz > .05 || BI.f === "saskin") { x.fillStyle = "#5a1f2a"; x.fillRect(-1 * u, -26.2 * u, 2 * u, (.7 + (BI.f === "saskin" ? .8 : 1.2 * BI.agiz)) * u); }
            else if (BI.f === "sevinc") { x.fillStyle = "#5a1f2a"; x.fillRect(-2 * u, -26.2 * u, 4 * u, .8 * u); x.fillRect(-1.2 * u, -25.4 * u, 2.4 * u, .6 * u); }
            else if (BI.f === "uzgun") { x.fillStyle = md; x.fillRect(-1 * u, -26 * u, 2 * u, .6 * u); x.fillRect(-2 * u, -25.4 * u, 1 * u, .6 * u); x.fillRect(1 * u, -25.4 * u, 1 * u, .6 * u); }
            else if (BI.f === "mutlu" || BI.f === "utangac") { x.fillStyle = md; x.fillRect(-1 * u, -25.4 * u, 2 * u, .6 * u); x.fillRect(-2 * u, -26 * u, 1 * u, .6 * u); x.fillRect(1 * u, -26 * u, 1 * u, .6 * u); if (BI.f === "utangac") { x.fillStyle = "rgba(240,110,120,.45)"; x.fillRect(-3.6 * u, -26.6 * u, 1.4 * u, .8 * u); x.fillRect(2.2 * u, -26.6 * u, 1.4 * u, .8 * u); } }
            else { x.fillStyle = md; x.fillRect(-1.5 * u, -25.8 * u, 3 * u, .7 * u); }
          } else if (L.hairStyle === "uzun" || L.hairStyle === "at") { x.fillStyle = hrD; x.fillRect(-4 * u, -24 * u, 8 * u, 4 * u); }
        }
        var bPart = function (path, fill) { path(); x.fillStyle = fill; x.fill(); }, bEll = function (cx, cy, rx, ry, rot) { return function () { x.beginPath(); x.ellipse(cx, cy, rx, ry, rot || 0, 0, 7); }; };
        if (L.acc && L.acc !== "yok" && L.acc !== "kanat") {
          stilDrawHeadAcc(x, L, u * 16, 0, -28 * u, m.side ? 1.8 * u : 0, m.back, m.side, 1, "#181420", Math.max(1, u * .45), bPart, bEll);
        }
        x.restore();
      }
      // ---------- Oyuncak figür ----------
      function stilOyuncak(x, L, a, s, now, eye) {
        var m = stilMotion(a, s, now), u = s / 24, pants = L.pants || hdShade(L.cloth, -.45), sk = L.skin, cl = L.cloth;
        function gloss(X, Y, W, H) { x.fillStyle = "rgba(255,255,255,.28)"; stilRR(x, X + W * .12, Y + H * .1, W * .22, H * .55, W * .1); x.fill(); }
        if (L.acc === "kanat") stilDrawWings(x, s * .75, m.side, a.face, now, a.live);
        x.save(); x.translate(0, -m.bob); x.scale(1 + m.sq * .1, 1 - m.sq * .1);
        var sw = m.side ? m.w * .5 : 0, lo = m.side ? 0 : m.w * 1.4 * u;
        // bacaklar
        [-1, 1].forEach(function (k) {
          var lf = m.side ? 0 : (k < 0 ? Math.max(0, lo) : Math.max(0, -lo)) * .85;
          x.save(); x.translate(m.side ? 0 : k * 2.3 * u, -11 * u - lf); x.rotate(m.side ? sw * k : 0);
          x.fillStyle = (k < 0 || lf > .2) ? hdShade(pants, -.12) : pants; stilRR(x, -2.2 * u, 0, 4.4 * u, 11 * u, 1.2 * u); x.fill();
          x.restore();
        });
        // gövde (yamuk)
        x.fillStyle = cl; x.beginPath(); x.moveTo(-6 * u, -23 * u); x.lineTo(6 * u, -23 * u); x.lineTo(4.8 * u, -11 * u); x.lineTo(-4.8 * u, -11 * u); x.closePath(); x.fill();
        x.fillStyle = hdShade(cl, -.25); x.fillRect(-4.8 * u, -12.5 * u, 9.6 * u, 1.5 * u); gloss(-6 * u, -23 * u, 12 * u, 12 * u);
        if (L.skirt) { x.fillStyle = cl; x.beginPath(); x.moveTo(-5 * u, -13 * u); x.lineTo(5 * u, -13 * u); x.lineTo(6.5 * u, -6 * u); x.lineTo(-6.5 * u, -6 * u); x.fill(); }
        // kollar + C eller
        [-1, 1].forEach(function (k) {
          if (m.side && k < 0) return;
          x.save(); x.translate(m.side ? 0 : k * 6.6 * u, -22 * u); x.rotate(stilKol(a, k, m.side, (m.side ? -sw : m.w * k * .25) + (m.side ? 0 : k * .12)));
          x.fillStyle = hdShade(cl, -.08); stilRR(x, -1.7 * u, 0, 3.4 * u, 8.5 * u, 1.6 * u); x.fill();
          x.fillStyle = sk; x.beginPath(); x.arc(0, 9.6 * u, 1.7 * u, 0, 7); x.fill();
          x.restore();
        });
        // boyun + silindir kafa
        x.fillStyle = hdShade(sk, -.1); x.fillRect(-1.6 * u, -25 * u, 3.2 * u, 2.4 * u);
        var hx = -4.6 * u, hy = -33.5 * u, hw = 9.2 * u, hh = 8.8 * u;
        x.fillStyle = sk; stilRR(x, hx, hy, hw, hh, 2.4 * u); x.fill(); gloss(hx, hy, hw, hh);
        // saç (kapak gibi)
        x.fillStyle = L.hair;
        stilRR(x, hx - .4 * u, hy - 1.2 * u, hw + .8 * u, 3.6 * u, 1.8 * u); x.fill();
        if (m.back) { stilRR(x, hx - .4 * u, hy - 1 * u, hw + .8 * u, hh * .8, 2 * u); x.fill(); }
        else if (m.side) { stilRR(x, hx - .4 * u, hy - 1 * u, hw * .55, hh * .75, 2 * u); x.fill(); }
        if (L.hairStyle === "uzun" && !m.side) { stilRR(x, hx - 1.2 * u, hy + 1 * u, 2 * u, 9 * u, 1 * u); x.fill(); stilRR(x, hx + hw - .8 * u, hy + 1 * u, 2 * u, 9 * u, 1 * u); x.fill(); }
        if (L.hairStyle === "topuz") { x.beginPath(); x.arc(0, hy - 1.6 * u, 2.3 * u, 0, 7); x.fill(); }
        if (L.hairStyle === "at") { x.beginPath(); x.ellipse(m.side ? -5.4 * u : 0, hy + 3 * u, 1.6 * u, 3.6 * u, 0, 0, 7); x.fill(); }
        // yüz
        if (!m.back) {
          var fx = m.side ? 2 * u : 0, ey = hy + 4.6 * u;
          x.fillStyle = "#1b1622";
          var OI = stilIfade(a);
          (m.side ? [1] : [-1, 1]).forEach(function (k) {
            var ox = fx + (m.side ? 0 : k * 1.8 * u);
            x.fillStyle = "#1b1622";
            if (OI.f === "sevinc" && !m.blink) { x.strokeStyle = "#1b1622"; x.lineWidth = .5 * u; x.beginPath(); x.arc(ox, ey + .3 * u, .7 * u, 1.1 * Math.PI, 1.9 * Math.PI); x.stroke(); }
            else { x.beginPath(); x.ellipse(ox, ey, .7 * u * OI.ek, m.blink ? .15 * u : .9 * u * OI.ek, 0, 0, 7); x.fill(); }
            if (OI.bt || OI.bUp) { var ob = OI.bt * .5 * u * (m.side ? 1 : -k); x.strokeStyle = "#1b1622"; x.lineWidth = .45 * u; x.beginPath(); x.moveTo(ox - .9 * u, ey - 1.5 * u - OI.bUp * .5 * u - ob); x.lineTo(ox + .9 * u, ey - 1.5 * u - OI.bUp * .5 * u + ob); x.stroke(); }
          });
          if (OI.f === "utangac") { x.fillStyle = "rgba(240,120,130,.4)"; (m.side ? [1] : [-1, 1]).forEach(function (k) { x.beginPath(); x.ellipse(fx + (m.side ? .8 : k * 3) * u, ey + 1.6 * u, .9 * u, .5 * u, 0, 0, 7); x.fill(); }); }
          if (!stilAgiz(x, fx, ey + 2.4 * u, 1.1 * u, OI, "#1b1622", "#3a1a26")) { x.strokeStyle = "#1b1622"; x.lineWidth = .55 * u; x.lineCap = "round"; x.beginPath(); x.arc(fx, ey + 1.3 * u, 1.6 * u, .2 * Math.PI, .8 * Math.PI); x.stroke(); }
        }
        var oPart = function (path, fill) { path(); x.fillStyle = fill; x.fill(); }, oEll = function (cx, cy, rx, ry, rot) { return function () { x.beginPath(); x.ellipse(cx, cy, rx, ry, rot || 0, 0, 7); }; };
        if (L.acc && L.acc !== "yok" && L.acc !== "kanat") {
          stilDrawHeadAcc(x, L, u * 16, 0, hy + 4.4 * u, m.side ? 2 * u : 0, m.back, m.side, 1, "#1b1622", Math.max(1, u * .45), oPart, oEll);
        }
        x.restore();
      }
      // ---------- Gerçekçi ----------
      function stilGercekci(x, L, a, s, now, eye) {
        var m = stilMotion(a, s, now), u = s / 30, sk = L.skin, cl = L.cloth, pants = L.pants || hdShade(L.cloth, -.5);
        function grad(c, X0, X1) { var g = x.createLinearGradient(X0, 0, X1, 0); g.addColorStop(0, hdShade(c, .12)); g.addColorStop(.55, c); g.addColorStop(1, hdShade(c, -.28)); return g; }
        function seg(X, Y, ang, len, wid, c) { x.save(); x.translate(X, Y); x.rotate(ang); x.fillStyle = grad(c, -wid / 2, wid / 2); stilRR(x, -wid / 2, 0, wid, len, wid / 2); x.fill(); x.restore(); return [X - Math.sin(ang) * len, Y + Math.cos(ang) * len]; }
        function leg(hipX, k, front) {
          var th = m.side ? m.w * .45 * k : 0, kneeB = m.mv ? Math.max(0, -m.w * k) * .5 : 0;
          var vLift = !m.side && m.mv ? Math.max(0, m.w * k) * 2.3 * u : 0;
          var kn = seg(hipX, -19 * u - vLift * .45, th, 9.5 * u - vLift * .2, 4.2 * u, front && vLift <= .2 ? pants : hdShade(pants, -.12));
          var ft = seg(kn[0], kn[1], th - (m.side ? kneeB : 0), 9 * u - vLift * .35, 3.5 * u, front && vLift <= .2 ? pants : hdShade(pants, -.12));
          x.fillStyle = "#2a2230"; stilRR(x, ft[0] - (m.side ? 1 : 1.6) * u, ft[1] - 1.4 * u, (m.side ? 4 : 3.2) * u, 1.8 * u, .8 * u); x.fill();
        }
        function arm(shX, k, front) {
          var an = stilKol(a, k, m.side, m.side ? -m.w * .45 * k : m.w * k * .22 + k * .06);
          var el = seg(shX, -31 * u, an, 7.5 * u, 3.2 * u, front ? cl : hdShade(cl, -.15));
          var hd = seg(el[0], el[1], an - (m.mv ? .25 : .08), 6.5 * u, 2.8 * u, front ? cl : hdShade(cl, -.15));
          x.fillStyle = sk; x.beginPath(); x.ellipse(hd[0], hd[1] + .6 * u, 1.2 * u, 1.5 * u, 0, 0, 7); x.fill();
        }
        if (L.acc === "kanat") stilDrawWings(x, s * .85, m.side, a.face, now, a.live);
        x.save(); x.translate(0, -m.bob * .7); x.scale(1 + m.sq * .06, 1 - m.sq * .06);
        if (m.side) { leg(0, -1, false); arm(0, -1, false); } else { leg(-2.3 * u, -1, true); leg(2.3 * u, 1, true); }
        // gövde
        var tg = grad(cl, -5 * u, 5 * u); x.fillStyle = tg;
        x.beginPath();
        if (m.side) { x.moveTo(-3.2 * u, -32 * u); x.quadraticCurveTo(3.8 * u, -31 * u, 3.2 * u, -19 * u); x.lineTo(-3 * u, -19 * u); x.quadraticCurveTo(-3.8 * u, -26 * u, -3.2 * u, -32 * u); }
        else { x.moveTo(-6.4 * u, -32 * u); x.quadraticCurveTo(0, -33.4 * u, 6.4 * u, -32 * u); x.lineTo(4.8 * u, -19 * u); x.lineTo(-4.8 * u, -19 * u); x.closePath(); }
        x.fill();
        if (L.skirt) { x.fillStyle = grad(cl, -6 * u, 6 * u); x.beginPath(); x.moveTo(-4 * u, -20 * u); x.lineTo(4 * u, -20 * u); x.lineTo(6 * u, -10 * u); x.lineTo(-6 * u, -10 * u); x.fill(); }
        x.fillStyle = hdShade(pants, -.2); x.fillRect((m.side ? -3 : -4.8) * u, -20.2 * u, (m.side ? 6.2 : 9.6) * u, 1.2 * u);
        if (m.side) { leg(0, 1, true); arm(0, 1, true); } else { arm(-6.6 * u, -1, true); arm(6.6 * u, 1, true); }
        // boyun ve baş
        x.fillStyle = hdShade(sk, -.12); x.fillRect(-1.2 * u, -34.4 * u, 2.4 * u, 2.6 * u);
        var hcx = m.side ? .6 * u : 0, hcy = -38.6 * u, hr = 4.7 * u;
        var hg = x.createRadialGradient(hcx - 1.2 * u, hcy - 1.4 * u, .5 * u, hcx, hcy, hr * 1.25); hg.addColorStop(0, hdShade(sk, .1)); hg.addColorStop(1, hdShade(sk, -.18));
        x.fillStyle = hg; x.beginPath(); x.ellipse(hcx, hcy, hr * .86, hr * 1.05, 0, 0, 7); x.fill();
        if (m.side) { x.beginPath(); x.moveTo(hcx + hr * .8, hcy - .2 * u); x.lineTo(hcx + hr * 1.02, hcy + .9 * u); x.lineTo(hcx + hr * .78, hcy + 1.2 * u); x.fill(); }
        // saç
        var hrC = L.hair, hrG = x.createLinearGradient(0, hcy - hr, 0, hcy + hr * 2); hrG.addColorStop(0, hdShade(hrC, .15)); hrG.addColorStop(1, hdShade(hrC, -.3));
        x.fillStyle = hrG; x.beginPath();
        if (m.back) x.ellipse(hcx, hcy - .2 * u, hr * .92, hr * 1.1, 0, 0, 7);
        else if (m.side) { x.ellipse(hcx - .9 * u, hcy - 1.2 * u, hr * .86, hr * .92, 0, Math.PI * .55, Math.PI * 2.05); }
        else x.ellipse(hcx, hcy - 1.6 * u, hr * .92, hr * .72, 0, Math.PI, Math.PI * 2.02);
        x.fill();
        if (L.hairStyle === "uzun") { x.beginPath(); if (m.side) stilRR(x, hcx - hr * .95, hcy - 1 * u, hr * .9, 9 * u, 1.5 * u); else if (m.back) stilRR(x, hcx - hr * .9, hcy, hr * 1.8, 9 * u, 2 * u); else { stilRR(x, hcx - hr * .95, hcy - 1 * u, 1.6 * u, 8 * u, .8 * u); stilRR(x, hcx + hr * .95 - 1.6 * u, hcy - 1 * u, 1.6 * u, 8 * u, .8 * u); } x.fill(); }
        if (L.hairStyle === "at") { x.beginPath(); x.ellipse(hcx - (m.side ? hr : (m.back ? 0 : -hr * .55)), hcy + (m.side ? 1 : -hr * .2) * u, 1.3 * u, 3.8 * u, m.side ? .5 : 0, 0, 7); x.fill(); }
        if (L.hairStyle === "topuz") { x.beginPath(); x.arc(hcx - (m.side ? 1.5 * u : 0), hcy - hr * 1.05, 1.9 * u, 0, 7); x.fill(); }
        if (L.hairStyle === "kıvırcık") { for (var i = 0; i < 7; i += 1) { var aa = Math.PI * (1 + i / 6); x.beginPath(); x.arc(hcx + Math.cos(aa) * hr * .9, hcy - .8 * u + Math.sin(aa) * hr * .9, 1.4 * u, 0, 7); x.fill(); } }
        // yüz
        if (!m.back) {
          var ec = L.eyeC || eye || "#3a2a20", ey = hcy + .2 * u, GI = stilIfade(a);
          (m.side ? [1] : [-1, 1]).forEach(function (k) {
            var exx = m.side ? hcx + 2.2 * u : hcx + k * 1.5 * u;
            if (GI.f === "sevinc" && !m.blink) { x.strokeStyle = "#2a1c18"; x.lineWidth = .35 * u; x.beginPath(); x.arc(exx, ey + .35 * u, .7 * u, 1.15 * Math.PI, 1.85 * Math.PI); x.stroke(); }
            else { x.fillStyle = "#fbf7f2"; x.beginPath(); x.ellipse(exx, ey, .85 * u * GI.ek, m.blink ? .1 * u : .5 * u * GI.ek, 0, 0, 7); x.fill(); }
            if (!m.blink && GI.f !== "sevinc") { x.fillStyle = ec; x.beginPath(); x.arc(exx + (m.side ? .3 * u : 0), ey, .4 * u, 0, 7); x.fill(); x.fillStyle = "#111"; x.beginPath(); x.arc(exx + (m.side ? .3 * u : 0), ey, .18 * u, 0, 7); x.fill(); }
            x.strokeStyle = hdShade(L.hair, -.2); x.lineWidth = .35 * u; var gb = GI.bt * .45 * u * (m.side ? 1 : -k), gu = GI.bUp * .55 * u; x.beginPath(); x.moveTo(exx - .9 * u, ey - 1.1 * u - gu - gb); x.lineTo(exx + .9 * u, ey - 1.25 * u - gu + gb); x.stroke();
          });
          x.strokeStyle = hdShade(sk, -.3); x.lineWidth = .3 * u; x.beginPath(); x.moveTo(hcx + (m.side ? 3.4 : 0) * u, ey + .5 * u); x.lineTo(hcx + (m.side ? 3.6 : .3) * u, ey + 1.6 * u); x.stroke();
          if (GI.f === "utangac") { x.fillStyle = "rgba(230,110,120,.35)"; (m.side ? [1] : [-1, 1]).forEach(function (k) { x.beginPath(); x.ellipse(m.side ? hcx + 2 * u : hcx + k * 2.4 * u, ey + 1.5 * u, .8 * u, .45 * u, 0, 0, 7); x.fill(); }); }
          if (!stilAgiz(x, hcx + (m.side ? 2.8 : 0) * u, ey + 2.6 * u, (m.side ? .55 : .9) * u, GI, "#8a3a44", "#5a1f2a")) { x.fillStyle = "#b8606a"; x.beginPath(); x.ellipse(hcx + (m.side ? 2.8 : 0) * u, ey + 2.6 * u, (m.side ? .5 : .95) * u, .32 * u, 0, 0, 7); x.fill(); }
        }
        var gPart = function (path, fill) { path(); x.fillStyle = fill; x.fill(); }, gEll = function (cx, cy, rx, ry, rot) { return function () { x.beginPath(); x.ellipse(cx, cy, rx, ry, rot || 0, 0, 7); }; };
        if (L.acc && L.acc !== "yok" && L.acc !== "kanat") {
          stilDrawHeadAcc(x, L, u * 16, hcx, hcy, hcx + (m.side ? 2.2 * u : 0), m.back, m.side, 1, "#20202a", Math.max(1, u * .35), gPart, gEll);
        }
        x.restore();
      }
      // ---------- Retro Piksel: Atölye çiziminden türetilmiş yürüyüş kareleriyle ----------
      var STIL_PX = {};
      function stilPxLoad(key, html) {
        var c = STIL_PX[key];
        if (!c || c.h !== html) {
          var img = new Image(); c = STIL_PX[key] = { h: html, img: img, ok: false };
          img.onload = function () {
            c.ok = true;
            try { window._KL_PX_REV = (window._KL_PX_REV || 0) + 1; if (typeof sayfaInvalidateKitap === "function") sayfaInvalidateKitap(); } catch (e) {}
          };
          img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 52 72" width="104" height="144" shape-rendering="crispEdges">' + html + "</svg>");
        }
        return c;
      }
      function stilPiksel(x, L, a, s, now, eye) {
        var type = a.key || a.type || "bulut", m = stilMotion(a, s, now), v = m.back ? "-back" : (m.side ? "-side" : "");
        var fIdx = m.mv ? [0, 1, 2, 3][Math.floor((((a.tv || 0) % 1 + 1) % 1) * 4)] : 0;
        var baseId = "pixel-avatar-" + type + v, baseEl = document.getElementById(baseId) || document.getElementById("pixel-avatar-" + type);
        if (!baseEl) return false;
        var frameId = fIdx ? baseEl.id + "-w" + fIdx : baseEl.id;
        var el = document.getElementById(frameId) || baseEl;
        var baseHtml = stilOrjHtml(baseEl.id), html = stilOrjHtml(el.id) || baseHtml;
        if (!html) return false;
        var baseC = stilPxLoad(type + v + ":0", baseHtml);
        if (!fIdx) { for (var wi = 1; wi <= 3; wi += 1) { var wh = stilOrjHtml(baseEl.id + "-w" + wi); if (wh) stilPxLoad(type + v + ":" + wi, wh); } }
        var c = fIdx ? stilPxLoad(type + v + ":" + fIdx, html) : baseC;
        if (!c.ok) c = baseC;
        if (!c.ok) return true;
        var h = s * 1.12, w = h * 52 / 72, lean = m.side ? m.w * .02 : m.w * .015;
        x.save(); x.imageSmoothingEnabled = false;
        x.translate(0, -m.bob); x.rotate(lean); x.scale(1 + m.sq * .08, 1 - m.sq * .08);
        x.drawImage(c.img, -w / 2, -h, w, h);
        x.restore();
        return true;
      }
      // dağıtıcı: sa_hd.js hdDrawHero buradan çağırır; true = çizildi
      function stilDraw(st, x, look, a, s, now, eye) {
        if (st === "blok") { stilBlok(x, look, a, s, now, eye); return true; }
        if (st === "oyuncak") { stilOyuncak(x, look, a, s, now, eye); return true; }
        if (st === "gercekci") { stilGercekci(x, look, a, s, now, eye); return true; }
        if (st === "piksel") return stilPiksel(x, look, a, s, now, eye) !== false;
        return false;
      }
      // ---------- menü resimleri: piksel karakter sembollerini seçili stille değiştir ----------
      // Başlık, oyuncu seçimi, ayarlar, atölye, bölüm sonu... hepsi #pixel-avatar-* sembollerini kullanır.
      // Seçili stil piksel değilse bu sembollerin içi o stilde çizilmiş resimle değiştirilir; asıl piksel içerik STIL_ORJ'de saklanır.
      var STIL_ORJ = {}, STIL_SEM = { key: "", urls: {} };
      function stilOrjHtml(id) {
        var el = document.getElementById(id);
        if (!el) return STIL_ORJ[id] || "";
        if (!el.querySelector("[data-stil]")) STIL_ORJ[id] = el.innerHTML;
        return STIL_ORJ[id] || "";
      }
      function stilHash(s) { var h = 2166136261; for (var i = 0; i < s.length; i += 1) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0).toString(36); }
      function stilAnim(type, view, frame) {
        var dist = [0, 0, .5, 1][frame];
        return { key: type, moving: frame > 0, hold: true, still: 0, dist: dist, tv: [0, .25, .5, .75][frame], phase: Math.PI * dist + Math.PI / 2, face: 1, dirY: view === "back" ? -1 : (view === "side" ? 0 : 1), sq: 0, hairO: 0, hairV: 0, blink: 0, blinkT: 9, cheer: 0, live: true, lookX: 0, turnK: 0, hop: 0, pers: (HD_DEF[type] && HD_DEF[type].pers) || { bob: 1, hair: 1, calm: 0 } };
      }
      function stilSemIds() {
        var out = [];
        SKIN_CHARS.forEach(function (ch) {
          SKIN_VIEWS.forEach(function (v) {
            var b = "pixel-avatar-" + ch + SKIN_SUFFIX[v];
            for (var i = 0; i <= ANIM_FRAMES; i += 1) out.push({ ch: ch, v: v, f: i, id: i ? b + "-w" + i : b });
          });
        });
        return out;
      }
      function stilSemCiz(st, looks, ids) {
        var W = 300, H = 420, OX = 150, OY = 400, S = 200, cvs = [], minX = W, minY = H, maxX = 0, maxY = 0;
        ids.forEach(function (it) {
          var c = document.createElement("canvas"); c.width = W; c.height = H;
          var x = c.getContext("2d"); x.translate(OX, OY);
          hdDrawHero(x, looks[it.ch], stilAnim(it.ch, it.v, it.f), S, 1000, hdEye(HD_DEF[it.ch].light));
          var px = x.getImageData(0, 0, W, H).data;
          for (var y = 0; y < H; y += 2) for (var xx = 0; xx < W; xx += 2) if (px[(y * W + xx) * 4 + 3] > 20) { if (xx < minX) minX = xx; if (xx > maxX) maxX = xx; if (y < minY) minY = y; if (y > maxY) maxY = y; }
          cvs.push(c);
        });
        if (maxY <= minY) return null;
        var bot = Math.min(H, maxY + 4), hh = bot - (minY - 4), ww = 2 * Math.max(OX - minX, maxX - OX) + 8;
        if (ww > hh * 52 / 72) hh = ww * 72 / 52; else ww = hh * 52 / 72;
        var urls = {};
        ids.forEach(function (it, i) {
          var o = document.createElement("canvas"); o.width = 156; o.height = 216;
          var ox = o.getContext("2d"); ox.imageSmoothingQuality = "high";
          ox.drawImage(cvs[i], OX - ww / 2, bot - hh, ww, hh, 0, 0, 156, 216);
          // WebP (kayıpsıza yakın, saydamlıklı) PNG'nin ~1/5'i: tarayıcıda saklanan menü resimleri küçük kalır. WebP yazamayan tarayıcıda PNG.
          var wp = o.toDataURL("image/webp", 0.9);
          urls[it.id] = wp.indexOf("data:image/webp") === 0 ? wp : o.toDataURL("image/png");
        });
        return urls;
      }
      // Karakter Atölyesi "Hazır" galerisi: kartlar seçili stilde çizilir (piksel stilde ve klasik görünümde eski piksel kartlar).
      // Hepsi aynı ölçekte kırpılır (uzun saçlı karakter küçük görünmesin diye ortak çerçeve); stil başına bir kez üretilir.
      var STIL_PRESET = { key: "", urls: null };
      function stilPresetThumbs(recipes) {
        if (typeof HD_DEF === "undefined" || typeof hdDrawHero !== "function") return null;
        var L = hdLook();
        if (L.mode !== "hd" || L.char === "piksel" || !recipes || !recipes.length) return null;
        var key = L.char + "|" + stilHash(JSON.stringify(recipes));
        if (STIL_PRESET.key === key) return STIL_PRESET.urls;
        var W = 300, H = 420, OX = 150, OY = 400, S = 200, cvs = [], minX = W, minY = H, maxX = 0, maxY = 0;
        try {
          recipes.forEach(function (rc) {
            var c = document.createElement("canvas"); c.width = W; c.height = H;
            var x = c.getContext("2d"); x.translate(OX, OY);
            hdDrawHero(x, stilFromRecipe(rc), stilAnim("bulut", "front", 0), S, 1000, hdEye(HD_DEF.bulut.light));
            var px = x.getImageData(0, 0, W, H).data;
            for (var y = 0; y < H; y += 3) for (var xx = 0; xx < W; xx += 3) if (px[(y * W + xx) * 4 + 3] > 20) { if (xx < minX) minX = xx; if (xx > maxX) maxX = xx; if (y < minY) minY = y; if (y > maxY) maxY = y; }
            cvs.push(c);
          });
        } catch (e) { return null; }
        if (maxY <= minY) return null;
        var bot = Math.min(H, maxY + 4), hh = bot - (minY - 4), ww = 2 * Math.max(OX - minX, maxX - OX) + 8;
        if (ww > hh * 52 / 72) hh = ww * 72 / 52; else ww = hh * 52 / 72;
        var urls = cvs.map(function (c) {
          var o = document.createElement("canvas"); o.width = 104; o.height = 144;
          var ox = o.getContext("2d"); ox.imageSmoothingQuality = "high";
          ox.drawImage(c, OX - ww / 2, bot - hh, ww, hh, 0, 0, 104, 144);
          return o.toDataURL("image/png");
        });
        STIL_PRESET = { key: key, urls: urls };
        return urls;
      }
      function stilSemboller() {
        if (typeof SKIN_CHARS === "undefined" || typeof HD_DEF === "undefined") return;
        var L = hdLook(), st = L.char, aktif = L.mode === "hd" && st !== "piksel", ids = stilSemIds();
        if (!aktif) {
          ids.forEach(function (it) { var el = document.getElementById(it.id); if (el && el.querySelector("[data-stil]")) el.innerHTML = STIL_ORJ[it.id] || ""; });
          return;
        }
        var looks = { bulut: hdHeroLook("bulut"), gunes: hdHeroLook("gunes") }, key = stilHash(st + "|" + JSON.stringify(looks));
        var need = ids.filter(function (it) {
          var el = document.getElementById(it.id);
          if (!el) return false;
          var m = el.querySelector("[data-stil]");
          if (!m) { STIL_ORJ[it.id] = el.innerHTML; return true; }
          return m.getAttribute("data-stil") !== key;
        });
        if (!need.length) return;
        if (STIL_SEM.key !== key) {
          // L15: çizilen menü resimleri tarayıcıda saklanır; aynı stil ve görünümle sonraki açılışlarda yeniden çizilmez
          // (40 resim, açılışta ~70 ms, yavaş telefonda ~250 ms sürüyordu).
          var kayit = null;
          try { kayit = JSON.parse(localStorage.getItem("kl.stilSem.v1") || "null"); } catch (e) {}
          if (kayit && kayit.key === key && kayit.urls && ids.every(function (it) { return kayit.urls[it.id]; })) STIL_SEM = kayit;
          else {
            var u = stilSemCiz(st, looks, ids); if (!u) return; STIL_SEM = { key: key, urls: u };
            try { localStorage.setItem("kl.stilSem.v1", JSON.stringify(STIL_SEM)); } catch (e) {}
          }
        }
        need.forEach(function (it) {
          var el = document.getElementById(it.id), url = STIL_SEM.urls[it.id];
          if (el && url) el.innerHTML = '<image data-stil="' + key + '" href="' + url + '" x="0" y="0" width="52" height="72" preserveAspectRatio="xMidYMax meet" style="image-rendering:auto"/>';
        });
      }
      // ---------- Karakter Atölyesi: stil seçimi ve canlı önizleme ----------
      var STIL_AT = { a: { moving: false, hold: true, still: 0, dist: 0, tv: 0, walkAmt: 0, phase: 0, face: 1, dirY: 1, sq: 0, hairO: 0, hairV: 0, blink: 0, blinkT: 2, cheer: 0, live: true, lookX: 0, turnK: 0, hop: 0 }, viewMode: "auto", openAt: 0, gk: "", gl: null, px: {} };
      function stilAtolyeLook(ch) {
        try {
          if (typeof skinEd !== "undefined" && skinEd.ready !== undefined) {
            var rc = skinEd.recipes && skinEd.recipes[ch];
            var g = skinEd.work && skinEd.work[ch + "front"], o = typeof skinOrigGrid !== "undefined" && skinOrigGrid[ch + "front"];
            if (rc) {
              var gen = typeof skinGenFor === "function" ? skinGenFor(ch) : null;
              var unchangedGen = Boolean(gen && gen.front && g && g.every(function (c, i) { return c === gen.front[i]; }));
              if (skinEd.mode === "ready" || unchangedGen) return stilFromRecipe(rc);
            }
            if (g && (!o || !g.every(function (c, i) { return c === o[i]; }))) {
              var k = ch + g.join("") + (rc ? JSON.stringify(rc) : "");
              if (STIL_AT.gk !== k) {
                var baseL = stilFromGrid(g);
                if (rc) {
                  var rl = stilFromRecipe(rc);
                  baseL.skirt = rl.skirt;
                  if (rl.acc !== "yok") baseL.acc = rl.acc;
                  if (rl.eyeC) baseL.eyeC = rl.eyeC;
                }
                STIL_AT.gk = k; STIL_AT.gl = baseL;
              }
              return STIL_AT.gl;
            }
          }
        } catch (e) {}
        return hdHeroLook(ch);
      }
      function stilAtolyeChips() {
        var box = $("skinStilChips");
        if (!box) return;
        var L = hdLook();
        box.replaceChildren();
        STIL_LIST.forEach(function (it) {
          var b = document.createElement("button"); b.type = "button";
          b.className = "skin-chip"; b.textContent = it[1];
          b.setAttribute("aria-pressed", String(L.mode === "hd" && L.char === it[0]));
          b.addEventListener("click", function () {
            var l = hdLook(); l.char = it[0]; l.mode = "hd";
            if (typeof skinEd !== "undefined") skinEd.dirty = true;
            STIL_AT.openAt = performance.now();
            stilAtolyeChips(); stilSemboller();
            // Hazır galerisi de yeni stilde çizilsin
            if (typeof renderReady === "function" && typeof skinEd !== "undefined" && skinEd.mode === "ready") renderReady();
          });
          box.appendChild(b);
        });
      }
      function stilAtolyeCiz(now, dtSec) {
        var ov = $("ovSkin"), c = $("skinStilPrev");
        if (!ov || ov.hidden || !c || typeof skinEd === "undefined") return;
        var dt = Math.min(.05, dtSec || .016);
        var x = c.getContext("2d"), a = STIL_AT.a;
        if (!STIL_AT.openAt) STIL_AT.openAt = now;
        var t = ((now - STIL_AT.openAt) / 1000) % 6.4, ch = skinEd.ch || "bulut", L = hdLook();
        var vm = STIL_AT.viewMode || "auto";
        if (vm === "auto") {
          a.dirY = t < 2.8 ? 1 : (t < 4.6 ? 0 : (t < 5.8 ? -1 : 1));
          a.moving = t >= 2.8 && t < 5.8;
        } else {
          a.dirY = vm === "front" ? 1 : (vm === "side" ? 0 : -1);
          a.moving = vm !== "front" || a.hop > 0 || a.cheer > 0;
        }
        a.walkAmt = a.moving ? Math.min(1, (a.walkAmt || 0) + dt * 12) : Math.max(0, (a.walkAmt || 0) - dt * 8);
        a.dist = a.moving ? a.dist + dt / .14 : Math.round(a.dist);
        a.tv = a.dist - Math.floor(a.dist); a.phase = Math.PI * a.dist + Math.PI / 2;
        if (a.hop > 0) a.hop = Math.max(0, a.hop - dt);
        if (a.cheer > 0) a.cheer = Math.max(0, a.cheer - dt);
        a.blinkT -= dt; if (a.blinkT < 0) { a.blink = .12; a.blinkT = 2.6; } a.blink = Math.max(0, a.blink - dt);
        a.key = ch; a.pers = (HD_DEF[ch] && HD_DEF[ch].pers) || { bob: 1, hair: 1, calm: 0 };
        var cx = c.width / 2, cy = c.height - 16;
        x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, c.width, c.height);
        x.fillStyle = "rgba(10,8,24,.32)"; x.beginPath(); x.ellipse(cx, cy + 4, 48, 11, 0, 0, 7); x.fill();
        x.translate(cx, cy);
        var st = L.mode === "hd" ? L.char : "piksel";
        if (st === "piksel") {
          var v = a.dirY < 0 ? "back" : (a.dirY === 0 ? "side" : "front"), g = skinEd.work && skinEd.work[ch + v];
          if (!g) return;
          var leg = typeof animLegRows === "function" ? animLegRows(g) : null;
          var fi = a.moving ? [0, 1, 2, 3][Math.floor(a.tv * 4) % 4] : 0;
          var fKey = fi ? "-" + fi : "";
          var gridUse = (fi && leg && typeof animFramesFor === "function") ? (animFramesFor(g, v)[fi - 1] || g) : g;
          var k = ch + v + fKey + gridUse.join(""), im = STIL_AT.px[v + fKey];
          if (!im || im.k !== k) { im = STIL_AT.px[v + fKey] = { k: k, img: new Image() }; im.img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 52 72" width="104" height="144" shape-rendering="crispEdges">' + skinGridSvg(gridUse) + "</svg>"); }
          if (!im.img.complete) return;
          var bob = a.moving ? Math.abs(Math.sin(a.phase)) * 4 : 0;
          x.imageSmoothingEnabled = false; x.drawImage(im.img, -75, -208 - bob, 150, 208);
          return;
        }
        var tall = st === "gercekci" || st === "blok" || st === "oyuncak";
        hdDrawHero(x, stilAtolyeLook(ch), a, Math.round(c.height * (tall ? .46 : .55)), now, hdEye(HD_DEF[ch].light));
      }
      function stilAtolyeKur() {
        var top = document.querySelector("#ovSkin .skin-top");
        if (!top || $("skinStil")) return;
        var d = document.createElement("div");
        d.id = "skinStil"; d.className = "skin-stil";
        d.innerHTML = '<div class="skin-stil-prevwrap"><canvas id="skinStilPrev" width="240" height="256" title="Zıplatmak için dokun" aria-label="Karakterin seçili stilde önizlemesi"></canvas><div class="skin-stil-angles" role="group" aria-label="Önizleme açısı"><button type="button" data-pview="auto" aria-pressed="true">Oto</button><button type="button" data-pview="front" aria-pressed="false">Ön</button><button type="button" data-pview="side" aria-pressed="false">Yan</button><button type="button" data-pview="back" aria-pressed="false">Arka</button></div></div>' +
          '<div class="skin-stil-r"><b><svg class="ui-ic" aria-hidden="true"><use href="#ui-sparkles"></use></svg><span>Karakter stili</span></b><small>Seçtiğin çizim stili tüm bölümlerde, haritada ve menülerde anında uygulanır.</small><div id="skinStilChips" class="skin-stil-chips" role="group" aria-label="Karakter stili"></div></div>';
        top.parentNode.insertBefore(d, top.nextSibling);
        $("skinStilPrev").addEventListener("click", function () { STIL_AT.a.hop = .45; STIL_AT.a.cheer = .9; });
        Array.prototype.forEach.call(d.querySelectorAll("[data-pview]"), function (b) {
          b.addEventListener("click", function () {
            STIL_AT.viewMode = b.dataset.pview;
            Array.prototype.forEach.call(d.querySelectorAll("[data-pview]"), function (x) { x.setAttribute("aria-pressed", String(x === b)); });
          });
        });
        stilAtolyeChips();
        new MutationObserver(function () { if (!$("ovSkin").hidden) { STIL_AT.openAt = performance.now(); STIL_AT.viewMode = "auto"; Array.prototype.forEach.call(d.querySelectorAll("[data-pview]"), function (x) { x.setAttribute("aria-pressed", String(x.dataset.pview === "auto")); }); stilAtolyeChips(); stilAtolyeBaslat(); } }).observe($("ovSkin"), { attributes: true, attributeFilter: ["hidden"] });
      }
      function stilAtolyeBaslat() {
        var ov = $("ovSkin");
        if (!ov || ov.hidden || STIL_AT.raf) return;
        var lastT = 0;
        var step = function (now) {
          STIL_AT.raf = 0;
          if (!$("ovSkin") || $("ovSkin").hidden) return;
          var minMs = window.innerWidth <= 720 ? 34 : 16;
          if (!lastT || now - lastT >= minMs) {
            var dt = lastT ? (now - lastT) / 1000 : .016;
            lastT = now;
            try { stilAtolyeCiz(now, dt); } catch (e) {}
          }
          STIL_AT.raf = window.requestAnimationFrame(step);
        };
        STIL_AT.raf = window.requestAnimationFrame(step);
      }
      window.setTimeout(function () { if (window.__kl) window.__kl.stil = { list: STIL_LIST, draw: stilDraw, heroLook: hdHeroLook, fromRecipe: stilFromRecipe, hero: hdDrawHero, look: hdLook, semboller: stilSemboller, orj: stilOrjHtml }; }, 0);
      (function stilInit() {
        var st = document.createElement("style");
        st.textContent = "body.kl-hd.kl-stil-uzun #mazeGrid .maze-actor-tag{bottom:calc(100% + 108%)}" +
          "#ovSkin .skin-stil{display:flex;gap:14px;align-items:center;margin:6px 0 10px;padding:10px 12px;border-radius:15px;border:1px solid var(--el-line);background:rgba(36,25,16,.58)}" +
          "#ovSkin .skin-stil-prevwrap{display:flex;flex-direction:column;align-items:center;gap:5px;flex:0 0 auto}" +
          "#ovSkin #skinStilPrev{width:98px;height:106px;border-radius:14px;border:1px solid rgba(212,162,78,.36);background:radial-gradient(circle at 50% 68%,#2e2116,#140d09);cursor:pointer}" +
          "#ovSkin .skin-stil-angles{display:flex;gap:2px;padding:2px;border-radius:9px;background:rgba(18,12,7,.52);border:1px solid rgba(212,162,78,.2)}" +
          "#ovSkin .skin-stil-angles button{border:0;border-radius:7px;padding:4px 6px;min-height:24px;background:transparent;color:var(--el-muted);font:700 10.5px/1 system-ui,sans-serif;cursor:pointer}" +
          "#ovSkin .skin-stil-angles button[aria-pressed=\"true\"]{background:rgba(234,179,72,.24);color:#f8e2a6}" +
          "#ovSkin .skin-stil-r{display:flex;flex-direction:column;gap:3px;min-width:0;text-align:left}" +
          "#ovSkin .skin-stil-r>b{display:inline-flex;align-items:center;gap:6px;font:800 13.5px/1.2 system-ui,sans-serif;color:#f1efe9}" +
          "#ovSkin .skin-stil-r small{font-size:11.5px;color:var(--el-muted)}" +
          "#ovSkin .skin-stil-chips{display:flex;flex-wrap:wrap;gap:5px;margin-top:3px}" +
          "#ovSkin .skin-stil-chips .skin-chip{min-height:34px;padding:4px 10px;border-radius:9px;font-size:12px}" +
          "#ovSkin .skin-stil-chips .skin-chip:not([aria-pressed=\"true\"]){background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.08);color:var(--el-text)}" +
          "@media(max-width:720px){#ovSkin .skin-stil{display:grid;grid-template-columns:auto minmax(0,1fr);align-items:center;gap:10px;padding:8px 10px;margin:4px 0 8px}#ovSkin #skinStilPrev{width:82px;height:90px}#ovSkin .skin-stil-angles{display:grid;grid-template-columns:1fr 1fr;gap:2px}#ovSkin .skin-stil-angles button{padding:3px 5px;font-size:10px}#ovSkin .skin-stil-r small{display:none}#ovSkin .skin-stil-chips{gap:5px}#ovSkin .skin-stil-chips .skin-chip{min-height:38px;padding:4px 9px;font-size:12px}}";
        document.head.appendChild(st);
        var last = null;
        window.setInterval(function () {
          var sg = $("screenGame"), os = $("ovSkin");
          if ((!sg || sg.hidden) && (!os || os.hidden)) return;
          var c = hdLook().char, tall = c === "gercekci" || c === "blok" || c === "oyuncak";
          if (tall !== last) { document.body.classList.toggle("kl-stil-uzun", tall); last = tall; }
        }, 1200);
        window.setTimeout(function () {
          try { if (typeof skinEd !== "undefined") stilAtolyeKur(); } catch (e) {}
          try { stilSemboller(); } catch (e) {}
          var ref = document.getElementById("pixel-avatar-bulut");
          if (ref && ref.parentNode) {
            var q = false;
            new MutationObserver(function () { if (q) return; q = true; window.setTimeout(function () { q = false; try { stilSemboller(); } catch (e) {} }, 30); }).observe(ref.parentNode, { childList: true, subtree: true });
          }
          var ov = $("ovSkin");
          if (ov && !ov.hidden) stilAtolyeBaslat();
        }, 0);
      })();
