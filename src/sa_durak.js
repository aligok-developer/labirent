      // ===================================================================
      // L16 (4): Bölüm içi mini oyun durakları (It Takes Two gibi).
      // Her dünyanın 4. ve 8. bölümünde, çözüm yolunu kapatmayan bir köşede bir durak durur.
      // Yanına gelip E (dokunmatikte durak düğmesi) → davet kartı → mini oyun → "Bölüme dön":
      // bölüm bırakıldığı anki hâliyle geri gelir. İlk oynayışta +2 elmas.
      // Durak karo değil, ayrı bir işarettir: geçilebilir, nesne tablosuna girmez (çözücü ve testler etkilenmez).
      // ===================================================================
      var DURAK_S1 = { 1: "gems", 2: "mirror", 3: "sumo", 4: "rhythm", 5: "paint", 6: "sled", 7: "tag", 8: "hide", 9: "tron", 10: "final" };
      var DURAK_SIRA = [4, 8];
      var DURAK_ODUL = 2;
      var durakAski = null; // mini oyun sürerken askıdaki bölüm
      var durakEl = { chip: null, card: null };

      function durakOyunu(world) {
        if (DURAK_S1[world]) return DURAK_S1[world];
        var m = MINI_GAMES.filter(function (x) { return x.world === world; })[0];
        return m ? m.id : null;
      }
      function durakAnahtar(g) { return (g.kind === "adv" ? "adv" : (g.kind === "coop" ? "coop" : "s1")) + ":" + g.level; }
      function durakKayit() { if (!store.durak || typeof store.durak !== "object") store.durak = {}; return store.durak; }
      function durakUygun(g) {
        if (typeof MINI_AKTIF === "undefined" || !MINI_AKTIF) return false;
        if (!g || g.station === false) return false;
        if (g.kind !== "campaign" && g.kind !== "coop" && g.kind !== "adv") return false;
        var lv = Number(g.level) || 0, sira = (lv - 1) % 10 + 1;
        return lv >= 1 && lv <= 200 && DURAK_SIRA.indexOf(sira) >= 0 && Boolean(durakOyunu(Math.ceil(lv / 10)));
      }
      // Yer: başlangıçtan nesnelere basmadan ulaşılan, çözüm yolunda olmayan, tercihen çıkmaz sokak bir zemin.
      function durakYerSec(g) {
        var N = g.size, K = function (x, y) { return x + "," + y; };
        var bos = function (x, y) { return g.grid[y] && g.grid[y][x] === 0; };
        var D = [[0, -1], [1, 0], [0, 1], [-1, 0]];
        var yol = {};
        (function () {
          var prev = {}, q = [g.start], seen = {}; seen[K(g.start.x, g.start.y)] = 1;
          while (q.length) {
            var c = q.shift();
            if (c.x === g.goal.x && c.y === g.goal.y) break;
            D.forEach(function (d) { var nx = c.x + d[0], ny = c.y + d[1], k = K(nx, ny); if (seen[k] || !bos(nx, ny)) return; seen[k] = 1; prev[k] = c; q.push({ x: nx, y: ny }); });
          }
          var k = K(g.goal.x, g.goal.y), p = g.goal;
          while (p) { yol[K(p.x, p.y)] = 1; p = prev[K(p.x, p.y)]; }
        })();
        var kahraman = {};
        (g.heroes || []).forEach(function (h) { kahraman[K(h.x, h.y)] = 1; });
        var crates = {};
        if (g.adv && g.adv.crates) g.adv.crates.forEach(function (c) { crates[K(c.x, c.y)] = 1; });
        // Önce nesnelere hiç basmadan ulaşılan kareler; yoksa yan dallar (oraya giden yol çözüm yolundan ayrılır)
        var tara = function (nesneGec) {
          var q = [g.start], seen = {}, uz = {}, out = [];
          seen[K(g.start.x, g.start.y)] = 1; uz[K(g.start.x, g.start.y)] = 0;
          while (q.length) {
            var c = q.shift(), ck = K(c.x, c.y);
            D.forEach(function (d) {
              var nx = c.x + d[0], ny = c.y + d[1], k = K(nx, ny);
              if (seen[k] || !bos(nx, ny) || crates[k] || (!nesneGec && g.objects[k])) return;
              seen[k] = 1; uz[k] = uz[ck] + 1; q.push({ x: nx, y: ny });
            });
          }
          Object.keys(seen).forEach(function (k) {
            if (yol[k] || kahraman[k] || g.objects[k] || uz[k] < 3) return;
            var p = k.split(",").map(Number);
            if (p[0] === g.goal.x && p[1] === g.goal.y) return;
            var komsu = D.filter(function (d) { return bos(p[0] + d[0], p[1] + d[1]); }).length;
            // Dört yanı nesneyle çevrili köşe olmasın: en az bir boş komşu
            if (!D.some(function (d) { var nx = p[0] + d[0], ny = p[1] + d[1]; return bos(nx, ny) && !g.objects[K(nx, ny)] && !crates[K(nx, ny)]; })) return;
            // Başlangıca yakın (≈6 adım) ve tercihen çıkmaz sokak: oyuncu durağı erken görsün
            out.push({ x: p[0], y: p[1], puan: (komsu === 1 ? 40 : 0) - Math.abs(uz[k] - 6) * 4 });
          });
          return out;
        };
        var adaylar = tara(false);
        if (!adaylar.length) adaylar = tara(true);
        if (!adaylar.length) return null;
        adaylar.sort(function (a, b) { return b.puan - a.puan || a.y - b.y || a.x - b.x; });
        var ust = adaylar.filter(function (a) { return a.puan >= adaylar[0].puan - 8; });
        return ust[(Math.abs(g.seed | 0) + g.level) % ust.length];
      }
      function durakKur(g) {
        if (!durakUygun(g)) return;
        var yer = durakYerSec(g);
        if (!yer) { g.station = false; return; }
        g.station = { x: yer.x, y: yer.y, id: durakOyunu(Math.ceil(g.level / 10)), key: durakAnahtar(g) };
        // Sisli bölümlerde de durak baştan görünür (kendi karesi açılır)
        if (g.explored[yer.y]) g.explored[yer.y][yer.x] = true;
      }
      function durakCiz() {
        var g = mazeGame, st = g && g.station;
        if (!st || !g.board) return;
        var el = g.board.durak;
        if (!el || el.parentNode !== mazeGrid) {
          el = document.createElement("span");
          el.className = "maze-actor maze-durak no-anim";
          el.setAttribute("aria-hidden", "true");
          el.innerHTML = "<i>" + miniIconSvg(st.id) + "</i>";
          mazeGrid.appendChild(el);
          g.board.durak = el;
        }
        el.style.setProperty("--ax", st.x);
        el.style.setProperty("--ay", st.y);
        el.classList.toggle("is-done", Boolean(durakKayit()[st.key]));
      }
      // Yakındaki kahraman (duruyor ya da komşu karede): yoksa -1
      function durakYakin(g) {
        var st = g && g.station;
        if (!st || g.complete || g.paused || g.transitioning || g.kind === "mini") return -1;
        var n = g.heroes ? g.heroes.length : 1;
        var sira = g.online ? [g.ctx] : [g.ctx].concat([0, 1].filter(function (i) { return i !== g.ctx && i < n; }));
        for (var j = 0; j < sira.length; j += 1) {
          var p = heroPos(sira[j]);
          if (p && Math.abs(p.x - st.x) + Math.abs(p.y - st.y) <= 1) return sira[j];
        }
        return -1;
      }
      function durakChip() {
        if (durakEl.chip) return durakEl.chip;
        var b = document.createElement("button");
        b.type = "button"; b.id = "durakChip"; b.className = "durak-chip"; b.hidden = true;
        b.addEventListener("click", function () { durakAc(); });
        screenGame.appendChild(b);
        durakEl.chip = b;
        return b;
      }
      function durakGuncelle() {
        var g = mazeGame, chip = durakChip();
        var kart = durakEl.card && !durakEl.card.hidden;
        var yakin = !kart && g && g.station && !screenGame.hidden && !anyOverlayOpen() ? durakYakin(g) : -1;
        if (yakin < 0) { if (!chip.hidden) chip.hidden = true; return; }
        var st = g.station, m = MINI_GAMES.filter(function (x) { return x.id === st.id; })[0];
        var html = (IS_TOUCH ? '<i class="durak-chip-ic">' + miniIconSvg(st.id) + "</i>" : "<kbd>E</kbd>") + '<span><b>' + (m ? m.name : st.id) + "</b><small>" + (durakKayit()[st.key] ? "Oynandı · tekrar oyna" : (IS_TOUCH ? "Dokun, katıl" : "Mini oyun") + " · +" + DURAK_ODUL + " 💎") + "</small></span>";
        if (chip.dataset.html !== html) { chip.innerHTML = html; chip.dataset.html = html; chip.setAttribute("aria-label", (m ? m.name : st.id) + " mini oyununa katıl"); }
        if (chip.hidden) { chip.hidden = false; try { announceMaze((m ? m.name : "Mini oyun") + " durağı. Katılmak için E."); } catch (error) {} }
      }
      function durakKart() {
        if (durakEl.card) return durakEl.card;
        var c = document.createElement("div");
        c.id = "durakKart"; c.className = "durak-kart"; c.hidden = true;
        c.setAttribute("role", "dialog"); c.setAttribute("aria-modal", "true"); c.setAttribute("aria-labelledby", "durakBaslik");
        c.innerHTML = '<div class="durak-ust"><i id="durakIkon"></i><div><small id="durakKicker">MİNİ OYUN DURAĞI</small><b id="durakBaslik"></b></div></div>' +
          '<p><span id="durakAcikOyun"></span> <span id="durakAcikOdul"></span></p><div class="durak-dugmeler" id="durakDugmeler"></div><div class="durak-sure" aria-hidden="true"><i></i></div>';
        screenGame.appendChild(c);
        durakEl.card = c;
        return c;
      }
      var durakSureId = null;
      function durakKapat(devam) {
        var c = durakEl.card;
        if (durakSureId) window.clearTimeout(durakSureId);
        durakSureId = null;
        if (!c || c.hidden) return;
        c.hidden = true;
        var g = mazeGame;
        if (devam !== false && g && g.station && g.durakDurdu) { g.durakDurdu = false; g.paused = false; }
        try { mazeGrid.focus({ preventScroll: true }); } catch (error) {}
        durakGuncelle();
      }
      // Kart: o = { kicker, oyun, odul, dugmeler: [[metin, sınıf, fn, tuş]], sure, zamanAsimi, durdur, bekle }
      var durakKartMod = "";
      function durakKartGoster(st, o) {
        var m = MINI_GAMES.filter(function (x) { return x.id === st.id; })[0];
        var c = durakKart(), g = mazeGame;
        if (durakSureId) window.clearTimeout(durakSureId);
        durakSureId = null;
        durakKartMod = o.mod || "";
        $("durakIkon").innerHTML = miniIconSvg(st.id);
        $("durakBaslik").textContent = m ? m.name : st.id;
        $("durakKicker").textContent = o.kicker;
        $("durakAcikOyun").textContent = o.oyun === false ? "" : (m ? m.d : "");
        $("durakAcikOdul").textContent = o.odul || "";
        var dg = $("durakDugmeler"); dg.replaceChildren();
        var ilk = null;
        (o.dugmeler || []).forEach(function (d) {
          var b = document.createElement("button");
          b.type = "button"; b.className = "btn " + (d[1] || "");
          b.innerHTML = (d[3] && !IS_TOUCH ? "<kbd>" + d[3] + "</kbd> " : "") + d[0];
          b.addEventListener("click", d[2]);
          dg.appendChild(b);
          if (!ilk) ilk = b;
        });
        if (o.durdur && g && !g.paused) { g.paused = true; g.durakDurdu = true; }
        c.hidden = false;
        durakGuncelle();
        c.classList.remove("is-sayac"); void c.offsetWidth;
        if (o.sure) {
          c.style.setProperty("--durak-sure", (o.sure / 1000) + "s");
          c.classList.add("is-sayac");
          durakSureId = window.setTimeout(function () { durakSureId = null; if (o.zamanAsimi) o.zamanAsimi(); else durakKapat(); }, o.sure);
        }
        if (ilk && !o.bekle) { try { ilk.focus({ preventScroll: true }); } catch (error) {} }
      }
      function durakOdulMetni(st) {
        return durakKayit()[st.key] ? "Bu durağı oynadınız; istersen yine oyna." : "Bitirince +" + DURAK_ODUL + " 💎. Sonra bölüme kaldığın yerden dönersin.";
      }
      function durakAc() {
        var g = mazeGame;
        if (!g || durakYakin(g) < 0) return;
        var st = g.station;
        if (g.online) { durakDavetEt(g); return; }
        var dug = g.duo
          ? [["Birlikte oyna", "btn-gold", function () { durakBasla("duo"); }, "Enter"], ["Bilgisayara karşı", "", function () { durakBasla("bot"); }, "B"]]
          : [["Bilgisayara karşı oyna", "btn-gold", function () { durakBasla("bot"); }, "Enter"]];
        dug.push(["Şimdi değil", "durak-gec", function () { durakKapat(); }, "Esc"]);
        // Kimse seçmezse 10 sn sonra kart kapanır, oyun sürer
        durakKartGoster(st, { kicker: g.duo ? "İKİ KİŞİLİK MİNİ OYUN" : "MİNİ OYUN DURAĞI", odul: durakOdulMetni(st), dugmeler: dug, sure: 10000, durdur: true, mod: "yerel" });
      }
      function durakBasla(who) {
        var g = mazeGame;
        if (!g || !g.station) return;
        if (durakSureId) window.clearTimeout(durakSureId);
        durakSureId = null;
        durakEl.card.hidden = true;
        if (durakEl.chip) durakEl.chip.hidden = true;
        g.durakDurdu = false;
        g.paused = true;
        durakAski = {
          g: g, coop: coopActive, cls: screenGame.className,
          kicker: $("gameKicker").textContent, ad: $("gameStageName").textContent, ipucu: $("touchHint").textContent,
          gridCls: mazeGrid.className, id: g.station.id, bitti: false
        };
        durakBaslatiyor = true;
        try { miniStart(g.station.id, who); } finally { durakBaslatiyor = false; }
        if (!mazeGame || mazeGame.kind !== "mini") { durakDon(false); return; }
        $("gameKicker").textContent = "DURAK · " + $("gameKicker").textContent;
      }
      function durakDon(odullendir) {
        var a = durakAski;
        if (!a) return;
        durakAski = null;
        miniTour = null;
        stopMazeActivity();
        overlays.forEach(closeOverlay);
        var g = a.g;
        mazeGame = g;
        coopActive = a.coop;
        screenGame.className = a.cls;
        mazeGrid.className = a.gridCls;
        $("gameKicker").textContent = a.kicker; $("gameStageName").textContent = a.ad; $("touchHint").textContent = a.ipucu;
        $("resLevels").hidden = false;
        g.board = null;
        g.paused = false; g.transitioning = false; g.durakDurdu = false;
        if (screenGame.hidden) showScreen(screenGame);
        try { fitBoard(); } catch (error) {}
        renderMazeGrid();
        updateMazeHud();
        try { syncSwapButton(); } catch (error) {}
        try { syncHintButton(); } catch (error) {}
        try { if (typeof syncAdvButtons === "function") syncAdvButtons(); } catch (error) {}
        startMazeWorld();
        var kayit = durakKayit(), st = g.station;
        if (odullendir && st && !kayit[st.key]) {
          kayit[st.key] = 1;
          store.gems = (store.gems || 0) + DURAK_ODUL;
          saveStore();
          try { playCoins(DURAK_ODUL); } catch (error) {}
          try { showMazeFloatText("+" + DURAK_ODUL + " 💎 Durak ödülü", st.x, st.y, "good"); } catch (error) {}
          try { announceMaze("Durak ödülü: " + DURAK_ODUL + " elmas. Bölüme kaldığın yerden devam."); } catch (error) {}
        } else {
          try { announceMaze("Bölüme kaldığın yerden devam."); } catch (error) {}
        }
        durakCiz();
        try { mazeGrid.focus({ preventScroll: true }); } catch (error) {}
      }

      // ----- Kancalar -----
      var baseStartRunDurak = startRun, durakBaslatiyor = false;
      startRun = function (cfg) {
        var mini = Boolean(cfg && cfg.kind === "mini");
        var durakMini = mini && (durakBaslatiyor || Boolean(mazeGame && mazeGame.kind === "mini" && mazeGame.durak));
        if (durakAski && !durakMini) durakAski = null; // başka bir bölüme/mini oyuna geçildi: askı düşer
        if (durakEl.card) durakKapat(false);
        var r = baseStartRunDurak(cfg);
        var g = mazeGame;
        if (g && mini && durakMini && durakAski) g.durak = true;
        if (g && !mini) {
          // Macera sandıkları ve ikinci kahraman startRun'dan hemen sonra yerleşir: yer seçimi bir sonraki mikro görevde
          Promise.resolve().then(function () { if (mazeGame === g && g.station === undefined) { durakKur(g); durakCiz(); durakGuncelle(); } });
        }
        durakGuncelle();
        return r;
      };
      var baseRenderDurak = renderMazeGrid;
      renderMazeGrid = function () { var r = baseRenderDurak(); durakCiz(); return r; };
      var baseMoveDurak = moveMazePlayer;
      moveMazePlayer = function (dx, dy) { var r = baseMoveDurak(dx, dy); durakCiz(); durakGuncelle(); return r; };
      var baseFinishDurak = finishMazeLevel;
      finishMazeLevel = function (success, reason) {
        var g = mazeGame, wasMini = g && g.kind === "mini" && g.durak && !g.complete;
        if (durakEl.card && !durakEl.card.hidden) durakKapat(false);
        if (durakEl.chip) durakEl.chip.hidden = true;
        var r = baseFinishDurak(success, reason);
        if (wasMini && durakAski) {
          var mg = g.mini || {}, turSurer = Boolean(miniTour) || Boolean(g.online && g.online.role === "guest" && mg.tour && mg.tour.i + 1 < mg.tour.n);
          if (!turSurer) {
            durakAski.bitti = true;
            var next = $("resNext"), yeni = !durakKayit()[durakAski.g.station.key];
            if (g.online && g.online.role === "guest") {
              next.textContent = "Bölüme dönüşü ev sahibi başlatır"; next.dataset.action = ""; next.disabled = true;
            } else {
              next.textContent = "Bölüme dön" + (yeni ? " · +" + DURAK_ODUL + " 💎" : "");
              next.dataset.action = "durak-don"; next.disabled = false;
            }
          }
          $("resLevels").hidden = true;
        }
        return r;
      };
      $("resNext").addEventListener("click", function (e) {
        if (this.dataset.action === "durak-don" && durakAski) { e.stopImmediatePropagation(); if (durakAski.online) durakOnlineDon(); else durakDon(durakAski.bitti); }
      }, true);
      // Mini oyun sırasında "Bölümler" (duraklatma) → bölüme dön (ödülsüz)
      $("pauseLevels").addEventListener("click", function (e) {
        if (durakAski && mazeGame && mazeGame.kind === "mini") {
          if (!durakAski.online) { e.stopImmediatePropagation(); durakDon(false); }
          else if (online.role === "host") { e.stopImmediatePropagation(); durakAski.bitti = false; durakOnlineDon(); }
        }
      }, true);
      document.addEventListener("keydown", function (e) {
        var k = e.key.toLowerCase(), c = durakEl.card;
        if (c && !c.hidden) {
          if (k === "escape") { e.preventDefault(); e.stopImmediatePropagation(); var vz = c.querySelector(".durak-gec"); if (vz) vz.click(); else durakKapat(); return; }
          if (durakKartMod === "bekle" || durakKartMod === "bilgi") return; // davet bekleniyor: oyun sürer
          if (k === "b" && durakKartMod === "yerel" && mazeGame && mazeGame.duo) { e.preventDefault(); e.stopImmediatePropagation(); durakBasla("bot"); return; }
          if (k === "enter" && !(document.activeElement && document.activeElement.tagName === "BUTTON" && c.contains(document.activeElement))) { e.preventDefault(); e.stopImmediatePropagation(); var ilk = c.querySelector("#durakDugmeler button"); if (ilk) ilk.click(); return; }
          if (k !== "tab" && k !== "enter" && k !== " ") { e.preventDefault(); e.stopImmediatePropagation(); }
          return;
        }
        if (k === "e" && !e.repeat && !screenGame.hidden && !anyOverlayOpen() && mazeGame && durakYakin(mazeGame) >= 0) { e.preventDefault(); e.stopImmediatePropagation(); durakAc(); }
      }, true);
      // Kahraman değişince (⇄) ve sis açılınca da durum güncel kalsın (mini duraklar kapalıyken boş timer çalıştırma)
      if (typeof MINI_AKTIF !== "undefined" && MINI_AKTIF) {
        window.setInterval(function () { if (mazeGame && mazeGame.station && !screenGame.hidden) { durakCiz(); durakGuncelle(); } }, 300);
      }

      // ===================================================================
      // Online durak: davet ağ üzerinden (px: dv davet, dk kabul, dr ret, dq vazgeç).
      // Ev sahibi oyunu yönetir: kabulde kendi bölümünü askıya alıp onlineStartMini; misafir kabulden sonra gelen
      // ilk mini oyunda kendi bölümünü askıya alır. Dönüşte ev sahibi bölümün eski bölüm kaydını (lv, ep) yeniden
      // yayınlar; misafir aynı ep'i görünce yeni bölüm kurmaz, askıdaki bölümü geri koyar, anlık görüntü eşitler.
      // ===================================================================
      var durakKabulAt = 0, durakPxGor = {}, durakOncekiEp = 0;
      function durakOnlineMi(g) { return Boolean(g && g.online && online && online.room); }
      function durakDavetEt(g) {
        var st = g.station;
        durakKabulAt = 0;
        sendPx({ k: "dv", id: st.id });
        durakKartGoster(st, {
          kicker: "DAVET GÖNDERİLDİ", oyun: false, odul: "Arkadaşının cevabı bekleniyor…", mod: "bekle", bekle: true,
          dugmeler: [["Vazgeç", "durak-gec", function () { sendPx({ k: "dq" }); durakKapat(); }, "Esc"]],
          sure: 12000, zamanAsimi: function () { sendPx({ k: "dq" }); durakBilgi(st, "Cevap gelmedi. Oyuna devam."); }
        });
      }
      function durakBilgi(st, metin) {
        durakKartGoster(st, { kicker: "MİNİ OYUN DURAĞI", oyun: false, odul: metin, mod: "bilgi", bekle: true, dugmeler: [], sure: 1800 });
      }
      function durakPxOku(pr) {
        var px = pr && pr.px, g = mazeGame;
        if (!px || typeof px.s !== "number" || !px.k || px.k.charAt(0) !== "d" || px.k.length !== 2) return;
        var anahtar = String(px.f || "p") + ":" + px.s;
        if (durakPxGor[anahtar]) return;
        durakPxGor[anahtar] = 1;
        if (!g || !g.online || !g.station || g.kind === "mini") return;
        var st = g.station;
        if (px.k === "dv") {
          if (px.id !== st.id) return;
          durakKabulAt = 0;
          try { tone(660, .09, "triangle", .06); } catch (error) {}
          durakKartGoster(st, {
            kicker: "ARKADAŞIN ÇAĞIRIYOR", odul: durakOdulMetni(st), mod: "davet",
            dugmeler: [
              ["Katıl", "btn-gold", function () { durakKabulAt = Date.now(); sendPx({ k: "dk" }); durakKapat(); if (online.role === "host") durakOnlineBasla(); }, "Enter"],
              ["Şimdi değil", "durak-gec", function () { sendPx({ k: "dr" }); durakKapat(); }, "Esc"]
            ],
            sure: 10000, zamanAsimi: function () { sendPx({ k: "dr" }); durakKapat(); }
          });
        } else if (px.k === "dk") {
          durakKabulAt = Date.now();
          if (durakEl.card && !durakEl.card.hidden) durakKapat();
          if (online.role === "host") durakOnlineBasla();
        } else if (px.k === "dr") {
          if (durakEl.card && !durakEl.card.hidden && durakKartMod === "bekle") durakBilgi(st, "Arkadaşın şimdi istemedi. Oyuna devam.");
        } else if (px.k === "dq") {
          if (durakEl.card && !durakEl.card.hidden && durakKartMod === "davet") durakKapat();
        }
      }
      function durakAskiyaAl(g) {
        durakAski = {
          g: g, coop: coopActive, cls: screenGame.className, online: true,
          kicker: $("gameKicker").textContent, ad: $("gameStageName").textContent, ipucu: $("touchHint").textContent,
          gridCls: mazeGrid.className, id: g.station.id, bitti: false,
          ep: online.role === "host" ? online.ep : durakOncekiEp, lv: online.lastLv ? JSON.parse(JSON.stringify(online.lastLv)) : null
        };
      }
      function durakOnlineBasla() {
        var g = mazeGame;
        if (!g || !g.online || g.kind === "mini" || !g.station || online.role !== "host") return;
        if (durakEl.chip) durakEl.chip.hidden = true;
        durakAskiyaAl(g);
        durakBaslatiyor = true;
        try { onlineStartMini(g.station.id); } finally { durakBaslatiyor = false; }
        if (!mazeGame || mazeGame.kind !== "mini") { durakAski = null; return; }
        mazeGame.durak = true;
      }
      // Ev sahibi: askıdaki bölüme dön, bölüm kaydını yeniden yayınla
      function durakOnlineDon() {
        var a = durakAski;
        if (!a || online.role !== "host") return;
        var odul = a.bitti;
        online.ep = a.ep;
        online.fx = []; online.fxSeq = 0; online.end = null; online.lastSt = ""; online.pending = []; online.sentKeys = null;
        online.lastLv = a.lv; online.sharedPause = false;
        durakDon(odul);
        roomPresence({ lv: online.lastLv, st: null });
        hostPushSnapshot(true);
      }
      // Misafir: kabulden sonra gelen ilk mini oyunda kendi bölümünü askıya al
      var baseMiniStartDurak = miniStart;
      miniStart = function (id, who) {
        var g = mazeGame;
        if (who === "online" && online.role === "guest" && g && g.online && g.kind !== "mini" && g.station && durakKabulAt && Date.now() - durakKabulAt < 20000) {
          durakKabulAt = 0;
          if (durakEl.card && !durakEl.card.hidden) durakKapat(false);
          durakAskiyaAl(g);
          durakBaslatiyor = true;
          try { return baseMiniStartDurak(id, who); } finally { durakBaslatiyor = false; if (mazeGame && mazeGame.kind === "mini") mazeGame.durak = true; }
        }
        return baseMiniStartDurak(id, who);
      };
      // Misafir: ev sahibi askıdaki bölümün kaydını (aynı ep) yeniden yayınlayınca bölüm geri gelir
      var baseGuestReadDurak = guestReadHost;
      guestReadHost = function (pr) {
        var lv = pr && pr.lv, a = durakAski;
        if (a && a.online && lv && !lv.mini && typeof lv.ep === "number" && lv.ep === a.ep && online.curEp !== a.ep) {
          var odul = a.bitti;
          durakDon(odul);
          stopMazeWorld();
          online.curEp = a.ep; online.sharedPause = false; online.lastFx = 0; online.lastSnapN = 0; online.pred = []; online.predBlock = 0;
          online.hugShown = Boolean(mazeGame && mazeGame.heartCollected);
          if (online.guestTimer) window.clearInterval(online.guestTimer);
          online.guestTimer = window.setInterval(guestTick, 100);
        }
        durakOncekiEp = online.curEp; // misafir mini oyuna geçerken curEp'i hemen değiştirir: bölümün ep'i burada saklanır
        return baseGuestReadDurak(pr);
      };
      var baseReadPingDurak = readPing;
      readPing = function (pr) { baseReadPingDurak(pr); try { durakPxOku(pr); } catch (error) {} };
