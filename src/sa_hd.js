
      // ===================== YENİ GÖRÜNÜM: HD karakter katmanı =====================
      // Oyun mantığına dokunmaz. Kahramanların DOM'daki yerini her karede okur, üstlerine
      // vektör karakteri canlı animasyonla çizer. PixiJS varsa onunla (ışık, gölge bulanıklığı,
      // parçacık), yoksa Canvas 2D ile çizer. Varsayılan görünüm "Yeni"dir; Klasik ayarlardan seçilebilir.
      var HD_DEF = {
        bulut: { hair: "#2456c8", hairStyle: "uzun", skin: "#f6caa6", cloth: "#5e7d74", acc: "yok", light: [70, 150, 255], pers: { bob: 1.2, hair: 1.25, calm: 0 } },
        gunes: { hair: "#22222c", hairStyle: "diken", skin: "#f6caa6", cloth: "#5e7d74", acc: "yok", light: [255, 140, 50], pers: { bob: .85, hair: .85, calm: 1 } }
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
        if (["natural", "storybook", "moon", "pastel"].indexOf(l.petStyle) < 0) l.petStyle = "natural";
        if (document.body && document.body.dataset.petStyle !== l.petStyle) document.body.dataset.petStyle = l.petStyle;
        if (!STIL_LIST.some(function (o) { return o[0] === l.char; })) l.char = "v3";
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
        if (!a) a = HD.st[key] = { key: key, pers: (HD_DEF[key] && HD_DEF[key].pers) || { bob: 1, hair: 1, calm: 0 }, dist: 0, tv: 0, walkAmt: 0, parity: 0, gameRef: null, idleTurned: false, turnK: 0, hop: 0, idleT: 0, x: null, y: null, moving: false, still: 0, phase: 0, face: 1, dirY: 1, sq: 0, hairO: 0, hairV: 0, blink: 0, blinkT: 1 + Math.random() * 3, cheer: 0, live: true };
        return a;
      }
      // Yürüme karoya bağlı: faz zamanla değil kat edilen mesafeyle ilerler; ayrı adımlarda sağ-sol ayak sırayla basar.
      function hdUpdate(a, cx, cy, cell, dt, actor) {
        if (a.x === null || a.gameRef !== mazeGame) {
          a.gameRef = mazeGame; a.x = cx; a.y = cy;
          a.moving = false; a.dist = 0; a.still = 0; a.walkAmt = 0; a.parity = 0; a.idleTurned = false;
          a.dirY = 1; a.face = 1; a.turnK = 0; a.sq = 0; a.hairO = 0; a.hairV = 0; a.bumpOn = false;
        }
        var dx = cx - a.x, dy = cy - a.y, d = Math.sqrt(dx * dx + dy * dy);
        a.live = hdLive();
        if (d > cell * .004) {
          var f0 = a.face, y0 = a.dirY, wasMoving = a.moving;
          if (!a.moving) {
            a.sq = -.28; a.hairV += -(dx > 0 ? 1 : dx < 0 ? -1 : 0) * .08 * a.pers.hair;
            hdDust(cx, cy, cell, dx, dy, 3);
            a.parity = 1 - (a.parity || 0);
            a.dist = a.parity;
          }
          a.moving = true; a.still = 0; a.idleT = 0; a.idleTurned = false;
          a.walkAmt = Math.min(1, (a.walkAmt || 0) + dt * 18);
          // Duvara çarpma (is-bumping) ileri-geri küçük bir hareket: geri dönüşü yön sayılırsa kahraman ters yöne dönüyordu.
          // Çarpma sürerken yön çarpmanın kendi yönünden (--bx/--by) alınır.
          var bumpEl = actor && actor.querySelector(".is-bumping");
          var bx = bumpEl ? Number(bumpEl.style.getPropertyValue("--bx")) || 0 : 0, by = bumpEl ? Number(bumpEl.style.getPropertyValue("--by")) || 0 : 0;
          if (bumpEl && (bx || by)) { if (Math.abs(bx) >= Math.abs(by)) { a.face = bx > 0 ? 1 : -1; a.dirY = 0; } else a.dirY = by > 0 ? 1 : -1; }
          else if (Math.abs(dx) > Math.abs(dy)) { a.face = dx > 0 ? 1 : -1; a.dirY = 0; } else a.dirY = dy > 0 ? 1 : -1;
          if (wasMoving && (f0 !== a.face || y0 !== a.dirY)) { a.turnK = .95; a.blink = .1; }
          a.dist += Math.min(d / cell, .6);
        } else if (a.moving) {
          a.still += dt;
          a.walkAmt = Math.max(0, (a.walkAmt || 0) - dt * 10);
          if (a.still > .06) {
            a.moving = false; a.dist = Math.round(a.dist); a.sq = .28;
            hdDust(cx, cy, cell, 0, 0, 2);
          }
        } else {
          a.still += dt;                                   // durduktan sonra bir süre son yöne bakmaya devam eder
          a.walkAmt = Math.max(0, (a.walkAmt || 0) - dt * 10);
          if (a.still > HD_HOLD && !a.idleTurned) {
            a.idleTurned = true;
            if (a.dirY !== 1) { a.turnK = .85; a.blink = .08; }
            if (a.dirY < 0) a.dirY = 1;
          }
        }
        a.hold = a.moving || a.still < HD_HOLD;
        a.tv = a.dist - Math.floor(a.dist);                 // karo içi ilerleme: 0 = basış (contact), ~.5 = geçiş (passing)
        a.phase = Math.PI * a.dist + Math.PI / 2;            // sin(faz) = cos(pi*mesafe): basışta bacaklar en açık
        if (actor && actor.querySelector(".is-bumping")) { if (!a.bumpOn) { a.bumpOn = true; a.sq = .42; a.blink = .14; hdDust(cx, cy, cell, a.dirY === 0 ? -a.face : 0, a.dirY === 0 ? 0 : -a.dirY, 4); } } else a.bumpOn = false;
        if (a.live) { var kk = 60 / a.pers.hair; a.hairV += (-a.hairO * kk - a.hairV * 6) * dt; a.hairO += a.hairV * dt; } else { a.hairO = 0; a.hairV = 0; }
        a.sq += (0 - a.sq) * Math.min(1, dt * 10);
        a.turnK = Math.max(0, a.turnK - dt * 7);
        a.blinkT -= dt; if (a.blinkT < 0) { a.blink = .12; a.blinkT = 2 + Math.random() * 4; } a.blink = Math.max(0, a.blink - dt);
        // boşta: ara sıra arkadaşa ya da etrafa bakar; kişiliğe göre arada küçük bir zıplama
        if (!a.moving) a.idleT += dt;
        a.lookT = (a.lookT || 3) - dt;
        if (a.lookT < 0) {
          var other = null; for (var k in HD.st) if (HD.st[k] !== a && HD.st[k].x !== null) other = HD.st[k];
          var toward = other ? (other.x > a.x + cell * .3 ? 1 : other.x < a.x - cell * .3 ? -1 : 0) : 0;
          a.lookTo = a.moving ? 0 : (Math.random() < .45 ? toward : [-1, 0, 1, 0][Math.floor(Math.random() * 4)]);
          if (a.lookTo !== a.lookPrev) a.blink = .1;
          a.lookPrev = a.lookTo; a.lookT = 1.5 + Math.random() * 3;
        }
        a.lookX = (a.lookX || 0) + ((a.lookTo || 0) - (a.lookX || 0)) * Math.min(1, dt * 8);
        if (a.idleT > (a.pers.calm ? 11 : 7) && a.hop <= 0 && a.live) { a.hop = .45; a.idleT = -Math.random() * 4; }
        if (a.hop > 0) a.hop = Math.max(0, a.hop - dt);
        if (a.cheer > 0) a.cheer = Math.max(0, a.cheer - dt);
        a.x = cx; a.y = cy;
      }
      // asimetrik yaylanma: basıştan sonra çöker, hızla yükselir, geçişte en tepede, sonra yavaşça iner
      var HD_HOLD = .9;  // durunca yan/arka görünümün korunduğu süre (sn); sonra öne döner
      var HD_BOB = [[0, -.35], [.16, -1], [.42, 1], [.62, .75], [1, -.35]];
      function hdBob(t) {
        t = t - Math.floor(t);
        for (var i = 1; i < HD_BOB.length; i += 1) if (t <= HD_BOB[i][0]) { var p = HD_BOB[i - 1], q = HD_BOB[i], k = (t - p[0]) / (q[0] - p[0]); k = k * k * (3 - 2 * k); return p[1] + (q[1] - p[1]) * k; }
        return HD_BOB[0][1];
      }
      function hdDust(cx, cy, cell, dx, dy, n) {
        if (!hdLive()) return;
        n = n || 3;
        for (var i = 0; i < n; i += 1) HD.dust.push({ x: cx + (Math.random() - .5) * cell * .3, y: cy, vx: -(dx > 0 ? 1 : dx < 0 ? -1 : 0) * cell * .6 + (Math.random() - .5) * cell * .9, vy: (Math.random() - .8) * cell * .3, t: 0, life: .4 + Math.random() * .2, s: cell });
        if (HD.dust.length > 70) HD.dust.splice(0, HD.dust.length - 70);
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
        var b1 = $("ovSkin"), b2 = $("ovLook"), b3 = $("ovSayfa"), b4 = $("ovSahne"), b5 = $("ovSettings"), b6 = $("ovCollection"), b7 = $("ovHow"), b8 = $("ovPlayers"), b9 = $("ovBoard"), b10 = $("ovMini"), b11 = $("ovAygit");
        if ((b1 && !b1.hidden) || (b2 && !b2.hidden) || (b3 && !b3.hidden) || (b4 && !b4.hidden) || (b5 && !b5.hidden) || (b6 && !b6.hidden) || (b7 && !b7.hidden) || (b8 && !b8.hidden) || (b9 && !b9.hidden) || (b10 && !b10.hidden) || (b11 && !b11.hidden)) return;
        try { hdFrame(now); } catch (error) { if (window.console) console.warn("hd", error); }
      }
      function hdFrame(now) {
        var dt = HD.last ? Math.min(.05, (now - HD.last) / 1000) : .016; HD.last = now;
        var active = hdOn() && mazeGame && screenGame && !screenGame.hidden && mazeGrid && mazeGrid.isConnected;
        document.body.classList.toggle("kl-hd", !!(hdOn()));
        if (!active) { if (HD.layer) HD.layer.style.display = "none"; if (HDA.canvas) HDA.canvas.style.display = "none"; if (HDA.stage) HDA.stage.style.display = "none"; if (HDA.fxCanvas) HDA.fxCanvas.style.display = "none"; return; }
        if (HDA.canvas) HDA.canvas.style.display = "";
        if (HDA.stage) HDA.stage.style.display = "";
        if (HDA.fxCanvas) HDA.fxCanvas.style.display = "";
        hdArena(now);
        if (!HD.pixiTried) hdInitPixi();
        var layer = hdEnsureLayer();
        layer.style.display = "";
        var gr = mazeGrid.getBoundingClientRect();
        var heroes = hdHeroes();
        if (!heroes.length) { layer.style.display = "none"; return; }
        var dpr = Math.min(2, window.devicePixelRatio || 1); // 2 üstü görünür fark yaratmıyor, telefonda kareyi 2–3 kat yavaşlatıyordu
        var first = heroes[0].marker.getBoundingClientRect(), cell = Math.max(8, first.width);
        var pad = Math.ceil(cell * 1.4); HD.padNow = pad;
        var cssW = Math.ceil(gr.width + pad * 2), cssH = Math.ceil(gr.height + pad * 2);
        // L17.5b: ızgara genişliği küsuratlı olunca boyut 982↔983 gidip geliyordu; her değişimde PixiJS tuvali ve
        // ışık haritası yeniden boyutlanıp 30–460 ms takılma yapıyordu. Büyüme hemen, 8 px'e kadar küçülme yok sayılır.
        if (HD.szW && cssW <= HD.szW && cssW > HD.szW - 8) cssW = HD.szW;
        if (HD.szH && cssH <= HD.szH && cssH > HD.szH - 8) cssH = HD.szH;
        HD.szW = cssW; HD.szH = cssH;
        // L15: önce bütün ölçümler (kahraman konumları dahil), sonra yazma. Katman stili her karede yazılınca
        // hemen ardından gelen kahraman ölçümü tarayıcıyı her karede düzeni yeniden hesaplamaya zorluyordu.
        var layerCss = [(-pad - mazeGrid.clientLeft) + "px", (-pad - mazeGrid.clientTop) + "px", cssW + "px", cssH + "px"];
        var W = Math.round(cssW * dpr), H = Math.round(cssH * dpr);
        var list = heroes.map(function (h) {
          var r = h.marker.getBoundingClientRect();
          var cx = r.left + r.width / 2 - gr.left + pad, cy = r.bottom - gr.top + pad - r.height * .06;
          var a = hdState(h.type);
          hdUpdate(a, cx, cy, r.width || cell, dt, h.actor);
          var current = mazeGame.heroes && mazeGame.duo && mazeGame.heroes[mazeGame.ctx || 0] && mazeGame.heroes[mazeGame.ctx || 0].els && mazeGame.heroes[mazeGame.ctx || 0].els.actor === h.actor;
          return { h: h, a: a, cx: cx, cy: cy, cell: r.width || cell, look: hdHeroLook(h.type), light: HD_DEF[h.type].light, current: current };
        });
        list.sort(function (p, q) { return p.cy - q.cy; });
        var lk = layerCss.join(",");
        if (HD.layerCss !== lk || layer.style.width !== layerCss[2]) {
          HD.layerCss = lk;
          layer.style.left = layerCss[0]; layer.style.top = layerCss[1]; layer.style.width = layerCss[2]; layer.style.height = layerCss[3];
        }
        HD.dust = HD.dust.filter(function (d) { d.t += dt; return d.t < d.life; });
        hdAmbient(dt, cssW, cssH, pad, now);
        try { hdLightmap(list, cssW, cssH, pad, now); hdNear(list, pad); } catch (error) {}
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
        // Sola bakış: karakter her zaman sağa bakar çizilir, resim aynalanır (12 Aralık düzeltmesi). Önceden çizim
        // yüzü zaten sola çeviriyor, resim de aynalanıyordu: çift çevirme yüzünden sola yürürken yüz sağa bakıyordu.
        var sola = p.a.dirY === 0 && p.a.face < 0, f0 = p.a.face;
        if (sola) { q.scale(-1, 1); p.a.face = 1; }
        try { hdDrawHero(q, p.look, p.a, s, now, hdEye(p.light)); } finally { p.a.face = f0; }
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
      // --- Işık katmanı: sahnenin üstüne "çarp" (multiply) karışımıyla çizilen yarım çözünürlüklü ışık haritası.
      // Dünyanın renk havası (ortam rengi) zemini, duvarları ve nesneleri hafifçe boyar; kahramanların
      // mavi/turuncu ışığı ve parlayan nesneler etraflarını gerçekten aydınlatır. Gece stilinde sahne loştur.
      var HD_AMBCOL = {
        temple: "#f2e4cf", sehir: "#f3e3d3", palace: "#f6e8dc", clock: "#f1e6d0", crystal: "#e4e0f6", portal: "#dcd8f2",
        mirror: "#e8e8f6", ice: "#dfeaf6", glacier: "#dce9f5", forest: "#dfe8d6", garden: "#eceadc", wind: "#e6ecdc",
        duo: "#f6e4ec", heart: "#f6e2ea", rock: "#d8d0ea", chaos: "#ead6cc", mine: "#e2d8cc", workshop: "#f0e2d0",
        factory: "#e2e6ea", station: "#dfe4ee"
      };
      var HD_EMIT = ".maze-heart-marker,.maze-obj-crystal,.maze-obj-shard,.maze-obj-key,.maze-obj-gkey,.maze-obj-rheart,.maze-obj-portal,.maze-obj-portalout,.maze-obj-fire,.maze-obj-lava,.maze-obj-dye,.kl-hint-ring";
      var HD_NEAR = ".maze-obj-crystal,.maze-obj-shard,.maze-obj-key,.maze-obj-gkey,.maze-obj-rheart,.maze-obj-boots,.maze-obj-dye,.maze-obj-guitar,.maze-obj-chest,.maze-obj-lever,.maze-obj-cat,.maze-obj-dog,.maze-obj-box,.maze-heart-marker";
      function hdObjCache(pad) {
        var now = performance.now();
        if (HD.objT && now - HD.objT < 400) return HD.objs;
        HD.objT = now;
        var gr = mazeGrid.getBoundingClientRect();
        function pick(sel) {
          return Array.prototype.map.call(mazeGrid.querySelectorAll(sel), function (e) {
            var r = e.getBoundingClientRect(); if (!r.width) return null;
            var fog = e.closest(".is-fogged"); if (fog) return null;
            return { el: e, x: r.left + r.width / 2 - gr.left + pad, y: r.top + r.height / 2 - gr.top + pad, w: r.width, heart: e.classList.contains("maze-heart-marker") };
          }).filter(Boolean);
        }
        HD.objs = { emit: pick(HD_EMIT), near: pick(HD_NEAR) };
        return HD.objs;
      }
      function hdLightmap(list, W, H, pad, now) {
        var L = HD.light;
        if (!L) { L = HD.light = document.createElement("canvas"); L.className = "kl-hd-light"; L.setAttribute("aria-hidden", "true"); }
        if (L.parentNode !== mazeGrid) mazeGrid.appendChild(L);
        var st = hdLook().arena, gece = st === "gece";
        var tm = /(?:^|\s)theme-([a-z]+)/.exec(mazeGrid.className), amb = HD_AMBCOL[tm ? tm[1] : ""] || "#ecebe2";
        if (st === "pastel") amb = hdMixHex(amb, "#ffffff", .55);
        if (gece) amb = "#4f4d8c";
        var k = .5, w = Math.ceil(W * k), h = Math.ceil(H * k);
        if (L.width !== w || L.height !== h) { L.width = w; L.height = h; }
        L.style.left = (-pad - mazeGrid.clientLeft) + "px"; L.style.top = (-pad - mazeGrid.clientTop) + "px";
        L.style.width = W + "px"; L.style.height = H + "px";
        var x = L.getContext("2d");
        x.globalCompositeOperation = "source-over";
        x.clearRect(0, 0, w, h);
        // Yalnız tahtanın ve 3/4 yükseltilmiş üst duvar kenarının içi boyanır; dış kenara taşan krem kare oluşmaz
        var lift = (typeof HDA === "object" && HDA && HDA.lift) ? HDA.lift : 0;
        var bx = pad * k, by = (pad - lift) * k, bw = (W - pad * 2) * k, bh = (H - pad * 2 + lift) * k;
        x.save();
        x.beginPath();
        if (typeof x.roundRect === "function") x.roundRect(bx, by, bw, bh, 8 * k); else x.rect(bx, by, bw, bh);
        x.clip();
        x.fillStyle = amb; x.fillRect(bx, by, bw, bh);
        x.globalCompositeOperation = "lighten";   // ışıklar üst üste gelince en parlak kanal kazanır: mavi + turuncu = pembe-beyaz
        function light(cx, cy, r, rgb, a) {
          var g = x.createRadialGradient(cx * k, cy * k, 0, cx * k, cy * k, r * k);
          g.addColorStop(0, "rgba(" + rgb + "," + a + ")"); g.addColorStop(.55, "rgba(" + rgb + "," + (a * .45) + ")"); g.addColorStop(1, "rgba(" + rgb + ",0)");
          x.fillStyle = g; x.fillRect((cx - r) * k, (cy - r) * k, r * 2 * k, r * 2 * k);
        }
        var fl = hdLive() ? 1 + Math.sin(now / 420) * .03 : 1;
        list.forEach(function (p) {
          var rgb = p.light[2] > p.light[0] ? (gece ? "175,205,255" : "232,242,255") : (gece ? "255,205,150" : "255,242,226");
          light(p.cx, p.cy - p.cell * .4, p.cell * (gece ? 4.2 : 2.8) * fl, rgb, 1);
        });
        hdObjCache(pad).emit.forEach(function (o) {
          light(o.x, o.y, o.w * (o.heart ? (gece ? 3 : 1.8) : (gece ? 1.7 : 1.1)), o.heart ? "255,215,235" : "255,248,225", gece ? 1 : .9);
        });
        x.restore();
        x.globalCompositeOperation = "source-over";
      }
      function hdMixHex(a, b, t) { var n = parseInt(a.slice(1), 16), m = parseInt(b.slice(1), 16); var r = Math.round((n >> 16) * (1 - t) + (m >> 16) * t), g = Math.round((n >> 8 & 255) * (1 - t) + (m >> 8 & 255) * t), c = Math.round((n & 255) * (1 - t) + (m & 255) * t); return "#" + ((1 << 24) | (r << 16) | (g << 8) | c).toString(16).slice(1); }
      // yakındaki nesneler kahramana tepki verir (hafif büyür, parlar)
      function hdNear(list, pad) {
        hdObjCache(pad).near.forEach(function (o) {
          var near = list.some(function (p) { var dx = p.cx - o.x, dy = (p.cy - p.cell * .45) - o.y; return dx * dx + dy * dy < Math.pow(p.cell * 1.35, 2); });
          if (o.el.classList.contains("kl-near") !== near) o.el.classList.toggle("kl-near", near);
        });
      }
      // suyun üstünde kayan parıltı çizgileri (arena statik; parıltı canlı)
      function hdWaterLines(cb, pad, now) {
        if (!HDA.water || !hdLive()) return;
        var ox = mazeGrid.clientLeft + pad, oy = mazeGrid.clientTop + pad, t = now / 1000;
        HDA.water.forEach(function (c, i) {
          for (var j = 0; j < 2; j += 1) {
            var sd = ((i * 37 + j * 71) % 100) / 100, u = (t * .35 + sd) % 1;
            var x0 = ox + c.x + c.w * (.1 + u * .7), y0 = oy + c.y + c.h * (.25 + ((i * 13 + j * 29) % 50) / 100);
            cb(x0, y0, c.w * .2, Math.sin(u * Math.PI) * .55);
          }
        });
      }
      function hdDrawFx(x, dpr) {
        hdWaterLines(function (x0, y0, w, al) { x.strokeStyle = "rgba(255,255,255," + al + ")"; x.lineWidth = 1.4 * dpr; x.beginPath(); x.moveTo(x0 * dpr, y0 * dpr); x.quadraticCurveTo((x0 + w / 2) * dpr, (y0 - w * .25) * dpr, (x0 + w) * dpr, y0 * dpr); x.stroke(); }, HD.padNow || 0, performance.now());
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
        hdWaterLines(function (x0, y0, w, al) { P.fx.moveTo(x0 * dpr, y0 * dpr).quadraticCurveTo((x0 + w / 2) * dpr, (y0 - w * .25) * dpr, (x0 + w) * dpr, y0 * dpr).stroke({ width: 1.4 * dpr, color: 0xffffff, alpha: al }); }, HD.padNow || 0, now);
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
      // HD nesne malzemeleri: ana SVG'lerin durum/renk verisini korur, yeni görünümde
      // seçili nesne ailelerine ayrı kabartma, perçin, yansıma ve yüzey izleri ekler.
      (function hdObjectMaterials() {
        var base = mazeObjSvg;
        var marks = {
          chest: '<path d="M7 13h18M8 8c4-2 12-2 16 0" fill="none" stroke="#f5d58a" stroke-width=".8" opacity=".75"/><circle cx="7" cy="13" r=".8" fill="#fff0b0"/><circle cx="25" cy="13" r=".8" fill="#805027"/>',
          kchest: '<path d="M7 13h18M8 8c4-2 12-2 16 0" fill="none" stroke="#e8f2ff" stroke-width=".8" opacity=".75"/><circle cx="7" cy="13" r=".8" fill="#fff"/><circle cx="25" cy="13" r=".8" fill="#596980"/>',
          box: '<path d="M7 8l18 16M25 8 7 24" fill="none" stroke="#f0c477" stroke-width="1.1" opacity=".85"/><circle cx="8" cy="9" r="1" fill="#ffe5aa"/><circle cx="24" cy="9" r="1" fill="#805027"/>',
          raft: '<path d="M7 9v14M25 9v14" stroke="#e4bd7e" stroke-width="1.3" opacity=".9"/>',
          gate: '<circle cx="6" cy="7" r="1" fill="#ffe9b0"/><circle cx="26" cy="7" r="1" fill="#ffe9b0"/><path d="M5 10h2M25 10h2" stroke="#fff0c2" stroke-width=".8"/>',
          ldoor: '<circle cx="5" cy="6" r="1" fill="#fff0bd"/><circle cx="27" cy="6" r="1" fill="#fff0bd"/>',
          pdoor: '<circle cx="5" cy="6" r="1" fill="#fff"/><circle cx="27" cy="6" r="1" fill="#fff"/>',
          hgate: '<circle cx="6" cy="6" r="1" fill="#fff0f6"/><circle cx="26" cy="6" r="1" fill="#fff0f6"/>',
          tgate: '<circle cx="6" cy="6" r="1" fill="#fff"/><circle cx="26" cy="6" r="1" fill="#fff"/>',
          lgate: '<circle cx="6" cy="6" r="1" fill="#fff0bd"/><circle cx="26" cy="6" r="1" fill="#fff0bd"/>',
          lever: '<path d="M9 25h14" stroke="#fff" stroke-width="1" opacity=".35"/>',
          tlever: '<path d="M8 25h16" stroke="#fff" stroke-width="1" opacity=".35"/>',
          mirror: '<path d="M9 9l5-3M18 26l5-3" stroke="#fff" stroke-width="1.2" stroke-linecap="round" opacity=".8"/>',
          plate: '<ellipse cx="16" cy="16" rx="8.5" ry="5.8" fill="none" stroke="#fff" stroke-width=".65" opacity=".55"/>',
          hplate: '<ellipse cx="16" cy="16" rx="8.5" ry="5.8" fill="none" stroke="#fff" stroke-width=".65" opacity=".55"/>',
          pplate: '<ellipse cx="16" cy="16" rx="8.5" ry="5.8" fill="none" stroke="#fff" stroke-width=".65" opacity=".55"/>',
          iceblock: '<path d="M6 8l9 4M18 25l7-3M8 23l3-2" stroke="#fff" stroke-width="1.1" stroke-linecap="round" opacity=".72"/>',
          crystal: '<path d="M16 3l-3 9 3 4 3-4z" fill="#fff" opacity=".26"/>',
          portal: '<ellipse cx="16" cy="16" rx="9.5" ry="12" fill="none" stroke="#fff" stroke-width="1" opacity=".55"/>',
          aportal: '<ellipse cx="16" cy="16" rx="9.5" ry="12" fill="none" stroke="#fff" stroke-width="1" opacity=".55"/>'
        };
        mazeObjSvg = function (type, obj) {
          var svg = base.apply(this, arguments), mark = marks[type];
          if (!mark || !hdOn() || typeof svg !== "string" || svg.lastIndexOf("</svg>") < 0) return svg;
          return svg.slice(0, svg.lastIndexOf("</svg>")) + '<g class="kl-object-material" pointer-events="none">' + mark + '</g></svg>';
        };
      })();
      function hdDrawHero(x, look, a, s, now, eye) {
        var st = hdLook().char;
        if (typeof stilDraw === "function" && stilDraw(st, x, look, a, s, now, eye)) return;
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
          "body.kl-hd #mazeGrid .maze-cell.obj-ash:not(.is-fogged){background:radial-gradient(circle at 50% 56%,rgba(26,20,16,.68) 0 36%,rgba(54,40,32,.28) 56%,transparent 76%)!important;}" +
          "body.kl-hd #mazeGrid .maze-cell.obj-vent:not(.is-fogged){background:transparent!important;}" +
          "body.kl-hd #mazeGrid .maze-cell.obj-fire:not(.is-fogged){background:radial-gradient(circle at 50% 72%,rgba(255,112,34,.68),rgba(135,34,14,.32) 55%,transparent 78%)!important;}" +
          "body.kl-hd #mazeGrid .maze-cell.obj-portal:not(.is-fogged){background:radial-gradient(circle,rgba(182,110,255,.42),rgba(90,40,175,.14) 52%,transparent 72%)!important;}" +
          ".maze-board-wrap{position:relative;overflow:hidden}" +
          ".maze-board-wrap>.kl-arena-stage,.maze-board-wrap>.kl-arena-fx{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:0}" +
          "body:not(.kl-hd) .maze-board-wrap>.kl-arena-stage,body:not(.kl-hd) .maze-board-wrap>.kl-arena-fx{display:none}" +
          ".maze-board-area{position:relative;z-index:2}" +
          "#actionDial,.maze-dpad,.maze-touch-hint{position:relative;z-index:6}" +
          "#mazeToast{position:absolute;z-index:52}" +
          "body.kl-hd #mazeGrid.maze-grid{background:var(--kl-hd-bg,#3a3050)}" +
          "body.kl-hd #mazeGrid .maze-actor .maze-player-marker>svg{opacity:0}" +
          "body.kl-hd #mazeGrid .maze-actor .maze-actor-shadow{opacity:0}" +
          "body.kl-hd #mazeGrid .maze-firefly-layer{display:none}" +
          "#mazeGrid .kl-hd-light{position:absolute;z-index:18;pointer-events:none;mix-blend-mode:multiply}" +
          "body:not(.kl-hd) #mazeGrid .kl-hd-light{display:none}" +
          "body.kl-hd #mazeGrid .maze-obj>svg{transition:transform .18s ease-out,filter .18s}" +
          "body:not(.kl-hd) #mazeGrid .kl-object-material{display:none}" +
          "body.kl-hd #mazeGrid .kl-near>svg{transform:scale(1.3) translateY(-7%)!important;filter:drop-shadow(0 0 4px rgba(255,240,200,.9)) drop-shadow(0 1.5px 0 rgba(42,24,56,.85))!important}" +
          "body.kl-hd #mazeGrid .maze-heart-marker.kl-near{transform:scale(1.18);transition:transform .2s}" +
          // nesneler: biraz büyük, oyuncak gibi koyu dış çizgi ve zemin gölgesi (düz zemin nesneleri hariç)
          "body.kl-hd #mazeGrid .maze-obj:not(.maze-obj-water):not(.maze-obj-portal):not(.maze-obj-portalout):not(.maze-obj-lava):not(.maze-obj-belt):not(.maze-obj-plate):not(.maze-obj-hplate):not(.maze-obj-hole):not(.maze-obj-pplate):not(.maze-obj-raft):not(.maze-obj-crumble)>svg{transform:scale(1.14);filter:drop-shadow(0 1.5px 0 rgba(42,24,56,.85)) drop-shadow(1px 0 0 rgba(42,24,56,.35)) drop-shadow(-1px 0 0 rgba(42,24,56,.35))}" +
          "body.kl-hd #mazeGrid .maze-obj:not(.maze-obj-water):not(.maze-obj-portal):not(.maze-obj-portalout):not(.maze-obj-lava):not(.maze-obj-belt):not(.maze-obj-plate):not(.maze-obj-hplate):not(.maze-obj-hole):not(.maze-obj-pplate):not(.maze-obj-raft):not(.maze-obj-crumble)::before{content:\"\";position:absolute;left:16%;right:16%;bottom:-6%;height:18%;border-radius:50%;background:radial-gradient(closest-side,rgba(20,10,30,.4),rgba(20,10,30,0));z-index:-1;pointer-events:none}" +
          "#ovLook .panel{width:min(600px,100%)}" +
          "#ovLook .lk-row{display:grid;grid-template-columns:108px minmax(0,1fr);gap:6px 10px;align-items:center;margin:7px 0;text-align:left}" +
          "#ovLook .lk-row>b{font-size:12.5px;color:#e5d2ab;font-weight:700}" +
          "#ovLook .lk-row>span{display:flex;flex-wrap:wrap;align-items:center;gap:6px;min-width:0}" +
          "#ovLook .lk-chip{display:inline-flex;align-items:center;justify-content:center;min-height:36px;border:1px solid rgba(218,178,112,.2);border-radius:10px;padding:6px 11px;background:#201812;color:#f3ecdc;font:700 12.5px/1.1 system-ui,sans-serif;cursor:pointer;transition:border-color .15s,background .15s}" +
          "#ovLook .lk-chip.on{border-color:#d4a24e;background:linear-gradient(180deg,#e4b455,#ba8226);color:#1c1203;font-weight:800}" +
          "#ovLook .lk-sw{width:28px;height:28px;border-radius:8px;border:2px solid rgba(255,255,255,.12);cursor:pointer;padding:0}" +
          "#ovLook .lk-sw.on{border-color:#fff;box-shadow:0 0 0 2px #d4a24e}" +
          "#ovLook canvas{display:block;margin:6px auto 10px;width:168px;height:122px;border-radius:14px;border:1px solid rgba(212,162,78,.28);background:radial-gradient(circle at 50% 68%,#2a1f16,#140f0b)}" +
          "#ovLook .lk-note{font-size:12px;color:#c9b898;margin:2px 0 10px;line-height:1.4}" +
          "#ovLook .lk-row.is-dim{opacity:.42}" +
          "#ovLook .lk-custom-note{font-size:11.5px;color:#f4d482;margin:0 0 6px;display:none}" +
          "#ovLook .panel-actions{display:flex;flex-wrap:wrap;gap:8px;justify-content:center}" +
          "@media(max-width:600px){#ovLook .lk-row{grid-template-columns:1fr;gap:5px;margin:9px 0}#ovLook .lk-chip{min-height:44px}#ovLook .lk-sw{width:44px;height:44px}}";
        document.head.appendChild(st);
        var ov = document.createElement("div");
        ov.id = "ovLook"; ov.className = "overlay"; ov.hidden = true;
        ov.setAttribute("role", "dialog"); ov.setAttribute("aria-modal", "true"); ov.setAttribute("aria-labelledby", "ovLookTitle");
        ov.innerHTML = '<div class="panel"><h2 id="ovLookTitle">Görünüm ve karakterler</h2>' +
          '<div class="lk-row"><b>Görünüm</b><span id="lkMode"></span></div>' +
          '<p id="lkNote" class="lk-note">Dünya ve efekt tercihleri anında uygulanır; kahraman detaylarını Karakter Atölyesi\'nden de düzenleyebilirsin.</p>' +
          '<div class="lk-row" id="lkRowArena"><b>Arena stili</b><span id="lkArena"></span></div>' +
          '<div class="lk-row" id="lkRowPet"><b>Hayvan stili</b><span id="lkPet"></span></div>' +
          '<div class="lk-row" id="lkRowChar"><b>Karakter stili</b><span id="lkChar"></span></div>' +
          '<div class="lk-row" id="lkRowAnim"><b>Animasyon</b><span id="lkAnim"></span></div>' +
          '<div class="lk-row" id="lkRowWho"><b>Kahraman</b><span id="lkWho"></span></div>' +
          '<canvas id="lkPrev" width="480" height="360"></canvas>' +
          '<p id="lkCustomNote" class="lk-custom-note"></p>' +
          '<div class="lk-row" id="lkRowHair"><b>Saç</b><span id="lkHair"></span></div>' +
          '<div class="lk-row" id="lkRowHairStyle"><b>Saç modeli</b><span id="lkHairStyle"></span></div>' +
          '<div class="lk-row" id="lkRowSkin"><b>Ten</b><span id="lkSkin"></span></div>' +
          '<div class="lk-row" id="lkRowCloth"><b>Kıyafet</b><span id="lkCloth"></span></div>' +
          '<div class="lk-row" id="lkRowAcc"><b>Aksesuar</b><span id="lkAcc"></span></div>' +
          '<div class="panel-actions"><button id="lkGoSkin" class="btn" type="button"><svg class="ui-ic" aria-hidden="true"><use href="#ui-palette"></use></svg><span>Karakter Atölyesi</span></button><button id="lkClose" class="btn btn-gold" type="button">Tamam</button></div></div>';
        document.body.appendChild(ov);
        overlays.push("ovLook");
        $("lkClose").addEventListener("click", function () { closeOverlay("ovLook"); });
        $("lkGoSkin").addEventListener("click", function () { closeOverlay("ovLook"); if ($("btnSkin")) $("btnSkin").click(); });
        // Ayarlar paneline giriş düğmesi
        var setPanel = $("ovSettings") && $("ovSettings").querySelector(".panel");
        if (setPanel) {
          var row = document.createElement("div");
          row.className = "setting-row";
          row.innerHTML = '<span>Görünüm ve karakterler<small>HD karakter stili, arena atmosferi, hayvan görünümü ve animasyonlar</small></span><button id="btnLook" class="btn" type="button"><svg class="ui-ic" aria-hidden="true"><use href="#ui-palette"></use></svg><span>Aç</span></button>';
          var anchor = setPanel.querySelector(".setting-block") || setPanel.querySelector(".panel-actions");
          setPanel.insertBefore(row, anchor);
          $("btnLook").addEventListener("click", function () { hdRenderPanel(); openOverlay("ovLook"); });
        }
      }
      var hdWho = "bulut";
      function hdSyncHeroKey(key, val) {
        hdLook().heroes[hdWho][key] = val;
        try {
          if (typeof skinRecipes === "object" && skinRecipes[hdWho]) {
            var r = skinRecipes[hdWho];
            if (key === "hair") r.hairC = val;
            else if (key === "cloth") r.colA = val;
            else if (key === "hairStyle") r.hair = ({ uzun: "long", diken: "short", at: "pony", topuz: "buns", kıvırcık: "curly" })[val] || "short";
            else if (key === "acc") r.acc = ({ yok: "none", kurdele: "bow", şapka: "beanie", gözlük: "glasses", taç: "crown" })[val] || "none";
            else if (key === "skin" && typeof GEN_SKINS !== "undefined") {
              var idx = HD_SKIN.indexOf(val);
              if (idx >= 0) r.skin = Math.min(GEN_SKINS.length - 1, idx);
            }
            window.localStorage.setItem(SKIN_R_KEY, JSON.stringify(skinRecipes));
            if (typeof skinGenCache === "object") delete skinGenCache[hdWho];
            if (typeof applyAllSkins === "function") applyAllSkins();
          }
          window._KL_LOOK_REV = (window._KL_LOOK_REV || 0) + 1;
          if (typeof STIL_CACHE === "object") STIL_CACHE = {};
          if (typeof STIL_PX === "object") STIL_PX = {};
          if (typeof HD === "object" && HD && HD.bufs) HD.bufs = {};
          if (typeof stilSemboller === "function") stilSemboller();
          if (typeof sayfaInvalidateLook === "function") sayfaInvalidateLook();
        } catch (e) {}
      }
      function hdChips(id, list, get, set) {
        var el = $(id); el.innerHTML = "";
        list.forEach(function (it) {
          var b = document.createElement("button"); b.type = "button";
          b.className = "lk-chip" + (get() === it[0] ? " on" : ""); b.textContent = it[1]; b.setAttribute("aria-pressed", String(get() === it[0]));
          b.addEventListener("click", function () {
            set(it[0]); saveStore(); hdRenderPanel();
            try {
              window._KL_LOOK_REV = (window._KL_LOOK_REV || 0) + 1;
              if (typeof STIL_CACHE === "object") STIL_CACHE = {};
              if (typeof HD === "object" && HD && HD.bufs) HD.bufs = {};
              if (typeof stilSemboller === "function") stilSemboller();
              if (typeof sayfaInvalidateLook === "function") sayfaInvalidateLook();
            } catch (e) {}
          });
          el.appendChild(b);
        });
      }
      function hdSwatches(id, list, key) {
        var el = $(id); el.innerHTML = "";
        var cur = (typeof hdHeroLook === "function" ? hdHeroLook(hdWho)[key] : hdLook().heroes[hdWho][key]) || "";
        list.forEach(function (col) {
          var b = document.createElement("button"); b.type = "button";
          var on = cur.toLowerCase() === col.toLowerCase();
          b.className = "lk-sw" + (on ? " on" : ""); b.style.background = col; b.setAttribute("aria-label", "Renk: " + colorName(col)); b.setAttribute("aria-pressed", String(on));
          b.addEventListener("click", function () { hdSyncHeroKey(key, col); saveStore(); hdRenderPanel(); });
          el.appendChild(b);
        });
      }
      function hdRenderPanel() {
        var l = hdLook(), eff = typeof hdHeroLook === "function" ? hdHeroLook(hdWho) : l.heroes[hdWho];
        var customPx = false;
        try { customPx = Boolean(typeof skinSaved !== "undefined" && skinSaved[hdWho] && skinSaved[hdWho].front && !(typeof skinGenViews !== "undefined" && skinGenViews[hdWho] && skinGenViews[hdWho].front)); } catch (e) {}
        hdChips("lkMode", [["klasik", "Piksel Modu"], ["hd", "HD Görünüm"]], function () { return l.mode; }, function (v) { l.mode = v; });
        hdChips("lkAnim", [["canli", "Canlı"], ["sade", "Sade"]], function () { return l.anim; }, function (v) { l.anim = v; });
        hdChips("lkArena", [["diorama", "Taş Diorama"], ["pastel", "Pastel Defter"], ["gece", "Gece Feneri"]], function () { return l.arena; }, function (v) { l.arena = v; });
        hdChips("lkPet", [["natural", "Doğal"], ["storybook", "Masalsı"], ["moon", "Ay ışığı"], ["pastel", "Pastel"]], function () { return l.petStyle; }, function (v) { l.petStyle = v; });
        hdChips("lkChar", STIL_LIST, function () { return l.char; }, function (v) { l.char = v; });
        hdChips("lkWho", [["bulut", NM("bulut")], ["gunes", NM("gunes")]], function () { return hdWho; }, function (v) { hdWho = v; });
        hdSwatches("lkHair", HD_HAIR, "hair"); hdSwatches("lkSkin", HD_SKIN, "skin"); hdSwatches("lkCloth", HD_CLOTH, "cloth");
        hdChips("lkHairStyle", HD_HAIRSTYLES, function () { return eff.hairStyle; }, function (v) { hdSyncHeroKey("hairStyle", v); });
        hdChips("lkAcc", HD_ACC, function () { return eff.acc; }, function (v) { hdSyncHeroKey("acc", v); });
        ["lkRowArena", "lkRowChar", "lkRowAnim"].forEach(function (id) { if ($(id)) $(id).classList.toggle("is-dim", l.mode === "klasik"); });
        ["lkRowHair", "lkRowHairStyle", "lkRowSkin", "lkRowCloth", "lkRowAcc"].forEach(function (id) { if ($(id)) $(id).classList.toggle("is-dim", l.mode === "klasik" || customPx); });
        if ($("lkCustomNote")) {
          $("lkCustomNote").style.display = customPx ? "block" : "none";
          $("lkCustomNote").textContent = customPx ? NM(hdWho) + " için el çizimi piksel görünüm etkin; renkleri Karakter Atölyesi'nden değiştirebilirsin." : "";
        }
        if ($("lkNote")) {
          $("lkNote").textContent = l.mode === "klasik"
            ? "Piksel Modu etkin: arena ve stil seçenekleri HD Görünüm seçildiğinde uygulanır."
            : "Dünya ve efekt tercihleri anında uygulanır; tüm hazır kostümler ve piksel düzenleme için Karakter Atölyesi'ni aç.";
        }
      }
      var hdPrevA = { x: 0, y: 0, moving: true, still: 0, phase: 0, walkAmt: 1, face: 1, dirY: 0, sq: 0, hairO: 0, hairV: 0, blink: 0, blinkT: 2, cheer: 0, live: true };
      function hdPreview(now) {
        var c = $("lkPrev");
        if (!c || $("ovLook").hidden) return;
        var x = c.getContext("2d"), a = hdPrevA, t = now / 1000;
        a.live = hdLive();
        var cyc = t % 4;
        a.moving = cyc < 2.6; a.dirY = cyc < 1.3 ? 0 : (cyc < 2.6 ? 1 : 1);
        a.face = 1;
        if (a.moving) { a.dist = (a.dist || 0) + .016 / .14; a.walkAmt = Math.min(1, (a.walkAmt || 0) + .016 * 12); }
        else { a.dist = 0; a.walkAmt = Math.max(0, (a.walkAmt || 0) - .016 * 8); }  // oyundaki hız: karo başına 0,14 s
        a.tv = a.dist - Math.floor(a.dist); a.phase = Math.PI * a.dist + Math.PI / 2; a.pers = HD_DEF[hdWho].pers;
        if (a.live) { a.hairV += (-a.hairO * 60 - a.hairV * 7) * .016 + (a.moving ? Math.sin(a.phase) * .004 : 0); a.hairO += a.hairV * .016; }
        a.blinkT -= .016; if (a.blinkT < 0) { a.blink = .12; a.blinkT = 2.5; } a.blink = Math.max(0, a.blink - .016);
        x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, c.width, c.height);
        ["bulut", "gunes"].forEach(function (k, i) {
          var cx = 150 + i * 180;
          x.setTransform(1, 0, 0, 1, 0, 0);
          x.fillStyle = "rgba(10,8,24,.25)"; x.beginPath(); x.ellipse(cx, 326, 58, 15, 0, 0, 7); x.fill();
          x.translate(cx, 322);
          if (a.dirY === 0 && a.face < 0) x.scale(-1, 1);
          a.key = k;
          var ch = hdLook().char, tall = ch === "gercekci" || ch === "blok" || ch === "oyuncak";
          hdDrawHero(x, hdHeroLook(k), a, tall ? 156 : 178, now, hdEye(HD_DEF[k].light));
        });
      }
      function hdPrevBaslat() {
        var ov = $("ovLook");
        if (!ov || ov.hidden || HD.prevRaf) return;
        var lastP = 0;
        var prevLoop = function (now) {
          HD.prevRaf = 0;
          if (!$("ovLook") || $("ovLook").hidden) return;
          var minMs = window.innerWidth <= 720 ? 34 : 16;
          if (!lastP || now - lastP >= minMs) {
            lastP = now;
            try { hdPreview(now); } catch (error) {}
          }
          HD.prevRaf = window.requestAnimationFrame(prevLoop);
        };
        HD.prevRaf = window.requestAnimationFrame(prevLoop);
      }
      (function hdBoot() {
        hdLook();
        hdBuildPanel();
        if ($("ovLook")) new MutationObserver(function () { if (!$("ovLook").hidden) hdPrevBaslat(); }).observe($("ovLook"), { attributes: true, attributeFilter: ["hidden"] });
        HD.raf = window.requestAnimationFrame(hdLoop);
        // kazanınca kutlama
        var hdPrevVictory = playVictory;
        playVictory = function () { try { hdCheer(); } catch (error) {} return hdPrevVictory.apply(this, arguments); };
        window.setTimeout(function () { if (window.__kl) { window.__kl.hdDraw = hdDrawChibi; window.__kl.hdDrawV1 = hdDrawChibiV1; window.__kl.hdEye = hdEye; window.__kl.hdDef = HD_DEF; window.__kl.hd = HD; } }, 0);
      })();
