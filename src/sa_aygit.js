      // ===================================================================
      // L19: 20 Dunyalik Dokunsal Muhur & Mekanizma Kutulari (The Room x Machinarium x Samorost 3)
      // Her dunyanin ortasi/sonu ile Harita & Yildiz Atlasi uzerinden acilabilen 4 tur dokunsal bulmaca.
      // ===================================================================
      var AYGIT_MOD = ["gear", "prism", "valve", "chime", "valve", "gear", "chime", "prism", "valve", "chime", "gear", "prism", "valve", "prism", "gear", "valve", "chime", "chime", "prism", "gear"];
      var AYGIT_DEF = [
        { ad: "Tapınak Kilit Çarkı", alt: "Üç pirinç halkayı yakut imleçte ★ işaretine kilitle.", ipucu: "Mühür Notu I: Bütün dişliler aynı yıldız çizgisinde hizalanır." },
        { ad: "Prizma Kırılım Masası", alt: "Gümüş aynaları döndürüp kehribar ışını kristale ulaştır.", ipucu: "Mühür Notu II: Işık üç aynadan sekip alt köşedeki elmasa döner." },
        { ad: "Sıcak-Soğuk Vana Devresi", alt: "Bakır dirsekleri çevirip kaynağın basıncını çekirdeğe bağla.", ipucu: "Mühür Notu III: Alev ve su basıncı orta dirsekten geçer." },
        { ad: "Amfi Akor Panosu", alt: "Önce 'Dinle'ye dokun, sonra aynı 4 rock akorunu sırayla çal.", ipucu: "Mühür Notu IV: Sahne akoru pes telden başlayıp tizde biter." },
        { ad: "Gece Feneri Şebekesi", alt: "Sokak lambası hatlarını döndürerek kule akımını tamamla.", ipucu: "Mühür Notu V: Çatı kabloları saat kulesine bağlanır." },
        { ad: "Buzul Saat Dişlisi", alt: "Donmuş halkaları hizala; dış halka dönünce orta da bir tık kayar.", ipucu: "Mühür Notu VI: Önce en dış halkayı ★'a oturt, sonra içe in." },
        { ad: "Orman Spor Korosu", alt: "Parlayan mantar şapkalarının 4 notalık orman çağrısını tekrarla.", ipucu: "Mühür Notu VII: Orman korosu dört kısa vuruşla uyanır." },
        { ad: "Girdap Ayna Sehpası", alt: "İki mor hedefi de yakmak için ayna açılarını kur.", ipucu: "Mühür Notu VIII: Üst aynadan seken ışın iki sensörü de besler." },
        { ad: "Kaos Basınç Regülatörü", alt: "Yüksek basınç borularını tek kırık olmadan kalbe bağla.", ipucu: "Mühür Notu IX: Köşelerdeki T-vanalar üst hattı besler." },
        { ad: "Şenlik Fener Melodisi", alt: "5 fener zilinin bayram melodisini dinleyip sırasıyla çal.", ipucu: "Mühür Notu X: Beş fener göğe yükselirken aynı ezgiyi tutar." },
        { ad: "Çark Atölyesi Anahtarı", alt: "Büyük dişli şifrelerini yakut hizaya getirip kasayı aç.", ipucu: "Mühür Notu XI: Atölye dişlileri ☾ mühründe kilitlenir." },
        { ad: "Ayna Sarayı Optiği", alt: "Kristal ışını sarayın iki yakut sensörüne birden yönlendir.", ipucu: "Mühür Notu XII: Sağ duvardaki ayna ışını ikiye taşır." },
        { ad: "Kriyo Manifold Kutusu", alt: "Donmuş vana kollarını çevirerek soğutma hattını mühürle.", ipucu: "Mühür Notu XIII: Buz hattı sağ kenardan çekirdeğe akar." },
        { ad: "Portal Kırıcı Kafesi", alt: "İkiz ışın odaklarını portal aynalarından geçirip kilidi kır.", ipucu: "Mühür Notu XIV: Prizma merkezi çift ışını birleştirir." },
        { ad: "Büyük Saat Pandülü", alt: "4 kademeli kronometre halkasını hizala; bağlı dişlilere dikkat.", ipucu: "Mühür Notu XV: Çekirdek saat tam tepe çizgisinde durur." },
        { ad: "Mıknatıs Bobin Devresi", alt: "Bakır bobin hatlarını birleştirip manyetik mührü güçlendir.", ipucu: "Mühür Notu XVI: Üst bobin alt köprüye dik iner." },
        { ad: "Rüzgâr Org Boruları", alt: "5 pirinç org borusunun vadi rüzgârı dizisini doğru sırayla çal.", ipucu: "Mühür Notu XVII: Rüzgâr boruları vadiden doruğa çıkar." },
        { ad: "Büyülü Kök Harmoniği", alt: "Işıldayan 6 bahçe tohumunun doğa şarkısını eksiksiz çal.", ipucu: "Mühür Notu XVIII: Altı tohumlu ezgi yağmur damlası gibi akar." },
        { ad: "Yıldız Teleskop Optiği", alt: "5×5 gözlemevi prizma tablosunda yıldız ışığını sensörlere ulaştır.", ipucu: "Mühür Notu XIX: Teleskop ışını dört köşeden süzülüp kalbe iner." },
        { ad: "Kalbin Usturlap Kilidi", alt: "Son 4 pirinç usturlap halkasını kadim yıldız mühründe birleştir!", ipucu: "Mühür Notu XX: Tüm halkalar aynı anda ★ üzerinde durunca kasa açılır." }
      ];
      var AYGIT_GLIF = ["★", "☾", "◈", "☼", "⊞", "Ω"];
      var AYGIT_NOTA = [261.63, 293.66, 329.63, 392.0, 440.0, 523.25];
      var AYGIT = { on: false, wn: 1, mode: "gear", state: null, cb: null, timer: null, wasPaused: false };

      function aygitKayit() {
        if (!store.aygit || typeof store.aygit !== "object") store.aygit = {};
        return store.aygit;
      }
      function aygitCozulduMu(wn) { return Boolean(aygitKayit()[String(wn)]); }
      function aygitSayi() { return Object.keys(aygitKayit()).filter(function (k) { return aygitKayit()[k]; }).length; }
      function aygitIpucu(wn) {
        var idx = Math.max(0, Math.min(19, (Number(wn) || 1) - 1));
        return AYGIT_DEF[idx] || AYGIT_DEF[0];
      }
      function aygitSfx(kind, idx) {
        try {
          if (!store.sound || typeof getAudio !== "function") return;
          var ac = getAudio();
          if (!ac) return;
          var now = ac.currentTime, o = ac.createOscillator(), g = ac.createGain();
          if (kind === "chime") {
            var hz = AYGIT_NOTA[(idx || 0) % AYGIT_NOTA.length];
            o.type = "triangle"; o.frequency.setValueAtTime(hz, now);
            g.gain.setValueAtTime(.001, now); g.gain.exponentialRampToValueAtTime(.14, now + .02); g.gain.exponentialRampToValueAtTime(.0001, now + .46);
            o.connect(g); g.connect(ac.destination); o.start(now); o.stop(now + .48);
          } else if (kind === "unlock") {
            [392, 493.88, 587.33, 783.99].forEach(function (hz2, k2) {
              var o2 = ac.createOscillator(), g2 = ac.createGain();
              o2.type = "triangle"; o2.frequency.setValueAtTime(hz2, now + k2 * .07);
              g2.gain.setValueAtTime(.001, now + k2 * .07); g2.gain.exponentialRampToValueAtTime(.11, now + k2 * .07 + .02); g2.gain.exponentialRampToValueAtTime(.0001, now + k2 * .07 + .45);
              o2.connect(g2); g2.connect(ac.destination); o2.start(now + k2 * .07); o2.stop(now + k2 * .07 + .46);
            });
            return;
          } else {
            o.type = kind === "prism" ? "sine" : "square";
            o.frequency.setValueAtTime(kind === "prism" ? 720 : 210, now);
            o.frequency.exponentialRampToValueAtTime(kind === "prism" ? 1080 : 120, now + .06);
            g.gain.setValueAtTime(.05, now); g.gain.exponentialRampToValueAtTime(.0001, now + .075);
            o.connect(g); g.connect(ac.destination); o.start(now); o.stop(now + .08);
          }
        } catch (e) {}
      }

      // ---------- Kurulum & bulmaca uretecleri ----------
      function aygitGearSetup(wn) {
        var n = (wn >= 15) ? 4 : 3;
        var mod = (wn >= 11) ? 6 : 4;
        var rings = [];
        var tar = wn === 11 ? 1 : 0;
        for (var i = 0; i < n; i += 1) {
          var off = (tar + 1 + ((wn * 3 + i * 2) % (mod - 1))) % mod;
          rings.push({ val: off, target: tar, mod: mod, coupled: (wn >= 6 && i < n - 1) ? (i === 1 ? -1 : 0) : 0 });
        }
        return { rings: rings, solved: false };
      }
      function aygitPrismSetup(wn) {
        // Garantili cozulebilir ayna tablolari (sol kaynak sağa bakar; / ve \ aynalari döndürülür)
        var layouts = {
          2: { n: 4, src: { x: 0, y: 1, d: 1 }, targets: [{ x: 3, y: 3 }], walls: [{ x: 2, y: 1 }, { x: 2, y: 2 }], mirrors: [{ x: 1, y: 1, k: "/" }, { x: 1, y: 3, k: "/" }] },
          8: { n: 4, src: { x: 0, y: 0, d: 1 }, targets: [{ x: 0, y: 3 }, { x: 3, y: 3 }], walls: [{ x: 3, y: 0 }, { x: 1, y: 1 }], mirrors: [{ x: 2, y: 0, k: "/" }, { x: 3, y: 2, k: "/" }, { x: 0, y: 2, k: "\\" }], splitters: [{ x: 2, y: 2 }] },
          12: { n: 4, src: { x: 0, y: 0, d: 1 }, targets: [{ x: 3, y: 3 }], walls: [{ x: 0, y: 2 }, { x: 2, y: 2 }], mirrors: [{ x: 3, y: 0, k: "/" }, { x: 3, y: 1, k: "\\" }, { x: 1, y: 1, k: "\\" }, { x: 1, y: 3, k: "/" }] },
          14: { n: 5, src: { x: 0, y: 1, d: 1 }, targets: [{ x: 4, y: 4 }, { x: 2, y: 4 }], walls: [{ x: 3, y: 0 }, { x: 0, y: 3 }], mirrors: [{ x: 1, y: 1, k: "/" }, { x: 1, y: 2, k: "/" }, { x: 3, y: 2, k: "/" }, { x: 4, y: 3, k: "/" }, { x: 2, y: 3, k: "\\" }], splitters: [{ x: 3, y: 3 }] },
          19: { n: 5, src: { x: 0, y: 0, d: 1 }, targets: [{ x: 4, y: 4 }, { x: 2, y: 1 }], walls: [{ x: 1, y: 1 }, { x: 3, y: 3 }], mirrors: [{ x: 4, y: 0, k: "/" }, { x: 4, y: 2, k: "\\" }, { x: 2, y: 4, k: "/" }], splitters: [{ x: 2, y: 2 }] }
        };
        // fallback guaranteed solvable layout if variant missing
        var def = layouts[wn] || layouts[2];
        var grid = [];
        for (var y = 0; y < def.n; y += 1) {
          var row = [];
          for (var x = 0; x < def.n; x += 1) row.push({ x: x, y: y, kind: "empty", dir: "" });
          grid.push(row);
        }
        grid[def.src.y][def.src.x] = { x: def.src.x, y: def.src.y, kind: "src", dir: def.src.d };
        def.targets.forEach(function (t) { grid[t.y][t.x] = { x: t.x, y: t.y, kind: "target", lit: false }; });
        (def.walls || []).forEach(function (w) { grid[w.y][w.x] = { x: w.x, y: w.y, kind: "wall" }; });
        (def.splitters || []).forEach(function (s) { grid[s.y][s.x] = { x: s.x, y: s.y, kind: "split" }; });
        def.mirrors.forEach(function (m) { grid[m.y][m.x] = { x: m.x, y: m.y, kind: "mirror", dir: m.k || "/" }; });
        var st = { n: def.n, grid: grid, beams: [], solved: false };
        aygitTracePrism(st);
        return st;
      }
      function aygitTracePrism(st) {
        var DIRS = [[0, -1], [1, 0], [0, 1], [-1, 0]];
        st.beams = [];
        for (var y = 0; y < st.n; y += 1) for (var x = 0; x < st.n; x += 1) if (st.grid[y][x].kind === "target") st.grid[y][x].lit = false;
        var src = null;
        for (var sy = 0; sy < st.n; sy += 1) for (var sx = 0; sx < st.n; sx += 1) if (st.grid[sy][sx].kind === "src") src = st.grid[sy][sx];
        if (!src) return;
        var q = [{ x: src.x, y: src.y, d: src.dir }], seen = {}, steps = 0;
        while (q.length && steps < 64) {
          steps += 1;
          var cur = q.shift(), sk = cur.x + "," + cur.y + "," + cur.d;
          if (seen[sk]) continue; seen[sk] = 1;
          var dv = DIRS[cur.d], nx = cur.x + dv[0], ny = cur.y + dv[1];
          if (nx < 0 || ny < 0 || nx >= st.n || ny >= st.n) continue;
          var cell = st.grid[ny][nx];
          st.beams.push([cur.x, cur.y, nx, ny]);
          if (cell.kind === "wall") continue;
          if (cell.kind === "target") { cell.lit = true; q.push({ x: nx, y: ny, d: cur.d }); continue; }
          if (cell.kind === "split") {
            q.push({ x: nx, y: ny, d: (cur.d + 1) % 4 });
            q.push({ x: nx, y: ny, d: (cur.d + 3) % 4 });
            continue;
          }
          if (cell.kind === "mirror") {
            var nd = cur.d;
            if (cell.dir === "/") nd = [1, 0, 3, 2][cur.d];
            else nd = [3, 2, 1, 0][cur.d];
            q.push({ x: nx, y: ny, d: nd });
            continue;
          }
          q.push({ x: nx, y: ny, d: cur.d });
        }
        var ok = true, tc = 0;
        for (var ty = 0; ty < st.n; ty += 1) for (var tx = 0; tx < st.n; tx += 1) if (st.grid[ty][tx].kind === "target") { tc += 1; if (!st.grid[ty][tx].lit) ok = false; }
        st.solved = tc > 0 && ok;
      }

      // Copper pipe openings bitmask: N=1, E=2, S=4, W=8
      var PIPE_BASE = { I: 5, L: 3, T: 7, X: 15 };
      function aygitPipeMask(cell) {
        var b = PIPE_BASE[cell.shape] || 0;
        for (var r = 0; r < (cell.rot % 4); r += 1) b = ((b & 1 ? 2 : 0) | (b & 2 ? 4 : 0) | (b & 4 ? 8 : 0) | (b & 8 ? 1 : 0));
        return b;
      }
      function aygitValveSetup(wn) {
        var paths = {
          3: [[0, 1, "L", 1, 2], [1, 1, "I", 1, 0], [2, 1, "L", 2, 3], [2, 2, "I", 0, 1], [2, 3, "T", 0, 1], [3, 3, "I", 1, 0]],
          5: [[0, 0, "L", 1, 2], [1, 0, "T", 2, 3], [2, 0, "L", 2, 3], [2, 1, "I", 0, 1], [2, 2, "L", 0, 1], [3, 2, "L", 2, 3], [3, 3, "I", 0, 1]],
          9: [[0, 1, "I", 1, 0], [1, 1, "T", 2, 0], [1, 2, "I", 0, 1], [1, 3, "L", 0, 1], [2, 3, "I", 1, 0], [3, 3, "L", 3, 0]],
          13: [[0, 0, "I", 1, 0], [1, 0, "L", 2, 3], [1, 1, "I", 0, 1], [1, 2, "T", 0, 1], [2, 2, "I", 1, 0], [3, 2, "L", 2, 3], [3, 3, "I", 0, 1]],
          16: [[0, 2, "I", 1, 0], [1, 2, "L", 3, 0], [1, 1, "L", 1, 2], [2, 1, "I", 1, 0], [3, 1, "L", 2, 3], [3, 2, "I", 0, 1], [3, 3, "L", 3, 1]]
        };
        var n = 4, grid = [];
        for (var y = 0; y < n; y += 1) {
          var row = [];
          for (var x = 0; x < n; x += 1) row.push({ x: x, y: y, shape: (x + y) % 2 ? "L" : "I", rot: (x * 2 + y + wn) % 4, lit: false, locked: false });
          grid.push(row);
        }
        var path = paths[wn] || paths[3];
        path.forEach(function (p, idx) {
          grid[p[1]][p[0]] = { x: p[0], y: p[1], shape: p[2], rot: p[4], sol: p[3], lit: false, locked: false, main: true };
        });
        // Source top-left/entry fixed connected, Sink bottom-right fixed connected
        var first = path[0], last = path[path.length - 1];
        grid[first[1]][first[0]].entry = true;
        grid[last[1]][last[0]].exit = true;
        // Make non-path decorations look organic; ensure first pipe starts 1 rotation off so never auto-solved
        grid[first[1]][first[0]].rot = (first[3] + 1) % 4;
        var st = { n: n, grid: grid, entry: { x: first[0], y: first[1] }, exit: { x: last[0], y: last[1] }, flow: 0, solved: false };
        aygitTraceValve(st);
        return st;
      }
      function aygitTraceValve(st) {
        for (var y = 0; y < st.n; y += 1) for (var x = 0; x < st.n; x += 1) st.grid[y][x].lit = false;
        var q = [st.entry], seen = {}, cnt = 0;
        st.grid[st.entry.y][st.entry.x].lit = true;
        seen[st.entry.x + "," + st.entry.y] = 1;
        var opp = [4, 8, 1, 2], dirBits = [1, 2, 4, 8], dxy = [[0, -1], [1, 0], [0, 1], [-1, 0]];
        while (q.length) {
          var cur = q.shift(), cm = aygitPipeMask(st.grid[cur.y][cur.x]);
          cnt += 1;
          for (var di = 0; di < 4; di += 1) {
            if (!(cm & dirBits[di])) continue;
            var nx = cur.x + dxy[di][0], ny = cur.y + dxy[di][1];
            if (nx < 0 || ny < 0 || nx >= st.n || ny >= st.n) continue;
            var nk = nx + "," + ny;
            if (seen[nk]) continue;
            if (aygitPipeMask(st.grid[ny][nx]) & opp[di]) {
              seen[nk] = 1; st.grid[ny][nx].lit = true; q.push({ x: nx, y: ny });
            }
          }
        }
        st.solved = Boolean(st.grid[st.exit.y][st.exit.x].lit);
        st.flow = st.solved ? 100 : Math.min(90, Math.round(cnt / (st.n + 2) * 100));
      }
      function aygitChimeSetup(wn) {
        var count = wn >= 17 ? 5 : 4;
        var len = wn >= 18 ? 6 : wn >= 10 ? 5 : 4;
        var seq = [];
        for (var i = 0; i < len; i += 1) seq.push((wn * 5 + i * 3 + (i % 2)) % count);
        return { count: count, seq: seq, input: [], playing: -1, lit: -1, solved: false };
      }

      // ---------- UI & Arayuz ----------
      function aygitKur() {
        if ($("ovAygit")) return;
        var st = document.createElement("style");
        st.textContent = "#ovAygit{position:fixed;inset:0;z-index:84;display:grid;place-items:center;padding:12px;background:rgba(10,7,5,.86)}#ovAygit[hidden]{display:none}" +
          "#ovAygit .ayg-panel{width:min(620px,96vw);max-height:92dvh;overflow:auto;display:grid;gap:12px;padding:18px 20px;border-radius:18px;border:1.5px solid rgba(218,178,112,.42);background:radial-gradient(circle at 12px 12px,#9a682a 1.6px,transparent 2px),radial-gradient(circle at calc(100% - 12px) 12px,#9a682a 1.6px,transparent 2px),radial-gradient(circle at 12px calc(100% - 12px),#9a682a 1.6px,transparent 2px),radial-gradient(circle at calc(100% - 12px) calc(100% - 12px),#9a682a 1.6px,transparent 2px),linear-gradient(175deg,#271c13,#150f0a);color:#f3ebda;box-shadow:0 24px 64px rgba(0,0,0,.78),inset 0 1px rgba(255,236,192,.1);text-align:center}" +
          "#ovAygit .ayg-top{display:flex;align-items:center;justify-content:space-between;gap:10px}" +
          "#ovAygit .ayg-kicker{font:800 11px/1 system-ui,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:#dfae52;padding:5px 10px;border-radius:999px;border:1px solid rgba(218,178,112,.3);background:rgba(18,12,7,.7)}" +
          "#ovAygit h2{margin:0;font:900 clamp(20px,4vw,26px)/1.1 \"Iowan Old Style\",\"Palatino Linotype\",Georgia,serif;color:#ffe6ac}" +
          "#ovAygit .ayg-sub{margin:0;font:600 13px/1.4 system-ui,sans-serif;color:#cbbba0}" +
          "#ovAygit .ayg-hintbox{padding:8px 12px;border-radius:11px;border:1px dashed rgba(218,178,112,.35);background:rgba(15,10,6,.62);color:#e6cf98;font:italic 600 12.5px/1.35 Georgia,serif}" +
          "#ovAygit .ayg-stage{display:grid;place-items:center;padding:10px;border-radius:14px;border:1px solid rgba(218,178,112,.26);background:radial-gradient(circle at 50% 45%,#312217,#160f0a);box-shadow:inset 0 6px 18px rgba(0,0,0,.52)}" +
          "#ovAygit .ayg-gears{display:grid;gap:9px;width:100%}" +
          "#ovAygit .ayg-gear-row{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:8px 10px;border-radius:12px;border:1px solid rgba(218,178,112,.25);background:rgba(20,14,9,.75)}" +
          "#ovAygit .ayg-gear-row.is-ok{border-color:#74d680;background:rgba(42,92,52,.25)}" +
          "#ovAygit .ayg-glyphs{display:flex;gap:6px;align-items:center;font:800 18px/1 Georgia,serif}" +
          "#ovAygit .ayg-glyph{width:34px;height:34px;display:grid;place-items:center;border-radius:50%;border:1px solid rgba(218,178,112,.22);color:#9f8f72;background:#1a120c}" +
          "#ovAygit .ayg-glyph.is-cur{border-color:#f6cf73;color:#ffe69b;background:#3e2b18;box-shadow:0 0 12px rgba(246,207,115,.35)}" +
          "#ovAygit .ayg-glyph.is-hit{border-color:#6de48b;color:#d6ffe0;background:#1e4728}" +
          "#ovAygit .ayg-grid{display:grid;gap:6px;position:relative}" +
          "#ovAygit .ayg-tile{width:54px;height:54px;min-width:44px;min-height:44px;display:grid;place-items:center;border-radius:10px;border:1.5px solid rgba(218,178,112,.3);background:linear-gradient(180deg,#2c2015,#1b130c);color:#f3e5c2;font:900 20px system-ui,sans-serif;cursor:pointer;position:relative;padding:0}" +
          "#ovAygit .ayg-tile.is-wall{background:#120d09;border-color:rgba(218,178,112,.1);cursor:default}" +
          "#ovAygit .ayg-tile.is-lit{border-color:#f6cf73;box-shadow:inset 0 0 12px rgba(255,212,110,.36),0 0 10px rgba(255,204,90,.28)}" +
          "#ovAygit .ayg-chime-row{display:flex;flex-wrap:wrap;justify-content:center;gap:10px}" +
          "#ovAygit .ayg-pipe{min-width:60px;min-height:84px;padding:8px 10px;border-radius:12px;border:1.5px solid rgba(218,178,112,.35);background:linear-gradient(180deg,#4a341f,#24170c);color:#f7e4b6;font:800 13px system-ui,sans-serif;display:grid;place-items:center;gap:6px;cursor:pointer}" +
          "#ovAygit .ayg-pipe.is-on{border-color:#ffe082;background:linear-gradient(180deg,#a67228,#583712);transform:translateY(-3px);box-shadow:0 0 18px rgba(255,214,102,.52)}" +
          "#ovAygit .ayg-seq{display:flex;gap:6px;justify-content:center;margin-bottom:8px}#ovAygit .ayg-dot{width:14px;height:14px;border-radius:50%;border:1px solid rgba(218,178,112,.35);background:#16100b}#ovAygit .ayg-dot.is-done{background:#f6c85c;border-color:#fff2c2}#ovAygit .ayg-dot.is-now{background:#7dd3fc}" +
          "#ovAygit .ayg-actions{display:flex;flex-wrap:wrap;justify-content:center;gap:10px}#ovAygit .ayg-btn{min-height:42px;padding:8px 16px}" +
          "#ovAygit .ayg-badge{padding:8px 12px;border-radius:12px;background:rgba(48,108,58,.28);border:1px solid rgba(114,228,136,.5);color:#ceffd6;font:800 13.5px system-ui,sans-serif}" +
          "@media (max-width:480px){#ovAygit .ayg-tile{width:46px;height:46px;font-size:16px}#ovAygit .ayg-glyph{width:28px;height:28px;font-size:15px}}";
        document.head.appendChild(st);
        var ov = document.createElement("div");
        ov.id = "ovAygit"; ov.hidden = true; ov.setAttribute("role", "dialog"); ov.setAttribute("aria-modal", "true"); ov.setAttribute("aria-labelledby", "aygTitle");
        ov.innerHTML = '<div class="ayg-panel"><div class="ayg-top"><span id="aygKicker" class="ayg-kicker"></span><button id="aygCloseX" class="btn btn-icon" type="button" aria-label="Kapat">✕</button></div>' +
          '<h2 id="aygTitle"></h2><p id="aygSub" class="ayg-sub"></p>' +
          '<div id="aygHint" class="ayg-hintbox"></div>' +
          '<div id="aygStage" class="ayg-stage"></div>' +
          '<div id="aygWinBox" class="ayg-badge" hidden></div>' +
          '<div id="aygActions" class="ayg-actions"></div></div>';
        document.body.appendChild(ov);
        $("aygCloseX").addEventListener("click", aygitKapat);
        ov.addEventListener("click", function (e) { if (e.target === ov) aygitKapat(); });
        document.addEventListener("keydown", function (e) {
          if (AYGIT.on && e.key === "Escape") { e.preventDefault(); e.stopPropagation(); aygitKapat(); }
        }, true);
      }

      function aygitTamamla() {
        var st = AYGIT.state;
        if (!st || !st.solved) return;
        var k = aygitKayit(), key = String(AYGIT.wn), yeni = !k[key];
        k[key] = 1;
        if (yeni) store.gems = (Number(store.gems) || 0) + 3;
        saveStore();
        aygitSfx("unlock");
        var wb = $("aygWinBox");
        if (wb) {
          wb.hidden = false;
          wb.textContent = yeni ? "🔓 Mühür açıldı! +3 💎 elmas kazanıldı." : "🔓 Bu dünyanın mekanik mührü zaten açık.";
        }
        try { if (typeof renderTitle === "function") renderTitle(); } catch (e) {}
        try { if (typeof renderCollection === "function" && !$("ovCollection").hidden) renderCollection(); } catch (e2) {}
        try { if (typeof renderLevels === "function" && !$("screenLevels").hidden) renderLevels(); } catch (e3) {}
      }

      function aygitRender() {
        var box = $("aygStage"), acts = $("aygActions"), st = AYGIT.state, wn = AYGIT.wn, mode = AYGIT.mode;
        if (!box || !st) return;
        box.replaceChildren(); acts.replaceChildren();
        var wb = $("aygWinBox");
        if (wb) {
          wb.hidden = !(st.solved || aygitCozulduMu(wn));
          if (!wb.hidden) wb.textContent = aygitCozulduMu(wn) ? "🔓 Bu dünyanın mekanik mührü açık!" : "🔓 Mühür açıldı!";
        }
        if (mode === "gear") {
          var wrap = document.createElement("div"); wrap.className = "ayg-gears";
          st.rings.forEach(function (rg, ri) {
            var row = document.createElement("div");
            var hit = rg.val === rg.target;
            row.className = "ayg-gear-row" + (hit ? " is-ok" : "");
            var btnL = document.createElement("button"); btnL.type = "button"; btnL.className = "btn ayg-btn"; btnL.textContent = "◀"; btnL.setAttribute("aria-label", "Halka " + (ri + 1) + " sola");
            var btnR = document.createElement("button"); btnR.type = "button"; btnR.className = "btn ayg-btn"; btnR.textContent = "▶"; btnR.setAttribute("aria-label", "Halka " + (ri + 1) + " sağa");
            var gls = document.createElement("div"); gls.className = "ayg-glyphs";
            for (var gi = -1; gi <= 1; gi += 1) {
              var gIdx = (rg.val + gi + rg.mod) % rg.mod;
              var sp = document.createElement("span");
              sp.className = "ayg-glyph" + (gi === 0 ? (hit ? " is-hit" : " is-cur") : "");
              sp.textContent = AYGIT_GLIF[gIdx];
              gls.appendChild(sp);
            }
            var rotFn = function (delta) {
              if (st.solved) return;
              rg.val = (rg.val + delta + rg.mod) % rg.mod;
              if (rg.coupled && st.rings[ri + 1]) st.rings[ri + 1].val = (st.rings[ri + 1].val + delta * rg.coupled + st.rings[ri + 1].mod) % st.rings[ri + 1].mod;
              aygitSfx("click");
              st.solved = st.rings.every(function (r) { return r.val === r.target; });
              aygitRender();
              if (st.solved) aygitTamamla();
            };
            btnL.addEventListener("click", function () { rotFn(-1); });
            btnR.addEventListener("click", function () { rotFn(1); });
            row.append(btnL, gls, btnR);
            wrap.appendChild(row);
          });
          box.appendChild(wrap);
        } else if (mode === "prism") {
          var gr = document.createElement("div"); gr.className = "ayg-grid";
          gr.style.gridTemplateColumns = "repeat(" + st.n + ", auto)";
          var litMap = {};
          st.beams.forEach(function (b) { litMap[b[2] + "," + b[3]] = 1; litMap[b[0] + "," + b[1]] = 1; });
          for (var y = 0; y < st.n; y += 1) for (var x = 0; x < st.n; x += 1) {
            (function (cell) {
              var b = document.createElement("button"); b.type = "button";
              b.className = "ayg-tile" + (cell.kind === "wall" ? " is-wall" : "") + (litMap[cell.x + "," + cell.y] ? " is-lit" : "");
              if (cell.kind === "src") b.textContent = "☀";
              else if (cell.kind === "target") b.textContent = cell.lit ? "★" : "◆";
              else if (cell.kind === "wall") { b.disabled = true; b.textContent = "▪"; }
              else if (cell.kind === "split") b.textContent = "❖";
              else if (cell.kind === "mirror") b.textContent = cell.dir === "/" ? "╱" : "╲";
              else b.textContent = litMap[cell.x + "," + cell.y] ? "·" : "";
              if (cell.kind === "mirror") {
                b.setAttribute("aria-label", "Ayna (" + cell.x + "," + cell.y + ") " + cell.dir);
                b.addEventListener("click", function () {
                  if (st.solved) return;
                  cell.dir = cell.dir === "/" ? "\\" : "/";
                  aygitSfx("prism");
                  aygitTracePrism(st);
                  aygitRender();
                  if (st.solved) aygitTamamla();
                });
              } else if (cell.kind !== "wall") b.setAttribute("aria-label", cell.kind);
              gr.appendChild(b);
            })(st.grid[y][x]);
          }
          box.appendChild(gr);
        } else if (mode === "valve") {
          var vInf = document.createElement("p"); vInf.className = "ayg-sub"; vInf.style.marginBottom = "8px";
          vInf.textContent = "Basınç: %" + st.flow + (st.entry ? " · Kaynak (" + (st.entry.x + 1) + "," + (st.entry.y + 1) + ") → Çekirdek (" + (st.exit.x + 1) + "," + (st.exit.y + 1) + ")" : "");
          box.appendChild(vInf);
          var vg = document.createElement("div"); vg.className = "ayg-grid";
          vg.style.gridTemplateColumns = "repeat(" + st.n + ", auto)";
          for (var vy = 0; vy < st.n; vy += 1) for (var vx = 0; vx < st.n; vx += 1) {
            (function (vc) {
              var vb = document.createElement("button"); vb.type = "button";
              vb.className = "ayg-tile" + (vc.lit ? " is-lit" : "");
              var chMap = {
                I: (vc.rot % 2) ? "═" : "║",
                L: ["╚", "╔", "╗", "╝"][vc.rot % 4],
                T: ["╠", "╦", "╣", "╩"][vc.rot % 4],
                X: "╬"
              };
              vb.textContent = chMap[vc.shape] + (vc.entry ? "🔥" : vc.exit ? "★" : "");
              vb.setAttribute("aria-label", "Vana (" + vc.x + "," + vc.y + ")");
              vb.addEventListener("click", function () {
                if (st.solved) return;
                vc.rot = (vc.rot + 1) % 4;
                aygitSfx("click");
                aygitTraceValve(st);
                aygitRender();
                if (st.solved) aygitTamamla();
              });
              vg.appendChild(vb);
            })(st.grid[vy][vx]);
          }
          box.appendChild(vg);
        } else {
          // chime
          var dots = document.createElement("div"); dots.className = "ayg-seq";
          st.seq.forEach(function (sv, idx) {
            var dt = document.createElement("span");
            dt.className = "ayg-dot" + (idx < st.input.length ? " is-done" : idx === st.playing ? " is-now" : "");
            dots.appendChild(dt);
          });
          box.appendChild(dots);
          var crow = document.createElement("div"); crow.className = "ayg-chime-row";
          var etiketler = wn === 4 ? ["Do", "Re", "Mi", "Sol", "La"] : ["I", "II", "III", "IV", "V"];
          for (var ci = 0; ci < st.count; ci += 1) {
            (function (idx) {
              var pb = document.createElement("button"); pb.type = "button";
              pb.className = "ayg-pipe" + (st.lit === idx ? " is-on" : "");
              pb.innerHTML = '<b>♫</b><span>' + etiketler[idx] + '</span>';
              pb.setAttribute("aria-label", "Nota " + etiketler[idx]);
              pb.addEventListener("click", function () {
                aygitSfx("chime", idx);
                st.lit = idx; aygitRender();
                window.setTimeout(function () { if (AYGIT.state === st && st.lit === idx) { st.lit = -1; aygitRender(); } }, 220);
                if (st.solved) return;
                var beklenen = st.seq[st.input.length];
                if (idx === beklenen) {
                  st.input.push(idx);
                  if (st.input.length >= st.seq.length) { st.solved = true; aygitRender(); aygitTamamla(); }
                  else aygitRender();
                } else {
                  st.input = [];
                  aygitRender();
                }
              });
              crow.appendChild(pb);
            })(ci);
          }
          box.appendChild(crow);
          var listenBtn = document.createElement("button"); listenBtn.type = "button"; listenBtn.className = "btn btn-gold ayg-btn";
          listenBtn.textContent = "Dinle ♫";
          listenBtn.addEventListener("click", function () {
            if (AYGIT.timer) window.clearTimeout(AYGIT.timer);
            st.input = [];
            var step = 0;
            function nextTone() {
              if (!AYGIT.on || AYGIT.state !== st) return;
              if (step >= st.seq.length) { st.playing = -1; st.lit = -1; aygitRender(); return; }
              st.playing = step; st.lit = st.seq[step]; aygitSfx("chime", st.seq[step]); aygitRender();
              step += 1;
              AYGIT.timer = window.setTimeout(nextTone, 430);
            }
            nextTone();
          });
          acts.appendChild(listenBtn);
        }
        var rstBtn = document.createElement("button"); rstBtn.type = "button"; rstBtn.className = "btn ayg-btn";
        rstBtn.textContent = "Sıfırla ↺";
        rstBtn.addEventListener("click", function () {
          if (AYGIT.timer) window.clearTimeout(AYGIT.timer);
          aygitKurDurum(AYGIT.wn);
          aygitRender();
        });
        var clsBtn = document.createElement("button"); clsBtn.type = "button"; clsBtn.className = "btn btn-gold ayg-btn";
        clsBtn.textContent = "Tamam";
        clsBtn.addEventListener("click", aygitKapat);
        acts.append(rstBtn, clsBtn);
      }

      function aygitKurDurum(wn) {
        var mode = AYGIT_MOD[wn - 1] || "gear";
        AYGIT.mode = mode;
        if (mode === "gear") AYGIT.state = aygitGearSetup(wn);
        else if (mode === "prism") AYGIT.state = aygitPrismSetup(wn);
        else if (mode === "valve") AYGIT.state = aygitValveSetup(wn);
        else AYGIT.state = aygitChimeSetup(wn);
      }

      function aygitAc(wn, cb) {
        aygitKur();
        wn = Math.max(1, Math.min(20, Number(wn) || 1));
        AYGIT.wn = wn; AYGIT.cb = cb || null;
        if (mazeGame && !mazeGame.paused && !mazeGame.complete && !mazeGame.online) {
          AYGIT.wasPaused = true; mazeGame.paused = true;
        } else AYGIT.wasPaused = false;
        var def = aygitIpucu(wn);
        var wObj = typeof sayfaDunyaBul === "function" ? sayfaDunyaBul(wn * 10) : null;
        $("aygKicker").textContent = (wObj ? wObj.ad : (wn + ". Dünya")) + " · Mühür";
        $("aygTitle").textContent = def.ad;
        $("aygSub").textContent = def.alt;
        $("aygHint").textContent = "🗝 " + def.ipucu;
        aygitKurDurum(wn);
        AYGIT.on = true;
        $("ovAygit").hidden = false;
        aygitRender();
      }
      function aygitKapat() {
        if (AYGIT.timer) window.clearTimeout(AYGIT.timer);
        AYGIT.timer = null; AYGIT.on = false;
        if ($("ovAygit")) $("ovAygit").hidden = true;
        if (AYGIT.wasPaused && mazeGame && !mazeGame.complete) mazeGame.paused = false;
        AYGIT.wasPaused = false;
        var c = AYGIT.cb; AYGIT.cb = null;
        if (c) try { c(aygitCozulduMu(AYGIT.wn)); } catch (e) {}
      }
      window.setTimeout(function () {
        if (window.__kl) window.__kl.aygit = { ac: aygitAc, kapat: aygitKapat, durum: aygitCozulduMu, sayi: aygitSayi, ipucu: aygitIpucu, gems: function () { return Number(store.gems) || 0; } };
      }, 0);
