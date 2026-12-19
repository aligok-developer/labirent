      // ===================== YENİ GÖRÜNÜM: "Oyuncak Diorama" arena =====================
      // Zemin ve duvarlar tek bir canvas'a, cihazın piksel yoğunluğunda (net) çizilir.
      // Her dünyanın kendi malzemesi var (taş döşeme, tahta, buz, metal, kristal, mermer...).
      // Duvarlar 3/4 açıyla yükseltilmiş bloklardır: üst yüz + ön yüz + zemine düşen gölge.
      // Oyun mantığına dokunmaz; hücreleri DOM'dan okur ve yalnız değişince yeniden çizer.
      var HD_PAL = {
        //        zemin A    zemin B    duvar üst  duvar üst2 duvar ön   vurgu      derz/çizgi
        temple:  ["#ead9b4", "#e2cea6", "#c99a58", "#b4843f", "#7d5a2b", "#fff1c9", "#b89a68"],
        crystal: ["#dfe5fb", "#d3dbf7", "#a98cf0", "#8b6fe0", "#4c3a9a", "#ffffff", "#aab4e0"],
        duo:     ["#ffe9f0", "#fbdde7", "#ffb0c8", "#f48fb0", "#b9557a", "#ffffff", "#e9b6c6"],
        rock:    ["#3a2f55", "#342a4e", "#6a5a9e", "#55468a", "#241b3e", "#ff6fa0", "#2a2142"],
        sehir:  ["#efe3cf", "#e7d8bf", "#d4936a", "#bd7a50", "#7e4a2a", "#ffe2b8", "#c9b08e"],
        ice:     ["#e6f5fd", "#d8eefa", "#f7fbff", "#e3f1fa", "#7fb6d6", "#ffffff", "#b4d8ec"],
        forest:  ["#d9c9a2", "#cfbd94", "#4f9a4a", "#3f8440", "#24512a", "#ffd36a", "#ae9a6e"],
        portal:  ["#2f2858", "#29234f", "#7d63f2", "#6248dc", "#2e2178", "#9ff3ff", "#201a40"],
        chaos:   ["#463039", "#3d2a32", "#9a5a52", "#844842", "#4a2420", "#ffb347", "#2e1e24"],
        heart:   ["#f8f1dc", "#efe4c6", "#e0b85c", "#c99d3e", "#7c5c1a", "#fff8d6", "#d4be8a"],
        workshop:["#e3c59a", "#dbbb8d", "#9c5a3c", "#874a30", "#4e2a1a", "#ffd36a", "#a8855a"],
        mirror:  ["#f1f3ff", "#e6e9fb", "#c9d1f6", "#aab4e6", "#5e67a0", "#ffffff", "#c2c8ea"],
        glacier: ["#e2f3fb", "#d4ecf8", "#f6fbff", "#e0eff8", "#6aa9cf", "#ffffff", "#a9d2e8"],
        mine:    ["#4a4038", "#433a33", "#8c7660", "#76624f", "#3a2e24", "#ffcf5a", "#30281f"],
        clock:   ["#f1e6cf", "#e9dcc1", "#d8b260", "#bf9744", "#7a5d1e", "#fff3c4", "#cdb88c"],
        factory: ["#d3d9de", "#cad1d7", "#5d6b7c", "#4e5b6b", "#2a333e", "#ffb347", "#aab3bb"],
        wind:    ["#e4ddc4", "#dad2b6", "#6fbf8f", "#58a978", "#2f6e4c", "#ffffff", "#bdb393"],
        garden:  ["#e6d6b2", "#ddcba4", "#6cb35a", "#589e49", "#2f6a2e", "#ff9ab8", "#bba77c"],
        station: ["#dde3ec", "#d2d9e4", "#5b74a3", "#4b6290", "#243659", "#ffd36a", "#adb8cb"],
        palace:  ["#fbf1e4", "#f5e6d4", "#f0d08a", "#dfb763", "#9a6a1e", "#ffffff", "#e3cfb0"]
      };
      // zemin malzemesi, duvar malzemesi
      var HD_MAT = {
        temple: ["pave", "brick"], crystal: ["crystal", "gem"], duo: ["marble", "cake"], rock: ["stage", "amp"],
        sehir: ["pave", "brick"], ice: ["ice", "snow"], forest: ["soil", "hedge"], portal: ["crystal", "gem"],
        chaos: ["rock", "rock"], heart: ["marble", "cake"], workshop: ["plank", "brick"], mirror: ["marble", "gem"],
        glacier: ["ice", "snow"], mine: ["rock", "rock"], clock: ["pave", "brick"], factory: ["metal", "steel"],
        wind: ["pave", "hedge"], garden: ["soil", "hedge"], station: ["metal", "steel"], palace: ["marble", "brick"]
      };
      var HDA = { canvas: null, sig: "", t: 0, lift: 0 };
      function hdMix(a, b, k) {
        var n = parseInt(a.slice(1), 16), m = parseInt(b.slice(1), 16);
        var r = Math.round((n >> 16) + ((m >> 16) - (n >> 16)) * k), g = Math.round((n >> 8 & 255) + ((m >> 8 & 255) - (n >> 8 & 255)) * k), bl = Math.round((n & 255) + ((m & 255) - (n & 255)) * k);
        return "#" + ((1 << 24) | (r << 16) | (g << 8) | bl).toString(16).slice(1);
      }
      function hdArenaGeom() {
        var cells = mazeGrid.querySelectorAll(".maze-cell");
        if (!cells.length) return null;
        var c0 = cells[0], cols = 1;
        while (cols < cells.length && cells[cols].offsetTop === c0.offsetTop) cols += 1;
        var rows = Math.ceil(cells.length / cols);
        var c1 = cells[1] || c0, cr = cells[cols] || c0;
        var stepX = cols > 1 ? c1.offsetLeft - c0.offsetLeft : c0.offsetWidth;
        var stepY = rows > 1 ? cr.offsetTop - c0.offsetTop : c0.offsetHeight;
        return { cells: cells, cols: cols, rows: rows, x0: c0.offsetLeft, y0: c0.offsetTop, sx: stepX, sy: stepY };
      }
      function hdArena(now) {
        try { hdStageFx(now); } catch (e) {}
        // L15: zemin en çok 90 ms'de bir yenilenir; ara karelerde tahta ölçümü (bütün hücrelerde offsetTop, düzen okuması) yapılmaz
        if (HDA.canvas && HDA.canvas.parentNode === mazeGrid && mazeGrid.firstChild === HDA.canvas && now - HDA.t < 90) return;
        var G = hdArenaGeom();
        if (!G) return;
        if (!HDA.canvas) { HDA.canvas = document.createElement("canvas"); HDA.canvas.className = "kl-hd-floor"; HDA.canvas.setAttribute("aria-hidden", "true"); }
        if (HDA.canvas.parentNode !== mazeGrid || mazeGrid.firstChild !== HDA.canvas) mazeGrid.insertBefore(HDA.canvas, mazeGrid.firstChild);
        if (now - HDA.t < 90) return;
        HDA.t = now;
        var cells = G.cells, cols = G.cols, rows = G.rows, cw = G.sx, ch = G.sy;
        var tm = /(?:^|\s)theme-([a-z]+)/.exec(mazeGrid.className), theme = tm ? tm[1] : "garden";
        var dpr = Math.min(2, window.devicePixelRatio || 1); // 2 üstü görünür fark yaratmıyor, telefonda kareyi 2–3 kat yavaşlatıyordu
        var kinds = Array.prototype.map.call(cells, function (e) { var c = e.classList; return c.contains("is-fogged") ? "f" : c.contains("is-wall") ? "w" : c.contains("obj-water") ? "a" : c.contains("obj-ice") ? "i" : "o"; }).join("");
        var AST0 = (store.look && store.look.arena) || "diorama";
        var P0 = HD_PAL[theme] || HD_PAL.garden;
        try { hdStageEnsure(theme, P0, AST0, dpr); } catch (e) {}
        var sig = [theme, cw, ch, cols, rows, dpr, G.x0, G.y0, (store.look && store.look.arena) || ""].join(":") + "|" + kinds;
        if (sig === HDA.sig) return;
        HDA.sig = sig;
        var P = P0, M = HD_MAT[theme] || HD_MAT.garden;
        // stil: diorama (malzemeli 3/4) · pastel (kâğıt, kalın çizgi, düz) · gece (diorama + karanlık, ışıklar parlar)
        var AST = AST0;
        if (AST === "pastel") {
          P = [hdMix(P[0], "#fffaf0", .72), hdMix(P[1], "#fffaf0", .72), hdMix(P[2], "#ffffff", .3), hdMix(P[3], "#ffffff", .3), hdMix(P[4], "#ffffff", .15), P[5], hdMix(P[6], "#fffaf0", .5)];
          M = ["paper", "plain"];
        }
        mazeGrid.style.setProperty("--kl-hd-bg", hdShade(P[4], -.45));
        var L = Math.round(ch * (AST === "pastel" ? .14 : .3));            // duvarın yükselme payı (3/4 açı)
        HDA.lift = L;
        var W = cols * cw, H = rows * ch + L;
        var cv = HDA.canvas;
        cv.style.left = G.x0 + "px"; cv.style.top = (G.y0 - L) + "px"; cv.style.width = W + "px"; cv.style.height = H + "px";
        cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
        var x = cv.getContext("2d");
        x.setTransform(dpr, 0, 0, dpr, 0, 0); x.clearRect(0, 0, W, H);
        x.translate(0, L);
        function kind(cx, cy) { if (cx < 0 || cy < 0 || cx >= cols || cy >= rows) return "x"; return kinds.charAt(cy * cols + cx) || "x"; }
        function wall(cx, cy) { var k = kind(cx, cy); return k === "w" || k === "x"; }
        var seed = 1;
        function rnd() { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }
        function sd(cx, cy, k) { seed = ((cx + 11) * 73856093 ^ (cy + 7) * 19349663 ^ (k || 1) * 83492791) % 2147483647; if (seed <= 0) seed += 2147483646; rnd(); }
        var lw = Math.max(1, cw * .028);
        // ---------- 1) zemin ----------
        for (var cy = 0; cy < rows; cy += 1) for (var cx = 0; cx < cols; cx += 1) {
          var k = kind(cx, cy);
          if (k === "w") continue;
          var X = cx * cw, Y = cy * ch;
          sd(cx, cy, 1);
          if (k === "f") {
            x.fillStyle = hdShade(P[0], -.62); x.fillRect(X, Y, cw + .5, ch + .5);
            x.strokeStyle = "rgba(0,0,0,.38)"; x.lineWidth = lw * .8; x.strokeRect(X + lw * .4, Y + lw * .4, cw - lw * .8, ch - lw * .8);
            x.strokeStyle = "rgba(226,212,178,.06)"; x.lineWidth = lw * .65;
            x.beginPath(); x.moveTo(X + cw * .18, Y + ch * .82); x.lineTo(X + cw * .82, Y + ch * .18);
            if ((cx + cy) % 2 === 0) { x.moveTo(X + cw * .22, Y + ch * .22); x.lineTo(X + cw * .52, Y + ch * .52); }
            x.stroke();
            if ((cx * 3 + cy * 5) % 4 === 0) { x.fillStyle = "rgba(218,176,102,.12)"; hdSpark(x, X + cw * .5, Y + ch * .5, cw * .08); }
            continue;
          }
          hdFloorTile(x, M[0], P, X, Y, cw, ch, rnd, cx, cy, lw);
          if (k === "o") {
            var wc0 = (wall(cx - 1, cy) ? 1 : 0) + (wall(cx + 1, cy) ? 1 : 0) + (wall(cx, cy - 1) ? 1 : 0) + (wall(cx, cy + 1) ? 1 : 0);
            var cell0 = cells[cy * cols + cx];
            var isClean = cell0 && cell0.className.indexOf("obj-") < 0 && !cell0.classList.contains("is-goal") && !cell0.classList.contains("is-start");
            if (isClean && wc0 >= 3) {
              hdDeadEndProp(x, M[0], P, X, Y, cw, ch, rnd, lw, (cx * 17 + cy * 31) % 4);
            } else if (isClean && (cx + cy) % 2 === 0 && rnd() < .34) {
              // Yurume patikasi eskitmesi & minik kose tasi
              x.fillStyle = hdShade(P[0], -.06);
              x.beginPath(); x.ellipse(X + cw * (.3 + rnd() * .4), Y + ch * (.32 + rnd() * .38), cw * .08, ch * .05, rnd() * 3, 0, 7); x.fill();
            }
          }
        }
        // ---------- 2) duvar dibi gölgesi (ortam kapanması) ----------
        for (cy = 0; cy < rows; cy += 1) for (cx = 0; cx < cols; cx += 1) {
          if ("oai".indexOf(kind(cx, cy)) < 0) continue;
          X = cx * cw; Y = cy * ch;
          if (wall(cx, cy - 1)) { var g = x.createLinearGradient(0, Y, 0, Y + ch * .55); g.addColorStop(0, "rgba(25,15,35,.42)"); g.addColorStop(.35, "rgba(25,15,35,.16)"); g.addColorStop(1, "rgba(25,15,35,0)"); x.fillStyle = g; x.fillRect(X, Y, cw, ch * .55); }
          if (wall(cx - 1, cy)) { var g2 = x.createLinearGradient(X, 0, X + cw * .32, 0); g2.addColorStop(0, "rgba(25,15,35,.26)"); g2.addColorStop(1, "rgba(25,15,35,0)"); x.fillStyle = g2; x.fillRect(X, Y, cw * .32, ch); }
          if (wall(cx + 1, cy)) { var g3 = x.createLinearGradient(X + cw, 0, X + cw * .8, 0); g3.addColorStop(0, "rgba(25,15,35,.12)"); g3.addColorStop(1, "rgba(25,15,35,0)"); x.fillStyle = g3; x.fillRect(X + cw * .8, Y, cw * .2, ch); }
          if (!wall(cx, cy - 1) && wall(cx - 1, cy - 1)) { var g4 = x.createRadialGradient(X, Y, 0, X, Y, cw * .4); g4.addColorStop(0, "rgba(25,15,35,.3)"); g4.addColorStop(1, "rgba(25,15,35,0)"); x.fillStyle = g4; x.fillRect(X, Y, cw * .4, ch * .4); }
        }
        // ---------- 2b) su ve buz: hücre hücre kare değil, kıyısı olan tek yüzey ----------
        HDA.water = [];
        for (var wy = 0; wy < rows; wy += 1) for (var wx = 0; wx < cols; wx += 1) if (kind(wx, wy) === "a") HDA.water.push({ x: G.x0 + wx * cw, y: G.y0 + wy * ch, w: cw, h: ch });
        ["a", "i"].forEach(function (K) {
          for (var yy = 0; yy < rows; yy += 1) for (var xx = 0; xx < cols; xx += 1) {
            if (kind(xx, yy) !== K) continue;
            var X2 = xx * cw, Y2 = yy * ch, nt = kind(xx, yy - 1) !== K, nb = kind(xx, yy + 1) !== K, nl = kind(xx - 1, yy) !== K, nr = kind(xx + 1, yy) !== K;
            hdLiquid(x, K, X2, Y2, cw, ch, nt, nb, nl, nr, lw, AST, (xx * 7 + yy * 13) % 5);
          }
        });
        // ---------- 3) duvarlar: önce gövdeler, sonra süslemeler (komşuya taşabilir), en son çizgiler ----------
        var WL = [];
        for (cy = 0; cy < rows; cy += 1) for (cx = 0; cx < cols; cx += 1) {
          if (kind(cx, cy) !== "w") continue;
          var n = { t: !wall(cx, cy - 1), b: !wall(cx, cy + 1), l: !wall(cx - 1, cy), r: !wall(cx + 1, cy) };
          WL.push([cx, cy, n]);
        }
        WL.forEach(function (w) { sd(w[0], w[1], 2); hdWallBase(x, M[1], P, w[0] * cw, w[1] * ch, cw, ch, L, w[2], rnd, lw); });
        WL.forEach(function (w) { sd(w[0], w[1], 3); hdWallDeco(x, M[1], P, w[0] * cw, w[1] * ch, cw, ch, L, w[2], rnd, lw); });
        WL.forEach(function (w) { hdWallEdges(x, AST === "pastel" ? [P[0], P[1], P[2], P[3], "#7a5a92"] : P, w[0] * cw, w[1] * ch, cw, ch, L, w[2], AST === "pastel" ? lw * 2 : lw); });
        // ---------- 3b) derinlik: oyun alanından uzak duvarlar hafif kararır (göz bulmacaya odaklanır) ----------
        if (AST !== "pastel") {
        var dist = [], q = [], qi = 0;
        for (cy = 0; cy < rows; cy += 1) for (cx = 0; cx < cols; cx += 1) { var id = cy * cols + cx; dist[id] = kind(cx, cy) === "w" ? 99 : 0; if (!dist[id]) q.push(id); }
        while (qi < q.length) { var cur = q[qi++], ux = cur % cols, uy = (cur - ux) / cols; [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(function (d) { var vx = ux + d[0], vy = uy + d[1]; if (vx < 0 || vy < 0 || vx >= cols || vy >= rows) return; var v = vy * cols + vx; if (dist[v] > dist[cur] + 1) { dist[v] = dist[cur] + 1; q.push(v); } }); }
        // hücre başına 1 piksellik maske, yumuşatılarak büyütülür (kare kenarı görünmez)
        var dm = HDA.depthMask || (HDA.depthMask = document.createElement("canvas")); dm.width = cols + 2; dm.height = rows + 2;
        var dmx = dm.getContext("2d"), img = dmx.createImageData(cols + 2, rows + 2);
        for (cy = -1; cy <= rows; cy += 1) for (cx = -1; cx <= cols; cx += 1) {
          var ix = Math.max(0, Math.min(cols - 1, cx)), iy = Math.max(0, Math.min(rows - 1, cy));
          var dd = dist[iy * cols + ix], al = dd < 2 || dd === 99 ? (dd === 99 ? .3 : 0) : Math.min(.36, (dd - 1) * .12);
          var o4 = ((cy + 1) * (cols + 2) + (cx + 1)) * 4; img.data[o4] = 15; img.data[o4 + 1] = 8; img.data[o4 + 2] = 30; img.data[o4 + 3] = Math.round(al * 255);
        }
        dmx.putImageData(img, 0, 0);
        x.save(); x.imageSmoothingEnabled = true; x.imageSmoothingQuality = "high";
        x.drawImage(dm, -cw, -ch - L * .5, (cols + 2) * cw, (rows + 2) * ch);
        x.restore();
        }
        // ---------- 4) sıcak ışık + kenar kararması (vinyet) ----------
        x.setTransform(dpr, 0, 0, dpr, 0, 0);
        var vg = x.createRadialGradient(W * .5, H * .42, Math.min(W, H) * .25, W * .5, H * .5, Math.max(W, H) * .78);
        vg.addColorStop(0, "rgba(255,240,210,0)"); vg.addColorStop(1, AST === "pastel" ? "rgba(120,90,60,.12)" : "rgba(20,10,40,.28)");
        x.fillStyle = vg; x.fillRect(0, 0, W, H);
        if (AST === "gece") {
          // gece: sahne loş mavi; kahraman ışıkları (PixiJS) ve parlayan nesneler öne çıkar
          var gv = x.createRadialGradient(W * .5, H * .5, Math.min(W, H) * .2, W * .5, H * .5, Math.max(W, H) * .75);
          gv.addColorStop(0, "rgba(10,6,30,0)"); gv.addColorStop(1, "rgba(10,6,30,.45)"); x.fillStyle = gv; x.fillRect(0, 0, W, H);
        }
      }
      // --- su (a) ve buz (i) hücresi: kenarı açık olan yerde yuvarlak köşe ve kıyı çizgisi ---
      function hdLiquid(x, K, X, Y, cw, ch, nt, nb, nl, nr, lw, AST, v) {
        var r = Math.min(cw, ch) * .32, ins = cw * .06;
        var X0 = X + (nl ? ins : 0), Y0 = Y + (nt ? ins : 0), X1 = X + cw - (nr ? ins : 0), Y1 = Y + ch - (nb ? ins : 0);
        hdRRc(x, X0, Y0, X1 - X0, Y1 - Y0, nt && nl ? r : 0, nt && nr ? r : 0, nb && nr ? r : 0, nb && nl ? r : 0);
        var g = x.createLinearGradient(X, Y, X + cw * .4, Y + ch);
        if (K === "a") { g.addColorStop(0, AST === "pastel" ? "#8fd4f5" : "#4fb3e8"); g.addColorStop(1, AST === "pastel" ? "#5fb0e0" : "#2a7fc0"); }
        else { g.addColorStop(0, "#e6f7ff"); g.addColorStop(1, "#a9d9f2"); }
        x.fillStyle = g; x.fill();
        x.save(); x.clip();
        if (K === "a") {
          // kıyıdan içe doğru koyulaşan derinlik + dalga çizgileri
          if (nt) { var d = x.createLinearGradient(0, Y0, 0, Y0 + ch * .35); d.addColorStop(0, "rgba(10,40,90,.35)"); d.addColorStop(1, "rgba(10,40,90,0)"); x.fillStyle = d; x.fillRect(X, Y0, cw, ch * .35); }
          x.strokeStyle = "rgba(255,255,255,.4)"; x.lineWidth = lw * 1.1;
          var wy = Y + ch * (.35 + v * .08), wx = X + cw * (.15 + v * .1);
          x.beginPath(); x.moveTo(wx, wy); x.quadraticCurveTo(wx + cw * .1, wy - ch * .06, wx + cw * .2, wy); x.quadraticCurveTo(wx + cw * .3, wy + ch * .06, wx + cw * .4, wy); x.stroke();
        } else {
          x.strokeStyle = "rgba(255,255,255,.75)"; x.lineWidth = lw * 1.4;
          x.beginPath(); x.moveTo(X + cw * (.1 + v * .1), Y + ch * .3); x.lineTo(X + cw * (.35 + v * .1), Y + ch * .1); x.stroke();
          if (v === 2) { x.strokeStyle = "rgba(90,150,190,.35)"; x.lineWidth = lw * .8; x.beginPath(); x.moveTo(X + cw * .45, Y + ch * .5); x.lineTo(X + cw * .6, Y + ch * .65); x.lineTo(X + cw * .52, Y + ch * .85); x.stroke(); }
        }
        x.restore();
        // kıyı: dışta koyu, içte açık köpük çizgisi
        x.lineWidth = lw * 1.6; x.strokeStyle = K === "a" ? "rgba(40,60,80,.35)" : "rgba(60,110,150,.35)";
        hdRRc(x, X0, Y0, X1 - X0, Y1 - Y0, nt && nl ? r : 0, nt && nr ? r : 0, nb && nr ? r : 0, nb && nl ? r : 0);
        x.save(); x.clip(); x.lineWidth = lw * 2.4; x.strokeStyle = K === "a" ? "rgba(230,248,255,.7)" : "rgba(255,255,255,.85)";
        x.beginPath();
        if (nt) { x.moveTo(X0, Y0); x.lineTo(X1, Y0); }
        if (nb) { x.moveTo(X0, Y1); x.lineTo(X1, Y1); }
        if (nl) { x.moveTo(X0, Y0); x.lineTo(X0, Y1); }
        if (nr) { x.moveTo(X1, Y0); x.lineTo(X1, Y1); }
        x.stroke(); x.restore();
        if (nt && nl) { x.save(); hdRRc(x, X0, Y0, X1 - X0, Y1 - Y0, r, nt && nr ? r : 0, nb && nr ? r : 0, nb && nl ? r : 0); x.clip(); x.lineWidth = lw * 2.4; x.strokeStyle = K === "a" ? "rgba(230,248,255,.7)" : "rgba(255,255,255,.85)"; x.beginPath(); x.arc(X0 + r, Y0 + r, r, Math.PI, Math.PI * 1.5); x.stroke(); x.restore(); }
      }
      // --- zemin karoları ---
      function hdFloorTile(x, mat, P, X, Y, cw, ch, rnd, cx, cy, lw) {
        var flat = mat === "soil" || mat === "paper", base = flat ? P[0] : hdMix(P[0], P[1], rnd()), seam = P[6], j = flat ? 0 : (rnd() - .5) * .06;
        base = hdShade(base, j);
        x.fillStyle = base; x.fillRect(X, Y, cw + .5, ch + .5);
        var i, a;
        if (mat === "pave" || mat === "rock" || mat === "stage") {
          // iki düzensiz taş levha; derz çizgileri
          var split = .35 + rnd() * .3, vert = rnd() < .5;
          x.fillStyle = hdShade(base, (rnd() - .5) * .08);
          if (vert) x.fillRect(X, Y, cw * split, ch); else x.fillRect(X, Y, cw, ch * split);
          x.strokeStyle = seam; x.globalAlpha = mat === "stage" ? .9 : .7; x.lineWidth = lw * 1.1;
          x.beginPath();
          if (vert) { x.moveTo(X + cw * split, Y); x.lineTo(X + cw * split, Y + ch); } else { x.moveTo(X, Y + ch * split); x.lineTo(X + cw, Y + ch * split); }
          x.rect(X + lw * .5, Y + lw * .5, cw - lw, ch - lw); x.stroke(); x.globalAlpha = 1;
          // ışık kenarı
          x.strokeStyle = "rgba(255,255,255,.28)"; x.lineWidth = lw * .8; x.beginPath(); x.moveTo(X + lw * 1.5, Y + ch - lw * 1.5); x.lineTo(X + lw * 1.5, Y + lw * 1.5); x.lineTo(X + cw - lw * 1.5, Y + lw * 1.5); x.stroke();
          for (i = 0; i < 5; i += 1) { x.fillStyle = rnd() < .5 ? "rgba(0,0,0,.07)" : "rgba(255,255,255,.12)"; x.beginPath(); x.arc(X + cw * (.12 + rnd() * .76), Y + ch * (.12 + rnd() * .76), cw * (.015 + rnd() * .025), 0, 7); x.fill(); }
          if (rnd() < .18) { x.strokeStyle = "rgba(40,25,10,.25)"; x.lineWidth = lw * .7; x.beginPath(); a = X + cw * (.2 + rnd() * .3); x.moveTo(a, Y + ch * .25); x.lineTo(a + cw * .12, Y + ch * .42); x.lineTo(a + cw * .08, Y + ch * .6); x.stroke(); }
          if (mat === "stage" && rnd() < .2) { x.fillStyle = "rgba(255,111,160,.22)"; x.beginPath(); x.arc(X + cw / 2, Y + ch / 2, cw * .32, 0, 7); x.fill(); }
        } else if (mat === "paper") {
          // defter kâğıdı: açık zemin, ince noktalı ızgara
          x.fillStyle = "rgba(120,140,200,.18)";
          x.beginPath(); x.arc(X, Y, Math.max(.8, cw * .03), 0, 7); x.fill();
          if (rnd() < .12) { x.strokeStyle = "rgba(255,150,190,.35)"; x.lineWidth = lw; x.beginPath(); x.arc(X + cw * (.3 + rnd() * .4), Y + ch * (.3 + rnd() * .4), cw * .06, 0, 7); x.stroke(); }
        } else if (mat === "soil") {
          // toprak patika: yumuşak lekeler, çakıl, ara ara çimen tutamı
          for (i = 0; i < 4; i += 1) { x.fillStyle = hdShade(base, (rnd() - .5) * .12); x.globalAlpha = .55; x.beginPath(); x.ellipse(X + cw * rnd(), Y + ch * rnd(), cw * (.15 + rnd() * .2), ch * (.1 + rnd() * .12), rnd() * 3, 0, 7); x.fill(); }
          x.globalAlpha = 1;
          for (i = 0; i < 4; i += 1) { var px = X + cw * (.1 + rnd() * .8), py = Y + ch * (.1 + rnd() * .8), pr = cw * (.025 + rnd() * .03); x.fillStyle = hdShade(seam, -.15); x.beginPath(); x.ellipse(px, py + pr * .3, pr, pr * .7, 0, 0, 7); x.fill(); x.fillStyle = hdShade(seam, .35); x.beginPath(); x.ellipse(px, py, pr * .9, pr * .6, 0, 0, 7); x.fill(); }
          if (rnd() < .3) { x.strokeStyle = hdShade(P[3], .1); x.lineWidth = lw; var gx = X + cw * (.2 + rnd() * .6), gy = Y + ch * (.3 + rnd() * .5); x.beginPath(); for (i = -2; i <= 2; i += 1) { x.moveTo(gx + i * cw * .025, gy); x.quadraticCurveTo(gx + i * cw * .04, gy - ch * .07, gx + i * cw * .06, gy - ch * .11); } x.stroke(); }
        } else if (mat === "plank") {
          var pl = 3, ph = ch / pl;
          for (i = 0; i < pl; i += 1) {
            x.fillStyle = hdShade(base, (rnd() - .5) * .14); x.fillRect(X, Y + i * ph, cw, ph);
            x.strokeStyle = "rgba(70,40,15,.18)"; x.lineWidth = lw * .6; x.beginPath(); x.moveTo(X, Y + i * ph + ph * (.35 + rnd() * .3)); x.bezierCurveTo(X + cw * .3, Y + i * ph + ph * rnd(), X + cw * .7, Y + i * ph + ph * rnd(), X + cw, Y + i * ph + ph * (.35 + rnd() * .3)); x.stroke();
            x.strokeStyle = seam; x.lineWidth = lw; x.beginPath(); x.moveTo(X, Y + i * ph + lw / 2); x.lineTo(X + cw, Y + i * ph + lw / 2); x.stroke();
            var jx = X + cw * ((cx * 3 + cy * 5 + i * 7) % 4) / 4; x.beginPath(); x.moveTo(jx, Y + i * ph); x.lineTo(jx, Y + (i + 1) * ph); x.stroke();
            x.fillStyle = "rgba(60,35,15,.45)"; x.fillRect(jx + cw * .05, Y + i * ph + ph * .42, lw * 1.2, lw * 1.2);
          }
        } else if (mat === "ice") {
          var gi = x.createLinearGradient(X, Y, X + cw, Y + ch); gi.addColorStop(0, hdShade(base, .25)); gi.addColorStop(1, hdShade(base, -.05)); x.fillStyle = gi; x.fillRect(X, Y, cw + .5, ch + .5);
          x.strokeStyle = "rgba(255,255,255,.7)"; x.lineWidth = lw * 1.4; x.beginPath(); a = rnd() * .5; x.moveTo(X + cw * (.1 + a), Y + ch * .2); x.lineTo(X + cw * (.35 + a), Y + ch * .05); x.moveTo(X + cw * (.05 + a), Y + ch * .38); x.lineTo(X + cw * (.22 + a), Y + ch * .27); x.stroke();
          if (rnd() < .3) { x.strokeStyle = "rgba(80,140,180,.35)"; x.lineWidth = lw * .7; x.beginPath(); a = X + cw * (.3 + rnd() * .4); x.moveTo(a, Y + ch * .4); x.lineTo(a + cw * .1, Y + ch * .6); x.lineTo(a - cw * .05, Y + ch * .8); x.moveTo(a + cw * .1, Y + ch * .6); x.lineTo(a + cw * .25, Y + ch * .66); x.stroke(); }
          x.strokeStyle = seam; x.globalAlpha = .5; x.lineWidth = lw * .8; x.strokeRect(X + lw * .4, Y + lw * .4, cw - lw * .8, ch - lw * .8); x.globalAlpha = 1;
        } else if (mat === "metal") {
          var gm = x.createLinearGradient(X, Y, X, Y + ch); gm.addColorStop(0, hdShade(base, .12)); gm.addColorStop(1, hdShade(base, -.08)); x.fillStyle = gm; x.fillRect(X, Y, cw + .5, ch + .5);
          x.strokeStyle = "rgba(255,255,255,.18)"; x.lineWidth = lw * .9;
          for (i = 0; i < 3; i += 1) for (var jj = 0; jj < 3; jj += 1) { var mx = X + cw * (.2 + i * .3), my = Y + ch * (.2 + jj * .3); x.beginPath(); x.moveTo(mx - cw * .05, my + ch * .03); x.lineTo(mx + cw * .05, my - ch * .03); x.stroke(); }
          x.strokeStyle = hdShade(seam, -.1); x.globalAlpha = .6; x.lineWidth = lw; x.strokeRect(X + lw * .5, Y + lw * .5, cw - lw, ch - lw); x.globalAlpha = 1;
          x.fillStyle = hdShade(seam, -.25); [[.12, .12], [.88, .12], [.12, .88], [.88, .88]].forEach(function (q) { x.beginPath(); x.arc(X + cw * q[0], Y + ch * q[1], cw * .032, 0, 7); x.fill(); x.fillStyle = "rgba(255,255,255,.55)"; x.beginPath(); x.arc(X + cw * q[0] - cw * .01, Y + ch * q[1] - ch * .01, cw * .012, 0, 7); x.fill(); x.fillStyle = hdShade(seam, -.25); });
        } else if (mat === "crystal") {
          var dark = (cx + cy) % 2 === 0;
          x.fillStyle = dark ? hdShade(base, -.06) : hdShade(base, .05); x.fillRect(X, Y, cw + .5, ch + .5);
          x.fillStyle = "rgba(255,255,255,.18)"; x.beginPath(); x.moveTo(X, Y); x.lineTo(X + cw, Y); x.lineTo(X + cw * .5, Y + ch * .5); x.closePath(); x.fill();
          x.fillStyle = "rgba(0,0,30,.08)"; x.beginPath(); x.moveTo(X, Y + ch); x.lineTo(X + cw, Y + ch); x.lineTo(X + cw * .5, Y + ch * .5); x.closePath(); x.fill();
          x.strokeStyle = seam; x.globalAlpha = .6; x.lineWidth = lw; x.strokeRect(X + lw / 2, Y + lw / 2, cw - lw, ch - lw); x.globalAlpha = 1;
          if (rnd() < .2) { x.fillStyle = P[5]; x.globalAlpha = .8; hdSpark(x, X + cw * (.2 + rnd() * .6), Y + ch * (.2 + rnd() * .6), cw * .06); x.globalAlpha = 1; }
        } else if (mat === "marble") {
          x.strokeStyle = hdShade(seam, -.05); x.globalAlpha = .55; x.lineWidth = lw * .8;
          x.beginPath(); a = rnd(); x.moveTo(X, Y + ch * a); x.bezierCurveTo(X + cw * .3, Y + ch * (a + .2), X + cw * .6, Y + ch * (a - .25), X + cw, Y + ch * (a + .1)); x.stroke();
          x.globalAlpha = .25; x.beginPath(); x.moveTo(X + cw * rnd(), Y); x.quadraticCurveTo(X + cw * rnd(), Y + ch * .5, X + cw * rnd(), Y + ch); x.stroke(); x.globalAlpha = 1;
          x.strokeStyle = seam; x.lineWidth = lw; x.strokeRect(X + lw / 2, Y + lw / 2, cw - lw, ch - lw);
          x.strokeStyle = "rgba(255,255,255,.6)"; x.lineWidth = lw * .8; x.beginPath(); x.moveTo(X + lw * 1.5, Y + ch * .5); x.lineTo(X + lw * 1.5, Y + lw * 1.5); x.lineTo(X + cw * .5, Y + lw * 1.5); x.stroke();
        }
      }
      function hdSpark(x, cx, cy, r) { x.beginPath(); x.moveTo(cx, cy - r); x.quadraticCurveTo(cx, cy, cx + r, cy); x.quadraticCurveTo(cx, cy, cx, cy + r); x.quadraticCurveTo(cx, cy, cx - r, cy); x.quadraticCurveTo(cx, cy, cx, cy - r); x.fill(); }
      // --- duvar bloğu: üst yüz (L kadar yukarıda) + ön yüz ---
      function hdWallR(cw, ch) { return Math.min(cw, ch) * .18; }
      function hdWallBase(x, mat, P, X, Y, cw, ch, L, n, rnd, lw) {
        var r = hdWallR(cw, ch), topY = Y - L;
        if (n.b) {
          var gf = x.createLinearGradient(0, Y + ch - L, 0, Y + ch);
          gf.addColorStop(0, P[4]); gf.addColorStop(1, hdShade(P[4], -.25));
          x.fillStyle = gf;
          hdRRc(x, X, Y + ch - L - r, cw, L + r, 0, 0, n.r ? r * .7 : 0, n.l ? r * .7 : 0); x.fill();
          hdWallFront(x, mat, P, X, Y + ch - L, cw, L, rnd, lw);
          var gs = x.createLinearGradient(0, Y + ch, 0, Y + ch + ch * .3); gs.addColorStop(0, "rgba(20,10,30,.38)"); gs.addColorStop(1, "rgba(20,10,30,0)");
          x.fillStyle = gs; x.fillRect(X + (n.l ? r * .4 : 0), Y + ch, cw - (n.l ? r * .4 : 0) - (n.r ? r * .4 : 0), ch * .3);
        }
        hdRRc(x, X, topY, cw, ch, n.t && n.l ? r : 0, n.t && n.r ? r : 0, n.b && n.r ? r : 0, n.b && n.l ? r : 0);
        var gt = x.createLinearGradient(0, topY, 0, topY + ch); gt.addColorStop(0, hdShade(P[2], .05)); gt.addColorStop(1, P[3]);
        x.fillStyle = gt; x.fill();
      }
      function hdWallDeco(x, mat, P, X, Y, cw, ch, L, n, rnd, lw) {
        var r = hdWallR(cw, ch), topY = Y - L, ov = cw * .22;
        var x0 = X - (n.l ? 0 : ov), x1 = X + cw + (n.r ? 0 : ov), y0 = topY - (n.t ? 0 : ov), y1 = topY + ch + (n.b ? 0 : ov);
        x.save();
        hdRRc(x, x0, y0, x1 - x0, y1 - y0, n.t && n.l ? r : 0, n.t && n.r ? r : 0, n.b && n.r ? r : 0, n.b && n.l ? r : 0);
        x.clip();
        hdWallTop(x, mat, P, X, topY, cw, ch, rnd, lw, n);
        // El çizimi yüzey patinası: yosun, pas/perçin, çatlak veya kristal ışıltı
        var patR = rnd();
        if (patR < .26) {
          if (mat === "hedge" || mat === "wood") {
            x.fillStyle = "rgba(110,168,84,.36)";
            for (var mi = 0; mi < 3; mi += 1) { x.beginPath(); x.arc(X + cw * (.18 + mi * .14), topY + ch * (.22 + (mi % 2) * .12), cw * .075, 0, 7); x.fill(); }
          } else if (mat === "steel" || mat === "amp") {
            x.fillStyle = "rgba(176,104,48,.32)"; x.fillRect(X + cw * .14, topY + ch * .14, cw * .22, ch * .14);
            x.fillStyle = "#e6b862"; x.beginPath(); x.arc(X + cw * .2, topY + ch * .21, lw * 1.1, 0, 7); x.fill();
          } else if (mat === "gem") {
            x.strokeStyle = "rgba(255,255,255,.45)"; x.lineWidth = lw;
            x.beginPath(); x.moveTo(X + cw * .25, topY + ch * .28); x.lineTo(X + cw * .42, topY + ch * .16); x.lineTo(X + cw * .48, topY + ch * .34); x.stroke();
          } else {
            x.strokeStyle = "rgba(28,16,8,.28)"; x.lineWidth = lw * .85;
            x.beginPath(); x.moveTo(X + cw * .2, topY + ch * .25); x.lineTo(X + cw * .36, topY + ch * .42); x.lineTo(X + cw * .3, topY + ch * .58); x.stroke();
          }
        }
        x.restore();
      }
      function hdWallEdges(x, P, X, Y, cw, ch, L, n, lw) {
        var r = hdWallR(cw, ch), topY = Y - L, O = hdShade(P[4], -.4), front = n.b;
        x.lineWidth = lw * 1.3; x.strokeStyle = O; x.beginPath();
        if (n.t) { x.moveTo(X + (n.l ? r : 0), topY + lw * .6); x.lineTo(X + cw - (n.r ? r : 0), topY + lw * .6); }
        if (n.l) { x.moveTo(X + lw * .6, topY + (n.t ? r : 0)); x.lineTo(X + lw * .6, Y + ch - (front ? 0 : L) - (n.b ? r * .3 : 0)); }
        if (n.r) { x.moveTo(X + cw - lw * .6, topY + (n.t ? r : 0)); x.lineTo(X + cw - lw * .6, Y + ch - (front ? 0 : L) - (n.b ? r * .3 : 0)); }
        if (n.t && n.l) { x.moveTo(X + lw * .6, topY + r); x.quadraticCurveTo(X + lw * .6, topY + lw * .6, X + r, topY + lw * .6); }
        if (n.t && n.r) { x.moveTo(X + cw - r, topY + lw * .6); x.quadraticCurveTo(X + cw - lw * .6, topY + lw * .6, X + cw - lw * .6, topY + r); }
        if (front) { x.moveTo(X + (n.l ? r * .5 : 0), Y + ch - lw * .6); x.lineTo(X + cw - (n.r ? r * .5 : 0), Y + ch - lw * .6); }
        x.stroke();
        if (n.t) { x.strokeStyle = "rgba(255,255,255,.5)"; x.lineWidth = lw * 1.1; x.beginPath(); x.moveTo(X + (n.l ? r : lw * 2), topY + lw * 2.2); x.lineTo(X + cw - (n.r ? r : lw * 2), topY + lw * 2.2); x.stroke(); }
        if (front) { x.strokeStyle = "rgba(0,0,0,.3)"; x.lineWidth = lw; x.beginPath(); x.moveTo(X + (n.l ? r * .4 : 0), Y + ch - L); x.lineTo(X + cw - (n.r ? r * .4 : 0), Y + ch - L); x.stroke(); x.strokeStyle = "rgba(255,255,255,.18)"; x.beginPath(); x.moveTo(X + (n.l ? r * .4 : 0), Y + ch - L + lw); x.lineTo(X + cw - (n.r ? r * .4 : 0), Y + ch - L + lw); x.stroke(); }
      }
      function hdRRc(x, X, Y, w, h, tl, tr, br, bl) {
        x.beginPath(); x.moveTo(X + tl, Y); x.lineTo(X + w - tr, Y); if (tr) x.quadraticCurveTo(X + w, Y, X + w, Y + tr);
        x.lineTo(X + w, Y + h - br); if (br) x.quadraticCurveTo(X + w, Y + h, X + w - br, Y + h);
        x.lineTo(X + bl, Y + h); if (bl) x.quadraticCurveTo(X, Y + h, X, Y + h - bl);
        x.lineTo(X, Y + tl); if (tl) x.quadraticCurveTo(X, Y, X + tl, Y); x.closePath();
      }
      function hdWallTop(x, mat, P, X, Y, cw, ch, rnd, lw, n) {
        var i, a;
        if (mat === "plain") {
          // pastel: sade üst yüz, ince çapraz tarama
          x.strokeStyle = "rgba(255,255,255,.35)"; x.lineWidth = lw * 1.2;
          x.beginPath(); for (i = -1; i < 3; i += 1) { x.moveTo(X + cw * i * .5, Y + ch); x.lineTo(X + cw * (i * .5 + .5), Y); } x.stroke();
          return;
        }
        if (mat === "hedge") {
          // yaprak kümeleri: koyu alt katman + açık üst yapraklar + çiçek
          for (i = 0; i < 9; i += 1) { x.fillStyle = hdShade(P[3], -.12 - rnd() * .1); x.beginPath(); x.arc(X + cw * (-.05 + rnd() * 1.1), Y + ch * (-.05 + rnd() * 1.1), cw * (.12 + rnd() * .08), 0, 7); x.fill(); }
          for (i = 0; i < 10; i += 1) { var lx = X + cw * (-.04 + rnd() * 1.08), ly = Y + ch * (-.04 + rnd() * 1.04), lr = cw * (.08 + rnd() * .07); x.fillStyle = hdShade(P[2], rnd() * .15); x.beginPath(); x.arc(lx, ly, lr, 0, 7); x.fill(); x.fillStyle = "rgba(255,255,255,.22)"; x.beginPath(); x.arc(lx - lr * .3, ly - lr * .35, lr * .45, 0, 7); x.fill(); }
          if (rnd() < .35) { a = [X + cw * (.25 + rnd() * .5), Y + ch * (.25 + rnd() * .5)]; x.fillStyle = P[5]; for (i = 0; i < 5; i += 1) { x.beginPath(); x.arc(a[0] + Math.cos(i * 1.256) * cw * .045, a[1] + Math.sin(i * 1.256) * cw * .045, cw * .04, 0, 7); x.fill(); } x.fillStyle = "#ffe58a"; x.beginPath(); x.arc(a[0], a[1], cw * .03, 0, 7); x.fill(); }
        } else if (mat === "brick" || mat === "rock") {
          var rowsN = 2, bh = ch / rowsN;
          for (i = 0; i < rowsN; i += 1) {
            var off = (i % 2) * cw * .5;
            for (var b = -1; b < 2; b += 1) {
              var bx = X + off + b * cw * .5 + lw * .7, by = Y + i * bh + lw * .7, bw = cw * .5 - lw * 1.4, bhh = bh - lw * 1.4;
              x.fillStyle = hdShade(hdMix(P[2], P[3], rnd()), (rnd() - .5) * .1);
              hdRR(x, bx, by, bw, bhh, Math.min(bw, bhh) * (mat === "rock" ? .45 : .18)); x.fill();
              x.fillStyle = "rgba(255,255,255,.2)"; x.fillRect(bx + bw * .12, by + bhh * .12, bw * .5, Math.max(1, bhh * .12));
            }
          }
          if (mat === "rock") for (i = 0; i < 3; i += 1) { x.fillStyle = "rgba(0,0,0,.15)"; x.beginPath(); x.arc(X + cw * rnd(), Y + ch * rnd(), cw * .03, 0, 7); x.fill(); }
        } else if (mat === "snow") {
          for (i = 0; i < 7; i += 1) { x.fillStyle = i < 3 ? "#e1eef8" : "#ffffff"; x.beginPath(); x.arc(X + cw * (-.05 + rnd() * 1.1), Y + ch * (-.05 + rnd() * 1.1), cw * (.15 + rnd() * .1), 0, 7); x.fill(); }
          x.fillStyle = "rgba(140,190,225,.35)"; for (i = 0; i < 4; i += 1) { x.beginPath(); x.arc(X + cw * rnd(), Y + ch * (.6 + rnd() * .4), cw * .05, 0, 7); x.fill(); }
          if (rnd() < .3) { x.fillStyle = "#fff"; hdSpark(x, X + cw * (.2 + rnd() * .6), Y + ch * (.2 + rnd() * .5), cw * .07); }
        } else if (mat === "gem") {
          a = [X + cw * (.3 + rnd() * .4), Y + ch * (.3 + rnd() * .4)];
          var cs = [[X, Y], [X + cw, Y], [X + cw, Y + ch], [X, Y + ch]];
          cs.forEach(function (c, k) { var c2 = cs[(k + 1) % 4]; x.fillStyle = hdShade(P[2], [.22, -.02, -.22, .08][k]); x.beginPath(); x.moveTo(a[0], a[1]); x.lineTo(c[0], c[1]); x.lineTo(c2[0], c2[1]); x.closePath(); x.fill(); });
          x.strokeStyle = "rgba(255,255,255,.35)"; x.lineWidth = lw * .7; x.beginPath(); cs.forEach(function (c) { x.moveTo(a[0], a[1]); x.lineTo(c[0], c[1]); }); x.stroke();
          if (rnd() < .4) { x.fillStyle = P[5]; hdSpark(x, a[0], a[1], cw * .08); }
        } else if (mat === "wood") {
          for (i = 0; i < 3; i += 1) { x.fillStyle = hdShade(P[2], (rnd() - .5) * .14 - i * .03); x.fillRect(X + i * cw / 3, Y, cw / 3, ch); x.strokeStyle = "rgba(60,30,10,.45)"; x.lineWidth = lw; x.beginPath(); x.moveTo(X + i * cw / 3, Y); x.lineTo(X + i * cw / 3, Y + ch); x.stroke(); x.strokeStyle = "rgba(60,30,10,.18)"; x.lineWidth = lw * .6; x.beginPath(); x.moveTo(X + i * cw / 3 + cw * .16, Y + ch * .1); x.bezierCurveTo(X + i * cw / 3 + cw * .1, Y + ch * .4, X + i * cw / 3 + cw * .2, Y + ch * .6, X + i * cw / 3 + cw * .14, Y + ch * .95); x.stroke(); }
          x.fillStyle = "rgba(50,25,5,.55)"; [[.17, .12], [.5, .12], [.83, .12], [.17, .88], [.5, .88], [.83, .88]].forEach(function (q) { x.beginPath(); x.arc(X + cw * q[0], Y + ch * q[1], cw * .022, 0, 7); x.fill(); });
        } else if (mat === "steel" || mat === "amp") {
          x.fillStyle = "rgba(255,255,255,.12)"; x.fillRect(X + cw * .08, Y + ch * .08, cw * .84, ch * .84);
          x.strokeStyle = "rgba(0,0,0,.25)"; x.lineWidth = lw; x.strokeRect(X + cw * .08, Y + ch * .08, cw * .84, ch * .84);
          if (mat === "amp") {
            x.fillStyle = "#1b1530"; x.beginPath(); x.arc(X + cw * .5, Y + ch * .5, cw * .28, 0, 7); x.fill();
            x.strokeStyle = P[5]; x.globalAlpha = .7; x.lineWidth = lw * 1.2; x.beginPath(); x.arc(X + cw * .5, Y + ch * .5, cw * .2, 0, 7); x.stroke(); x.globalAlpha = 1;
            x.fillStyle = "#3a305e"; x.beginPath(); x.arc(X + cw * .5, Y + ch * .5, cw * .08, 0, 7); x.fill();
          } else {
            x.fillStyle = hdShade(P[4], -.1); [[.16, .16], [.84, .16], [.16, .84], [.84, .84]].forEach(function (q) { x.beginPath(); x.arc(X + cw * q[0], Y + ch * q[1], cw * .035, 0, 7); x.fill(); });
            if (rnd() < .25) { x.fillStyle = P[5]; x.globalAlpha = .8; x.fillRect(X + cw * .3, Y + ch * .45, cw * .4, ch * .1); x.globalAlpha = 1; }
          }
        } else if (mat === "cake") {
          x.fillStyle = "rgba(255,255,255,.75)"; x.beginPath(); x.moveTo(X, Y + ch * .35);
          for (i = 0; i <= 4; i += 1) x.quadraticCurveTo(X + cw * (i * .25 - .125), Y + ch * (.55 + rnd() * .15), X + cw * i * .25, Y + ch * .35);
          x.lineTo(X + cw, Y); x.lineTo(X, Y); x.closePath(); x.fill();
          var spr = ["#ff5f9e", "#7ad3ff", "#ffd36a", "#9dff8a", "#c77dff"];
          for (i = 0; i < 6; i += 1) { x.save(); x.translate(X + cw * (.12 + rnd() * .76), Y + ch * (.1 + rnd() * .8)); x.rotate(rnd() * 3); x.fillStyle = spr[i % spr.length]; x.fillRect(-cw * .035, -cw * .01, cw * .07, cw * .02); x.restore(); }
        }
      }
      function hdWallFront(x, mat, P, X, Y, cw, h, rnd, lw) {
        var i;
        x.save(); x.beginPath(); x.rect(X, Y, cw, h); x.clip();
        if (mat === "brick" || mat === "rock") {
          x.strokeStyle = "rgba(0,0,0,.28)"; x.lineWidth = lw * .9; x.beginPath(); x.moveTo(X, Y + h * .5); x.lineTo(X + cw, Y + h * .5);
          for (i = 0; i < 3; i += 1) { x.moveTo(X + cw * (i * .5 + .25), Y); x.lineTo(X + cw * (i * .5 + .25), Y + h * .5); x.moveTo(X + cw * i * .5, Y + h * .5); x.lineTo(X + cw * i * .5, Y + h); }
          x.stroke();
        } else if (mat === "hedge") {
          for (i = 0; i < 6; i += 1) { x.fillStyle = "rgba(0,30,0,.18)"; x.beginPath(); x.arc(X + cw * (i / 5), Y + h * (.3 + rnd() * .5), cw * .1, 0, 7); x.fill(); }
        } else if (mat === "wood") {
          x.strokeStyle = "rgba(40,20,5,.4)"; x.lineWidth = lw; x.beginPath(); for (i = 1; i < 3; i += 1) { x.moveTo(X + cw * i / 3, Y); x.lineTo(X + cw * i / 3, Y + h); } x.stroke();
        } else if (mat === "steel") {
          for (i = -2; i < 8; i += 1) { x.fillStyle = i % 2 ? "rgba(255,200,60,.75)" : "rgba(30,30,40,.75)"; x.beginPath(); x.moveTo(X + i * cw * .16, Y + h); x.lineTo(X + (i + 1) * cw * .16, Y + h); x.lineTo(X + (i + 2) * cw * .16, Y); x.lineTo(X + (i + 1) * cw * .16, Y); x.closePath(); x.fill(); }
        } else if (mat === "snow" || mat === "gem") {
          x.fillStyle = "rgba(255,255,255,.25)"; for (i = 0; i < 3; i += 1) { var sx = X + cw * (.15 + i * .3); x.beginPath(); x.moveTo(sx, Y); x.lineTo(sx + cw * .08, Y); x.lineTo(sx + cw * .04, Y + h * .8); x.closePath(); x.fill(); }
        } else if (mat === "cake") {
          x.fillStyle = "rgba(255,255,255,.55)"; x.fillRect(X, Y + h * .45, cw, h * .14);
          x.fillStyle = "rgba(255,95,158,.5)"; for (i = 0; i < 4; i += 1) { x.beginPath(); x.arc(X + cw * (i * .25 + .125), Y + h * .52, cw * .03, 0, 7); x.fill(); }
        } else if (mat === "amp") {
          x.fillStyle = "rgba(0,0,0,.35)"; for (i = 0; i < 6; i += 1) for (var j = 0; j < 2; j += 1) { x.beginPath(); x.arc(X + cw * (.1 + i * .16), Y + h * (.3 + j * .4), cw * .025, 0, 7); x.fill(); }
        }
        x.restore();
      }
      // ===================== DIŞ SAHNE DİORAMASI (Lumino City × Machinarium × Samorost × Creaks × The Room) =====================
      function hdDeadEndProp(x, mat, P, X, Y, cw, ch, rnd, lw, idx) {
        x.save();
        var cx = X + cw * .5, cy = Y + ch * .52;
        if (mat === "soil" || mat === "sand") {
          // Mini orman mantari veya fosil kabugu
          x.fillStyle = mat === "soil" ? "rgba(62,92,48,.52)" : "rgba(180,140,86,.35)";
          x.beginPath(); x.ellipse(cx - cw * .14, cy + ch * .14, cw * .16, ch * .09, .2, 0, 7); x.fill();
          x.fillStyle = mat === "soil" ? "#e68e5c" : "#dec492";
          x.beginPath(); x.arc(cx - cw * .1, cy + ch * .06, cw * .075, Math.PI, 0); x.fill();
          x.fillStyle = "#fff1c6"; x.beginPath(); x.arc(cx - cw * .12, cy + ch * .04, cw * .018, 0, 7); x.fill();
        } else if (mat === "metal" || mat === "plank") {
          // Kapak plakasi & pirinc bobin
          x.fillStyle = "rgba(42,30,18,.38)"; x.strokeStyle = "rgba(218,178,112,.38)"; x.lineWidth = lw * .8;
          x.fillRect(cx - cw * .22, cy - ch * .18, cw * .44, ch * .36);
          x.strokeRect(cx - cw * .22, cy - ch * .18, cw * .44, ch * .36);
          x.fillStyle = "#d49b3e"; x.beginPath(); x.arc(cx - cw * .15, cy - ch * .11, lw * 1.1, 0, 7); x.arc(cx + cw * .15, cy + ch * .11, lw * 1.1, 0, 7); x.fill();
        } else if (mat === "crystal" || mat === "ice") {
          // Kirik prizma demeti
          x.fillStyle = "rgba(145,225,255,.45)"; x.strokeStyle = "rgba(255,255,255,.45)"; x.lineWidth = lw * .7;
          x.beginPath(); x.moveTo(cx - cw * .1, cy + ch * .14); x.lineTo(cx, cy - ch * .14); x.lineTo(cx + cw * .12, cy + ch * .14); x.closePath(); x.fill(); x.stroke();
        } else {
          // Yitik kagit rulosu / fener kirintisi / tas oymasi
          if (idx % 2 === 0) {
            x.fillStyle = "#ead49c"; x.strokeStyle = "rgba(48,30,14,.55)"; x.lineWidth = lw * .7;
            x.save(); x.translate(cx, cy); x.rotate(-.3);
            x.fillRect(-cw * .16, -ch * .07, cw * .32, ch * .14); x.strokeRect(-cw * .16, -ch * .07, cw * .32, ch * .14);
            x.restore();
          } else {
            x.strokeStyle = "rgba(230,185,92,.36)"; x.lineWidth = lw * .85;
            x.beginPath(); x.arc(cx, cy, cw * .15, 0, 7); x.moveTo(cx - cw * .1, cy); x.lineTo(cx + cw * .1, cy); x.stroke();
          }
        }
        x.restore();
      }
      function hdStageFam(theme) {
        if (theme === "sehir") return "sehir";
        if (theme === "rock") return "rock";
        if (theme === "ice" || theme === "glacier") return "ice";
        if (theme === "portal" || theme === "factory" || theme === "mirror") return "portal";
        if (theme === "garden" || theme === "forest" || theme === "wind") return "botanic";
        if (theme === "workshop" || theme === "clock" || theme === "mine" || theme === "station") return "clockwork";
        if (theme === "crystal" || theme === "chaos") return "crystal";
        return "temple";
      }
      function hdStageGear(x, cx, cy, r, teeth, rot, fill, stroke, lw) {
        x.save(); x.translate(cx, cy); x.rotate(rot);
        x.fillStyle = fill; x.strokeStyle = stroke; x.lineWidth = lw;
        x.beginPath();
        for (var i = 0; i < teeth * 2; i += 1) {
          var a0 = i * Math.PI / teeth, a1 = (i + .62) * Math.PI / teeth, rr = i % 2 ? r * .82 : r;
          if (i) x.lineTo(Math.cos(a0) * rr, Math.sin(a0) * rr); else x.moveTo(Math.cos(a0) * rr, Math.sin(a0) * rr);
          x.lineTo(Math.cos(a1) * rr, Math.sin(a1) * rr);
        }
        x.closePath(); x.fill(); x.stroke();
        x.beginPath(); x.arc(0, 0, r * .46, 0, 7); x.stroke();
        x.fillStyle = stroke; x.beginPath(); x.arc(0, 0, r * .16, 0, 7); x.fill();
        x.restore();
      }
      function hdStageDrawProp(x, pr, pulse, t) {
        var cx = pr.x, cy = pr.y, r = pr.r, wob = pulse > 0 ? Math.sin(t * 28) * pulse * .16 : 0;
        x.save(); x.translate(cx, cy); x.rotate(wob);
        if (pulse > 0) {
          x.strokeStyle = "rgba(255,222,135," + (pulse * .7) + ")"; x.lineWidth = 2;
          x.beginPath(); x.arc(0, 0, r * (1.1 + (1 - pulse) * .9), 0, 7); x.stroke();
        }
        if (pr.kind === "gear") {
          var rot = t * .25 + (pr.spin || 0) + pulse * 1.4;
          hdStageGear(x, 0, 0, r * .92, 9, rot, "#6e4d28", "#201308", 1.5);
          x.fillStyle = "#e6b95c"; x.beginPath(); x.arc(0, 0, r * .18, 0, 7); x.fill();
        } else if (pr.kind === "crystal") {
          var glC = x.createRadialGradient(0, 0, 2, 0, 0, r * 1.9);
          glC.addColorStop(0, "rgba(130,225,255," + (.24 + pulse * .4) + ")"); glC.addColorStop(1, "rgba(0,0,0,0)");
          x.fillStyle = glC; x.beginPath(); x.arc(0, 0, r * 1.9, 0, 7); x.fill();
          x.fillStyle = "#8ce4ff"; x.strokeStyle = "#182436"; x.lineWidth = 1.4;
          x.beginPath(); x.moveTo(0, -r * .95); x.lineTo(r * .56, 0); x.lineTo(0, r * .95); x.lineTo(-r * .56, 0); x.closePath(); x.fill(); x.stroke();
          x.fillStyle = "rgba(255,255,255,.55)"; x.beginPath(); x.moveTo(0, -r * .85); x.lineTo(r * .2, -r * .1); x.lineTo(0, r * .1); x.closePath(); x.fill();
        } else if (pr.kind === "flora") {
          var glF = x.createRadialGradient(0, -r * .2, 2, 0, 0, r * 1.9);
          glF.addColorStop(0, "rgba(255,205,115," + (.24 + pulse * .38) + ")"); glF.addColorStop(1, "rgba(0,0,0,0)");
          x.fillStyle = glF; x.beginPath(); x.arc(0, 0, r * 1.9, 0, 7); x.fill();
          x.strokeStyle = "#2b4d34"; x.lineWidth = 3; x.beginPath(); x.moveTo(0, r * .9); x.quadraticCurveTo(-r * .2, r * .2, 0, -r * .1); x.stroke();
          x.fillStyle = "#e68e5c"; x.strokeStyle = "#22140c"; x.lineWidth = 1.4;
          x.beginPath(); x.ellipse(0, -r * .22, r * .72, r * .46, 0, Math.PI, 0); x.closePath(); x.fill(); x.stroke();
          x.fillStyle = "#fff1c6"; [[-.28, -.35, .11], [.14, -.42, .09], [.35, -.28, .08]].forEach(function (d) { x.beginPath(); x.arc(d[0] * r, d[1] * r, d[2] * r, 0, 7); x.fill(); });
        } else {
          var glL = x.createRadialGradient(0, 4, 2, 0, 4, r * 2.1);
          glL.addColorStop(0, "rgba(255,212,118," + (.28 + Math.sin(t * 2.8) * .06 + pulse * .4) + ")"); glL.addColorStop(1, "rgba(0,0,0,0)");
          x.fillStyle = glL; x.beginPath(); x.arc(0, 4, r * 2.1, 0, 7); x.fill();
          x.strokeStyle = "#6c4b2a"; x.lineWidth = 1.8; x.beginPath(); x.moveTo(0, -r * 1.2); x.lineTo(0, -r * .45); x.stroke();
          x.fillStyle = "#ffd66e"; x.strokeStyle = "#24160a"; x.lineWidth = 1.5;
          x.beginPath(); x.rect(-r * .42, -r * .45, r * .84, r * .95); x.fill(); x.stroke();
          x.fillStyle = "#52381f"; x.fillRect(-r * .52, -r * .54, r * 1.04, r * .16); x.fillRect(-r * .48, r * .44, r * .96, r * .14);
        }
        x.restore();
      }
      function hdStageBind(wrap) {
        if (HDA.boundWrap === wrap) return;
        HDA.boundWrap = wrap;
        wrap.addEventListener("pointerdown", function (e) {
          if (!hdOn() || !HDA.props || !HDA.props.length) return;
          if (e.target && e.target.closest && e.target.closest("button, #mazeFrame, #actionDial, .maze-dpad, #edgeCoach")) return;
          var wr = wrap.getBoundingClientRect();
          var px = e.clientX - wr.left, py = e.clientY - wr.top;
          for (var i = 0; i < HDA.props.length; i += 1) {
            var pr = HDA.props[i], dx = px - pr.x, dy = py - pr.y;
            if (dx * dx + dy * dy <= Math.pow(pr.r + 22, 2)) {
              pr.pulse = 1; pr.spin = (pr.spin || 0) + 1.1;
              try {
                if (typeof tone === "function") {
                  tone(pr.note || 523, .16, "triangle", .035);
                  tone((pr.note || 523) * 1.5, .14, "sine", .022, .05);
                }
              } catch (err) {}
              if (HDA.stageSparks) {
                for (var s = 0; s < 12; s += 1) {
                  var ag = s * Math.PI * 2 / 12 + Math.random() * .4;
                  HDA.stageSparks.push({ x: pr.x, y: pr.y, vx: Math.cos(ag) * 46, vy: Math.sin(ag) * 46 - 14, t: 0, life: .75, c: pr.kind === "crystal" ? "#9eeeff" : "#ffd670" });
                }
              }
              try {
                if (!store.curios || typeof store.curios !== "object") store.curios = {};
                if (pr.id && !store.curios[pr.id]) {
                  store.curios[pr.id] = 1;
                  saveStore();
                  if (typeof tone === "function") tone(784, .18, "sine", .035, .1);
                }
              } catch (err2) {}
              break;
            }
          }
        });
      }
      function hdStageEnsure(theme, P, AST, dpr) {
        var wrap = mazeGrid && mazeGrid.closest ? mazeGrid.closest(".maze-board-wrap") : null;
        if (!wrap) return;
        hdStageBind(wrap);
        if (!HDA.stage) { HDA.stage = document.createElement("canvas"); HDA.stage.className = "kl-arena-stage"; HDA.stage.setAttribute("aria-hidden", "true"); }
        if (!HDA.fxCanvas) { HDA.fxCanvas = document.createElement("canvas"); HDA.fxCanvas.className = "kl-arena-fx"; HDA.fxCanvas.setAttribute("aria-hidden", "true"); HDA.stageSparks = []; }
        if (HDA.stage.parentNode !== wrap) wrap.insertBefore(HDA.stage, wrap.firstChild);
        if (HDA.fxCanvas.parentNode !== wrap) wrap.insertBefore(HDA.fxCanvas, HDA.stage.nextSibling);
        var W = wrap.clientWidth, H = wrap.clientHeight;
        if (W < 60 || H < 60) return;
        var frame = $("mazeFrame");
        var fx0 = frame ? frame.offsetLeft : Math.round(W * .25), fy0 = frame ? frame.offsetTop : Math.round(H * .1);
        var fw = frame ? frame.offsetWidth : Math.round(W * .5), fh = frame ? frame.offsetHeight : Math.round(H * .8);
        var fx1 = fx0 + fw;
        var sSig = [theme, AST, W, H, fx0, fy0, fw, fh, dpr].join(":");
        if (HDA.stageSig === sSig) return;
        HDA.stageSig = sSig;
        HDA.stageW = W; HDA.stageH = H; HDA.stageDpr = dpr;
        var cv = HDA.stage; cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
        var x = cv.getContext("2d"); x.setTransform(dpr, 0, 0, dpr, 0, 0);
        var fam = hdStageFam(theme), pastel = AST === "pastel", gece = AST === "gece";
        var bg = x.createLinearGradient(0, 0, W, H);
        if (pastel) { bg.addColorStop(0, "#ede2c6"); bg.addColorStop(.55, "#dfd0a6"); bg.addColorStop(1, "#cbb582"); }
        else if (gece) { bg.addColorStop(0, "#090b16"); bg.addColorStop(.5, "#111426"); bg.addColorStop(1, "#070912"); }
        else { bg.addColorStop(0, hdShade(P[4], -.72)); bg.addColorStop(.5, hdShade(P[0], -.68)); bg.addColorStop(1, "#110c09"); }
        x.fillStyle = bg; x.fillRect(0, 0, W, H);
        x.save();
        x.fillStyle = pastel ? "rgba(255,248,225,.24)" : "rgba(255,222,145," + (gece ? ".045" : ".065") + ")";
        x.beginPath(); x.moveTo(W * .04, 0); x.lineTo(W * .24, 0); x.lineTo(W * .54, H); x.lineTo(W * .24, H); x.closePath(); x.fill();
        x.beginPath(); x.moveTo(W * .76, 0); x.lineTo(W * .94, 0); x.lineTo(W * 1.12, H); x.lineTo(W * .88, H); x.closePath(); x.fill();
        x.restore();
        var leftSpace = fx0, rightSpace = W - fx1, topSpace = fy0, botSpace = H - (fy0 + fh);
        var wings = leftSpace > 56 || rightSpace > 56;
        var colBack = pastel ? "#c8b282" : hdShade(P[3], -.64);
        var colMid = pastel ? "#b79c66" : hdShade(P[4], -.56);
        var colFront = pastel ? "#9f8149" : hdShade(P[4], -.76);
        var edgeCol = pastel ? "rgba(62,42,18,.28)" : "rgba(255,228,175,.14)";
        function drawPaperLayer(yBase, amp, ptsN, fill, seed, winGlow) {
          x.save(); x.fillStyle = fill; x.strokeStyle = edgeCol; x.lineWidth = 1.2;
          x.shadowColor = "rgba(4,2,0,.52)"; x.shadowBlur = 14; x.shadowOffsetY = 5;
          x.beginPath(); x.moveTo(-10, H + 10);
          var winPts = [];
          for (var i = 0; i <= ptsN; i += 1) {
            var px = (i / ptsN) * (W + 20) - 10;
            var h = Math.sin(i * 1.7 + seed) * amp + Math.cos(i * .9 + seed * 2) * amp * .45;
            var py = yBase - Math.abs(h);
            x.lineTo(px, py);
            if (winGlow && i > 0 && i < ptsN && (i + Math.round(seed)) % 4 === 1) winPts.push([px, py + 18]);
          }
          x.lineTo(W + 10, H + 10); x.closePath(); x.fill(); x.shadowColor = "transparent"; x.stroke();
          // Minik Lumino City sıcak pencere / niş parıltıları + kesme kâğıt lif çizgileri
          x.strokeStyle = "rgba(255,235,190,.045)"; x.lineWidth = 1;
          for (var gi = 0; gi < 3; gi += 1) { x.beginPath(); x.moveTo(0, yBase + 16 + gi * 22); x.lineTo(W, yBase + 22 + gi * 22); x.stroke(); }
          if (!pastel) {
            winPts.forEach(function (wp) {
              var wG = x.createRadialGradient(wp[0], wp[1], 1, wp[0], wp[1], 18);
              wG.addColorStop(0, "rgba(255,214,120,.26)"); wG.addColorStop(1, "rgba(255,180,80,0)");
              x.fillStyle = wG; x.beginPath(); x.arc(wp[0], wp[1], 18, 0, 7); x.fill();
              x.fillStyle = "rgba(255,222,135,.55)"; x.fillRect(wp[0] - 2.5, wp[1] - 3.5, 5, 7);
            });
          }
          x.restore();
        }
        drawPaperLayer(H * .66, H * .14, 14, colBack, fam.length * 1.3, true);
        drawPaperLayer(H * .82, H * .1, 12, colMid, fam.length * 2.7 + 1, true);
        drawPaperLayer(H * .93, H * .06, 10, colFront, fam.length * 4.1 + 2, false);
        // Köşelerden sarkan kablolar / sarmaşık kemerleri + Creaks/Machinarium tavan kirisleri ve sarkik zincirler
        x.save();
        x.strokeStyle = pastel ? "rgba(84,58,28,.34)" : "rgba(24,16,10,.78)"; x.lineWidth = 2.2;
        x.beginPath(); x.moveTo(8, H * .12); x.quadraticCurveTo(W * .12, H * .22, W * .24, 8); x.stroke();
        x.beginPath(); x.moveTo(W - 8, H * .14); x.quadraticCurveTo(W * .88, H * .24, W * .76, 8); x.stroke();
        x.strokeStyle = pastel ? "rgba(92,62,32,.25)" : "rgba(18,12,8,.72)"; x.lineWidth = 3;
        x.beginPath(); x.moveTo(14, 22); x.lineTo(W - 14, 22); x.stroke();
        for (var trX = 40; trX < W - 40; trX += 64) {
          x.strokeStyle = pastel ? "rgba(92,62,32,.18)" : "rgba(212,162,78,.14)"; x.lineWidth = 1.2;
          x.beginPath(); x.moveTo(trX, 8); x.lineTo(trX + 28, 22); x.lineTo(trX + 56, 8); x.stroke();
        }
        // Kenar yaprak / bakir boru uzantilari (oyun arka planini dolduran zengin el-yapimi derinlik)
        [[W * .04, H * .14, 1], [W * .96, H * .16, -1], [W * .06, H * .88, 1], [W * .94, H * .86, -1]].forEach(function (vr, vi) {
          x.strokeStyle = pastel ? "rgba(74,98,54,.28)" : "rgba(212,162,78,.22)"; x.lineWidth = 1.8;
          x.beginPath(); x.moveTo(vr[0], vr[1]); x.quadraticCurveTo(vr[0] + vr[2] * 38, vr[1] + (vi < 2 ? 42 : -36), vr[0] + vr[2] * 18, vr[1] + (vi < 2 ? 84 : -72)); x.stroke();
          for (var lf = 0; lf < 3; lf += 1) {
            var lx4 = vr[0] + vr[2] * (12 + lf * 9), ly4 = vr[1] + (vi < 2 ? 18 + lf * 20 : -16 - lf * 18);
            x.fillStyle = pastel ? "rgba(96,128,68,.24)" : (fam === "botanic" ? "rgba(104,178,108,.24)" : "rgba(212,162,78,.16)");
            x.beginPath(); x.ellipse(lx4, ly4, 8, 3.5, vr[2] * .5, 0, 7); x.fill();
          }
        });
        x.restore();
        x.save();
        var sSides = wings ? [[16, Math.max(44, fx0 - 14), 1], [Math.min(W - 44, fx1 + 14), W - 16, -1]] : [];
        sSides.forEach(function (sd) {
          var sx0 = sd[0], sx1 = sd[1], cxS = (sx0 + sx1) / 2, sw = Math.abs(sx1 - sx0);
          if (sw < 36) return;
          x.strokeStyle = edgeCol; x.lineWidth = 1.3;
          if (fam === "clockwork") {
            hdStageGear(x, cxS, H * .28, Math.min(46, sw * .45), 11, .2, colMid, "#181008", 1.5);
            hdStageGear(x, cxS - sd[2] * 24, H * .56, Math.min(34, sw * .35), 8, .5, colFront, "#181008", 1.5);
            x.strokeStyle = "#6c4828"; x.lineWidth = 7; x.beginPath(); x.moveTo(cxS, 0); x.lineTo(cxS, H * .85); x.stroke();
            x.strokeStyle = "rgba(230,185,92,.38)"; x.lineWidth = 1.5; x.beginPath(); x.moveTo(cxS - 1.5, 0); x.lineTo(cxS - 1.5, H * .85); x.stroke();
            x.fillStyle = "#5c3d22"; x.strokeStyle = "#181008"; x.lineWidth = 1.4;
            x.fillRect(cxS - 10, H * .4, 20, 10); x.strokeRect(cxS - 10, H * .4, 20, 10);
            if (sd[2] > 0) {
              x.fillStyle = "#48301b"; x.beginPath(); x.arc(cxS, H * .4, 13, 0, 7); x.fill(); x.stroke();
              x.fillStyle = "#e6d2a4"; x.beginPath(); x.arc(cxS, H * .4, 9, 0, 7); x.fill();
              x.strokeStyle = "#982c1c"; x.lineWidth = 1.5; x.beginPath(); x.moveTo(cxS, H * .4); x.lineTo(cxS + 5, H * .4 - 5); x.stroke();
            }
          } else if (fam === "sehir") {
            // Gece Sehri: egik catilar + isikli tavanarasi pencereleri + baca dumani
            x.fillStyle = colMid; x.strokeStyle = edgeCol;
            x.fillRect(cxS - sw * .38, H * .36, sw * .76, H * .64); x.strokeRect(cxS - sw * .38, H * .36, sw * .76, H * .64);
            x.beginPath(); x.moveTo(cxS - sw * .44, H * .36); x.lineTo(cxS, H * .22); x.lineTo(cxS + sw * .44, H * .36); x.closePath(); x.fill(); x.stroke();
            x.fillStyle = "rgba(255,216,120,.65)";
            [[-.18, .44], [.1, .44], [-.18, .6]].forEach(function (wp) { x.fillRect(cxS + sw * wp[0], H * wp[1], Math.max(8, sw * .16), 14); });
          } else if (fam === "rock") {
            // Kaya Sahnesi: amfi kuleleri & ses gostergeleri
            var ampW = Math.min(46, sw * .44);
            x.fillStyle = colFront; x.fillRect(cxS - ampW, H * .26, ampW * 2, H * .66); x.strokeRect(cxS - ampW, H * .26, ampW * 2, H * .66);
            x.fillStyle = colMid; x.beginPath(); x.arc(cxS, H * .44, ampW * .62, 0, 7); x.fill(); x.stroke();
            x.beginPath(); x.arc(cxS, H * .72, ampW * .5, 0, 7); x.fill(); x.stroke();
          } else if (fam === "ice") {
            // Buzul: sarkan buz sarkitlari + kutup isigi
            x.fillStyle = "rgba(180,240,255,.22)"; x.strokeStyle = "rgba(220,250,255,.35)";
            [[-.26, .28], [0, .4], [.26, .24]].forEach(function (ic) {
              x.beginPath(); x.moveTo(cxS + sw * ic[0] - 9, 8); x.lineTo(cxS + sw * ic[0], H * ic[1]); x.lineTo(cxS + sw * ic[0] + 9, 8); x.closePath(); x.fill(); x.stroke();
            });
            x.strokeStyle = "rgba(120,230,220,.26)"; x.lineWidth = 4; x.beginPath(); x.arc(cxS, H * .56, sw * .4, Math.PI * 1.1, Math.PI * 1.9); x.stroke();
          } else if (fam === "portal") {
            // Portal / Ayna: ucan run dikilitasi & usturlap halkasi
            x.fillStyle = colMid; x.fillRect(cxS - sw * .18, H * .24, sw * .36, H * .6); x.strokeRect(cxS - sw * .18, H * .24, sw * .36, H * .6);
            x.strokeStyle = "rgba(180,145,255,.55)"; x.beginPath(); x.arc(cxS, H * .48, Math.min(28, sw * .3), 0, 7); x.stroke();
          } else if (fam === "crystal") {
            x.fillStyle = colMid; x.strokeStyle = "rgba(145,220,255,.34)";
            [[0, .74, .28], [-.25, .64, .18], [.25, .68, .2]].forEach(function (sp) {
              x.beginPath(); x.moveTo(cxS + sp[0] * sw - sw * .16, H); x.lineTo(cxS + sp[0] * sw, H * (sp[1] - sp[2])); x.lineTo(cxS + sp[0] * sw + sw * .16, H); x.closePath(); x.fill(); x.stroke();
              x.fillStyle = "rgba(220,250,255,.16)"; x.beginPath(); x.moveTo(cxS + sp[0] * sw, H * (sp[1] - sp[2])); x.lineTo(cxS + sp[0] * sw + sw * .06, H * (sp[1] - sp[2] * .4)); x.lineTo(cxS + sp[0] * sw, H * (sp[1] - sp[2] * .25)); x.closePath(); x.fill();
              x.fillStyle = colMid;
            });
          } else if (fam === "botanic") {
            x.fillStyle = colMid; x.strokeStyle = edgeCol;
            x.beginPath(); x.moveTo(cxS - sw * .16, H); x.quadraticCurveTo(cxS - sw * .05, H * .45, cxS - sw * .08, H * .18); x.lineTo(cxS + sw * .08, H * .18); x.quadraticCurveTo(cxS + sw * .05, H * .45, cxS + sw * .16, H); x.closePath(); x.fill(); x.stroke();
            for (var b = 0; b < 3; b += 1) { x.beginPath(); x.arc(cxS + (b - 1) * sw * .2, H * (.22 + (b % 2) * .06), Math.min(42, sw * .36), 0, 7); x.fill(); x.stroke(); }
            x.fillStyle = "#c87846"; x.beginPath(); x.ellipse(cxS + sd[2] * 14, H * .68, 12, 6, 0, Math.PI, 0); x.fill();
          } else {
            var cwS = Math.min(34, sw * .32);
            x.fillStyle = colMid; x.fillRect(cxS - cwS / 2, H * .22, cwS, H * .78); x.strokeRect(cxS - cwS / 2, H * .22, cwS, H * .78);
            x.fillStyle = colFront; x.fillRect(cxS - cwS * .75, H * .2, cwS * 1.5, 12); x.strokeRect(cxS - cwS * .75, H * .2, cwS * 1.5, 12);
            x.strokeStyle = "rgba(255,222,145,.2)"; x.beginPath(); x.moveTo(cxS, H * .28); x.lineTo(cxS, H * .88); x.stroke();
          }
        });
        x.restore();
        x.strokeStyle = pastel ? "rgba(110,74,34,.34)" : "rgba(212,162,78,.24)"; x.lineWidth = 2;
        x.strokeRect(8, 8, W - 16, H - 16);
        [[14, 14], [W - 14, 14], [14, H - 14], [W - 14, H - 14]].forEach(function (rv) {
          x.fillStyle = "#b48238"; x.beginPath(); x.arc(rv[0], rv[1], 3.2, 0, 7); x.fill();
          x.strokeStyle = "#181008"; x.lineWidth = 1; x.stroke();
        });
        var props = [], wnS = Number((mazeGame && ((mazeGame.adv && mazeGame.adv.level) || mazeGame.level)) ? Math.ceil(((mazeGame.adv && mazeGame.adv.level) || mazeGame.level) / 10) : 1) || 1;
        if (leftSpace >= 58) {
          props.push({ id: "w" + wnS + "_1", x: Math.round(fx0 * .5), y: Math.round(H * .24), r: 16, kind: fam === "botanic" ? "flora" : "lantern", note: 523, pulse: 0 });
          props.push({ id: "w" + wnS + "_2", x: Math.round(fx0 * .48), y: Math.round(H * .72), r: 15, kind: (fam === "crystal" || fam === "ice" || fam === "portal") ? "crystal" : "gear", note: 392, pulse: 0 });
        } else if (topSpace >= 42) {
          props.push({ id: "w" + wnS + "_1", x: 34, y: Math.round(topSpace * .52), r: 13, kind: "lantern", note: 523, pulse: 0 });
        }
        if (rightSpace >= 58) {
          props.push({ id: "w" + wnS + "_3", x: Math.round(fx1 + rightSpace * .52), y: Math.round(H * .28), r: 16, kind: fam === "clockwork" || fam === "rock" ? "gear" : (fam === "crystal" || fam === "ice") ? "crystal" : "lantern", note: 659, pulse: 0 });
        } else if (botSpace >= 56 && topSpace >= 42) {
          props.push({ id: "w" + wnS + "_3", x: W - 34, y: Math.round(topSpace * .52), r: 13, kind: fam === "clockwork" ? "gear" : "flora", note: 659, pulse: 0 });
        }
        HDA.props = props;
        if (HDA.fxCanvas) { HDA.fxCanvas.width = Math.round(W * dpr); HDA.fxCanvas.height = Math.round(H * dpr); }
        HDA.stageMotes = [];
        for (var m = 0; m < 26; m += 1) {
          HDA.stageMotes.push({ x: Math.random() * W, y: Math.random() * H, vy: -8 - Math.random() * 14, vx: (Math.random() - .5) * 10, r: 1.2 + Math.random() * 2.0, ph: Math.random() * 7 });
        }
      }
      function hdStageFx(now) {
        if (!HDA.fxCanvas || !HDA.stageW || !HDA.stageH) return;
        if (!hdOn() || (screenGame && screenGame.hidden)) return;
        if (HDA.fxT && now - HDA.fxT < 32) return;
        var dt = HDA.fxT ? Math.min(.08, (now - HDA.fxT) / 1000) : .032;
        HDA.fxT = now;
        var live = hdLive();
        var activePulse = HDA.props && HDA.props.some(function (pr) { return pr.pulse > .01; });
        var hasSparks = HDA.stageSparks && HDA.stageSparks.length > 0;
        if (!live && !activePulse && !hasSparks && HDA.fxDrawnStatic === HDA.stageSig) return;
        HDA.fxDrawnStatic = live || activePulse || hasSparks ? "" : HDA.stageSig;
        var cv = HDA.fxCanvas, dpr = HDA.stageDpr || 1, W = HDA.stageW, H = HDA.stageH;
        var x = cv.getContext("2d"), t = now / 1000;
        x.setTransform(dpr, 0, 0, dpr, 0, 0); x.clearRect(0, 0, W, H);
        if (live && HDA.stageMotes) {
          HDA.stageMotes.forEach(function (m) {
            m.x += m.vx * dt; m.y += m.vy * dt;
            if (m.y < -8) { m.y = H + 8; m.x = Math.random() * W; }
            if (m.x < -8) m.x = W + 8; else if (m.x > W + 8) m.x = -8;
            var al = .28 + .25 * Math.sin(t * 2.2 + m.ph);
            x.fillStyle = "rgba(255,224,148," + al.toFixed(2) + ")";
            x.beginPath(); x.arc(m.x, m.y, m.r, 0, 7); x.fill();
          });
        }
        if (HDA.props) {
          HDA.props.forEach(function (pr) {
            if (pr.pulse > 0) pr.pulse = Math.max(0, pr.pulse - dt * 1.4);
            hdStageDrawProp(x, pr, pr.pulse, t);
          });
        }
        if (HDA.stageSparks && HDA.stageSparks.length) {
          HDA.stageSparks = HDA.stageSparks.filter(function (sp) { sp.t += dt; return sp.t < sp.life; });
          HDA.stageSparks.forEach(function (sp) {
            var u = sp.t / sp.life;
            x.globalAlpha = 1 - u; x.fillStyle = sp.c;
            x.beginPath(); x.arc(sp.x + sp.vx * sp.t, sp.y + sp.vy * sp.t + u * u * 18, 2.5 * (1 - u * .6), 0, 7); x.fill();
          });
          x.globalAlpha = 1;
        }
      }
