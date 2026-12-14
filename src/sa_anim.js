      // ===================================================================
      // ===== Karakter animasyonu: yürüme döngüsü, adım tozu, sıkışma/esneme =====
      // 26×36 piksel ızgaradan her görünüm için 3 ek kare türetilir (bacak ve gövde 1 px oynar).
      // Böylece Karakter Atölyesi'nde çizilen özel görünümler de otomatik yürür.
      // ===================================================================
      var ANIM_FRAMES = 3;
      var animGridCache = {};
      function animLegRows(grid) {
        var maxY = -1;
        for (var y = SKIN_H - 1; y >= 0 && maxY < 0; y -= 1) for (var x = 0; x < SKIN_W; x += 1) if (grid[y * SKIN_W + x]) { maxY = y; break; }
        if (maxY < 8) return null;
        var top = Math.max(0, maxY - 6), sx = 0, n = 0;
        for (var yy = top; yy <= maxY; yy += 1) for (var xx = 0; xx < SKIN_W; xx += 1) if (grid[yy * SKIN_W + xx]) { sx += xx; n += 1; }
        return { top: top, bottom: maxY, cx: n ? sx / n : SKIN_W / 2 };
      }
      function animBlank() { var g = []; for (var i = 0; i < SKIN_W * SKIN_H; i += 1) g.push(null); return g; }
      function animAt(grid, x, y) { return x < 0 || y < 0 || x >= SKIN_W || y >= SKIN_H ? null : grid[y * SKIN_W + x]; }
      // Bir karenin ızgarası: bob = gövdenin dikey kayması (-1 yukarı, +1 aşağı), lift = hangi bacak 1 px kalkar, stride = yan görünümde adım açıklığı
      function animFrame(grid, leg, opt) {
        var out = animBlank();
        for (var y = 0; y < SKIN_H; y += 1) {
          for (var x = 0; x < SKIN_W; x += 1) {
            var c = null;
            if (y < leg.top) {
              // gövde: bob ile kayar; boşluk kalmasın diye bel satırı esner
              var sy = y - opt.bob;
              if (opt.bob < 0 && y === leg.top - 1) sy = y;
              c = animAt(grid, x, sy);
            } else {
              var left = x < leg.cx;
              var sx = x, syy = y;
              if (opt.lift && ((opt.lift < 0) === left)) syy = y + 1;
              if (opt.stride && y >= leg.bottom - 3) sx = left ? x + opt.stride : x - opt.stride;
              c = animAt(grid, sx, syy);
              if (!c && opt.bob > 0 && y === leg.top) c = animAt(grid, x, y - 1);
            }
            out[y * SKIN_W + x] = c;
          }
        }
        return out;
      }
      function animFramesFor(grid, v) {
        var leg = animLegRows(grid);
        if (!leg) return null;
        if (v === "side") return [animFrame(grid, leg, { bob: -1, stride: 1 }), animFrame(grid, leg, { bob: 0 }), animFrame(grid, leg, { bob: -1, stride: -1 })];
        return [animFrame(grid, leg, { bob: -1, lift: -1 }), animFrame(grid, leg, { bob: 0 }), animFrame(grid, leg, { bob: -1, lift: 1 })];
      }
      function animSymbol(baseEl, id) {
        var el = document.getElementById(id);
        if (!el) {
          el = baseEl.cloneNode(false);
          el.id = id;
          baseEl.parentNode.appendChild(el);
        }
        return el;
      }
      function animWriteFrames(ch, v, grid) {
        var baseId = "pixel-avatar-" + ch + SKIN_SUFFIX[v], baseEl = document.getElementById(baseId);
        if (!baseEl || !grid) return;
        var frames = animFramesFor(grid, v);
        for (var i = 0; i < ANIM_FRAMES; i += 1) {
          var el = animSymbol(baseEl, baseId + "-w" + (i + 1));
          el.innerHTML = frames ? skinGridSvg(frames[i]) : baseEl.innerHTML;
        }
      }
      function animBuild(ch, v) {
        var gen = skinGenViews && skinGenViews[ch] && skinGenViews[ch][v] ? skinGenFor(ch) : null;
        var grid = gen ? gen[v].slice() : (skinSaved[ch] && skinDecode(skinSaved[ch][v]));
        if (grid) { animWriteFrames(ch, v, grid); return; }
        // Özel çizim yoksa orijinal SVG'yi ızgaraya çevirip kareleri ondan üret
        if (typeof skinRasterize === "function") skinRasterize(ch, v, function (g0) { animWriteFrames(ch, v, g0); });
      }
      function animBuildAll() { SKIN_CHARS.forEach(function (ch) { SKIN_VIEWS.forEach(function (v) { try { animBuild(ch, v); } catch (error) {} }); }); }
      var baseApplySkinAnim = applySkin;
      applySkin = function (ch, v) { baseApplySkinAnim(ch, v); try { animBuild(ch, v); } catch (error) {} };
      animBuildAll();

      // ----- Sahnedeki karakterler -----
      var animState = typeof WeakMap === "function" ? new WeakMap() : null;
      var animReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      function animRig(sprite) {
        var rig = sprite.querySelector("g.walk-rig");
        if (rig) return rig;
        var base = sprite.querySelector("use");
        if (!base) return null;
        rig = document.createElementNS("http://www.w3.org/2000/svg", "g");
        rig.setAttribute("class", "walk-rig");
        sprite.insertBefore(rig, base);
        rig.appendChild(base);
        base.classList.add("walk-f0");
        for (var i = 1; i <= ANIM_FRAMES; i += 1) {
          var u = document.createElementNS("http://www.w3.org/2000/svg", "use");
          u.setAttribute("class", "walk-f" + i);
          rig.appendChild(u);
        }
        return rig;
      }
      function animSyncFrames(rig, frame) {
        var base = rig.querySelector("use.walk-f0"), href = base.getAttribute("href") || "", tr = base.getAttribute("transform");
        for (var i = 1; i <= ANIM_FRAMES; i += 1) {
          var u = rig.querySelector("use.walk-f" + i);
          var want = href.indexOf("#pixel-avatar-") === 0 ? href + "-w" + i : href;
          if (u.getAttribute("href") !== want) u.setAttribute("href", want);
          if ((u.getAttribute("transform") || null) !== (tr || null)) { if (tr) u.setAttribute("transform", tr); else u.removeAttribute("transform"); }
          u.style.visibility = frame === i ? "visible" : "hidden";
        }
        base.style.visibility = frame === 0 ? "visible" : "hidden";
      }
      function animDust(g, x, y, dx, dy) {
        if (!g.board || !g.board.fx || animReduced) return;
        var o = g.objects && g.objects[mazeKey(x, y)], kind = "dust";
        if (o && (o.type === "ice" || o.type === "frozen")) kind = "frost";
        else if (o && (o.type === "water" || o.type === "raft")) kind = "splash";
        else if (o && (o.type === "vine" || o.type === "soil")) kind = "leaf";
        var d = document.createElement("span");
        d.className = "step-dust is-" + kind;
        d.style.setProperty("--dx", x);
        d.style.setProperty("--dy", y);
        d.style.setProperty("--mx", -dx);
        d.style.setProperty("--my", -dy);
        g.board.fx.appendChild(d);
        window.setTimeout(function () { if (d.parentNode) d.parentNode.removeChild(d); }, 460);
      }
      function animTick(now) {
        window.requestAnimationFrame(animTick);
        var g = mazeGame;
        if (!g || !g.board || !g.heroes || screenGame.hidden || document.body.classList.contains("kl-hd") || (typeof anyOverlayOpen === "function" && anyOverlayOpen())) return;
        for (var i = 0; i < g.heroes.length; i += 1) {
          var h = g.heroes[i];
          if (!h.els || !h.els.sprite || !h.els.actor) continue;
          var p = i === g.ctx ? g.player : h;
          if (!p) continue;
          var st = animState ? animState.get(h.els.actor) : h.els.actor.__anim;
          if (!st) { st = { x: p.x, y: p.y, until: 0, phase: 0, next: 0, land: 0 }; if (animState) animState.set(h.els.actor, st); else h.els.actor.__anim = st; }
          var rig = animRig(h.els.sprite);
          if (!rig) continue;
          if (p.x !== st.x || p.y !== st.y) {
            var ddx = p.x - st.x, ddy = p.y - st.y, dist = Math.abs(ddx) + Math.abs(ddy);
            if (dist === 1) {
              // Adım: yürüme kareleri, toz, hafif eğilme
              st.until = now + 210;
              if (now >= st.next) st.next = now;
              h.els.actor.classList.add("is-walking");
              h.els.actor.classList.remove("is-sliding");
              h.els.actor.style.setProperty("--lean", ddx);
              animDust(g, st.x, st.y, ddx, ddy);
            } else if (dist > 1 && (ddx === 0 || ddy === 0)) {
              // Kayma (buz, bant, rüzgâr): bacaklar durur, gövde öne eğilir
              st.until = now + 260;
              h.els.actor.classList.add("is-sliding");
              h.els.actor.classList.remove("is-walking");
              h.els.actor.style.setProperty("--lean", Math.sign(ddx));
            }
            st.x = p.x; st.y = p.y;
          }
          if (st.until && now < st.until) {
            if (h.els.actor.classList.contains("is-walking") && now >= st.next) { st.phase = (st.phase + 1) % 4; st.next = now + (animReduced ? 140 : 72); }
          } else if (st.until) {
            st.until = 0;
            if (st.phase % 2 === 1) st.phase = (st.phase + 1) % 4;
            h.els.actor.classList.remove("is-walking", "is-sliding");
            if (!animReduced) {
              h.els.actor.classList.remove("is-landing"); void h.els.actor.offsetWidth; h.els.actor.classList.add("is-landing");
              st.land = now + 160;
            }
          }
          if (st.land && now > st.land) { st.land = 0; h.els.actor.classList.remove("is-landing"); }
          // 4 aşamalı döngü: 0 temel · 1 sol adım · 2 temel(ara) · 3 sağ adım
          var frame = !st.until || !h.els.actor.classList.contains("is-walking") ? 0 : [0, 1, 2, 3][st.phase];
          animSyncFrames(rig, frame);
        }
      }
      window.requestAnimationFrame(animTick);
