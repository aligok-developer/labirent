      // ===================================================================
      // ===== Mini Oyunlar (Sezon 2): iki kişilik kısa yarışmalar =====
      // Aynı cihazda iki kişi (ok tuşları + WASD) ya da bilgisayara karşı.
      // ===================================================================
      var MINI_GAMES = [
        { id: "gems", world: 11, icon: "💎", name: "Elmas Kapışması", d: "45 saniye: sandıkları itip rakibinin yolunu kes, en çok elması topla!" },
        { id: "mirror", world: 12, icon: "🪞", name: "Ayna Düellosu", d: "Elmas topla, ışından kaç; aynaları rakibe çevir." },
        { id: "sled", world: 13, icon: "🛷", name: "Kızak Yarışı", d: "Her yer buz: kayarak elmasları topla." },
        { id: "hide", world: 14, icon: "🌀", name: "Portal Saklambaç", d: "Portallarla kaç, yakalanma." },
        { id: "rhythm", world: 15, icon: "🥁", name: "Ritim Düellosu", d: "Ritimle inen duvarlardan doğru anda geç, elmasları topla." },
        { id: "sumo", world: 16, icon: "🧲", name: "Sandık Sumo", d: "Sandıkları rakibin çukurlarına it, gol at." },
        { id: "paint", world: 17, icon: "🎨", name: "Boya Savaşı", d: "En çok kareyi kendi rengine boya." },
        { id: "tag", world: 18, icon: "🏃", name: "Ebelemece", d: "Ebe olma, kaç!" },
        { id: "tron", world: 19, icon: "🐍", name: "Işık Yılanları", d: "Arkanda iz bırak, duvara çarpma." },
        { id: "final", world: 20, icon: "🏆", name: "Final Turnuvası", d: "Rastgele üç mini oyun." }
      ];
      var MINI_READY = { gems: true, mirror: true, sled: true, hide: true, rhythm: true, sumo: true, paint: true, tag: true, tron: true, final: true };
      // Her oyunun kuralı: süre, skor birimi, açıklama
      var MINI_RULES = {
        gems: { t: 45, unit: "💎", hearts: 6, how: "En çok elması toplayan kazanır. Sandıkları itip rakibinin yolunu kesebilirsin." },
        mirror: { t: 45, unit: "💎", hearts: 5, how: "Elmas topla ama ışına yakalanma: ışın değen 1 elmas kaybeder ve başa döner. Aynaları itip ışını rakibe çevir!" },
        sled: { t: 40, unit: "💎", hearts: 5, how: "Her yer buz! Kayarak elmasları topla; durmak için bir engele çarpman gerek." },
        hide: { t: 45, unit: "sn", how: "Ebe olan kovalar, öbürü kaçar. Ebe değilken geçen her saniye 1 puan. Portallar kaçış yoludur!" },
        rhythm: { t: 45, unit: "💎", hearts: 5, how: "Duvarlar ritimle iner kalkar 🥁. Doğru anda geç, elmasları topla." },
        sumo: { t: 50, unit: "⚽", how: "Ortadaki sandıkları rakibin yarısındaki çukurlara it. Her dolan çukur bir gol!" },
        paint: { t: 40, unit: "kare", how: "Bastığın her kare senin rengine boyanır. Süre bitince en çok karesi olan kazanır." },
        tag: { t: 45, unit: "sn", how: "Ebe olan kovalar, öbürü kaçar. Ebe değilken geçen her saniye 1 puan." },
        tron: { t: 60, unit: "🏆", how: "Yılanın durmadan ilerler, arkasında ışık izi bırakır. Yönü değiştir; duvara ya da ize çarpan kaybeder!" },
        final: { t: 0, unit: "", how: "Rastgele üç mini oyun art arda. En çok turu alan şampiyon!" }
      };
      var miniTour = null;
      // Online final turnuvası için ev sahibinin tur bilgisi (misafire g.mini.tour olarak gider)
      function miniTourInfo() { return miniTour ? { i: miniTour.idx, n: miniTour.list.length, w: miniTour.wins.slice() } : null; }
      var MINI_ARENAS = {
        gems: [
          "###############",
          "#A....#.#.....#",
          "#.B.B.....B.B.#",
          "#...#..B..#...#",
          "#.#...#.#...#.#",
          "#..B.......B..#",
          "##...#.B.#...##",
          "#..B..B.B..B..#",
          "##...#.B.#...##",
          "#..B.......B..#",
          "#.#...#.#...#.#",
          "#...#..B..#...#",
          "#.B.B.....B.B.#",
          "#.....#.#....L#",
          "###############"],
        mirror: [
          "###############",
          "#A.....v.....L#",
          "#.............#",
          "#..M.......N..#",
          "#.....#.#.....#",
          "#.............#",
          ">....M...N....#",
          "#......#......#",
          "#....N...M....<",
          "#.............#",
          "#.....#.#.....#",
          "#..N.......M..#",
          "#.............#",
          "#......^......#",
          "###############"],
        sled: [
          "###############",
          "#A==.=#=.==#=L#",
          "#=.===#===.===#",
          "#==#==.==.==#=#",
          "#=.===##===.==#",
          "#=#==.====.=#=#",
          "#.===#=.=#===.#",
          "##==.==#==.==##",
          "#.===#=.=#===.#",
          "#=#=.====.==#=#",
          "#==.===##===.=#",
          "#=#==.====.=#=#",
          "#===#=.==#.===#",
          "#=.=#===.#==.=#",
          "###############"],
        hide: [
          "###############",
          "#A....#.#....L#",
          "#.3.#.....#.2.#",
          "#...#.###.#...#",
          "#.#.........#.#",
          "#...##.#.##...#",
          "#.#.........#.#",
          "#...#.#1#.#...#",
          "#.#.........#.#",
          "#...##.#.##...#",
          "#.#.........#.#",
          "#...#.###.#...#",
          "#.2.#.....#.3.#",
          "#.....#1#.....#",
          "###############"],
        rhythm: [
          "###############",
          "#A..J...Z....L#",
          "#.#.#.#.#.#.#.#",
          "#..Z...J...Z..#",
          "#.#.#.#.#.#.#.#",
          "#J...Z...J...Z#",
          "#.#.#.#.#.#.#.#",
          "#..Z...J...Z..#",
          "#.#.#.#.#.#.#.#",
          "#J...Z...J...Z#",
          "#.#.#.#.#.#.#.#",
          "#..Z...J...Z..#",
          "#.#.#.#.#.#.#.#",
          "#....J...Z....#",
          "###############"],
        sumo: [
          "###############",
          "#O...........O#",
          "#.............#",
          "#O....#.#....O#",
          "#.............#",
          "#....B...B....#",
          "#A.....B.....L#",
          "#....B...B....#",
          "#.............#",
          "#O....#.#....O#",
          "#.............#",
          "#O...........O#",
          "###############",
          "###############",
          "###############"],
        paint: [
          "###############",
          "#A............#",
          "#.##.##.##.##.#",
          "#.............#",
          "#.#.#.###.#.#.#",
          "#.............#",
          "#.##.#...#.##.#",
          "#.....#.#.....#",
          "#.##.#...#.##.#",
          "#.............#",
          "#.#.#.###.#.#.#",
          "#.............#",
          "#.##.##.##.##.#",
          "#............L#",
          "###############"],
        tag: [
          "###############",
          "#A....#.#....L#",
          "#.##.......##.#",
          "#....#.#.#....#",
          "#.#.........#.#",
          "#...#.###.#...#",
          "#.#...#.#...#.#",
          "#...#.....#...#",
          "#.#...#.#...#.#",
          "#...#.###.#...#",
          "#.#.........#.#",
          "#....#.#.#....#",
          "#.##.......##.#",
          "#.....#.#.....#",
          "###############"],
        tron: [
          "###############",
          "#.............#",
          "#.............#",
          "#.............#",
          "#...#.....#...#",
          "#.............#",
          "#.............#",
          "#.A.........L.#",
          "#.............#",
          "#.............#",
          "#...#.....#...#",
          "#.............#",
          "#.............#",
          "#.............#",
          "###############"]
      };
      function miniStore() {
        if (!store.mini || typeof store.mini !== "object") store.mini = {};
        if (!store.mini.wins || typeof store.mini.wins !== "object") store.mini.wins = { bulut: 0, gunes: 0, tie: 0 };
        return store.mini;
      }
      function miniUnlocked(m) {
        if (ALL_LEVELS_OPEN) return true;
        var st = advStore();
        return Number(st.stars[(m.world - 1) * 10 + 5]) > 0;
      }
      var miniBotTimer = null;
      function miniStopBot() { if (miniBotTimer) window.clearInterval(miniBotTimer); miniBotTimer = null; }
      var MINI_ICONS = {
        gems: "gem", mirror: "sparkles", sled: "snowflake", hide: "eye",
        rhythm: "clock", sumo: "magnet", paint: "palette", tag: "zap",
        tron: "bolt", final: "trophy"
      };
      function miniIconSvg(id) {
        return '<svg class="ui-ic" aria-hidden="true"><use href="#ui-' + (MINI_ICONS[id] || "gamepad") + '"></use></svg>';
      }
      function openMiniMenu() {
        var box = $("miniList");
        box.replaceChildren();
        var w = miniStore().wins;
        $("miniScore").textContent = NM("bulut") + " " + w.bulut + "  ·  " + w.gunes + " " + NM("gunes") + (w.tie ? "  ·  Berabere " + w.tie : "");
        MINI_GAMES.forEach(function (m) {
          var ready = MINI_READY[m.id], open = ready && miniUnlocked(m);
          var li = document.createElement("div");
          li.className = "mini-card" + (open ? "" : " is-locked");
          li.innerHTML = '<span class="mini-ico" aria-hidden="true"></span><span class="mini-txt"><b></b><small></small></span><span class="mini-btns"></span>';
          li.querySelector(".mini-ico").innerHTML = miniIconSvg(m.id);
          li.querySelector("b").textContent = m.name;
          li.querySelector("small").textContent = !ready ? "Yakında · " + advWorldOf((m.world - 1) * 10 + 1).name + " ile gelecek" : (open ? m.d : "Açmak için: " + advWorldOf((m.world - 1) * 10 + 1).name + " · 5. bölüm");
          if (open) {
            [["duo", "Aynı cihaz"], ["bot", "Bilgisayar"]].forEach(function (b) {
              var btn = document.createElement("button");
              btn.type = "button"; btn.className = "btn mini-play"; btn.textContent = b[1];
              btn.setAttribute("aria-label", m.name + (b[0] === "duo" ? ": aynı cihazda oyna" : ": bilgisayara karşı oyna"));
              btn.addEventListener("click", function () { miniStart(m.id, b[0]); });
              li.querySelector(".mini-btns").appendChild(btn);
            });
          }
          box.appendChild(li);
        });
        openOverlay("ovMini");
      }
      function miniName(id) { var m = MINI_GAMES.filter(function (x) { return x.id === id; })[0]; return m ? m.icon + " " + m.name : id; }
      function miniSetPos(g, i, x, y) {
        if (i === g.ctx) { g.player = { x: x, y: y }; g.prevCell = { x: x, y: y }; heroSave(); }
        else { g.heroes[i].x = x; g.heroes[i].y = y; g.heroes[i].prevCell = { x: x, y: y }; }
      }
      function miniFree(g, x, y) {
        if (!g.grid[y] || g.grid[y][x] !== 0 || advCrateAt(g, x, y)) return false;
        var o = g.objects[mazeKey(x, y)];
        if (o && (o.type === "hole" || o.type === "emitter" || (o.type === "twall" && !o.open))) return false;
        return true;
      }
      function miniBfs(g, from, goalFn) {
        var K = mazeKey, prev = {}, q = [[from.x, from.y]], target = null;
        prev[K(from.x, from.y)] = null;
        while (q.length) {
          var c = q.shift();
          if ((c[0] !== from.x || c[1] !== from.y) && goalFn(c[0], c[1])) { target = c; break; }
          [[0, -1], [1, 0], [0, 1], [-1, 0]].forEach(function (d) {
            var nx = c[0] + d[0], ny = c[1] + d[1], nk = K(nx, ny);
            if (nk in prev || !miniFree(g, nx, ny)) return;
            prev[nk] = c; q.push([nx, ny]);
          });
        }
        if (!target) return null;
        var cur = target;
        while (prev[K(cur[0], cur[1])] && (prev[K(cur[0], cur[1])][0] !== from.x || prev[K(cur[0], cur[1])][1] !== from.y)) cur = prev[K(cur[0], cur[1])];
        return [cur[0] - from.x, cur[1] - from.y];
      }
      function miniCellClass(g, x, y, cls, on) { if (g.board && g.board.cells[y * g.size + x]) g.board.cells[y * g.size + x].classList.toggle(cls, on); }
      function miniStart(id, who) {
        if (id === "final") {
          var pool = MINI_GAMES.filter(function (m) { return m.id !== "final" && MINI_READY[m.id]; }).map(function (m) { return m.id; });
          var pick = [];
          while (pick.length < 3 && pool.length) pick.push(pool.splice(Math.floor(Math.random() * pool.length), 1)[0]);
          miniTour = { list: pick, idx: 0, wins: [0, 0], who: who };
          id = pick[0];
        } else if (!miniTour || miniTour.list[miniTour.idx] !== id) miniTour = null;
        var rows = MINI_ARENAS[id], R = MINI_RULES[id];
        if (!rows || !R) return;
        miniStopBot();
        var P = advParse({ map: rows });
        advPending = { size: P.size };
        try {
          startRun({ kind: "mini", stage: 105, sizeLevel: 1, custom: { grid: P.grid, start: P.A, goal: { x: 0, y: 0 }, plan: { objects: {}, vents: [], wisps: [], shadows: [], required: 30, shards: 0, duo: true, optExtra: 0 } } });
        } finally { advPending = null; }
        var g = mazeGame;
        if (!g || g.kind !== "mini") return;
        g.mini = { id: id, who: who, start: [P.A, P.L], cool: [0, 0], paint: {}, trail: {}, holes: [], ebe: Math.random() < .5 ? 0 : 1, dir: [[1, 0], [-1, 0]], alive: true, beam: {} };
        g.adv = { level: 0, target: 0, crates: P.crates, els: {}, undo: [], mini: true, tog: { A: 0, B: 0 } };
        g.race = { scores: [0, 0], target: id === "tron" ? 1 : 99 };
        g.objects = JSON.parse(JSON.stringify(P.objects));
        Object.keys(g.objects).forEach(function (k) { if (g.objects[k].type === "hole") g.mini.holes.push(k); if (g.objects[k].type === "shard") delete g.objects[k]; });
        g.totalShards = 0; g.timeLimit = R.t; g.moveLimit = 99999; g.par = 99999; g.noContinue = true; g.hintsLeft = 0;
        g.vision = g.baseVision = 99;
        g.explored = Array.from({ length: g.size }, function () { return Array(g.size).fill(true); });
        g.heroes[0].x = P.A.x; g.heroes[0].y = P.A.y; g.heroes[1].x = P.L.x; g.heroes[1].y = P.L.y;
        g.player = { x: P.A.x, y: P.A.y }; g.prevCell = { x: P.A.x, y: P.A.y };
        advSyncDoors(g);
        for (var i = 0; i < (R.hearts || 0); i += 1) raceSpawnHeart();
        var title = miniName(id) + (miniTour ? " · Tur " + (miniTour.idx + 1) + "/3" : "");
        $("gameKicker").textContent = "MİNİ OYUN · " + R.t + " SN";
        $("gameStageName").textContent = title;
        $("touchHint").textContent = (who === "bot" ? "Sen: 💧 " + NM("bulut") + " · Rakip: 🔥 " + NM("gunes") + " (bilgisayar). " : NM("bulut") + ": ok tuşları · " + NM("gunes") + ": WASD. ") + R.how;
        screenGame.classList.add("is-mini");
        screenGame.classList.toggle("is-mini-bot", who === "bot");
        if (g.banner && g.banner.children.length >= 3) {
          g.banner.children[0].textContent = miniTour ? "FİNAL TURNUVASI · TUR " + (miniTour.idx + 1) + "/3" : "MİNİ OYUN";
          g.banner.children[1].textContent = miniName(id);
          g.banner.children[2].textContent = R.t + " saniye! " + R.how;
          if (g.banner.children[3]) g.banner.children[3].textContent = "💧 " + NM("bulut") + " – 🔥 " + NM("gunes");
        }
        try { resetToasts(); } catch (error) {}
        renderMazeGrid(); updateMazeHud(); syncAdvButtons();
        if (id === "paint") { miniPaint(g, 0); miniPaint(g, 1); }
        if (id === "tag" || id === "hide") miniEbeMark(g);
        if (id === "tron") { miniTrail(g, 0); miniTrail(g, 1); }
        if (who === "bot") { g.activeHero = 0; heroUse(0); syncSwapButton(); }
        var botMs = store.mode === "hard" ? 230 : (store.mode === "medium" ? 300 : 380);
        var ticks = 0, tickMs = id === "tron" ? (store.mode === "hard" ? 170 : 210) : 100;
        miniBotTimer = window.setInterval(function () {
          if (mazeGame !== g || g.complete) { miniStopBot(); return; }
          if (g.paused || g.transitioning || !g.started) return;
          ticks += 1;
          miniTick(g, ticks * tickMs);
          if (who === "bot" && id !== "tron" && (ticks * tickMs) % botMs < tickMs) miniBotStep(g);
        }, tickMs);
      }
      // ----- Kurallar -----
      function miniPaint(g, i) {
        var p = heroPos(i), k = mazeKey(p.x, p.y);
        if (g.mini.paint[k] === i) return;
        g.mini.paint[k] = i;
        miniCellClass(g, p.x, p.y, "paint-a", i === 0); miniCellClass(g, p.x, p.y, "paint-l", i === 1);
        var sc = [0, 0]; Object.keys(g.mini.paint).forEach(function (kk) { sc[g.mini.paint[kk]] += 1; });
        g.race.scores = sc; updateMazeHud();
      }
      function miniEbeMark(g) {
        g.heroes.forEach(function (h, i) {
          if (!h.els || !h.els.actor) return;
          var t = h.els.actor.querySelector(".ebe-tag");
          if (i === g.mini.ebe && !t) { t = document.createElement("span"); t.className = "ebe-tag"; t.textContent = "🏃"; h.els.actor.appendChild(t); }
          if (i !== g.mini.ebe && t) t.remove();
        });
        $("gameKicker").textContent = "🎮 Ebe: " + (g.mini.ebe === 0 ? "💧 " + NM("bulut") : "🔥 " + NM("gunes"));
      }
      function miniTagCheck(g, now) {
        var a = heroPos(0), b = heroPos(1);
        if (Math.abs(a.x - b.x) + Math.abs(a.y - b.y) > 1) return;
        if (now < (g.mini.tagCool || 0)) return;
        g.mini.ebe = 1 - g.mini.ebe; g.mini.tagCool = now + 1500;
        var p = heroPos(g.mini.ebe);
        showMazeFloatText("🏃 Ebe oldun!", p.x, p.y, "gold"); sound(660, .08, "square"); haptic(20);
        miniEbeMark(g);
      }
      function miniBeams(g) {
        var cells = {};
        Object.keys(g.objects).forEach(function (k) {
          var o = g.objects[k];
          if (o.type !== "emitter") return;
          var p = k.split(",").map(Number), x = p[0], y = p[1], dx = o.d[0], dy = o.d[1];
          for (var n = 0; n < 80; n += 1) {
            x += dx; y += dy;
            if (!g.grid[y] || g.grid[y][x] !== 0) break;
            var c = advCrateAt(g, x, y);
            if (c) { if (!c.mirror) break; var t = dx; if (c.mirror === "/") { dx = -dy; dy = -t; } else { dx = dy; dy = t; } continue; }
            cells[mazeKey(x, y)] = true;
          }
        });
        return cells;
      }
      function miniSumoCheck(g) {
        g.mini.holes.forEach(function (k) {
          var o = g.objects[k];
          if (!o || o.type !== "filled" || o.scored) return;
          o.scored = true;
          var p = k.split(",").map(Number), scorer = p[0] < g.size / 2 ? 1 : 0;
          g.race.scores[scorer] += 1;
          showMazeFloatText("⚽ GOL! " + NM(scorer === 0 ? "bulut" : "gunes"), p[0], p[1], "gold"); sound(880, .1, "triangle"); haptic(25);
          updateMazeHud();
          window.setTimeout(function () {
            if (mazeGame !== g || g.complete) return;
            g.objects[k] = { type: "hole" }; updateMazeCell(p[0], p[1]);
            var spots = [[7, 4], [7, 8], [6, 6], [8, 6], [7, 6]].filter(function (s) { return miniFree(g, s[0], s[1]) && !advHeroAt(g, s[0], s[1], -1); });
            if (spots.length) { var sp = spots[Math.floor(Math.random() * spots.length)]; g.adv.crates.push({ id: Date.now(), x: sp[0], y: sp[1], heavy: false }); advRenderCrates(g); }
          }, 1200);
        });
      }
      function miniTrail(g, i) { var p = heroPos(i), k = mazeKey(p.x, p.y); g.mini.trail[k] = i; miniCellClass(g, p.x, p.y, i === 0 ? "trail-a" : "trail-l", true); }
      function miniTronBlocked(g, x, y) { return !g.grid[y] || g.grid[y][x] !== 0 || (mazeKey(x, y) in g.mini.trail); }
      function miniTronSpace(g, x, y) {
        var seen = {}, q = [[x, y]], n = 0; seen[mazeKey(x, y)] = 1;
        while (q.length && n < 60) { var c = q.shift(); n += 1; [[0, -1], [1, 0], [0, 1], [-1, 0]].forEach(function (d) { var nx = c[0] + d[0], ny = c[1] + d[1], k = mazeKey(nx, ny); if (seen[k] || miniTronBlocked(g, nx, ny)) return; seen[k] = 1; q.push([nx, ny]); }); }
        return n;
      }
      function miniTronStep(g) {
        if (!g.mini.alive) return;
        if (g.mini.who === "bot") {
          var me = heroPos(1), best = null, bs = -1, cur = g.mini.dir[1];
          [[0, -1], [1, 0], [0, 1], [-1, 0]].forEach(function (d) {
            if (d[0] === -cur[0] && d[1] === -cur[1]) return;
            var nx = me.x + d[0], ny = me.y + d[1];
            if (miniTronBlocked(g, nx, ny)) return;
            var sc = miniTronSpace(g, nx, ny) + (d[0] === cur[0] && d[1] === cur[1] ? 2 : 0) + Math.random();
            if (sc > bs) { bs = sc; best = d; }
          });
          if (best) g.mini.dir[1] = best;
        }
        var nxt = [0, 1].map(function (i) { var p = heroPos(i), d = g.mini.dir[i]; return { x: p.x + d[0], y: p.y + d[1] }; });
        var dead = [0, 1].map(function (i) { return miniTronBlocked(g, nxt[i].x, nxt[i].y); });
        if (nxt[0].x === nxt[1].x && nxt[0].y === nxt[1].y) dead = [true, true];
        if (dead[0] || dead[1]) {
          g.mini.alive = false;
          [0, 1].forEach(function (i) { if (dead[i]) { var p = heroPos(i); spawnMazeBurst(p.x, p.y, "spark", 16); } });
          g.race.scores = dead[0] && dead[1] ? [0, 0] : (dead[0] ? [0, 1] : [1, 0]);
          sound(140, .2, "sawtooth"); haptic(60);
          updateMazeHud();
          window.setTimeout(function () { if (mazeGame === g && !g.complete) finishMazeLevel(true, "race"); }, 500);
          return;
        }
        [0, 1].forEach(function (i) { miniSetPos(g, i, nxt[i].x, nxt[i].y); var dd = g.mini.dir[i]; var f = dd[1] < 0 ? "up" : (dd[1] > 0 ? "down" : (dd[0] < 0 ? "left" : "right")); if (i === g.ctx) g.facing = f; else g.heroes[i].facing = f; miniTrail(g, i); });
        renderMazeGrid();
      }
      function miniTick(g, ms) {
        var id = g.mini.id;
        if (id === "tron") { miniTronStep(g); return; }
        if ((id === "tag" || id === "hide") && ms % 1000 === 0) { var r = 1 - g.mini.ebe; g.race.scores[r] += 1; updateMazeHud(); }
        if (id === "tag" || id === "hide") miniTagCheck(g, ms);
        if (id === "rhythm" && ms % 1500 === 0) {
          g.adv.tog.A = 1 - g.adv.tog.A;
          Object.keys(g.objects).forEach(function (k) {
            var o = g.objects[k];
            if (o.type !== "twall") return;
            var p = k.split(",").map(Number), up = advTwallUp(g, o);
            o.open = up && (advHeroAt(g, p[0], p[1], -1) || advCrateAt(g, p[0], p[1])) ? true : !up;
            updateMazeCell(p[0], p[1]);
          });
          sound(g.adv.tog.A ? 220 : 165, .08, "square");
          mazeGrid.classList.add("beat"); window.setTimeout(function () { mazeGrid.classList.remove("beat"); }, 160);
        }
        if (id === "mirror" && ms % 300 === 0) {
          var b = miniBeams(g), old = g.mini.beam;
          Object.keys(old).forEach(function (k) { if (!b[k]) { var p = k.split(",").map(Number); miniCellClass(g, p[0], p[1], "mini-beam", false); } });
          Object.keys(b).forEach(function (k) { if (!old[k]) { var p = k.split(",").map(Number); miniCellClass(g, p[0], p[1], "mini-beam", true); } });
          g.mini.beam = b;
          [0, 1].forEach(function (i) {
            var p = heroPos(i);
            if (!b[mazeKey(p.x, p.y)] || ms < g.mini.cool[i]) return;
            g.mini.cool[i] = ms + 1500;
            g.race.scores[i] = Math.max(0, g.race.scores[i] - 1);
            showMazeFloatText("⚡ -1", p.x, p.y, "info"); sound(120, .15, "sawtooth"); haptic(30);
            var st = g.mini.start[i]; miniSetPos(g, i, st.x, st.y);
            renderMazeGrid(); updateMazeHud();
          });
        }
      }
      function miniAfterMove(g, i) {
        var id = g.mini.id;
        if (id === "paint") miniPaint(g, i);
        if (id === "sumo") miniSumoCheck(g);
      }
      function miniBotStep(g) {
        if (mazeGame !== g || g.complete) { miniStopBot(); return; }
        if (g.paused || g.transitioning || !g.started) return;
        if (Math.random() < .08) return; // bazen duraksar
        var me = heroPos(1), other = heroPos(0), id = g.mini.id, step = null, K = mazeKey;
        if (id === "paint") step = miniBfs(g, me, function (x, y) { return g.mini.paint[K(x, y)] !== 1; });
        else if (id === "tag" || id === "hide") {
          if (g.mini.ebe === 1) step = miniBfs(g, me, function (x, y) { return x === other.x && y === other.y; });
          else {
            var best = -1;
            [[0, -1], [1, 0], [0, 1], [-1, 0]].forEach(function (d) {
              var nx = me.x + d[0], ny = me.y + d[1];
              if (!miniFree(g, nx, ny)) return;
              var dist = Math.abs(nx - other.x) + Math.abs(ny - other.y) + Math.random() * 1.5;
              if (dist > best) { best = dist; step = d; }
            });
          }
        } else if (id === "sumo") {
          var tgt = null, bd = 1e9;
          g.adv.crates.forEach(function (c) { var d = Math.abs(c.x - me.x) + Math.abs(c.y - me.y); if (d < bd) { bd = d; tgt = c; } });
          if (tgt) {
            var px = tgt.x + 1, py = tgt.y;
            if (me.x === px && me.y === py) step = [-1, 0];
            else step = miniBfs(g, me, function (x, y) { return x === px && y === py; });
          }
        } else step = miniBfs(g, me, function (x, y) { var o = g.objects[K(x, y)]; return o && o.type === "rheart"; });
        if (!step) { var dirs = [[0, -1], [1, 0], [0, 1], [-1, 0]]; step = dirs[Math.floor(Math.random() * 4)]; }
        var back = g.ctx;
        heroUse(1);
        try { moveMazePlayer(step[0], step[1]); } finally { if (mazeGame === g && !g.complete) heroUse(back); }
      }
      var baseMoveMini = moveMazePlayer;
      moveMazePlayer = function (dx, dy) {
        var g = mazeGame;
        if (!g || g.kind !== "mini" || !g.mini || g.complete) return baseMoveMini(dx, dy);
        if (g.miniWait) return; // online geri sayım sürüyor
        if (g.mini.id === "tron") {
          if (g.paused || g.transitioning) return;
          var i = g.ctx, cur = g.mini.dir[i];
          if (!(dx === -cur[0] && dy === -cur[1])) g.mini.dir[i] = [dx, dy];
          if (!g.started) { g.started = true; dismissMazeBanner(); if (g.readyChip && g.readyChip.parentNode) g.readyChip.parentNode.removeChild(g.readyChip); g.readyChip = null; }
          return;
        }
        var who = g.ctx;
        baseMoveMini(dx, dy);
        if (mazeGame === g && !g.complete) miniAfterMove(g, who);
      };
      var baseFinishMini = finishMazeLevel;
      finishMazeLevel = function (success, reason) {
        var g = mazeGame;
        if (!g || g.kind !== "mini" || g.complete) return baseFinishMini(success, reason);
        miniStopBot();
        var sc = g.race.scores, a = sc[0] || 0, b = sc[1] || 0, w = miniStore().wins, R = MINI_RULES[g.mini.id] || {};
        g.heroes.forEach(function (h) { if (h.els && h.els.actor) { var t = h.els.actor.querySelector(".ebe-tag"); if (t) t.remove(); } });
        var tourDone = false;
        if (miniTour) {
          if (a > b) miniTour.wins[0] += 1; else if (b > a) miniTour.wins[1] += 1;
          miniTour.idx += 1;
          tourDone = miniTour.idx >= miniTour.list.length;
          if (tourDone) { var ta = miniTour.wins[0], tb = miniTour.wins[1]; if (ta === tb) w.tie += 1; else if (ta > tb) w.bulut += 1; else w.gunes += 1; }
        } else if (g.online && g.mini.tour) {
          // Online turnuvada misafir: genel skora yalnız turnuva sonucu işlenir
          var tw = g.mini.tour.w.slice(); if (a > b) tw[0] += 1; else if (b > a) tw[1] += 1;
          g.mini.tourAfter = tw;
          if (g.mini.tour.i + 1 >= g.mini.tour.n) { if (tw[0] === tw[1]) w.tie += 1; else if (tw[0] > tw[1]) w.bulut += 1; else w.gunes += 1; }
        } else { if (a === b) w.tie += 1; else if (a > b) w.bulut += 1; else w.gunes += 1; }
        saveStore();
        baseFinishMini(success, reason);
        var unit = R.unit ? " " + R.unit : "";
        if (g.mini.id === "tron") $("resultSub").textContent = "🐍 Işık Yılanları · " + (a === b ? "İkisi birden çarptı!" : NM(a > b ? "gunes" : "bulut") + " ize çarptı!") + " · Genel: " + w.bulut + "–" + w.gunes;
        else $("resultSub").textContent = miniName(g.mini.id) + " · " + NM("bulut") + " " + a + unit + " · " + NM("gunes") + " " + b + unit + " · Genel: " + w.bulut + "–" + w.gunes;
        var next = $("resNext");
        if (miniTour && !tourDone) {
          next.textContent = "Sonraki tur (" + (miniTour.idx + 1) + "/3) →"; next.dataset.action = "mini-tour";
          $("resultNote").hidden = false; $("resultNote").textContent = "Turnuva: 💧 " + miniTour.wins[0] + " – " + miniTour.wins[1] + " 🔥";
        } else if (miniTour && tourDone) {
          var t0 = miniTour.wins[0], t1 = miniTour.wins[1];
          $("resultTitle").textContent = t0 === t1 ? "Turnuva berabere! 🤝🏆" : NM(t0 > t1 ? "bulut" : "gunes") + " şampiyon! 🏆👑";
          $("resultNote").hidden = false; $("resultNote").textContent = "Final Turnuvası: 💧 " + t0 + " – " + t1 + " 🔥";
          next.textContent = "Yeni turnuva"; next.dataset.action = "mini-final";
          miniTour = null;
        } else { next.textContent = "🔁 Rövanş"; next.dataset.action = "mini-again"; }
        next.disabled = false;
        if (g.online) {
          // Online: rövanşı / sonraki turu ev sahibi başlatır; misafir bekler
          if (g.online.role === "host") {
            if (next.dataset.action === "mini-tour") next.dataset.action = "mini-online-tour";
            else if (next.dataset.action === "mini-final") next.dataset.action = "mini-online-final";
            else { next.dataset.action = "mini-online"; next.textContent = "Rövanş (online)"; }
          } else {
            var gt = g.mini.tour, ga = g.mini.tourAfter;
            next.dataset.action = ""; next.disabled = true;
            next.textContent = gt && gt.i + 1 < gt.n ? "Sonraki turu ev sahibi başlatır" : "Rövanşı ev sahibi başlatır";
            if (gt && ga) {
              $("resultNote").hidden = false;
              $("resultNote").textContent = (gt.i + 1 >= gt.n ? "Final Turnuvası: 💧 " : "Turnuva: 💧 ") + ga[0] + " – " + ga[1] + " 🔥";
              if (gt.i + 1 >= gt.n) $("resultTitle").textContent = ga[0] === ga[1] ? "Turnuva berabere! 🤝🏆" : NM(ga[0] > ga[1] ? "bulut" : "gunes") + " şampiyon! 🏆👑";
            }
          }
          $("resLevels").textContent = "Odaya dön";
          return;
        }
        $("resLevels").textContent = "Mini Oyunlar";
      };
      var baseStopMini = stopMazeActivity;
      stopMazeActivity = function () { miniStopBot(); return baseStopMini(); };
      var baseStartRunMini = startRun;
      startRun = function (cfg) {
        screenGame.classList.remove("is-mini", "is-mini-bot");
        return baseStartRunMini(cfg);
      };
      var baseSvgMini = mazeObjSvg;
      mazeObjSvg = function (type, obj) {
        if (type === "rheart" && mazeGame && mazeGame.mini) return '<svg viewBox="0 0 32 32"><path d="M9 5h14l6 8-13 16L3 13Z" fill="#7fe6ff" stroke="#1a5a8a" stroke-width="1.4" stroke-linejoin="round"/><path d="M3 13h26M9 5l4 8 3 16M23 5l-4 8-3 16M13 13l3-8 3 8" stroke="#e8fbff" stroke-width="1" fill="none"/><path d="M10 8l2 3" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/></svg>';
        return baseSvgMini(type, obj);
      };
      $("miniClose").addEventListener("click", function () { closeOverlay("ovMini"); });

      $("resNext").addEventListener("click", function (e) {
        var a = this.dataset.action, g = mazeGame;
        if (a === "mini-tour" && miniTour) { e.stopImmediatePropagation(); miniStart(miniTour.list[miniTour.idx], miniTour.who); }
        else if (a === "mini-final" && g && g.mini) { e.stopImmediatePropagation(); miniStart("final", g.mini.who); }
        else if (a === "mini-online" && g && g.mini && typeof onlineStartMini === "function") { e.stopImmediatePropagation(); onlineStartMini(g.mini.id); }
        else if (a === "mini-online-tour" && miniTour && typeof onlineStartMini === "function") { e.stopImmediatePropagation(); onlineStartMini(miniTour.list[miniTour.idx]); }
        else if (a === "mini-online-final" && typeof onlineStartMini === "function") { e.stopImmediatePropagation(); onlineStartMini("final"); }
      }, true);
      function miniReapply(g, only) {
        if (!g || !g.mini || !g.board) return;
        var apply = function (k) {
          var p = k.split(","), x = +p[0], y = +p[1];
          if (only && only !== k) return;
          if (g.mini.paint[k] !== undefined) { miniCellClass(g, x, y, "paint-a", g.mini.paint[k] === 0); miniCellClass(g, x, y, "paint-l", g.mini.paint[k] === 1); }
          if (g.mini.trail[k] !== undefined) miniCellClass(g, x, y, g.mini.trail[k] === 0 ? "trail-a" : "trail-l", true);
          if (g.mini.beam[k]) miniCellClass(g, x, y, "mini-beam", true);
        };
        if (only) apply(only);
        else {
          Object.keys(g.mini.paint).forEach(apply); Object.keys(g.mini.trail).forEach(apply); Object.keys(g.mini.beam).forEach(apply);
          if (g.mini.id === "tag" || g.mini.id === "hide") miniEbeMark(g); // misafirde ebe işareti anlık görüntüden
        }
      }
      var baseRenderMini = renderMazeGrid;
      renderMazeGrid = function () { baseRenderMini(); var g = mazeGame; if (g && g.kind === "mini" && g.mini) miniReapply(g); };
      var baseCellMini = updateMazeCell;
      updateMazeCell = function (x, y) { var r = baseCellMini(x, y); var g = mazeGame; if (g && g.kind === "mini" && g.mini) miniReapply(g, mazeKey(x, y)); return r; };
