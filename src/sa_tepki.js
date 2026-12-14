      // ---------- Karakter tepkileri (L17.3) ----------
      // Stilden bağımsız: 7 karakter stilinin çizim koduna dokunmaz; yalnız kahramanın canlandırma durumunu (yön, sıkışma,
      // zıplama, göz kırpma) kısa süreliğine yönlendirir ve kahramanın üstünde küçük ifade balonları gösterir.
      // (a) boşta: uzun beklemede esneme; (b) iki kahraman yan yana gelince birbirine dönüp el sallama, bölüm bitişinde beşlik.
      var TEPKI = { waveAt: -1e9, apart: true };  // waveAt: performance.now saniyesi; açılışta ilk selam hemen olabilsin
      var TEPKI_ESNE = 12, TEPKI_EL_ARA = 25;
      function tepkiStil() {
        if ($("klTepkiStil")) return;
        var st = document.createElement("style"); st.id = "klTepkiStil";
        st.textContent = "#mazeGrid .kl-balon{position:absolute;z-index:45;pointer-events:none;left:calc((var(--ax,0) + .5) * 100% / var(--maze-columns));top:calc(var(--ay,0) * 100% / var(--maze-columns));" +
          "transform:translate(-50%,-155%);font-size:clamp(14px,3.4vw,24px);line-height:1;padding:.26em .4em;border-radius:1.1em 1.25em 1.05em 1.2em;border:2px solid #2b1e15;background:radial-gradient(circle at 32% 28%,#faf0d8,#ecd8ad);box-shadow:0 4px 10px rgba(14,10,6,.48),inset 0 -2px 0 rgba(120,82,42,.2);transition:left .14s ease-out,top .14s ease-out;animation:kl-balon 1.7s ease-out forwards}" +
          "#mazeGrid .kl-balon::before{content:'';position:absolute;left:42%;bottom:-.32em;width:.3em;height:.3em;border-radius:50%;background:#f2e2bf;border:1.5px solid #2b1e15;box-shadow:0 2px 3px rgba(0,0,0,.3)}" +
          "#mazeGrid .kl-balon::after{content:'';position:absolute;left:50%;bottom:-.54em;width:.18em;height:.18em;border-radius:50%;background:#e9d5aa;border:1.5px solid #2b1e15}" +
          "@keyframes kl-balon{0%{opacity:0;scale:.4}12%{opacity:1;scale:1.12}22%{scale:1}80%{opacity:1}100%{opacity:0;translate:0 -.6em}}" +
          "@media (prefers-reduced-motion:reduce){#mazeGrid .kl-balon{animation:kl-balon-sade 1.7s linear forwards}@keyframes kl-balon-sade{0%,85%{opacity:1}100%{opacity:0}}}";
        document.head.appendChild(st);
      }
      // Kahramanın üstünde balon; kahraman yürürse balon da izler
      function tepkiBalon(actor, txt) {
        if (!actor || !mazeGrid || !actor.isConnected) return;
        tepkiStil();
        var old = actor.__klBalon; if (old && old.isConnected) old.remove();
        var b = document.createElement("span"); b.className = "kl-balon"; b.setAttribute("aria-hidden", "true"); b.textContent = txt;
        b.__actor = actor; actor.__klBalon = b;
        b.style.setProperty("--ax", actor.style.getPropertyValue("--ax")); b.style.setProperty("--ay", actor.style.getPropertyValue("--ay"));
        mazeGrid.appendChild(b);
        window.setTimeout(function () { if (b.isConnected) b.remove(); }, 1800);
      }
      function tepkiBalonIzle() {
        if (!mazeGrid) return;
        Array.prototype.forEach.call(mazeGrid.querySelectorAll(".kl-balon"), function (b) {
          var ac = b.__actor; if (!ac) return;
          var x = ac.style.getPropertyValue("--ax"), y = ac.style.getPropertyValue("--ay");
          if (b.style.getPropertyValue("--ax") !== x) b.style.setProperty("--ax", x);
          if (b.style.getPropertyValue("--ay") !== y) b.style.setProperty("--ay", y);
        });
      }
      function tepkiTick(a, cell, dt, actor) {
        if (!a.live || !mazeGame) return;
        // (a) esneme: 12 sn kıpırdamadan beklerse bir kez esner (yürüyünce yeniden kurulur)
        if (a.moving) { a.tBos = 0; a.esnedi = false; a.esneT = 0; }
        else a.tBos = (a.tBos || 0) + dt;
        if (!a.esnedi && a.tBos > TEPKI_ESNE && !(a.selamT > 0)) { a.esnedi = true; a.esneT = 1.5; tepkiBalon(actor, "🥱"); }
        if (a.esneT > 0) {
          a.esneT = Math.max(0, a.esneT - dt);
          var u = 1 - a.esneT / 1.5;
          a.sq = -.24 * Math.sin(Math.PI * Math.min(1, u * 1.25));     // yukarı doğru gerinme
          if (u > .15 && u < .8) a.blink = Math.max(a.blink, .05);      // gözler kapalı
          a.dirY = 1;
        }
        // (b) selam: yönlendirilen süre boyunca arkadaşına yan dönük bakar
        if (a.selamT > 0) { a.selamT = Math.max(0, a.selamT - dt); if (!a.moving) { a.dirY = 0; a.face = a.selamYon; a.hold = true; } }
      }
      // İki kahraman: ayrıyken yan yana gelip ikisi de durunca birbirine döner, biri el sallar, öteki gülümser
      function tepkiCift() {
        if (!mazeGame || !mazeGame.duo) return;
        var hs = hdHeroes(); if (hs.length < 2) return;
        // yeni bölüm: kahramanlar yan yana başlar; selam için önce ayrılmaları gerekir
        if (TEPKI.oyun !== mazeGame) { TEPKI.oyun = mazeGame; TEPKI.apart = false; }
        var A = hdState(hs[0].type), B = hdState(hs[1].type);
        if (A.x === null || B.x === null) return;
        var cell = (mazeGrid.clientWidth || 400) / (mazeGame.size || 10), d = Math.hypot(A.x - B.x, A.y - B.y);
        if (d > cell * 2.4) TEPKI.apart = true;
        var now = performance.now() / 1000;
        if (TEPKI.apart && d <= cell * 1.6 && !A.moving && !B.moving && A.still > .8 && B.still > .8 && now - TEPKI.waveAt > TEPKI_EL_ARA && A.live) {
          TEPKI.apart = false; TEPKI.waveAt = now;
          var yon = B.x >= A.x ? 1 : -1;
          A.selamT = B.selamT = 1.8; A.selamYon = yon; B.selamYon = -yon; A.esneT = B.esneT = 0;
          A.hop = .4;
          tepkiBalon(hs[0].actor, "👋");
          window.setTimeout(function () { if (B.selamT > 0) { B.hop = .35; tepkiBalon(hs[1].actor, "😊"); } }, 450);
        }
      }
      (function tepkiInit() {
        var baseUpdate = hdUpdate;
        hdUpdate = function (a, cx, cy, cell, dt, actor) {
          baseUpdate(a, cx, cy, cell, dt, actor);
          try { tepkiTick(a, cell, dt, actor); } catch (e) {}
          // çift tepkisi ve balon izleme saniyede 10 kez (hdHeroes DOM sorgusu her karede yapılmaz; L15 hız kuralı)
          var t = performance.now();
          if (t - (TEPKI.last || 0) > 100) { TEPKI.last = t; try { tepkiCift(); tepkiBalonIzle(); } catch (e) {} }
        };
        // Bölüm bitişi: iki kahraman yakınsa beşlik çakar (ikisinde de 🙌)
        var baseCheer = hdCheer;
        hdCheer = function () {
          baseCheer();
          try {
            var hs = hdHeroes(); if (!mazeGame || !mazeGame.duo || hs.length < 2) return;
            var A = hdState(hs[0].type), B = hdState(hs[1].type), cell = (mazeGrid.clientWidth || 400) / (mazeGame.size || 10);
            if (A.x !== null && B.x !== null && Math.hypot(A.x - B.x, A.y - B.y) <= cell * 2.2) {
              var yon = B.x >= A.x ? 1 : -1; A.selamT = B.selamT = 1.6; A.selamYon = yon; B.selamYon = -yon;
              tepkiBalon(hs[0].actor, "🙌"); tepkiBalon(hs[1].actor, "🙌");
            }
          } catch (e) {}
        };
      })();
      // (c) Online ifade çarkı: oyun üst çubuğunda 😊 düğmesi (yalnız online odada); seçilen ifade kendi kahramanının üstünde
      // belirir ve arkadaşına `ef` mesajıyla gider (durak davetiyle aynı kanal: sendPx / readPing). Sık basmaya karşı 1,2 sn ara.
      var IFADE = [["👋", "El salla"], ["❤️", "Kalp"], ["😂", "Gülme"], ["👍", "Beğen"], ["😮", "Şaşırma"], ["🎉", "Kutlama"]];
      var ifadeSon = 0, ifadeGor = {};
      function ifadeOnline() { var g = mazeGame; return Boolean(g && g.online && typeof online === "object" && online && online.room && g.kind !== "mini"); }
      function ifadeAktor(i) { var g = mazeGame, h = g && g.heroes && g.heroes[i]; return h && h.els ? h.els.actor : null; }
      function ifadeKur() {
        if ($("btnIfade")) return;
        var ref = $("btnRestart"); if (!ref || !ref.parentNode) return;
        tepkiStil();
        var st = document.createElement("style");
        st.textContent = "#ifadeCark{position:fixed;z-index:70;display:grid;grid-template-columns:repeat(3,48px);gap:6px;padding:8px;border-radius:16px;background:rgba(16,20,31,.96);border:1px solid rgba(212,162,78,.35);box-shadow:0 12px 30px rgba(0,0,0,.55)}" +
          "#ifadeCark button{width:48px;height:48px;border-radius:12px;border:0;background:rgba(255,255,255,.06);font-size:24px;cursor:pointer}#ifadeCark button:focus-visible{outline:2px solid #f6dc9c}";
        document.head.appendChild(st);
        var b = document.createElement("button");
        b.id = "btnIfade"; b.className = "btn btn-icon"; b.type = "button"; b.hidden = true; b.textContent = "😊";
        b.setAttribute("aria-label", "İfade gönder"); b.setAttribute("aria-haspopup", "true"); b.setAttribute("aria-expanded", "false");
        ref.parentNode.insertBefore(b, ref);
        var cark = document.createElement("div"); cark.id = "ifadeCark"; cark.hidden = true; cark.setAttribute("role", "menu");
        cark.innerHTML = IFADE.map(function (f, i) { return '<button type="button" role="menuitem" data-ifade="' + i + '" aria-label="' + f[1] + '">' + f[0] + "</button>"; }).join("");
        document.body.appendChild(cark);
        function kapat() { cark.hidden = true; b.setAttribute("aria-expanded", "false"); }
        b.addEventListener("click", function () {
          if (!cark.hidden) return kapat();
          var r = b.getBoundingClientRect();
          cark.style.top = Math.round(r.bottom + 6) + "px"; cark.style.left = Math.max(8, Math.min(innerWidth - 182, Math.round(r.left + r.width / 2 - 87))) + "px";
          cark.hidden = false; b.setAttribute("aria-expanded", "true"); cark.querySelector("button").focus({ preventScroll: true });
        });
        cark.addEventListener("click", function (e) {
          var t = e.target.closest("[data-ifade]"); if (!t) return;
          kapat(); b.focus({ preventScroll: true }); ifadeGonder(Number(t.dataset.ifade));
        });
        document.addEventListener("keydown", function (e) { if (!cark.hidden && e.key === "Escape") { e.preventDefault(); e.stopPropagation(); kapat(); b.focus({ preventScroll: true }); } }, true);
        document.addEventListener("pointerdown", function (e) { if (!cark.hidden && !cark.contains(e.target) && e.target !== b) kapat(); }, true);
      }
      function ifadeGonder(i) {
        if (!IFADE[i] || !ifadeOnline()) return;
        var t = Date.now(); if (t - ifadeSon < 1200) return; ifadeSon = t;
        tepkiBalon(ifadeAktor(mazeGame.online.myIdx || 0), IFADE[i][0]);
        sendPx({ k: "ef", e: i });
      }
      function ifadeOku(pr) {
        var px = pr && pr.px;
        if (!px || px.k !== "ef" || typeof px.s !== "number" || !ifadeOnline()) return;
        var anahtar = String(px.f || "p") + ":" + px.s; if (ifadeGor[anahtar]) return; ifadeGor[anahtar] = 1;
        var i = Number(px.e); if (!IFADE[i]) return;
        tepkiBalon(ifadeAktor((mazeGame.online.myIdx || 0) === 0 ? 1 : 0), IFADE[i][0]);
      }
      (function ifadeInit() {
        var baseRead = readPing;
        readPing = function (pr) { baseRead(pr); try { ifadeOku(pr); } catch (e) {} };
        // düğme yalnız online oyunda görünür (oyun ekranı her açıldığında ve saniyede bir denetlenir)
        window.setInterval(function () {
          var sg = $("screenGame"), b = $("btnIfade");
          if ((!sg || sg.hidden) && (!b || b.hidden)) return;
          ifadeKur(); b = $("btnIfade"); if (!b) return;
          var on = ifadeOnline() && !$("screenGame").hidden;
          if (b.hidden === on) b.hidden = !on;
          if (!on && $("ifadeCark") && !$("ifadeCark").hidden) $("ifadeCark").hidden = true;
        }, 1000);
      })();
      window.setTimeout(function () { if (window.__kl) window.__kl.tepki = { durum: TEPKI, ciz: function () { renderMazeGrid(); }, gonder: ifadeGonder, oku: ifadeOku, balon: tepkiBalon }; }, 0);
