
      // ===================== MÜZİK: özgün ve telifsiz (ZzFXM ile kodla bestelenir) =====================
      // Her dünyanın kendi teması var. Besteler bu dosyada, kurallarla ve sabit tohumla üretilir:
      // her açılışta aynı şarkı çıkar, dosya gerekmez, telif sorunu yoktur.
      var MUS = { cache: {}, node: null, gain: null, key: null, busy: false, motif: {} };
      var MUS_SCALES = {
        major: [0, 2, 4, 5, 7, 9, 11], minor: [0, 2, 3, 5, 7, 8, 10], dorian: [0, 2, 3, 5, 7, 9, 10],
        lydian: [0, 2, 4, 6, 7, 9, 11], mixo: [0, 2, 4, 5, 7, 9, 10], phryg: [0, 1, 3, 5, 7, 8, 10]
      };
      // Çalgılar (ZzFX parametreleri). Taban frekans Do: nota 12 = taban.
      var MUS_INS = {
        pluck: [.5, 0, 261.63, .004, .05, .3, 1, 1.6, 0, 0, 0, 0, 0, 0, 0, 0, .09, .5, .07],
        bell: [.42, 0, 261.63, .002, .02, .9, 0, 2.4, 0, 0, 0, 0, 0, 0, 0, 0, .16, .35, .14],
        flute: [.38, 0, 261.63, .05, .14, .22, 0, 1, 0, 0, 0, 0, 0, 0, .2, 0, .06, .7, .05, .03],
        chip: [.22, 0, 261.63, .003, .06, .14, 2, 1.2, 0, 0, 0, 0, 0, 0, 0, .1, .05, .6, .04],
        saw: [.2, 0, 261.63, .01, .1, .2, 2, 2, 0, 0, 0, 0, 0, 0, 0, 0, .1, .6, .06],
        bass: [.62, 0, 65.41, .006, .14, .14, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, .8, .05],
        pad: [.16, 0, 261.63, .04, .16, .3, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, .16, .5, .1],
        kick: [.9, 0, 120, 0, .02, .12, 0, 2.2, -4, 0, 0, 0, 0, 0, 0, 0, 0, .7],
        hat: [.18, 0, 3e3, 0, .01, .03, 4, 1, 0, 0, 0, 0, 0, 9, 0, 0, 0, .3]
      };
      // Dünya temaları: tempo, ton, dizi, solo çalgı, davul yoğunluğu
      var MUS_THEMES = {
        temple: { bpm: 92, root: 2, scale: "dorian", lead: "flute", drums: 1 },
        crystal: { bpm: 100, root: 4, scale: "lydian", lead: "bell", drums: 1 },
        duo: { bpm: 108, root: 0, scale: "major", lead: "pluck", drums: 2 },
        rock: { bpm: 128, root: 9, scale: "minor", lead: "saw", drums: 3 },
        sehir: { bpm: 104, root: 2, scale: "phryg", lead: "pluck", drums: 2 },
        ice: { bpm: 88, root: 7, scale: "major", lead: "bell", drums: 0 },
        forest: { bpm: 96, root: 5, scale: "dorian", lead: "flute", drums: 1 },
        portal: { bpm: 112, root: 1, scale: "lydian", lead: "chip", drums: 2 },
        chaos: { bpm: 132, root: 3, scale: "phryg", lead: "chip", drums: 3 },
        heart: { bpm: 100, root: 0, scale: "major", lead: "bell", drums: 1 },
        menu: { bpm: 90, root: 5, scale: "major", lead: "pluck", drums: 0 },
        mini: { bpm: 140, root: 7, scale: "mixo", lead: "chip", drums: 3 },
        workshop: { bpm: 112, root: 7, scale: "mixo", lead: "pluck", drums: 2 },
        mirror: { bpm: 96, root: 9, scale: "lydian", lead: "bell", drums: 1 },
        glacier: { bpm: 84, root: 4, scale: "major", lead: "bell", drums: 0 },
        mine: { bpm: 104, root: 2, scale: "minor", lead: "pluck", drums: 2 },
        clock: { bpm: 120, root: 0, scale: "major", lead: "chip", drums: 2 },
        factory: { bpm: 124, root: 5, scale: "dorian", lead: "saw", drums: 3 },
        wind: { bpm: 98, root: 7, scale: "lydian", lead: "flute", drums: 1 },
        garden: { bpm: 94, root: 5, scale: "major", lead: "flute", drums: 1 },
        station: { bpm: 116, root: 10, scale: "mixo", lead: "chip", drums: 2 },
        palace: { bpm: 90, root: 3, scale: "major", lead: "bell", drums: 1 },
        // L18.2d hikâye sayfaları: duygu temaları (panel panel geçer; HIKAYE_PLANI 13c)
        hk_senlik: { bpm: 104, root: 2, scale: "mixo", lead: "flute", drums: 1 },
        hk_gorev: { bpm: 116, root: 7, scale: "major", lead: "pluck", drums: 2 },
        hk_gizem: { bpm: 74, root: 9, scale: "minor", lead: "bell", drums: 0 },
        hk_yanki: { bpm: 84, root: 4, scale: "lydian", lead: "bell", drums: 0 },
        hk_zafer: { bpm: 122, root: 0, scale: "major", lead: "chip", drums: 2 }
      };
      var MUS_PROG = {
        major: [[0, 4, 5, 3], [0, 5, 3, 4], [3, 4, 0, 5], [0, 3, 4, 4]],
        minor: [[0, 5, 2, 6], [0, 3, 4, 0], [0, 6, 5, 4], [5, 6, 0, 0]],
        other: [[0, 6, 3, 4], [0, 1, 0, 6], [0, 3, 6, 4], [0, 4, 3, 0]]
      };
      function musTheme(key) {
        if (MUS_THEMES[key]) return MUS_THEMES[key];
        var r = mulberry32(hashString("tema-" + key)), sc = ["major", "dorian", "lydian", "mixo", "minor"];
        return { bpm: 92 + Math.floor(r() * 36), root: Math.floor(r() * 12), scale: sc[Math.floor(r() * sc.length)], lead: ["pluck", "bell", "flute", "chip"][Math.floor(r() * 4)], drums: Math.floor(r() * 3) };
      }
      // Kurala dayalı besteci: 8 ölçü, A A' B A'' yapısı, akor tonlarına oturan melodi
      function musCompose(key) {
        var th = musTheme(key), r = mulberry32(hashString("muzik-" + key));
        var sc = MUS_SCALES[th.scale];
        var progs = th.scale === "major" ? MUS_PROG.major : th.scale === "minor" ? MUS_PROG.minor : MUS_PROG.other;
        var prog = progs[Math.floor(r() * progs.length)];
        function deg(d) { var o = Math.floor(d / 7); return sc[((d % 7) + 7) % 7] + 12 * o; }
        function chord(d) { return [deg(d), deg(d + 2), deg(d + 4)]; }
        // ritim motifi: 2 ölçülük (32 adım) vuruş yerleri
        function rhythm() {
          var on = [0], p = 0;
          while (p < 28) { p += [2, 2, 4, 4, 2, 6, 3][Math.floor(r() * 7)]; if (p < 30) on.push(p); }
          return on;
        }
        var rA = rhythm(), rB = rhythm();
        var cur = 7 + Math.floor(r() * 3);
        function phrase(rh, bars, varyEnd) {
          var notes = [];
          rh.forEach(function (s, i) {
            var bar = bars[Math.floor(s / 16)], ch = chord(bar);
            var strong = s % 8 === 0;
            if (strong) {
              // güçlü vuruşta akor tonuna en yakın dereceye in
              var best = cur, bd = 99;
              for (var d = cur - 3; d <= cur + 3; d += 1) { var st = deg(d) % 12; if (ch.some(function (c) { return (c % 12 + 12) % 12 === (st + 12) % 12; }) && Math.abs(d - cur) < bd) { bd = Math.abs(d - cur); best = d; } }
              cur = best;
            } else cur += [-1, 1, -1, 1, 2, -2, 0][Math.floor(r() * 7)];
            cur = Math.max(4, Math.min(13, cur));
            if (varyEnd && i === rh.length - 1) cur = 7;
            var next = rh[i + 1] === undefined ? 32 : rh[i + 1];
            notes.push({ s: s, n: deg(cur), len: Math.min(next - s, 6) });
          });
          return notes;
        }
        var A = phrase(rA, [prog[0], prog[1]], false), B = phrase(rB, [prog[2], prog[3]], true);
        var Bv = phrase(rB, [prog[2], prog[3]], true);
        var Av = A.map(function (x, i) { return i === A.length - 1 ? { s: x.s, n: x.n + 2, len: x.len } : x; });
        var melody = [A, B, Av, Bv];
        var ins = [MUS_INS[th.lead], MUS_INS.bass, MUS_INS.pad, MUS_INS.kick, MUS_INS.hat];
        var R = th.root, patterns = [], seq = [];
        for (var bar = 0; bar < 8; bar += 1) {
          var half = Math.floor(bar / 2), off = (bar % 2) * 16, cd = prog[bar % 4];
          var lead = [0, -.15], bass = [1, 0], pad = [2, .25], kick = [3, 0], hat = [4, -.3];
          for (var s = 0; s < 16; s += 1) { lead.push(0); bass.push(0); pad.push(0); kick.push(0); hat.push(0); }
          melody[half].forEach(function (nt) {
            if (nt.s < off || nt.s >= off + 16) return;
            var i = nt.s - off + 2; lead[i] = 12 + R + nt.n;
            var e = i + nt.len; if (e < 18 && lead[e] === 0) lead[e] = -1;
          });
          var root = deg(cd) % 12;
          bass[2] = 12 + R + root; bass[10] = 12 + R + root + (r() < .5 ? 7 : 0);
          if (th.drums > 1) bass[8] = -1;
          var ct = chord(cd);
          for (var a = 0; a < 16; a += 4) pad[a + 2] = 12 + R + ct[(a / 4) % 3] + .35;
          if (th.drums >= 1) { kick[2] = 12; kick[10] = 12 + .2; }
          if (th.drums >= 2) { kick[6] = 12 + .5; kick[14] = 12 + .5; for (var hh = 2; hh < 16; hh += 4) hat[hh + 2] = 12; }
          if (th.drums >= 3) for (var h2 = 0; h2 < 16; h2 += 2) hat[h2 + 2] = 12 + (h2 % 4 ? .5 : 0);
          var chans = [lead, bass, pad];
          if (th.drums >= 1) chans.push(kick);
          if (th.drums >= 2) chans.push(hat);
          patterns.push(chans); seq.push(bar);
        }
        return { ins: ins, patterns: patterns, seq: seq, bpm: th.bpm, melodyA: A, root: R, lead: th.lead };
      }
      function musRender(key) {
        if (MUS.cache[key]) return MUS.cache[key];
        var c = getAudio();
        if (!c || !window.KLZZFX) return null;
        var song = musCompose(key);
        var data = KLZZFX.M(song.ins, song.patterns, song.seq, song.bpm);
        var len = Math.min(data[0].length, data[1].length);
        // döngünün temiz birleşmesi için şarkı tam 8 ölçüye kesilir
        var loopLen = Math.min(len, Math.round(KLZZFX.R / song.bpm * 60 / 4) * 128);
        var buf = c.createBuffer(2, loopLen, KLZZFX.R);
        buf.getChannelData(0).set(data[0].slice(0, loopLen)); buf.getChannelData(1).set(data[1].slice(0, loopLen));
        MUS.cache[key] = buf; MUS.motif[key] = song;
        return buf;
      }
      function musStop(fade) {
        if (!MUS.node) return;
        var n = MUS.node, g = MUS.gain;
        MUS.node = null; MUS.gain = null; MUS.key = null;
        try {
          if (fade && audioCtx) { g.gain.setTargetAtTime(0, audioCtx.currentTime, .25); window.setTimeout(function () { try { n.stop(); } catch (e) {} }, 900); }
          else n.stop();
        } catch (error) {}
      }
      function musPlay(key) {
        if (MUS.key === key && MUS.node) return;
        if (MUS.busy) return;
        MUS.busy = true;
        window.setTimeout(function () {
          try {
            var buf = musRender(key);
            if (!buf || !audioCtx) return;
            musStop(true);
            var src = audioCtx.createBufferSource(), g = audioCtx.createGain();
            src.buffer = buf; src.loop = true;
            g.gain.setValueAtTime(0, audioCtx.currentTime);
            g.gain.linearRampToValueAtTime(1, audioCtx.currentTime + 1.2);
            src.connect(g); g.connect(musicBus);
            src.start();
            MUS.node = src; MUS.gain = g; MUS.key = key;
          } catch (error) {} finally { MUS.busy = false; }
        }, 30);
      }
      function musKeyNow() {
        var g = mazeGame;
        if (!g) return "menu";
        if (g.mini || g.race) return "mini";
        var tm = mazeGrid && /(?:^|\s)theme-([a-z]+)/.exec(mazeGrid.className);
        if (tm) return tm[1];
        if (g.adv && g.level > 100) return "macera" + Math.floor((g.level - 101) / 10);
        try { var st = getMazeStage(g.level); if (st && st.theme) return st.theme; } catch (error) {}
        return "tema" + Math.floor(((g.level || 1) - 1) / 10);
      }
      // Eski adım adım müziğin yerine: tema şarkısını döngüde çalar
      var musBaseTick = musicTick;
      musicTick = function () {
        if (!window.KLZZFX) return musBaseTick();
        // hikâye sayfası açıkken müziği sayfa yönetir (sayfaMuzik)
        if (typeof SAYFA !== "undefined" && SAYFA.on && $("ovSayfa") && !$("ovSayfa").hidden) return;
        if (!store.music || !audioCtx || screenGame.hidden || !mazeGame || mazeGame.complete || mazeGame.paused) { musStop(true); return; }
        var key = musKeyNow();
        musPlay(key);
      };
      // Nota Spreyi melodisi: o dünyanın ana temasından kısa bir cümle çalar
      function playNoteMelody() {
        if (!soundEnabled) return;
        var c = getAudio();
        if (!c || !window.KLZZFX) { playShortMelody(); return; }
        try {
          var key = musKeyNow();
          if (!MUS.motif[key]) MUS.motif[key] = musCompose(key);
          var song = MUS.motif[key], ins = MUS_INS.bell;
          var ch = [0, 0];
          for (var s = 0; s < 32; s += 1) ch.push(0);
          song.melodyA.forEach(function (nt) { ch[nt.s + 2] = 24 + song.root + nt.n; });
          ch.push(-1);
          var data = KLZZFX.M([ins], [[ch]], [0], song.bpm * 1.25);
          var buf = c.createBuffer(2, data[0].length, KLZZFX.R);
          buf.getChannelData(0).set(data[0]); buf.getChannelData(1).set(data[1]);
          var src = c.createBufferSource(), g = c.createGain();
          src.buffer = buf; g.gain.value = .9; src.connect(g); g.connect(sfxBus);
          duckMusic(true);
          src.onended = function () { duckMusic(false); };
          src.start();
        } catch (error) { playShortMelody(); }
      }
      // Nota Spreyi: sprey kutusu; sıkınca renkli boya bulutu ve melodi çıkar
      var NOTE_SPRAY_SVG = '<svg viewBox="0 0 32 32"><defs><linearGradient id="nsb" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#7a3cff"/><stop offset=".45" stop-color="#c77dff"/><stop offset=".7" stop-color="#ff7ac8"/><stop offset="1" stop-color="#8a2be2"/></linearGradient><linearGradient id="nsc" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#cfd6e6"/><stop offset=".5" stop-color="#ffffff"/><stop offset="1" stop-color="#9aa3b8"/></linearGradient></defs>' +
        '<rect x="9" y="10" width="12" height="19" rx="3.2" fill="url(#nsb)" stroke="#2a0f55" stroke-width="1.4"/>' +
        '<rect x="10.5" y="14.5" width="9" height="9" rx="2" fill="#fff4fb" opacity=".92"/>' +
        '<path d="M16.4 16v4.6a1.6 1.3 -20 1 1-1-1.2v-4.6l3.3 1v1.5z" fill="#7a3cff"/>' +
        '<rect x="11" y="6" width="8" height="5" rx="1.4" fill="url(#nsc)" stroke="#2a0f55" stroke-width="1.2"/>' +
        '<rect x="13.5" y="3.4" width="3.6" height="3" rx=".8" fill="#ff5fa8" stroke="#2a0f55" stroke-width="1"/>' +
        '<circle cx="23" cy="4.6" r="1.5" fill="#ff7ac8"/><circle cx="26.2" cy="7.4" r="1.2" fill="#ffd36a"/><circle cx="25.6" cy="2.6" r="1" fill="#61c5ff"/><circle cx="28.6" cy="4.4" r=".8" fill="#9dff8a"/>' +
        '<path d="M11.3 12v15" stroke="#fff" stroke-width="1.2" opacity=".45" stroke-linecap="round"/></svg>';
      function playSprayHiss() {
        var c = getAudio();
        if (!c || !soundEnabled) return;
        try {
          var n = Math.floor(c.sampleRate * .55), b = c.createBuffer(1, n, c.sampleRate), d = b.getChannelData(0);
          for (var i = 0; i < n; i += 1) d[i] = Math.random() * 2 - 1;
          var src = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain(), t = c.currentTime;
          src.buffer = b; f.type = "bandpass"; f.frequency.value = 5200; f.Q.value = .8;
          g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.22, t + .03);
          g.gain.setValueAtTime(.2, t + .32); g.gain.exponentialRampToValueAtTime(.001, t + .52);
          src.connect(f); f.connect(g); g.connect(sfxBus); src.start(t); src.stop(t + .55);
        } catch (error) {}
      }
      function heroSprays() {
        var g = mazeGame;
        if (!g || !g.board || !g.board.actor) return;
        if (!document.getElementById("kl-spray-css")) {
          var st = document.createElement("style"); st.id = "kl-spray-css";
          st.textContent = "#mazeGrid .kl-spray{position:absolute;left:44%;top:6%;width:80%;height:80%;z-index:45;pointer-events:none;transform-origin:50% 90%;animation:kl-spray-shake .09s ease-in-out 8 alternate,kl-spray-out .3s ease-in 2.1s forwards;filter:drop-shadow(0 2px 2px rgba(0,0,0,.45))}" +
            "#mazeGrid .kl-spray svg{width:100%;height:100%;display:block;transform:rotate(18deg)}" +
            "#mazeGrid .kl-mist{position:absolute;left:96%;top:4%;width:22%;height:22%;border-radius:50%;z-index:44;pointer-events:none;opacity:0;animation:kl-mist 1.1s ease-out forwards;filter:blur(.6px)}" +
            "#mazeGrid .kl-mist.is-note{background:none!important;width:auto;height:auto;font:700 14px/1 system-ui,sans-serif;color:#fff;text-shadow:0 0 6px currentColor,0 1px 1px rgba(0,0,0,.5);filter:none}" +
            "@keyframes kl-spray-shake{from{transform:rotate(-4deg) scale(1)}to{transform:rotate(4deg) scale(1.04)}}" +
            "@keyframes kl-spray-out{to{opacity:0;transform:scale(.6) translateY(-30%)}}" +
            "@keyframes kl-mist{0%{opacity:.95;transform:translate(0,0) scale(.4)}70%{opacity:.75}100%{opacity:0;transform:translate(var(--dx),var(--dy)) scale(var(--sc))}}" +
            "@media (prefers-reduced-motion:reduce){#mazeGrid .kl-spray{animation:kl-spray-out .3s ease-in 1.6s forwards}#mazeGrid .kl-mist{animation-duration:.6s}}";
          document.head.appendChild(st);
        }
        var actor = g.board.actor;
        Array.prototype.forEach.call(actor.querySelectorAll(".kl-spray,.kl-mist"), function (o) { o.parentNode.removeChild(o); });
        var can = document.createElement("span");
        can.className = "kl-spray";
        can.innerHTML = NOTE_SPRAY_SVG;
        actor.appendChild(can);
        var cols = ["#ff5fa8", "#c77dff", "#61c5ff", "#ffd36a", "#9dff8a", "#ff8a5c"];
        var notes = ["♪", "♫", "♩", "♬"];
        for (var i = 0; i < 26; i += 1) {
          (function (i) {
            window.setTimeout(function () {
              if (mazeGame !== g || !actor.isConnected) return;
              var m = document.createElement("span"), note = i % 5 === 2;
              m.className = "kl-mist" + (note ? " is-note" : "");
              var col = cols[i % cols.length], ang = (-55 + Math.random() * 70) * Math.PI / 180, dist = 60 + Math.random() * 90;
              if (note) { m.textContent = notes[i % notes.length]; m.style.color = col; }
              else m.style.background = "radial-gradient(circle," + col + " 0 40%," + col + "88 60%,transparent 72%)";
              m.style.setProperty("--dx", Math.round(Math.cos(ang) * dist) + "%");
              m.style.setProperty("--dy", Math.round(Math.sin(ang) * dist) + "%");
              m.style.setProperty("--sc", note ? "1.2" : (1.6 + Math.random() * 1.8).toFixed(2));
              actor.appendChild(m);
              window.setTimeout(function () { if (m.parentNode) m.parentNode.removeChild(m); }, 1200);
            }, 60 + i * 55);
          })(i);
        }
        window.setTimeout(function () { if (can.parentNode) can.parentNode.removeChild(can); }, 2500);
      }
      function playSprayMelody() {
        heroSprays();
        playSprayHiss();
        window.setTimeout(playNoteMelody, 260);
      }
      MAZE_OBJ_SVG.dye = NOTE_SPRAY_SVG;
      window.setTimeout(function () { if (window.__kl) { window.__kl.mus = MUS; window.__kl.musRender = musRender; window.__kl.noteMelody = playNoteMelody; window.__kl.spray = playSprayMelody; } }, 0);
