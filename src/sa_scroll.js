      // ===== Kaydırma: görünmez çubuklar + tema uyumlu ipuçları =====
      // Yatay şeritler (dünya/konu çipleri): kenarlar solgunlaşır, fare tekeri ve sürükleme ile kayar.
      // Dikey listeler: üst/alt kenar solgunlaşır. Açık pencerede aşağıda içerik varsa ekranın altında yumuşak bir geçiş ve parlayan "⌄" belirir (dokunmayı engellemez).
      (function () {
        var SX = ".world-chips, .ready-cats, .ed-themes";
        var SY = ".how-list, .board-list";
        function updX(el) {
          var mx = el.scrollWidth - el.clientWidth;
          el.classList.toggle("sx-fade-l", mx > 2 && el.scrollLeft > 2);
          el.classList.toggle("sx-fade-r", mx > 2 && el.scrollLeft < mx - 2);
          el.classList.toggle("sx-drag", mx > 2);
        }
        function updY(el) {
          var my = el.scrollHeight - el.clientHeight;
          el.classList.toggle("sy-fade-t", my > 2 && el.scrollTop > 2);
          el.classList.toggle("sy-fade-b", my > 2 && el.scrollTop < my - 2);
        }
        var hint = document.createElement("div");
        hint.id = "scrollHint"; hint.setAttribute("aria-hidden", "true");
        hint.innerHTML = '<svg viewBox="0 0 26 18" aria-hidden="true"><path d="M4 5l9 8 9-8" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
        document.body.appendChild(hint);
        function hintTarget() {
          var ovs = document.querySelectorAll(".overlay:not([hidden])");
          return ovs.length ? ovs[ovs.length - 1] : null;
        }
        var hintEl = null;
        function updHint() {
          var t = hintTarget(), on = false;
          if (t) { var my = t.scrollHeight - t.clientHeight; on = my > 24 && t.scrollTop < my - 12; }
          hintEl = on ? t : null;
          // yapışkan alt düğme şeridi varsa (ör. Kaydet) ipucu gösterilmez
          var bar = on && t.querySelector ? t.querySelector(".skin-actions") : null;
          // (yapışkan şeridin üst kenarındaki geçiş zaten "devamı var" der)
          if (bar && !bar.closest("[hidden]") && bar.getBoundingClientRect().height) { on = false; hintEl = null; }
          hint.classList.toggle("is-on", on);
          // karakter atölyesi: tuval yapışınca altına gölge (yapışmadan önce üstteki düğmeleri örtmesin)
          var sk = document.getElementById("ovSkin");
          if (sk && !sk.hidden) {
            var wrap = sk.querySelector(".skin-canvas-wrap");
            if (wrap) wrap.classList.toggle("is-stuck", getComputedStyle(wrap).position === "sticky" && sk.scrollTop > 0 && wrap.getBoundingClientRect().top <= sk.getBoundingClientRect().top + 1);
          }
        }
        var queued = false;
        function refresh() {
          if (queued) return;
          queued = true;
          window.requestAnimationFrame(function () {
            queued = false;
            var gm = document.getElementById("screenGame");
            if (gm && !gm.hidden && !document.querySelector(".overlay:not([hidden])")) { hint.classList.remove("is-on"); hintEl = null; return; }
            Array.prototype.forEach.call(document.querySelectorAll(SX), function (el) { if (!el.closest("[hidden]")) updX(el); });
            Array.prototype.forEach.call(document.querySelectorAll(SY), function (el) { if (!el.closest("[hidden]")) updY(el); });
            updHint();
          });
        }
        function later() { refresh(); window.setTimeout(refresh, 120); window.setTimeout(refresh, 450); }
        document.addEventListener("scroll", function (e) {
          var el = e.target && e.target.nodeType === 1 ? e.target : null;
          if (el && el.matches(SX)) updX(el);
          else if (el && el.matches(SY)) updY(el);
          updHint();
        }, true);
        window.addEventListener("resize", later);
        document.addEventListener("pointerup", later, true);
        document.addEventListener("keyup", refresh, true);
        // Pencere / ekran açılıp kapanınca yenile
        var mo = new MutationObserver(later);
        Array.prototype.forEach.call(document.querySelectorAll(".overlay, .screen"), function (el) { mo.observe(el, { attributes: true, attributeFilter: ["hidden"] }); });
        // Fare tekeri: yatay şeritte dikey teker yatay kaydırır
        document.addEventListener("wheel", function (e) {
          var el = e.target && e.target.closest ? e.target.closest(SX) : null;
          if (!el || el.scrollWidth <= el.clientWidth + 2 || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
          var before = el.scrollLeft;
          el.scrollLeft += e.deltaY;
          if (el.scrollLeft !== before) e.preventDefault();
        }, { passive: false });
        // Fareyle sürükleyerek kaydırma (dokunmatikte tarayıcı zaten kaydırır)
        var drag = null;
        document.addEventListener("pointerdown", function (e) {
          if (e.pointerType !== "mouse" || e.button !== 0) return;
          var el = e.target && e.target.closest ? e.target.closest(SX) : null;
          if (!el || el.scrollWidth <= el.clientWidth + 2) return;
          drag = { el: el, x: e.clientX, left: el.scrollLeft, moved: false };
        }, true);
        document.addEventListener("pointermove", function (e) {
          if (!drag) return;
          var dx = e.clientX - drag.x;
          if (!drag.moved && Math.abs(dx) < 6) return;
          drag.moved = true; drag.el.classList.add("is-dragging");
          drag.el.scrollLeft = drag.left - dx;
        }, true);
        function endDrag() {
          if (!drag) return;
          var d = drag; drag = null;
          d.el.classList.remove("is-dragging");
          if (d.moved) {
            // sürükleme sonrası gelen tıklamayı yut (yanlışlıkla çip seçilmesin)
            var swallow = function (ev) { ev.stopPropagation(); ev.preventDefault(); document.removeEventListener("click", swallow, true); };
            document.addEventListener("click", swallow, true);
            window.setTimeout(function () { document.removeEventListener("click", swallow, true); }, 60);
          }
        }
        document.addEventListener("pointerup", endDrag, true);
        document.addEventListener("pointercancel", endDrag, true);
        later();
      }());
