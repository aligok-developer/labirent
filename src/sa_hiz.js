      // ===== Hız (L15): anında açılış ve sürüm uyumu =====
      // Sayfa sürümü derlemede <meta name="kl-surum"> içine yazılır (tools/build.py, içerik özeti).
      // Service worker (sw.js) sayfayı önbellekten anında açar, arka planda yenisini indirir; yeni sürüm bir sonraki açılışta gelir.
      // Online'da iki oyuncu farklı sürümdeyse eski sürümdeki taraf yenisini indirip sayfayı yeniler (protokol farkı olmasın).
      var KL_SURUM = (function () { try { var m = document.querySelector('meta[name="kl-surum"]'); return m ? m.content : ""; } catch (e) { return ""; } })();
      (function klSwKaydet() {
        try {
          var sw = navigator.serviceWorker;
          if (!sw) return;
          var yerel = /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname);
          var zorla = /[?&]sw=1(&|$)/.test(location.search);
          // Yalnız yayındaki https sitelerde (GitHub Pages, Cloudflare Pages). Yerelde (testler, mobil/masaüstü paketi) yalnız ?sw=1 ile.
          if (yerel ? !zorla : location.protocol !== "https:") return;
          var kaydet = function () { sw.register("sw.js").catch(function () {}); };
          if (document.readyState === "complete") window.setTimeout(kaydet, 1200);
          else window.addEventListener("load", function () { window.setTimeout(kaydet, 1200); });
        } catch (e) {}
      })();
      var klSurumBakildi = false;
      function klSurumDenetle(karsiSurum) {
        if (!karsiSurum || !KL_SURUM || karsiSurum === KL_SURUM || klSurumBakildi) return;
        klSurumBakildi = true;
        fetch("./?kls=" + Date.now(), { cache: "no-store" }).then(function (r) { return r.ok ? r.text() : ""; }).then(function (html) {
          var m = /<meta name="kl-surum" content="([0-9a-f]+)">/.exec(html || "");
          var yeni = m && m[1];
          if (!yeni || yeni === KL_SURUM) {
            // Yeni olan bizim sürüm: arkadaşın sayfası kendini güncelleyecek
            showCoopToast("Arkadaşının oyunu güncelleniyor…");
            return;
          }
          // Etkin service worker eski ya da yeni sürümden olabilir: oyunun bütün önbelleklerine yeni sayfayı yaz
          var yaz = (window.caches && caches.keys) ? caches.keys().then(function (ks) {
            return Promise.all(ks.filter(function (k) { return k.indexOf("labirent-") === 0; }).map(function (k) {
              return caches.open(k).then(function (c) { return c.put("./", new Response(html, { headers: { "Content-Type": "text/html; charset=utf-8" } })); });
            }));
          }).catch(function () {}) : Promise.resolve();
          try { navigator.serviceWorker.getRegistration().then(function (r) { if (r) r.update(); }).catch(function () {}); } catch (e) {}
          showCoopToast("Oyunun yeni sürümü yükleniyor…");
          yaz.then(function () { window.setTimeout(function () { location.reload(); }, 700); });
        }).catch(function () { window.setTimeout(function () { klSurumBakildi = false; }, 30000); });  // ağ yoksa (paket/çevrimdışı) 30 sn sonra yeniden dene
      }
      window.klSurumDenetle = klSurumDenetle;
