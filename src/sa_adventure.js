      // ===================================================================
      // ===== Sezon 2 · Macera: el yapımı, aydınlık, hamlesiz bölümler =====
      // Her bölümde Güneş ile Bulut ayrı yerlerden başlar; ikisi de kalbe ulaşmalı.
      // Yeni mekanikler: itilebilir tahta/demir sandık, çukur doldurma, suya sal,
      // basınç plakası + renkli kapı (plaka basılıyken açık), sınırsız ↶ Geri al.
      // ===================================================================
      var ADV_WORLDS = [
        { id: 11, name: "Çark Atölyesi", short: "Atölye", icon: "⚙️", theme: "workshop" },
        { id: 12, name: "Ayna Sarayı", short: "Ayna", icon: "🪞", theme: "mirror" },
        { id: 13, name: "Buzul Laboratuvarı", short: "Buzul", icon: "🧪", theme: "glacier" },
        { id: 14, name: "Portal Fabrikası", short: "Fabrika", icon: "🌀", theme: "factory" },
        { id: 15, name: "Saat Kulesi", short: "Saat", icon: "🕰️", theme: "clock" },
        { id: 16, name: "Mıknatıs Madeni", short: "Maden", icon: "🧲", theme: "mine" },
        { id: 17, name: "Rüzgâr Vadisi", short: "Rüzgâr", icon: "🌬️", theme: "wind" },
        { id: 18, name: "Sihirli Bahçe", short: "Bahçe", icon: "🌱", theme: "garden" },
        { id: 19, name: "Yıldız İstasyonu", short: "İstasyon", icon: "🛰️", theme: "station" },
        { id: 20, name: "Kalbin Sarayı", short: "Saray", icon: "🏰", theme: "palace" }
      ];
      var ADV_LEVELS = %%ADVLEVELS%%;
      var ADV_COLORS = { p: "green", q: "purple", s: "orange" };
      var ADV_EMIT = { ">": [1, 0], "<": [-1, 0], "^": [0, -1], "v": [0, 1] };
      var ADV_DET = { g: "green", u: "purple", o: "orange" };
      var ADV_PORTAL = { "1": "gunes", "2": "bulut", "3": "both" };
      var ADV_BELT = { "R": [1, 0], "Y": [-1, 0], "U": [0, -1], "D": [0, 1] };
      var ADV_LOCAL_BELT = { "V": [1, 0], "C": [1, 0] };
      var ADV_FAN = { "6": [1, 0], "4": [-1, 0], "8": [0, -1], "0": [0, 1], "@": [1, 0] };
      var ADV_TWALL = { J: ["A", false], Z: ["A", true], X: ["B", false], W: ["B", true] }; // inv=false: şalter kapalıyken duvar yukarıda
      var ADV_PORTAL_HEX = { gunes: "#ff8a2a", bulut: "#2bb6ff", both: "#e8e6ff" };
      var ADV_COLOR_HEX = { green: "#3ad07a", purple: "#b06aff", orange: "#ff8a2a" };
      var ADV_COLOR_EMOJI = { green: "🟩", purple: "🟪", orange: "🟧" };
      var advPending = null;

      function advStore() {
        if (!store.adv || typeof store.adv !== "object") store.adv = {};
        if (!store.adv.stars || typeof store.adv.stars !== "object") store.adv.stars = {};
        if (!store.adv.best || typeof store.adv.best !== "object") store.adv.best = {};
        return store.adv;
      }
      function advUnlocked() {
        if (ALL_LEVELS_OPEN) return true;
        try { if (MODES.some(function (m) { return Number(progressFor(m).stars[100]) > 0; })) return true; } catch (error) {}
        return Boolean(store.coop && Number(store.coop.stars[100]) > 0);
      }
      function advWorldOf(level) { return ADV_WORLDS[Math.max(0, Math.min(9, Math.floor((level - 101) / 10)))]; }
      function advBuilt(level) { return Boolean(ADV_LEVELS[String(level)]); }
      function advStageFor(level) {
        var d = ADV_LEVELS[String(level)], w = advWorldOf(level);
        // Ad ve girişler oyuncunun verdiği kahraman adlarıyla (doğru eklerle) gösterilir
        return { name: d ? TX(d.name) : "Yakında", intro: d ? TX(d.intro) : "Bu dünya yapım aşamasında.", f: {}, theme: w.theme, duo: true, adv: true };
      }

      // ---------- Harita okuma ----------
      // # duvar · . zemin · A Bulut · L Güneş · H kalp · B tahta sandık · I demir sandık · O çukur · ~ su
      // p/q/s plaka (yeşil/mor/turuncu) · P/Q/S aynı renk kapı · r kırmızı elmas (Güneş) · b mavi elmas (Bulut)
      function advParse(def) {
        var rows = def.map, n = rows.length, grid = [], objects = {}, crates = [], A = null, L = null, H = null, shards = 0, portals = {};
        for (var y = 0; y < n; y += 1) {
          var row = [];
          for (var x = 0; x < n; x += 1) {
            var c = rows[y].charAt(x) || "#", k = mazeKey(x, y);
            row.push(c === "#" ? 1 : 0);
            if (c === "A") A = { x: x, y: y };
            else if (c === "L") L = { x: x, y: y };
            else if (c === "H") H = { x: x, y: y };
            else if (c === "B" || c === "I") crates.push({ id: crates.length + 1, x: x, y: y, heavy: c === "I" });
            else if (c === "K") crates.push({ id: crates.length + 1, x: x, y: y, heavy: false, ice: true });
            else if (c === "=") objects[k] = { type: "ice" };
            else if (ADV_FAN[c]) objects[k] = { type: "fan", d: ADV_FAN[c].slice(), switchable: c === "@" };
            else if (c === "j" || c === "k") objects[k] = { type: "tlever", grp: c === "j" ? "A" : "B", on: false };
            else if (ADV_TWALL[c]) objects[k] = { type: "twall", grp: ADV_TWALL[c][0], inv: ADV_TWALL[c][1], open: ADV_TWALL[c][1] };
            else if (ADV_PORTAL[c]) { objects[k] = { type: "aportal", pair: c, who: ADV_PORTAL[c] }; (portals[c] = portals[c] || []).push({ x: x, y: y }); }
            else if (c === "M" || c === "N") crates.push({ id: crates.length + 1, x: x, y: y, heavy: false, mirror: c === "M" ? "/" : "\\" });
            else if (ADV_EMIT[c]) objects[k] = { type: "emitter", d: ADV_EMIT[c].slice() };
            else if (ADV_DET[c]) objects[k] = { type: "detector", c: ADV_DET[c], lit: false };
            else if (c === "O") objects[k] = { type: "hole" };
            else if (c === "T") objects[k] = { type: "thorn" };
            else if (ADV_BELT[c]) objects[k] = { type: "abelt", d: ADV_BELT[c].slice(), grp: "B" };
            else if (ADV_LOCAL_BELT[c]) objects[k] = { type: "abelt", d: ADV_LOCAL_BELT[c].slice(), grp: c === "V" ? "A" : "B" };
            else if (c === "E") objects[k] = { type: "seed" };
            else if (c === "~") objects[k] = { type: "water" };
            else if (ADV_COLORS[c]) objects[k] = { type: "pplate", c: ADV_COLORS[c], on: false };
            else if (ADV_COLORS[c.toLowerCase()] && c !== c.toLowerCase()) objects[k] = { type: "pdoor", c: ADV_COLORS[c.toLowerCase()], open: false };
            else if (c === "r" || c === "b") { objects[k] = { type: "shard", color: c === "r" ? "gunes" : "bulut" }; shards += 1; }
          }
          grid.push(row);
        }
        Object.keys(portals).forEach(function (pc) {
          var ps = portals[pc];
          if (ps.length === 2) { objects[mazeKey(ps[0].x, ps[0].y)].to = ps[1]; objects[mazeKey(ps[1].x, ps[1].y)].to = ps[0]; }
          if (ps.length > 2) ps.forEach(function (p, i) { objects[mazeKey(p.x, p.y)].to = ps[(i + 1) % ps.length]; objects[mazeKey(p.x, p.y)].cycle = true; });
        });
        return { size: n, grid: grid, objects: objects, crates: crates, A: A, L: L, H: H, shards: shards, portals: portals };
      }

      // ---------- Başlat ----------
      var advOnlineInternal = false;
      function advStart(level) {
        level = Number(level);
        if (!advOnlineInternal && typeof online !== "undefined" && online.role && online.partner) {
          if (online.role === "guest") { advToast("Bölümü arkadaşın seçiyor"); return; }
          onlineStartAdv(level); return;
        }
        var def = ADV_LEVELS[String(level)];
        if (!def) { advToast("Bu bölüm yakında açılacak 🛠️"); return; }
        var P = advParse(def);
        advPending = { size: P.size };
        try {
          startRun({ kind: "adv", stage: level, sizeLevel: 1, custom: { grid: P.grid, start: P.A, goal: P.H, plan: { objects: P.objects, vents: [], wisps: [], shadows: [], required: 30, shards: P.shards, duo: true, optExtra: 0 } } });
        } finally { advPending = null; }
        var g = mazeGame;
        if (!g || g.kind !== "adv") return;
        g.adv = { obj0: JSON.parse(JSON.stringify(P.objects)), level: level, target: Number(def.t) || 90, crates: P.crates, portals: P.portals, els: {}, undo: [], tog: { A: 0, B: 0 }, magnet: level > 150 && P.crates.some(function (c) { return c.heavy; }), aim: false };
        g.vision = g.baseVision = 99;
        g.explored = Array.from({ length: g.size }, function () { return Array(g.size).fill(true); });
        g.moveLimit = 1e9; g.par = 0; g.timeLimit = 1e9; g.hintsLeft = 0;
        g.heroes[0].x = P.A.x; g.heroes[0].y = P.A.y; g.heroes[0].prevCell = { x: P.A.x, y: P.A.y };
        g.heroes[1].x = P.L.x; g.heroes[1].y = P.L.y; g.heroes[1].prevCell = { x: P.L.x, y: P.L.y };
        g.player = { x: P.A.x, y: P.A.y }; g.prevCell = { x: P.A.x, y: P.A.y };
        mazeGrid.classList.remove("is-foggy");
        if (g.banner) {
          var bk = g.banner.querySelector("small"); if (bk) bk.textContent = "MACERA " + level;
          var bg = g.banner.querySelector(".maze-banner-goals");
          if (bg) { var tt = g.adv.target, mm = Math.floor(tt / 60), ss = tt % 60; bg.textContent = "★ Buluş  ·  ★ " + (P.shards ? P.shards + " elmas" : "Hata yok") + "  ·  ★ ≤ " + mm + ":" + String(ss).padStart(2, "0"); }
        }
        $("gameKicker").textContent = "MACERA " + level;
        $("gameStageName").textContent = TX(def.name);
        $("touchHint").textContent = IS_TOUCH ? "Dokun veya kaydır · ⇄ değiştir · Geri al / İpucu." : "↶ Geri al (Z) · ⇄ karakter değiştir · Klavyede " + NM("bulut") + " ok tuşları, " + NM("gunes") + " WASD.";
        advSyncDoors(g);
        renderMazeGrid();
        updateMazeHud();
        syncAdvButtons();
        if (P.crates.some(function (c) { return !c.heavy; })) onMazeObjectSeen("adv_crate");
        if (P.crates.some(function (c) { return c.heavy; })) onMazeObjectSeen("adv_iron");
        if (P.crates.some(function (c) { return c.mirror; })) onMazeObjectSeen("adv_mirror");
        if (P.crates.some(function (c) { return c.ice; })) onMazeObjectSeen("adv_ice");
        if (g.adv.magnet) onMazeObjectSeen("adv_magnet");
        if (Object.keys(P.objects).some(function (k) { return P.objects[k].type === "fan"; })) onMazeObjectSeen("fan");
        if (Object.keys(P.objects).some(function (k) { return P.objects[k].type === "seed"; })) onMazeObjectSeen("seed");
        if (Object.keys(P.objects).some(function (k) { return P.objects[k].type === "abelt"; })) onMazeObjectSeen("abelt");
        if (Object.keys(P.objects).some(function (k) { return P.objects[k].type === "thorn"; })) onMazeObjectSeen("thorn");
      }
      function advToast(msg) {
        var t = document.createElement("div");
        t.className = "adv-toast"; t.textContent = msg; t.setAttribute("role", "status");
        ($("screenGame") || document.body).appendChild(t);
        window.setTimeout(function () { t.classList.add("is-out"); }, 1800);
        window.setTimeout(function () { if (t.parentNode) t.parentNode.removeChild(t); }, 2300);
      }

      // ---------- Sandıklar ----------
      function advCrateAt(g, x, y) {
        if (!g || !g.adv) return null;
        for (var i = 0; i < g.adv.crates.length; i += 1) { var c = g.adv.crates[i]; if (c.x === x && c.y === y) return c; }
        return null;
      }
      function advHeroAt(g, x, y, except) {
        for (var i = 0; i < g.heroes.length; i += 1) { if (i === except) continue; var p = heroPos(i); if (p.x === x && p.y === y) return true; }
        return false;
      }
      var ADV_IRON_SVG = '<svg viewBox="0 0 32 32"><rect x="4" y="6" width="24" height="22" rx="2.5" fill="#6c7896" stroke="#1d2233" stroke-width="1.6"/><rect x="4" y="6" width="24" height="5" rx="2" fill="#8d9ab8"/><path d="M4 17h24M16 6v22" stroke="#3c4660" stroke-width="2"/><circle cx="8" cy="10" r="1.3" fill="#2a3044"/><circle cx="24" cy="10" r="1.3" fill="#2a3044"/><circle cx="8" cy="24" r="1.3" fill="#2a3044"/><circle cx="24" cy="24" r="1.3" fill="#2a3044"/><path d="M7 14l4-3" stroke="#dfe6f5" stroke-width="1.4" stroke-linecap="round" opacity=".8"/></svg>';
      var ADV_ICE_SVG = '<svg viewBox="0 0 32 32"><rect x="3" y="4" width="26" height="25" rx="4" fill="#bfeaff" stroke="#2a6f9a" stroke-width="1.6"/><rect x="3" y="4" width="26" height="7" rx="3" fill="#e8f8ff"/><path d="M8 14l5 5M20 9l6 6M9 24l4-4" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/><path d="M22 20l3 5" stroke="#7fc8f0" stroke-width="1.4" stroke-linecap="round"/></svg>';
      function advMirrorSvg(m) {
        var line = m === "/" ? "M7 25 25 7" : "M7 7l18 18";
        return '<svg viewBox="0 0 32 32"><rect x="3" y="21" width="26" height="8" rx="2.5" fill="#4a3a6a" stroke="#1d1430" stroke-width="1.4"/><circle cx="16" cy="16" r="12" fill="#1d2252" stroke="#c9b6ff" stroke-width="1.8"/><path d="' + line + '" stroke="#e8f8ff" stroke-width="5.4" stroke-linecap="round"/><path d="' + line + '" stroke="#7fd8ff" stroke-width="2.2" stroke-linecap="round"/><circle cx="16" cy="16" r="2" fill="#fff"/></svg>';
      }
      function advRenderCrates(g) {
        if (!g || !g.adv || !g.board) return;
        var live = {};
        g.adv.crates.forEach(function (c) {
          live[c.id] = true;
          var el = g.adv.els[c.id];
          if (!el || el.parentNode !== mazeGrid) {
            el = document.createElement("span");
            el.className = "maze-actor adv-crate" + (c.heavy ? " is-iron" : "") + (c.mirror ? " is-mirror" : "") + (c.ice ? " is-ice" : "");
            el.setAttribute("aria-hidden", "true");
            el.innerHTML = '<span class="adv-crate-body">' + (c.mirror ? advMirrorSvg(c.mirror) : (c.ice ? ADV_ICE_SVG : (c.heavy ? ADV_IRON_SVG : BOX_SVG))) + "</span>";
            el.classList.add("no-anim");
            mazeGrid.appendChild(el);
            g.adv.els[c.id] = el;
            window.requestAnimationFrame(function () { window.requestAnimationFrame(function () { el.classList.remove("no-anim"); }); });
          }
          el.style.setProperty("--ax", c.x);
          el.style.setProperty("--ay", c.y);
          var o = g.objects[mazeKey(c.x, c.y)];
          el.classList.toggle("on-plate", Boolean(o && o.type === "pplate"));
        });
        Object.keys(g.adv.els).forEach(function (id) {
          if (live[id]) return;
          var el = g.adv.els[id];
          delete g.adv.els[id];
          if (el && el.parentNode) { el.classList.add("is-gone"); window.setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 420); }
        });
      }
      function advTryPush(g, c, dx, dy) {
        var gunes = heroIsGunes();
        if (c.ice) return advPushIce(g, c, dx, dy, gunes);
        if (c.heavy && !gunes) return { ok: false, msg: "🔩 Demir sandığı yalnız " + NM("gunes") + " itebilir" };
        var bx = c.x + dx, by = c.y + dy, bk = mazeKey(bx, by);
        if (!g.grid[by] || g.grid[by][bx] !== 0) return { ok: false, msg: "Sandık duvara dayandı" };
        if (advCrateAt(g, bx, by)) return { ok: false, msg: "İki sandık birden itilemez" };
        if (bx === g.goal.x && by === g.goal.y) return { ok: false, msg: "Kalbin üstüne sandık konmaz" };
        if (advHeroAt(g, bx, by, g.ctx)) return { ok: false, msg: "Önce diğer karakter çekilsin" };
        var o = g.objects[bk];
        if (o) {
          if (o.type === "pdoor" && !o.open) return { ok: false, msg: "Kapı kapalı" };
          if (o.type === "shard") return { ok: false, msg: "Elmasın üstüne sandık itilmez" };
          if (o.type === "water" && c.heavy) return { ok: false, msg: "Demir sandık batar! Suya yalnız tahta sandık itilebilir." };
          if (c.mirror && (o.type === "water" || o.type === "hole")) return { ok: false, msg: "Ayna kırılır! Suya ya da çukura itilmez" };
          if (o.type === "emitter" || o.type === "detector" || o.type === "fan") return { ok: false, msg: "Sandık oraya gitmez" };
          if (o.type === "aportal") {
            // sandık portaldan girer, öbür portaldan aynı yönde bir kare ileri çıkar
            if (!o.to) return { ok: false, msg: "Portal bağlı değil" };
            var ex = o.to.x + dx, ey = o.to.y + dy, ek = mazeKey(ex, ey), eo = g.objects[ek];
            if (!g.grid[ey] || g.grid[ey][ex] !== 0 || advCrateAt(g, ex, ey) || advHeroAt(g, ex, ey, -1) || (ex === g.goal.x && ey === g.goal.y)) return { ok: false, msg: "Portalın çıkışı kapalı" };
            if (eo && !((eo.type === "pdoor" && eo.open) || ["pplate", "hole", "water", "raft", "filled", "vine", "soil"].indexOf(eo.type) >= 0)) return { ok: false, msg: "Portalın çıkışı kapalı" };
            if (eo && (eo.type === "water" || eo.type === "hole") && c.mirror) return { ok: false, msg: "Ayna kırılır!" };
            if (eo && eo.type === "water" && c.heavy) return { ok: false, msg: "Demir sandık batar!" };
            spawnMazeBurst(bx, by, "spark", 10); spawnMazeBurst(o.to.x, o.to.y, "spark", 10);
            sound(500, .08, "sine"); window.setTimeout(function () { sound(900, .1, "sine"); }, 70);
            c.x = ex; c.y = ey;
            if (eo && eo.type === "hole") { g.objects[ek] = { type: "filled" }; g.adv.crates = g.adv.crates.filter(function (q) { return q !== c; }); showMazeFloatText("🌀 Çukur doldu!", ex, ey, "gold"); updateMazeCell(ex, ey); }
            else if (eo && eo.type === "water") { g.objects[ek] = { type: "raft" }; g.adv.crates = g.adv.crates.filter(function (q) { return q !== c; }); showMazeFloatText("🌀 Yüzen köprü!", ex, ey, "water"); updateMazeCell(ex, ey); }
            else showMazeFloatText("🌀 Işınlandı!", ex, ey, "gold");
            return { ok: true, stay: true };
          }
          if (o.type === "twall" && !o.open) return { ok: false, msg: "Duvar yukarıda" };
          if (g.mini && o.type === "rheart") { delete g.objects[bk]; if (typeof raceSpawnHeart === "function") raceSpawnHeart(); o = null; }
          else if (["pplate", "pdoor", "hole", "water", "raft", "filled", "ash", "twall", "vine", "soil"].indexOf(o.type) < 0) return { ok: false, msg: "Sandık oraya gitmez" };
        }
        c.x = bx; c.y = by;
        if (o && o.type === "hole") {
          g.objects[bk] = { type: "filled" };
          g.adv.crates = g.adv.crates.filter(function (q) { return q !== c; });
          spawnMazeBurst(bx, by, "ember", 10);
          showMazeFloatText("Çukur doldu! ✔", bx, by, "gold");
          sound(180, .14, "triangle"); window.setTimeout(function () { sound(320, .12, "triangle"); }, 90);
          announceMaze("Sandık çukura düştü, artık üstünden geçilebilir.");
        } else if (o && o.type === "water") {
          g.objects[bk] = { type: "raft" };
          g.adv.crates = g.adv.crates.filter(function (q) { return q !== c; });
          spawnMazeBurst(bx, by, "splash", 14);
          showMazeFloatText("Yüzen köprü! 🛶", bx, by, "water");
          sound(300, .1, "sine"); window.setTimeout(function () { sound(420, .12, "sine"); }, 80);
          announceMaze("Tahta sandık suda yüzüyor. " + NM("gunes") + " artık bu kareden geçebilir.");
        } else {
          sound(c.heavy ? 110 : 150, .07, "square");
          if (o && o.type === "pplate") { showMazeFloatText(ADV_COLOR_EMOJI[o.c] + " Plaka basılı", bx, by, "gold"); sound(520, .08, "triangle"); }
        }
        updateMazeCell(bx, by);
        return { ok: true };
      }

      // Buz bloğu: Güneş dokununca erir; Bulut itince engele kadar kayar. Suya girerse suyu dondurur, çukura girerse doldurur.
      function advIceBlocked(g, x, y) {
        if (!g.grid[y] || g.grid[y][x] !== 0) return true;
        if (advCrateAt(g, x, y)) return true;
        if (x === g.goal.x && y === g.goal.y) return true;
        if (advHeroAt(g, x, y, -1)) return true;
        var o = g.objects[mazeKey(x, y)];
        if (!o) return false;
        if (o.type === "pdoor" || o.type === "twall") return !o.open;
        return ["shard", "emitter", "detector", "aportal", "tlever", "fan"].indexOf(o.type) >= 0;
      }
      function advPushIce(g, c, dx, dy, gunes) {
        if (gunes) {
          g.adv.crates = g.adv.crates.filter(function (q) { return q !== c; });
          spawnMazeBurst(c.x, c.y, "splash", 14);
          showMazeFloatText("🔥 Buz eridi", c.x, c.y, "burn");
          sound(240, .12, "sine"); window.setTimeout(function () { sound(160, .14, "sine"); }, 90);
          announceMaze(NM("gunes") + " buz bloğunu eritti.");
          return { ok: true, stay: true };
        }
        if (advIceBlocked(g, c.x + dx, c.y + dy)) return { ok: false, msg: "Buz bloğu kımıldamıyor" };
        var x = c.x, y = c.y, guard = 0;
        while (guard < 40) {
          guard += 1;
          var nx = x + dx, ny = y + dy;
          if (advIceBlocked(g, nx, ny)) break;
          x = nx; y = ny;
          var o = g.objects[mazeKey(x, y)];
          if (o && o.type === "hole") {
            g.objects[mazeKey(x, y)] = { type: "filled" };
            g.adv.crates = g.adv.crates.filter(function (q) { return q !== c; });
            c.x = x; c.y = y; updateMazeCell(x, y);
            showMazeFloatText("Çukur doldu! ✔", x, y, "gold"); sound(320, .12, "triangle");
            return { ok: true };
          }
          if (o && o.type === "water") {
            g.objects[mazeKey(x, y)] = { type: "ice" };
            g.adv.crates = g.adv.crates.filter(function (q) { return q !== c; });
            c.x = x; c.y = y; updateMazeCell(x, y);
            spawnMazeBurst(x, y, "splash", 12);
            showMazeFloatText("❄️ Su dondu!", x, y, "water"); sound(1200, .08, "sine"); window.setTimeout(function () { sound(1500, .1, "sine"); }, 70);
            announceMaze("Buz bloğu suyu dondurdu: artık iki kahraman da üstünden kayarak geçebilir.");
            return { ok: true };
          }
        }
        c.x = x; c.y = y;
        sound(600, .06, "sine");
        return { ok: true };
      }

      // ---------- Saat Kulesi: şalter + açılıp kapanan duvarlar ----------
      function advTwallUp(g, o) { return Boolean((g.adv.tog[o.grp] || 0) === 1) === Boolean(o.inv); }
      function advToggle(g, grp, lx, ly) {
        var next = 1 - (g.adv.tog[grp] || 0), blocked = false;
        Object.keys(g.objects).forEach(function (k) {
          var o = g.objects[k];
          if (o.type !== "twall" || o.grp !== grp) return;
          var willUp = (next === 1) === Boolean(o.inv);
          if (!willUp) return;
          var p = k.split(",").map(Number);
          if (advCrateAt(g, p[0], p[1]) || advHeroAt(g, p[0], p[1], -1)) blocked = true;
        });
        if (blocked) { showMazeFloatText("⛔ Yükselecek bloğun üstü dolu", lx, ly, "info"); sound(170, .08, "square"); return false; }
        g.adv.tog[grp] = next;
        if (grp === "B") advRotatePortals(g);
        Object.keys(g.objects).forEach(function (k) {
          var o = g.objects[k], p = k.split(",").map(Number);
          if (o.type === "twall" && o.grp === grp) { o.open = !advTwallUp(g, o); updateMazeCell(p[0], p[1]); }
          if (o.type === "tlever" && o.grp === grp) { o.on = next === 1; updateMazeCell(p[0], p[1]); }
          if (o.type === "abelt" && grp === "B") updateMazeCell(p[0], p[1]);
          if (o.type === "fan" && o.switchable && grp === "A") updateMazeCell(p[0], p[1]);
        });
        showMazeFloatText((grp === "A" ? "🔴" : "🔵") + " Şalter " + (next ? "açık" : "kapalı"), lx, ly, "gold");
        sound(next ? 660 : 440, .07, "square"); window.setTimeout(function () { sound(next ? 990 : 330, .08, "square"); }, 70);
        announceMaze("Şalter çevrildi: bazı duvarlar yükseldi, bazıları indi.");
        return true;
      }
      function advRotatePortals(g) {
        var ps = g.adv && g.adv.portals;
        if (!ps) return;
        Object.keys(ps).forEach(function (pc) {
          var list = ps[pc]; if (!list || list.length < 3) return;
          list.forEach(function (p, i) { var o = g.objects[mazeKey(p.x, p.y)]; if (o) o.to = list[(i + (g.adv.tog.B ? 2 : 1)) % list.length]; });
        });
      }

      // ---------- Mıknatıs Madeni: Güneş demir sandığı kendine çeker, Bulut uzağa iter ----------
      function advRayFree(g, x, y, ray) {
        if (!g.grid[y] || g.grid[y][x] !== 0) return false;
        if (advHeroAt(g, x, y, -1)) return false;
        var o = g.objects[mazeKey(x, y)];
        if (!o) return true;
        if (ray && o.type === "water") return true;
        if (o.type === "pdoor" || o.type === "twall") return Boolean(o.open);
        return ["pplate", "filled", "raft", "ice"].indexOf(o.type) >= 0;
      }
      function advMagnet(g, dx, dy) {
        var hx = g.player.x, hy = g.player.y, x = hx + dx, y = hy + dy, dist = 1;
        while (advRayFree(g, x, y, true) && !advCrateAt(g, x, y) && dist < 30) { x += dx; y += dy; dist += 1; }
        var c = advCrateAt(g, x, y);
        g.facing = dy < 0 ? "up" : (dy > 0 ? "down" : (dx < 0 ? "left" : "right"));
        if (!c || !c.heavy) { showMazeFloatText("🧲 Metal yok", hx, hy, "info"); sound(160, .07, "square"); return false; }
        if (heroIsGunes()) {
          if (dist === 1) { showMazeFloatText("🧲 Zaten yanında", hx, hy, "info"); return false; }
          var tgo = g.objects[mazeKey(hx + dx, hy + dy)];
          if (tgo && tgo.type === "water") { showMazeFloatText("🧲 Sandık suya düşer!", hx, hy, "info"); return false; }
          c.x = hx + dx; c.y = hy + dy;
          showMazeFloatText("🧲 Çekildi!", c.x, c.y, "gold");
          sound(300, .08, "sawtooth"); window.setTimeout(function () { sound(520, .1, "sawtooth"); }, 60);
          announceMaze(NM("gunes") + " demir sandığı kendine çekti.");
          return true;
        }
        var bx = c.x, by = c.y, moved = false;
        while (true) {
          var nx = bx + dx, ny = by + dy, o = g.objects[mazeKey(nx, ny)];
          if (o && o.type === "hole" && g.grid[ny] && g.grid[ny][nx] === 0 && !advHeroAt(g, nx, ny, -1)) {
            g.objects[mazeKey(nx, ny)] = { type: "filled" };
            g.adv.crates = g.adv.crates.filter(function (q) { return q !== c; });
            updateMazeCell(nx, ny); showMazeFloatText("Çukur doldu! ✔", nx, ny, "gold");
            moved = true; break;
          }
          if (!advRayFree(g, nx, ny) || advCrateAt(g, nx, ny) || (nx === g.goal.x && ny === g.goal.y)) break;
          bx = nx; by = ny; moved = true;
        }
        if (!moved) { showMazeFloatText("🧲 Kımıldamadı", hx, hy, "info"); sound(160, .07, "square"); return false; }
        c.x = bx; c.y = by;
        sound(520, .08, "sawtooth"); window.setTimeout(function () { sound(300, .1, "sawtooth"); }, 60);
        announceMaze(NM("bulut") + " demir sandığı uzağa itti.");
        return true;
      }
      function advArmMagnet() {
        var g = mazeGame;
        if (!g || !g.adv || !g.adv.magnet || g.complete) return;
        if (g.online && g.online.role === "guest") { sendInput("g"); return; }
        g.adv.aim = g.adv.aim === (g.ctx + 1) ? false : g.ctx + 1;
        $("btnMagnet").classList.toggle("is-armed", Boolean(g.adv.aim));
        if (g.adv.aim) { showMazeFloatText(heroIsGunes() ? "🧲 Çekme: yön seç" : "🧲 İtme: yön seç", g.player.x, g.player.y, "gold"); sound(700, .05, "sine"); }
      }

      // ---------- Rüzgâr Vadisi: kırmızı şalter normal vantilatörleri kapatır, @ vantilatörünü tersine çevirir ----------
      function advFanDir(g, o) { return o.switchable && g.adv.tog.A === 1 ? [-o.d[0], -o.d[1]] : o.d; }
      function advWindBlock(g, x, y) {
        if (!g.grid[y] || g.grid[y][x] !== 0) return true;
        if (advCrateAt(g, x, y)) return true;
        var al = heroPos(1); if (al && al.x === x && al.y === y) return true;
        var o = g.objects[mazeKey(x, y)];
        if (!o) return false;
        if (o.type === "pdoor" || o.type === "twall") return !o.open;
        return ["emitter", "detector", "fan", "aportal", "tlever", "shard", "thorn", "seed"].indexOf(o.type) >= 0;
      }
      function advWindMap(g) {
        var w = {};
        var redOn = Boolean(g.adv.tog && g.adv.tog.A === 1);
        Object.keys(g.objects).forEach(function (k) {
          var o = g.objects[k];
          if (o.type !== "fan" || (redOn && !o.switchable)) return;
          var d = advFanDir(g, o);
          var p = k.split(",").map(Number), x = p[0], y = p[1];
          for (var i = 0; i < 30; i += 1) { x += d[0]; y += d[1]; if (advWindBlock(g, x, y)) break; w[mazeKey(x, y)] = d; }
        });
        return w;
      }
      function advBulutBlocked(g, x, y) {
        if (advWindBlock(g, x, y)) return true;
        var o = g.objects[mazeKey(x, y)];
        return Boolean(o && o.type === "hole");
      }
      function advBlow(g) {
        var w = advWindMap(g);
        g.adv.wind = w;
        var hp = heroPos(0), d = w[mazeKey(hp.x, hp.y)];
        if (!d) return false;
        var x = hp.x, y = hp.y, moved = false;
        for (var i = 0; i < 30; i += 1) { var nx = x + d[0], ny = y + d[1]; if (advBulutBlocked(g, nx, ny)) break; x = nx; y = ny; moved = true; }
        if (!moved) return false;
        if (g.ctx === 0) { g.player = { x: x, y: y }; g.prevCell = { x: x, y: y }; heroSave(); } else { g.heroes[0].x = x; g.heroes[0].y = y; g.heroes[0].prevCell = { x: x, y: y }; }
        showMazeFloatText("🌬️ Rüzgâr!", x, y, "water");
        sound(220, .12, "sine"); window.setTimeout(function () { sound(330, .1, "sine"); }, 80);
        return true;
      }
      function advWindClasses(g) {
        if (!g.board || !g.adv) return;
        var w = g.adv.wind || {};
        for (var yy = 0; yy < g.size; yy += 1) for (var xx = 0; xx < g.size; xx += 1) {
          var cell = g.board.cells[yy * g.size + xx], d = w[mazeKey(xx, yy)];
          var want = d ? (d[0] > 0 ? "wind-r" : d[0] < 0 ? "wind-l" : d[1] < 0 ? "wind-u" : "wind-d") : "";
          ["wind-r", "wind-l", "wind-u", "wind-d"].forEach(function (c) { if (c !== want) cell.classList.remove(c); });
          if (want) cell.classList.add(want);
        }
      }

      // ---------- Sihirli Bahçe: Bulut tohumu sular (sarmaşık çukurların üstünde köprü olur), Güneş dikeni yakar (ateş bitişik diken ve sarmaşıklara yayılır) ----------
      function advWater(g, x, y, dx, dy) {
        var k = mazeKey(x, y);
        g.objects[k] = { type: "soil" };
        var nx = x + dx, ny = y + dy, n = 0;
        while (n < 30) {
          var o = g.objects[mazeKey(nx, ny)];
          if (!o || o.type !== "hole" || !g.grid[ny] || g.grid[ny][nx] !== 0) break;
          g.objects[mazeKey(nx, ny)] = { type: "vine" };
          nx += dx; ny += dy; n += 1;
        }
        showMazeFloatText(n ? "🌿 Sarmaşık köprü!" : "💧 Sulandı", x, y, "water");
        spawnMazeBurst(x, y, "spark", 10);
        sound(523, .08, "sine"); window.setTimeout(function () { sound(784, .1, "sine"); }, 70);
        return true;
      }
      function advBurnSet(g, x, y) {
        var seen = {}, q = [[x, y]], out = [];
        seen[mazeKey(x, y)] = true;
        while (q.length) {
          var p = q.shift(); out.push(p);
          [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(function (d) {
            var ax = p[0] + d[0], ay = p[1] + d[1], ak = mazeKey(ax, ay), o = g.objects[ak];
            if (seen[ak] || !o || (o.type !== "thorn" && o.type !== "vine")) return;
            seen[ak] = true; q.push([ax, ay]);
          });
        }
        return out;
      }
      function advBurn(g, x, y) {
        var set = advBurnSet(g, x, y);
        for (var i = 0; i < set.length; i += 1) {
          var p = set[i];
          if (advCrateAt(g, p[0], p[1]) || advHeroAt(g, p[0], p[1], -1)) return { ok: false, msg: "🔥 Ateş yayılacak ama sarmaşıkta biri var!" };
        }
        set.forEach(function (p) {
          var k = mazeKey(p[0], p[1]), o = g.objects[k];
          g.objects[k] = o.type === "vine" ? { type: "hole" } : { type: "ash" };
          spawnMazeBurst(p[0], p[1], "spark", 6);
        });
        showMazeFloatText("🔥 Yandı!", x, y, "gold");
        sound(160, .12, "sawtooth"); window.setTimeout(function () { sound(110, .14, "sawtooth"); }, 90);
        return { ok: true };
      }

      // ---------- Yıldız İstasyonu: taşıyıcı bantlar kahramanı bandın sonuna kadar taşır. 🔵 şalter bütün bantları ters çevirir ----------
      function advBeltDir(g, o) { var grp = o && o.grp, r = g.adv && g.adv.tog && g.adv.tog[grp || "B"] === 1; return r ? [-o.d[0], -o.d[1]] : o.d; }
      function advBeltFree(g, x, y, gunes) {
        if (!g.grid[y] || g.grid[y][x] !== 0) return false;
        if (advCrateAt(g, x, y)) return false;
        var o = g.objects[mazeKey(x, y)];
        if (!o) return true;
        if (o.type === "pdoor" || o.type === "twall") return o.open;
        if (o.type === "water") return !gunes;
        return ["hole", "emitter", "detector", "fan", "aportal", "tlever", "thorn", "seed"].indexOf(o.type) < 0;
      }
      function advBelt(g) {
        var i = g.ctx, hp = heroPos(i), o = g.objects[mazeKey(hp.x, hp.y)];
        if (!o || o.type !== "abelt") return false;
        var x = hp.x, y = hp.y, moved = false, gunes = heroIsGunes();
        for (var n = 0; n < 40; n += 1) {
          var b = g.objects[mazeKey(x, y)];
          if (!b || b.type !== "abelt") break;
          var d = advBeltDir(g, b), nx = x + d[0], ny = y + d[1];
          if (!advBeltFree(g, nx, ny, gunes)) break;
          x = nx; y = ny; moved = true;
        }
        if (!moved) return false;
        g.player = { x: x, y: y }; g.prevCell = { x: x, y: y }; heroSave();
        var lo = g.objects[mazeKey(x, y)];
        if (lo && lo.type === "shard") applyMazeCellEffects(x, y);
        showMazeFloatText("⚙️ Bant", x, y, "info");
        sound(300, .06, "triangle"); window.setTimeout(function () { sound(360, .06, "triangle"); }, 60);
        return true;
      }

      // ---------- Plakalar ve kapılar: plakanın hepsi basılıysa (sandık ya da kahraman) kapı açık ----------
      function advTrace(g) {
        var beam = {}, lit = {};
        Object.keys(g.objects).forEach(function (ek) {
          var eo = g.objects[ek];
          if (eo.type !== "emitter") return;
          var xy = ek.split(",").map(Number), x = xy[0], y = xy[1], d = eo.d.slice();
          for (var guard = 0; guard < 200; guard += 1) {
            x += d[0]; y += d[1];
            if (!g.grid[y] || g.grid[y][x] !== 0) break;
            var k = mazeKey(x, y), o = g.objects[k], c = advCrateAt(g, x, y);
            if (o && o.type === "pdoor" && !o.open) break;
            if (o && o.type === "twall" && !o.open) break;
            if (o && o.type === "emitter") break;
            if (c && !c.mirror) break;
            if (c && c.mirror) { beam[k] = "m"; d = c.mirror === "/" ? [-d[1], -d[0]] : [d[1], d[0]]; continue; }
            if (o && o.type === "detector") { lit[k] = true; beam[k] = "d"; break; }
            if (o && o.type === "aportal" && o.to) { beam[k] = "m"; x = o.to.x; y = o.to.y; beam[mazeKey(x, y)] = "m"; continue; }
            var axis = d[0] ? "h" : "v";
            beam[k] = beam[k] && beam[k] !== axis && beam[k] !== "m" ? "hv" : (beam[k] === "m" ? "m" : axis);
          }
        });
        return { beam: beam, lit: lit };
      }
      function advSyncDoors(g) {
        if (!g || !g.adv) return;
        for (var pass = 0; pass < 3; pass += 1) { if (!advSyncOnce(g, pass === 2)) break; }
      }
      function advSyncOnce(g, last) {
        var occupied = function (x, y) { return Boolean(advCrateAt(g, x, y)) || advHeroAt(g, x, y, -1); };
        var tr = advTrace(g);
        g.beam = Object.keys(tr.beam).length ? tr.beam : null;
        var color = {};
        Object.keys(g.objects).forEach(function (k) {
          var o = g.objects[k];
          if (o.type !== "detector") return;
          var on = Boolean(tr.lit[k]);
          if (o.lit !== on) { o.lit = on; if (g.board) updateMazeCell.apply(null, k.split(",").map(Number)); if (on) { sound(988, .08, "triangle"); } }
          if (!(o.c in color)) color[o.c] = true;
          if (!on) color[o.c] = false;
        });
        Object.keys(g.objects).forEach(function (k) {
          var o = g.objects[k];
          if (o.type !== "pplate") return;
          var p = k.split(",").map(Number), on = occupied(p[0], p[1]);
          if (o.on !== on) { o.on = on; if (g.board) updateMazeCell(p[0], p[1]); }
          if (!(o.c in color)) color[o.c] = true;
          if (!on) color[o.c] = false;
        });
        var opened = 0, closed = 0;
        Object.keys(g.objects).forEach(function (k) {
          var o = g.objects[k];
          if (o.type !== "pdoor") return;
          var p = k.split(",").map(Number), open = Boolean(color[o.c]) || occupied(p[0], p[1]);
          if (o.open !== open) { o.open = open; if (open) opened += 1; else closed += 1; if (g.board) updateMazeCell(p[0], p[1]); }
        });
        if (opened) { sound(620, .07, "triangle"); window.setTimeout(function () { sound(880, .09, "triangle"); }, 60); }
        else if (closed) sound(200, .08, "square");
        if (g.board) for (var yy = 0; yy < g.size; yy += 1) for (var xx = 0; xx < g.size; xx += 1) { var cell = g.board.cells[yy * g.size + xx]; var want = g.beam && g.beam[mazeKey(xx, yy)]; var has = (cell.className.match(/\bbeam-(\w+)/) || [])[1]; if ((want || null) !== (has || null)) updateMazeCell(xx, yy); }
        return opened + closed > 0;
      }

      // ---------- Geri al ----------
      function advSnap(g) {
        heroSave();
        return {
          heroes: g.heroes.map(function (h) { return { x: h.x, y: h.y, wet: h.wet || 0, facing: h.facing, ring: JSON.parse(JSON.stringify(h.ring || {})), prevCell: h.prevCell ? { x: h.prevCell.x, y: h.prevCell.y } : null }; }),
          ctx: g.ctx, activeHero: g.activeHero || 0,
          objects: JSON.parse(JSON.stringify(g.objects)),
          crates: g.adv.crates.map(function (c) { return { id: c.id, x: c.x, y: c.y, heavy: c.heavy, mirror: c.mirror, ice: c.ice }; }),
          shards: g.shards, gemBag: g.gemBag, keys: g.keys, tog: JSON.parse(JSON.stringify(g.adv.tog || {}))
        };
      }
      function advSig(s) { return JSON.stringify([s.heroes.map(function (h) { return [h.x, h.y]; }), s.crates.map(function (c) { return [c.id, c.x, c.y]; }), s.shards, s.tog]); }
      function advUndo() {
        var g = mazeGame;
        if (!g || !g.adv || g.complete || g.transitioning || g.online || g.race) return;
        var s = g.adv.undo.pop();
        if (!s) { advToast("Geri alınacak hamle yok"); return; }
        g.adv.undoN = (g.adv.undoN || 0) + 1;
        g.objects = s.objects;
        g.adv.crates = s.crates;
        if (s.tog) g.adv.tog = s.tog;
        g.shards = s.shards; g.gemBag = s.gemBag; g.keys = s.keys;
        s.heroes.forEach(function (h, i) { var t = g.heroes[i]; t.x = h.x; t.y = h.y; t.wet = h.wet; t.facing = h.facing; t.ring = h.ring; t.prevCell = h.prevCell; });
        g.ctx = null;
        heroUse(s.ctx);
        g.activeHero = s.activeHero;
        syncSwapButton();
        advSyncDoors(g);
        g.heroes.forEach(function (h) { if (h.els && h.els.actor) { h.els.actor.classList.add("no-anim"); } });
        renderMazeGrid();
        window.requestAnimationFrame(function () { window.requestAnimationFrame(function () { g.heroes.forEach(function (h) { if (h.els && h.els.actor) h.els.actor.classList.remove("no-anim"); }); }); });
        updateMazeHud();
        sound(520, .05, "sine"); window.setTimeout(function () { sound(390, .06, "sine"); }, 50);
        announceMaze("Son hamle geri alındı.");
      }
      function syncAdvButtons() {
        var g = mazeGame, b = $("btnUndo");
        if (!b) return;
        b.hidden = !(g && g.adv) || Boolean(g && (g.online || g.race));
        var mb = $("btnMagnet");
        if (mb) { mb.hidden = !(g && g.adv && g.adv.magnet); mb.classList.toggle("is-armed", Boolean(g && g.adv && g.adv.aim)); mb.dataset.mode = g && g.adv && g.adv.magnet ? (heroIsGunes() ? "pull" : "push") : ""; }
        if (g && g.adv) { b.disabled = !g.adv.undo.length || g.complete; $("undoCount").textContent = g.adv.undo.length ? String(Math.min(99, g.adv.undo.length)) : ""; }
      }

      // ---------- Motor sarmalayıcıları ----------
      var baseModeLevelAdv = getMazeModeLevel;
      getMazeModeLevel = function (level, mode) {
        var d = baseModeLevelAdv(level, mode);
        if (advPending) { d = Object.assign({}, d, { size: advPending.size, vision: 99, wallPenalty: 0 }); }
        return d;
      };
      var baseStageAdv = getMazeStage;
      getMazeStage = function (level) {
        if (level > 100 && level <= 200 && !customActive) return advStageFor(level);
        return baseStageAdv(level);
      };
      var baseStageIconAdv = stageIcon;
      stageIcon = function (level) {
        if (level > 100 && level <= 200) { var w = advWorldOf(level); return level % 10 === 0 ? "🏆" : w.icon; }
        return baseStageIconAdv(level);
      };
      var baseAbilityAdv = mazeAbility;
      mazeAbility = function (g) { if (g && (g.adv || g.kind === "adv") && g.kind !== "mini" && !g.race) return { id: "adv_dash", icon: "💨", t: "İleri atıl" }; return baseAbilityAdv(g); };
      var baseUseAbilityAdv = useMazeAbility;
      useMazeAbility = function () {
        var g = mazeGame;
        if (!g || !g.adv) return baseUseAbilityAdv();
        if ((g.abilityLeft || 0) <= 0 || g.complete || g.transitioning) return false;
        var d = g.facing === "up" ? [0, -1] : (g.facing === "down" ? [0, 1] : (g.facing === "left" ? [-1, 0] : [1, 0]));
        var before = advSig(advSnap(g));
        g.abilityLeft -= 1;
        for (var n = 0; n < 2; n += 1) moveMazePlayer(d[0], d[1]);
        if (advSig(advSnap(g)) === before) g.abilityLeft += 1;
        else { showMazeFloatText("💨 Atılma!", g.player.x, g.player.y, "water"); sound(520, .08, "sine"); }
        syncAbilityButton();
        return true;
      };
      var baseStartRunAdv = startRun;
      startRun = function (cfg) {
        screenGame.classList.toggle("is-adv", Boolean(cfg && cfg.kind === "adv"));
        if (cfg && cfg.kind === "adv") store.season = "adv"; else if (cfg && cfg.kind === "campaign") store.season = "s1";
        return baseStartRunAdv(cfg);
      };
      var baseStartLevelAdv = startMazeLevel;
      startMazeLevel = function (level) { if (level > 100 && level <= 200) { advStart(level); return; } return baseStartLevelAdv(level); };
      var baseCanEnterAdv = mazeCanEnter;
      mazeCanEnter = function (x, y) {
        var g = mazeGame;
        if (g && g.adv) {
          if (advCrateAt(g, x, y)) return false;
          var o = mazeObjAt(x, y);
          if (o && o.type === "pdoor" && !o.open) return false;
          if (o && o.type === "hole") return false;
          if (o && (o.type === "emitter" || o.type === "detector" || o.type === "aportal" || o.type === "fan" || o.type === "thorn" || o.type === "seed")) return false;
          if (o && o.type === "twall" && !o.open) return false;
        }
        return baseCanEnterAdv(x, y);
      };
      var baseObjSvgAdv = mazeObjSvg;
      mazeObjSvg = function (type, obj) {
        if (type === "pplate") { var h = ADV_COLOR_HEX[obj && obj.c] || "#3ad07a", on = obj && obj.on; return '<svg viewBox="0 0 32 32"><rect x="4" y="4" width="24" height="24" rx="5" fill="#1b1f36" stroke="' + h + '" stroke-width="2"/><rect x="8" y="' + (on ? 10 : 8) + '" width="16" height="' + (on ? 12 : 14) + '" rx="3.5" fill="' + h + '" opacity="' + (on ? .95 : .55) + '"/><rect x="10" y="' + (on ? 12 : 10) + '" width="12" height="3" rx="1.5" fill="#fff" opacity=".45"/></svg>'; }
        if (type === "pdoor") {
          var hd = ADV_COLOR_HEX[obj && obj.c] || "#3ad07a";
          if (obj && obj.open) return '<svg viewBox="0 0 32 32"><rect x="2" y="2" width="28" height="28" rx="4" fill="none" stroke="' + hd + '" stroke-width="2" stroke-dasharray="4 3" opacity=".7"/><path d="M4 4h4M24 4h4M4 28h4M24 28h4" stroke="' + hd + '" stroke-width="2.4" stroke-linecap="round"/></svg>';
          return '<svg viewBox="0 0 32 32"><rect x="2" y="2" width="28" height="28" rx="4" fill="#141626" stroke="' + hd + '" stroke-width="2.4"/><path d="M8 4v24M13.3 4v24M18.7 4v24M24 4v24" stroke="' + hd + '" stroke-width="2.6" stroke-linecap="round"/><rect x="10" y="12" width="12" height="8" rx="2" fill="#141626" stroke="' + hd + '" stroke-width="1.6"/><rect x="13" y="14.5" width="6" height="3" rx="1.2" fill="' + hd + '"/></svg>';
        }
        if (type === "detector" && obj && obj.c) { var hc = ADV_COLOR_HEX[obj.c] || "#ffd34d", lit = obj.lit; return '<svg viewBox="0 0 32 32"><path d="M16 2l12 8.5v11L16 30 4 21.5v-11z" fill="' + (lit ? "#fff3b0" : "#262a4e") + '" stroke="' + hc + '" stroke-width="2.4"/><circle cx="16" cy="16" r="6" fill="' + (lit ? "#fff" : "#141733") + '" stroke="' + hc + '" stroke-width="2"/><circle cx="16" cy="16" r="2.6" fill="' + (lit ? "#ffd34d" : hc) + '"/></svg>'; }
        if (type === "emitter" && mazeGame && mazeGame.adv) { var rot = { "1,0": 0, "0,1": 90, "-1,0": 180, "0,-1": 270 }[(obj && obj.d || [1, 0]).join(",")] || 0; return '<svg viewBox="0 0 32 32"><rect x="3" y="3" width="26" height="26" rx="6" fill="#2a2450" stroke="#ffd34d" stroke-width="2"/><circle cx="16" cy="16" r="7" fill="#fff3a0"/><circle cx="16" cy="16" r="3.4" fill="#fff"/><g transform="rotate(' + rot + ' 16 16)"><path d="M25 16l6-5v10z" fill="#ffd34d"/></g></svg>'; }
        if (type === "aportal") { var ph = ADV_PORTAL_HEX[obj && obj.who] || "#e8e6ff"; return '<svg viewBox="0 0 32 32"><defs><radialGradient id="apg' + (obj && obj.who) + '"><stop offset="0" stop-color="#fff"/><stop offset=".45" stop-color="' + ph + '"/><stop offset="1" stop-color="#1a1440"/></radialGradient></defs><ellipse cx="16" cy="16" rx="12.5" ry="14" fill="url(#apg' + (obj && obj.who) + ')" stroke="' + ph + '" stroke-width="2"/><path d="M16 7c5 0 8 4 7 8s-5 6-8 4-2-6 1-6" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" opacity=".85"/><text x="16" y="29.5" text-anchor="middle" font-size="7" font-weight="900" fill="#fff">' + (obj && obj.pair || "") + '</text></svg>'; }
        if (type === "twall") {
          var tc = obj && obj.grp === "B" ? "#2bb6ff" : "#ff5a6a";
          if (obj && obj.open) return '<svg viewBox="0 0 32 32"><rect x="3" y="3" width="26" height="26" rx="4" fill="none" stroke="' + tc + '" stroke-width="1.6" stroke-dasharray="3 3" opacity=".7"/><rect x="9" y="13" width="14" height="6" rx="2" fill="' + tc + '" opacity=".35"/></svg>';
          return '<svg viewBox="0 0 32 32"><rect x="1.5" y="1.5" width="29" height="29" rx="4" fill="#2a2338" stroke="' + tc + '" stroke-width="2.4"/><rect x="5" y="5" width="22" height="9" rx="2" fill="' + tc + '" opacity=".85"/><rect x="5" y="17" width="22" height="10" rx="2" fill="' + tc + '" opacity=".55"/><path d="M8 9.5h16M8 22h16" stroke="#fff" stroke-width="1.2" opacity=".5"/></svg>';
        }
        if (type === "tlever") {
          var lc = obj && obj.grp === "B" ? "#2bb6ff" : "#ff5a6a", on = obj && obj.on;
          return '<svg viewBox="0 0 32 32"><rect x="5" y="20" width="22" height="8" rx="3" fill="#3a3350" stroke="#1a1428" stroke-width="1.4"/><path d="M16 22 ' + (on ? "25 7" : "7 7") + '" stroke="#d8d4ea" stroke-width="3" stroke-linecap="round"/><circle cx="' + (on ? 25 : 7) + '" cy="7" r="4.2" fill="' + lc + '" stroke="#fff" stroke-width="1.4"/><circle cx="16" cy="22" r="2.6" fill="#1a1428"/></svg>';
        }
        if (type === "fan") { var fd = obj && mazeGame && mazeGame.adv ? advFanDir(mazeGame, obj) : (obj && obj.d) || [1, 0], fr = { "1,0": 0, "0,1": 90, "-1,0": 180, "0,-1": 270 }[fd.join(",")] || 0, off = mazeGame && mazeGame.adv && mazeGame.adv.tog && mazeGame.adv.tog.A === 1 && !(obj && obj.switchable); return '<svg viewBox="0 0 32 32"><rect x="2" y="2" width="28" height="28" rx="6" fill="#2a3a4a" stroke="#9adcff" stroke-width="2"/><g transform="rotate(' + fr + ' 16 16)"><g class="' + (off ? "" : "fan-blades") + '" style="transform-origin:16px 16px"><path d="M16 16c-2-6 0-10 3-10s2 6-3 10ZM16 16c6-2 10 0 10 3s-6 2-10-3ZM16 16c2 6 0 10-3 10s-2-6 3-10ZM16 16c-6 2-10 0-10-3s6-2 10 3Z" fill="#cfeeff"/></g><circle cx="16" cy="16" r="2.4" fill="#2a3a4a"/><path d="M27 16l3-3v6z" fill="' + (off ? "#556" : "#9adcff") + '"/></g></svg>'; }
        if (type === "abelt") { var bd = mazeGame && mazeGame.adv ? advBeltDir(mazeGame, obj || { d: [1, 0] }) : (obj && obj.d) || [1, 0]; var br = { "1,0": 0, "0,1": 90, "-1,0": 180, "0,-1": 270 }[bd.join(",")] || 0; return '<svg viewBox="0 0 32 32" style="overflow:hidden"><rect x="1" y="3" width="30" height="26" rx="4" fill="#2a2f45" stroke="#7a86b8" stroke-width="1.4"/><g transform="rotate(' + br + ' 16 16)"><g class="belt-move"><path d="M3 10l6 6-6 6M12 10l6 6-6 6M21 10l6 6-6 6M30 10l6 6-6 6M-6 10l6 6-6 6" fill="none" stroke="#ffd36a" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></g></g><rect x="1" y="3" width="30" height="3" fill="#4a5378"/><rect x="1" y="26" width="30" height="3" fill="#4a5378"/></svg>'; }
        if (type === "thorn") return '<svg viewBox="0 0 32 32"><ellipse cx="16" cy="25" rx="12" ry="4" fill="#1a2a14" opacity=".55"/><path d="M5 25c2-8 5-12 11-14 6 2 9 6 11 14Z" fill="#3f6a2a" stroke="#1d3512" stroke-width="1.4"/><path d="M9 22c2-5 4-7 7-8M23 22c-2-5-4-7-7-8M16 25V12" stroke="#2a4a1a" stroke-width="1.4" fill="none"/><path d="M7 18l-3-2 4 0ZM25 18l3-2-4 0ZM12 13l-2-4 3 3ZM20 13l2-4-3 3ZM16 10l0-5 1.5 5Z" fill="#e8dcb0" stroke="#6a5a30" stroke-width=".6"/><circle cx="11" cy="20" r="1.6" fill="#c23a5a"/><circle cx="21" cy="19" r="1.6" fill="#c23a5a"/></svg>';
        if (type === "seed") return '<svg viewBox="0 0 32 32"><ellipse cx="16" cy="24" rx="11" ry="5" fill="#5a3a22" stroke="#2a1a0a" stroke-width="1.2"/><ellipse cx="16" cy="22.5" rx="8" ry="2.6" fill="#7a5032"/><path d="M16 22c0-5 0-8 1-11" stroke="#4aa83a" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M17 13c3-4 8-3 9-2-2 3-6 4-9 2ZM16.5 16c-3-3-7-2-8-1 2 3 5 3 8 1Z" fill="#7ad85a" stroke="#2a6a1a" stroke-width=".8"/><circle cx="24" cy="7" r="1.6" fill="#9adcff"/><circle cx="21" cy="5" r="1.1" fill="#9adcff"/></svg>';
        if (type === "vine") return '<svg viewBox="0 0 32 32"><rect x="2" y="2" width="28" height="28" rx="5" fill="#0c1410"/><path d="M0 12C8 8 12 20 20 14S28 10 32 12M0 20c8-4 12 8 20 2s8-4 12-2" stroke="#3f8a2a" stroke-width="4" fill="none"/><path d="M0 12C8 8 12 20 20 14S28 10 32 12M0 20c8-4 12 8 20 2s8-4 12-2" stroke="#7ad85a" stroke-width="1.4" fill="none"/><path d="M8 11c-2-3 0-5 2-5 0 2-1 4-2 5ZM22 15c2 3 0 5-2 5 0-2 1-4 2-5ZM14 21c-1 3-4 3-5 2 1-2 3-2 5-2Z" fill="#8ae86a"/></svg>';
        if (type === "soil") return '<svg viewBox="0 0 32 32"><ellipse cx="16" cy="22" rx="10" ry="4" fill="#5a3a22" opacity=".75"/><path d="M16 21c0-4 1-7 3-9" stroke="#4aa83a" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M19 12c3-3 7-2 8-1-2 3-5 3-8 1Z" fill="#7ad85a"/><circle cx="12" cy="19" r="2" fill="#ff8ab0"/><circle cx="12" cy="19" r=".8" fill="#ffe27a"/></svg>';
        if (type === "raft") return '<svg viewBox="0 0 32 32"><rect x="1" y="1" width="30" height="30" rx="4" fill="#1f6fb0"/><path d="M2 9c4-2 8 2 12 0s8-2 12 0 4 1 4 1M2 24c4-2 8 2 12 0s8-2 12 0" stroke="#7fd8ff" stroke-width="1.4" fill="none" opacity=".7"/><rect x="5" y="8" width="22" height="16" rx="2" fill="#c8893e" stroke="#4a2a0a" stroke-width="1.4"/><path d="M5 13.3h22M5 18.6h22" stroke="#8a5420" stroke-width="1.3"/><path d="M9 8v16M23 8v16" stroke="#6a3a10" stroke-width="1.6"/></svg>';
        if (type === "filled") return '<svg viewBox="0 0 32 32"><rect x="3" y="3" width="26" height="26" rx="4" fill="#5a4030" opacity=".55"/><rect x="6" y="6" width="20" height="20" rx="2" fill="#a8743a" stroke="#4a2a0a" stroke-width="1.2" opacity=".85"/><path d="M6 12.6h20M6 19.3h20M12.6 6v20M19.3 6v20" stroke="#6a3a10" stroke-width="1" opacity=".7"/></svg>';
        return baseObjSvgAdv(type, obj);
      };
      var baseMoveAdv = moveMazePlayer;
      moveMazePlayer = function (dx, dy) {
        var g = mazeGame;
        if (!g || !g.adv || g.complete || g.paused || g.transitioning || g.lavaJumping || mazeGameView.hidden) return baseMoveAdv(dx, dy);
        var snap = advSnap(g), before = advSig(snap);
        if (g.adv.aim && g.adv.aim === g.ctx + 1) {
          g.adv.aim = false; $("btnMagnet").classList.remove("is-armed");
          if (!g.started) { g.started = true; dismissMazeBanner(); if (g.readyChip && g.readyChip.parentNode) g.readyChip.parentNode.removeChild(g.readyChip); g.readyChip = null; }
          if (advMagnet(g, dx, dy)) { advSyncDoors(g); renderMazeGrid(); updateMazeHud(); if (advSig(advSnap(g)) !== before) { g.adv.undo.push(snap); if (g.adv.undo.length > 600) g.adv.undo.shift(); } syncAdvButtons(); }
          else renderMazeGrid();
          return;
        }
        var x = g.player.x + dx, y = g.player.y + dy;
        var bump = function (msg, fx, fy) {
          g.facing = dy < 0 ? "up" : (dy > 0 ? "down" : (dx < 0 ? "left" : "right"));
          renderMazeGrid(); bumpMazeActor(dx, dy);
          if (msg) showMazeFloatText(msg, fx, fy, "info");
          sound(170, .06, "square");
          if (msg) announceMaze(msg);
        };
        if (!g.grid[y] || g.grid[y][x] !== 0) { bump(null); return; }
        var o = mazeObjAt(x, y);
        if (o && o.type === "hole") { bump("🕳️ Çukur! Bir sandıkla doldur", x, y); return; }
        if (o && (o.type === "thorn" || o.type === "seed")) {
          var gardenOk = false;
          if (o.type === "thorn") {
            if (!heroIsGunes()) { bump("🌵 Diken! Yalnız " + NM("gunes") + " yakabilir", x, y); return; }
            var br = advBurn(g, x, y);
            if (!br.ok) { bump(br.msg, x, y); return; }
            gardenOk = true;
          } else {
            if (heroIsGunes()) { bump("🌱 Tohum: " + NM("bulut") + " sulayabilir", x, y); return; }
            gardenOk = advWater(g, x, y, dx, dy);
          }
          if (gardenOk) {
            if (!g.started) { g.started = true; dismissMazeBanner(); if (g.readyChip && g.readyChip.parentNode) g.readyChip.parentNode.removeChild(g.readyChip); g.readyChip = null; }
            g.facing = dy < 0 ? "up" : (dy > 0 ? "down" : (dx < 0 ? "left" : "right"));
            advSyncDoors(g); advBlow(g); advSyncDoors(g); renderMazeGrid(); updateMazeHud();
            g.adv.undo.push(snap); if (g.adv.undo.length > 600) g.adv.undo.shift();
            syncAdvButtons();
          }
          return;
        }
        if (o && o.type === "fan") { bump("🌬️ Vantilatör", x, y); return; }
        if (o && (o.type === "emitter" || o.type === "detector")) { bump(o.type === "emitter" ? "🔦 Işık kaynağı" : "💠 Işık sensörü: ışını buraya yansıt", x, y); return; }
        if (o && o.type === "pdoor" && !o.open) { bump(ADV_COLOR_EMOJI[o.c] + " Kapalı! Aynı renk plakalar basılı olmalı", x, y); return; }
        if (o && o.type === "twall" && !o.open) { bump("🧱 Duvar yukarıda: şalteri çevir", x, y); return; }
        if (o && o.type === "aportal") {
          var mine = o.who === "both" || (o.who === "gunes") === heroIsGunes();
          if (!mine) { bump((o.who === "gunes" ? "🟠 Bu portal yalnız " + NM("gunes") : "🔵 Bu portal yalnız " + NM("bulut")) + " içindir", x, y); return; }
          if (!o.to || advCrateAt(g, o.to.x, o.to.y)) { bump("🌀 Portalın öbür ucu kapalı", x, y); return; }
        }
        var c = advCrateAt(g, x, y);
        if (c) {
          var res = advTryPush(g, c, dx, dy);
          if (!res.ok) { bump(res.msg, x, y); return; }
          if (!g.started) { g.started = true; dismissMazeBanner(); if (g.readyChip && g.readyChip.parentNode) g.readyChip.parentNode.removeChild(g.readyChip); g.readyChip = null; }
          if (res.stay) {
            g.facing = dy < 0 ? "up" : (dy > 0 ? "down" : (dx < 0 ? "left" : "right"));
            advSyncDoors(g); renderMazeGrid(); updateMazeHud();
            if (advSig(advSnap(g)) !== before) { g.adv.undo.push(snap); if (g.adv.undo.length > 600) g.adv.undo.shift(); }
            syncAdvButtons();
            return;
          }
        }
        baseMoveAdv(dx, dy);
        if (mazeGame !== g) return;
        var po = g.objects[mazeKey(g.player.x, g.player.y)];
        if (po && po.type === "aportal" && po.to && (g.player.x !== snap.heroes[g.ctx].x || g.player.y !== snap.heroes[g.ctx].y)) {
          var fx = g.player.x, fy = g.player.y;
          g.player = { x: po.to.x, y: po.to.y };
          g.prevCell = { x: po.to.x, y: po.to.y };
          heroSave();
          spawnMazeBurst(fx, fy, "spark", 12); spawnMazeBurst(po.to.x, po.to.y, "spark", 12);
          sound(420, .08, "sine"); window.setTimeout(function () { sound(840, .1, "sine"); }, 60);
          var act = g.heroes[g.ctx] && g.heroes[g.ctx].els && g.heroes[g.ctx].els.actor;
          if (act) { act.classList.add("no-anim"); window.setTimeout(function () { act.classList.remove("no-anim"); }, 60); }
          renderMazeGrid();
          applyMazeCellEffects(po.to.x, po.to.y);
        }
        var lv = g.objects[mazeKey(g.player.x, g.player.y)];
        if (lv && lv.type === "tlever" && (g.player.x !== snap.heroes[g.ctx].x || g.player.y !== snap.heroes[g.ctx].y)) advToggle(g, lv.grp, g.player.x, g.player.y);
        advSyncDoors(g);
        if (advBelt(g)) { advSyncDoors(g); renderMazeGrid(); var lv2 = g.objects[mazeKey(g.player.x, g.player.y)]; if (lv2 && lv2.type === "tlever") { advToggle(g, lv2.grp, g.player.x, g.player.y); advSyncDoors(g); renderMazeGrid(); } }
        if (advBlow(g)) { advSyncDoors(g); renderMazeGrid(); }
        advRenderCrates(g);
        var after = advSig(advSnap(g));
        if (after !== before && !g.race) { g.adv.undo.push(snap); if (g.adv.undo.length > 600) g.adv.undo.shift(); }
        syncAdvButtons();
      };
      var baseTraceAdv = mazeTraceBeam;
      mazeTraceBeam = function (g, act) { if (g && g.adv) return; return baseTraceAdv(g, act); };
      var baseRenderAdv = renderMazeGrid;
      renderMazeGrid = function () { baseRenderAdv(); var g = mazeGame; if (g && g.adv) { advRenderCrates(g); g.adv.wind = advWindMap(g); advWindClasses(g); } };
      var baseHudAdv = updateMazeHud;
      updateMazeHud = function () {
        baseHudAdv();
        var g = mazeGame;
        if (!g || !g.adv) return;
        if (g.race) { syncAdvButtons(); return; }
        var mv = $("mazeMovesValue"), tv = $("mazeTimeValue"), dv = $("mazeDistanceValue");
        mv.previousElementSibling.textContent = "Elmas";
        mv.textContent = "💎 " + g.shards + "/" + g.totalShards;
        mv.classList.remove("timer-urgent");
        tv.previousElementSibling.textContent = "Süre ★≤" + formatTime(g.adv.target);
        tv.textContent = formatTime(g.seconds);
        tv.classList.remove("timer-urgent");
        tv.classList.toggle("is-over", g.seconds > g.adv.target);
        var home = g.heroes.filter(function (h, i) { var p = heroPos(i); return p.x === g.goal.x && p.y === g.goal.y; }).length;
        dv.previousElementSibling.textContent = "Kalpte";
        dv.textContent = home + " / 2";
        $("mazeProgressFill").style.width = (home * 50) + "%";
        syncAdvButtons();
      };
      var baseMissionsAdv = renderMissions;
      renderMissions = function (box, g, success) {
        if (!g || !g.adv || g.race) return baseMissionsAdv(box, g, success);
        if (!box) return;
        var done = g.complete || success !== undefined;
        var items = [
          { ok: Boolean(success) || g.heartCollected, t: "İkiniz de kalpte buluşun" },
          { ok: g.shards >= g.totalShards, t: "Tüm elmaslar (" + g.shards + "/" + g.totalShards + ")" },
          { ok: g.seconds <= g.adv.target && (done ? Boolean(success) : true), t: "≤ " + formatTime(g.adv.target) + " sürede bitir" }
        ];
        box.replaceChildren();
        items.forEach(function (it) {
          var li = document.createElement("li");
          li.className = it.ok ? "is-ok" : (done ? "is-miss" : "is-open");
          li.textContent = (it.ok ? "★ " : (done ? "✕ " : "☆ ")) + it.t;
          box.appendChild(li);
        });
      };
      var baseFinishAdv = finishMazeLevel;
      finishMazeLevel = function (success, reason) {
        var g = mazeGame;
        if (!g || g.kind !== "adv") return baseFinishAdv(success, reason);
        if (g.complete) return;
        success = success !== false;
        g.complete = true;
        stopMazeActivity();
        if ($("resBoard")) $("resBoard").hidden = true;
        var st = advStore(), lv = g.adv.level;
        var gotGems = g.shards >= g.totalShards, fast = g.seconds <= g.adv.target;
        var stars = success ? 1 + (gotGems ? 1 : 0) + (fast ? 1 : 0) : 0;
        var prevStars = Number(st.stars[lv]) || 0, prevBest = st.best[lv], isRecord = false;
        var earned = 0;
        if (success) {
          st.stars[lv] = Math.max(prevStars, stars);
          if (!prevBest || g.seconds < prevBest) { st.best[lv] = g.seconds; if (prevBest) isRecord = true; }
          if (stars > prevStars && prevStars > 0) isRecord = true;
          earned = (g.gemBag || 0) + (stars === 3 ? 2 : 0);
          store.gems += earned;
          store.stats.wins += 1;
        } else store.stats.fails += 1;
        store.stats.steps += Math.max(0, g.moves || 0);
        store.stats.seconds += Math.max(0, g.seconds || 0);
        saveStore();
        renderMissions($("resMissions"), g, success);
        var next = $("resNext"), stage = advStageFor(lv), w = advWorldOf(lv);
        $("resultTitle").textContent = success ? "Buluştunuz! 🎉" : "Bölüm bitti";
        $("resultSub").textContent = "Macera · " + w.name + " · Bölüm " + lv + " · " + TX(stage.name);
        if (g.online && g.online.role === "guest") { next.textContent = success ? "Arkadaşın sonraki bölümü açıyor…" : "Arkadaşın tekrar başlatıyor…"; next.dataset.action = "coop-wait"; }
        else if (success && advBuilt(lv + 1)) { next.textContent = lv % 10 === 0 ? "Yeni dünya: " + advWorldOf(lv + 1).name + " →" : "Sonraki bölüm →"; next.dataset.action = "adv-next"; }
        else if (success) { next.textContent = "Macera haritası"; next.dataset.action = "adv-map"; }
        else { next.textContent = "↻ Tekrar dene"; next.dataset.action = "adv-retry"; }
        Array.prototype.forEach.call($("resultStars").children, function (star, i) { star.className = i < stars ? "on" : ""; });
        $("resultStars").hidden = !success;
        $("resTime").textContent = formatTime(g.seconds);
        $("resMoves").textContent = String(g.moves);
        $("resGems").textContent = success ? "+" + earned + " 💎" : "0 💎";
        if (success && earned) window.setTimeout(function () { playCoins(earned); }, 500);
        $("resBurns").textContent = String(g.burns || 0);
        $("resultRecord").hidden = !(success && isRecord);
        $("resultNote").hidden = true;
        if (success && lv === 200) {
          $("resultTitle").textContent = "Kalbin Sarayı sizin! 👑";
          $("resultNote").textContent = "Macera'nın on dünyası tamam! Şimdi yükselen sudan kaçış başlıyor. " + NM("gunes") + " ile " + NM("bulut") + " kalbin sarayından birlikte çıkmalı.";
          $("resultNote").hidden = false;
          window.setTimeout(function () {
            if (mazeGame !== g || !g.complete) return;
            announceMaze("🌊 Kaçış yolu açıldı! Sarayın suyu yükseliyor; Macera tamamlandı.");
            $("resultTitle").textContent = "Saraydan kaçtınız! 🌊";
            $("resultNote").textContent = NM("gunes") + " ve " + NM("bulut") + " kalbi koruyarak yükselen sudan kurtuldu. Sezon 2 tamamlandı.";
            try { for (var ex = 0; ex < 10; ex += 1) window.setTimeout(function () { if (mazeGame === g) spawnMazeBurst(7, 7, "splash", 20); }, ex * 180); } catch (e2) {}
          }, 1200);
          try { for (var fx = 0; fx < 6; fx += 1) window.setTimeout(function () { if (mazeGame === g) spawnMazeBurst(g.goal ? g.goal.x : 7, g.goal ? g.goal.y : 7, "spark", 18); }, fx * 220); } catch (e) {}
        }
        next.hidden = false; next.disabled = false;
        var aygBtnA = $("resAygit");
        if (aygBtnA) {
          var showAygA = Boolean(success && lv % 5 === 0 && typeof aygitAc === "function" && !(g.online && g.online.role === "guest"));
          aygBtnA.hidden = !showAygA;
          if (showAygA) {
            var wnA = Math.ceil(lv / 10), solvedA = typeof aygitCozulduMu === "function" && aygitCozulduMu(wnA);
            aygBtnA.textContent = solvedA ? "🔓 Mühür Kutusu (Açık)" : "⚙ Mühür Kutusu (+3 💎)";
            aygBtnA.dataset.wn = String(wnA);
          }
        }
        $("resRetry").hidden = !success;
        $("resLevels").textContent = "Macera";
        if (success) { playVictory(); haptic([18, 40, 24]); } else { playFail(); haptic(60); }
        announceMaze(success ? "Tamamlandı. " + stars + " yıldız." : "Bölüm bitti.");
        if (g.online && g.online.role === "host") { online.end = { s: success, r: String(reason || "") }; hostPushSnapshot(true); }
        if (g.online) $("resRetry").hidden = true;
        window.setTimeout(function () { if (mazeGame === g) openOverlay("ovResult"); }, success ? 150 : 650);
      };


      // ---------- Macera tanıtım kartları (ilk görüşte bir kez) ----------
      var ADV_HELP = {
        adv_crate: { icon: BOX_SVG, t: "Tahta sandık", d: "Üstüne yürüyerek it. Çukura itersen çukuru doldurur, suya itersen yüzen köprü olur. Köşeye sıkışırsa ↶ Geri al!" },
        adv_iron: { icon: ADV_IRON_SVG, t: "Demir sandık", d: "Çok ağır: yalnız Güneş itebilir. Suya itilirse batar, köprü olmaz." },
        hole: { icon: "hole", t: "Çukur", d: "Kimse geçemez. İçine bir sandık itince dolar ve üstünden yürünür." },
        pplate: { icon: '<svg viewBox="0 0 32 32"><rect x="4" y="4" width="24" height="24" rx="5" fill="#1b1f36" stroke="#3ad07a" stroke-width="2"/><rect x="8" y="10" width="16" height="12" rx="3.5" fill="#3ad07a"/></svg>', t: "Basınç plakası", d: "Üstünde bir kahraman ya da sandık durdukça aynı renkteki kapı açık. Aynı renkten birden çok plaka varsa hepsi basılı olmalı." },
        adv_ice: { icon: ADV_ICE_SVG, t: "Buz bloğu", d: "Bulut itince bir engele çarpana kadar kayar; suya girerse suyu dondurur. Güneş dokunursa erir." },
        ice: { icon: "ice", t: "Buzlu zemin", d: "Üstüne basan kayar ve bir engele kadar durmaz. Plakalar ve normal zemin kaymayı durdurur." },
        aportal: { icon: '<svg viewBox="0 0 32 32"><ellipse cx="16" cy="16" rx="12" ry="14" fill="#2bb6ff" stroke="#fff" stroke-width="2"/><ellipse cx="16" cy="16" rx="6" ry="8" fill="#fff" opacity=".7"/></svg>', t: "Portal", d: "Aynı numaralı iki portal birbirine bağlı. 🟠 portalı yalnız Güneş, 🔵 portalı yalnız Bulut, ⚪ portalı ikisi de kullanır. Sandıklar ve ışık her portaldan geçer." },
        tlever: { icon: '<svg viewBox="0 0 32 32"><rect x="5" y="20" width="22" height="8" rx="3" fill="#3a3350"/><path d="M16 22 7 7" stroke="#d8d4ea" stroke-width="3" stroke-linecap="round"/><circle cx="7" cy="7" r="4.2" fill="#ff5a6a"/></svg>', t: "Şalter ve kule duvarları", d: "Şaltere her basışta aynı renkteki duvarlar yer değiştirir: yukarıdakiler iner, aşağıdakiler yükselir. Yükselecek bir duvarın üstünde biri ya da bir sandık varsa şalter dönmez." },
        adv_magnet: { icon: ADV_IRON_SVG, t: "Mıknatıs", d: "🧲 düğmesine (ya da E) bas, sonra yön seç. Güneş o yöndeki ilk demir sandığı yanına çeker; Bulut uzağa iter, sandık bir engele kadar kayar. Çukura giderse doldurur." },
        abelt: { icon: mazeObjSvg("abelt"), t: "Taşıyıcı bant", d: "Üstüne basan kahramanı okların yönünde bandın sonuna kadar taşır. Bandın tersine yürünmez. 🔵 şalter bütün bantları ters çevirir." },
        thorn: { icon: mazeObjSvg("thorn"), t: "Diken çalısı", d: "Kimse geçemez. Güneş dokununca yanar; ateş bitişik dikenlere ve sarmaşıklara da yayılır. Sarmaşık yanarsa altındaki çukur geri açılır!" },
        seed: { icon: mazeObjSvg("seed"), t: "Sihirli tohum", d: "Bulut dokunup sular: tohumun öbür yanındaki çukurlar boyunca sarmaşık köprü uzar. Yönü sen seçersin." },
        fan: { icon: '<svg viewBox="0 0 32 32"><rect x="2" y="2" width="28" height="28" rx="6" fill="#2a3a4a" stroke="#9adcff" stroke-width="2"/><path d="M16 16c-2-6 0-10 3-10s2 6-3 10ZM16 16c6-2 10 0 10 3s-6 2-10-3ZM16 16c2 6 0 10-3 10s-2-6 3-10ZM16 16c-6 2-10 0-10-3s6-2 10 3Z" fill="#cfeeff"/></svg>', t: "Vantilatör", d: "Önündeki hattı rüzgârla doldurur. Hafif Bulut rüzgâra kapılıp engele kadar sürüklenir; ağır Güneş etkilenmez. Sandıklar rüzgârı keser. 🔴 şalter vantilatörleri kapatır." },
        adv_mirror: { icon: advMirrorSvg("/"), t: "İtilebilir ayna", d: "Işığı 90° çevirir. İterek ışığın yoluna koy; ışın sensöre ulaşınca aynı renkteki kapı açılır. Sandıklar ışını keser." },
        detector: { icon: "detector", t: "Işık sensörü", d: "Üstüne ışık düştüğü sürece aynı renkteki kapı açık kalır. Işık kesilirse kapı kapanır." },
        water: { icon: "water", t: "Su kanalı", d: "Bulut yüzer, Güneş giremez. Tahta sandığı suya it: Güneş'in geçeceği bir sal olur." }
      };
      // "Nasıl oynanır" sayfasına Macera mekaniklerini de ekle (önceden yalnız tek seferlik bildirimdi)
      var baseRenderHowAdv = renderHow;
      renderHow = function () {
        baseRenderHowAdv();
        var list = $("howList");
        if (!list) return;
        var head = document.createElement("li");
        head.className = "how-head";
        head.textContent = "Macera · Sezon 2";
        list.appendChild(head);
        Object.keys(ADV_HELP).forEach(function (k) {
          var item = ADV_HELP[k], li = document.createElement("li");
          var svg = howIconSvg(item.icon);
          li.innerHTML = '<span class="how-icon" aria-hidden="true">' + svg + '</span><span><b></b><small></small></span>';
          li.querySelector("b").textContent = TX(item.t);
          li.querySelector("small").textContent = TX(item.d);
          list.appendChild(li);
        });
      };
      var baseSeenAdv = onMazeObjectSeen;
      onMazeObjectSeen = function (type) {
        var g = mazeGame;
        if (advPending || (g && g.kind === "mini")) return;
        if (!g || !g.adv) return baseSeenAdv(type);
        if (type === "pdoor") type = "pplate";
        if (type === "twall") type = "tlever";
        var item = ADV_HELP[type], key = "adv:" + type;
        if (!item || store.seen[key]) return;
        store.seen[key] = true;
        saveStore();
        toastQueue.push({ type: key, item: item });
        showNextToast();
      };

      // ---------- Düğmeler ve tuşlar ----------
      $("btnUndo").addEventListener("click", function () { advUndo(); mazeGrid.focus({ preventScroll: true }); });
      $("btnMagnet").addEventListener("click", function () { advArmMagnet(); mazeGrid.focus({ preventScroll: true }); });
      document.addEventListener("keydown", function (e) {
        var g = mazeGame;
        if (!g || !g.adv || g.race || screenGame.hidden || anyOverlayOpen()) return;
        var t = e.target && e.target.tagName;
        if (t === "INPUT" || t === "TEXTAREA") return;
        var k = e.key.toLowerCase();
        if (k === "z" || k === "u" || k === "backspace") { e.preventDefault(); e.stopImmediatePropagation(); advUndo(); }
        else if ((k === "e" || k === "m") && g.adv.magnet) { e.preventDefault(); e.stopImmediatePropagation(); advArmMagnet(); }
        else if (k === "h" && typeof advHintUse === "function" && !g.online) { e.preventDefault(); e.stopImmediatePropagation(); advHintUse(); }
      }, true);

      // ---------- Bölümler ekranı: Sezon 1 / Sezon 2 sekmeleri ----------
      function advNextLevel() {
        var st = advStore();
        for (var l = 101; l <= 200; l += 1) { if (!advBuilt(l)) return Math.max(101, l - 1); if (!Number(st.stars[l])) return l; }
        return 200;
      }
      function syncSeasonTabs() {
        var box = $("seasonTabs");
        if (!box) return;
        box.hidden = levelsKind === "coop";
        Array.prototype.forEach.call(box.querySelectorAll("[data-season]"), function (b) {
          var on = (store.season === "adv") === (b.dataset.season === "adv");
          b.setAttribute("aria-pressed", String(on));
        });
        var lock = box.querySelector(".season-lock");
        if (lock) lock.hidden = advUnlocked();
      }
      // L16: Macera dünyaları Sezon 1 haritasının altına eklenir (tek yol). Mini Oyunlar düğmesi haritanın başında.
      function advAppendBands(holder, chips) {
        var st = advStore();
        var nextL = advNextLevel(), bestMap = st.best, built = ADV_WORLDS.filter(function (w) { return advBuilt((w.id - 1) * 10 + 1); });
        if (typeof MINI_AKTIF !== "undefined" && MINI_AKTIF && typeof openMiniMenu === "function") {
          var mg = document.createElement("button");
          mg.type = "button"; mg.className = "adv-mini-btn";
          mg.innerHTML = '<i><svg class="ui-ic" aria-hidden="true"><use href="#ui-gamepad"></use></svg></i><span><b>Mini Oyunlar</b><small>İki kişilik kapışmalar · bilgisayara karşı da oynanır</small></span><em>›</em>';
          mg.addEventListener("click", openMiniMenu);
          holder.insertBefore(mg, holder.firstChild);
        }
        var sections = [];
        built.forEach(function (w, wi) {
          var got = 0;
          for (var q = (w.id - 1) * 10 + 1; q <= w.id * 10; q += 1) got += Number(st.stars[q]) || 0;
          var chip = document.createElement("button");
          chip.type = "button";
          chip.className = "world-chip w" + w.id;
          chip.innerHTML = "<i>" + worldIconSvg(w.theme, false) + "</i><b></b><small>★ " + got + "/30</small>";
          chip.querySelector("b").textContent = w.id + ". " + w.short;
          chip.addEventListener("click", function () { var sec = $("world-sec-" + w.id); if (sec) sec.scrollIntoView({ behavior: "smooth", block: "start" }); });
          chips.appendChild(chip);
          var sec = document.createElement("section");
          sec.className = "world-band wb" + w.id + " wt-" + w.theme + (wi === built.length - 1 ? " is-last" : "");
          sec.id = "world-sec-" + w.id;
          var map = document.createElement("div");
          sec.appendChild(map);
          var head = document.createElement("header");
          head.className = "world-band-head";
          head.innerHTML = '<span class="wb-ico" aria-hidden="true">' + worldIconSvg(w.theme, false) + '</span><span class="wb-txt"><small class="wb-no"></small><h3></h3></span><small class="wb-stars"></small><button type="button" class="wb-seal-btn"></button>';
          head.querySelector(".wb-no").textContent = (wi === 0 ? "MACERA · " : "") + w.id + ". DÜNYA";
          head.querySelector("h3").textContent = w.name;
          head.querySelector(".wb-stars").textContent = "★ " + got + "/30";
          var sb = head.querySelector(".wb-seal-btn");
          var sOk = typeof aygitCozulduMu === "function" && aygitCozulduMu(w.id);
          sb.classList.toggle("is-ok", sOk);
          sb.textContent = sOk ? "🔓 Mühür" : "⚙ Mühür";
          sb.setAttribute("aria-label", w.name + " Mühür Kutusu");
          (function (wid) { sb.addEventListener("click", function () { if (typeof aygitAc === "function") aygitAc(wid); }); })(w.id);
          sec.appendChild(head);
          holder.appendChild(sec);
          sections.push({ map: map, w: w, last: wi === built.length - 1 });
        });
        sections.forEach(function (it) { drawWorldMap(it.map, it.w, st, false, bestMap, nextL, it.last); });
        var sum = Object.keys(st.stars).reduce(function (s, k) { return s + (Number(st.stars[k]) || 0); }, 0);
        var m = /★\s*(\d+)/.exec($("starTotal").textContent || "");
        $("starTotal").textContent = "★ " + ((m ? Number(m[1]) : 0) + sum) + "/600";
      }
      function renderAdvLevels() {
        var st = advStore();
        var sum = Object.keys(st.stars).reduce(function (s, k) { return s + (Number(st.stars[k]) || 0); }, 0);
        $("starTotal").textContent = "★ " + sum + "/300";
        $("levelsTitle").textContent = "Macera";
        $("worldTitle").textContent = "";
        var chips = $("worldChips"), holder = $("levelGrid");
        chips.replaceChildren();
        holder.className = "level-grid world-stack world-road is-adv";
        holder.replaceChildren();
        if (!advUnlocked()) {
          var lockBox = document.createElement("div");
          lockBox.className = "adv-locked";
          lockBox.innerHTML = '<b><svg class="ui-ic" aria-hidden="true"><use href="#ui-lock"></use></svg> Macera kilitli</b><p>Sezon 1\'in 100. bölümünü bitirince 10 yeni dünya açılır.</p>';
          holder.appendChild(lockBox);
          return;
        }
        if (typeof MINI_AKTIF !== "undefined" && MINI_AKTIF && typeof openMiniMenu === "function") {
          var mg = document.createElement("button");
          mg.type = "button"; mg.className = "adv-mini-btn";
          mg.innerHTML = '<i><svg class="ui-ic" aria-hidden="true"><use href="#ui-gamepad"></use></svg></i><span><b>Mini Oyunlar</b><small>İki kişilik kapışmalar · bilgisayara karşı da oynanır</small></span><em>›</em>';
          mg.addEventListener("click", openMiniMenu);
          holder.appendChild(mg);
        }
        var nextL = advNextLevel(), bestMap = st.best, built = ADV_WORLDS.filter(function (w) { return advBuilt((w.id - 1) * 10 + 1); });
        var sections = [];
        built.forEach(function (w, wi) {
          var got = 0;
          for (var q = (w.id - 1) * 10 + 1; q <= w.id * 10; q += 1) got += Number(st.stars[q]) || 0;
          var chip = document.createElement("button");
          chip.type = "button";
          chip.className = "world-chip w" + w.id;
          chip.innerHTML = "<i>" + worldIconSvg(w.theme, false) + "</i><b></b><small>★ " + got + "/30</small>";
          chip.querySelector("b").textContent = w.id + ". " + w.short;
          chip.addEventListener("click", function () { var sec = $("world-sec-" + w.id); if (sec) sec.scrollIntoView({ behavior: "smooth", block: "start" }); });
          chips.appendChild(chip);
          var sec = document.createElement("section");
          sec.className = "world-band wb" + w.id + " wt-" + w.theme + (wi === 0 ? " is-first" : "") + (wi === built.length - 1 ? " is-last" : "");
          sec.id = "world-sec-" + w.id;
          var map = document.createElement("div");
          sec.appendChild(map);
          var head = document.createElement("header");
          head.className = "world-band-head";
          head.innerHTML = '<span class="wb-ico" aria-hidden="true">' + worldIconSvg(w.theme, false) + '</span><span class="wb-txt"><small class="wb-no"></small><h3></h3></span><small class="wb-stars"></small><button type="button" class="wb-seal-btn"></button>';
          head.querySelector(".wb-no").textContent = w.id + ". DÜNYA";
          head.querySelector("h3").textContent = w.name;
          head.querySelector(".wb-stars").textContent = "★ " + got + "/30";
          var sb2 = head.querySelector(".wb-seal-btn");
          var sOk2 = typeof aygitCozulduMu === "function" && aygitCozulduMu(w.id);
          sb2.classList.toggle("is-ok", sOk2);
          sb2.textContent = sOk2 ? "🔓 Mühür" : "⚙ Mühür";
          sb2.setAttribute("aria-label", w.name + " Mühür Kutusu");
          (function (wid) { sb2.addEventListener("click", function () { if (typeof aygitAc === "function") aygitAc(wid); }); })(w.id);
          sec.appendChild(head);
          holder.appendChild(sec);
          sections.push({ map: map, w: w, last: wi === built.length - 1 });
        });
        sections.forEach(function (it) { drawWorldMap(it.map, it.w, st, false, bestMap, nextL, it.last); });
        var soon = ADV_WORLDS.filter(function (w) { return !advBuilt((w.id - 1) * 10 + 1); });
        if (soon.length) {
          var tease = document.createElement("div");
          tease.className = "adv-soon";
          tease.innerHTML = '<b><svg class="ui-ic" aria-hidden="true"><use href="#ui-compass"></use></svg> Yapım aşamasında</b><div class="adv-soon-row"></div>';
          soon.forEach(function (w) { var s2 = document.createElement("span"); s2.innerHTML = "<i>" + worldIconSvg(w.theme, true) + "</i>" + w.id + ". " + w.name; tease.querySelector(".adv-soon-row").appendChild(s2); });
          holder.appendChild(tease);
        }
      }
      var baseRenderLevelsAdv = renderLevels, footS1 = $("levelsFoot") ? $("levelsFoot").innerHTML : "";
      renderLevels = function () {
        if (store.season !== "adv") store.season = "s1";
        syncSeasonTabs();
        var foot = $("levelsFoot");
        if (foot) foot.innerHTML = levelsKind !== "coop" && store.season === "adv" ? "Macera: her şey aydınlık, hamle sınırı yok, bölümler el yapımı bulmacalar. İkiniz de kalbe ulaşmalısınız.<br>★ Kalpte buluş · ★ Tüm elmaslar · ★ Hedef süre · Takılınca ↶ Geri al (Z)" : footS1;
        if (levelsKind !== "coop" && store.season === "adv" && !advUnlocked()) { renderAdvLevels(); return; }
        baseRenderLevelsAdv();
      };
      Array.prototype.forEach.call(document.querySelectorAll("#seasonTabs [data-season]"), function (b) {
        b.addEventListener("click", function () {
          var s = b.dataset.season === "adv" ? "adv" : "s1";
          store.season = s; saveStore();
          // Tek harita: sekme o bölümün başına kaydırır (Macera kilitliyse kilit bilgisini gösterir)
          if (s === "adv" && !advUnlocked()) { renderLevelsInner.scrolled = false; window.scrollTo(0, 0); renderLevels(); }
          else { syncSeasonTabs(); var hedef = $(s === "adv" ? "world-sec-11" : "world-sec-1"); if (hedef) hedef.scrollIntoView({ behavior: "smooth", block: "start" }); }
          sound(s === "adv" ? 740 : 520, .06, "triangle");
        });
      });
