      // ===== Labirent: temalı bölümler, ateş & su, engeller =====
      // Her bölüm sonunda kalbin yanında çıkan küçük notlar. İstediğin gibi değiştirebilirsin.
      var MAZE_LOVE_NOTES = [];

      var MAZE_STAGES = [
        { name: "Sisli Bahçe", intro: "Yollar sen yürüdükçe açılır. Gizli 💎 elmaslar +3 saniye kazandırır.", f: { shards: 3 } },
        { name: "Kayıp Anahtar", intro: "Arkadaşına giden kapı kilitli. Önce altın anahtarı bul.", f: { keys: 1, shards: 3 } },
        { name: "Ateş Çiti", intro: "Ateşten kuru geçemezsin! Suya bas, ıslakken alevi söndür.", f: { fires: 1, shards: 3 } },
        { name: "Islak Adımlar", intro: "Islaklık her adımda kurur. Suyu ateşe yakın tut, rotanı planla.", f: { fires: 2, keys: 1, shards: 3 } },
        { name: "Alev Fıskiyeleri", intro: "Izgaralar parlayınca alev püskürür. Sönük anı kolla, öyle geç.", f: { vents: 3, fires: 1, shards: 3 } },
        { name: "Ateş Ruhları", intro: "Yan yollarda gezinen ateş ruhlarına değme. Islaksan onları söndürürsün.", f: { wisps: 2, fires: 1, keys: 1, shards: 3 } },
        { name: "Buzlu Patika", intro: "Buzda kayarsın, bir şeye çarpana kadar duramazsın.", f: { ice: 2, vents: 2, fires: 1, shards: 3 } },
        { name: "Mor Portallar", intro: "Çıkmazların sonundaki mor girdaplar seni yolun ilerisine fırlatır.", f: { portals: 1, keys: 1, wisps: 2, vents: 2, shards: 3 } },
        { name: "Gölge Bahçe", intro: "Fener kısıldı. Ruhlar, fıskiyeler ve alevler karanlıkta bekliyor.", f: { wisps: 3, vents: 3, fires: 2, ice: 1, shards: 3 }, darker: true },
        { name: "Kalbin Kalesi", intro: "Son sınav: iki kapı, ateş, su, ruhlar ve buz. Arkadaşın seni bekliyor.", f: { keys: 2, fires: 2, vents: 3, wisps: 3, ice: 1, portals: 1, shards: 3 }, darker: true },
        { name: "Kristal Mağara", intro: "Mor kristal kapılar, plakaya basınca kısa bir süre açılır. Acele et!", f: { plates: 1, shards: 3 }, world: 2 },
        { name: "Işık Kristali", intro: "Parlayan kristal fenerini büyütür. Kristal kapıya yetiş!", f: { crystals: 2, plates: 1, fires: 1, shards: 3 }, world: 2 },
        { name: "Gölge Avcısı", intro: "Bir gölge seni kovalıyor! Değmesine izin verme; ışık onu dondurur.", f: { shadows: 1, crystals: 1, keys: 1, shards: 3 }, world: 2 },
        { name: "Zamanla Yarış", intro: "İki kristal kapı, alev fıskiyeleri ve geri sayan kum saati.", f: { plates: 2, vents: 3, shards: 3 }, world: 2 },
        { name: "Donmuş Alevler", intro: "Buzda kayarken ateşi ve kapıları unutma.", f: { ice: 2, fires: 2, plates: 1, crystals: 1, shards: 3 }, world: 2 },
        { name: "Gölgeler Ordusu", intro: "Gölgeler ve ruhlar bir arada. Kristalleri akıllıca kullan.", f: { shadows: 2, wisps: 2, crystals: 2, shards: 3 }, world: 2 },
        { name: "Portal Labirenti", intro: "Portallar, kristal kapılar ve peşindeki bir gölge.", f: { portals: 1, plates: 2, keys: 1, shadows: 1, shards: 3 }, world: 2 },
        { name: "Sessiz Karanlık", intro: "Fener çok zayıf. Gölgeler karanlıkta seni arıyor.", f: { shadows: 2, vents: 3, fires: 2, crystals: 2, shards: 3 }, darker: true, world: 2 },
        { name: "Kristal Fırtına", intro: "Buz, ruhlar, kapılar ve alev: hepsi birden.", f: { plates: 2, ice: 2, wisps: 3, keys: 1, fires: 1, crystals: 1, shards: 3 }, world: 2 },
        { name: "Mağaranın Sırrı", intro: "Mağaranın son sınavı. Kristallerin sırrı seni bekliyor.", f: { keys: 2, fires: 2, plates: 2, shadows: 2, vents: 3, wisps: 2, ice: 1, portals: 1, crystals: 2, shards: 3 }, darker: true, world: 2 }
      ];

      // ===== 10 dünya × 10 bölüm =====
      var MAZE_WORLDS = [
        { id: 1, name: "Kayıp Tapınak", short: "Tapınak", icon: "🔥", theme: "temple" },
        { id: 2, name: "Kristal Mağara", short: "Mağara", icon: "🔮", theme: "crystal" },
        { id: 3, name: "İkimiz Bir Arada", short: "İkimiz", icon: "👫", theme: "duo" },
        { id: 4, name: "Rock Sahnesi", short: "Rock", icon: "🎸", theme: "rock" },
        { id: 5, name: "Şehir Sokakları", short: "Şehir", icon: "🐈", theme: "sehir" },
        { id: 6, name: "Buz Krallığı", short: "Buz", icon: "❄️", theme: "ice" },
        { id: 7, name: "Gölge Ormanı", short: "Orman", icon: "🌲", theme: "forest" },
        { id: 8, name: "Portal Kulesi", short: "Kule", icon: "🌀", theme: "portal" },
        { id: 9, name: "Kaos Labirenti", short: "Kaos", icon: "⚡", theme: "chaos" },
        { id: 10, name: "Yıldız Şenliği", short: "Yıldız", icon: "⭐", theme: "heart" }
      ];
      function S(name, intro, f, extra) {
        var stage = { name: name, intro: intro, f: f };
        if (extra) Object.keys(extra).forEach(function (k) { stage[k] = extra[k]; });
        if (!("shards" in stage.f)) stage.f.shards = 3;
        return stage;
      }
      var D = { duo: true };
      var DD = { duo: true, darker: true };
      var DK = { darker: true };
      MAZE_STAGES = MAZE_STAGES.concat([
        // Dünya 3 · İkimiz Bir Arada
        S("İlk Buluşma", "Güneş ve Bulut birlikte! İkisi de kalbin üstünde buluşunca bölüm biter.", {}, D),
        S("Ateşin Efendisi", "Güneş ateşten etkilenmez. Bulut ise önce suya basıp ıslanmalı.", { fires: 1 }, D),
        S("Buz Bloğu", "Mavi buz bloklarını yalnızca Güneş eritebilir. Güneş önden gitsin!", { iceblocks: 1 }, D),
        S("Birlikte Güçlüyüz", "Pembe kapı, biri pembe plakada beklerken açılır. Sırayla geçin.", { hgates: 1 }, D),
        S("Kıvılcım ve Damla", "Güneş ateşe, Bulut suya hükmeder. Güneş suya giremez!", { fires: 2, iceblocks: 1 }, D),
        S("El Ele", "Anahtar ortak çantaya girer. Pembe kapıyı da unutmayın.", { hgates: 1, keys: 1 }, D),
        S("Ruhlar Güneş'i Sever", "Ateş ruhları Güneş'e dokunamaz ama Bulut'u yakar.", { wisps: 2, hgates: 1 }, D),
        S("Sıcak Soğuk", "Buz blokları, alevler ve fıskiyeler bir arada.", { fires: 1, iceblocks: 2, vents: 2 }, D),
        S("Çift Kapı", "İki pembe kapı: birbirinize kapı tutun.", { hgates: 2, fires: 1 }, D),
        S("Yıldız Buluşması", "Dünyanın son sınavı. Birlikte yıldıza!", { hgates: 1, fires: 2, iceblocks: 1, keys: 1, wisps: 1 }, D),
        // Dünya 4 · Rock Sahnesi
        S("Ses Kontrolü", "Sahneye hoş geldin! Penayı bul, amfi kapısını aç.", { keys: 1, vents: 2 }),
        S("Distorsiyon", "Sahne fıskiyeleri alev püskürtüyor! Aralarından geç.", { vents: 3, fires: 1 }),
        S("Gitar Solosu", "İki pena, iki amfi kapısı. Elektro gitarları da topla!", { keys: 2, wisps: 1 }),
        S("Sahne Arkası", "Güneş ve Bulut kuliste. Pembe plakada birbirinizi bekleyin.", { hgates: 1, vents: 2 }, D),
        S("Amfi Duvarı", "Pena, kum saati plakası ve sahne fıskiyeleri.", { keys: 1, plates: 1, vents: 2 }),
        S("Bis!", "Seyirci bir şarkı daha istiyor!", { wisps: 2, vents: 3, keys: 1 }),
        S("Kulis Kartı", "İkiniz de sahneye çıkmalısınız. Penalar ortak!", { keys: 2, hgates: 1, fires: 1 }, D),
        S("Kalabalık", "Kalabalıkta bir gölge seni kovalıyor!", { shadows: 1, vents: 3, crystals: 1 }),
        S("Güçlü Akor", "İki kristal kapı, fıskiyeler ve pena.", { plates: 2, vents: 3, keys: 1 }),
        S("Rock Yıldızı", "Büyük final konseri: ikiniz birlikte!", { hgates: 2, vents: 3, keys: 1, wisps: 1 }, D),
        // Dünya 5 · Şehir Sokakları
        S("Meydan", "Şehre hoş geldin! Boncuk ve Minnoş sokaklarda kayboldu, onları bul.", { keys: 1, cats: 1 }),
        S("Uzun Cadde", "Kalabalık caddede alevlere dikkat.", { fires: 1, vents: 2, cats: 1 }),
        S("Göl Parkı", "Parkın gölünde buz tutmuş patikalar.", { ice: 1, plates: 1, cats: 1 }),
        S("Metro İstasyonu", "Bilet kartıyla turnikeleri aç.", { hgates: 1, keys: 1, cats: 1 }, D),
        S("Saat Kulesi", "Saat kulesinin önünden geçerken zamanla yarış.", { plates: 2, wisps: 1, cats: 1 }),
        S("Kütüphane", "Kütüphanenin koridorları labirent gibi. İki kart, iki turnike.", { keys: 2, vents: 2, cats: 1 }),
        S("Çarşı", "Güneş buzu eritsin, Bulut alevi söndürsün.", { fires: 2, iceblocks: 1, hgates: 1, cats: 1 }, D),
        S("Gece Parkı", "Akşam oldu, parkta gölgeler dolaşıyor.", { portals: 1, shadows: 1, crystals: 1, cats: 1 }),
        S("Eski Sokaklar", "Tarihi sokaklarda ruhlar ve alevler.", { plates: 1, fires: 1, wisps: 2, cats: 1 }),
        S("Şehrin Kalbi", "Şehrin kalbinde birlikte yürüyüş.", { hgates: 1, plates: 1, fires: 1, keys: 1, cats: 1 }, D),
        // Dünya 6 · Buz Krallığı
        S("Kar Taneleri", "Buz krallığına hoş geldin. Kayarak ilerle!", { ice: 2 }),
        S("Kayan Yollar", "Buzun üstünde anahtarı kaçırma.", { ice: 3, keys: 1 }),
        S("Donmuş Göl", "Güneş buz bloklarını eritir, ikiniz de kayarsınız.", { ice: 2, iceblocks: 2 }, D),
        S("Buz Sarayı", "Kristal kapıya kayarak yetiş!", { ice: 3, plates: 1 }),
        S("Kutup Işığı", "Kutup ışığı gölgeleri dondurur.", { ice: 2, crystals: 2, shadows: 1 }),
        S("Çığ", "Buz blokları ve pembe kapı. Takım çalışması!", { iceblocks: 2, hgates: 1, ice: 2 }, D),
        S("Buz Ateşi", "Buz ve ateş aynı koridorda.", { ice: 2, fires: 2, vents: 2 }),
        S("Kristal Buz", "İki kristal kapı, kaygan zemin.", { ice: 3, plates: 2 }),
        S("Soğuk Rüzgâr", "Ruhlar buzda dans ediyor.", { ice: 3, wisps: 2, hgates: 1 }, D),
        S("Buz Kraliçesi", "Krallığın son kapısı.", { ice: 3, keys: 2, fires: 1, plates: 1 }),
        // Dünya 7 · Gölge Ormanı
        S("Ağaçlar Arası", "Ormanda bir gölge uyuyor. Uyandırma!", { shadows: 1, crystals: 1 }),
        S("Fısıltılar", "Ağaçların arasından alev fışkırıyor.", { shadows: 1, vents: 2 }),
        S("Ateş Böcekleri", "İkiniz birlikte ormanda. Gölgeler ikinizi de kovalar.", { shadows: 1, hgates: 1 }, D),
        S("Karanlık Patika", "Fener çok zayıf. Kristalleri bul.", { shadows: 2, crystals: 2 }, DK),
        S("Yaşlı Meşe", "Meşenin kökleri arasında iki anahtar.", { shadows: 1, keys: 2 }),
        S("Kayıp Fener", "Güneş önden buzu eritsin, Bulut alevi söndürsün.", { shadows: 2, fires: 1, iceblocks: 1 }, DD),
        S("Gece Yarısı", "Ruhlar ve gölgeler aynı gecede.", { shadows: 2, wisps: 2, crystals: 1 }, DK),
        S("Sis Kapısı", "Plakaya bas, kristal kapılar kısa süre açılsın.", { shadows: 2, plates: 2 }),
        S("Gölge Kral", "Gölge kralın kapısı: birlikte!", { shadows: 2, hgates: 1, keys: 1 }, DD),
        S("Orman Kalbi", "Ormanın kalbi seni bekliyor.", { shadows: 3, crystals: 2, fires: 1, vents: 2 }, DK),
        // Dünya 8 · Portal Kulesi
        S("Kule Girişi", "Çıkmazlardaki girdaplar seni yukarı fırlatır.", { portals: 1, keys: 1 }),
        S("Mor Kat", "Girdap ve kum saati.", { portals: 1, plates: 1 }),
        S("İkiz Girdap", "Portallar ikiniz için de çalışır.", { portals: 1, hgates: 1 }, D),
        S("Asansör", "Fıskiyeli asansör katı.", { portals: 1, vents: 3 }),
        S("Yıldız Odası", "Yıldızlar ve ruhlar.", { portals: 1, wisps: 2, crystals: 1 }),
        S("Ayna Koridoru", "Ayna koridorunda ateş ve buz.", { portals: 1, fires: 2, iceblocks: 1 }, D),
        S("Zaman Kapısı", "Kum saati ve gölge.", { portals: 1, plates: 2, shadows: 1 }),
        S("Kule Tepesi", "Buzlu basamaklar ve iki anahtar.", { portals: 1, keys: 2, ice: 2 }),
        S("Gök Köprüsü", "İki pembe kapılı köprü.", { portals: 1, hgates: 2 }, D),
        S("Kulenin Sırrı", "Kulenin en tepesi.", { portals: 1, keys: 1, plates: 1, vents: 3, shadows: 1 }),
        // Dünya 9 · Kaos Labirenti
        S("Karmaşa", "Her şey bir arada. Sakin ol!", { keys: 1, fires: 1, vents: 2, wisps: 1 }),
        S("Dört Element", "Ateş, su, buz ve ışık.", { fires: 2, ice: 2, crystals: 1, plates: 1 }),
        S("Fırtına", "İkiniz fırtınanın ortasında.", { hgates: 1, fires: 2, iceblocks: 1, wisps: 2 }, D),
        S("Sonsuz Koridor", "Upuzun koridorlar, kristal kapılar.", { plates: 2, keys: 2, vents: 3 }),
        S("Ters Yüz", "Gölgeler ve portallar.", { portals: 1, shadows: 2, hgates: 1 }, D),
        S("Ateş Çemberi", "Alevlerle çevrili.", { fires: 3, vents: 4, wisps: 2 }),
        S("Labirent Ustası", "Ustalık sınavı: ikiniz birlikte.", { hgates: 2, iceblocks: 1, keys: 1, fires: 1 }, D),
        S("Gece ve Gündüz", "Işık ve karanlık.", { shadows: 2, crystals: 2, plates: 2 }, DK),
        S("Son Hazırlık", "Final öncesi son prova.", { hgates: 2, fires: 2, iceblocks: 2, vents: 2 }, D),
        S("Kaosun Kalbi", "Kaosun tam ortası.", { keys: 2, fires: 2, plates: 2, shadows: 2, vents: 3, wisps: 2, ice: 1 }, DK),
        // Dünya 10 · Festival Kalbi
        S("Festival Sabahı", "Bugün festival günü… Meydana giden yol başlıyor.", { keys: 1, fires: 1 }),
        S("Balonlar", "Balonlar uçmadan kristal kapılara yetiş.", { plates: 2, vents: 2 }),
        S("Şeker Kokusu", "Güneş ve Bulut şekerlemelerin peşinde!", { hgates: 1, fires: 2, iceblocks: 1 }, D),
        S("Fenerler Yanıyor", "Fenerler alev aldı! Suyla dikkatli ol.", { fires: 3, vents: 3 }),
        S("Sürpriz Kutusu", "Kutuların anahtarları saklanmış.", { keys: 2, plates: 1, shadows: 1 }),
        S("Konfeti Yağmuru", "Konfetiler arasında ruhlar dans ediyor.", { wisps: 3, crystals: 2, ice: 2 }),
        S("Festival Gecesi", "Festival başlıyor: ikiniz de davetlisiniz!", { hgates: 2, keys: 1, fires: 1 }, D),
        S("Dilek Tut", "Gözlerini kapat ve bir dilek tut.", { shadows: 2, crystals: 2, plates: 2, fires: 1 }, DK),
        S("Gece Yarısı Dansı", "Son dans birlikte.", { hgates: 2, iceblocks: 2, fires: 2, wisps: 1 }, D),
        S("Son Kapı", "Yüzüncü bölüm. Kalbe birlikte ulaşın… büyük final seni bekliyor.", { hgates: 2, keys: 2, fires: 2, iceblocks: 1, plates: 1, vents: 3, shadows: 1 }, DD)
      ]);
      // Dünya 1-2'deki portal bölümleri ve tüm dünyalar için tema
      MAZE_STAGES.forEach(function (stage, i) {
        var world = MAZE_WORLDS[Math.floor(i / 10)];
        stage.world = world.id;
        stage.theme = world.theme;
      });



      var MAZE_TUNING = {
        easy: { extra: 0, wetSteps: 9, ventCycle: 2800, ventOn: .36, wispStep: 760, moveFactor: 2.1, timeFactor: 1.35, burnPenalty: 2, burnTime: 2, plateTime: 11, plateSteps: 9, shadowStep: 1100, boostSteps: 24 },
        medium: { extra: 1, wetSteps: 7, ventCycle: 2300, ventOn: .44, wispStep: 560, moveFactor: 1.75, timeFactor: 1.15, burnPenalty: 4, burnTime: 3, plateTime: 8, plateSteps: 8, shadowStep: 900, boostSteps: 18 },
        hard: { extra: 2, wetSteps: 5, ventCycle: 1900, ventOn: .5, wispStep: 430, moveFactor: 1.45, timeFactor: 1, burnPenalty: 7, burnTime: 4, plateTime: 6, plateSteps: 6, shadowStep: 760, boostSteps: 14 }
      };

      var mazeWorldTimerId = null;
      var MAZE_DIRS = [{ x: 0, y: -1 }, { x: 1, y: 0 }, { x: 0, y: 1 }, { x: -1, y: 0 }];
      // Rastgele bölüm üretiminde oynanabilirlik ve fizik doğrulama sözleşmesi (`plan/OYNANIS_STANDARTLARI.md`).
      // Yol uzunluğu, dönüş zenginliği, yan kol zorunluluğu ve gerçek fizik geçilebilirliği garanti altına alınır.
      var GAMEPLAY_STANDARDS = {
        minKeyGatePathGap: 5,
        minKeyGateBfsDist: 7,
        minKeyGateManhattan: 3,
        minLeverDoorPathGap: 5,
        minLeverDoorBfsDist: 7,
        minGoldKeyChestDistance: 8,
        minGoalPath: 10,
        minGoalPathHardFloor: 18,
        minPathTurns: 5,
        maxMandatoryDensity: .42,
        maxStartHazardDistance: 3,
        minCollectibleBranches: 2,
        qualityAttempts: 48
      };
      function minGoalPathFor(level, mode) {
        if (level <= 1) return 8;
        if (level === 2) return 10;
        return mode === "hard" ? 26 : (mode === "medium" ? 22 : 18);
      }

      function getMazeStage(level) {
        return MAZE_STAGES[Math.max(0, Math.min(MAZE_STAGES.length - 1, (Number(level) || 1) - 1))];
      }

      function getMazeTuning(mode) {
        return MAZE_TUNING[mode] || MAZE_TUNING.easy;
      }

      function mazeKey(x, y) { return x + "," + y; }

      function mazeObjAt(x, y) {
        return mazeGame && mazeGame.objects ? mazeGame.objects[mazeKey(x, y)] || null : null;
      }

      function mazeShuffle(list) {
        var copy = list.slice();
        for (var i = copy.length - 1; i > 0; i -= 1) {
          var j = Math.floor(Math.random() * (i + 1));
          var t = copy[i]; copy[i] = copy[j]; copy[j] = t;
        }
        return copy;
      }

      // Çözülebilir bölüm planı: mükemmel labirentte başlangıç→kalp yolu tek olduğundan
      // her engelin gerektirdiği eşya (anahtar/su) engelden ÖNCE ulaşılabilen bir yere konur.
      function planMazeStage(grid, start, goal, level, mode) {
        var size = grid.length;
        var stage = getMazeStage(level);
        var tuning = getMazeTuning(mode);
        var extra = tuning.extra;
        function count(base, bonus) { return base > 0 ? base + Math.floor(extra * (bonus || 0)) : 0; }
        var want = {
          keys: Math.min(2, count(stage.f.keys || 0, .5)),
          fires: count(stage.f.fires || 0, .5),
          vents: count(stage.f.vents || 0, 1),
          wisps: count(stage.f.wisps || 0, .5),
          ice: count(stage.f.ice || 0, .5),
          portals: stage.f.portals || 0,
          plates: Math.min(3, count(stage.f.plates || 0, .5)),
          crystals: stage.f.crystals || 0,
          shadows: count(stage.f.shadows || 0, .5),
          hgates: stage.duo ? (stage.f.hgates || 0) : 0,
          iceblocks: stage.duo ? (stage.f.iceblocks || 0) : 0,
          guitar: 1,
          dye: level % 3 === 0 ? 1 : 0,
          cats: stage.f.cats || (level % 4 === 2 ? 1 : 0),
          dogs: level % 5 === 4 ? 1 : 0,
          chests: level >= 3 ? (level % 2 === 1 ? 1 : 0) + (level >= 40 && level % 10 === 6 ? 1 : 0) : 0,
          boots: level >= 8 && level % 3 === 1 ? 1 : 0,
          levers: level >= 15 ? (level >= 55 && level % 2 === 0 ? 2 : 1) : 0,
          belts: level >= 25 ? (level >= 65 ? 2 : 1) : 0,
          bugs: level >= 30 && level % 3 !== 1 ? 1 : 0,
          poison: level >= 20 ? (level >= 60 ? 2 : 1) : 0,
          shards: stage.f.shards || 0
        };
        var duo = Boolean(stage.duo);
        function open(x, y) { return grid[y] && grid[y][x] === 0; }
        var prev = {};
        prev[mazeKey(start.x, start.y)] = null;
        var queue = [start];
        for (var qi = 0; qi < queue.length; qi += 1) {
          var c = queue[qi];
          if (c.x === goal.x && c.y === goal.y) break;
          MAZE_DIRS.forEach(function (d) {
            var nx = c.x + d.x, ny = c.y + d.y, k = mazeKey(nx, ny);
            if (open(nx, ny) && !(k in prev)) { prev[k] = c; queue.push({ x: nx, y: ny }); }
          });
        }
        var path = [];
        var cursor = { x: goal.x, y: goal.y };
        while (cursor) { path.unshift(cursor); cursor = prev[mazeKey(cursor.x, cursor.y)]; }
        var L = path.length;
        var info = {};
        var bq = [];
        path.forEach(function (cell, index) { info[mazeKey(cell.x, cell.y)] = { attach: index, depth: 0, x: cell.x, y: cell.y, onPath: true }; bq.push(cell); });
        for (var bi = 0; bi < bq.length; bi += 1) {
          var cur = bq[bi];
          var ci = info[mazeKey(cur.x, cur.y)];
          MAZE_DIRS.forEach(function (d) {
            var nx = cur.x + d.x, ny = cur.y + d.y, k = mazeKey(nx, ny);
            if (open(nx, ny) && !info[k]) { info[k] = { attach: ci.attach, depth: ci.depth + 1, x: nx, y: ny, onPath: false }; bq.push({ x: nx, y: ny }); }
          });
        }
        var cellsInfo = Object.keys(info).map(function (k) { return info[k]; });
        var objects = {}, lavaLand = {}, iceGuard = {};
        function openCount(x, y) {
          var n = 0;
          for (var di = 0; di < 4; di += 1) if (open(x + MAZE_DIRS[di].x, y + MAZE_DIRS[di].y)) n += 1;
          return n;
        }
        function bfsDist(ax, ay, bx, by) {
          if (ax === bx && ay === by) return 0;
          var q = [[ax, ay, 0]], seen = {}, tk = mazeKey(bx, by);
          seen[mazeKey(ax, ay)] = true;
          for (var qi = 0; qi < q.length; qi += 1) {
            var c = q[qi];
            for (var di = 0; di < 4; di += 1) {
              var d = MAZE_DIRS[di], nx = c[0] + d.x, ny = c[1] + d.y, nk = mazeKey(nx, ny);
              if (!open(nx, ny) || seen[nk]) continue;
              if (nk === tk) return c[2] + 1;
              seen[nk] = true;
              q.push([nx, ny, c[2] + 1]);
            }
          }
          return 0;
        }
        function manhattan(a, b) { return Math.abs(a.x - b.x) + Math.abs(a.y - b.y); }
        function reserved(x, y) {
          var k = mazeKey(x, y);
          return Boolean(objects[k]) || Boolean(iceGuard[k]) || (x === start.x && y === start.y) || (x === goal.x && y === goal.y);
        }
        function isDeadEnd(cell) {
          return MAZE_DIRS.reduce(function (n, d) { return n + (open(cell.x + d.x, cell.y + d.y) ? 1 : 0); }, 0) === 1;
        }
        var required = L - 1;
        var detours = 0;

        // Zorunlu engeller (kapı / ateş) yol üzerinde sırayla
        var mandatory = [];
        for (var gk = 0; gk < want.keys; gk += 1) mandatory.push("gate");
        for (var fk = 0; fk < want.fires; fk += 1) mandatory.push("fire");
        for (var tk = 0; tk < want.plates; tk += 1) mandatory.push("tgate");
        for (var hk = 0; hk < want.hgates; hk += 1) mandatory.push("hgate");
        for (var ik = 0; ik < want.iceblocks; ik += 1) mandatory.push("iceblock");
        for (var lk = 0; lk < want.levers; lk += 1) mandatory.push("ldoor");
        var KEY_COLORS = ["red", "blue", "yellow"], LEVER_COLORS = ["green", "purple"];
        var gateNo = 0, leverNo = 0, hgateNo = 0;
        mandatory = mazeShuffle(mandatory);
        var lo = Math.min(L - 4, level >= 3 ? 4 : 3), hi = L - 2;
        var minGap = level >= 3 ? GAMEPLAY_STANDARDS.minKeyGatePathGap : 3;
        var minBfs = level >= 3 ? GAMEPLAY_STANDARDS.minKeyGateBfsDist : 4;
        var minMan = level >= 3 ? GAMEPLAY_STANDARDS.minKeyGateManhattan : 2;
        var minLvGap = level >= 3 ? GAMEPLAY_STANDARDS.minLeverDoorPathGap : 3;
        var minLvBfs = level >= 3 ? GAMEPLAY_STANDARDS.minLeverDoorBfsDist : 4;
        var slots = [];
        var lastSlot = lo - 3;
        for (var m = 0; m < mandatory.length; m += 1) {
          var ideal = Math.round(lo + (m + 1) * (hi - lo) / (mandatory.length + 1)) + Math.floor(Math.random() * 3) - 1;
          var slot = Math.max(lastSlot + 3, Math.min(hi, ideal));
          if (slot > hi || slot < lo) continue;
          slots.push({ type: mandatory[m], index: slot });
          lastSlot = slot;
        }
        var lastMandatory = 0;
        var prevPlaced = 0;
        var keyGatePairs = [], leverDoorPairs = [];
        function findOffPathKeyCell(doorIdx, gapReq, bfsReq, manReq) {
          var doorCell = path[doorIdx];
          var cands = cellsInfo.filter(function (ci2) {
            return !ci2.onPath && ci2.attach <= doorIdx - gapReq && ci2.attach > prevPlaced && ci2.attach > 0 && !reserved(ci2.x, ci2.y)
              && bfsDist(ci2.x, ci2.y, doorCell.x, doorCell.y) >= bfsReq && manhattan(ci2, doorCell) >= manReq;
          });
          if (!cands.length) return null;
          var maxDepth = cands.reduce(function (a, b) { return Math.max(a, b.depth); }, 0);
          var deep2 = cands.filter(function (ci2) { return ci2.depth >= Math.max(2, Math.ceil(maxDepth * .6)) && isDeadEnd(ci2); });
          var deep1 = deep2.length ? deep2 : cands.filter(function (ci2) { return ci2.depth >= 2 || isDeadEnd(ci2); });
          var pool = deep1.length ? deep1 : cands;
          return pool[Math.floor(Math.random() * pool.length)];
        }
        slots.forEach(function (s) {
          var cell = path[s.index];
          if (reserved(cell.x, cell.y)) return;
          if (s.type === "gate") {
            var gateIdx = s.index;
            var keyCell = findOffPathKeyCell(gateIdx, minGap, minBfs, minMan);
            if (!keyCell) {
              var sIdxG = slots.indexOf(s), maxScanG = sIdxG >= 0 && slots[sIdxG + 1] ? slots[sIdxG + 1].index - 2 : hi;
              for (var jg = Math.max(gateIdx + 1, prevPlaced + minGap + 1); jg <= maxScanG && !keyCell; jg += 1) {
                if (reserved(path[jg].x, path[jg].y)) continue;
                var candG = findOffPathKeyCell(jg, minGap, minBfs, minMan);
                if (candG) { gateIdx = jg; cell = path[jg]; s.index = jg; keyCell = candG; }
              }
            }
            if (!keyCell) return;
            var kc = level >= 10 ? KEY_COLORS[gateNo % KEY_COLORS.length] : "any";
            gateNo += 1;
            objects[mazeKey(keyCell.x, keyCell.y)] = { type: "key", c: kc };
            objects[mazeKey(cell.x, cell.y)] = { type: "gate", open: false, c: kc };
            keyGatePairs.push({ key: keyCell, gate: info[mazeKey(cell.x, cell.y)], bfs: bfsDist(keyCell.x, keyCell.y, cell.x, cell.y), manhattan: manhattan(keyCell, cell) });
            detours += keyCell.depth * 2;
            lastMandatory = Math.max(lastMandatory, gateIdx);
            prevPlaced = gateIdx;
          } else if (s.type === "ldoor") {
            var lvIdx = s.index;
            var lvCell = findOffPathKeyCell(lvIdx, minLvGap, minLvBfs, minMan);
            if (!lvCell) {
              var sIdx = slots.indexOf(s), nextIdx = sIdx >= 0 && slots[sIdx + 1] ? slots[sIdx + 1].index - 2 : hi;
              for (var jj = Math.max(lvIdx + 1, prevPlaced + minLvGap + 1); jj <= nextIdx && jj <= hi && !lvCell; jj += 1) {
                if (reserved(path[jj].x, path[jj].y)) continue;
                var candL = findOffPathKeyCell(jj, minLvGap, minLvBfs, minMan);
                if (candL) { lvIdx = jj; cell = path[jj]; s.index = jj; lvCell = candL; }
              }
            }
            if (!lvCell) return;
            var lc2 = LEVER_COLORS[leverNo % LEVER_COLORS.length];
            leverNo += 1;
            objects[mazeKey(lvCell.x, lvCell.y)] = { type: "lever", c: lc2, on: false };
            objects[mazeKey(cell.x, cell.y)] = { type: "ldoor", c: lc2, open: false };
            leverDoorPairs.push({ lever: lvCell, door: info[mazeKey(cell.x, cell.y)], bfs: bfsDist(lvCell.x, lvCell.y, cell.x, cell.y), manhattan: manhattan(lvCell, cell) });
            detours += lvCell.depth * 2;
            lastMandatory = Math.max(lastMandatory, lvIdx);
            prevPlaced = lvIdx;
          } else if (s.type === "iceblock") {
            objects[mazeKey(cell.x, cell.y)] = { type: "iceblock" };
            lastMandatory = Math.max(lastMandatory, s.index);
            prevPlaced = s.index;
          } else if (s.type === "hgate") {
            var p1pool = cellsInfo.filter(function (ci2) { return !ci2.onPath && ci2.attach > prevPlaced && ci2.attach < s.index && ci2.depth <= 6 && !reserved(ci2.x, ci2.y); });
            var p1 = p1pool.length ? p1pool[Math.floor(Math.random() * p1pool.length)] : null;
            if (!p1 && s.index - 1 > prevPlaced && !reserved(path[s.index - 1].x, path[s.index - 1].y)) p1 = info[mazeKey(path[s.index - 1].x, path[s.index - 1].y)];
            var p2pool = cellsInfo.filter(function (ci2) { return !ci2.onPath && ci2.attach > s.index && ci2.attach <= s.index + 2 && ci2.depth <= 6 && !reserved(ci2.x, ci2.y); });
            var p2 = p2pool.length ? p2pool[Math.floor(Math.random() * p2pool.length)] : null;
            if (!p2 && s.index + 1 < L - 1 && !reserved(path[s.index + 1].x, path[s.index + 1].y)) p2 = info[mazeKey(path[s.index + 1].x, path[s.index + 1].y)];
            if (!p1 || !p2 || (p1.x === p2.x && p1.y === p2.y)) return;
            // Her pembe kapının kendi iki plakası var (biri önünde, biri ardında): kutu yalnız kendi kapısını açık tutar
            hgateNo += 1;
            objects[mazeKey(p1.x, p1.y)] = { type: "hplate", g: hgateNo };
            objects[mazeKey(p2.x, p2.y)] = { type: "hplate", g: hgateNo };
            objects[mazeKey(cell.x, cell.y)] = { type: "hgate", open: false, g: hgateNo };
            detours += (p1.depth + p2.depth) * 2 + 4;
            lastMandatory = Math.max(lastMandatory, s.index);
            prevPlaced = s.index;
          } else if (s.type === "tgate") {
            var plateCandidates = cellsInfo.filter(function (ci2) {
              if (ci2.attach >= s.index || ci2.attach < 1 || ci2.attach <= prevPlaced || reserved(ci2.x, ci2.y)) return false;
              var dist = ci2.depth + (s.index - ci2.attach);
              return dist >= 2 && dist <= tuning.plateSteps;
            });
            var branchPlates = plateCandidates.filter(function (ci2) { return !ci2.onPath; });
            var ppool = branchPlates.length ? branchPlates : plateCandidates;
            if (!ppool.length) return;
            var plateCell = ppool[Math.floor(Math.random() * ppool.length)];
            objects[mazeKey(plateCell.x, plateCell.y)] = { type: "plate" };
            objects[mazeKey(cell.x, cell.y)] = { type: "tgate", open: false, openUntil: 0 };
            detours += plateCell.depth * 2;
            lastMandatory = Math.max(lastMandatory, s.index);
            prevPlaced = s.index;
          } else {
            var wet = tuning.wetSteps;
            var waterCandidates = cellsInfo.filter(function (ci2) {
              if (ci2.attach >= s.index || ci2.attach < 1 || ci2.attach <= prevPlaced || reserved(ci2.x, ci2.y)) return false;
              if (duo && (ci2.onPath || !isDeadEnd(ci2))) return false;
              var dist = ci2.depth + (s.index - ci2.attach);
              return dist >= 2 && dist <= wet - 1;
            });
            var branchWater = waterCandidates.filter(function (ci2) { return !ci2.onPath; });
            var wpool = branchWater.length ? branchWater : waterCandidates;
            if (!wpool.length && duo) {
              var bucketPool = cellsInfo.filter(function (ci2) { return ci2.attach > prevPlaced && ci2.attach < s.index && ci2.attach >= 1 && !reserved(ci2.x, ci2.y); });
              var branchBuckets = bucketPool.filter(function (ci2) { return !ci2.onPath; });
              var bpool = branchBuckets.length ? branchBuckets : bucketPool;
              if (!bpool.length) return;
              var bucketCell = bpool[Math.floor(Math.random() * bpool.length)];
              objects[mazeKey(bucketCell.x, bucketCell.y)] = { type: "bucket" };
              objects[mazeKey(cell.x, cell.y)] = { type: "fire" };
              detours += bucketCell.depth * 2 + 2;
              lastMandatory = Math.max(lastMandatory, s.index);
              prevPlaced = s.index;
              return;
            }
            if (!wpool.length) return;
            var waterCell = wpool[Math.floor(Math.random() * wpool.length)];
            objects[mazeKey(waterCell.x, waterCell.y)] = { type: "water" };
            objects[mazeKey(cell.x, cell.y)] = { type: "fire" };
            detours += waterCell.depth * 2 + 1;
            lastMandatory = Math.max(lastMandatory, s.index);
            prevPlaced = s.index;
          }
        });

        // Alev fıskiyeleri: yol üzerinde, birbirinden aralıklı
        var vents = [];
        var ventSpots = mazeShuffle(path.slice(3, L - 1).map(function (cell, i) { return { cell: cell, index: i + 3 }; }));
        ventSpots.forEach(function (spot) {
          if (vents.length >= want.vents || reserved(spot.cell.x, spot.cell.y)) return;
          if (vents.some(function (v) { return Math.abs(v.index - spot.index) < 2; })) return;
          var phase = Math.floor(Math.random() * tuning.ventCycle);
          objects[mazeKey(spot.cell.x, spot.cell.y)] = { type: "vent" };
          vents.push({ x: spot.cell.x, y: spot.cell.y, index: spot.index, phase: phase, state: "off" });
        });

        // Buz: yalnız iki yanı duvarlı (kavşaksız) düz koridorlarda; giriş/çıkış karosu temiz zemin kalır
        var iceRuns = 0;
        var straight = [];
        for (var si = 2; si < L - 2; si += 1) {
          var a = path[si - 1], b = path[si], n2 = path[si + 1];
          if (b.x - a.x === n2.x - b.x && b.y - a.y === n2.y - b.y && openCount(b.x, b.y) === 2) straight.push(si);
        }
        mazeShuffle(straight).forEach(function (si2) {
          if (iceRuns >= want.ice) return;
          var entry = path[si2 - 1];
          if (!entry || reserved(entry.x, entry.y) || objects[mazeKey(entry.x, entry.y)]) return;
          var run = [];
          for (var r = si2; r < L - 2 && run.length < 3; r += 1) {
            var p0 = path[r - 1], p1 = path[r], p2 = path[r + 1];
            if (reserved(p1.x, p1.y) || openCount(p1.x, p1.y) !== 2 || !(p1.x - p0.x === p2.x - p1.x && p1.y - p0.y === p2.y - p1.y)) break;
            run.push(p1);
          }
          if (run.length < 2) return;
          var exitCell = path[si2 + run.length];
          if (!exitCell || reserved(exitCell.x, exitCell.y) || objects[mazeKey(exitCell.x, exitCell.y)]) return;
          run.forEach(function (cell) {
            objects[mazeKey(cell.x, cell.y)] = { type: "ice" };
            iceGuard[mazeKey(cell.x, cell.y)] = true;
            MAZE_DIRS.forEach(function (d) { iceGuard[mazeKey(cell.x + d.x, cell.y + d.y)] = true; });
          });
          iceGuard[mazeKey(entry.x, entry.y)] = true;
          iceGuard[mazeKey(exitCell.x, exitCell.y)] = true;
          iceRuns += 1;
        });

        // Portallar (tek yönlü): derin bir çıkmazın sonundaki girdap seni ana yolun ilerisine fırlatır.
        // Varış halkası etkisizdir; giriş ve varış aynı iki zorunlu engel arasında olduğundan hiçbir kapı/ateş atlanmaz.
        var portals = 0;
        if (want.portals) {
          var bounds = [0].concat(slots.map(function (sl) { return sl.index; })).concat([L - 1]);
          var entries = cellsInfo.filter(function (ci2) { return !ci2.onPath && ci2.depth >= 2 && isDeadEnd(ci2) && !reserved(ci2.x, ci2.y); })
            .sort(function (p1, q1) { return q1.depth - p1.depth; });
          for (var pe = 0; pe < entries.length && !portals; pe += 1) {
            var entry = entries[pe];
            var hi = L - 2;
            for (var bk = 0; bk < bounds.length - 1; bk += 1) if (entry.attach >= bounds[bk] && entry.attach < bounds[bk + 1]) hi = bounds[bk + 1] - 1;
            var landing = null;
            for (var li = hi; li >= entry.attach + 4 && !landing; li -= 1) {
              if (!reserved(path[li].x, path[li].y)) landing = path[li];
            }
            if (!landing) continue;
            objects[mazeKey(entry.x, entry.y)] = { type: "portal", pair: { x: landing.x, y: landing.y } };
            objects[mazeKey(landing.x, landing.y)] = { type: "portalout" };
            portals = 1;
          }
        }

        // Zincir erken kurulur (ruhlar/kristaller kolları kapmadan); fıskiye yakınlarından kaçınır
        function chainHz(k) {
          if (typeof hazardNear === "object" && hazardNear && hazardNear[k]) return true;
          var xy = k.split(",").map(Number);
          return (vents || []).some(function (v) { return Math.abs(v.x - xy[0]) + Math.abs(v.y - xy[1]) <= 1; });
        }
        // ===== Hazine zinciri: kapının anahtarı kilitli bir sandıkta; sandığın gümüş anahtarı çatlak zeminli bir
        // koridorun dibinde. Çatlak zemin geçince çöker (geri dönülmez), koridorun sonundaki portal seni yola geri atar.
        var chainZone = {};
        if (!duo && level >= 14) {
          var OB2 = { gate: 1, fire: 1, tgate: 1, hgate: 1, iceblock: 1, ldoor: 1 };
          var obsAt = [];
          for (var q2 = 0; q2 < L; q2 += 1) { var oq = objects[mazeKey(path[q2].x, path[q2].y)]; if (oq && OB2[oq.type]) obsAt.push(q2); }
          var gateIdxs = obsAt.filter(function (q3) { var oq3 = objects[mazeKey(path[q3].x, path[q3].y)]; return oq3.type === "gate" && !oq3.heart && oq3.c && oq3.c !== "any"; });
          var chainDone = false;
          mazeShuffle(gateIdxs).forEach(function (gi) {
            if (chainDone) return;
            var gObj = objects[mazeKey(path[gi].x, path[gi].y)];
            var prevO = 0;
            obsAt.forEach(function (q4) { if (q4 < gi) prevO = Math.max(prevO, q4); });
            var keyK = Object.keys(objects).filter(function (k9) { var o9 = objects[k9]; return o9.type === "key" && o9.c === gObj.c && info[k9] && info[k9].attach < gi; })[0];
            if (!keyK) return;
            // alt ağaç: bir kol ağzından aşağıdaki tüm hücreler
            function subtree(c0) {
              var out = [c0], st = [c0];
              while (st.length) {
                var cc = st.pop();
                for (var dd = 0; dd < 4; dd += 1) {
                  var nk = mazeKey(cc.x + [0, 1, 0, -1][dd], cc.y + [-1, 0, 1, 0][dd]), ni = info[nk];
                  if (ni && !ni.onPath && ni.attach === cc.attach && ni.depth === cc.depth + 1) { out.push(ni); st.push(ni); }
                }
              }
              return out;
            }
            // Geri dönüşü engellemeyen (kalıcı açılan) kapıların gerisindeki kollar da olur
            var hardO = 0;
            obsAt.forEach(function (q5) { if (q5 < gi) { var o5 = objects[mazeKey(path[q5].x, path[q5].y)]; if (o5 && o5.type !== "gate" && o5.type !== "ldoor") hardO = Math.max(hardO, q5); } });
            // Çatlak zemin herhangi bir yan kol hücresi olabilir; ötesindeki her şey boş olmalı (anahtar sandığı gerisinde kalabilir)
            var mouths = mazeShuffle(cellsInfo.filter(function (c7) { return !c7.onPath && c7.depth >= 1 && c7.attach > hardO && c7.attach < gi && c7.attach > 1; }));
            mouths.sort(function (p7, q7) { return (q7.attach > prevO ? 1 : 0) - (p7.attach > prevO ? 1 : 0); });
            for (var mi = 0; mi < mouths.length && !chainDone; mi += 1) {
              var tree = subtree(mouths[mi]);
              var clean = tree.every(function (c8) { var k8 = mazeKey(c8.x, c8.y); return !objects[k8] && !reserved(c8.x, c8.y) && !chainHz(k8) && !(lavaLand && lavaLand[k8]); });
              if (!clean) continue;
              var deepest = tree.filter(isDeadEnd).sort(function (p8, q8) { return q8.depth - p8.depth; })[0];
              if (!deepest || deepest.depth - mouths[mi].depth < 2) continue;
              var mouthDepth = mouths[mi].depth;
              // ağızdan en derin çıkmaza giden tek yol
              var route = [deepest], cur8 = deepest;
              while (cur8.depth > mouthDepth) {
                var par = null;
                for (var d9 = 0; d9 < 4 && !par; d9 += 1) { var pi9 = info[mazeKey(cur8.x + [0, 1, 0, -1][d9], cur8.y + [-1, 0, 1, 0][d9])]; if (pi9 && !pi9.onPath && pi9.attach === cur8.attach && pi9.depth === cur8.depth - 1) par = pi9; }
                if (!par) break;
                route.unshift(par); cur8 = par;
              }
              if (route.length < 3 || route[0] !== mouths[mi]) continue;
              // portalın çıkışı: önce sandığın hemen yanı, yoksa kapıdan önce sandığa en yakın boş yol hücresi
              var keyAttach = info[keyK].attach;
              var treeSet = {};
              tree.forEach(function (c9) { treeSet[mazeKey(c9.x, c9.y)] = true; });
              var outCell = null;
              var kxy = keyK.split(",").map(Number);
              for (var nd = 0; nd < 4 && !outCell; nd += 1) {
                var ox = kxy[0] + [0, 1, 0, -1][nd], oy = kxy[1] + [-1, 0, 1, 0][nd], okk = mazeKey(ox, oy), oi = info[okk];
                if (!oi || treeSet[okk] || objects[okk] || reserved(ox, oy) || chainHz(okk) || (lavaLand && lavaLand[okk])) continue;
                if (oi.onPath && (oi.attach >= gi || oi.attach <= hardO)) continue;
                outCell = { x: ox, y: oy };
              }
              if (!outCell) {
                var best9 = 1e9;
                for (var oj = Math.max(1, hardO + 1); oj < gi - 1; oj += 1) {
                  var pk9 = mazeKey(path[oj].x, path[oj].y);
                  if (objects[pk9] || reserved(path[oj].x, path[oj].y) || chainHz(pk9) || (lavaLand && lavaLand[pk9])) continue;
                  var dist9 = Math.abs(oj - keyAttach);
                  if (dist9 < best9) { best9 = dist9; outCell = { x: path[oj].x, y: path[oj].y }; }
                }
              }
              if (!outCell) continue;
              var kc = gObj.c;
              delete objects[keyK];
              objects[keyK] = { type: "kchest", c: kc };
              objects[mazeKey(route[0].x, route[0].y)] = { type: "crumble" };
              objects[mazeKey(route[route.length - 2].x, route[route.length - 2].y)] = { type: "ckey" };
              objects[mazeKey(route[route.length - 1].x, route[route.length - 1].y)] = { type: "portal", pair: { x: outCell.x, y: outCell.y }, chain: true };
              objects[mazeKey(outCell.x, outCell.y)] = { type: "portalout" };
              tree.forEach(function (c9) { chainZone[mazeKey(c9.x, c9.y)] = true; });
              detours += route.length + 2;
              chainDone = true;
            }
          });
          // Kapının kendi anahtar kolunu zincire çevir: ağızda sandık, ardında çatlak zemin, dipte gümüş anahtar + portal
          if (!chainDone) {
            mazeShuffle(gateIdxs.slice()).forEach(function (gi) {
              if (chainDone) return;
              var gObj = objects[mazeKey(path[gi].x, path[gi].y)];
              var keyK = Object.keys(objects).filter(function (k9) { var o9 = objects[k9]; return o9.type === "key" && o9.c === gObj.c && info[k9] && !info[k9].onPath && info[k9].attach < gi; })[0];
              if (!keyK) return;
              var mo = info[keyK];
              while (mo && mo.depth > 1) {
                var up = null;
                for (var d12 = 0; d12 < 4 && !up; d12 += 1) { var u12 = info[mazeKey(mo.x + [0, 1, 0, -1][d12], mo.y + [-1, 0, 1, 0][d12])]; if (u12 && !u12.onPath && u12.attach === mo.attach && u12.depth === mo.depth - 1) up = u12; }
                mo = up;
              }
              if (!mo) return;
              var tr3 = [mo], st3 = [mo];
              while (st3.length) { var c13 = st3.pop(); for (var d13 = 0; d13 < 4; d13 += 1) { var n13 = info[mazeKey(c13.x + [0, 1, 0, -1][d13], c13.y + [-1, 0, 1, 0][d13])]; if (n13 && !n13.onPath && n13.attach === c13.attach && n13.depth === c13.depth + 1) { tr3.push(n13); st3.push(n13); } } }
              if (!tr3.every(function (c8) { var k8 = mazeKey(c8.x, c8.y); return (k8 === keyK || (!objects[k8] && !reserved(c8.x, c8.y))) && !chainHz(k8); })) return;
              var dp3 = tr3.filter(isDeadEnd).sort(function (p8, q8) { return q8.depth - p8.depth; })[0];
              if (!dp3 || dp3.depth < 4) return;
              var rt3 = [dp3], cu3 = dp3;
              while (cu3.depth > 1) {
                var pa3 = null;
                for (var d14 = 0; d14 < 4 && !pa3; d14 += 1) { var p14 = info[mazeKey(cu3.x + [0, 1, 0, -1][d14], cu3.y + [-1, 0, 1, 0][d14])]; if (p14 && !p14.onPath && p14.attach === cu3.attach && p14.depth === cu3.depth - 1) pa3 = p14; }
                if (!pa3) break;
                rt3.unshift(pa3); cu3 = pa3;
              }
              if (rt3.length < 4 || rt3[0] !== mo) return;
              var ap3 = path[mo.attach], apk3 = mazeKey(ap3.x, ap3.y);
              if (objects[apk3] || reserved(ap3.x, ap3.y) || chainHz(apk3) || mo.attach >= gi) return;
              delete objects[keyK];
              objects[mazeKey(rt3[0].x, rt3[0].y)] = { type: "kchest", c: gObj.c };
              objects[mazeKey(rt3[1].x, rt3[1].y)] = { type: "crumble" };
              objects[mazeKey(rt3[rt3.length - 2].x, rt3[rt3.length - 2].y)] = { type: "ckey" };
              objects[mazeKey(rt3[rt3.length - 1].x, rt3[rt3.length - 1].y)] = { type: "portal", pair: { x: ap3.x, y: ap3.y }, chain: true };
              objects[apk3] = { type: "portalout" };
              tr3.forEach(function (c9) { chainZone[mazeKey(c9.x, c9.y)] = true; });
              detours += 4;
              chainDone = true;
            });
          }
          // Uygun kapı yoksa yeni bir renkli kapı kur: kol ağzında anahtar sandığı, hemen ardında çatlak zemin,
          // koridorun dibinde gümüş anahtar + portal; portal seni sandığın önüne (yola) geri atar.
          if (!chainDone) {
            var subtree2 = function (c0) {
              var out = [c0], st = [c0];
              while (st.length) {
                var cc = st.pop();
                for (var dd = 0; dd < 4; dd += 1) {
                  var nk = mazeKey(cc.x + [0, 1, 0, -1][dd], cc.y + [-1, 0, 1, 0][dd]), ni = info[nk];
                  if (ni && !ni.onPath && ni.attach === cc.attach && ni.depth === cc.depth + 1) { out.push(ni); st.push(ni); }
                }
              }
              return out;
            };
            var mouths2 = mazeShuffle(cellsInfo.filter(function (c7) { return !c7.onPath && c7.depth === 1 && c7.attach > 2 && c7.attach < L - 6; }));
            for (var m2 = 0; m2 < mouths2.length && !chainDone; m2 += 1) {
              var mo = mouths2[m2];
              var tr2 = subtree2(mo);
              if (!tr2.every(function (c8) { var k8 = mazeKey(c8.x, c8.y); return !objects[k8] && !reserved(c8.x, c8.y) && !chainHz(k8) && !(lavaLand && lavaLand[k8]); })) continue;
              var dp2 = tr2.filter(isDeadEnd).sort(function (p8, q8) { return q8.depth - p8.depth; })[0];
              if (!dp2 || dp2.depth < 4) continue;
              var rt2 = [dp2], cu2 = dp2;
              while (cu2.depth > 1) {
                var pa2 = null;
                for (var d10 = 0; d10 < 4 && !pa2; d10 += 1) { var pi10 = info[mazeKey(cu2.x + [0, 1, 0, -1][d10], cu2.y + [-1, 0, 1, 0][d10])]; if (pi10 && !pi10.onPath && pi10.attach === cu2.attach && pi10.depth === cu2.depth - 1) pa2 = pi10; }
                if (!pa2) break;
                rt2.unshift(pa2); cu2 = pa2;
              }
              if (rt2.length < 4 || rt2[0] !== mo) continue;
              var ap = path[mo.attach], apk = mazeKey(ap.x, ap.y);
              if (objects[apk] || reserved(ap.x, ap.y) || chainHz(apk) || (lavaLand && lavaLand[apk])) continue;
              // kapı: kolun en az minGap adım ilerisinde, boş ve komşusu boş bir yol hücresi
              var gj = -1;
              for (var jj2 = mo.attach + minGap; jj2 <= Math.min(L - 3, mo.attach + minGap + 6) && gj < 0; jj2 += 1) {
                var gk2 = mazeKey(path[jj2].x, path[jj2].y);
                if (objects[gk2] || reserved(path[jj2].x, path[jj2].y) || chainHz(gk2) || (lavaLand && lavaLand[gk2])) continue;
                if ([path[jj2 - 1], path[jj2 + 1]].some(function (c11) { return c11 && objects[mazeKey(c11.x, c11.y)]; })) continue;
                if (bfsDist(rt2[0].x, rt2[0].y, path[jj2].x, path[jj2].y) < minBfs || manhattan(rt2[0], path[jj2]) < minMan) continue;
                gj = jj2;
              }
              if (gj < 0) continue;
              var kc2 = KEY_COLORS[gateNo % KEY_COLORS.length];
              gateNo += 1;
              objects[mazeKey(path[gj].x, path[gj].y)] = { type: "gate", open: false, c: kc2 };
              objects[mazeKey(rt2[0].x, rt2[0].y)] = { type: "kchest", c: kc2 };
              objects[mazeKey(rt2[1].x, rt2[1].y)] = { type: "crumble" };
              objects[mazeKey(rt2[rt2.length - 2].x, rt2[rt2.length - 2].y)] = { type: "ckey" };
              objects[mazeKey(rt2[rt2.length - 1].x, rt2[rt2.length - 1].y)] = { type: "portal", pair: { x: ap.x, y: ap.y }, chain: true };
              objects[apk] = { type: "portalout" };
              tr2.forEach(function (c9) { chainZone[mazeKey(c9.x, c9.y)] = true; });
              detours += rt2.length + 2;
              lastMandatory = Math.max(lastMandatory, gj);
              chainDone = true;
            }
          }
        }
        // Kısa kollar için B planı: sandık yolun üstünde (kolun ağzının önünde), çatlak zemin kolun ilk hücresi
        if (!duo && level >= 14 && !Object.keys(chainZone).length) {
          var chainB = function (mo, gi, keyK, color) {
            var tr = [mo], st = [mo];
            while (st.length) { var c1 = st.pop(); for (var d1 = 0; d1 < 4; d1 += 1) { var n1 = info[mazeKey(c1.x + [0, 1, 0, -1][d1], c1.y + [-1, 0, 1, 0][d1])]; if (n1 && !n1.onPath && n1.attach === c1.attach && n1.depth === c1.depth + 1) { tr.push(n1); st.push(n1); } } }
            if (!tr.every(function (c8) { var k8 = mazeKey(c8.x, c8.y); return (k8 === keyK || (!objects[k8] && !reserved(c8.x, c8.y))) && !chainHz(k8); })) return false;
            var dp = tr.filter(isDeadEnd).sort(function (p8, q8) { return q8.depth - p8.depth; })[0];
            if (!dp || dp.depth < 3) return false;
            var rt = [dp], cu = dp;
            while (cu.depth > 1) {
              var pa = null;
              for (var d2 = 0; d2 < 4 && !pa; d2 += 1) { var p2 = info[mazeKey(cu.x + [0, 1, 0, -1][d2], cu.y + [-1, 0, 1, 0][d2])]; if (p2 && !p2.onPath && p2.attach === cu.attach && p2.depth === cu.depth - 1) pa = p2; }
              if (!pa) break;
              rt.unshift(pa); cu = pa;
            }
            if (rt.length < 3 || rt[0] !== mo) return false;
            var ci = mo.attach, cp = path[ci], cpk = mazeKey(cp.x, cp.y);
            if (ci < 2 || ci >= gi - 1 || objects[cpk] || reserved(cp.x, cp.y) || chainHz(cpk)) return false;
            var out = null;
            [ci + 1, ci - 1].forEach(function (oi) { if (out || oi < 1 || oi >= gi) return; var op = path[oi], ok = mazeKey(op.x, op.y); if (!objects[ok] && !reserved(op.x, op.y) && !chainHz(ok)) out = op; });
            if (!out) return false;
            if (keyK) delete objects[keyK];
            objects[cpk] = { type: "kchest", c: color };
            objects[mazeKey(rt[0].x, rt[0].y)] = { type: "crumble" };
            objects[mazeKey(rt[rt.length - 2].x, rt[rt.length - 2].y)] = { type: "ckey" };
            objects[mazeKey(rt[rt.length - 1].x, rt[rt.length - 1].y)] = { type: "portal", pair: { x: out.x, y: out.y }, chain: true };
            objects[mazeKey(out.x, out.y)] = { type: "portalout" };
            tr.forEach(function (c9) { chainZone[mazeKey(c9.x, c9.y)] = true; });
            detours += rt.length + 2;
            return true;
          };
          var doneB = false;
          // a) mevcut renkli kapının anahtar kolu
          var gatesB = [];
          for (var qb = 0; qb < L; qb += 1) { var ob = objects[mazeKey(path[qb].x, path[qb].y)]; if (ob && ob.type === "gate" && !ob.heart && ob.c && ob.c !== "any") gatesB.push(qb); }
          mazeShuffle(gatesB).forEach(function (gi) {
            if (doneB) return;
            var gObj = objects[mazeKey(path[gi].x, path[gi].y)];
            var keyK = Object.keys(objects).filter(function (k9) { var o9 = objects[k9]; return o9.type === "key" && o9.c === gObj.c && info[k9] && !info[k9].onPath && info[k9].attach < gi; })[0];
            if (!keyK) return;
            var mo = info[keyK];
            while (mo && mo.depth > 1) { var up = null; for (var d3 = 0; d3 < 4 && !up; d3 += 1) { var u3 = info[mazeKey(mo.x + [0, 1, 0, -1][d3], mo.y + [-1, 0, 1, 0][d3])]; if (u3 && !u3.onPath && u3.attach === mo.attach && u3.depth === mo.depth - 1) up = u3; } mo = up; }
            if (mo && chainB(mo, gi, keyK, gObj.c)) doneB = true;
          });
          // b) yeni kapı
          if (!doneB) {
            mazeShuffle(cellsInfo.filter(function (c7) { return !c7.onPath && c7.depth === 1 && c7.attach > 2 && c7.attach < L - 5; })).forEach(function (mo) {
              if (doneB) return;
              var gj = -1;
              for (var jj3 = mo.attach + minGap; jj3 <= L - 3 && gj < 0; jj3 += 1) {
                var gk3 = mazeKey(path[jj3].x, path[jj3].y);
                if (objects[gk3] || reserved(path[jj3].x, path[jj3].y) || chainHz(gk3)) continue;
                if ([path[jj3 - 1], path[jj3 + 1]].some(function (c11) { var o11 = c11 && objects[mazeKey(c11.x, c11.y)]; return o11 && /gate|fire|iceblock|ldoor|portal/.test(o11.type); })) continue;
                if (bfsDist(mo.x, mo.y, path[jj3].x, path[jj3].y) < minBfs || manhattan(mo, path[jj3]) < minMan) continue;
                gj = jj3;
              }
              if (gj < 0) return;
              var kc3 = KEY_COLORS[gateNo % KEY_COLORS.length];
              if (chainB(mo, gj, null, kc3)) {
                gateNo += 1;
                objects[mazeKey(path[gj].x, path[gj].y)] = { type: "gate", open: false, c: kc3 };
                lastMandatory = Math.max(lastMandatory, gj);
                doneB = true;
              }
            });
          }
        }
        var reservedBeforeChain = reserved;
        reserved = function (x, y) { return reservedBeforeChain(x, y) || Boolean(chainZone[mazeKey(x, y)]); };
        // ===== Işık bulmacası: kaynak → ayna(lar) → dedektör. Aynaya basınca döner; ışık dedektöre ulaşınca ışık kapısı kalıcı açılır.
        var lightZone = {};
        var wantLight = (level >= 12 && level <= 20) || (level > 20 && (level % 5 === 2 || level % 7 === 3));
        if (wantLight) {
          var DIR4 = [[1, 0], [-1, 0], [0, 1], [0, -1]];
          var freeL = function (x, y) { var k = mazeKey(x, y); return open(x, y) && !objects[k] && !reserved(x, y) && !lightZone[k] && !(x === start.x && y === start.y) && !(x === goal.x && y === goal.y) && !chainHz(k); };
          var arm = function (x, y, d, minL, maxL) {
            var cells = [], cx = x, cy = y;
            while (cells.length < maxL) { cx += d[0]; cy += d[1]; if (!open(cx, cy) || !freeL(cx, cy)) break; cells.push({ x: cx, y: cy }); }
            return cells.length >= minL ? cells : null;
          };
          var mirrorFor = function (inD, outD) { return (outD[0] === -inD[1] && outD[1] === -inD[0]) ? "/" : "\\"; };
          var twoM = level >= 45 && level % 2 === 0;
          var mCands = mazeShuffle(cellsInfo.filter(function (c) { return c.attach > 1 && c.attach < L - 6 && freeL(c.x, c.y); }));
          var lightDone = false;
          for (var lm = 0; lm < mCands.length && !lightDone; lm += 1) {
            var M = mCands[lm];
            for (var da = 0; da < 4 && !lightDone; da += 1) {
              for (var db = 0; db < 4 && !lightDone; db += 1) {
                var d1 = DIR4[da], d2 = DIR4[db];
                if (d1[0] * d2[0] + d1[1] * d2[1] !== 0) continue; // dik olmalı
                var a1 = arm(M.x, M.y, d1, 2, 5);
                if (!a1) continue;
                lightZone[mazeKey(M.x, M.y)] = true;
                a1.forEach(function (c) { lightZone[mazeKey(c.x, c.y)] = true; });
                var a2 = arm(M.x, M.y, d2, 2, 5);
                if (!a2) { lightZone = {}; continue; }
                a2.forEach(function (c) { lightZone[mazeKey(c.x, c.y)] = true; });
                var mirrors = [{ c: M, inD: [-d1[0], -d1[1]], outD: d2 }];
                var endArm = a2, endDir = d2;
                if (twoM) {
                  // ikinci ayna: ikinci kolun sonunda, ona dik üçüncü kol
                  var M2 = a2[a2.length - 1], ok2 = false;
                  for (var dc = 0; dc < 4 && !ok2; dc += 1) {
                    var d3 = DIR4[dc];
                    if (d3[0] * d2[0] + d3[1] * d2[1] !== 0) continue;
                    var a3 = arm(M2.x, M2.y, d3, 2, 5);
                    if (!a3) continue;
                    a3.forEach(function (c) { lightZone[mazeKey(c.x, c.y)] = true; });
                    mirrors.push({ c: M2, inD: d2, outD: d3 });
                    endArm = a3; endDir = d3; ok2 = true;
                  }
                }
                var E = a1[a1.length - 1], Dt = endArm[endArm.length - 1];
                // ayna(lar)ın kapıdan önce ulaşılır olması: kapı, en geç aynanın bağlandığı noktadan ileride
                var lastAttach = Math.max.apply(null, mirrors.map(function (m) { return info[mazeKey(m.c.x, m.c.y)].attach; }));
                var gjL = -1;
                for (var jl = lastAttach + 2; jl <= L - 3 && gjL < 0; jl += 1) {
                  var pl = path[jl], plk = mazeKey(pl.x, pl.y);
                  if (objects[plk] || reserved(pl.x, pl.y) || lightZone[plk] || chainHz(plk)) continue;
                  if ([path[jl - 1], path[jl + 1]].some(function (c11) { var o11 = c11 && objects[mazeKey(c11.x, c11.y)]; return o11 && /gate|fire|iceblock|ldoor|portal|lgate/.test(o11.type); })) continue;
                  gjL = jl;
                }
                // ayna ile kapı arasında başka engel olmasın (geri dönüp aynayı çevirmek hiç engel aşmayı gerektirmesin)
                if (gjL > 0) for (var jb = lastAttach; jb < gjL; jb += 1) { var ob3 = objects[mazeKey(path[jb].x, path[jb].y)]; if (ob3 && /gate|fire|iceblock|ldoor|lava|tgate|hgate/.test(ob3.type)) { gjL = -1; break; } }
                if (gjL < 0 || gjL > L - 3) { lightZone = {}; continue; }
                objects[mazeKey(E.x, E.y)] = { type: "emitter", d: [-d1[0], -d1[1]] };
                mirrors.forEach(function (m) {
                  var want = mirrorFor(m.inD, m.outD);
                  objects[mazeKey(m.c.x, m.c.y)] = { type: "mirror", m: want === "/" ? "\\" : "/", want: want };
                });
                objects[mazeKey(Dt.x, Dt.y)] = { type: "detector", lit: false };
                objects[mazeKey(path[gjL].x, path[gjL].y)] = { type: "lgate", open: false };
                lastMandatory = Math.max(lastMandatory, gjL);
                detours += mirrors.reduce(function (s0, m) { return s0 + info[mazeKey(m.c.x, m.c.y)].depth * 2; }, 0) + 2 * mirrors.length;
                lightDone = true;
              }
            }
          }
          if (!lightDone) lightZone = {};
        }
        var reservedBeforeLight = reserved;
        reserved = function (x, y) { return reservedBeforeLight(x, y) || Boolean(lightZone[mazeKey(x, y)]); };
        // Ateş ruhları: yol kavşağından yan yola uzanan rotada gidip gelir (zamanlama ile kaçılabilir)
        var wisps = [];
        mazeShuffle(path.slice(3, L - 1).map(function (cell, i) { return { cell: cell, index: i + 3 }; })).forEach(function (spot) {
          if (wisps.length >= want.wisps) return;
          if (reserved(spot.cell.x, spot.cell.y)) return;
          var used = {};
          wisps.forEach(function (w) { w.route.forEach(function (rc) { used[mazeKey(rc.x, rc.y)] = true; }); });
          if (used[mazeKey(spot.cell.x, spot.cell.y)]) return;
          var branchBusy = cellsInfo.some(function (ci2) { return !ci2.onPath && ci2.attach === spot.index && objects[mazeKey(ci2.x, ci2.y)]; });
          if (branchBusy) return;
          var route = [spot.cell];
          var tail = spot.cell;
          for (var step = 1; step <= 3; step += 1) {
            var nextCell = null;
            MAZE_DIRS.forEach(function (d) {
              var nx = tail.x + d.x, ny = tail.y + d.y, inf = info[mazeKey(nx, ny)];
              if (!nextCell && inf && !inf.onPath && inf.attach === spot.index && inf.depth === step && !reserved(nx, ny) && !used[mazeKey(nx, ny)]) nextCell = { x: nx, y: ny };
            });
            if (!nextCell) break;
            route.push(nextCell);
            tail = nextCell;
          }
          if (route.length < 3) return;
          wisps.push({ route: route, i: route.length - 1, dir: -1, alive: true, x: route[route.length - 1].x, y: route[route.length - 1].y });
        });

        // Işık kristalleri: yan yollarda
        var crystalPool = mazeShuffle(cellsInfo.filter(function (ci2) { return !ci2.onPath && ci2.depth >= 1 && ci2.attach < L * .75 && !reserved(ci2.x, ci2.y); }));
        var crystals = 0;
        crystalPool.forEach(function (ci2) {
          if (crystals >= want.crystals || reserved(ci2.x, ci2.y)) return;
          objects[mazeKey(ci2.x, ci2.y)] = { type: "crystal" };
          crystals += 1;
        });
        // Gölge avcıları: başlangıçtan uzak çıkmazlarda doğar
        var shadows = [];
        var farthest = cellsInfo.reduce(function (m, ci2) { return Math.max(m, ci2.attach + ci2.depth); }, 0);
        mazeShuffle(cellsInfo.filter(function (ci2) { return (ci2.attach + ci2.depth) >= Math.max(10, farthest * .55) && !reserved(ci2.x, ci2.y); })).forEach(function (ci2) {
          if (shadows.length >= want.shadows) return;
          if (shadows.some(function (sh) { return Math.abs(sh.x - ci2.x) + Math.abs(sh.y - ci2.y) < 5; })) return;
          shadows.push({ x: ci2.x, y: ci2.y, spawn: { x: ci2.x, y: ci2.y }, alive: true, awake: false, stunUntil: 0 });
        });

        // Kalp parçaları: en derin çıkmazlarda (isteğe bağlı bonus)
        var wispJunctions = {};
        wisps.forEach(function (w) { var jc = info[mazeKey(w.route[0].x, w.route[0].y)]; if (jc) wispJunctions[jc.attach] = true; });
        // Toplanabilirler: elektro gitar, nota spreyi, kedi
        // Toplanabilirler makul derinlikte: bulmak keşif ister ama hamle hakkını bitirmez
        // ===== Şalter kapısı yerleşemediyse: yolda, önünde boş bir yan kol bulunan uygun bir yere sonradan yerleştir
        var OBST = { gate: 1, fire: 1, tgate: 1, hgate: 1, iceblock: 1, ldoor: 1 };
        for (var lvTry = 0; leverNo < want.levers && lvTry < 3; lvTry += 1) {
          var obsIdx = [];
          for (var oi2 = 0; oi2 < L; oi2 += 1) { var oo2 = objects[mazeKey(path[oi2].x, path[oi2].y)]; if (oo2 && OBST[oo2.type]) obsIdx.push(oi2); }
          var spots = [];
          for (var jx = 5; jx <= L - 3; jx += 1) {
            if (reserved(path[jx].x, path[jx].y)) continue;
            var prevO = 0, nextO = L;
            obsIdx.forEach(function (q8) { if (q8 < jx) prevO = Math.max(prevO, q8); else if (q8 > jx) nextO = Math.min(nextO, q8); });
            if (jx - prevO < minLvGap || nextO - jx < 2) continue;
            var nb8 = [path[jx - 1], path[jx + 1]];
            if (nb8.some(function (c8) { return c8 && objects[mazeKey(c8.x, c8.y)]; })) continue;
            var lvc = cellsInfo.filter(function (ci2) {
              return !ci2.onPath && ci2.attach > prevO && ci2.attach <= jx - minLvGap && !reserved(ci2.x, ci2.y)
                && bfsDist(ci2.x, ci2.y, path[jx].x, path[jx].y) >= minLvBfs && manhattan(ci2, path[jx]) >= minMan;
            });
            if (lvc.length) spots.push({ j: jx, cells: lvc });
          }
          if (!spots.length) break;
          var sp = spots[Math.floor(Math.random() * spots.length)];
          var deepC = sp.cells.slice().sort(function (p8, q8) { return q8.depth - p8.depth; });
          var lvPick = deepC[Math.floor(Math.random() * Math.min(3, deepC.length))];
          var lc3 = LEVER_COLORS[leverNo % LEVER_COLORS.length];
          leverNo += 1;
          objects[mazeKey(lvPick.x, lvPick.y)] = { type: "lever", c: lc3, on: false };
          objects[mazeKey(path[sp.j].x, path[sp.j].y)] = { type: "ldoor", c: lc3, open: false };
          leverDoorPairs.push({ lever: lvPick, door: info[mazeKey(path[sp.j].x, path[sp.j].y)], bfs: bfsDist(lvPick.x, lvPick.y, path[sp.j].x, path[sp.j].y), manhattan: manhattan(lvPick, path[sp.j]) });
          detours += lvPick.depth * 2;
          lastMandatory = Math.max(lastMandatory, sp.j);
          prevPlaced = Math.max(prevPlaced, sp.j);
        }
        // ===== Lav: düz duvarlı koridorda (kavşaksız, buz/bant komşuluğu olmadan); Bulut üstünden atlar, Güneş yürür
        var lavaWant = level >= 12 ? 1 + (level >= 40 ? 1 : 0) + (level >= 70 ? 1 : 0) : 0;
        var lavaPlaced = 0, lavaGuard = {}, hazardNear = {};
        // Ruh rotaları ve fıskiyelerin yakınına lav koyma (iniş anında yanmasın)
        wisps.forEach(function (w) { (w.route || []).forEach(function (c) { hazardNear[mazeKey(c.x, c.y)] = true; MAZE_DIRS.forEach(function (d) { hazardNear[mazeKey(c.x + d.x, c.y + d.y)] = true; }); }); });
        vents.forEach(function (v) { hazardNear[mazeKey(v.x, v.y)] = true; MAZE_DIRS.forEach(function (d) { hazardNear[mazeKey(v.x + d.x, v.y + d.y)] = true; }); });
        for (var li = 3; li <= L - 4 && lavaPlaced < lavaWant; li += 1) {
          var lp = path[li - 1], lc = path[li], ln = path[li + 1];
          if (!lp || !lc || !ln) continue;
          var straight = (lp.x === lc.x && lc.x === ln.x) || (lp.y === lc.y && lc.y === ln.y);
          if (!straight || openCount(lc.x, lc.y) !== 2 || reserved(lc.x, lc.y) || reserved(ln.x, ln.y) || reserved(lp.x, lp.y) || lavaGuard[li]) continue;
          if (objects[mazeKey(lp.x, lp.y)] || objects[mazeKey(ln.x, ln.y)]) continue;
          if (hazardNear[mazeKey(lc.x, lc.y)] || hazardNear[mazeKey(ln.x, ln.y)] || hazardNear[mazeKey(lp.x, lp.y)]) continue;
          if (path[li + 2] && reserved(path[li + 2].x, path[li + 2].y) && objects[mazeKey(path[li + 2].x, path[li + 2].y)] && /fire|gate|iceblock|hgate|tgate|ice|lava|belt/.test(objects[mazeKey(path[li + 2].x, path[li + 2].y)].type)) continue;
          if (Math.random() < .55) continue;
          objects[mazeKey(lc.x, lc.y)] = { type: "lava" };
          lavaGuard[li - 1] = lavaGuard[li] = lavaGuard[li + 1] = lavaGuard[li + 2] = true;
          lavaLand[mazeKey(lp.x, lp.y)] = true;
          lavaLand[mazeKey(ln.x, ln.y)] = true;
          lavaPlaced += 1;
          li += Math.max(4, Math.floor(L / (lavaWant + 1)) - 2);
        }
        // ===== İtici bantlar: yalnız iki yanı duvarlı düz koridorda 2 hücre; ok yönünde bedava taşır
        var beltPlaced = 0;
        for (var beltPass = 0; beltPass < 2; beltPass += 1)
        for (var bi = 3; bi <= L - 5 && beltPlaced < want.belts; bi += 1) {
          var b0 = path[bi], b1 = path[bi + 1], b2 = path[bi + 2], bp = path[bi - 1];
          if (!b0 || !b1 || !b2 || !bp) continue;
          var bdx = b1.x - b0.x, bdy = b1.y - b0.y;
          if (b2.x - b1.x !== bdx || b2.y - b1.y !== bdy || b0.x - bp.x !== bdx || b0.y - bp.y !== bdy) continue;
          if (openCount(b0.x, b0.y) !== 2 || openCount(b1.x, b1.y) !== 2) continue;
          if (reserved(b0.x, b0.y) || reserved(b1.x, b1.y) || reserved(b2.x, b2.y) || reserved(bp.x, bp.y)) continue;
          if (hazardNear[mazeKey(b0.x, b0.y)] || hazardNear[mazeKey(b1.x, b1.y)] || hazardNear[mazeKey(b2.x, b2.y)]) continue;
          if (beltPass === 0 && Math.random() < .5) continue;
          if (objects[mazeKey(b0.x, b0.y)] || objects[mazeKey(b1.x, b1.y)] || objects[mazeKey(bp.x, bp.y)] || objects[mazeKey(b2.x, b2.y)]) continue;
          var bdir = bdx > 0 ? "r" : (bdx < 0 ? "l" : (bdy > 0 ? "d" : "u"));
          objects[mazeKey(b0.x, b0.y)] = { type: "belt", d: bdir };
          objects[mazeKey(b1.x, b1.y)] = { type: "belt", d: bdir };
          lavaLand[mazeKey(bp.x, bp.y)] = true;
          lavaLand[mazeKey(b2.x, b2.y)] = true;
          iceGuard[mazeKey(bp.x, bp.y)] = iceGuard[mazeKey(b2.x, b2.y)] = true;
          beltPlaced += 1;
          bi += Math.max(5, Math.floor(L / (want.belts + 1)));
        }
        // Lavın iniş hücresi boş kalsın
        Object.keys(objects).forEach(function (k) {
          if (objects[k].type !== "lava") return;
          var xy = k.split(",").map(Number);
          MAZE_DIRS.forEach(function (d) { lavaLand[mazeKey(xy[0] + d.x, xy[1] + d.y)] = true; });
        });
        var baseReserved = reserved;
        reserved = function (x, y) { return baseReserved(x, y) || Boolean(lavaLand[mazeKey(x, y)]); };
        var hazardAttach = {};
        Object.keys(hazardNear).forEach(function (k) { if (info[k]) hazardAttach[info[k].attach] = true; });
        function safeBranch(ci2) { var pc = path[ci2.attach]; return !hazardAttach[ci2.attach] && (!pc || !hazardNear[mazeKey(pc.x, pc.y)]) && !hazardNear[mazeKey(ci2.x, ci2.y)]; }
        // ===== Arkadaşın kilitli kapının ardında: kalp anahtarı kapıdan uzakta, zorunlu yan kolda
        if (!duo && level >= 2) {
          var hkAfter = Math.max(prevPlaced, lastMandatory) + 1;
          var findHeartPair = function (reqGap, reqBfs, reqMan, mustSafe) {
            for (var hi2 = L - 2; hi2 >= Math.max(reqGap + 1, L - 10); hi2 -= 1) {
              var gCell = path[hi2];
              if (reserved(gCell.x, gCell.y)) continue;
              var candsAfter = cellsInfo.filter(function (ci2) {
                return !ci2.onPath && ci2.attach >= hkAfter && ci2.attach <= hi2 - reqGap && ci2.depth >= 1 && !reserved(ci2.x, ci2.y) && !wispJunctions[ci2.attach]
                  && (!mustSafe || safeBranch(ci2)) && bfsDist(ci2.x, ci2.y, gCell.x, gCell.y) >= reqBfs && manhattan(ci2, gCell) >= reqMan;
              });
              var cands = candsAfter.length ? candsAfter : cellsInfo.filter(function (ci2) {
                return !ci2.onPath && ci2.attach > 0 && ci2.attach <= hi2 - reqGap && ci2.depth >= 1 && !reserved(ci2.x, ci2.y) && !wispJunctions[ci2.attach]
                  && (!mustSafe || safeBranch(ci2)) && bfsDist(ci2.x, ci2.y, gCell.x, gCell.y) >= reqBfs && manhattan(ci2, gCell) >= reqMan;
              });
              if (cands.length) return { idx: hi2, cands: cands };
            }
            return null;
          };
          var hp = findHeartPair(minGap, minBfs, minMan, true) || findHeartPair(minGap, minBfs, minMan, false);
          if (hp) {
            var hkMax = hp.cands.reduce(function (a, b) { return Math.max(a, b.depth); }, 0);
            var hkDeep = hp.cands.filter(function (ci2) { return ci2.depth >= Math.max(2, Math.ceil(hkMax * .5)) && isDeadEnd(ci2); });
            var hkPool = hkDeep.length ? hkDeep : hp.cands;
            var hk = hkPool[Math.floor(Math.random() * hkPool.length)];
            var hgCell = path[hp.idx];
            objects[mazeKey(hk.x, hk.y)] = { type: "key", heart: true, c: "heart" };
            objects[mazeKey(hgCell.x, hgCell.y)] = { type: "gate", open: false, heart: true, c: "heart" };
            keyGatePairs.push({ key: hk, gate: info[mazeKey(hgCell.x, hgCell.y)], bfs: bfsDist(hk.x, hk.y, hgCell.x, hgCell.y), manhattan: manhattan(hk, hgCell) });
            detours += hk.depth * 2 + 2;
          }
        }
        var collectTarget = 3 + extra + Math.floor(level / 30);
        var collectPool = mazeShuffle(cellsInfo.filter(function (ci2) { return !ci2.onPath && ci2.depth >= 1 && ci2.depth <= collectTarget + 4 && !reserved(ci2.x, ci2.y) && !wispJunctions[ci2.attach]; }))
          .sort(function (p, q) { return Math.abs(p.depth - collectTarget) - Math.abs(q.depth - collectTarget) || (isDeadEnd(q) ? 1 : 0) - (isDeadEnd(p) ? 1 : 0); });
        if (!collectPool.length) collectPool = cellsInfo.filter(function (ci2) { return !ci2.onPath && !reserved(ci2.x, ci2.y) && !wispJunctions[ci2.attach]; });
        function placeCollect(type, n, pickTop) {
          for (var ci3 = 0; ci3 < n; ci3 += 1) {
            var free = collectPool.filter(function (c4) { return !reserved(c4.x, c4.y); });
            if (!free.length) free = cellsInfo.filter(function (c4) { return !c4.onPath && !reserved(c4.x, c4.y) && !wispJunctions[c4.attach]; }).sort(function (p5, q5) { return q5.depth - p5.depth; });
            if (!free.length) free = path.slice(2, L - 1).map(function (pc) { return info[mazeKey(pc.x, pc.y)]; }).filter(function (c4) { return c4 && !reserved(c4.x, c4.y); });
            if (!free.length) return;
            var top = free.slice(0, Math.max(1, Math.min(free.length, pickTop)));
            var pick = top[Math.floor(Math.random() * top.length)];
            objects[mazeKey(pick.x, pick.y)] = type === "cat" ? { type: "cat", name: level % 2 ? "findik" : "pamuk" } : { type: type };
          }
        }
        placeCollect("guitar", want.guitar, 3);
        placeCollect("dye", want.dye, 2);
        placeCollect("cat", want.cats, 6);
        // Boncuk ve Minnoş çoğu bölümde kafeste: altın anahtarla kurtarılır
        if (level >= 4) Object.keys(objects).forEach(function (k) { if (objects[k].type === "cat") objects[k] = { type: "cage", name: objects[k].name }; });
        placeCollect("dog", want.dogs, 6);
        // Sandık + altın anahtar: sandık derin bir çıkmazda, anahtarı başka bir yerde
        placeCollect("chest", want.chests, 3);
        // Altın anahtar sandığın dibinde değil: 8-18 adım uzakta, ayrı bir çıkmazda
        var optExtra = 0;
        var firstObstacle = slots.length ? slots[0].index : 0;
        var minGoldDist = level >= 3 ? GAMEPLAY_STANDARDS.minGoldKeyChestDistance : 5;
        Object.keys(objects).filter(function (k) { return objects[k].type === "chest" || objects[k].type === "cage"; }).forEach(function (ck) {
          var tInfo = info[ck] || { attach: 0 };
          var cxy = ck.split(",").map(Number);
          var dist = {}; dist[ck] = 0;
          var bq2 = [cxy];
          while (bq2.length) {
            var cc = bq2.shift();
            MAZE_DIRS.forEach(function (d) { var nx = cc[0] + d.x, ny = cc[1] + d.y, nk = mazeKey(nx, ny); if (open(nx, ny) && !(nk in dist)) { dist[nk] = dist[mazeKey(cc[0], cc[1])] + 1; bq2.push([nx, ny]); } });
          }
          var cand = cellsInfo.filter(function (ci2) { return !ci2.onPath && !reserved(ci2.x, ci2.y) && !wispJunctions[ci2.attach] && dist[mazeKey(ci2.x, ci2.y)] >= minGoldDist; });
          var safeC = cand.filter(safeBranch);
          if (safeC.length) cand = safeC;
          var beyond = cand.filter(function (ci2) { return ci2.attach > firstObstacle && ci2.attach >= tInfo.attach + 3 && ci2.attach < L - 2; });
          if (beyond.length) cand = beyond;
          var dead = cand.filter(isDeadEnd);
          var pool = (dead.length ? dead : cand).sort(function (p, q) {
            return Math.abs(dist[mazeKey(p.x, p.y)] - (minGoldDist + 4)) - Math.abs(dist[mazeKey(q.x, q.y)] - (minGoldDist + 4)) || p.depth - q.depth;
          }).slice(0, 4);
          if (!pool.length) {
            if (objects[ck].type === "chest") delete objects[ck];
            return;
          }
          var pk = pool[Math.floor(Math.random() * pool.length)];
          objects[mazeKey(pk.x, pk.y)] = { type: "gkey" };
          optExtra += 2 * Math.abs((pk.attach || 0) - (tInfo.attach || 0));
        });
        placeCollect("boots", want.boots, 10);
        var shardTarget = 2 + extra + Math.floor(level / 35);
        var shardPool = mazeShuffle(cellsInfo.filter(function (ci2) { return !ci2.onPath && ci2.depth >= 1 && ci2.depth <= shardTarget + 3 && !reserved(ci2.x, ci2.y) && !wispJunctions[ci2.attach]; }))
          .sort(function (p, q) { return Math.abs(p.depth - shardTarget) - Math.abs(q.depth - shardTarget) || (isDeadEnd(q) ? 1 : 0) - (isDeadEnd(p) ? 1 : 0); });
        var shards = 0;
        var usedAttach = {};
        shardPool.forEach(function (ci2) {
          if (shards >= want.shards || usedAttach[ci2.attach]) return;
          objects[mazeKey(ci2.x, ci2.y)] = { type: "shard" };
          usedAttach[ci2.attach] = true;
          shards += 1;
        });
        shardPool.forEach(function (ci2) {
          if (shards >= want.shards || reserved(ci2.x, ci2.y)) return;
          objects[mazeKey(ci2.x, ci2.y)] = { type: "shard" };
          shards += 1;
        });

        if (shards < want.shards) {
          cellsInfo.filter(function (ci2) { return !ci2.onPath && ci2.depth >= 1 && !reserved(ci2.x, ci2.y) && !wispJunctions[ci2.attach]; })
            .sort(function (p, q) { return q.depth - p.depth; })
            .forEach(function (ci2) {
              if (shards >= want.shards || reserved(ci2.x, ci2.y)) return;
              objects[mazeKey(ci2.x, ci2.y)] = { type: "shard" };
              shards += 1;
            });
        }
        // ===== Uğur böceği: yolda 5 hücrelik devriye, ısırırsa 2 hamle götürür ve geri döner
        for (var bg = 0; bg < want.bugs; bg += 1) {
          var tries = 0, done2 = false;
          while (!done2 && tries < 30) {
            tries += 1;
            var st0 = 3 + Math.floor(Math.random() * Math.max(1, L - 10));
            var seg = path.slice(st0, st0 + 5);
            if (seg.length < 5) continue;
            if (seg.some(function (c4) { return objects[mazeKey(c4.x, c4.y)] || hazardNear[mazeKey(c4.x, c4.y)]; })) continue;
            var route2 = seg.map(function (c4) { return { x: c4.x, y: c4.y }; });
            wisps.push({ route: route2, i: 0, dir: 1, alive: true, bug: true, x: route2[0].x, y: route2[0].y, biteCool: 0 });
            done2 = true;
          }
        }
        // ===== Kutu: plakaya konunca plaka kalıcı basılı kalır (klasik bulmaca düzeneği)
        var plateIdx = -1;
        cellsInfo.forEach(function (ci3) { var po2 = ci3.onPath && objects[mazeKey(ci3.x, ci3.y)]; if (po2 && (po2.type === "hgate" || po2.type === "tgate") && (plateIdx < 0 || ci3.attach < plateIdx)) plateIdx = ci3.attach; });
        var wantBox = level >= 12 && plateIdx > 3 && (duo ? level % 2 === 0 : level % 3 === 0);
        if (wantBox) {
          var bxCand = cellsInfo.filter(function (ci2) { return !ci2.onPath && ci2.attach > 0 && ci2.attach < plateIdx && ci2.depth >= 1 && ci2.depth <= 4 && !reserved(ci2.x, ci2.y) && !objects[mazeKey(ci2.x, ci2.y)] && safeBranch(ci2); });
          if (!bxCand.length) bxCand = cellsInfo.filter(function (ci2) { return !ci2.onPath && ci2.attach > 0 && ci2.attach < plateIdx && ci2.depth >= 1 && !objects[mazeKey(ci2.x, ci2.y)] && !hazardNear[mazeKey(ci2.x, ci2.y)] && !(lavaLand && lavaLand[mazeKey(ci2.x, ci2.y)]); });
          if (!bxCand.length) bxCand = cellsInfo.filter(function (ci2) { return ci2.onPath && ci2.attach > 2 && ci2.attach < plateIdx - 2 && !objects[mazeKey(ci2.x, ci2.y)] && !hazardNear[mazeKey(ci2.x, ci2.y)] && !(lavaLand && lavaLand[mazeKey(ci2.x, ci2.y)]); });
          if (bxCand.length) { var bx = bxCand[Math.floor(Math.random() * bxCand.length)]; objects[mazeKey(bx.x, bx.y)] = { type: "box" }; }
        }
        // ===== Zehir: yalnızca içinde hiç eşya olmayan çıkmaz alt kollara (en son yerleşir).
        // Zehir asla elmasın, altın anahtarın, kedinin ya da gereken bir eşyanın yolunu kesmez; sadece sisli labirentte tuzaktır.
        var poisonPlaced = 0;
        var subEmpty = {};
        function subtreeEmpty(c5) {
          var k5 = mazeKey(c5.x, c5.y);
          if (k5 in subEmpty) return subEmpty[k5];
          subEmpty[k5] = true; // döngü koruması (mükemmel labirentte olmaz)
          var ok = !objects[k5] && !hazardNear[k5] && !lavaLand[k5];
          if (ok) {
            for (var d5 = 0; d5 < 4 && ok; d5 += 1) {
              var nx5 = c5.x + [0, 1, 0, -1][d5], ny5 = c5.y + [-1, 0, 1, 0][d5];
              var n5 = info[mazeKey(nx5, ny5)];
              if (n5 && !n5.onPath && n5.attach === c5.attach && n5.depth === c5.depth + 1 && !subtreeEmpty(n5)) ok = false;
            }
          }
          subEmpty[k5] = ok;
          return ok;
        }
        var poisonCand = mazeShuffle(cellsInfo.filter(function (c5) { return !c5.onPath && c5.depth >= 1 && c5.attach > 1 && subtreeEmpty(c5); }));
        // önce kolun ağzına en yakın olanlar (oyuncu kola girer girmez görür)
        poisonCand.sort(function (p5, q5) { return p5.depth - q5.depth; });
        var poisonAttach = {};
        poisonCand.forEach(function (c5) {
          if (poisonPlaced >= want.poison || poisonAttach[c5.attach]) return;
          // çıkmazın ucu değil, en az bir hücre ardında boşluk olsun ki tuzak anlamlı görünsün
          objects[mazeKey(c5.x, c5.y)] = { type: "poison" };
          poisonAttach[c5.attach] = true;
          poisonPlaced += 1;
        });
        if (duo) {
          var gemN = 0;
          Object.keys(objects).forEach(function (k) { if (objects[k].type === "shard") { objects[k].color = gemN % 2 ? "gunes" : "bulut"; gemN += 1; } });
        }
        required += detours;
        // Tüm zincir/sandık/anahtar eklemeleri bittikten sonra kilitli kapı-anahtar çiftlerinin gerçek durumunu ve fizik geçilebilirliğini denetle.
        var chestKeysCheck = {};
        Object.keys(objects).forEach(function (k) {
          var o = objects[k];
          if (o && o.type === "kchest") {
            var gPair = Object.keys(objects).filter(function (gk9) { return objects[gk9].type === "gate" && objects[gk9].c === o.c; })[0];
            if (gPair && info[k] && info[gPair]) keyGatePairs = keyGatePairs.filter(function (p9) { return p9.gate !== info[gPair]; }).concat([{ key: info[k], gate: info[gPair], bfs: bfsDist(info[k].x, info[k].y, info[gPair].x, info[gPair].y), manhattan: manhattan(info[k], info[gPair]) }]);
          }
          if (o && (o.type === "chest" || o.type === "cage")) chestKeysCheck[k] = true;
        });
        var keyGateGaps = keyGatePairs.map(function (pair) { return pair.gate.attach - pair.key.attach; });
        var keyGateBfs = keyGatePairs.map(function (pair) { return pair.bfs != null ? pair.bfs : bfsDist(pair.key.x, pair.key.y, pair.gate.x, pair.gate.y); });
        var keyGateManh = keyGatePairs.map(function (pair) { return pair.manhattan != null ? pair.manhattan : manhattan(pair.key, pair.gate); });
        var offPathAllKeys = keyGatePairs.every(function (pair) { return !pair.key.onPath; }) && leverDoorPairs.every(function (pair) { return !pair.lever.onPath; });
        var leverDoorGaps = leverDoorPairs.map(function (pair) { return pair.door.attach - pair.lever.attach; });
        var leverDoorBfs = leverDoorPairs.map(function (pair) { return pair.bfs; });
        var goldChestGaps = [], missingGoldKey = false, branchAttaches = {}, rewardAttaches = {}, mandatoryCount = 0, startHazards = [];
        var rewardTypes = { key: 1, gkey: 1, shard: 1, guitar: 1, dye: 1, cat: 1, cage: 1, dog: 1, chest: 1, boots: 1 };
        var mandatoryTypes = { gate: 1, fire: 1, tgate: 1, hgate: 1, iceblock: 1, ldoor: 1 };
        Object.keys(objects).forEach(function (ok) {
          var oo = objects[ok], inf = info[ok];
          if (!oo) return;
          if (inf && !inf.onPath && inf.depth >= 1) {
            branchAttaches[inf.attach] = true;
            if (rewardTypes[oo.type]) rewardAttaches[inf.attach] = true;
          }
          if (inf && inf.onPath && mandatoryTypes[oo.type]) mandatoryCount += 1;
        });
        var gkeyKeys = Object.keys(objects).filter(function (gk2) { return objects[gk2].type === "gkey"; });
        Object.keys(chestKeysCheck).forEach(function (ck2) {
          if (!gkeyKeys.length) missingGoldKey = true;
          var xy = ck2.split(",").map(Number), dist2 = {}, q2 = [{ x: xy[0], y: xy[1] }]; dist2[ck2] = 0;
          for (var qi2 = 0; qi2 < q2.length; qi2 += 1) MAZE_DIRS.forEach(function (d2) { var nx2 = q2[qi2].x + d2.x, ny2 = q2[qi2].y + d2.y, nk2 = mazeKey(nx2, ny2); if (open(nx2, ny2) && !(nk2 in dist2)) { dist2[nk2] = dist2[mazeKey(q2[qi2].x, q2[qi2].y)] + 1; q2.push({ x: nx2, y: ny2 }); } });
          gkeyKeys.forEach(function (gk2) { if (dist2[gk2] != null) goldChestGaps.push(dist2[gk2]); });
        });
        function startDistance(x, y) { var i = info[mazeKey(x, y)]; return i ? i.attach + i.depth : Infinity; }
        function addStartHazard(x, y, type) { var d = startDistance(x, y); if (d < GAMEPLAY_STANDARDS.maxStartHazardDistance) startHazards.push({ type: type, distance: d }); }
        Object.keys(objects).forEach(function (k) { var o = objects[k], xy = k.split(",").map(Number); if (o && (o.type === "poison" || o.type === "fire" || o.type === "lava")) addStartHazard(xy[0], xy[1], o.type); });
        vents.forEach(function (v) { addStartHazard(v.x, v.y, "vent"); });
        shadows.forEach(function (v) { addStartHazard(v.x, v.y, "shadow"); });
        wisps.forEach(function (w) { (w.route || []).forEach(function (v) { addStartHazard(v.x, v.y, w.bug ? "bug" : "wisp"); }); });
        var pathTurns = 0;
        for (var pt = 1; pt < L - 1; pt += 1) {
          if (path[pt].x - path[pt - 1].x !== path[pt + 1].x - path[pt].x || path[pt].y - path[pt - 1].y !== path[pt + 1].y - path[pt].y) pathTurns += 1;
        }
        var physics = verifyMazePhysics(grid, start, goal, objects, duo, tuning, info);
        var minGoalReq = minGoalPathFor(level, mode);
        var mandatoryDensity = mandatoryCount / Math.max(1, L - 1);
        var reqGap = level >= 3 ? GAMEPLAY_STANDARDS.minKeyGatePathGap : 3;
        var reqBfs = level >= 3 ? GAMEPLAY_STANDARDS.minKeyGateBfsDist : 4;
        var reqMan = level >= 3 ? GAMEPLAY_STANDARDS.minKeyGateManhattan : 2;
        var reqBranches = level >= 3 ? GAMEPLAY_STANDARDS.minCollectibleBranches : 1;
        var quality = {
          minKeyGateGap: keyGateGaps.length ? Math.min.apply(Math, keyGateGaps) : null,
          minKeyGateBfsDist: keyGateBfs.length ? Math.min.apply(Math, keyGateBfs) : null,
          minKeyGateManhattan: keyGateManh.length ? Math.min.apply(Math, keyGateManh) : null,
          minLeverDoorGap: leverDoorGaps.length ? Math.min.apply(Math, leverDoorGaps) : null,
          minLeverDoorBfsDist: leverDoorBfs.length ? Math.min.apply(Math, leverDoorBfs) : null,
          offPathAllKeys: offPathAllKeys,
          minGoldKeyChestDistance: goldChestGaps.length ? Math.min.apply(Math, goldChestGaps) : null,
          missingGoldKey: missingGoldKey,
          pathLength: L - 1,
          minGoalRequired: minGoalReq,
          pathTurns: pathTurns,
          branchCount: Object.keys(branchAttaches).length,
          collectibleBranchCount: Object.keys(rewardAttaches).length,
          mandatoryDensity: mandatoryDensity,
          startHazards: startHazards,
          physicsSolvable: physics.solvable,
          physicsIssues: physics.issues,
          physicsMinSteps: physics.minSteps
        };
        // ===== Anlamlı yerleşim (10 Aralık 2026, kullanıcı geri bildirimi): engel dolanılabiliyorsa ya da hiçbir şeyi
        // korumuyorsa, lav kavşağa düşmüşse bölüm yeniden üretilir.
        var BLOCKER_TYPES = { gate: 1, ldoor: 1, tgate: 1, lgate: 1, fire: 1, lava: 1, iceblock: 1, hgate: 1 };
        var REWARD_SET = { shard: 1, chest: 1, gkey: 1, cage: 1, key: 1, lever: 1, box: 1, boots: 1, guitar: 1, dye: 1, dog: 1, cat: 1, kchest: 1, ckey: 1, plate: 1, water: 1, bucket: 1, hplate: 1 };
        function reachWithout(blockedKey) {
          var seen = {}, q = [start];
          seen[mazeKey(start.x, start.y)] = true;
          for (var ri = 0; ri < q.length; ri += 1) {
            var rc = q[ri], ro = objects[mazeKey(rc.x, rc.y)];
            var nbs = ro && ro.type === "portal" && ro.pair ? [ro.pair] : MAZE_DIRS.map(function (d) { return { x: rc.x + d.x, y: rc.y + d.y }; });
            nbs.forEach(function (nb) {
              var nk = mazeKey(nb.x, nb.y);
              if (seen[nk] || nk === blockedKey || !open(nb.x, nb.y)) return;
              seen[nk] = true; q.push(nb);
            });
          }
          return seen;
        }
        var reachAll = reachWithout(null);
        var rewardKeys = Object.keys(objects).filter(function (k) { return REWARD_SET[objects[k].type] && reachAll[k]; });
        var bypassable = [], emptyGuards = [], lavaJunctions = [];
        Object.keys(objects).forEach(function (k) {
          var o = objects[k];
          if (!BLOCKER_TYPES[o.type]) return;
          var xy = k.split(",").map(Number), inf = info[k];
          if (o.type === "lava") {
            var openN = MAZE_DIRS.filter(function (d) { return open(xy[0] + d.x, xy[1] + d.y); }).length;
            if (openN >= 3) lavaJunctions.push(k);
          }
          var r = reachWithout(k);
          if (inf && inf.onPath) { if (r[mazeKey(goal.x, goal.y)]) bypassable.push(o.type + "@" + k); }
          else if (rewardKeys.every(function (rk) { return r[rk]; })) emptyGuards.push(o.type + "@" + k);
        });
        quality.bypassableBlockers = bypassable;
        quality.emptyGuards = emptyGuards;
        quality.lavaJunctions = lavaJunctions;
        quality.issues = [];
        if (quality.pathLength < minGoalReq) quality.issues.push("short-goal-path");
        if (level >= 3 && pathTurns < GAMEPLAY_STANDARDS.minPathTurns) quality.issues.push("few-path-turns");
        if (quality.minKeyGateGap != null && quality.minKeyGateGap < reqGap) quality.issues.push("key-too-close-to-gate");
        if (quality.minKeyGateBfsDist != null && quality.minKeyGateBfsDist < reqBfs) quality.issues.push("key-too-close-bfs");
        if (quality.minKeyGateManhattan != null && quality.minKeyGateManhattan < reqMan) quality.issues.push("key-too-close-manhattan");
        if (!offPathAllKeys) quality.issues.push("on-path-key-or-lever");
        if (quality.minLeverDoorGap != null && quality.minLeverDoorGap < (level >= 3 ? GAMEPLAY_STANDARDS.minLeverDoorPathGap : 3)) quality.issues.push("lever-too-close-to-door");
        if (quality.minGoldKeyChestDistance != null && quality.minGoldKeyChestDistance < (level >= 3 ? GAMEPLAY_STANDARDS.minGoldKeyChestDistance : 5)) quality.issues.push("gold-key-too-close-to-chest");
        if (missingGoldKey) quality.issues.push("missing-gold-key");
        if (quality.mandatoryDensity > GAMEPLAY_STANDARDS.maxMandatoryDensity) quality.issues.push("mandatory-density");
        if (quality.startHazards.length) quality.issues.push("hazard-near-start");
        var branchFloor = quality.pathLength >= 36 ? 1 : reqBranches;
        if (quality.branchCount < branchFloor && level >= 3) quality.issues.push("no-reward-branch");
        if (!physics.solvable || physics.issues.length) quality.issues.push("physics-unsolvable");
        if (bypassable.length) quality.issues.push("bypassable-blocker");
        if (emptyGuards.length) quality.issues.push("blocker-guards-nothing");
        if (lavaJunctions.length) quality.issues.push("lava-at-junction");
        quality.ok = quality.issues.length === 0;
        return { objects: objects, vents: vents, wisps: wisps, shadows: shadows, shards: shards, required: required, pathLength: L - 1, portals: portals, duo: duo, optExtra: optExtra, quality: quality };
      }

      // Tam fizik durum-uzayı doğrulayıcısı: buz kayması, bant, lav atlaması, su/ateş/kova, buz bloğu,
      // anahtarlar, şalterler, zamanlı plaka/kutu, pembe kapı/plaka, ayna/ışık, çöken zemin ve tek yönlü portal
      // kurallarını simüle ederek haritanın hem tek hem iki kahramanda gerçekten geçilebildiğini kanıtlar.
      function verifyMazePhysics(grid, start, goal, objects, duo, tuning, info) {
        var issues = [];
        var h = grid.length, w = h ? grid[0].length : 0;
        function isOpen(x, y) { return x >= 0 && y >= 0 && x < w && y < h && grid[y][x] === 0; }
        // 1) Statik geometri & yan yana sıkışma denetimi (buz/bant/lav kavşakta veya bitişiğinde olamaz)
        Object.keys(objects).forEach(function (k) {
          var o = objects[k];
          if (!o) return;
          var xy = k.split(",").map(Number), x = xy[0], y = xy[1];
          if (o.type === "ice" || o.type === "belt" || o.type === "lava") {
            var nUp = isOpen(x, y - 1), nDn = isOpen(x, y + 1), nLt = isOpen(x - 1, y), nRt = isOpen(x + 1, y);
            var cnt = (nUp ? 1 : 0) + (nDn ? 1 : 0) + (nLt ? 1 : 0) + (nRt ? 1 : 0);
            var aligned = (nUp && nDn && !nLt && !nRt) || (nLt && nRt && !nUp && !nDn);
            if (cnt !== 2 || !aligned) issues.push("hazard-on-junction:" + o.type + "@" + k);
          }
          if (o.type === "ice") {
            for (var d = 0; d < 4; d += 1) {
              var no = objects[mazeKey(x + MAZE_DIRS[d].x, y + MAZE_DIRS[d].y)];
              if (no && (no.type === "lava" || no.type === "poison" || no.type === "belt" || no.type === "crumble" || no.type === "fire")) {
                issues.push("ice-adjacent-hazard:" + no.type + "@" + k);
              }
            }
          }
          if (o.type === "lava") {
            var nU = isOpen(x, y - 1), nD = isOpen(x, y + 1);
            var axis = (nU && nD) ? [[0, -1], [0, 1]] : [[-1, 0], [1, 0]];
            axis.forEach(function (dv) {
              var ax = x + dv[0], ay = y + dv[1], ao = objects[mazeKey(ax, ay)];
              if (!isOpen(ax, ay) || (ao && /ice|belt|lava|poison|gate|tgate|hgate|ldoor|lgate|iceblock/.test(ao.type))) {
                issues.push("lava-bad-landing@" + k);
              }
            });
          }
        });
        if (issues.length) return { solvable: false, issues: issues, minSteps: -1 };

        // 2) Dalga tabanlı gerçek fizik ulaşılabilirlik doğrulaması
        var st = {
          openGates: {}, keys: {}, levers: {}, tgateOpen: {}, hgateOpen: {},
          melted: {}, quenched: {}, buckets: {}, plates: [], boxSeen: false,
          lgateOpen: false, brokenCrumble: {}, mirrorsReachable: 0
        };
        var keysAll = Object.keys(objects);
        var mirrorKeys = keysAll.filter(function (k) { return objects[k].type === "mirror"; });
        var hasLight = keysAll.some(function (k) { return objects[k].type === "emitter"; }) && keysAll.some(function (k) { return objects[k].type === "detector"; });
        var plateStepMax = (tuning && tuning.plateSteps) || 8;
        var wetMax = (tuning && tuning.wetSteps) || 12;

        function canLightSolve() {
          if (!hasLight) return true;
          if (st.mirrorsReachable < mirrorKeys.length) return false;
          var emK = keysAll.filter(function (k) { return objects[k].type === "emitter"; });
          function testCombo(idx) {
            if (idx >= mirrorKeys.length) {
              var hit = false;
              emK.forEach(function (ek) {
                var eo = objects[ek], xy = ek.split(",").map(Number), x = xy[0], y = xy[1], d = (eo.d || [1, 0]).slice();
                for (var g0 = 0; g0 < 120; g0 += 1) {
                  x += d[0]; y += d[1];
                  if (!isOpen(x, y)) break;
                  var ck = mazeKey(x, y), co = objects[ck];
                  if (co && (co.type === "gate" && !st.openGates[ck] || co.type === "ldoor" && !st.levers[co.c] || co.type === "tgate" && !st.tgateOpen[ck] || co.type === "hgate" && !st.hgateOpen[co.g] || co.type === "lgate" && !st.lgateOpen || co.type === "iceblock" && !st.melted[ck])) break;
                  if (co && co.type === "mirror") { d = co.m === "/" ? [-d[1], -d[0]] : [d[1], d[0]]; continue; }
                  if (co && co.type === "detector") { hit = true; break; }
                }
              });
              return hit;
            }
            var mk = mirrorKeys[idx], orig = objects[mk].m, ok2 = false;
            objects[mk].m = "/"; if (testCombo(idx + 1)) ok2 = true;
            if (!ok2) { objects[mk].m = "\\"; if (testCombo(idx + 1)) ok2 = true; }
            objects[mk].m = orig;
            return ok2;
          }
          return testCombo(0);
        }

        function canStep(heroIdx, nx, ny) {
          if (!isOpen(nx, ny)) return false;
          var nk = mazeKey(nx, ny), o = objects[nk];
          if (!o) return true;
          if (o.type === "poison") return false;
          if (o.type === "gate" && !st.openGates[nk]) return false;
          if (o.type === "ldoor" && !st.levers[o.c]) return false;
          if (o.type === "tgate" && !st.tgateOpen[nk]) return false;
          if (o.type === "hgate" && !st.hgateOpen[o.g]) return false;
          if (o.type === "lgate" && !st.lgateOpen) return false;
          if (o.type === "iceblock" && !st.melted[nk]) return false;
          if (o.type === "water" && heroIdx === 1) return false;
          if (o.type === "fire" && heroIdx === 0 && !st.quenched[nk]) return false;
          return true;
        }

        function simStep(heroIdx, hx, hy, dx, dy) {
          var nx = hx + dx, ny = hy + dy;
          if (!isOpen(nx, ny)) return null;
          var nk = mazeKey(nx, ny), o = objects[nk];
          // Lav atlama (Bulut)
          if (o && o.type === "lava" && heroIdx === 0) {
            var lx = nx + dx, ly = ny + dy, lko = objects[mazeKey(lx, ly)];
            if (!canStep(heroIdx, lx, ly) || (lko && lko.type === "lava")) return null;
            nx = lx; ny = ly; nk = mazeKey(nx, ny); o = objects[nk];
          } else {
            if (!canStep(heroIdx, nx, ny)) return null;
          }
          // Buz ve itici bant kayması: durulana dek gerçek adımlarla ilerle
          var cx = nx, cy = ny, enteredPortal = null;
          for (var g1 = 0; g1 < 40; g1 += 1) {
            var ck = mazeKey(cx, cy), co = objects[ck];
            if (co && co.type === "portal" && co.pair && isOpen(co.pair.x, co.pair.y)) {
              enteredPortal = { x: cx, y: cy };
              cx = co.pair.x; cy = co.pair.y;
              break;
            }
            var isIce = co && co.type === "ice";
            var isBelt = co && co.type === "belt" && (
              (co.d === "r" && dx === 1 && dy === 0) || (co.d === "l" && dx === -1 && dy === 0) ||
              (co.d === "d" && dx === 0 && dy === 1) || (co.d === "u" && dx === 0 && dy === -1)
            );
            if (!isIce && !isBelt) break;
            var sx = cx + dx, sy = cy + dy, sk = mazeKey(sx, sy), so = objects[sk];
            if (!isOpen(sx, sy)) break;
            if (so && so.type === "lava" && heroIdx === 0) break;
            if (!canStep(heroIdx, sx, sy)) break;
            cx = sx; cy = sy;
          }
          return { x: cx, y: cy, enteredPortal: enteredPortal };
        }

        var reached = [{}, {}], distMaps = [{}, {}];
        function runBfs(heroIdx) {
          var vis = {}, q = [{ x: start.x, y: start.y, d: 0 }];
          vis[mazeKey(start.x, start.y)] = 0;
          for (var qi = 0; qi < q.length; qi += 1) {
            var c = q[qi];
            for (var di = 0; di < 4; di += 1) {
              var dr = MAZE_DIRS[di];
              var nx = c.x + dr.x, ny = c.y + dr.y, nk = mazeKey(nx, ny);
              // Yaklaşılabilen kilitli engelleri (ateş/buzbloğu/kapı vb.) özel ön-koşullarla aç
              var oAdj = isOpen(nx, ny) ? objects[nk] : null;
              if (oAdj && oAdj.type === "iceblock" && heroIdx === 1 && !st.melted[nk]) { st.melted[nk] = true; }
              if (oAdj && oAdj.type === "fire" && heroIdx === 0 && !st.quenched[nk]) {
                if (Object.keys(st.buckets).length > 0) { st.quenched[nk] = true; }
              }
              var res = simStep(heroIdx, c.x, c.y, dr.x, dr.y);
              if (!res) continue;
              if (res.enteredPortal) {
                var epk = mazeKey(res.enteredPortal.x, res.enteredPortal.y);
                if (!(epk in vis)) vis[epk] = c.d + 1;
              }
              var rk = mazeKey(res.x, res.y);
              if (!(rk in vis)) {
                vis[rk] = c.d + 1;
                q.push({ x: res.x, y: res.y, d: c.d + 1 });
              }
            }
          }
          distMaps[heroIdx] = vis;
          reached[heroIdx] = vis;
        }

        for (var wave = 0; wave < 14; wave += 1) {
          var progress = false;
          runBfs(0);
          if (duo) runBfs(1);

          // Erişilen eşyalar & mekanikleri topla
          var heroesN = duo ? 2 : 1;
          for (var hi = 0; hi < heroesN; hi += 1) {
            var rMap = reached[hi];
            Object.keys(rMap).forEach(function (rk) {
              var ro = objects[rk];
              if (!ro) return;
              if (ro.type === "key" && !st.keys[rk]) { st.keys[rk] = ro.c || "any"; progress = true; }
              if (ro.type === "ckey" && !st.keys[rk]) { st.keys[rk] = "ckey"; progress = true; }
              if (ro.type === "kchest" && !st.keys[rk] && Object.keys(st.keys).some(function (kk) { return st.keys[kk] === "ckey"; })) {
                st.keys[rk] = ro.c || "any"; progress = true;
              }
              if (ro.type === "lever" && !st.levers[ro.c]) { st.levers[ro.c] = true; progress = true; }
              if (ro.type === "bucket" && hi === 0 && !st.buckets[rk]) { st.buckets[rk] = true; progress = true; }
              if (ro.type === "box" && !st.boxSeen) { st.boxSeen = true; progress = true; }
              if (ro.type === "plate" && st.plates.indexOf(rk) < 0) { st.plates.push(rk); progress = true; }
            });
          }
          // Anahtar -> Kapı kilidini aç
          keysAll.forEach(function (gk) {
            var go = objects[gk];
            if (!go || go.type !== "gate" || st.openGates[gk]) return;
            var need = go.heart ? "heart" : (go.c || "any");
            if (Object.keys(st.keys).some(function (kk) { return st.keys[kk] === need || st.keys[kk] === "any" || need === "any"; })) {
              var xy = gk.split(",").map(Number);
              var adjReach = MAZE_DIRS.some(function (d) {
                var ak = mazeKey(xy[0] + d.x, xy[1] + d.y);
                return (ak in reached[0]) || (duo && (ak in reached[1]));
              });
              if (adjReach) { st.openGates[gk] = true; progress = true; }
            }
          });
          // Su -> Ateş söndürme (yakındaki su veya kova ile)
          keysAll.forEach(function (fk) {
            var fo = objects[fk];
            if (!fo || fo.type !== "fire" || st.quenched[fk]) return;
            var fxy = fk.split(",").map(Number);
            var nearWater = keysAll.some(function (wk) {
              if (!objects[wk] || objects[wk].type !== "water" || !(wk in reached[0])) return false;
              var wxy = wk.split(",").map(Number);
              var d = info && info[fk] && info[wk] ? Math.abs(info[fk].attach - info[wk].attach) + info[fk].depth + info[wk].depth : Math.abs(wxy[0] - fxy[0]) + Math.abs(wxy[1] - fxy[1]);
              return d <= wetMax + 2;
            });
            if (nearWater || Object.keys(st.buckets).length > 0) {
              var adj0 = MAZE_DIRS.some(function (d) { return mazeKey(fxy[0] + d.x, fxy[1] + d.y) in reached[0]; });
              if (adj0) { st.quenched[fk] = true; progress = true; }
            }
          });
          // Zamanlı kristal plaka -> tgate
          keysAll.forEach(function (tk) {
            var to = objects[tk];
            if (!to || to.type !== "tgate" || st.tgateOpen[tk]) return;
            var txy = tk.split(",").map(Number);
            var okT = st.boxSeen || st.plates.some(function (pk) {
              var pxy = pk.split(",").map(Number);
              var d = info && info[tk] && info[pk] ? Math.abs(info[tk].attach - info[pk].attach) + info[pk].depth + info[tk].depth : Math.abs(pxy[0] - txy[0]) + Math.abs(pxy[1] - txy[1]);
              return d <= plateStepMax + 2;
            });
            if (okT) { st.tgateOpen[tk] = true; progress = true; }
          });
          // Pembe plaka -> hgate (duo: bir kahraman plakadayken diğer geçer; öte yandaki p2'den iki taraf da buluşur)
          if (duo) {
            keysAll.forEach(function (hk) {
              var ho = objects[hk];
              if (!ho || ho.type !== "hgate" || st.hgateOpen[ho.g]) return;
              var p1Reach = keysAll.some(function (pk) {
                var po = objects[pk];
                return po && po.type === "hplate" && po.g === ho.g && ((pk in reached[0]) || (pk in reached[1]));
              });
              if (st.boxSeen || p1Reach) { st.hgateOpen[ho.g] = true; progress = true; }
            });
          }
          // Işık bulmacası (ayna -> dedektör)
          if (hasLight && !st.lgateOpen) {
            st.mirrorsReachable = mirrorKeys.filter(function (mk) { return (mk in reached[0]) || (duo && (mk in reached[1])); }).length;
            if (canLightSolve()) { st.lgateOpen = true; progress = true; }
          }
          if (!progress) break;
        }

        var goalK = mazeKey(goal.x, goal.y);
        var goalOk = (goalK in reached[0]) && (!duo || (goalK in reached[1]));
        if (!goalOk) issues.push("goal-unreachable");
        // Zorunlu tek yönlü çöken zemin tuzağı kontrolü: portal çıkışa ulaşmalı
        keysAll.forEach(function (k) {
          var o = objects[k];
          if (o && o.type === "portal" && o.chain && o.pair) {
            var pk = mazeKey(o.pair.x, o.pair.y);
            if (!(k in reached[0]) || !(pk in reached[0])) issues.push("chain-portal-unreachable");
          }
        });
        return {
          solvable: issues.length === 0 && goalOk,
          issues: issues,
          minSteps: goalOk ? Math.max(reached[0][goalK] || 0, duo ? (reached[1][goalK] || 0) : 0) : -1
        };
      }

      function mazeHash(x, y, seed) {
        var h = (Math.imul(x + 1, 374761393) + Math.imul(y + 1, 668265263) + Math.imul(seed | 0, 1103515245)) | 0;
        h = Math.imul(h ^ (h >>> 13), 1274126177);
        h ^= h >>> 16;
        return (h >>> 0) / 4294967296;
      }

      function mazeIsWallAt(x, y) {
        if (!mazeGame || !mazeGame.grid[y] || typeof mazeGame.grid[y][x] === "undefined") return true;
        return mazeGame.grid[y][x] === 1;
      }

      var MAZE_OBJ_SVG = {
        hplate: '<svg viewBox="0 0 32 32"><ellipse cx="16" cy="18" rx="13" ry="10" fill="#4a1636" stroke="#1e0716" stroke-width="2"/><ellipse cx="16" cy="16" rx="11" ry="8" fill="#ff7ab0" stroke="#ffd0e4" stroke-width="1.5"/><path d="M16 21c-2-1.6-5.5-3.7-5.5-6.2 0-1.7 1.3-3 2.8-3 1.2 0 2.1.7 2.7 1.6.6-.9 1.5-1.6 2.7-1.6 1.5 0 2.8 1.3 2.8 3 0 2.5-3.5 4.6-5.5 6.2Z" fill="#fff" opacity=".9"/></svg>',
        hgate: '<svg viewBox="0 0 32 32"><rect x="3" y="3" width="26" height="26" rx="5" fill="rgba(120,20,70,.55)" stroke="#ff9cc4" stroke-width="2"/><path d="M9 4v24M16 4v24M23 4v24" stroke="#ff6aa8" stroke-width="3.4" stroke-linecap="round"/><path d="M9 4v24M16 4v24M23 4v24" stroke="#ffe0ee" stroke-width="1.1" stroke-linecap="round"/><path d="M16 21c-2-1.6-5.5-3.7-5.5-6.2 0-1.7 1.3-3 2.8-3 1.2 0 2.1.7 2.7 1.6.6-.9 1.5-1.6 2.7-1.6 1.5 0 2.8 1.3 2.8 3 0 2.5-3.5 4.6-5.5 6.2Z" fill="#ff4f8b" stroke="#fff" stroke-width="1"/></svg>',
        iceblock: '<svg viewBox="0 0 32 32"><path d="M4 8 16 3l12 5v16l-12 5-12-5Z" fill="#9fe3ff" stroke="#e8fbff" stroke-width="1.6" stroke-linejoin="round"/><path d="M4 8l12 5 12-5M16 13v16" fill="none" stroke="#5bb8e0" stroke-width="1.4"/><path d="M8 11v6M20 18l4-2" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".85"/></svg>',
        guitar: '<svg viewBox="0 0 40 40"><path d="M27.5 3.5l5 1.6 2 4.4-3.4 1.2-1.6-1.4-1.2 1.2-1.2-1.2Z" fill="#f4f1ea" stroke="#2a1a10" stroke-width="1"/><path d="M28.6 6.2l1.4.4M29.6 8.2l1.2.5M31.2 5.2l1 .6" stroke="#9a9a9a" stroke-width=".9"/><path d="M27 9.6 17.2 19.4" stroke="#8a4f1e" stroke-width="3.2" stroke-linecap="round"/><path d="M27 9.6 17.2 19.4" stroke="#d9a35a" stroke-width="1.4" stroke-linecap="round"/><path d="M24.6 12l.8.8M22.4 14.2l.8.8M20.2 16.4l.8.8" stroke="#fff" stroke-width=".7"/><path d="M14.6 15.6c2.6-1.6 5.2-.6 5.4 1.4.2 1.2-.8 2-.4 3 .6 1.4 2.8 1.2 3.2 3 .6 2.6-1.6 5.6-4.4 7.8-3.6 2.8-8.4 4.4-11.2 2.4-2.6-1.8-2.2-5.8-.4-8.8.8-1.4 2.2-2.4 1.8-3.6-.4-1.4-2.2-1.4-2-3 .2-2.4 3.6-3 5.8-2 .8.4 1.4.4 2.2-.2Z" fill="#e8283c" stroke="#3a0810" stroke-width="1.2" stroke-linejoin="round"/><path d="M15.4 18.4c1.6-.4 2.8.4 2.8 1.6 0 1.4-1.4 2-1 3.4.4 1.2 2 1.4 1.8 2.8-.2 1.8-2.6 3.6-5 4.2-2 .6-3.8 0-4.2-1.4-.4-1.6 1.2-2.6 1-4-.2-1.2-1.6-1.8-1-3 .6-1.4 2.8-1.4 3.6-1.8.8-.4 1.2-1.6 2-1.8Z" fill="#fff4f0" opacity=".95"/><path d="M11 22.6l3.4-3.4M12.4 25.2l3.4-3.4" stroke="#1a1a1a" stroke-width="1.6" stroke-linecap="round"/><path d="M11 22.6l3.4-3.4M12.4 25.2l3.4-3.4" stroke="#c9c9c9" stroke-width=".6" stroke-linecap="round" stroke-dasharray=".8 .6"/><path d="M10.2 28.8l2.6-2.6" stroke="#3a3a3a" stroke-width="1.4"/><circle cx="17" cy="27.4" r=".9" fill="#ffd34d"/><circle cx="18.8" cy="25.4" r=".9" fill="#ffd34d"/><path d="M9.6 29.6 26.6 12.6" stroke="#fff" stroke-width=".35" opacity=".85"/><path d="M8.8 28.8 25.8 11.8" stroke="#fff" stroke-width=".35" opacity=".85"/><path d="M19.6 30.4c1.6 1.4 1 3.4-.6 4.6" stroke="#2a2a2a" stroke-width=".9" fill="none"/></svg>',
        chest: '<svg viewBox="0 0 32 32"><path d="M5 14h22v12a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2Z" fill="#a8622a" stroke="#4a2408" stroke-width="1.4"/><path d="M5 14c0-5 4.5-8 11-8s11 3 11 8Z" fill="#c27a36" stroke="#4a2408" stroke-width="1.4"/><path d="M5 14h22M10 7.6V28M22 7.6V28" stroke="#f2c14e" stroke-width="2"/><rect x="13.5" y="12" width="5" height="6" rx="1" fill="#ffd34d" stroke="#7a5200" stroke-width="1"/><circle cx="16" cy="15" r="1" fill="#3a2400"/><path d="M16 15v1.6" stroke="#3a2400" stroke-width="1"/></svg>',
        gkey: '<svg viewBox="0 0 32 32"><circle cx="11" cy="11" r="6" fill="none" stroke="#ffd34d" stroke-width="3.2"/><circle cx="11" cy="11" r="6" fill="none" stroke="#a87400" stroke-width=".8"/><path d="M15.2 15.2 26 26M21 21l3-3M24 24l2.6-2.6" stroke="#ffd34d" stroke-width="3.2" stroke-linecap="round"/><path d="M8.5 8.5l1.6 1.6" stroke="#fff6c0" stroke-width="1.4" stroke-linecap="round"/></svg>',
        boots: '<svg viewBox="0 0 32 32"><path d="M9 5h7v12l9 4c2 1 2 6-1 6H8c-1.4 0-2-1-2-2V18c0-2 1-3 3-4Z" fill="#ff5f9e" stroke="#7a1040" stroke-width="1.4" stroke-linejoin="round"/><path d="M6 23h20" stroke="#fff" stroke-width="1.6"/><path d="M9 9h7M9 12h7" stroke="#ffd1e3" stroke-width="1.3"/><path d="M2 11h4M1 15h5M3 19h3" stroke="#7fd8ff" stroke-width="1.6" stroke-linecap="round"/></svg>',
        dye: '<svg viewBox="0 0 32 32"><rect x="10" y="9" width="12" height="19" rx="3" fill="#2b8cff" stroke="#0a2a66" stroke-width="1.6"/><rect x="12" y="4" width="8" height="6" rx="1.5" fill="#e8f4ff" stroke="#0a2a66" stroke-width="1.4"/><path d="M12.5 15c2-2 5-2 7 0M12.5 19c2-2 5-2 7 0" stroke="#bfe6ff" stroke-width="1.6" fill="none" stroke-linecap="round"/><path d="M23 7c3 1 4 4 3 7" stroke="#61c5ff" stroke-width="2" fill="none" stroke-linecap="round"/></svg>',
        bucket: '<svg viewBox="0 0 32 32"><path d="M7 11h18l-2.5 16a2 2 0 0 1-2 1.7h-9a2 2 0 0 1-2-1.7Z" fill="#8a96b0" stroke="#2a3048" stroke-width="1.6"/><ellipse cx="16" cy="11" rx="9" ry="3" fill="#2bb6ff" stroke="#2a3048" stroke-width="1.4"/><path d="M8 11c0-6 16-6 16 0" fill="none" stroke="#2a3048" stroke-width="1.6"/><path d="M12 10.5c2-1 5-1 7 0" stroke="#d8f6ff" stroke-width="1.4" fill="none"/><path d="M10 16l1 8" stroke="#c8d2e8" stroke-width="1.6" stroke-linecap="round"/></svg>',
        cat: '<svg viewBox="0 0 32 32"><path d="M6 9l4 5h12l4-5 1 9c0 6-5 10-11 10S5 24 5 18Z" fill="#fbfbff" stroke="#9aa0c0" stroke-width="1.4" stroke-linejoin="round"/><path d="M7.5 11l2 3M24.5 11l-2 3" stroke="#ffb3c8" stroke-width="1.6"/><circle cx="12" cy="18" r="2.2" fill="#2b8cff"/><circle cx="20" cy="18" r="2.2" fill="#f2b632"/><circle cx="12.4" cy="17.4" r=".7" fill="#fff"/><circle cx="20.4" cy="17.4" r=".7" fill="#fff"/><path d="M16 21l-1.2 1.2h2.4Z" fill="#ff8fab"/><path d="M14 23.5c1 .8 3 .8 4 0M5 20h6M5 22.5l6-1M27 20h-6M27 22.5l-6-1" stroke="#9aa0c0" stroke-width=".9" fill="none"/></svg>',
        key: '<svg viewBox="0 0 32 32"><circle cx="11" cy="11" r="6" fill="none" stroke="#5a3a12" stroke-width="6"/><path d="M15.5 15.5 27 27M22 22l3.5-3.5M25 25l3-3" stroke="#5a3a12" stroke-width="6" stroke-linecap="round"/><circle cx="11" cy="11" r="6" fill="none" stroke="#ffd76a" stroke-width="3.4"/><path d="M15.5 15.5 27 27M22 22l3.5-3.5M25 25l3-3" stroke="#ffd76a" stroke-width="3.4" stroke-linecap="round"/><circle cx="9" cy="9" r="1.6" fill="#fff6cc"/></svg>',
        gate: '<svg viewBox="0 0 32 32"><rect x="3" y="3" width="26" height="27" rx="4" fill="#6e4a2a" stroke="#2b1b0f" stroke-width="2"/><path d="M9.5 4v25M16 4v25M22.5 4v25" stroke="#3b2814" stroke-width="2.6"/><path d="M3 10h26M3 23h26" stroke="#8a8f94" stroke-width="2.4"/><rect x="11" y="14.5" width="10" height="9" rx="2" fill="#f2c85b" stroke="#5f3f12" stroke-width="1.6"/><path d="M13 14.5v-3a3 3 0 0 1 6 0v3" fill="none" stroke="#f2c85b" stroke-width="2.2"/><circle cx="16" cy="18.5" r="1.4" fill="#5f3f12"/></svg>',
        fire: '<svg viewBox="0 0 32 32"><g class="maze-flame-a"><path d="M16 2c2.5 6 10 9 10 18a10 10 0 0 1-20 0c0-5 3-8 4.5-12 1 3 2.2 4.5 3.5 4.5C14 8.5 14 5 16 2Z" fill="#ff5a2a"/></g><g class="maze-flame-b"><path d="M16 11c1.5 3.5 6 5.5 6 10.5a6 6 0 0 1-12 0c0-3.5 2-5 3-7.5.6 1.6 1.2 2.3 2.2 2.3 0-2.2-.4-3.6.8-5.3Z" fill="#ffb238"/><path d="M16 19c.8 1.8 3 2.8 3 5a3 3 0 0 1-6 0c0-1.7 1.2-2.6 1.7-3.8.5.8 1 1 1.3 1-.1-.9.1-1.5 0-2.2Z" fill="#fff1a8"/></g></svg>',
        vent: '<svg viewBox="0 0 32 32"><rect x="4" y="4" width="24" height="24" rx="5" fill="#4d4640" stroke="#1d1815" stroke-width="2"/><path d="M10 9v14M14 9v14M18 9v14M22 9v14" stroke="#1c1714" stroke-width="2.4" stroke-linecap="round"/><rect x="4" y="4" width="24" height="24" rx="5" fill="none" stroke="#8a7d70" stroke-width="1" opacity=".6"/></svg>',
        plate: '<svg viewBox="0 0 32 32"><ellipse cx="16" cy="18" rx="13" ry="10" fill="#2a1f4a" stroke="#120c24" stroke-width="2"/><ellipse cx="16" cy="16" rx="11" ry="8" fill="#9b6bff" stroke="#e2ccff" stroke-width="1.5"/><path d="M12.5 11.5h7l-2.5 4.5 2.5 4.5h-7l2.5-4.5Z" fill="#fff4c8" stroke="#5a2bd8" stroke-width="1"/></svg>',
        tgate: '<svg viewBox="0 0 32 32"><rect x="3" y="3" width="26" height="26" rx="5" fill="rgba(60,20,120,.55)" stroke="#c9a6ff" stroke-width="2"/><path d="M9 4 7 28M16 4v24M23 4l2 24" stroke="#b48bff" stroke-width="3.4" stroke-linecap="round"/><path d="M9 4 7 28M16 4v24M23 4l2 24" stroke="#f0e2ff" stroke-width="1.2" stroke-linecap="round"/><circle cx="16" cy="16" r="4.5" fill="#fff4c8" stroke="#7a3cff" stroke-width="1.5"/><path d="M16 13.5V16l1.8 1.2" stroke="#5a2bd8" stroke-width="1.4" fill="none" stroke-linecap="round"/></svg>',
        crystal: '<svg viewBox="0 0 32 32"><path d="M16 2 24 12 16 30 8 12Z" fill="#bff4ff" stroke="#2aa7d8" stroke-width="1.6" stroke-linejoin="round"/><path d="M16 2v28M8 12h16" stroke="#fff" stroke-width="1.1" opacity=".85"/><path d="M11 9 9.5 12.5" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/></svg>',
        shard: '<svg viewBox="0 0 32 32"><path d="M9 5h14l7 9-14 16L2 14Z" fill="#ff5f9e" stroke="#6e0f3a" stroke-width="1.8" stroke-linejoin="round"/><path d="M2 14h28M9 5l3.5 9L16 5l3.5 9L23 5M12.5 14 16 30l3.5-16" fill="none" stroke="#ffc6de" stroke-width="1.2" opacity=".85"/><path d="M9.5 8 7.5 12" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/></svg>'
      };

      var MAZE_THEME_SVG = {
        rock: {
          key: '<svg viewBox="0 0 32 32"><path d="M16 29C9 22 4 15 5 9c1-4 5-6 11-6s10 2 11 6c1 6-4 13-11 20Z" fill="#ff3b5c" stroke="#3a0810" stroke-width="1.8"/><path d="M10 9c2-2 10-2 12 0" stroke="#ffd0d8" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M13 15l3 4 3-4" stroke="#fff" stroke-width="1.6" fill="none"/></svg>',
          gate: '<svg viewBox="0 0 32 32"><rect x="3" y="3" width="26" height="27" rx="3" fill="#1b1b22" stroke="#000" stroke-width="2"/><rect x="5" y="5" width="22" height="4" fill="#3a3a44"/><circle cx="9" cy="7" r="1" fill="#ffd34d"/><circle cx="13" cy="7" r="1" fill="#ffd34d"/><circle cx="16" cy="20" r="7.5" fill="#2a2a33" stroke="#555" stroke-width="1.5"/><circle cx="16" cy="20" r="3" fill="#111"/><rect x="12" y="11" width="8" height="5" rx="1.2" fill="#ff3b5c"/><path d="M14 11v-2a2 2 0 0 1 4 0v2" fill="none" stroke="#ff3b5c" stroke-width="1.6"/></svg>',
          vent: '<svg viewBox="0 0 32 32"><rect x="4" y="4" width="24" height="24" rx="4" fill="#1e1e26" stroke="#000" stroke-width="2"/><circle cx="16" cy="16" r="8.5" fill="#2c2c36" stroke="#666" stroke-width="1.4"/><circle cx="16" cy="16" r="3.2" fill="#0d0d12"/><circle cx="16" cy="16" r="5.6" fill="none" stroke="#444" stroke-width="1"/></svg>'
        },
        sehir: {
          key: '<svg viewBox="0 0 32 32"><rect x="3" y="8" width="26" height="17" rx="3" fill="#f4f1ea" stroke="#3a2a1a" stroke-width="1.6"/><rect x="3" y="8" width="26" height="5" rx="2" fill="#2a4fa8"/><rect x="6" y="15" width="7" height="8" rx="1.2" fill="#c9b8a0"/><circle cx="9.5" cy="18" r="2" fill="#7a5a40"/><path d="M15 16h10M15 19h8M15 22h6" stroke="#8a8a8a" stroke-width="1.4"/></svg>',
          gate: '<svg viewBox="0 0 32 32"><rect x="4" y="4" width="7" height="25" rx="2" fill="#9aa2b8" stroke="#2a2f45" stroke-width="1.5"/><rect x="21" y="4" width="7" height="25" rx="2" fill="#9aa2b8" stroke="#2a2f45" stroke-width="1.5"/><path d="M11 14h10M11 18h10M11 22h10" stroke="#e33b3b" stroke-width="2.4" stroke-linecap="round"/><rect x="5.5" y="7" width="4" height="3" rx=".8" fill="#e33b3b"/><rect x="22.5" y="7" width="4" height="3" rx=".8" fill="#4ade80"/></svg>'
        }
      };
      var MAZE_THEME_LABELS = {
        rock: { key: "Pena", keyGain: "+1 Pena", gateOpen: "Amfi açıldı!", gateLocked: "Pena lazım!" },
        sehir: { key: "Bilet kartı", keyGain: "+1 Kart", gateOpen: "Turnike açıldı!", gateLocked: "Kart lazım!" }
      };
      function mazeTheme() { return mazeGame ? (mazeGame.theme || getMazeStage(mazeGame.level).theme || "temple") : "temple"; }
      var CAT_SVG = { findik: '<svg viewBox="0 0 32 32"><path d="M4.6 7.2 10.4 12.6h11.2l5.8-5.4.9 10.6c0 6.4-5.2 10.6-12.3 10.6S3.7 24.2 3.7 17.8Z" fill="#8a7864" stroke="#2c241c" stroke-width="1.2" stroke-linejoin="round"/><path d="M6.4 10.2l2.6 3M25.6 10.2l-2.6 3" stroke="#e8a9a0" stroke-width="1.6" stroke-linecap="round"/><path d="M6 15.5c1.8-.6 3.4-.4 4.6.4M5.5 18.6c1.6-.4 3-.2 4 .5M26 15.5c-1.8-.6-3.4-.4-4.6.4M26.5 18.6c-1.6-.4-3-.2-4 .5M11.5 12.8l.8 2.4M20.5 12.8l-.8 2.4" stroke="#2f2820" stroke-width="1.3" stroke-linecap="round" fill="none"/><path d="M14.3 12.6 16 12l1.7.6.6 6.6c2.6.6 4.8 2.4 5 5.2-1.6 2.4-4.4 3.8-7.3 3.8s-5.7-1.4-7.3-3.8c.2-2.8 2.4-4.6 5-5.2Z" fill="#fbfaf6"/><ellipse cx="11.3" cy="17.6" rx="2.3" ry="2.5" fill="#bcc45a"/><ellipse cx="20.7" cy="17.6" rx="2.3" ry="2.5" fill="#bcc45a"/><ellipse cx="11.3" cy="17.8" rx="1.2" ry="2" fill="#141410"/><ellipse cx="20.7" cy="17.8" rx="1.2" ry="2" fill="#141410"/><circle cx="12" cy="16.8" r=".6" fill="#fff"/><circle cx="21.4" cy="16.8" r=".6" fill="#fff"/><path d="M14.6 21.2h2.8l-1.4 1.6Z" fill="#e7a07e" stroke="#3a2c26" stroke-width=".6" stroke-linejoin="round"/><path d="M13.8 23.9c1.2.8 3.2.8 4.4 0" stroke="#8d8a84" stroke-width=".8" fill="none" stroke-linecap="round"/><path d="M4.6 21l3.4-.3M4.9 23.2l3.2-.9M27.4 21l-3.4-.3M27.1 23.2l-3.2-.9" stroke="#f2f0ea" stroke-width=".8" stroke-linecap="round"/><path d="M22.6 7.6l3.4-2.4.5 4ZM22.6 7.6l-.9 3.6 2.8-.7Z" fill="#ff5f9e" stroke="#c0306a" stroke-width=".6"/></svg>', pamuk: '<svg viewBox="0 0 32 32"><path d="M4.4 18.4c0-7.6 5.2-12 11.6-12s11.6 4.4 11.6 12c0 6.2-5.2 10.4-11.6 10.4S4.4 24.6 4.4 18.4Z" fill="#8c8571" stroke="#2c2a20" stroke-width="1.2"/><path d="M6.6 11.4c.4-2.6 2.6-4.4 5-4.2-.9 2-2.6 3.6-5 4.2ZM25.4 11.4c-.4-2.6-2.6-4.4-5-4.2.9 2 2.6 3.6 5 4.2Z" fill="#7a735e" stroke="#2c2a20" stroke-width="1"/><path d="M13.2 8.6l1 3.4M16 8.2v3.8M18.8 8.6l-1 3.4M12 12.6c1.2-.8 2.8-1 4-.4 1.2-.6 2.8-.4 4 .4" stroke="#3a372a" stroke-width="1.3" fill="none" stroke-linecap="round"/><path d="M5.2 16.8c1.8-.4 3.4 0 4.4.8M5 19.8c1.6-.2 3 .2 3.8.9M26.8 16.8c-1.8-.4-3.4 0-4.4.8M27 19.8c-1.6-.2-3 .2-3.8.9M8.8 24.6c1.2-.2 2.4.3 3 1.1M23.2 24.6c-1.2-.2-2.4.3-3 1.1" stroke="#3a372a" stroke-width="1.2" fill="none" stroke-linecap="round"/><path d="M12 21.2c1.2-.9 2.6-1.2 4-1.2s2.8.3 4 1.2c-.2 2.6-2 4.4-4 4.4s-3.8-1.8-4-4.4Z" fill="#c4bca2"/><circle cx="11.3" cy="17" r="3" fill="#e2aa36"/><circle cx="20.7" cy="17" r="3" fill="#e2aa36"/><circle cx="11.3" cy="17.2" r="1.9" fill="#16120a"/><circle cx="20.7" cy="17.2" r="1.9" fill="#16120a"/><circle cx="12.2" cy="16" r=".75" fill="#fff"/><circle cx="21.6" cy="16" r=".75" fill="#fff"/><path d="M14.7 20.6h2.6l-1.3 1.5Z" fill="#c98a7a" stroke="#3a2c26" stroke-width=".6" stroke-linejoin="round"/><path d="M14 23.6c1.1.7 2.9.7 4 0" stroke="#4a4536" stroke-width=".8" fill="none" stroke-linecap="round"/><path d="M5 21.6l3.4-.2M5.3 23.6l3.2-.7M27 21.6l-3.4-.2M26.7 23.6l-3.2-.7" stroke="#ebe6d6" stroke-width=".8" stroke-linecap="round"/><path d="M22.8 6.6l3.2-2 .3 3.8ZM22.8 6.6l-1 3.3 2.7-.5Z" fill="#b58cff" stroke="#6a40b0" stroke-width=".6"/></svg>' };
      var DOG_SVG = '<svg viewBox="0 0 32 24"><path d="M25 12c3-1 5-3 5.5-6" stroke="#e0a64e" stroke-width="2.8" fill="none" stroke-linecap="round"/><ellipse cx="17.5" cy="14" rx="8.5" ry="5" fill="#e0a64e" stroke="#5a3a14" stroke-width="1"/><path d="M12 18.4v3.4M15.4 18.8v3M20.4 18.6v3.2M23.6 18v3.2" stroke="#c07c2e" stroke-width="2.2" stroke-linecap="round"/><circle cx="8.4" cy="10" r="5.2" fill="#e0a64e" stroke="#5a3a14" stroke-width="1"/><path d="M5 7.2c-2 .4-3 3-2 5.6 1.6 0 2.6-2 2.8-4.2Z" fill="#c07c2e" stroke="#5a3a14" stroke-width=".8"/><path d="M8 12.6c0-1 1-1.6 2.2-1.6h1.8c.8 0 1.2.8.6 1.6-.6.8-1.6 1.2-2.6 1.2S8 13.4 8 12.6Z" fill="#f6dba6"/><circle cx="12.6" cy="11.4" r=".9" fill="#1c140e"/><circle cx="8.8" cy="8.8" r=".9" fill="#2a1a0a"/><path d="M6 14.4c2 1.4 4.4 1.4 6 .2" stroke="#e8445a" stroke-width="1.4" fill="none"/></svg>';
      var DOG_NAME = "Karamel";
      var LAVA_SVG = '<svg viewBox="0 0 32 32"><rect x="1" y="1" width="30" height="30" rx="5" fill="#5a0e06"/><path d="M2 10c4-3 7 3 11 0s7-3 10 0 6 2 7 0v20H2Z" fill="#ff4a14"/><path d="M2 17c4-3 7 2 11-.6s7-2.6 10 0 6 1.6 7 0V30H2Z" fill="#ff8a2a"/><ellipse cx="9" cy="22" rx="3" ry="1.6" fill="#ffd34d"/><ellipse cx="22" cy="25" rx="3.6" ry="1.8" fill="#ffe08a"/><circle cx="15" cy="13" r="1.4" fill="#ffd34d"/><circle cx="25" cy="15" r="1" fill="#ffe08a"/></svg>';
      var HEART_GATE_SVG = '<svg viewBox="0 0 32 32"><rect x="3" y="3" width="26" height="26" rx="4" fill="#2c2248" stroke="#ffd34d" stroke-width="2"/><path d="M8 3v26M13 3v26M19 3v26M24 3v26" stroke="#ffe999" stroke-width="1.6"/><polygon points="16,7 18.6,12.5 24.6,13.2 20.1,17.3 21.3,23.2 16,20.2 10.7,23.2 11.9,17.3 7.4,13.2 13.4,12.5" fill="#ffd34d" stroke="#fff7d6" stroke-width="1.1"/></svg>';
      var HEART_KEY_SVG = '<svg viewBox="0 0 32 32"><polygon points="11,4.5 13,8.8 17.6,9.4 14.2,12.5 15.1,17 11,14.8 6.9,17 7.8,12.5 4.4,9.4 9,8.8" fill="#ffd34d" stroke="#fff7d6" stroke-width="1.2"/><path d="M13.4 15.6 26 28M21.4 23.4l2.8-2.8M24.2 26.2l2.6-2.6" stroke="#ffd34d" stroke-width="3" stroke-linecap="round"/></svg>';
      var CAT_BODY = { findik: null, pamuk: null };
      var KEY_COLOR_HEX = { red: "#ff4a5a", blue: "#3aa0ff", yellow: "#ffd34d", heart: "#ffd34d", any: "#ffd34d", green: "#3ad07a", purple: "#b06aff" };
      var KEY_COLOR_EMOJI = { red: "🟥", blue: "🟦", yellow: "🟨", heart: "⭐", any: "🗝" };
      function keyNeed(o) { return (o && o.c) || (o && o.heart ? "heart" : "any"); }
      // İkili bölümlerde anahtarı alan karakter taşır; ortağına yürüyüp aynı kareye girince anahtar ona geçer
      function curRing() {
        var g = mazeGame;
        if (!g) return {};
        if (g.duo && g.heroes && g.heroes[g.ctx]) { var h = g.heroes[g.ctx]; return h.ring || (h.ring = {}); }
        return g.keyRing || (g.keyRing = {});
      }
      function hasKeyFor(o) { var ring = curRing(), need = keyNeed(o); return (ring[need] || 0) > 0; }
      var BOX_SVG = '<svg viewBox="0 0 32 32"><rect x="5" y="7" width="22" height="20" rx="2" fill="#c8893e" stroke="#4a2a0a" stroke-width="1.6"/><path d="M5 13h22M5 21h22M11 7v20M21 7v20" stroke="#8a5420" stroke-width="1.4"/><path d="M7 9l18 16M25 9 7 25" stroke="#a86a2a" stroke-width="1" opacity=".6"/></svg>';
      function colorKeySvg(c) { var h = KEY_COLOR_HEX[c] || "#ffd34d"; return '<svg viewBox="0 0 32 32"><circle cx="11" cy="11" r="6.2" fill="none" stroke="' + h + '" stroke-width="3.4"/><circle cx="11" cy="11" r="6.2" fill="none" stroke="rgba(0,0,0,.35)" stroke-width=".8"/><path d="M15.4 15.4 26.5 26.5M21.2 21.2l3-3M24.4 24.4l2.6-2.6" stroke="' + h + '" stroke-width="3.4" stroke-linecap="round"/><path d="M8.6 8.6l1.6 1.6" stroke="#fff" stroke-width="1.4" stroke-linecap="round"/></svg>'; }
      function colorGateSvg(c) { var h = KEY_COLOR_HEX[c] || "#ffd34d"; return '<svg viewBox="0 0 32 32"><rect x="3" y="3" width="26" height="26" rx="4" fill="#2a1d14" stroke="' + h + '" stroke-width="2.4"/><path d="M8 3v26M13.3 3v26M18.7 3v26M24 3v26" stroke="' + h + '" stroke-width="1.8" opacity=".85"/><rect x="11.5" y="12" width="9" height="8" rx="1.6" fill="' + h + '" stroke="#1a1208" stroke-width="1"/><circle cx="16" cy="15.4" r="1.3" fill="#1a1208"/><path d="M16 15.8v2.4" stroke="#1a1208" stroke-width="1.2"/></svg>'; }
      function leverSvg(c, on) { var h = KEY_COLOR_HEX[c] || "#3ad07a"; return '<svg viewBox="0 0 32 32"><rect x="6" y="20" width="20" height="8" rx="2.5" fill="#3a3a4a" stroke="#14141c" stroke-width="1.2"/><rect x="9" y="22" width="14" height="3" rx="1.5" fill="' + h + '" opacity="' + (on ? 1 : .45) + '"/><path d="M16 22 ' + (on ? "24 7" : "8 7") + '" stroke="#d8d8e4" stroke-width="2.6" stroke-linecap="round"/><circle cx="' + (on ? 24 : 8) + '" cy="7" r="3.6" fill="' + h + '" stroke="#14141c" stroke-width="1.2"/></svg>'; }
      function ldoorSvg(c) { var h = KEY_COLOR_HEX[c] || "#3ad07a"; return '<svg viewBox="0 0 32 32"><rect x="2" y="2" width="28" height="28" rx="4" fill="' + h + '" opacity=".22" stroke="' + h + '" stroke-width="2.4"/><path d="M2 9h28M2 16h28M2 23h28" stroke="' + h + '" stroke-width="2.4"/><circle cx="16" cy="16" r="4" fill="#14141c" stroke="' + h + '" stroke-width="1.6"/><path d="M14 16l1.6 1.6L18.4 14" stroke="' + h + '" stroke-width="1.4" fill="none"/></svg>'; }
      var POISON_SVG = '<svg viewBox="0 0 32 32"><path d="M3 18c0-6 5-10 13-10s13 4 13 10-5 10-13 10S3 24 3 18Z" fill="#3fbf3a" stroke="#0f4a10" stroke-width="1.4"/><circle cx="10" cy="17" r="2.6" fill="#8ff07a"/><circle cx="20" cy="14" r="2" fill="#8ff07a"/><circle cx="23" cy="21" r="1.6" fill="#8ff07a"/><path d="M12.5 22.5c1-1.2 2.4-1.8 3.5-1.8s2.5.6 3.5 1.8" stroke="#0f4a10" stroke-width="1.2" fill="none"/><circle cx="13.5" cy="19.5" r="1" fill="#0f4a10"/><circle cx="18.5" cy="19.5" r="1" fill="#0f4a10"/></svg>';
      function beltSvg(d) { var r = { r: 0, d: 90, l: 180, u: 270 }[d] || 0; return '<svg viewBox="0 0 32 32"><rect x="1" y="4" width="30" height="24" rx="3" fill="#33384f" stroke="#14172a" stroke-width="1.2"/><g transform="rotate(' + r + ' 16 16)" class="belt-arrows"><path d="M5 10l5 6-5 6M13 10l5 6-5 6M21 10l5 6-5 6" stroke="#7fd8ff" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g></svg>'; }
      var BUG_SVG = '<svg viewBox="0 0 32 32"><path d="M10 9 6 5M22 9l4-4M7 16H3M25 16h4M8 22l-4 3M24 22l4 3" stroke="#1a1010" stroke-width="1.6" stroke-linecap="round"/><circle cx="16" cy="9" r="4.4" fill="#1a1010"/><ellipse cx="16" cy="18" rx="9" ry="9.6" fill="#ff3b30" stroke="#5a0a06" stroke-width="1.2"/><path d="M16 8.6v19" stroke="#1a1010" stroke-width="1.4"/><circle cx="11.6" cy="15" r="1.8" fill="#1a1010"/><circle cx="20.4" cy="15" r="1.8" fill="#1a1010"/><circle cx="12" cy="21.6" r="1.6" fill="#1a1010"/><circle cx="20" cy="21.6" r="1.6" fill="#1a1010"/><circle cx="14.4" cy="8" r=".9" fill="#fff"/><circle cx="17.6" cy="8" r=".9" fill="#fff"/></svg>';
      var GEM_RED_SVG = '<svg viewBox="0 0 32 32"><path d="M9 6h14l6 8-13 15L3 14Z" fill="#ff3b4f" stroke="#6a0010" stroke-width="1.4" stroke-linejoin="round"/><path d="M3 14h26M9 6l4 8 3 15M23 6l-4 8-3 15M13 14l3-8 3 8" stroke="#ffb3bd" stroke-width="1" fill="none"/><path d="M10 9l2 3" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/></svg>';
      var GEM_BLUE_SVG = '<svg viewBox="0 0 32 32"><path d="M9 6h14l6 8-13 15L3 14Z" fill="#2bb6ff" stroke="#062a66" stroke-width="1.4" stroke-linejoin="round"/><path d="M3 14h26M9 6l4 8 3 15M23 6l-4 8-3 15M13 14l3-8 3 8" stroke="#c8f0ff" stroke-width="1" fill="none"/><path d="M10 9l2 3" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/></svg>';
      var KITTEN_SVG = ['<svg viewBox="0 0 32 24"><path d="M24.5 13c3 .2 5-1.8 5.4-4.4" stroke="#8a7864" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M27 10.4l1.6-.8M28.2 12l1.2-1.4" stroke="#2f2820" stroke-width="1"/><ellipse cx="17.5" cy="14.5" rx="8" ry="5" fill="#8a7864" stroke="#2c241c" stroke-width="1"/><path d="M14 13l1-2.6M17.5 12.2v-2.8M21 13l-1-2.6" stroke="#2f2820" stroke-width="1.1" stroke-linecap="round"/><path d="M10.5 15.5c1.5 2.6 4 3.6 6.5 3.4-1.6-1.6-2.6-3-3-5Z" fill="#fbfaf6"/><path d="M12 18.4v3.2M15.2 18.8v3M20.4 18.6v3M23.4 18v3" stroke="#fbfaf6" stroke-width="2" stroke-linecap="round"/><circle cx="8.5" cy="10.2" r="5" fill="#8a7864" stroke="#2c241c" stroke-width="1"/><path d="M4.6 7.8 4.8 2.8l3.6 3.2ZM12.4 7.8l-.2-5-3.6 3.2Z" fill="#8a7864" stroke="#2c241c" stroke-width=".9" stroke-linejoin="round"/><path d="M8.5 6.2 7.8 9.6c-1.6.6-2.8 1.8-2.8 3 1 1.4 2.2 2.2 3.5 2.2s2.5-.8 3.5-2.2c0-1.2-1.2-2.4-2.8-3Z" fill="#fbfaf6"/><circle cx="6.6" cy="9.6" r="1" fill="#141410"/><circle cx="10.4" cy="9.6" r="1" fill="#141410"/><path d="M8 11.6h1l-.5.6Z" fill="#e7a07e"/></svg>', '<svg viewBox="0 0 32 24"><path d="M24.5 13c3 .2 5-1.8 5.4-4.4" stroke="#8c8571" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M27 10.4l1.6-.8M28.2 12l1.2-1.4" stroke="#3a372a" stroke-width="1"/><ellipse cx="17.5" cy="14.5" rx="8" ry="5" fill="#8c8571" stroke="#2c2a20" stroke-width="1"/><path d="M14 13l1-2.6M17.5 12.2v-2.8M21 13l-1-2.6M12.5 16.6l2-1M22.5 16.6l-2-1" stroke="#3a372a" stroke-width="1.1" stroke-linecap="round"/><path d="M12 18.4v3.2M15.2 18.8v3M20.4 18.6v3M23.4 18v3" stroke="#7a735e" stroke-width="2" stroke-linecap="round"/><circle cx="8.5" cy="10.4" r="5.2" fill="#8c8571" stroke="#2c2a20" stroke-width="1"/><path d="M4.6 7 6 4.4l2 2.2ZM12.4 7 11 4.4l-2 2.2Z" fill="#7a735e" stroke="#2c2a20" stroke-width=".9" stroke-linejoin="round"/><path d="M7.4 6.6l.4 1.6M9.6 6.6l-.4 1.6" stroke="#3a372a" stroke-width=".9" stroke-linecap="round"/><circle cx="6.5" cy="10" r="1.4" fill="#e2aa36"/><circle cx="10.5" cy="10" r="1.4" fill="#e2aa36"/><circle cx="6.5" cy="10.1" r=".8" fill="#16120a"/><circle cx="10.5" cy="10.1" r=".8" fill="#16120a"/><path d="M8 12.2h1l-.5.6Z" fill="#c98a7a"/></svg>'];
      CAT_BODY.findik = KITTEN_SVG[0]; CAT_BODY.pamuk = KITTEN_SVG[1];
      var CAT_NAMES = { findik: "Boncuk", pamuk: "Minnoş" };
      function mazeObjSvg(type, obj) {
        if (type === "cat") return CAT_BODY[(obj && obj.name) || "findik"] || CAT_BODY.findik;
        if (type === "dog") return DOG_SVG;
        if (type === "lava") return LAVA_SVG;
        if (type === "box") return BOX_SVG;
        if (type === "emitter") { var rot = { "1,0": 0, "0,1": 90, "-1,0": 180, "0,-1": 270 }[(obj && obj.d || [1, 0]).join(",")] || 0; return '<svg viewBox="0 0 32 32"><circle cx="16" cy="16" r="11" fill="#2a2450" stroke="#ffd34d" stroke-width="2"/><circle cx="16" cy="16" r="6" fill="#fff3a0"/><circle cx="16" cy="16" r="3" fill="#fff"/><g transform="rotate(' + rot + ' 16 16)"><path d="M26 16l5-4v8z" fill="#ffd34d"/></g></svg>'; }
        if (type === "mirror") { var sl = obj && obj.m === "/"; return '<svg viewBox="0 0 32 32"><circle cx="16" cy="16" r="13" fill="#1d2252" stroke="#7fd8ff" stroke-width="1.6" opacity=".9"/><path d="' + (sl ? "M7 25 25 7" : "M7 7l18 18") + '" stroke="#e8f8ff" stroke-width="5" stroke-linecap="round"/><path d="' + (sl ? "M7 25 25 7" : "M7 7l18 18") + '" stroke="#7fd8ff" stroke-width="2" stroke-linecap="round"/><circle cx="16" cy="16" r="2" fill="#fff"/></svg>'; }
        if (type === "detector") return '<svg viewBox="0 0 32 32"><path d="M16 3l11 8v10l-11 8-11-8V11z" fill="' + (obj && obj.lit ? "#ffe680" : "#3a3f6e") + '" stroke="' + (obj && obj.lit ? "#fff" : "#7fd8ff") + '" stroke-width="1.8"/><circle cx="16" cy="16" r="5" fill="' + (obj && obj.lit ? "#fff" : "#1b1f42") + '" stroke="#7fd8ff" stroke-width="1.4"/><circle cx="16" cy="16" r="2" fill="' + (obj && obj.lit ? "#ffd34d" : "#7fd8ff") + '"/></svg>';
        if (type === "lgate") return '<svg viewBox="0 0 32 32"><rect x="2" y="2" width="28" height="28" rx="4" fill="#2a2450" stroke="#ffd34d" stroke-width="1.8"/><path d="M8 4v24M13 4v24M19 4v24M24 4v24" stroke="#ffe680" stroke-width="2.4" stroke-linecap="round" opacity=".9"/><circle cx="16" cy="16" r="4.5" fill="#1b1f42" stroke="#ffd34d" stroke-width="1.4"/><path d="M16 12.6v6.8M12.6 16h6.8" stroke="#ffd34d" stroke-width="1.4"/></svg>';
        if (type === "kchest") { var kh = KEY_COLOR_HEX[obj && obj.c] || "#ffd34d"; return '<svg viewBox="0 0 32 32"><path d="M5 14h22v12a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2Z" fill="#46607a" stroke="#14202e" stroke-width="1.4"/><path d="M5 14c0-5 4.5-8 11-8s11 3 11 8Z" fill="#5e7f9e" stroke="#14202e" stroke-width="1.4"/><path d="M5 14h22M10 7.6V28M22 7.6V28" stroke="#c0c6e0" stroke-width="2"/><rect x="12.5" y="11.5" width="7" height="7" rx="1.4" fill="' + kh + '" stroke="#14202e" stroke-width="1"/><circle cx="16" cy="14.4" r="1.1" fill="#14202e"/><path d="M16 14.6v2" stroke="#14202e" stroke-width="1"/><circle cx="25" cy="7" r="5" fill="' + kh + '" stroke="#fff" stroke-width="1.2"/><path d="M23 7h4M25 5v4" stroke="#fff" stroke-width="1.2"/></svg>'; }
        if (type === "ckey") return '<svg viewBox="0 0 32 32"><circle cx="11" cy="11" r="6" fill="none" stroke="#dfe6f5" stroke-width="3.2"/><circle cx="11" cy="11" r="6" fill="none" stroke="#6a7a96" stroke-width=".8"/><path d="M15.2 15.2 26 26M21 21l3-3M24 24l2.6-2.6" stroke="#dfe6f5" stroke-width="3.2" stroke-linecap="round"/><path d="M8.5 8.5l1.6 1.6" stroke="#fff" stroke-width="1.4" stroke-linecap="round"/><circle cx="11" cy="11" r="2" fill="#7fd8ff"/></svg>';
        if (type === "crumble") return '<svg viewBox="0 0 32 32"><rect x="2" y="2" width="28" height="28" rx="3" fill="#8a6a4a" stroke="#3a2614" stroke-width="1.4"/><path d="M4 12l6 3 4-5 5 6 5-3 4 4M9 26l4-6 5 2 3-5 5 5M14 4l2 6" stroke="#2a1a0c" stroke-width="1.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="24" cy="24" r="1.4" fill="#2a1a0c"/><circle cx="7" cy="21" r="1" fill="#2a1a0c"/></svg>';
        if (type === "hole") return '<svg viewBox="0 0 32 32"><ellipse cx="16" cy="17" rx="13" ry="11" fill="#05040a"/><ellipse cx="16" cy="17" rx="13" ry="11" fill="none" stroke="#5a4030" stroke-width="2.4"/><path d="M6 12l3 2M24 10l2 3M8 25l3-2M25 24l-2-2" stroke="#8a6a4a" stroke-width="1.6" stroke-linecap="round"/></svg>';
        if (type === "rheart") return '<svg viewBox="0 0 32 32"><polygon points="16,3 20,11.6 29.4,12.7 22.4,19.1 24.3,28.4 16,23.8 7.7,28.4 9.6,19.1 2.6,12.7 12,11.6" fill="#ffd34d" stroke="#fff7d6" stroke-width="1.6" stroke-linejoin="round"/><circle cx="16" cy="15.5" r="3" fill="#fff9db"/></svg>';
        if ((type === "plate" || type === "hplate") && obj && obj.box) { var tp = MAZE_THEME_SVG[mazeTheme()]; return '<span class="pbox">' + ((tp && tp[type]) || MAZE_OBJ_SVG[type]) + BOX_SVG + '</span>'; }
        if (type === "shard" && obj && obj.color) return obj.color === "gunes" ? GEM_RED_SVG : GEM_BLUE_SVG;
        if (type === "cage") return '<span class="maze-cage">' + (CAT_BODY[(obj && obj.name) || "findik"] || CAT_BODY.findik) + '<svg class="bars" viewBox="0 0 32 32"><rect x="2" y="3" width="28" height="27" rx="3" fill="none" stroke="#c9c9d6" stroke-width="2"/><path d="M8 3v27M13.5 3v27M18.5 3v27M24 3v27" stroke="#d8d8e4" stroke-width="1.8"/><rect x="13" y="15" width="6" height="5" rx="1" fill="#ffd34d" stroke="#7a5200" stroke-width=".8"/></svg></span>';
        if (type === "gate" && obj && obj.heart) return HEART_GATE_SVG;
        if (type === "key" && obj && obj.heart) return HEART_KEY_SVG;
        if (type === "key" && obj && obj.c && obj.c !== "any") return colorKeySvg(obj.c);
        if (type === "gate" && obj && obj.c && obj.c !== "any") return colorGateSvg(obj.c);
        if (type === "lever") return leverSvg(obj && obj.c, obj && obj.on);
        if (type === "ldoor") return ldoorSvg(obj && obj.c);
        if (type === "poison") return POISON_SVG;
        if (type === "belt") return beltSvg(obj && obj.d);
        var t = MAZE_THEME_SVG[mazeTheme()];
        return (t && t[type]) || MAZE_OBJ_SVG[type];
      }
      function mazeLabel(key, fallback) {
        var t = MAZE_THEME_LABELS[mazeTheme()];
        return (t && t[key]) || fallback;
      }

      // ===== Kahramanlar (tek / ikili) =====
      function heroSave() {
        var g = mazeGame;
        if (!g || !g.heroes || g.ctx == null) return;
        var h = g.heroes[g.ctx];
        h.x = g.player.x; h.y = g.player.y; h.prevCell = g.prevCell; h.wet = g.wet; h.facing = g.facing;
      }
      function heroUse(i) {
        var g = mazeGame;
        if (!g || !g.heroes || !g.heroes[i] || g.ctx === i) return;
        heroSave();
        var h = g.heroes[i];
        g.ctx = i;
        g.player = { x: h.x, y: h.y };
        g.prevCell = h.prevCell || { x: h.x, y: h.y };
        g.wet = h.wet || 0;
        g.facing = h.facing || "down";
        g.heroType = h.type;
        if (g.board && h.els) { g.board.actor = h.els.actor; g.board.marker = h.els.marker; g.board.sprite = h.els.sprite; }
      }
      function heroPos(i) { var g = mazeGame; return i === g.ctx ? g.player : g.heroes[i]; }
      function heroIsGunes() { return Boolean(mazeGame && mazeGame.duo && mazeGame.heroType === "gunes"); }
      function forEachHeroAt(x, y, fn) {
        var g = mazeGame;
        if (!g || !g.heroes) return;
        var prev = g.ctx;
        for (var i = 0; i < g.heroes.length; i += 1) {
          if (!mazeGame || g.complete) return;
          var p = heroPos(i);
          if (p.x === x && p.y === y) { heroUse(i); fn(i); }
        }
        if (mazeGame && !g.complete) heroUse(prev);
      }
      function nearestHero(x, y) {
        var g = mazeGame, best = null, bestD = 1e9;
        g.heroes.forEach(function (h, i) { var p = heroPos(i); var d = Math.abs(p.x - x) + Math.abs(p.y - y); if (d < bestD) { bestD = d; best = p; } });
        return { pos: best, dist: bestD };
      }
      function updateHoldGates() {
        var g = mazeGame;
        if (!g || !g.duo) return;
        var plates = [], gates = [];
        Object.keys(g.objects).forEach(function (k) { var o = g.objects[k]; if (o.type === "hplate") plates.push(k); else if (o.type === "hgate") gates.push(k); });
        if (!gates.length) return;
        var pressed = {};
        g.heroes.forEach(function (h, i) { var p = heroPos(i); pressed[mazeKey(p.x, p.y)] = true; });
        plates.forEach(function (k) { if (g.objects[k].box) pressed[k] = true; });
        gates.forEach(function (k) {
          var o = g.objects[k];
          var open = plates.some(function (pk) { var po = g.objects[pk]; return pressed[pk] && (po.g == null || o.g == null || po.g === o.g); });
          if (o.open === open) return;
          o.open = open;
          var p = k.split(",").map(Number);
          if (g.board) updateMazeCell(p[0], p[1]);
          if (g.explored[p[1]][p[0]]) sound(open ? 560 : 260, .09, "triangle");
        });
        plates.forEach(function (k) { var p = k.split(",").map(Number); if (g.board) updateMazeCell(p[0], p[1]); });
      }

      function computeMazeCellClass(x, y) {
        var g = mazeGame;
        var cell = g.board.cells[y * g.size + x];
        if (!g.explored[y][x]) return "maze-cell is-fogged";
        var cls = cell.dataset.base;
        if (cell.dataset.reveal) cls += " is-revealing";
        var isStart = x === g.start.x && y === g.start.y;
        var isGoal = !g.race && x === g.goal.x && y === g.goal.y;
        if (isStart) cls += " is-start";
        if (isGoal) cls += " is-goal" + (g.heartCollected ? " is-collected" : "");
        var obj = mazeObjAt(x, y);
        if (obj) {
          cls += " obj-" + obj.type;
          if (obj.type === "hole" && g.mini && g.mini.id === "sumo") cls += x < g.size / 2 ? " sumo-goal-a" : " sumo-goal-l";
          if ((obj.type === "gate" || obj.type === "tgate" || obj.type === "hgate" || obj.type === "ldoor") && obj.open) cls += " is-open";
          if (obj.type === "hplate" && g.heroes && g.heroes.some(function (h, i) { var p = heroPos(i); return p.x === x && p.y === y; })) cls += " is-pressed";
          if (obj.type === "vent") {
            var vent = g.vents.filter(function (v) { return v.x === x && v.y === y; })[0];
            if (vent) cls += " vent-" + vent.state;
          }
        }
        if (g.beam && g.beam[mazeKey(x, y)]) cls += " beam-" + g.beam[mazeKey(x, y)];
        if (obj && obj.type === "lgate" && obj.open) cls += " is-open";
        if (obj && obj.type === "detector" && obj.lit) cls += " is-lit";
        if (!isStart && !isGoal && g.visited[mazeKey(x, y)] && (!obj || obj.type === "ash")) cls += " is-trail";
        return cls;
      }

      function syncMazeCellContent(cell, x, y) {
        var g = mazeGame;
        var isGoal = !g.race && x === g.goal.x && y === g.goal.y;
        var obj = mazeObjAt(x, y);
        var state = !g.explored[y][x] ? "hidden" : (isGoal ? (g.goalPartner ? (g.heartCollected ? "partner-hug" : "partner") : (g.heartCollected ? "hug-duo" : "heart")) : (obj ? obj.type + (obj.open ? "-open" : "") + (obj.on ? "-on" : "") + (obj.box ? "-box" : "") + (obj.m ? "-m" + (obj.m === "/" ? "s" : "b") : "") + (obj.lit ? "-lit" : "") : "none"));
        if (cell.dataset.content === state) return;
        cell.dataset.content = state;
        cell.replaceChildren();
        if (state === "hidden" || state === "none") return;
        if (state === "heart") {
          var aura = document.createElement("span");
          aura.className = "maze-heart-aura";
          var heart = document.createElement("span");
          heart.className = "maze-heart-marker";
          cell.appendChild(aura);
          cell.appendChild(heart);
        } else if (state === "partner" || state === "partner-hug") {
          var pAura = document.createElement("span");
          pAura.className = "maze-heart-aura maze-partner-aura";
          var partner = document.createElement("span");
          partner.className = "maze-goal-partner" + (state === "partner-hug" ? " is-hugging" : "");
          var hugging = state === "partner-hug";
          partner.innerHTML = '<svg viewBox="0 0 52 72"><use href="#pixel-avatar-' + g.goalPartner + (hugging ? '-side' : '') + '"' + (hugging ? ' transform="translate(52 0) scale(-1 1)"' : '') + '></use></svg>' + (hugging ? '' : '<i class="maze-partner-heart">👋</i>');
          cell.appendChild(pAura);
          cell.appendChild(partner);
          if (hugging) { var kh = document.createElement("i"); kh.className = "maze-hug-heart"; kh.textContent = "⭐"; cell.appendChild(kh); }
        } else if (state === "hug-duo") {
          var duoAura = document.createElement("span");
          duoAura.className = "maze-heart-aura";
          cell.appendChild(duoAura);
          var dkh = document.createElement("i");
          dkh.className = "maze-hug-heart";
          dkh.textContent = "⭐";
          cell.appendChild(dkh);
        } else if (obj && mazeObjSvg(obj.type, obj) && !((obj.type === "gate" || obj.type === "ldoor") && obj.open)) {
          var holder = document.createElement("span");
          holder.className = "maze-obj maze-obj-" + obj.type;
          holder.innerHTML = mazeObjSvg(obj.type, obj);
          cell.appendChild(holder);
          if ((obj.type === "hplate" || obj.type === "hgate") && obj.g && g.hgateTotal > 1) {
            var pair = document.createElement("span");
            pair.className = "maze-pair";
            pair.textContent = String(obj.g);
            cell.appendChild(pair);
          }
          if (obj.type === "tgate" && obj.open && obj.openUntil < 1e11) {
            var timer = document.createElement("span");
            timer.className = "maze-tgate-timer";
            timer.style.animationDuration = Math.max(.1, (obj.openUntil - g.worldMs) / 1000).toFixed(2) + "s";
            cell.appendChild(timer);
          }
          if (obj.type === "vent") {
            var jet = document.createElement("span");
            jet.className = "maze-vent-jet";
            cell.appendChild(jet);
          }
        } else if (obj && obj.type === "portalout") {
          var ring = document.createElement("span");
          ring.className = "maze-obj maze-obj-portalout";
          cell.appendChild(ring);
        } else if (obj && obj.type === "portal") {
          var swirl = document.createElement("span");
          swirl.className = "maze-obj maze-obj-portal";
          cell.appendChild(swirl);
        } else if (obj && obj.type === "water") {
          var ripple = document.createElement("span");
          ripple.className = "maze-obj maze-obj-water";
          cell.appendChild(ripple);
        }
        Array.prototype.forEach.call(cell.children, function (child) { child.setAttribute("aria-hidden", "true"); });
        if (obj && typeof onMazeObjectSeen === "function") onMazeObjectSeen(obj.type);
      }

      function updateMazeCell(x, y) {
        var g = mazeGame;
        if (!g || !g.board) return;
        var cell = g.board.cells[y * g.size + x];
        var cls = computeMazeCellClass(x, y);
        if (cell.className !== cls) cell.className = cls;
        syncMazeCellContent(cell, x, y);
      }

      function buildMazeBoard() {
        var g = mazeGame;
        mazeGrid.replaceChildren();
        mazeGrid.style.setProperty("--maze-columns", g.size);
        mazeGrid.classList.toggle("is-foggy", g.vision < 99);
        mazeGrid.classList.toggle("is-dark", Boolean(getMazeStage(g.level).darker));
        mazeGrid.className = mazeGrid.className.replace(/\btheme-\S+/g, "").trim();
        mazeGrid.classList.add("theme-" + mazeTheme());
        mazeGrid.classList.toggle("is-duo", Boolean(g.duo));
        mazeGrid.dataset.mode = g.mode;
        var fragment = document.createDocumentFragment();
        var cells = [];
        for (var y = 0; y < g.size; y += 1) {
          for (var x = 0; x < g.size; x += 1) {
            var cell = document.createElement("div");
            var wall = g.grid[y][x] === 1;
            var r = mazeHash(x, y, g.seed);
            var base = "maze-cell";
            if (wall) {
              var n = mazeIsWallAt(x, y - 1), s = mazeIsWallAt(x, y + 1), e = mazeIsWallAt(x + 1, y), w = mazeIsWallAt(x - 1, y);
              var rad = "14%";
              cell.dataset.radius = [(!n && !w) ? rad : "0", (!n && !e) ? rad : "0", (!s && !e) ? rad : "0", (!s && !w) ? rad : "0"].join(" ");
              base += " is-wall" + (r > .5 ? " wall-v1" : "");
              if (r > .86) base += " has-bloom";
              else if (r > .78) base += " has-bloom-white";
              if (r > .78) {
                cell.style.setProperty("--bloom-x", Math.round(18 + mazeHash(y, x, g.seed) * 50) + "%");
                cell.style.setProperty("--bloom-y", Math.round(18 + mazeHash(x + 7, y + 3, g.seed) * 45) + "%");
              }
            } else {
              base += " is-floor floor-v" + Math.floor(r * 4);
              if (mazeIsWallAt(x, y - 1)) base += " shade-n";
              if (mazeIsWallAt(x - 1, y)) base += " shade-w";
              if (r < .1) base += " has-pebble";
            }
            cell.dataset.base = base;
            cell.className = "maze-cell is-fogged";
            cells.push(cell);
            fragment.appendChild(cell);
          }
        }
        var light = document.createElement("div");
        light.className = "maze-light-layer";
        var flies = document.createElement("div");
        flies.className = "maze-firefly-layer";
        for (var f = 0; f < 9; f += 1) {
          var fly = document.createElement("span");
          fly.className = "maze-firefly";
          fly.style.setProperty("--fx", Math.round(Math.random() * 92 + 4) + "%");
          fly.style.setProperty("--fy", Math.round(Math.random() * 92 + 4) + "%");
          fly.style.setProperty("--fd", (7 + Math.random() * 6).toFixed(1) + "s");
          fly.style.setProperty("--fdelay", (-Math.random() * 10).toFixed(1) + "s");
          fly.style.setProperty("--fmx", Math.round(Math.random() * 70 - 35) + "px");
          fly.style.setProperty("--fmy", Math.round(Math.random() * 60 - 40) + "px");
          flies.appendChild(fly);
        }
        var wispLayer = document.createElement("div");
        wispLayer.className = "maze-wisp-layer";
        (g.wisps || []).forEach(function (wisp) {
          var el = document.createElement("span");
          el.className = "maze-wisp" + (wisp.bug ? " is-bug" : "");
          el.innerHTML = wisp.bug ? BUG_SVG : "<i></i><b></b>";
          wisp.el = el;
          wispLayer.appendChild(el);
        });
        (g.shadows || []).forEach(function (shadow) {
          var el = document.createElement("span");
          el.className = "maze-wisp maze-shadow";
          el.innerHTML = "<i></i><b></b>";
          shadow.el = el;
          wispLayer.appendChild(el);
        });
        var catEl = document.createElement("span");
        catEl.className = "maze-cat-follower is-hidden";
        catEl.innerHTML = CAT_BODY.findik;
        wispLayer.appendChild(catEl);
        var dogEl = document.createElement("span");
        dogEl.className = "maze-cat-follower maze-dog-follower is-hidden";
        dogEl.innerHTML = DOG_SVG;
        wispLayer.appendChild(dogEl);
        if (!g.heroes) g.heroes = [{ type: "bulut", skin: "bulut", x: g.player.x, y: g.player.y }];
        var actors = [];
        g.heroes.forEach(function (h) {
          var actor = document.createElement("div");
          actor.className = "maze-actor no-anim hero-" + h.type + (g.duo ? " is-duo" : "");
          var shadow = document.createElement("span");
          shadow.className = "maze-actor-shadow";
          var drip = document.createElement("span");
          drip.className = "maze-actor-drip";
          var tag = document.createElement("span");
          tag.className = "maze-actor-tag";
          tag.textContent = h.type === "gunes" ? NM("gunes") + " 🔥" : NM("bulut") + " 💧";
          var marker = document.createElement("span");
          marker.className = "maze-player-marker";
          var sprite = document.createElementNS("http://www.w3.org/2000/svg", "svg");
          sprite.setAttribute("viewBox", "0 0 52 72");
          sprite.classList.add("maze-party-sprite", h.skin || "bulut");
          var use = document.createElementNS("http://www.w3.org/2000/svg", "use");
          use.setAttribute("href", "#pixel-avatar-" + (h.skin || "bulut"));
          sprite.appendChild(use);
          marker.appendChild(sprite);
          actor.appendChild(shadow);
          actor.appendChild(drip);
          if (g.duo) actor.appendChild(tag);
          actor.appendChild(marker);
          h.els = { actor: actor, marker: marker, sprite: sprite };
          actors.push(actor);
        });
        var fx = document.createElement("div");
        fx.className = "maze-fx-layer";
        [light, flies, wispLayer].concat(actors).concat([fx]).forEach(function (layer) { layer.setAttribute("aria-hidden", "true"); fragment.appendChild(layer); });
        mazeGrid.appendChild(fragment);
        var current = g.heroes[g.ctx || 0].els;
        g.board = { cells: cells, actor: current.actor, marker: current.marker, sprite: current.sprite, actors: actors, cat: catEl, dog: dogEl, petLayer: wispLayer, light: light, fx: fx, rendered: false };
        window.requestAnimationFrame(function () {
          window.requestAnimationFrame(function () { actors.forEach(function (a) { a.classList.remove("no-anim"); }); });
        });
      }

      function renderMazeWisps() {
        var g = mazeGame;
        if (!g || !g.wisps) return;
        g.wisps.forEach(function (wisp) {
          if (!wisp.el) return;
          wisp.el.style.setProperty("--wx", wisp.x);
          wisp.el.style.setProperty("--wy", wisp.y);
          var visible = wisp.alive && g.explored[wisp.y] && g.explored[wisp.y][wisp.x];
          wisp.el.classList.toggle("is-hidden", !visible);
          wisp.el.classList.toggle("is-dead", !wisp.alive);
          if (visible && typeof onMazeObjectSeen === "function") onMazeObjectSeen(wisp.bug ? "bug" : "wisp");
        });
        (g.shadows || []).forEach(function (shadow) {
          if (!shadow.el) return;
          shadow.el.style.setProperty("--wx", shadow.x);
          shadow.el.style.setProperty("--wy", shadow.y);
          var heroInfo = nearestHero(shadow.x, shadow.y), nh = heroInfo.pos;
          var near = Math.abs(shadow.x - nh.x) <= g.vision + 1 && Math.abs(shadow.y - nh.y) <= g.vision + 1;
          var seen = g.explored[shadow.y] && g.explored[shadow.y][shadow.x] && (shadow.awake || near);
          shadow.el.classList.toggle("is-hidden", !seen);
          shadow.el.classList.toggle("is-frozen", g.boostSteps > 0);
          shadow.el.classList.toggle("is-stunned", g.worldMs < shadow.stunUntil);
          shadow.el.classList.toggle("is-near", seen && heroInfo.dist <= 3 && g.worldMs >= shadow.stunUntil);
          if (seen && typeof onMazeObjectSeen === "function") onMazeObjectSeen("shadow");
        });
      }

      function renderMazeGrid() {
        if (!mazeGame) return;
        var g = mazeGame;
        if (typeof g.seed !== "number") g.seed = Math.floor(Math.random() * 1e6);
        if (!g.visited) g.visited = {};
        if (!g.board || g.board.cells.length !== g.size * g.size || g.board.actor.parentNode !== mazeGrid) buildMazeBoard();
        updateHoldGates();
        mazeTraceBeam(g);
        var board = g.board;
        mazeGrid.setAttribute("aria-label", "" + g.size + " çarpı " + g.size + " labirent. Bulut kalbe doğru ilerler. Sisli alanlar keşfedilmemiştir. Ok tuşları, WASD, kaydırma veya yön düğmeleriyle ilerle.");
        for (var y = 0; y < g.size; y += 1) {
          for (var x = 0; x < g.size; x += 1) {
            var cell = board.cells[y * g.size + x];
            if (g.explored[y][x] && !cell.dataset.seen) {
              cell.dataset.seen = "1";
              if (cell.dataset.radius) cell.style.borderRadius = cell.dataset.radius;
              if (board.rendered) cell.dataset.reveal = "1";
            }
            updateMazeCell(x, y);
          }
        }
        var facingVectors = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] };
        g.heroes.forEach(function (h, i) {
          if (!h.els) return;
          var pos = heroPos(i);
          var a = h.els.actor;
          a.style.setProperty("--ax", pos.x);
          a.style.setProperty("--ay", pos.y);
          a.classList.toggle("is-wet", (i === g.ctx ? g.wet : h.wet) > 0);
          a.classList.toggle("is-active", Boolean(g.duo) && i === (g.activeHero || 0));
          a.classList.toggle("is-carrying", g.carryBy === i);
          var hr = g.heroes[i] && g.heroes[i].ring;
          a.classList.toggle("has-key", Boolean(g.duo && hr && Object.keys(hr).some(function (c) { return hr[c] > 0; })));
          var otherIndex = 1 - i;
          var share = g.duo && g.heroes[otherIndex] && heroPos(otherIndex).x === pos.x && heroPos(otherIndex).y === pos.y;
          var hugSolo = !g.duo && g.heartCollected && g.goalPartner;
          a.classList.toggle("share-left", (Boolean(share) && i === 0) || Boolean(hugSolo));
          a.classList.toggle("share-right", Boolean(share) && i === 1);
          a.classList.toggle("is-hugging", Boolean(g.heartCollected));
          var v = facingVectors[(i === g.ctx ? g.facing : h.facing) || "down"];
          setAvatarFacing(h.els.sprite, v[0], v[1], false);
        });
        if (board.cat) {
          if (g.cat && board.cat.dataset.name !== g.cat.name) { board.cat.dataset.name = g.cat.name; board.cat.innerHTML = CAT_BODY[g.cat.name] || CAT_BODY.findik; }
          if (g.cat) {
            var followed = g.cat.hero === g.ctx ? g.prevCell : (g.heroes[g.cat.hero].prevCell || heroPos(g.cat.hero));
            board.cat.style.setProperty("--wx", followed.x);
            board.cat.style.setProperty("--wy", followed.y);
            board.cat.classList.remove("is-hidden");
          } else board.cat.classList.add("is-hidden");
        }
        // İz kaydı: köpek kedinin (ya da kahramanın) bir adım gerisinden gelir
        g.trail = g.trail || [];
        g.heroes.forEach(function (h, ti) {
          var tp = heroPos(ti);
          var tr = g.trail[ti] || (g.trail[ti] = []);
          if (!tr.length || tr[0].x !== tp.x || tr[0].y !== tp.y) { tr.unshift({ x: tp.x, y: tp.y }); if (tr.length > 5) tr.pop(); }
        });
        if (board.dog) {
          if (g.dog) {
            var dtr = g.trail[g.dog.hero] || [];
            var behind = g.cat && g.cat.hero === g.dog.hero ? 2 : 1;
            var dpos = dtr[Math.min(behind, dtr.length - 1)] || heroPos(g.dog.hero);
            board.dog.style.setProperty("--wx", dpos.x);
            board.dog.style.setProperty("--wy", dpos.y);
            // L17.6: kahraman çizimi kareden uzun; köpek tam arkasında (özellikle üst karede) gövdenin altında kalıyordu.
            // Yürüyüş yönüne dik olarak kare içinde yana kayar: dikey yürüyüşte sağa, yatayda biraz öne (aşağı).
            var dhp = heroPos(g.dog.hero), ddx = dhp.x - dpos.x, ddy = dhp.y - dpos.y;
            board.dog.style.setProperty("--pox", ddx && !ddy ? 0 : .34);
            board.dog.style.setProperty("--poy", ddx && !ddy ? .16 : 0);
            board.dog.classList.remove("is-hidden");
          } else board.dog.classList.add("is-hidden");
        }
        renderMazeKittens();
        if (g.duo && g.heroes[1]) {
          var other = heroPos(g.ctx === 0 ? 1 : 0);
          board.light.classList.add("is-duo");
          board.light.style.setProperty("--maze-lx2", ((other.x + .5) / g.size * 100).toFixed(2) + "%");
          board.light.style.setProperty("--maze-ly2", ((other.y + .5) / g.size * 100).toFixed(2) + "%");
        }
        var cellPx = (mazeGrid.clientWidth || 400) / g.size;
        var vision = g.vision >= 99 ? 3 : g.vision;
        board.light.style.setProperty("--maze-lx", ((g.player.x + .5) / g.size * 100).toFixed(2) + "%");
        board.light.style.setProperty("--maze-ly", ((g.player.y + .5) / g.size * 100).toFixed(2) + "%");
        board.light.style.setProperty("--maze-lr", Math.round((vision + .7) * cellPx) + "px");
        renderMazeWisps();
        board.rendered = true;
      }

      function getMazeCellCenter(x, y) {
        var size = mazeGame ? mazeGame.size : 9;
        return { x: ((x + .5) / size * 100).toFixed(2) + "%", y: ((y + .5) / size * 100).toFixed(2) + "%" };
      }

      function spawnMazeNode(node, lifetime) {
        if (!mazeGame || !mazeGame.board) return;
        mazeGame.board.fx.appendChild(node);
        window.setTimeout(function () { if (node.parentNode) node.parentNode.removeChild(node); }, lifetime || 1600);
      }

      function showMazeFloatText(text, x, y, tone) {
        var point = getMazeCellCenter(x, y);
        var label = document.createElement("span");
        label.className = "maze-float-text" + (tone ? " is-" + tone : "");
        label.textContent = text;
        label.style.setProperty("--px", point.x);
        label.style.setProperty("--py", point.y);
        spawnMazeNode(label, 1100);
        // Uzun yazılar tahtanın kenarından taşmasın
        var host = label.parentNode;
        if (host && host.getBoundingClientRect) {
          var lr = label.getBoundingClientRect(), hr = host.getBoundingClientRect(), shift = 0;
          if (lr.width > 0) {
            if (lr.left < hr.left + 4) shift = hr.left + 4 - lr.left;
            else if (lr.right > hr.right - 4) shift = hr.right - 4 - lr.right;
            if (shift) label.style.marginLeft = Math.round(shift) + "px";
          }
        }
      }

      function spawnMazeBurst(x, y, kind, count) {
        var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (reduced) return;
        var point = getMazeCellCenter(x, y);
        var palettes = { steam: ["#ffffff", "#e6f2f5", "#cfe3ea"], splash: ["#7fd0ff", "#b8e8ff", "#4aa8e8"], ember: ["#ff7a2f", "#ffb238", "#ff4a3a"], key: ["#ffd76a", "#fff1b8"], shard: ["#ffe08a", "#ff8fa3"] };
        var colors = palettes[kind] || palettes.shard;
        for (var i = 0; i < count; i += 1) {
          var angle = kind === "steam" ? (-Math.PI / 2 + (Math.random() - .5) * 1.4) : (Math.PI * 2 * i / count + Math.random() * .5);
          var distance = (kind === "steam" ? 40 : 28) + Math.random() * 45;
          var particle = document.createElement("span");
          particle.className = "maze-particle is-" + kind;
          particle.style.setProperty("--px", point.x);
          particle.style.setProperty("--py", point.y);
          particle.style.setProperty("--dx", Math.round(Math.cos(angle) * distance) + "px");
          particle.style.setProperty("--dy", Math.round(Math.sin(angle) * distance) + "px");
          particle.style.setProperty("--ps", Math.round(6 + Math.random() * 9) + "px");
          particle.style.setProperty("--pc", colors[i % colors.length]);
          particle.style.setProperty("--pd", (.55 + Math.random() * .4).toFixed(2) + "s");
          spawnMazeNode(particle, 1200);
        }
      }

      function bumpMazeActor(dx, dy) {
        if (!mazeGame || !mazeGame.board) return;
        var marker = mazeGame.board.marker;
        marker.style.setProperty("--bx", dx);
        marker.style.setProperty("--by", dy);
        marker.classList.remove("is-bumping");
        void marker.offsetWidth;
        marker.classList.add("is-bumping");
        window.setTimeout(function () { marker.classList.remove("is-bumping"); }, 230);
      }

      function celebrateMazeHeart(x, y, level) {
        if (!mazeGame || !mazeGame.board) return;
        window.setTimeout(function () { if (mazeGame && mazeGame.board) showMazeFloatText("🙌 Çak beşlik!", x, Math.max(0, y - 1.3), "hug"); }, 450);
        var point = getMazeCellCenter(x, y);
        var flash = document.createElement("span");
        flash.className = "maze-glow-flash";
        flash.style.setProperty("--px", point.x);
        flash.style.setProperty("--py", point.y);
        spawnMazeNode(flash, 850);
        var colors = ["#ffe066", "#ffd34d", "#72d8ff", "#fff5c0", "#ff9f43"];
        var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        var count = reduced ? 0 : 22;
        for (var i = 0; i < count; i += 1) {
          var angle = (Math.PI * 2 * i) / count + Math.random() * .4;
          var distance = 60 + Math.random() * 110;
          var particle = document.createElement("span");
          particle.className = "maze-particle" + (i % 4 === 0 ? " is-spark" : "");
          particle.style.setProperty("--px", point.x);
          particle.style.setProperty("--py", point.y);
          particle.style.setProperty("--dx", Math.round(Math.cos(angle) * distance) + "px");
          particle.style.setProperty("--dy", Math.round(Math.sin(angle) * distance - 30) + "px");
          particle.style.setProperty("--ps", Math.round(10 + Math.random() * 14) + "px");
          particle.style.setProperty("--pc", colors[i % colors.length]);
          particle.style.setProperty("--rot", Math.round(Math.random() * 300 - 150) + "deg");
          particle.style.setProperty("--pd", (.8 + Math.random() * .5).toFixed(2) + "s");
          particle.style.setProperty("--pdelay", (Math.random() * .12).toFixed(2) + "s");
          spawnMazeNode(particle, 1600);
        }
        // Bölüm sonu notları şimdilik kapalı (yalnızca 100. bölüm sonunda final mesajı var)
      }

      function showMazeStageBanner() {
        var g = mazeGame;
        if (!g || !g.board) return;
        if ($("edgeCoach") && !$("edgeCoach").hidden) return;
        var stage = getMazeStage(g.level);
        var banner = document.createElement("div");
        banner.className = "maze-stage-banner";
        var kicker = document.createElement("small");
        kicker.textContent = g.bannerKicker || ("BÖLÜM " + String(g.level).padStart(2, "0") + " · " + getMazeDifficulty(g.mode).name.toLocaleUpperCase("tr-TR"));
        var title = document.createElement("strong");
        title.textContent = g.race ? "Yıldız Avı" : stage.name;
        var text = document.createElement("span");
        text.textContent = g.race ? "60 saniye! Haritadaki yıldızları topla; en çok toplayan ya da " + (g.race.target || 12) + " yıldıza ilk ulaşan kazanır." : stage.intro;
        banner.appendChild(kicker);
        banner.appendChild(title);
        banner.appendChild(text);
        if (!g.race && g.par) {
          var goals = document.createElement("em");
          goals.className = "maze-banner-goals";
          goals.textContent = "★ " + (g.duo || g.goalPartner ? "Buluş" : "Yıldıza ulaş") + "  ·  ★ " + g.totalShards + " elmas  ·  ★ ≤ " + g.par + " hamle";
          banner.appendChild(goals);
        }
        g.board.fx.appendChild(banner);
        g.banner = banner;
        if (!g.started) {
          var chip = document.createElement("div");
          chip.className = "maze-ready-chip";
          chip.textContent = (window.matchMedia && window.matchMedia("(hover:none) and (pointer:coarse)").matches) ? "Hazır! Oklara ya da gitmek istediğin yöne dokun" : "Hazır! Başlamak için bir yöne bas";
          g.board.fx.appendChild(chip);
          g.readyChip = chip;
        }
        g.bannerTimeout = window.setTimeout(dismissMazeBanner, 4200);
      }

      function dismissMazeBanner() {
        var g = mazeGame;
        if (!g || !g.banner) return;
        var banner = g.banner;
        g.banner = null;
        if (g.bannerTimeout) window.clearTimeout(g.bannerTimeout);
        banner.classList.add("is-leaving");
        window.setTimeout(function () { if (banner.parentNode) banner.parentNode.removeChild(banner); }, 360);
      }

      function updateMazeHud() {
        if (!mazeGame) return;
        var g = mazeGame;
        var remaining = getMazeDistance(g.grid, g.player, g.goal);
        var percent = Math.max(0, Math.min(100, Math.round((g.moves / g.moveLimit) * 100)));
        document.getElementById("mazeCurrentLevel").textContent = String(g.level).padStart(2, "0");
        document.getElementById("mazeDifficultyLabel").textContent = getMazeDifficulty(g.mode).name;
        var bag = document.getElementById("mazeModeValue");
        bag.previousElementSibling.textContent = "Çanta";
        var ringTxt = "";
        var ringH = curRing();
        Object.keys(ringH).forEach(function (c) { if (ringH[c] > 0) ringTxt += (KEY_COLOR_EMOJI[c] || "🗝") + ringH[c]; });
        if (g.duo && g.heroes && g.heroes[1 - g.ctx] && Object.keys(g.heroes[1 - g.ctx].ring || {}).some(function (c) { return g.heroes[1 - g.ctx].ring[c] > 0; })) ringTxt += "⇄🗝";
        bag.textContent = (ringTxt || "🗝0") + " 💎" + (g.gemBag || 0) + (g.goldKeys ? " 🔑" + g.goldKeys : "") + (g.chestKeys ? " 🗝️" + g.chestKeys : "") + (g.buckets ? " 🪣" + g.buckets : "");
        if (g.mini && g.race) {
          var whoM = g.mini.who;
          bag.previousElementSibling.textContent = "Mod";
          bag.textContent = whoM === "bot" ? "🤖 Bot" : (g.online ? "🌐 Online" : "👥 2 Kişi");
        }
        document.getElementById("mazeMovesValue").textContent = g.race ? String(g.moves) : g.moves + " / " + g.moveLimit;
        if (g.par) {
          var mvLabel = document.getElementById("mazeMovesValue").previousElementSibling;
          if (mvLabel) mvLabel.textContent = g.race ? "Hamle" : (g.moves <= g.par ? "Hamle ★≤" + g.par : "Hamle");
        }
        var movesRemaining = Math.max(0, g.moveLimit - g.moves);
        document.getElementById("mazeMovesValue").classList.toggle("timer-urgent", movesRemaining <= Math.max(2, Math.ceil(g.moveLimit * .15)));
        var secondsRemaining = Math.max(0, g.timeLimit - g.seconds);
        document.getElementById("mazeTimeValue").textContent = formatTime(secondsRemaining);
        document.getElementById("mazeTimeValue").classList.toggle("timer-urgent", secondsRemaining <= 10);
        var distance = document.getElementById("mazeDistanceValue");
        distance.previousElementSibling.textContent = g.goalPartner ? nameDat(g.goalPartner) + " uzaklık" : "Yıldıza uzaklık";
        distance.textContent = remaining + " adım";
        if (g.race) { distance.previousElementSibling.textContent = "🏁 Skor"; distance.textContent = "💧" + (g.race.scores[0] || 0) + " · 🔥" + (g.race.scores[1] || 0); }
        var wetValue = document.getElementById("mazeProgressValue");
        if (g.mini) {
          var mid = g.mini.id;
          if (mid === "tag" || mid === "hide") {
            wetValue.previousElementSibling.textContent = "Ebe";
            wetValue.textContent = g.mini.ebe === 0 ? "💧 " + NM("bulut") : "🔥 " + NM("gunes");
          } else if (mid === "rhythm") {
            wetValue.previousElementSibling.textContent = "Ritim";
            wetValue.textContent = g.adv && g.adv.tog && g.adv.tog.A ? "🔴 A·B" : "🟠 B·A";
          } else if (mid === "mirror") {
            wetValue.previousElementSibling.textContent = "Işın";
            wetValue.textContent = Object.keys(g.mini.beam || {}).length + " kare";
          } else if (mid === "paint") {
            wetValue.previousElementSibling.textContent = "Boya";
            wetValue.textContent = Object.keys(g.mini.paint || {}).length + " kare";
          } else if (g.mini.tour) {
            wetValue.previousElementSibling.textContent = "Tur";
            wetValue.textContent = (g.mini.tour.i + 1) + "/" + (g.mini.tour.n || 3);
          } else {
            wetValue.previousElementSibling.textContent = "Hedef";
            wetValue.textContent = mid === "tron" ? "🏆" : (mid === "sumo" ? "⚽" : "💎");
          }
          wetValue.classList.remove("is-wet");
        } else {
          wetValue.previousElementSibling.textContent = "Islaklık";
          wetValue.textContent = g.wet > 0 ? "💧 " + g.wet : (g.boostSteps > 0 ? "✨ " + g.boostSteps : "Kuru");
          wetValue.classList.toggle("is-wet", g.wet > 0);
        }
        document.getElementById("mazeProgressFill").style.width = percent + "%";
      }

      function mazeCheckFailure() {
        var g = mazeGame;
        if (!g || g.complete) return true;
        if (g.moves >= g.moveLimit) { finishMazeLevel(false, "moves"); return true; }
        if (g.seconds >= g.timeLimit) { finishMazeLevel(false, "time"); return true; }
        return false;
      }

      function mazeHurt(message, knockBack) {
        var g = mazeGame;
        if (!g || g.complete) return false;
        if (g.worldMs < g.hurtUntil) return false;
        var tuning = getMazeTuning(g.mode);
        g.hurtUntil = g.worldMs + 1000;
        g.burns += 1;
        g.moves = Math.min(g.moveLimit, g.moves + tuning.burnPenalty);
        g.seconds = Math.min(g.timeLimit, g.seconds + tuning.burnTime);
        if (knockBack && g.prevCell && !(g.prevCell.x === g.player.x && g.prevCell.y === g.player.y)) {
          g.player = { x: g.prevCell.x, y: g.prevCell.y };
        }
        showMazeFloatText("−" + tuning.burnPenalty + " 🔥", g.player.x, g.player.y, "burn");
        spawnMazeBurst(g.player.x, g.player.y, "ember", 10);
        mazeGrid.classList.remove("is-burned");
        void mazeGrid.offsetWidth;
        mazeGrid.classList.add("is-burned");
        window.setTimeout(function () { mazeGrid.classList.remove("is-burned"); }, 500);
        renderMazeGrid();
        reactCharacter("maze", "miss");
        sound(120, .22, "sawtooth");
        haptic(45);
        document.getElementById("mazeControlStatus").textContent = message;
        announceMaze(message + " " + tuning.burnPenalty + " hamle ve " + tuning.burnTime + " saniye kaybettin.");
        updateMazeHud();
        mazeCheckFailure();
        return true;
      }

      function mazeVentAt(x, y) {
        var g = mazeGame;
        return g && g.vents ? g.vents.filter(function (v) { return v.x === x && v.y === y; })[0] || null : null;
      }

      function mazeWispAt(x, y) {
        var g = mazeGame;
        return g && g.wisps ? g.wisps.filter(function (w) { return w.alive && w.x === x && w.y === y; })[0] || null : null;
      }

      function mazeQuenchWisp(wisp) {
        var g = mazeGame;
        wisp.alive = false;
        g.wet = 0;
        spawnMazeBurst(wisp.x, wisp.y, "steam", 12);
        showMazeFloatText("Ruh söndü!", wisp.x, wisp.y, "good");
        sound(340, .16, "sine");
        announceMaze("Islak olduğun için ateş ruhunu söndürdün.");
        renderMazeWisps();
      }

      function mazeShield(x, y, label) {
        var g = mazeGame;
        g.wet = 0;
        g.hurtUntil = g.worldMs + 700;
        spawnMazeBurst(x, y, "steam", 10);
        showMazeFloatText(label || "Su korudu!", x, y, "good");
        sound(360, .14, "sine");
      }

      function mazeWorldTick() {
        var g = mazeGame;
        if (!g || g.complete || g.paused || g.transitioning || mazeGameView.hidden) return;
        var tuning = getMazeTuning(g.mode);
        g.worldMs += 100;
        var hudDirty = false;
        var frozen = (g.freezeUntil || 0) > g.worldMs;
        mazeGrid.classList.toggle("is-frozen", frozen);
        g.vents.forEach(function (vent) {
          if (frozen) { if (vent.state !== "off") { vent.state = "off"; updateMazeCell(vent.x, vent.y); } return; }
          var cycle = tuning.ventCycle;
          var t = (g.worldMs + vent.phase) % cycle;
          var onStart = cycle * (1 - tuning.ventOn);
          var state = t >= onStart ? "on" : (t >= onStart - 650 ? "warn" : "off");
          if (state !== vent.state) {
            vent.state = state;
            updateMazeCell(vent.x, vent.y);
            if (state === "on" && g.explored[vent.y][vent.x] && Math.abs(vent.x - g.player.x) + Math.abs(vent.y - g.player.y) <= 3) sound(95 + Math.random() * 20, .12, "sawtooth");
          }
          if (state === "on") {
            forEachHeroAt(vent.x, vent.y, function () {
              if (heroIsGunes() || g.worldMs < g.hurtUntil) return;
              if (g.wet > 0) { mazeShield(vent.x, vent.y); hudDirty = true; }
              else mazeHurt("Fıskiye alev püskürttü!", true);
            });
          }
        });
        if (!g || g.complete) return;
        if (!frozen) g.wispClock += 100;
        if (g.wispClock >= tuning.wispStep) {
          g.wispClock = 0;
          g.wisps.forEach(function (wisp) {
            if (!wisp.alive) return;
            if (wisp.bug) { wisp.skip = !wisp.skip; if (wisp.skip) return; }
            var next = wisp.i + wisp.dir;
            if (next < 0 || next >= wisp.route.length) { wisp.dir *= -1; next = wisp.i + wisp.dir; }
            wisp.i = next;
            wisp.x = wisp.route[next].x;
            wisp.y = wisp.route[next].y;
            forEachHeroAt(wisp.x, wisp.y, function () {
              if (wisp.bug) { mazeBugBite(wisp, wisp.x, wisp.y); hudDirty = true; return; }
              if (heroIsGunes() || !wisp.alive || g.worldMs < g.hurtUntil) return;
              if (g.wet > 0) { mazeQuenchWisp(wisp); hudDirty = true; }
              else mazeHurt("Ateş ruhuna yakalandın!", true);
            });
          });
          if (mazeGame && !mazeGame.complete) renderMazeWisps();
        }
        if (mazeGame && !mazeGame.complete) mazeWorldExtraTick();
        if (hudDirty && mazeGame) { renderMazeGrid(); updateMazeHud(); }
      }

      // Işık ışını: kaynaktan çıkar, aynalarda döner, kapı/duvarda durur; dedektöre ulaşırsa ışık kapıları açılır
      function mazeTraceBeam(g, act) {
        if (!g || !g.objects || g.kind === "mini") return;
        var keys = Object.keys(g.objects);
        var em = keys.filter(function (k) { return g.objects[k].type === "emitter"; });
        if (!em.length) { g.beam = null; return; }
        var beam = {}, litAny = false;
        keys.forEach(function (k) { if (g.objects[k].type === "detector") g.objects[k].lit = false; });
        em.forEach(function (ek) {
          var eo = g.objects[ek], xy = ek.split(",").map(Number), x = xy[0], y = xy[1], d = (eo.d || [1, 0]).slice();
          for (var guard = 0; guard < 120; guard += 1) {
            x += d[0]; y += d[1];
            if (!g.grid[y] || g.grid[y][x] !== 0) break;
            var k = mazeKey(x, y), o = g.objects[k];
            if (o && !o.open && (o.type === "gate" || o.type === "ldoor" || o.type === "tgate" || o.type === "hgate" || o.type === "lgate" || o.type === "iceblock")) break;
            var axis = d[0] ? "h" : "v";
            if (o && o.type === "mirror") {
              beam[k] = "m";
              d = o.m === "/" ? [-d[1], -d[0]] : [d[1], d[0]];
              continue;
            }
            if (o && o.type === "detector") { o.lit = true; litAny = true; beam[k] = "d"; break; }
            beam[k] = beam[k] && beam[k] !== axis ? "hv" : axis;
          }
        });
        g.beam = beam;
        if (litAny && act !== false) {
          var opened = false;
          keys.forEach(function (k) { var o = g.objects[k]; if (o.type === "lgate" && !o.open) { o.open = true; opened = true; var p = k.split(",").map(Number); spawnMazeBurst(p[0], p[1], "shard", 18); if (g.board) updateMazeCell(p[0], p[1]); } });
          if (opened) {
            var dk = keys.filter(function (k) { return g.objects[k].type === "detector"; })[0].split(",").map(Number);
            showMazeFloatText("✨ Işık ulaştı! Işık kapısı açıldı", dk[0], dk[1], "gold");
            sound(988, .1, "triangle"); window.setTimeout(function () { sound(1318, .12, "triangle"); }, 90); window.setTimeout(function () { sound(1760, .16, "triangle"); }, 190);
            announceMaze("Işık dedektöre ulaştı. Işık kapısı kalıcı olarak açıldı.");
            if (typeof onMazeCollect === "function") onMazeCollect("lightdoor");
          }
        }
      }
      // ===== Dünya yetenekleri =====
      var ABILITY_BY_THEME = {
        temple: { id: "dash", icon: "🔥", t: "Alev Atılması" }, crystal: { id: "flare", icon: "💎", t: "Işık Patlaması" },
        duo: { id: "dash", icon: "💨", t: "Rüzgâr Atılması" }, rock: { id: "dash", icon: "🎸", t: "Sahne Atlayışı" },
        sehir: { id: "flare", icon: "🏮", t: "Sokak Lambası" }, ice: { id: "freeze", icon: "❄️", t: "Dondur" },
        forest: { id: "flare", icon: "🔦", t: "Fener Patlaması" }, portal: { id: "dash", icon: "🌀", t: "Işınlanma Atılması" },
        chaos: { id: "freeze", icon: "⏸️", t: "Zamanı Durdur" }, heart: { id: "freeze", icon: "💗", t: "Kalp Atışı (dondur)" }
      };
      function mazeAbility(g) {
        if (!g || g.race || g.kind === "mini" || g.level < 11) return null;
        var th = getMazeStage(g.level).theme || (g.theme || "temple");
        return ABILITY_BY_THEME[th] || ABILITY_BY_THEME.temple;
      }
      function mazeDash(dx, dy) {
        var g = mazeGame;
        var before = g.moves, steps = 0;
        g.dashing = true;
        try {
          for (var i = 0; i < 4; i += 1) {
            var nx = g.player.x + dx, ny = g.player.y + dy;
            if (!mazeCanEnter(nx, ny)) break;
            var o = mazeObjAt(nx, ny), v = mazeVentAt(nx, ny), w = mazeWispAt(nx, ny);
            if ((v && v.state !== "off") || (w && !w.bug)) break;
            if (o && /lava|belt|portal|crumble|hole|fire|water|ice|poison|mirror/.test(o.type)) { if (steps === 0) { moveMazePlayer(dx, dy); steps += 1; } break; }
            var px = g.player.x, py = g.player.y;
            moveMazePlayer(dx, dy);
            if (!mazeGame || g.complete || (g.player.x === px && g.player.y === py)) break;
            steps += 1;
            if (o) break; // eşyayı alınca dur
          }
        } finally { g.dashing = false; }
        if (mazeGame === g && !g.complete) {
          g.moves = Math.min(g.moveLimit, before + 1);
          if (steps > 1) { spawnMazeBurst(g.player.x, g.player.y, "key", 10); showMazeFloatText("💨 Atılma ×" + steps, g.player.x, g.player.y, "gold"); }
          updateMazeHud();
        }
      }
      function useMazeAbility() {
        var g = mazeGame;
        var ab = mazeAbility(g);
        if (!g || !ab || g.complete || g.paused || g.transitioning) return false;
        if ((g.abilityLeft || 0) <= 0) { showMazeFloatText("Yetenek hakkın bitti", g.player.x, g.player.y, "info"); return false; }
        if (!g.started) { g.started = true; dismissMazeBanner(); if (g.readyChip && g.readyChip.parentNode) g.readyChip.parentNode.removeChild(g.readyChip); g.readyChip = null; }
        if (ab.id === "dash") {
          if (g.dashArmed) { g.dashArmed = false; g.abilityLeft += 1; showMazeFloatText("Atılma iptal", g.player.x, g.player.y, "info"); updateMazeHud(); return true; }
          g.dashArmed = true; g.dashArmedBy = g.ctx;
          showMazeFloatText(ab.icon + " Atılmaya hazır: bir yön seç (4 kareye kadar, 1 hamle)", g.player.x, g.player.y, "gold");
          announceMaze("Atılma hazır. Bir yöne bas; dört kareye kadar tek hamlede ilerlersin.");
        } else if (ab.id === "freeze") {
          g.freezeUntil = g.worldMs + 6000;
          mazeGrid.classList.add("is-frozen");
          showMazeFloatText(ab.icon + " Her şey 6 sn dondu!", g.player.x, g.player.y, "gold");
          announceMaze("Ateş ruhları, fıskiyeler ve gölgeler altı saniye donduruldu.");
        } else {
          var r = 6;
          for (var y = 0; y < g.size; y += 1) for (var x = 0; x < g.size; x += 1) {
            if (Math.abs(x - g.player.x) + Math.abs(y - g.player.y) <= r) g.explored[y][x] = true;
          }
          (g.shadows || []).forEach(function (sh) { if (Math.abs(sh.x - g.player.x) + Math.abs(sh.y - g.player.y) <= r + 2) sh.stunUntil = g.worldMs + 5000; });
          spawnMazeBurst(g.player.x, g.player.y, "shard", 24);
          showMazeFloatText(ab.icon + " Etraf aydınlandı!", g.player.x, g.player.y, "gold");
          announceMaze("Işık patlaması çevreni kalıcı olarak aydınlattı ve gölgeleri sersemletti.");
        }
        g.abilityLeft -= 1;
        if (typeof onMazeCollect === "function") onMazeCollect("ability");
        renderMazeGrid();
        updateMazeHud();
        return true;
      }
      // Çatlak zemin: geldiğin yerden başka bir yere çıkarsan arkanda çöker
      function crumbleLeave(g, nx, ny) {
        var ck = mazeKey(g.player.x, g.player.y), co = g.objects[ck];
        if (!co || co.type !== "crumble" || !co.ent) return;
        if (co.ent.x === nx && co.ent.y === ny) { co.ent = null; return; }
        co.type = "hole"; co.ent = null;
        var cx = g.player.x, cy = g.player.y;
        spawnMazeBurst(cx, cy, "burn", 12);
        showMazeFloatText("💥 Zemin çöktü!", cx, cy, "burn");
        sound(110, .18, "sawtooth"); window.setTimeout(function () { sound(80, .2, "triangle"); }, 90);
        haptic && haptic([30, 30, 60]);
        announceMaze("Arkanda zemin çöktü. Geri dönemezsin; ilerideki portalı kullan.");
        if (g.board) updateMazeCell(cx, cy);
      }
      // Kalp Avı yarışı: haritada her zaman 5 kalp
      function raceSpawnHeart() {
        var g = mazeGame;
        if (!g || !g.race) return;
        var isSled = g.mini && g.mini.id === "sled";
        var hasCrate = function (x, y) { return g.adv && Array.isArray(g.adv.crates) && g.adv.crates.some(function (c) { return c.x === x && c.y === y; }); };
        // Ebeveynlerden erişilebilir boş kareler listesi (sandık altı ve izole cepler hariç)
        var reach = null;
        if (g.mini) {
          reach = {};
          var D4 = [[1, 0], [-1, 0], [0, 1], [0, -1]];
          g.heroes.forEach(function (h, i) {
            var p = heroPos(i), pk = mazeKey(p.x, p.y);
            if (isSled) {
              var sq = [[p.x, p.y]], sseen = {}; sseen[pk] = 1; reach[pk] = 1;
              while (sq.length) {
                var c = sq.shift();
                D4.forEach(function (d) {
                  var cx = c[0], cy = c[1];
                  for (var k = 0; k < 30; k += 1) {
                    var nx = cx + d[0], ny = cy + d[1];
                    if (!g.grid[ny] || g.grid[ny][nx] !== 0) break;
                    cx = nx; cy = ny; reach[mazeKey(cx, cy)] = 1;
                    var o = g.objects[mazeKey(cx, cy)];
                    if (!o || (o.type !== "ice" && !(o.type === "rheart" && o.ice))) break;
                  }
                  var sk = mazeKey(cx, cy);
                  if (!sseen[sk]) { sseen[sk] = 1; sq.push([cx, cy]); }
                });
              }
            } else {
              var rq = [[p.x, p.y]]; reach[pk] = 1;
              while (rq.length) {
                var rc = rq.shift();
                D4.forEach(function (d) {
                  var nx = rc[0] + d[0], ny = rc[1] + d[1], nk = mazeKey(nx, ny);
                  if (!g.grid[ny] || g.grid[ny][nx] !== 0 || reach[nk] || hasCrate(nx, ny)) return;
                  var o = g.objects[nk];
                  if (o && (o.type === "hole" || o.type === "emitter" || o.type === "detector")) return;
                  reach[nk] = 1; rq.push([nx, ny]);
                });
              }
            }
          });
        }
        var collectPool = function (minDist) {
          var list = [];
          for (var y = 1; y < g.size; y += 1) for (var x = 1; x < g.size; x += 1) {
            if (g.grid[y][x] !== 0 || hasCrate(x, y)) continue;
            var k = mazeKey(x, y), o = g.objects[k];
            var onIce = isSled && o && o.type === "ice";
            if (o && !onIce) continue;
            if (reach && !reach[k]) continue;
            var near = false;
            g.heroes.forEach(function (h, i) { var p = heroPos(i); if (Math.abs(p.x - x) + Math.abs(p.y - y) < minDist) near = true; });
            if (!near) list.push({ x: x, y: y, ice: onIce });
          }
          return list;
        };
        var free = collectPool(3);
        if (!free.length) free = collectPool(1);
        if (!free.length && reach) { reach = null; free = collectPool(1); }
        if (!free.length) return;
        var c = free[Math.floor(Math.random() * free.length)];
        g.objects[mazeKey(c.x, c.y)] = c.ice ? { type: "rheart", ice: true } : { type: "rheart" };
        if (g.board) updateMazeCell(c.x, c.y);
      }

      // Uğur böceği ısırığı: 2 hamle götürür, böcek geri döner (yolu asla kapatmaz)
      function mazeBugBite(bug, x, y) {
        var g = mazeGame;
        if (!g || g.worldMs < (bug.biteCool || 0)) return;
        bug.biteCool = g.worldMs + 1600;
        bug.dir *= -1;
        g.moves = Math.min(g.moveLimit, g.moves + 2);
        showMazeFloatText("🐞 Isırdı! −2", x, y, "burn");
        sound(420, .06, "square"); window.setTimeout(function () { sound(300, .08, "square"); }, 60);
        announceMaze("Uğur böceği ısırdı. 2 hamle kaybettin.");
        updateMazeHud();
      }

      function mazeShadowAt(x, y) {
        var g = mazeGame;
        return g && g.shadows ? g.shadows.filter(function (s2) { return s2.alive && s2.x === x && s2.y === y && g.worldMs >= s2.stunUntil; })[0] || null : null;
      }

      function mazeShadowCatch(shadow) {
        var g = mazeGame;
        shadow.x = shadow.spawn.x;
        shadow.y = shadow.spawn.y;
        shadow.stunUntil = g.worldMs + 2600;
        shadow.awake = false;
        shadow.lastSeen = null;
        shadow.lostAt = 0;
        spawnMazeBurst(g.player.x, g.player.y, "shard", 8);
        mazeHurt("Gölge seni yakaladı!", true);
        renderMazeWisps();
      }

      function mazeShadowNextStep(shadow) {
        var g = mazeGame;
        var nearest = nearestHero(shadow.x, shadow.y);
        var tp = nearest.dist <= 4 ? nearest.pos : (shadow.lastSeen || nearest.pos);
        var target = mazeKey(tp.x, tp.y);
        var prev = {};
        var startKey = mazeKey(shadow.x, shadow.y);
        prev[startKey] = null;
        var queue = [{ x: shadow.x, y: shadow.y }];
        for (var i = 0; i < queue.length; i += 1) {
          var c = queue[i];
          var ck = mazeKey(c.x, c.y);
          if (ck === target) {
            var cur = c;
            while (prev[mazeKey(cur.x, cur.y)] && mazeKey(prev[mazeKey(cur.x, cur.y)].x, prev[mazeKey(cur.x, cur.y)].y) !== startKey) cur = prev[mazeKey(cur.x, cur.y)];
            return cur;
          }
          for (var d = 0; d < 4; d += 1) {
            var nx = c.x + MAZE_DIRS[d].x, ny = c.y + MAZE_DIRS[d].y, k = mazeKey(nx, ny);
            if (!g.grid[ny] || g.grid[ny][nx] !== 0 || k in prev) continue;
            prev[k] = c;
            queue.push({ x: nx, y: ny });
          }
        }
        return null;
      }

      // ===== Sandık ödülleri: her zaman elmas + bir sürpriz
      function openMazeChest(x, y) {
        var g = mazeGame;
        var gems = 3 + Math.floor(Math.random() * 4) + Math.floor(g.level / 25);
        var roll = Math.random();
        var extra;
        if (roll < .28) { g.hintsLeft += 1; extra = "💡 +1 ipucu"; }
        else if (roll < .56) { g.moveLimit += 12; extra = "👟 +12 hamle"; }
        else if (roll < .8) { g.timeLimit += 15; extra = "⏳ +15 sn"; }
        else { gems += 5; extra = "💎 büyük hazine!"; }
        g.gemBag = (g.gemBag || 0) + gems;
        g.chestsOpened = (g.chestsOpened || 0) + 1;
        spawnMazeBurst(x, y, "shard", 22);
        spawnMazeBurst(x, y, "key", 14);
        showMazeFloatText("📦 💎+" + gems + " · " + extra, x, y, "gold");
        announceMaze("Sandığı açtın: " + gems + " elmas ve " + extra.replace(/^\S+\s/, "") + ".");
        if (typeof onMazeCollect === "function") onMazeCollect("chest");
        updateMazeHud();
      }

      // ===== Yavru kediler: labirentte minnak minnak gezerler (zararsız)
      // Faz L3: hayvan davranışları bölüm tohumundan gelen sözde rastgele sayılarla yürür (iki ekranda aynı sıra);
      // hiçbiri ızgarayı, nesneleri ya da çözüm yolunu değiştirmez.
      function petRand() {
        var g = mazeGame;
        if (typeof window.__klPetRand === "function") return window.__klPetRand(); // yalnız testler
        if (g.petSeed == null) g.petSeed = ((g.level || 1) * 2654435761 + (g.size || 9) * 97) >>> 0 || 1;
        g.petSeed = (g.petSeed * 1664525 + 1013904223) >>> 0;
        return g.petSeed / 4294967296;
      }
      function petWall(x, y) { var g = mazeGame; return x > 0 && y > 0 && x < g.size - 1 && y < g.size - 1 && g.grid[y] && g.grid[y][x] === 1; }
      function spawnMazeKittens() {
        var g = mazeGame;
        g.kittens = [];
        var n = g.size >= 13 ? (g.level % 3 === 0 ? 3 : 2) : 1;
        var free = [];
        var hp = heroPos(0);
        for (var y = 0; y < g.size; y += 1) for (var x = 0; x < g.size; x += 1) {
          if (g.grid[y][x] !== 0 || g.objects[mazeKey(x, y)]) continue;
          if (Math.abs(x - hp.x) + Math.abs(y - hp.y) < 5) continue;
          free.push({ x: x, y: y });
        }
        for (var i = 0; i < n && free.length; i += 1) {
          var p = free.splice(Math.floor(petRand() * free.length), 1)[0];
          g.kittens.push({ x: p.x, y: p.y, px: p.x, py: p.y, z: 0, kind: (g.level + i) % 2, dir: 1, clock: Math.floor(petRand() * 700), cool: 0, rest: null, love: 0, el: null });
        }
      }
      function kittenCanStep(x, y) {
        var g = mazeGame;
        if (!g.grid[y] || g.grid[y][x] !== 0) return false;
        var o = g.objects[mazeKey(x, y)];
        return !o;
      }
      function renderMazeKittens() {
        var g = mazeGame;
        if (!g || !g.kittens || !g.board || !g.board.petLayer) return;
        g.kittens.forEach(function (kt) {
          if (!kt.el || !kt.el.isConnected) {
            kt.el = document.createElement("span");
            kt.el.className = "maze-kitten is-hidden";
            kt.el.innerHTML = "<i>" + KITTEN_SVG[kt.kind] + "</i>";
            g.board.petLayer.appendChild(kt.el);
          }
          kt.el.style.setProperty("--wx", kt.x);
          kt.el.style.setProperty("--wy", kt.y);
          kt.el.classList.toggle("is-left", kt.dir < 0);
          kt.el.classList.toggle("is-hopping", Boolean(kt.hopping));
          kt.el.classList.toggle("is-on-wall", Boolean(kt.z));
          var dinlen = kt.rest && g.worldMs < kt.rest.until ? kt.rest.kind : "";
          kt.el.classList.toggle("is-sleeping", dinlen === "sleep");
          kt.el.classList.toggle("is-grooming", dinlen === "groom");
          var visible = g.explored[kt.y] && g.explored[kt.y][kt.x];
          kt.el.classList.toggle("is-hidden", !visible);
          if (visible && typeof onMazeObjectSeen === "function") onMazeObjectSeen("kitten");
        });
      }
      function kittenMove(kt, p, z, hop) {
        var g = mazeGame;
        if (p.x !== kt.x) kt.dir = p.x > kt.x ? 1 : -1;
        kt.px = kt.x; kt.py = kt.y; kt.x = p.x; kt.y = p.y; kt.z = z ? 1 : 0;
        kt.hopping = Boolean(hop);
        if (kt.hopping) kt.hopUntil = g.worldMs + 700;
      }
      function kittenChoices(kt) {
        var g = mazeGame, floor = [], walls = [], hops = [];
        for (var d = 0; d < 4; d += 1) {
          var dx = MAZE_DIRS[d].x, dy = MAZE_DIRS[d].y, nx = kt.x + dx, ny = kt.y + dy, jx = kt.x + dx * 2, jy = kt.y + dy * 2;
          if (kittenCanStep(nx, ny)) floor.push({ x: nx, y: ny });
          else if (petWall(nx, ny)) walls.push({ x: nx, y: ny });
          // duvar üstündeyken: aradaki boşluğun üstünden öteki duvara atla; yerdeyken: tek duvarın üstünden aş
          if (kt.z && !petWall(nx, ny) && petWall(jx, jy)) hops.push({ x: jx, y: jy, z: 1 });
          if (!kt.z && petWall(nx, ny) && kittenCanStep(jx, jy)) hops.push({ x: jx, y: jy, z: 0 });
        }
        return { floor: floor, walls: walls, hops: hops };
      }
      function pickOne(list) { return list.length ? list[Math.floor(petRand() * list.length)] : null; }
      // L16 (kullanıcı: "sakin, rahatlatıcı"): kediler kaçmaz; yavaş dolaşır, ara sıra oturup yalanır ya da kıvrılıp uyur,
      // bir kahraman yakınlarında bir süre durursa yanına gelip sokulur.
      function petHeroStill(g) {
        var st = g.petStill || (g.petStill = []);
        g.heroes.forEach(function (h, hi) {
          var p = heroPos(hi), o = st[hi];
          if (!o || o.x !== p.x || o.y !== p.y) st[hi] = { x: p.x, y: p.y, ms: 0 };
          else o.ms += 100;
        });
        return st;
      }
      function kittenStepToward(kt, tx, ty) {
        var g = mazeGame, prev = {}, q = [[kt.x, kt.y]], key = function (x, y) { return x + "," + y; }, found = null;
        prev[key(kt.x, kt.y)] = null;
        while (q.length && !found) {
          var c = q.shift();
          for (var d = 0; d < 4; d += 1) {
            var nx = c[0] + MAZE_DIRS[d].x, ny = c[1] + MAZE_DIRS[d].y, k = key(nx, ny);
            if (k in prev) continue;
            if (Math.abs(nx - tx) + Math.abs(ny - ty) === 0) continue;   // kahramanın karesine girmez, yanında durur
            if (!kittenCanStep(nx, ny)) continue;
            prev[k] = c; q.push([nx, ny]);
            if (Math.abs(nx - tx) + Math.abs(ny - ty) === 1) { found = [nx, ny]; break; }
          }
          if (q.length > 400) break;
        }
        if (!found) return null;
        var cur = found, back = prev[key(cur[0], cur[1])], len = 1;
        while (back && !(back[0] === kt.x && back[1] === kt.y)) { cur = back; back = prev[key(cur[0], cur[1])]; len += 1; }
        return { x: cur[0], y: cur[1], len: len };
      }
      function mazeKittenTick() {
        var g = mazeGame;
        if (!g.kittens) spawnMazeKittens();
        var moved = false, still = petHeroStill(g);
        g.kittens.forEach(function (kt) {
          kt.clock += 100;
          var resting = kt.rest && g.worldMs < kt.rest.until;
          if (kt.rest && !resting) { kt.rest = null; moved = true; }
          // Yakında bir süredir duran kahraman varsa yanına gelip sokulur (bölüm başına kedi başı en çok 1 kez 30 sn'de)
          var friend = null;
          if (!kt.z && !kt.hopping && g.started && g.worldMs >= (kt.love || 0)) {
            still.forEach(function (o, hi) {
              if (!o || o.ms < 1500) return;
              var d = Math.abs(o.x - kt.x) + Math.abs(o.y - kt.y);
              if (d <= 4 && (!friend || d < friend.d)) friend = { x: o.x, y: o.y, d: d, hi: hi };
            });
          }
          if (friend && !(resting && kt.rest.kind === "sleep")) {
            if (friend.d === 1) {
              if (friend.x !== kt.x) kt.dir = friend.x > kt.x ? 1 : -1;
              kt.love = g.worldMs + 30000; kt.rest = { kind: "groom", until: g.worldMs + 4000 }; kt.clock = 0; moved = true;
              showMazeFloatText("⭐", kt.x, kt.y, "gold");
              if (typeof onKittenPet === "function") onKittenPet(kt.kind);
              return;
            }
            if (kt.clock >= 600) {
              kt.clock = 0; kt.rest = null;
              var st1 = kittenStepToward(kt, friend.x, friend.y);
              // duvarların arkasından uzun dolambaçla gitmez (en çok 6 adım); yoksa bu kez vazgeçer
              if (st1 && st1.len <= 6) { kittenMove(kt, st1, 0, false); moved = true; } else kt.love = g.worldMs + 30000;
            }
            return;
          }
          if (resting) return;
          if (kt.clock >= 1100) {
            kt.clock = 0;
            var r0 = petRand();
            // ara sıra dinlenir: kıvrılıp uyur (duvar üstünde daha sık) ya da oturup yalanır
            if (r0 < (kt.z ? .14 : .07)) { kt.rest = { kind: "sleep", until: g.worldMs + 8000 + Math.floor(petRand() * 6000) }; moved = true; return; }
            if (r0 < .24) { kt.rest = { kind: "groom", until: g.worldMs + 2000 + Math.floor(petRand() * 1500) }; moved = true; return; }
            var c = kittenChoices(kt), pick = null, z = kt.z, hop = false;
            if (kt.z) {
              var r = petRand();
              if (c.floor.length && r < .22) { pick = pickOne(c.floor); z = 0; hop = true; }
              else if (c.hops.length && r < .45) { var hp = pickOne(c.hops.filter(function (h) { return h.z; })); if (hp) { pick = hp; z = 1; hop = true; } }
              if (!pick && c.walls.length) { var fw = c.walls.filter(function (o) { return o.x !== kt.px || o.y !== kt.py; }); pick = pickOne(fw.length ? fw : c.walls); z = 1; }
              if (!pick && c.floor.length) { pick = pickOne(c.floor); z = 0; hop = true; }
            } else {
              var r2 = petRand();
              if (c.walls.length && r2 < .13) { pick = pickOne(c.walls); z = 1; hop = true; }
              else if (r2 < .3) { var over = pickOne(c.hops.filter(function (h) { return !h.z; })); if (over) { pick = over; z = 0; hop = true; } }
              if (!pick) { var fwd = c.floor.filter(function (o) { return o.x !== kt.px || o.y !== kt.py; }); pick = pickOne(fwd.length ? fwd : c.floor); z = 0; }
            }
            if (pick) { kittenMove(kt, pick, z, hop); moved = true; }
          }
          if (kt.hopUntil && g.worldMs >= kt.hopUntil) { kt.hopping = false; kt.hopUntil = 0; moved = true; }
        });
        if (moved) renderMazeKittens();
      }

      function mazeDogSpot() {
        var g = mazeGame, dog = g.dog;
        var tr = (g.trail && g.trail[dog.hero]) || [], behind = g.cat && g.cat.hero === dog.hero ? 2 : 1;
        return tr[Math.min(behind, tr.length - 1)] || heroPos(dog.hero);
      }
      // Kazı izi: yalnız süs, 25 sn sonra kaybolur
      function mazeDigMark(p) {
        var g = mazeGame; if (!g.board || !g.board.petLayer || !p) return;
        var m = document.createElement("span");
        m.className = "maze-dig-mark";
        m.style.setProperty("--wx", p.x); m.style.setProperty("--wy", p.y);
        g.board.petLayer.appendChild(m);
        window.setTimeout(function () { if (m.isConnected) m.remove(); }, 25000);
      }
      // L16: köpek kedileri kovalamaz, havlamaz. Kahramanın peşinden yürür; kahraman durunca yanında oturur,
      // uzun süre durunca kıvrılıp uyur. Arada toprağı kazıp kemik bulur (+1 elmas, bölümde en çok 2 kez).
      var DOG_SIT_MS = 3000, DOG_SLEEP_MS = 10000;
      function mazeDogTick() {
        var g = mazeGame, dog = g && g.dog;
        if (!dog || g.complete || g.online || g.kind === "race" || g.kind === "endless") return;
        var el = g.board && g.board.dog;
        var pos = heroPos(dog.hero), cell = mazeKey(pos.x, pos.y);
        if (dog.stillCell !== cell) { dog.stillCell = cell; dog.stillMs = 0; }
        else dog.stillMs = (dog.stillMs || 0) + 100;
        var digging = Boolean(dog.digUntil && g.worldMs < dog.digUntil);
        if (el) {
          el.classList.toggle("is-digging", digging);
          el.classList.toggle("is-sitting", !digging && dog.stillMs >= DOG_SIT_MS && dog.stillMs < DOG_SLEEP_MS);
          el.classList.toggle("is-sleeping", !digging && dog.stillMs >= DOG_SLEEP_MS);
        }
        if ((dog.bonesFound || 0) >= 2) return;
        if (dog.digUntil) {
          if (digging) return;
          dog.digUntil = 0;
          dog.bonesFound = (dog.bonesFound || 0) + 1;
          dog.nextDigAt = g.worldMs + 45000;
          dog.idleMs = 0;
          mazeDigMark(mazeDogSpot());
          if (el) { el.classList.remove("is-digging"); el.classList.add("is-bone-found"); window.setTimeout(function () { if (el.isConnected) el.classList.remove("is-bone-found"); }, 1800); }
          g.gemBag = (g.gemBag || 0) + 1;
          var at = mazeDogSpot();
          showMazeFloatText("🦴 Kemik buldu · 💎 +1", at.x, at.y, "gold");
          announceMaze("Köpek bir kemik buldu. +1 elmas.");
          sound(660, .08, "triangle"); window.setTimeout(function () { sound(990, .12, "triangle"); }, 80);
          updateMazeHud();
          return;
        }
        if (dog.lastCell !== cell) { dog.lastCell = cell; dog.idleMs = 0; return; }
        if (g.worldMs < (dog.nextDigAt || 0)) return;
        dog.idleMs = (dog.idleMs || 0) + 100;
        if (dog.idleMs >= 5000 && dog.stillMs < DOG_SLEEP_MS) { dog.digUntil = g.worldMs + 900; dog.idleMs = 0; }
      }

      function mazeWorldExtraTick() {
        var g = mazeGame;
        if (!g.complete) { mazeKittenTick(); mazeDogTick(); }
        var tuning = getMazeTuning(g.mode);
        // Kristal kapılar
        Object.keys(g.objects).forEach(function (k) {
          var o = g.objects[k];
          if (o.type !== "tgate") return;
          var open = g.worldMs < o.openUntil;
          if (open !== o.open) {
            o.open = open;
            var p = k.split(",").map(Number);
            updateMazeCell(p[0], p[1]);
            if (!open && g.explored[p[1]][p[0]]) sound(240, .12, "square");
          }
        });
        // Gölgeler (Dondur yeteneği açıkken bekler)
        if ((g.freezeUntil || 0) > g.worldMs) return;
        if (!g.shadows || !g.shadows.length) return;
        g.shadowClock = (g.shadowClock || 0) + 100;
        if (g.shadowClock < tuning.shadowStep) return;
        g.shadowClock = 0;
        g.shadows.forEach(function (shadow) {
          if (!shadow.alive || g.complete) return;
          if (!shadow.awake) {
            var nearHero = nearestHero(shadow.x, shadow.y);
            var dist = nearHero.dist;
            if ((g.explored[shadow.y][shadow.x] && dist <= g.vision + 3) || dist <= 4) {
              shadow.awake = true;
              shadow.lastSeen = { x: nearHero.pos.x, y: nearHero.pos.y };
              shadow.lostAt = 0;
              if (g.worldMs >= shadow.stunUntil) { showMazeFloatText("Gölge uyandı!", shadow.x, shadow.y, "portal"); sound(150, .3, "sine"); }
            }
            return;
          }
          var seenHero = nearestHero(shadow.x, shadow.y);
          if (seenHero.dist <= 4) {
            shadow.lastSeen = { x: seenHero.pos.x, y: seenHero.pos.y };
            shadow.lostAt = 0;
          } else {
            if (!shadow.lastSeen) shadow.lastSeen = { x: seenHero.pos.x, y: seenHero.pos.y };
            if (!shadow.lostAt) shadow.lostAt = g.worldMs || 1;
            if ((shadow.x === shadow.lastSeen.x && shadow.y === shadow.lastSeen.y) || g.worldMs - shadow.lostAt >= 3000) {
              shadow.awake = false;
              shadow.lastSeen = null;
              shadow.lostAt = 0;
              return;
            }
          }
          if (g.worldMs < shadow.stunUntil || g.boostSteps > 0) return;
          var next = mazeShadowNextStep(shadow);
          if (!next) return;
          shadow.x = next.x;
          shadow.y = next.y;
          forEachHeroAt(shadow.x, shadow.y, function () { if (g.worldMs >= g.hurtUntil && g.worldMs >= shadow.stunUntil) mazeShadowCatch(shadow); });
        });
        if (mazeGame && !mazeGame.complete) renderMazeWisps();
      }

      function startMazeWorld() {
        if (mazeWorldTimerId) window.clearInterval(mazeWorldTimerId);
        mazeWorldTimerId = window.setInterval(mazeWorldTick, 100);
      }

      function stopMazeWorld() {
        if (mazeWorldTimerId) window.clearInterval(mazeWorldTimerId);
        mazeWorldTimerId = null;
      }

      function mazeCanEnter(x, y) {
        var g = mazeGame;
        if (!g.grid[y] || g.grid[y][x] !== 0) return false;
        var obj = mazeObjAt(x, y);
        if (obj && obj.type === "gate" && !obj.open) return false;
        if (obj && obj.type === "ldoor" && !obj.open) return false;
        if (obj && obj.type === "lgate" && !obj.open) return false;
        if (obj && obj.type === "fire" && !heroIsGunes()) return false;
        if (obj && obj.type === "tgate" && !obj.open) return false;
        if (obj && obj.type === "hgate" && !obj.open) return false;
        if (obj && obj.type === "iceblock") return false;
        if (obj && obj.type === "water" && heroIsGunes()) return false;
        return true;
      }

      // Hücreye girince olanlar. "slide" dönerse buzda kaymaya devam edilir.
      function applyMazeCellEffects(x, y) {
        var g = mazeGame;
        var tuning = getMazeTuning(g.mode);
        var k = mazeKey(x, y);
        var obj = g.objects[k];
        var result = "stop";
        if (obj && (obj.type === "plate" || obj.type === "hplate") && g.carryBy === g.ctx && !obj.box) {
          obj.box = true;
          g.carryBy = null;
          showMazeFloatText("📦 Plakaya kondu!", x, y, "gold");
          sound(220, .12, "triangle");
          if (obj.type === "plate") Object.keys(g.objects).forEach(function (tk2) { var to2 = g.objects[tk2]; if (to2.type === "tgate") { to2.open = true; to2.openUntil = 1e12; var tp2 = tk2.split(",").map(Number); updateMazeCell(tp2[0], tp2[1]); } });
          announceMaze("Kutuyu plakaya koydun. Plaka artık hep basılı.");
          updateHoldGates();
          updateMazeCell(x, y);
        }
        if (obj) {
          if (obj.type === "box") {
            if (g.carryBy == null) {
              delete g.objects[k];
              g.carryBy = g.ctx;
              showMazeFloatText("📦 Kutuyu aldın — plakaya götür", x, y, "gold");
              sound(330, .08, "triangle");
              announceMaze("Kutuyu aldın. Bir plakaya basınca oraya bırakırsın ve plaka basılı kalır.");
              if (typeof onMazeCollect === "function") onMazeCollect("box");
            }
          } else if (obj.type === "rheart") {
            var wasIce = Boolean(obj.ice);
            if (wasIce) { g.objects[k] = { type: "ice" }; result = "slide"; }
            else delete g.objects[k];
            if (g.board) updateMazeCell(x, y);
            if (g.race) {
              var who = g.duo ? g.ctx : 0;
              g.race.scores[who] = (g.race.scores[who] || 0) + 1;
              raceSpawnHeart();
              if (g.race.scores[who] >= (g.race.target || 12)) { window.setTimeout(function () { if (mazeGame === g && !g.complete) finishMazeLevel(true, "race"); }, 250); }
            }
            showMazeFloatText(g.mini ? "+1 💎" : "+1 💗", x, y, "gold");
            if (typeof onMazeCollect === "function") onMazeCollect("rheart");
          } else if (obj.type === "key") {
            g.keys += 1;
            var ringP = curRing();
            ringP[keyNeed(obj)] = (ringP[keyNeed(obj)] || 0) + 1;
            delete g.objects[k];
            spawnMazeBurst(x, y, "key", 10);
            showMazeFloatText(mazeLabel("keyGain", "+1 🗝"), x, y, "gold");
            sound(880, .08, "triangle");
            window.setTimeout(function () { sound(1175, .1, "triangle"); }, 80);
            announceMaze("Anahtarı aldın. Kilitli kapıyı açabilirsin.");
          } else if (obj.type === "shard" && obj.color && obj.color !== (heroIsGunes() ? "gunes" : "bulut")) {
            if (!g.gemWarnAt || g.worldMs - g.gemWarnAt > 1500) {
              g.gemWarnAt = g.worldMs || 1;
              showMazeFloatText(obj.color === "gunes" ? "🔴 Bunu " + NM("gunes") + " toplar" : "🔵 Bunu " + NM("bulut") + " toplar", x, y, obj.color === "gunes" ? "burn" : "water");
              announceMaze("Bu elmas diğer karakterin. Kırmızıları ateş, mavileri su toplar.");
            }
          } else if (obj.type === "shard") {
            g.shards += 1;
            g.gemBag = (g.gemBag || 0) + 1;
            g.timeLimit += 3;
            delete g.objects[k];
            spawnMazeBurst(x, y, "shard", 12);
            showMazeFloatText("💎 +1 · +3 sn", x, y, "gold");
            sound(990, .09, "sine");
            window.setTimeout(function () { sound(1320, .12, "sine"); }, 70);
            announceMaze("Elmas buldun. 3 saniye kazandın.");
          } else if (obj.type === "water") {
            g.moves += 1;
            g.wet = tuning.wetSteps;
            spawnMazeBurst(x, y, "splash", 12);
            showMazeFloatText("💧 Islandın", x, y, "water");
            sound(420, .08, "sine");
            window.setTimeout(function () { sound(300, .1, "sine"); }, 60);
            announceMaze("Islandın. " + tuning.wetSteps + " adım boyunca ateşten korunursun.");
          } else if (obj.type === "portal" && !g.justTeleported) {
            spawnMazeBurst(x, y, "shard", 8);
            g.player = { x: obj.pair.x, y: obj.pair.y };
            g.prevCell = { x: obj.pair.x, y: obj.pair.y };
            g.justTeleported = true;
            revealMazeCells();
            if (g.board) {
              g.board.actor.classList.add("no-anim");
              window.requestAnimationFrame(function () { window.requestAnimationFrame(function () { if (g.board) g.board.actor.classList.remove("no-anim"); }); });
            }
            spawnMazeBurst(obj.pair.x, obj.pair.y, "shard", 10);
            showMazeFloatText("Işınlandın!", obj.pair.x, obj.pair.y, "portal");
            sound(523, .08, "sine");
            window.setTimeout(function () { sound(784, .08, "sine"); }, 70);
            window.setTimeout(function () { sound(1046, .1, "sine"); }, 140);
            announceMaze("Portal seni başka bir yere ışınladı.");
            return "stop";
          } else if (obj.type === "plate" && obj.box) {
            // Kutulu plaka: kapılar zaten kalıcı açık, sayacı sıfırlama
            Object.keys(g.objects).forEach(function (gk3) { var go3 = g.objects[gk3]; if (go3.type === "tgate") { go3.open = true; go3.openUntil = 1e12; } });
          } else if (obj.type === "plate") {
            var openFor = tuning.plateTime * 1000;
            var gates = 0;
            Object.keys(g.objects).forEach(function (gk2) {
              var go = g.objects[gk2];
              if (go.type !== "tgate") return;
              go.openUntil = g.worldMs + openFor;
              go.open = true;
              go.renderedOpen = false;
              var gp = gk2.split(",").map(Number);
              var gcell = g.board && g.board.cells[gp[1] * g.size + gp[0]];
              if (gcell) gcell.dataset.content = "";
              updateMazeCell(gp[0], gp[1]);
              gates += 1;
            });
            showMazeFloatText("⏳ Kapılar " + tuning.plateTime + " sn açık!", x, y, "portal");
            sound(620, .09, "triangle");
            window.setTimeout(function () { sound(830, .12, "triangle"); }, 80);
            announceMaze("Plakaya bastın. Kristal kapılar " + tuning.plateTime + " saniye açık.");
          } else if (obj.type === "crystal") {
            delete g.objects[k];
            g.boostSteps = tuning.boostSteps;
            g.vision = g.baseVision + 2;
            revealMazeCells();
            spawnMazeBurst(x, y, "key", 14);
            showMazeFloatText("✨ Işık!", x, y, "gold");
            sound(1046, .12, "sine");
            window.setTimeout(function () { sound(1568, .16, "sine"); }, 90);
            announceMaze("Işık kristali aldın. Fenerin büyüdü, gölgeler dondu.");
          } else if (obj.type === "ice") {
            result = "slide";
          } else if (obj.type === "guitar" || obj.type === "dye") {
            delete g.objects[k];
            g.collected = g.collected || {};
            g.collected[obj.type] = (g.collected[obj.type] || 0) + 1;
            spawnMazeBurst(x, y, obj.type === "guitar" ? "ember" : "splash", 16);
            showMazeFloatText(obj.type === "guitar" ? "🎸 Elektro gitar!" : "🎵 Nota spreyi!", x, y, obj.type === "guitar" ? "burn" : "water");
            if (typeof onMazeCollect === "function") onMazeCollect(obj.type);
          } else if (obj.type === "cat") {
            delete g.objects[k];
            g.cat = { hero: g.ctx, name: obj.name || "findik" };
            spawnMazeBurst(x, y, "key", 10);
            showMazeFloatText("🤚✨ " + CAT_NAMES[g.cat.name] + " seni takip ediyor!", x, y, "gold");
            announceMaze(CAT_NAMES[g.cat.name] + " seni buldu ve peşinden geliyor.");
            if (typeof onMazeCollect === "function") onMazeCollect("cat");
          } else if (obj.type === "mirror") {
            obj.m = obj.m === "/" ? "\\" : "/";
            sound(880, .05, "sine"); window.setTimeout(function () { sound(1175, .07, "sine"); }, 50);
            showMazeFloatText("🪞 Ayna döndü", x, y, "info");
            if (typeof onMazeCollect === "function") onMazeCollect("mirror");
            mazeTraceBeam(g, true);
          } else if (obj.type === "crumble") {
            if (!obj.ent) {
              obj.ent = { x: g.prevCell.x, y: g.prevCell.y };
              if (!g.crumbleWarnAt || g.worldMs - g.crumbleWarnAt > 2500) {
                g.crumbleWarnAt = g.worldMs || 1;
                showMazeFloatText("⚠️ Çatlak zemin: ilerlersen arkanda çöker", x, y, "burn");
                announceMaze("Çatlak zemin. İleri gidersen arkanda çöker; geri dönersen sağlam kalır.");
              }
              if (typeof onMazeCollect === "function") onMazeCollect("crumble");
            }
          } else if (obj.type === "ckey") {
            delete g.objects[k];
            g.chestKeys = (g.chestKeys || 0) + 1;
            spawnMazeBurst(x, y, "key", 14);
            showMazeFloatText("🗝️ Gümüş sandık anahtarı!", x, y, "gold");
            announceMaze("Gümüş anahtar buldun. Kilitli anahtar sandığını açar.");
            if (typeof onMazeCollect === "function") onMazeCollect("gkey");
          } else if (obj.type === "kchest") {
            if ((g.chestKeys || 0) > 0) {
              g.chestKeys -= 1;
              delete g.objects[k];
              var ringK = curRing();
              ringK[obj.c] = (ringK[obj.c] || 0) + 1;
              g.keys += 1;
              spawnMazeBurst(x, y, "key", 20);
              showMazeFloatText("📦➜" + (KEY_COLOR_EMOJI[obj.c] || "🗝") + " Sandıktan anahtar çıktı!", x, y, "gold");
              announceMaze("Sandığı açtın, içinden kapının anahtarı çıktı.");
              if (typeof onMazeCollect === "function") onMazeCollect("chest");
            } else if (!g.kchestWarnAt || g.worldMs - g.kchestWarnAt > 1500) {
              g.kchestWarnAt = g.worldMs || 1;
              showMazeFloatText("🔒 Anahtar bu sandıkta · 🗝️ gümüş anahtar bul", x, y, "burn");
              announceMaze("Kapının anahtarı bu sandıkta. Sandığı açmak için gümüş anahtar bul.");
              if (typeof onMazeCollect === "function") onMazeCollect("chestlocked");
            }
          } else if (obj.type === "gkey") {
            delete g.objects[k];
            g.goldKeys = (g.goldKeys || 0) + 1;
            spawnMazeBurst(x, y, "key", 14);
            showMazeFloatText("🔑 Altın anahtar!", x, y, "gold");
            announceMaze("Altın anahtar buldun. Bir sandığı açabilir.");
            if (typeof onMazeCollect === "function") onMazeCollect("gkey");
          } else if (obj.type === "lever") {
            if (!obj.on) {
              obj.on = true;
              Object.keys(g.objects).forEach(function (lk2) { var lo2 = g.objects[lk2]; if (lo2.type === "ldoor" && lo2.c === obj.c) lo2.open = true; });
              spawnMazeBurst(x, y, "key", 12);
              showMazeFloatText("🔛 Şalter! " + (obj.c === "purple" ? "🟪" : "🟩") + " kapılar açıldı", x, y, "gold");
              sound(330, .1, "square"); window.setTimeout(function () { sound(660, .14, "triangle"); }, 90);
              announceMaze("Şalteri çektin. Aynı renkteki kapılar kalıcı olarak açıldı.");
              if (typeof onMazeCollect === "function") onMazeCollect("lever");
            }
          } else if (obj.type === "poison") {
            mazeHurt("☠️ Zehirli bataklık!", false);
            showMazeFloatText("☠️ Zehir!", x, y, "burn");
          } else if (obj.type === "belt") {
            var bd = { r: [1, 0], l: [-1, 0], d: [0, 1], u: [0, -1] }[obj.d] || [0, 0];
            if (g.moveDir && g.moveDir[0] === bd[0] && g.moveDir[1] === bd[1]) result = "belt";
          } else if (obj.type === "cage") {
            var cname = obj.name || "findik";
            if ((g.goldKeys || 0) > 0) {
              g.goldKeys -= 1;
              delete g.objects[k];
              g.cat = { hero: g.ctx, name: cname };
              spawnMazeBurst(x, y, "key", 16);
              showMazeFloatText("🔓 " + CAT_NAMES[cname] + " kurtuldu! 🤚✨", x, y, "gold");
              announceMaze(CAT_NAMES[cname] + " kafesten kurtuldu ve peşinden geliyor.");
              if (typeof onMazeCollect === "function") onMazeCollect("cat");
            } else if (!g.cageWarnAt || g.worldMs - g.cageWarnAt > 1500) {
              g.cageWarnAt = g.worldMs || 1;
              showMazeFloatText("🔒 " + CAT_NAMES[cname] + " kafeste! 🔑 bul", x, y, "burn");
              announceMaze(CAT_NAMES[cname] + " kafeste. Altın anahtarla kurtarabilirsin.");
              if (typeof onMazeCollect === "function") onMazeCollect("chestlocked");
            }
          } else if (obj.type === "chest") {
            if ((g.goldKeys || 0) > 0) {
              g.goldKeys -= 1;
              delete g.objects[k];
              openMazeChest(x, y);
            } else if (!g.chestWarnAt || g.worldMs - g.chestWarnAt > 1500) {
              g.chestWarnAt = g.worldMs || 1;
              showMazeFloatText("🔒 Altın anahtar lazım", x, y, "burn");
              announceMaze("Sandık kilitli. Labirentte bir altın anahtar ara.");
              if (typeof onMazeCollect === "function") onMazeCollect("chestlocked");
            }
          } else if (obj.type === "boots") {
            delete g.objects[k];
            g.moveLimit += 10;
            spawnMazeBurst(x, y, "shard", 12);
            showMazeFloatText("👟 +10 hamle", x, y, "gold");
            announceMaze("Hız ayakkabısı: 10 hamle kazandın.");
            if (typeof onMazeCollect === "function") onMazeCollect("boots");
          } else if (obj.type === "dog") {
            delete g.objects[k];
            g.dog = { hero: g.ctx, bonesFound: 0, idleMs: 0, lastCell: null, nextDigAt: 0, digUntil: 0 };
            spawnMazeBurst(x, y, "key", 12);
            showMazeFloatText("🤚✨ " + DOG_NAME + " seni takip ediyor!", x, y, "gold");
            announceMaze(DOG_NAME + " kuyruğunu sallayarak peşine takıldı.");
            if (typeof onMazeCollect === "function") onMazeCollect("dog");
          } else if (obj.type === "bucket" && !heroIsGunes()) {
            delete g.objects[k];
            g.buckets = (g.buckets || 0) + 1;
            spawnMazeBurst(x, y, "splash", 12);
            showMazeFloatText("🪣 Su kovası!", x, y, "water");
            sound(440, .08, "sine");
            announceMaze("Su kovası aldın. Bir alevi söndürebilirsin.");
          } else if (obj.type === "hplate") {
            sound(700, .06, "sine");
          } else if (obj.type === "vent" && !heroIsGunes()) {
            var vent = mazeVentAt(x, y);
            if (vent && vent.state === "on") {
              if (g.wet > 0) mazeShield(x, y);
              else { mazeHurt("Fıskiyenin alevine bastın!", true); return "hurt"; }
            }
          }
        }
        var wisp = mazeWispAt(x, y);
        if (wisp && wisp.bug) { mazeBugBite(wisp, x, y); wisp = null; }
        if (wisp && !heroIsGunes()) {
          if (g.wet > 0) mazeQuenchWisp(wisp);
          else { mazeHurt("Ateş ruhuna çarptın!", true); return "hurt"; }
        }
        var shadowHere = mazeShadowAt(x, y);
        if (shadowHere && g.boostSteps <= 0) { mazeShadowCatch(shadowHere); return "hurt"; }
        return result;
      }

      function startMazeLevel(level) {
        var mode = mazeDifficultyMode;
        var definition = getMazeModeLevel(level, mode);
        var campaign = getMazeCampaign(mode);
        var tuning = getMazeTuning(mode);
        if (timerId) window.clearTimeout(timerId);
        timerId = null;
        game = null;
        stopCatchActivity();
        catchGame = null;
        stopQuizActivity();
        quizGame = null;
        stopReflexActivity();
        reflexGame = null;
        stopScrambleActivity();
        scrambleGame = null;
        stopMazeActivity();
        mazeSelectedLevel = definition.level;
        campaign.selected = definition.level;
        campaign.plays += 1;
        saveMazeProgress();
        var start = { x: 1, y: 1 };
        var grid = null;
        var goal = null;
        for (var mazeAttempt = 0; mazeAttempt < 80 && !goal; mazeAttempt += 1) {
          grid = generateMaze(definition.size);
          goal = chooseMazeGoal(grid, start, definition.minGoalDistance, definition.maxGoalDistance, campaign.recentGoals, definition.level, true);
        }
        if (!goal) {
          var avoidImmediateRepeats = campaign.recentGoals.slice(-2);
          for (var alternateAttempt = 0; alternateAttempt < 80 && !goal; alternateAttempt += 1) {
            grid = generateMaze(definition.size);
            goal = chooseMazeGoal(grid, start, definition.minGoalDistance, definition.maxGoalDistance, avoidImmediateRepeats, definition.level, true);
          }
        }
        if (!goal) {
          grid = generateMaze(definition.size);
          goal = chooseMazeGoal(grid, start, definition.minGoalDistance, definition.maxGoalDistance, campaign.recentGoals, definition.level, false);
        }
        var goalKey = getMazeGoalKey(goal, definition.size, definition.level);
        campaign.recentGoals = campaign.recentGoals.filter(function (key) { return key !== goalKey; });
        campaign.recentGoals.push(goalKey);
        campaign.recentGoals = campaign.recentGoals.slice(-16);
        saveMazeProgress();
        var plan = planMazeStage(grid, start, goal, definition.level, mode);
        var initialDistance = getMazeDistance(grid, start, goal);
        var hazardCount = plan.vents.length + plan.wisps.length;
        var timeLimit = Math.round(Math.max(40, (22 + plan.required * .85 + hazardCount * 3) * tuning.timeFactor) / 5) * 5;
        timeLimit = Math.min(240, timeLimit);
        mazeGame = {
          level: definition.level,
          size: definition.size,
          mode: mode,
          grid: grid,
          start: start,
          goal: goal,
          quality: plan.quality || null,
          player: { x: start.x, y: start.y },
          prevCell: { x: start.x, y: start.y },
          facing: "down",
          moves: 0,
          wallHits: 0,
          burns: 0,
          seconds: 0,
          initialDistance: initialDistance,
          requiredMoves: plan.required,
          moveLimit: Math.max(1, Math.ceil(plan.required * tuning.moveFactor) + definition.wallPenalty * 3),
          wallPenalty: definition.wallPenalty,
          vision: definition.vision,
          timeLimit: timeLimit,
          heartCollected: false,
          paused: false,
          transitioning: false,
          seed: Math.floor(Math.random() * 1e6),
          visited: {},
          board: null,
          objects: plan.objects,
          vents: plan.vents,
          wisps: plan.wisps,
          keys: 0,
          shards: 0,
          totalShards: plan.shards,
          wet: 0,
          worldMs: 0,
          wispClock: 0,
          hurtUntil: 0,
          justTeleported: false,
          explored: Array.from({ length: definition.size }, function () { return Array(definition.size).fill(false); }),
          complete: false
        };
        revealMazeCells();
        document.getElementById("mazeResult").hidden = true;
        document.getElementById("mazeResult").classList.remove("is-fail", "is-victory");
        document.getElementById("mazeNextLevelButton").hidden = true;
        document.getElementById("mazeControlStatus").textContent = getMazeStage(definition.level).name + ". " + formatTime(timeLimit) + " süre, " + mazeGame.moveLimit + " hamle hakkı.";
        levelView.hidden = true;
        gameView.hidden = true;
        catchLevelView.hidden = true;
        catchGameView.hidden = true;
        quizLevelView.hidden = true;
        quizGameView.hidden = true;
        reflexLevelView.hidden = true;
        reflexGameView.hidden = true;
        scrambleLevelView.hidden = true;
        scrambleGameView.hidden = true;
        mazeLevelView.hidden = true;
        mazeGameView.hidden = false;
        setGameTab("maze");
        syncSoundButtons();
        startAmbientTheme("maze", definition.level);
        mazeGrid.classList.remove("is-clearing", "is-stepping", "has-collected-heart", "is-wall-hit", "is-burned");
        renderMazeGrid();
        updateMazeHud();
        showMazeStageBanner();
        mazeGrid.focus({ preventScroll: true });
        scheduleMazeTick(1000);
        startMazeWorld();
        announceMaze(MAZE_MODES[mode].label + " modu. Bölüm " + definition.level + ": " + getMazeStage(definition.level).name + ". " + getMazeStage(definition.level).intro + " Süre " + timeLimit + " saniye.");
        window.scrollTo(0, 0);
      }

      // ===== İpucu: sıradaki hedefe giden birkaç adımı gösterir =====
      function computeMazeHintPath() {
        var g = mazeGame;
        if (!g) return [];
        function bfs(isTarget, allowFire) {
          var startKey = mazeKey(g.player.x, g.player.y);
          var prev = {};
          prev[startKey] = null;
          var queue = [{ x: g.player.x, y: g.player.y }];
          for (var i = 0; i < queue.length; i += 1) {
            var c = queue[i];
            if (i > 0 && isTarget(c.x, c.y)) {
              var path = [];
              var cur = c;
              while (cur && mazeKey(cur.x, cur.y) !== startKey) { path.unshift(cur); cur = prev[mazeKey(cur.x, cur.y)]; }
              return path;
            }
            var co2 = i > 0 && g.objects[mazeKey(c.x, c.y)];
            if (co2 && co2.type === "portal" && co2.pair) {
              var pk3 = mazeKey(co2.pair.x, co2.pair.y);
              if (!(pk3 in prev)) { prev[pk3] = c; queue.push({ x: co2.pair.x, y: co2.pair.y }); }
              continue;
            }
            for (var d = 0; d < 4; d += 1) {
              var nx = c.x + MAZE_DIRS[d].x, ny = c.y + MAZE_DIRS[d].y, k = mazeKey(nx, ny);
              if (!g.grid[ny] || g.grid[ny][nx] !== 0 || k in prev) continue;
              var o = g.objects[k];
              if (o && o.type === "gate" && !o.open && !hasKeyFor(o)) continue;
              if (o && o.type === "ldoor" && !o.open) continue;
              if (o && o.type === "poison") continue;
              if (o && o.type === "hole") continue;
              if (o && o.type === "lgate" && !o.open) continue;
              if (o && o.type === "fire" && !allowFire) continue;
              if (o && o.type === "tgate" && !o.open) continue;
              if (o && o.type === "hgate" && !o.open) continue;
              if (o && o.type === "iceblock" && !heroIsGunes()) continue;
              if (o && o.type === "water" && heroIsGunes()) continue;
              prev[k] = c;
              queue.push({ x: nx, y: ny });
            }
          }
          return null;
        }
        function typeAt(t) { return function (x, y) { var o = g.objects[mazeKey(x, y)]; return Boolean(o && o.type === t); }; }
        var path = bfs(function (x, y) { return x === g.goal.x && y === g.goal.y; }, g.wet > 0 || heroIsGunes() || (g.buckets || 0) > 0);
        if (!path && !heroIsGunes()) path = bfs(typeAt("bucket"), false);
        if (!path) path = bfs(function (x, y) { var o = g.objects[mazeKey(x, y)]; return Boolean(o && o.type === "lever" && !o.on); }, g.wet > 0);
        if (!path) path = bfs(typeAt("key"), g.wet > 0);
        if (!path && (g.chestKeys || 0) > 0) path = bfs(typeAt("kchest"), g.wet > 0);
        if (!path) path = bfs(typeAt("ckey"), g.wet > 0);
        if (!path) path = bfs(function (x, y) { var o = g.objects[mazeKey(x, y)]; return Boolean(o && o.type === "mirror" && o.m !== o.want); }, g.wet > 0);
        if (!path) path = bfs(typeAt("plate"), g.wet > 0);
        if (!path && g.duo) path = bfs(typeAt("hplate"), g.wet > 0 || heroIsGunes());
        if (!path) {
          // Islaklık yetecek kadar ateşe yakın olan suyu seç
          var tuning = getMazeTuning(g.mode);
          path = bfs(function (x, y) {
            var o = g.objects[mazeKey(x, y)];
            if (!o || o.type !== "water") return false;
            var fires = Object.keys(g.objects).filter(function (k) { return g.objects[k].type === "fire"; });
            return fires.some(function (k) { var p = k.split(",").map(Number); return getMazeDistance(g.grid, { x: x, y: y }, { x: p[0], y: p[1] }) <= tuning.wetSteps; });
          }, false);
        }
        if (!path) path = bfs(typeAt("water"), false);
        return path || [];
      }

      function useMazeHint() {
        var g = mazeGame;
        if (g && g.adv && !g.online && typeof advHintUse === "function") return advHintUse();
        if (!g || g.complete || g.paused || g.transitioning || g.hintsLeft <= 0 || !g.board) return false;
        var path = computeMazeHintPath().slice(0, 7);
        if (!path.length) return false;
        g.hintsLeft -= 1;
        g.hintsUsed = (g.hintsUsed || 0) + 1;
        g.seconds = Math.min(g.timeLimit, g.seconds + 5);
        path.forEach(function (cell, i) {
          var point = getMazeCellCenter(cell.x, cell.y);
          var dot = document.createElement("span");
          dot.className = "maze-hint-dot";
          dot.style.setProperty("--px", point.x);
          dot.style.setProperty("--py", point.y);
          dot.style.setProperty("--hd", (i * .12).toFixed(2) + "s");
          spawnMazeNode(dot, 4600);
        });
        showMazeFloatText("💡 −5 sn", g.player.x, g.player.y, "gold");
        sound(740, .1, "sine");
        window.setTimeout(function () { sound(988, .12, "sine"); }, 90);
        announceMaze("İpucu gösterildi. Süreden 5 saniye düşüldü. " + g.hintsLeft + " ipucu hakkın kaldı.");
        updateMazeHud();
        if (typeof syncHintButton === "function") syncHintButton();
        mazeCheckFailure();
        return true;
      }

      function moveMazePlayer(dx, dy) {
        var g = mazeGame;
        if (!g || g.complete || g.paused || g.transitioning || mazeGameView.hidden) return;
        dismissMazeBanner();
        if (!g.started) { g.started = true; if (g.readyChip && g.readyChip.parentNode) g.readyChip.parentNode.removeChild(g.readyChip); g.readyChip = null; }
        g.facing = dy < 0 ? "up" : (dy > 0 ? "down" : (dx < 0 ? "left" : "right"));
        g.moveDir = [dx, dy];
        if (g.dashArmed && !g.dashing && (g.dashArmedBy == null || g.dashArmedBy === g.ctx || !g.duo)) { g.dashArmed = false; mazeDash(dx, dy); return; }
        var x = g.player.x + dx;
        var y = g.player.y + dy;
        if (!g.grid[y] || g.grid[y][x] !== 0) {
          g.wallHits += 1;
          g.moves = Math.min(g.moveLimit, g.moves + g.wallPenalty);
          document.getElementById("mazeControlStatus").textContent = "Duvar çarpması. " + Math.max(0, g.moveLimit - g.moves) + " hamle kaldı.";
          renderMazeGrid();
          bumpMazeActor(dx, dy);
          showMazeFloatText("−" + g.wallPenalty, g.player.x, g.player.y);
          reactCharacter("maze", "miss");
          mazeGrid.classList.remove("is-wall-hit");
          void mazeGrid.offsetWidth;
          mazeGrid.classList.add("is-wall-hit");
          window.setTimeout(function () { mazeGrid.classList.remove("is-wall-hit"); }, 220);
          updateMazeHud();
          announceMaze("Duvara çarptın. " + g.wallPenalty + " hamle cezası uygulandı.");
          sound(150, .08, "triangle");
          if (g.moves >= g.moveLimit) finishMazeLevel(false, "moves");
          return;
        }
        var obj = mazeObjAt(x, y);
        var isGunes = heroIsGunes();
        if (obj && obj.type === "hole") {
          renderMazeGrid();
          bumpMazeActor(dx, dy);
          showMazeFloatText("🕳️ Zemin çöktü — geri dönüş yok", x, y, "burn");
          sound(140, .1, "triangle");
          announceMaze("Çöken zeminden geçilemez.");
          return;
        }
        // Lav: Bulut karşıya atlar (iniş hücresi açık olmalı); Güneş ateşe dayanıklı, yürür
        if (obj && obj.type === "lava" && !isGunes && !g.lavaJumping) {
          var lx = x + dx, ly = y + dy, lo = mazeObjAt(lx, ly);
          if (!mazeCanEnter(lx, ly) || (lo && lo.type === "lava")) {
            renderMazeGrid();
            bumpMazeActor(dx, dy);
            showMazeFloatText("🔥 Lav! Karşı taraf kapalı", x, y, "burn");
            sound(160, .1, "sawtooth");
            announceMaze("Lavın karşısına atlayamazsın, iniş yeri kapalı.");
            return;
          }
          g.moves += 1;
          g.player = { x: x, y: y };
          g.lavaJumping = true;
          showMazeFloatText("🦘 Hop!", x, y, "gold");
          spawnMazeBurst(x, y, "ember", 10);
          sound(520, .08, "triangle"); window.setTimeout(function () { sound(780, .1, "triangle"); }, 70);
          if (g.board && g.board.actor) { g.board.actor.classList.remove("is-jumping"); void g.board.actor.offsetWidth; g.board.actor.classList.add("is-jumping"); var ja = g.board.actor; window.setTimeout(function () { ja.classList.remove("is-jumping"); }, 420); }
          var fromX = x - dx, fromY = y - dy;
          try { moveMazePlayer(dx, dy); } finally { if (mazeGame) mazeGame.lavaJumping = false; }
          // Geri itildiyse lavın üstünde kalmasın: atladığı yere döner
          if (mazeGame === g && g.player.x === x && g.player.y === y) { g.player = { x: fromX, y: fromY }; g.prevCell = { x: fromX, y: fromY }; renderMazeGrid(); }
          return;
        }
        if (obj && obj.type === "iceblock") {
          if (isGunes) {
            delete g.objects[mazeKey(x, y)];
            obj = null;
            spawnMazeBurst(x, y, "steam", 16);
            showMazeFloatText("Eridi! 🔥", x, y, "water");
            sound(300, .2, "sine");
            announceMaze("Güneş buz bloğunu eritti.");
          } else {
            renderMazeGrid();
            bumpMazeActor(dx, dy);
            showMazeFloatText("Buz! Güneş eritebilir", x, y, "info");
            sound(200, .07, "square");
            announceMaze("Buz bloğu. Yalnızca Güneş eritebilir.");
            return;
          }
        }
        if (obj && obj.type === "hgate" && !obj.open) {
          renderMazeGrid();
          bumpMazeActor(dx, dy);
          showMazeFloatText("Biri pembe plakada beklemeli", x, y, "portal");
          sound(200, .07, "square");
          announceMaze("Pembe kapı kapalı. Diğer karakter pembe plakaya basınca açılır.");
          return;
        }
        if (obj && obj.type === "water" && isGunes) {
          renderMazeGrid();
          bumpMazeActor(dx, dy);
          showMazeFloatText("Güneş suya giremez!", x, y, "water");
          sound(200, .07, "square");
          announceMaze("Güneş suya giremez.");
          return;
        }
        if (obj && obj.type === "lgate" && !obj.open) {
          renderMazeGrid();
          bumpMazeActor(dx, dy);
          showMazeFloatText("✨ Işık kapısı! Işığı aynalarla dedektöre ulaştır", x, y, "info");
          sound(240, .07, "triangle");
          announceMaze("Işık kapısı kapalı. Aynalara basıp döndür, ışık dedektöre ulaşınca açılır.");
          return;
        }
        if (obj && obj.type === "ldoor" && !obj.open) {
          renderMazeGrid();
          bumpMazeActor(dx, dy);
          showMazeFloatText((obj.c === "purple" ? "🟪" : "🟩") + " Kapalı! Şalteri bul", x, y, "info");
          sound(200, .07, "square");
          announceMaze("Renkli kapı kapalı. Aynı renkteki şalteri bul.");
          return;
        }
        if (obj && obj.type === "belt") {
          var bd2 = { r: [1, 0], l: [-1, 0], d: [0, 1], u: [0, -1] }[obj.d] || [0, 0];
          if (bd2[0] === -dx && bd2[1] === -dy) { g.moves += 1; showMazeFloatText("↺ Akıntıya karşı +1", x, y, "info"); }
        }
        if (obj && obj.type === "gate" && !obj.open) {
          if (hasKeyFor(obj)) {
            var need = keyNeed(obj);
            var ringU = curRing();
            if (ringU[need] > 0) ringU[need] -= 1;
            g.keys -= 1;
            obj.open = true;
            spawnMazeBurst(x, y, "key", 10);
            showMazeFloatText(mazeLabel("gateOpen", "Kilit açıldı!"), x, y, "gold");
            sound(520, .1, "square");
            window.setTimeout(function () { sound(780, .12, "triangle"); }, 90);
            announceMaze("Kapıyı anahtarla açtın.");
          } else {
            renderMazeGrid();
            bumpMazeActor(dx, dy);
            showMazeFloatText(obj.c && obj.c !== "any" && obj.c !== "heart" ? "Kilitli! " + (KEY_COLOR_EMOJI[obj.c] || "") + " anahtar bul" : (obj.heart ? "Kilitli! 💗 kalp anahtarı bul" : mazeLabel("gateLocked", "Kilitli! 🗝 bul")), x, y, "info");
            sound(200, .07, "square");
            document.getElementById("mazeControlStatus").textContent = "Kapı kilitli. Önce anahtarı bul.";
            announceMaze("Kapı kilitli. Önce anahtarı bul.");
            updateMazeHud();
            return;
          }
        }
        if (obj && obj.type === "tgate" && !obj.open) {
          renderMazeGrid();
          bumpMazeActor(dx, dy);
          showMazeFloatText("Kapalı! Plakaya bas", x, y, "portal");
          sound(200, .07, "square");
          announceMaze("Kristal kapı kapalı. Mor plakaya basınca kısa süre açılır.");
          return;
        }
        if (obj && obj.type === "fire" && !isGunes) {
          var useBucket = g.wet <= 0 && (g.buckets || 0) > 0;
          if (useBucket) g.buckets -= 1;
          if (g.wet > 0 || useBucket) {
            obj.type = "ash";
            g.wet = 0;
            spawnMazeBurst(x, y, "steam", 16);
            showMazeFloatText("Söndü!", x, y, "water");
            sound(260, .2, "sine");
            announceMaze("Islak olduğun için alevi söndürdün.");
          } else {
            renderMazeGrid();
            bumpMazeActor(dx, dy);
            mazeHurt("Ateşe dokundun! Önce suya bas.", false);
            return;
          }
        }
        var vent = mazeVentAt(x, y);
        if (vent && vent.state === "on" && !isGunes) {
          if (g.wet > 0) mazeShield(x, y);
          else {
            renderMazeGrid();
            bumpMazeActor(dx, dy);
            mazeHurt("Fıskiye yanıyor! Sönmesini bekle.", false);
            return;
          }
        }
        var wispAhead = mazeWispAt(x, y);
        if (wispAhead && wispAhead.bug) { mazeBugBite(wispAhead, x, y); wispAhead = null; }
        if (wispAhead && !isGunes) {
          if (g.wet > 0) mazeQuenchWisp(wispAhead);
          else {
            renderMazeGrid();
            bumpMazeActor(dx, dy);
            mazeHurt("Ateş ruhu yolu kesti!", false);
            return;
          }
        }
        var shadowAhead = mazeShadowAt(x, y);
        if (shadowAhead && g.boostSteps <= 0) {
          renderMazeGrid();
          bumpMazeActor(dx, dy);
          mazeShadowCatch(shadowAhead);
          return;
        }
        g.moves += 1;
        g.justTeleported = false;
        if (g.boostSteps > 0) { g.boostSteps -= 1; if (g.boostSteps === 0) { g.vision = g.baseVision; showMazeFloatText("Işık söndü", g.player.x, g.player.y, "info"); } }
        var guard = 0;
        var outcome = "stop";
        while (true) {
          crumbleLeave(g, x, y);
          g.prevCell = { x: g.player.x, y: g.player.y };
          g.player = { x: x, y: y };
          g.visited[mazeKey(x, y)] = true;
          if (g.wet > 0) g.wet -= 1;
          revealMazeCells();
          outcome = applyMazeCellEffects(x, y);
          if ((outcome !== "slide" && outcome !== "belt") || !mazeGame || g.complete) break;
          var nx = x + dx, ny = y + dy;
          if (!mazeCanEnter(nx, ny) || guard > 40) break;
          var nextSlideObj = mazeObjAt(nx, ny);
          if (nextSlideObj && (nextSlideObj.type === "poison" || (nextSlideObj.type === "lava" && !isGunes))) break;
          var nextVent = mazeVentAt(nx, ny);
          var nextWisp = mazeWispAt(nx, ny);
          if (nextWisp && nextWisp.bug) { mazeBugBite(nextWisp, nx, ny); nextWisp = null; }
          if (!isGunes && ((nextVent && nextVent.state === "on") || nextWisp)) {
            if (g.wet > 0) {
              if (nextWisp) mazeQuenchWisp(nextWisp);
              else mazeShield(nx, ny);
            } else {
              mazeHurt(nextWisp ? "Kayarken ateş ruhuna çarptın!" : "Kayarken alevlere daldın!", false);
              break;
            }
          }
          guard += 1;
          x = nx;
          y = ny;
          if (guard === 1) sound(700, .05, "sine");
        }
        if (!mazeGame || g.complete) return;
        if (g.duo && g.heroes && g.heroes[1 - g.ctx]) {
          var op = heroPos(1 - g.ctx), oh = g.heroes[1 - g.ctx];
          if (op.x === g.player.x && op.y === g.player.y && oh.ring && Object.keys(oh.ring).some(function (c) { return oh.ring[c] > 0; })) {
            var mine = curRing();
            Object.keys(oh.ring).forEach(function (c) { mine[c] = (mine[c] || 0) + (oh.ring[c] || 0); oh.ring[c] = 0; });
            showMazeFloatText("🔑 Anahtar pas!", g.player.x, g.player.y, "gold");
            sound(988, .08, "triangle"); window.setTimeout(function () { sound(1318, .1, "triangle"); }, 70);
          }
        }
        var reachedHeart = !g.race && g.player.x === g.goal.x && g.player.y === g.goal.y;
        if (reachedHeart && g.duo) {
          var allHome = g.heroes.every(function (h, i) { var hp = heroPos(i); return hp.x === g.goal.x && hp.y === g.goal.y; });
          if (!allHome) {
            reachedHeart = false;
            showMazeFloatText("⭐ Diğerini bekle", g.player.x, g.player.y, "gold");
            announceMaze("Yıldıza ulaştın. Diğer karakter de gelince bölüm biter.");
            if (typeof onHeroWaiting === "function") onHeroWaiting();
          }
        }
        if (reachedHeart) {
          g.heartCollected = true;
          g.transitioning = true;
          if (g.duo) { g.heroes[0].facing = "right"; g.heroes[1].facing = "left"; g.facing = g.ctx === 0 ? "right" : "left"; }
          else g.facing = "right";
          pauseMazeGame();
        }
        document.getElementById("mazeControlStatus").textContent = reachedHeart
          ? (g.goalPartner ? "Buluştunuz! 🙌" : "İkiniz de yıldızda buluştunuz! ⭐")
          : Math.max(0, g.moveLimit - g.moves) + " hamle kaldı.";
        renderMazeGrid();
        mazeGrid.classList.remove("is-stepping", "has-collected-heart");
        void mazeGrid.offsetWidth;
        mazeGrid.classList.add(reachedHeart ? "has-collected-heart" : "is-stepping");
        if (reachedHeart) mazeGrid.classList.add("is-hugging-scene");
        window.setTimeout(function () { mazeGrid.classList.remove("is-stepping"); }, reachedHeart ? 900 : 270);
        updateMazeHud();
        if (outcome !== "hurt") playFootstepSound("maze");
        if (reachedHeart) sound(660, .12, "triangle");
        if (reachedHeart) {
          celebrateMazeHeart(g.goal.x, g.goal.y, g.level);
          if (typeof onMazeHug === "function") onMazeHug();
          window.setTimeout(function () { if (mazeGame && mazeGame.heartCollected) sound(880, .14, "sine"); }, 140);
          mazeGateTimeoutId = window.setTimeout(function () {
            mazeGateTimeoutId = null;
            finishMazeLevel(true, "goal");
          }, 2300);
        } else mazeCheckFailure();
      }

