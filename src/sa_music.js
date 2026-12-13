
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
      // ===================== ELLE BESTELENMİŞ NINTENDO / SNES HİKÂYE TEMALARI =====================
      // Ortak 5 notalık "Anı Yıldızı" leitmotifi (1-3-5-7-6 → 5): şenlikte neşeli, görevde kıvrak,
      // İsimsiz'de kırılgan müzik kutusu, zaferde coşkulu! Saf Web Audio PCM sentezi: 0 KB dış dosya.
      var MUS_SCORE = {
        // 1) Şenlik Gecesi (D Majör, 118 BPM) — Kirby / Mario festival zıplaması
        hk_senlik: {
          bpm: 118, leadWave: "pulse25", arpVol: .075, padVol: .055, drums: 2,
          // 128 onaltılık adım (8 ölçü); [adım, MIDI, süre(16'lık), hız(0-1)]
          lead: [
            [0,74,3,.95],[4,78,3,.9],[8,81,3,1],[12,85,2,.95],[14,83,2,.85],
            [16,81,6,.95],[24,78,3,.85],[28,76,3,.85],
            [32,79,3,.95],[36,81,3,.9],[40,83,3,1],[44,81,2,.9],[46,78,2,.85],
            [48,76,4,.9],[52,74,4,.85],[56,76,4,.85],[60,78,3,.8],
            [64,74,3,.95],[68,78,3,.9],[72,81,3,1],[76,86,3,1],[80,85,3,.95],[84,83,3,.9],[88,81,6,.95],
            [96,83,3,.95],[100,81,3,.9],[104,79,3,.9],[108,78,3,.9],
            [112,76,3,.9],[116,78,3,.95],[120,74,6,1]
          ],
          chords: [[62,66,69],[57,61,64],[59,62,66],[55,59,62],[62,66,69],[57,61,64],[55,59,62],[57,61,64]],
          bass: [
            [0,50,3],[6,57,2],[8,50,3],[12,54,3], [16,45,3],[22,52,2],[24,45,3],[28,49,3],
            [32,47,3],[38,54,2],[40,47,3],[44,50,3], [48,43,3],[54,50,2],[56,43,3],[60,45,3],
            [64,50,3],[70,57,2],[72,50,3],[76,54,3], [80,45,3],[86,52,2],[88,45,3],[92,49,3],
            [96,43,3],[102,50,2],[104,45,3],[110,52,2], [112,45,3],[116,49,3],[120,50,6]
          ]
        },
        // 2) Yıldız Atlası Görevi (G Majör, 128 BPM) — Paper Mario / Mario & Luigi kıvrak macera
        hk_gorev: {
          bpm: 128, leadWave: "pulse25", arpVol: .08, padVol: .045, drums: 2,
          lead: [
            [0,79,2,.95],[3,83,2,.9],[6,86,2,1],[8,83,2,.85],[10,86,2,.9],[12,88,3,1],
            [16,86,3,.9],[20,83,2,.85],[22,81,2,.85],[24,79,4,.95],[28,81,3,.85],
            [32,83,2,.95],[35,86,2,.9],[38,88,2,1],[40,91,3,1],[44,88,2,.9],[46,86,2,.9],
            [48,83,4,.9],[54,81,2,.85],[56,79,4,.9],[60,74,3,.8],
            [64,79,2,.95],[67,83,2,.9],[70,86,2,1],[72,90,2,1],[74,88,2,.95],[76,86,3,.95],
            [80,84,3,.95],[84,83,2,.9],[86,81,2,.85],[88,83,4,.95],[92,86,3,.9],
            [96,88,3,1],[100,86,2,.9],[102,83,2,.9],[104,81,3,.9],[108,83,3,.9],
            [112,81,2,.9],[114,79,2,.85],[116,78,3,.9],[120,79,6,1]
          ],
          chords: [[67,71,74],[64,67,71],[60,64,67],[62,66,69],[67,71,74],[60,64,67],[64,67,71],[62,66,69]],
          bass: [
            [0,43,2],[4,47,2],[8,50,2],[12,47,2], [16,40,2],[20,43,2],[24,47,2],[28,43,2],
            [32,48,2],[36,52,2],[40,55,2],[44,52,2], [48,50,2],[52,47,2],[56,45,2],[60,42,2],
            [64,43,2],[68,47,2],[72,50,2],[76,55,2], [80,48,2],[84,52,2],[88,50,2],[92,47,2],
            [96,40,2],[100,43,2],[104,48,2],[108,50,2], [112,50,2],[116,45,2],[120,43,4]
          ]
        },
        // 3) İsimsiz'in Teması (A Minör, 86 BPM) — Undertale / Luigi's Mansion kırılgan müzik kutusu (aynı 5 notalık yıldız motifi minörde!)
        hk_gizem: {
          bpm: 86, leadWave: "celesta", arpVol: .05, padVol: .07, drums: 0,
          lead: [
            [0,81,4,.9],[4,84,4,.85],[8,88,4,.95],[12,91,3,.9],[15,89,3,.8],
            [18,88,8,.85],[28,84,4,.75],
            [32,83,4,.85],[36,84,4,.85],[40,88,6,.9],[48,84,4,.8],[52,83,4,.78],[56,81,6,.85],
            [64,81,4,.9],[68,84,4,.85],[72,88,4,.95],[76,93,4,1],[80,91,4,.9],[84,89,4,.85],[88,88,6,.85],
            [96,86,4,.85],[100,84,4,.82],[104,83,4,.8],[108,80,4,.85],[112,81,10,.9]
          ],
          chords: [[57,60,64],[53,57,60],[52,55,59],[57,60,64],[57,60,64],[53,57,60],[50,53,57],[52,56,59]],
          bass: [
            [0,45,10],[16,41,10],[32,40,10],[48,45,10],
            [64,45,10],[80,41,10],[96,38,10],[112,40,12]
          ]
        },
        // 4) Yankı Odası (E Lidyen, 96 BPM) — Celeste / Fairy Fountain kristal arp
        hk_yanki: {
          bpm: 96, leadWave: "celesta", arpVol: .09, padVol: .065, drums: 0,
          lead: [
            [0,76,4,.88],[4,80,4,.85],[8,83,4,.92],[12,87,4,.95],
            [16,85,6,.9],[24,83,6,.85],
            [32,82,4,.88],[36,83,4,.9],[40,87,6,.95],[48,83,4,.85],[52,80,6,.82],
            [64,76,4,.88],[68,80,4,.85],[72,83,4,.92],[76,88,4,1],[80,87,4,.92],[84,85,4,.88],[88,83,6,.88],
            [96,82,4,.88],[100,80,4,.85],[104,78,4,.82],[108,80,4,.85],[112,76,10,.9]
          ],
          chords: [[64,68,71],[66,70,73],[64,68,71],[61,64,68],[64,68,71],[66,70,73],[63,66,71],[64,68,71]],
          bass: [
            [0,40,12],[16,42,12],[32,40,12],[48,37,12],
            [64,40,12],[80,42,12],[96,47,12],[112,40,12]
          ]
        },
        // 5) Yıldız Geri Yandı! (C Majör, 134 BPM) — Mario / Shovel Knight coşkulu zafer
        hk_zafer: {
          bpm: 134, leadWave: "pulse25", arpVol: .09, padVol: .05, drums: 3,
          lead: [
            [0,72,2,.95],[2,76,2,.95],[4,79,3,1],[8,83,3,1],[12,81,2,.95],[14,79,2,.9],
            [16,84,6,1],[24,81,3,.9],[28,79,3,.9],
            [32,77,3,.95],[36,79,3,.95],[40,81,3,1],[44,83,3,1],[48,84,4,1],[54,83,2,.9],[56,79,6,.95],
            [64,72,2,.95],[66,76,2,.95],[68,79,3,1],[72,84,3,1],[76,86,3,1],[80,88,6,1],[88,86,3,.95],[92,84,3,.95],
            [96,81,3,.95],[100,83,3,.95],[104,84,3,1],[108,86,3,1],[112,83,3,.95],[116,86,3,1],[120,84,6,1]
          ],
          chords: [[60,64,67],[65,69,72],[62,65,69],[67,71,74],[60,64,67],[65,69,72],[67,71,74],[60,64,67]],
          bass: [
            [0,48,2],[4,55,2],[8,48,2],[12,52,2], [16,41,2],[20,48,2],[24,41,2],[28,45,2],
            [32,50,2],[36,53,2],[40,43,2],[44,47,2], [48,48,2],[52,52,2],[56,55,2],[60,43,2],
            [64,48,2],[68,52,2],[72,55,2],[76,52,2], [80,41,2],[84,45,2],[88,48,2],[92,45,2],
            [96,43,2],[100,47,2],[104,50,2],[108,55,2], [112,43,2],[116,47,2],[120,48,4]
          ]
        },
        // 6) Yıldız Atlası / Saatçi Atölyesi (D Dor, 76 BPM) — Machinarium müzik kutusu, sıcak körük pedi & cep saati tıkırtısı
        hk_atlas: {
          bpm: 76, leadWave: "celesta", arpVol: .036, padVol: .072, drums: 0, clockTick: 1,
          lead: [
            [0,74,4,.84],[4,77,4,.82],[8,76,4,.88],[12,69,4,.78],
            [16,72,4,.84],[20,74,6,.9],[26,69,6,.75],
            [32,67,4,.8],[36,69,4,.84],[40,71,4,.88],[44,74,2,.86],[46,72,2,.8],
            [48,69,6,.84],[54,67,4,.78],[58,69,6,.82],
            [64,74,4,.9],[68,77,4,.88],[72,79,4,.94],[76,81,4,.96],
            [80,79,4,.88],[84,77,4,.84],[88,76,6,.86],
            [96,74,4,.88],[100,72,4,.84],[104,71,4,.82],[108,69,4,.8],
            [112,72,4,.84],[116,76,4,.86],[120,74,8,.9]
          ],
          chords: [[62,65,69],[57,60,64],[55,59,62],[62,65,69],[65,69,72],[60,64,67],[59,62,67],[62,65,69]],
          bass: [
            [0,50,12],[16,45,12],[32,43,12],[48,50,12],
            [64,41,12],[80,48,12],[96,43,12],[112,50,12]
          ]
        }
      };
      function musMidi(m) { return 440 * Math.pow(2, (m - 69) / 12); }
      function musRenderScore(c, key) {
        var sc = MUS_SCORE[key], sr = c.sampleRate || 44100;
        var stepSec = 60 / sc.bpm / 4, totalSteps = 128, len = Math.round(totalSteps * stepSec * sr);
        var L = new Float32Array(len), R = new Float32Array(len);
        // 1) Lead: 25% NES pulse + hafif vibrato ya da sıcak çelesta müzik kutusu
        function addVoice(startStep, midi, durSteps, vol, kind, pan) {
          var s0 = Math.floor(startStep * stepSec * sr), n = Math.min(len - s0, Math.floor((durSteps * stepSec + (kind === "celesta" ? .38 : .08)) * sr));
          if (n <= 0 || s0 < 0) return;
          var freq = musMidi(midi), ph = 0, lp = 0, pL = Math.cos((pan + 1) * Math.PI / 4), pR = Math.sin((pan + 1) * Math.PI / 4);
          var noteDur = durSteps * stepSec;
          for (var i = 0; i < n; i += 1) {
            var t = i / sr, env;
            if (kind === "celesta") {
              env = (t < .004 ? t / .004 : Math.exp(-t * 4.8)) * (t > noteDur ? Math.exp(-(t - noteDur) * 7) : 1);
              ph += freq / sr;
              var v = Math.sin(ph * 6.283185) * .68 + Math.sin(ph * 12.56637) * .22 * Math.exp(-t * 9) + Math.sin(ph * 18.84955) * .1 * Math.exp(-t * 14);
            } else if (kind === "tri") {
              env = (t < .005 ? t / .005 : 1) * (t > noteDur ? Math.max(0, 1 - (t - noteDur) / .04) : 1);
              ph += freq / sr;
              var fr = ph - Math.floor(ph);
              var v = (fr < .5 ? fr * 4 - 1 : 3 - fr * 4);
            } else if (kind === "pad") {
              env = (t < .08 ? t / .08 : 1) * (t > noteDur ? Math.max(0, 1 - (t - noteDur) / .12) : 1);
              ph += freq / sr;
              var v = Math.sin(ph * 6.283185) * .75 + Math.sin(ph * 12.56637) * .25;
            } else if (kind === "arp") {
              env = (t < .003 ? t / .003 : Math.exp(-t * 14));
              ph += freq / sr;
              var fr2 = ph - Math.floor(ph);
              var v = (fr2 < .25 ? .8 : -.8);
              lp += .24 * (v - lp); v = lp;
            } else { // pulse25 + çift detune SNES koro sıcaklığı + alçak geçiren filtre + ince vibrato
              env = (t < .006 ? t / .006 : (t < noteDur ? .72 + .28 * Math.exp(-t * 7) : Math.max(0, .72 * (1 - (t - noteDur) / .06))));
              var vib = t > .11 ? Math.sin((t - .11) * 34) * .0048 : 0;
              ph += freq * (1 + vib) / sr;
              var fr3 = ph - Math.floor(ph), ph2 = ph * 1.0032, fr4 = ph2 - Math.floor(ph2);
              var v = ((fr3 < .25 ? 1 : -1) + (fr4 < .25 ? .7 : -.7)) * .48 + Math.sin(ph * 6.283185) * .28;
              lp += .26 * (v - lp); v = lp;
            }
            var s = v * env * vol;
            L[s0 + i] += s * pL; R[s0 + i] += s * pR;
          }
        }
        sc.lead.forEach(function (nt) {
          addVoice(nt[0], nt[1], nt[2], .21 * (nt[3] || 1), sc.leadWave, -.14);
          // 5–8. ölçülerde Koji Kondo / Toby Fox tarzı sıcak karşı-melodi (3'lü/oktav armonisi)
          if (nt[0] >= 64) {
            var harm = (key === "hk_gizem" || key === "hk_atlas") ? nt[1] - 12 : (nt[0] % 8 === 0 ? nt[1] - 4 : nt[1] - 3);
            addVoice(nt[0], harm, nt[2], .095 * (nt[3] || 1), sc.leadWave === "celesta" ? "celesta" : "pad", .24);
          }
        });
        sc.bass.forEach(function (nt) { addVoice(nt[0], nt[1], nt[2], .24, "tri", 0); });
        // 2) Sıcak akor pedi + 16'lık yıldız arpeji
        sc.chords.forEach(function (ch, bar) {
          var b0 = bar * 16;
          ch.forEach(function (m) { addVoice(b0, m, 15.5, sc.padVol, "pad", .18); });
          for (var a = 0; a < 16; a += (sc.drums ? 2 : 1)) {
            var m2 = ch[a % ch.length] + (a % 4 === 3 ? 12 : 0);
            addVoice(b0 + a, m2 + (sc.drums ? 12 : 0), 1.4, sc.arpVol * (a % 4 === 0 ? 1 : .7), "arp", (a % 2 ? .28 : -.28));
          }
        });
        // 3) Davul: tok kick + çıtır snare + 8'lik hi-hat + 8. ölçü sonu geçiş dolgusu
        if (sc.drums >= 1) {
          var rng = mulberry32(hashString("drm-" + key));
          function addKick(st, v) {
            var s0 = Math.floor(st * stepSec * sr), n = Math.min(len - s0, Math.floor(.13 * sr)), ph = 0;
            for (var i = 0; i < n; i += 1) {
              var t = i / sr, f = 135 * Math.exp(-t * 28) + 42; ph += f / sr;
              var s = Math.sin(ph * 6.283185) * Math.exp(-t * 22) * .32 * v;
              L[s0 + i] += s; R[s0 + i] += s;
            }
          }
          function addSnare(st, v) {
            var s0 = Math.floor(st * stepSec * sr), n = Math.min(len - s0, Math.floor(.11 * sr)), ph = 0;
            for (var i = 0; i < n; i += 1) {
              var t = i / sr; ph += 190 / sr;
              var nz = (rng() * 2 - 1) * Math.exp(-t * 26) * .16 + Math.sin(ph * 6.283185) * Math.exp(-t * 34) * .12;
              var s = nz * v; L[s0 + i] += s * .95; R[s0 + i] += s * 1.05;
            }
          }
          function addHat(st, v) {
            var s0 = Math.floor(st * stepSec * sr), n = Math.min(len - s0, Math.floor(.035 * sr)), prev = 0;
            for (var i = 0; i < n; i += 1) {
              var t = i / sr, w = rng() * 2 - 1, hp = w - prev; prev = w;
              var s = hp * Math.exp(-t * 95) * .065 * v;
              L[s0 + i] += s * 1.1; R[s0 + i] += s * .9;
            }
          }
          for (var bar2 = 0; bar2 < 8; bar2 += 1) {
            var o = bar2 * 16;
            addKick(o, 1); addKick(o + 8, .9);
            if (sc.drums >= 2) { addSnare(o + 4, .95); addSnare(o + 12, 1); }
            if (sc.drums >= 3) { addKick(o + 10, .75); }
            for (var h = 0; h < 16; h += 2) addHat(o + h, h % 4 === 2 ? .95 : .55);
            if (bar2 === 7) { addSnare(o + 13, .75); addSnare(o + 14, .9); addSnare(o + 15, 1.05); }
          }
        }
        // 3b) İnce cep saati / saatçi atölyesi tıkırtısı (Yıldız Atlası açıkken)
        if (sc.clockTick) {
          var clkRng = mulberry32(hashString("clk-" + key));
          for (var cs = 0; cs < 128; cs += 4) {
            var tock = (cs / 4) % 2, sClk = Math.floor(cs * stepSec * sr), nClk = Math.min(len - sClk, Math.floor(.024 * sr)), phC = 0;
            var cf = tock ? 1820 : 2380;
            for (var ic = 0; ic < nClk; ic += 1) {
              var tc = ic / sr; phC += cf / sr;
              var sigC = (Math.sin(phC * 6.283185) * .64 + (clkRng() * 2 - 1) * .36) * Math.exp(-tc * 205) * (tock ? .052 : .068);
              L[sClk + ic] += sigC * (tock ? .9 : 1.1); R[sClk + ic] += sigC * (tock ? 1.1 : .9);
            }
          }
        }
        // 4) Konser salonu / masalsı stereo yankı (döngü etrafında pürüzsüz sarılır, tık yok!)
        var taps = [[Math.round(.175 * sr), .16], [Math.round(.33 * sr), .1], [Math.round(.49 * sr), .06]];
        var wL = new Float32Array(len), wR = new Float32Array(len);
        for (var k0 = 0; k0 < len; k0 += 1) { wL[k0] = L[k0]; wR[k0] = R[k0]; }
        taps.forEach(function (tp, ti) {
          var d = tp[0], g = tp[1] * (sc.drums ? .75 : 1.25);
          for (var i2 = 0; i2 < len; i2 += 1) {
            var src = (i2 - d + len) % len;
            L[i2] += (ti % 2 ? wR[src] : wL[src]) * g;
            R[i2] += (ti % 2 ? wL[src] : wR[src]) * g;
          }
        });
        // Yumuşak doygunluk (clip önleme, sıcak analog tını)
        for (var k = 0; k < len; k += 1) { L[k] = Math.tanh(L[k] * 1.02); R[k] = Math.tanh(R[k] * 1.02); }
        var buf = c.createBuffer(2, len, sr);
        buf.getChannelData(0).set(L); buf.getChannelData(1).set(R);
        MUS.cache[key] = buf;
        return buf;
      }
      function musRender(key) {
        if (MUS.cache[key]) return MUS.cache[key];
        var c = getAudio();
        if (!c) return null;
        if (MUS_SCORE[key]) return musRenderScore(c, key);
        if (!window.KLZZFX) return null;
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
            g.gain.linearRampToValueAtTime(1, audioCtx.currentTime + (MUS_SCORE[key] ? .45 : 1.2));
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
