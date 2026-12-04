      // ===================================================================
      // 🎂 SÜRPRİZ DOĞUM GÜNÜ PARTİSİ (ilk bölüm bitince açılır)
      // Etkileşimler: kedileri/köpeği sev, mama ver, Güneş'i öp, pastayı üfle,
      // nota spreylerini bul (melodi çalar), balonları patlat. Sevgi barı
      // dolunca dev "İYİİİİ Kİ DOĞDUNNNN AŞKIMMMMMM" yazısı çıkar.
      // Parti, Bulut ne zaman isterse o zaman biter.
      // ===================================================================
      var PARTY_BIG_TEXT = "İYİİİİ Kİ DOĞDUNNNN AŞKIMMMMMM";
      var PARTY_CAKE = '<svg viewBox="0 0 48 46" shape-rendering="crispEdges" aria-hidden="true">'
        + '<rect x="1" y="42" width="46" height="3" fill="#e9e4ff"/><rect x="1" y="44" width="46" height="1" fill="#b8b0e0"/>'
        + '<rect x="5" y="29" width="38" height="13" fill="#ff8fb8"/><rect x="5" y="29" width="38" height="3" fill="#fff"/>'
        + '<rect x="8" y="32" width="2" height="3" fill="#fff"/><rect x="15" y="32" width="2" height="4" fill="#fff"/><rect x="23" y="32" width="2" height="2" fill="#fff"/><rect x="31" y="32" width="2" height="4" fill="#fff"/><rect x="38" y="32" width="2" height="3" fill="#fff"/>'
        + '<rect x="8" y="37" width="2" height="2" fill="#ffd34d"/><rect x="18" y="38" width="2" height="2" fill="#2bb6ff"/><rect x="28" y="37" width="2" height="2" fill="#ffd34d"/><rect x="37" y="38" width="2" height="2" fill="#2bb6ff"/>'
        + '<rect x="9" y="19" width="30" height="10" fill="#fff3f8"/><rect x="9" y="19" width="30" height="2" fill="#ffd1e3"/>'
        + '<rect x="12" y="23" width="3" height="3" fill="#ff5f9e"/><rect x="22" y="23" width="3" height="3" fill="#ff5f9e"/><rect x="32" y="23" width="3" height="3" fill="#ff5f9e"/>'
        + '<rect x="14" y="11" width="20" height="8" fill="#ff5f9e"/><rect x="14" y="11" width="20" height="2" fill="#fff"/><rect x="22" y="14" width="4" height="3" fill="#ffd34d"/>'
        + [16, 20, 24, 28, 32].map(function (x, i) { return '<rect x="' + (x - 1) + '" y="3" width="2" height="8" fill="' + ["#2bb6ff", "#ffd34d", "#ff5f9e", "#8fe08a", "#b58cff"][i] + '"/><rect x="' + (x - 1) + '" y="5" width="2" height="1" fill="#fff"/><rect x="' + (x - 1) + '" y="8" width="2" height="1" fill="#fff"/>'; }).join("")
        + [16, 20, 24, 28, 32].map(function (x, i) { return '<g class="party-flame" style="animation-delay:-' + (i * .13).toFixed(2) + 's"><ellipse cx="' + x + '" cy="1.4" rx="1.5" ry="2.4" fill="#ff8a2a"/><ellipse cx="' + x + '" cy="1.9" rx=".8" ry="1.4" fill="#fff2a8"/></g>'; }).join("")
        + "</svg>";
      var PARTY_BOWL = '<svg viewBox="0 0 32 20" aria-hidden="true"><ellipse cx="16" cy="7" rx="13" ry="4" fill="#8a4a22"/><circle cx="10" cy="6" r="2" fill="#c27a36"/><circle cx="15" cy="5" r="2.2" fill="#a8622a"/><circle cx="20" cy="6" r="2" fill="#c27a36"/><circle cx="13" cy="8" r="1.8" fill="#d89048"/><circle cx="18" cy="8" r="1.8" fill="#a8622a"/><path d="M2 7h28l-3 10H5Z" fill="#ff5f9e" stroke="#9a1f55" stroke-width="1.2" stroke-linejoin="round"/><path d="M6 12h20" stroke="#ffd1e3" stroke-width="1.4"/><text x="16" y="16.5" text-anchor="middle" font-size="4.5" font-weight="900" fill="#fff" font-family="system-ui">MAMA</text></svg>';
      var PARTY_DOG_SIDE = DOG_SVG;
      var PARTY_BALLOON_COLORS = ["#ff5f9e", "#2bb6ff", "#ffd34d", "#b58cff", "#ff6a2b", "#8fe08a", "#ff9ed1"];
      function partyBalloonSvg(c) {
        return '<svg viewBox="0 0 30 70" aria-hidden="true"><path d="M15 42c-1 6 3 10 0 16s2 8 0 12" stroke="rgba(255,255,255,.7)" stroke-width="1" fill="none"/><ellipse cx="15" cy="19" rx="12.5" ry="16" fill="' + c + '"/><ellipse cx="10" cy="12" rx="3" ry="5" fill="rgba(255,255,255,.45)"/><path d="M12.5 35h5l-2.5 4Z" fill="' + c + '"/></svg>';
      }
      var party = { timers: [], pets: [], raf: 0, particles: [], rockets: [], lit: true, running: false, danceFlip: 0, love: 0, bigCount: 0, feeding: false, kissing: false, songUntil: 0, fwTimer: null };
      function partyLater(fn, ms) { var id = window.setTimeout(fn, ms); party.timers.push(id); return id; }
      function partyReduced() { return window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches; }
      function birthdaySongSeconds() { return BIRTHDAY_TUNE.reduce(function (s, n) { return s + n[1]; }, 0) * .42; }

      function stopParty() {
        party.running = false;
        party.timers.forEach(function (t) { window.clearTimeout(t); window.clearInterval(t); });
        party.timers = [];
        party.fwTimer = null;
        if (party.raf) window.cancelAnimationFrame(party.raf);
        party.raf = 0;
        party.particles = []; party.rockets = [];
        if (party.ro) { try { party.ro.disconnect(); } catch (error) {} party.ro = null; }
        try { stopBlueHair(); duckMusic(false); } catch (error) {}
      }
      function closeParty(next) {
        stopParty();
        $("ovParty").hidden = true;
        var ctx = party.ctx;
        if (next !== "play") { goTitle(); return; }
        if (ctx && ctx.kind === "coop") {
          if (ctx.role === "guest") goCoop();
          else coopNext(Math.min(100, ctx.level + 1));
        } else if (ctx && ctx.kind !== "campaign") goTitle();
        else playSolo();
      }
      function hideParty() {
        if (!party.running && $("ovParty").hidden) return;
        stopParty();
        $("ovParty").hidden = true;
      }

      // Sevgi barı: her tatlı etkileşim doldurur, dolunca dev yazı
      function addLove(n) {
        if (!party.running) return;
        party.love = Math.min(100, party.love + n);
        $("partyLoveFill").style.width = party.love + "%";
        $("partyLoveText").textContent = party.love >= 100 ? "💗 Sevgi doldu!" : "💗 Sevgi " + party.love + "%";
        if (party.love >= 100) partyLater(bigBirthday, 350);
      }
      function bigBirthday() {
        if (!party.running || party.love < 100) return;
        party.love = 0;
        party.bigCount += 1;
        partyLater(function () { $("partyLoveFill").style.width = "0%"; $("partyLoveText").textContent = "💗 Sevgi 0% · tekrar doldur!"; }, 2600);
        var box = $("partyBig");
        box.replaceChildren();
        PARTY_BIG_TEXT.split(" ").forEach(function (word, wi) {
          var w = document.createElement("span");
          w.className = "w";
          Array.from(word).forEach(function (ch, i) {
            var s = document.createElement("span");
            s.textContent = ch;
            s.style.animationDelay = ((wi * 6 + i) * .045).toFixed(3) + "s";
            w.appendChild(s);
          });
          box.appendChild(w);
        });
        box.hidden = false;
        box.classList.remove("is-in", "is-out"); void box.offsetWidth; box.classList.add("is-in");
        for (var i = 0; i < 8; i += 1) partyLater(function () { launchRocket(true); }, i * 220);
        spawnConfetti(220);
        launchBalloons(10);
        playPartySongs(true);
        haptic([60, 40, 60, 40, 200]);
        party.heroes.forEach(function (h) { h.classList.add("is-party"); });
        startFireworks();
        partyLater(function () { box.classList.add("is-out"); }, 6400);
        partyLater(function () { box.hidden = true; box.classList.remove("is-out"); }, 7200);
        $("partyLetter").hidden = false;
        $("partyLetter").classList.add("is-new");
      }
      // Doğum günü melodisi, ardından özel melodi
      function playPartySongs(force) {
        if (!force && Date.now() < party.songUntil) return;
        var dur = birthdaySongSeconds();
        party.songUntil = Date.now() + (dur + 9) * 1000;
        try { stopBlueHair(); } catch (error) {}
        playBirthdaySong();
        partyLater(function () { if (party.running) playBlueHair(); }, Math.round(dur * 1000) + 500);
      }
      function startFireworks() {
        if (party.fwTimer) return;
        party.fwTimer = window.setInterval(function () { if (party.running) { launchRocket(); if (Math.random() < .4) launchRocket(); } }, 1100);
        party.timers.push(party.fwTimer);
        party.timers.push(window.setInterval(function () { if (party.running) spawnConfetti(22); }, 1400));
      }

      function startParty() {
        party.ctx = mazeGame ? { kind: mazeGame.kind, level: mazeGame.level, role: mazeGame.online ? mazeGame.online.role : null } : null;
        stopParty();
        overlays.forEach(function (id) { if (id !== "ovParty") closeOverlay(id); });
        stopMazeActivity();
        store.partySeen = true;
        store.giftUnlocked = true;
        saveStore();
        var ov = $("ovParty");
        ov.hidden = false;
        party.running = true;
        party.lit = true;
        party.love = 0;
        party.bigCount = 0;
        party.feeding = false;
        party.kissing = false;
        party.songUntil = 0;
        getAudio();
        var stage = $("partyStage");
        stage.replaceChildren();
        $("partyBalloons").replaceChildren();
        $("partyCard").hidden = true;
        $("partyBig").hidden = true;
        $("partyLetter").hidden = true;
        $("partyFeed").disabled = true;
        $("partyLoveFill").style.width = "0%";
        $("partyLoveText").textContent = "💗 Sevgi 0%";
        $("partyCaption").textContent = "🎉 100 bölüm bitti! SÜRPRİİİZ! Bu parti senin için!";
        $("partyHint").textContent = "Kedileri sev 🐈 mama ver 🍖 Güneş'i öp 💋 pastayı üfle 🎂 nota spreylerini bul 🎵";
        // Pasta
        var cake = document.createElement("button");
        cake.type = "button";
        cake.className = "party-cake";
        cake.setAttribute("aria-label", "Pasta. Mumları üflemek için dokun.");
        cake.innerHTML = PARTY_CAKE + '<span class="party-smoke" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></span><em class="party-tip">Üfle! 🎂</em>';
        cake.addEventListener("click", blowCandles);
        stage.appendChild(cake);
        party.cake = cake;
        // Pastanın önünde hızlı yanan maytaplar
        party.sparklers = [41, 59, 50].map(function (x, i) {
          var sp = document.createElement("div");
          sp.className = "party-sparkler" + (i === 2 ? " is-mid" : "");
          sp.style.left = x + "%";
          sp.innerHTML = "<i></i><b></b>";
          stage.appendChild(sp);
          return sp;
        });
        party.timers.push(window.setInterval(sparklerTick, 60));
        // Karakterler: Bulut soldan, Güneş sağdan gelir; dokununca öpüşürler
        party.heroes = ["bulut", "gunes"].map(function (ch, i) {
          var el = document.createElement("button");
          el.type = "button";
          el.className = "party-hero is-walking hero-" + ch;
          el.innerHTML = '<svg viewBox="0 0 52 72" aria-hidden="true"><use href="#pixel-avatar-' + ch + '-side"' + (i ? ' transform="translate(52 0) scale(-1 1)"' : "") + "></use></svg><b>" + (i ? "Güneş 💋" : "Bulut") + "</b>";
          el.setAttribute("aria-label", i ? "Güneş. Öpmek için dokun." : "Bulut. Güneş ile öpüşmek için dokun.");
          el.style.left = (i ? 104 : -4) + "%";
          el.addEventListener("click", i ? partyKiss : partyGuitar);
          stage.appendChild(el);
          return el;
        });
        party.narrow = stage.clientWidth < 560;
        partyLater(function () {
          party.heroes[0].style.left = party.narrow ? "24%" : "33%";
          party.heroes[1].style.left = party.narrow ? "76%" : "67%";
        }, 120);
        partyLater(heroesArrive, 2700);
        // Evcil hayvanlar: dokununca sevilir
        party.pets = [];
        var kitA = function () { playKittenMeow(); }, cat1 = function () { playMeow(1, .8); }, cat2 = function () { playMeow(.9, .8); };
        var petDefs = [
          { svg: KITTEN_SVG[0], cls: "is-kitten", name: "Fındık", say: "Fındık: mırrr 💕", sound: cat1 },
          { svg: KITTEN_SVG[1], cls: "is-kitten", name: "Pamuk", say: "Pamuk: miyav 💕", sound: cat2 },
          { svg: PARTY_DOG_SIDE, cls: "is-kitten is-dogside", name: DOG_NAME, say: DOG_NAME + ": hav hav! 🐾", sound: playBark },
          { svg: KITTEN_SVG[0], cls: "is-kitten", name: "Minnak", say: "Minnak: mi! 💕", sound: kitA },
          { svg: KITTEN_SVG[1], cls: "is-kitten", name: "Pıtır", say: "Pıtır: miii 💕", sound: kitA },
          { svg: PARTY_DOG_SIDE, cls: "is-kitten is-dogside", name: "Bal", say: "Bal: hav! 🐶", sound: playBark },
          { svg: KITTEN_SVG[0], cls: "is-kitten", name: "Ponçik", say: "Ponçik: mrr 💕", sound: kitA },
          { svg: KITTEN_SVG[1], cls: "is-kitten", name: "Fıstık", say: "Fıstık: miyav 💕", sound: kitA },
          { svg: KITTEN_SVG[0], cls: "is-kitten", name: "Tarçın", say: "Tarçın: mi mi 💕", sound: kitA }
        ];
        petDefs.forEach(function (def, i) {
          var el = document.createElement("button");
          el.type = "button";
          el.className = "party-pet " + def.cls;
          el.innerHTML = "<i>" + def.svg + "</i><b>" + def.name + "</b>";
          el.setAttribute("aria-label", def.name + ". Sevmek için dokun.");
          var pet = { el: el, def: def, x: 10 + Math.random() * 80, y: 74 + Math.random() * 18, busy: false };
          if (Math.abs(pet.x - 50) < 12) pet.x += pet.x < 50 ? -14 : 14;
          el.style.left = pet.x + "%";
          el.style.top = pet.y + "%";
          el.addEventListener("click", function () { petPet(pet); });
          stage.appendChild(el);
          party.pets.push(pet);
          partyLater(function () { wanderPet(pet); }, 300 + i * 260);
        });
        // Nota spreyleri: bulunca melodi çalar
        partyLater(spawnSpray, 1800);
        partyLater(spawnSpray, 6500);
        // Havai fişek tuvali
        var cv = $("partyFx");
        var fit = function () {
          var dpr = Math.min(2, window.devicePixelRatio || 1);
          cv.width = Math.round(cv.clientWidth * dpr);
          cv.height = Math.round(cv.clientHeight * dpr);
          cv.getContext("2d").setTransform(dpr, 0, 0, dpr, 0, 0);
        };
        fit();
        try { party.ro = new ResizeObserver(fit); party.ro.observe(cv); } catch (error) {}
        if (!partyReduced()) partyLoop();
        party.timers.push(window.setInterval(function () { spawnSparkles(4); }, 700));
        party.timers.push(window.setInterval(function () { if (party.running && Math.random() < .5) launchBalloons(2); }, 4000));
        launchBalloons(6);
        spawnConfetti(90);
        for (var r = 0; r < 3; r += 1) partyLater(function () { launchRocket(true); }, 400 + r * 350);
        playVictory();
        haptic([20, 40, 20]);
      }

      function setPetTarget(pet, x, y) {
        pet.el.classList.toggle("is-left", x < pet.x);
        pet.x = x; pet.y = y;
        pet.el.style.left = x.toFixed(1) + "%";
        pet.el.style.top = y.toFixed(1) + "%";
        pet.el.style.zIndex = String(60 + Math.round(y));
      }
      function wanderPet(pet) {
        if (!party.running) return;
        if (!pet.busy) {
          var nx = Math.max(6, Math.min(94, pet.x + (Math.random() * 44 - 22)));
          var ny = Math.max(70, Math.min(93, pet.y + (Math.random() * 12 - 6)));
          if (Math.abs(nx - 50) < 10 && ny < 82) nx += nx < 50 ? -12 : 12;
          setPetTarget(pet, nx, ny);
          if (Math.random() < .14) partyFloat(pet.el, Math.random() < .5 ? "💕" : "♪");
        }
        partyLater(function () { wanderPet(pet); }, 1500 + Math.random() * 1700);
      }
      function partyFloat(el, text, cls) {
        var s = document.createElement("span");
        s.className = "party-float" + (cls ? " " + cls : "");
        s.textContent = text;
        el.appendChild(s);
        partyLater(function () { if (s.parentNode) s.parentNode.removeChild(s); }, 1400);
      }
      function partySay(el, text) {
        Array.prototype.forEach.call(el.querySelectorAll(".party-say"), function (o) { o.parentNode.removeChild(o); });
        var s = document.createElement("span");
        s.className = "party-say";
        s.textContent = text;
        el.appendChild(s);
        partyLater(function () { if (s.parentNode) s.parentNode.removeChild(s); }, 1800);
      }
      // Bulut'a dokununca gitarını alıp solo atar
      function partyGuitar() {
        if (!party.running || party.heroes[0].classList.contains("is-walking")) return;
        var a = party.heroes[0];
        if (a.querySelector(".party-guitar")) return;
        var gt = document.createElement("span");
        gt.className = "party-guitar";
        gt.innerHTML = MAZE_OBJ_SVG.guitar;
        a.appendChild(gt);
        playGuitarSolo(Math.floor(Math.random() * 1000));
        ["♪", "♫", "🎸", "♪", "♫"].forEach(function (n, i) { partyLater(function () { partyFloat(a, n); }, i * 420); });
        party.pets.forEach(function (pet, i) { if (i < 4) partyLater(function () { pet.el.classList.add("is-hop"); }, 300 + i * 150); partyLater(function () { pet.el.classList.remove("is-hop"); }, 2600); });
        addLove(10);
        partyLater(function () { if (gt.parentNode) gt.parentNode.removeChild(gt); }, 2800);
      }
      function petPet(pet) {
        if (!party.running) return;
        partyFloat(pet.el, "🤚", "is-hand");
        pet.el.classList.remove("is-loved"); void pet.el.offsetWidth; pet.el.classList.add("is-loved");
        partyFloat(pet.el, "💕");
        partyLater(function () { partyFloat(pet.el, "💖"); }, 160);
        partyLater(function () { partyFloat(pet.el, "💗"); }, 320);
        partySay(pet.el, pet.def.say);
        if (pet.def.sound) pet.def.sound();
        haptic(15);
        if (store.stats) store.stats.pets += 1;
        addLove(7);
      }

      function heroesArrive() {
        if (!party.running) return;
        party.heroes.forEach(function (h) { h.classList.remove("is-walking"); h.classList.add("is-dancing"); });
        partyFloat(party.heroes[0], "💗");
        partyFloat(party.heroes[1], "💗");
        playKiss();
        $("partyCaption").textContent = "İyi ki doğdun! 🎂 Hadi pastayı üfle!";
        $("partyFeed").disabled = false;
        party.cake.classList.add("is-ready");
        party.me = { x: party.narrow ? 24 : 33, y: 70 };
        party.gunes = { x: party.narrow ? 76 : 67, y: 70 };
        $("partyHint").textContent = "Bulut'u ok tuşlarıyla ya da dokunarak yürüt · hayvanlara git, elinle sev 🤚 · Bulut'a dokun: gitar 🎸 · Güneş seni hep öpecek 💋";
        // Sürekli öpücükler
        party.timers.push(window.setInterval(function () { if (party.running && !party.kissing) partyKiss(); }, 4200));
        partyLater(partyKiss, 900);
        var flip = window.setInterval(function () {
          if (!party.running || party.kissing) return;
          party.danceFlip += 1;
          party.heroes.forEach(function (h, i) {
            var front = party.danceFlip % 4 === 1 || party.danceFlip % 4 === 3;
            var use = h.querySelector("use");
            use.setAttribute("href", "#pixel-avatar-" + (i ? "gunes" : "bulut") + (front ? "" : "-side"));
            if (front || !i) use.removeAttribute("transform");
            else use.setAttribute("transform", "translate(52 0) scale(-1 1)");
          });
        }, 620);
        party.timers.push(flip);
      }

      // Güneş'e (ya da Bulut'a) dokununca birbirlerine koşup öpüşürler
      function placeHero(h, p) { h.style.left = p.x.toFixed(1) + "%"; h.style.top = p.y.toFixed(1) + "%"; h.style.zIndex = String(40 + Math.round(p.y)); }
      function partyKiss() {
        if (!party.running || party.kissing || !party.me || party.heroes[0].classList.contains("is-walking")) return;
        party.kissing = true;
        var a = party.heroes[0], b = party.heroes[1];
        var right = party.me.x < 80;
        party.gunes = { x: Math.max(4, Math.min(96, party.me.x + (right ? 8 : -8))), y: party.me.y };
        b.style.transition = "left .5s ease-in-out, top .5s ease-in-out";
        placeHero(b, party.gunes);
        [a, b].forEach(function (h, i) {
          var faceRight = i === 0 ? right : !right;
          var use = h.querySelector("use");
          use.setAttribute("href", "#pixel-avatar-" + (i ? "gunes" : "bulut") + "-side");
          if (faceRight) use.removeAttribute("transform"); else use.setAttribute("transform", "translate(52 0) scale(-1 1)");
          h.classList.add("is-kiss");
        });
        partyLater(function () {
          var heart = document.createElement("span");
          heart.className = "party-kiss-heart";
          heart.textContent = "💋";
          heart.style.left = ((party.me.x + party.gunes.x) / 2).toFixed(1) + "%";
          heart.style.top = (party.me.y - 22) + "%";
          $("partyStage").appendChild(heart);
          partyLater(function () { if (heart.parentNode) heart.parentNode.removeChild(heart); }, 1500);
          playKiss();
          haptic(20);
          partyFloat(a, "💗"); partyFloat(b, "💕");
          addLove(8);
        }, 520);
        partyLater(function () { a.classList.remove("is-kiss"); b.classList.remove("is-kiss"); party.kissing = false; }, 1500);
      }
      function moveMe(dx, dy) {
        if (!party.running || !party.me || party.heroes[0].classList.contains("is-walking")) return;
        party.me.x = Math.max(4, Math.min(96, party.me.x + dx));
        party.me.y = Math.max(52, Math.min(92, party.me.y + dy));
        var a = party.heroes[0];
        a.style.transition = "left .18s linear, top .18s linear";
        placeHero(a, party.me);
        if (dx) { var use = a.querySelector("use"); use.setAttribute("href", "#pixel-avatar-bulut-side"); if (dx > 0) use.removeAttribute("transform"); else use.setAttribute("transform", "translate(52 0) scale(-1 1)"); }
        a.classList.add("is-walking");
        window.clearTimeout(party.walkT);
        party.walkT = window.setTimeout(function () { a.classList.remove("is-walking"); }, 260);
        // Güneş peşinden gelir
        var b = party.heroes[1];
        var tx = party.me.x + (party.gunes && party.gunes.x < party.me.x ? -9 : 9);
        party.gunes = { x: Math.max(4, Math.min(96, party.gunes.x + (tx - party.gunes.x) * .5)), y: party.gunes.y + (party.me.y - party.gunes.y) * .5 };
        b.style.transition = "left .4s ease-out, top .4s ease-out";
        placeHero(b, party.gunes);
        nearPets();
      }
      function nearPets() {
        var now = Date.now();
        party.pets.forEach(function (pet) {
          if (Math.abs(pet.x - party.me.x) < 7 && Math.abs(pet.y - party.me.y) < 9 && (!pet.lastLove || now - pet.lastLove > 2200)) {
            pet.lastLove = now;
            petPet(pet);
          }
        });
      }
      function walkTo(x, y) {
        if (!party.me) return;
        window.clearInterval(party.walkI);
        party.walkI = window.setInterval(function () {
          if (!party.running) { window.clearInterval(party.walkI); return; }
          var dx = x - party.me.x, dy = y - party.me.y;
          if (Math.abs(dx) < 1.5 && Math.abs(dy) < 1.5) { window.clearInterval(party.walkI); return; }
          moveMe(Math.max(-3, Math.min(3, dx)), Math.max(-3, Math.min(3, dy)));
        }, 90);
        party.timers.push(party.walkI);
      }
      function sparklerTick() {
        if (!party.running || !party.sparklers || partyReduced()) return;
        var fr = $("partyFx").getBoundingClientRect();
        party.sparklers.forEach(function (sp) {
          var tip = sp.querySelector("b").getBoundingClientRect();
          var x = tip.left + tip.width / 2 - fr.left, y = tip.top + tip.height / 2 - fr.top;
          for (var i = 0; i < 4; i += 1) {
            var a = Math.random() * Math.PI * 2, v = 1 + Math.random() * 2.6;
            party.particles.push({ x: x, y: y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: 10 + Math.random() * 12, max: 22, c: ["#fff6c0", "#ffd34d", "#ffffff", "#ffb238"][i], r: 1.3, kind: "spark", g: .05 });
          }
        });
      }

      function blowCandles() {
        if (!party.running || !party.lit || party.heroes[0].classList.contains("is-walking")) return;
        party.lit = false;
        party.cake.classList.add("is-blown");
        party.cake.classList.remove("is-ready");
        noise(.35, 900, .18);
        haptic([40, 50, 40, 50, 120]);
        $("partyCaption").textContent = BIRTHDAY_TITLE + " 🎉";
        partyLater(function () {
          playPartySongs(false);
          party.heroes.forEach(function (h) { h.classList.add("is-party"); });
          launchBalloons(12);
          for (var i = 0; i < 6; i += 1) partyLater(function () { launchRocket(); }, i * 300);
          spawnConfetti(160);
        }, 400);
        startFireworks();
        party.pets.forEach(function (pet, i) {
          partyLater(function () {
            pet.el.classList.add("is-hop");
            partyFloat(pet.el, i % 2 ? "🎉" : "💕");
            if (pet.def.sound && i < 3) pet.def.sound();
          }, 900 + i * 380);
          partyLater(function () { pet.el.classList.remove("is-hop"); }, 6000 + i * 200);
        });
        partyLater(function () { partyFloat(party.heroes[0], "💋"); }, 1500);
        addLove(20);
        // Mumlar bir süre sonra yeniden yanar: istediği kadar üfleyebilir
        partyLater(function () {
          if (!party.running) return;
          party.lit = true;
          party.cake.classList.remove("is-blown");
          party.cake.classList.add("is-ready");
          tone(660, .12, "triangle", .06); tone(990, .16, "triangle", .05, .1);
        }, 16000);
      }

      // Mama ver: kaplar çıkar, hayvanlar koşup yer
      function feedPets() {
        if (!party.running || party.feeding) return;
        party.feeding = true;
        $("partyFeed").disabled = true;
        var stage = $("partyStage");
        var spots = [[16, 88], [50, 92], [84, 88]];
        var bowls = spots.map(function (s) {
          var b = document.createElement("div");
          b.className = "party-bowl";
          b.innerHTML = PARTY_BOWL;
          b.style.left = s[0] + "%";
          b.style.top = s[1] + "%";
          stage.appendChild(b);
          return b;
        });
        tone(523, .1, "triangle", .07); tone(784, .14, "triangle", .07, .1);
        party.pets.forEach(function (pet, i) {
          pet.busy = true;
          var s = spots[i % 3];
          var ox = i < 3 ? -5 : 5;
          partyLater(function () { setPetTarget(pet, s[0] + ox, s[1] - 1); }, 200 + i * 120);
          partyLater(function () {
            pet.el.classList.add("is-eating");
            partyFloat(pet.el, "nom nom", "is-word");
            if (pet.def.sound && i % 2 === 0) pet.def.sound();
          }, 1900 + i * 120);
        });
        partyLater(function () { bowls.forEach(function (b) { b.classList.add("is-empty"); }); }, 5200);
        partyLater(function () {
          party.pets.forEach(function (pet) { pet.el.classList.remove("is-eating"); pet.busy = false; partyFloat(pet.el, "😋"); });
          bowls.forEach(function (b) { if (b.parentNode) b.parentNode.removeChild(b); });
          addLove(18);
          party.feeding = false;
          $("partyFeed").disabled = false;
        }, 6000);
      }

      // Nota spreyi: sahnenin bir köşesinde parlar, dokununca melodi çalar
      function spawnSpray() {
        if (!party.running) return;
        var stage = $("partyStage");
        if (stage.querySelectorAll(".party-spray").length >= 2) { partyLater(spawnSpray, 6000); return; }
        var b = document.createElement("button");
        b.type = "button";
        b.className = "party-spray";
        b.innerHTML = MAZE_OBJ_SVG.dye;
        b.setAttribute("aria-label", "Nota spreyi. Dokununca melodi çalar.");
        var side = Math.random() < .5;
        b.style.left = (side ? 5 + Math.random() * 14 : 81 + Math.random() * 14).toFixed(1) + "%";
        b.style.top = (42 + Math.random() * 20).toFixed(1) + "%";
        b.addEventListener("click", function () {
          if (b.dataset.got) return;
          b.dataset.got = "1";
          b.classList.add("is-got");
          try { stopBlueHair(); } catch (error) {}
          if (KL_GENEL) { playSprayHiss(); playNoteMelody(); } else playBlueHair();
          party.songUntil = Date.now() + 9000;
          haptic([30, 40, 30]);
          spawnBlueSplash(b);
          partySay(b, "🎵 La la la…");
          addLove(15);
          partyLater(function () { if (b.parentNode) b.parentNode.removeChild(b); }, 1900);
          partyLater(spawnSpray, 12000 + Math.random() * 8000);
        });
        stage.appendChild(b);
      }
      function spawnBlueSplash(el) {
        var r = el.getBoundingClientRect(), fr = $("partyFx").getBoundingClientRect();
        var x = r.left + r.width / 2 - fr.left, y = r.top + r.height / 2 - fr.top;
        for (var i = 0; i < 60; i += 1) {
          var a = Math.random() * Math.PI * 2, sp = 1 + Math.random() * 3.5;
          party.particles.push({ x: x, y: y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 1.5, life: 70 + Math.random() * 30, max: 100, c: ["#2bb6ff", "#7fd8ff", "#1f6fe0", "#ffffff"][i % 4], r: 2.6, kind: "spark", g: .06 });
        }
      }

      function launchBalloons(count) {
        var box = $("partyBalloons");
        for (var i = 0; i < count; i += 1) {
          var b = document.createElement("button");
          b.type = "button";
          b.className = "party-balloon";
          b.setAttribute("aria-label", "Balon. Patlatmak için dokun.");
          var col = PARTY_BALLOON_COLORS[Math.floor(Math.random() * PARTY_BALLOON_COLORS.length)];
          b.innerHTML = partyBalloonSvg(col);
          b.style.left = (4 + Math.random() * 92).toFixed(1) + "%";
          b.style.setProperty("--d", (7 + Math.random() * 5).toFixed(1) + "s");
          b.style.setProperty("--delay", (Math.random() * 2).toFixed(2) + "s");
          b.style.setProperty("--sway", Math.round(Math.random() * 40 - 20) + "px");
          b.style.setProperty("--s", (.75 + Math.random() * .5).toFixed(2));
          (function (bb, c) {
            bb.addEventListener("click", function () {
              if (bb.dataset.pop) return;
              bb.dataset.pop = "1";
              var r = bb.getBoundingClientRect(), fr = $("partyFx").getBoundingClientRect();
              for (var k = 0; k < 24; k += 1) {
                var a = Math.random() * Math.PI * 2, sp = 1 + Math.random() * 3;
                party.particles.push({ x: r.left + r.width / 2 - fr.left, y: r.top + r.height * .3 - fr.top, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, life: 50, max: 60, c: c, r: 2.4, kind: "spark", g: .08 });
              }
              noise(.08, 2500, .25);
              bb.classList.add("is-popped");
              addLove(3);
              partyLater(function () { if (bb.parentNode) bb.parentNode.removeChild(bb); }, 200);
            });
            bb.addEventListener("animationend", function (e) { if (e.target === bb && bb.parentNode) bb.parentNode.removeChild(bb); });
          })(b, col);
          box.appendChild(b);
        }
      }

      function showPartyLetter() {
        var card = $("partyCard");
        $("partyTitle").textContent = "Mutlu yıllar 💗";
        $("partySign").textContent = BIRTHDAY_SIGNATURE;
        $("partyLetter").classList.remove("is-new");
        var msg = $("partyMsg");
        msg.textContent = "";
        card.hidden = false;
        var text = BIRTHDAY_MESSAGE, n = 0;
        if (partyReduced()) { msg.textContent = text; return; }
        var tw = window.setInterval(function () {
          n += 2;
          msg.textContent = text.slice(0, n);
          if (n >= text.length) window.clearInterval(tw);
        }, 34);
        party.timers.push(tw);
      }

      // ---------- Tuval efektleri ----------
      var PARTY_FX_COLORS = ["#ff5f9e", "#ffd34d", "#2bb6ff", "#ff6a2b", "#b98bff", "#8fe08a", "#ffffff"];
      function partySize() { var cv = $("partyFx"); return { w: cv.clientWidth || window.innerWidth, h: cv.clientHeight || window.innerHeight }; }
      function spawnSparkles(n) {
        if (!party.running) return;
        var s = partySize();
        for (var i = 0; i < n; i += 1) party.particles.push({ x: Math.random() * s.w, y: Math.random() * s.h * .5, vx: 0, vy: .15, life: 60 + Math.random() * 40, max: 100, c: "#fff6c0", r: 1.6, kind: "spark" });
      }
      function spawnConfetti(n) {
        var s = partySize();
        for (var i = 0; i < n; i += 1) party.particles.push({ x: Math.random() * s.w, y: -10 - Math.random() * s.h * .3, vx: Math.random() * 1.6 - .8, vy: 1.4 + Math.random() * 2, life: 400, max: 400, c: PARTY_FX_COLORS[i % PARTY_FX_COLORS.length], r: 3 + Math.random() * 4, rot: Math.random() * 6, vr: Math.random() * .3 - .15, kind: "confetti" });
      }
      function launchRocket(heart) {
        if (partyReduced() || !party.running) return;
        var s = partySize();
        party.rockets.push({ x: s.w * (.12 + Math.random() * .76), y: s.h + 10, vy: -(s.h * .016 + Math.random() * 3), ty: s.h * (.12 + Math.random() * .3), c: PARTY_FX_COLORS[Math.floor(Math.random() * 6)], heart: heart === true });
        tone(220 + Math.random() * 80, .25, "sine", .02);
      }
      function explode(r) {
        var n = 46, heart = r.heart || Math.random() < .35;
        for (var i = 0; i < n; i += 1) {
          var a = (i / n) * Math.PI * 2, sp = 2.2 + Math.random() * 2.2, vx, vy;
          if (heart) {
            vx = Math.pow(Math.sin(a), 3) * 3.2;
            vy = -(13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a)) / 16 * 3.2;
          } else { vx = Math.cos(a) * sp; vy = Math.sin(a) * sp; }
          party.particles.push({ x: r.x, y: r.y, vx: vx, vy: vy, life: 70 + Math.random() * 30, max: 100, c: i % 5 === 0 ? "#ffffff" : r.c, r: 2.2, kind: "spark", g: .035 });
        }
        noise(.22, 300 + Math.random() * 300, .14);
        tone(90, .3, "triangle", .05);
      }
      function partyLoop() {
        var cv = $("partyFx");
        var ctx = cv.getContext("2d");
        var s = partySize();
        ctx.clearRect(0, 0, s.w, s.h);
        party.rockets = party.rockets.filter(function (r) {
          r.y += r.vy;
          ctx.fillStyle = r.c;
          ctx.fillRect(r.x - 1.5, r.y, 3, 7);
          ctx.fillStyle = "rgba(255,240,200,.5)";
          ctx.fillRect(r.x - 1, r.y + 7, 2, 10);
          if (r.y <= r.ty) { explode(r); return false; }
          return true;
        });
        party.particles = party.particles.filter(function (p) {
          p.life -= 1;
          if (p.life <= 0 || p.y > s.h + 20) return false;
          p.x += p.vx; p.y += p.vy;
          if (p.kind === "spark") { p.vy += p.g || 0; p.vx *= .985; p.vy *= .985; }
          else { p.rot += p.vr; p.vx += Math.sin(p.y * .02) * .03; }
          ctx.globalAlpha = Math.max(0, Math.min(1, p.life / (p.kind === "spark" ? p.max * .6 : 60)));
          ctx.fillStyle = p.c;
          if (p.kind === "confetti") {
            ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot);
            ctx.fillRect(-p.r / 2, -p.r, p.r, p.r * 2 * Math.abs(Math.cos(p.rot * 2)) + 1);
            ctx.restore();
          } else {
            ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
          }
          return true;
        });
        ctx.globalAlpha = 1;
        if (party.particles.length > 1400) party.particles.splice(0, party.particles.length - 1400);
        if (party.running) party.raf = window.requestAnimationFrame(partyLoop);
      }

      $("partyFeed").addEventListener("click", feedPets);
      $("partyStage").addEventListener("click", function (e) {
        if (e.target.closest && e.target.closest("button")) return;
        var r = $("partyStage").getBoundingClientRect();
        walkTo((e.clientX - r.left) / r.width * 100, (e.clientY - r.top) / r.height * 100 + 8);
      });
      document.addEventListener("keydown", function (e) {
        if ($("ovParty").hidden || !party.running) return;
        var k = e.key.toLowerCase();
        var m = { arrowleft: [-3, 0], a: [-3, 0], arrowright: [3, 0], d: [3, 0], arrowup: [0, -3], w: [0, -3], arrowdown: [0, 3], s: [0, 3] }[k];
        if (m) { e.preventDefault(); window.clearInterval(party.walkI); moveMe(m[0], m[1]); }
        if (k === " " || k === "enter") { if (document.activeElement && document.activeElement.tagName === "BUTTON") return; e.preventDefault(); blowCandles(); }
      });
      $("partyLetter").addEventListener("click", showPartyLetter);
      $("partyCardClose").addEventListener("click", function () { $("partyCard").hidden = true; });
      $("partyPlay").addEventListener("click", function () { closeParty("play"); });
      $("partyHome").addEventListener("click", function () { closeParty("title"); });
      $("partyClose").addEventListener("click", function () { closeParty("title"); });
      showBirthday = startParty;
