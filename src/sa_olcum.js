      // ---------- Kare hızı ölçümü (L17.5) ----------
      // Yalnız adres "?olcum=1" ile açılınca çalışır (normal oyuncuda hiç kod çalışmaz, döngü kurulmaz).
      // Köşede: son 1 sn'nin kare hızı, son 10 sn'nin ortancası ve en yavaş %1'i, sayfanın açılış süresi.
      // Telefonda ölçüm: https://aligok-developer.github.io/labirent/?olcum=1 → bir bölüm oyna → köşedeki değerleri oku.
      (function olcumInit() {
        if (!/[?&]olcum=1(?:&|$)/.test(location.search)) return;
        var kut = document.createElement("div"), son = 0, kareler = [], acilis = 0;
        kut.id = "klOlcum"; kut.setAttribute("aria-hidden", "true");
        kut.style.cssText = "position:fixed;left:6px;top:calc(6px + env(safe-area-inset-top,0px));z-index:99999;pointer-events:none;" +
          "font:600 12px/1.35 ui-monospace,Consolas,monospace;color:#c8ffc8;background:rgba(0,0,0,.72);padding:5px 7px;border-radius:8px;white-space:pre";
        function yaz() {
          var n = kareler.length; if (!n) return;
          var s = kareler.slice().sort(function (a, b) { return a - b; }), orta = s[Math.floor(n / 2)], yavas = s[Math.min(n - 1, Math.floor(n * .99))];
          var t = performance.now(), sn = 0; for (var i = n - 1; i >= 0 && sn < 1000; i -= 1) sn += kareler[i];
          var bir = Math.round((n - 1 - i) * 1000 / Math.max(1, sn));
          kut.textContent = "fps " + bir + " · ortanca " + Math.round(1000 / orta) + " · en yavaş %1 " + Math.round(1000 / yavas) + "\naçılış " + (acilis / 1000).toFixed(2) + " sn";
          window.__klOlcum = { fps: bir, ortanca: Math.round(1000 / orta), yavas1: Math.round(1000 / yavas), acilis: acilis, kare: n, t: t };
        }
        function dongu(t) {
          if (son) { kareler.push(t - son); if (kareler.length > 600) kareler.shift(); }
          son = t;
          window.requestAnimationFrame(dongu);
        }
        window.addEventListener("load", function () {
          var nav = performance.getEntriesByType && performance.getEntriesByType("navigation")[0];
          acilis = nav ? nav.loadEventStart || performance.now() : performance.now();
          document.body.appendChild(kut);
        });
        window.requestAnimationFrame(dongu);
        window.setInterval(yaz, 500);
      })();
