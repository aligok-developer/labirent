  <script>
    (function () {
      // ================= GENEL SÜRÜM AYARLARI =================
      var BIRTHDAY_TITLE = "Kalp tamamlandı!";
      var BIRTHDAY_MESSAGE = "Yüz labirentin her duvarını birlikte aştınız.\nHer yol sonunda kalbe çıktı.\nNice yeni maceraya, birlikte! ♥";
      var BIRTHDAY_SIGNATURE = "— Kalbimin Labirenti";
      // Genel sürümde gömülü şarkı yok. Nota Spreyi bulununca renkli boya sıkılır ve o dünyanın ana temasından bir melodi çalar (sa_music.js).
      var BLUE_HAIR_AUDIO_FILE = "%%BLUE_AUDIO%%";
      var KL_GENEL = true; // genel (herkese açık) sürümde true: kişisel şarkı yerine Nota Kristali
      // ============================================================================

      var SAVE_KEY = "kalbiminLabirenti.genel.v1";
      var MODES = ["easy", "medium", "hard"];
      function defaultProgress() { return { unlocked: 1, stars: {}, best: {}, recent: [] }; }
      function loadStore() {
        var data = null;
        try { data = JSON.parse(window.localStorage.getItem(SAVE_KEY)); } catch (error) { data = null; }
        if (!data || typeof data !== "object") data = {};
        var initLang = data.lang === "en" ? "en" : data.lang === "tr" ? "tr" : (/^tr/i.test((window.navigator && window.navigator.language) || "") ? "tr" : "en");
        var store = {
          mode: MODES.indexOf(data.mode) >= 0 ? data.mode : "easy",
          lang: initLang,
          controls: data.controls === "pad" ? "pad" : "edge",
          edgeTip: Number(data.edgeTip) || 0,
          sound: data.sound !== false,
          music: data.music !== false,
          vibration: data.vibration !== false,
          giftUnlocked: data.giftUnlocked === true,
          names: (function (n) {
            n = n && typeof n === "object" ? n : {};
            var clean = function (v, d) { v = typeof v === "string" ? v.replace(/[<>]/g, "").trim().slice(0, 14) : ""; return v || d; };
            return { bulut: clean(n.bulut, initLang === "en" ? "Cloud" : "Bulut"), gunes: clean(n.gunes, initLang === "en" ? "Sun" : "Güneş") };
          })(data.names),
          coopPartySeen: data.coopPartySeen === true,
          namesSet: data.namesSet === true,
          look: data.look && typeof data.look === "object" ? data.look : {},
          partySeen: data.partySeen === true,
          hints: data.hints !== false,
          story: data.story !== false,
          cbSymbols: data.cbSymbols !== false,
          hand: data.hand === "sol" || data.hand === "sag" ? data.hand : "orta",
          storySeen: data.storySeen && typeof data.storySeen === "object" ? data.storySeen : {},
          gems: Math.max(0, Math.floor(Number(data.gems) || 0)),
          daily: data.daily && typeof data.daily === "object" ? data.daily : {},
          endlessBest: data.endlessBest && typeof data.endlessBest === "object" ? data.endlessBest : {},
          seen: data.seen && typeof data.seen === "object" ? data.seen : {},
          world: Math.max(1, Math.min(10, Number(data.world) || 1)),
          coopWorld: Math.max(1, Math.min(10, Number(data.coopWorld) || 1)),
          skin: data.skin === "gunes" ? "gunes" : "bulut",
          collect: {
            guitar: Math.max(0, Number(data.collect && data.collect.guitar) || 0),
            dye: Math.max(0, Number(data.collect && data.collect.dye) || 0),
            cats: Math.max(0, Number(data.collect && data.collect.cats) || 0),
            findik: Math.max(0, Number(data.collect && data.collect.findik) || 0),
            pamuk: Math.max(0, Number(data.collect && data.collect.pamuk) || 0),
            dog: Math.max(0, Number(data.collect && data.collect.dog) || 0)
          },
          stats: (function (st) {
            st = st && typeof st === "object" ? st : {};
            var n = function (v) { return Math.max(0, Math.floor(Number(v) || 0)); };
            return { steps: n(st.steps), seconds: n(st.seconds), wins: n(st.wins), fails: n(st.fails), hints: n(st.hints), pets: n(st.pets) };
          })(data.stats),
          progress: {},
          coop: (function (c) {
            c = c && typeof c === "object" ? c : {};
            return { unlocked: Math.max(1, Math.min(100, Number(c.unlocked) || 1)), stars: c.stars && typeof c.stars === "object" ? c.stars : {} };
          })(data.coop)
        };
        MODES.forEach(function (mode) {
          var p = data.progress && data.progress[mode] && typeof data.progress[mode] === "object" ? data.progress[mode] : {};
          store.progress[mode] = {
            unlocked: Math.max(1, Math.min(100, Number(p.unlocked) || 1)),
            stars: p.stars && typeof p.stars === "object" ? p.stars : {},
            best: p.best && typeof p.best === "object" ? p.best : {},
            recent: Array.isArray(p.recent) ? p.recent.slice(-16) : []
          };
        });
        return store;
      }
      var store = loadStore();
      // Test ve global sürüm: tüm bölümler açık
      var ALL_LEVELS_OPEN = true;
      if (ALL_LEVELS_OPEN) { MODES.forEach(function (m) { store.progress[m].unlocked = 100; }); if (store.coop) store.coop.unlocked = 100; }
      // Karakter isimleri ve Türkçe ek uyumu (Güneş'e, Bulut'a, Deniz'e…)
      function NM(type) { return (store.names && store.names[type === "gunes" ? "gunes" : "bulut"]) || (store.lang === "en" ? (type === "gunes" ? "Sun" : "Cloud") : (type === "gunes" ? "Güneş" : "Bulut")); }
      // Metinlerdeki "Bulut/Güneş" adlarını oyuncunun verdiği isimlerle değiştirir; Türkçe ekleri ünlü uyumuyla yeniden çeker
      function TX(text) {
        if (text == null) return text;
        text = String(text);
        var A = NM("bulut"), B = NM("gunes");
        if (A === "Bulut" && B === "Güneş") return text;
        function suffix(name, suf) {
          var low = name.toLocaleLowerCase("tr-TR"), vs = low.match(/[aeıioöuü]/g), lv = vs ? vs[vs.length - 1] : "e";
          var back = "aıou".indexOf(lv) >= 0, four = { a: "ı", ı: "ı", o: "u", u: "u", e: "i", i: "i", "ö": "ü", "ü": "ü" }[lv] || "i";
          var ev = /[aeıioöuü]$/.test(low), hard = /[çfhkpsşt]$/.test(low), ae = back ? "a" : "e";
          var s0 = suf.toLocaleLowerCase("tr-TR");
          if (/^y?[ae]$/.test(s0)) return (ev ? "y" : "") + ae;
          if (/^y?[ıiuü]$/.test(s0)) return (ev ? "y" : "") + four;
          if (/^n?[ıiuü]n$/.test(s0)) return (ev ? "n" : "") + four + "n";
          if (/^y?l[ae]$/.test(s0)) return (ev ? "y" : "") + "l" + ae;
          if (/^[dt][ae]$/.test(s0)) return (hard ? "t" : "d") + ae;
          if (/^[dt][ae]n$/.test(s0)) return (hard ? "t" : "d") + ae + "n";
          return suf;
        }
        return text.replace(/(^|[^A-Za-zÇĞİÖŞÜçğıöşü])(Bulut|Güneş)(?:'([a-zçğıöşü]+))?(?![A-Za-zÇĞİÖŞÜçğıöşü])/g, function (m, pre, who, suf) {
          var n = who === "Güneş" ? B : A;
          return pre + n + (suf ? "'" + suffix(n, suf) : "");
        });
      }
      function nameDat(type) {
        var n = NM(type), low = n.toLocaleLowerCase("tr-TR");
        var vowels = low.match(/[aeıioöuü]/g);
        var last = vowels ? vowels[vowels.length - 1] : "e";
        var back = "aıou".indexOf(last) >= 0;
        var endsVowel = /[aeıioöuü]$/.test(low);
        return n + "'" + (endsVowel ? "y" : "") + (back ? "a" : "e");
      }
      function saveStore() { try { window.localStorage.setItem(SAVE_KEY, JSON.stringify(store)); } catch (error) {} }

      var $ = function (id) { return document.getElementById(id); };
      var screenTitle = $("screenTitle");
      var screenLevels = $("screenLevels");
      var screenGame = $("screenGame");
      var mazeGameView = screenGame;
      var mazeGrid = $("mazeGrid");
      var mazeScreenreaderStatus = $("mazeScreenreaderStatus");
      var mazeGame = null;
      var mazeGateTimeoutId = null;
      var mazeDifficultyMode = store.mode;
      var soundEnabled = store.sound;

      var MAZE_LEVELS = [
        { level: 1, size: 9 }, { level: 2, size: 9 }, { level: 3, size: 11 }, { level: 4, size: 11 }, { level: 5, size: 13 },
        { level: 6, size: 13 }, { level: 7, size: 15 }, { level: 8, size: 17 }, { level: 9, size: 17 }, { level: 10, size: 19 },
        { level: 11, size: 13 }, { level: 12, size: 13 }, { level: 13, size: 15 }, { level: 14, size: 15 }, { level: 15, size: 15 },
        { level: 16, size: 17 }, { level: 17, size: 17 }, { level: 18, size: 19 }, { level: 19, size: 19 }, { level: 20, size: 21 }
      ];
      var MAZE_MODES = {
        easy: { label: "Kolay", sizeOffset: -2, wallPenalty: 1, minGoalDistance: 6, maxGoalDistance: 25 },
        medium: { label: "Orta", sizeOffset: 0, wallPenalty: 2, minGoalDistance: 9, maxGoalDistance: 36 },
        hard: { label: "Zor", sizeOffset: 2, wallPenalty: 6, minGoalDistance: 12, maxGoalDistance: 48 }
      };
      var MAZE_STANDARD_SIZE = 15;
      var STAGE_ICONS = ["💎", "🗝️", "🔥", "💧", "♨️", "👻", "🧊", "🌀", "🌑", "❤️", "🔮", "✨", "👤", "⏳", "❄️", "👥", "🌀", "🌘", "🌪️", "💖"];
      function stageIcon(level) {
        if (level <= 20) return STAGE_ICONS[level - 1];
        var st = getMazeStage(level), f = st.f;
        if (level === 100) return "🎂";
        if (st.duo) return "💞";
        if (f.cats) return "🐈";
        if (f.shadows) return "👤";
        if (f.portals) return "🌀";
        if (f.plates) return "⏳";
        if (f.ice) return "🧊";
        if (f.wisps) return "👻";
        if (f.vents) return "♨️";
        if (f.fires) return "🔥";
        if (f.keys) return "🗝️";
        return "💎";
      }
      var WORLD_SIZES = [[9, 19], [13, 21], [11, 17], [13, 19], [13, 19], [13, 21], [15, 21], [15, 21], [17, 21], [17, 21]];
      function baseSizeFor(level) {
        if (level <= 20) return MAZE_LEVELS[level - 1].size;
        var w = Math.floor((level - 1) / 10), i = (level - 1) % 10, range = WORLD_SIZES[w];
        var size = Math.round(range[0] + (range[1] - range[0]) * i / 9);
        if (size % 2 === 0) size += 1;
        return size;
      }

      function getMazeModeLevel(level, mode) {
        level = Math.max(1, Math.min(100, Number(level) || 1));
        var base = { level: level, size: baseSizeFor(level) };
        var modeKey = MODES.indexOf(mode) >= 0 ? mode : "easy";
        var rules = MAZE_MODES[modeKey];
        // Tüm bölümler aynı standart ölçüde: kareler ve karakterler her bölümde aynı büyüklükte görünür.
        var size = MAZE_STANDARD_SIZE;
        var l = base.level;
        var vision;
        if (l <= 10) {
          vision = modeKey === "easy" ? (l <= 6 ? 3 : 2) : (modeKey === "medium" ? (l <= 4 ? 3 : 2) : (l <= 3 ? 2 : 1));
          if (l >= 9 && modeKey !== "easy") vision = Math.max(1, vision - 1);
        } else if (l <= 20) {
          vision = modeKey === "easy" ? (l <= 15 ? 3 : 2) : (modeKey === "medium" ? 2 : (l <= 12 ? 2 : 1));
          if ((l === 18 || l === 20) && modeKey !== "easy") vision = 1;
        } else {
          var stg = getMazeStage(l), wi = (l - 1) % 10;
          vision = modeKey === "easy" ? (stg.darker ? 2 : 3) : (modeKey === "medium" ? (stg.darker ? 1 : 2) : (stg.darker ? 1 : (wi < 4 ? 2 : 1)));
          if (stg.duo) vision = Math.max(vision, 2);
        }
        var li = (l - 1) % 10;
        if (l > 20) {
          return {
            level: l, size: size, vision: vision, mode: modeKey, wallPenalty: rules.wallPenalty,
            minGoalDistance: rules.minGoalDistance + Math.floor(li / 3) + (li >= 3 ? 5 : 3) + (li >= 7 ? 6 : 0),
            maxGoalDistance: rules.maxGoalDistance + 14 + (li >= 7 ? 6 : 0)
          };
        }
        return {
          level: l, size: size, vision: vision, mode: modeKey, wallPenalty: rules.wallPenalty,
          minGoalDistance: rules.minGoalDistance + Math.floor((((l - 1) % 10)) / 3) + (l >= 4 ? 5 : (l >= 2 ? 3 : 0)) + (l >= 8 ? 8 : 0) + (l >= 16 ? 4 : 0),
          maxGoalDistance: rules.maxGoalDistance + Math.min(14, l + 2) + (l >= 8 ? 8 : 0) + (l >= 11 ? 6 : 0)
        };
      }
      function getMazeDifficulty(mode) {
        var key = MODES.indexOf(mode) >= 0 ? mode : "easy";
        return { name: MAZE_MODES[key].label };
      }
      function formatTime(seconds) {
        var s = Math.max(0, Math.round(seconds));
        return String(Math.floor(s / 60)).padStart(2, "0") + ":" + String(s % 60).padStart(2, "0");
      }
      function announceMaze(message) {
        mazeScreenreaderStatus.textContent = "";
        window.setTimeout(function () { mazeScreenreaderStatus.textContent = message; }, 20);
      }
      function haptic(pattern) {
        if (!store.vibration || !navigator.vibrate) return;
        try { navigator.vibrate(pattern); } catch (error) {}
      }

      // ---------- Ses ----------
      var audioCtx = null;
      var sfxBus = null;
      var musicBus = null;
      // iPhone: sessiz tuşu açıkken de oyun sesi duyulsun (Safari 17+)
      try { if (navigator.audioSession) navigator.audioSession.type = "playback"; } catch (error) {}
      function getAudio() {
        if (!audioCtx) {
          var AC = window.AudioContext || window.webkitAudioContext;
          if (!AC) return null;
          try {
            audioCtx = new AC();
            sfxBus = audioCtx.createGain();
            sfxBus.gain.value = .9;
            sfxBus.connect(audioCtx.destination);
            musicBus = audioCtx.createGain();
            musicBus.gain.value = .5;
            musicBus.connect(audioCtx.destination);
          } catch (error) { audioCtx = null; return null; }
        }
        if (audioCtx.state === "suspended") { var r = audioCtx.resume(); if (r && r.catch) r.catch(function () {}); }
        return audioCtx;
      }
      function tone(freq, dur, wave, vol, when, bus) {
        var c = getAudio();
        if (!c) return;
        var t = c.currentTime + (when || 0);
        var o = c.createOscillator();
        var g = c.createGain();
        o.type = wave || "sine";
        o.frequency.setValueAtTime(freq, t);
        g.gain.setValueAtTime(.0001, t);
        g.gain.exponentialRampToValueAtTime(vol || .12, t + .012);
        g.gain.exponentialRampToValueAtTime(.0001, t + dur);
        o.connect(g);
        g.connect(bus || sfxBus);
        o.start(t);
        o.stop(t + dur + .03);
      }
      function sound(freq, dur, wave) {
        if (!soundEnabled) return;
        tone(freq, dur, wave, wave === "sawtooth" || wave === "square" ? .06 : .12);
      }
      function noise(dur, freq, vol) {
        var c = getAudio();
        if (!c) return;
        var len = Math.max(1, Math.floor(c.sampleRate * dur));
        var buffer = c.createBuffer(1, len, c.sampleRate);
        var data = buffer.getChannelData(0);
        for (var i = 0; i < len; i += 1) data[i] = (Math.random() * 2 - 1) * (1 - i / len);
        var src = c.createBufferSource();
        src.buffer = buffer;
        var filter = c.createBiquadFilter();
        filter.type = "bandpass";
        filter.frequency.value = freq;
        var g = c.createGain();
        g.gain.value = vol;
        src.connect(filter);
        filter.connect(g);
        g.connect(sfxBus);
        src.start();
      }
      function playFootstepSound() { if (soundEnabled) noise(.05, 1500 + Math.random() * 500, .22); }
      function playChest() {
        if (!soundEnabled) return;
        [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach(function (f, i) { tone(f, .22, "triangle", .1, i * .07); tone(f * 2, .14, "sine", .03, i * .07 + .01); });
        tone(1567.98, .6, "sine", .07, .4);
        noise(.08, 5200, .12);
      }
      function playCoins(n) {
        if (!soundEnabled) return;
        for (var i = 0; i < Math.min(n, 8); i += 1) { tone(1318.5 + (i % 2) * 260, .08, "square", .035, i * .06); }
      }
      function playVictory() {
        if (!soundEnabled) return;
        [523.25, 659.25, 783.99, 1046.5].forEach(function (f, i) { tone(f, .32, "triangle", .13, i * .11); });
        tone(1318.5, .6, "sine", .1, .5);
      }
      function playFail() {
        if (!soundEnabled) return;
        [392, 349.2, 293.7].forEach(function (f, i) { tone(f, .3, "triangle", .1, i * .16); });
      }
      var musicTimer = null;
      var musicStep = 0;
      var MUSIC_SCALE = [220, 261.63, 293.66, 329.63, 392, 440, 523.25, 587.33];
      var MUSIC_PATTERN = [0, 4, 2, 5, 3, 6, 4, 2, 0, 5, 3, 7, 4, 2, 1, 4];
      var WORLD_MUSIC = {
        temple: { scale: [220, 261.63, 293.66, 329.63, 392, 440, 523.25, 587.33], wave: "triangle" },
        crystal: { scale: [246.94, 293.66, 329.63, 369.99, 440, 493.88, 587.33, 659.25], wave: "sine" },
        duo: { scale: [261.63, 293.66, 329.63, 392, 440, 523.25, 587.33, 659.25], wave: "triangle" },
        rock: { scale: [164.81, 196, 220, 246.94, 293.66, 329.63, 392, 440], wave: "square" },
        ankara: { scale: [293.66, 311.13, 369.99, 392, 440, 466.16, 554.37, 587.33], wave: "triangle" },
        ice: { scale: [329.63, 392, 440, 493.88, 587.33, 659.25, 783.99, 880], wave: "sine" },
        forest: { scale: [196, 233.08, 261.63, 293.66, 349.23, 392, 466.16, 523.25], wave: "triangle" },
        portal: { scale: [261.63, 311.13, 349.23, 392, 466.16, 523.25, 622.25, 698.46], wave: "sine" },
        chaos: { scale: [207.65, 220, 261.63, 277.18, 311.13, 329.63, 415.3, 440], wave: "square" }
      };
      var bdayStep = 0;
      function musicTick() {
        if (!store.music || !audioCtx || screenGame.hidden || !mazeGame || mazeGame.complete || mazeGame.paused) return;
        var theme = getMazeStage(mazeGame.level).theme;
        if (theme === "heart") {
          if (musicStep % 2 === 0) {
            var n = BIRTHDAY_TUNE[bdayStep % BIRTHDAY_TUNE.length];
            tone(n[0], .8, "sine", .032, 0, musicBus);
            tone(n[0] * 2, .5, "sine", .012, 0, musicBus);
            bdayStep += 1;
          }
          musicStep += 1;
          return;
        }
        var m = WORLD_MUSIC[theme] || WORLD_MUSIC.temple;
        var note = m.scale[MUSIC_PATTERN[musicStep % MUSIC_PATTERN.length]];
        tone(note, .9, m.wave, m.wave === "square" ? .014 : .035, 0, musicBus);
        if (musicStep % 4 === 0) tone(m.scale[MUSIC_PATTERN[(musicStep / 4) % 4] % 3] / 2, 1.8, "sine", .045, 0, musicBus);
        musicStep += 1;
      }
      function startMusic() { if (!musicTimer) musicTimer = window.setInterval(musicTick, 480); }

      // ---------- Elektro gitar soloları (her seferinde farklı, özgün üretim) ----------
      var distortionCurve = null;
      function getDistortion() {
        if (distortionCurve) return distortionCurve;
        var n = 2048, curve = new Float32Array(n), k = 85;
        for (var i = 0; i < n; i += 1) { var x = i * 2 / n - 1; curve[i] = (3 + k) * x * 20 * Math.PI / 180 / (Math.PI + k * Math.abs(x)); }
        distortionCurve = curve;
        return curve;
      }
      function guitarNote(t, freq, dur, opts) {
        var c = getAudio();
        if (!c) return;
        opts = opts || {};
        var o1 = c.createOscillator(), o2 = c.createOscillator();
        o1.type = "sawtooth"; o2.type = "square";
        o1.frequency.setValueAtTime(freq, t);
        o2.frequency.setValueAtTime(freq * 1.004, t);
        if (opts.bendTo) {
          o1.frequency.setValueAtTime(freq, t + dur * .15);
          o1.frequency.exponentialRampToValueAtTime(opts.bendTo, t + dur * .55);
          o2.frequency.setValueAtTime(freq * 1.004, t + dur * .15);
          o2.frequency.exponentialRampToValueAtTime(opts.bendTo * 1.004, t + dur * .55);
        }
        if (opts.slideFrom) {
          o1.frequency.setValueAtTime(opts.slideFrom, t);
          o1.frequency.exponentialRampToValueAtTime(freq, t + Math.min(.08, dur * .5));
          o2.frequency.setValueAtTime(opts.slideFrom * 1.004, t);
          o2.frequency.exponentialRampToValueAtTime(freq * 1.004, t + Math.min(.08, dur * .5));
        }
        var vib = null;
        if (opts.vibrato) {
          vib = c.createOscillator();
          var vibGain = c.createGain();
          vib.frequency.value = 6.2;
          vibGain.gain.setValueAtTime(0, t);
          vibGain.gain.linearRampToValueAtTime((opts.bendTo || freq) * .018, t + dur * .6);
          vib.connect(vibGain); vibGain.connect(o1.frequency); vibGain.connect(o2.frequency);
          vib.start(t); vib.stop(t + dur + .05);
        }
        var shaper = c.createWaveShaper();
        shaper.curve = getDistortion();
        shaper.oversample = "4x";
        var pre = c.createGain(); pre.gain.value = .7;
        var tone = c.createBiquadFilter(); tone.type = "lowpass"; tone.frequency.value = 3200; tone.Q.value = 1.2;
        var mid = c.createBiquadFilter(); mid.type = "peaking"; mid.frequency.value = 900; mid.gain.value = 5;
        var env = c.createGain();
        env.gain.setValueAtTime(.0001, t);
        env.gain.exponentialRampToValueAtTime(.16, t + .01);
        env.gain.setValueAtTime(.14, t + dur * .7);
        env.gain.exponentialRampToValueAtTime(.0001, t + dur + .04);
        o1.connect(pre); o2.connect(pre); pre.connect(shaper); shaper.connect(mid); mid.connect(tone); tone.connect(env); env.connect(sfxBus);
        o1.start(t); o2.start(t); o1.stop(t + dur + .06); o2.stop(t + dur + .06);
      }
      function playGuitarSolo(seed) {
        if (!soundEnabled) return;
        var c = getAudio();
        if (!c) return;
        var rnd = mulberry32(hashString("solo-" + seed));
        var roots = [82.41, 110, 98, 73.42, 123.47];
        var root = roots[Math.floor(rnd() * roots.length)] * 2;
        var scale = rnd() < .5 ? [0, 3, 5, 7, 10, 12, 15, 17, 19, 22, 24, 27] : [0, 3, 5, 6, 7, 10, 12, 15, 17, 18, 19, 22, 24];
        function f(step) { return root * Math.pow(2, scale[Math.max(0, Math.min(scale.length - 1, step))] / 12); }
        var t = c.currentTime + .03;
        var beat = .085 + rnd() * .035;
        var pos = Math.floor(rnd() * 4) + 2;
        var phrases = 3 + Math.floor(rnd() * 2);
        for (var ph = 0; ph < phrases; ph += 1) {
          var kind = Math.floor(rnd() * 5);
          if (kind === 0) {
            for (var a = 0; a < 6; a += 1) { guitarNote(t, f(pos + a), beat * .95); t += beat; }
            pos += 4;
          } else if (kind === 1) {
            for (var b = 0; b < 6; b += 1) { guitarNote(t, f(pos - b), beat * .95); t += beat; }
            pos -= 3;
          } else if (kind === 2) {
            for (var tr = 0; tr < 8; tr += 1) { guitarNote(t, f(pos + (tr % 2)), beat * .6); t += beat * .62; }
          } else if (kind === 3) {
            guitarNote(t, f(pos), beat * 3.2, { bendTo: f(pos) * Math.pow(2, 2 / 12), vibrato: true }); t += beat * 3.4;
            guitarNote(t, f(pos - 1), beat * 1.2); t += beat * 1.3;
          } else {
            guitarNote(t, f(pos + 2), beat * 1.4, { slideFrom: f(pos) }); t += beat * 1.5;
            guitarNote(t, f(pos + 1), beat); t += beat;
            guitarNote(t, f(pos), beat * 1.6, { vibrato: true }); t += beat * 1.7;
          }
          pos = Math.max(2, Math.min(scale.length - 3, pos));
        }
        var top = f(Math.min(scale.length - 1, pos + 3));
        guitarNote(t, top, .62, { bendTo: top * Math.pow(2, 1 / 12), vibrato: true });
        guitarNote(t + .66, root, .34);
        guitarNote(t + .66, root * 1.5, .34);
        guitarNote(t + .66, root * 2, .34);
      }

      // ---------- Özel melodi (genel sürümde dosya yok) ----------
      var customBlueAudio = null;
      try { customBlueAudio = window.localStorage.getItem(SAVE_KEY + ".blue") || null; } catch (error) {}
      function playBlueOriginal() {
        if (!soundEnabled) return;
        var notes = [[659.25, 0], [783.99, .14], [987.77, .28], [1174.66, .42], [987.77, .6], [1318.5, .78], [1174.66, .98]];
        notes.forEach(function (n) { tone(n[0], .34, "triangle", .1, n[1]); tone(n[0] * 2, .22, "sine", .03, n[1] + .01); });
        tone(392, 1.2, "sine", .06, 0);
        tone(493.88, 1.2, "sine", .05, .02);
      }
      var currentBlueAudio = null;
      function duckMusic(on) {
        if (!audioCtx || !musicBus) return;
        musicBus.gain.setTargetAtTime(on ? .05 : .5, audioCtx.currentTime, .15);
      }
      // Şarkı, ses motoru (WebAudio) üzerinden çalınır: motor bir kez açıldıktan sonra
      // mobilde de dokunuş beklemeden her an çalabilir (Audio öğesi bunu yapamıyor).
      var blueBuffer = null, blueBufferSrc = null, blueDecoding = false, blueWaiters = [], blueNode = null;
      function dataUrlBytes(src) {
        var comma = src.indexOf(",");
        if (comma < 0 || src.slice(0, comma).indexOf("base64") < 0) return null;
        var bin = window.atob(src.slice(comma + 1));
        var bytes = new Uint8Array(bin.length);
        for (var i = 0; i < bin.length; i += 1) bytes[i] = bin.charCodeAt(i);
        return bytes.buffer;
      }
      function loadBlueBuffer(cb) {
        var src = currentSongSrc();
        if (blueBuffer && blueBufferSrc === src) { if (cb) cb(blueBuffer); return; }
        if (cb) blueWaiters.push(cb);
        if (blueDecoding) return;
        var c = getAudio();
        if (!c) { flushBlue(null); return; }
        var bytes = null;
        try { bytes = dataUrlBytes(src); } catch (error) { bytes = null; }
        if (!bytes) { flushBlue(null); return; }
        blueDecoding = true;
        var settled = false;
        function ok(buf) { if (settled) return; settled = true; blueDecoding = false; blueBuffer = buf; blueBufferSrc = src; flushBlue(buf); }
        function bad() { if (settled) return; settled = true; blueDecoding = false; flushBlue(null); }
        try {
          var pr = c.decodeAudioData(bytes, ok, bad);
          if (pr && pr.then) pr.then(ok, bad);
        } catch (error) { bad(); }
      }
      function flushBlue(buf) { var w = blueWaiters; blueWaiters = []; w.forEach(function (fn) { try { fn(buf); } catch (error) {} }); }
      function stopBlueHair() {
        if (blueNode) { try { blueNode.stop(); } catch (error) {} blueNode = null; }
        if (currentBlueAudio) { try { currentBlueAudio.pause(); } catch (error) {} currentBlueAudio = null; }
      }
      function playBlueHairHtml() {
        // Son çare: Audio öğesi; o da olmazsa kısa melodi
        var done = false;
        function fallback() { if (done) return; done = true; duckMusic(false); playBlueOriginal(); }
        try {
          var src0 = currentSongSrc(); if (!src0) { fallback(); return; }
          var audio = new Audio(src0);
          currentBlueAudio = audio;
          audio.volume = .3;
          audio.onerror = fallback;
          audio.onended = function () { if (currentBlueAudio === audio) currentBlueAudio = null; duckMusic(false); };
          duckMusic(true);
          var pr = audio.play();
          if (pr && pr.then) pr.then(function () { done = true; }).catch(fallback);
        } catch (error) { fallback(); }
      }
      // Çalma listesi: orijinal kesit + yüklenen şarkılar sırayla
      var customSongs = [];
      try { customSongs = JSON.parse(window.localStorage.getItem(SAVE_KEY + ".songs") || "[]") || []; } catch (error) { customSongs = []; }
      if (!Array.isArray(customSongs)) customSongs = [];
      var songIndex = 0;
      function songList() { var list = [customBlueAudio || BLUE_HAIR_AUDIO_FILE]; customSongs.forEach(function (s) { if (typeof s === "string" && s.indexOf("data:audio") === 0) list.push(s); }); return list.filter(Boolean); }
      function currentSongSrc() { var l = songList(); return l.length ? l[songIndex % l.length] : ""; }
      function playBlueHair() {
        if (!soundEnabled) return;
        stopBlueHair();
        if (!currentSongSrc()) { playBlueOriginal(); return; } // gömülü şarkı yoksa kısa melodi
        var c = getAudio();
        if (!c) { playBlueHairHtml(); return; }
        var asked = Date.now();
        loadBlueBuffer(function (buf) {
          if (!buf) { playBlueHairHtml(); return; }
          if (Date.now() - asked > 4000) return; // çok geç kaldıysa çalma
          stopBlueHair();
          var node = c.createBufferSource(), g = c.createGain();
          node.buffer = buf;
          g.gain.value = .3;
          node.connect(g); g.connect(c.destination);
          blueNode = node;
          duckMusic(true);
          node.onended = function () { if (blueNode === node) blueNode = null; duckMusic(false); };
          node.start(c.currentTime + .02, 0, Math.min(buf.duration, 20));
          songIndex += 1; // bir sonraki spreyde sıradaki şarkı
        });
      }
      // İlk dokunuşta ses motorunu aç ve şarkıyı önceden hazırla
      ["touchend", "click", "keydown"].forEach(function (ev) {
        document.addEventListener(ev, function () { if (getAudio()) loadBlueBuffer(null); }, { passive: true });
      });
      function playKiss() {
        if (!soundEnabled) return;
        var c = getAudio();
        if (!c) return;
        noise(.04, 3400, .4);
        window.setTimeout(function () { noise(.03, 2800, .28); }, 85);
        tone(784, .3, "sine", .07, .18);
        tone(1174.66, .4, "sine", .06, .28);
        tone(1568, .5, "sine", .04, .4);
      }
      // Tatlı "mi-yaav": burun sesi formantları + hafif vibrato
      function playMeow(pitch, vol) {
        if (!soundEnabled) return;
        var c = getAudio();
        if (!c) return;
        pitch = pitch || 1; vol = vol || 1;
        var t = c.currentTime + .01, dur = .62;
        var o = c.createOscillator(), o2 = c.createOscillator(), g = c.createGain(), out = c.createGain();
        var vib = c.createOscillator(), vibG = c.createGain();
        o.type = "sawtooth"; o2.type = "triangle";
        vib.frequency.value = 7; vibG.gain.value = 14 * pitch;
        vib.connect(vibG); vibG.connect(o.frequency); vibG.connect(o2.frequency);
        [[o, 1], [o2, 2]].forEach(function (p) {
          var f0 = 560 * pitch * p[1];
          p[0].frequency.setValueAtTime(f0 * .78, t);
          p[0].frequency.exponentialRampToValueAtTime(f0 * 1.32, t + .14);
          p[0].frequency.exponentialRampToValueAtTime(f0 * 1.18, t + .3);
          p[0].frequency.exponentialRampToValueAtTime(f0 * .7, t + dur);
        });
        // "m-i" → "a" → "v": formant filtresi kayar
        var f1 = c.createBiquadFilter(), f2 = c.createBiquadFilter();
        f1.type = "bandpass"; f1.Q.value = 5; f2.type = "bandpass"; f2.Q.value = 7;
        f1.frequency.setValueAtTime(700 * pitch, t); f1.frequency.linearRampToValueAtTime(1150 * pitch, t + .18); f1.frequency.linearRampToValueAtTime(650 * pitch, t + dur);
        f2.frequency.setValueAtTime(2400 * pitch, t); f2.frequency.linearRampToValueAtTime(1800 * pitch, t + .2); f2.frequency.linearRampToValueAtTime(1300 * pitch, t + dur);
        var o2g = c.createGain(); o2g.gain.value = .5;
        o.connect(g); o2.connect(o2g); o2g.connect(g);
        g.connect(f1); g.connect(f2); f1.connect(out); f2.connect(out);
        out.gain.setValueAtTime(.0001, t);
        out.gain.exponentialRampToValueAtTime(.55 * vol, t + .06);
        out.gain.setValueAtTime(.55 * vol, t + .3);
        out.gain.exponentialRampToValueAtTime(.0001, t + dur);
        out.connect(sfxBus);
        [o, o2, vib].forEach(function (n) { n.start(t); n.stop(t + dur + .05); });
      }
      function playKittenMeow() { playMeow(1.45 + Math.random() * .2, .55); }
      // Golden havlaması: iki kısa "hav hav"
      function playBark() {
        if (!soundEnabled) return;
        var c = getAudio();
        if (!c) return;
        [0, .24].forEach(function (off, n) {
          var t = c.currentTime + .01 + off;
          var o = c.createOscillator(), g = c.createGain(), f = c.createBiquadFilter();
          o.type = "sawtooth";
          var base = n ? 300 : 340;
          o.frequency.setValueAtTime(base, t);
          o.frequency.exponentialRampToValueAtTime(base * 1.5, t + .03);
          o.frequency.exponentialRampToValueAtTime(base * .55, t + .16);
          f.type = "bandpass"; f.Q.value = 2.2;
          f.frequency.setValueAtTime(900, t); f.frequency.exponentialRampToValueAtTime(1500, t + .04); f.frequency.exponentialRampToValueAtTime(600, t + .16);
          g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(.5, t + .015); g.gain.exponentialRampToValueAtTime(.0001, t + .18);
          o.connect(f); f.connect(g); g.connect(sfxBus); o.start(t); o.stop(t + .2);
          var nb = c.createBufferSource(), buf = c.createBuffer(1, Math.floor(c.sampleRate * .06), c.sampleRate), dd = buf.getChannelData(0);
          for (var i = 0; i < dd.length; i += 1) dd[i] = (Math.random() * 2 - 1) * (1 - i / dd.length);
          var ng = c.createGain(), nf = c.createBiquadFilter(); nf.type = "bandpass"; nf.frequency.value = 1200; ng.gain.value = .16;
          nb.buffer = buf; nb.connect(nf); nf.connect(ng); ng.connect(sfxBus); nb.start(t);
        });
      }
      // "İyi ki doğdun" (Happy Birthday) — kamu malı geleneksel melodi
      var BIRTHDAY_TUNE = [[392, .75], [392, .25], [440, 1], [392, 1], [523.25, 1], [493.88, 2], [392, .75], [392, .25], [440, 1], [392, 1], [587.33, 1], [523.25, 2], [392, .75], [392, .25], [783.99, 1], [659.25, 1], [523.25, 1], [493.88, 1], [440, 2], [698.46, .75], [698.46, .25], [659.25, 1], [523.25, 1], [587.33, 1], [523.25, 2.5]];
      function playBirthdaySong() {
        if (!soundEnabled) return;
        var c = getAudio();
        if (!c) return;
        var t = 0, q = .42;
        BIRTHDAY_TUNE.forEach(function (n) {
          tone(n[0], n[1] * q * .95, "triangle", .12, t);
          tone(n[0] * 2, n[1] * q * .6, "sine", .03, t);
          t += n[1] * q;
        });
        [[261.63, 0], [196, 3], [261.63, 6], [174.61, 9]].forEach(function (b) { tone(b[0] / 2, 2.4, "sine", .06, b[1] * q * 1.33); });
      }

      // ---------- Labirent üretimi (çekirdek) ----------
      function shuffleQuiz(list) {
        var copy = list.slice();
        for (var i = copy.length - 1; i > 0; i -= 1) { var j = Math.floor(Math.random() * (i + 1)); var t = copy[i]; copy[i] = copy[j]; copy[j] = t; }
        return copy;
      }
%%ORIGINAL_HELPERS%%

      function reactCharacter(gameKey, result) {
        var sprite = mazeGrid.querySelector(".maze-party-sprite");
        if (!sprite || result === "success") return;
        sprite.classList.remove("character-sad");
        void sprite.getBoundingClientRect();
        sprite.classList.add("character-sad");
        window.setTimeout(function () { sprite.classList.remove("character-sad"); }, 720);
      }
      function pauseMazeGame() { if (mazeGame) mazeGame.paused = true; }
      function mulberry32(seed) {
        var a = seed >>> 0;
        return function () {
          a = (a + 0x6D2B79F5) | 0;
          var t = Math.imul(a ^ (a >>> 15), 1 | a);
          t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
          return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
        };
      }
      function hashString(text) {
        var h = 2166136261;
        for (var i = 0; i < text.length; i += 1) { h ^= text.charCodeAt(i); h = Math.imul(h, 16777619); }
        return h >>> 0;
      }
      function todayKey() {
        var d = new Date();
        return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
      }
      function gameTick() {
        var g = mazeGame;
        if (!g || g.complete || g.paused || g.transitioning || screenGame.hidden || !g.started) return;
        mazeWorldTick();
        if (!mazeGame || g.complete) return;
        g.secMs = (g.secMs || 0) + 100;
        if (g.secMs >= 1000) {
          g.secMs -= 1000;
          g.seconds += 1;
          updateMazeHud();
          mazeCheckFailure();
        }
      }

