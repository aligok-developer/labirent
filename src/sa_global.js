      // ===================== PAKET D: Global skor tablosu + bölüm editörü =====================
      var GL = { db: null, user: null, uid: null, canWrite: null, ready: false, mine: null, writing: Promise.resolve() };
      var escG = function (s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
      (function initGlobal() {
        if (!window.claude || typeof window.claude.use !== "function") { GL.ready = true; return; }
        Promise.all([window.claude.use("db").catch(function () { return null; }), window.claude.use("user").catch(function () { return null; })]).then(function (r) {
          GL.db = r[0]; GL.user = r[1];
          if (!GL.user) return null;
          return Promise.all([GL.user.id().catch(function () { return null; }), GL.user.can("data.write").catch(function () { return null; })]).then(function (x) { GL.uid = x[0]; GL.canWrite = x[1]; });
        }).catch(function () {}).then(function () { GL.ready = true; syncGlobalUi(); });
      })();
      function glOnline() { return Boolean(GL.db && GL.uid); }
      function glWritable() { return glOnline() && GL.canWrite !== false; }
      function syncGlobalUi() {
        var n = $("glNote");
        if (n) n.textContent = !GL.ready ? "Bağlanıyor…" : (!glOnline() ? "Skor tablosu oyunun paylaşılan linkinde, giriş yapmış oyuncularla çalışır." : (glWritable() ? "" : "Bu linkte yalnızca görüntüleyebilirsin; skor göndermek için oyunu sana 'Katkıda bulunan' olarak paylaşmaları gerekir."));
      }

      // ---------- Skor gönderme (her oyuncunun tek belgesi: scores/<id>) ----------
      function dayField(dateKey, mode) { return "t" + String(dateKey).replace(/-/g, "") + (mode || "easy").charAt(0); }
      function allStars() {
        var sum = 0;
        MODES.forEach(function (m) { var p = progressFor(m); Object.keys(p.stars).forEach(function (k) { sum += Number(p.stars[k]) || 0; }); });
        Object.keys(store.coop.stars).forEach(function (k) { sum += Number(store.coop.stars[k]) || 0; });
        return sum;
      }
      function submitScores(extra) {
        if (!glWritable()) return;
        var ref;
        try { ref = GL.db.doc("scores/" + GL.uid); } catch (error) { return; }
        GL.writing = GL.writing.then(function () {
          var base = GL.mine ? Promise.resolve(GL.mine) : ref.get().then(function (snap) { return snap.exists ? JSON.parse(JSON.stringify(snap.data())) : {}; });
          return base.then(function (cur) {
            var next = JSON.parse(JSON.stringify(cur || {}));
            next.nick = String(NM(store.skin === "gunes" ? "gunes" : "bulut")).slice(0, 14);
            next.stars = allStars();
            Object.keys(extra || {}).forEach(function (k) {
              if (/^t\d{8}[emh]$/.test(k)) { if (!next[k] || extra[k] < next[k]) next[k] = extra[k]; }
              else next[k] = extra[k];
            });
            // 21 günden eski günlük süreleri sil (belge küçük kalsın)
            var cutoff = Number(String(todayKey()).replace(/-/g, "")) - 21;
            Object.keys(next).forEach(function (k) { var m = /^t(\d{8})/.exec(k); if (m && Number(m[1]) < cutoff) delete next[k]; });
            if (JSON.stringify(next) === JSON.stringify(cur || {})) return null;
            next.upd = Date.now();
            return ref.set(next).then(function () { GL.mine = next; });
          });
        }).catch(function (e) { if (e && e.code === "invalid_argument") GL.canWrite = false; });
      }

      // ---------- Skor tablosu penceresi ----------
      var boardTab = "daily", boardMode = null;
      function openBoard(tab) {
        boardTab = tab || boardTab;
        boardMode = boardMode || store.mode;
        renderBoard();
        openOverlay("ovBoard");
      }
      function fmtSec(s) { s = Math.max(0, Math.round(s)); return Math.floor(s / 60) + ":" + ("0" + (s % 60)).slice(-2); }
      function renderBoard() {
        var box = $("boardList");
        Array.prototype.forEach.call(document.querySelectorAll("#ovBoard [data-btab]"), function (b) { b.setAttribute("aria-pressed", String(b.dataset.btab === boardTab)); });
        Array.prototype.forEach.call(document.querySelectorAll("#ovBoard [data-bmode]"), function (b) { b.setAttribute("aria-pressed", String(b.dataset.bmode === boardMode)); b.hidden = boardTab !== "daily"; });
        $("boardSub").textContent = boardTab === "daily" ? "Bugünün Günlük Labirenti · herkes aynı labirenti oynar · en hızlı süre" : "Tüm bölümlerde toplanan yıldızlar (tek + iki kişilik)";
        syncGlobalUi();
        if (!glOnline()) { box.innerHTML = '<p class="board-empty">Skor tablosu, oyunun paylaşılan linkinde çalışır. Şu an çevrimdışısın.</p>'; return; }
        box.innerHTML = '<p class="board-empty">⏳ Yükleniyor…</p>';
        var field = boardTab === "daily" ? dayField(todayKey(), boardMode) : "stars";
        var q;
        try {
          q = boardTab === "daily" ? GL.db.collection("scores").where(field, ">", 0).orderBy(field, "asc").limit(30) : GL.db.collection("scores").orderBy("stars", "desc").limit(30);
        } catch (error) { box.innerHTML = '<p class="board-empty">Skorlar okunamadı.</p>'; return; }
        var done = false;
        var timer = window.setTimeout(function () { if (!done) box.innerHTML = '<p class="board-empty">Skorlara şu an ulaşılamıyor. Biraz sonra tekrar dene.</p>'; }, 10000);
        q.get().then(function (snap) {
          done = true; window.clearTimeout(timer);
          var rows = snap.docs.filter(function (d) { var v = d.data()[field]; return typeof v === "number" && (boardTab !== "daily" || v > 0); });
          if (!rows.length) { box.innerHTML = '<p class="board-empty">' + (boardTab === "daily" ? "Bugün henüz kimse bitirmedi. İlk sen ol! 📅" : "Henüz yıldız yok.") + "</p>"; return; }
          var ids = rows.map(function (d) { return d.id; });
          var names = GL.user && GL.user.profiles ? GL.user.profiles(ids).catch(function () { return {}; }) : Promise.resolve({});
          names.then(function (ps) {
            box.replaceChildren();
            rows.forEach(function (d, i) {
              var data = d.data(), li = document.createElement("div");
              li.className = "board-row" + (d.id === GL.uid ? " is-me" : "") + (i < 3 ? " top" + (i + 1) : "");
              var nm = (ps && ps[d.id] && ps[d.id].name) || data.nick || "Oyuncu";
              li.innerHTML = '<span class="br-rank"></span><span class="br-name"></span><span class="br-val"></span>';
              li.querySelector(".br-rank").textContent = i < 3 ? ["🥇", "🥈", "🥉"][i] : String(i + 1);
              li.querySelector(".br-name").textContent = String(nm).slice(0, 24) + (d.id === GL.uid ? " (sen)" : "");
              li.querySelector(".br-val").textContent = boardTab === "daily" ? "⏱ " + fmtSec(data[field]) : "★ " + data.stars;
              box.appendChild(li);
            });
          });
        }).catch(function () { done = true; window.clearTimeout(timer); box.innerHTML = '<p class="board-empty">Skorlar okunamadı.</p>'; });
      }

      // ---------- Oyun sonu kancası: günlük süre ve yıldızlar gönderilir ----------
      var baseFinishGL = finishMazeLevel;
      finishMazeLevel = function (success, reason) {
        var g = mazeGame, was = Boolean(g && g.complete);
        baseFinishGL(success, reason);
        if (!g || was || !g.complete || success === false) return;
        try {
          if (g.kind === "daily") { var ex = {}; ex[dayField(g.dateKey, g.mode)] = Math.max(1, g.seconds); submitScores(ex); }
          else if (g.kind === "campaign" || g.kind === "coop") submitScores({});
        } catch (error) {}
        if (g.kind === "daily") { var rb = $("resBoard"); if (rb) rb.hidden = false; }
      };

      // ===================== Bölüm editörü =====================
      var ED_N = 15;
      var ED_TOOLS = [
        { g: "Zemin", items: [{ id: "wall", t: "Duvar" }, { id: "erase", t: "Sil" }, { id: "start", t: "Başlangıç" }, { id: "goal", t: "Kalp" }] },
        { g: "Anahtar ve kapı", items: [{ id: "key:red", t: "Kırmızı anahtar" }, { id: "gate:red", t: "Kırmızı kapı" }, { id: "key:blue", t: "Mavi anahtar" }, { id: "gate:blue", t: "Mavi kapı" }, { id: "key:yellow", t: "Sarı anahtar" }, { id: "gate:yellow", t: "Sarı kapı" }, { id: "lever", t: "Şalter" }, { id: "ldoor", t: "Şalter kapısı" }] },
        { g: "Engeller", items: [{ id: "fire", t: "Alev" }, { id: "water", t: "Su" }, { id: "lava", t: "Lav" }, { id: "poison", t: "Zehir" }, { id: "ice", t: "Buz" }, { id: "crumble", t: "Çatlak zemin" }, { id: "belt:r", t: "Bant →" }, { id: "belt:l", t: "Bant ←" }, { id: "belt:u", t: "Bant ↑" }, { id: "belt:d", t: "Bant ↓" }] },
        { g: "Işık ve portal", items: [{ id: "emitter:r", t: "Işık →" }, { id: "emitter:l", t: "Işık ←" }, { id: "emitter:u", t: "Işık ↑" }, { id: "emitter:d", t: "Işık ↓" }, { id: "mirror", t: "Ayna (tekrar dokun: döndür)" }, { id: "detector", t: "Dedektör" }, { id: "lgate", t: "Işık kapısı" }, { id: "portal", t: "Portal girişi" }, { id: "portalout", t: "Portal çıkışı" }] },
        { g: "Ödüller", items: [{ id: "shard", t: "Elmas" }, { id: "chest", t: "Sandık" }, { id: "gkey", t: "Altın anahtar" }, { id: "boots", t: "Hız ayakkabısı" }, { id: "guitar", t: "Gitar" }] }
      ];
      var ED_THEMES = ["temple", "crystal", "duo", "rock", "sehir", "ice", "forest", "portal", "chaos", "heart"];
      var ED_THEME_NAMES = { temple: "Tapınak", crystal: "Kristal", duo: "İkimiz", rock: "Rock", sehir: "Şehir", ice: "Buz", forest: "Orman", portal: "Portal", chaos: "Kaos", heart: "Kalp" };
      var DIRV = { r: [1, 0], l: [-1, 0], u: [0, -1], d: [0, 1] };
      var ed = null, edTool = "wall", lastCustom = null, edPainting = null;
      var ED_KEY = SAVE_KEY + ".editor";
      function edBlank() {
        var grid = [];
        for (var y = 0; y < ED_N; y += 1) { var row = []; for (var x = 0; x < ED_N; x += 1) row.push(x === 0 || y === 0 || x === ED_N - 1 || y === ED_N - 1 ? 1 : 0); grid.push(row); }
        return { v: 1, name: "Benim labirentim", theme: "temple", fog: 3, grid: grid, start: { x: 1, y: 1 }, goal: { x: ED_N - 2, y: ED_N - 2 }, objects: {} };
      }
      function edLoad() {
        try { var d = JSON.parse(window.localStorage.getItem(ED_KEY)); if (d && d.grid && d.grid.length === ED_N) return d; } catch (error) {}
        var b = edBlank();
        b.grid = generateMaze(ED_N);
        return b;
      }
      function edSave() { try { window.localStorage.setItem(ED_KEY, JSON.stringify(ed)); } catch (error) {} }
      function edObjFromTool(id) {
        var p = id.split(":");
        if (p[0] === "key" || p[0] === "gate") return p[0] === "gate" ? { type: "gate", c: p[1], open: false } : { type: "key", c: p[1] };
        if (p[0] === "belt") return { type: "belt", d: p[1] };
        if (p[0] === "emitter") return { type: "emitter", d: DIRV[p[1]] };
        if (p[0] === "lever") return { type: "lever", c: "green", on: false };
        if (p[0] === "ldoor") return { type: "ldoor", c: "green", open: false };
        if (p[0] === "mirror") return { type: "mirror", m: "/" };
        if (p[0] === "detector") return { type: "detector", lit: false };
        if (p[0] === "lgate") return { type: "lgate", open: false };
        if (p[0] === "portal") return { type: "portal" };
        return { type: p[0] };
      }
      var ED_CUSTOM_SVG = {
        erase: '<svg viewBox="0 0 32 32"><rect x="6" y="13" width="18" height="10" rx="2.5" transform="rotate(-28 15 18)" fill="#d6c29f" stroke="#f5ebd4" stroke-width="1.5"/><path d="M9 24h14" stroke="#9aa4b8" stroke-width="2" stroke-linecap="round"/></svg>',
        start: '<svg viewBox="0 0 32 32"><path d="M9 5v22" stroke="#f3ecdc" stroke-width="2.4" stroke-linecap="round"/><path d="M9 6l15 4.5-15 5z" fill="#e85872" stroke="#ffd2da" stroke-width="1.2" stroke-linejoin="round"/></svg>',
        goal: '<svg viewBox="0 0 32 32"><path d="M16 27S5 19.5 5 11.5C5 7.8 7.9 5 11.4 5c2.2 0 3.7 1.1 4.6 2.6C16.9 6.1 18.4 5 20.6 5 24.1 5 27 7.8 27 11.5 27 19.5 16 27 16 27z" fill="#ec5685" stroke="#ffd0e0" stroke-width="1.5"/></svg>',
        water: '<svg viewBox="0 0 32 32"><rect x="3" y="3" width="26" height="26" rx="6" fill="#2376ba" stroke="#7dd3fc" stroke-width="1.5"/><path d="M7 13c2.5-2 5.5-2 8 0s5.5 2 8 0M8 20c2-1.6 4.5-1.6 6.5 0s4.5 1.6 6.5 0" fill="none" stroke="#c8ecff" stroke-width="2" stroke-linecap="round"/></svg>',
        ice: '<svg viewBox="0 0 32 32"><rect x="3" y="3" width="26" height="26" rx="5" fill="#9bd7f2" stroke="#ebfbff" stroke-width="1.5"/><path d="M8 23L22 9M14 25l10-10M7 14l7-7" stroke="#ffffff" stroke-width="2" stroke-linecap="round" opacity=".82"/></svg>',
        portal: '<svg viewBox="0 0 32 32"><circle cx="16" cy="16" r="11" fill="#2c1d4c" stroke="#c084fc" stroke-width="2"/><circle cx="16" cy="16" r="6.5" fill="none" stroke="#e9d5ff" stroke-width="1.8" stroke-dasharray="6 3"/><circle cx="16" cy="16" r="2.5" fill="#f5d0fe"/></svg>',
        portalout: '<svg viewBox="0 0 32 32"><circle cx="16" cy="16" r="10.5" fill="none" stroke="#a78bfa" stroke-width="2.2"/><circle cx="16" cy="16" r="5" fill="none" stroke="#ddd6fe" stroke-width="1.6"/></svg>'
      };
      function edObjHtml(o) {
        if (o && ED_CUSTOM_SVG[o.type]) return ED_CUSTOM_SVG[o.type];
        var h = "";
        try { h = mazeObjSvg(o.type, o) || MAZE_OBJ_SVG[o.type] || ""; } catch (error) { h = ""; }
        return h || '<span class="ed-emo">•</span>';
      }
      function edToolIcon(id) {
        if (id === "wall") return '<i class="ed-wallico"></i>';
        if (ED_CUSTOM_SVG[id]) return ED_CUSTOM_SVG[id];
        return edObjHtml(edObjFromTool(id));
      }
      function openEditor() {
        if (!ed) ed = edLoad();
        stopMazeActivity();
        overlays.forEach(closeOverlay);
        renderEditor();
        showScreen($("screenEditor"));
      }
      function renderEditor() {
        $("edName").value = ed.name || "";
        var th = $("edThemes"); th.replaceChildren();
        ED_THEMES.forEach(function (t) {
          var b = document.createElement("button"); b.type = "button"; b.className = "ed-chip"; b.textContent = ED_THEME_NAMES[t];
          b.setAttribute("aria-pressed", String(ed.theme === t));
          b.addEventListener("click", function () { ed.theme = t; edSave(); renderEditor(); });
          th.appendChild(b);
        });
        Array.prototype.forEach.call(document.querySelectorAll("#screenEditor [data-fog]"), function (b) { b.setAttribute("aria-pressed", String(String(ed.fog) === b.dataset.fog)); });
        var pal = $("edPalette"); pal.replaceChildren();
        ED_TOOLS.forEach(function (grp) {
          var h = document.createElement("small"); h.className = "skin-label"; h.textContent = grp.g; pal.appendChild(h);
          var row = document.createElement("div"); row.className = "ed-tools";
          grp.items.forEach(function (it) {
            var b = document.createElement("button"); b.type = "button"; b.className = "ed-tool"; b.title = it.t; b.setAttribute("aria-label", it.t);
            b.innerHTML = (it.e ? "<i>" + it.e + "</i>" : edToolIcon(it.id)) + "<span></span>";
            b.querySelector("span").textContent = it.t.replace(/ \(.*\)/, "");
            b.setAttribute("aria-pressed", String(edTool === it.id));
            b.addEventListener("click", function () { edTool = it.id; renderEditor(); });
            row.appendChild(b);
          });
          pal.appendChild(row);
        });
        edDrawGrid();
      }
      function edDrawGrid() {
        var gEl = $("edGrid");
        gEl.style.setProperty("--n", ED_N);
        if (gEl.children.length !== ED_N * ED_N) {
          gEl.replaceChildren();
          for (var i = 0; i < ED_N * ED_N; i += 1) { var c = document.createElement("div"); c.className = "ed-cell"; c.dataset.i = i; gEl.appendChild(c); }
        }
        for (var y = 0; y < ED_N; y += 1) for (var x = 0; x < ED_N; x += 1) {
          var cell = gEl.children[y * ED_N + x], k = x + "," + y, o = ed.objects[k];
          var wall = ed.grid[y][x] === 1, border = x === 0 || y === 0 || x === ED_N - 1 || y === ED_N - 1;
          var sig = (wall ? "w" : "f") + (border ? "b" : "") + (o ? JSON.stringify(o) : "") + (ed.start.x === x && ed.start.y === y ? "S" : "") + (ed.goal.x === x && ed.goal.y === y ? "G" : "");
          if (cell.dataset.sig === sig) continue;
          cell.dataset.sig = sig;
          cell.className = "ed-cell" + (wall ? " is-wall" : "") + (border ? " is-border" : "");
          var html = "";
          if (ed.start.x === x && ed.start.y === y) html = '<span class="ed-mark">🚩</span>';
          else if (ed.goal.x === x && ed.goal.y === y) html = '<span class="ed-mark">💗</span>';
          else if (o) html = edObjHtml(o);
          cell.innerHTML = html;
        }
        $("edInfo").textContent = edValidateText();
      }
      function edApply(x, y, first) {
        if (x <= 0 || y <= 0 || x >= ED_N - 1 || y >= ED_N - 1) return;
        var k = x + "," + y;
        if (edTool === "wall") {
          if (first) edPainting = ed.grid[y][x] === 1 ? 0 : 1;
          if ((ed.start.x === x && ed.start.y === y) || (ed.goal.x === x && ed.goal.y === y)) return;
          ed.grid[y][x] = edPainting; if (edPainting === 1) delete ed.objects[k];
        } else if (edTool === "erase") {
          if (ed.objects[k]) delete ed.objects[k]; else if (ed.grid[y][x] === 1) ed.grid[y][x] = 0;
        } else if (edTool === "start" || edTool === "goal") {
          if (!first) return;
          ed.grid[y][x] = 0; delete ed.objects[k];
          ed[edTool] = { x: x, y: y };
        } else {
          if ((ed.start.x === x && ed.start.y === y) || (ed.goal.x === x && ed.goal.y === y)) return;
          var cur = ed.objects[k];
          if (edTool === "mirror" && cur && cur.type === "mirror" && first) { cur.m = cur.m === "/" ? "\\" : "/"; }
          else if (first || !cur) { ed.grid[y][x] = 0; ed.objects[k] = edObjFromTool(edTool); }
        }
        edSave();
        edDrawGrid();
      }
      (function bindEditorGrid() {
        var gEl = $("edGrid");
        function cellAt(e) {
          var r = gEl.getBoundingClientRect();
          return { x: Math.floor((e.clientX - r.left) / (r.width / ED_N)), y: Math.floor((e.clientY - r.top) / (r.height / ED_N)) };
        }
        var down = false, last = null;
        gEl.addEventListener("pointerdown", function (e) {
          e.preventDefault(); down = true;
          try { gEl.setPointerCapture(e.pointerId); } catch (error) {}
          var c = cellAt(e); last = c.x + "," + c.y; edApply(c.x, c.y, true);
        });
        gEl.addEventListener("pointermove", function (e) {
          if (!down) return;
          var c = cellAt(e), k = c.x + "," + c.y;
          if (k === last) return;
          last = k;
          if (edTool === "wall" || edTool === "erase") edApply(c.x, c.y, false);
        });
        ["pointerup", "pointercancel", "lostpointercapture"].forEach(function (t) { gEl.addEventListener(t, function () { down = false; last = null; }); });
      })();

      // ---------- Doğrulama (çözülebilirlik) ----------
      function edPlan(def) {
        var objs = JSON.parse(JSON.stringify(def.objects || {}));
        // portalları sırayla çıkışlarla eşle
        var ins = Object.keys(objs).filter(function (k) { return objs[k].type === "portal"; }).sort();
        var outs = Object.keys(objs).filter(function (k) { return objs[k].type === "portalout"; }).sort();
        ins.forEach(function (k, i) { var o = outs[i % Math.max(1, outs.length)]; if (o) { var p = o.split(",").map(Number); objs[k].pair = { x: p[0], y: p[1] }; } else delete objs[k]; });
        Object.keys(objs).forEach(function (k) { if (objs[k].type === "key" || objs[k].type === "gate") objs[k].c = objs[k].c || "red"; });
        return objs;
      }
      function edSolve(def) {
        var objs = edPlan(def), N = ED_N, K = function (x, y) { return x + "," + y; };
        var D4 = [[1, 0], [-1, 0], [0, 1], [0, -1]];
        var open = function (x, y) { return y > 0 && x > 0 && y < N - 1 && x < N - 1 && def.grid[y][x] === 0; };
        // aynalar: dedektörü yakan bir düzen var mı? (en çok 8 ayna denenir)
        var mirrors = Object.keys(objs).filter(function (k) { return objs[k].type === "mirror"; });
        function beamLit(conf) {
          var lit = false;
          Object.keys(objs).forEach(function (ek) {
            if (objs[ek].type !== "emitter") return;
            var p = ek.split(",").map(Number), x = p[0], y = p[1], d = (objs[ek].d || [1, 0]).slice();
            for (var i = 0; i < 200; i += 1) {
              x += d[0]; y += d[1];
              if (!open(x, y)) break;
              var o = objs[K(x, y)];
              if (o && !o.open && /^(gate|ldoor|lgate)$/.test(o.type)) break;
              if (o && o.type === "mirror") { var m = conf[K(x, y)]; d = m === "/" ? [-d[1], -d[0]] : [d[1], d[0]]; continue; }
              if (o && o.type === "detector") { lit = true; break; }
            }
          });
          return lit;
        }
        var lightOk = false, wantConf = null;
        var hasLgate = Object.keys(objs).some(function (k) { return objs[k].type === "lgate"; });
        if (hasLgate && mirrors.length <= 8) {
          for (var mask = 0; mask < (1 << mirrors.length) && !lightOk; mask += 1) {
            var conf = {}; mirrors.forEach(function (k, i) { conf[k] = (mask >> i) & 1 ? "\\" : "/"; });
            if (beamLit(conf)) { lightOk = true; wantConf = conf; }
          }
        }
        var ring = {}, wet = false, levers = {}, platesOk = false, guard = 0, changed = true, reach = {};
        function pass(x, y) {
          if (!open(x, y)) return false;
          var o = objs[K(x, y)];
          if (!o) return true;
          if (o.type === "gate" && !o.open) return false;
          if (o.type === "ldoor" && !o.open) return false;
          if (o.type === "lgate" && !o.open) return false;
          if (o.type === "fire" && !wet) return false;
          return true;
        }
        while (changed && guard < 100) {
          guard += 1; changed = false; reach = {};
          var q = [[def.start.x, def.start.y]]; reach[K(def.start.x, def.start.y)] = 1;
          while (q.length) {
            var c = q.shift(), o0 = objs[K(c[0], c[1])];
            var nb = o0 && o0.type === "portal" && o0.pair && !(c[0] === def.start.x && c[1] === def.start.y) ? [[o0.pair.x, o0.pair.y]] : D4.map(function (d) { return [c[0] + d[0], c[1] + d[1]]; });
            nb.forEach(function (n) { var nk = K(n[0], n[1]); if (!reach[nk] && pass(n[0], n[1])) { reach[nk] = 1; q.push(n); } });
          }
          Object.keys(reach).forEach(function (k) {
            var o = objs[k];
            if (!o || o.taken) return;
            if (o.type === "key") { o.taken = 1; ring[o.c] = (ring[o.c] || 0) + 1; changed = true; }
            if (o.type === "lever") { o.taken = 1; Object.keys(objs).forEach(function (k2) { if (objs[k2].type === "ldoor") objs[k2].open = true; }); changed = true; }
            if (o.type === "water" && !wet) { wet = true; changed = true; }
            if (o.type === "mirror" && lightOk) { o.taken = 1; if (mirrors.every(function (mk) { return reach[mk] || objs[mk].taken; })) { Object.keys(objs).forEach(function (k2) { if (objs[k2].type === "lgate") objs[k2].open = true; }); } changed = true; }
          });
          Object.keys(objs).forEach(function (k) {
            var o = objs[k];
            if (o.type !== "gate" || o.open) return;
            var p = k.split(",").map(Number);
            if (!D4.some(function (d) { return reach[K(p[0] + d[0], p[1] + d[1])]; })) return;
            if ((ring[o.c] || 0) > 0) { ring[o.c] -= 1; o.open = true; changed = true; }
          });
        }
        var ok = Boolean(reach[K(def.goal.x, def.goal.y)]);
        var dist = 0;
        (function () { var seen = {}, q2 = [[def.start.x, def.start.y, 0]]; seen[K(def.start.x, def.start.y)] = 1; while (q2.length) { var c2 = q2.shift(); if (c2[0] === def.goal.x && c2[1] === def.goal.y) { dist = c2[2]; return; } D4.forEach(function (d) { var nx = c2[0] + d[0], ny = c2[1] + d[1], nk = K(nx, ny); if (!seen[nk] && open(nx, ny)) { seen[nk] = 1; q2.push([nx, ny, c2[2] + 1]); } }); } })();
        return { ok: ok, dist: dist, hasLgate: hasLgate, lightOk: lightOk, wantConf: wantConf };
      }
      function edValidateText() {
        var r = edSolve(ed);
        var nObj = Object.keys(ed.objects).length;
        if (!r.dist) return "⚠️ Başlangıçtan kalbe yol yok";
        if (r.hasLgate && !r.lightOk) return "⚠️ Işık kapısı açılamaz: hiçbir ayna düzeni ışığı dedektöre ulaştırmıyor";
        if (!r.ok) return "⚠️ Kalbe ulaşılamıyor (eksik anahtar, şalter ya da su?)";
        return "✅ Çözülebilir · en kısa yol " + r.dist + " adım · " + nObj + " nesne";
      }
      function playCustom(def) {
        if (!def) return;
        var r = edSolve(def);
        if (!r.dist) { alertToast("Başlangıçtan kalbe yol yok."); return; }
        lastCustom = JSON.parse(JSON.stringify(def));
        var objs = edPlan(def);
        if (r.wantConf) Object.keys(r.wantConf).forEach(function (k) { if (objs[k]) objs[k].want = r.wantConf[k]; });
        var nShard = Object.keys(objs).filter(function (k) { return objs[k].type === "shard"; }).length;
        var nItems = Object.keys(objs).filter(function (k) { return /key|lever|mirror|water|gkey|chest/.test(objs[k].type); }).length;
        customStage = { name: String(def.name || "Özel bölüm").slice(0, 32), intro: "Bir oyuncunun tasarladığı labirent. İyi şanslar!", theme: ED_THEMES.indexOf(def.theme) >= 0 ? def.theme : "temple", f: {}, duo: false };
        startRun({ kind: "custom", stage: 101, sizeLevel: 50, custom: { grid: def.grid, start: def.start, goal: def.goal, plan: { objects: objs, vents: [], wisps: [], shadows: [], required: Math.round(r.dist * 1.2 + nItems * 6), shards: nShard, duo: false, optExtra: 0 } } });
        var g = mazeGame;
        if (g) {
          var v = Number(def.fog) || 3;
          g.vision = g.baseVision = v >= 9 ? 99 : v;
          if (v >= 9) for (var yy = 0; yy < g.size; yy += 1) for (var xx = 0; xx < g.size; xx += 1) g.explored[yy][xx] = true;
          $("gameKicker").textContent = "✏️ ÖZEL BÖLÜM · " + MAZE_MODES[g.mode].label.toLocaleUpperCase("tr-TR");
          $("gameStageName").textContent = customStage.name;
          renderMazeGrid(); updateMazeHud();
        }
      }
      function alertToast(msg) { var n = $("edInfo"); if (n) { n.textContent = "⚠️ " + msg; n.classList.add("is-bad"); window.setTimeout(function () { n.classList.remove("is-bad"); }, 1600); } }
      var baseGetStageGL = getMazeStage;
      getMazeStage = function (level) { return customActive && customStage && level === 101 ? customStage : baseGetStageGL(level); };

      // ---------- Paylaşım kodu ----------
      var CODE_TYPES = ["wall", "key", "gate", "lever", "ldoor", "fire", "water", "lava", "poison", "ice", "crumble", "belt", "emitter", "mirror", "detector", "lgate", "portal", "portalout", "shard", "chest", "gkey", "boots", "guitar"];
      function b64e(str) { return btoa(unescape(encodeURIComponent(str))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, ""); }
      function b64d(str) { str = String(str).trim().replace(/-/g, "+").replace(/_/g, "/"); while (str.length % 4) str += "="; return decodeURIComponent(escape(atob(str))); }
      function encodeLevel(def) {
        var bits = "";
        for (var y = 1; y < ED_N - 1; y += 1) for (var x = 1; x < ED_N - 1; x += 1) bits += def.grid[y][x] ? "1" : "0";
        var hex = "";
        for (var i = 0; i < bits.length; i += 4) hex += parseInt((bits.slice(i, i + 4) + "000").slice(0, 4), 2).toString(16);
        var objs = Object.keys(def.objects).map(function (k) {
          var o = def.objects[k], p = k.split(",").map(Number), extra = o.c || (o.d ? (Array.isArray(o.d) ? Object.keys(DIRV).filter(function (dk) { return DIRV[dk][0] === o.d[0] && DIRV[dk][1] === o.d[1]; })[0] : o.d) : (o.m || ""));
          return [p[0], p[1], CODE_TYPES.indexOf(o.type), extra || ""];
        }).filter(function (a) { return a[2] >= 0; });
        return "KL1." + b64e(JSON.stringify({ n: String(def.name || "").slice(0, 32), t: def.theme, f: def.fog, w: hex, s: [def.start.x, def.start.y], g: [def.goal.x, def.goal.y], o: objs }));
      }
      function decodeLevel(code) {
        code = String(code || "").trim();
        var m = /KL1\.([A-Za-z0-9_\-]+)/.exec(code);
        if (!m) throw new Error("Kod tanınmadı");
        var d = JSON.parse(b64d(m[1]));
        var def = edBlank();
        def.name = String(d.n || "Paylaşılan labirent").slice(0, 32);
        var oldTheme = { ankara: "sehir" }; // icerik-izin: eski paylaşım kodlarındaki tema adı yeni adına çevrilir
        if (oldTheme[d.t]) d.t = oldTheme[d.t];
        def.theme = ED_THEMES.indexOf(d.t) >= 0 ? d.t : "temple";
        def.fog = [2, 3, 99].indexOf(Number(d.f)) >= 0 ? Number(d.f) : 3;
        var bits = String(d.w || "").split("").map(function (h) { return ("0000" + parseInt(h, 16).toString(2)).slice(-4); }).join("");
        var i = 0;
        for (var y = 1; y < ED_N - 1; y += 1) for (var x = 1; x < ED_N - 1; x += 1) { def.grid[y][x] = bits.charAt(i) === "1" ? 1 : 0; i += 1; }
        var inb = function (v) { return Number(v) >= 1 && Number(v) <= ED_N - 2; };
        if (Array.isArray(d.s) && inb(d.s[0]) && inb(d.s[1])) def.start = { x: Number(d.s[0]), y: Number(d.s[1]) };
        if (Array.isArray(d.g) && inb(d.g[0]) && inb(d.g[1])) def.goal = { x: Number(d.g[0]), y: Number(d.g[1]) };
        def.grid[def.start.y][def.start.x] = 0; def.grid[def.goal.y][def.goal.x] = 0;
        (Array.isArray(d.o) ? d.o : []).slice(0, 120).forEach(function (a) {
          if (!Array.isArray(a) || !inb(a[0]) || !inb(a[1])) return;
          var t = CODE_TYPES[Number(a[2])], ex = String(a[3] || "");
          if (!t || t === "wall") return;
          var o = { type: t };
          if (t === "key" || t === "gate") o.c = ["red", "blue", "yellow"].indexOf(ex) >= 0 ? ex : "red";
          if (t === "gate" || t === "ldoor" || t === "lgate") o.open = false;
          if (t === "lever") { o.c = "green"; o.on = false; }
          if (t === "ldoor") o.c = "green";
          if (t === "belt") o.d = DIRV[ex] ? ex : "r";
          if (t === "emitter") o.d = DIRV[ex] || [1, 0];
          if (t === "mirror") o.m = ex === "\\" ? "\\" : "/";
          if (t === "detector") o.lit = false;
          def.grid[Number(a[1])][Number(a[0])] = 0;
          def.objects[Number(a[0]) + "," + Number(a[1])] = o;
        });
        return def;
      }

      // ---------- Topluluk: levels/<id> belgesinde her oyuncunun en çok 8 bölümü ----------
      function publishLevel() {
        var st = $("edShareNote");
        var r = edSolve(ed);
        if (!r.ok) { st.textContent = "Önce bölümün çözülebilir olmalı (✅ yazısını gör)."; return; }
        if (!glWritable()) { st.textContent = glOnline() ? "Bu linkte yayınlama iznin yok; kodu kopyalayıp paylaşabilirsin." : "Topluluk listesi oyunun paylaşılan linkinde çalışır. Kodu kopyalayıp gönderebilirsin."; return; }
        var ref = GL.db.doc("levels/" + GL.uid);
        st.textContent = "⏳ Yayınlanıyor…";
        GL.writing = GL.writing.then(function () {
          return ref.get().then(function (snap) {
            var cur = snap.exists ? JSON.parse(JSON.stringify(snap.data())) : {};
            var list = Array.isArray(cur.list) ? cur.list : [];
            var code = encodeLevel(ed);
            list = list.filter(function (it) { return it && it.name !== ed.name; });
            list.unshift({ name: String(ed.name || "Labirent").slice(0, 32), code: code, ts: Date.now() });
            list = list.slice(0, 8);
            return ref.set({ nick: String(NM(store.skin === "gunes" ? "gunes" : "bulut")).slice(0, 14), list: list, upd: Date.now() });
          }).then(function () { st.textContent = "✅ Yayınlandı! Topluluk listesinde görünüyor."; });
        }).catch(function () { st.textContent = "Yayınlanamadı. Kodu kopyalayıp paylaşabilirsin."; });
      }
      function renderCommunity() {
        var box = $("edCommunity");
        if (!glOnline()) { box.innerHTML = '<p class="board-empty">Topluluk bölümleri oyunun paylaşılan linkinde görünür. Kodla açmayı kullanabilirsin.</p>'; return; }
        box.innerHTML = '<p class="board-empty">⏳ Yükleniyor…</p>';
        GL.db.collection("levels").limit(200).get().then(function (snap) {
          var items = [];
          snap.docs.forEach(function (d) { var data = d.data() || {}; (Array.isArray(data.list) ? data.list : []).forEach(function (it) { if (it && typeof it.code === "string") items.push({ id: d.id, nick: data.nick, name: it.name, code: it.code, ts: Number(it.ts) || 0 }); }); });
          items.sort(function (a, b) { return b.ts - a.ts; });
          items = items.slice(0, 40);
          if (!items.length) { box.innerHTML = '<p class="board-empty">Henüz yayınlanmış bölüm yok. İlk sen yayınla! ✏️</p>'; return; }
          var ids = items.map(function (it) { return it.id; }).filter(function (v, i, a) { return a.indexOf(v) === i; });
          (GL.user && GL.user.profiles ? GL.user.profiles(ids).catch(function () { return {}; }) : Promise.resolve({})).then(function (ps) {
            box.replaceChildren();
            items.forEach(function (it) {
              var row = document.createElement("div"); row.className = "board-row comm-row";
              row.innerHTML = '<span class="br-name"><b></b><small></small></span><button type="button" class="btn ed-mini">▶ Oyna</button><button type="button" class="btn ed-mini">✏️</button>';
              row.querySelector("b").textContent = String(it.name || "Labirent").slice(0, 32);
              row.querySelector("small").textContent = "👤 " + String((ps && ps[it.id] && ps[it.id].name) || it.nick || "Oyuncu").slice(0, 24) + (it.id === GL.uid ? " (sen)" : "");
              var btns = row.querySelectorAll("button");
              var nm = String(it.name || "Labirent").slice(0, 32);
              btns[0].setAttribute("aria-label", "Oyna: " + nm); btns[1].setAttribute("aria-label", "Düzenle: " + nm); btns[1].title = "Düzenle";
              btns[0].addEventListener("click", function () { try { playCustom(decodeLevel(it.code)); } catch (error) { box.insertAdjacentHTML("afterbegin", '<p class="board-empty">Bu bölüm açılamadı.</p>'); } });
              btns[1].addEventListener("click", function () { try { ed = decodeLevel(it.code); edSave(); renderEditor(); $("edCommWrap").hidden = true; } catch (error) {} });
              box.appendChild(row);
            });
          });
        }).catch(function () { box.innerHTML = '<p class="board-empty">Liste okunamadı.</p>'; });
      }

      // ---------- Düğmeler ----------
      $("btnEditor").addEventListener("click", function () { getAudio(); openEditor(); });
      $("btnBoard").addEventListener("click", function () { openBoard("daily"); });
      $("boardClose").addEventListener("click", function () { closeOverlay("ovBoard"); });
      Array.prototype.forEach.call(document.querySelectorAll("#ovBoard [data-btab]"), function (b) { b.addEventListener("click", function () { boardTab = b.dataset.btab; renderBoard(); }); });
      Array.prototype.forEach.call(document.querySelectorAll("#ovBoard [data-bmode]"), function (b) { b.addEventListener("click", function () { boardMode = b.dataset.bmode; renderBoard(); }); });
      if ($("resBoard")) $("resBoard").addEventListener("click", function () { boardTab = "daily"; boardMode = mazeGame ? mazeGame.mode : store.mode; closeOverlay("ovResult"); openBoard("daily"); });
      $("edBack").addEventListener("click", function () { goTitle(); });
      $("edName").addEventListener("input", function () { ed.name = this.value.replace(/[<>]/g, "").slice(0, 32); edSave(); });
      Array.prototype.forEach.call(document.querySelectorAll("#screenEditor [data-fog]"), function (b) { b.addEventListener("click", function () { ed.fog = Number(b.dataset.fog); edSave(); renderEditor(); }); });
      $("edTest").addEventListener("click", function () { playCustom(ed); });
      $("edNew").addEventListener("click", function () { var keepTheme = ed.theme; ed = edBlank(); ed.theme = keepTheme; edSave(); renderEditor(); });
      $("edGen").addEventListener("click", function () { ed.grid = generateMaze(ED_N); ed.objects = {}; ed.grid[ed.start.y][ed.start.x] = 0; ed.grid[ed.goal.y][ed.goal.x] = 0; edSave(); renderEditor(); });
      $("edCopy").addEventListener("click", function () {
        var code = encodeLevel(ed), st = $("edShareNote");
        $("edCode").value = code;
        var done = function () { st.textContent = "📋 Kod kopyalandı! Arkadaşına gönder; o da 'Kodla aç' ile oynasın."; };
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(code).then(done, function () { $("edCode").select(); st.textContent = "Kodu seçip kopyala."; });
        else { $("edCode").select(); st.textContent = "Kodu seçip kopyala."; }
      });
      $("edOpenCode").addEventListener("click", function () {
        var st = $("edShareNote");
        try { ed = decodeLevel($("edCode").value); edSave(); renderEditor(); st.textContent = "✅ Bölüm yüklendi: " + ed.name; }
        catch (error) { st.textContent = "⚠️ Kod okunamadı. Tamamını yapıştırdığından emin ol (KL1. ile başlar)."; }
      });
      $("edPublish").addEventListener("click", publishLevel);
      $("edComm").addEventListener("click", function () { var w = $("edCommWrap"); w.hidden = !w.hidden; if (!w.hidden) renderCommunity(); });
      var WORLD_ICONS = {
        temple: "flame", crystal: "gem", duo: "users", rock: "music", sehir: "cat",
        ice: "snowflake", forest: "tree", portal: "orb", chaos: "zap", heart: "heart",
        workshop: "settings", mirror: "sparkles", glacier: "snowflake", factory: "shield",
        clock: "clock", mine: "magnet", wind: "wind", garden: "tree", station: "bolt", palace: "trophy"
      };
      function worldIconSvg(theme, locked) {
        var id = locked ? "lock" : (WORLD_ICONS[theme] || "compass");
        return '<svg class="ui-ic" aria-hidden="true"><use href="#ui-' + id + '"></use></svg>';
      }
