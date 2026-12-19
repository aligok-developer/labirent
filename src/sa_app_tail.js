
      // ---------- Ekranlar ----------
      var overlays = ["ovPause", "ovResult", "ovSettings", "ovHow", "ovCollection", "ovSkin", "ovLook", "ovContinue", "ovPlayers", "ovBoard", "ovMini", "ovSayfa", "ovSahne", "ovAygit"];
      var overlayReturn = null;
      var coopActive = false;
      var customActive = false, customStage = null;
      function showScreen(screen) {
        [screenTitle, screenLevels, screenGame, $("screenCoop"), $("screenEditor")].forEach(function (s) { s.hidden = s !== screen; });
        window.scrollTo(0, 0);
      }
      function openOverlay(id) {
        if (!$(id)) return;
        $(id).hidden = false;
        var first = $(id).querySelector(".btn-gold, button");
        if (first) window.setTimeout(function () { first.focus({ preventScroll: true }); }, 30);
      }
      function closeOverlay(id) {
        if (id === "ovSayfa" && typeof SAYFA !== "undefined" && SAYFA && SAYFA.donusModal) SAYFA.donusModal = null;
        if (id === "ovSayfa" && typeof sayfaKapat === "function") { sayfaKapat(); return; }
        if ($(id)) $(id).hidden = true;
      }
      function anyOverlayOpen() { return overlays.some(function (id) { return $(id) && !$(id).hidden; }); }

      function stopMazeActivity() {
        stopMazeWorld();
        if (mazeGateTimeoutId) window.clearTimeout(mazeGateTimeoutId);
        mazeGateTimeoutId = null;
        if (mazeGame && mazeGame.bannerTimeout) window.clearTimeout(mazeGame.bannerTimeout);
      }

      function goTitle() {
        stopMazeActivity();
        mazeGame = null;
        coopActive = false;
        overlays.forEach(closeOverlay);
        renderTitle();
        showScreen(screenTitle);
      }
      function goLevels(kind) {
        levelsKind = kind === "coop" ? "coop" : "solo";
        renderLevelsInner.scrolled = false;
        stopMazeActivity();
        mazeGame = null;
        coopActive = false;
        overlays.forEach(closeOverlay);
        showScreen(screenLevels);
        renderLevels();
      }

      function progressFor(mode) { return store.progress[mode] || store.progress.easy; }
      function starsTotal(mode) {
        var p = progressFor(mode);
        return Object.keys(p.stars).reduce(function (sum, k) { return sum + (Number(p.stars[k]) || 0); }, 0);
      }

      var endless = null;
      function renderTitle() {
        var p = progressFor(store.mode);
        var advStars = store.adv && store.adv.stars || {};
        var advCount = Object.keys(advStars).reduce(function (sum, level) { return sum + (Number(advStars[level]) || 0); }, 0);
        var hasReachedAdventure = MODES.some(function (mode) { return Number(store.progress[mode].stars[100]) > 0; }) || Boolean(store.coop && Number(store.coop.stars[100]) > 0) || Object.keys(advStars).length > 0;
        var next = hasReachedAdventure && typeof advNextLevel === "function" ? advNextLevel() : nextUnplayed(p);
        var campaignStars = starsTotal(store.mode) + advCount;
        $("titleProgress").innerHTML = MAZE_MODES[store.mode].label.toLocaleUpperCase("tr-TR") + " · BÖLÜM <b>" + next + "</b>/200 · <b>★ " + campaignStars + "</b>/600 · " + store.collect.guitar + " gitar";
        var wc = $("titleWalletCount");
        if (wc) wc.textContent = String(store.gems); else $("titleWallet").textContent = String(store.gems);
        $("titleLevelsInfo").textContent = "Bölüm " + next + "/200 · ★ " + campaignStars;
        var daily = store.daily[todayKey() + "|" + store.mode];
        $("titleDailyInfo").textContent = daily ? "✓ Bitti · " + "★".repeat(daily.stars) + " · " + formatTime(daily.time) : "Bugünün özel labirenti";
        $("btnDaily").classList.toggle("is-done", Boolean(daily));
        var best = Number(store.endlessBest[store.mode]) || 0;
        $("titleEndlessInfo").textContent = best ? "Rekor: " + best + " oda" : "3 can · rekorunu kır";
      }

      function formatBest(sec) { return sec == null ? "" : "⏱ " + formatTime(sec); }
      function catmull(points) {
        if (!points.length) return "";
        var d = "M" + points[0].x.toFixed(1) + " " + points[0].y.toFixed(1);
        for (var i = 0; i < points.length - 1; i += 1) {
          var p0 = points[i - 1] || points[i], p1 = points[i], p2 = points[i + 1], p3 = points[i + 2] || p2;
          var c1x = p1.x + (p2.x - p0.x) / 6, c1y = p1.y + (p2.y - p0.y) / 6;
          var c2x = p2.x - (p3.x - p1.x) / 6, c2y = p2.y - (p3.y - p1.y) / 6;
          d += " C" + c1x.toFixed(1) + " " + c1y.toFixed(1) + " " + c2x.toFixed(1) + " " + c2y.toFixed(1) + " " + p2.x.toFixed(1) + " " + p2.y.toFixed(1);
        }
        return d;
      }
      var levelsKind = "solo";
      function renderLevels() {
        var coopMap = levelsKind === "coop";
        var prevCoop = coopActive;
        coopActive = coopMap;
        try { renderLevelsInner(coopMap); } finally { coopActive = prevCoop; }
      }
      // Sıradaki oynanmamış bölüm (tüm bölümler açıkken "devam" noktası)
      function nextUnplayed(p) { for (var l = 1; l <= 100; l += 1) if (!Number(p.stars[l])) return l; return 100; }
      var ATLAS_JOURNAL = [
        { id: "opening", level: 1, text: "Kalp Haritası'ndaki ilk yıldız söndü. Mürekkep, Eski Tapınak'ta Kül'ün bıraktığı izi kayıp bir anının yolu diye kaydetti." },
        { id: "level25", level: 25, text: "Buz ve Alev geçidinde Kül bu kez bir anıyı almadı; duvara, içeri bakan bir ok çizdi." },
        { id: "level50", level: 50, text: "Gece Şehri'nin saatleri aynı dakikada durdu. Yankı, Kül'ün adını değil, onun unuttuğu bir sözü tekrarladı." },
        { id: "level75", level: 75, text: "Portal Kulesi'nde yol ikiye ayrıldı; Kül'ün izleri çıkışı değil, kahramanların ardını gösteriyordu." },
        { id: "level100", level: 100, text: "İlk atlas halkası tamamlandı. Mürekkep, boş sayfaya kendi arşiv işaretini koyup ikinci rotayı açtı." },
        { id: "level101", level: 101, text: "Çark Atölyesi'nde Kül ilk kez kaçmadı. Mürekkep, arşivindeki eksik tarihin de onun iziyle silindiğini fark etti." },
        { id: "level125", level: 125, text: "Buzul Laboratuvarı'ndan çözülen notta tek soru vardı: Bana ait olan anıyı nasıl bulurum?" },
        { id: "level150", level: 150, text: "Saat Kulesi'nde zaman geri sarılırken Kül, kayıp anının yerine iki kahramanı korudu. Kaçış izi ilk kez bir kapıya dönüştü." },
        { id: "level175", level: 175, text: "Sihirli Bahçe'de karanlık izden bir yıldız çiçek açtı. Kül, kapının önünde durup bu kez yardım istedi." },
        { id: "level200", level: 200, text: "Yıldız Sarayı'nın son odasında tüm parçalar tek bir boş sayfada buluştu. Gölge, adı silinmiş anıyı kendi sesiyle tamamladı." },
        { id: "ending", level: 201, text: "Atlasın bütün halkaları aydınlandı. Kül artık yalnızca bir iz değil; kendi hatırasına dönüşen yeni bir yıldız." }
      ];
      function updateAtlasJournal(coopMap, nextLevel) {
        var card = $("atlasJournal");
        if (!card) return;
        card.hidden = coopMap || store.story === false;
        if (card.hidden) return;
        var level = nextLevel;
        if (typeof advUnlocked === "function" && advUnlocked() && typeof advNextLevel === "function") level = advNextLevel();
        var adventureStars = store.adv && store.adv.stars || {};
        var complete = true;
        for (var l = 101; l <= 200; l += 1) if (!Number(adventureStars[l])) { complete = false; break; }
        var index = 0;
        for (var i = 1; i < ATLAS_JOURNAL.length - 1; i += 1) {
          if (level >= ATLAS_JOURNAL[i].level) index = i;
        }
        if (complete) index = ATLAS_JOURNAL.length - 1;
        var beat = ATLAS_JOURNAL[index];
        card.dataset.beat = beat.id;
        $("atlasJournalText").textContent = TX(beat.text);
        $("atlasJournalCount").textContent = (index + 1) + "/" + ATLAS_JOURNAL.length;
        var trail = $("atlasJournalTrail");
        trail.replaceChildren();
        ATLAS_JOURNAL.forEach(function (_, step) {
          var mark = document.createElement("span");
          mark.className = step < index ? "is-past" : (step === index ? "is-current" : "");
          trail.appendChild(mark);
        });
      }
      // Bölümler: 10 dünya alt alta, aşağı indikçe tema değişir
%%MAPART%%
      function sealClaspHtml(ok) {
        return ok
          ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="8"/><path d="m9 12 2 2 4-4"/></svg><span>' + TX("Açık") + '</span>'
          : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/><circle cx="12" cy="16" r="1.3" fill="currentColor"/></svg><span>' + TX("Kutu") + '</span>';
      }
      function renderLevelsInner(coopMap) {
        var mode = store.mode;
        var p = coopMap ? store.coop : progressFor(mode);
        var WORLDS = coopMap ? COOP_WORLDS : MAZE_WORLDS;
        var bestMap = p.best || {};
        var starSum = Object.keys(p.stars).reduce(function (sum, k) { return sum + (Number(p.stars[k]) || 0); }, 0);
        $("starTotal").textContent = "★ " + starSum + "/300";
        $("levelsTitle").textContent = coopMap ? "İki Kişilik" : TX("Yıldız Atlası");
        var nextL = nextUnplayed(p);
        var maxStarL = Object.keys(p.stars).reduce(function (mx, k) { return Number(p.stars[k]) ? Math.max(mx, Number(k)) : mx; }, 1);
        var reachL = Math.max(nextL, p.unlocked || 1, maxStarL);
        var openW = Math.max(1, Math.min(WORLDS.length, Math.ceil(reachL / 10)));
        var maxVisW = coopMap ? WORLDS.length : Math.min(WORLDS.length, openW + 1);
        var curWorld = Math.ceil(nextL / 10);
        var chips = $("worldChips");
        chips.replaceChildren();
        var holder = $("levelGrid");
        holder.className = "level-grid world-stack world-road";
        holder.replaceChildren();
        $("worldTitle").textContent = "";
        var sections = [];
        // L20: Tek kesintisiz 1->200 yolu, Candy Crush gibi alttan yukari tirmanir
        var devam = !coopMap && typeof advAppendBands === "function";
        WORLDS.forEach(function (w) {
          var got = 0;
          for (var q = (w.id - 1) * 10 + 1; q <= w.id * 10; q += 1) got += Number(p.stars[q]) || 0;
          var locked = !coopMap && w.id > openW;
          var chip = document.createElement("button");
          chip.type = "button";
          chip.className = "world-chip w" + w.id;
          chip.classList.toggle("is-locked", locked);
          chip.innerHTML = "<i>" + worldIconSvg(w.theme, locked) + "</i><b></b><small>★ " + got + "/30</small>";
          chip.querySelector("b").textContent = w.id + ". " + TX(w.short);
          chip.addEventListener("click", function () { var sec = $("world-sec-" + w.id); if (sec) sec.scrollIntoView({ behavior: "smooth", block: "start" }); });
          chips.appendChild(chip);
          var sec = document.createElement("section");
          sec.className = "world-band wb" + w.id + " wt-" + w.theme + (locked ? " is-locked" : "") + (w.id === 1 ? " is-first" : "") + (w.id === maxVisW && !devam ? " is-last" : "");
          sec.id = "world-sec-" + w.id;
          var map = document.createElement("div");
          sec.appendChild(map);
          var head = document.createElement("header");
          head.className = "world-band-head";
          head.innerHTML = '<span class="wb-ico" aria-hidden="true">' + worldIconSvg(w.theme, locked) + '</span><span class="wb-txt"><small class="wb-no"></small><h3></h3></span><small class="wb-stars"></small><button type="button" class="wb-seal-btn"><svg class="ui-ic" aria-hidden="true"><use href="#ui-sparkles"></use></svg></button>';
          head.querySelector(".wb-no").textContent = w.id + ". DÜNYA";
          head.querySelector("h3").textContent = TX(w.name);
          head.querySelector(".wb-stars").textContent = "★ " + got + "/30";
          var wSealBtn = head.querySelector(".wb-seal-btn");
          var wSealOk = typeof aygitCozulduMu === "function" && aygitCozulduMu(w.id);
          wSealBtn.classList.toggle("is-ok", wSealOk);
          wSealBtn.innerHTML = sealClaspHtml(wSealOk);
          wSealBtn.setAttribute("aria-label", TX("Yan bulmaca"));
          wSealBtn.title = TX("Yan bulmaca");
          (function (wid) { wSealBtn.addEventListener("click", function () { if (typeof aygitAc === "function") aygitAc(wid); }); })(w.id);
          sec.appendChild(head);
          holder.appendChild(sec);
          sections.push({ map: map, w: w, last: w.id === maxVisW && !devam, reach: reachL, lockedWorld: locked });
        });
        sections.forEach(function (it) { drawWorldMap(it.map, it.w, p, coopMap, bestMap, nextL, it.last, it.reach, it.lockedWorld); });
        if (devam && typeof advAppendBands === "function") advAppendBands(holder, chips);
        if (!coopMap && typeof advUnlocked === "function" && advUnlocked() && typeof advNextLevel === "function") curWorld = Math.ceil(advNextLevel() / 10);
        updateAtlasJournal(coopMap, nextL);
        window.setTimeout(function () {
          var curN = holder.querySelector(".map-node.is-current") || $("world-sec-" + curWorld) || $("world-sec-1");
          if (curN && !screenLevels.hidden) curN.scrollIntoView({ block: "center" });
        }, 30);
      }
      function drawWorldMap(map, w, p, coopMap, bestMap, nextL, isLast, levelLimit, lockedWorld) {
        var world = w.id;
        var offset = (world - 1) * 10;
        var theme = w.theme || "temple";
        map.className = "level-map theme-w" + world + " mt-" + theme;
        map.replaceChildren();
        var width = map.clientWidth || $("levelGrid").clientWidth || Math.min(980, window.innerWidth - 28);
        var narrow = width < 560;
        var step = narrow ? 104 : 96;
        var padT = 138, padB = 92;
        var shape = MAP_SHAPES[theme] || MAP_SHAPES.temple;
        var span = step * 9;
        var H = padT + span + padB;
        map.style.height = H + "px";
        var pts = [];
        for (var i = 0; i < 10; i += 1) {
          var fy = shape.y ? shape.y[i] : i / 9;
          var fx = shape.x[i];
          var xs = narrow ? fx : .5 + (fx - .5) * Math.min(1, 560 / width * 1.25);
          // L20 Candy Crush: 1 altta baslar, 10 uste tirmanir
          pts.push({ x: xs * width, y: padT + (1 - fy) * span });
        }
        var rnd = mapRand(world * 977 + (coopMap ? 31 : 7));
        // ---- dekor: yolun boş tarafına temaya uygun çizimler
        var deco = document.createElement("div");
        deco.className = "map-scenery";
        var art = MAP_ART[theme] || MAP_ART.temple;
        var slots = [];
        for (var si = 0; si < 10; si += 1) {
          var a = pts[si], bpt = pts[Math.min(9, si + 1)];
          var midY = si < 9 ? (a.y + bpt.y) / 2 : a.y;
          var pathX = si < 9 ? (a.x + bpt.x) / 2 : a.x;
          var leftSide = pathX > width / 2;
          var size = Math.round((narrow ? 62 : 86) + rnd() * (narrow ? 30 : 44));
          var x = leftSide ? (narrow ? 4 : width * .06) + rnd() * (narrow ? 14 : width * .1) : width - size - (narrow ? 4 : width * .06) - rnd() * (narrow ? 14 : width * .1);
          slots.push({ x: x, y: midY - size / 2, s: size, k: (si + world) % art.length });
        }
        if (!narrow) {
          for (var sj = 0; sj < 5; sj += 1) {
            var yy = padT + (sj * 2 + .5) * step;
            var sz = Math.round(70 + rnd() * 40);
            slots.push({ x: (sj % 2 ? width * .03 : width * .97 - sz), y: yy - sz / 2, s: sz, k: (sj + 2) % art.length });
          }
        }
        slots.forEach(function (sl, idx) {
          var el = document.createElementNS("http://www.w3.org/2000/svg", "svg");
          el.setAttribute("viewBox", "0 0 100 100");
          el.setAttribute("class", "map-deco" + (idx % 3 === 0 ? " is-float" : ""));
          el.style.left = Math.round(sl.x) + "px"; el.style.top = Math.round(sl.y) + "px";
          el.style.width = sl.s + "px"; el.style.height = sl.s + "px";
          el.style.animationDelay = (-idx * .7).toFixed(1) + "s";
          el.innerHTML = art[sl.k];
          deco.appendChild(el);
        });
        map.appendChild(deco);
        // ---- yol: onceki dunyadan alttan gelir, ustten sonrakine tirmanir
        var road = (world > 1 ? [{ x: width / 2, y: H }] : []).concat(pts);
        if (!isLast) road.push({ x: width / 2, y: 0 });
        var current = Math.max(1, Math.min(10, nextL - offset));
        var doneCount = 0;
        for (var dc = 1; dc <= 10; dc += 1) if (Number(p.stars[offset + dc])) doneCount = dc;
        var svgNS = "http://www.w3.org/2000/svg";
        var svg = document.createElementNS(svgNS, "svg");
        svg.setAttribute("class", "map-roads");
        svg.setAttribute("viewBox", "0 0 " + width + " " + H);
        svg.setAttribute("preserveAspectRatio", "none");
        svg.setAttribute("aria-hidden", "true");
        var all = catmull(road);
        var done = catmull(road.slice(0, Math.max(2, doneCount + 1)));
        var allDone = doneCount === 10 && !isLast;
        svg.innerHTML = '<path class="map-road-base" d="' + all + '"/><path class="map-road" d="' + all + '"/><path class="map-road-dots" d="' + all + '"/>' + (doneCount >= 1 ? '<path class="map-road-done" d="' + (allDone ? all : done) + '"/>' : "");
        map.appendChild(svg);
        for (var ln = 1; ln <= 10; ln += 1) {
          var l = ln + offset;
          var stage = getMazeStage(l);
          var node = document.createElement("button");
          node.type = "button";
          var stars = Number(p.stars[l]) || 0;
          var canPlay = ALL_LEVELS_OPEN || (levelLimit == null ? l <= Number(p.unlocked || 1) : l <= levelLimit || stars > 0);
          node.className = "map-node" + (l === nextL && canPlay ? " is-current" : "") + (stars ? " is-done" : "") + (ln === 10 ? " is-final" : "") + (ln % 5 === 0 ? " is-seal" : "") + (stage.duo ? " is-duo" : "") + (pts[ln - 1].x > width * .62 ? " name-left" : "");
          node.disabled = !canPlay;
          if (!canPlay) node.title = TX("Önceki bölümü tamamlayınca açılır");
          node.style.left = pts[ln - 1].x.toFixed(1) + "px";
          node.style.top = pts[ln - 1].y.toFixed(1) + "px";
          node.innerHTML = '<span class="num"><i class="ico" aria-hidden="true">' + (coopMap ? (l === 100 ? "🏆" : COOP_WORLDS[world - 1].icon) : stageIcon(l)) + '</i><span class="sr-only">Bölüm </span><span>' + l + '</span></span><span class="name"></span><span class="stars" aria-hidden="true"><b>' + "★".repeat(stars) + "</b>" + "★".repeat(3 - stars) + '</span><span class="best"></span><span class="sr-only">· ' + stars + ' yıldız</span>';
          node.querySelector(".name").textContent = stage.name;
          node.querySelector(".best").textContent = formatBest(bestMap[l]);
          (function (level) { node.addEventListener("click", function () { if (coopMap) coopNext(level); else startMazeLevel(level); }); })(l);
          map.appendChild(node);
        }
        if (nextL > offset && nextL <= offset + 10 && (levelLimit == null || nextL <= levelLimit)) {
          var hero = document.createElementNS(svgNS, "svg");
          hero.setAttribute("viewBox", "0 0 52 72");
          hero.setAttribute("class", "map-hero");
          hero.setAttribute("aria-hidden", "true");
          hero.innerHTML = coopMap ? '<use href="#pixel-avatar-bulut"></use>' : '<use href="#pixel-avatar-' + store.skin + '"></use>';
          hero.style.left = pts[current - 1].x.toFixed(1) + "px";
          hero.style.top = pts[current - 1].y.toFixed(1) + "px";
          map.appendChild(hero);
        }
      }

      function syncAbilityButton() {
        var g = mazeGame, btn = $("btnAbility");
        if (!btn) return;
        var ab = g && mazeAbility(g);
        btn.hidden = !ab;
        if (!ab) return;
        $("abilityIcon").textContent = ab.icon;
        $("abilityCount").textContent = String(g.abilityLeft || 0);
        btn.dataset.ability = ab.id;
        btn.disabled = g.complete || (g.abilityLeft || 0) <= 0;
        btn.classList.toggle("is-armed", Boolean(g.dashArmed));
        btn.setAttribute("aria-label", ab.t + " · " + (g.abilityLeft || 0) + " hak");
        btn.title = ab.t + " (E) · " + ({ dash: "4 kareye kadar tek hamlede atıl", adv_dash: "İleri yönde 2 kare ilerle", freeze: "Ruhları, fıskiyeleri ve gölgeleri 6 sn dondur", flare: "Çevreni kalıcı aydınlat, gölgeleri sersemlet" }[ab.id] || "özel yetenek");
      }
      var baseUpdateHud = updateMazeHud;
      updateMazeHud = function () { baseUpdateHud(); try { syncAbilityButton(); } catch (error) {} };
      function triggerAbility() {
        var g = mazeGame;
        if (!g || g.complete || !mazeAbility(g)) return;
        if (g.online) {
          if (g.online.role === "guest") {
            var vectors = { up: [0, -1], right: [1, 0], down: [0, 1], left: [-1, 0] };
            var facing = dialAimDir || g.facing;
            var direction = vectors[facing] || [0, 0];
            sendInput("a", direction[0], direction[1]);
            return;
          }
          heroUse(g.online.myIdx); useMazeAbility(); return;
        }
        heroUse(g.duo ? (g.activeHero || 0) : 0);
        useMazeAbility();
      }
      // ---------- Yetenek dairesi (Faz L4): dokun/tıkla = kullan, sürükle = yön seçip bırakınca kullan ----------
      var dialAimDir = "";
      var DIAL_VEC = { up: [0, -1], right: [1, 0], down: [0, 1], left: [-1, 0] };
      function dialFace(name) {
        var g = mazeGame; if (!g || !name) return;
        g.facing = name;
        if (g.heroes && g.heroes[g.ctx]) g.heroes[g.ctx].facing = name;
        try { renderMazeGrid(); } catch (error) {}
      }
      function useAbilityToward(name) {
        var g = mazeGame; if (!g || g.complete) return;
        var ab = mazeAbility(g); if (!ab) return;
        if (name && ab.id === "dash") {
          // Atılma: önce kur, sonra seçilen yöne at
          dialAimDir = name;
          if (!g.dashArmed) triggerAbility();
          if (mazeGame && mazeGame.dashArmed && !(g.online && g.online.role === "guest")) moveMazePlayer(DIAL_VEC[name][0], DIAL_VEC[name][1]);
          dialAimDir = "";
          return;
        }
        if (name) { dialFace(name); dialAimDir = name; }
        triggerAbility();
        dialAimDir = "";
        var b = $("btnAbility"); if (b) { b.classList.remove("is-fired"); void b.offsetWidth; b.classList.add("is-fired"); }
      }
      (function () {
        var btn = $("btnAbility"), start = null, aim = "", moved = false;
        function setAim(name) {
          aim = name;
          btn.dataset.aim = name || "";
          if (name && mazeGame && mazeAbility(mazeGame) && mazeAbility(mazeGame).id !== "dash") dialFace(name);
        }
        btn.addEventListener("pointerdown", function (event) {
          if (btn.disabled) return;
          start = { x: event.clientX, y: event.clientY, id: event.pointerId }; moved = false; setAim("");
          try { btn.setPointerCapture(event.pointerId); } catch (error) {}
        });
        btn.addEventListener("pointermove", function (event) {
          if (!start || event.pointerId !== start.id) return;
          var dx = event.clientX - start.x, dy = event.clientY - start.y;
          if (Math.hypot(dx, dy) < 22) { if (moved) setAim(""); return; }
          moved = true;
          setAim(Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? "right" : "left") : (dy > 0 ? "down" : "up"));
        });
        function end(cancel) {
          if (!start) return;
          var a = aim; start = null; setAim("");
          if (cancel) return;
          btn.dataset.skipClick = "1";
          window.setTimeout(function () { btn.dataset.skipClick = ""; }, 400);
          useAbilityToward(a);
        }
        btn.addEventListener("pointerup", function () { end(false); });
        btn.addEventListener("pointercancel", function () { end(true); });
        // Klavye (Enter/Boşluk odakta) ve yardımcı teknolojiler click üretir
        btn.addEventListener("click", function () { if (btn.dataset.skipClick) return; useAbilityToward(""); });
      })();
      var HINT_PRICE = 4;
      function syncHintButton() {
        if (typeof hintSyncBtn === "function" && hintSyncBtn()) return;
        var g = mazeGame;
        var left = g ? g.hintsLeft : 3;
        var buy = Boolean(g && left <= 0 && !g.online);
        $("hintCount").textContent = buy ? "💎" + HINT_PRICE : String(left);
        $("btnHint").classList.toggle("is-buy", buy);
        $("btnHint").disabled = !g || g.complete || (buy && store.gems < HINT_PRICE);
        $("btnHint").setAttribute("aria-label", buy ? "İpucu satın al: " + HINT_PRICE + " elmas" : "İpucu (" + left + " hak)");
        $("btnHint").hidden = Boolean(g && (g.race || (g.adv && g.online)));
      }

      function setMode(mode) {
        if (MODES.indexOf(mode) < 0) return;
        store.mode = mode;
        mazeDifficultyMode = mode;
        saveStore();
        Array.prototype.forEach.call(document.querySelectorAll(".mode-card"), function (card) { card.setAttribute("aria-pressed", String(card.dataset.mode === mode)); });
        renderLevels();
        renderTitle();
      }

      function syncToggles() {
        $("tglSound").setAttribute("aria-pressed", String(store.sound));
        $("tglMusic").setAttribute("aria-pressed", String(store.music));
        $("tglVibe").setAttribute("aria-pressed", String(store.vibration));
        Array.prototype.forEach.call(document.querySelectorAll(".mode-card"), function (card) { card.setAttribute("aria-pressed", String(card.dataset.mode === store.mode)); });
        Array.prototype.forEach.call(document.querySelectorAll(".skin-card"), function (card) { card.setAttribute("aria-pressed", String(card.dataset.skin === store.skin)); });
      }

      // ---------- Bölüm akışı ----------
      function startMazeLevel(level) {
        var p = progressFor(store.mode);
        level = Math.max(1, Math.min(p.unlocked, level));
        endless = null;
        startRun({ kind: "campaign", stage: level, sizeLevel: level });
      }
      function startDaily() {
        endless = null;
        var key = todayKey();
        var seed = hashString(key + "|" + store.mode + "|kalp");
        var stage = 3 + (seed % 97);
        startRun({ kind: "daily", stage: stage, sizeLevel: stage, seed: seed, dateKey: key });
      }
      function startEndlessRoom() {
        var room = endless.room;
        var pool = room <= 2 ? [1, 2, 3, 4, 5, 21, 22] : (room <= 5 ? [2, 3, 4, 5, 6, 7, 11, 12, 23, 24, 31, 41, 51] : []);
        if (!pool.length) for (var pl = 3; pl < 100; pl += 1) pool.push(pl);
        var stage = pool[Math.floor(Math.random() * pool.length)];
        var sizeLevel = Math.min(99, room <= 5 ? 1 + room : stage);
        startRun({ kind: "endless", stage: stage, sizeLevel: sizeLevel });
      }
      function startEndless() {
        endless = { room: 1, lives: 3 };
        startEndlessRoom();
      }

      // Mod başına ekonomi: lm = hamle hakkı çarpanı, pm = ★3 hamle hedefi çarpanı,
      // cm = isteğe bağlı eşyalara ayrılan pay, tm = hamle başına saniye
      var ECON = {
        easy: { lm: 1.7, pm: 1.35, cm: .85, tm: .75 },
        medium: { lm: 1.45, pm: 1.2, cm: .65, tm: .65 },
        hard: { lm: 1.25, pm: 1.1, cm: .45, tm: .58 }
      };
      var OPTIONAL_TYPES = { chest: 1, gkey: 1, guitar: 1, dye: 1, cat: 1, dog: 1, boots: 1 };
      function optionalDetours(grid, start, goal, objects) {
        var K = function (x, y) { return x + "," + y; };
        var open = function (x, y) { return grid[y] && grid[y][x] === 0; };
        var dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
        var dg = {}; dg[K(goal.x, goal.y)] = 0;
        var q = [[goal.x, goal.y]];
        while (q.length) {
          var c = q.shift();
          dirs.forEach(function (d) { var nx = c[0] + d[0], ny = c[1] + d[1]; if (open(nx, ny) && !(K(nx, ny) in dg)) { dg[K(nx, ny)] = dg[K(c[0], c[1])] + 1; q.push([nx, ny]); } });
        }
        var dp = {}, path = [[start.x, start.y]], cur = [start.x, start.y], guard = 0;
        while ((cur[0] !== goal.x || cur[1] !== goal.y) && guard < 999) {
          guard += 1;
          var nxt = null;
          dirs.forEach(function (d) { var nx = cur[0] + d[0], ny = cur[1] + d[1]; if (!nxt && open(nx, ny) && dg[K(nx, ny)] === dg[K(cur[0], cur[1])] - 1) nxt = [nx, ny]; });
          if (!nxt) break;
          path.push(nxt); cur = nxt;
        }
        path.forEach(function (p) { dp[K(p[0], p[1])] = 0; });
        q = path.slice();
        while (q.length) {
          var c2 = q.shift();
          dirs.forEach(function (d) { var nx = c2[0] + d[0], ny = c2[1] + d[1]; if (open(nx, ny) && !(K(nx, ny) in dp)) { dp[K(nx, ny)] = dp[K(c2[0], c2[1])] + 1; q.push([nx, ny]); } });
        }
        var S = 0, C = 0;
        Object.keys(objects || {}).forEach(function (k) {
          var t = objects[k] && objects[k].type;
          if (t === "shard") S += 2 * (dp[k] || 0);
          else if (OPTIONAL_TYPES[t]) C += 2 * (dp[k] || 0);
        });
        return { S: S, C: C };
      }
      function generateQualityStage(definition, start, level, mode, recentGoals, seed, maxAttempts) {
        var realRandom = Math.random, best = null;
        if (seed) Math.random = mulberry32(seed);
        try {
          var limit = Math.max(1, Number(maxAttempts) || GAMEPLAY_STANDARDS.qualityAttempts);
          for (var attempt = 1; attempt <= limit; attempt += 1) {
            var grid = generateMaze(definition.size);
            var goal = chooseMazeGoal(grid, start, definition.minGoalDistance, definition.maxGoalDistance, recentGoals || [], level, true);
            if (!goal) goal = chooseMazeGoal(grid, start, definition.minGoalDistance, definition.maxGoalDistance, recentGoals || [], level, false);
            if (!goal) continue;
            var plan = planMazeStage(grid, start, goal, level, mode);
            best = { grid: grid, goal: goal, plan: plan, attempts: attempt };
            if (!plan.quality || plan.quality.ok) break;
          }
          if (!best) {
            var fallbackGrid = generateMaze(definition.size);
            var fallbackGoal = chooseMazeGoal(fallbackGrid, start, 1, definition.maxGoalDistance, [], level, false);
            if (fallbackGoal) best = { grid: fallbackGrid, goal: fallbackGoal, plan: planMazeStage(fallbackGrid, start, fallbackGoal, level, mode), attempts: limit };
          }
          return best;
        } finally { Math.random = realRandom; }
      }
      // "2026-12-09" → "9 Aralık 2026" (dile göre)
      function fmtDateKey(k) {
        var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(k || ""));
        if (!m) return String(k || "");
        try { return new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3])).toLocaleDateString(store.lang === "en" ? "en-GB" : "tr-TR", { day: "numeric", month: "long", year: "numeric" }); } catch (e) { return String(k); }
      }
      function startRun(cfg) {
        var mode = cfg.mode && MODES.indexOf(cfg.mode) >= 0 ? cfg.mode : store.mode;
        coopActive = cfg.kind === "coop";
        mazeDifficultyMode = mode;
        var p = progressFor(mode);
        var level = cfg.stage;
        var definition = getMazeModeLevel(cfg.sizeLevel || level, mode);
        var tuning = getMazeTuning(mode);
        stopMazeActivity();
        overlays.forEach(closeOverlay);
        resetToasts();
        getAudio();
        var start = { x: 1, y: 1 };
        var grid = null;
        var goal = null;
        var plan = null;
        var recent = cfg.kind === "campaign" ? p.recent : [];
        var realRandom = Math.random;
        customActive = cfg.kind === "custom";
        if (cfg.custom) {
          grid = cfg.custom.grid.map(function (r) { return r.slice(); });
          start = { x: cfg.custom.start.x, y: cfg.custom.start.y };
          goal = { x: cfg.custom.goal.x, y: cfg.custom.goal.y };
          plan = cfg.custom.plan;
        } else {
          var built = generateQualityStage(definition, start, level, mode, recent, cfg.seed, GAMEPLAY_STANDARDS.qualityAttempts);
          if (built) { grid = built.grid; goal = built.goal; plan = built.plan; }
        }
        if (cfg.kind === "campaign") {
          var goalKey = getMazeGoalKey(goal, definition.size, level);
          p.recent = p.recent.filter(function (key) { return key !== goalKey; }).concat([goalKey]).slice(-16);
          saveStore();
        }
        var hazardCount = plan.vents.length + plan.wisps.length + plan.shadows.length;
        var duo = Boolean(plan.duo);
        var required = duo ? Math.round(plan.required * 2 + 6) : plan.required;
        var timeLimit = Math.min(duo ? 360 : 260, Math.round(Math.max(40, (22 + required * .85 + hazardCount * 3) * tuning.timeFactor * (duo ? 1.15 : 1)) / 5) * 5);
        // Hamle ekonomisi: zorunlu yol + elmas sapmaları (+ sandık/gitar gibi isteğe bağlılar)
        var econ = ECON[mode] || ECON.easy;
        var det = optionalDetours(grid, start, goal, plan.objects);
        var par = Math.ceil(required * econ.pm + det.S);
        var moveLimit = Math.ceil(required * econ.lm + det.S + (det.C + (plan.optExtra || 0)) * econ.cm) + definition.wallPenalty * (duo ? 6 : 3);
        timeLimit = Math.min(420, Math.max(timeLimit, Math.round((par * econ.tm + det.C * econ.cm * .3 + 20) / 5) * 5));
        mazeGame = {
          kind: cfg.kind, dateKey: cfg.dateKey,
          level: level, size: definition.size, mode: mode, grid: grid, start: start, goal: goal,
          quality: plan.quality || null, qualityAttempts: plan.quality ? (built && built.attempts || 1) : 0,
          player: { x: start.x, y: start.y }, prevCell: { x: start.x, y: start.y }, facing: "down",
          moves: 0, wallHits: 0, burns: 0, seconds: 0, secMs: 0,
          initialDistance: getMazeDistance(grid, start, goal), requiredMoves: required,
          moveLimit: Math.max(1, moveLimit), par: par, optS: det.S, optC: det.C,
          goalPartner: duo ? null : (store.skin === "gunes" ? "bulut" : "gunes"),
          duo: duo, ctx: 0, activeHero: 0, heroType: duo ? "bulut" : "bulut", theme: getMazeStage(level).theme,
          heroes: duo
            ? [{ type: "bulut", skin: "bulut", x: start.x, y: start.y, wet: 0, facing: "down" }, { type: "gunes", skin: "gunes", x: start.x, y: start.y, wet: 0, facing: "down" }]
            : [{ type: "bulut", skin: store.skin, x: start.x, y: start.y, wet: 0, facing: "down" }],
          wallPenalty: definition.wallPenalty, vision: definition.vision, baseVision: definition.vision, boostSteps: 0, timeLimit: timeLimit,
          heartCollected: false, paused: false, transitioning: false,
          seed: cfg.seed ? cfg.seed % 1000000 : Math.floor(Math.random() * 1e6), visited: {}, board: null, online: cfg.online || null,
          objects: plan.objects, vents: plan.vents, wisps: plan.wisps, shadows: plan.shadows, shadowClock: 0,
          keys: 0, shards: 0, gemBag: 0, goldKeys: 0, continues: 0, chestsOpened: 0, totalShards: plan.shards, started: false, hintsLeft: 3, hintsUsed: 0, wet: 0, worldMs: 0, wispClock: 0, hurtUntil: 0, justTeleported: false,
          explored: Array.from({ length: definition.size }, function () { return Array(definition.size).fill(false); }),
          complete: false
        };
        mazeGame.abilityLeft = cfg.kind !== "mini" && mazeAbility(mazeGame) ? (mode === "easy" ? 3 : 2) : 0;
        if (mazeGame.abilityLeft) window.setTimeout(function () { try { if (mazeGame && mazeGame.kind !== "mini" && typeof onMazeObjectSeen === "function") onMazeObjectSeen("ability"); } catch (error) {} }, 600);
        mazeGame.hgateTotal = Object.keys(plan.objects).filter(function (k) { return plan.objects[k].type === "hgate"; }).length;
        var stage = getMazeStage(level);
        var modeLabel = MAZE_MODES[mode].label.toLocaleUpperCase("tr-TR");
        if (cfg.kind === "daily") mazeGame.bannerKicker = "GÜNLÜK LABİRENT · " + modeLabel;
        else if (cfg.kind === "endless") mazeGame.bannerKicker = "SONSUZ TAPINAK · ODA " + endless.room;
        $("gameKicker").textContent = cfg.kind === "coop" ? (cfg.online ? "ONLINE · " : "BİRLİKTE · ") + "BÖLÜM " + String(level).padStart(2, "0") + " · " + modeLabel : cfg.kind === "daily" ? "GÜNLÜK · " + modeLabel : (cfg.kind === "endless" ? "ODA " + endless.room + " · " + "♥".repeat(endless.lives) + "♡".repeat(3 - endless.lives) : "BÖLÜM " + String(level).padStart(2, "0") + " · " + modeLabel);
        $("gameStageName").textContent = stage.name;
        revealMazeCells();
        syncSwapButton();
        $("touchHint").textContent = duo ? (IS_TOUCH ? "İkili bölüm · dokun veya kaydır, ⇄ ile kahraman değiştir." : "İkili bölüm · ⇄ ile değiştir · " + NM("bulut") + " oklar, " + NM("gunes") + " WASD.") : controlHint();
        showScreen(screenGame);
        fitBoard();
        try { teachEdges(); } catch (error) {}
        mazeGrid.classList.remove("is-clearing", "is-stepping", "has-collected-heart", "is-wall-hit", "is-burned", "is-hugging-scene");
        renderMazeGrid();
        updateMazeHud();
        showMazeStageBanner();
        syncHintButton();
        startMazeWorld();
        startMusic();
        mazeGrid.focus({ preventScroll: true });
        announceMaze(stage.name + ". " + stage.intro + " Süre " + timeLimit + " saniye.");
      }

      function finishMazeLevel(success, reason) {
        var g = mazeGame;
        if (!g || g.complete) return;
        if (g.race) { finishRace(g); return; }
        success = success !== false;
        if (!success && (reason === "moves" || reason === "time") && !g.noContinue && !g.online) {
          offerContinue(g, reason);
          return;
        }
        g.complete = true;
        stopMazeActivity();
        if ($("resBoard")) $("resBoard").hidden = true;
        var p = progressFor(g.mode);
        var gotGems = g.shards >= g.totalShards;
        var gotPar = g.moves <= (g.par || g.moveLimit);
        var stars = !success ? 0 : 1 + (gotGems ? 1 : 0) + (gotPar ? 1 : 0);
        renderMissions($("resMissions"), g, success);
        store.stats.steps += Math.max(0, g.moves || 0);
        store.stats.seconds += Math.max(0, g.seconds || 0);
        if (success) store.stats.wins += 1; else store.stats.fails += 1;
        saveStore();
        if (success && g.cat) {
          store.collect.cats += 1;
          store.collect[g.cat.name] = (store.collect[g.cat.name] || 0) + 1;
          saveStore();
        }
        var earned = 0;
        if (success) {
          earned = g.kind === "custom" ? 0 : (g.gemBag || 0) + (stars === 3 ? 2 : 0);
          store.gems += earned;
          saveStore();
        }
        if (success && g.dog) {
          store.collect.dog = (store.collect.dog || 0) + 1;
          saveStore();
        }
        var isRecord = false;
        var stage = getMazeStage(g.level);
        var next = $("resNext");
        var noteText = "";
        var sub = "";
        if (g.kind === "campaign") {
          var previousStars = Number(p.stars[g.level]) || 0;
          var previousBest = p.best[g.level];
          if (success) {
            p.stars[g.level] = Math.max(previousStars, stars);
            if (!previousBest || g.seconds < previousBest) { p.best[g.level] = g.seconds; if (previousBest) isRecord = true; }
            if (stars > previousStars && previousStars > 0) isRecord = true;
            if (g.level < 100) p.unlocked = Math.max(p.unlocked, g.level + 1);
            if (g.level % 10 === 0 && g.level < 100) store.world = Math.min(10, g.level / 10 + 1);
            saveStore();
          }
          sub = "Bölüm " + g.level + " · " + stage.name + " · " + MAZE_MODES[g.mode].label;
          noteText = "";
          if (success && g.level < 100) { next.textContent = (g.level % 10 === 0 ? "Yeni dünya: " + MAZE_WORLDS[g.level / 10].name + " →" : "Sonraki bölüm →"); next.dataset.action = "next"; }
          else if (success) { next.textContent = "Bölümler"; next.dataset.action = "levels"; }
          else { next.textContent = "↻ Tekrar dene"; next.dataset.action = "retry"; }
        } else if (g.kind === "coop") {
          var cp = store.coop;
          if (success) {
            cp.stars[g.level] = Math.max(Number(cp.stars[g.level]) || 0, stars);
            if (g.level < 100) cp.unlocked = Math.max(cp.unlocked, g.level + 1);
            saveStore();
          }
          sub = (g.online ? "Online" : "Birlikte") + " · Bölüm " + g.level + " · " + stage.name;
          noteText = "";
          if (g.online && g.online.role === "host" && success && g.level === 100) { next.textContent = "Macera 101'e geç"; next.dataset.action = "coop-next"; }
          else if (g.online && g.online.role === "guest") { next.textContent = success ? "Arkadaşın sonraki bölümü açıyor…" : "Arkadaşın tekrar başlatıyor…"; next.dataset.action = "coop-wait"; }
          else if (success && g.level < 100) { next.textContent = "Sonraki bölüm →"; next.dataset.action = "coop-next"; }
          else if (success) { next.textContent = "Birlikte menüsü"; next.dataset.action = "coop-menu"; }
          else { next.textContent = "↻ Tekrar dene"; next.dataset.action = "coop-retry"; }
        } else if (g.kind === "custom") {
          sub = "Özel bölüm · " + (customStage ? customStage.name : "");
          next.textContent = "Editöre dön"; next.dataset.action = "editor";
        } else if (g.kind === "daily") {
          var dkey = g.dateKey + "|" + g.mode;
          var prev = store.daily[dkey];
          if (success && (!prev || stars > prev.stars || (stars === prev.stars && g.seconds < prev.time))) {
            isRecord = Boolean(prev);
            store.daily[dkey] = { stars: stars, time: g.seconds };
            saveStore();
          }
          sub = "Günlük Labirent · " + fmtDateKey(g.dateKey) + " · " + stage.name;
          noteText = "";
          next.textContent = success ? "Ana menü" : "↻ Tekrar dene";
          next.dataset.action = success ? "title" : "daily";
        } else {
          if (success) {
            var bestRoom = Number(store.endlessBest[g.mode]) || 0;
            if (endless.room > bestRoom) { store.endlessBest[g.mode] = endless.room; isRecord = bestRoom > 0; saveStore(); }
            sub = "Sonsuz Tapınak · Oda " + endless.room + " geçildi · " + "❤".repeat(endless.lives);
            next.textContent = "Sonraki oda →";
            next.dataset.action = "endless-next";
          } else {
            endless.lives -= 1;
            if (endless.lives > 0) {
              sub = "Bir can gitti · Kalan: " + "❤".repeat(endless.lives) + " · Oda " + endless.room;
              next.textContent = "↻ Odayı tekrar dene";
              next.dataset.action = "endless-retry";
            } else {
              sub = "Oyun bitti · " + (endless.room - 1) + " oda geçtin · Rekor: " + (Number(store.endlessBest[g.mode]) || 0);
              next.textContent = "Yeniden başla";
              next.dataset.action = "endless-new";
            }
          }
        }
        $("resultTitle").textContent = success ? (g.duo ? "Buluştunuz! 🎉" : (nameDat(g.goalPartner || "gunes") + " ulaştın! 🎉")) : (g.kind === "endless" && endless.lives <= 0 ? "Oyun bitti" : (reason === "time" ? "Süre doldu" : "Hamle hakkı bitti"));
        $("resultSub").textContent = sub;
        Array.prototype.forEach.call($("resultStars").children, function (star, i) { star.className = i < stars ? "on" : ""; });
        $("resultStars").hidden = !success;
        $("resTime").textContent = formatTime(g.seconds);
        $("resMoves").textContent = g.moves + "/" + g.moveLimit;
        $("resGems").textContent = success ? "+" + earned + " 💎" : ((g.gemBag || 0) ? "−" + g.gemBag + " 💎" : "0 💎");
        if (success && earned) window.setTimeout(function () { playCoins(earned); }, 500);
        $("resBurns").textContent = String(g.burns);
        $("resultRecord").hidden = !(success && isRecord);
        var note = $("resultNote");
        note.hidden = !noteText;
        note.textContent = noteText;
        next.hidden = false;
        next.disabled = next.dataset.action === "coop-wait";
        var resAyg = $("resAygit");
        if (resAyg) {
          var showRA = Boolean(success && g.kind !== "daily" && g.kind !== "endless" && g.kind !== "custom" && g.level % 5 === 0 && typeof aygitAc === "function" && !(g.online && g.online.role === "guest"));
          resAyg.hidden = !showRA;
          if (showRA) {
            var rWn = Math.max(1, Math.min(20, Math.ceil(g.level / 10))), rOk = typeof aygitCozulduMu === "function" && aygitCozulduMu(rWn);
            resAyg.textContent = rOk ? "Mühür Kutusu (Açık)" : "Mühür Kutusu (+3 💎)";
            resAyg.dataset.wn = String(rWn);
          }
        }
        $("resRetry").hidden = !success || (g.kind !== "campaign" && g.kind !== "custom" && !(g.kind === "coop" && !(g.online && g.online.role === "guest")));
        $("resLevels").textContent = g.kind === "campaign" ? "Bölümler" : (g.kind === "coop" ? "Bölümler" : "Menü");
        if (success) { playVictory(); haptic([18, 40, 24]); } else { playFail(); haptic(60); }
        announceMaze(success ? "Tamamlandı. " + stars + " yıldız." : (reason === "time" ? "Süre doldu." : "Hamle hakkı bitti."));
        window.setTimeout(function () {
          if (mazeGame !== g) return;
          openOverlay("ovResult");
        }, success ? 150 : 650);
      }

      function finishRace(g) {
        g.complete = true;
        stopMazeActivity();
        var sc = g.race.scores, a = sc[0] || 0, b = sc[1] || 0;
        var win = a === b ? -1 : (a > b ? 0 : 1);
        store.stats.races = (store.stats.races || 0) + 1;
        saveStore();
        $("resultTitle").textContent = win < 0 ? "Berabere! 🤝" : NM(win === 0 ? "bulut" : "gunes") + " kazandı! 🏆";
        $("resultSub").textContent = "Kalp Avı · " + NM("bulut") + " " + a + " ❤ · " + NM("gunes") + " " + b + " ❤";
        $("resultStars").hidden = true;
        $("resMissions").replaceChildren();
        $("resTime").textContent = formatTime(g.seconds);
        $("resMoves").textContent = String(g.moves);
        $("resGems").textContent = "0 💎";
        $("resBurns").textContent = String(g.burns);
        $("resultRecord").hidden = true;
        $("resultNote").hidden = false;
        $("resultNote").textContent = win < 0 ? "Kalpler eşit bölündü! ⚖️" : "Kaybeden kazanana bir dondurma borçlu 🍦";
        var next = $("resNext");
        var guest = g.online && g.online.role === "guest";
        next.hidden = false;
        next.textContent = guest ? "Arkadaşın yeni yarışı açıyor…" : "Rövanş";
        next.dataset.action = guest ? "coop-wait" : "race-again";
        next.disabled = guest;
        $("resRetry").hidden = true;
        $("resLevels").textContent = "Bölümler";
        playVictory(); haptic([18, 40, 24]);
        announceMaze($("resultTitle").textContent);
        window.setTimeout(function () { if (mazeGame === g) openOverlay("ovResult"); }, 400);
      }

      function openPause() {
        var g = mazeGame;
        if (!g || g.complete || g.transitioning || screenGame.hidden || anyOverlayOpen()) return;
        if (g.online) {
          $("pauseSub").textContent = "Oyun ikiniz için de durdu · " + (g.race ? "Kalp Avı" : "Bölüm " + g.level);
          renderMissions($("pauseMissions"), g);
          openOverlay("ovPause");
          if (typeof onlineSetPause === "function") onlineSetPause(true);
          return;
        }
        pauseMazeGame();
        if (g.race) $("pauseSub").textContent = "Kalp Avı · " + NM("bulut") + " " + (g.race.scores[0] || 0) + " – " + (g.race.scores[1] || 0) + " " + NM("gunes") + " · Kalan süre " + formatTime(g.timeLimit - g.seconds);
        else if (g.adv) $("pauseSub").textContent = "Bölüm " + g.level + " · " + getMazeStage(g.level).name + " · Süre " + formatTime(g.seconds) + (g.adv.target ? " · ★≤" + formatTime(g.adv.target) : "");
        else $("pauseSub").textContent = "Bölüm " + g.level + " · " + getMazeStage(g.level).name + " · Kalan süre " + formatTime(g.timeLimit - g.seconds);
        renderMissions($("pauseMissions"), g);
        openOverlay("ovPause");
      }
      // ---------- Görevler (3 yıldız) ----------
      function renderMissions(box, g, success) {
        if (!box || !g) return;
        if (g.race) { box.replaceChildren(); return; }
        var done = g.complete || success !== undefined;
        var items = [
          { ok: Boolean(success) || g.heartCollected, t: g.duo ? "Kalpte buluşun" : (g.goalPartner ? nameDat(g.goalPartner) + " ulaş" : "Kalbe ulaş") },
          { ok: g.shards >= g.totalShards, t: "Tüm elmaslar (" + g.shards + "/" + g.totalShards + ")" },
          { ok: g.moves <= (g.par || g.moveLimit) && (done ? Boolean(success) : true), t: "≤ " + (g.par || g.moveLimit) + " hamle (" + g.moves + ")" }
        ];
        box.replaceChildren();
        items.forEach(function (it, i) {
          var li = document.createElement("li");
          var pending = !done && !it.ok && i === 0;
          li.className = it.ok ? "is-ok" : (done ? "is-miss" : "is-open");
          li.textContent = (it.ok ? "★ " : (done ? "✕ " : "☆ ")) + it.t;
          if (pending) li.className = "is-open";
          box.appendChild(li);
        });
      }

      // ---------- Devam et (elmasla ek hamle / süre) ----------
      var continueState = null;
      var CONTINUE_PRICE = 8;
      function continueCost(g) { return CONTINUE_PRICE * ((g.continues || 0) + 1); }
      function offerContinue(g, reason) {
        pauseMazeGame();
        continueState = { g: g, reason: reason };
        var cost = continueCost(g);
        var wallet = store.gems + (g.gemBag || 0);
        $("contTitle").textContent = reason === "time" ? "⏳ Süre doldu!" : "👣 Hamle hakkın bitti!";
        $("contSub").textContent = "Çok yaklaştın! Elmaslarınla devam edebilirsin.";
        $("contWallet").textContent = "Cüzdan: 💎 " + store.gems + ((g.gemBag || 0) ? " · Çanta: 💎 " + g.gemBag : "");
        $("contBuy").textContent = "💎 " + cost + " · " + (reason === "time" ? "+25 saniye" : "+15 hamle");
        $("contBuy").disabled = wallet < cost;
        $("contNote").hidden = wallet >= cost;
        playFail();
        haptic(40);
        openOverlay("ovContinue");
      }
      $("contBuy").addEventListener("click", function () {
        if (!continueState) return;
        var g = continueState.g, cost = continueCost(g);
        if (mazeGame !== g || store.gems + (g.gemBag || 0) < cost) return;
        var fromWallet = Math.min(store.gems, cost);
        store.gems -= fromWallet;
        g.gemBag = (g.gemBag || 0) - (cost - fromWallet);
        g.continues = (g.continues || 0) + 1;
        if (continueState.reason === "time") g.timeLimit = g.seconds + 25;
        else g.moveLimit = g.moves + 15;
        saveStore();
        continueState = null;
        closeOverlay("ovContinue");
        playCoins(4);
        g.paused = false;
        updateMazeHud();
        mazeGrid.focus({ preventScroll: true });
      });
      $("contGiveUp").addEventListener("click", function () {
        if (!continueState) return;
        var st = continueState;
        continueState = null;
        closeOverlay("ovContinue");
        st.g.noContinue = true;
        st.g.paused = false;
        finishMazeLevel(false, st.reason);
      });
      function resumeGame() {
        closeOverlay("ovPause");
        if (mazeGame && mazeGame.online && online.sharedPause && typeof onlineSetPause === "function") { onlineSetPause(false); mazeGrid.focus({ preventScroll: true }); return; }
        if (mazeGame && !mazeGame.complete && !mazeGame.transitioning) {
          mazeGame.paused = false;
          mazeGrid.focus({ preventScroll: true });
        }
      }

      // ---------- Nasıl oynanır ----------
      var HOW_ITEMS = [
        { icon: '<svg viewBox="0 0 52 72"><use href="#pixel-avatar-gunes"></use></svg>', t: "Arkadaşın", d: "Hedefin. Tek kişilik bölümlerde arkadaşın seni bekler; ona ulaşınca birlikte sevinirsiniz 🎉. İkili bölümlerde ikiniz kalpte buluşursunuz." },
        { icon: "shard", t: "Elmas", d: "Her biri +3 saniye ve 1 💎 kazandırır. Hepsini toplarsan yıldız. Bölümü bitirince çantadaki elmaslar cüzdanına geçer; elmasla ipucu ve ek hamle/süre alırsın." },
        { icon: "key", t: "Anahtar", d: "Kilitli kapıyı açar. Her kapı bir anahtar ister." },
        { icon: "gate", t: "Kilitli kapı", d: "Anahtarın yoksa geçemezsin." },
        { icon: '<svg viewBox="0 0 32 32"><rect x="3" y="5" width="26" height="22" rx="8" fill="#2a86c8" stroke="#8fe6ff" stroke-width="2"/><ellipse cx="11" cy="11" rx="4" ry="2" fill="#e8fbff"/></svg>', t: "Su", d: "Basınca ıslanırsın. Islaklık her adımda azalır." },
        { icon: "fire", t: "Ateş", d: "Kuruyken yakar ve geçit vermez. Islakken söndürürsün." },
        { icon: "vent", t: "Alev fıskiyesi", d: "Parlayınca alev püskürtür. Sönük anı bekle." },
        { icon: '<svg viewBox="0 0 32 32"><defs><radialGradient id="hw"><stop offset=".15" stop-color="#fff6c0"/><stop offset=".45" stop-color="#ffb238"/><stop offset=".8" stop-color="#ff5a2a"/><stop offset="1" stop-color="#ff5a2a" stop-opacity="0"/></radialGradient></defs><ellipse cx="16" cy="17" rx="12" ry="13" fill="url(#hw)"/><circle cx="12.5" cy="18" r="1.6" fill="#3a1308"/><circle cx="19.5" cy="18" r="1.6" fill="#3a1308"/></svg>', t: "Ateş ruhu", d: "Yan yollarda gezer. Değersen yanarsın; ıslaksan söner." },
        { icon: '<svg viewBox="0 0 32 32"><rect x="3" y="3" width="26" height="26" rx="5" fill="#9fd6f2" stroke="#e8f8ff" stroke-width="2"/><path d="M8 22 22 8M14 26l12-12" stroke="#fff" stroke-width="2.4" opacity=".8"/></svg>', t: "Buz", d: "Üstünde kayarsın; bir şeye çarpana kadar durmazsın." },
        { icon: '<svg viewBox="0 0 32 32"><circle cx="16" cy="16" r="13" fill="#7a3cff"/><path d="M16 5a11 11 0 0 1 0 22 7 7 0 0 1 0-14 3 3 0 0 1 0 6" fill="none" stroke="#f0d0ff" stroke-width="2.4"/></svg>', t: "Portal", d: "Çıkmaz sonundaki girdap seni yolun ilerisindeki halkaya fırlatır (tek yön)." },
        { icon: "plate", t: "Kum saati plakası", d: "Basınca kristal kapılar birkaç saniye açılır. Tekrar basabilirsin." },
        { icon: "tgate", t: "Kristal kapı", d: "Sadece plakaya bastıktan sonra kısa süre açıktır. Yetiş!" },
        { icon: "crystal", t: "Işık kristali", d: "Fenerini büyütür ve gölgeleri bir süre dondurur." },
        { icon: '<svg viewBox="0 0 32 32"><path d="M16 3c7 0 11 5 11 12v13l-3.5-2.5L20 28l-4-2.5-4 2.5-3.5-2.5L5 28V15C5 8 9 3 16 3Z" fill="#2a1748" stroke="#9a5bff" stroke-width="1.6"/><circle cx="12" cy="14" r="2" fill="#ff4a6a"/><circle cx="20" cy="14" r="2" fill="#ff4a6a"/></svg>', t: "Gölge avcısı", d: "Yaklaşınca uyanır ve seni kovalar. Yakalarsa yanarsın; ışık onu dondurur." },
        { icon: "guitar", t: "Elektro gitar", d: "Her bölümde bir tane saklı. Bulunca her seferinde farklı bir solo çalar!" },
        { icon: "dye", t: "Nota spreyi", d: "Nadir hazine. Sıkınca renkli boya ve o dünyanın ana temasından bir melodi çıkar." },
        { icon: CAT_SVG.findik + "", t: "Boncuk ve Minnoş", d: "Kayıp kediler! Boncuk kahverengi tekir, Minnoş gri tekir. Bulunca miyavlar ve peşinden gelirler." },
        { icon: DOG_SVG, t: "Köpek " + DOG_NAME, d: "Kayıp köpek! Bulunca havlar ve kuyruğunu sallayarak peşinden gelir." },
        { icon: KITTEN_SVG[0], t: "Yavru kediler", d: "Labirentte minnak minnak gezerler, zararsızdır. Yanlarına gidip sev, miyavlarlar 😺" },
        { icon: "hplate", t: "Pembe plaka", d: "İkili bölümler: üstünde biri durdukça kendi pembe kapısı açık kalır. Birden çok kapı varsa plaka ve kapıdaki numara eşleşir (1 → 1)." },
        { icon: "hgate", t: "Pembe kapı", d: "Biri plakada beklerken diğeri geçer; sonra öbür taraftaki plakada kapıyı tutar." },
        { icon: "iceblock", t: "Buz bloğu", d: "İkili bölümler: yalnızca Güneş (ateş) eritebilir." },
        { icon: "bucket", t: "Su kovası", d: "İkili bölümler: Bulut alır, bir alevi söndürür. Güneş üstünden geçer." },
        { icon: '<svg viewBox="0 0 52 72"><use href="#pixel-avatar-gunes"></use></svg>', t: "Güneş (ateş)", d: "Ateş, fıskiye ve ruhlardan etkilenmez; buzu eritir ama suya giremez. Klavyede WASD." },
        { icon: "chest", t: "Sandık", d: "Altın anahtarla açılır. İçinden her zaman elmas ve bir sürpriz çıkar: ipucu, ek hamle, ek süre ya da büyük hazine." },
        { icon: "gkey", t: "Altın anahtar", d: "Sandıkları açar. Kapı anahtarından farklıdır; çantanda 🔑 olarak görünür." },
        { icon: LAVA_SVG, t: "Lav", d: "Bulut lavın üstünden karşıya atlar (karşı taraf açık olmalı). Güneş ateşe dayanıklıdır, lavda yürür." },
        { icon: HEART_GATE_SVG, t: "Kalp kapısı", d: "Arkadaşın kilitli kapının ardında! Kalp anahtarı labirentin derinlerinde, engellerin ötesinde." },
        { icon: mazeObjSvg("cage", { name: "findik" }), t: "Kafes", d: "Boncuk ya da Minnoş kafeste! Altın anahtarla kafesi aç, onu kurtar; seni takip eder." },
        { icon: "boots", t: "Hız ayakkabısı", d: "+10 hamle hakkı verir. Uzak çıkmazlara elmas avına çıkmadan önce iyi düşün!" },
        { icon: '<svg viewBox="0 0 52 72"><use href="#pixel-avatar-bulut"></use></svg>', t: "Bulut (su)", d: "Suya basıp ıslanır, ıslakken alevi söndürür. Klavyede ok tuşları. İkisi de kalpte buluşmalı!" }
        ,{ icon: leverSvg("green", false), t: "Şalter ve renkli kapı", d: "Şalteri bir kez çek, aynı renkteki (yeşil/mor) kapılar kalıcı olarak açılır. Hangi şalter hangi kapı? Renge bak!" },
        { icon: POISON_SVG, t: "Zehirli bataklık", d: "İki karakteri de zehirler: süre ve hamle kaybettirir. Boş yan kollarda pusuda bekler." },
        { icon: beltSvg("r"), t: "İtici bant", d: "Ok yönünde girersen seni bedava taşır. Ters yönde yürüyebilirsin ama her adım +1 hamle." },
        { icon: BUG_SVG, t: "Uğur böceği", d: "Yolda devriye gezer. Isırırsa 2 hamle götürür ve geri döner; ikinizi de ısırır!" },
        { icon: colorKeySvg("red"), t: "Renkli anahtarlar", d: "Kırmızı anahtar kırmızı kapıyı, mavi anahtar mavi kapıyı açar. Önce hangisini alacağını planla." },
        { icon: BOX_SVG, t: "Kutu", d: "Üstüne yürüyünce taşırsın. Bir plakaya götürünce oraya bırakırsın; plaka kalıcı basılı kalır, kapı açık durur." },
        { icon: colorKeySvg("blue"), t: "Anahtar pası (ikili)", d: "İkili bölümlerde anahtarı alan taşır; kapıyı yalnız o açar. Anahtar lazımsa taşıyan arkadaşının karesine yürü; anahtarlar sana geçer (⇄🗝 rozeti kimde olduğunu gösterir)." },
        { icon: mazeObjSvg("rheart", {}), t: "🏁 Kalp Avı", d: "60 saniyelik yarış: Birlikte Oyna ekranından başlat. En çok kalbi toplayan, ya da 12 kalbe ilk ulaşan kazanır." },
        { icon: mazeObjSvg("crumble", {}), t: "Çatlak zemin", d: "Üstünden geçip ilerlersen arkanda çöker; geri dönemezsin. Koridorun sonundaki portal seni yola geri atar." },
        { icon: mazeObjSvg("kchest", { c: "red" }), t: "Anahtar sandığı", d: "Kapının anahtarı bu kilitli sandığın içinde! Rengi hangi kapıyı açtığını gösterir. Gümüş anahtarla açılır." },
        { icon: mazeObjSvg("ckey", {}), t: "Gümüş anahtar", d: "Anahtar sandığını açar. Genelde çatlak zeminli bir koridorun dibinde, portalın hemen önündedir." },
        { icon: mazeObjSvg("emitter", { d: [1, 0] }), t: "Işık kaynağı", d: "Tek yöne parlak bir ışın gönderir. Işın duvarda ve kapalı kapılarda durur." },
        { icon: mazeObjSvg("mirror", { m: "/" }), t: "Ayna", d: "Üstüne basınca 90° döner (/ ↔ \\). Işını doğru yöne çevir." },
        { icon: mazeObjSvg("detector", {}), t: "Işık dedektörü", d: "Işın buraya ulaşınca parlar ve ışık kapısını kalıcı olarak açar." },
        { icon: mazeObjSvg("lgate", {}), t: "Işık kapısı", d: "Işın dedektöre ulaşana kadar kapalıdır. İpucu düğmesi yanlış duran aynayı gösterir." },
        { icon: "<span style=\"font-size:22px\">✨</span>", t: "Dünya yeteneği (E)", d: "2. dünyadan itibaren her bölümde 2 hak (kolayda 3). İkimiz, Rock, Kule: 4 kareye kadar tek hamlede atıl. Buz, Kaos, Kalp: her şeyi 6 sn dondur. Mağara, Şehir, Orman: çevreni kalıcı aydınlat." }
      ];
      var SEEN_KEYS = { key: 2, gate: 3, water: 4, fire: 5, vent: 6, wisp: 7, ice: 8, portal: 9, plate: 10, tgate: 11, crystal: 12, shadow: 13, guitar: 14, dye: 15, cat: 16, dog: 17, kitten: 18, hplate: 19, hgate: 20, iceblock: 21, bucket: 22, chest: 24, gkey: 25, lava: 26, cage: 28, boots: 29, lever: 31, ldoor: 31, poison: 32, belt: 33, bug: 34, box: 36, crumble: 39, hole: 39, kchest: 40, ckey: 41, emitter: 42, mirror: 43, detector: 44, lgate: 45, ability: 46 };
      var toastQueue = [];
      var toastTimer = null;
      function showNextToast() {
        var toast = $("mazeToast");
        if (toastTimer || !toastQueue.length) return;
        var item = toastQueue.shift().item;
        toast.querySelector(".how-icon").innerHTML = howIconSvg(item.icon);
        toast.querySelector("b").textContent = "Yeni: " + TX(item.t);
        toast.querySelector("small").textContent = TX(item.d);
        toast.hidden = false;
        toast.classList.remove("is-leaving");
        toastTimer = window.setTimeout(function () {
          toast.classList.add("is-leaving");
          window.setTimeout(function () { toast.hidden = true; toastTimer = null; showNextToast(); }, 300);
        }, 4200);
      }
      function resetToasts() {
        toastQueue.forEach(function (entry) { delete store.seen[entry.type]; });
        toastQueue = [];
        if (toastTimer) window.clearTimeout(toastTimer);
        toastTimer = null;
        $("mazeToast").hidden = true;
        saveStore();
      }
      function onMazeObjectSeen(type) {
        if (!(type in SEEN_KEYS) || store.seen[type]) return;
        store.seen[type] = true;
        saveStore();
        toastQueue.push({ type: type, item: HOW_ITEMS[SEEN_KEYS[type]] });
        showNextToast();
      }
      // Simge: hazır SVG metni ya da nesne türü adı ("water", "detector"…)
      function howIconSvg(icon) {
        icon = String(icon || "");
        if (icon.charAt(0) === "<") return icon;
        var svg = MAZE_OBJ_SVG[icon] || (typeof mazeObjSvg === "function" ? mazeObjSvg(icon) : "") || "";
        if (!svg && icon === "water") svg = '<svg viewBox="0 0 32 32"><rect x="3" y="3" width="26" height="26" rx="6" fill="#1d6fd6"/><path d="M6 13c3-3 6 3 10 0s7 3 10 0M6 20c3-3 6 3 10 0s7 3 10 0" stroke="#bfe6ff" stroke-width="2.2" fill="none" stroke-linecap="round"/></svg>';
        return svg;
      }
      function renderHow() {
        var list = $("howList");
        list.replaceChildren();
        HOW_ITEMS.forEach(function (item) {
          var li = document.createElement("li");
          var svg = howIconSvg(item.icon);
          li.innerHTML = '<span class="how-icon" aria-hidden="true">' + svg + '</span><span><b></b><small></small></span>';
          li.querySelector("b").textContent = TX(item.t);
          li.querySelector("small").textContent = TX(item.d);
          list.appendChild(li);
        });
        var tip = document.createElement("li");
        tip.className = "how-tip";
        tip.innerHTML = '<span class="how-icon" aria-hidden="true" style="display:grid;place-items:center;font-size:22px">★</span><span><b>Yıldızlar</b><small>1: kalbe ulaş · 2: tüm elmaslar · 3: hamle hedefini aşma (Macera\'da süre hedefi).</small></span>';
        list.appendChild(tip);
      }

      // ---------- İkili mod yardımcıları ----------
      function moveActive(dx, dy) {
        if (!mazeGame) return;
        if (!$("edgeCoach").hidden) { $("edgeCoach").hidden = true; if (store.edgeTip === 0) { store.edgeTip = 1; saveStore(); } }
        edgeLearned();
        if (mazeGame.online) { onlineLocalMove(dx, dy); return; }
        heroUse(mazeGame.duo ? (mazeGame.activeHero || 0) : 0);
        moveMazePlayer(dx, dy);
      }
      function syncSwapButton() {
        var btn = $("btnSwap");
        var g = mazeGame;
        var ab2 = $("btnGameAygit");
        if (ab2) {
          var lvNow = Number((g && ((g.adv && g.adv.level) || g.level)) || 0);
          var showAyg = Boolean(g && !g.race && g.kind !== "mini" && g.kind !== "daily" && g.kind !== "endless" && g.kind !== "custom" && lvNow > 0 && lvNow % 5 === 0 && typeof aygitAc === "function");
          ab2.hidden = !showAyg;
          if (showAyg) {
            var wnA = Math.max(1, Math.min(20, Math.ceil(lvNow / 10)));
            ab2.classList.toggle("is-done", typeof aygitCozulduMu === "function" && aygitCozulduMu(wnA));
            ab2.dataset.wn = String(wnA);
          }
        }
        btn.hidden = !(g && g.duo) || Boolean(g && g.online);
        if (!g || !g.duo || g.online) return;
        var type = g.heroes[g.activeHero || 0].type;
        btn.querySelector("use").setAttribute("href", "#pixel-avatar-" + type);
        btn.classList.toggle("is-gunes", type === "gunes");
        btn.classList.toggle("is-bulut", type === "bulut");
        btn.setAttribute("aria-label", "Karakter değiştir. Şu an: " + NM(type));
      }
      function swapHero() {
        var g = mazeGame;
        if (!g || !g.duo || g.complete || g.online) return;
        g.activeHero = g.activeHero === 1 ? 0 : 1;
        heroUse(g.activeHero);
        syncSwapButton();
        renderMazeGrid();
        updateMazeHud();
        sound(g.activeHero === 1 ? 330 : 660, .07, "triangle");
        announceMaze(NM(g.activeHero === 1 ? "gunes" : "bulut") + " seçildi.");
      }
      function onHeroWaiting() {
        var g = mazeGame;
        if (!g || !g.duo) return;
        var other = g.ctx === 0 ? 1 : 0;
        g.activeHero = other;
        syncSwapButton();
      }
      function onMazeHug() {
        playHug();
        haptic([15, 60, 15]);
      }
      // Bulut gitarı eline alıp çalar, notalar uçuşur
      function heroPlaysGuitar() {
        var g = mazeGame;
        if (!g || !g.board || !g.board.actor) return;
        var actor = g.board.actor;
        Array.prototype.forEach.call(actor.querySelectorAll(".maze-hero-guitar"), function (o) { o.parentNode.removeChild(o); });
        var gt = document.createElement("span");
        gt.className = "maze-hero-guitar";
        gt.innerHTML = MAZE_OBJ_SVG.guitar;
        actor.appendChild(gt);
        var px = g.player.x, py = g.player.y;
        ["♪", "♫", "🎸", "♪"].forEach(function (n, i) { window.setTimeout(function () { if (mazeGame === g) showMazeFloatText(n, px, py, i % 2 ? "gold" : "burn"); }, 300 + i * 600); });
        window.setTimeout(function () { if (gt.parentNode) gt.parentNode.removeChild(gt); }, 3200);
      }
      function onMazeCollect(type) {
        if (type === "chest") { playChest(); haptic([20, 30, 20, 30, 60]); syncHintButton(); return; }
        if (type === "gkey") { tone(1046.5, .12, "triangle", .1); tone(1567.98, .2, "triangle", .08, .09); haptic(20); return; }
        if (type === "ability") { [660, 990, 1320].forEach(function (f, i) { tone(f, .09, "triangle", .07, i * .05); }); haptic([15, 20, 15]); return; }
        if (type === "mirror") { tone(880, .05, "sine", .06); haptic(8); return; }
        if (type === "lightdoor") { [988, 1318.5, 1760].forEach(function (f, i) { tone(f, .14, "triangle", .07, i * .08); }); haptic([20, 30, 40]); return; }
        if (type === "crumble") { tone(180, .09, "sawtooth", .05); tone(150, .12, "triangle", .05, .08); haptic(15); return; }
        if (type === "lever") { tone(330, .1, "square", .06); tone(660, .16, "triangle", .07, .1); haptic(25); return; }
        if (type === "chestlocked") { tone(140, .14, "square", .06); haptic(30); return; }
        if (type === "rheart") { tone(880, .07, "triangle", .08); tone(1318.5, .12, "triangle", .07, .06); haptic(12); return; }
        if (type === "box") { tone(196, .1, "square", .05); haptic(20); return; }
        if (type === "boots") { [660, 880, 1175].forEach(function (f, i) { tone(f, .1, "triangle", .08, i * .06); }); haptic(15); return; }
        if (type === "guitar") {
          heroPlaysGuitar();
          store.collect.guitar += 1;
          saveStore();
          playGuitarSolo(store.collect.guitar);
          haptic([20, 30, 20, 30, 40]);
        } else if (type === "dye") {
          store.collect.dye += 1;
          saveStore();
          playSprayMelody();
          haptic([30, 40, 30]);
        } else if (type === "cat") {
          playMeow();
          window.setTimeout(function () { playMeow(1.08, .8); }, 700);
          haptic([15, 40, 15]);
        } else if (type === "dog") {
          playBark();
          haptic([25, 30, 25]);
        }
      }
      function formatPlayTime(sec) {
        var hh = Math.floor(sec / 3600), mm = Math.floor((sec % 3600) / 60);
        return hh ? hh + " sa " + mm + " dk" : mm + " dk";
      }
      function renderCollection() {
        $("colStats").textContent = store.stats.steps.toLocaleString("tr-TR") + " adım · " + formatPlayTime(store.stats.seconds) + " · " + store.stats.wins + " bölüm · " + store.stats.pets + " sevgi";
        $("colGuitar").textContent = String(store.collect.guitar);
        $("colDye").textContent = String(store.collect.dye);
        $("colFindik").textContent = String(store.collect.findik || 0);
        $("colPamuk").textContent = String(store.collect.pamuk || 0);
        $("colIcoGuitar").innerHTML = MAZE_OBJ_SVG.guitar;
        $("colIcoDye").innerHTML = MAZE_OBJ_SVG.dye;
        $("colIcoFindik").innerHTML = CAT_SVG.findik;
        $("colIcoPamuk").innerHTML = CAT_SVG.pamuk;
        $("colDog").textContent = String(store.collect.dog || 0);
        $("colIcoDog").innerHTML = DOG_SVG;
        var list = $("soloList");
        list.replaceChildren();
        if (!store.collect.guitar) {
          var empty = document.createElement("p");
          empty.textContent = "Henüz elektro gitar bulmadın. Her bölümde bir tane saklı!";
          list.appendChild(empty);
        } else {
          for (var i = 1; i <= store.collect.guitar; i += 1) {
            (function (n) {
              var b = document.createElement("button");
              b.type = "button";
              b.textContent = "🎸 #" + n;
              b.setAttribute("aria-label", "Solo " + n + " çal");
              b.addEventListener("click", function () { getAudio(); playGuitarSolo(n); });
              list.appendChild(b);
            })(i);
          }
        }
        var aygList = $("aygitList");
        if (aygList) {
          aygList.replaceChildren();
          var aygCoz = typeof aygitSayi === "function" ? aygitSayi() : 0;
          var curioC = store.curios ? Object.keys(store.curios).length : 0;
          if ($("aygitSayac")) $("aygitSayac").textContent = aygCoz + "/20";
          if ($("curioSayac")) $("curioSayac").textContent = "✦ " + curioC + " sır";
          for (var wi = 1; wi <= 20; wi += 1) {
            (function (wNo) {
              var ab = document.createElement("button"); ab.type = "button";
              var okW = typeof aygitCozulduMu === "function" && aygitCozulduMu(wNo);
              if (okW) ab.className = "is-ok";
              ab.textContent = wNo + ". Dünya" + (okW ? " · Açık" : "");
              ab.setAttribute("aria-label", wNo + ". Dünya Mühür Kutusu");
              ab.addEventListener("click", function () { if (typeof aygitAc === "function") aygitAc(wNo); });
              aygList.appendChild(ab);
            })(wi);
          }
        }
      }

      // ---------- Kontroller ----------
      function canMove() { return Boolean(mazeGame && !mazeGame.complete && !mazeGame.paused && !screenGame.hidden && !anyOverlayOpen()); }
      document.addEventListener("keydown", function (event) {
        var key = event.key.toLowerCase();
        if (!$("ovPause").hidden && (key === "escape" || key === "p")) { event.preventDefault(); resumeGame(); return; }
        if (!$("ovSettings").hidden && key === "escape") { event.preventDefault(); $("settingsClose").click(); return; }
        if (!$("ovHow").hidden && key === "escape") { event.preventDefault(); $("howClose").click(); return; }
        if (key === "escape") {
          var escMap = [["ovPlayers", "pickClose"], ["ovCollection", "colClose"], ["ovBoard", "boardClose"], ["ovMini", "miniClose"], ["ovLook", "lkClose"], ["ovSkin", "skinCancel"]];
          for (var ei = 0; ei < escMap.length; ei += 1) {
            if ($(escMap[ei][0]) && !$(escMap[ei][0]).hidden) { event.preventDefault(); $(escMap[ei][1]).click(); return; }
          }
        }
        if (!$("ovResult").hidden && key === "enter" && document.activeElement && document.activeElement.tagName !== "BUTTON") { event.preventDefault(); $("resNext").click(); return; }
        if (screenGame.hidden || anyOverlayOpen()) return;
        if (key === "escape" || key === "p") { event.preventDefault(); openPause(); return; }
        if (key === "r" && mazeGame) { event.preventDefault(); if (!(mazeGame.online && mazeGame.online.role === "guest")) restartCurrent(); return; }
        if (key === "e" && mazeGame && !mazeGame.race && mazeGame.kind !== "mini") { event.preventDefault(); triggerAbility(); return; }
        if (key === "h" && mazeGame && !mazeGame.race && mazeGame.kind !== "mini") { event.preventDefault(); if (mazeGame.online) { $("btnHint").click(); return; } if (!mazeGame.started) { mazeGame.started = true; dismissMazeBanner(); } useMazeHint(); return; }
        if ((key === " " || key === "q" || key === "tab" || key === "e") && mazeGame && mazeGame.duo && !mazeGame.online) { event.preventDefault(); swapHero(); return; }
        var arrows = { arrowup: [0, -1], arrowright: [1, 0], arrowdown: [0, 1], arrowleft: [-1, 0] };
        var wasd = { w: [0, -1], d: [1, 0], s: [0, 1], a: [-1, 0] };
        var vec = arrows[key] || wasd[key];
        if (!vec || !canMove()) return;
        event.preventDefault();
        if (mazeGame.online) { onlineLocalMove(vec[0], vec[1]); return; }
        if (mazeGame.duo) {
          var heroIndex = arrows[key] ? 0 : 1;
          heroUse(heroIndex);
          mazeGame.activeHero = heroIndex;
          syncSwapButton();
        } else heroUse(0);
        moveMazePlayer(vec[0], vec[1]);
      });
      (function setupTouch() {
        var directions = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] };
        var holdTimer = null, repeatTimer = null, activeButton = null;
        function stopHold() {
          if (holdTimer) window.clearTimeout(holdTimer);
          if (repeatTimer) window.clearInterval(repeatTimer);
          holdTimer = null; repeatTimer = null;
          if (activeButton) activeButton.classList.remove("is-pressed");
          activeButton = null;
        }
        Array.prototype.forEach.call(document.querySelectorAll(".maze-dpad-btn"), function (button) {
          var vector = directions[button.getAttribute("data-maze-dir")];
          button.addEventListener("pointerdown", function (event) {
            event.preventDefault();
            stopHold();
            if (!canMove()) return;
            getAudio();
            activeButton = button;
            button.classList.add("is-pressed");
            try { button.setPointerCapture(event.pointerId); } catch (error) {}
            moveActive(vector[0], vector[1]);
            holdTimer = window.setTimeout(function () {
              repeatTimer = window.setInterval(function () { if (!canMove()) { stopHold(); return; } moveActive(vector[0], vector[1]); }, 125);
            }, 270);
          });
          ["pointerup", "pointercancel", "lostpointercapture"].forEach(function (type) { button.addEventListener(type, stopHold); });
          button.addEventListener("click", function (event) { if (event.detail === 0 && canMove()) moveActive(vector[0], vector[1]); });
          button.addEventListener("contextmenu", function (event) { event.preventDefault(); });
        });
        window.addEventListener("blur", stopHold);
        // ---- Tahtaya dokunma: dokun = o yöne 1 adım, basılı tut = parmağa doğru yürü, kaydır = sürükleyerek yürü ----
        var swipe = null;
        function myHeroPos() {
          var g = mazeGame;
          if (!g) return null;
          var idx = g.online ? g.online.myIdx : (g.duo ? (g.activeHero || 0) : 0);
          return heroPos(idx);
        }
        function cellFromPoint(cx, cy) {
          var g = mazeGame, r = mazeGrid.getBoundingClientRect();
          var bw = mazeGrid.clientLeft || 0, cs = (r.width - bw * 2) / g.size;
          return { x: Math.floor((cx - r.left - bw) / cs), y: Math.floor((cy - r.top - bw) / cs) };
        }
        function dirToward(cx, cy) {
          var g = mazeGame, p = myHeroPos();
          if (!g || !p) return null;
          var c = cellFromPoint(cx, cy);
          var dx = c.x - p.x, dy = c.y - p.y;
          if (!dx && !dy) return null;
          var open = function (sx, sy) { var row = g.grid[p.y + sy]; return Boolean(row) && row[p.x + sx] === 0; };
          var hx = [dx > 0 ? 1 : -1, 0], vy = [0, dy > 0 ? 1 : -1];
          var first = Math.abs(dx) >= Math.abs(dy) ? (dx ? hx : vy) : (dy ? vy : hx);
          var second = first === hx ? (dy ? vy : null) : (dx ? hx : null);
          // Tercih edilen yön duvarsa ve diğer eksende de istek varsa, duvara çarpmak yerine o yöne git
          if (!open(first[0], first[1]) && second && open(second[0], second[1])) return second;
          // Dokunarak yürürken duvara bilerek çarpılmaz (hamle cezası yok); sadece hafif bir sallanma
          if (!open(first[0], first[1])) { mazeGrid.classList.remove("is-tap-blocked"); void mazeGrid.offsetWidth; mazeGrid.classList.add("is-tap-blocked"); window.setTimeout(function () { mazeGrid.classList.remove("is-tap-blocked"); }, 220); return null; }
          return first;
        }
        var DIR_NAME = { "0,-1": "up", "0,1": "down", "-1,0": "left", "1,0": "right" };
        function flashTab(v) {
          var t = document.querySelector('.maze-edge-tab[data-maze-dir="' + DIR_NAME[v[0] + "," + v[1]] + '"]');
          if (!t) return;
          t.classList.add("is-flash");
          window.setTimeout(function () { t.classList.remove("is-flash"); }, 160);
        }
        function tapRipple(cx, cy) {
          var fr = $("mazeFrame"), r = fr.getBoundingClientRect();
          var el = document.createElement("span");
          el.className = "tap-ripple";
          el.style.left = (cx - r.left) + "px"; el.style.top = (cy - r.top) + "px";
          fr.appendChild(el);
          window.setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 450);
        }
        function stepToward(cx, cy) {
          var v = dirToward(cx, cy);
          if (!v) return false;
          flashTab(v);
          moveActive(v[0], v[1]);
          return true;
        }
        function clearTapTimers() {
          if (swipe) { window.clearTimeout(swipe.holdT); window.clearInterval(swipe.repT); }
        }
        mazeGrid.addEventListener("pointerdown", function (event) {
          if (event.button > 0 || mazeGrid.classList.contains("is-pinging")) return;
          getAudio();
          clearTapTimers();
          swipe = { id: event.pointerId, x: event.clientX, y: event.clientY, sx: event.clientX, sy: event.clientY, lx: event.clientX, ly: event.clientY, moved: false, holding: false, t: Date.now(), touch: event.pointerType !== "mouse" };
          try { mazeGrid.setPointerCapture(event.pointerId); } catch (error) {}
          var me = swipe;
          me.holdT = window.setTimeout(function () {
            if (swipe !== me || me.moved || !canMove()) return;
            me.holding = true;
            stepToward(me.lx, me.ly);
            me.repT = window.setInterval(function () {
              if (swipe !== me || !canMove() || !stepToward(me.lx, me.ly)) { window.clearInterval(me.repT); }
            }, 150);
          }, 260);
        });
        mazeGrid.addEventListener("pointermove", function (event) {
          if (!swipe || event.pointerId !== swipe.id) return;
          swipe.lx = event.clientX; swipe.ly = event.clientY;
          if (swipe.holding || !swipe.touch || !canMove()) return;
          var dx = event.clientX - swipe.x, dy = event.clientY - swipe.y;
          var cell = mazeGrid.getBoundingClientRect().width / Math.max(1, mazeGame.size);
          var step = mazeGame.mini && mazeGame.mini.id === "tron" ? Math.max(14, Math.min(28, cell * .55)) : Math.max(20, Math.min(44, cell * .85));
          if (Math.abs(dx) < step && Math.abs(dy) < step) return;
          swipe.moved = true;
          window.clearTimeout(swipe.holdT);
          var v = Math.abs(dx) > Math.abs(dy) ? [dx > 0 ? 1 : -1, 0] : [0, dy > 0 ? 1 : -1];
          flashTab(v);
          moveActive(v[0], v[1]);
          swipe.x = event.clientX; swipe.y = event.clientY;
        });
        function endSwipe(event) {
          if (!swipe || event.pointerId !== swipe.id) return;
          var me = swipe;
          clearTapTimers();
          swipe = null;
          if (event.type === "pointerup" && !me.moved && !me.holding && canMove()) {
            var far = Math.abs(event.clientX - me.sx) + Math.abs(event.clientY - me.sy);
            if (far < 24) { tapRipple(event.clientX, event.clientY); stepToward(event.clientX, event.clientY); }
          }
        }
        mazeGrid.addEventListener("pointerup", endSwipe);
        mazeGrid.addEventListener("pointercancel", endSwipe);
      }());
      document.addEventListener("visibilitychange", function () {
        if (document.hidden) {
          if (!(mazeGame && mazeGame.online)) openPause();
          if (audioCtx && audioCtx.state === "running") audioCtx.suspend().catch(function () {});
        } else if (audioCtx && audioCtx.state === "suspended") {
          audioCtx.resume().catch(function () {});
        }
        if (document.hidden) saveStore();
      });
      // Android geri tuşu: sayfadan çıkmak yerine oyun içinde bir adım geri gider
      var backGuard = false;
      function armBackGuard() {
        if (backGuard) return;
        try { window.history.pushState({ kl: 1 }, ""); backGuard = true; } catch (error) {}
      }
      window.addEventListener("popstate", function () {
        backGuard = false;
        var handled = true;
        if (!$("ovSkin").hidden) $("skinCancel").click();
        else if (!$("ovPause").hidden) resumeGame();
        else if (!$("ovSettings").hidden) $("settingsClose").click();
        else if (!$("ovHow").hidden) $("howClose").click();
        else if (!$("ovCollection").hidden) closeOverlay("ovCollection");
        else if (!$("ovPlayers").hidden) closeOverlay("ovPlayers");
        else if (!$("ovResult").hidden) goTitle();
        else if (!screenGame.hidden) openPause();
        else if (!screenLevels.hidden || !$("screenCoop").hidden) goTitle();
        else handled = false;
        if (handled) armBackGuard();
      });
      document.addEventListener("pointerdown", armBackGuard, { once: false, passive: true });
      function fitBoard() {
        var area = document.querySelector(".maze-board-area");
        if (!area || screenGame.hidden) return;
        var r = area.getBoundingClientRect();
        var size = Math.floor(Math.max(140, Math.min(r.width, r.height, 860) - (store.controls === "pad" ? 14 : 30)));
        if (mazeGrid.style.width !== size + "px") {
          mazeGrid.style.width = size + "px";
          mazeGrid.style.height = size + "px";
          if (mazeGame && mazeGame.board) renderMazeGrid();
        }
      }
      if (window.ResizeObserver) new ResizeObserver(function () { fitBoard(); }).observe(document.querySelector(".maze-board-area"));
      // ---------- Kontrol tipi: kenar okları (varsayılan) / klasik tuş takımı ----------
      var IS_TOUCH = window.matchMedia && window.matchMedia("(hover:none) and (pointer:coarse)").matches;
      function controlHint() {
        return store.controls === "pad"
          ? "İpucu: Tahtada parmağını kaydırarak da yürüyebilirsin."
          : "Kenardaki oklara ya da gitmek istediğin yöne dokun · basılı tut, yürümeye devam et · kaydırmak da olur.";
      }
      function applyControls() {
        document.body.classList.toggle("ctl-pad", store.controls === "pad");
        document.body.classList.toggle("ctl-edge", store.controls !== "pad");
        Array.prototype.forEach.call(document.querySelectorAll(".seg-btn[data-ctl]"), function (b) { b.setAttribute("aria-pressed", String(b.dataset.ctl === store.controls)); });
        if (mazeGame && !mazeGame.duo && !mazeGame.race && !mazeGame.online) $("touchHint").textContent = controlHint();
        window.setTimeout(fitBoard, 30);
      }
      Array.prototype.forEach.call(document.querySelectorAll(".seg-btn[data-ctl]"), function (b) {
        b.addEventListener("click", function () { store.controls = b.dataset.ctl === "pad" ? "pad" : "edge"; saveStore(); applyControls(); haptic(10); });
      });
      applyControls();
      // İlk oyunlarda: okları nabız gibi parlat, ilk kez ise kısa bir anlatım göster
      function teachEdges() {
        var fr = $("mazeFrame");
        if (!fr || store.controls === "pad") { if (fr) fr.classList.remove("is-teach"); return; }
        fr.classList.toggle("is-teach", store.edgeTip < 4);
        if (store.edgeTip === 0 && IS_TOUCH) {
          $("edgeCoach").hidden = false;
          if (typeof dismissMazeBanner === "function") dismissMazeBanner();
        }
      }
      function edgeLearned() {
        var fr = $("mazeFrame");
        if (fr && fr.classList.contains("is-teach")) { fr.classList.remove("is-teach"); store.edgeTip += 1; saveStore(); }
      }
      // Klavye ya da oyun koluyla ilk hamlede de anlatım kartı kapanır (dokunmatik dizüstünde klavyeyle oynayan tahtayı görsün)
      document.addEventListener("keydown", function (e) {
        if ($("edgeCoach").hidden || screenGame.hidden) return;
        if (/^(Arrow(Up|Down|Left|Right)|[wasdWASD])$/.test(e.key)) { $("edgeCoach").hidden = true; if (store.edgeTip === 0) { store.edgeTip = 1; saveStore(); } }
      }, true);
      $("edgeCoach").addEventListener("pointerdown", function (e) {
        e.preventDefault(); e.stopPropagation();
        $("edgeCoach").hidden = true;
        if (store.edgeTip === 0) { store.edgeTip = 1; saveStore(); }
      });
      window.addEventListener("orientationchange", function () { window.setTimeout(fitBoard, 250); });
      var levelResizeTimer = null, lastLvResizeW = window.innerWidth || 0;
      window.addEventListener("resize", function () {
        if (mazeGame && mazeGame.board && !screenGame.hidden) renderMazeGrid();
        if (!screenLevels.hidden && Math.abs((window.innerWidth || 0) - lastLvResizeW) > 2) { lastLvResizeW = window.innerWidth || 0; window.clearTimeout(levelResizeTimer); levelResizeTimer = window.setTimeout(renderLevels, 120); }
      });

      // ---------- Düğmeler ----------
      function playSolo() {
        startMazeLevel(nextUnplayed(progressFor(store.mode)));
      }
      $("btnPlay").addEventListener("click", function () {
        getAudio();
        var p = progressFor(store.mode);
        $("pickSoloInfo").textContent = "Bölüm " + nextUnplayed(p) + "/100 · ★ " + starsTotal(store.mode) + "/300";
        var cs = Object.keys(store.coop.stars).reduce(function (sum, k) { return sum + (Number(store.coop.stars[k]) || 0); }, 0);
        $("pickDuoInfo").textContent = "Bölüm " + nextUnplayed(store.coop) + "/100 · ★ " + cs + "/300";
        openOverlay("ovPlayers");
      });
      $("pickSolo").addEventListener("click", function () { closeOverlay("ovPlayers"); playSolo(); });
      $("pickDuo").addEventListener("click", function () { closeOverlay("ovPlayers"); getRoomApi(); goCoop(); });
      $("pickClose").addEventListener("click", function () { closeOverlay("ovPlayers"); });
      $("btnLevels").addEventListener("click", goLevels);
      $("levelsBack").addEventListener("click", function () { if (levelsKind === "coop") goCoop(); else goTitle(); });
      $("btnSettings").addEventListener("click", function () { overlayReturn = null; syncToggles(); openOverlay("ovSettings"); });
      $("btnHow").addEventListener("click", function () { overlayReturn = null; openOverlay("ovHow"); });

      Array.prototype.forEach.call(document.querySelectorAll(".mode-card"), function (card) { card.addEventListener("click", function () { setMode(card.dataset.mode); syncToggles(); }); });
      $("btnPause").addEventListener("click", openPause);
      function restartCurrent() {
        if (!mazeGame) return;
        if (mazeGame.kind === "daily") startDaily();
        else if (mazeGame.kind === "endless") startEndlessRoom();
        else if (mazeGame.kind === "custom") playCustom(lastCustom);
        else if (mazeGame.kind === "adv") { if (mazeGame.online && mazeGame.online.role === "guest") return; if (mazeGame.online) onlineStartAdv(mazeGame.level); else advStart(mazeGame.level); }
        else if (mazeGame.kind === "mini") { if (mazeGame.online && mazeGame.online.role === "guest") return; if (mazeGame.online && typeof onlineStartMini === "function") onlineStartMini(mazeGame.mini.id); else miniStart(mazeGame.mini.id, mazeGame.mini.who); }
        else if (mazeGame.kind === "coop") { if (!(mazeGame.online && mazeGame.online.role === "guest")) coopNext(mazeGame.level, Boolean(mazeGame.race)); }
        else startMazeLevel(mazeGame.level);
      }
      $("btnRestart").addEventListener("click", restartCurrent);
      $("btnDaily").addEventListener("click", startDaily);
      $("btnSwap").addEventListener("click", function () { swapHero(); mazeGrid.focus({ preventScroll: true }); });
      if ($("btnGameAygit")) $("btnGameAygit").addEventListener("click", function () { var wn = Number($("btnGameAygit").dataset.wn) || 1; if (typeof aygitAc === "function") aygitAc(wn); });
      if ($("resAygit")) $("resAygit").addEventListener("click", function () { var wn = Number($("resAygit").dataset.wn) || 1; if (typeof aygitAc === "function") aygitAc(wn, function () { var b = $("resAygit"), ok = typeof aygitCozulduMu === "function" && aygitCozulduMu(wn); if (b && ok) b.textContent = "🔓 Mühür Kutusu (Açık)"; }); });
      $("btnCollection").addEventListener("click", function () { renderCollection(); openOverlay("ovCollection"); });
      $("colClose").addEventListener("click", function () { closeOverlay("ovCollection"); });
      Array.prototype.forEach.call(document.querySelectorAll(".skin-card"), function (card) {
        card.addEventListener("click", function () { store.skin = card.dataset.skin; saveStore(); syncToggles(); });
      });
      // Karakter isimleri: girişte düzenlenir, her yerde kullanılır
      function syncNames() {
        $("nameGunes").value = NM("gunes");
        $("nameBulut").value = NM("bulut");
        Array.prototype.forEach.call(document.querySelectorAll("[data-nm]"), function (el) { el.textContent = NM(el.dataset.nm); });
        Array.prototype.forEach.call(document.querySelectorAll(".tx"), function (el) { if (!el.dataset.txSrc) el.dataset.txSrc = el.innerHTML; el.innerHTML = TX(el.dataset.txSrc); });
        Array.prototype.forEach.call(document.querySelectorAll(".skin-card"), function (card) {
          var lab = card.querySelector("b, span:last-child");
          if (lab && card.dataset.skin) lab.textContent = NM(card.dataset.skin);
        });
      }
      ["nameGunes", "nameBulut"].forEach(function (id) {
        var input = $(id);
        var type = id === "nameGunes" ? "gunes" : "bulut";
        input.addEventListener("input", function () {
          var v0 = input.value.replace(/[<>]/g, "").trim().slice(0, 14);
          if (v0) { store.names[type] = v0; saveStore(); Array.prototype.forEach.call(document.querySelectorAll('[data-nm="' + type + '"]'), function (el) { el.textContent = v0; }); }
        });
        input.addEventListener("change", function () {
          var v = input.value.replace(/[<>]/g, "").trim().slice(0, 14);
          store.names[type] = v || (type === "gunes" ? "Güneş" : "Bulut");
          saveStore();
          syncNames();
          renderTitle();
        });
        input.addEventListener("keydown", function (e) { if (e.key === "Enter") input.blur(); e.stopPropagation(); });
      });
      syncNames();
      $("btnEndless").addEventListener("click", startEndless);

      $("btnHint").addEventListener("click", function () {
        if (!mazeGame || mazeGame.race) return;
        if (mazeGame.online) {
          if (mazeGame.hintsLeft <= 0) return;
          if (mazeGame.online.role === "guest") { sendInput("h"); return; }
          if (!mazeGame.started) { mazeGame.started = true; dismissMazeBanner(); }
          heroUse(mazeGame.online.myIdx);
          useMazeHint();
          syncHintButton();
          return;
        }
        if (!mazeGame.started) {
          mazeGame.started = true;
          dismissMazeBanner();
          if (mazeGame.readyChip && mazeGame.readyChip.parentNode) mazeGame.readyChip.parentNode.removeChild(mazeGame.readyChip);
        }
        if (mazeGame.adv && typeof advHintUse === "function") { advHintUse(); mazeGrid.focus({ preventScroll: true }); return; }
        if (mazeGame.hintsLeft <= 0) {
          if (store.gems < HINT_PRICE) { syncHintButton(); return; }
          store.gems -= HINT_PRICE;
          mazeGame.hintsLeft += 1;
          saveStore();
          playCoins(3);
        }
        useMazeHint();
        syncHintButton();
        mazeGrid.focus({ preventScroll: true });
      });
      $("pauseResume").addEventListener("click", resumeGame);
      $("pauseRestart").addEventListener("click", restartCurrent);
      $("pauseLevels").addEventListener("click", function () { if (mazeGame && mazeGame.kind === "mini" && mazeGame.online) { goCoop(); return; } if (mazeGame && mazeGame.kind === "mini") { store.season = "adv"; goLevels(); if (typeof MINI_AKTIF !== "undefined" && MINI_AKTIF) openMiniMenu(); return; } if (mazeGame && mazeGame.kind === "adv") { store.season = "adv"; goLevels(); return; } if (mazeGame && mazeGame.kind === "coop") { if (mazeGame.online && mazeGame.online.role === "guest") goCoop(); else goLevels("coop"); } else if (mazeGame && mazeGame.kind !== "campaign") goTitle(); else goLevels(); });
      $("pauseSettings").addEventListener("click", function () { overlayReturn = "ovPause"; closeOverlay("ovPause"); syncToggles(); openOverlay("ovSettings"); });
      $("pauseHow").addEventListener("click", function () { overlayReturn = "ovPause"; closeOverlay("ovPause"); openOverlay("ovHow"); });
      function backFromSub(id) {
        closeOverlay(id);
        if (overlayReturn === "ovPause" && mazeGame && !mazeGame.complete) openOverlay("ovPause");
        overlayReturn = null;
      }
      $("settingsClose").addEventListener("click", function () { backFromSub("ovSettings"); });
      $("howClose").addEventListener("click", function () { backFromSub("ovHow"); });
      $("tglSound").addEventListener("click", function () { store.sound = !store.sound; soundEnabled = store.sound; saveStore(); syncToggles(); sound(660, .08, "sine"); });
      $("tglMusic").addEventListener("click", function () { store.music = !store.music; saveStore(); syncToggles(); });
      $("tglVibe").addEventListener("click", function () { store.vibration = !store.vibration; saveStore(); syncToggles(); haptic(30); });
      var resetArmed = false;
      $("btnReset").addEventListener("click", function () {
        var button = $("btnReset");
        if (!resetArmed) { resetArmed = true; button.textContent = "Emin misin?"; window.setTimeout(function () { resetArmed = false; button.textContent = "Sıfırla"; }, 3000); return; }
        resetArmed = false;
        button.textContent = "Sıfırlandı ✓";
        window.setTimeout(function () { button.textContent = "Sıfırla"; }, 2500);
        MODES.forEach(function (mode) { store.progress[mode] = defaultProgress(); });
        store.gems = 0;
        store.coop = { unlocked: 1, stars: {} };
        store.adv = { stars: {}, best: {} };
        store.aniGem = {};
        store.durak = {};
        store.storySeen = {};
        store.sayfaGor = {};
        store.sayfaOnGor = {};
        store.sayfaAcilisGor = false;
        store.mini = {};
        store.aygit = {};
        store.curios = {};
        store.season = "s1";
        store.collect = { guitar: 0, dye: 0, cats: 0, findik: 0, pamuk: 0, dog: 0 };
        store.stats = { steps: 0, seconds: 0, wins: 0, fails: 0, hints: 0, pets: 0 };
        store.seen = {};
        store.daily = {};
        store.endlessBest = {};
        store.world = 1;
        if (typeof SAYFA !== "undefined" && SAYFA) { SAYFA.gor = {}; SAYFA.basladi = {}; SAYFA.zorla = {}; }
        saveStore();
        renderLevels();
        renderTitle();
      });
      $("resNext").addEventListener("click", function () {
        var g = mazeGame;
        var action = $("resNext").dataset.action;
        if (action === "title") { goTitle(); return; }
        if (action === "levels") { goLevels(); return; }
        if (action === "adv-next" && g) { advStart(g.level + 1); return; }
        if (action === "adv-retry" && g) { advStart(g.level); return; }
        if (action === "adv-map") { store.season = "adv"; goLevels(); return; }
        if (action === "mini-again" && g && g.mini) { miniStart(g.mini.id, g.mini.who); return; }
        if (action === "daily") { startDaily(); return; }
        if (action === "editor") { openEditor(); return; }
        if (action === "endless-next") { endless.room += 1; startEndlessRoom(); return; }
        if (action === "endless-retry") { startEndlessRoom(); return; }
        if (action === "endless-new") { startEndless(); return; }
        if (action === "coop-wait") return;
        if (action === "coop-menu") { goCoop(); return; }
        if (action === "coop-next" && g) { coopNext(g.level + 1); return; }
        if (action === "coop-retry" && g) { coopNext(g.level); return; }
        if (action === "race-again" && g) { coopNext(21 + Math.floor(Math.random() * 30), true); return; }
        if (!g) return;
        if (action === "next") startMazeLevel(g.level + 1);
        else startMazeLevel(g.level);
      });
      $("resRetry").addEventListener("click", restartCurrent);
      $("resLevels").addEventListener("click", function () { if (mazeGame && mazeGame.kind === "mini" && mazeGame.online) { goCoop(); return; } if (mazeGame && mazeGame.kind === "mini") { store.season = "adv"; goLevels(); if (typeof MINI_AKTIF !== "undefined" && MINI_AKTIF) openMiniMenu(); return; } if (mazeGame && mazeGame.kind === "adv") { store.season = "adv"; goLevels(); return; } if (mazeGame && mazeGame.kind === "coop") { if (mazeGame.online && mazeGame.online.role === "guest") goCoop(); else goLevels("coop"); } else if (mazeGame && mazeGame.kind !== "campaign") goTitle(); else goLevels(); });

      function onKittenPet(kind) {
        store.stats.pets += 1;
        playKittenMeow();
        haptic(12);
      }
%%SKIN_EDITOR%%
%%ONLINE%%
%%GLOBAL%%
      renderHow();
      syncToggles();
      renderTitle();
      renderLevels();
      showScreen(screenTitle);
      window.__kl = { get game() { return mazeGame; }, start: function (l) { startMazeLevel(l); }, store: store, setMode: setMode, use: function (i) { heroUse(i); }, move: function (dx, dy) { moveMazePlayer(dx, dy); }, solo: function (n) { playGuitarSolo(n); }, coop: function (l, seed) { startCoop(l, { seed: seed }); }, online: function () { return online; }, coopNext: function (l, r) { coopNext(l, r); }, mini: function (id, who) { miniStart(id, who); }, objSvg: function (type, obj) { return mazeObjSvg(type, obj); }, gameplayStandards: GAMEPLAY_STANDARDS, inspectStage: function (l, seed, mode, isCoop) { var m = MODES.indexOf(mode) >= 0 ? mode : store.mode, wasCoop = coopActive; coopActive = Boolean(isCoop); try { var d = getMazeModeLevel(l, m), r = generateQualityStage(d, { x: 1, y: 1 }, l, m, [], seed, GAMEPLAY_STANDARDS.qualityAttempts); return r && { quality: r.plan.quality, attempts: r.attempts, size: d.size, signature: r.grid.map(function (row) { return row.join(""); }).join("|") + "#" + Object.keys(r.plan.objects).sort().map(function (k) { return k + ":" + r.plan.objects[k].type; }).join(";") }; } finally { coopActive = wasCoop; } } };
    }());
  </script>
</body>
</html>
