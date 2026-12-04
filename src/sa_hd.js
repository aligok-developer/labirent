
      // ===================== YENİ GÖRÜNÜM: HD karakter katmanı =====================
      // Oyun mantığına dokunmaz. Kahramanların DOM'daki yerini her karede okur, üstlerine
      // vektör karakteri canlı animasyonla çizer. PixiJS varsa onunla (ışık, gölge bulanıklığı,
      // parçacık), yoksa Canvas 2D ile çizer. Varsayılan görünüm "Klasik"tir.
      var HD_DEF = {
        bulut: { hair: "#2456c8", hairStyle: "uzun", skin: "#f6caa6", cloth: "#5e7d74", acc: "yok", light: [70, 150, 255] },
        gunes: { hair: "#22222c", hairStyle: "diken", skin: "#f6caa6", cloth: "#5e7d74", acc: "yok", light: [255, 140, 50] }
      };
      var HD_HAIR = ["#2456c8", "#22222c", "#7a3cff", "#c0392b", "#e8b04a", "#ff7eb6", "#3fbf9a", "#f5f5f5"];
      var HD_SKIN = ["#fde0c8", "#f6caa6", "#e0a77e", "#b97a52", "#7a4a2c"];
      var HD_CLOTH = ["#5e7d74", "#d35b5b", "#3d6fd8", "#f0a640", "#8a5cd6", "#2e2e3a"];
      var HD_HAIRSTYLES = [["uzun", "Uzun"], ["diken", "Kısa"], ["at", "At kuyruğu"]];
      var HD_ACC = [["yok", "Yok"], ["kurdele", "Kurdele"], ["şapka", "Şapka"], ["gözlük", "Gözlük"]];
      var HD = { layer: null, ctx: null, pixi: null, pixiTried: false, pixiOk: false, st: {}, dust: [], hearts: [], last: 0, raf: 0, bufs: {} };

      function hdLook() {
        var l = store.look;
        if (!l || typeof l !== "object") l = store.look = {};
        if (l.mode !== "hd") l.mode = "klasik";
        if (l.anim !== "sade") l.anim = "canli";
        if (!l.heroes || typeof l.heroes !== "object") l.heroes = {};
        ["bulut", "gunes"].forEach(function (k) {
          var h = l.heroes[k] && typeof l.heroes[k] === "object" ? l.heroes[k] : {};
          var d = HD_DEF[k];
          l.heroes[k] = {
            hair: HD_HAIR.indexOf(h.hair) >= 0 ? h.hair : d.hair,
            hairStyle: HD_HAIRSTYLES.some(function (s) { return s[0] === h.hairStyle; }) ? h.hairStyle : d.hairStyle,
            skin: HD_SKIN.indexOf(h.skin) >= 0 ? h.skin : d.skin,
            cloth: HD_CLOTH.indexOf(h.cloth) >= 0 ? h.cloth : d.cloth,
            acc: HD_ACC.some(function (s) { return s[0] === h.acc; }) ? h.acc : d.acc
          };
        });
        return l;
      }
      function hdOn() { return hdLook().mode === "hd"; }
      function hdLive() { return hdLook().anim === "canli" && !(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches); }
      function hdShade(hex, k) {
        var n = parseInt(hex.slice(1), 16), r = n >> 16, g = n >> 8 & 255, b = n & 255, f = k < 0 ? 0 : 255, a = Math.abs(k);
        r = Math.round(r + (f - r) * a); g = Math.round(g + (f - g) * a); b = Math.round(b + (f - b) * a);
        return "#" + ((1 << 24) | (r << 16) | (g << 8) | b).toString(16).slice(1);
      }
      function hdRR(x, X, Y, w, h, r) { x.beginPath(); x.moveTo(X + r, Y); x.arcTo(X + w, Y, X + w, Y + h, r); x.arcTo(X + w, Y + h, X, Y + h, r); x.arcTo(X, Y + h, X, Y, r); x.arcTo(X, Y, X + w, Y, r); x.closePath(); }
      function hdHeart(x, cx, cy, s) { x.beginPath(); x.moveTo(cx, cy + s * .85); x.bezierCurveTo(cx - s * 1.3, cy, cx - s * .9, cy - s * .95, cx, cy - s * .35); x.bezierCurveTo(cx + s * .9, cy - s * .95, cx + s * 1.3, cy, cx, cy + s * .85); x.closePath(); }

      // --- vektör karakter: (0,0) ayak ortası; s = karakter boyu birimi ---
      function hdDrawChibi(x, look, a, s, now) {
        var O = "#1b1230", lw = Math.max(1.4, s * .034), live = a.live;
        var walk = a.moving ? Math.sin(a.phase) : 0, walk2 = a.moving ? Math.abs(Math.sin(a.phase)) : 0;
        var breathe = live && !a.moving ? Math.sin(now / 520) * .012 : 0;
        var cheerJ = a.cheer > 0 ? Math.abs(Math.sin(a.cheer * 9)) * s * .22 : 0;
        var bob = (live ? walk2 * s * .05 : 0) + cheerJ;
        var lean = live && a.moving && a.dirY === 0 ? a.face * .07 : 0;
        var back = a.dirY < 0, side = a.dirY === 0 && a.moving;
        var pants = hdShade(look.cloth, -.5), sw = a.hairO * s;
        x.save(); x.lineJoin = "round"; x.lineCap = "round"; x.strokeStyle = O; x.lineWidth = lw;
        x.translate(0, -bob);
        x.scale(1 + a.sq * .18 + breathe * .3, 1 - a.sq * .22 + breathe);
        x.rotate(lean);
        function R(px, py, w, h, r, f) { hdRR(x, px, py, w, h, r); x.fillStyle = f; x.fill(); x.stroke(); }
        if (look.hairStyle === "uzun") { x.beginPath(); x.moveTo(-s * .3, -s * .95); x.quadraticCurveTo(-s * .4 - sw * .6, -s * .55, -s * .27 - sw, -s * .4); x.lineTo(s * .27 - sw, -s * .4); x.quadraticCurveTo(s * .4 - sw * .6, -s * .55, s * .3, -s * .95); x.closePath(); x.fillStyle = look.hair; x.fill(); x.stroke(); }
        if (look.hairStyle === "at") { x.save(); x.translate(0, -s * .95); x.rotate(-sw * 3 + (live ? Math.sin(now / 300) * .05 : 0)); x.beginPath(); x.ellipse(s * .02 - sw, s * .12, s * .1, s * .24, 0, 0, 7); x.fillStyle = look.hair; x.fill(); x.stroke(); x.restore(); }
        var legA = live ? walk * .55 : walk * .3;
        function leg(sx, ang) { x.save(); x.translate(sx, -s * .24); x.rotate(ang); R(-s * .07, 0, s * .14, s * .24, s * .05, pants); x.fillStyle = O; hdRR(x, -s * .08, s * .18, s * .16, s * .07, s * .03); x.fill(); x.restore(); }
        leg(-s * .1, legA); leg(s * .1, -legA);
        function arm(sx, ang) { x.save(); x.translate(sx, -s * .48); x.rotate(ang); R(-s * .06, 0, s * .12, s * .23, s * .06, look.cloth); x.beginPath(); x.arc(0, s * .23, s * .055, 0, 7); x.fillStyle = look.skin; x.fill(); x.stroke(); x.restore(); }
        var armA = a.cheer > 0 ? -2.6 : (live ? -walk * .6 : 0);
        arm(-s * .22, a.cheer > 0 ? 2.6 : -armA);
        R(-s * .2, -s * .53, s * .4, s * .33, s * .1, look.cloth);
        if (!back) { x.fillStyle = hdShade(look.cloth, .35); x.fillRect(-s * .045, -s * .5, s * .09, s * .27); }
        x.fillStyle = hdShade(look.cloth, -.22); x.fillRect(-s * .19, -s * .27, s * .38, s * .04);
        arm(s * .22, armA);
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
        if (look.acc === "kurdele") { x.fillStyle = "#ff5f9e"; x.lineWidth = lw * .8; x.beginPath(); x.ellipse(s * .18, -s * 1.02, s * .07, s * .045, .5, 0, 7); x.fill(); x.stroke(); x.beginPath(); x.ellipse(s * .3, -s * .96, s * .07, s * .045, -.3, 0, 7); x.fill(); x.stroke(); }
        if (look.acc === "şapka") { x.fillStyle = "#e94f4f"; x.lineWidth = lw; x.beginPath(); x.ellipse(0, -s * 1.0, s * .3, s * .08, 0, 0, 7); x.fill(); x.stroke(); x.beginPath(); x.moveTo(-s * .22, -s * 1.0); x.quadraticCurveTo(-s * .2, -s * 1.22, 0, -s * 1.22); x.quadraticCurveTo(s * .2, -s * 1.22, s * .22, -s * 1.0); x.closePath(); x.fill(); x.stroke(); }
        if (look.acc === "gözlük" && !back) { x.lineWidth = lw * .9; x.beginPath(); x.arc(-s * .1, -s * .74, s * .075, 0, 7); x.moveTo(s * .175, -s * .74); x.arc(s * .1, -s * .74, s * .075, 0, 7); x.moveTo(-s * .025, -s * .74); x.lineTo(s * .025, -s * .74); x.stroke(); }
        x.restore();
        x.restore();
      }

      // --- katman ve kahraman durumu ---
      function hdHeroes() {
        var out = [];
        if (!mazeGrid) return out;
        Array.prototype.forEach.call(mazeGrid.querySelectorAll(".maze-actor"), function (actor) {
          var m = /(?:^|\s)hero-(bulut|gunes)(?:\s|$)/.exec(actor.className);
          if (!m) return;
          var marker = actor.querySelector(".maze-player-marker");
          if (!marker) return;
          out.push({ type: m[1], actor: actor, marker: marker });
        });
        return out;
      }
      function hdEnsureLayer() {
        if (HD.layer && HD.layer.parentNode === mazeGrid) return HD.layer;
        if (!HD.layer) {
          HD.layer = document.createElement("canvas");
          HD.layer.className = "kl-hd-layer"; HD.layer.dataset.engine = "2d";
          HD.layer.setAttribute("aria-hidden", "true");
        }
        mazeGrid.appendChild(HD.layer);
        return HD.layer;
      }
      function hdState(key) {
        var a = HD.st[key];
        if (!a) a = HD.st[key] = { x: null, y: null, moving: false, still: 0, phase: 0, face: 1, dirY: 1, sq: 0, hairO: 0, hairV: 0, blink: 0, blinkT: 1 + Math.random() * 3, cheer: 0, live: true };
        return a;
      }
      function hdUpdate(a, cx, cy, cell, dt, actor) {
        if (a.x === null) { a.x = cx; a.y = cy; }
        var dx = cx - a.x, dy = cy - a.y, d = Math.sqrt(dx * dx + dy * dy);
        a.live = hdLive();
        if (d > cell * .004) {
          if (!a.moving) { a.sq = -.1; a.hairV += -(dx > 0 ? 1 : dx < 0 ? -1 : 0) * .06; hdDust(cx, cy, cell, dx, dy); }
          a.moving = true; a.still = 0;
          if (Math.abs(dx) > Math.abs(dy)) { a.face = dx > 0 ? 1 : -1; a.dirY = 0; } else a.dirY = dy > 0 ? 1 : -1;
          a.phase += Math.min(d / cell, .5) * Math.PI * 1.15;
        } else if (a.moving) {
          a.still += dt;
          if (a.still > .06) { a.moving = false; a.phase = 0; a.sq = .16; if (a.dirY < 0) a.dirY = 1; }
        }
        if (actor && actor.querySelector(".is-bumping") && a.sq < .2) a.sq = .26;
        if (a.live) { a.hairV += (-a.hairO * 60 - a.hairV * 7) * dt; a.hairO += a.hairV * dt; } else { a.hairO = 0; a.hairV = 0; }
        a.sq += (0 - a.sq) * Math.min(1, dt * 14);
        a.blinkT -= dt; if (a.blinkT < 0) { a.blink = .12; a.blinkT = 2 + Math.random() * 4; } a.blink = Math.max(0, a.blink - dt);
        if (a.cheer > 0) a.cheer = Math.max(0, a.cheer - dt);
        a.x = cx; a.y = cy;
      }
      function hdDust(cx, cy, cell, dx, dy) {
        if (!hdLive()) return;
        for (var i = 0; i < 3; i += 1) HD.dust.push({ x: cx, y: cy, vx: -(dx > 0 ? 1 : dx < 0 ? -1 : 0) * cell * .6 + (Math.random() - .5) * cell * .6, vy: (Math.random() - .8) * cell * .3, t: 0, life: .45, s: cell });
        if (HD.dust.length > 60) HD.dust.splice(0, HD.dust.length - 60);
      }
      function hdCheer() {
        if (!hdOn()) return;
        hdHeroes().forEach(function (h) {
          var a = hdState(h.type); a.cheer = 1.6;
          for (var i = 0; i < 7; i += 1) HD.hearts.push({ x: a.x + (Math.random() - .5) * 40, y: a.y - 20, t: 0, life: 1.2 + Math.random() * .6, s: Math.random() * 6 });
        });
      }

      // --- PixiJS ---
      function hdGlowTexture() {
        var k = document.createElement("canvas"); k.width = k.height = 128;
        var q = k.getContext("2d"), g = q.createRadialGradient(64, 64, 0, 64, 64, 64);
        g.addColorStop(0, "rgba(255,255,255,1)"); g.addColorStop(.45, "rgba(255,255,255,.35)"); g.addColorStop(1, "rgba(255,255,255,0)");
        q.fillStyle = g; q.fillRect(0, 0, 128, 128); return k;
      }
      function hdInitPixi() {
        if (HD.pixiTried) return;
        HD.pixiTried = true;
        if (!window.PIXI || !PIXI.Application) return;
        try {
          var app = new PIXI.Application();
          var pc = document.createElement("canvas");
          app.init({ canvas: pc, backgroundAlpha: 0, antialias: true, autoDensity: false, resolution: 1, width: 4, height: 4, preference: "webgl", autoStart: false, sharedTicker: false }).then(function () {
            var glowTex = PIXI.Texture.from(hdGlowTexture());
            var P = { app: app, canvas: pc, glowTex: glowTex, glow: new PIXI.Container(), shadows: new PIXI.Graphics(), heroes: new PIXI.Container(), fx: new PIXI.Graphics(), sprites: {} };
            P.glow.blendMode = "add";
            app.stage.addChild(P.glow, P.shadows, P.heroes, P.fx);
            HD.pixi = P; HD.pixiOk = true;
            pc.className = "kl-hd-layer"; pc.setAttribute("aria-hidden", "true"); pc.dataset.engine = "pixi";
            if (HD.layer && HD.layer.parentNode) HD.layer.parentNode.removeChild(HD.layer);
            HD.layer = pc;
          }, function () { HD.pixiOk = false; });
        } catch (error) { HD.pixiOk = false; }
      }
      function hdBuf(key, w, h) {
        var b = HD.bufs[key];
        if (!b) b = HD.bufs[key] = { c: document.createElement("canvas") };
        if (b.c.width !== w || b.c.height !== h) { b.c.width = w; b.c.height = h; if (b.tex) { b.tex.destroy(true); b.tex = null; } }
        return b;
      }

      // --- çizim döngüsü ---
      function hdLoop(now) {
        HD.raf = window.requestAnimationFrame(hdLoop);
        try { hdFrame(now); } catch (error) { if (window.console) console.warn("hd", error); }
      }
      function hdFrame(now) {
        var dt = HD.last ? Math.min(.05, (now - HD.last) / 1000) : .016; HD.last = now;
        var active = hdOn() && mazeGame && screenGame && !screenGame.hidden && mazeGrid && mazeGrid.isConnected;
        document.body.classList.toggle("kl-hd", !!(hdOn()));
        if (!active) { if (HD.layer) HD.layer.style.display = "none"; return; }
        if (!HD.pixiTried) hdInitPixi();
        var layer = hdEnsureLayer();
        layer.style.display = "";
        var gr = mazeGrid.getBoundingClientRect();
        var heroes = hdHeroes();
        if (!heroes.length) { layer.style.display = "none"; return; }
        var dpr = Math.min(3, window.devicePixelRatio || 1);
        var first = heroes[0].marker.getBoundingClientRect(), cell = Math.max(8, first.width);
        var pad = Math.ceil(cell * 1.4);
        var cssW = Math.ceil(gr.width + pad * 2), cssH = Math.ceil(gr.height + pad * 2);
        layer.style.left = (-pad - mazeGrid.clientLeft) + "px"; layer.style.top = (-pad - mazeGrid.clientTop) + "px";
        layer.style.width = cssW + "px"; layer.style.height = cssH + "px";
        var W = Math.round(cssW * dpr), H = Math.round(cssH * dpr);
        var list = heroes.map(function (h) {
          var r = h.marker.getBoundingClientRect();
          var cx = r.left + r.width / 2 - gr.left + pad, cy = r.bottom - gr.top + pad - r.height * .06;
          var a = hdState(h.type);
          hdUpdate(a, cx, cy, r.width || cell, dt, h.actor);
          var current = mazeGame.heroes && mazeGame.duo && mazeGame.heroes[mazeGame.ctx || 0] && mazeGame.heroes[mazeGame.ctx || 0].els && mazeGame.heroes[mazeGame.ctx || 0].els.actor === h.actor;
          return { h: h, a: a, cx: cx, cy: cy, cell: r.width || cell, look: hdLook().heroes[h.type], light: HD_DEF[h.type].light, current: current };
        });
        list.sort(function (p, q) { return p.cy - q.cy; });
        HD.dust = HD.dust.filter(function (d) { d.t += dt; return d.t < d.life; });
        HD.hearts = HD.hearts.filter(function (d) { d.t += dt; return d.t < d.life; });
        if (HD.pixiOk && HD.pixi) {
          try { hdRenderPixi(list, W, H, dpr, now); return; }
          catch (error) {
            // PixiJS bu ortamda çizemiyorsa (ör. güvenlik kısıtı) kalıcı olarak Canvas 2D'ye dön
            HD.pixiOk = false;
            try { HD.pixi.app.destroy(true); } catch (e2) {}
            HD.pixi = null; HD.bufs = {};
            if (HD.layer && HD.layer.parentNode) HD.layer.parentNode.removeChild(HD.layer);
            HD.layer = null;
            layer = hdEnsureLayer();
          }
        }
        hdRender2D(layer, list, W, H, dpr, now);
      }
      function hdDrawHeroBuf(p, dpr, now) {
        var s = p.cell * 1.2 * dpr;
        var w = Math.ceil(s * 1.3), h = Math.ceil(s * 1.75);
        var b = hdBuf(p.h.type, w, h), q = b.c.getContext("2d");
        q.setTransform(1, 0, 0, 1, 0, 0); q.clearRect(0, 0, w, h);
        q.translate(w / 2, h * .92);
        if (p.a.dirY === 0 && p.a.face < 0 && p.a.moving) q.scale(-1, 1);
        hdDrawChibi(q, p.look, p.a, s, now);
        b.ox = w / 2; b.oy = h * .92;
        return b;
      }
      function hdRender2D(layer, list, W, H, dpr, now) {
        if (layer.width !== W || layer.height !== H) { layer.width = W; layer.height = H; }
        var x = layer.getContext("2d");
        x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, W, H);
        list.forEach(function (p) {
          var X = p.cx * dpr, Y = p.cy * dpr, c = p.cell * dpr, j = p.a.cheer > 0 ? Math.abs(Math.sin(p.a.cheer * 9)) : 0;
          x.save(); x.globalCompositeOperation = "lighter";
          var g = x.createRadialGradient(X, Y - c * .5, 0, X, Y - c * .5, c * 1.4);
          g.addColorStop(0, "rgba(" + p.light.join(",") + ",.28)"); g.addColorStop(1, "rgba(0,0,0,0)");
          x.fillStyle = g; x.fillRect(X - c * 1.5, Y - c * 2, c * 3, c * 3); x.restore();
          x.fillStyle = "rgba(10,8,24,.35)"; x.beginPath(); x.ellipse(X, Y - c * .02, c * .32 * (1 - j * .3), c * .1 * (1 - j * .3), 0, 0, 7); x.fill();
          if (p.current) { x.strokeStyle = "rgba(255,211,106,.9)"; x.lineWidth = Math.max(2, c * .04); x.beginPath(); x.ellipse(X, Y - c * .02, c * .4, c * .13, 0, 0, 7); x.stroke(); }
          var b = hdDrawHeroBuf(p, dpr, now);
          x.drawImage(b.c, Math.round(X - b.ox), Math.round(Y - b.oy));
        });
        hdDrawFx(x, dpr);
      }
      function hdDrawFx(x, dpr) {
        HD.dust.forEach(function (d) { var k = d.t / d.life; x.fillStyle = "rgba(220,200,160," + (.6 * (1 - k)) + ")"; x.beginPath(); x.arc((d.x + d.vx * d.t) * dpr, (d.y + d.vy * d.t - k * d.s * .1) * dpr, d.s * (.05 + .06 * k) * dpr, 0, 7); x.fill(); });
        HD.hearts.forEach(function (d) { var k = d.t / d.life; x.save(); x.globalAlpha = 1 - k; hdHeart(x, (d.x + Math.sin(d.t * 6 + d.s) * 6) * dpr, (d.y - k * 60) * dpr, 7 * dpr); x.fillStyle = "#ff5f9e"; x.fill(); x.restore(); });
      }
      function hdRenderPixi(list, W, H, dpr, now) {
        var P = HD.pixi, r = P.app.renderer;
        if (r.width !== W || r.height !== H) r.resize(W, H);
        P.shadows.clear(); P.fx.clear();
        P.glow.children.forEach(function (g) { g.visible = false; });
        var seen = {};
        list.forEach(function (p, i) {
          var X = p.cx * dpr, Y = p.cy * dpr, c = p.cell * dpr, j = p.a.cheer > 0 ? Math.abs(Math.sin(p.a.cheer * 9)) : 0;
          var gl = P.glow.children[i];
          if (!gl) { gl = new PIXI.Sprite(P.glowTex); gl.anchor.set(.5); P.glow.addChild(gl); }
          gl.visible = true; gl.position.set(X, Y - c * .5); gl.width = gl.height = c * 2.9;
          gl.tint = (p.light[0] << 16) | (p.light[1] << 8) | p.light[2]; gl.alpha = .32 + (p.a.live ? Math.sin(now / 600 + i) * .04 : 0);
          P.shadows.ellipse(X, Y - c * .02, c * .32 * (1 - j * .3), c * .1 * (1 - j * .3)).fill({ color: 0x0a0818, alpha: .35 });
          if (p.current) P.shadows.ellipse(X, Y - c * .02, c * .4, c * .13).stroke({ color: 0xffd36a, width: Math.max(2, c * .04), alpha: .9 });
          var b = hdDrawHeroBuf(p, dpr, now);
          if (!b.tex) { b.tex = PIXI.Texture.from(b.c); }
          else b.tex.source.update();
          var spr = P.sprites[p.h.type];
          if (!spr) {
            spr = P.sprites[p.h.type] = { body: new PIXI.Sprite(b.tex), soft: new PIXI.Sprite(b.tex) };
            spr.soft.tint = 0x0a0818; spr.soft.alpha = .28; spr.soft.filters = [new PIXI.BlurFilter({ strength: 4, quality: 2 })];
            P.heroes.addChild(spr.soft, spr.body);
          }
          spr.body.texture = b.tex; spr.soft.texture = b.tex;
          spr.body.position.set(Math.round(X - b.ox), Math.round(Y - b.oy));
          spr.soft.position.set(Math.round(X - b.ox + c * .06), Math.round(Y - b.oy + c * .05));
          spr.body.zIndex = spr.soft.zIndex = i;
          spr.body.visible = spr.soft.visible = true;
          seen[p.h.type] = 1;
        });
        Object.keys(P.sprites).forEach(function (k) { if (!seen[k]) { P.sprites[k].body.visible = P.sprites[k].soft.visible = false; } });
        HD.dust.forEach(function (d) { var k = d.t / d.life; P.fx.circle((d.x + d.vx * d.t) * dpr, (d.y + d.vy * d.t - k * d.s * .1) * dpr, d.s * (.05 + .06 * k) * dpr).fill({ color: 0xdcc8a0, alpha: .6 * (1 - k) }); });
        HD.hearts.forEach(function (d) {
          var k = d.t / d.life, hx = (d.x + Math.sin(d.t * 6 + d.s) * 6) * dpr, hy = (d.y - k * 60) * dpr, s = 7 * dpr;
          P.fx.moveTo(hx, hy + s * .85).bezierCurveTo(hx - s * 1.3, hy, hx - s * .9, hy - s * .95, hx, hy - s * .35).bezierCurveTo(hx + s * .9, hy - s * .95, hx + s * 1.3, hy, hx, hy + s * .85).fill({ color: 0xff5f9e, alpha: 1 - k });
        });
        P.app.render();
      }

      // --- ayarlar: Görünüm ve karakterler ---
      function hdBuildPanel() {
        if ($("ovLook")) return;
        var st = document.createElement("style");
        st.textContent = "#mazeGrid .kl-hd-layer{position:absolute;z-index:40;pointer-events:none}" +
          "body.kl-hd #mazeGrid .maze-actor .maze-player-marker>svg{opacity:0}" +
          "body.kl-hd #mazeGrid .maze-actor .maze-actor-shadow{opacity:0}" +
          "#ovLook .lk-row{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin:6px 0}" +
          "#ovLook .lk-row>b{min-width:84px;font-size:13px;opacity:.8}" +
          "#ovLook .lk-chip{border:0;border-radius:999px;padding:7px 12px;background:rgba(255,255,255,.1);color:inherit;font:inherit;font-size:13px;cursor:pointer}" +
          "#ovLook .lk-chip.on{background:#ffd36a;color:#2a1a00;font-weight:700}" +
          "#ovLook .lk-sw{width:28px;height:28px;border-radius:50%;border:2px solid transparent;cursor:pointer;padding:0}" +
          "#ovLook .lk-sw.on{border-color:#fff;box-shadow:0 0 0 2px #ffd36a}" +
          "#ovLook canvas{display:block;margin:4px auto 8px;width:160px;height:120px;border-radius:14px;background:radial-gradient(circle at 50% 70%,#f3e8d2,#cfe0bd)}" +
          "#ovLook .lk-note{font-size:12px;opacity:.75;margin:2px 0 8px}";
        document.head.appendChild(st);
        var ov = document.createElement("div");
        ov.id = "ovLook"; ov.className = "overlay"; ov.hidden = true;
        ov.setAttribute("role", "dialog"); ov.setAttribute("aria-modal", "true"); ov.setAttribute("aria-labelledby", "ovLookTitle");
        ov.innerHTML = '<div class="panel"><h2 id="ovLookTitle">Görünüm ve karakterler</h2>' +
          '<div class="lk-row"><b>Görünüm</b><span id="lkMode"></span></div>' +
          '<p class="lk-note">Yeni görünüm karakterleri her ekranda net çizer ve canlı animasyon ekler.</p>' +
          '<div class="lk-row"><b>Animasyon</b><span id="lkAnim"></span></div>' +
          '<div class="lk-row"><b>Kahraman</b><span id="lkWho"></span></div>' +
          '<canvas id="lkPrev" width="480" height="360"></canvas>' +
          '<div class="lk-row"><b>Saç</b><span id="lkHair"></span></div>' +
          '<div class="lk-row"><b>Saç modeli</b><span id="lkHairStyle"></span></div>' +
          '<div class="lk-row"><b>Ten</b><span id="lkSkin"></span></div>' +
          '<div class="lk-row"><b>Kıyafet</b><span id="lkCloth"></span></div>' +
          '<div class="lk-row"><b>Aksesuar</b><span id="lkAcc"></span></div>' +
          '<div class="panel-actions"><button id="lkClose" class="btn btn-gold" type="button">Tamam</button></div></div>';
        document.body.appendChild(ov);
        overlays.push("ovLook");
        $("lkClose").addEventListener("click", function () { closeOverlay("ovLook"); });
        // Ayarlar paneline giriş düğmesi
        var setPanel = $("ovSettings") && $("ovSettings").querySelector(".panel");
        if (setPanel) {
          var row = document.createElement("div");
          row.className = "setting-row";
          row.innerHTML = '<span>Görünüm ve karakterler<small>Yeni HD görünüm, animasyon, saç, kıyafet</small></span><button id="btnLook" class="btn" type="button">🎨 Aç</button>';
          var anchor = setPanel.querySelector(".setting-block") || setPanel.querySelector(".panel-actions");
          setPanel.insertBefore(row, anchor);
          $("btnLook").addEventListener("click", function () { hdRenderPanel(); openOverlay("ovLook"); });
        }
      }
      var hdWho = "bulut";
      function hdChips(id, list, get, set) {
        var el = $(id); el.innerHTML = "";
        list.forEach(function (it) {
          var b = document.createElement("button"); b.type = "button";
          b.className = "lk-chip" + (get() === it[0] ? " on" : ""); b.textContent = it[1];
          b.addEventListener("click", function () { set(it[0]); saveStore(); hdRenderPanel(); });
          el.appendChild(b);
        });
      }
      function hdSwatches(id, list, key) {
        var el = $(id); el.innerHTML = "";
        list.forEach(function (col) {
          var b = document.createElement("button"); b.type = "button";
          var look = hdLook().heroes[hdWho];
          b.className = "lk-sw" + (look[key] === col ? " on" : ""); b.style.background = col; b.setAttribute("aria-label", col);
          b.addEventListener("click", function () { hdLook().heroes[hdWho][key] = col; saveStore(); hdRenderPanel(); });
          el.appendChild(b);
        });
      }
      function hdRenderPanel() {
        var l = hdLook();
        hdChips("lkMode", [["klasik", "Klasik piksel"], ["hd", "Yeni (HD)"]], function () { return l.mode; }, function (v) { l.mode = v; });
        hdChips("lkAnim", [["canli", "Canlı"], ["sade", "Sade"]], function () { return l.anim; }, function (v) { l.anim = v; });
        hdChips("lkWho", [["bulut", "💧 " + NM("bulut")], ["gunes", "🔥 " + NM("gunes")]], function () { return hdWho; }, function (v) { hdWho = v; });
        hdSwatches("lkHair", HD_HAIR, "hair"); hdSwatches("lkSkin", HD_SKIN, "skin"); hdSwatches("lkCloth", HD_CLOTH, "cloth");
        hdChips("lkHairStyle", HD_HAIRSTYLES, function () { return l.heroes[hdWho].hairStyle; }, function (v) { l.heroes[hdWho].hairStyle = v; });
        hdChips("lkAcc", HD_ACC, function () { return l.heroes[hdWho].acc; }, function (v) { l.heroes[hdWho].acc = v; });
      }
      var hdPrevA = { x: 0, y: 0, moving: true, still: 0, phase: 0, face: 1, dirY: 0, sq: 0, hairO: 0, hairV: 0, blink: 0, blinkT: 2, cheer: 0, live: true };
      function hdPreview(now) {
        var c = $("lkPrev");
        if (!c || $("ovLook").hidden) return;
        var x = c.getContext("2d"), a = hdPrevA, t = now / 1000;
        a.live = hdLive();
        var cyc = t % 4;
        a.moving = cyc < 2.6; a.dirY = cyc < 1.3 ? 0 : (cyc < 2.6 ? 1 : 1);
        a.face = 1;
        if (a.moving) a.phase += .16; else a.phase = 0;
        if (a.live) { a.hairV += (-a.hairO * 60 - a.hairV * 7) * .016 + (a.moving ? Math.sin(a.phase) * .004 : 0); a.hairO += a.hairV * .016; }
        a.blinkT -= .016; if (a.blinkT < 0) { a.blink = .12; a.blinkT = 2.5; } a.blink = Math.max(0, a.blink - .016);
        x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, c.width, c.height);
        x.fillStyle = "rgba(10,8,24,.25)"; x.beginPath(); x.ellipse(240, 322, 70, 18, 0, 0, 7); x.fill();
        x.translate(240, 318);
        hdDrawChibi(x, hdLook().heroes[hdWho], a, 230, now);
      }
      (function hdBoot() {
        hdLook();
        hdBuildPanel();
        var prevLoop = function (now) { try { hdPreview(now); } catch (error) {} window.requestAnimationFrame(prevLoop); };
        window.requestAnimationFrame(prevLoop);
        HD.raf = window.requestAnimationFrame(hdLoop);
        // kazanınca kutlama
        var hdPrevVictory = playVictory;
        playVictory = function () { try { hdCheer(); } catch (error) {} return hdPrevVictory.apply(this, arguments); };
      })();
