
      // ---------- Macera ipucu sistemi (Faz B) ----------
      // Her bölümün botla doğrulanmış makro çözümü (levels.json → macro) ve her makro adımdan
      // önceki nesne durumunun özeti (hs) oyuna gömülüdür. Oyuncunun o anki nesne düzeni bu
      // özetlerle karşılaştırılır; eşleşen adımdan sonraki hamle 3 kademede gösterilir.
      var HINT_D = { U: [0, -1], R: [1, 0], D: [0, 1], L: [-1, 0] };
      var HINT_AR = { U: "↑", R: "→", D: "↓", L: "←" };
      var HINT_NUDGE_SEC = 90, HINT_NUDGE_UNDO = 6;
      function hintHash(s) {
        var h = 0x811c9dc5;
        for (var i = 0; i < s.length; i += 1) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; }
        return ("0000000" + h.toString(16)).slice(-8);
      }
      // Kahramanlardan bağımsız durum: sandıklar, nesnelerin varlığı, kol konumları, aç/kapa grupları.
      // Kırıklar (toplanma sırası serbest) ve basınç plakaları (kahraman üstünde durunca değişir) sayılmaz.
      function hintSigOf(objects, crates, tog) {
        var parts = Object.keys(objects || {}).sort().map(function (k) {
          var o = objects[k];
          if (!o || o.type === "shard") return "";
          return k + o.type + (o.type === "tlever" ? (o.on ? 1 : 0) : "");
        }).filter(Boolean);
        var cs = (crates || []).map(function (c) { return [c.id, c.x, c.y, c.mirror == null ? "" : String(c.mirror)].join(":"); }).sort();
        var t = tog || {};
        var ts = Object.keys(t).sort().map(function (k) { return k + "=" + JSON.stringify(t[k]); });
        return hintHash(parts.join("|") + "#" + cs.join("|") + "#" + ts.join(","));
      }
      function hintSig(g) { return hintSigOf(g.objects, g.adv.crates, g.adv.tog); }
      function hintDef(g) { return g && g.adv ? ADV_LEVELS[String(g.adv.level)] : null; }
      function hintActive(g) { return Boolean(g && g.adv && !g.online && !g.race && store.hints !== false); }
      function hintPos(g, i) { return i === g.ctx ? g.player : g.heroes[i]; }
      function hintWet(g, i) { return (i === g.ctx ? g.wet : g.heroes[i].wet) > 0; }

      // Oyuncu çözümün neresinde? {i, m, hero} | {off:true, back:N} | {done:true} | null
      function hintPlan(g) {
        var def = hintDef(g);
        if (!def || !def.macro || !def.hs) return null;
        var M = def.macro, HS = def.hs, H = hintSig(g), cand = [];
        HS.forEach(function (h, i) { if (h === H) cand.push(i); });
        if (!cand.length) {
          var u = g.adv.undo || [];
          for (var k = u.length - 1, n = 1; k >= 0 && n <= 80; k -= 1, n += 1) {
            if (HS.indexOf(hintSigOf(u[k].objects, u[k].crates, u[k].tog)) >= 0) return { off: true, back: n };
          }
          return { off: true, back: 0 };
        }
        var prev = g.adv.hintI || 0, i = null;
        cand.forEach(function (c) { if (i === null && c >= prev) i = c; });
        if (i === null) i = cand[cand.length - 1];
        var s = i;
        for (; s < M.length; s += 1) {
          var m = M[s], hi = m[0] === "a" ? 0 : 1, p = hintPos(g, hi);
          if (m[1] === "walk" && p.x === m[2][0] && p.y === m[2][1]) continue;
          if (m[1] === "water" && hintWet(g, hi)) continue;
          break;
        }
        // aynı düzen bloğunda tamamlanan yürüyüşler unutulmasın (biri sonradan kenara çekilse de)
        g.adv.hintI = s < M.length && HS[s] === H ? s : i;
        if (s >= M.length) return { done: true, i: s };
        return { i: s, m: M[s], hero: M[s][0] === "a" ? 0 : 1 };
      }
      // Adımın "nereye bakmalı" karosu
      function hintFocus(g, m) {
        var x = m[2][0], y = m[2][1], d = HINT_D[m[3]];
        if (m[1] === "walk" || m[1] === "lever" || !d) return { x: x, y: y };
        if (m[1] === "mag") {
          for (var k = 1; k < 16; k += 1) { var cx = x + d[0] * k, cy = y + d[1] * k; if (advCrateAt(g, cx, cy)) return { x: cx, y: cy }; if (!g.grid[cy] || g.grid[cy][cx] !== 0) break; }
        }
        return { x: x + d[0], y: y + d[1] };
      }
      function hintText(m, hero) {
        var who = NM(hero === 0 ? "bulut" : "gunes"), a = HINT_AR[m[3]] || "";
        switch (m[1]) {
          case "push": return who + ": sandığı " + a + " it";
          case "lever": return who + ": şaltere bas";
          case "water": return who + ": suya gir " + a;
          case "burn": return who + ": dikenleri yak " + a;
          case "mag": return who + ": 🧲 mıknatısı aç (E), sonra " + a;
          default: return who + ": parlayan yere yürü";
        }
      }
      // Kahramandan hedef karoya kısa yol (yalnız gösterim; buz/bant kaymaları yok sayılır)
      function hintPath(g, hi, tx, ty) {
        var s = hintPos(g, hi), o2 = hintPos(g, 1 - hi), K = function (x, y) { return x + "," + y; };
        var prev = {}; prev[K(s.x, s.y)] = null;
        var q = [[s.x, s.y]];
        function ok(x, y) {
          if (!g.grid[y] || g.grid[y][x] !== 0 || advCrateAt(g, x, y)) return false;
          if (o2.x === x && o2.y === y && !(x === tx && y === ty)) return false;
          var o = g.objects[K(x, y)];
          if (!o) return true;
          if (["hole", "emitter", "detector", "fan", "thorn", "seed"].indexOf(o.type) >= 0) return false;
          if ((o.type === "twall" || o.type === "pdoor") && !o.open) return false;
          if (o.type === "water" && hi === 1) return false;
          return true;
        }
        for (var qi = 0; qi < q.length; qi += 1) {
          var c = q[qi];
          if (c[0] === tx && c[1] === ty) {
            var out = [], k = K(c[0], c[1]);
            while (prev[k]) { var pp = k.split(",").map(Number); out.unshift({ x: pp[0], y: pp[1] }); k = prev[k]; }
            return out;
          }
          ["U", "R", "D", "L"].forEach(function (d) {
            var nx = c[0] + HINT_D[d][0], ny = c[1] + HINT_D[d][1], po = g.objects[K(nx, ny)];
            if (po && po.type === "aportal" && po.to) {
              var mine = po.who === "both" || (po.who === "gunes") === (hi === 1);
              if (mine && !(K(po.to.x, po.to.y) in prev) && !advCrateAt(g, po.to.x, po.to.y)) { prev[K(po.to.x, po.to.y)] = K(c[0], c[1]); q.push([po.to.x, po.to.y]); }
              return;
            }
            if (K(nx, ny) in prev || !ok(nx, ny)) return;
            prev[K(nx, ny)] = K(c[0], c[1]); q.push([nx, ny]);
          });
        }
        return [];
      }
      function hintNode(cls, x, y, life, extra) {
        var p = getMazeCellCenter(x, y), el = document.createElement("span");
        el.className = cls; el.style.setProperty("--px", p.x); el.style.setProperty("--py", p.y);
        if (extra) extra(el);
        spawnMazeNode(el, life);
        return el;
      }
      function hintClear() {
        var g = mazeGame;
        if (!g || !g.board) return;
        Array.prototype.forEach.call(g.board.fx.querySelectorAll(".kl-hint-ring,.kl-hint-arrow,.kl-hint-who,.kl-hint-path"), function (e) { if (e.parentNode) e.parentNode.removeChild(e); });
      }
      function hintFlash(id) {
        var b = $(id); if (!b) return;
        b.classList.remove("kl-hint-flash"); void b.offsetWidth; b.classList.add("kl-hint-flash");
        window.setTimeout(function () { b.classList.remove("kl-hint-flash"); }, 4200);
      }
      // 💡 düğmesi: her dokunuş aynı adım için bir kademe daha açar (K1 → K2 → K3)
      function advHintUse() {
        var g = mazeGame;
        if (!hintActive(g) || g.complete || g.transitioning || !g.board) return false;
        var plan = hintPlan(g);
        if (!plan) return false;
        g.adv.hintsUsed = (g.adv.hintsUsed || 0) + 1;
        g.adv.nudgeT = 0; g.adv.nudgeU = g.adv.undoN || 0;
        hintClear();
        Array.prototype.forEach.call(document.querySelectorAll(".adv-toast"), function (t) { if (t.parentNode) t.parentNode.removeChild(t); });
        window.setTimeout(hintSyncBtn, 0);
        if (plan.off) {
          if (plan.back > 0) { advToast("💡 Bu düzen çözümden uzaklaştı · ↶ " + plan.back + " kez geri al"); hintFlash("btnUndo"); }
          else { advToast("💡 Bu düzen çözümden uzaklaştı · ↻ baştan dene"); hintFlash("btnRestart"); }
          announceMaze("İpucu: bu düzen çözümden uzaklaştı. " + (plan.back > 0 ? plan.back + " kez geri al." : "Bölümü baştan dene."));
          g.adv.hintStep = -1; g.adv.hintLv = 0;
          return true;
        }
        if (plan.done) { advToast("💡 Neredeyse bitti: ikiniz de yıldıza ulaşın"); return true; }
        var lv = g.adv.hintStep === plan.i ? Math.min(2, (g.adv.hintLv || 0) + 1) : 0;
        g.adv.hintStep = plan.i; g.adv.hintLv = lv;
        var m = plan.m, f = hintFocus(g, m), life = 6500;
        hintNode("kl-hint-ring", f.x, f.y, life);
        var msg = "💡 Parlayan yere bak";
        if (lv >= 1) {
          var hp = hintPos(g, plan.hero);
          hintNode("kl-hint-who", hp.x, hp.y, life, function (el) { el.classList.add(plan.hero === 0 ? "is-a" : "is-l"); });
          if (m[3] && m[1] !== "walk" && m[1] !== "lever") hintNode("kl-hint-arrow", m[2][0], m[2][1], life, function (el) { el.textContent = HINT_AR[m[3]]; });
          msg = "💡 " + hintText(m, plan.hero);
        }
        if (lv >= 2) {
          hintPath(g, plan.hero, m[2][0], m[2][1]).forEach(function (c, k) {
            hintNode("kl-hint-path", c.x, c.y, life, function (el) { el.style.setProperty("--hd", (k * .07).toFixed(2) + "s"); });
          });
        }
        advToast(msg + (lv < 2 ? " · tekrar dokun: daha fazla" : ""));
        announceMaze("İpucu " + (lv + 1) + ". kademe. " + msg.replace("💡 ", ""));
        sound(740, .08, "sine"); window.setTimeout(function () { sound(988, .1, "sine"); }, 80);
        return true;
      }
      function hintSyncBtn() {
        var g = mazeGame, b = $("btnHint");
        if (!b || !g || !g.adv || g.online || g.race) return false;
        var on = store.hints !== false;
        b.hidden = !on;
        b.classList.remove("is-buy");
        b.disabled = !on || g.complete;
        var next = 1;
        var plan = on && g.board && !g.complete ? hintPlan(g) : null;
        if (plan && !plan.off && !plan.done && g.adv.hintStep === plan.i) next = Math.min(3, (g.adv.hintLv || 0) + 2);
        $("hintCount").textContent = plan && plan.off ? "↶" : String(next);
        b.setAttribute("aria-label", "İpucu, " + next + ". kademe");
        b.title = "İpucu (H): her dokunuş biraz daha gösterir";
        return true;
      }
      // "Takıldın mı?": 90 sn ilerleme yoksa ya da 6+ geri alma → düğme hafifçe parlar
      function hintTick() {
        var g = mazeGame, b = $("btnHint");
        if (!b) return;
        if ($("screenGame") && $("screenGame").hidden && !b.classList.contains("kl-hint-nudge")) return;
        if (!hintActive(g)) { b.classList.remove("kl-hint-nudge"); return; }
        hintSyncBtn();
        if (g.complete || g.paused || !g.started) return;
        var H = hintSig(g);
        if (g.adv.nudgeH !== H) {
          var def = hintDef(g), idx = def && def.hs ? def.hs.indexOf(H) : -1;
          if (idx > (g.adv.nudgeBest == null ? -1 : g.adv.nudgeBest)) { g.adv.nudgeBest = idx; g.adv.nudgeT = 0; g.adv.nudgeU = g.adv.undoN || 0; }
          g.adv.nudgeH = H;
        }
        g.adv.nudgeT = (g.adv.nudgeT || 0) + 1;
        var stuck = g.adv.nudgeT >= HINT_NUDGE_SEC || (g.adv.undoN || 0) - (g.adv.nudgeU || 0) >= HINT_NUDGE_UNDO;
        if (b.classList.contains("kl-hint-nudge") !== stuck) b.classList.toggle("kl-hint-nudge", stuck);
      }
      (function hintInit() {
        if (store.hints == null) store.hints = true;
        var st = document.createElement("style");
        st.textContent =
          "#mazeGrid .kl-hint-ring{position:absolute;left:var(--px);top:var(--py);z-index:8;width:calc(108% / var(--maze-columns));aspect-ratio:1;border-radius:50%;border:3px solid #ffe27a;box-shadow:0 0 18px 6px rgba(255,214,90,.6),inset 0 0 12px rgba(255,236,150,.7);transform:translate(-50%,-50%);animation:kl-hint-pulse 1.1s ease-in-out infinite,kl-hint-out 6.5s linear both;pointer-events:none}" +
          "#mazeGrid .kl-hint-who{position:absolute;left:var(--px);top:var(--py);z-index:8;width:calc(90% / var(--maze-columns));aspect-ratio:2.2;border-radius:50%;border:3px dashed #fff;transform:translate(-50%,10%);animation:kl-hint-spin 3s linear infinite,kl-hint-out 6.5s linear both;pointer-events:none}" +
          "#mazeGrid .kl-hint-who.is-a{border-color:#8fd3ff}#mazeGrid .kl-hint-who.is-l{border-color:#ffb36b}" +
          "#mazeGrid .kl-hint-arrow{position:absolute;left:var(--px);top:var(--py);z-index:9;transform:translate(-50%,-50%);font:900 clamp(16px,5.4vw,30px)/1 system-ui,sans-serif;color:#fff;text-shadow:0 0 6px #ff9d2e,0 2px 0 #b25a00;animation:kl-hint-bob .6s ease-in-out infinite alternate,kl-hint-out 6.5s linear both;pointer-events:none}" +
          "#mazeGrid .kl-hint-path{position:absolute;left:var(--px);top:var(--py);z-index:7;width:calc(34% / var(--maze-columns));aspect-ratio:1;border-radius:50%;background:radial-gradient(circle,#fffbe0,#ffd34d 55%,rgba(255,180,60,0) 75%);box-shadow:0 0 10px 3px rgba(255,211,77,.5);transform:translate(-50%,-50%) scale(0);animation:maze-hint 6.4s ease-out var(--hd,0s) both;pointer-events:none}" +
          "@keyframes kl-hint-pulse{0%,100%{transform:translate(-50%,-50%) scale(.92)}50%{transform:translate(-50%,-50%) scale(1.08)}}" +
          "@keyframes kl-hint-spin{to{rotate:360deg}}" +
          "@keyframes kl-hint-bob{to{margin-top:-6px}}" +
          "@keyframes kl-hint-out{0%,85%{opacity:1}100%{opacity:0}}" +
          "#btnHint.kl-hint-nudge{animation:kl-hint-glow 1.6s ease-in-out infinite}" +
          "@keyframes kl-hint-glow{0%,100%{box-shadow:0 0 0 0 rgba(255,214,90,0)}50%{box-shadow:0 0 0 4px rgba(255,214,90,.55),0 0 18px 4px rgba(255,214,90,.5)}}" +
          ".kl-hint-flash{animation:kl-hint-glow .8s ease-in-out 5}" +
          "@media (prefers-reduced-motion:reduce){#mazeGrid .kl-hint-ring,#mazeGrid .kl-hint-who,#mazeGrid .kl-hint-arrow{animation:kl-hint-out 6.5s linear both}#btnHint.kl-hint-nudge{animation:none;box-shadow:0 0 0 4px rgba(255,214,90,.6)}}";
        document.head.appendChild(st);
        var t = $("tglHints");
        function sync() { if (t) t.setAttribute("aria-pressed", String(store.hints !== false)); hintSyncBtn(); }
        if (t) t.addEventListener("click", function () { store.hints = store.hints === false; saveStore(); sync(); sound(660, .08, "sine"); });
        sync();
        window.setInterval(hintTick, 1000);
        window.setTimeout(function () { if (window.__kl) { window.__kl.hintSig = function () { return hintSig(mazeGame); }; window.__kl.hintPlan = function () { return hintPlan(mazeGame); }; window.__kl.hintUse = advHintUse; window.__kl.advSnapPush = function () { var g = mazeGame; g.adv.undo.push(advSnap(g)); }; window.__kl.hintTick = hintTick; window.__kl.advUndo = advUndo; } }, 0);
      })();
