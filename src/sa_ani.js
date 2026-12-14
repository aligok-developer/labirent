      // ---------- Anı kartları (L17.4 / C2) ----------
      // Bir dünyanın 10 bölümünün hepsinde elmaslar toplanınca o dünyanın anı kartı açılır (20 kart: Sezon 1 + Macera).
      // Kayıt: store.aniGem["s<bölüm>" | "a<bölüm>"] = 1. Eski oyuncular: 3 yıldızlı bölüm elmasları toplamış sayılır.
      // Kartın resmi sinematik sahne motoruyla çizilir (sa_sinema.js: gökyüzü + dünya süsleri + kahramanlar).
      var ANI_METIN = [
        "{A} ile {L} tapınağın ilk kapısını birlikte açtı; ikisi de o ilk adımı hiç unutmadı.",
        "Kristallerin ışığında birbirlerinin gölgesini görüp güldüler.",
        "Biri yolu açtı, öteki bekledi: birlikte olmak böyle bir şeydi.",
        "Aynı şarkıyı aynı anda mırıldandılar; sahne ışıkları onları buldu.",
        "Kayıp bir kediyi evine götürdüler; kedi teşekkür edercesine mırladı.",
        "Buzda kaydılar, düştüler, gülerek kalkıp yeniden kaydılar.",
        "Karanlıkta yan yana yürüdüler; korku ikiye bölününce küçüldü.",
        "Ayrı kapılardan girdiler, yine aynı yerde buluştular.",
        "Her şey karıştığında birbirlerinin sesini takip ettiler.",
        "Festivalin ortasında havai fişekler patladı; ikisi de dilek tuttu.",
        "Dişliler döndükçe {A} ile {L} yeni bir yolun sesini duydu.",
        "Yüzlerce yansımanın içinde birbirlerini hemen tanıdılar.",
        "Donmuş bir anıyı nefesleriyle ısıtıp geri getirdiler.",
        "Bir kapıdan girip öbüründen çıktılar ve kahkahayı bastılar.",
        "Zaman bir an durdu; o an yalnız onlarındı.",
        "Ne kadar uzaklaşsalar da bir şey onları hep birbirine çekti.",
        "Rüzgâr şapkalarını uçurdu; birlikte kovaladılar.",
        "Ektikleri küçük tohum, döndüklerinde çiçek açmıştı.",
        "Bir yıldız kaydı; ikisi de aynı dileği tuttu ama söylemedi.",
        "Bütün anılar bir araya geldi ve saray ışıl ışıl parladı."
      ];
      function aniDunya(i) { return i < 10 ? MAZE_WORLDS[i] : ADV_WORLDS[i - 10]; }
      function aniKayit() { if (!store.aniGem || typeof store.aniGem !== "object") store.aniGem = {}; return store.aniGem; }
      function aniBolumTamam(i, j) {
        // i: dünya (0–19), j: dünyadaki bölüm (0–9)
        var n = (i < 10 ? i * 10 : 100 + (i - 10) * 10) + j + 1, kayit = aniKayit();
        if (kayit[(i < 10 ? "s" : "a") + n]) return true;
        if (i >= 10) return Number(advStore().stars[n]) === 3;
        var pr = store.progress || {};
        return Object.keys(pr).some(function (m) { return pr[m] && pr[m].stars && Number(pr[m].stars[n]) === 3; });
      }
      function aniAcik(i) { for (var j = 0; j < 10; j += 1) if (!aniBolumTamam(i, j)) return false; return true; }
      function aniSayi(i) { var c = 0; for (var j = 0; j < 10; j += 1) if (aniBolumTamam(i, j)) c += 1; return c; }
      function aniMetin(i) { return storyText(ANI_METIN[i]); }
      // Kart resmi: sinematik arka plan + dünya süsleri + yan yana duran kahramanlar
      function aniCiz(c, i, t) {
        var x = c.getContext("2d"), W = c.width, H = c.height, k = W / 640, w = aniDunya(i);
        var coop = i < 10, wi = i % 10;
        x.setTransform(1, 0, 0, 1, 0, 0);
        sinemaBack(x, W, H, k, wi, t, 0, w.icon, w.theme, coop);
        sinemaHero(x, "bulut", W * .4, H * .86, 140 * k, .016, { t: t, front: true });
        sinemaHero(x, "gunes", W * .6, H * .86, 140 * k, .016, { t: t, front: true });
        sinemaDust(x, W, H, k, t, 0);
        var vg = x.createRadialGradient(W * .5, H * .5, W * .22, W * .5, H * .5, W * .64);
        vg.addColorStop(0, "rgba(0,0,0,0)"); vg.addColorStop(1, "rgba(14,8,4,.58)");
        x.fillStyle = vg; x.fillRect(0, 0, W, H);
        x.strokeStyle = "rgba(218,176,102,.48)"; x.lineWidth = Math.max(1.5, 2.2 * k);
        x.strokeRect(8 * k, 8 * k, W - 16 * k, H - 16 * k);
        [[14 * k, 14 * k], [W - 14 * k, 14 * k], [14 * k, H - 14 * k], [W - 14 * k, H - 14 * k]].forEach(function (rv) {
          x.fillStyle = "#c99642"; x.beginPath(); x.arc(rv[0], rv[1], 3 * k, 0, 7); x.fill();
        });
      }
      function aniStil() {
        if ($("klAniStil")) return;
        var st = document.createElement("style"); st.id = "klAniStil";
        st.textContent = "#aniList{display:grid;grid-template-columns:repeat(auto-fill,minmax(88px,1fr));gap:8px;margin:6px 0 12px}" +
          "#aniList button{display:flex;flex-direction:column;align-items:center;gap:2px;min-height:76px;padding:8px 4px;border-radius:12px;border:1px solid rgba(212,162,78,.36);background:linear-gradient(180deg,rgba(44,32,20,.9),rgba(24,17,11,.94));color:#f3e6c6;font:inherit;font-size:12px;cursor:pointer;box-shadow:inset 0 1px rgba(255,234,185,.08),0 2px 6px rgba(0,0,0,.32)}" +
          "#aniList button:not(.kilitli):hover{border-color:rgba(240,192,102,.68);background:linear-gradient(180deg,rgba(58,42,26,.94),rgba(32,22,14,.96))}" +
          "#aniList button .ani-ic{font-size:24px;line-height:1.2}#aniList button.kilitli{opacity:.66;cursor:default;background:repeating-linear-gradient(-45deg,rgba(32,23,15,.9),rgba(32,23,15,.9) 5px,rgba(24,17,11,.94) 5px,rgba(24,17,11,.94) 10px);border:1px dashed rgba(212,162,78,.24);color:rgba(232,210,168,.68);box-shadow:inset 0 0 0 1px rgba(212,162,78,.08),inset 0 4px 10px rgba(0,0,0,.38)}#aniList button.kilitli .ani-ic{filter:sepia(.65) saturate(.75) brightness(.72)}" +
          "#aniList button:focus-visible{outline:2px solid #f6dc9c}" +
          "#ovAni{z-index:62}#ovAni .ani-kutu{width:min(560px,100%);display:flex;flex-direction:column;gap:10px;background:radial-gradient(circle at 12px 12px,#a67230 2px,transparent 2.6px),radial-gradient(circle at calc(100% - 12px) 12px,#a67230 2px,transparent 2.6px),radial-gradient(circle at 12px calc(100% - 12px),#a67230 2px,transparent 2.6px),radial-gradient(circle at calc(100% - 12px) calc(100% - 12px),#a67230 2px,transparent 2.6px),linear-gradient(180deg,#2c2016,#18110b);border:1.5px solid rgba(212,162,78,.54);border-radius:16px;padding:14px;box-shadow:0 24px 56px rgba(0,0,0,.7),inset 0 0 0 1px rgba(255,232,175,.09)}" +
          "#ovAni canvas{width:100%;aspect-ratio:16/9;border-radius:10px;display:block;background:#120d08;border:1.5px solid rgba(212,162,78,.45)}#ovAni .ani-ust{font-size:12px;color:#d2be96;display:flex;justify-content:space-between;align-items:center}" +
          "#ovAni #aniBaslik{font:700 clamp(17px,4vw,21px)/1.2 'Iowan Old Style',Georgia,serif;color:#faecc8;text-align:center}#ovAni .ani-cumle{margin:0;text-align:center;font-size:clamp(15px,3.8vw,18px);line-height:1.45;color:#eadfc8}#ovAni .ani-yeni{color:#ffdf8a;font-weight:800}";
        document.head.appendChild(st);
      }
      var ANIP = { i: -1, raf: 0, t0: 0 };
      function aniPencere() {
        if ($("ovAni")) return;
        aniStil();
        var ov = document.createElement("div");
        ov.id = "ovAni"; ov.className = "overlay"; ov.hidden = true;
        ov.setAttribute("role", "dialog"); ov.setAttribute("aria-modal", "true"); ov.setAttribute("aria-labelledby", "aniBaslik");
        ov.innerHTML = '<div class="ani-kutu"><div class="ani-ust"><span id="aniBaslik"></span><span id="aniYeni" class="ani-yeni" hidden>Yeni anı!</span></div>' +
          '<canvas id="aniCanvas" width="640" height="360" aria-hidden="true"></canvas><p id="aniCumle" class="ani-cumle"></p>' +
          '<div class="panel-actions"><button id="aniKapat" class="btn btn-gold" type="button">Kapat</button></div></div>';
        document.body.appendChild(ov);
        overlays.push("ovAni");
        $("aniKapat").addEventListener("click", aniKapat);
        document.addEventListener("keydown", function (e) { if (!$("ovAni").hidden && e.key === "Escape") { e.preventDefault(); e.stopPropagation(); aniKapat(); } }, true);
      }
      function aniDongu(now) {
        if (!$("ovAni") || $("ovAni").hidden) { ANIP.raf = 0; return; }
        var c = $("aniCanvas"), dpr = Math.min(2, window.devicePixelRatio || 1), w = Math.round(c.clientWidth * dpr) || 640;
        if (c.width !== w) { c.width = w; c.height = Math.round(w * 9 / 16); }
        try { aniCiz(c, ANIP.i, (now - ANIP.t0) / 1000); } catch (e) {}
        ANIP.raf = window.requestAnimationFrame(aniDongu);
      }
      function aniGoster(i, yeni) {
        aniPencere();
        var w = aniDunya(i);
        ANIP.i = i; ANIP.t0 = performance.now();
        $("aniBaslik").textContent = w.icon + " " + w.name + " · Anı " + (i + 1) + "/20";
        $("aniCumle").textContent = aniMetin(i);
        $("aniYeni").hidden = !yeni;
        openOverlay("ovAni");
        $("aniKapat").focus({ preventScroll: true });
        if (!ANIP.raf) ANIP.raf = window.requestAnimationFrame(aniDongu);
      }
      function aniKapat() { closeOverlay("ovAni"); }
      function aniListe() {
        var col = $("ovCollection"); if (!col) return;
        aniStil();
        var L = $("aniList");
        if (!L) {
          var h = document.createElement("h3"); h.className = "col-h"; h.innerHTML = '<span>Anılar</span> <small id="aniSayac"></small>';
          L = document.createElement("div"); L.id = "aniList";
          var ref = $("soloList"); var anchor = ref ? ref.previousElementSibling : null;
          if (anchor && anchor.parentNode) { anchor.parentNode.insertBefore(h, anchor); anchor.parentNode.insertBefore(L, anchor); }
          else col.querySelector(".panel").appendChild(L);
          L.addEventListener("click", function (e) { var b = e.target.closest("[data-ani]"); if (b && !b.classList.contains("kilitli")) aniGoster(Number(b.dataset.ani), false); });
        }
        var acik = 0;
        L.replaceChildren();
        for (var i = 0; i < 20; i += 1) {
          var w = aniDunya(i), on = aniAcik(i), b = document.createElement("button"), ic = document.createElement("span"), ad = document.createElement("span");
          b.type = "button"; b.dataset.ani = String(i); if (!on) { b.className = "kilitli"; b.setAttribute("aria-disabled", "true"); }
          ic.className = "ani-ic"; ic.textContent = w.icon; ic.setAttribute("aria-hidden", "true");
          ad.textContent = on ? w.short || w.name : "💎 " + aniSayi(i) + "/10";
          b.setAttribute("aria-label", w.name + (on ? "" : " · " + aniSayi(i) + "/10"));
          b.append(ic, ad); L.appendChild(b); if (on) acik += 1;
        }
        $("aniSayac").textContent = acik + "/20";
      }
      (function aniInit() {
        var baseCol = renderCollection;
        renderCollection = function () { baseCol(); try { aniListe(); } catch (e) {} };
        // Bölüm başarıyla bitince ve elmasların hepsi toplandıysa kaydet; dünya bu bölümle tamamlandıysa kartı göster
        var baseFinish = finishMazeLevel;
        finishMazeLevel = function (success) {
          var g = mazeGame, was = g && g.complete, n = 0, on = "", i = -1, onceden = true;
          // dünya ve "önceden açık mıydı" bitiş işlenmeden önce: bitiş bu bölüme 3 yıldız yazınca dünya zaten açık sayılırdı
          try {
            if (g && !was) {
              if ((g.kind === "campaign" || g.kind === "coop") && !g.race && g.level >= 1 && g.level <= 100) { n = g.level; on = "s"; }
              else if (g.kind === "adv" && g.adv && g.adv.level >= 101 && g.adv.level <= 200) { n = g.adv.level; on = "a"; }
              if (n) { i = on === "s" ? Math.floor((n - 1) / 10) : 10 + Math.floor((n - 101) / 10); onceden = aniAcik(i); }
            }
          } catch (e) { n = 0; }
          var r = baseFinish.apply(this, arguments);
          try {
            if (!n || success === false || !g.totalShards || g.shards < g.totalShards) return r;
            aniKayit()[on + n] = 1; saveStore();
            // dünya sonu hikâyesi bitene kadar bekler; en çok 2 dk
            if (!onceden && aniAcik(i)) { var dene = 0, bekle = function () { dene += 1; var hk = $("ovStory"), hs = $("ovSayfa"), hc = $("ovSahne"); if (((hs && !hs.hidden) || (hc && !hc.hidden) || (hk && !hk.hidden)) && dene < 240) return window.setTimeout(bekle, 500); aniGoster(i, true); }; window.setTimeout(bekle, 1600); }
          } catch (e) {}
          return r;
        };
        window.setTimeout(function () { if (window.__kl) window.__kl.ani = { acik: aniAcik, goster: aniGoster, liste: aniListe, metin: ANI_METIN }; }, 0);
      })();
