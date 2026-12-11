
      // ---------- Hikâye: "Unutkan Gölge" (Faz C) ----------
      // Bütün hikâye metinleri burada (çeviriye hazır). {A} = mavi kahraman, {L} = turuncu kahraman (oyuncunun verdiği adlar).
      // Sahneler kodla çizilir: arka plan + dünya simgesi + kahramanlar (sa_hero) + Gölge (aşağıda).
      var STORY = {
        coopIntro: [["harita", "Kalp Haritası'nın ilk kapısı açıldı. {A} ile {L} aynı labirentte buluştu; bu macera 1. bölümden başlayıp 200. bölüme kadar birlikte sürecek."], ["kacis", "Her dünya yeni bir anıyı saklıyor. Kapıları, gölgeleri ve yolları birlikte aşın; hikâye yol boyunca yeniden şekillenecek."]],
        c1b: [["ani", "İlk anı geri döndü. Gölge, iki kahramanın birbirini beklediğini görünce şaşırdı."], ["bakis", "‘Birlikte yürümek böyle bir şey mi?’ diye fısıldadı ve Alev ile Damla dünyasına kaçtı."]],
        c2a: [["kacis", "Alev ile Damla dünyasında Gölge, anıyı alevlerin ardına sakladı."], ["iz", "Biri yolu açarken diğeri yardım etti. Gölge, birlikte çözüm bulmalarını izledi."]],
        c2b: [["ani", "Alev söndü, ikinci anı parladı. Gölge'nin karanlığı biraz daha hafifledi."], ["bakis", "Gölge buzların arasına saklanırken ilk kez arkasına dönüp baktı."]],
        c3a: [["kacis", "Buz ve Alev dünyasında yollar kaygan, anılar buzun altındaydı."], ["iz", "Güneş buzu eritti, Bulut güvenli yolu gösterdi. Gölge yardımlaşmanın izini gördü."]],
        c3b: [["ani", "Buz çözüldü ve üçüncü anı geri geldi. Gölge artık daha yavaş kaçıyordu."], ["bakis", "‘Belki bu anılar yalnızca onların değil,’ diye düşündü ve festivale gitti."]],
        c4a: [["kacis", "Rock Festivali'nde Gölge, anıyı ışıkların ve müziğin arasına gizledi."], ["iz", "Sahne ışıkları yanınca kahramanlar birbirini buldu. Gölge sessizce izledi."]],
        c4b: [["ani", "Dördüncü anı müziğe karışıp geri döndü. Gölge'nin içinden küçük bir melodi yükseldi."], ["bakis", "Melodiyi takip ederek Şehir Buluşması'na doğru yola çıktı."]],
        c5a: [["kacis", "Şehir Buluşması'nda Gölge, anıyı sokakların ve kampüs yollarının arasına bıraktı."], ["iz", "Kayıp kedilerin izini süren kahramanlar anıyı buldu. Gölge de onlara yetişti."]],
        c5b: [["ani", "Beşinci anı geri geldi. Gölge, kedilerin yanında ilk kez güvende hissetti."], ["bakis", "Ormandan bir fısıltı duydu ve sisin içine girdi."]],
        c6a: [["kacis", "Gölge Ormanı'nda sis, yolları ve eski anıları saklıyordu."], ["iz", "Kahramanlar birbirlerinin ışığını izledi. Gölge karanlıkta tek olmadığını anladı."]],
        c6b: [["ani", "Altıncı anı döndü. Ormanın gölgeleri artık eskisi kadar korkutucu değildi."], ["bakis", "Gölge, iki ayrı kapının aynı yere ulaşıp ulaşmadığını merak etti."]],
        c7a: [["kacis", "Portal Çılgınlığı dünyasında her kapı başka bir yere açılıyordu."], ["iz", "Ayrı yollara düşseler de kahramanlar birbirini buldu. Gölge bunu gördü."]],
        c7b: [["ani", "Yedinci anı geri geldi. Portalların ışığı Gölge'nin çevresini ısıttı."], ["bakis", "Işığın kaynağını bulmak için Kristal Kalpler'e doğru ilerledi."]],
        c8a: [["kacis", "Kristal Kalpler'de Gölge anıları ışığı kıran kristallerin ardına sakladı."], ["iz", "Kahramanlar ışık izlerini birleştirerek yolu aydınlattı. Gölge onlara yaklaştı."]],
        c8b: [["ani", "Sekizinci anı çıktı. Gölge'nin rengi mora değil, pembeye çalmaya başladı."], ["bakis", "Uzakta fırtına koptu. Gölge, kahramanları uyarmak için geri döndü."]],
        c9a: [["kacis", "Fırtına dünyasında rüzgâr, kapılar ve yollar sürekli değişiyordu."], ["iz", "Bu kez Gölge kaçmadı; tehlikeyi önceden gösterip kahramanlara yardım etti."]],
        c9b: [["ani", "Dokuzuncu anı geri geldi. Gölge'nin sesi artık daha aydınlıktı."], ["bakis", "Son anıyı sakladığı Kalbin Sarayı'na birlikte gitmeyi kabul etti."]],
        c10a: [["kacis", "Büyük Final dünyasında son kapılar açıldı. Gölge, son anının başında bekliyordu."], ["iz", "‘Bunu neden sakladın?’ diye sordular. Gölge'nin kendi anısı hiç olmamıştı."]],
        c10b: [["ani", "Son anı geri döndü. Gölge, yalnız kalmaktan korktuğu için anıları sakladığını anlattı."], ["veris", "Kahramanlar ona kendi anılarından bir parça verdi. Üçü Kalp Haritası'nın ışığına yürüdü."]],
        g11a: [["harita", "Bir gece Unutkan Gölge, Kalp Haritası'ndaki bütün anıları topladı."], ["kacis", "Anıları alıp Çark Atölyesi'ne kaçtı. Peşinden! Her dünya bir anıyı geri getirir."]],
        g11b: [["bakis", "Gölge dişlilerin arasından baktı: \"Neden bu kadar uğraşıyorlar?\""], ["ani", "İlk anı geri geldi. {A} ile {L} gülümsedi; Gölge biraz şaşırdı."]],
        g12a: [["kacis", "Gölge Ayna Sarayı'na kaçtı. Her aynada yüzlerce Gölge vardı."], ["bakis", "{L} fısıldadı: \"Hangisi gerçek?\" {A}: \"Işığı takip edelim.\""]],
        g12b: [["bakis", "Aynalarda bir an kendi yansımasını gördü Gölge. Ama yansıması yoktu."], ["ani", "İkinci anı geri geldi. Gölge'nin kenarları biraz yumuşadı."]],
        g13a: [["kacis", "Buzul Laboratuvarı'nda her şey donmuştu; anılar bile."], ["iz", "Buzun üstünde küçük, soğuk ayak izleri vardı."]],
        g13b: [["bakis", "Gölge titredi. İlk kez üşüdüğünü fark etti."], ["ani", "{A} buzu çözdü, {L} ısıttı. Üçüncü anı geri geldi."]],
        g14a: [["kacis", "Portal Fabrikası'nda Gölge bir kapıdan girip başka yerden çıktı."], ["iz", "\"Ayrı kapılardan girsek de aynı yerde buluşuruz\" dedi {L}."]],
        g14b: [["bakis", "Gölge onların hep buluştuğunu gördü. Bunu hiç bilmiyordu."], ["ani", "Dördüncü anı geri geldi. Gölge bir adım yaklaştı."]],
        g15a: [["kacis", "Saat Kulesi'nde Gölge zamanı durdurmaya çalıştı."], ["iz", "\"Anılar zamanla kaybolur mu?\" diye sordu {A}. \"Biz unutmazsak hayır.\""]],
        g15b: [["bakis", "Saatler yeniden çalıştı. Gölge ilk kez merakla baktı."], ["ani", "Beşinci anı geri geldi. Gölge'nin gözleri biraz parladı."]],
        g16a: [["kacis", "Mıknatıs Madeni'nde her şey birbirini çekiyordu."], ["iz", "Gölge saklandı ama anılar ışıl ışıl ona doğru çekiliyordu."]],
        g16b: [["bakis", "\"Ben de bir şeye çekilmek isterdim\" dedi Gölge, sessizce."], ["ani", "Altıncı anı geri geldi. Gölge bu kez kaçmadı."]],
        g17a: [["kacis", "Rüzgâr Vadisi'nde rüzgâr Gölge'yi oradan oraya savurdu."], ["iz", "{L} elini uzattı. Gölge bir an tereddüt etti."]],
        g17b: [["bakis", "Rüzgâr dindi. Gölge ilk kez yalnız olmadığını hissetti."], ["ani", "Yedinci anı geri geldi. Gölge artık griye dönüyordu."]],
        g18a: [["kacis", "Sihirli Bahçe'de Gölge'nin dokunduğu yerde çiçekler açtı."], ["iz", "\"Bak, o da güzel şeyler yapabiliyor\" dedi {A}."]],
        g18b: [["bakis", "Gölge bir çiçeği koklamaya çalıştı. Burnu yoktu ama yine de güldü."], ["ani", "Sekizinci anı geri geldi. Gölge'nin rengi pembeye çaldı."]],
        g19a: [["kacis", "Yıldız İstasyonu'nda Gölge gökyüzündeki ışıklara baktı."], ["iz", "\"Her yıldız bir anı mı?\" diye sordu {L}."]],
        g19b: [["bakis", "Gölge bir yıldıza dokundu: \"Benim de böyle bir anım olsaydı…\""], ["ani", "Dokuzuncu anı geri geldi. Gölge onlara el salladı."]],
        g20a: [["kacis", "Son durak: Kalbin Sarayı. Gölge bütün anıları burada saklıyor."], ["iz", "{A} ile {L} el ele verdi. Son kapılar onları bekliyor."]],
        g20b: [["bakis", "Sarayın ortasında Gölge yalnız oturuyordu. Kendi anısı yoktu."], ["ani", "Son anı da geri geldi. Ama Gölge hâlâ çok yalnızdı."]],
        final: [["veris", "{A} ile {L} ona kendi anılarından bir parça verdi: ilk maceralarını."], ["yildiz", "Gölge ışıldadı ve bir yıldıza dönüştü. Artık o da hatırlıyor."], ["son", "Kalp Haritası yeniden parlıyor. Bir sonraki labirentte görüşmek üzere! ✨"]]
      };
      var STORY_ORDER = ["coopIntro", "c1b", "c2a", "c2b", "c3a", "c3b", "c4a", "c4b", "c5a", "c5b", "c6a", "c6b", "c7a", "c7b", "c8a", "c8b", "c9a", "c9b", "c10a", "c10b", "g11a", "g11b", "g12a", "g12b", "g13a", "g13b", "g14a", "g14b", "g15a", "g15b", "g16a", "g16b", "g17a", "g17b", "g18a", "g18b", "g19a", "g19b", "g20a", "g20b", "final"];
      var STORY_BG = [["#2b2140", "#6b4a3a"], ["#1f2450", "#7a6fb8"], ["#14324a", "#9fd3e8"], ["#251a45", "#5b3a8a"], ["#2a2238", "#a8855a"], ["#1d1f2a", "#5d5f6e"], ["#1e3a4a", "#8fc9b8"], ["#1d3320", "#7fb86a"], ["#0b0f2a", "#3a3f7a"], ["#3a1530", "#d98aa8"]];
      function storyTitle(key) {
        if (key === "coopIntro") return COOP_WORLDS[0].icon + " " + COOP_WORLDS[0].name + " · Başlangıç";
        if (/^c\d+[ab]$/.test(key)) { var cw = COOP_WORLDS[Number(key.slice(1, -1)) - 1]; return cw.icon + " " + cw.name + (key.slice(-1) === "a" ? " · Başlangıç" : " · Anı"); }
        if (key === "final") return "Final";
        var w = ADV_WORLDS[Number(key.slice(1, 3)) - 11];
        return w.icon + " " + w.name + (key.slice(-1) === "a" ? " · Başlangıç" : " · Son");
      }
      function storyText(s) { return s.replace(/\{A\}/g, NM("bulut")).replace(/\{L\}/g, NM("gunes")); }
      function storyOn() { return store.story !== false; }
      function storySeen() { if (!store.storySeen || typeof store.storySeen !== "object") store.storySeen = {}; return store.storySeen; }

      // Unutkan Gölge: yuvarlak, yumuşak kenarlı, iki parlak göz. mood 0 (koyu) → 1 (pembe, yumuşak)
      function storyGolge(x, cx, cy, r, t, mood, mode) {
        mode = mode || "sit";
        var wob = Math.sin(t * 2.2) * r * .04, lift = mode === "flee" ? Math.sin(t * 6) * r * .06 : Math.sin(t * 1.6) * r * .05;
        x.save(); x.translate(cx, cy + lift);
        if (mode === "flee") x.rotate(-.12);
        var c1 = storyMix([34, 22, 58], [226, 150, 196], mood), c2 = storyMix([12, 8, 24], [150, 90, 150], mood);
        var g = x.createRadialGradient(-r * .2, -r * .5, r * .1, 0, -r * .3, r * 1.25);
        g.addColorStop(0, "rgba(" + c1 + ",.95)"); g.addColorStop(.75, "rgba(" + c2 + ",.85)"); g.addColorStop(1, "rgba(" + c2 + ",0)");
        x.fillStyle = g;
        x.beginPath();
        x.moveTo(-r, 0);
        x.bezierCurveTo(-r * 1.05, -r * 1.2, r * 1.05, -r * 1.2, r, 0);
        for (var i = 0; i <= 6; i += 1) { var px = r - i * r / 3, py = (i % 2 ? r * .22 : r * .02) + Math.sin(t * 4 + i) * r * .05; x.lineTo(px, py); }
        x.closePath(); x.fill();
        // gözler
        var eyeC = mood > .6 ? "255,236,248" : "255,224,140", look = mode === "peek" ? r * .12 : 0, bl = (t % 4) < .12 ? .15 : 1;
        [-1, 1].forEach(function (s) {
          var ex = s * r * .3 + look, ey = -r * .55 + wob;
          var eg = x.createRadialGradient(ex, ey, 0, ex, ey, r * .3);
          eg.addColorStop(0, "rgba(" + eyeC + ",.55)"); eg.addColorStop(1, "rgba(" + eyeC + ",0)");
          x.fillStyle = eg; x.fillRect(ex - r * .3, ey - r * .3, r * .6, r * .6);
          x.fillStyle = "rgb(" + eyeC + ")"; x.beginPath(); x.ellipse(ex, ey, r * .1, r * .14 * bl, 0, 0, 7); x.fill();
        });
        if (mood > .45) { x.strokeStyle = "rgba(255,236,248," + (mood - .4) + ")"; x.lineWidth = r * .05; x.beginPath(); x.arc(0, -r * .32, r * .16, .2 * Math.PI, .8 * Math.PI); x.stroke(); }
        x.restore();
      }
      function storyMix(a, b, k) { return [0, 1, 2].map(function (i) { return Math.round(a[i] + (b[i] - a[i]) * k); }).join(","); }
      function storyStar(x, cx, cy, r, t) {
        x.save(); x.translate(cx, cy); x.rotate(t * .4);
        var g = x.createRadialGradient(0, 0, 0, 0, 0, r * 2.4); g.addColorStop(0, "rgba(255,240,200,.8)"); g.addColorStop(1, "rgba(255,200,230,0)");
        x.fillStyle = g; x.fillRect(-r * 2.4, -r * 2.4, r * 4.8, r * 4.8);
        x.fillStyle = "#fff4c8"; x.beginPath();
        for (var i = 0; i < 10; i += 1) { var a = i * Math.PI / 5 - Math.PI / 2, rr = i % 2 ? r * .45 : r; x.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); }
        x.closePath(); x.fill(); x.restore();
      }
      function storyGems(x, W, H, t, n, cx, cy, spread) {
        for (var i = 0; i < n; i += 1) {
          var a = i * 2.4 + t * .6, d = spread * (.4 + (i % 3) * .25);
          var gx = cx + Math.cos(a) * d, gy = cy + Math.sin(a) * d * .5 - Math.abs(Math.sin(t * 2 + i)) * 6;
          var col = ["#8fd3ff", "#ff9db8", "#ffd36a"][i % 3];
          x.save(); x.translate(gx, gy); x.rotate(Math.PI / 4);
          x.shadowColor = col; x.shadowBlur = 12; x.fillStyle = col; x.fillRect(-5, -5, 10, 10); x.restore();
        }
      }
      var storyHeroA = {};
      function storyHero(x, type, cx, cy, s, t, opt) {
        opt = opt || {};
        var a = storyHeroA[type] || (storyHeroA[type] = { key: type, moving: false, still: 1, phase: 0, face: 1, dirY: 1, sq: 0, hairO: 0, hairV: 0, blink: 0, blinkT: 2, cheer: 0, live: true, dist: 0, tv: 0, turnK: 0, hop: 0, pers: HD_DEF[type].pers });
        a.dirY = opt.side ? 0 : 1; a.face = 1; a.cheer = opt.cheer ? (t % 1.2) : 0;
        a.blinkT -= .016; if (a.blinkT < 0) { a.blink = .12; a.blinkT = 2 + Math.random() * 2; } a.blink = Math.max(0, a.blink - .016);
        x.save();
        x.fillStyle = "rgba(10,8,24,.3)"; x.beginPath(); x.ellipse(cx, cy + 2, s * .28, s * .07, 0, 0, 7); x.fill();
        x.translate(cx, cy);
        if (opt.flip) x.scale(-1, 1);
        try { hdDrawHero(x, hdHeroLook(type), a, s, performance.now(), hdEye(HD_DEF[type].light)); } catch (e) {}
        x.restore();
      }
      function storyDraw(c, key, idx, t) {
        var x = c.getContext("2d"), W = c.width, H = c.height, k = W / 640;
        var wi = key === "final" ? 9 : Number(key.slice(1, 3)) - 11, bg = STORY_BG[wi], scene = STORY[key][idx][0];
        var mood = key === "final" ? 1 : Math.min(1, (wi + (key.slice(-1) === "b" ? .5 : 0)) / 9.5);
        x.setTransform(1, 0, 0, 1, 0, 0);
        var g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, bg[0]); g.addColorStop(1, bg[1]);
        x.fillStyle = g; x.fillRect(0, 0, W, H);
        // uzak yıldızlar / toz
        for (var i = 0; i < 26; i += 1) { var sx = (i * 97 % 640) * k, sy = (i * 53 % 200) * k; x.fillStyle = "rgba(255,255,255," + (.15 + .15 * Math.sin(t * 2 + i)) + ")"; x.fillRect(sx, sy, 2 * k, 2 * k); }
        // dünya simgesi
        if (key !== "final") { x.save(); x.globalAlpha = .22; x.font = Math.round(150 * k) + "px system-ui,sans-serif"; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(ADV_WORLDS[wi].icon, W * .5, H * .36); x.restore(); }
        // zemin
        x.fillStyle = "rgba(0,0,0,.22)"; x.beginPath(); x.ellipse(W / 2, H * .86, W * .46, H * .12, 0, 0, 7); x.fill();
        var hs = 150 * k, gy = H * .86;
        if (scene === "harita") {
          x.save(); x.fillStyle = "rgba(255,240,220,.85)"; x.translate(W * .5, H * .62); x.rotate(-.04); x.fillRect(-120 * k, -55 * k, 240 * k, 110 * k);
          x.strokeStyle = "rgba(120,80,60,.6)"; x.lineWidth = 2 * k; x.strokeRect(-120 * k, -55 * k, 240 * k, 110 * k);
          x.fillStyle = "#ff6fa0"; x.font = Math.round(34 * k) + "px system-ui"; x.textAlign = "center"; x.fillText("♥", 0, 12 * k); x.restore();
          storyGems(x, W, H, t, 8, W * .72, H * .4, 70 * k);
          storyGolge(x, W * .3, H * .5, 46 * k, t, mood, "sit");
        } else if (scene === "kacis") {
          storyHero(x, "bulut", W * .2, gy, hs, t, { side: true });
          storyHero(x, "gunes", W * .33, gy, hs, t, { side: true });
          var fx = W * (.74 + .04 * Math.sin(t * 1.5));
          storyGems(x, W, H, t, 6, fx, H * .55, 34 * k);
          storyGolge(x, fx, H * .66, 56 * k, t, mood, "flee");
        } else if (scene === "bakis") {
          storyHero(x, "bulut", W * .28, gy, hs, t);
          storyHero(x, "gunes", W * .42, gy, hs, t);
          x.save(); x.fillStyle = "rgba(0,0,0,.35)"; x.fillRect(W * .66, H * .3, 70 * k, H * .56); x.restore();
          storyGolge(x, W * .74, H * .62, 50 * k, t, mood, "peek");
        } else if (scene === "iz") {
          storyHero(x, "bulut", W * .25, gy, hs, t, { side: true });
          storyHero(x, "gunes", W * .38, gy, hs, t, { side: true });
          for (var j = 0; j < 5; j += 1) { x.fillStyle = "rgba(20,12,40," + (.5 - j * .08) + ")"; x.beginPath(); x.ellipse(W * (.52 + j * .08), gy - (j % 2) * 10 * k, 9 * k, 5 * k, 0, 0, 7); x.fill(); }
          storyGolge(x, W * .92, H * .66, 30 * k, t, mood, "flee");
        } else if (scene === "ani" || scene === "veris") {
          storyHero(x, "bulut", W * .3, gy, hs, t, { cheer: scene === "ani" });
          storyHero(x, "gunes", W * .44, gy, hs, t, { cheer: scene === "ani" });
          var hx = W * (scene === "veris" ? .56 : .37), hy = H * .32 + Math.sin(t * 2) * 6 * k;
          x.save(); x.shadowColor = "#ff8fb8"; x.shadowBlur = 24 * k; x.fillStyle = "#ff8fb8"; x.font = Math.round(46 * k) + "px system-ui"; x.textAlign = "center"; x.fillText("♥", hx, hy); x.restore();
          storyGolge(x, W * .74, H * .72, 54 * k, t, mood, "sit");
        } else if (scene === "yildiz") {
          storyHero(x, "bulut", W * .3, gy, hs, t, { cheer: true });
          storyHero(x, "gunes", W * .44, gy, hs, t, { cheer: true });
          var u = Math.min(1, (t % 6) / 2.2);
          if (u < 1) { x.save(); x.globalAlpha = 1 - u; storyGolge(x, W * .72, H * (.66 - u * .3), 40 * k, t, 1, "sit"); x.restore(); }
          x.save(); x.globalAlpha = u; storyStar(x, W * .72, H * (.66 - u * .42), 22 * k, t); x.restore();
        } else {
          storyStar(x, W * .5, H * .22, 18 * k, t);
          storyGems(x, W, H, t, 12, W * .5, H * .4, 120 * k);
          storyHero(x, "bulut", W * .42, gy, hs, t, { cheer: true });
          storyHero(x, "gunes", W * .58, gy, hs, t, { cheer: true });
        }
      }

      // ---------- Sahne oynatıcısı ----------
      var STORYP = { keys: [], i: 0, p: 0, done: null, raf: 0, t0: 0 };
      function storyBuild() {
        if ($("ovStory")) return;
        var st = document.createElement("style");
        st.textContent = "#ovStory{z-index:60}" +
          "#ovStory .story-box{width:min(640px,100%);max-height:100%;display:flex;flex-direction:column;gap:10px;background:linear-gradient(180deg,#161b29,#10141f);border:1px solid rgba(212,162,78,.28);border-radius:18px;padding:12px;box-shadow:0 20px 52px rgba(0,0,0,.6)}" +
          "#ovStory canvas{width:100%;aspect-ratio:16/9;max-height:56vh;object-fit:contain;border-radius:12px;display:block;background:#0d1019;cursor:pointer}" +
          "#ovStory .story-cap{margin:0;min-height:2.6em;font-size:clamp(14px,3.8vw,18px);line-height:1.35;text-align:center}" +
          "#ovStory .story-top{display:flex;justify-content:space-between;align-items:center;font-size:12px;opacity:.75;gap:8px}" +
          "#ovStory .story-dots{display:flex;gap:5px}#ovStory .story-dots i{width:7px;height:7px;border-radius:50%;background:rgba(226,212,178,.22)}#ovStory .story-dots i.on{background:#d4a24e}" +
          "#ovStory .story-act{display:flex;gap:8px;justify-content:space-between}#ovStory .story-act .btn{min-height:44px}" +
          "#ovStory .story-list{display:flex;flex-wrap:wrap;gap:6px;max-height:50vh;overflow:auto}" +
          "@media (orientation:landscape) and (max-height:560px){#ovStory canvas{max-height:58vh}#ovStory .story-box{width:min(560px,100%);padding:8px;gap:6px}#ovStory .story-cap{min-height:0;font-size:14px}}";
        document.head.appendChild(st);
        var ov = document.createElement("div");
        ov.id = "ovStory"; ov.className = "overlay"; ov.hidden = true;
        ov.setAttribute("role", "dialog"); ov.setAttribute("aria-modal", "true"); ov.setAttribute("aria-label", "Hikâye");
        ov.innerHTML = '<div class="story-box"><div class="story-top"><span id="storyTitle"></span><span class="story-dots" id="storyDots"></span></div>' +
          '<canvas id="storyCanvas" width="640" height="360" aria-hidden="true"></canvas><p class="story-cap" id="storyCap" aria-live="polite"></p>' +
          '<div class="story-list" id="storyList" hidden></div>' +
          '<div class="story-act"><button id="storySkip" class="btn" type="button">Atla</button><button id="storyNext" class="btn btn-gold" type="button">İleri ▶</button></div></div>';
        document.body.appendChild(ov);
        overlays.push("ovStory");
        $("storyNext").addEventListener("click", storyNext);
        $("storySkip").addEventListener("click", function () { storyClose(); });
        $("storyCanvas").addEventListener("click", storyNext);
        document.addEventListener("keydown", function (e) {
          if ($("ovStory").hidden) return;
          if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); storyClose(); }
          else if (e.key === "Enter" || e.key === " " || e.key === "ArrowRight") { e.preventDefault(); e.stopPropagation(); storyNext(); }
        }, true);
      }
      function storyRender() {
        var P = STORYP, key = P.keys[P.i], sc = STORY[key][P.p];
        $("storyTitle").textContent = storyTitle(key);
        $("storyCap").textContent = storyText(sc[1]);
        var dots = $("storyDots"); dots.replaceChildren();
        STORY[key].forEach(function (_, j) { var d = document.createElement("i"); if (j === P.p) d.className = "on"; dots.appendChild(d); });
        var last = P.i === P.keys.length - 1 && P.p === STORY[key].length - 1;
        $("storyNext").textContent = last ? "Devam ▶" : "İleri ▶";
        P.t0 = performance.now();
      }
      function storyLoop(now) {
        var P = STORYP;
        if ($("ovStory").hidden || $("storyCanvas").hidden) { P.raf = 0; return; }
        var c = $("storyCanvas"), dpr = Math.min(2, window.devicePixelRatio || 1), w = Math.round(c.clientWidth * dpr) || 640;
        if (c.width !== w) { c.width = w; c.height = Math.round(w * 9 / 16); }
        try { storyDraw(c, P.keys[P.i], P.p, (now - P.t0) / 1000 + 1); } catch (e) {}
        P.raf = window.requestAnimationFrame(storyLoop);
      }
      // keys: sahne anahtarları; done: kapanınca çağrılır
      function storyShow(keys, done) {
        storyBuild();
        keys = keys.filter(function (k) { return STORY[k]; });
        if (!keys.length) { if (done) done(); return false; }
        var P = STORYP;
        P.keys = keys; P.i = 0; P.p = 0; P.done = done || null;
        $("storyList").hidden = true; $("storyCanvas").hidden = false; $("storyCap").hidden = false; $("storyNext").hidden = false;
        $("storySkip").textContent = "Atla";
        storyRender();
        openOverlay("ovStory");
        $("storyNext").focus({ preventScroll: true });
        if (!P.raf) P.raf = window.requestAnimationFrame(storyLoop);
        keys.forEach(function (k) { storySeen()[k] = 1; });
        saveStore();
        return true;
      }
      function storyNext() {
        var P = STORYP, key = P.keys[P.i];
        if (!key) return storyClose();
        if (P.p < STORY[key].length - 1) P.p += 1;
        else if (P.i < P.keys.length - 1) { P.i += 1; P.p = 0; }
        else return storyClose();
        storyRender();
      }
      function storyClose() {
        var P = STORYP, d = P.done;
        P.done = null; P.keys = [];
        closeOverlay("ovStory");
        if (d) d();
      }
      // "Hikâyeyi yeniden izle": görülen sahnelerin listesi
      function storyList() {
        storyBuild();
        var L = $("storyList"), seen = storySeen();
        L.replaceChildren();
        var any = false;
        STORY_ORDER.forEach(function (k) {
          if (!seen[k]) return;
          any = true;
          var b = document.createElement("button"); b.type = "button"; b.className = "btn"; b.textContent = storyTitle(k);
          b.addEventListener("click", function () { storyShow([k]); });
          L.appendChild(b);
        });
        if (!any) { var p = document.createElement("p"); p.textContent = "Henüz izlenmiş sahne yok. Macera'ya başlayınca açılır."; L.appendChild(p); }
        $("storyTitle").textContent = "Hikâye sahneleri"; $("storyDots").replaceChildren();
        L.hidden = false; $("storyCanvas").hidden = true; $("storyCap").hidden = true; $("storyNext").hidden = true;
        $("storySkip").textContent = "Kapat";
        STORYP.done = null;
        openOverlay("ovStory");
      }
      // test sayfasında (window.__kl) botlar takılmasın diye yalnız __kl.storyTest açıkken oynar
      function storyAllowed(key) {
        if (!storyOn() || storySeen()[key]) return false;
        if (window.__kl && !window.__kl.storyTest) return false;
        if (mazeGame && mazeGame.race) return false;
        if (mazeGame && mazeGame.online && (!mazeGame.online || mazeGame.online.role !== "host")) return false;
        return true;
      }
      function storyCampaign(keys) {
        var enabled = storyOn() && (!(window.__kl) || window.__kl.storyTest);
        if (!enabled) return false;
        var host = typeof online !== "undefined" && online && online.role === "host";
        keys = keys.filter(function (k) { return STORY[k]; });
        var fresh = keys.filter(function (k) { return !storySeen()[k]; });
        if (fresh.length) storyShow(fresh);
        if (host && keys.length && typeof fxPush === "function") fxPush("s", [keys]);
        return Boolean(fresh.length || host && keys.length);
      }
      (function storyInit() {
        if (store.story == null) store.story = true;
        storyBuild();
        // dünya başlangıcı: dünyanın ilk bölümü açılırken
        var baseAdvStart = advStart;
        advStart = function (level) {
          var key = "g" + (11 + Math.floor((level - 101) / 10)) + "a", self = this, args = arguments;
          if ((level - 101) % 10 === 0 && storyAllowed(key) && !(typeof online !== "undefined" && online && online.role)) {
            storyShow([key], function () { baseAdvStart.apply(self, args); });
            return;
          }
          return baseAdvStart.apply(this, arguments);
        };
        if (typeof onlineStartAdv === "function") {
          var baseOnlineStartAdv = onlineStartAdv;
          onlineStartAdv = function (level) {
            var n = Number(level), key = "g" + (11 + Math.floor((n - 101) / 10)) + "a";
            var boundary = n >= 101 && n <= 200 && (n - 101) % 10 === 0;
            var result = baseOnlineStartAdv.apply(this, arguments);
            if (boundary && online && online.role === "host") storyCampaign([key]);
            return result;
          };
        }
        var baseStartCoop = startCoop;
        startCoop = function (level, opts) {
          var n = Number(level), world = Math.ceil(n / 10), key = world === 1 ? "coopIntro" : "c" + world + "a";
          var role = typeof online !== "undefined" && online ? online.role : null;
          var boundary = n >= 1 && n <= 91 && (n - 1) % 10 === 0 && !(opts && opts.race);
          if (boundary && role === "host") {
            var onlineResult = baseStartCoop.apply(this, arguments);
            storyCampaign([key]);
            return onlineResult;
          }
          if (boundary && !role && storyAllowed(key)) {
            var self = this, args = arguments;
            storyShow([key], function () { baseStartCoop.apply(self, args); });
            return;
          }
          return baseStartCoop.apply(this, arguments);
        };
        // dünya sonu (ve 200'de final): sonuç penceresinin üstünde
        var baseFinish = finishMazeLevel;
        finishMazeLevel = function (success) {
          var g = mazeGame, was = g && g.complete;
          var r = baseFinish.apply(this, arguments);
          if (g && g.kind === "adv" && !was && success !== false && g.adv && g.adv.level % 10 === 0) {
            var key = "g" + (11 + Math.floor((g.adv.level - 101) / 10)) + "b";
            var keys = [key].concat(g.adv.level === 200 ? ["final"] : []);
            window.setTimeout(function () { if (mazeGame === g) storyCampaign(keys); }, 900);
          } else if (g && g.kind === "coop" && !g.race && !was && success !== false && g.level % 10 === 0) {
            var coopKey = "c" + Math.ceil(g.level / 10) + "b";
            window.setTimeout(function () { if (mazeGame === g) storyCampaign([coopKey]); }, 900);
          }
          return r;
        };
        var t = $("tglStory");
        function sync() { if (t) t.setAttribute("aria-pressed", String(storyOn())); }
        if (t) t.addEventListener("click", function () { store.story = !storyOn(); saveStore(); sync(); sound(660, .08, "sine"); });
        if ($("btnStoryList")) $("btnStoryList").addEventListener("click", storyList);
        sync();
        window.setTimeout(function () { if (window.__kl) { window.__kl.storyShow = storyShow; window.__kl.storyList = storyList; window.__kl.STORY = STORY; window.__kl.storyP = STORYP; window.__kl.storyCampaign = storyCampaign; } }, 0);
      })();
