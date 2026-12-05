
      // ===================== YENİ GÖRÜNÜM: HD karakter katmanı =====================
      // Oyun mantığına dokunmaz. Kahramanların DOM'daki yerini her karede okur, üstlerine
      // vektör karakteri canlı animasyonla çizer. PixiJS varsa onunla (ışık, gölge bulanıklığı,
      // parçacık), yoksa Canvas 2D ile çizer. Varsayılan görünüm "Yeni"dir; Klasik ayarlardan seçilebilir.
      var HD_DEF = {
        bulut: { hair: "#2456c8", hairStyle: "uzun", skin: "#f6caa6", cloth: "#5e7d74", acc: "yok", light: [70, 150, 255] },
        gunes: { hair: "#22222c", hairStyle: "diken", skin: "#f6caa6", cloth: "#5e7d74", acc: "yok", light: [255, 140, 50] }
      };
      var HD_HAIR = ["#2456c8", "#22222c", "#7a3cff", "#c0392b", "#e8b04a", "#ff7eb6", "#3fbf9a", "#f5f5f5"];
      var HD_SKIN = ["#fde0c8", "#f6caa6", "#e0a77e", "#b97a52", "#7a4a2c"];
      var HD_CLOTH = ["#5e7d74", "#d35b5b", "#3d6fd8", "#f0a640", "#8a5cd6", "#2e2e3a"];
      var HD_HAIRSTYLES = [["uzun", "Uzun"], ["diken", "Kısa"], ["at", "At kuyruğu"], ["topuz", "Topuz"], ["kıvırcık", "Kıvırcık"]];
      var HD_ACC = [["yok", "Yok"], ["kurdele", "Kurdele"], ["şapka", "Bere"], ["gözlük", "Gözlük"], ["taç", "Taç"]];
      var HD = { layer: null, ctx: null, pixi: null, pixiTried: false, pixiOk: false, st: {}, dust: [], hearts: [], last: 0, raf: 0, bufs: {} };

      function hdLook() {
        var l = store.look;
        if (!l || typeof l !== "object") l = store.look = {};
        // v2: yeni görünüm herkes için bir kez varsayılan yapılır; oyuncu sonra Klasik'e dönebilir
        if (l.v !== 2) { l.v = 2; l.mode = "hd"; }
        if (l.mode !== "klasik") l.mode = "hd";
        if (l.anim !== "sade") l.anim = "canli";
        if (["v1", "v2", "v3"].indexOf(l.char) < 0) l.char = "v3";
        if (["diorama", "pastel", "gece"].indexOf(l.arena) < 0) l.arena = "diorama";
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
      function hdEye(rgb) { return "#" + ((1 << 24) | (Math.round(rgb[0] * .75) << 16) | (Math.round(rgb[1] * .75) << 8) | Math.round(rgb[2] * .75)).toString(16).slice(1); }
      function hdShade(hex, k) {
        var n = parseInt(hex.slice(1), 16), r = n >> 16, g = n >> 8 & 255, b = n & 255, f = k < 0 ? 0 : 255, a = Math.abs(k);
        r = Math.round(r + (f - r) * a); g = Math.round(g + (f - g) * a); b = Math.round(b + (f - b) * a);
        return "#" + ((1 << 24) | (r << 16) | (g << 8) | b).toString(16).slice(1);
      }
      function hdRR(x, X, Y, w, h, r) { x.beginPath(); x.moveTo(X + r, Y); x.arcTo(X + w, Y, X + w, Y + h, r); x.arcTo(X + w, Y + h, X, Y + h, r); x.arcTo(X, Y + h, X, Y, r); x.arcTo(X, Y, X + w, Y, r); x.closePath(); }
      function hdHeart(x, cx, cy, s) { x.beginPath(); x.moveTo(cx, cy + s * .85); x.bezierCurveTo(cx - s * 1.3, cy, cx - s * .9, cy - s * .95, cx, cy - s * .35); x.bezierCurveTo(cx + s * .9, cy - s * .95, cx + s * 1.3, cy, cx, cy + s * .85); x.closePath(); }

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
        a.lookT = (a.lookT || 3) - dt; if (a.lookT < 0) { a.lookTo = a.moving ? 0 : [-1, 0, 1, 0][Math.floor(Math.random() * 4)]; a.lookT = 1.5 + Math.random() * 3; }
        a.lookX = (a.lookX || 0) + ((a.lookTo || 0) - (a.lookX || 0)) * Math.min(1, dt * 8);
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
            if (HD.layer && HD.layer.parentNode) { pc.style.cssText = HD.layer.style.cssText; HD.layer.parentNode.replaceChild(pc, HD.layer); }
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
        if (!active) { if (HD.layer) HD.layer.style.display = "none"; if (HDA.canvas) HDA.canvas.style.display = "none"; return; }
        if (HDA.canvas) HDA.canvas.style.display = "";
        hdArena(now);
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
        hdAmbient(dt, cssW, cssH, pad, now);
        HD.hearts = HD.hearts.filter(function (d) { d.t += dt; return d.t < d.life; });
        if (HD.pixiOk && HD.pixi) {
          try {
            var t0 = performance.now();
            hdRenderPixi(list, W, H, dpr, now);
            // WebGL yazılımla çalışıyorsa (çok yavaş kareler) Canvas 2D'ye geç
            HD.slow = performance.now() - t0 > 90 ? (HD.slow || 0) + 1 : 0;
            if (HD.slow < 4) return;
            throw new Error("yavaş WebGL");
          }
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
        var s = p.cell * 1.42 * dpr;
        var w = Math.ceil(s * 1.3), h = Math.ceil(s * 1.75);
        var b = hdBuf(p.h.type, w, h), q = b.c.getContext("2d");
        q.setTransform(1, 0, 0, 1, 0, 0); q.clearRect(0, 0, w, h);
        q.translate(w / 2, h * .92);
        if (p.a.dirY === 0 && p.a.face < 0 && p.a.moving) q.scale(-1, 1);
        hdDrawHero(q, p.look, p.a, s, now, hdEye(p.light));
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
          var gece2 = hdLook().arena === "gece";
          var g = x.createRadialGradient(X, Y - c * .5, 0, X, Y - c * .5, c * (gece2 ? 2.8 : 1.4));
          g.addColorStop(0, "rgba(" + p.light.join(",") + "," + (gece2 ? ".5" : ".28") + ")"); g.addColorStop(1, "rgba(0,0,0,0)");
          x.fillStyle = g; x.fillRect(X - c * 1.5, Y - c * 2, c * 3, c * 3); x.restore();
          x.fillStyle = "rgba(10,8,24,.35)"; x.beginPath(); x.ellipse(X, Y - c * .02, c * .32 * (1 - j * .3), c * .1 * (1 - j * .3), 0, 0, 7); x.fill();
          if (p.current) { x.strokeStyle = "rgba(255,211,106,.9)"; x.lineWidth = Math.max(2, c * .04); x.beginPath(); x.ellipse(X, Y - c * .02, c * .4, c * .13, 0, 0, 7); x.stroke(); }
          var b = hdDrawHeroBuf(p, dpr, now);
          x.drawImage(b.c, Math.round(X - b.ox), Math.round(Y - b.oy));
        });
        hdDrawFx(x, dpr);
      }
      // --- dünya atmosferi: kar, yaprak, taç yaprağı, kıvılcım, toz ---
      var HD_AMB = { ice: "snow", glacier: "snow", garden: "petal", heart: "petal", duo: "petal", forest: "leaf", wind: "leaf", factory: "spark", mine: "spark", chaos: "spark", rock: "spark", station: "mote", crystal: "glint", portal: "glint", mirror: "glint", palace: "glint" };
      var HD_AMBC = { snow: [0xffffff, 0xe6f4ff], petal: [0xffb3cf, 0xff8fb8, 0xffffff], leaf: [0x7cc46a, 0xa8d86e, 0xe0c060], spark: [0xffc04d, 0xff8a3d], mote: [0xfff4d0, 0xffffff], glint: [0xffffff, 0xc9b6ff, 0x9ff3ff] };
      function hdAmbient(dt, W, H, pad, now) {
        var tm = /(?:^|\s)theme-([a-z]+)/.exec(mazeGrid.className), kind = HD_AMB[tm ? tm[1] : ""] || "mote";
        if (!hdLive()) { HD.amb = []; return; }
        if (!HD.amb || HD.ambKind !== kind || HD.ambW !== W) { HD.amb = []; HD.ambKind = kind; HD.ambW = W; }
        var want = kind === "snow" ? 34 : kind === "mote" ? 14 : 22;
        while (HD.amb.length < want) {
          var c = HD_AMBC[kind];
          HD.amb.push({ x: pad + Math.random() * (W - pad * 2), y: pad + Math.random() * (H - pad * 2), t: Math.random() * 6, life: 5 + Math.random() * 5, r: .6 + Math.random(), c: c[Math.floor(Math.random() * c.length)], ph: Math.random() * 6.28, k: kind });
        }
        var g = W / 30;
        HD.amb.forEach(function (p) {
          p.t += dt;
          if (p.k === "snow") { p.y += g * .9 * dt * p.r; p.x += Math.sin(p.t * 1.3 + p.ph) * g * .3 * dt; }
          else if (p.k === "petal" || p.k === "leaf") { p.y += g * .45 * dt; p.x += (g * .5 + Math.sin(p.t * 1.7 + p.ph) * g * .6) * dt; }
          else if (p.k === "spark") { p.y -= g * .7 * dt * p.r; p.x += Math.sin(p.t * 3 + p.ph) * g * .2 * dt; }
          else { p.y -= g * .12 * dt; p.x += Math.sin(p.t * .8 + p.ph) * g * .1 * dt; }
          if (p.t > p.life || p.y > H - pad * .5 || p.y < pad * .5 || p.x > W - pad * .5) { p.t = 0; p.x = pad + Math.random() * (W - pad * 2); p.y = p.k === "snow" || p.k === "petal" || p.k === "leaf" ? pad : (p.k === "spark" ? H - pad : pad + Math.random() * (H - pad * 2)); }
        });
      }
      function hdAmbAlpha(p) { var k = p.t / p.life; return Math.min(1, k * 4, (1 - k) * 4); }
      function hdDrawFx(x, dpr) {
        (HD.amb || []).forEach(function (p) {
          var al = hdAmbAlpha(p), X = p.x * dpr, Y = p.y * dpr, r = p.r * dpr;
          x.fillStyle = "#" + (0x1000000 + p.c).toString(16).slice(1); x.globalAlpha = al * (p.k === "mote" ? .5 : .85);
          x.beginPath();
          if (p.k === "petal" || p.k === "leaf") x.ellipse(X, Y, r * 3.2, r * 1.8, p.t * 2 + p.ph, 0, 7); else x.arc(X, Y, r * (p.k === "snow" ? 2.4 : 1.8), 0, 7);
          x.fill(); x.globalAlpha = 1;
        });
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
          var gece = hdLook().arena === "gece";
          gl.visible = true; gl.position.set(X, Y - c * .5); gl.width = gl.height = c * (gece ? 5.6 : 2.9);
          gl.tint = (p.light[0] << 16) | (p.light[1] << 8) | p.light[2]; gl.alpha = (gece ? .62 : .32) + (p.a.live ? Math.sin(now / 600 + i) * .04 : 0);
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
        (HD.amb || []).forEach(function (p) {
          var al = hdAmbAlpha(p) * (p.k === "mote" ? .5 : .85), X = p.x * dpr, Y = p.y * dpr, r = p.r * dpr;
          if (p.k === "petal" || p.k === "leaf") { var ca = Math.cos(p.t * 2 + p.ph), sa = Math.sin(p.t * 2 + p.ph); P.fx.poly([X + ca * r * 3.2, Y + sa * r * 3.2, X - sa * r * 1.8, Y + ca * r * 1.8, X - ca * r * 3.2, Y - sa * r * 3.2, X + sa * r * 1.8, Y - ca * r * 1.8]).fill({ color: p.c, alpha: al }); }
          else P.fx.circle(X, Y, r * (p.k === "snow" ? 2.4 : 1.8)).fill({ color: p.c, alpha: al });
        });
        HD.hearts.forEach(function (d) {
          var k = d.t / d.life, hx = (d.x + Math.sin(d.t * 6 + d.s) * 6) * dpr, hy = (d.y - k * 60) * dpr, s = 7 * dpr;
          P.fx.moveTo(hx, hy + s * .85).bezierCurveTo(hx - s * 1.3, hy, hx - s * .9, hy - s * .95, hx, hy - s * .35).bezierCurveTo(hx + s * .9, hy - s * .95, hx + s * 1.3, hy, hx, hy + s * .85).fill({ color: 0xff5f9e, alpha: 1 - k });
        });
        P.app.render();
      }

      // --- ayarlar: Görünüm ve karakterler ---
      // karakter stili seçimi: v1 önceki, v2 keskin gölgeli, v3 yumuşak (varsayılan)
      function hdDrawHero(x, look, a, s, now, eye) {
        var st = hdLook().char;
        if (st === "v1") {
          var l1 = look;
          if (look.hairStyle === "topuz" || look.hairStyle === "kıvırcık" || look.acc === "taç") { l1 = Object.assign({}, look); if (l1.hairStyle === "topuz") l1.hairStyle = "at"; if (l1.hairStyle === "kıvırcık") l1.hairStyle = "diken"; if (l1.acc === "taç") l1.acc = "yok"; }
          x.save(); x.scale(.86, .86); hdDrawChibiV1(x, l1, a, s, now); x.restore(); return;
        }
        hdDrawChibi(x, look, a, s, now, eye, st);
      }
      function hdBuildPanel() {
        if ($("ovLook")) return;
        var st = document.createElement("style");
        st.textContent = "#mazeGrid .kl-hd-layer{position:absolute;z-index:40;pointer-events:none}" +
          "#mazeGrid .kl-hd-floor{position:absolute;z-index:0;pointer-events:none}" +
          "body:not(.kl-hd) #mazeGrid .kl-hd-floor{display:none}" +
          "body.kl-hd #mazeGrid .maze-cell.is-wall:not(.is-fogged),body.kl-hd #mazeGrid .maze-cell.is-floor:not(.is-fogged):not(.obj-fire):not(.obj-ash):not(.obj-iceblock):not(.obj-hgate):not(.obj-tgate):not(.obj-vent):not(.obj-portal){background:transparent!important;box-shadow:none!important;border-color:transparent!important}" +
          "body.kl-hd #mazeGrid .maze-cell.is-wall:not(.is-fogged)::before,body.kl-hd #mazeGrid .maze-cell.is-wall:not(.is-fogged)::after,body.kl-hd #mazeGrid .maze-cell.has-pebble::before{display:none!important}" +
          "body.kl-hd #mazeGrid.maze-grid{background:var(--kl-hd-bg,#3a3050)}" +
          "body.kl-hd #mazeGrid .maze-actor .maze-player-marker>svg{opacity:0}" +
          "body.kl-hd #mazeGrid .maze-actor .maze-actor-shadow{opacity:0}" +
          "body.kl-hd #mazeGrid .maze-firefly-layer{display:none}" +
          // nesneler: biraz büyük, oyuncak gibi koyu dış çizgi ve zemin gölgesi (düz zemin nesneleri hariç)
          "body.kl-hd #mazeGrid .maze-obj:not(.maze-obj-water):not(.maze-obj-portal):not(.maze-obj-portalout):not(.maze-obj-lava):not(.maze-obj-belt):not(.maze-obj-plate):not(.maze-obj-hplate):not(.maze-obj-hole):not(.maze-obj-pplate):not(.maze-obj-raft):not(.maze-obj-crumble)>svg{transform:scale(1.14);filter:drop-shadow(0 1.5px 0 rgba(42,24,56,.85)) drop-shadow(1px 0 0 rgba(42,24,56,.35)) drop-shadow(-1px 0 0 rgba(42,24,56,.35))}" +
          "body.kl-hd #mazeGrid .maze-obj:not(.maze-obj-water):not(.maze-obj-portal):not(.maze-obj-portalout):not(.maze-obj-lava):not(.maze-obj-belt):not(.maze-obj-plate):not(.maze-obj-hplate):not(.maze-obj-hole):not(.maze-obj-pplate):not(.maze-obj-raft):not(.maze-obj-crumble)::before{content:\"\";position:absolute;left:16%;right:16%;bottom:-6%;height:18%;border-radius:50%;background:radial-gradient(closest-side,rgba(20,10,30,.4),rgba(20,10,30,0));z-index:-1;pointer-events:none}" +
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
          '<div class="lk-row"><b>Arena stili</b><span id="lkArena"></span></div>' +
          '<div class="lk-row"><b>Karakter stili</b><span id="lkChar"></span></div>' +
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
        hdChips("lkMode", [["klasik", "Klasik piksel"], ["hd", "Yeni görünüm"]], function () { return l.mode; }, function (v) { l.mode = v; });
        hdChips("lkAnim", [["canli", "Canlı"], ["sade", "Sade"]], function () { return l.anim; }, function (v) { l.anim = v; });
        hdChips("lkArena", [["diorama", "Diorama"], ["pastel", "Pastel defter"], ["gece", "Gece ışıkları"]], function () { return l.arena; }, function (v) { l.arena = v; });
        hdChips("lkChar", [["v3", "Yumuşak"], ["v2", "Keskin gölge"], ["v1", "Önceki"]], function () { return l.char; }, function (v) { l.char = v; });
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
        hdDrawHero(x, hdLook().heroes[hdWho], a, 230, now, hdEye(HD_DEF[hdWho].light));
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
        window.setTimeout(function () { if (window.__kl) { window.__kl.hdDraw = hdDrawChibi; window.__kl.hdDrawV1 = hdDrawChibiV1; window.__kl.hdEye = hdEye; window.__kl.hdDef = HD_DEF; window.__kl.hd = HD; } }, 0);
      })();
