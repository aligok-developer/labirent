      // ===================================================================
      // 👫 BİRLİKTE OYNA — aynı cihazda ya da online (iki ayrı cihazdan)
      // Online: oda kuran "ev sahibi" oyunu yönetir; arkadaşın hamleleri ona
      // gider, o da oyunun durumunu arkadaşa yollar. Haritayı iki taraf da aynı
      // tohumdan üretir, böylece ikisinde de birebir aynı labirent oluşur.
      // ===================================================================
      var screenCoop = $("screenCoop");
      // ---------- İki kişilik kampanya: 10 dünya × 10 bölüm ----------
      var COOP_WORLDS = [
        { id: 1, name: "El Ele", short: "El Ele", icon: "🤝", theme: "temple", intro: "Biri pembe plakada beklerken diğeri kapıdan geçer. Sırayla, el ele!",
          names: ["İlk Adım", "Pembe Plaka", "Sırayla Geçiş", "Kıvılcım", "Islak Eller", "Çift Kapı", "Buz Kırıcı", "Ortak Anahtar", "Güven", "El Ele Zirve"] },
        { id: 2, name: "Alev ile Damla", short: "Alev", icon: "🔥", theme: "duo", intro: "Güneş alevlerden geçer; Bulut kovayla söndürür. Güneş suya giremez!",
          names: ["Alev Perdesi", "Kova Zinciri", "Islak Yol", "Yangın Koridoru", "Sıcak Buhar", "Su Taşıyıcı", "Alev Labirenti", "Fıskiye Dansı", "Kor ve Damla", "Ateş Kalbi"] },
        { id: 3, name: "Buz ve Alev", short: "Buz", icon: "❄️", theme: "ice", intro: "Buz bloklarını yalnızca Güneş eritir; buzda bir şeye çarpana kadar kayarsınız.",
          names: ["Kaygan Zemin", "Buz Duvarı", "Eriyen Kapılar", "Kızak", "Donmuş Göl", "Buz Sarayı", "Sıcak Nefes", "Çığ", "Kar Tanesi", "Buzul Kalbi"] },
        { id: 4, name: "Rock Festivali", short: "Rock", icon: "🎸", theme: "rock", intro: "Kulis anahtarları, duman makineleri ve sahne kapıları. Rock'n'roll!",
          names: ["Sahne Arkası", "Kulis Anahtarı", "Ses Kontrolü", "Amfi Ateşi", "Duman Makinesi", "Bas Solo", "Kalabalık", "Gitar Teli", "Bis!", "Final Konseri"] },
        { id: 5, name: "Şehir Buluşması", short: "Şehir", icon: "🐈", theme: "sehir", intro: "Şehirde zamanlı turnikeler ve kayıp kediler. Buluşma meydanda!",
          names: ["Meydan", "Yokuş", "Turnike", "Köprü", "Çarşı", "Sokak Kedileri", "Kütüphane", "Fırın Kuyruğu", "Gece Pazarı", "Şehir Akşamı"] },
        { id: 6, name: "Gölge Ormanı", short: "Orman", icon: "🌲", theme: "forest", intro: "Karanlık daha yoğun; gölgeler ve ateş ruhları dolaşıyor. Birbirinizi kaybetmeyin.",
          names: ["Alacakaranlık", "Fısıltılar", "Ateş Böcekleri", "Kayıp Patika", "Gölge Avcısı", "Sisli Dere", "Baykuş Tepesi", "Kök Labirenti", "Ay Işığı", "Orman Kalbi"] },
        { id: 7, name: "Portal Çılgınlığı", short: "Portal", icon: "🌀", theme: "portal", intro: "Mor portallar sizi labirentin öbür ucuna atar. Kim nereye düştü?",
          names: ["İlk Işınlanma", "Mor Kapı", "Ters Yüz", "Yıldız Geçidi", "Zaman Kayması", "Ayna Dünyası", "Çift Portal", "Boşluk", "Kuantum Kalp", "Sonsuz Döngü"] },
        { id: 8, name: "Kristal Kalpler", short: "Kristal", icon: "🔮", theme: "crystal", intro: "Zifiri karanlık; ışık kristalleri fenerinizi büyütür ve gölgeleri dondurur.",
          names: ["Işık Kırılması", "Kristal Mağara", "Karanlık Fener", "Parıltı", "Gökkuşağı", "Prizma", "Ametist", "Elmas Damarı", "Işık Yolu", "Kristal Kalp"] },
        { id: 9, name: "Fırtına", short: "Fırtına", icon: "⚡", theme: "chaos", intro: "Her şey bir arada: kapılar, alevler, buz, ruhlar ve zamanlı plakalar.",
          names: ["Şimşek", "Rüzgâr", "Sağanak", "Dolu", "Kasırga Gözü", "Yıldırım", "Gök Gürültüsü", "Fırtına Öncesi", "Kaos", "Fırtınanın Kalbi"] },
        { id: 10, name: "Büyük Final", short: "Final", icon: "🏆", theme: "heart", intro: "Son dünya. En zor labirentler, en büyük buluşma.",
          names: ["Söz", "Cesaret", "Hatıralar", "Yol Arkadaşı", "Uzaklar Yakın", "Buluşma", "İki Kahraman", "Sonsuz Yol", "Fenerler", "Final"] }
      ];
      function coopFeatures(w, i) {
        var a = function (n) { return i >= n ? 1 : 0; };
        switch (w) {
          case 1: return { hgates: 1 + a(5), fires: a(3), iceblocks: a(7), keys: a(9) };
          case 2: return { hgates: 1 + a(6), fires: 2 + a(5), iceblocks: 1, vents: a(8) * 2 };
          case 3: return { hgates: 2, iceblocks: 2 + a(6), ice: 2 + Math.floor(i / 3), fires: 1 + a(7) };
          case 4: return { hgates: 2, keys: 1 + a(5), vents: 2 + a(4) + a(8), iceblocks: 1, fires: 1 };
          case 5: return { hgates: 2 + a(8), plates: 1 + a(6), keys: 1, fires: 2, iceblocks: 1, cats: 1 };
          case 6: return { hgates: 2, shadows: 1 + a(6), wisps: 1 + a(4), iceblocks: 2, fires: 2 };
          case 7: return { hgates: 2 + a(7), portals: 1 + a(5), keys: 1, iceblocks: 2, vents: 2, fires: 1 };
          case 8: return { hgates: 3, crystals: 1, shadows: 1, plates: 1, iceblocks: 2, fires: 2, wisps: a(5) };
          case 9: return { hgates: 3, keys: 2, fires: 2 + a(5), iceblocks: 2, vents: 3, wisps: 2, plates: 1, shadows: a(6) };
          default: return { hgates: 3, keys: 2, fires: 3, iceblocks: 3, vents: 3, plates: 1 + a(6), shadows: 1, wisps: 1 + a(5), portals: a(8) };
        }
      }
      var FEATURE_WORDS = { hgates: "pembe kapı", fires: "alev", iceblocks: "buz bloğu", keys: "anahtarlı kapı", vents: "fıskiye", ice: "buz", plates: "zamanlı plaka", shadows: "gölge", wisps: "ateş ruhu", portals: "portal", crystals: "ışık kristali" };
      var coopStageCache = {};
      function getCoopStage(level) {
        level = Math.max(1, Math.min(100, Number(level) || 1));
        if (coopStageCache[level]) return coopStageCache[level];
        var w = Math.ceil(level / 10), i = level - (w - 1) * 10;
        var world = COOP_WORLDS[w - 1];
        var f = coopFeatures(w, i);
        f.shards = 3;
        var parts = Object.keys(FEATURE_WORDS).filter(function (k) { return f[k]; }).map(function (k) { return f[k] + " " + FEATURE_WORDS[k]; });
        var intro = (i === 1 ? world.intro + " " : "") + "Bu bölümde: " + parts.join(", ") + ".";
        if (level === 100) intro = "Yüzüncü iki kişilik bölüm. Kalbe birlikte ulaşın… büyük final sizi bekliyor! 🏆";
        var st = { name: world.names[i - 1], intro: intro, f: f, duo: true, theme: world.theme, coop: true };
        if (w === 6 || w === 8 || (w === 10 && i >= 6)) st.darker = true;
        coopStageCache[level] = st;
        return st;
      }
      var baseGetMazeStage = getMazeStage;
      // İki kişilik oyun açıkken bölüm bilgisi bu kampanyadan gelir
      getMazeStage = function (level) {
        var st = coopActive ? getCoopStage(level) : baseGetMazeStage(level);
        if (!st || (NM("bulut") === "Bulut" && NM("gunes") === "Güneş")) return st;
        var cp = Object.assign({}, st);
        cp.name = TX(st.name); cp.intro = TX(st.intro);
        return cp;
      };
      // Yüzen yazılar ve ekran okuyucu duyuruları da verilen isimleri kullansın
      var txFloat = showMazeFloatText;
      showMazeFloatText = function (text, x, y, tone) { return txFloat(TX(text), x, y, tone); };
      var txAnnounce = announceMaze;
      announceMaze = function (text) { return txAnnounce(TX(text)); };

      function startCoop(level, opts) {
        opts = opts || {};
        endless = null;
        level = Math.max(1, Math.min(100, Number(level) || 1));
        startRun({ kind: "coop", stage: level, sizeLevel: level, seed: opts.seed || (1 + Math.floor(Math.random() * 2147483000)), mode: opts.mode, online: opts.online || null });
        var g = mazeGame;
        if (!g) return;
        if (g.online) {
          g.activeHero = g.online.myIdx;
          heroUse(g.online.myIdx);
          var me = NM(g.online.myIdx === 0 ? "bulut" : "gunes");
          var other = NM(g.online.myIdx === 0 ? "gunes" : "bulut");
          $("touchHint").textContent = "Online: sen " + me + " · arkadaşın " + other + ". Kalpte buluşun!";
          $("btnRestart").hidden = g.online.role === "guest";
          syncSwapButton();
          renderMazeGrid();
        } else {
          $("btnRestart").hidden = false;
        }
        if (opts.race) {
          setupRace(g, opts.seed);
          if (g.banner && g.banner.children.length >= 3) {
            g.banner.children[0].textContent = g.bannerKicker;
            g.banner.children[1].textContent = "Kalp Avı";
            g.banner.children[2].textContent = "60 saniye! Kalpleri topla; en çok toplayan ya da " + RACE_TARGET + " kalbe ilk ulaşan kazanır.";
            if (g.banner.children[3]) g.banner.children[3].textContent = NM("bulut") + " – " + NM("gunes");
          }
        }
      }
      function coopNext(level, race) {
        if (!race && Number(level) > 100) {
          if (online.role === "host" && online.partner) onlineStartAdv(Math.max(101, Math.min(200, Number(level))));
          return;
        }
        if (online.role === "host" && online.partner) onlineStartLevel(level, race);
        else if (online.role === "guest" && online.partner) return;
        // Odadayken arkadaş henüz bağlanmadıysa yerel oyun başlatma (L15: arkadaş lobide beklerken ev sahibi tek başına oynuyordu)
        else if (online.role) showCoopToast(online.role === "host" ? "Arkadaşın odaya katılınca bölüm ikinizde birden başlar" : "Odaya bağlanınca ev sahibi bölümü seçecek");
        else startCoop(level, { race: Boolean(race) });
      }
      // ---------- 🏁 Kalp Avı: 60 saniyelik mini yarış ----------
      var RACE_TARGET = 12;
      function setupRace(g, seed) {
        var real = Math.random;
        if (seed) Math.random = mulberry32((seed * 7 + 13) >>> 0);
        try {
          g.race = { scores: [0, 0], target: RACE_TARGET };
          g.objects = {}; g.vents = []; g.wisps = []; g.shadows = [];
          g.totalShards = 0; g.timeLimit = 60; g.moveLimit = 99999; g.par = 99999; g.noContinue = true; g.hintsLeft = 0;
          g.cat = null; g.dog = null;
          for (var y = 0; y < g.size; y += 1) for (var x = 0; x < g.size; x += 1) g.explored[y][x] = true;
          for (var i = 0; i < 5; i += 1) raceSpawnHeart();
        } finally { Math.random = real; }
        g.bannerKicker = "KALP AVI · " + RACE_TARGET + " KALP KAZANIR";
        $("gameKicker").textContent = (g.online ? "ONLINE · " : "") + "KALP AVI · 60 SN";
        $("gameStageName").textContent = "Kalp Avı";
        $("touchHint").textContent = "Yarış! En çok kalbi toplayan kazanır · " + RACE_TARGET + " kalbe ulaşan anında kazanır.";
        try { resetToasts(); } catch (error) {}
        renderMazeGrid(); updateMazeHud(); syncHintButton();
      }
      function raceLevel() { return 21 + Math.floor(Math.random() * 30); }
      function goCoop() {
        wakeSignalServer();
        fetchIceServers();
        window.setTimeout(function () { if (online.api && online.api.isSignal && !online.role) pollNearby(); }, 0);
        stopMazeActivity();
        mazeGame = null;
        coopActive = false;
        overlays.forEach(closeOverlay);
        renderCoop();
        showScreen(screenCoop);
      }

      // ---------- Online durum ----------
      var online = {
        api: null, room: null, role: null, code: null, ch: store.skin === "gunes" ? "gunes" : "bulut",
        partner: null, partnerSeen: false, unsub: [], lobbyUnsub: null, rooms: [],
        sid: Math.random().toString(36).slice(2, 10), inSeq: 0, inQ: [],
        lastInSeq: 0, lastInSid: null, pending: [],
        ep: 0, curEp: 0, fx: [], fxSeq: 0, lastFx: 0, end: null, lastSt: "", stTimer: null, guestTimer: null,
        hugShown: false, replaying: false, status: "init", error: "", reconnectTimer: null, reconnecting: false,
        joinToken: 0, reconnectTries: 0, rtt: 0, lastLv: null, snapN: 0, lastSig: "", lastSendAt: 0, lastFullAt: 0, sentKeys: null,
        lastSnapN: 0, lastSnapH: "", ackIn: 0, lastDoneSeq: 0, pred: [], predBlock: 0
      };
      // Oturum kimliği: aynı sekme yeniden bağlanınca sunucu eski (kopmuş) bağlantının yerine koyar
      function sessGet(k) { try { return window.sessionStorage.getItem(k); } catch (e) { return null; } }
      function sessSet(k, v) { try { if (v == null) window.sessionStorage.removeItem(k); else window.sessionStorage.setItem(k, v); } catch (e) {} }
      var ONLINE_PID = sessGet("kl.pid");
      if (!/^[a-z0-9]{12,40}$/.test(ONLINE_PID || "")) {
        ONLINE_PID = (Math.random().toString(36).slice(2) + Math.random().toString(36).slice(2) + "000000000000").slice(0, 20);
        sessSet("kl.pid", ONLINE_PID);
      }
      function savedRoom() {
        try { var r = JSON.parse(sessGet("kl.room") || "null"); if (r && /^[A-Z0-9]{4}$/.test(r.code) && (r.role === "host" || r.role === "guest")) return r; } catch (e) {}
        return null;
      }
      // ---------- Davet bağlantısı ----------
      var PUBLIC_URL = "https://aligok-developer.github.io/labirent/";
      function inviteUrl(code) {
        var base = PUBLIC_URL;
        try {
          var l = window.location;
          if (/^https?:$/.test(l.protocol) && !/claude|anthropic/i.test(l.hostname)) base = l.origin + l.pathname;
        } catch (e) {}
        return base + "#oda=" + code;
      }
      function readInviteCode() {
        var m = /(?:^#|[#&])oda=([A-Za-z0-9]{4})(?![A-Za-z0-9])/.exec(String(window.location.hash || ""));
        return m ? m[1].toUpperCase() : null;
      }
      function clearInviteHash() {
        try { if (/oda=/.test(window.location.hash || "")) window.history.replaceState(window.history.state, "", window.location.pathname + window.location.search); } catch (e) {}
      }
      var pendingInvite = readInviteCode();
      var ROOM_ALPHABET = "ABCDEFGHJKLMNPRSTUVYZ23456789";
      function makeRoomCode() {
        var s = "";
        for (var i = 0; i < 4; i += 1) s += ROOM_ALPHABET.charAt(Math.floor(Math.random() * ROOM_ALPHABET.length));
        return s;
      }
      // L15: "Oda kur" anında olsun. Birlikte Oyna ekranı açılınca bir oda kodu önden seçilir ve onun aktarıcı
      // bağlantısı arka planda açılır (TLS + Durable Object ~0,45 sn). "Oda kur"a basınca bu hazır bağlantı kullanılır.
      // 55 sn kullanılmazsa kapanır; ekran yeniden çizilince yenisi açılır.
      var onSoket = null;
      function onSoketHazirla() {
        try {
          if (onSoket || online.role || !window.WebSocket || typeof SIGNAL_URL !== "string") return;
          if (!online.api || !online.api.isSignal) return;
          // Yerel sayfa gerçek sunucuya önden bağlanmaz (testler; uyandırma kuralıyla aynı). Testlerin yerel aktarıcısına bağlanır.
          var yerelSayfa = /^(localhost|127\.0\.0\.1|\[::1\])$/i.test(window.location.hostname);
          if (yerelSayfa && !/^wss?:\/\/(localhost|127\.0\.0\.1|\[::1\])[:/]/i.test(SIGNAL_URL)) return;
          var code = makeRoomCode(), name = "kl-" + code.toLowerCase();
          var ws = new WebSocket(SIGNAL_URL + "?room=" + encodeURIComponent(name));
          var me = { code: code, name: name, ws: ws };
          var bitir = function () { if (onSoket === me) onSoket = null; };
          ws.onclose = bitir; ws.onerror = bitir;
          me.timer = window.setTimeout(function () { if (onSoket === me) { onSoket = null; try { ws.close(); } catch (e) {} } }, 55000);
          onSoket = me;
        } catch (e) { onSoket = null; }
      }
      function onSoketAl(name) {
        var o = onSoket;
        if (!o) return null;
        onSoket = null; window.clearTimeout(o.timer);
        if (o.name !== name) { try { o.ws.onclose = null; o.ws.close(); } catch (e) {} return null; }  // başka odaya katılıyoruz: gerek kalmadı
        if (o.ws.readyState !== 0 && o.ws.readyState !== 1) return null;
        o.ws.onclose = null; o.ws.onerror = null;
        return o.ws;
      }
      var roomApiPromise = null;
      // Relay: Cloudflare Workers + Durable Objects (sıfır uyku, Türkiye kenar sunucusu ~40 ms) + Cloudflare TURN.
      var SIGNAL_URL = "wss://labirent-relay.betteraligok.workers.dev";
      var SIGNAL_WAKE_URL = "https://labirent-relay.betteraligok.workers.dev/healthz", signalWakePromise = null, signalWakeAt = 0;
      var SIGNAL_ICE_URL = SIGNAL_URL.replace(/^ws/, "http").replace(/\/$/, "") + "/ice";
      var signalIce = null, signalIceAt = 0, signalIcePromise = null, signalEdgeMode = "";
      // Firefox: "beş ya da daha çok STUN/TURN adresi aday aramayı yavaşlatır" → en çok 4 adres.
      // Öncelik: tek STUN, TURN UDP 3478, TURN TCP 3478, TURNS 443 (güvenlik duvarlarından en kolay geçen).
      function trimIce(list) {
        if (!Array.isArray(list)) return list;
        var flat = [];
        list.forEach(function (s) {
          (Array.isArray(s.urls) ? s.urls : [s.urls]).forEach(function (u) {
            if (u && !flat.some(function (f) { return f.u === u; })) flat.push({ u: String(u), s: s });
          });
        });
        if (flat.length <= 4) return list;
        var want = [/^stun:stun\.cloudflare\.com:3478$/, /^turn:[^?]+:3478\?transport=udp$/, /^turn:[^?]+:3478\?transport=tcp$/, /^turns:[^?]+:443\?transport=tcp$/, /^stun:/, /^turn:.*udp/, /^turns:/, /^turn:/];
        var pick = [];
        want.forEach(function (re) {
          if (pick.length >= 4) return;
          var f = flat.filter(function (x) { return re.test(x.u) && pick.indexOf(x) < 0; })[0];
          if (f && !(re.source.indexOf("^stun:") === 0 && pick.some(function (p) { return /^stun:/.test(p.u); }))) pick.push(f);
        });
        var out = [];
        pick.forEach(function (x) {
          var g = out.filter(function (o) { return o.username === x.s.username && o.credential === x.s.credential; })[0];
          if (!g) { g = { urls: [] }; if (x.s.username) { g.username = x.s.username; g.credential = x.s.credential; } out.push(g); }
          g.urls.push(x.u);
        });
        return out.length ? out : list;
      }
      function fetchIceServers() {
        if (signalIce && Date.now() - signalIceAt < 10 * 60 * 1000) return Promise.resolve(signalIce);
        if (signalIcePromise) return signalIcePromise;
        if (typeof window.fetch !== "function" || window.__klRtcIce || window.__klNoRtc) return Promise.resolve(null);
        var controller = typeof AbortController === "function" ? new AbortController() : null;
        var timer = window.setTimeout(function () { if (controller) controller.abort(); }, 2500);
        signalIcePromise = window.fetch(SIGNAL_ICE_URL, { cache: "no-store", signal: controller ? controller.signal : undefined })
          .then(function (r) { window.clearTimeout(timer); return r && r.ok ? r.json() : null; })
          .then(function (j) {
            signalIcePromise = null;
            if (j && Array.isArray(j.iceServers) && j.iceServers.length) {
              signalIce = trimIce(j.iceServers);
              signalIceAt = Date.now();
              return signalIce;
            }
            return null;
          }, function () { window.clearTimeout(timer); signalIcePromise = null; return null; });
        return signalIcePromise;
      }
      // Arka planda sessiz ısıtma: bağlantıyı ASLA bloklamaz (WebSocket doğrudan açılır).
      function wakeSignalServer() {
        if (signalWakePromise && Date.now() - signalWakeAt < 60 * 1000) return signalWakePromise;
        signalWakeAt = Date.now();
        signalWakePromise = new Promise(function (resolve) {
          if (typeof window.fetch !== "function") { resolve(false); return; }
          var controller = typeof AbortController === "function" ? new AbortController() : null;
          var timer = window.setTimeout(function () { if (controller) controller.abort(); resolve(false); }, 5000);
          try {
            window.fetch(SIGNAL_WAKE_URL, { cache: "no-store", signal: controller ? controller.signal : undefined })
              .then(function (r) {
                window.clearTimeout(timer);
                var ok = Boolean(r && r.ok);
                if (ok && r.json) {
                  r.json().then(function (j) { if (j && j.edge) signalEdgeMode = String(j.edge); }, function () {});
                }
                resolve(ok);
              }, function () { window.clearTimeout(timer); resolve(false); });
          } catch (e) { window.clearTimeout(timer); resolve(false); }
        });
        return signalWakePromise;
      }
      function makeSignalApi() {
        if (!window.WebSocket) return null;
        var api = { isSignal: true, presence: function () {}, onPeers: function () { return function () {}; }, join: function (name, role, opts) {
          opts = opts || {};
          if (!signalIce && !window.__klRtcIce) fetchIceServers();
          return new Promise(function (resolve, reject) {
            var ws, callbacks = [], joined = false, settled = false, seenPresence = false, dead = false;
            var lastRx = Date.now(), pongSeen = false, pingTimer = null;
            try { ws = onSoketAl(name) || new WebSocket(SIGNAL_URL + "?room=" + encodeURIComponent(name)); } catch (e) { reject(new Error("signal-error")); return; }
            var peer = { sameTab: false, kind: "viewer", presence: {} };
            // ---- Doğrudan bağlantı (WebRTC DataChannel). Relay buluşma, kayıt ve yedek yoludur.
            // Her yama bir sıra numarası (_s) taşır; iki yoldan gelen yamalar anahtar bazında en yeniyle birleşir.
            var serverV = 0, sendSeq = 0, keySeq = {}, rtc = null, rtcPend = {}, rtcPendSeq = 0, rtcFlushTimer = null, rtcPingTimer = null, rtcInRetryTimer = null;
            var RTC_ICE = [{ urls: ["stun:stun.l.google.com:19302", "stun:stun.cloudflare.com:3478"] }];
            function nextSeq() { sendSeq = Math.max(sendSeq + 1, Date.now()); return sendSeq; }
            function applyPresence(next) {
              next = next || {};
              var sq = typeof next._s === "number" ? next._s : 0;
              Object.keys(next).forEach(function (key) {
                if (key === "_s" || key === "__proto__") return;
                if (sq && (keySeq[key] || 0) > sq) return; // daha yenisi öteki yoldan geldi
                if (sq) keySeq[key] = sq;
                if (next[key] === null) delete peer.presence[key]; else peer.presence[key] = next[key];
              });
              seenPresence = true;
              notifyPeers([peer]);
            }
            function rawSend(obj) { try { if (ws.readyState === WebSocket.OPEN) { ws.send(JSON.stringify(obj)); return true; } } catch (e) {} return false; }
            function rtcOpen() { return Boolean(rtc && rtc.open && rtc.dc && rtc.dc.readyState === "open"); }
            function flushPend(quiet) {
              if (rtcFlushTimer) { window.clearTimeout(rtcFlushTimer); rtcFlushTimer = null; }
              if (!Object.keys(rtcPend).length) return;
              var patch = rtcPend; patch._s = rtcPendSeq; rtcPend = {};
              rawSend(quiet ? { type: "presence", presence: patch, quiet: 1 } : { type: "presence", presence: patch });
            }
            function setPath(p) { online.netPath = p; try { renderNet(); } catch (e) {} }
            function rtcClose() {
              if (!rtc) return;
              var was = rtc.open, r = rtc; rtc = null;
              if (rtcPingTimer) { window.clearInterval(rtcPingTimer); rtcPingTimer = null; }
              if (rtcInRetryTimer) { window.clearTimeout(rtcInRetryTimer); rtcInRetryTimer = null; }
              try { if (r.rt) r.rt.close(); } catch (e) {}
              try { if (r.dc) r.dc.close(); } catch (e) {}
              try { r.pc.close(); } catch (e) {}
              // Doğrudan yoldan gidip sunucuya yalnız kaydedilenleri şimdi karşıya da ilet (kayıp olmasın)
              if (was) flushPend(false);
              setPath("relay");
            }
            function rtcSetupDc(dc, isRt) {
              if (isRt) {
                rtc.rt = dc;
                dc.onclose = function () { if (rtc && rtc.rt === dc) rtc.rt = null; };
                dc.onmessage = function (ev) {
                  var m; try { m = JSON.parse(ev.data); } catch (e) { return; }
                  if (m.type === "presence") applyPresence(m.presence);
                  // Gecikme ölçümü hamlelerle aynı hızlı kanaldan: rozet hissedilen gecikmeyi gösterir
                  else if (m.type === "ping") { try { dc.send(JSON.stringify({ type: "pong", t: m.t })); } catch (e) {} }
                  else if (m.type === "pong" && typeof m.t === "number") { rttSample(Date.now() - m.t, "p2p"); renderNet(); }
                };
                return;
              }
              rtc.dc = dc;
              dc.onopen = function () {
                if (!rtc || rtc.dc !== dc) return;
                rtc.open = true;
                setPath("p2p");
                var ping = function () {
                  var ch = rtc && rtc.rt && rtc.rt.readyState === "open" ? rtc.rt : dc;
                  try { if (ch.readyState === "open") ch.send(JSON.stringify({ type: "ping", t: Date.now() })); } catch (e) {}
                };
                ping(); rtcPingTimer = window.setInterval(ping, 2000);
              };
              dc.onclose = function () { if (rtc && rtc.dc === dc) rtcClose(); };
              dc.onmessage = function (ev) {
                var m; try { m = JSON.parse(ev.data); } catch (e) { return; }
                if (m.type === "presence") applyPresence(m.presence);
                else if (m.type === "ping") { try { dc.send(JSON.stringify({ type: "pong", t: m.t })); } catch (e) {} }
                else if (m.type === "pong" && typeof m.t === "number") { rttSample(Date.now() - m.t, "p2p"); renderNet(); }
              };
            }
            function rtcStart(initiator) {
              rtcClose();
              if (!(serverV >= 3 && typeof window.RTCPeerConnection === "function") || window.__klNoRtc || dead) return null;
              var pc;
              try { pc = new window.RTCPeerConnection({ iceServers: window.__klRtcIce || signalIce || RTC_ICE, iceCandidatePoolSize: 4 }); } catch (e) { return null; }
              rtc = { pc: pc, dc: null, rt: null, open: false, cands: [] };
              var me = rtc;
              pc.onicecandidate = function (e) { if (e.candidate && rtc === me) rawSend({ type: "rtc", data: { c: e.candidate.toJSON ? e.candidate.toJSON() : e.candidate } }); };
              pc.onconnectionstatechange = function () { if (rtc === me && (pc.connectionState === "failed" || pc.connectionState === "closed")) rtcClose(); };
              if (initiator) {
                rtcSetupDc(pc.createDataChannel("kl", { ordered: true }), false);
                try { rtcSetupDc(pc.createDataChannel("kl-rt", { ordered: false, maxRetransmits: 0 }), true); } catch (e) {}
                pc.createOffer().then(function (o) { return pc.setLocalDescription(o); })
                  .then(function () { if (rtc === me) rawSend({ type: "rtc", data: { sdp: { type: pc.localDescription.type, sdp: pc.localDescription.sdp } } }); })
                  .catch(function () { if (rtc === me) rtcClose(); });
              } else pc.ondatachannel = function (e) { if (rtc === me) rtcSetupDc(e.channel, e.channel && e.channel.label === "kl-rt"); };
              // NAT geçilemezse (simetrik NAT vb.) 10 sn sonra vazgeç: relay yolu zaten çalışıyor
              window.setTimeout(function () { if (rtc === me && !me.open) rtcClose(); }, 10000);
              return me;
            }
            function rtcAddCands(r) {
              var list = r.cands; r.cands = [];
              list.forEach(function (c) { try { r.pc.addIceCandidate(c).catch(function () {}); } catch (e) {} });
            }
            function onRtc(data) {
              if (!data || dead) return;
              if (data.sdp && data.sdp.type === "offer") {
                var r = rtcStart(false); if (!r) return;
                r.pc.setRemoteDescription(data.sdp).then(function () { r.remote = true; rtcAddCands(r); return r.pc.createAnswer(); })
                  .then(function (a) { return r.pc.setLocalDescription(a); })
                  .then(function () { if (rtc === r) rawSend({ type: "rtc", data: { sdp: { type: r.pc.localDescription.type, sdp: r.pc.localDescription.sdp } } }); })
                  .catch(function () { if (rtc === r) rtcClose(); });
              } else if (data.sdp && data.sdp.type === "answer" && rtc && !rtc.remote) {
                var r2 = rtc;
                r2.pc.setRemoteDescription(data.sdp).then(function () { r2.remote = true; rtcAddCands(r2); }).catch(function () { if (rtc === r2) rtcClose(); });
              } else if (data.c && rtc) {
                rtc.cands.push(data.c);
                if (rtc.remote) rtcAddCands(rtc);
              }
            }
            var timer = window.setTimeout(function () { failJoin("signal-timeout"); }, 6000);
            function failJoin(code) {
              if (settled) return;
              settled = true;
              window.clearTimeout(timer);
              try { ws.close(); } catch (e) {}
              reject(new Error(code || "signal-error"));
            }
            function notifyFail(error) {
              if (dead) return;
              dead = true;
              if (pingTimer) { window.clearInterval(pingTimer); pingTimer = null; }
              rtcClose();
              callbacks.slice().forEach(function (x) { if (x.fail) { try { x.fail(error); } catch (e) {} } });
            }
            function sendPing() {
              if (dead || ws.readyState !== WebSocket.OPEN) return;
              try { ws.send(JSON.stringify({ type: "ping", t: Date.now() })); } catch (e) {}
            }
            // Yarım açık bağlantı: sunucu pong destekliyorsa 9 sn sessizlik = kopuk say
            function checkAlive() {
              if (dead || !joined) return;
              if (pongSeen && Date.now() - lastRx > 9000) {
                notifyFail(new Error("signal-dead"));
                try { ws.onclose = null; ws.onmessage = null; ws.close(); } catch (e) {}
                return;
              }
              sendPing();
            }
            function notifyPeers(peers) {
              callbacks.slice().forEach(function (x) { try { x.ok({ peers: peers }); } catch (e) {} });
            }
            var room = {
              presence: function (patch) {
                var sq = nextSeq(), body = {}, ks = Object.keys(patch || {});
                ks.forEach(function (k) { body[k] = patch[k]; });
                body._s = sq;
                if (rtcOpen()) {
                  var payload = JSON.stringify({ type: "presence", presence: body });
                  var useRt = Boolean(rtc.rt && rtc.rt.readyState === "open" && ks.length && ks.every(function (k) {
                    if (k === "in") return true;
                    if (k === "st" && patch.st) return !patch.st.full && !patch.st.end && !patch.st.o && !(patch.st.fx && patch.st.fx.length);
                    return false;
                  }));
                  var sent = false;
                  if (useRt) { try { rtc.rt.send(payload); sent = true; } catch (e) {} }
                  if (!sent) {
                    try { rtc.dc.send(payload); sent = true; }
                    catch (e) { rtcClose(); rawSend({ type: "presence", presence: body }); return; }
                  } else if (patch && patch.in && Array.isArray(patch.in.q) && patch.in.q.length) {
                    var tailSeq = patch.in.q[patch.in.q.length - 1][0];
                    if (rtcInRetryTimer) { window.clearTimeout(rtcInRetryTimer); rtcInRetryTimer = null; }
                    rtcInRetryTimer = window.setTimeout(function () {
                      rtcInRetryTimer = null;
                      if (!dead && rtcOpen() && online.ackIn < tailSeq && online.inQ && online.inQ.length) {
                        var retryBody = { in: { sid: online.sid, q: online.inQ.slice() }, _s: nextSeq() };
                        try { rtc.dc.send(JSON.stringify({ type: "presence", presence: retryBody })); } catch (e) {}
                      }
                    }, 85);
                  }
                  // Sunucu da son durumu bilsin (yeniden katılan için) ama karşıya ikinci kez yollamasın
                  ks.forEach(function (k) { rtcPend[k] = patch[k]; });
                  rtcPendSeq = sq;
                  if (!rtcFlushTimer) rtcFlushTimer = window.setTimeout(function () { rtcFlushTimer = null; flushPend(true); }, 500);
                  return;
                }
                flushPend(false);
                rawSend({ type: "presence", presence: body });
              },
              onPeers: function (ok, fail) {
                var entry = { ok: ok, fail: fail };
                callbacks.push(entry);
                if (seenPresence) { try { ok({ peers: [peer] }); } catch (e) {} }
                return function () { callbacks = callbacks.filter(function (x) { return x !== entry; }); };
              },
              leave: function () {
                dead = true;
                rtcClose();
                if (pingTimer) { window.clearInterval(pingTimer); pingTimer = null; }
                try { ws.close(); } catch (e) {}
                return Promise.resolve();
              },
              // Görünür olunca / ağ değişince hemen yokla; 4 sn içinde yanıt yoksa kopuk say
              probe: function () {
                if (dead || !joined) return;
                var at = Date.now();
                sendPing();
                window.setTimeout(function () { if (!dead && pongSeen && lastRx < at) { notifyFail(new Error("signal-dead")); try { ws.onclose = null; ws.onmessage = null; ws.close(); } catch (e) {} } }, 4000);
              },
              isSignal: true
            };
            ws.onopen = function () {
              try { ws.send(JSON.stringify({ type: "join", room: name, role: role, pid: ONLINE_PID, strict: opts.strict ? 1 : 0 })); }
              catch (e) { failJoin("signal-error"); }
            };
            if (ws.readyState === 1) ws.onopen(); // önden açılmış bağlantı (onSoketHazirla) zaten açık
            ws.onerror = function () {
              if (!joined) failJoin("signal-error");
              else notifyFail(new Error("signal-error"));
            };
            ws.onmessage = function (ev) {
              lastRx = Date.now();
              var m; try { m = JSON.parse(ev.data); } catch (e) { return; }
              if (m.type === "pong") {
                pongSeen = true;
                if (typeof m.v === "number") serverV = m.v;
                if (!rtcOpen() && typeof m.t === "number" && m.t > 0) { rttSample(Date.now() - m.t, "ws"); renderNet(); }
                return;
              }
              if (m.type === "joined") {
                if (typeof m.v === "number") serverV = m.v;
                if (!settled) {
                  joined = true; settled = true; window.clearTimeout(timer);
                  setPath("relay");
                  // Odada zaten biri varsa (misafir sonradan geldi) ev sahibi teklif yapar; burada yalnız bekle
                  pingTimer = window.setInterval(checkAlive, 4000);
                  sendPing();
                  resolve(room);
                }
              } else if (m.type === "full" || (m.type === "error" && m.code === "room-full")) failJoin("room-full");
              else if (m.type === "error") failJoin(m.code || "signal-error");
              else if (m.type === "presence") applyPresence(m.presence);
              else if (m.type === "rtc") onRtc(m.data);
              else if (m.type === "peer-joined") {
                keySeq = {};
                // Karşı taraf (yeniden) geldi: ev sahibi doğrudan bağlantı teklif eder
                if (role === "host" && joined && !dead) rtcStart(true);
              } else if (m.type === "peer-left") {
                rtcClose();
                keySeq = {};
                peer.presence = {};
                seenPresence = false;
                notifyPeers([]);
              }
            };
            ws.onclose = function () {
              window.clearTimeout(timer);
              if (!joined) failJoin("signal-closed");
              else notifyFail(new Error("signal-closed"));
            };
          });
        } }; return api;
      }
      function getRoomApi() {
        if (roomApiPromise) return roomApiPromise;
        roomApiPromise = new Promise(function (resolve) {
          var tries = 0;
          (function wait() {
            if (window.claude && typeof window.claude.use === "function") {
              // Ortak relay'e ulaşılabiliyorsa onu kullan: claude.ai'deki oyuncular web ve Windows oyuncularıyla aynı odalarda buluşur
              if (!window.__klPreferClaudeRoom && typeof window.fetch === "function" && window.WebSocket) {
                var pc = typeof AbortController === "function" ? new AbortController() : null;
                var pt = window.setTimeout(function () { if (pc) pc.abort(); }, 2500);
                var useClaude = function () {
                  var timer2 = window.setTimeout(function () { resolve(makeSignalApi()); }, 12000);
                  window.claude.use("room").then(function (api) { window.clearTimeout(timer2); resolve(api || makeSignalApi()); }, function () { window.clearTimeout(timer2); resolve(makeSignalApi()); });
                };
                try {
                  window.fetch(SIGNAL_WAKE_URL, { cache: "no-store", signal: pc ? pc.signal : undefined }).then(function (r) { return r.ok ? r.json() : null; })
                    .then(function (j) { window.clearTimeout(pt); if (j && j.ok) resolve(makeSignalApi()); else useClaude(); }, function () { window.clearTimeout(pt); useClaude(); });
                } catch (e) { window.clearTimeout(pt); useClaude(); }
                return;
              }
              var timer = window.setTimeout(function () { resolve(makeSignalApi()); }, 12000);
              window.claude.use("room").then(function (api) { window.clearTimeout(timer); resolve(api || makeSignalApi()); }, function () { window.clearTimeout(timer); resolve(makeSignalApi()); });
              return;
            }
            var h = window.location.hostname || "", ref = "";
            try { ref = document.referrer || ""; } catch (e) {}
            if (!/claude|anthropic/i.test(h) && !/claude|anthropic/i.test(ref)) { resolve(makeSignalApi()); return; }
            tries += 1;
            if (tries > 3) { resolve(makeSignalApi()); return; }
            window.setTimeout(wait, 100);
          })();
        });
        roomApiPromise.then(function (api) {
          online.api = api;
          online.status = api ? "idle" : "unavailable";
          if (api) watchLobby();
          renderCoopOnline();
        });
        return roomApiPromise;
      }
      function myIdxFor(ch) { return ch === "gunes" ? 1 : 0; }
      function chName(ch) { return NM(ch); }

      // Lobi: açık odaları listele (oda kuran lobide kendini duyurur)
      // Relay: aynı ağdaki (aynı genel IP) bekleyen odalar
      var nearbyTimer = null, nearbyAt = 0, nearbyBusy = false;
      function pollNearby() {
        if (nearbyTimer) { window.clearTimeout(nearbyTimer); nearbyTimer = null; }
        if (!online.api || !online.api.isSignal || online.role || screenCoop.hidden) return;
        if (document.hidden) { nearbyTimer = window.setTimeout(pollNearby, 8000); return; }
        if (nearbyBusy || Date.now() - nearbyAt < 1500) { nearbyTimer = window.setTimeout(pollNearby, 4000); return; }
        nearbyBusy = true; nearbyAt = Date.now();
        var controller = typeof AbortController === "function" ? new AbortController() : null;
        var t = window.setTimeout(function () { if (controller) controller.abort(); }, 4000);
        try {
          window.fetch(SIGNAL_URL.replace(/^ws/, "http") + "/nearby", { cache: "no-store", signal: controller ? controller.signal : undefined })
            .then(function (r) { return r.ok ? r.json() : null; })
            .then(function (j) {
              window.clearTimeout(t); nearbyBusy = false;
              var list = j && Array.isArray(j.rooms) ? j.rooms.filter(function (r) { return r && /^[A-Z0-9]{4}$/.test(r.code); }).map(function (r) { return { code: r.code, ch: r.ch === "gunes" ? "gunes" : "bulut", busy: false }; }) : [];
              var sig = JSON.stringify(list);
              if (sig !== JSON.stringify(online.rooms)) { online.rooms = list; if (!screenCoop.hidden && !online.role && online.status === "idle") renderCoopOnline(); }
            }, function () { window.clearTimeout(t); nearbyBusy = false; });
        } catch (e) { nearbyBusy = false; }
        nearbyTimer = window.setTimeout(pollNearby, 4000);
      }
      function watchLobby() {
        if (online.api && online.api.isSignal) { pollNearby(); return; }
        if (!online.api || online.lobbyUnsub) return;
        try {
          online.lobbyUnsub = online.api.onPeers(function (change) {
            var list = [];
            change.peers.forEach(function (p) {
              var h = p.presence && p.presence.klhost;
              if (!h || p.sameTab || typeof h.code !== "string" || !/^[A-Z0-9]{4}$/.test(h.code)) return;
              list.push({ code: h.code, ch: h.ch === "gunes" ? "gunes" : "bulut", busy: Boolean(h.busy) });
            });
            online.rooms = list;
            if (!screenCoop.hidden) renderCoopOnline();
          }, function () {});
        } catch (error) {}
      }

      function roomPresence(patch) {
        if (!online.room) return;
        try {
          var r = online.room.presence(patch);
          if (r && r.catch) r.catch(function () {});
        } catch (error) {}
      }
      function onlineLookPacket() {
        var l = store.look || {};
        return { mode: l.mode === "klasik" ? "klasik" : "hd", arena: String(l.arena || "diorama"), char: String(l.char || "v3"), petStyle: String(l.petStyle || "natural") };
      }
      function applyOnlineLook(packet) {
        if (!packet || typeof packet !== "object") return;
        var l = store.look || (store.look = {});
        if (packet.mode === "hd" || packet.mode === "klasik") l.mode = packet.mode;
        if (/^(diorama|pastel|gece)$/.test(packet.arena || "")) l.arena = packet.arena;
        if (/^(v1|v2|v3|piksel|gercekci|blok|oyuncak)$/.test(packet.char || "")) l.char = packet.char;
        if (/^(natural|storybook|moon|pastel)$/.test(packet.petStyle || "")) l.petStyle = packet.petStyle;
        if (typeof hdLook === "function") hdLook();
        try { if (mazeGame) { renderMazeGrid(); updateMazeHud(); } } catch (error) {}
      }
      function lobbyPresence(patch) {
        if (!online.api) return;
        try {
          var r = online.api.presence(patch);
          if (r && r.catch) r.catch(function () {});
        } catch (error) {}
      }

      function joinRoom(code, role, opts, token) {
        var api = online.api;
        if (!api) return Promise.reject(new Error("no-api"));
        var name = "kl-" + code.toLowerCase();
        if (!api.isSignal) return api.join(name).catch(function () { return api; }); // claude odası desteklemiyorsa ortak lobiye dön
        // Doğrudan WebSocket aç (önden /healthz bekleme yok: uyanık sunucuda ~0,2 sn, fetch engellense bile çalışır).
        // Yalnız sunucu uyuyorsa / ağ gecikirse 2,5 sn sonra "Sunucu uyanıyor…" gösterip 120 sn'ye kadar dener.
        var startAt = Date.now(), deadline = startAt + 120000;
        online.wakeAt = startAt; online.waking = false;
        return new Promise(function (resolve, reject) {
          var slowTimer = window.setTimeout(function () {
            if (token != null && token !== online.joinToken) return;
            if (online.status === "connecting") { online.waking = true; try { renderCoopOnline(); } catch (e) {} }
          }, 2500);
          function done(ok, val) {
            window.clearTimeout(slowTimer);
            online.waking = false;
            if (ok) resolve(val); else reject(val);
          }
          function attempt(n) {
            if (token != null && token !== online.joinToken) { done(false, new Error("cancelled")); return; }
            api.join(name, role, opts).then(function (room) { done(true, room); }, function (error) {
              var c = error && error.message;
              var transient = c === "signal-timeout" || c === "signal-closed" || c === "signal-error";
              if (!transient || Date.now() >= deadline || (token != null && token !== online.joinToken)) {
                done(false, error);
                return;
              }
              online.waking = true;
              try { renderCoopOnline(); } catch (e) {}
              // Arka planda uyanma dürtüsü (bloklamaz)
              try { signalWakePromise = null; signalWakeAt = 0; wakeSignalServer(); } catch (e) {}
              window.setTimeout(function () { attempt(n + 1); }, n === 0 ? 500 : 1400);
            });
          }
          attempt(0);
        });
      }
      function roomJoinError(error, role) {
        var code = error && error.message;
        if (code === "room-full") return "Bu oda dolu. Ev sahibinden yeni bir oda kodu iste.";
        if (code === "server-full") return "Online odalar şu anda dolu. Biraz sonra tekrar dene.";
        if (code === "role-taken") return role === "host" ? "Bu oda kodu kullanımda. Yeniden oda kurmayı dene." : "Bu odada aynı oyuncu rolü zaten dolu.";
        if (code === "signal-timeout" || code === "signal-closed") return "Sunucuya ulaşılamadı. İnternet bağlantını kontrol edip yeniden dene.";
        if (code === "invalid-room" || code === "invalid-role") return "Oda bilgisi geçersiz. Kodu kontrol edip tekrar dene.";
        if (code === "no-room") return "Bu kodla açık oda yok. Kodu kontrol et ya da ev sahibinden yeni davet iste.";
        if (code === "rate-limit") return "Çok fazla deneme yapıldı. Bir dakika bekleyip tekrar dene.";
        return "Online sunucuya bağlanılamadı. Biraz sonra tekrar dene.";
      }

      function hostRoom(fixedCode, attempt) {
        if (!online.api || online.role) return;
        attempt = attempt || 0;
        var code = fixedCode || (onSoket && !attempt ? onSoket.code : makeRoomCode());
        var token = ++online.joinToken;
        online.status = "connecting";
        renderCoopOnline();
        joinRoom(code, "host", null, token).then(function (room) {
          if (token !== online.joinToken) { try { room.leave(); } catch (e) {} return; }
          online.room = room;
          online.role = "host";
          online.code = code;
          online.partner = null;
          online.lastInSeq = 0; online.lastInSid = null; online.pending = [];
          online.status = "waiting";
          online.reconnectTries = 0;
          roomPresence({ kl: 1, v: KL_SURUM, r: "host", code: code, ch: online.ch, look: onlineLookPacket(), lv: null, st: null, aw: document.hidden ? 1 : 0 });
          lobbyPresence({ klhost: { code: code, ch: online.ch, busy: false } });
          sessSet("kl.room", JSON.stringify({ code: code, role: "host" }));
          listenRoom();
          renderCoopOnline();
        }, function (error) {
          if (token !== online.joinToken) return;
          var why = error && error.message;
          // Kod çakışması: kendiliğinden yeni bir kod dene
          if (!fixedCode && (why === "role-taken" || why === "room-full") && attempt < 3) { online.status = "idle"; hostRoom(null, attempt + 1); return; }
          if (fixedCode && (why === "role-taken" || why === "room-full")) sessSet("kl.room", null);
          online.status = "idle";
          online.error = roomJoinError(error, "host");
          renderCoopOnline();
        });
      }
      function joinByCode(code, rejoin) {
        code = String(code || "").toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 4);
        if (!online.api || online.role || code.length !== 4) {
          online.error = code.length !== 4 ? "Kod 4 karakter olmalı." : "";
          renderCoopOnline();
          return;
        }
        var token = ++online.joinToken;
        online.status = "connecting";
        renderCoopOnline();
        joinRoom(code, "guest", { strict: !rejoin }, token).then(function (room) {
          if (token !== online.joinToken) { try { room.leave(); } catch (e) {} return; }
          online.room = room;
          online.role = "guest";
          online.code = code;
          online.partner = null;
          online.inSeq = 0; online.inQ = [];
          online.sid = Math.random().toString(36).slice(2, 10);
          online.curEp = 0; online.lastFx = 0; online.ackIn = 0; online.lastSnapN = 0; online.pred = []; online.predBlock = 0;
          online.status = "waiting";
          online.reconnectTries = 0;
          pendingInvite = null;
          roomPresence({ kl: 1, v: KL_SURUM, r: "guest", code: code, in: { sid: online.sid, q: [] }, aw: document.hidden ? 1 : 0 });
          sessSet("kl.room", JSON.stringify({ code: code, role: "guest" }));
          listenRoom();
          renderCoopOnline();
        }, function (error) {
          if (token !== online.joinToken) return;
          if (error && error.message === "no-room") { sessSet("kl.room", null); if (pendingInvite === code) { pendingInvite = null; clearInviteHash(); } }
          online.status = "idle";
          online.error = roomJoinError(error, "guest");
          renderCoopOnline();
        });
      }
      function leaveRoom() {
        var wasInGame = mazeGame && mazeGame.online;
        online.joinToken += 1;
        online.waking = false;
        sessSet("kl.room", null);
        clearInviteHash();
        if (online.reconnectTimer) { window.clearTimeout(online.reconnectTimer); online.reconnectTimer = null; }
        online.reconnecting = false;
        online.unsub.forEach(function (u) { try { u(); } catch (error) {} });
        online.unsub = [];
        if (online.room && online.room !== online.api && online.room.leave) { try { online.room.leave().catch(function () {}); } catch (error) {} }
        else if (online.room) roomPresence({ kl: null, r: null, code: null, ch: null, lv: null, st: null, in: null });
        if (online.role === "host") lobbyPresence({ klhost: null });
        online.room = null; online.role = null; online.code = null; online.partner = null; online.partnerSeen = false; online.rtt = 0; rttList = []; rttPath = ""; online.lastLv = null; online.sharedPause = false;
        online.status = online.api ? "idle" : "unavailable";
        if (online.stTimer) { window.clearInterval(online.stTimer); online.stTimer = null; }
        if (online.guestTimer) { window.clearInterval(online.guestTimer); online.guestTimer = null; }
        if (wasInGame && mazeGame) { mazeGame.paused = false; mazeGame.netHold = false; }
        renderNet();
        online.rooms = [];
        if (wasInGame) goCoop(); else { renderCoop(); pollNearby(); }
      }

      function listenRoom() {
        var room = online.room;
        try {
          online.unsub.push(room.onPeers(onRoomPeers, function () { beginReconnect(800); }));
        } catch (error) {}
        if (online.role === "host" && !online.stTimer) online.stTimer = window.setInterval(hostTick, 110);
      }
      function beginReconnect(delay) {
        if (!online.role || !online.code || online.reconnecting) return;
        online.reconnecting = true;
        online.status = "connecting";
        online.error = "Bağlantı koptu, yeniden bağlanılıyor…";
        if (online.partner) online.partner = null;
        renderCoopOnline();
        renderNet();
        if (online.reconnectTimer) window.clearTimeout(online.reconnectTimer);
        online.reconnectTimer = window.setTimeout(reconnectRoom, delay);
      }
      function reconnectRoom() {
        online.reconnectTimer = null;
        var token = online.joinToken;
        if (!online.role) return;
        var role = online.role, code = online.code, oldUnsub = online.unsub.slice();
        oldUnsub.forEach(function (u) { try { u(); } catch (error) {} });
        online.unsub = [];
        try { if (online.room && online.room !== online.api && online.room.leave) online.room.leave(); } catch (error) {}
        joinRoom(code, role, null, token).then(function (newRoom) {
          if (token !== online.joinToken || !online.role) { try { newRoom.leave(); } catch (e) {} return; }
          online.room = newRoom;
          online.role = role;
          online.code = code;
          online.partner = null;
          online.status = "waiting";
          online.reconnectTries = 0;
          online.lastSig = ""; online.sentKeys = null;
          var playing = mazeGame && mazeGame.online && !mazeGame.complete;
          if (role === "host") roomPresence({ kl: 1, v: KL_SURUM, r: "host", code: code, ch: online.ch, look: onlineLookPacket(), lv: playing ? online.lastLv : null, st: null, aw: document.hidden ? 1 : 0 });
          else roomPresence({ kl: 1, v: KL_SURUM, r: "guest", code: code, in: { sid: online.sid, q: online.inQ.filter(function (it) { return it[0] > online.ackIn; }) }, aw: document.hidden ? 1 : 0 });
          online.reconnecting = false;
          listenRoom();
          renderCoopOnline();
          renderNet();
        }, function (error) {
          if (token !== online.joinToken || !online.role) return;
          if (error && error.message === "role-taken") { online.error = "Bu oda başka bir sekmede açık görünüyor; yeniden deneniyor…"; renderCoopOnline(); }
          online.reconnectTries += 1;
          online.reconnectTimer = window.setTimeout(reconnectRoom, Math.min(6000, 1500 + online.reconnectTries * 1000));
        });
      }
      function findPartner(peers) {
        var want = online.role === "host" ? "guest" : "host";
        for (var i = 0; i < peers.length; i += 1) {
          var p = peers[i];
          if (p.sameTab || p.kind !== "viewer") continue;
          var pr = p.presence || {};
          if (pr.kl === 1 && pr.r === want && pr.code === online.code) return p;
        }
        return null;
      }
      function onRoomPeers(change) {
        var before = online.partner;
        var partner = findPartner(change.peers);
        online.partner = partner;
        if (partner && !before) {
          online.partnerSeen = true;
          online.status = "connected";
          if (online.role === "guest") online.ch = partner.presence.ch === "gunes" ? "bulut" : "gunes";
          if (online.role === "guest") applyOnlineLook(partner.presence.look);
          if (online.role === "host") lobbyPresence({ klhost: { code: online.code, ch: online.ch, busy: true } });
          showCoopToast("Arkadaşın bağlandı!");
          playHug();
          // Ortak duraklatma: yeni gelenin sayacı baştan başlar; süren duraklatma ona yeniden bildirilir
          lastPzSeen = 0;
          if (online.sharedPause) { online.pauseSeq = (online.pauseSeq || 0) + 1; roomPresence({ pz: online.pauseSeq }); }
          renderCoopOnline();
          // Yeni (ya da geri gelen) partner tam durumu hemen alsın
          if (online.role === "host" && mazeGame && mazeGame.online) { online.sentKeys = null; hostPushSnapshot(true); }
        } else if (!partner && before) {
          online.status = "waiting";
          if (online.role === "host") lobbyPresence({ klhost: { code: online.code, ch: online.ch, busy: false } });
          showCoopToast("Arkadaşının bağlantısı koptu… bekleniyor");
          renderCoopOnline();
        }
        var away = Boolean(partner && partner.presence && partner.presence.aw === 1);
        if (partner && away !== Boolean(online.partnerAway)) {
          online.partnerAway = away;
          if (mazeGame && mazeGame.online && !mazeGame.complete) showCoopToast(away ? "Arkadaşın oyundan ayrıldı · oyun bekletiliyor" : "Arkadaşın geri döndü!");
        } else if (!partner) online.partnerAway = false;
        renderNet();
        if (!partner) return;
        if (partner.presence && typeof partner.presence.v === "string") klSurumDenetle(partner.presence.v);
        readSharedPause(partner.presence);
        readPing(partner.presence);
        if (online.role === "host") hostReadInputs(partner.presence);
        else guestReadHost(partner.presence);
      }

      // ---------- Ortak duraklatma (11 Aralık, kullanıcı): biri durdurunca oyun iki oyuncuda da durur,
      // biri "Devam" deyince ikisi için de sürer. Durum `pz` alanında sıra numarasıyla gider (+n durdur, -n devam).
      var lastPzSeen = 0;
      function onlineSetPause(on, fromPeer) {
        var g = mazeGame;
        online.sharedPause = Boolean(on);
        if (!fromPeer) { online.pauseSeq = (online.pauseSeq || 0) + 1; roomPresence({ pz: on ? online.pauseSeq : -online.pauseSeq }); }
        if (!g || !g.online || g.complete) return;
        if (on) {
          g.paused = true;
          if (fromPeer && $("ovPause").hidden) {
            if (typeof anyOverlayOpen === "function" && anyOverlayOpen()) return;
            $("pauseSub").textContent = NM(online.ch === "gunes" ? "bulut" : "gunes") + " oyunu durdurdu · ikiniz için de durdu";
            openOverlay("ovPause");
          }
        } else {
          if (!g.netHold || online.role !== "host") g.paused = false;
          if (!$("ovPause").hidden) closeOverlay("ovPause");
          if (fromPeer) showCoopToast("Arkadaşın oyuna devam etti");
          if (online.role === "host") hostHold();
        }
      }
      function readSharedPause(p) {
        var pz = p && typeof p.pz === "number" ? p.pz : 0;
        if (!pz || pz === lastPzSeen) return;
        lastPzSeen = pz;
        if ((pz > 0) !== Boolean(online.sharedPause)) onlineSetPause(pz > 0, true);
      }

      // ---------- 📍 İşaret ve emoji (sesli sohbet olmadan iletişim) ----------
      var EMOS = ["👋", "🎉", "👍", "😂", "👀", "🆘"];
      var EMO_NAMES = { "👋": "El salla", "🎉": "Kutla", "👍": "Beğen", "😂": "Gül", "👀": "Bak!", "🆘": "Yardım!" };
      var pingSeq = 0, lastPxSeen = 0, lastPxFrom = null, pingArmed = false, lastSentPing = 0;
      function showPing(x, y, mine) {
        var g = mazeGame;
        if (!g || screenGame.hidden) return;
        var el = document.createElement("div");
        el.className = "maze-ping" + (mine ? " is-mine" : "");
        el.style.setProperty("--ax", x); el.style.setProperty("--ay", y);
        el.innerHTML = '<i></i><i></i><b><svg class="ui-ic" aria-hidden="true"><use href="#ui-pin"></use></svg></b>';
        mazeGrid.appendChild(el);
        window.setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 2400);
        tone(mine ? 988 : 1318.5, .09, "sine", .07); tone(mine ? 1318.5 : 1760, .12, "sine", .06, .1);
        haptic(mine ? 10 : [12, 30, 12]);
      }
      function showEmo(e, idx) {
        var g = mazeGame;
        if (!g || screenGame.hidden || EMOS.indexOf(e) < 0) return;
        var p = heroPos(Math.max(0, Math.min(g.heroes.length - 1, idx)));
        baseFloat(e, p.x, p.y, "gold");
        var bub = document.createElement("div");
        bub.className = "emo-bubble";
        bub.textContent = e;
        bub.style.setProperty("--ax", p.x); bub.style.setProperty("--ay", p.y);
        mazeGrid.appendChild(bub);
        window.setTimeout(function () { if (bub.parentNode) bub.parentNode.removeChild(bub); }, 1900);
        if (e === "🎉" || e === "👋") playHug(); else tone(e === "🆘" ? 440 : 784, .1, "triangle", .07);
      }
      function sendPx(px) {
        pingSeq += 1;
        px.s = pingSeq; px.f = online.sid;
        roomPresence({ px: px });
      }
      function myIdx() { var g = mazeGame; return g && g.online ? g.online.myIdx : 0; }
      // Gecikme rozeti: tek ölçüm yerine son 5 ölçümün ortancası; yol değişince (doğrudan ↔ sunucu) yeniden başlar
      // ve doğrudan bağlantının ilk "ısınma" ölçümü (~300 ms) atılır (11 Aralık canlı testi: rozet 332 ms, gerçek 20–40 ms).
      var rttList = [], rttPath = "";
      function rttSample(ms, path) {
        ms = Math.max(1, ms);
        if (path !== rttPath) { rttPath = path; rttList = []; if (path === "p2p") return; }
        rttList.push(ms); if (rttList.length > 5) rttList.shift();
        var sorted = rttList.slice().sort(function (a, b) { return a - b; });
        online.rtt = sorted[Math.floor(sorted.length / 2)];
      }
      function readPing(pr) {
        var px = pr && pr.px;
        if (!px || typeof px.s !== "number") return;
        var from = String(px.f || "p");
        if (from !== lastPxFrom) { lastPxFrom = from; lastPxSeen = 0; }
        if (px.s <= lastPxSeen) return;
        lastPxSeen = px.s;
        var g = mazeGame;
        if (!g || !g.online) return;
        var other = 1 - myIdx();
        if (px.k === "p" && typeof px.x === "number") showPing(px.x, px.y, false);
        else if (px.k === "e") showEmo(String(px.e || ""), other);
      }
      function buildEmoBar() {
        if ($("emoBar")) return;
        var bar = document.createElement("div");
        bar.id = "emoBar";
        bar.className = "emo-bar";
        bar.hidden = true;
        bar.setAttribute("role", "group");
        bar.setAttribute("aria-label", "Arkadaşına işaret ve emoji gönder");
        var pin = document.createElement("button");
        pin.type = "button"; pin.className = "emo-btn emo-pin"; pin.innerHTML = '<svg class="ui-ic" aria-hidden="true"><use href="#ui-pin"></use></svg>'; pin.title = "İşaret koy: sonra tahtada bir kareye dokun";
        pin.setAttribute("aria-label", "İşaret koy");
        pin.addEventListener("click", function () { pingArmed = !pingArmed; pin.classList.toggle("is-armed", pingArmed); mazeGrid.classList.toggle("is-pinging", pingArmed); });
        bar.appendChild(pin);
        EMOS.forEach(function (e) {
          var b = document.createElement("button");
          b.type = "button"; b.className = "emo-btn"; b.textContent = e; b.setAttribute("aria-label", EMO_NAMES[e] || "Emoji gönder"); b.title = EMO_NAMES[e] || "";
          b.addEventListener("click", function () {
            if (!mazeGame || !mazeGame.online) return;
            showEmo(e, myIdx());
            sendPx({ k: "e", e: e });
          });
          bar.appendChild(b);
        });
        // Tahtanın altına (sütun akışına) koy: tahta alanının satırına girerse tahtayı daraltıp kaydırıyordu
        var stage = mazeGrid.parentNode.parentNode;
        stage.parentNode.insertBefore(bar, stage.nextSibling);
        var chip = document.createElement("p");
        chip.id = "netChip";
        chip.className = "net-chip";
        chip.hidden = true;
        chip.setAttribute("role", "status");
        chip.setAttribute("aria-live", "polite");
        stage.parentNode.insertBefore(chip, bar);
        function cellAt(ev) {
          var g = mazeGame;
          if (!g) return null;
          var r = mazeGrid.getBoundingClientRect();
          var cx = Math.floor((ev.clientX - r.left) / (r.width / g.size)), cy = Math.floor((ev.clientY - r.top) / (r.height / g.size));
          if (cx < 0 || cy < 0 || cx >= g.size || cy >= g.size) return null;
          return { x: cx, y: cy };
        }
        function doPing(ev) {
          var c = cellAt(ev);
          if (!c || Date.now() - lastSentPing < 600) return;
          lastSentPing = Date.now();
          showPing(c.x, c.y, true);
          sendPx({ k: "p", x: c.x, y: c.y });
        }
        mazeGrid.addEventListener("click", function (ev) {
          if (!pingArmed || !mazeGame || !mazeGame.online) return;
          pingArmed = false; pin.classList.remove("is-armed"); mazeGrid.classList.remove("is-pinging");
          doPing(ev);
        });
        mazeGrid.addEventListener("contextmenu", function (ev) {
          if (!mazeGame || !mazeGame.online) return;
          ev.preventDefault();
          doPing(ev);
        });
      }
      function syncEmoBar() {
        buildEmoBar();
        var bar = $("emoBar");
        if (bar) bar.hidden = !(mazeGame && mazeGame.online);
        renderNet();
      }
      // ---------- Bağlantı göstergesi (oyun içi) ----------
      function netState() {
        if (online.reconnecting || (online.role && online.status === "connecting")) return "re";
        if (!online.partner) return "off";
        if (online.partnerAway) return "away";
        if (online.role === "host" && document.hidden) return "away-me";
        return "ok";
      }
      function renderNet() {
        var chip = $("netChip");
        if (!chip) return;
        var show = Boolean(mazeGame && mazeGame.online && online.role);
        chip.hidden = !show;
        if (!show) return;
        var st = netState();
        var key = st + "|" + (st === "ok" ? Math.round(online.rtt / 10) + "|" + (online.netPath || "") : "");
        if (chip.dataset.k === key) return;
        chip.dataset.k = key;
        chip.className = "net-chip is-" + st;
        var txt = { ok: "Bağlı", re: "Bağlantı yenileniyor…", off: "Arkadaşın bağlı değil · oyun bekletiliyor", away: "Arkadaşın oyundan ayrıldı · oyun bekletiliyor", "away-me": "Oyun bekletiliyor" }[st];
        chip.replaceChildren();
        var dot = document.createElement("span");
        dot.className = "net-dot";
        dot.setAttribute("aria-hidden", "true");
        chip.appendChild(dot);
        var t = document.createElement("span");
        t.textContent = txt;
        chip.appendChild(t);
        if (st === "ok" && online.netPath) {
          var np = document.createElement("span");
          np.className = "net-path is-" + online.netPath;
          var npi = document.createElementNS("http://www.w3.org/2000/svg", "svg");
          npi.setAttribute("class", "ui-ic");
          npi.setAttribute("aria-hidden", "true");
          var npu = document.createElementNS("http://www.w3.org/2000/svg", "use");
          npu.setAttribute("href", online.netPath === "p2p" ? "#ui-zap" : "#ui-wifi");
          npi.appendChild(npu);
          var npt = document.createElement("span");
          npt.textContent = online.netPath === "p2p" ? "doğrudan" : "sunucu";
          np.appendChild(npi);
          np.appendChild(npt);
          np.title = online.netPath === "p2p" ? "Arkadaşınla doğrudan bağlısın (en düşük gecikme)" : "Bağlantı sunucu üzerinden gidiyor";
          chip.appendChild(np);
        }
        if (st === "ok" && online.rtt) {
          var ms = document.createElement("span");
          ms.className = "net-ms";
          ms.textContent = online.rtt + " ms";
          chip.appendChild(ms);
        }
      }
      var baseShowScreen = showScreen;
      showScreen = function (el) { baseShowScreen(el); try { syncEmoBar(); } catch (error) {} };

      // ---------- Ev sahibi tarafı ----------
      function onlineStartLevel(level, race) {
        if (online.role !== "host") return;
        online.ep = Date.now();
        online.fx = []; online.fxSeq = 0; online.end = null; online.lastSt = ""; online.pending = [];
        var seed = 1 + Math.floor(Math.random() * 2147483000);
        var mode = store.mode;
        startCoop(level, { seed: seed, mode: mode, race: Boolean(race), online: { role: "host", myIdx: myIdxFor(online.ch) } });
        online.lastLv = { n: level, seed: seed, mode: mode, ep: online.ep, hc: online.ch, race: race ? 1 : 0 }; online.sharedPause = false;
        online.sentKeys = null;
        roomPresence({ lv: online.lastLv, st: null });
        hostPushSnapshot(true);
      }
      // ---------- Macera (Sezon 2) online ----------
      function onlineStartAdv(level) {
        if (online.role !== "host") return;
        online.ep = Date.now();
        online.fx = []; online.fxSeq = 0; online.end = null; online.lastSt = ""; online.pending = [];
        advOnlineInternal = true;
        try { advStart(level); } finally { advOnlineInternal = false; }
        var g = mazeGame;
        if (!g || g.kind !== "adv") return;
        advMakeOnline(g, "host", myIdxFor(online.ch));
        online.lastLv = { n: level, adv: 1, ep: online.ep, hc: online.ch }; online.sharedPause = false;
        online.sentKeys = null;
        roomPresence({ lv: online.lastLv, st: null });
        hostPushSnapshot(true);
      }
      // ---------- Mini oyunlar online (Faz L2) ----------
      // Ev sahibi oyunu yönetir; misafirin hamleleri "m" girdisi olarak gelir, durum aynı anlık görüntüyle döner.
      // Başlangıçta 3-2-1 geri sayım: iki taraf aynı anda başlar.
      var ONLINE_MINIS = ["gems", "mirror", "sled", "hide", "rhythm", "sumo", "paint", "tag", "tron", "final"];
      function miniMakeOnline(g, role, myIdx) {
        g.online = { role: role, myIdx: myIdx };
        g.ctx = null; heroUse(myIdx); g.activeHero = myIdx;
        $("gameKicker").textContent = "MİNİ OYUN · ONLINE";
        $("touchHint").textContent = "Online: yalnız kendi karakterini (" + chName(online.ch) + ") yönetirsin. " + ((MINI_RULES[g.mini.id] || {}).how || "");
        syncSwapButton(); syncAdvButtons(); syncEmoBar();
        renderMazeGrid(); updateMazeHud();
      }
      function onlineStartMini(id) {
        if (online.role !== "host" || ONLINE_MINIS.indexOf(id) < 0) return;
        online.ep = Date.now();
        online.fx = []; online.fxSeq = 0; online.end = null; online.lastSt = ""; online.pending = [];
        miniStart(id, "online");
        var g = mazeGame;
        if (!g || g.kind !== "mini") return;
        miniMakeOnline(g, "host", myIdxFor(online.ch));
        g.miniWait = true;
        // Final turnuvası: tur bilgisi anlık görüntüyle misafire de gider (g.mini.tour)
        var tour = miniTourInfo();
        if (tour) g.mini.tour = tour;
        online.lastLv = { mini: g.mini.id, ep: online.ep, hc: online.ch, tour: tour || null }; online.sharedPause = false;
        online.sentKeys = null;
        roomPresence({ lv: online.lastLv, st: null });
        hostPushSnapshot(true);
        var ep = online.ep, n = 3, cx = Math.floor(g.size / 2), cy = Math.floor(g.size / 2);
        (function count() {
          if (mazeGame !== g || online.ep !== ep || g.complete) return;
          if (g.paused) { window.setTimeout(count, 300); return; }
          if (n > 0) { showMazeFloatText(String(n), cx, cy, "gold"); sound(440, .08, "sine"); n -= 1; hostPushSnapshot(false); window.setTimeout(count, 1000); return; }
          g.miniWait = false; g.started = true;
          showMazeFloatText("Başla!", cx, cy, "gold"); sound(880, .12, "sine");
          try { dismissMazeBanner(); } catch (error) {}
          if (g.readyChip && g.readyChip.parentNode) g.readyChip.parentNode.removeChild(g.readyChip);
          g.readyChip = null;
          hostPushSnapshot(true);
        })();
      }
      function advMakeOnline(g, role, myIdx) {
        g.online = { role: role, myIdx: myIdx };
        g.ctx = null; heroUse(myIdx); g.activeHero = myIdx;
        $("gameKicker").textContent = "ONLINE · " + g.level;
        $("touchHint").textContent = "Online: yalnız kendi karakterini (" + chName(online.ch) + ") yönetirsin. Geri al kapalı; yeniden başlatmayı ev sahibi yapar.";
        syncSwapButton(); syncAdvButtons(); syncEmoBar();
        renderMazeGrid(); updateMazeHud();
      }
      function advCompact(g) {
        return { c: g.adv.crates.map(function (c) { return [c.id, c.x, c.y, c.heavy ? 1 : 0, c.mirror || "", c.ice ? 1 : 0]; }), t: g.adv.tog || { A: 0, B: 0 }, m: g.adv.aim || 0 };
      }
      function advApplyCompact(g, a) {
        if (!a || !Array.isArray(a.c)) return;
        g.adv.crates = a.c.map(function (r) { var c = { id: r[0], x: r[1], y: r[2], heavy: Boolean(r[3]) }; if (r[4]) c.mirror = r[4]; if (r[5]) c.ice = true; return c; });
        if (a.t) g.adv.tog = a.t;
        g.adv.aim = a.m || false;
      }
      function hostReadInputs(pr) {
        var inp = pr && pr.in;
        if (!inp || !Array.isArray(inp.q)) return;
        if (inp.sid !== online.lastInSid) { online.lastInSid = inp.sid; online.lastInSeq = 0; online.lastDoneSeq = 0; }
        inp.q.forEach(function (item) {
          if (!Array.isArray(item) || typeof item[0] !== "number" || item[0] <= online.lastInSeq) return;
          online.lastInSeq = item[0];
          if (item[4] !== online.ep) { online.lastDoneSeq = item[0]; return; } // eski bölüme ait hamle
          if (mazeGame && mazeGame.netHold) { online.lastDoneSeq = item[0]; return; } // bekletme sırasında gelen eski hamleler uygulanmaz
          online.pending.push(item);
        });
        hostDrainInputs();
      }
      function hostCanAccept() {
        var g = mazeGame;
        return Boolean(g && g.online && g.online.role === "host" && !g.complete && !g.transitioning && !g.paused && !screenGame.hidden);
      }
      function hostDrainInputs() {
        var guard = 0, did = 0;
        while (online.pending.length && hostCanAccept() && guard < 20) {
          guard += 1;
          var it = online.pending.shift();
          online.lastDoneSeq = Math.max(online.lastDoneSeq, it[0]);
          var g = mazeGame, mine = g.online.myIdx, theirs = 1 - mine;
          if (it[1] === "m") {
            var dx = Math.max(-1, Math.min(1, Number(it[2]) || 0)), dy = Math.max(-1, Math.min(1, Number(it[3]) || 0));
            if (Math.abs(dx) + Math.abs(dy) !== 1) continue;
            heroUse(theirs);
            moveMazePlayer(dx, dy);
            if (mazeGame === g) { heroUse(mine); g.activeHero = mine; }
          } else if (it[1] === "a") {
            heroUse(theirs);
            var ax = Math.max(-1, Math.min(1, Number(it[2]) || 0)), ay = Math.max(-1, Math.min(1, Number(it[3]) || 0));
            if (Math.abs(ax) + Math.abs(ay) === 1) {
              g.facing = ay < 0 ? "up" : (ay > 0 ? "down" : (ax < 0 ? "left" : "right"));
              g.heroes[theirs].facing = g.facing;
            }
            useMazeAbility();
            heroUse(mine);
          } else if (it[1] === "g" && g.adv) {
            heroUse(theirs);
            advArmMagnet();
            heroUse(mine); g.activeHero = mine;
          } else if (it[1] === "h") {
            if (!g.started) { g.started = true; dismissMazeBanner(); }
            heroUse(theirs);
            useMazeHint();
            heroUse(mine);
            syncHintButton();
          }
          renderMazeGrid();
          did += 1;
        }
        if (mazeGame && mazeGame.complete) { online.pending.forEach(function (it) { online.lastDoneSeq = Math.max(online.lastDoneSeq, it[0]); }); online.pending = []; }
        // Arkadaşın hamlesi işlenir işlenmez sonucu gönder (110 ms'lik turu bekleme)
        if (did) hostPushSnapshot(false);
      }
      var SNAP_SKIP = { netHold: 1, petStill: 1, durakDurdu: 1, adv: 1, banner: 1, miniWaitT: 1, board: 1, grid: 1, explored: 1, visited: 1, readyChip: 1, bannerTimeout: 1, kittens: 1, trail: 1, ctx: 1, player: 1, prevCell: 1, heroType: 1, activeHero: 1, wet: 1, facing: 1, paused: 1, transitioning: 1, complete: 1, online: 1, noContinue: 1, kind: 1, level: 1, mode: 1, size: 1, start: 1, goal: 1, dateKey: 1, bannerKicker: 1, goalPartner: 1, duo: 1, theme: 1, seed: 1, chestWarnAt: 1 };
      var IDENT = /^[A-Za-z_][A-Za-z0-9_]*$/;
      function snapEnc(v, depth) {
        if (depth > 6) return null;
        if (v === null || typeof v === "number" || typeof v === "boolean") return typeof v === "number" && !isFinite(v) ? null : v;
        if (typeof v === "string") return v.length > 600 ? v.slice(0, 600) : v;
        if (Array.isArray(v)) return v.map(function (x) { return snapEnc(x, depth + 1); });
        if (typeof v === "object") {
          if (typeof Node !== "undefined" && v instanceof Node) return undefined;
          var keys = Object.keys(v).filter(function (k) { return k !== "els" && k !== "el" && typeof v[k] !== "function" && !(typeof Node !== "undefined" && v[k] instanceof Node); });
          if (keys.every(function (k) { return IDENT.test(k); })) {
            var o = {};
            keys.forEach(function (k) { var e = snapEnc(v[k], depth + 1); if (e !== undefined) o[k] = e; });
            return o;
          }
          return { __m: keys.map(function (k) { return [k, snapEnc(v[k], depth + 1)]; }) };
        }
        return undefined;
      }
      function snapDec(v) {
        if (Array.isArray(v)) return v.map(snapDec);
        if (v && typeof v === "object") {
          var o = {};
          if (Array.isArray(v.__m)) { v.__m.forEach(function (pair) { if (Array.isArray(pair) && typeof pair[0] === "string") o[pair[0]] = snapDec(pair[1]); }); return o; }
          Object.keys(v).forEach(function (k) { o[k] = snapDec(v[k]); });
          return o;
        }
        return v;
      }
      function exploredHex(g) {
        var bits = "", out = "";
        for (var y = 0; y < g.size; y += 1) for (var x = 0; x < g.size; x += 1) bits += g.explored[y][x] ? "1" : "0";
        while (bits.length % 4) bits += "0";
        for (var i = 0; i < bits.length; i += 4) out += parseInt(bits.slice(i, i + 4), 2).toString(16);
        return out;
      }
      function applyExploredHex(g, hex) {
        if (typeof hex !== "string") return;
        var bits = "";
        for (var i = 0; i < hex.length; i += 1) bits += ("000" + parseInt(hex.charAt(i), 16).toString(2)).slice(-4);
        var n = 0;
        for (var y = 0; y < g.size; y += 1) for (var x = 0; x < g.size; x += 1) { if (bits.charAt(n) === "1") g.explored[y][x] = true; n += 1; }
      }
      function hostSnapshot() {
        var g = mazeGame;
        heroSave();
        var data = {};
        Object.keys(g).forEach(function (k) {
          if (SNAP_SKIP[k]) return;
          if (k === "objects" && g.adv && g.adv.obj0) return;
          var e = snapEnc(g[k], 0);
          if (e !== undefined) data[k] = e;
        });
        var out = { ep: online.ep, g: data, ex: exploredHex(g), fx: online.fx.slice(-12), end: online.end };
        if (g.adv) out.a = advCompact(g);
        if (g.adv && g.adv.obj0) {
          var o0 = g.adv.obj0, ch = [], del = [];
          Object.keys(g.objects).forEach(function (k) { var v = JSON.stringify(g.objects[k]); if (!o0[k] || JSON.stringify(o0[k]) !== v) ch.push([k, g.objects[k]]); });
          Object.keys(o0).forEach(function (k) { if (!g.objects[k]) del.push(k); });
          out.o = { c: ch, d: del };
        }
        return out;
      }
      // Saatler her 100 ms'de değişir; tek başına gönderim sebebi sayılmaz (saniyede bir eşitlenir)
      var CLOCK_KEYS = { wispClock: 1, secMs: 1, worldMs: 1 };
      function hostPushSnapshot(force) {
        var g = mazeGame;
        if (!g || !g.online || g.online.role !== "host") return;
        var snap = hostSnapshot();
        var cur = {}, sig = [];
        Object.keys(snap.g).forEach(function (k) { cur[k] = JSON.stringify(snap.g[k]); if (!CLOCK_KEYS[k]) sig.push(k + "=" + cur[k]); });
        var parts = { ex: snap.ex, a: JSON.stringify(snap.a || null), o: JSON.stringify(snap.o || null), fx: JSON.stringify(snap.fx), end: JSON.stringify(snap.end) };
        var sigText = sig.join("|") + "#" + parts.ex + parts.a + parts.o + parts.fx + parts.end;
        var now = Date.now();
        var full = force || !online.sentKeys || now - online.lastFullAt > 5000;
        if (!full && sigText === online.lastSig && now - online.lastSendAt < 1000) return;
        online.snapN += 1;
        var out = { ep: snap.ep, v: 2, n: online.snapN, h: online.sid, ia: online.lastDoneSeq, is: online.lastInSid, end: snap.end };
        var prev = online.sentKeys || {};
        if (full) {
          out.full = 1; out.g = snap.g; out.ex = snap.ex; out.fx = snap.fx;
          if (snap.a) out.a = snap.a;
          if (snap.o) out.o = snap.o;
          online.lastFullAt = now;
        } else {
          out.g = {};
          Object.keys(cur).forEach(function (k) { if (CLOCK_KEYS[k] || prev[k] !== cur[k]) out.g[k] = snap.g[k]; });
          if (prev.__ex !== parts.ex) out.ex = snap.ex;
          if (prev.__fx !== parts.fx) out.fx = snap.fx;
          if (snap.a && prev.__a !== parts.a) out.a = snap.a;
          if (snap.o && prev.__o !== parts.o) out.o = snap.o;
        }
        cur.__ex = parts.ex; cur.__fx = parts.fx; cur.__a = parts.a; cur.__o = parts.o;
        online.sentKeys = cur;
        online.lastSig = sigText;
        online.lastSendAt = now;
        if (out.fx && JSON.stringify(out).length > 3760) out.fx = out.fx.slice(-4);
        roomPresence({ st: out });
      }
      // Partner kopuk ya da uygulamadan çıkmışsa (veya ev sahibi arka plandaysa) oyunu beklet
      function hostHold() {
        var g = mazeGame;
        if (!g || !g.online || g.online.role !== "host") return;
        var hold = Boolean(g.started && !g.complete && (!online.partner || online.partnerAway || online.sharedPause || document.hidden));
        if (hold) { g.paused = true; if (!g.netHold) { g.netHold = true; online.pending.forEach(function (it) { online.lastDoneSeq = Math.max(online.lastDoneSeq, it[0]); }); online.pending = []; } }
        else if (g.netHold) { g.netHold = false; g.paused = false; }
      }
      function hostTick() {
        if (online.role !== "host") return;
        hostHold();
        hostDrainInputs();
        hostPushSnapshot(false);
      }
      function fxPush(kind, args) {
        if (online.replaying || online.role !== "host" || !mazeGame || !mazeGame.online) return;
        online.fxSeq += 1;
        online.fx.push([online.fxSeq, kind, args]);
        if (online.fx.length > 24) online.fx.shift();
      }
      // Ev sahibinde olan efektleri (yazılar, parıltılar, toplamalar) arkadaşa de aktar
      var baseFloat = showMazeFloatText;
      showMazeFloatText = function (text, x, y, tone) { baseFloat(text, x, y, tone); fxPush("f", [String(text).slice(0, 60), x, y, tone || ""]); };
      var baseBurst = spawnMazeBurst;
      spawnMazeBurst = function (x, y, kind, count) { baseBurst(x, y, kind, count); fxPush("b", [x, y, kind, count]); };
      var baseCollect = onMazeCollect;
      onMazeCollect = function (type) { baseCollect(type); fxPush("c", [type]); };
      var baseHug = onMazeHug;
      onMazeHug = function () { baseHug(); fxPush("k", []); };
      var baseFinish = finishMazeLevel;
      finishMazeLevel = function (success, reason) {
        var g = mazeGame;
        var was = Boolean(g && g.complete);
        baseFinish(success, reason);
        if (g && g.online && g.online.role === "host" && g.complete && !was) {
          online.end = { s: success !== false, r: String(reason || "") };
          hostPushSnapshot(true);
        }
      };

      // ---------- Misafir tarafı ----------
      function guestReadHost(pr) {
        var lv = pr && pr.lv;
        if (lv && lv.mini && typeof lv.ep === "number" && lv.ep !== online.curEp) {
          online.curEp = lv.ep; online.sharedPause = false;
          online.lastFx = 0;
          online.hugShown = true;
          online.lastSnapN = 0; online.pred = []; online.predBlock = 0;
          online.ch = lv.hc === "gunes" ? "bulut" : "gunes";
          if (ONLINE_MINIS.indexOf(lv.mini) >= 0) {
            miniStart(lv.mini, "online");
            if (mazeGame && mazeGame.kind === "mini") {
              miniStopBot(); miniMakeOnline(mazeGame, "guest", myIdxFor(online.ch)); stopMazeWorld();
              if (lv.tour && typeof lv.tour.i === "number") { mazeGame.mini.tour = lv.tour; $("gameStageName").textContent = miniName(lv.mini) + " · Tur " + (lv.tour.i + 1) + "/" + (lv.tour.n || 3); }
            }
          }
          if (online.guestTimer) window.clearInterval(online.guestTimer);
          online.guestTimer = window.setInterval(guestTick, 100);
        } else if (lv && lv.adv && typeof lv.ep === "number" && lv.ep !== online.curEp) {
          online.curEp = lv.ep; online.sharedPause = false;
          online.lastFx = 0;
          online.hugShown = true;
          online.lastSnapN = 0; online.pred = []; online.predBlock = 0;
          online.ch = lv.hc === "gunes" ? "bulut" : "gunes";
          advOnlineInternal = true;
          try { advStart(Number(lv.n) || 101); } finally { advOnlineInternal = false; }
          if (mazeGame && mazeGame.kind === "adv") { advMakeOnline(mazeGame, "guest", myIdxFor(online.ch)); stopMazeWorld(); }
          if (online.guestTimer) window.clearInterval(online.guestTimer);
          online.guestTimer = window.setInterval(guestTick, 100);
        } else if (lv && typeof lv.ep === "number" && lv.ep !== online.curEp) {
          online.curEp = lv.ep; online.sharedPause = false;
          online.lastFx = 0;
          online.hugShown = false;
          online.lastSnapN = 0; online.pred = []; online.predBlock = 0;
          online.ch = lv.hc === "gunes" ? "bulut" : "gunes";
          startCoop(Number(lv.n) || 1, { seed: Number(lv.seed) || 1, mode: MODES.indexOf(lv.mode) >= 0 ? lv.mode : store.mode, race: Boolean(lv.race), online: { role: "guest", myIdx: myIdxFor(online.ch) } });
          stopMazeWorld();
          if (online.guestTimer) window.clearInterval(online.guestTimer);
          online.guestTimer = window.setInterval(guestTick, 100);
        }
        // Ev sahibinin oynadığı bölüm kalmadıysa (sayfayı yeniledi) misafir oda ekranına döner
        if (pr && pr.kl === 1 && !pr.lv && mazeGame && mazeGame.online && mazeGame.online.role === "guest" && !mazeGame.complete) {
          online.curEp = 0;
          if (online.guestTimer) { window.clearInterval(online.guestTimer); online.guestTimer = null; }
          goCoop();
          showCoopToast("⏳ Ev sahibi yeni bölümü açacak");
          return;
        }
        var st = pr && pr.st;
        if (st && st.ep === online.curEp && mazeGame && mazeGame.online && mazeGame.online.role === "guest") guestApply(st);
      }
      function guestTick() {
        var g = mazeGame;
        if (!g || !g.online || g.online.role !== "guest" || g.complete) return;
        if (typeof mazeKittenTick === "function") { try { mazeKittenTick(); } catch (error) {} }
      }
      function guestApply(st) {
        var g = mazeGame;
        // Aynı anlık görüntü (sunucunun yeniden ilettiği) ikinci kez işlenmez
        if (typeof st.n === "number" && st.n === online.lastSnapN && st.h === online.lastSnapH) return;
        if (typeof st.n === "number") { online.lastSnapN = st.n; online.lastSnapH = st.h || ""; }
        if (typeof st.ia === "number" && st.is === online.sid) online.ackIn = st.ia;
        var d = snapDec(st.g || {});
        var wasStarted = g.started;
        Object.keys(d).forEach(function (k) {
          if (SNAP_SKIP[k]) return;
          if (k === "heroes") {
            if (!Array.isArray(d.heroes)) return;
            d.heroes.forEach(function (h, i) {
              var gh = g.heroes[i];
              if (!gh || !h) return;
              Object.keys(h).forEach(function (hk) { if (hk !== "els") gh[hk] = h[hk]; });
            });
            return;
          }
          g[k] = d[k];
        });
        applyExploredHex(g, st.ex);
        if (g.adv && st.a) advApplyCompact(g, st.a);
        if (g.adv && g.adv.obj0 && st.o) {
          var no = JSON.parse(JSON.stringify(g.adv.obj0));
          (st.o.d || []).forEach(function (k) { delete no[k]; });
          (st.o.c || []).forEach(function (pr) { if (Array.isArray(pr) && typeof pr[0] === "string") no[pr[0]] = pr[1]; });
          g.objects = no;
        }
        g.ctx = null;
        heroUse(g.online.myIdx);
        g.activeHero = g.online.myIdx;
        guestReconcile(g);
        if (g.started && (!wasStarted || g.banner)) {
          dismissMazeBanner();
          if (g.readyChip && g.readyChip.parentNode) g.readyChip.parentNode.removeChild(g.readyChip);
          g.readyChip = null;
        }
        renderMazeGrid();
        updateMazeHud();
        syncHintButton();
        // Efektleri sırayla oynat
        var fx = Array.isArray(st.fx) ? st.fx : [];
        online.replaying = true;
        fx.forEach(function (e) {
          if (!Array.isArray(e) || typeof e[0] !== "number" || e[0] <= online.lastFx) return;
          online.lastFx = e[0];
          var a = Array.isArray(e[2]) ? e[2] : [];
          try {
            if (e[1] === "f") baseFloat(String(a[0] || ""), a[1], a[2], a[3] || undefined);
            else if (e[1] === "b") baseBurst(a[0], a[1], a[2], Math.min(30, Number(a[3]) || 8));
            else if (e[1] === "c" && typeof a[0] === "string") baseCollect(a[0]);
            else if (e[1] === "s" && store.story !== false && typeof storyShow === "function") {
              var storyKeys = Array.isArray(a[0]) ? a[0] : [];
              storyKeys = storyKeys.filter(function (key) { return typeof key === "string" && !((store.storySeen || {})[key]); });
              if (storyKeys.length) storyShow(storyKeys);
            }
          } catch (error) {}
        });
        online.replaying = false;
        if (g.heartCollected && !online.hugShown) {
          online.hugShown = true;
          mazeGrid.classList.add("has-collected-heart", "is-hugging-scene");
          try { celebrateMazeHeart(g.goal.x, g.goal.y, g.level); } catch (error) {}
          baseHug();
        }
        if (st.end && !g.complete) (g.kind === "adv" || g.kind === "mini" ? finishMazeLevel : baseFinish)(Boolean(st.end.s), st.end.r || "goal");
      }
      function sendInput(kind, a, b) {
        var g = mazeGame;
        if (!g || !g.online || !online.room) return;
        online.inSeq += 1;
        online.inQ.push([online.inSeq, kind, a || 0, b || 0, online.curEp]);
        // Ev sahibinin onayladığı hamleleri tekrar yollama
        online.inQ = online.inQ.filter(function (it) { return it[0] > online.ackIn; });
        if (online.inQ.length > 12) online.inQ = online.inQ.slice(-12);
        roomPresence({ in: { sid: online.sid, q: online.inQ.slice() } });
      }
      // ---------- Misafir hareket tahmini ----------
      // Kesin güvenli adımlar (boş zemin ya da toplanabilir/plaka, düşman/sandık yok, buzda değil; iki kahraman aynı karede durabilir)
      // ev sahibini beklemeden çizilir; ev sahibinin durumu gelince onaylanmamış adımlar yeniden uygulanır.
      // Tahmin edilemeyen bir adımdan sonra o adım onaylanana kadar tahmin yapılmaz.
      // Üstüne basınca kahramanı yerinden oynatmayan nesneler (toplanır ya da basılır)
      var PRED_SAFE = { shard: 1, key: 1, gkey: 1, ckey: 1, crystal: 1, filled: 1, ash: 1, plate: 1, hplate: 1, pplate: 1 };
      function predFree(g, x, y, idx) {
        if (!g.grid[y] || g.grid[y][x] !== 0) return false;
        var o = mazeObjAt(x, y);
        if (o && !PRED_SAFE[o.type]) {
          var elemOk = (o.type === "water" && idx === 0) || (o.type === "fire" && idx === 1);
          var doorOpen = Boolean(o.open && (o.type === "gate" || o.type === "lgate" || o.type === "ldoor"));
          if (!elemOk && !doorOpen) return false;
        }
        var hit = function (list) { return (list || []).some(function (e) { return e && e.alive !== false && e.x === x && e.y === y; }); };
        if (g.adv && hit(g.adv.crates)) return false;
        if (hit(g.shadows) || hit(g.wisps)) return false;
        return true;
      }
      function predCan(g, from, dx, dy, idx) {
        if (!g || g.complete || g.paused || g.transitioning || !g.started || g.dashArmed || g.race) return false;
        var here = mazeObjAt(from.x, from.y);
        if (here && here.type === "ice") return false;
        return predFree(g, from.x + dx, from.y + dy, idx);
      }
      function guestPredict(dx, dy) {
        var g = mazeGame;
        if (!g || !g.online || g.online.role !== "guest") return;
        var idx = g.online.myIdx;
        if (online.predBlock) return;
        var cur = heroPos(idx);
        if (!predCan(g, cur, dx, dy, idx)) { online.predBlock = online.inSeq; online.pred = []; return; }
        g.player = { x: cur.x + dx, y: cur.y + dy };
        g.facing = dy < 0 ? "up" : (dy > 0 ? "down" : (dx < 0 ? "left" : "right"));
        online.pred.push({ s: online.inSeq, dx: dx, dy: dy });
        renderMazeGrid();
      }
      function guestReconcile(g) {
        var ack = online.ackIn;
        online.pred = online.pred.filter(function (p) { return p.s > ack; });
        if (online.predBlock && online.predBlock <= ack) online.predBlock = 0;
        if (!online.pred.length) return;
        var idx = g.online.myIdx, pos = { x: g.player.x, y: g.player.y }, keep = [];
        for (var i = 0; i < online.pred.length; i += 1) {
          var p = online.pred[i];
          if (!predCan(g, pos, p.dx, p.dy, idx)) { online.predBlock = online.inSeq; break; }
          pos = { x: pos.x + p.dx, y: pos.y + p.dy };
          keep.push(p);
        }
        online.pred = keep;
        g.player = pos;
      }
      // Yerel hareket: online'da herkes yalnızca kendi karakterini yürütür
      function uiIc(id, cls) {
        return '<svg class="ui-ic' + (cls ? " " + cls : "") + '" aria-hidden="true"><use href="#ui-' + id + '"></use></svg>';
      }
      function chBadge(ch) {
        return uiIc(ch === "gunes" ? "flame" : "drop", "ch-ic " + (ch === "gunes" ? "is-fire" : "is-water"));
      }
      function onlineLocalMove(dx, dy) {
        var g = mazeGame;
        if (!g || !g.online) return false;
        if (g.online.role === "guest") {
          if (!online.partner || online.reconnecting) { showCoopToast("Arkadaşın bağlı değil"); return true; }
          if (online.partnerAway) { showCoopToast("Arkadaşının dönmesi bekleniyor"); return true; }
          if (online.sharedPause) { showCoopToast("Oyun durduruldu"); return true; }
          sendInput("m", dx, dy);
          guestPredict(dx, dy);
          return true;
        }
        if (online.sharedPause) { showCoopToast("Oyun durduruldu"); return true; }
        if (g.netHold) { showCoopToast(online.partner ? "Arkadaşının dönmesi bekleniyor" : "Arkadaşın bağlı değil"); return true; }
        heroUse(g.online.myIdx);
        g.activeHero = g.online.myIdx;
        moveMazePlayer(dx, dy);
        hostPushSnapshot(false);
        return true;
      }

      // ---------- Arayüz ----------
      var coopToastTimer = null;
      function showCoopToast(text) {
        var el = $("coopToast");
        el.textContent = text;
        el.hidden = false;
        el.classList.remove("is-in"); void el.offsetWidth; el.classList.add("is-in");
        window.clearTimeout(coopToastTimer);
        coopToastTimer = window.setTimeout(function () { el.hidden = true; }, 2600);
      }
      function renderCoop() {
        renderCoopOnline();
        renderCoopLevels();
      }
      function renderCoopLevels() {
        var box = $("coopLevels");
        var cp = store.coop;
        var guestLock = online.role === "guest";
        var total = Object.keys(cp.stars).reduce(function (s, k) { return s + (Number(cp.stars[k]) || 0); }, 0);
        $("coopLevelsInfo").textContent = "Bölüm " + Math.min(200, typeof nextUnplayed === "function" ? nextUnplayed(cp) : cp.unlocked) + "/200 · ★ " + total + "/600";
        box.replaceChildren();
        if (guestLock) {
          $("coopLevelsHint").textContent = online.partner ? "Bölümü ev sahibi seçiyor… seçince oyun burada otomatik başlar." : "Odaya bağlanınca ev sahibi bölümü seçecek.";
          return;
        }
        var escText = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
        var nx = nextUnplayed(cp);
        if (nx === 100 && Number(cp.stars[100]) > 0) nx = 101;
        var w = Math.ceil(Math.min(nx, 100) / 10), wd = COOP_WORLDS[w - 1];
        var stage = nx <= 100 ? getCoopStage(nx) : { name: "Macera · " + nx, intro: "Hikâye kampanyasının devamı." };
        var cont = document.createElement("button");
        cont.type = "button";
        cont.className = "btn btn-gold btn-big coop-continue";
        cont.innerHTML = uiIc("play") + "<span>Bölüm " + nx + " · " + escText(stage.name) + "</span>";
        cont.addEventListener("click", function () { coopNext(nx); });
        var map = document.createElement("button");
        map.type = "button";
        map.className = "btn coop-mapbtn";
        map.innerHTML = uiIc("map") + "<span>Tüm bölümler · 1–200</span>";
        map.addEventListener("click", function () { goLevels("coop"); });
        var race = document.createElement("button");
        race.type = "button";
        race.className = "btn coop-racebtn";
        race.innerHTML = uiIc("flag") + "<span>Kalp Avı yarışı · 60 sn</span>";
        race.addEventListener("click", function () { coopNext(raceLevel(), true); });
        box.appendChild(cont);
        box.appendChild(map);
        box.appendChild(race);
        // Faz L2: online mini oyunlar (yalnız MINI_AKTIF ve arkadaş bağlıyken ev sahibinde)
        if (typeof MINI_AKTIF !== "undefined" && MINI_AKTIF && online.role === "host" && online.partner && typeof miniStart === "function") {
          var mw = document.createElement("div");
          mw.className = "coop-minis";
          var mh = document.createElement("b");
          mh.innerHTML = uiIc("game") + "<span>Mini oyunlar · online</span>";
          mw.appendChild(mh);
          ONLINE_MINIS.forEach(function (id) {
            var b = document.createElement("button");
            b.type = "button"; b.className = "btn coop-minibtn"; b.dataset.mini = id;
            b.textContent = miniName(id);
            b.addEventListener("click", function () { onlineStartMini(id); });
            mw.appendChild(b);
          });
          box.appendChild(mw);
        }
        $("coopLevelsHint").textContent = online.role === "host" && online.partner ? "Seçtiğin bölüm ikinizde aynı anda başlar." : (online.role === "host" ? "Arkadaşın bağlanınca online başlar; şimdi başlarsan bu cihazda oynarsın." : "Bu cihazda iki kişi oynarsınız (online için yukarıdan oda kur).");
      }
      function renderCoopOnline() {
        var box = $("coopOnlineArea");
        if (!box) return;
        var html = "";
        var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
        var saved = !online.role ? savedRoom() : null;
        if (online.status === "init") {
          html = '<p class="coop-status">' + uiIc("clock") + '<span>Bağlantı hazırlanıyor…</span></p>';
        } else if (online.status === "connecting") {
          var waited = online.waking && online.wakeAt ? Math.floor((Date.now() - online.wakeAt) / 1000) : 0;
          html = waited >= 3
            ? '<p class="coop-status">' + uiIc("wifi") + '<span>Sunucu uyanıyor…</span> <b class="coop-wake">' + waited + ' sn</b></p><p class="coop-mini">' + (signalEdgeMode === "cf" ? 'Ağa bağlanılıyor; birkaç saniye içinde oda açılır.' : 'Sunucu bir süre boşta kalınca uykuya geçer; ilk bağlantı 1 dakikayı bulabilir. Sonrakiler anında.') + '</p>'
            : '<p class="coop-status">' + uiIc("wifi") + '<span>Sunucuya bağlanılıyor…</span></p>';
          if (!online.wakeTick) online.wakeTick = window.setInterval(function () { if (online.status !== "connecting") { window.clearInterval(online.wakeTick); online.wakeTick = null; return; } if (online.waking) renderCoopOnline(); }, 1000);
          html += '<button type="button" id="coopLeave" class="btn">' + (online.role ? "Odadan çık" : "Vazgeç") + "</button>";
        } else if (online.status === "unavailable") {
          html = '<p class="coop-status">Online bağlantı bu tarayıcıda açılamadı.</p><p class="coop-mini">İnternet bağlantını kontrol edip sayfayı yenile. Şimdilik aşağıdan aynı cihazda birlikte oynayabilirsiniz.</p>';
        } else if (!online.role) {
          if (pendingInvite) {
            html += '<div class="coop-invite"><p class="coop-status">' + uiIc("ticket") + '<span>Birlikte oynamaya davet edildin!</span></p><p class="coop-mini"><span>Oda kodu:</span> <b class="coop-code">' + esc(pendingInvite) + '</b></p>'
              + '<button type="button" id="coopInviteJoin" class="btn btn-gold btn-big">Odaya katıl</button>'
              + '<button type="button" id="coopInviteSkip" class="btn">Davetsiz devam et</button></div>';
          } else if (saved) {
            html += '<div class="coop-invite"><p class="coop-mini"><span>Önceki odan:</span> <b class="coop-code">' + esc(saved.code) + '</b></p>'
              + '<button type="button" id="coopRejoin" class="btn btn-gold">' + uiIc("undo") + '<span>Odaya geri dön</span></button></div>';
          }
          html += '<div class="coop-pick" role="group" aria-label="Karakterin"><span>Ben:</span>'
            + '<button type="button" class="coop-ch" data-ch="bulut" aria-pressed="' + (online.ch === "bulut") + '"><svg viewBox="0 0 52 72" aria-hidden="true"><use href="#pixel-avatar-bulut"></use></svg><span>' + esc(NM("bulut")) + '</span>' + uiIc("drop", "ch-ic is-water") + '</button>'
            + '<button type="button" class="coop-ch" data-ch="gunes" aria-pressed="' + (online.ch === "gunes") + '"><svg viewBox="0 0 52 72" aria-hidden="true"><use href="#pixel-avatar-gunes"></use></svg><span>' + esc(NM("gunes")) + '</span>' + uiIc("flame", "ch-ic is-fire") + '</button></div>';
          html += '<button type="button" id="coopHost" class="btn' + (pendingInvite ? "" : " btn-gold") + '">' + uiIc("home") + '<span>Oda kur</span></button>';
          onSoketHazirla();
          var open = online.rooms.filter(function (r) { return !r.busy; });
          if (open.length) {
            html += '<div class="coop-rooms"><small>' + (online.api && online.api.isSignal ? "Açık odalar" : "Açık odalar") + '</small>' + open.map(function (r) {
              return '<button type="button" class="btn coop-room" data-code="' + esc(r.code) + '">' + chBadge(r.ch) + '<span>' + esc(chName(r.ch)) + " bekliyor · " + esc(r.code) + " → Katıl</span></button>";
            }).join("") + "</div>";
          }
          html += '<div class="coop-join"><input id="coopCode" maxlength="4" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="KOD" aria-label="Oda kodu"><button type="button" id="coopJoin" class="btn">Koda katıl</button></div>';
        } else if (!online.partner) {
          if (online.role === "host") {
            html += '<p class="coop-status"><span>Oda kodun:</span> <b class="coop-code">' + esc(online.code) + '</b></p>';
            html += '<div class="coop-share">'
              + (navigator.share ? '<button type="button" id="coopShare" class="btn btn-gold">' + uiIc("share") + '<span>Davet gönder</span></button>' : "")
              + '<button type="button" id="coopCopy" class="btn' + (navigator.share ? "" : " btn-gold") + '">' + uiIc("link") + '<span>Bağlantıyı kopyala</span></button></div>';
            html += '<p class="coop-mini">Arkadaşın bağlantıya dokununca doğrudan bu odaya gelir. Ya da kodu paylaş: Bekleniyor…</p>';
          } else {
            html += '<p class="coop-status">' + uiIc("clock") + '<span>Odaya bağlanılıyor:</span> <b class="coop-code">' + esc(online.code) + '</b></p><p class="coop-mini">Ev sahibi çevrimiçi olunca otomatik bağlanırsın.</p>';
          }
          html += '<button type="button" id="coopLeave" class="btn">Odadan çık</button>';
        } else {
          var other = online.ch === "gunes" ? "bulut" : "gunes";
          html += '<p class="coop-status">' + uiIc("users") + '<span>Bağlandınız!</span> <span>Sen</span> <b>' + esc(chName(online.ch)) + '</b> ' + chBadge(online.ch) + ' · <span>arkadaşın</span> <b>' + esc(chName(other)) + '</b> ' + chBadge(other) + '</p>';
          html += online.role === "host" ? '<p class="coop-mini">Aşağıdan bir bölüm seç; ikinizde aynı anda başlar.</p>' : '<p class="coop-mini">Ev sahibi bölümü seçince oyun otomatik başlar.</p>';
          if (mazeGame && mazeGame.online && !mazeGame.complete) html += '<button type="button" id="coopResume" class="btn btn-gold">' + uiIc("play") + '<span>Oyuna dön</span></button>';
          if (online.role === "host") html += '<button type="button" id="coopAdv" class="btn">' + uiIc("compass") + '<span>Sezon 2 · Macera\'yı birlikte oyna</span></button>';
          html += '<button type="button" id="coopLeave" class="btn">Odadan çık</button>';
        }
        if (online.error) html += '<p class="coop-err">' + esc(online.error) + "</p>";
        box.innerHTML = html;
        online.error = "";
        Array.prototype.forEach.call(box.querySelectorAll(".coop-ch"), function (b) {
          b.addEventListener("click", function () { online.ch = b.dataset.ch === "gunes" ? "gunes" : "bulut"; renderCoopOnline(); });
        });
        Array.prototype.forEach.call(box.querySelectorAll(".coop-room"), function (b) { b.addEventListener("click", function () { joinByCode(b.dataset.code); }); });
        var h = $("coopHost"); if (h) h.addEventListener("click", function () { hostRoom(); });
        var j = $("coopJoin"); if (j) j.addEventListener("click", function () { joinByCode($("coopCode").value); });
        var c = $("coopCode"); if (c) c.addEventListener("keydown", function (e) { if (e.key === "Enter") joinByCode(c.value); });
        var lv = $("coopLeave"); if (lv) lv.addEventListener("click", leaveRoom);
        var ca = $("coopAdv"); if (ca) ca.addEventListener("click", function () { store.season = "adv"; saveStore(); goLevels(); });
        var rs = $("coopResume"); if (rs) rs.addEventListener("click", function () { showScreen(screenGame); fitBoard(); renderMazeGrid(); });
        var ij = $("coopInviteJoin"); if (ij) ij.addEventListener("click", function () { joinByCode(pendingInvite); });
        var is = $("coopInviteSkip"); if (is) is.addEventListener("click", function () { pendingInvite = null; clearInviteHash(); renderCoopOnline(); });
        var rj = $("coopRejoin"); if (rj) rj.addEventListener("click", function () {
          var r = savedRoom();
          if (!r) { renderCoopOnline(); return; }
          if (r.role === "host") hostRoom(r.code); else joinByCode(r.code, true);
        });
        var sh = $("coopShare"); if (sh) sh.addEventListener("click", shareInvite);
        var cp = $("coopCopy"); if (cp) cp.addEventListener("click", function () { copyInvite(inviteUrl(online.code)); });
        if (!screenCoop.hidden) renderCoopLevels();
      }
      function shareInvite() {
        if (!online.code) return;
        var url = inviteUrl(online.code);
        var text = (store.lang === "en" ? "Let's play Labirent together! Room code: " : "Labirent'te birlikte oynayalım! Oda kodu: ") + online.code;
        try {
          navigator.share({ title: "Labirent", text: text, url: url }).catch(function (e) { if (!e || e.name !== "AbortError") copyInvite(url); });
        } catch (e) { copyInvite(url); }
      }
      function fallbackCopy(t) {
        try {
          var ta = document.createElement("textarea");
          ta.value = t; ta.setAttribute("readonly", ""); ta.style.position = "fixed"; ta.style.top = "0"; ta.style.opacity = "0";
          document.body.appendChild(ta); ta.select();
          var ok = document.execCommand("copy");
          ta.parentNode.removeChild(ta);
          return ok;
        } catch (e) { return false; }
      }
      function copyInvite(url) {
        var done = function () { showCoopToast("Bağlantı kopyalandı"); };
        var fail = function () { if (fallbackCopy(url)) done(); else window.prompt(store.lang === "en" ? "Copy the link:" : "Bağlantıyı kopyala:", url); };
        try {
          if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(url).then(done, fail);
          else fail();
        } catch (e) { fail(); }
      }
      // ---------- Görünürlük ve ağ olayları ----------
      document.addEventListener("visibilitychange", function () {
        if (!online.room) return;
        roomPresence({ aw: document.hidden ? 1 : 0 });
        if (!document.hidden) {
          try { if (online.room.probe) online.room.probe(); } catch (e) {}
          if (online.role === "host" && mazeGame && mazeGame.online) { online.sentKeys = null; hostPushSnapshot(true); }
        }
        if (online.role === "host") hostHold();
        renderNet();
      });
      window.addEventListener("online", function () {
        if (online.room && online.room.probe && !online.reconnecting) { try { online.room.probe(); } catch (e) {} }
        // Ağ geri geldi: sıradaki denemeyi beklemeden hemen bağlan
        if (online.reconnecting && online.reconnectTimer) {
          window.clearTimeout(online.reconnectTimer);
          online.reconnectTries = 0;
          reconnectRoom();
        }
      });
      window.addEventListener("hashchange", function () {
        var code = readInviteCode();
        if (!code || code === online.code) return;
        pendingInvite = code;
        if (!online.role) { getRoomApi(); goCoop(); }
      });
      // Davet bağlantısıyla açıldıysa doğrudan Birlikte Oyna ekranına git
      if (pendingInvite) window.setTimeout(function () { try { getRoomApi(); goCoop(); } catch (e) {} }, 0);
      // Oyun açılır açılmaz sunucuyu ve TURN kimlik bilgisini hazırla: oyuncu Birlikte Oyna'ya gelene kadar anında hazır olsun
      if (!/^(localhost|127\.0\.0\.1|\[::1\])$/i.test(window.location.hostname)) window.setTimeout(function () { try { wakeSignalServer(); fetchIceServers(); } catch (e) {} }, 0);
      $("coopBack").addEventListener("click", goTitle);
