      // ===================================================================
      // 👫 BİRLİKTE OYNA — aynı cihazda ya da online (iki ayrı cihazdan)
      // Online: oda kuran "ev sahibi" oyunu yönetir; partnerin hamleleri ona
      // gider, o da oyunun durumunu partnere yollar. Haritayı iki taraf da aynı
      // tohumdan üretir, böylece ikisinde de birebir aynı labirent oluşur.
      // ===================================================================
      var screenCoop = $("screenCoop");
      // ---------- İki kişilik kampanya: 10 dünya × 10 bölüm ----------
      var COOP_WORLDS = [
        { id: 1, name: "El Ele", short: "El Ele", icon: "💞", theme: "temple", intro: "Biri pembe plakada beklerken diğeri kapıdan geçer. Sırayla, el ele!",
          names: ["İlk Adım", "Pembe Plaka", "Sırayla Geçiş", "Kıvılcım", "Islak Eller", "Çift Kapı", "Buz Kırıcı", "Ortak Anahtar", "Güven", "El Ele Zirve"] },
        { id: 2, name: "Alev ile Damla", short: "Alev", icon: "🔥", theme: "duo", intro: "Güneş alevlerden geçer; Bulut kovayla söndürür. Güneş suya giremez!",
          names: ["Alev Perdesi", "Kova Zinciri", "Islak Yol", "Yangın Koridoru", "Sıcak Buhar", "Su Taşıyıcı", "Alev Labirenti", "Fıskiye Dansı", "Kor ve Damla", "Ateş Kalbi"] },
        { id: 3, name: "Buz ve Alev", short: "Buz", icon: "❄️", theme: "ice", intro: "Buz bloklarını yalnızca Güneş eritir; buzda bir şeye çarpana kadar kayarsınız.",
          names: ["Kaygan Zemin", "Buz Duvarı", "Eriyen Kapılar", "Kızak", "Donmuş Göl", "Buz Sarayı", "Sıcak Nefes", "Çığ", "Kar Tanesi", "Buzul Kalbi"] },
        { id: 4, name: "Rock Festivali", short: "Rock", icon: "🎸", theme: "rock", intro: "Kulis anahtarları, duman makineleri ve sahne kapıları. Rock'n'roll!",
          names: ["Sahne Arkası", "Kulis Anahtarı", "Ses Kontrol", "Ampli Ateşi", "Duman Makinesi", "Bas Solo", "Kalabalık", "Gitar Teli", "Bis!", "Final Konseri"] },
        { id: 5, name: "Ankara Buluşması", short: "Ankara", icon: "🐈", theme: "ankara", intro: "Kampüste zamanlı turnikeler ve kayıp kediler. Buluşma Kızılay'da!",
          names: ["Kızılay", "Cebeci Yokuşu", "Tandoğan Turnikesi", "Sıhhiye Köprüsü", "Dikimevi", "Kampüs Kedileri", "Kütüphane", "Kantin Kuyruğu", "Mezuniyet", "Ankara Akşamı"] },
        { id: 6, name: "Gölge Ormanı", short: "Orman", icon: "🌲", theme: "forest", intro: "Karanlık daha yoğun; gölgeler ve ateş ruhları dolaşıyor. Birbirinizi kaybetmeyin.",
          names: ["Alacakaranlık", "Fısıltılar", "Ateş Böcekleri", "Kayıp Patika", "Gölge Avcısı", "Sisli Dere", "Baykuş Tepesi", "Kök Labirenti", "Ay Işığı", "Orman Kalbi"] },
        { id: 7, name: "Portal Aşkı", short: "Portal", icon: "🌀", theme: "portal", intro: "Mor portallar sizi labirentin öbür ucuna atar. Kim nereye düştü?",
          names: ["İlk Işınlanma", "Mor Kapı", "Ters Yüz", "Yıldız Geçidi", "Zaman Kayması", "Ayna Dünyası", "Çift Portal", "Boşluk", "Kuantum Kalp", "Sonsuz Döngü"] },
        { id: 8, name: "Kristal Kalpler", short: "Kristal", icon: "🔮", theme: "crystal", intro: "Zifiri karanlık; ışık kristalleri fenerinizi büyütür ve gölgeleri dondurur.",
          names: ["Işık Kırılması", "Kristal Mağara", "Karanlık Fener", "Parıltı", "Gökkuşağı", "Prizma", "Ametist", "Elmas Damarı", "Işık Yolu", "Kristal Kalp"] },
        { id: 9, name: "Fırtına", short: "Fırtına", icon: "⚡", theme: "chaos", intro: "Her şey bir arada: kapılar, alevler, buz, ruhlar ve zamanlı plakalar.",
          names: ["Şimşek", "Rüzgâr", "Sağanak", "Dolu", "Kasırga Gözü", "Yıldırım", "Gök Gürültüsü", "Fırtına Öncesi", "Kaos", "Fırtınanın Kalbi"] },
        { id: 10, name: "Sonsuza Dek", short: "Sonsuz", icon: "🎂", theme: "heart", intro: "Son dünya. En zor labirentler, en tatlı kavuşma.",
          names: ["Söz", "Yemin", "Hatıralar", "Yol Arkadaşı", "Uzaklar Yakın", "Kavuşma", "İki Kalp", "Sonsuz Yol", "Mumlar", "Doğum Günü"] }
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
        if (level === 100) intro = "Yüzüncü iki kişilik bölüm. Kalbe birlikte ulaşın… parti sizi bekliyor! 🎂";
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
          var me = g.online.myIdx === 0 ? NM("bulut") + " 💧" : NM("gunes") + " 🔥";
          var other = g.online.myIdx === 0 ? NM("gunes") + " 🔥" : NM("bulut") + " 💧";
          $("touchHint").textContent = "Online: sen " + me + " · partnerin " + other + ". Kalpte buluşun!";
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
            g.banner.children[1].textContent = "🏁 Kalp Avı";
            g.banner.children[2].textContent = "60 saniye! Kalpleri topla; en çok toplayan ya da " + RACE_TARGET + " kalbe ilk ulaşan kazanır.";
            if (g.banner.children[3]) g.banner.children[3].textContent = "💧 " + NM("bulut") + "  vs  🔥 " + NM("gunes");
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
        g.bannerKicker = "🏁 KALP AVI · " + RACE_TARGET + " KALP KAZANIR";
        $("gameKicker").textContent = (g.online ? "🌐 ONLINE · " : "👫 ") + "🏁 KALP AVI · 60 SN";
        $("gameStageName").textContent = "🏁 Kalp Avı";
        $("touchHint").textContent = "Yarış! En çok kalbi toplayan kazanır · " + RACE_TARGET + " kalbe ulaşan anında kazanır.";
        try { resetToasts(); } catch (error) {}
        renderMazeGrid(); updateMazeHud(); syncHintButton();
      }
      function raceLevel() { return 21 + Math.floor(Math.random() * 30); }
      function goCoop() {
        wakeSignalServer();
        hideParty();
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
        kissShown: false, replaying: false, status: "init", error: "", reconnectTimer: null, reconnecting: false
      };
      var ROOM_ALPHABET = "ABCDEFGHJKLMNPRSTUVYZ23456789";
      function makeRoomCode() {
        var s = "";
        for (var i = 0; i < 4; i += 1) s += ROOM_ALPHABET.charAt(Math.floor(Math.random() * ROOM_ALPHABET.length));
        return s;
      }
      var roomApiPromise = null;
      var SIGNAL_URL = "wss://labirent.onrender.com";
      var SIGNAL_WAKE_URL = "https://labirent.onrender.com/healthz", signalWakePromise = null, signalWakeAt = 0;
      function wakeSignalServer() {
        if (signalWakePromise && Date.now() - signalWakeAt < 10 * 60 * 1000) return signalWakePromise;
        signalWakeAt = Date.now();
        try { signalWakePromise = window.fetch(SIGNAL_WAKE_URL, { cache: "no-store" }).then(function () { return true; }, function () { return false; }); }
        catch (e) { signalWakePromise = Promise.resolve(false); }
        return signalWakePromise;
      }
      function makeSignalApi() {
        if (!window.WebSocket) return null;
        var api = { isSignal: true, presence: function () {}, onPeers: function () { return function () {}; }, join: function (name, role) {
          return new Promise(function (resolve, reject) {
            var ws = new WebSocket(SIGNAL_URL), callbacks = [], joined = false, settled = false, seenPresence = false;
            var peer = { sameTab: false, kind: "viewer", presence: {} };
            var timer = window.setTimeout(function () { failJoin("signal-timeout"); }, 70000);
            function failJoin(code) {
              if (settled) return;
              settled = true;
              window.clearTimeout(timer);
              try { ws.close(); } catch (e) {}
              reject(new Error(code || "signal-error"));
            }
            function notifyFail(error) {
              callbacks.slice().forEach(function (x) { if (x.fail) { try { x.fail(error); } catch (e) {} } });
            }
            function notifyPeers(peers) {
              callbacks.slice().forEach(function (x) { try { x.ok({ peers: peers }); } catch (e) {} });
            }
            var room = {
              presence: function (patch) { try { if (ws.readyState === WebSocket.OPEN) ws.send(JSON.stringify({ type: "presence", presence: patch })); } catch (e) {} },
              onPeers: function (ok, fail) {
                var entry = { ok: ok, fail: fail };
                callbacks.push(entry);
                if (seenPresence) { try { ok({ peers: [peer] }); } catch (e) {} }
                return function () { callbacks = callbacks.filter(function (x) { return x !== entry; }); };
              },
              leave: function () { try { ws.close(); } catch (e) {} return Promise.resolve(); }
            };
            ws.onopen = function () {
              try { ws.send(JSON.stringify({ type: "join", room: name, role: role })); }
              catch (e) { failJoin("signal-error"); }
            };
            ws.onerror = function () {
              if (!joined) failJoin("signal-error");
              else notifyFail(new Error("signal-error"));
            };
            ws.onmessage = function (ev) {
              var m; try { m = JSON.parse(ev.data); } catch (e) { return; }
              if (m.type === "joined") {
                if (!settled) { joined = true; settled = true; window.clearTimeout(timer); resolve(room); }
              } else if (m.type === "full" || (m.type === "error" && m.code === "room-full")) failJoin("room-full");
              else if (m.type === "error") failJoin(m.code || "signal-error");
              else if (m.type === "presence") {
                var next = m.presence || {};
                Object.keys(next).forEach(function (key) { if (next[key] === null) delete peer.presence[key]; else peer.presence[key] = next[key]; });
                seenPresence = true;
                notifyPeers([peer]);
              } else if (m.type === "peer-left") {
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
              var timer = window.setTimeout(function () { resolve(null); }, 12000);
              window.claude.use("room").then(function (api) { window.clearTimeout(timer); resolve(api || null); }, function () { window.clearTimeout(timer); resolve(null); });
              return;
            }
            if (/\.github\.io$|^localhost$|^127\.0\.0\.1$/i.test(window.location.hostname)) { resolve(makeSignalApi()); return; }
            tries += 1;
            if (tries > 30) { resolve(makeSignalApi()); return; }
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
      function chEmoji(ch) { return ch === "gunes" ? "🔥" : "💧"; }

      // Lobi: açık odaları listele (oda kuran lobide kendini duyurur)
      function watchLobby() {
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
        return { mode: l.mode === "klasik" ? "klasik" : "hd", arena: String(l.arena || "diorama"), char: String(l.char || "v3") };
      }
      function applyOnlineLook(packet) {
        if (!packet || typeof packet !== "object") return;
        var l = store.look || (store.look = {});
        if (packet.mode === "hd" || packet.mode === "klasik") l.mode = packet.mode;
        if (/^(diorama|pastel|gece)$/.test(packet.arena || "")) l.arena = packet.arena;
        if (/^(v1|v2|v3|piksel|gercekci|blok|oyuncak)$/.test(packet.char || "")) l.char = packet.char;
        try { if (mazeGame) { renderMazeGrid(); updateMazeHud(); } } catch (error) {}
      }
      function lobbyPresence(patch) {
        if (!online.api) return;
        try {
          var r = online.api.presence(patch);
          if (r && r.catch) r.catch(function () {});
        } catch (error) {}
      }

      function joinRoom(code, role) {
        var api = online.api;
        if (!api) return Promise.reject(new Error("no-room"));
        var name = "kl-" + code.toLowerCase();
        if (api.isSignal) return api.join(name, role);
        return api.join(name).catch(function () { return api; }); // claude odası desteklemiyorsa ortak lobiye dön
      }
      function roomJoinError(error, role) {
        var code = error && error.message;
        if (code === "room-full") return "Bu oda dolu. Ev sahibinden yeni bir oda kodu iste.";
        if (code === "role-taken") return role === "host" ? "Bu oda kodu kullanımda. Yeniden oda kurmayı dene." : "Bu odada aynı oyuncu rolü zaten dolu.";
        if (code === "signal-timeout" || code === "signal-closed") return "Sunucu yanıt vermedi. Bağlantı kurulamadı; yeniden dene.";
        if (code === "invalid-room" || code === "invalid-role") return "Oda bilgisi geçersiz. Kodu kontrol edip tekrar dene.";
        return "Online sunucuya bağlanılamadı. Biraz sonra tekrar dene.";
      }

      function hostRoom() {
        if (!online.api || online.role) return;
        var code = makeRoomCode();
        online.status = "connecting";
        renderCoopOnline();
        joinRoom(code, "host").then(function (room) {
          online.room = room;
          online.role = "host";
          online.code = code;
          online.partner = null;
          online.lastInSeq = 0; online.lastInSid = null; online.pending = [];
          online.status = "waiting";
          roomPresence({ kl: 1, r: "host", code: code, ch: online.ch, look: onlineLookPacket(), lv: null, st: null });
          lobbyPresence({ klhost: { code: code, ch: online.ch, busy: false } });
          listenRoom();
          renderCoopOnline();
        }, function (error) {
          online.status = "idle";
          online.error = roomJoinError(error, "host");
          renderCoopOnline();
        });
      }
      function joinByCode(code) {
        code = String(code || "").toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 4);
        if (!online.api || online.role || code.length !== 4) {
          online.error = code.length !== 4 ? "Kod 4 karakter olmalı." : "";
          renderCoopOnline();
          return;
        }
        online.status = "connecting";
        renderCoopOnline();
        joinRoom(code, "guest").then(function (room) {
          online.room = room;
          online.role = "guest";
          online.code = code;
          online.partner = null;
          online.inSeq = 0; online.inQ = [];
          online.sid = Math.random().toString(36).slice(2, 10);
          online.curEp = 0; online.lastFx = 0;
          online.status = "waiting";
          roomPresence({ kl: 1, r: "guest", code: code, in: { sid: online.sid, q: [] } });
          listenRoom();
          renderCoopOnline();
        }, function (error) {
          online.status = "idle";
          online.error = roomJoinError(error, "guest");
          renderCoopOnline();
        });
      }
      function leaveRoom() {
        var wasInGame = mazeGame && mazeGame.online;
        if (online.reconnectTimer) { window.clearTimeout(online.reconnectTimer); online.reconnectTimer = null; }
        online.reconnecting = false;
        online.unsub.forEach(function (u) { try { u(); } catch (error) {} });
        online.unsub = [];
        if (online.room && online.room !== online.api && online.room.leave) { try { online.room.leave().catch(function () {}); } catch (error) {} }
        else if (online.room) roomPresence({ kl: null, r: null, code: null, ch: null, lv: null, st: null, in: null });
        if (online.role === "host") lobbyPresence({ klhost: null });
        online.room = null; online.role = null; online.code = null; online.partner = null; online.partnerSeen = false;
        online.status = online.api ? "idle" : "unavailable";
        if (online.stTimer) { window.clearInterval(online.stTimer); online.stTimer = null; }
        if (online.guestTimer) { window.clearInterval(online.guestTimer); online.guestTimer = null; }
        if (wasInGame) goCoop(); else renderCoop();
      }

      function listenRoom() {
        var room = online.room;
        try {
          online.unsub.push(room.onPeers(onRoomPeers, function () {
            if (!online.role || !online.code || online.reconnecting) return;
            online.reconnecting = true;
            online.status = "connecting";
            online.error = "Bağlantı koptu, yeniden bağlanılıyor…";
            renderCoopOnline();
            if (online.reconnectTimer) window.clearTimeout(online.reconnectTimer);
            online.reconnectTimer = window.setTimeout(function reconnectRoom() {
              var role = online.role, code = online.code, oldUnsub = online.unsub.slice();
              oldUnsub.forEach(function (u) { try { u(); } catch (error) {} });
              online.unsub = [];
              joinRoom(code, role).then(function (newRoom) {
                online.room = newRoom;
                online.role = role;
                online.code = code;
                online.partner = null;
                online.status = "waiting";
                if (role === "host") roomPresence({ kl: 1, r: "host", code: code, ch: online.ch, look: onlineLookPacket(), lv: null, st: null });
                else roomPresence({ kl: 1, r: "guest", code: code, in: { sid: online.sid, q: [] } });
                online.reconnecting = false;
                online.reconnectTimer = null;
                listenRoom();
                renderCoopOnline();
              }, function () {
                online.reconnectTimer = window.setTimeout(reconnectRoom, 2000);
              });
            }, 1200);
          }));
        } catch (error) {}
        if (online.role === "host" && !online.stTimer) online.stTimer = window.setInterval(hostTick, 110);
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
          showCoopToast("💞 Partnerin bağlandı!");
          playKiss();
          renderCoopOnline();
        } else if (!partner && before) {
          online.status = "waiting";
          if (online.role === "host") lobbyPresence({ klhost: { code: online.code, ch: online.ch, busy: false } });
          showCoopToast("📡 Partnerinin bağlantısı koptu… bekleniyor");
          renderCoopOnline();
        }
        if (!partner) return;
        readPing(partner.presence);
        if (online.role === "host") hostReadInputs(partner.presence);
        else guestReadHost(partner.presence);
      }

      // ---------- 📍 İşaret ve emoji (sesli sohbet olmadan iletişim) ----------
      var EMOS = ["💗", "😘", "👍", "😂", "👀", "🆘"];
      var pingSeq = 0, lastPxSeen = 0, lastPxFrom = null, pingArmed = false, lastSentPing = 0;
      function showPing(x, y, mine) {
        var g = mazeGame;
        if (!g || screenGame.hidden) return;
        var el = document.createElement("div");
        el.className = "maze-ping" + (mine ? " is-mine" : "");
        el.style.setProperty("--ax", x); el.style.setProperty("--ay", y);
        el.innerHTML = "<i></i><i></i><b>📍</b>";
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
        if (e === "😘" || e === "💗") playKiss(); else tone(e === "🆘" ? 440 : 784, .1, "triangle", .07);
      }
      function sendPx(px) {
        pingSeq += 1;
        px.s = pingSeq; px.f = online.sid;
        roomPresence({ px: px });
      }
      function myIdx() { var g = mazeGame; return g && g.online ? g.online.myIdx : 0; }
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
        bar.setAttribute("aria-label", "Partnerine işaret ve emoji gönder");
        var pin = document.createElement("button");
        pin.type = "button"; pin.className = "emo-btn emo-pin"; pin.textContent = "📍"; pin.title = "İşaret koy: sonra tahtada bir kareye dokun";
        pin.setAttribute("aria-label", "İşaret koy");
        pin.addEventListener("click", function () { pingArmed = !pingArmed; pin.classList.toggle("is-armed", pingArmed); mazeGrid.classList.toggle("is-pinging", pingArmed); });
        bar.appendChild(pin);
        EMOS.forEach(function (e) {
          var b = document.createElement("button");
          b.type = "button"; b.className = "emo-btn"; b.textContent = e; b.setAttribute("aria-label", "Emoji gönder " + e);
          b.addEventListener("click", function () {
            if (!mazeGame || !mazeGame.online) return;
            showEmo(e, myIdx());
            sendPx({ k: "e", e: e });
          });
          bar.appendChild(b);
        });
        var stage = mazeGrid.parentNode;
        stage.parentNode.insertBefore(bar, stage.nextSibling);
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
        roomPresence({ lv: { n: level, seed: seed, mode: mode, ep: online.ep, hc: online.ch, race: race ? 1 : 0 }, st: null });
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
        roomPresence({ lv: { n: level, adv: 1, ep: online.ep, hc: online.ch }, st: null });
        hostPushSnapshot(true);
      }
      function advMakeOnline(g, role, myIdx) {
        g.online = { role: role, myIdx: myIdx };
        g.ctx = null; heroUse(myIdx); g.activeHero = myIdx;
        $("gameKicker").textContent = "🌐 ONLINE · MACERA · BÖLÜM " + g.level;
        $("touchHint").textContent = "🌐 Online: yalnız kendi karakterini (" + chEmoji(online.ch) + " " + chName(online.ch) + ") yönetirsin. Geri al kapalı; yeniden başlatmayı ev sahibi yapar.";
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
        if (inp.sid !== online.lastInSid) { online.lastInSid = inp.sid; online.lastInSeq = 0; }
        inp.q.forEach(function (item) {
          if (!Array.isArray(item) || typeof item[0] !== "number" || item[0] <= online.lastInSeq) return;
          online.lastInSeq = item[0];
          if (item[4] !== online.ep) return; // eski bölüme ait hamle
          online.pending.push(item);
        });
        hostDrainInputs();
      }
      function hostCanAccept() {
        var g = mazeGame;
        return Boolean(g && g.online && g.online.role === "host" && !g.complete && !g.transitioning && !g.paused && !screenGame.hidden);
      }
      function hostDrainInputs() {
        var guard = 0;
        while (online.pending.length && hostCanAccept() && guard < 20) {
          guard += 1;
          var it = online.pending.shift();
          var g = mazeGame, mine = g.online.myIdx, theirs = 1 - mine;
          if (it[1] === "m") {
            var dx = Math.max(-1, Math.min(1, Number(it[2]) || 0)), dy = Math.max(-1, Math.min(1, Number(it[3]) || 0));
            if (Math.abs(dx) + Math.abs(dy) !== 1) continue;
            heroUse(theirs);
            moveMazePlayer(dx, dy);
            if (mazeGame === g) { heroUse(mine); g.activeHero = mine; }
          } else if (it[1] === "a") {
            heroUse(theirs);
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
        }
        if (mazeGame && mazeGame.complete) online.pending = [];
      }
      var SNAP_SKIP = { adv: 1, board: 1, grid: 1, explored: 1, visited: 1, readyChip: 1, bannerTimeout: 1, kittens: 1, trail: 1, ctx: 1, player: 1, prevCell: 1, heroType: 1, activeHero: 1, wet: 1, facing: 1, paused: 1, transitioning: 1, complete: 1, online: 1, noContinue: 1, kind: 1, level: 1, mode: 1, size: 1, start: 1, goal: 1, dateKey: 1, bannerKicker: 1, goalPartner: 1, duo: 1, theme: 1, seed: 1, chestWarnAt: 1 };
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
      function hostPushSnapshot(force) {
        var g = mazeGame;
        if (!g || !g.online || g.online.role !== "host") return;
        var snap = hostSnapshot();
        var text = JSON.stringify(snap);
        if (!force && text === online.lastSt) return;
        if (text.length > 3760) { snap.fx = snap.fx.slice(-4); text = JSON.stringify(snap); }
        online.lastSt = text;
        roomPresence({ st: snap });
      }
      function hostTick() {
        if (online.role !== "host") return;
        hostDrainInputs();
        hostPushSnapshot(false);
      }
      function fxPush(kind, args) {
        if (online.replaying || online.role !== "host" || !mazeGame || !mazeGame.online) return;
        online.fxSeq += 1;
        online.fx.push([online.fxSeq, kind, args]);
        if (online.fx.length > 24) online.fx.shift();
      }
      // Ev sahibinde olan efektleri (yazılar, parıltılar, toplamalar) partnere de aktar
      var baseFloat = showMazeFloatText;
      showMazeFloatText = function (text, x, y, tone) { baseFloat(text, x, y, tone); fxPush("f", [String(text).slice(0, 60), x, y, tone || ""]); };
      var baseBurst = spawnMazeBurst;
      spawnMazeBurst = function (x, y, kind, count) { baseBurst(x, y, kind, count); fxPush("b", [x, y, kind, count]); };
      var baseCollect = onMazeCollect;
      onMazeCollect = function (type) { baseCollect(type); fxPush("c", [type]); };
      var baseKiss = onMazeKiss;
      onMazeKiss = function () { baseKiss(); fxPush("k", []); };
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
        if (lv && lv.adv && typeof lv.ep === "number" && lv.ep !== online.curEp) {
          online.curEp = lv.ep;
          online.lastFx = 0;
          online.kissShown = true;
          online.ch = lv.hc === "gunes" ? "bulut" : "gunes";
          advOnlineInternal = true;
          try { advStart(Number(lv.n) || 101); } finally { advOnlineInternal = false; }
          if (mazeGame && mazeGame.kind === "adv") { advMakeOnline(mazeGame, "guest", myIdxFor(online.ch)); stopMazeWorld(); }
          if (online.guestTimer) window.clearInterval(online.guestTimer);
          online.guestTimer = window.setInterval(guestTick, 100);
        } else if (lv && typeof lv.ep === "number" && lv.ep !== online.curEp) {
          online.curEp = lv.ep;
          online.lastFx = 0;
          online.kissShown = false;
          online.ch = lv.hc === "gunes" ? "bulut" : "gunes";
          startCoop(Number(lv.n) || 1, { seed: Number(lv.seed) || 1, mode: MODES.indexOf(lv.mode) >= 0 ? lv.mode : store.mode, race: Boolean(lv.race), online: { role: "guest", myIdx: myIdxFor(online.ch) } });
          stopMazeWorld();
          if (online.guestTimer) window.clearInterval(online.guestTimer);
          online.guestTimer = window.setInterval(guestTick, 100);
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
        if (g.started && !wasStarted) {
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
          } catch (error) {}
        });
        online.replaying = false;
        if (g.heartCollected && !online.kissShown) {
          online.kissShown = true;
          mazeGrid.classList.add("has-collected-heart", "is-kissing-scene");
          try { celebrateMazeHeart(g.goal.x, g.goal.y, g.level); } catch (error) {}
          baseKiss();
        }
        if (st.end && !g.complete) (g.kind === "adv" ? finishMazeLevel : baseFinish)(Boolean(st.end.s), st.end.r || "goal");
      }
      function sendInput(kind, a, b) {
        var g = mazeGame;
        if (!g || !g.online || !online.room) return;
        online.inSeq += 1;
        online.inQ.push([online.inSeq, kind, a || 0, b || 0, online.curEp]);
        if (online.inQ.length > 12) online.inQ.shift();
        roomPresence({ in: { sid: online.sid, q: online.inQ.slice() } });
      }
      // Yerel hareket: online'da herkes yalnızca kendi karakterini yürütür
      function onlineLocalMove(dx, dy) {
        var g = mazeGame;
        if (!g || !g.online) return false;
        if (g.online.role === "guest") {
          if (!online.partner) { showCoopToast("📡 Partnerin bağlı değil"); return true; }
          sendInput("m", dx, dy);
          return true;
        }
        heroUse(g.online.myIdx);
        g.activeHero = g.online.myIdx;
        moveMazePlayer(dx, dy);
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
        $("coopLevelsInfo").textContent = "Bölüm " + Math.min(200, cp.unlocked) + "/200 · ★ " + total + "/600";
        box.replaceChildren();
        if (guestLock) {
          $("coopLevelsHint").textContent = online.partner ? "Bölümü ev sahibi seçiyor… seçince oyun burada otomatik başlar ⏳" : "Odaya bağlanınca ev sahibi bölümü seçecek.";
          return;
        }
        var nx = nextUnplayed(cp);
        if (nx === 100 && Number(cp.stars[100]) > 0) nx = 101;
        var w = Math.ceil(Math.min(nx, 100) / 10), wd = COOP_WORLDS[w - 1];
        var stage = nx <= 100 ? getCoopStage(nx) : { name: "Macera · " + nx, intro: "Hikâye kampanyasının devamı." };
        var cont = document.createElement("button");
        cont.type = "button";
        cont.className = "btn btn-gold btn-big coop-continue";
        cont.textContent = "▶ Bölüm " + nx + " · " + wd.icon + " " + stage.name;
        cont.addEventListener("click", function () { coopNext(nx); });
        var map = document.createElement("button");
        map.type = "button";
        map.className = "btn coop-mapbtn";
        map.textContent = "🗺️ Hikâye kampanyası · 1–200";
        map.addEventListener("click", function () { goLevels("coop"); });
        var race = document.createElement("button");
        race.type = "button";
        race.className = "btn coop-racebtn";
        race.textContent = "🏁 Kalp Avı yarışı · 60 sn";
        race.addEventListener("click", function () { coopNext(raceLevel(), true); });
        box.appendChild(cont);
        box.appendChild(map);
        box.appendChild(race);
        $("coopLevelsHint").textContent = online.role === "host" && online.partner ? "Seçtiğin bölüm ikinizde aynı anda başlar 🌐" : (online.role === "host" ? "Partnerin bağlanınca online başlar; şimdi başlarsan bu cihazda oynarsın." : "Bu cihazda iki kişi oynarsınız 🎮 (online için yukarıdan oda kur).");
      }
      function renderCoopOnline() {
        var box = $("coopOnlineArea");
        if (!box) return;
        var html = "";
        var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
        if (online.status === "init") {
          html = '<p class="coop-status">⏳ Bağlantı hazırlanıyor…</p>';
        } else if (online.status === "connecting") {
          html = '<p class="coop-status">⏳ Sunucuya bağlanılıyor… ilk açılışta sunucunun uyanması biraz sürebilir.</p>';
        } else if (online.status === "unavailable") {
          html = '<p class="coop-status">Online oyun, oyunun <b>paylaşılan linkinde</b> çalışır. ' + esc(NM("gunes")) + ' linki ' + esc(NM("bulut")) + ' ile paylaşınca ikiniz de o linkten girip burada buluşursunuz.</p><p class="coop-mini">Şimdilik aşağıdan aynı cihazda birlikte oynayabilirsiniz.</p>';
        } else if (!online.role) {
          html += '<div class="coop-pick" role="group" aria-label="Karakterin"><span>Ben:</span>'
            + '<button type="button" class="coop-ch" data-ch="bulut" aria-pressed="' + (online.ch === "bulut") + '"><svg viewBox="0 0 52 72" aria-hidden="true"><use href="#pixel-avatar-bulut"></use></svg>' + esc(NM("bulut")) + ' 💧</button>'
            + '<button type="button" class="coop-ch" data-ch="gunes" aria-pressed="' + (online.ch === "gunes") + '"><svg viewBox="0 0 52 72" aria-hidden="true"><use href="#pixel-avatar-gunes"></use></svg>' + esc(NM("gunes")) + ' 🔥</button></div>';
          html += '<button type="button" id="coopHost" class="btn btn-gold">🏠 Oda kur</button>';
          var open = online.rooms.filter(function (r) { return !r.busy; });
          if (open.length) {
            html += '<div class="coop-rooms"><small>Açık odalar</small>' + open.map(function (r) {
              return '<button type="button" class="btn coop-room" data-code="' + esc(r.code) + '">' + chEmoji(r.ch) + " " + esc(chName(r.ch)) + " bekliyor · " + esc(r.code) + " → Katıl</button>";
            }).join("") + "</div>";
          }
          html += '<div class="coop-join"><input id="coopCode" maxlength="4" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="KOD" aria-label="Oda kodu"><button type="button" id="coopJoin" class="btn">Koda katıl</button></div>';
        } else if (!online.partner) {
          html += online.role === "host"
            ? '<p class="coop-status">Oda kodun: <b class="coop-code">' + esc(online.code) + '</b></p><p class="coop-mini">Partnerin aynı linkten <b>Birlikte Oyna</b>’ya girip odanı listede görecek ya da bu kodu yazacak. Bekleniyor… 💗</p>'
            : '<p class="coop-status">⏳ <b>' + esc(online.code) + '</b> odasına bağlanılıyor…</p><p class="coop-mini">Oda sahibi çevrimiçi olunca otomatik bağlanırsın.</p>';
          html += '<button type="button" id="coopLeave" class="btn">Odadan çık</button>';
        } else {
          var other = online.role === "host" ? (online.ch === "gunes" ? "bulut" : "gunes") : (online.ch === "gunes" ? "bulut" : "gunes");
          html += '<p class="coop-status">💞 Bağlandınız! Sen <b>' + chName(online.ch) + " " + chEmoji(online.ch) + "</b> · partnerin <b>" + chName(other) + " " + chEmoji(other) + "</b></p>";
          html += online.role === "host" ? '<p class="coop-mini">Aşağıdan bir bölüm seç; ikinizde aynı anda başlar.</p>' : '<p class="coop-mini">Ev sahibi bölümü seçince oyun otomatik başlar.</p>';
          if (mazeGame && mazeGame.online && !mazeGame.complete) html += '<button type="button" id="coopResume" class="btn btn-gold">▶ Oyuna dön</button>';
          if (online.role === "host") html += '<button type="button" id="coopAdv" class="btn">🧭 Sezon 2 · Macera\'yı birlikte oyna</button>';
          html += '<button type="button" id="coopLeave" class="btn">Odadan çık</button>';
        }
        if (online.error) html += '<p class="coop-err">' + esc(online.error) + "</p>";
        box.innerHTML = html;
        online.error = "";
        Array.prototype.forEach.call(box.querySelectorAll(".coop-ch"), function (b) {
          b.addEventListener("click", function () { online.ch = b.dataset.ch === "gunes" ? "gunes" : "bulut"; renderCoopOnline(); });
        });
        Array.prototype.forEach.call(box.querySelectorAll(".coop-room"), function (b) { b.addEventListener("click", function () { joinByCode(b.dataset.code); }); });
        var h = $("coopHost"); if (h) h.addEventListener("click", hostRoom);
        var j = $("coopJoin"); if (j) j.addEventListener("click", function () { joinByCode($("coopCode").value); });
        var c = $("coopCode"); if (c) c.addEventListener("keydown", function (e) { if (e.key === "Enter") joinByCode(c.value); });
        var lv = $("coopLeave"); if (lv) lv.addEventListener("click", leaveRoom);
        var ca = $("coopAdv"); if (ca) ca.addEventListener("click", function () { store.season = "adv"; saveStore(); goLevels(); });
        var rs = $("coopResume"); if (rs) rs.addEventListener("click", function () { showScreen(screenGame); fitBoard(); renderMazeGrid(); });
        if (!screenCoop.hidden) renderCoopLevels();
      }
      $("coopBack").addEventListener("click", goTitle);
