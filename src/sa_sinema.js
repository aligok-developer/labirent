      // ---------- Sinematik hikâye (L16-5) ----------
      // Hikâye sahnelerini (storyDraw; oynatıcı sa_story.js'te) zaman çizelgesiyle çizer:
      // kahramanlar yürüyerek girer/çıkar, Gölge kaçar/saklanır, kamera yavaşça yaklaşır, sinema bantları,
      // katmanlı arka plan, sahneler arası kararma, daktilo alt yazı ve okuma süresine göre kendiliğinden ilerleme.
      var SINEMA = { last: 0, a: {}, key: "", idx: -1, typed: 0, doneAt: 0, auto: true };
      var sinemaReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      // Dünya sırası: g11..g20 → 0..9, c1..c10 → 0..9, coopIntro → 0, final → 9
      function sinemaWorld(key) {
        if (key === "final") return 9;
        if (key === "coopIntro") return 0;
        var m = /^[cg](\d+)/.exec(key); if (!m) return 0;
        var n = Number(m[1]); return Math.max(0, Math.min(9, key[0] === "g" ? n - 11 : n - 1));
      }
      function sinemaEase(u) { u = Math.max(0, Math.min(1, u)); return u * u * (3 - 2 * u); }
      function sinemaLerp(a, b, u) { return a + (b - a) * sinemaEase(u); }
      // Anahtar karelerden konum: kf = [[zaman, x], ...]; dönen: {x, moving, face}
      function sinemaPath(kf, t) {
        if (t <= kf[0][0]) return { x: kf[0][1], moving: false, face: kf[1] && kf[1][1] < kf[0][1] ? -1 : 1 };
        for (var i = 1; i < kf.length; i += 1) {
          if (t < kf[i][0]) {
            var a = kf[i - 1], b = kf[i], u = (t - a[0]) / (b[0] - a[0]), mv = b[1] !== a[1];
            return { x: mv ? a[1] + (b[1] - a[1]) * u : a[1], moving: mv, face: b[1] < a[1] ? -1 : 1 };
          }
        }
        var L = kf[kf.length - 1], P = kf[kf.length - 2];
        return { x: L[1], moving: false, face: P && L[1] < P[1] ? -1 : 1 };
      }
      // Kahraman: oyundaki çizim (hdDrawHero) + kendi yürüyüş durumu
      function sinemaHero(x, type, cx, cy, s, dt, o) {
        var a = SINEMA.a[type] || (SINEMA.a[type] = { key: type, moving: false, still: 1, phase: 0, face: 1, dirY: 1, sq: 0, hairO: 0, hairV: 0, blink: 0, blinkT: 2, cheer: 0, live: true, dist: 0, tv: 0, turnK: 0, hop: 0, walkAmt: 0, pers: HD_DEF[type].pers });
        a.live = !sinemaReduced;
        a.moving = !!o.moving; a.dirY = o.front ? 1 : 0; a.face = 1;
        if (a.moving) { a.dist += dt / (o.run ? .1 : .16); a.walkAmt = Math.min(1, a.walkAmt + dt * 12); }
        else { a.dist = 0; a.walkAmt = Math.max(0, a.walkAmt - dt * 8); }
        a.tv = a.dist - Math.floor(a.dist); a.phase = Math.PI * a.dist + Math.PI / 2;
        a.cheer = o.cheer ? (o.t % 1.2) : 0;
        if (a.live) { a.hairV += (-a.hairO * 60 - a.hairV * 7) * dt + (a.moving ? Math.sin(a.phase) * .004 : 0); a.hairO += a.hairV * dt; }
        a.blinkT -= dt; if (a.blinkT < 0) { a.blink = .12; a.blinkT = 2 + Math.random() * 2.5; } a.blink = Math.max(0, a.blink - dt);
        var hop = o.hop ? Math.abs(Math.sin(o.t * 6)) * s * .08 : 0;
        x.save();
        x.fillStyle = "rgba(10,8,24,.3)"; x.beginPath(); x.ellipse(cx, cy + 2, s * .26 * (1 - hop / s), s * .065, 0, 0, 7); x.fill();
        x.translate(cx, cy - hop);
        if (o.face === -1 && !o.front) x.scale(-1, 1);
        try { hdDrawHero(x, hdHeroLook(type), a, s, performance.now(), hdEye(HD_DEF[type].light)); } catch (e) {}
        x.restore();
      }
      function sinemaSpark(x, cx, cy, r, t, col, n) {
        for (var i = 0; i < n; i += 1) {
          var a = i * 2.39996 + t * 1.3, d = r * (.3 + ((i * 37) % 10) / 14), tw = .5 + .5 * Math.sin(t * 5 + i * 1.7);
          x.fillStyle = "rgba(" + col + "," + (.25 + .6 * tw) + ")";
          var sz = 1.5 + tw * 2.5; x.fillRect(cx + Math.cos(a) * d - sz / 2, cy + Math.sin(a) * d * .7 - sz / 2, sz, sz);
        }
      }
      function sinemaHeart(x, cx, cy, r, glow) {
        x.save(); x.translate(cx, cy);
        var g = x.createRadialGradient(0, 0, 0, 0, 0, r * 3.2); g.addColorStop(0, "rgba(255,160,200," + (.55 * glow) + ")"); g.addColorStop(1, "rgba(255,160,200,0)");
        x.fillStyle = g; x.fillRect(-r * 3.2, -r * 3.2, r * 6.4, r * 6.4);
        x.fillStyle = "#ff8fb8"; x.beginPath();
        x.moveTo(0, r * .9); x.bezierCurveTo(-r * 1.4, -r * .1, -r * .7, -r * 1.2, 0, -r * .45); x.bezierCurveTo(r * .7, -r * 1.2, r * 1.4, -r * .1, 0, r * .9);
        x.fill(); x.fillStyle = "rgba(255,255,255,.55)"; x.beginPath(); x.ellipse(-r * .38, -r * .45, r * .16, r * .1, -.6, 0, 7); x.fill();
        x.restore();
      }
      // Dünyaya özgü sahne süsleri (orta katman, ufuk çizgisinde). Birlikte dünyaları kendi gökyüzü renklerini kullanır.
      var SINEMA_COOP_BG = { temple: ["#2a2033", "#8a6a48"], duo: ["#2a1420", "#a8503a"], ice: ["#132a44", "#9fd3e8"], rock: ["#1a0f2e", "#8a3a8a"], sehir: ["#1b2030", "#6a6f88"], forest: ["#0f2418", "#4f7a4a"], portal: ["#1a1440", "#5a6fd0"], crystal: ["#2a1440", "#c47ab8"], chaos: ["#0e1220", "#3a4660"], heart: ["#3a1530", "#d98aa8"] };
      function sinemaGear(x, cx, cy, r, a, col) {
        x.save(); x.translate(cx, cy); x.rotate(a); x.fillStyle = col; x.beginPath();
        for (var i = 0; i < 16; i += 1) { var u = i * Math.PI / 8, rr = i % 2 ? r : r * 1.22; x.lineTo(Math.cos(u) * rr, Math.sin(u) * rr); x.lineTo(Math.cos(u + Math.PI / 8 * .6) * rr, Math.sin(u + Math.PI / 8 * .6) * rr); }
        x.closePath(); x.fill(); x.globalCompositeOperation = "destination-out"; x.beginPath(); x.arc(0, 0, r * .35, 0, 7); x.fill(); x.restore();
      }
      var SINEMA_PROPS = {
        temple: function (x, W, H, k, t, hz) { for (var i = 0; i < 4; i += 1) { var px = W * (.08 + i * .3); x.fillStyle = "rgba(240,220,180,.16)"; x.fillRect(px, hz - 120 * k, 22 * k, 120 * k); x.fillRect(px - 6 * k, hz - 126 * k, 34 * k, 8 * k); } },
        duo: function (x, W, H, k, t, hz) { for (var i = 0; i < 5; i += 1) { var fx = W * (.05 + i * .07), fh = (26 + 10 * Math.sin(t * 7 + i * 2)) * k; x.fillStyle = "rgba(255,140,60,.38)"; x.beginPath(); x.moveTo(fx - 9 * k, hz); x.quadraticCurveTo(fx, hz - fh * 2, fx + 9 * k, hz); x.fill(); } for (var j = 0; j < 7; j += 1) { var dy = ((t * 90 + j * 53) % 160) * k; x.fillStyle = "rgba(140,200,255,.45)"; x.beginPath(); x.ellipse(W * (.68 + j * .045), hz - 170 * k + dy, 3 * k, 5 * k, 0, 0, 7); x.fill(); } },
        ice: function (x, W, H, k, t, hz) { for (var i = 0; i < 7; i += 1) { var ix = W * (.04 + i * .15), ih = (40 + (i * 37) % 50) * k; x.fillStyle = "rgba(200,240,255,.22)"; x.beginPath(); x.moveTo(ix - 14 * k, hz); x.lineTo(ix, hz - ih); x.lineTo(ix + 14 * k, hz); x.fill(); } },
        rock: function (x, W, H, k, t, hz) { ["255,90,180", "90,200,255", "255,220,90"].forEach(function (c, i) { var a = Math.sin(t * 1.4 + i * 2) * .5; x.save(); x.translate(W * (.2 + i * .3), 0); x.rotate(a); var g = x.createLinearGradient(0, 0, 0, hz); g.addColorStop(0, "rgba(" + c + ",.32)"); g.addColorStop(1, "rgba(" + c + ",0)"); x.fillStyle = g; x.beginPath(); x.moveTo(-6 * k, 0); x.lineTo(6 * k, 0); x.lineTo(70 * k, hz); x.lineTo(-70 * k, hz); x.fill(); x.restore(); }); },
        sehir: function (x, W, H, k, t, hz) { for (var i = 0; i < 9; i += 1) { var bx = W * (i * .12 - .02), bh = (60 + (i * 47) % 70) * k, bw = 50 * k; x.fillStyle = "rgba(10,12,24,.4)"; x.fillRect(bx, hz - bh, bw, bh); for (var w = 0; w < 6; w += 1) if ((i + w) % 3) { x.fillStyle = "rgba(255,214,120," + (.25 + .2 * Math.sin(t + i + w)) + ")"; x.fillRect(bx + 8 * k + (w % 2) * 22 * k, hz - bh + 10 * k + Math.floor(w / 2) * 18 * k, 8 * k, 8 * k); } } },
        forest: function (x, W, H, k, t, hz) { for (var i = 0; i < 8; i += 1) { var tx = W * (i * .14 - .03), th = (90 + (i * 31) % 50) * k; x.fillStyle = "rgba(8,24,14,.42)"; for (var l = 0; l < 3; l += 1) { x.beginPath(); x.moveTo(tx - (30 - l * 7) * k, hz - th * l / 3.2); x.lineTo(tx, hz - th * (l + 1) / 3); x.lineTo(tx + (30 - l * 7) * k, hz - th * l / 3.2); x.fill(); } } x.fillStyle = "rgba(220,235,225,.08)"; x.fillRect(-W, hz - 30 * k + Math.sin(t * .6) * 6 * k, W * 3, 40 * k); },
        portal: function (x, W, H, k, t, hz) { [["90,170,255", .18], ["255,160,70", .82]].forEach(function (p) { x.save(); x.translate(W * p[1], hz - 70 * k); x.rotate(t * 1.5); for (var r = 0; r < 4; r += 1) { x.strokeStyle = "rgba(" + p[0] + "," + (.45 - r * .1) + ")"; x.lineWidth = 4 * k; x.beginPath(); x.ellipse(0, 0, (36 - r * 7) * k, (50 - r * 9) * k, r * .6, 0, 5); x.stroke(); } x.restore(); }); },
        crystal: function (x, W, H, k, t, hz) { for (var i = 0; i < 6; i += 1) { var cx = W * (.06 + i * .18), ch = (50 + (i * 29) % 40) * k, gl = .25 + .15 * Math.sin(t * 2 + i); x.fillStyle = "rgba(255,150,220," + gl + ")"; x.beginPath(); x.moveTo(cx, hz - ch); x.lineTo(cx + 14 * k, hz - ch * .4); x.lineTo(cx + 8 * k, hz); x.lineTo(cx - 8 * k, hz); x.lineTo(cx - 14 * k, hz - ch * .4); x.fill(); } },
        chaos: function (x, W, H, k, t, hz) { x.strokeStyle = "rgba(180,200,255,.28)"; x.lineWidth = 1.5 * k; x.beginPath(); for (var i = 0; i < 40; i += 1) { var rx = ((i * 83) % 700) * k - 30 * k, ry = ((t * 420 + i * 61) % (hz + 40)) - 40; x.moveTo(rx, ry); x.lineTo(rx - 6 * k, ry + 16 * k); } x.stroke(); if ((t % 4.2) < .12) { x.fillStyle = "rgba(230,240,255,.35)"; x.fillRect(-W, -H, W * 3, H * 3); } },
        heart: function (x, W, H, k, t, hz) { for (var i = 0; i < 9; i += 1) { var hx = W * ((i * .13 + .04) % 1), hy = hz - ((t * 30 + i * 47) % 200) * k; sinemaHeart(x, hx, hy, (5 + i % 3 * 2) * k, .5); } },
        workshop: function (x, W, H, k, t, hz) { sinemaGear(x, W * .12, hz - 50 * k, 34 * k, t * .6, "rgba(230,190,120,.2)"); sinemaGear(x, W * .2, hz - 100 * k, 20 * k, -t * 1, "rgba(230,190,120,.18)"); sinemaGear(x, W * .9, hz - 60 * k, 40 * k, -t * .5, "rgba(230,190,120,.18)"); },
        mirror: function (x, W, H, k, t, hz) { for (var i = 0; i < 4; i += 1) { var mx = W * (.1 + i * .27); x.strokeStyle = "rgba(240,220,160,.35)"; x.lineWidth = 4 * k; x.beginPath(); x.ellipse(mx, hz - 70 * k, 26 * k, 56 * k, 0, 0, 7); x.stroke(); x.fillStyle = "rgba(200,220,255,.1)"; x.fill(); var sh = ((t * .5 + i * .25) % 1); x.fillStyle = "rgba(255,255,255,.18)"; x.fillRect(mx - 20 * k + sh * 40 * k, hz - 110 * k, 5 * k, 70 * k); } },
        glacier: function (x, W, H, k, t, hz) { SINEMA_PROPS.ice(x, W, H, k, t, hz); for (var i = 0; i < 3; i += 1) { var fx = W * (.25 + i * .25); x.fillStyle = "rgba(140,255,200,.25)"; x.beginPath(); x.moveTo(fx - 6 * k, hz - 50 * k); x.lineTo(fx - 18 * k, hz); x.lineTo(fx + 18 * k, hz); x.lineTo(fx + 6 * k, hz - 50 * k); x.fill(); var by = (t * 30 + i * 20) % 40; x.beginPath(); x.arc(fx, hz - 55 * k - by * k, 3 * k, 0, 7); x.fill(); } },
        factory: function (x, W, H, k, t, hz) { SINEMA_PROPS.portal(x, W, H, k, t, hz); x.fillStyle = "rgba(20,20,30,.35)"; x.fillRect(-W, hz - 14 * k, W * 3, 14 * k); for (var i = -2; i < 30; i += 1) { x.fillStyle = "rgba(255,255,255,.08)"; x.fillRect(((i * 30 + t * 40) % 900) * k - 60 * k, hz - 12 * k, 12 * k, 10 * k); } },
        clock: function (x, W, H, k, t, hz) { var cx = W * .85, cy = hz - 110 * k, r = 40 * k; x.fillStyle = "rgba(20,16,30,.35)"; x.fillRect(cx - 34 * k, cy, 68 * k, hz - cy); x.fillStyle = "rgba(255,240,200,.22)"; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill(); x.strokeStyle = "rgba(60,40,30,.6)"; x.lineWidth = 3 * k; x.beginPath(); x.moveTo(cx, cy); x.lineTo(cx + Math.cos(t * 1.2) * r * .8, cy + Math.sin(t * 1.2) * r * .8); x.moveTo(cx, cy); x.lineTo(cx + Math.cos(t * .1) * r * .5, cy + Math.sin(t * .1) * r * .5); x.stroke(); },
        mine: function (x, W, H, k, t, hz) { x.strokeStyle = "rgba(120,90,60,.4)"; x.lineWidth = 3 * k; x.beginPath(); x.moveTo(-W, hz - 6 * k); x.lineTo(W * 2, hz - 6 * k); x.stroke(); for (var i = 0; i < 5; i += 1) { var lx = W * (.1 + i * .22), sw = Math.sin(t * 1.5 + i) * .2; x.save(); x.translate(lx, hz - 130 * k); x.rotate(sw); x.strokeStyle = "rgba(0,0,0,.3)"; x.beginPath(); x.moveTo(0, 0); x.lineTo(0, 30 * k); x.stroke(); var g = x.createRadialGradient(0, 36 * k, 0, 0, 36 * k, 26 * k); g.addColorStop(0, "rgba(255,200,100,.5)"); g.addColorStop(1, "rgba(255,200,100,0)"); x.fillStyle = g; x.fillRect(-26 * k, 10 * k, 52 * k, 52 * k); x.restore(); } },
        wind: function (x, W, H, k, t, hz) { x.strokeStyle = "rgba(230,245,255,.22)"; x.lineWidth = 2 * k; for (var i = 0; i < 7; i += 1) { var wy = hz - (30 + i * 22) * k, wx = ((t * 160 + i * 130) % 900) * k - 100 * k; x.beginPath(); x.moveTo(wx, wy); x.bezierCurveTo(wx + 40 * k, wy - 10 * k, wx + 70 * k, wy + 10 * k, wx + 110 * k, wy); x.stroke(); x.fillStyle = "rgba(160,220,120,.4)"; x.beginPath(); x.ellipse(wx + 110 * k, wy + Math.sin(t * 5 + i) * 6 * k, 4 * k, 2 * k, t * 4 + i, 0, 7); x.fill(); } },
        garden: function (x, W, H, k, t, hz) { for (var i = 0; i < 12; i += 1) { var fx = W * (i * .09 + .02), fh = (24 + (i * 13) % 26) * k, sw = Math.sin(t * 1.6 + i) * 5 * k; x.strokeStyle = "rgba(90,170,90,.45)"; x.lineWidth = 2 * k; x.beginPath(); x.moveTo(fx, hz); x.quadraticCurveTo(fx, hz - fh / 2, fx + sw, hz - fh); x.stroke(); x.fillStyle = ["rgba(255,150,190,.6)", "rgba(255,220,110,.6)", "rgba(190,160,255,.6)"][i % 3]; x.beginPath(); x.arc(fx + sw, hz - fh, 5 * k, 0, 7); x.fill(); } },
        station: function (x, W, H, k, t, hz) { var px = W * .82, py = H * .26; x.fillStyle = "rgba(255,190,140,.3)"; x.beginPath(); x.arc(px, py, 34 * k, 0, 7); x.fill(); x.strokeStyle = "rgba(255,230,200,.3)"; x.lineWidth = 2 * k; x.beginPath(); x.ellipse(px, py, 56 * k, 12 * k, -.3, 0, 7); x.stroke(); var a = t * .8; x.fillStyle = "rgba(220,240,255,.6)"; x.fillRect(px + Math.cos(a) * 80 * k - 6 * k, py + Math.sin(a) * 26 * k - 3 * k, 12 * k, 6 * k); },
        palace: function (x, W, H, k, t, hz) { [.1, .3, .7, .9].forEach(function (u, i) { var tx = W * u, th = (110 + (i % 2) * 40) * k; x.fillStyle = "rgba(255,210,230,.16)"; x.fillRect(tx - 18 * k, hz - th, 36 * k, th); x.beginPath(); x.moveTo(tx - 22 * k, hz - th); x.lineTo(tx, hz - th - 30 * k); x.lineTo(tx + 22 * k, hz - th); x.fill(); x.fillStyle = "rgba(255,120,170,.45)"; x.beginPath(); x.moveTo(tx, hz - th - 30 * k); x.lineTo(tx + 16 * k + Math.sin(t * 3 + i) * 3 * k, hz - th - 36 * k); x.lineTo(tx, hz - th - 42 * k); x.fill(); }); }
      };
      function sinemaTheme(key, wi) {
        if (key === "final") return "palace";
        var coop = key === "coopIntro" || /^c\d/.test(key), w = (coop ? COOP_WORLDS : ADV_WORLDS)[wi];
        return w ? w.theme : "";
      }
      // Katmanlı arka plan: gökyüzü, uzak dünya simgesi (yavaş kayar), yakın zemin
      function sinemaIcon(key, wi) {
        var coop = key === "coopIntro" || /^c\d/.test(key), list = coop ? COOP_WORLDS : ADV_WORLDS;
        return key === "final" ? "✨" : (list[wi] ? list[wi].icon : "✨");
      }
      function sinemaBack(x, W, H, k, wi, t, cam, icon, theme, coop) {
        var bg = (coop && SINEMA_COOP_BG[theme]) || STORY_BG[wi];
        var g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, bg[0]); g.addColorStop(1, bg[1]);
        x.fillStyle = g; x.fillRect(-W, -H, W * 3, H * 3);
        for (var i = 0; i < 40; i += 1) {
          var sx = ((i * 97) % 640) * k - cam * .1, sy = ((i * 53) % 210) * k;
          x.fillStyle = "rgba(255,255,255," + (.12 + .18 * Math.sin(t * 1.7 + i)) + ")"; x.fillRect(sx, sy, 2 * k, 2 * k);
        }
        x.save(); x.globalAlpha = .2; x.font = Math.round(170 * k) + "px system-ui,sans-serif"; x.textAlign = "center"; x.textBaseline = "middle";
        x.fillText(icon, W * .62 - cam * .25, H * .34 + Math.sin(t * .5) * 4 * k); x.restore();
        // tepe silüetleri (orta katman)
        x.fillStyle = "rgba(0,0,0,.16)"; x.beginPath(); x.moveTo(-W, H);
        for (var j = -8; j <= 24; j += 1) { var hx = j * 60 * k - cam * .45; x.lineTo(hx, H * .74 - (Math.sin(j * 1.3) * .5 + .5) * 46 * k); }
        x.lineTo(W * 2, H); x.closePath(); x.fill();
        // dünyaya özgü süsler (yarı hızda kayar)
        if (SINEMA_PROPS[theme]) { x.save(); x.translate(-cam * .6, 0); try { SINEMA_PROPS[theme](x, W, H, k, sinemaReduced ? 0 : t, H * .8); } catch (e) {} x.restore(); }
        // zemin (yakın katman)
        var gg = x.createLinearGradient(0, H * .8, 0, H); gg.addColorStop(0, "rgba(0,0,0,.18)"); gg.addColorStop(1, "rgba(0,0,0,.42)");
        x.fillStyle = gg; x.fillRect(-W, H * .8, W * 3, H * .3);
      }
      // Toz/ışık zerrecikleri (ön katman)
      function sinemaDust(x, W, H, k, t, cam) {
        for (var i = 0; i < 18; i += 1) {
          var px = (((i * 131) % 640) * k - cam * 1.2 + t * 8 * k * (1 + i % 3)) % (W + 40) - 20, py = H * (.2 + ((i * 71) % 60) / 100) + Math.sin(t + i) * 8 * k;
          x.fillStyle = "rgba(255,240,210," + (.08 + .1 * Math.sin(t * 2 + i)) + ")"; x.beginPath(); x.arc(px, py, (1 + i % 3) * k, 0, 7); x.fill();
        }
      }
      // Sahne süresi (sn): koreografinin bitişi; alt yazı da bitince ve okuma süresi dolunca kendiliğinden ilerler
      var SINEMA_LEN = { harita: 5, kacis: 5.5, bakis: 5.5, iz: 5.5, ani: 5, veris: 6, yildiz: 6, son: 5 };
      function storyDraw(c, key, idx, t) {
        var x = c.getContext("2d"), W = c.width, H = c.height, k = W / 640, now = performance.now();
        var dt = SINEMA.last ? Math.min(.05, (now - SINEMA.last) / 1000) : .016; SINEMA.last = now;
        if (SINEMA.key !== key || SINEMA.idx !== idx) { SINEMA.key = key; SINEMA.idx = idx; SINEMA.a = {}; }
        t = Math.max(0, t - 1);
        var wi = sinemaWorld(key), scene = STORY[key][idx][0];
        var mood = key === "final" ? 1 : Math.min(1, (wi + (key.slice(-1) === "b" ? .5 : 0)) / 9.5);
        var len = SINEMA_LEN[scene] || 5, gy = H * .86, hs = 140 * k;
        // kamera: yavaş yaklaşma + sahneye göre kaydırma
        var zoom = sinemaReduced ? 1 : 1 + .07 * sinemaEase(t / len), cam = 0;
        if (scene === "iz" || scene === "kacis") cam = sinemaReduced ? 0 : sinemaLerp(0, 60 * k, t / len);
        x.setTransform(1, 0, 0, 1, 0, 0);
        x.save();
        x.translate(W / 2, H * .62); x.scale(zoom, zoom); x.translate(-W / 2 - cam * .2, -H * .62);
        sinemaBack(x, W, H, k, wi, t, cam, sinemaIcon(key, wi), sinemaTheme(key, wi), key === "coopIntro" || /^c\d/.test(key));
        x.translate(-cam, 0);
        var B = function (o) { return Object.assign({ t: t }, o); };
        if (scene === "kacis") {
          // Gölge anıları kapıp sağa kaçar; kahramanlar soldan koşarak girer, durur, sonra peşine düşer
          var gx = W * sinemaLerp(.72, 1.25, (t - 1.4) / 1.6), gyy = H * .64 - Math.sin(Math.min(1, Math.max(0, (t - 1.4) / 1.6)) * Math.PI) * 30 * k;
          var b1 = sinemaPath([[0, -.12], [1.8, .26], [3.6, .26], [5.5, .62]], t), b2 = sinemaPath([[.25, -.25], [2.1, .12], [3.8, .12], [5.5, .48]], t);
          storyGems(x, W, H, t, 6, gx, gyy - 10 * k, 32 * k);
          storyGolge(x, gx, gyy, 54 * k, t, mood, t > 1.2 ? "flee" : "sit");
          sinemaHero(x, "gunes", W * b2.x, gy, hs, dt, B({ moving: b2.moving, face: b2.face, run: true }));
          sinemaHero(x, "bulut", W * b1.x, gy, hs, dt, B({ moving: b1.moving, face: b1.face, run: true, hop: t > 2.3 && t < 3.3 }));
        } else if (scene === "bakis") {
          // Gölge direğin arkasından bakar; kahramanlar dönünce saklanır, sonra yine bakar
          var h1 = sinemaPath([[0, -.15], [2, .26]], t), h2 = sinemaPath([[.3, -.28], [2.3, .12]], t);
          var turn = t > 2.8 && t < 4.2, peek = t < 2.6 ? sinemaEase((t - .6) / .8) : (turn ? 1 - sinemaEase((t - 2.8) / .35) : sinemaEase((t - 4.4) / .7));
          storyGolge(x, W * (.79 - .07 * peek), H * .62, 48 * k, t, mood, "peek");
          x.fillStyle = "rgba(20,14,34,.82)"; x.fillRect(W * .78, H * .22, 62 * k, H * .62);
          x.fillStyle = "rgba(255,255,255,.06)"; x.fillRect(W * .78, H * .22, 8 * k, H * .62);
          sinemaHero(x, "gunes", W * h2.x, gy, hs, dt, B({ moving: h2.moving, face: turn ? 1 : h2.face, front: !h2.moving && !turn }));
          sinemaHero(x, "bulut", W * h1.x, gy, hs, dt, B({ moving: h1.moving, face: 1, front: !h1.moving && !turn }));
        } else if (scene === "iz") {
          // ayak izleri sırayla belirir, kahramanlar izi takip eder
          for (var j = 0; j < 7; j += 1) {
            var ap = Math.max(0, Math.min(1, (t - j * .35) / .4));
            x.fillStyle = "rgba(20,12,40," + (.5 * ap - j * .04) + ")"; x.beginPath(); x.ellipse(W * (.5 + j * .1), gy - (j % 2) * 9 * k, 9 * k, 5 * k, 0, 0, 7); x.fill();
          }
          storyGolge(x, W * sinemaLerp(1.08, 1.3, t / len), H * .66, 30 * k, t, mood, "flee");
          var i1 = sinemaPath([[0, .1], [len, .62]], t), i2 = sinemaPath([[0, -.04], [len, .48]], t);
          sinemaHero(x, "gunes", W * i2.x, gy, hs, dt, B({ moving: true, face: 1 }));
          sinemaHero(x, "bulut", W * i1.x, gy, hs, dt, B({ moving: true, face: 1 }));
        } else if (scene === "ani" || scene === "veris") {
          var give = scene === "veris";
          var a1 = sinemaPath(give ? [[0, .22], [1.6, .22], [2.8, .46]] : [[0, .36]], t), a2 = sinemaPath(give ? [[0, .04], [1.8, .04], [3, .26]] : [[0, .17]], t);
          // anı kalbi: ani → yukarıdan iner ve kahramanların arasında patlar; veris → kahramanlardan Gölge'ye süzülür
          var hx, hy, hr = 20 * k, glow = 1;
          if (!give) { var u = (t - .4) / 1.8; hx = W * .265; hy = sinemaLerp(-H * .1, H * .38, u) + Math.sin(t * 2) * 5 * k; if (t > 2.2) glow = 1 + .5 * Math.sin(t * 4); }
          else { var v = (t - 3.2) / 1.8; hx = W * sinemaLerp(.38, .72, v); hy = H * .42 - Math.sin(Math.max(0, Math.min(1, v)) * Math.PI) * 40 * k; }
          var gm = give ? Math.min(1, mood + .4 * sinemaEase((t - 4.8) / .8)) : mood;
          storyGolge(x, W * (give ? .78 : sinemaLerp(.84, .74, (t - 2.5) / 1.5)), H * .72, 52 * k, t, gm, "sit");
          sinemaHero(x, "gunes", W * a2.x, gy, hs, dt, B({ moving: a2.moving, face: 1, front: !a2.moving, cheer: !give && t > 2.2, hop: !give && t > 2.2 && t < 3.4 }));
          sinemaHero(x, "bulut", W * a1.x, gy, hs, dt, B({ moving: a1.moving, face: 1, front: !a1.moving, cheer: !give && t > 2.2, hop: !give && t > 2.3 && t < 3.5 }));
          if (!give || t < 5) { sinemaHeart(x, hx, hy, hr, glow); sinemaSpark(x, hx, hy, 40 * k, t, "255,200,225", 14); }
          if (!give && t > 2.2 && t < 3) { x.fillStyle = "rgba(255,230,240," + (.45 * (1 - (t - 2.2) / .8)) + ")"; x.fillRect(-W, -H, W * 3, H * 3); }
          if (give && t > 4.8) sinemaSpark(x, W * .78, H * .62, 70 * k, t, "255,210,235", 22);
        } else if (scene === "harita") {
          var un = sinemaEase((t - .3) / 1.2);
          x.save(); x.translate(W * .5, H * .5); x.rotate(-.04); x.scale(1, Math.max(.02, un));
          x.fillStyle = "rgba(255,240,220,.9)"; x.fillRect(-130 * k, -60 * k, 260 * k, 120 * k);
          x.strokeStyle = "rgba(120,80,60,.6)"; x.lineWidth = 2 * k; x.strokeRect(-130 * k, -60 * k, 260 * k, 120 * k);
          x.strokeStyle = "rgba(200,90,120,.55)"; x.setLineDash([6 * k, 5 * k]); x.beginPath(); x.moveTo(-100 * k, 30 * k); x.bezierCurveTo(-40 * k, -50 * k, 30 * k, 50 * k, 90 * k, -20 * k); x.stroke(); x.setLineDash([]);
          x.restore();
          if (un > .9) sinemaHeart(x, W * (.5 + .14), H * .47, 13 * k, 1 + .4 * Math.sin(t * 3));
          var m1 = sinemaPath([[1, -.15], [3, .22]], t), m2 = sinemaPath([[1.3, -.28], [3.3, .1]], t);
          sinemaHero(x, "gunes", W * m2.x, gy, hs, dt, B({ moving: m2.moving, face: 1, front: !m2.moving }));
          sinemaHero(x, "bulut", W * m1.x, gy, hs, dt, B({ moving: m1.moving, face: 1, front: !m1.moving }));
          storyGolge(x, W * .86, H * .7, 34 * k, t, mood, "peek");
        } else if (scene === "yildiz") {
          sinemaHero(x, "gunes", W * .2, gy, hs, dt, B({ front: true, cheer: t > 3 }));
          sinemaHero(x, "bulut", W * .34, gy, hs, dt, B({ front: true, cheer: t > 3, hop: t > 3.2 && t < 4.4 }));
          var r2 = sinemaEase((t - .8) / 2.4);
          if (r2 < 1) { x.save(); x.globalAlpha = 1 - r2; storyGolge(x, W * .7, H * (.66 - r2 * .32), 44 * k, t, 1, "sit"); x.restore(); }
          sinemaSpark(x, W * .7, H * (.66 - r2 * .4), 60 * k * (1 - r2 * .4), t, "255,240,200", 20);
          x.save(); x.globalAlpha = r2; storyStar(x, W * .7, H * (.66 - r2 * .44), 24 * k, t); x.restore();
        } else {
          storyStar(x, W * .5, H * .2, 18 * k, t);
          storyGems(x, W, H, t, 12, W * .5, H * .42, 120 * k);
          var s1 = sinemaPath([[0, -.12], [2, .4]], t), s2 = sinemaPath([[0, 1.12], [2, .6]], t);
          sinemaHero(x, "bulut", W * s1.x, gy, hs, dt, B({ moving: s1.moving, face: s1.face, front: !s1.moving, cheer: !s1.moving, hop: t > 2.2 }));
          sinemaHero(x, "gunes", W * s2.x, gy, hs, dt, B({ moving: s2.moving, face: s2.face, front: !s2.moving, cheer: !s2.moving, hop: t > 2.3 }));
        }
        sinemaDust(x, W, H, k, t, cam);
        x.restore();
        // sinema bantları + sahne başı kararma
        var bar = H * .085 * sinemaEase(t / .5);
        x.fillStyle = "#000"; x.fillRect(0, 0, W, bar); x.fillRect(0, H - bar, W, bar);
        var fade = 1 - sinemaEase(t / .45);
        if (fade > 0) { x.fillStyle = "rgba(0,0,0," + fade + ")"; x.fillRect(0, 0, W, H); }
        // daktilo alt yazı ve kendiliğinden ilerleme
        sinemaCaption(t, len);
      }
      function sinemaCaption(t, len) {
        var full = SINEMA.full;
        if (full === undefined || !SINEMA.capA) return;
        var n = (sinemaReduced || SINEMA.force) ? full.length : Math.min(full.length, Math.floor(Math.max(0, t - .35) * 38));
        if (n !== SINEMA.typed) { SINEMA.typed = n; SINEMA.capA.nodeValue = full.slice(0, n); SINEMA.capB.nodeValue = full.slice(n); }
        // okuma süresi: sözcük başına ~0,32 sn, en az 2,5 sn; koreografi bitmeden kendiliğinden geçilmez
        var ready = Math.max(len, .35 + full.length / 38 + Math.max(2.5, full.split(/\s+/).length * .32));
        if (SINEMA.auto && t > ready && !SINEMA.doneAt) { SINEMA.doneAt = 1; storyNext(); }
      }
      (function sinemaInit() {
        var baseRender = storyRender;
        storyRender = function () {
          baseRender();
          var cap = $("storyCap"), rest = document.createElement("span"), live = document.createElement("span");
          // dil modülü metni bütün olarak çevirir: önce çevir, sonra yazdır (yarım metin sözlükte eşleşmez)
          var full = window.DIL ? window.DIL.cev(cap.textContent) : cap.textContent;
          cap.setAttribute("data-dil-yok", ""); cap.setAttribute("aria-live", "off");
          // ekran okuyucu tam metni bir kez duyar; görünen yazı daktiloyla gelir
          live.className = "sr-only"; live.setAttribute("aria-live", "polite"); live.style.cssText = "position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)"; live.textContent = full;
          // yazılmamış kalan metin görünmez yer tutar: alt yazı yazılırken satırlar zıplamaz
          SINEMA.full = full; SINEMA.typed = -1; SINEMA.doneAt = 0; SINEMA.force = false;
          SINEMA.capA = document.createTextNode(""); SINEMA.capB = document.createTextNode(full);
          rest.style.visibility = "hidden"; rest.appendChild(SINEMA.capB);
          var vis = document.createElement("span"); vis.setAttribute("aria-hidden", "true"); vis.append(SINEMA.capA, rest);
          cap.replaceChildren(vis, live);
        };
        // tahtaya ilk dokunuş alt yazıyı tamamlar, ikincisi ilerler ("İleri" düğmesi ve klavye her zaman ilerler)
        var baseBuild = storyBuild;
        storyBuild = function () {
          var fresh = !$("ovStory");
          baseBuild();
          if (!fresh) return;
          var c = $("storyCanvas");
          c.removeEventListener("click", storyNext);
          c.addEventListener("click", function () {
            if (SINEMA.full !== undefined && SINEMA.typed >= 0 && SINEMA.typed < SINEMA.full.length && !SINEMA.doneAt) { SINEMA.force = true; return; }
            storyNext();
          });
        };
      })();
