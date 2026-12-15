      // ---------- Karakter tepkileri ve kampanya anlatısı (L17.3, L18.3–L18.4) ----------
      // Stilden bağımsız: 7 karakter stilinin çizim koduna dokunmaz; yalnız kahramanın canlandırma durumunu (yön, sıkışma,
      // zıplama, göz kırpma) kısa süreliğine yönlendirir; kampanya olaylarını da mevcut erişilebilir balonlarla anlatır.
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
          "#mazeGrid .kl-balon-hikaye{display:grid;gap:.22em;left:clamp(124px,calc((var(--ax,0) + .5) * 100% / var(--maze-columns)),calc(100% - 124px));top:calc((var(--ay,0) + .5) * 100% / var(--maze-columns));transform:translate(-50%,-155%);width:max-content;max-width:min(42vw,220px);padding:.5em .65em;font-size:clamp(10px,2.4vw,14px);line-height:1.25;text-align:center;white-space:normal;animation-duration:4.8s}" +
          "#mazeGrid .kl-balon-hikaye.kl-balon-alt{transform:translate(-50%,.45em)}" +
          "#mazeGrid .kl-balon-hikaye.kl-balon-alt::before,#mazeGrid .kl-balon-hikaye.kl-balon-alt::after{top:-.32em;bottom:auto}" +
          "#mazeGrid .kl-balon-hikaye strong{font-size:.84em;letter-spacing:.04em;text-transform:uppercase;color:#76533a}" +
          "#mazeGrid .maze-shadow-echo{position:absolute;left:calc(var(--wx,0) * 100% / var(--maze-columns));top:calc(var(--wy,0) * 100% / var(--maze-columns));width:calc(100% / var(--maze-columns));height:calc(100% / var(--maze-columns));opacity:0;transition:left .7s cubic-bezier(.2,.8,.25,1),top .7s cubic-bezier(.2,.8,.25,1),opacity .3s;pointer-events:none}" +
          "#mazeGrid .maze-shadow-echo:not(.is-hidden){opacity:.82}" +
          "#mazeGrid .maze-shadow-echo i{position:absolute;inset:0 8% 2%;border-radius:55% 48% 42% 42% / 56% 55% 42% 42%;background:radial-gradient(ellipse at 48% 46%,#fff1c8 0 7%,#ddc6ff 20%,#a58aee 43%,rgba(98,73,166,.82) 68%,rgba(56,44,94,0) 86%);filter:drop-shadow(0 0 7px rgba(220,190,255,.95)) drop-shadow(0 0 12px rgba(112,91,197,.8));animation:maze-wisp-float 1.4s ease-in-out infinite alternate}" +
          "#mazeGrid .maze-shadow-echo b{position:absolute;left:29%;right:29%;top:38%;height:12%;background:radial-gradient(circle at 20% 50%,#fff8d8 0 30%,transparent 36%),radial-gradient(circle at 80% 50%,#fff8d8 0 30%,transparent 36%);filter:drop-shadow(0 0 4px #e3d2ff)}" +
          "#mazeGrid .maze-shadow-echo.is-fleeing{transition-duration:.55s}" +
          "@keyframes kl-balon{0%{opacity:0;scale:.4}12%{opacity:1;scale:1.12}22%{scale:1}80%{opacity:1}100%{opacity:0;translate:0 -.6em}}" +
          "@media (prefers-reduced-motion:reduce){#mazeGrid .kl-balon{animation:kl-balon-sade 1.7s linear forwards}#mazeGrid .maze-shadow-echo,#mazeGrid .maze-shadow-echo i{animation:none;transition:none}@keyframes kl-balon-sade{0%,85%{opacity:1}100%{opacity:0}}}";
        document.head.appendChild(st);
      }
      // Kahramanın üstünde balon; kahraman yürürse balon da izler
      function tepkiBalon(actor, txt, duration, kind) {
        if (!actor || !mazeGrid || !actor.isConnected) return;
        tepkiStil();
        var old = actor.__klBalon; if (old && old.isConnected) old.remove();
        var b = document.createElement("span"); b.className = "kl-balon" + (kind === "story" ? " kl-balon-hikaye" : "");
        if (kind === "story") {
          var speaker = document.createElement("strong"), words = document.createElement("span");
          speaker.textContent = txt.speaker; words.textContent = txt.text;
          b.appendChild(speaker); b.appendChild(words);
          if (Number(actor.style.getPropertyValue("--ay")) < 2.5) b.classList.add("kl-balon-alt");
          b.setAttribute("role", "status"); b.setAttribute("aria-live", "polite");
        } else { b.setAttribute("aria-hidden", "true"); b.textContent = txt; }
        b.__actor = actor; actor.__klBalon = b;
        b.style.setProperty("--ax", actor.style.getPropertyValue("--ax")); b.style.setProperty("--ay", actor.style.getPropertyValue("--ay"));
        mazeGrid.appendChild(b);
        window.setTimeout(function () { if (b.isConnected) b.remove(); }, duration || 1800);
      }
      function tepkiBalonIzle() {
        if (!mazeGrid) return;
        Array.prototype.forEach.call(mazeGrid.querySelectorAll(".kl-balon"), function (b) {
          var ac = b.__actor; if (!ac || !ac.isConnected) { b.remove(); return; }
          var x = ac.style.getPropertyValue("--ax"), y = ac.style.getPropertyValue("--ay");
          if (b.style.getPropertyValue("--ax") !== x) b.style.setProperty("--ax", x);
          if (b.style.getPropertyValue("--ay") !== y) {
            b.style.setProperty("--ay", y);
            if (b.classList.contains("kl-balon-hikaye")) b.classList.toggle("kl-balon-alt", Number(y) < 2.5);
          }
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
      var HIKAYE_OLAYLARI = [
        [
          { kisi: "gunes", soz: "Anahtarın ışığı bir an gölgeyi de aydınlattı." },
          { kisi: "bulut", soz: "Birbirimizi göremiyoruz; ama yol hâlâ ortak." },
          { kisi: "gunes", soz: "Durmak da bir hamle. Birlikte düşünelim." },
          { kisi: "bulut", soz: "Son parça yerine oturdu. Yıldız yolu belirginleşti." },
          { kisi: "gunes", soz: "Kalp yakında. Bu sefer birbirimizi bekleyelim." },
          { kisi: "bulut", soz: "Şurada bir ışık kıpırdadı; göz açıp kapayıncaya dek kayboldu." }
        ],
        [
          { kisi: "bulut", soz: "Anahtar bizde; bu kez kapıyı birlikte açacağız." },
          { kisi: "gunes", soz: "Uzak düştük, ama birbirimizin izini kaybetmedik." },
          { kisi: "bulut", soz: "Acele etmeyelim. Önce birbirimizi dinleyelim." },
          { kisi: "gunes", soz: "Son parça da tamam. Kırgınlığımız yolu kapatamayacak." },
          { kisi: "bulut", soz: "Bir adım kaldı. Aynı anda ilerleyelim." },
          { kisi: "gunes", soz: "Bu gölge, ayrı yürüdüğümüzde daha da koyulaşıyor." }
        ],
        [
          { kisi: "gunes", soz: "Bu anahtar tanıdık bir anıyı hatırlatıyor." },
          { kisi: "bulut", soz: "Bizi izlemiyor; sanki bizi hatırlıyor." },
          { kisi: "gunes", soz: "Bir çıkış göremiyorsak, birlikte başka yol arayalım." },
          { kisi: "bulut", soz: "Bütün parçalar burada. Bu anı artık eksik değil." },
          { kisi: "gunes", soz: "Kalbe yaklaştıkça geçmiş de belirginleşiyor." },
          { kisi: "bulut", soz: "Bu izler… bizim unuttuğumuz anlardan." }
        ],
        [
          { kisi: "bulut", soz: "Anahtarın ışığı artık tek bir anıya ait değil." },
          { kisi: "gunes", soz: "Bu kez aramızdaki mesafe korkutmuyor." },
          { kisi: "bulut", soz: "Birlikte durup düşünmek de ilerlemek sayılır." },
          { kisi: "gunes", soz: "Son parça tamam. Bu yıldız hepimizin." },
          { kisi: "bulut", soz: "Kalp burada; bu kez kimseyi geride bırakmayacağız." },
          { kisi: "gunes", soz: "Kaçmadı. Sanırım yanımıza gelmemizi bekliyor." }
        ]
      ];
      var HIKAYE_OLAY_ADLARI = ["anahtar", "uzaklik", "duraksama", "son-parca", "kalp-yakin", "golge"];
      function hikayeUygun(g) {
        return Boolean(g && !g.complete && !g.race && (g.kind === "campaign" || g.kind === "coop" || g.kind === "adv") &&
          g.level >= 1 && g.level <= 200 && store.story !== false);
      }
      function hikayePerde(g) { return Math.min(3, Math.floor((g.level - 1) / 50)); }
      function hikayeOlayAnahtari(g, olay) { return "p" + hikayePerde(g) + ":" + olay; }
      function hikayeGorulenler() {
        if (!store.storyBeats || typeof store.storyBeats !== "object") store.storyBeats = {};
        return store.storyBeats;
      }
      function hikayeBalon(g, olay, actor) {
        var i = HIKAYE_OLAY_ADLARI.indexOf(olay), perde = hikayePerde(g);
        if (i < 0 || !HIKAYE_OLAYLARI[perde] || !actor) return false;
        var anahtar = hikayeOlayAnahtari(g, olay), gorulen = hikayeGorulenler();
        if (gorulen[anahtar]) return false;
        var satir = HIKAYE_OLAYLARI[perde][i];
        var tur = /(?:^|\s)hero-(bulut|gunes)(?:\s|$)/.exec(actor.className || "");
        gorulen[anahtar] = true;
        saveStore();
        g.storyBeatAt = Date.now();
        tepkiBalon(actor, { speaker: NM(tur ? tur[1] : satir.kisi), text: satir.soz }, 4800, "story");
        return true;
      }
      function hikayeAktor(g, kisi) {
        var h = (g.heroes || []).filter(function (hero) { return hero.type === kisi && hero.els; })[0] || (g.heroes || []).filter(function (hero) { return hero.els; })[0];
        return h && h.els ? h.els.actor : null;
      }
      function hikayeGolgeHazirla(g) {
        if (g.storyCameo || g.level % 10 !== 5 || !g.grid || !g.objects || !g.start || !g.goal) return;
        var dist = {}, queue = [g.start], key = function (x, y) { return x + "," + y; };
        dist[key(g.start.x, g.start.y)] = 0;
        for (var qi = 0; qi < queue.length; qi += 1) {
          var p = queue[qi], d = dist[key(p.x, p.y)];
          [[0, -1], [1, 0], [0, 1], [-1, 0]].forEach(function (v) {
            var x = p.x + v[0], y = p.y + v[1], k = key(x, y);
            if (g.grid[y] && g.grid[y][x] === 0 && !(k in dist)) { dist[k] = d + 1; queue.push({ x: x, y: y }); }
          });
        }
        var candidates = Object.keys(dist).filter(function (k) {
          var p = k.split(","), x = Number(p[0]), y = Number(p[1]), d = dist[k];
          return d >= 4 && d <= 8 && !g.objects[k] && !(x === g.goal.x && y === g.goal.y);
        }).sort();
        if (!candidates.length) return;
        var selected = candidates[(Math.abs(Number(g.seed) || 0) + g.level * 17) % candidates.length].split(",");
        var origin = { x: Number(selected[0]), y: Number(selected[1]) }, originDist = dist[key(origin.x, origin.y)];
        var exits = [[0, -1], [1, 0], [0, 1], [-1, 0]].map(function (v) {
          var x = origin.x + v[0], y = origin.y + v[1], k = key(x, y);
          return g.grid[y] && g.grid[y][x] === 0 && !g.objects[k] && dist[k] > originDist ? { x: x, y: y, d: dist[k] } : null;
        }).filter(Boolean).sort(function (a, b) { return b.d - a.d; });
        g.storyCameo = { x: origin.x, y: origin.y, exit: exits[0] || origin, fled: false, el: null };
      }
      function hikayeGolgeCiz(g) {
        var c = g.storyCameo;
        if (!c || !g.board || !g.board.petLayer) return;
        if (!c.el) {
          c.el = document.createElement("span");
          c.el.className = "maze-shadow-echo is-hidden";
          c.el.setAttribute("aria-hidden", "true");
          c.el.innerHTML = "<i></i><b></b>";
          g.board.petLayer.appendChild(c.el);
        }
        var x = c.fled ? c.exit.x : c.x, y = c.fled ? c.exit.y : c.y;
        c.el.style.setProperty("--wx", x); c.el.style.setProperty("--wy", y);
        c.el.style.setProperty("--ax", x); c.el.style.setProperty("--ay", y);
        var visible = Boolean(g.explored[y] && g.explored[y][x]) || Boolean(c.fled && Date.now() - c.fledAt < 720);
        c.el.classList.toggle("is-hidden", !visible);
        if (visible && !c.fled && Math.abs(g.player.x - c.x) + Math.abs(g.player.y - c.y) <= 2) {
          c.fled = true;
          c.fledAt = Date.now();
          c.el.classList.add("is-fleeing");
          showMazeFloatText("✦", c.x, c.y, "gold");
        }
        if (c.fled) hikayeOlay(g, "golge");
      }
      function hikayeOlay(g, olay) {
        if (g.online && g.online.role === "guest") return false;
        if (Date.now() - (g.storyBeatAt || 0) < 25000) return false;
        var actor = hikayeAktor(g, olay === "uzaklik" || olay === "son-parca" ? "bulut" : "gunes");
        if (!hikayeBalon(g, olay, actor)) return false;
        if (g.online && g.online.role === "host") sendPx({ k: "sb", e: olay, l: g.level });
        return true;
      }
      function hikayeOlayTetikle(g) {
        if (!hikayeUygun(g)) return;
        var now = Date.now();
        if (g.duo && g.heroes && g.heroes.length > 1) {
          var apart = Math.abs(g.heroes[0].x - g.heroes[1].x) + Math.abs(g.heroes[0].y - g.heroes[1].y) >= 6;
          if (apart) { if (!g.storyApartAt) g.storyApartAt = now; }
          else g.storyApartAt = 0;
          if (g.storyApartAt && now - g.storyApartAt >= 25000 && hikayeOlay(g, "uzaklik")) g.storyApartAt = 0;
        }
        if (g.keys > 0) hikayeOlay(g, "anahtar");
        if (g.wallHits >= 4) hikayeOlay(g, "duraksama");
        if (g.totalShards > 0 && g.shards >= g.totalShards) hikayeOlay(g, "son-parca");
        if (!g.heartCollected && g.goal && Math.abs(g.player.x - g.goal.x) + Math.abs(g.player.y - g.goal.y) <= 2) hikayeOlay(g, "kalp-yakin");
        hikayeGolgeHazirla(g);
        hikayeGolgeCiz(g);
      }
      function hikayeOlayOku(pr) {
        var px = pr && pr.px, g = mazeGame;
        if (!px || px.k !== "sb" || !hikayeUygun(g) || !g.online || g.online.role !== "guest" || Number(px.l) !== g.level) return;
        hikayeBalon(g, String(px.e || ""), hikayeAktor(g, "gunes"));
      }
      (function tepkiInit() {
        var baseUpdate = hdUpdate;
        hdUpdate = function (a, cx, cy, cell, dt, actor) {
          baseUpdate(a, cx, cy, cell, dt, actor);
          try { tepkiTick(a, cell, dt, actor); } catch (e) {}
          // çift tepkisi ve balon izleme saniyede 10 kez (hdHeroes DOM sorgusu her karede yapılmaz; L15 hız kuralı)
          var t = performance.now();
          if (t - (TEPKI.last || 0) > 100) { TEPKI.last = t; try { tepkiCift(); tepkiBalonIzle(); } catch (e) {} hikayeOlayTetikle(mazeGame); }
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
        readPing = function (pr) { baseRead(pr); try { ifadeOku(pr); hikayeOlayOku(pr); } catch (e) {} };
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
      window.setTimeout(function () { if (window.__kl) window.__kl.tepki = { durum: TEPKI, ciz: function () { renderMazeGrid(); }, gonder: ifadeGonder, oku: ifadeOku, balon: tepkiBalon, hikaye: hikayeOlayTetikle, hikayeOku: hikayeOlayOku }; }, 0);
