
      // ===================== GENEL SÜRÜM: ilk açılışta kahraman isimleri =====================
      // Oyunda hiçbir hazır isim yok: oyuncular iki kahramanın adını ilk açılışta kendisi yazar.
      // (Giriş ekranındaki isim etiketlerinden sonra da değiştirilebilir.)
      (function () {
        var st = document.createElement("style");
        st.textContent = "#ovNames .nm-row{display:flex;flex-direction:column;gap:6px;margin:12px 0;text-align:left;font-weight:700}" +
          "#ovNames .nm-row input{font:inherit;font-size:18px;padding:10px 12px;border-radius:12px;border:2px solid rgba(255,255,255,.25);background:rgba(10,12,30,.6);color:#fff;outline:none}" +
          "#ovNames .nm-row.is-water input{border-color:#4fb6ff}#ovNames .nm-row.is-fire input{border-color:#ff9a3c}" +
          "#ovNames .nm-row input:focus{box-shadow:0 0 0 3px rgba(255,211,77,.45)}";
        document.head.appendChild(st);
        var ov = document.createElement("div");
        ov.id = "ovNames"; ov.className = "overlay"; ov.hidden = true;
        ov.setAttribute("role", "dialog"); ov.setAttribute("aria-modal", "true"); ov.setAttribute("aria-labelledby", "ovNamesTitle");
        ov.innerHTML = '<div class="panel"><h2 id="ovNamesTitle">Kahramanlarına isim ver</h2>' +
          '<p class="sub">İki kahraman birlikte kalbe ulaşacak. Onlara ad verin (gerçek adınızı yazmanız gerekmez); sonra giriş ekranından da değiştirebilirsiniz.</p>' +
          '<label class="nm-row is-water"><span>💧 Mavi kahraman</span><input id="nmFirstA" maxlength="14" autocomplete="off" spellcheck="false" placeholder="Bulut"></label>' +
          '<label class="nm-row is-fire"><span>🔥 Turuncu kahraman</span><input id="nmFirstB" maxlength="14" autocomplete="off" spellcheck="false" placeholder="Güneş"></label>' +
          '<div class="panel-actions"><button id="nmFirstOk" class="btn btn-gold" type="button">Başla</button></div></div>';
        document.body.appendChild(ov);
        overlays.push("ovNames");
        function clean(v) { return String(v || "").replace(/[<>]/g, "").trim().slice(0, 14); }
        function done() {
          store.names.bulut = clean($("nmFirstA").value) || (store.lang === "en" ? "Cloud" : "Bulut");
          store.names.gunes = clean($("nmFirstB").value) || (store.lang === "en" ? "Sun" : "Güneş");
          store.namesSet = true;
          saveStore();
          closeOverlay("ovNames");
          syncNames();
          try { renderTitle(); } catch (error) {}
        }
        $("nmFirstOk").addEventListener("click", done);
        ["nmFirstA", "nmFirstB"].forEach(function (id, i) {
          $(id).addEventListener("keydown", function (e) {
            e.stopPropagation();
            if (e.key === "Enter") { if (i === 0) $("nmFirstB").focus(); else done(); }
          });
        });
        // Giriş ekranındaki etiketten isim değiştirilirse de "isim verildi" sayılır
        ["nameGunes", "nameBulut"].forEach(function (id) {
          var el = $(id);
          if (el) el.addEventListener("change", function () { if (!store.namesSet) { store.namesSet = true; saveStore(); } });
        });
        window.setTimeout(function () {
          if (store.namesSet || window.__kl) return; // test sürümünde açılmaz
          openOverlay("ovNames");
          window.setTimeout(function () { try { $("nmFirstA").focus({ preventScroll: true }); } catch (error) {} }, 60);
        }, 0);
      })();
