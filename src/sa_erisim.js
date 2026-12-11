
      // ---------- Erişilebilirlik ve kontroller (Faz H1) ----------
      // 1) Renk körlüğü simgeleri: renkli plaka/kapı/dedektörlere şekil (yeşil ●, mor ▲, turuncu ■)
      // 2) Yön tuşu (pad) konumu: sol / orta / sağ el
      // 3) Oyun kolu (Gamepad API): 1. kol mavi kahraman (oklar), 2. kol turuncu kahraman (WASD); menülerde gezinme
      var ER_SHAPE = {
        green: '<circle cx="16" cy="16" r="4.2" fill="#fff" stroke="#0d3a20" stroke-width="1.4"/>',
        purple: '<path d="M16 11l5 9h-10z" fill="#fff" stroke="#2c1448" stroke-width="1.4" stroke-linejoin="round"/>',
        orange: '<rect x="12" y="12" width="8" height="8" rx="1" fill="#fff" stroke="#4a2200" stroke-width="1.4"/>'
      };
      function erCb() { return store.cbSymbols !== false; }
      (function erSymbols() {
        var base = mazeObjSvg;
        mazeObjSvg = function (type, obj) {
          var s = base.apply(this, arguments);
          if (erCb() && obj && obj.c && ER_SHAPE[obj.c] && (type === "pplate" || type === "pdoor" || type === "detector") && typeof s === "string" && s.lastIndexOf("</svg>") > 0) {
            var sym = type === "pdoor" && obj.open ? ER_SHAPE[obj.c].replace('fill="#fff"', 'fill="none"') : ER_SHAPE[obj.c];
            s = s.slice(0, s.lastIndexOf("</svg>")) + '<g class="er-sym">' + sym + "</g></svg>";
          }
          return s;
        };
      })();
      function erHand() { return store.hand === "sol" || store.hand === "sag" ? store.hand : "orta"; }
      function erApplyHand() {
        document.body.classList.toggle("el-sol", erHand() === "sol");
        document.body.classList.toggle("el-sag", erHand() === "sag");
        Array.prototype.forEach.call(document.querySelectorAll("#erHand button"), function (b) { b.setAttribute("aria-pressed", String(b.dataset.el === erHand())); });
      }
      // ---------- Oyun kolu ----------
      var ER_PAD = { prev: {}, rep: {}, raf: 0, n: 0 };
      var ER_DIR = [["up", 12, 1, -1], ["down", 13, 1, 1], ["left", 14, 0, -1], ["right", 15, 0, 1]];
      function erKey(key) { document.dispatchEvent(new KeyboardEvent("keydown", { key: key, bubbles: true, cancelable: true })); }
      function erVisibleOverlay() {
        var open = overlays.filter(function (id) { return $(id) && !$(id).hidden; });
        return open.length ? $(open[open.length - 1]) : null;
      }
      function erFocusMove(step) {
        var root = erVisibleOverlay() || document.querySelector("section.screen:not([hidden])") || document.body;
        var list = Array.prototype.filter.call(root.querySelectorAll("button, a[href], area[href], input, select, [tabindex]:not([tabindex='-1'])"), function (e) { return !e.disabled && e.offsetParent != null; });
        if (!list.length) return;
        var i = list.indexOf(document.activeElement);
        list[(i + step + list.length) % list.length].focus();
      }
      function erInGame() { return !screenGame.hidden && !erVisibleOverlay(); }
      function erPress(pi, name) {
        var many = ER_PAD.n > 1, game = erInGame();
        var arrows = { up: "ArrowUp", down: "ArrowDown", left: "ArrowLeft", right: "ArrowRight" }, wasd = { up: "w", down: "s", left: "a", right: "d" };
        if (arrows[name]) {
          if (!game) { erFocusMove(name === "up" || name === "left" ? -1 : 1); return; }
          var useWasd = many ? pi === 1 : Boolean(mazeGame && mazeGame.duo && !mazeGame.online && (mazeGame.activeHero || 0) === 1);
          erKey(useWasd ? wasd[name] : arrows[name]);
          return;
        }
        if (name === "a") { if (game) erKey("q"); else if (document.activeElement && document.activeElement !== document.body) document.activeElement.click(); else erFocusMove(1); }
        else if (name === "b") { if (game) { var u = $("btnUndo"); if (u && !u.hidden && !u.disabled) u.click(); } else erKey("Escape"); }
        else if (name === "x") { if (game) erKey("h"); }
        else if (name === "y") { if (game) erKey("e"); }
        else if (name === "start") { erKey(game ? "p" : "Escape"); }
        else if (name === "back") { if (game) erKey("r"); }
      }
      function erPoll(now) {
        ER_PAD.raf = 0;
        var pads = navigator.getGamepads ? Array.prototype.filter.call(navigator.getGamepads(), Boolean) : [];
        ER_PAD.n = pads.length;
        pads.forEach(function (p, pi) {
          var btn = function (i) { return Boolean(p.buttons[i] && p.buttons[i].pressed); };
          var ax = p.axes || [], cur = {};
          ER_DIR.forEach(function (d) { cur[d[0]] = btn(d[1]) || (d[2] === 0 ? (d[3] < 0 ? ax[0] < -.5 : ax[0] > .5) : (d[3] < 0 ? ax[1] < -.5 : ax[1] > .5)); });
          cur.a = btn(0); cur.b = btn(1); cur.x = btn(2); cur.y = btn(3); cur.back = btn(8); cur.start = btn(9);
          Object.keys(cur).forEach(function (k) {
            var id = pi + ":" + k, was = ER_PAD.prev[id];
            if (cur[k] && !was) { erPress(pi, k); ER_PAD.rep[id] = now + 260; }
            else if (cur[k] && was && ER_PAD.rep[id] && now >= ER_PAD.rep[id] && ["up", "down", "left", "right"].indexOf(k) >= 0) { erPress(pi, k); ER_PAD.rep[id] = now + 150; }
            ER_PAD.prev[id] = cur[k];
          });
        });
        if (pads.length) ER_PAD.raf = window.requestAnimationFrame(erPoll);
      }
      function erPadStart() { if (!ER_PAD.raf) ER_PAD.raf = window.requestAnimationFrame(erPoll); }
      (function erInit() {
        if (store.cbSymbols == null) store.cbSymbols = true;
        var st = document.createElement("style");
        st.textContent = "body.el-sol .maze-dpad{justify-self:start;align-self:flex-start;margin-left:10px}body.el-sag .maze-dpad{justify-self:end;align-self:flex-end;margin-right:10px}" +
          "@media (orientation:landscape){body.el-sol #screenGame .maze-dpad{order:-1;align-self:center;margin:0}body.el-sag #screenGame .maze-dpad{order:3;align-self:center;margin:0}}" +
          "#mazeGrid .er-sym{pointer-events:none}" +
          ".er-chips{display:flex;gap:6px;flex-wrap:wrap;margin-top:8px}.er-chips button{min-height:40px;padding:6px 12px;border-radius:999px;border:1px solid rgba(255,255,255,.18);background:rgba(255,255,255,.06);color:inherit;font:inherit;font-size:13px}.er-chips button[aria-pressed=true]{background:#ffd36a;color:#2a1a00;font-weight:700}";
        document.head.appendChild(st);
        var block = document.querySelector("#ovSettings .ctl-cards");
        if (block && !$("erHand")) {
          var row = document.createElement("div"); row.className = "er-chips"; row.id = "erHand"; row.setAttribute("role", "group"); row.setAttribute("aria-label", "Yön tuşlarının yeri");
          row.innerHTML = '<span style="align-self:center;font-size:12px;opacity:.75">Yön tuşları:</span><button type="button" data-el="sol">Sol el</button><button type="button" data-el="orta">Orta</button><button type="button" data-el="sag">Sağ el</button>';
          block.parentNode.insertBefore(row, block.nextSibling);
          Array.prototype.forEach.call(row.querySelectorAll("button"), function (b) { b.addEventListener("click", function () { store.hand = b.dataset.el; saveStore(); erApplyHand(); haptic(10); }); });
        }
        var t = $("tglCb");
        function sync() { if (t) t.setAttribute("aria-pressed", String(erCb())); }
        if (t) t.addEventListener("click", function () { store.cbSymbols = !erCb(); saveStore(); sync(); if (mazeGame && mazeGame.board) { try { renderMazeGrid(); } catch (e) {} } sound(660, .08, "sine"); });
        sync(); erApplyHand();
        window.addEventListener("gamepadconnected", function () { erPadStart(); try { advToast("🎮 Oyun kolu bağlandı"); } catch (e) {} });
        erPadStart();
        window.setTimeout(function () { if (window.__kl) { window.__kl.erPress = erPress; window.__kl.erPadN = function (n) { ER_PAD.n = n; }; } }, 0);
      })();
