
      // ---------- Karakter stilleri (Faz E) ----------
      // Tek karakter tanımı (Karakter Atölyesi tarifi ya da çizilmiş piksel ızgara) → seçilen stilde çizim.
      // Stiller: v3 Yumuşak Chibi · v2 Çizgi Roman · v1 Klasik Chibi (sa_hero.js) · Retro Piksel · İnce Figür · Küp Blok · Oyuncak Figür (bu dosya)
      var STIL_LIST = [["v3", "Yumuşak Chibi"], ["v2", "Çizgi Roman"], ["v1", "Klasik Chibi"], ["piksel", "Retro Piksel"], ["gercekci", "İnce Figür"], ["blok", "Küp Blok"], ["oyuncak", "Oyuncak Figür"]];
      var STIL_HAIR = { long: "uzun", wavy: "uzun", braids: "uzun", twintails: "at", pony: "at", sidepony: "at", buns: "topuz", manbun: "topuz", curly: "kıvırcık", afro: "kıvırcık" };
      var STIL_ACC = { bow: "kurdele", flower: "kurdele", band: "kurdele", catears: "kurdele", crown: "taç", halo: "taç", glasses: "gözlük", goggles: "gözlük", cap: "şapka", beret: "şapka", beanie: "şapka", witch: "şapka", wizard: "şapka", chefhat: "şapka", helmet: "şapka", astrohelm: "şapka", firehelm: "şapka", partyhat: "şapka", detective: "şapka" };
      var STIL_SKIRT = { dress: 1, gown: 1, tutu: 1, robe: 1, kimono: 1 };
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
          var gv = typeof skinGenViews !== "undefined" && skinGenViews[type];
          var saved = typeof skinSaved !== "undefined" && skinSaved[type] && skinSaved[type].front;
          if (rc && (gv || !saved)) { key = "r" + JSON.stringify(rc); src = "r"; }
          else if (saved) { key = "g" + saved; src = "g"; }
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
      function stilRR(x, X, Y, W, H, r) { x.beginPath(); if (x.roundRect) x.roundRect(X, Y, W, H, r); else x.rect(X, Y, W, H); }
      // ---------- Blok ----------
      function stilBlok(x, L, a, s, now, eye) {
        var m = stilMotion(a, s, now), u = s / 26, pants = L.pants || hdShade(L.cloth, -.45), shoe = hdShade(pants, -.35);
        var sk = L.skin, skD = hdShade(sk, -.15), hr = L.hair, hrD = hdShade(hr, -.25), cl = L.cloth, clD = hdShade(cl, -.2);
        function box(X, Y, W, H, c, cd) { x.fillStyle = c; x.fillRect(X, Y, W, H); x.fillStyle = cd; x.fillRect(X + W - Math.max(1, W * .18), Y, Math.max(1, W * .18), H); x.fillStyle = "rgba(255,255,255,.12)"; x.fillRect(X, Y, W, Math.max(1, u * .6)); }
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
          [-1, 1].forEach(function (k) { var sw = m.w * k * 1.2 * u; box(k < 0 ? -8 * u : 4 * u, -24 * u - sw * .3, 4 * u, 12 * u, cl, clD); x.fillStyle = sk; x.fillRect(k < 0 ? -8 * u : 4 * u, -14.5 * u - sw * .3, 4 * u, 2.5 * u); });
          box(-4 * u, -32 * u, 8 * u, 8 * u, m.back ? hr : sk, m.back ? hrD : skD);
          x.fillStyle = hr; x.fillRect(-4 * u, -32 * u, 8 * u, 2 * u);
          if (!m.back) {
            x.fillRect(-4 * u, -30 * u, 1 * u, 2 * u); x.fillRect(3 * u, -30 * u, 1 * u, 2 * u);
            if (L.hairStyle === "uzun") { x.fillRect(-4.6 * u, -30 * u, 1.2 * u, 9 * u); x.fillRect(3.4 * u, -30 * u, 1.2 * u, 9 * u); }
            var ey = -28 * u, eh = m.blink ? .3 * u : 1.2 * u;
            [-1, 1].forEach(function (k) { x.fillStyle = "#fff"; x.fillRect(k < 0 ? -3 * u : 1 * u, ey, 2 * u, 1.2 * u); x.fillStyle = L.eyeC || eye || "#2a1c14"; x.fillRect(k < 0 ? -2 * u : 1 * u, ey + 1.2 * u - eh, 1 * u, eh); });
            x.fillStyle = hdShade(sk, -.35); x.fillRect(-1.5 * u, -25.8 * u, 3 * u, .7 * u);
          } else if (L.hairStyle === "uzun" || L.hairStyle === "at") { x.fillStyle = hrD; x.fillRect(-4 * u, -24 * u, 8 * u, 4 * u); }
          if (L.acc === "gözlük" && !m.back) { x.fillStyle = "rgba(30,30,40,.9)"; x.fillRect(-3.4 * u, -28.4 * u, 6.8 * u, .6 * u); }
        }
        if (L.acc === "şapka") { x.fillStyle = hdShade(L.cloth, .15); x.fillRect(-4.6 * u, -34 * u, 9.2 * u, 3 * u); }
        if (L.acc === "taç") { x.fillStyle = "#ffd34d"; x.fillRect(-3 * u, -34 * u, 6 * u, 2 * u); x.fillRect(-3 * u, -35 * u, 1 * u, 1 * u); x.fillRect(-.5 * u, -35 * u, 1 * u, 1 * u); x.fillRect(2 * u, -35 * u, 1 * u, 1 * u); }
        if (L.acc === "kurdele") { x.fillStyle = "#ff5f9e"; x.fillRect(2 * u, -33.5 * u, 3 * u, 2 * u); }
        x.restore();
      }
      // ---------- Oyuncak figür ----------
      function stilOyuncak(x, L, a, s, now, eye) {
        var m = stilMotion(a, s, now), u = s / 24, pants = L.pants || hdShade(L.cloth, -.45), sk = L.skin, cl = L.cloth;
        function gloss(X, Y, W, H) { x.fillStyle = "rgba(255,255,255,.28)"; stilRR(x, X + W * .12, Y + H * .1, W * .22, H * .55, W * .1); x.fill(); }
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
          x.save(); x.translate(m.side ? 0 : k * 6.6 * u, -22 * u); x.rotate((m.side ? -sw : m.w * k * .25) + (m.side ? 0 : k * .12));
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
          (m.side ? [1] : [-1, 1]).forEach(function (k) { x.beginPath(); x.ellipse(fx + (m.side ? 0 : k * 1.8 * u), ey, .7 * u, m.blink ? .15 * u : .9 * u, 0, 0, 7); x.fill(); });
          x.strokeStyle = "#1b1622"; x.lineWidth = .55 * u; x.lineCap = "round"; x.beginPath(); x.arc(fx, ey + 1.3 * u, 1.6 * u, .2 * Math.PI, .8 * Math.PI); x.stroke();
          if (L.acc === "gözlük") { x.strokeStyle = "#222"; x.lineWidth = .45 * u; [-1, 1].forEach(function (k) { x.strokeRect(fx + k * 1.8 * u - 1.2 * u, ey - 1 * u, 2.4 * u, 2 * u); }); }
        }
        if (L.acc === "şapka") { x.fillStyle = hdShade(cl, .2); stilRR(x, hx - 1 * u, hy - 3 * u, hw + 2 * u, 3 * u, 1 * u); x.fill(); }
        if (L.acc === "taç") { x.fillStyle = "#ffd34d"; x.beginPath(); x.moveTo(-3 * u, hy - 1 * u); x.lineTo(-3 * u, hy - 4 * u); x.lineTo(-1.5 * u, hy - 2.5 * u); x.lineTo(0, hy - 4.5 * u); x.lineTo(1.5 * u, hy - 2.5 * u); x.lineTo(3 * u, hy - 4 * u); x.lineTo(3 * u, hy - 1 * u); x.fill(); }
        if (L.acc === "kurdele") { x.fillStyle = "#ff5f9e"; x.beginPath(); x.ellipse(3.6 * u, hy - .6 * u, 1.6 * u, 1 * u, .3, 0, 7); x.fill(); }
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
          var an = m.side ? -m.w * .45 * k : m.w * k * .22 + k * .06;
          var el = seg(shX, -31 * u, an, 7.5 * u, 3.2 * u, front ? cl : hdShade(cl, -.15));
          var hd = seg(el[0], el[1], an - (m.mv ? .25 : .08), 6.5 * u, 2.8 * u, front ? cl : hdShade(cl, -.15));
          x.fillStyle = sk; x.beginPath(); x.ellipse(hd[0], hd[1] + .6 * u, 1.2 * u, 1.5 * u, 0, 0, 7); x.fill();
        }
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
          var ec = L.eyeC || eye || "#3a2a20", ey = hcy + .2 * u;
          (m.side ? [1] : [-1, 1]).forEach(function (k) {
            var exx = m.side ? hcx + 2.2 * u : hcx + k * 1.5 * u;
            x.fillStyle = "#fbf7f2"; x.beginPath(); x.ellipse(exx, ey, .85 * u, m.blink ? .1 * u : .5 * u, 0, 0, 7); x.fill();
            if (!m.blink) { x.fillStyle = ec; x.beginPath(); x.arc(exx + (m.side ? .3 * u : 0), ey, .4 * u, 0, 7); x.fill(); x.fillStyle = "#111"; x.beginPath(); x.arc(exx + (m.side ? .3 * u : 0), ey, .18 * u, 0, 7); x.fill(); }
            x.strokeStyle = hdShade(L.hair, -.2); x.lineWidth = .35 * u; x.beginPath(); x.moveTo(exx - .9 * u, ey - 1.1 * u); x.lineTo(exx + .9 * u, ey - 1.25 * u); x.stroke();
          });
          x.strokeStyle = hdShade(sk, -.3); x.lineWidth = .3 * u; x.beginPath(); x.moveTo(hcx + (m.side ? 3.4 : 0) * u, ey + .5 * u); x.lineTo(hcx + (m.side ? 3.6 : .3) * u, ey + 1.6 * u); x.stroke();
          x.fillStyle = "#b8606a"; x.beginPath(); x.ellipse(hcx + (m.side ? 2.8 : 0) * u, ey + 2.6 * u, (m.side ? .5 : .95) * u, .32 * u, 0, 0, 7); x.fill();
          if (L.acc === "gözlük") { x.strokeStyle = "#20202a"; x.lineWidth = .3 * u; (m.side ? [1] : [-1, 1]).forEach(function (k) { x.beginPath(); x.ellipse(m.side ? hcx + 2.2 * u : hcx + k * 1.5 * u, ey, 1.1 * u, .8 * u, 0, 0, 7); x.stroke(); }); }
        }
        if (L.acc === "şapka") { x.fillStyle = hdShade(cl, .1); x.beginPath(); x.ellipse(hcx, hcy - hr * .7, hr * 1.02, hr * .55, 0, Math.PI, Math.PI * 2); x.fill(); }
        if (L.acc === "taç") { x.fillStyle = "#e8c046"; x.beginPath(); x.moveTo(hcx - 2.6 * u, hcy - hr * .9); x.lineTo(hcx - 2.6 * u, hcy - hr * 1.5); x.lineTo(hcx - 1.2 * u, hcy - hr * 1.15); x.lineTo(hcx, hcy - hr * 1.6); x.lineTo(hcx + 1.2 * u, hcy - hr * 1.15); x.lineTo(hcx + 2.6 * u, hcy - hr * 1.5); x.lineTo(hcx + 2.6 * u, hcy - hr * .9); x.fill(); }
        if (L.acc === "kurdele") { x.fillStyle = "#e0507e"; x.beginPath(); x.ellipse(hcx + 2.8 * u, hcy - hr * .9, 1.3 * u, .8 * u, .4, 0, 7); x.fill(); }
        x.restore();
      }
      // ---------- Retro Piksel: Atölye çiziminden türetilmiş yürüyüş kareleriyle ----------
      var STIL_PX = {};
      function stilPxLoad(key, html) {
        var c = STIL_PX[key];
        if (!c || c.h !== html) {
          var img = new Image(); c = STIL_PX[key] = { h: html, img: img, ok: false };
          img.onload = function () { c.ok = true; };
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
          urls[it.id] = o.toDataURL("image/png");
        });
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
        if (STIL_SEM.key !== key) { var u = stilSemCiz(st, looks, ids); if (!u) return; STIL_SEM = { key: key, urls: u }; }
        need.forEach(function (it) {
          var el = document.getElementById(it.id), url = STIL_SEM.urls[it.id];
          if (el && url) el.innerHTML = '<image data-stil="' + key + '" href="' + url + '" x="0" y="0" width="52" height="72" preserveAspectRatio="xMidYMax meet" style="image-rendering:auto"/>';
        });
      }
      // ---------- Karakter Atölyesi: stil seçimi ve canlı önizleme ----------
      var STIL_AT = { a: { moving: true, hold: true, still: 0, dist: 0, tv: 0, walkAmt: 1, phase: 0, face: 1, dirY: 1, sq: 0, hairO: 0, hairV: 0, blink: 0, blinkT: 2, cheer: 0, live: true, lookX: 0, turnK: 0, hop: 0 }, viewMode: "auto", gk: "", gl: null, px: {} };
      function stilAtolyeLook(ch) {
        try {
          if (typeof skinEd !== "undefined" && skinEd.ready !== undefined) {
            var rc = skinEd.recipes && skinEd.recipes[ch];
            if (skinEd.mode === "ready" && rc) return stilFromRecipe(rc);
            var g = skinEd.work && skinEd.work[ch + "front"], o = typeof skinOrigGrid !== "undefined" && skinOrigGrid[ch + "front"];
            if (g && (!o || !g.every(function (c, i) { return c === o[i]; }))) {
              var k = ch + g.join("");
              if (STIL_AT.gk !== k) { STIL_AT.gk = k; STIL_AT.gl = stilFromGrid(g); }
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
          b.addEventListener("click", function () { var l = hdLook(); l.char = it[0]; l.mode = "hd"; saveStore(); stilAtolyeChips(); stilSemboller(); });
          box.appendChild(b);
        });
      }
      function stilAtolyeCiz(now) {
        var ov = $("ovSkin"), c = $("skinStilPrev");
        if (!ov || ov.hidden || !c || typeof skinEd === "undefined") return;
        var x = c.getContext("2d"), a = STIL_AT.a, t = (now / 1000) % 6, ch = skinEd.ch || "bulut", L = hdLook();
        var vm = STIL_AT.viewMode || "auto";
        a.moving = vm === "auto" ? t < 4.6 : true;
        a.dirY = vm === "front" ? 1 : (vm === "side" ? 0 : (vm === "back" ? -1 : (t < 1.8 ? 0 : (t < 3.4 ? 1 : (t < 4.6 ? -1 : 1)))));
        a.walkAmt = a.moving ? Math.min(1, (a.walkAmt || 0) + .016 * 12) : Math.max(0, (a.walkAmt || 0) - .016 * 8);
        a.dist = a.moving ? a.dist + .016 / .14 : Math.round(a.dist);
        a.tv = a.dist - Math.floor(a.dist); a.phase = Math.PI * a.dist + Math.PI / 2;
        if (a.hop > 0) a.hop = Math.max(0, a.hop - .016);
        if (a.cheer > 0) a.cheer = Math.max(0, a.cheer - .016);
        a.blinkT -= .016; if (a.blinkT < 0) { a.blink = .12; a.blinkT = 2.6; } a.blink = Math.max(0, a.blink - .016);
        a.key = ch; a.pers = (HD_DEF[ch] && HD_DEF[ch].pers) || { bob: 1, hair: 1, calm: 0 };
        var cx = c.width / 2, cy = c.height - 20;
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
        hdDrawHero(x, stilAtolyeLook(ch), a, 124, now, hdEye(HD_DEF[ch].light));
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
        new MutationObserver(function () { if (!$("ovSkin").hidden) stilAtolyeChips(); }).observe($("ovSkin"), { attributes: true, attributeFilter: ["hidden"] });
      }
      window.setTimeout(function () { if (window.__kl) window.__kl.stil = { list: STIL_LIST, draw: stilDraw, heroLook: hdHeroLook, fromRecipe: stilFromRecipe, hero: hdDrawHero, look: hdLook, semboller: stilSemboller, orj: stilOrjHtml }; }, 0);
      (function stilInit() {
        var st = document.createElement("style");
        st.textContent = "body.kl-hd.kl-stil-uzun #mazeGrid .maze-actor-tag{bottom:calc(100% + 108%)}" +
          "#ovSkin .skin-stil{display:flex;gap:16px;align-items:center;margin:8px 0 14px;padding:12px 14px;border-radius:16px;border:1px solid var(--el-line);background:rgba(255,255,255,.035)}" +
          "#ovSkin .skin-stil-prevwrap{display:flex;flex-direction:column;align-items:center;gap:6px;flex:0 0 auto}" +
          "#ovSkin #skinStilPrev{width:118px;height:126px;border-radius:14px;border:1px solid rgba(212,162,78,.28);background:radial-gradient(circle at 50% 68%,#262e46,#121622);cursor:pointer}" +
          "#ovSkin .skin-stil-angles{display:flex;gap:3px;padding:2px;border-radius:9px;background:rgba(0,0,0,.32);border:1px solid rgba(226,212,178,.14)}" +
          "#ovSkin .skin-stil-angles button{border:0;border-radius:7px;padding:4px 7px;min-height:24px;background:transparent;color:var(--el-muted);font:700 10.5px/1 system-ui,sans-serif;cursor:pointer}" +
          "#ovSkin .skin-stil-angles button[aria-pressed=\"true\"]{background:rgba(234,179,72,.24);color:#f8e2a6}" +
          "#ovSkin .skin-stil-r{display:flex;flex-direction:column;gap:4px;min-width:0;text-align:left}" +
          "#ovSkin .skin-stil-r>b{display:inline-flex;align-items:center;gap:6px;font:800 14px/1.2 system-ui,sans-serif;color:#f1efe9}" +
          "#ovSkin .skin-stil-r small{font-size:12px;color:var(--el-muted)}" +
          "#ovSkin .skin-stil-chips{display:flex;flex-wrap:wrap;gap:6px;margin-top:4px}" +
          "#ovSkin .skin-stil-chips .skin-chip{min-height:36px;padding:5px 11px;border-radius:9px;font-size:12.5px}" +
          "#ovSkin .skin-stil-chips .skin-chip:not([aria-pressed=\"true\"]){background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.08);color:var(--el-text)}" +
          "@media(max-width:720px){#ovSkin .skin-stil{flex-direction:column;align-items:stretch;gap:10px;padding:10px}#ovSkin .skin-stil-prevwrap{flex-direction:row;justify-content:center;gap:12px}#ovSkin .skin-stil-angles{flex-direction:column}#ovSkin .skin-stil-r{text-align:center}#ovSkin .skin-stil-r>b,#ovSkin .skin-stil-chips{justify-content:center}}";
        document.head.appendChild(st);
        var last = null;
        window.setInterval(function () {
          var c = hdLook().char, tall = c === "gercekci" || c === "blok" || c === "oyuncak";
          if (tall !== last) { document.body.classList.toggle("kl-stil-uzun", tall); last = tall; }
          try { stilSemboller(); } catch (e) {}
        }, 400);
        window.setTimeout(function () {
          try { stilAtolyeKur(); } catch (e) {}
          try { stilSemboller(); } catch (e) {}
          var ref = document.getElementById("pixel-avatar-bulut");
          if (ref && ref.parentNode) {
            var q = false;
            new MutationObserver(function () { if (q) return; q = true; window.setTimeout(function () { q = false; try { stilSemboller(); } catch (e) {} }, 30); }).observe(ref.parentNode, { childList: true, subtree: true });
          }
          var loop = function (now) { try { stilAtolyeCiz(now); } catch (e) {} window.requestAnimationFrame(loop); };
          window.requestAnimationFrame(loop);
        }, 0);
      })();
