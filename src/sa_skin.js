      // ===== Karakter Atölyesi: iki karakteri piksel piksel özelleştirme =====
      var SKIN_W = 26, SKIN_H = 36, SKIN_KEY = SAVE_KEY + ".skins";
      var SKIN_VIEWS = ["front", "back", "side"];
      var SKIN_SUFFIX = { front: "", back: "-back", side: "-side" };
      var SKIN_CHARS = ["bulut", "gunes"];
      var SKIN_PALETTE = [
        "#0b3d91", "#1f6fe0", "#2bb6ff", "#7fd8ff", "#7a3cff", "#c08bff", "#ff5f9e", "#ffb3d1",
        "#d8263a", "#ff8a2a", "#ffd34d", "#f3d9a0", "#6b3f22", "#3a2414", "#141018", "#6c7088",
        "#ffffff", "#ffe0c8", "#f5c7a1", "#e0a878", "#b97850", "#7a4a2c", "#2f9e5b", "#8fe08a",
        "#52776d", "#3b5a8c", "#263938", "#c0c6e0"
      ];
      var skinOriginal = {};
      var skinOrigGrid = {};
      var skinSaved = {};
      try { skinSaved = JSON.parse(window.localStorage.getItem(SKIN_KEY)) || {}; } catch (error) { skinSaved = {}; }
      if (!skinSaved || typeof skinSaved !== "object") skinSaved = {};
      SKIN_CHARS.forEach(function (ch) {
        SKIN_VIEWS.forEach(function (v) {
          var el = document.getElementById("pixel-avatar-" + ch + SKIN_SUFFIX[v]);
          if (el) skinOriginal[ch + v] = el.innerHTML;
        });
      });
      function skinEncode(grid) {
        var pal = [], map = {};
        var d = grid.map(function (c) {
          if (!c) return -1;
          if (!(c in map)) { map[c] = pal.length; pal.push(c); }
          return map[c];
        });
        return { p: pal, d: d };
      }
      function skinDecode(e) {
        if (!e || !Array.isArray(e.p) || !Array.isArray(e.d) || e.d.length !== SKIN_W * SKIN_H) return null;
        return e.d.map(function (i) { return i >= 0 && typeof e.p[i] === "string" && /^#[0-9a-f]{6}$/i.test(e.p[i]) ? e.p[i] : null; });
      }
      function skinGridSvg(grid) {
        var byColor = {};
        for (var y = 0; y < SKIN_H; y += 1) {
          var x = 0;
          while (x < SKIN_W) {
            var c = grid[y * SKIN_W + x];
            if (!c) { x += 1; continue; }
            var x2 = x;
            while (x2 + 1 < SKIN_W && grid[y * SKIN_W + x2 + 1] === c) x2 += 1;
            var w = (x2 - x + 1) * 2;
            byColor[c] = (byColor[c] || "") + "M" + (x * 2) + " " + (y * 2) + "h" + w + "v2h-" + w + "z";
            x = x2 + 1;
          }
        }
        return Object.keys(byColor).map(function (c) { return '<path d="' + byColor[c] + '" fill="' + c + '" shape-rendering="crispEdges"/>'; }).join("");
      }
      function applySkin(ch, v) {
        var el = document.getElementById("pixel-avatar-" + ch + SKIN_SUFFIX[v]);
        if (!el) return;
        var gen = skinGenViews && skinGenViews[ch] && skinGenViews[ch][v] ? skinGenFor(ch) : null;
        var grid = gen ? gen[v].slice() : (skinSaved[ch] && skinDecode(skinSaved[ch][v]));
        el.innerHTML = grid ? skinGridSvg(grid) + skinBlink(ch, v, grid) : skinOriginal[ch + v];
      }
      function applyAllSkins() {
        SKIN_CHARS.forEach(function (ch) { SKIN_VIEWS.forEach(function (v) { applySkin(ch, v); }); });
        try { if (typeof STIL_PX === "object") STIL_PX = {}; if (typeof STIL_CACHE === "object") STIL_CACHE = {}; } catch (e) {}
      }
      applyAllSkins();

      // Orijinal çizimi 26×36 piksel ızgaraya çevirir (her hücre 2×2 nokta, çoğunluk rengi)
      function skinRasterize(ch, v, done) {
        if (skinOrigGrid[ch + v]) { done(skinOrigGrid[ch + v]); return; }
        var svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 52 72" width="52" height="72" shape-rendering="crispEdges">' + (skinOriginal[ch + v] || "") + "</svg>";
        var img = new Image();
        img.onload = function () {
          var cv = document.createElement("canvas");
          cv.width = 52; cv.height = 72;
          var cx = cv.getContext("2d");
          cx.drawImage(img, 0, 0, 52, 72);
          var data = cx.getImageData(0, 0, 52, 72).data;
          var grid = [];
          for (var y = 0; y < SKIN_H; y += 1) {
            for (var x = 0; x < SKIN_W; x += 1) {
              var counts = {}, solid = 0, best = null, bestN = 0;
              for (var dy = 0; dy < 2; dy += 1) for (var dx = 0; dx < 2; dx += 1) {
                var i = ((y * 2 + dy) * 52 + (x * 2 + dx)) * 4;
                if (data[i + 3] < 128) continue;
                solid += 1;
                var hex = "#" + [data[i], data[i + 1], data[i + 2]].map(function (n) { return ("0" + n.toString(16)).slice(-2); }).join("");
                counts[hex] = (counts[hex] || 0) + 1;
                if (counts[hex] > bestN) { bestN = counts[hex]; best = hex; }
              }
              grid.push(solid >= 2 ? best : null);
            }
          }
          skinOrigGrid[ch + v] = grid;
          done(grid);
        };
        img.onerror = function () { var g0 = []; for (var i = 0; i < SKIN_W * SKIN_H; i += 1) g0.push(null); skinOrigGrid[ch + v] = g0; done(g0); };
        img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
      }

      // Hazır karakter tarifleri (her karakter için son seçilen tarif)
      var SKIN_R_KEY = SKIN_KEY + ".r";
      var skinRecipes = {};
      try { skinRecipes = JSON.parse(window.localStorage.getItem(SKIN_R_KEY)) || {}; } catch (error) { skinRecipes = {}; }
      // Hazır karakterden hiç değiştirilmeden alınan görünümler: üretici geliştikçe otomatik yeni hâline geçer
      var SKIN_G_KEY = SKIN_KEY + ".g";
      var skinGenViews = {};
      try { skinGenViews = JSON.parse(window.localStorage.getItem(SKIN_G_KEY)) || {}; } catch (error) { skinGenViews = {}; }
      if (!skinGenViews || typeof skinGenViews !== "object") skinGenViews = {};
      if (!skinRecipes || typeof skinRecipes !== "object") skinRecipes = {};
      var skinGenCache = {};
      function skinGenFor(ch) {
        var rc = skinRecipes && skinRecipes[ch];
        if (!rc || typeof genChar !== "function") return null;
        var k = JSON.stringify(rc);
        if (!skinGenCache[ch] || skinGenCache[ch].k !== k) { try { skinGenCache[ch] = { k: k, g: genChar(rc) }; } catch (error) { return null; } }
        return skinGenCache[ch].g;
      }
      // Göz kırpma: hazır karakterin gözleri yerindeyse ara sıra kısa bir kırpma katmanı gösterilir
      function skinBlink(ch, v, grid) {
        if (v === "back" || !grid) return "";
        var gen = skinGenFor(ch);
        if (!gen) return "";
        var fresh = gen[v], rc = skinRecipes[ch], sk = GEN_SKINS[rc.skin] || GEN_SKINS[1], lash = hexMix(sk, "#2a1420", .6);
        var ec = GEN_EYES[rc.eye] || GEN_EYES[0], eyeSet = [ec, "#ffffff", hexMix(ec, "#000000", .45)];
        var eyes = v === "side" ? [[16]] : [[9, 10], [15, 16]], d1 = "", d2 = "";
        eyes.forEach(function (xs) {
          var ok = xs.every(function (x) { return [10, 11].every(function (y) { var i = y * SKIN_W + x; return fresh[i] && grid[i] === fresh[i] && eyeSet.indexOf(fresh[i]) >= 0; }); });
          if (!ok) return;
          xs.forEach(function (x) { d1 += "M" + (x * 2) + " 20h2v2h-2z"; d2 += "M" + (x * 2) + " 22h2v2h-2z"; });
        });
        if (!d1) return "";
        var dur = ch === "gunes" ? "5.3s" : "4.4s";
        return '<g class="skin-blink" opacity="0"><animate attributeName="opacity" values="0;1;0" keyTimes="0;0.955;0.985" dur="' + dur + '" repeatCount="indefinite" calcMode="discrete"/><path d="' + d1 + '" fill="' + sk + '" shape-rendering="crispEdges"/><path d="' + d2 + '" fill="' + lash + '" shape-rendering="crispEdges"/></g>';
      }
      applyAllSkins();
      var GEN_COLORS = ["#d8263a", "#ff8a2a", "#ffd34d", "#2f9e5b", "#7fd8c8", "#1f6fe0", "#26305e", "#7a3cff", "#ff5f9e", "#ffffff", "#52776d", "#18161e"];
      var presetThumbs = null;
      function skinRecipe() {
        var r = skinEd.recipes[skinEd.ch];
        return r ? JSON.parse(JSON.stringify(r)) : JSON.parse(JSON.stringify(GEN_DEFAULT[skinEd.ch]));
      }
      function applyRecipe(rec, quiet) {
        if (!skinEd.ready) return;
        skinPushUndo();
        var gen = genChar(rec);
        SKIN_VIEWS.forEach(function (v) { skinEd.work[skinEd.ch + v] = gen[v].slice(); });
        skinEd.recipes[skinEd.ch] = rec;
        if (typeof STIL_AT === "object") STIL_AT.openAt = performance.now();
        skinChanged();
        renderReady();
        if (!quiet) { sound(660, .06, "triangle"); haptic(8); }
      }
      function setRecipe(key, val) { var r = skinRecipe(); r[key] = val; if (key === "outfit" && (val === "dress" || val === "gown")) r.sex = r.sex || "f"; applyRecipe(r); }
      function readyChips(title, items, cur, onPick, cls) {
        var wrap = document.createElement("div");
        wrap.className = "ready-group";
        var h = document.createElement("small"); h.className = "skin-label"; h.textContent = title; wrap.appendChild(h);
        var row = document.createElement("div"); row.className = "ready-row " + (cls || "");
        items.forEach(function (it) {
          var b = document.createElement("button");
          b.type = "button";
          b.className = it.color ? "skin-sw ready-sw" : "ready-chip";
          if (it.color) { b.style.background = it.color; b.setAttribute("aria-label", title + " " + (it.t || it.color)); }
          else b.innerHTML = "<span>" + it.t + "</span>";
          var on = String(it.v) === String(cur);
          b.setAttribute("aria-pressed", String(on));
          if (on && it.color) b.classList.add("is-on");
          b.addEventListener("click", function () { onPick(it.v); });
          row.appendChild(b);
        });
        wrap.appendChild(row);
        return wrap;
      }
      function renderReady() {
        var box = $("skinReady");
        if (!box) return;
        // Atölye kapalıyken çizme (L15): açılışta 15 karakter önizlemesi ~100 ms (yavaş telefonda ~200 ms) sürüyordu.
        // Atölye açılınca openSkinEditor → skinSetMode zaten yeniden çizer.
        if ($("ovSkin") && $("ovSkin").hidden) return;
        box.replaceChildren();
        var r = skinEd.recipes[skinEd.ch];
        var cur = r || GEN_DEFAULT[skinEd.ch];
        // Hazır karakterler: konu ve kız/erkek filtresiyle
        if (!presetThumbs) presetThumbs = GEN_PRESETS.map(function (p) { return skinGridSvg(genChar(p.r).front); });
        var g1 = document.createElement("div"); g1.className = "ready-group";
        var h1 = document.createElement("small"); h1.className = "skin-label"; h1.textContent = "Hazır karakterler (dokun, " + NM(skinEd.ch) + " bu hâle gelsin)"; g1.appendChild(h1);
        var cats = document.createElement("div"); cats.className = "ready-cats";
        GEN_CATS.forEach(function (c) {
          var b = document.createElement("button"); b.type = "button"; b.className = "ready-cat"; b.textContent = c.t;
          b.setAttribute("aria-pressed", String(skinEd.cat === c.id));
          b.addEventListener("click", function () { skinEd.cat = c.id; renderReady(); });
          cats.appendChild(b);
        });
        g1.appendChild(cats);
        var sexes = document.createElement("div"); sexes.className = "ready-cats ready-sex";
        [{ id: "all", t: "Hepsi" }, { id: "f", t: "Kız" }, { id: "m", t: "Erkek" }].forEach(function (c) {
          var b = document.createElement("button"); b.type = "button"; b.className = "ready-cat"; b.textContent = c.t;
          b.setAttribute("aria-pressed", String(skinEd.sexF === c.id));
          b.addEventListener("click", function () { skinEd.sexF = c.id; renderReady(); });
          sexes.appendChild(b);
        });
        g1.appendChild(sexes);
        var grid = document.createElement("div"); grid.className = "ready-presets";
        var shown = 0;
        var styled = typeof stilPresetThumbs === "function" ? stilPresetThumbs(GEN_PRESETS.map(function (p) { return p.r; })) : null;
        grid.classList.toggle("is-styled", Boolean(styled));
        GEN_PRESETS.forEach(function (p, i) {
          if (skinEd.cat !== "all" && p.c !== skinEd.cat) return;
          if (skinEd.sexF !== "all" && p.r.sex !== skinEd.sexF) return;
          shown += 1;
          var b = document.createElement("button");
          b.type = "button"; b.className = "ready-preset";
          var same = r && JSON.stringify(r) === JSON.stringify(p.r);
          b.setAttribute("aria-pressed", String(Boolean(same)));
          var art = styled && styled[i] ? '<image href="' + styled[i] + '" x="0" y="0" width="52" height="72" preserveAspectRatio="xMidYMax meet" style="image-rendering:auto"/>' : presetThumbs[i];
          b.innerHTML = '<svg viewBox="0 0 52 72" aria-hidden="true">' + art + "</svg><span>" + p.t + "</span>";
          b.addEventListener("click", function () { applyRecipe(JSON.parse(JSON.stringify(p.r))); });
          grid.appendChild(b);
        });
        if (!shown) { var none = document.createElement("p"); none.className = "skin-tip"; none.textContent = "Bu filtrede karakter yok."; grid.appendChild(none); }
        g1.appendChild(grid);
        box.appendChild(g1);
        var dice = document.createElement("button");
        dice.type = "button"; dice.className = "btn ready-dice";
        dice.innerHTML = '<svg class="ui-ic" aria-hidden="true"><use href="#ui-sparkles"></use></svg><span>Rastgele karakter</span>';
        dice.addEventListener("click", function () {
          var pick = function (a) { return a[Math.floor(Math.random() * a.length)]; };
          var sex = Math.random() < .5 ? "f" : "m";
          if (skinEd.sexF === "f" || skinEd.sexF === "m") sex = skinEd.sexF;
          var hairs = sex === "f" ? ["long", "bob", "pony", "buns", "braids", "curly", "wavy", "twintails", "sidepony", "pixie", "afro"] : ["short", "spiky", "buzz", "mohawk", "curly", "sidepart", "undercut", "manbun", "afro"];
          var outs = GEN_OUTFITS.map(function (o) { return o.id; }).filter(function (o) { return sex === "f" || (o !== "dress" && o !== "gown" && o !== "tutu"); });
          applyRecipe({ sex: sex, skin: Math.floor(Math.random() * GEN_SKINS.length), hair: pick(hairs), hairC: pick(GEN_HAIRC), eye: Math.floor(Math.random() * GEN_EYES.length), outfit: pick(outs), colA: pick(GEN_COLORS), colB: pick(GEN_COLORS), acc: Math.random() < .45 ? "none" : pick(GEN_ACCS).id });
        });
        box.appendChild(dice);
        box.appendChild(readyChips("Kıyafet", GEN_OUTFITS.map(function (o) { return { v: o.id, t: o.t }; }), cur.outfit, function (v) { setRecipe("outfit", v); }, "wrap"));
        box.appendChild(readyChips("Kıyafet ana rengi", GEN_COLORS.map(function (c) { return { v: c, color: c }; }), cur.colA, function (v) { setRecipe("colA", v); }));
        box.appendChild(readyChips("İkinci renk (pantolon, etek, detay)", GEN_COLORS.map(function (c) { return { v: c, color: c }; }), cur.colB, function (v) { setRecipe("colB", v); }));
        box.appendChild(readyChips("Saç modeli", GEN_HAIRS.map(function (h) { return { v: h.id, t: h.t }; }), cur.hair, function (v) { setRecipe("hair", v); }, "wrap"));
        box.appendChild(readyChips("Saç rengi", GEN_HAIRC.map(function (c) { return { v: c, color: c }; }), cur.hairC, function (v) { setRecipe("hairC", v); }));
        box.appendChild(readyChips("Ten rengi", GEN_SKINS.map(function (c, i) { return { v: i, color: c }; }), cur.skin, function (v) { setRecipe("skin", Number(v)); }));
        box.appendChild(readyChips("Göz rengi", GEN_EYES.map(function (c, i) { return { v: i, color: c }; }), cur.eye, function (v) { setRecipe("eye", Number(v)); }));
        box.appendChild(readyChips("Aksesuar", GEN_ACCS.map(function (a) { return { v: a.id, t: a.t }; }), cur.acc, function (v) { setRecipe("acc", v); }, "wrap"));
        box.appendChild(readyChips("Yüz", [{ v: "f", t: "Kirpikli" }, { v: "m", t: "Sade" }], cur.sex, function (v) { setRecipe("sex", v); }, "wrap"));
        if (!r) {
          var note = document.createElement("p"); note.className = "skin-tip";
          note.textContent = "Şu an " + NM(skinEd.ch) + " özgün çizimiyle. Bir seçenek seçince hazır karaktere geçer; Çiz sekmesinden rötuş yapabilirsin.";
          box.appendChild(note);
        }
      }
      function skinSetMode(m) {
        skinEd.mode = m === "draw" ? "draw" : "ready";
        $("ovSkin").classList.toggle("mode-ready", skinEd.mode === "ready");
        $("ovSkin").classList.toggle("mode-draw", skinEd.mode === "draw");
        Array.prototype.forEach.call(document.querySelectorAll("#ovSkin [data-smode]"), function (b) { b.setAttribute("aria-pressed", String(b.dataset.smode === skinEd.mode)); });
        if (typeof STIL_AT === "object") STIL_AT.gk = "";
        if (skinEd.mode === "ready") renderReady();
        else skinPreview();
        window.setTimeout(skinResize, 10);
      }
      Array.prototype.forEach.call(document.querySelectorAll("#ovSkin [data-smode]"), function (b) { b.addEventListener("click", function () { skinSetMode(b.dataset.smode); }); });

      var skinEd = { mode: "ready", recipes: {}, cat: "all", sexF: "all", ch: "bulut", view: "front", tool: "pen", color: "#2bb6ff", mirror: false, size: 1, work: {}, undo: [], redo: [], drawing: false, last: null, ready: false, dirty: false };
      var skinCanvas = $("skinCanvas");
      var skinCtx = skinCanvas.getContext("2d");
      var skinCell = 10;

      function skinGrid() { return skinEd.work[skinEd.ch + skinEd.view]; }
      function openSkinEditor() {
        skinEd.ready = false;
        skinEd.work = {};
        skinEd.undo = []; skinEd.redo = [];
        skinEd.dirty = false;
        skinEd.ch = store.skin === "gunes" ? "gunes" : "bulut";
        skinEd.recipes = JSON.parse(JSON.stringify(skinRecipes || {}));
        try { var l0 = hdLook(); skinEd.origLook = { mode: l0.mode, char: l0.char }; } catch (error) { skinEd.origLook = null; }
        try { syncNames(); } catch (error) {}
        var pending = SKIN_CHARS.length * SKIN_VIEWS.length;
        SKIN_CHARS.forEach(function (ch) {
          SKIN_VIEWS.forEach(function (v) {
            skinRasterize(ch, v, function (orig) {
              var gen = skinGenViews[ch] && skinGenViews[ch][v] ? skinGenFor(ch) : null;
              var saved = gen ? gen[v].slice() : (skinSaved[ch] && skinDecode(skinSaved[ch][v]));
              skinEd.work[ch + v] = (saved || orig).slice();
              pending -= 1;
              if (!pending) { skinEd.ready = true; skinRenderAll(); skinSetMode(skinEd.mode); skinSyncAuto(); }
            });
          });
        });
        openOverlay("ovSkin");
        window.setTimeout(skinResize, 20);
      }
      function skinResize() {
        if ($("ovSkin").hidden) return;
        var wrap = skinCanvas.parentNode;
        var maxW = Math.max(160, wrap.clientWidth - 16);
        var body = $("ovSkin").querySelector(".skin-body");
        var topBox = $("ovSkin").querySelector(".skin-top"), stilBox = $("skinStil"), prevBox = $("skinPreview");
        var avail = body && body.clientHeight ? body.clientHeight - 24 : window.innerHeight * .7;
        var over = (topBox ? topBox.offsetHeight : 54) + (stilBox ? stilBox.offsetHeight : 120) + (prevBox ? prevBox.offsetHeight : 78) + 96;
        var fitH = window.innerWidth > 720 && skinEd.mode === "draw" ? Math.max(210, avail - over) : window.innerHeight * (window.innerWidth <= 720 ? (skinEd.mode === "ready" ? .22 : .4) : .56);
        var maxH = Math.max(skinEd.mode === "ready" ? 160 : 210, Math.min(fitH, 520));
        skinCell = Math.max(6, Math.floor(Math.min(maxW / SKIN_W, maxH / SKIN_H)));
        var dpr = Math.min(3, window.devicePixelRatio || 1);
        skinCanvas.style.width = (skinCell * SKIN_W) + "px";
        skinCanvas.style.height = (skinCell * SKIN_H) + "px";
        skinCanvas.width = Math.round(skinCell * SKIN_W * dpr);
        skinCanvas.height = Math.round(skinCell * SKIN_H * dpr);
        skinCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
        skinDraw();
      }
      function skinDraw() {
        var grid = skinGrid();
        var c = skinCtx, s = skinCell;
        c.clearRect(0, 0, SKIN_W * s, SKIN_H * s);
        for (var y = 0; y < SKIN_H; y += 1) {
          for (var x = 0; x < SKIN_W; x += 1) {
            var col = grid ? grid[y * SKIN_W + x] : null;
            c.fillStyle = col || ((x + y) % 2 ? "#1e2436" : "#161b29");
            c.fillRect(x * s, y * s, s, s);
          }
        }
        c.strokeStyle = "rgba(255,255,255,.07)";
        c.lineWidth = 1;
        c.beginPath();
        for (var gx = 1; gx < SKIN_W; gx += 1) { c.moveTo(gx * s + .5, 0); c.lineTo(gx * s + .5, SKIN_H * s); }
        for (var gy = 1; gy < SKIN_H; gy += 1) { c.moveTo(0, gy * s + .5); c.lineTo(SKIN_W * s, gy * s + .5); }
        c.stroke();
        if (skinEd.mirror) {
          c.strokeStyle = "rgba(255,95,158,.8)";
          c.setLineDash([4, 4]);
          c.beginPath(); c.moveTo(SKIN_W * s / 2, 0); c.lineTo(SKIN_W * s / 2, SKIN_H * s); c.stroke();
          c.setLineDash([]);
        }
      }
      var skinPreviewQueued = false;
      function skinPreview() {
        if (skinPreviewQueued) return;
        skinPreviewQueued = true;
        window.requestAnimationFrame(function () {
          skinPreviewQueued = false;
          var box = $("skinPreview");
          box.replaceChildren();
          SKIN_VIEWS.forEach(function (v) {
            var grid = skinEd.work[skinEd.ch + v];
            if (!grid) return;
            var fig = document.createElement("button");
            fig.type = "button";
            fig.className = "skin-prev" + (v === skinEd.view ? " is-on" : "");
            fig.innerHTML = '<svg viewBox="0 0 52 72" aria-hidden="true">' + skinGridSvg(grid) + "</svg><small>" + { front: "Ön", back: "Arka", side: "Yan" }[v] + "</small>";
            fig.setAttribute("aria-label", { front: "Ön", back: "Arka", side: "Yan" }[v] + " görünümünü düzenle");
            fig.addEventListener("click", function () { skinSetView(v); });
            box.appendChild(fig);
          });
          skinRenderUsed();
        });
      }
      function skinRenderUsed() {
        var used = {};
        SKIN_VIEWS.forEach(function (v) { (skinEd.work[skinEd.ch + v] || []).forEach(function (c) { if (c) used[c] = (used[c] || 0) + 1; }); });
        var list = Object.keys(used).sort(function (a, b) { return used[b] - used[a]; }).slice(0, 24);
        skinSwatches($("skinUsed"), list);
      }
      function skinSwatches(box, colors) {
        box.replaceChildren();
        colors.forEach(function (col) {
          var b = document.createElement("button");
          b.type = "button";
          b.className = "skin-sw" + (col.toLowerCase() === skinEd.color.toLowerCase() ? " is-on" : "");
          b.style.background = col;
          b.setAttribute("aria-label", "Renk: " + colorName(col));
          b.addEventListener("click", function () { skinSetColor(col); if (skinEd.tool === "eraser" || skinEd.tool === "picker") skinSetTool("pen"); });
          box.appendChild(b);
        });
      }
      function skinSetColor(col) {
        skinEd.color = col;
        $("skinColorInput").value = col;
        $("skinCur").style.background = col;
        skinSwatches($("skinPalette"), SKIN_PALETTE);
        skinRenderUsed();
      }
      function skinSetTool(tool) {
        skinEd.tool = tool;
        Array.prototype.forEach.call(document.querySelectorAll("#ovSkin [data-tool]"), function (b) { b.setAttribute("aria-pressed", String(b.dataset.tool === tool)); });
        skinCanvas.dataset.tool = tool;
      }
      function skinSetView(v) {
        skinEd.view = v;
        Array.prototype.forEach.call(document.querySelectorAll("#ovSkin [data-view]"), function (b) { b.setAttribute("aria-pressed", String(b.dataset.view === v)); });
        skinDraw();
        skinPreview();
      }
      function skinSetChar(ch) {
        skinEd.ch = ch;
        if (skinEd.mode === "ready" && skinEd.ready) window.setTimeout(renderReady, 0);
        Array.prototype.forEach.call(document.querySelectorAll("#ovSkin [data-ch]"), function (b) { b.setAttribute("aria-pressed", String(b.dataset.ch === ch)); });
        skinDraw();
        skinPreview();
      }
      function skinRenderAll() {
        skinSetChar(skinEd.ch);
        skinSetView(skinEd.view);
        skinSetTool(skinEd.tool);
        skinSetColor(skinEd.color);
        $("skinMirror").setAttribute("aria-pressed", String(skinEd.mirror));
        $("skinSize").textContent = skinEd.size === 1 ? "Fırça 1" : "Fırça 2";
        skinSyncUndo();
        skinResize();
      }
      function skinSnapshot() {
        var snap = { ch: skinEd.ch, recipe: skinEd.recipes[skinEd.ch] ? JSON.parse(JSON.stringify(skinEd.recipes[skinEd.ch])) : null, grids: {} };
        SKIN_VIEWS.forEach(function (v) { snap.grids[v] = skinEd.work[skinEd.ch + v].slice(); });
        return snap;
      }
      function skinRestore(snap) {
        SKIN_VIEWS.forEach(function (v) { skinEd.work[snap.ch + v] = snap.grids[v].slice(); });
        if (snap.recipe) skinEd.recipes[snap.ch] = JSON.parse(JSON.stringify(snap.recipe));
        else delete skinEd.recipes[snap.ch];
        if (typeof STIL_AT === "object") STIL_AT.gk = "";
        if (skinEd.ch !== snap.ch) skinSetChar(snap.ch);
        if (skinEd.mode === "ready") renderReady();
      }
      function skinPushUndo() {
        skinEd.undo.push(skinSnapshot());
        if (skinEd.undo.length > 60) skinEd.undo.shift();
        skinEd.redo = [];
        skinEd.dirty = true;
        skinSyncUndo();
      }
      function skinSyncUndo() {
        $("skinUndo").disabled = !skinEd.undo.length;
        $("skinRedo").disabled = !skinEd.redo.length;
      }
      function skinChanged() { skinDraw(); skinPreview(); }
      // ---- Otomatik açılar: ön çizimden arka ve yan görünüm üretilir ----
      var SKIN_AUTO_KEY = SKIN_KEY + ".auto";
      skinEd.auto = (function () { try { return window.localStorage.getItem(SKIN_AUTO_KEY) !== "0"; } catch (error) { return true; } })();
      function skinHexRgb(h) { var n = parseInt(h.slice(1), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; }
      function skinIsSkin(h) { var c = skinHexRgb(h); return c[0] > 120 && c[0] >= c[1] && c[1] >= c[2] - 10 && c[0] - c[2] > 25 && c[0] - c[2] < 150; }
      function skinDerive(front) {
        var W = SKIN_W, H = SKIN_H, at = function (g, x, y) { return x >= 0 && y >= 0 && x < W && y < H ? g[y * W + x] : null; };
        // saç rengi: üst sıralardaki en sık renk; ten: baş bölgesindeki en sık ten tonu
        var hairCount = {}, skinCount = {}, top = H, bottom = 0;
        for (var y = 0; y < H; y += 1) for (var x = 0; x < W; x += 1) { if (front[y * W + x]) { top = Math.min(top, y); bottom = Math.max(bottom, y); } }
        if (top >= H) return { back: front.slice(), side: front.slice() };
        for (var y1 = top; y1 < top + 5; y1 += 1) for (var x1 = 0; x1 < W; x1 += 1) { var c1 = at(front, x1, y1); if (c1 && !skinIsSkin(c1)) hairCount[c1] = (hairCount[c1] || 0) + 1; }
        var headTo = Math.min(bottom, top + Math.round((bottom - top) * .42));
        for (var y2 = top; y2 <= headTo; y2 += 1) for (var x2 = 0; x2 < W; x2 += 1) { var c2 = at(front, x2, y2); if (c2 && skinIsSkin(c2)) skinCount[c2] = (skinCount[c2] || 0) + 1; }
        var best = function (o) { return Object.keys(o).sort(function (a, b) { return o[b] - o[a]; })[0] || null; };
        var hair = best(hairCount) || "#2a1c14", skinC = best(skinCount);
        // baş altı: ten renginin görüldüğü son satır (boyun hariç tutmak için baş bölgesinde ara)
        var headBottom = top;
        for (var y3 = top; y3 <= headTo; y3 += 1) for (var x3 = 0; x3 < W; x3 += 1) { var c3 = at(front, x3, y3); if (c3 && skinC && c3 === skinC) headBottom = y3; }
        // ---- arka: baştaki yüz ayrıntıları saçla örtülür
        var back = front.slice();
        for (var y4 = top; y4 <= headBottom; y4 += 1) {
          var xs = [];
          for (var x4 = 0; x4 < W; x4 += 1) if (at(front, x4, y4)) xs.push(x4);
          if (!xs.length) continue;
          var l = xs[0], r = xs[xs.length - 1];
          for (var x5 = l + 1; x5 < r; x5 += 1) { var c5 = at(front, x5, y4); if (c5 && c5 !== hair) back[y4 * W + x5] = hair; }
        }
        // ---- yan: gövde yatayda daraltılır, başın arka yarısı saç olur (tek göz kalır)
        var minX = W, maxX = 0;
        for (var i = 0; i < front.length; i += 1) if (front[i]) { minX = Math.min(minX, i % W); maxX = Math.max(maxX, i % W); }
        var cx = (minX + maxX) / 2, k = .64, side = [];
        for (var y6 = 0; y6 < H; y6 += 1) for (var x6 = 0; x6 < W; x6 += 1) {
          var sx = Math.round(cx + (x6 - cx) / k);
          side.push(at(front, sx, y6));
        }
        for (var y7 = top; y7 <= headBottom; y7 += 1) {
          var xs2 = [];
          for (var x7 = 0; x7 < W; x7 += 1) if (side[y7 * W + x7]) xs2.push(x7);
          if (!xs2.length) continue;
          var l2 = xs2[0], r2 = xs2[xs2.length - 1], mid = Math.floor((l2 + r2) / 2);
          for (var x8 = l2 + 1; x8 <= mid; x8 += 1) { var c8 = side[y7 * W + x8]; if (c8 && c8 !== hair) side[y7 * W + x8] = hair; }
        }
        return { back: back, side: side };
      }
      function skinAutoDerive() {
        if (!skinEd.auto || !skinEd.ready) return;
        var f = skinEd.work[skinEd.ch + "front"];
        if (!f) return;
        // Hazır karakterden geliyorsa: onun özenli arka/yan çizimini koru, yalnız boyundan aşağı yapılan değişiklikleri arkaya taşı
        var rec = skinEd.recipes && skinEd.recipes[skinEd.ch];
        if (rec && typeof genChar === "function") {
          var gen = genChar(rec), headEdit = false, back = gen.back.slice();
          for (var i = 0; i < f.length; i += 1) {
            if (f[i] === gen.front[i]) continue;
            if (Math.floor(i / SKIN_W) < 17) { headEdit = true; break; }
            back[i] = f[i];
          }
          if (!headEdit) { skinEd.work[skinEd.ch + "back"] = back; skinEd.work[skinEd.ch + "side"] = gen.side.slice(); return; }
        }
        var d = skinDerive(f);
        skinEd.work[skinEd.ch + "back"] = d.back;
        skinEd.work[skinEd.ch + "side"] = d.side;
      }
      function skinPainted() { skinAutoDerive(); skinChanged(); }
      function skinSyncAuto() {
        var box = $("skinAuto");
        if (box) box.checked = skinEd.auto;
        $("ovSkin").classList.toggle("is-auto", skinEd.auto);
        if (skinEd.auto && skinEd.view !== "front") skinSetView("front");
      }
      function skinCellAt(e) {
        var r = skinCanvas.getBoundingClientRect();
        var x = Math.floor((e.clientX - r.left) / (r.width / SKIN_W));
        var y = Math.floor((e.clientY - r.top) / (r.height / SKIN_H));
        if (x < 0 || y < 0 || x >= SKIN_W || y >= SKIN_H) return null;
        return { x: x, y: y };
      }
      function skinPaint(p, col) {
        var grid = skinGrid();
        for (var dy = 0; dy < skinEd.size; dy += 1) {
          for (var dx = 0; dx < skinEd.size; dx += 1) {
            var x = p.x + dx, y = p.y + dy;
            if (x >= SKIN_W || y >= SKIN_H) continue;
            grid[y * SKIN_W + x] = col;
            if (skinEd.mirror) grid[y * SKIN_W + (SKIN_W - 1 - x)] = col;
          }
        }
      }
      function skinFill(p, col) {
        var grid = skinGrid();
        var target = grid[p.y * SKIN_W + p.x];
        if (target === col) return;
        var stack = [p], seen = {};
        while (stack.length) {
          var q = stack.pop();
          if (q.x < 0 || q.y < 0 || q.x >= SKIN_W || q.y >= SKIN_H) continue;
          var i = q.y * SKIN_W + q.x;
          if (seen[i] || grid[i] !== target) continue;
          seen[i] = true;
          grid[i] = col;
          stack.push({ x: q.x + 1, y: q.y }, { x: q.x - 1, y: q.y }, { x: q.x, y: q.y + 1 }, { x: q.x, y: q.y - 1 });
        }
      }
      function skinReplace(p) {
        var target = skinGrid()[p.y * SKIN_W + p.x];
        if (!target || target === skinEd.color) return 0;
        var views = $("skinAllViews").checked ? SKIN_VIEWS : [skinEd.view];
        var n = 0;
        views.forEach(function (v) {
          var grid = skinEd.work[skinEd.ch + v];
          for (var i = 0; i < grid.length; i += 1) if (grid[i] === target) { grid[i] = skinEd.color; n += 1; }
        });
        return n;
      }
      function skinLine(a, b, fn) {
        var dx = Math.abs(b.x - a.x), dy = -Math.abs(b.y - a.y), sx = a.x < b.x ? 1 : -1, sy = a.y < b.y ? 1 : -1, err = dx + dy;
        var x = a.x, y = a.y;
        for (var guard = 0; guard < 200; guard += 1) {
          fn({ x: x, y: y });
          if (x === b.x && y === b.y) break;
          var e2 = 2 * err;
          if (e2 >= dy) { err += dy; x += sx; }
          if (e2 <= dx) { err += dx; y += sy; }
        }
      }
      skinCanvas.addEventListener("pointerdown", function (e) {
        if (!skinEd.ready) return;
        var p = skinCellAt(e);
        if (!p) return;
        e.preventDefault();
        var t = skinEd.tool;
        if (t === "picker") {
          var picked = skinGrid()[p.y * SKIN_W + p.x];
          if (picked) { skinSetColor(picked); skinSetTool("pen"); sound(880, .05, "sine"); }
          return;
        }
        skinPushUndo();
        if (t === "fill") { skinFill(p, skinEd.color); if (skinEd.mirror) skinFill({ x: SKIN_W - 1 - p.x, y: p.y }, skinEd.color); skinPainted(); sound(520, .07, "triangle"); return; }
        if (t === "replace") { if (skinReplace(p)) { sound(660, .09, "triangle"); tone(990, .09, "triangle", .08, .07); } skinPainted(); return; }
        try { skinCanvas.setPointerCapture(e.pointerId); } catch (error) {}
        skinEd.drawing = true;
        skinEd.last = p;
        skinPaint(p, t === "eraser" ? null : skinEd.color);
        skinPainted();
      });
      skinCanvas.addEventListener("pointermove", function (e) {
        if (!skinEd.drawing) return;
        var p = skinCellAt(e);
        if (!p || (skinEd.last && p.x === skinEd.last.x && p.y === skinEd.last.y)) return;
        var col = skinEd.tool === "eraser" ? null : skinEd.color;
        skinLine(skinEd.last || p, p, function (q) { skinPaint(q, col); });
        skinEd.last = p;
        skinPainted();
      });
      ["pointerup", "pointercancel", "lostpointercapture"].forEach(function (ev) {
        skinCanvas.addEventListener(ev, function () { skinEd.drawing = false; skinEd.last = null; });
      });
      Array.prototype.forEach.call(document.querySelectorAll("#ovSkin [data-tool]"), function (b) { b.addEventListener("click", function () { skinSetTool(b.dataset.tool); }); });
      Array.prototype.forEach.call(document.querySelectorAll("#ovSkin [data-view]"), function (b) { b.addEventListener("click", function () { skinSetView(b.dataset.view); }); });
      Array.prototype.forEach.call(document.querySelectorAll("#ovSkin [data-ch]"), function (b) { b.addEventListener("click", function () { skinSetChar(b.dataset.ch); }); });
      $("skinMirror").addEventListener("click", function () { skinEd.mirror = !skinEd.mirror; $("skinMirror").setAttribute("aria-pressed", String(skinEd.mirror)); skinDraw(); });
      $("skinSize").addEventListener("click", function () { skinEd.size = skinEd.size === 1 ? 2 : 1; $("skinSize").textContent = skinEd.size === 1 ? "Fırça 1" : "Fırça 2"; });
      $("skinUndo").addEventListener("click", function () {
        if (!skinEd.undo.length) return;
        skinEd.redo.push(skinSnapshotFor(skinEd.undo[skinEd.undo.length - 1].ch));
        var snap = skinEd.undo.pop();
        skinRestore(snap); skinSyncUndo(); skinChanged();
      });
      $("skinRedo").addEventListener("click", function () {
        if (!skinEd.redo.length) return;
        skinEd.undo.push(skinSnapshotFor(skinEd.redo[skinEd.redo.length - 1].ch));
        var snap = skinEd.redo.pop();
        skinRestore(snap); skinSyncUndo(); skinChanged();
      });
      function skinSnapshotFor(ch) {
        var snap = { ch: ch, recipe: skinEd.recipes[ch] ? JSON.parse(JSON.stringify(skinEd.recipes[ch])) : null, grids: {} };
        SKIN_VIEWS.forEach(function (v) { snap.grids[v] = skinEd.work[ch + v].slice(); });
        return snap;
      }
      $("skinColorInput").addEventListener("input", function () { skinSetColor(this.value); if (skinEd.tool === "eraser" || skinEd.tool === "picker") skinSetTool("pen"); });
      $("skinResetView").addEventListener("click", function () {
        if (!skinEd.ready) return;
        skinPushUndo();
        skinEd.work[skinEd.ch + skinEd.view] = skinOrigGrid[skinEd.ch + skinEd.view].slice();
        skinPainted();
      });
      $("skinResetChar").addEventListener("click", function () {
        if (!skinEd.ready) return;
        skinPushUndo();
        SKIN_VIEWS.forEach(function (v) { skinEd.work[skinEd.ch + v] = skinOrigGrid[skinEd.ch + v].slice(); });
        delete skinEd.recipes[skinEd.ch];
        if (typeof STIL_AT === "object") STIL_AT.gk = "";
        skinChanged();
        if (skinEd.mode === "ready") renderReady();
        sound(520, .06, "triangle");
      });
      $("skinClear").addEventListener("click", function () {
        if (!skinEd.ready) return;
        skinPushUndo();
        delete skinEd.recipes[skinEd.ch];
        if (typeof STIL_AT === "object") STIL_AT.gk = "";
        var grid = skinGrid();
        for (var i = 0; i < grid.length; i += 1) grid[i] = null;
        skinPainted();
      });
      $("skinCancel").addEventListener("click", function () {
        if (skinEd.origLook) {
          try { var l = hdLook(); l.mode = skinEd.origLook.mode; l.char = skinEd.origLook.char; } catch (error) {}
        }
        closeOverlay("ovSkin");
        try { if (typeof stilAtolyeChips === "function") stilAtolyeChips(); if (typeof stilSemboller === "function") stilSemboller(); } catch (error) {}
      });
      $("skinSave").addEventListener("click", function () {
        if (!skinEd.ready) return;
        var out = {};
        SKIN_CHARS.forEach(function (ch) {
          SKIN_VIEWS.forEach(function (v) {
            var w = skinEd.work[ch + v], o = skinOrigGrid[ch + v];
            var same = w.every(function (c, i) { return c === o[i]; });
            if (!same) { out[ch] = out[ch] || {}; out[ch][v] = skinEncode(w); }
          });
        });
        skinSaved = out;
        skinRecipes = {};
        SKIN_CHARS.forEach(function (ch) { if (skinEd.recipes[ch] && out[ch]) skinRecipes[ch] = skinEd.recipes[ch]; });
        skinGenViews = {};
        SKIN_CHARS.forEach(function (ch) {
          var gen = skinGenFor(ch);
          if (!gen) return;
          SKIN_VIEWS.forEach(function (v) {
            var w = skinEd.work[ch + v];
            if (w && gen[v] && w.every(function (c, i) { return c === gen[v][i]; })) { skinGenViews[ch] = skinGenViews[ch] || {}; skinGenViews[ch][v] = true; }
          });
        });
        try { window.localStorage.setItem(SKIN_KEY, JSON.stringify(out)); window.localStorage.setItem(SKIN_R_KEY, JSON.stringify(skinRecipes)); window.localStorage.setItem(SKIN_G_KEY, JSON.stringify(skinGenViews)); } catch (error) {}
        try { saveStore(); } catch (error) {}
        window._KL_LOOK_REV = (window._KL_LOOK_REV || 0) + 1;
        applyAllSkins();
        try {
          if (typeof STIL_CACHE === "object") STIL_CACHE = {};
          if (typeof STIL_PX === "object") STIL_PX = {};
          if (typeof HD === "object" && HD && HD.bufs) HD.bufs = {};
          if (typeof stilSemboller === "function") stilSemboller();
          if (typeof sayfaInvalidateLook === "function") sayfaInvalidateLook();
        } catch (error) {}
        closeOverlay("ovSkin");
        playHug();
        haptic([20, 30, 20]);
      });
      window.addEventListener("resize", function () { if (!$("ovSkin").hidden) skinResize(); });
      $("btnSkin").addEventListener("click", openSkinEditor);
      if ($("skinGoLook")) $("skinGoLook").addEventListener("click", function () {
        closeOverlay("ovSkin");
        if (typeof hdRenderPanel === "function") hdRenderPanel();
        openOverlay("ovLook");
      });

      if ($("skinAuto")) $("skinAuto").addEventListener("change", function () {
        skinEd.auto = this.checked;
        try { window.localStorage.setItem(SKIN_AUTO_KEY, skinEd.auto ? "1" : "0"); } catch (error) {}
        if (skinEd.auto && skinEd.ready) { skinPushUndo(); skinAutoDerive(); skinChanged(); }
        skinSyncAuto();
      });
