      // ---------- L18.2b Bölüm sayfaları (çizgi roman) — prototip ----------
      // HIKAYE_PLANI Bölüm 10: her bölüm bir sayfa, 3 panel. Anlatım Storyteller (sayfa sayfa) + Gorogoa (yazısız,
      // panelden panele geçiş, ayrıntıya yakınlaşıp yeni sahneye girme); ilerleyiş PocketGamer.biz ilkeleri:
      // bölümden önce 2 panel (kısa, atlanır), 3. panel bölüm bitince ödül, anı albümü, cezasız tekrar.
      // Sahne yönetmeninin (sa_sahne.js) iz, yumuşatma ve poz araçlarını kullanır. Oyunun normal akışına bağlı değil:
      // ?prototip=sayfa1 | sayfa2 | kitap ile açılır.
      var SAYFA = { on: false, raf: 0, t0: 0, last: 0, no: 1, faz: "on", a: {}, fx: [], olay: {}, bitti: false, gor: {}, harita: null, kitapOn: false, kitapDunya: 1, oyunCb: null, hiz: 1, tt: 0, basladi: {}, konusma: null, bekle: false, bekleS: 0, zorla: {}, tik: {}, motif: {}, muzik: null, durak: 0, ifadeSon: {}, mAir: {}, cila: { duygu: 0, odak: 0, toz: 0, durak: 0 } };
      function sayfaK(v, t) { return Array.isArray(v) ? sIz(v, t) : v; }
      var SAYFA_YER = 520, SAYFA_BOY = 190;
      var SAYFA_POZ = {
        cakR: function (lt) { // sağdakine beşlik (sağ kol)
          if (lt < .22) { var u = sOut(lt / .22); return { sy: 1 - .05 * u, sx: 1 + .04 * u, kolR: -2.1 * u, kolL: .2 * u }; }
          if (lt < .36) { var v = sOut((lt - .22) / .14); return { dx: 20 * v, rot: .08 * v, kolR: -2.5, kolL: .3, sy: 1.04 }; }
          if (lt < .55) return { dx: 20, rot: .08, kolR: -2.5, kolL: .3 };
          var d = sEase((lt - .55) / .45); return { dx: 20 * (1 - d), rot: .08 * (1 - d), kolR: -2.5 + 2.4 * d, kolL: .3 - .3 * d };
        },
        cakL: function (lt) { var p = SAYFA_POZ.cakR(lt); return { sy: p.sy, sx: p.sx, dx: -(p.dx || 0), rot: -(p.rot || 0), kolL: -(p.kolR || 0), kolR: -(p.kolL || 0) }; },
        seslen: function (lt) {
          var u = sOut(lt / .2), puls = lt > .2 && lt < 1.1 ? Math.sin((lt - .2) * 18) * .02 : 0, son = lt > 1.1 ? sEase((lt - 1.1) / .4) : 0;
          return { kolL: -2.5 * u * (1 - son), kolR: 2.5 * u * (1 - son), sy: 1 + (.05 + puls) * u * (1 - son), dy: -4 * u * (1 - son), agiz: lt > .2 && lt < 1.1 ? 1 : 0 };
        },
        bekle: SAHNE_POZ.bekle, sevin: SAHNE_POZ.sevin, hop: SAHNE_POZ.hop, harita: SAHNE_POZ.harita, sasir: SAHNE_POZ.sasir,
        irkil: SAHNE_POZ.irkil, comel: SAHNE_POZ.comel, of: SAHNE_POZ.of,
        // Gerçekçi fiziksel aksiyon pozları: tökezleyip yüzüstü düşme + panikle siper alma
        dus: function (lt) {
          if (lt < .16) { var u = sOut(lt / .16); return { dy: -28 * u, rot: -.45 * u, kolL: -2.2 * u, kolR: 2.1 * u, sy: 1.08, sx: .92 }; }
          if (lt < .34) { var v = sIn((lt - .16) / .18); return { dy: -28 + 72 * v, rot: -.45 - .78 * v, kolL: -2.2, kolR: 2.1, sy: 1 - .18 * v, sx: 1 + .16 * v }; }
          var b = lt < .5 ? Math.sin((lt - .34) / .16 * Math.PI) * 10 : 0;
          return { dy: 44 - b, rot: -1.23, kolL: -1.8, kolR: 1.8, sx: 1.14, sy: .84 };
        },
        egil: function (lt) {
          var u = sOut(Math.min(1, lt / .14)), sh = Math.sin(lt * 32) * 2;
          return { dy: 28 * u, dx: sh, sx: 1 + .22 * u, sy: 1 - .3 * u, rot: .12 * u, kolL: -2.3 * u, kolR: 2.3 * u };
        }
      };

      // ---- sayfa betikleri (1. dünya, 1. ve 2. bölüm; HIKAYE_PLANI 10–12) ----
      // soz: konuşmalar (kimlik id → ses dosyası adı; tr metni dil_en.json'da çevrilir; d = en kısa süre, ses uzunsa panel bekler)
      var SAYFA_BETIK = {
        1: {
          ani: { ad: "Kapıdaki Hayalet", ikon: "yildiz" }, dekor: "tapinak",
          p: [
            // P1: Güneş hızla koşup koru bulur; Bulut onu geri çeker; Mürekkep tam aralarına düşüp ikisini sağa sola savurur!
            { muzik: "hk_senlik", sure: 6.6, kamera: { x: [[0, 430], [2.4, 520], [4.25, 500]], y: 330, z: [[0, 1], [3.6, 1.12], [4.3, 1.02]] },
              oyuncular: {
                gunes: { x: [[0, -60], [1.0, 675, "o"], [2.6, 675], [3.2, 605, "o"], [4.25, 605], [4.6, 735, "o"]], poz: [[0, "bekle"], [1.15, "sevin"], [2.7, "bekle"], [4.25, "sasir"], [4.7, "irkil"]], ifade: [[0, "sevinc"], [4.2, "saskin"]], bak: [[0, 1], [1.2, .8], [2.5, -1], [4.2, -1]] },
                bulut: { x: [[0, -110], [1.5, 430, "o"], [4.25, 430], [4.6, 315, "o"]], poz: [[0, "bekle"], [1.7, "harita"], [4.25, "sasir"], [4.7, "irkil"]], ifade: [[0, "mutlu"], [2.0, "kararli"], [4.2, "saskin"]], bak: [[0, 1], [2.0, 1], [4.2, 1]] }
              },
              ani: { x: [[0, 735]], y: [[0, 232]], a: [[0, 1]] },
              murekkep: { tas: 1, r: 36, x: [[0, 500]], y: [[0, -160], [3.9, -160], [4.25, 470, "i"]], a: [[0, 0], [3.85, 0], [3.9, 1]],
                sx: [[0, .85], [4.25, .85], [4.32, 1.48], [4.5, .92], [4.62, 1]], sy: [[0, 1.25], [4.25, 1.25], [4.32, .5], [4.5, 1.1], [4.62, 1]],
                ifade: [[0, "saskin"], [4.3, "telas"]], bak: [[0, 0], [4.7, -.7], [5.5, .7]], poz: [[0, ""], [4.6, "kollar"], [5.3, ""]] },
              olay: [{ t: 4.27, tur: "sicra", x: 500, y: 505 }],
              soz: [{ t: 1.55, d: 1.3, kim: "gunes", id: "s1_1_1", tr: "Baksana— şurada havada asılı bir *kor* yanıyor! İnanılmaz sıcak!" },
                { t: 2.7, d: 1.3, kim: "bulut", id: "s1_1_2", tr: "Sakın dokunma! Bu kapı *fazla* soğuk… içeriden rüzgâr bile esmiyor." },
                { t: 4.6, d: 1.5, kim: "murekkep", id: "s1_1_3", tr: "^ÇEKİLİN!^ Arşivim dağıldı— *buraya hangi kapıdan daldınız?!*", ton: "telas" }]
            },
            // P2: Gerçek Scooby-Doo kaos ve kaçış! P1 bitişiyle birebir aynı konumlardan (315, 735, 500) başlar — ışınlanma yok!
            { muzik: "hk_gorev", sure: 9.6, kamera: { x: [[0, 500], [4.4, 560], [5.5, 470], [6.6, 500]], y: 330, z: [[0, 1.08], [4.4, 1.02], [5.7, 1.1], [7.6, 1.04]] },
              oyuncular: {
                bulut: { x: [[0, 315], [4.9, 315], [5.5, 765, "o"], [7.5, 765], [8.3, 595, "o"]], poz: [[0, "bekle"], [4.5, "sasir"], [5.52, "egil"], [7.55, "bekle"], [8.2, "harita"]], ifade: [[0, "mutlu"], [4.4, "saskin"], [7.7, "kararli"]], bak: [[0, .6], [4.4, 1], [5.55, -1], [7.8, -1]] },
                gunes: { x: [[0, 735], [4.85, 735], [5.42, 330, "o"], [7.35, 330], [8.35, 430, "o"]], poz: [[0, "bekle"], [3.95, "hop"], [4.4, "sasir"], [5.45, "dus"], [7.35, "bekle"]], ifade: [[0, "mutlu"], [3.9, "sevinc"], [4.4, "saskin"], [7.6, "kararli"]], bak: [[0, -.6], [4.3, 1], [5.45, 1], [7.8, 1]] }
              },
              murekkep: { tas: 1, r: 36, x: [[0, 500], [1.6, 445, "o"], [3.2, 545, "o"], [4.8, 500], [5.45, 835, "o"], [7.7, 835], [8.4, 690, "o"]], y: [[0, 470], [.25, 440, "o"], [.5, 470, "i"], [2, 470], [2.25, 438, "o"], [2.5, 470, "i"], [4.85, 470], [5.15, 370, "o"], [5.5, 470, "i"]],
                sy: [[0, 1], [.5, .8], [.62, 1], [2.5, .8], [2.62, 1], [5.5, .75], [5.7, 1]], sx: [[0, 1], [.5, 1.15], [.62, 1], [2.5, 1.15], [2.62, 1], [5.5, 1.2], [5.7, 1]],
                ifade: [[0, "mutlu"], [4.5, "telas"], [5.8, "kizgin"], [7.5, "saskin"]], bak: [[0, -.5], [2, .5], [4.4, 1], [5.6, -1]], poz: [[0, ""], [2.1, "yaz"], [3.3, ""], [5.8, "isaret"], [7.4, ""]] },
              cizim: [{ t: 2.15, d: 1.2, tur: "liste", x: 300, y: 205, s: 70 }],
              golge: { x: [[0, 1010], [4.25, 980], [4.95, 765, "o"], [5.65, 735], [6.25, 580, "o"], [6.85, 410, "o"], [7.55, 500, "i"]], y: [[0, 150], [4.25, 150], [4.95, 445, "o"], [5.65, 435], [6.25, 345, "o"], [6.85, 445, "o"], [7.55, 475, "i"]], r: [[0, 54], [6.85, 54], [7.55, 26]],
                a: [[0, 0], [4.2, 0], [4.32, .96], [7.45, .96], [7.62, 0]], sx: [[0, 1.15], [4.95, .88, "b"], [5.2, 1.04], [5.6, 1], [6.25, 1.14], [6.85, 1.16], [7.45, .85, "i"]], sy: [[0, .85], [4.95, 1.15, "b"], [5.2, .96], [5.6, 1], [6.25, .88], [6.85, .86], [7.45, 1.15, "i"]],
                ifade: [[0, "merak"], [5.75, "yaramaz"], [6.6, "sevinc"]], bak: [[0, -1], [6.85, -1], [7.15, 1]], parla: [[0, 0], [5.65, 0], [5.78, 1], [7.2, .75]],
                kol: [[0, 0], [5.15, 0], [5.35, 1], [5.8, 1], [6, 0]], kolA: [[0, 0], [5.35, 0], [5.6, .8, "o"], [5.8, .3]], egil: [[0, 0], [4.95, -.18], [5.8, -.14], [6.3, -.24], [6.85, .2], [7.35, 0]], arka: 7.42 },
              ani: { x: [[0, 735], [5.35, 735], [5.75, 745, "i"]], y: [[0, 232], [5.35, 232], [5.75, 420, "i"]], a: [[0, 1], [5.72, 1], [5.78, 0]] },
              olay: [{ t: 4.25, tur: "muzik", key: "hk_gizem" }, { t: 4.35, tur: "korku", x: 765, y: 400 }, { t: 5.75, tur: "yut", x: 745, y: 425 }, { t: 6.1, tur: "kikir", x: 595, y: 315 }, { t: 7.7, tur: "muzik", key: "hk_gorev" }],
              soz: [{ t: .3, d: 1.6, kim: "murekkep", id: "s1_2_1", tr: "Ben *Mürekkep*. Bu labirentin arşivini ben tutarım— izinsiz adım atılmaz!" },
                { t: 2.1, d: 1.7, kim: "murekkep", id: "s1_2_2", tr: "İçerideki *on* anı koru çalındı. Madem geldiniz— hepsini geri getirin!" },
                { t: 4, d: 1.2, kim: "gunes", id: "s1_2_3", tr: "Meşaleler neden söndü— hey, tavandan inen o şey ne?!" },
                { t: 5.4, d: 1.3, kim: "gunes", id: "s1_2_4", tr: "^HAYALETTTT!!!^ Ayağım takıldı— ^ÜSTÜMDEN GEÇİYOR!^", ton: "telas" },
                { t: 6.8, d: .8, kim: "golge", id: "s1_2_5", tr: "~…çok sıcak… bir saniye daha… soğumayayım…~", ton: "fisilti" },
                { t: 7.75, d: 1.7, kim: "bulut", id: "s1_2_6", tr: "Kalk yerden— tam aramızdan sıyrıldı! Örtünün içi *kor* gibi parladı, peşinden!" }]
            },
            // P3 ödül: kor geri döner; Mürekkep tik atar; Kül karanlıktan fısıldar ve Bulut fark edince hızla kaçar
            { muzik: "hk_zafer", sure: 8.4, kamera: { x: [[0, 520], [3.2, 600], [6.6, 560]], y: 375, z: [[0, 1], [3.2, 1.08], [6.6, 1.03]] },
              oyuncular: {
                gunes: { x: [[0, 600]], poz: [[0, "bekle"], [1.2, "sevin"], [3, "bekle"], [6.6, "sasir"]], ifade: [[0, "saskin"], [1.1, "sevinc"], [3, "mutlu"], [6.6, "saskin"]], bak: [[0, -.3], [1.2, 0], [2.2, -.6], [5.4, 1]] },
                bulut: { x: [[0, 390], [5.4, 390], [5.9, 455, "o"]], poz: [[0, "bekle"], [1.3, "hop"], [5.35, "sasir"]], ifade: [[0, "saskin"], [1.2, "sevinc"], [3, "mutlu"], [5.4, "saskin"]], bak: [[0, .3], [1.5, .6], [5.2, 1]] }
              },
              ani: { x: [[0, 500], [.8, 640, "o"]], y: [[0, 420], [.8, 300, "o"], [1.2, 345]], a: [[0, 0], [.1, 1], [1.15, 1], [1.25, 0]] },
              murekkep: { tas: 1, r: 36, x: [[0, 497]], y: [[0, 560], [1.8, 560], [2.1, 470, "b"]], a: [[0, 0], [1.75, 0], [1.8, 1]], sy: [[0, 1], [1.8, .3], [2.1, 1.25, "b"], [2.3, 1]], sx: [[0, 1], [1.8, 1.6], [2.1, .85, "b"], [2.3, 1]],
                ifade: [[0, "mutlu"], [6.8, "telas"]], bak: [[0, 0], [4.3, .9], [6.8, -.3]], poz: [[0, ""], [2.5, "yaz"], [3.2, ""]] },
              cizim: [{ t: 2.55, d: .6, tur: "tik", x: 497, y: 225, s: 54 }, { t: 3.75, d: .7, tur: "tik", x: 830, y: 330, s: 40, mor: 1, egri: 1 }],
              golge: { x: [[0, 920], [3.1, 920], [3.45, 812, "o"], [6.3, 812], [6.65, 1020, "i"]], y: [[0, 520], [6.3, 520], [6.65, 440]], r: [[0, 58]], a: [[0, 0], [3.1, 0], [3.35, .95], [6.4, .95], [6.68, 0]],
                kol: [[0, 0], [3.5, 0], [3.65, 1], [4.4, 1], [4.55, 0]], kolA: [[0, 0], [3.65, .5], [3.9, .9], [4.1, .5], [4.3, .7]],
                ifade: [[0, "merak"], [3.6, "sevinc"], [4.9, "merak"], [6, "mahcup"]], bak: [[0, -1], [6.3, 1]], egil: [[0, 0], [3.4, .15], [4.4, 0], [6.4, .35]], parla: [[0, 0]] },
              olay: [{ t: 1.2, tur: "parilti", x: 676, y: 444 }],
              soz: [{ t: 1.3, d: 1, kim: "gunes", id: "s1_3_1", tr: "İlk kor *geri* geldi! Hayaletmiş… bizden hızlı kaçıyor!" },
                { t: 2.3, d: 1.9, kim: "murekkep", id: "s1_3_2", tr: "Biri tamam, dokuz kaldı. Temiz, düzenli… *fazlalık* olmadan." },
                { t: 4.35, d: .9, kim: "golge", id: "s1_3_3", tr: "~…sönenleri… hep silersin…~", ton: "fisilti" },
                { t: 5.4, d: 1.3, kim: "bulut", id: "s1_3_4", tr: "Dur… bu hayalet değil! Örtünün altında *sönmüş bir kor* var!" },
                { t: 6.85, d: 1.2, kim: "murekkep", id: "s1_3_5", tr: "^Saçmalık!^ Eski bir kül lekesi o! …^Hemen sonraki kapıya!^", ton: "telas" }]
            }
          ]
        },
        2: {
          ani: { ad: "Kör Koridor", ikon: "ses" }, dekor: "salon",
          p: [
            // P1: karanlık koridora girerler; Güneş bağırır, duvarlar yankılar
            { muzik: "hk_yanki", sure: 5.6, kamera: { x: [[0, 440], [2.4, 500]], y: 330, z: [[0, 1], [2.4, 1.1]] },
              oyuncular: {
                bulut: { x: [[0, -200], [1.7, 335]], poz: [[0, "bekle"], [3.65, "sevin"]], ifade: [[0, "mutlu"], [3.5, "sevinc"]], bak: [[0, 1], [1.8, 0], [3.5, 1]] },
                gunes: { x: [[0, -80], [1.15, 665, "o"]], poz: [[0, "bekle"], [1.3, "seslen"], [3.5, "hop"]], ifade: [[0, "sevinc"]], bak: [[0, 1], [1.3, 0], [3.5, -1]] }
              },
              olay: [{ t: 1.5, tur: "dalga", x: 665, y: 330, hx: 500, hy: 330, n: 3 }, { t: 2.35, tur: "dalga", x: 500, y: 330, hx: 560, hy: 360, n: 2, geri: 1 }],
              soz: [{ t: 1.4, d: 1, kim: "gunes", id: "s2_1_1", tr: "*Heyyy!* Hayalet oradaysan çık— saklanmak yok!" },
                { t: 2.4, d: .9, kim: "yanki", id: "s2_1_2", tr: "~…saklanmak yok… yok…~", ton: "fisilti", x: 470, y: 200 },
                { t: 3.6, d: 1.4, kim: "bulut", id: "s2_1_3", tr: "Boşuna bağırma, sadece koridor yankılıyor… bir saniye, *ben* de deneyeceğim!" }]
            },
            // P2: Bulut seslenir; Kül kapıdan fırlayıp sesi yutar ve ikisinin üstünden atlayarak kaçar!
            { muzik: "hk_gizem", sure: 8.2, kamera: { x: 500, y: 340, z: [[0, 1.06], [1.6, 1.2], [4.4, 1.04]] },
              oyuncular: {
                bulut: { x: [[0, 335], [3.9, 335], [4.4, 240, "o"], [6.8, 335]], poz: [[0, "seslen"], [1.5, "bekle"], [4.0, "egil"], [6.8, "harita"]], ifade: [[0, "sevinc"], [2.4, "saskin"], [7, "kararli"]], bak: [[0, 0], [2.4, .2], [5.3, -1], [7, 0]] },
                gunes: { x: [[0, 665], [3.9, 665], [4.45, 760, "o"], [6.8, 665]], poz: [[0, "bekle"], [2.6, "sasir"], [4.0, "egil"], [5.2, "bekle"]], ifade: [[0, "mutlu"], [2.4, "saskin"], [3.6, "uzgun"], [5.4, "kararli"]], bak: [[0, -.5], [1.3, 0], [5.3, -1]] }
              },
              golge: { x: [[0, 500], [3.8, 500], [4.35, 720, "o"], [4.95, 960, "i"]], y: [[0, 415], [3.8, 415], [4.35, 290, "o"], [4.95, 360]], r: [[0, 38], [4.35, 48]], a: [[0, 0], [.8, 0], [1.05, .95], [4.75, .95], [4.95, 0]],
                sx: [[0, 1], [1.2, 1], [1.3, 1.25, "o"], [1.45, .9], [1.6, 1], [4.35, 1.35]], sy: [[0, 1], [1.2, 1], [1.3, .8, "o"], [1.45, 1.1], [1.6, 1], [4.35, .75]],
                ifade: [[0, "merak"], [1.3, "sevinc"], [2.4, "yaramaz"]], bak: [[0, 0], [3.9, 1]], parla: [[0, 0], [1.25, 0], [1.35, 1]], kol: [[0, 0]], karanlik: 1 },
              murekkep: { tas: 1, r: 34, x: [[0, 170]], y: [[0, 720], [5, 720], [5.35, 560, "b"]], a: [[0, 0], [4.95, 0], [5, 1]], ifade: [[0, "kararli"]], bak: [[0, 1]], poz: [[0, ""], [5.5, "isaret"], [6.8, ""]] },
              olay: [{ t: .3, tur: "dalga", x: 335, y: 330, hx: 500, hy: 380, n: 3, yutul: 1 }, { t: 1.6, tur: "kikir", x: 500, y: 380 }],
              soz: [{ t: .3, d: 1.1, kim: "bulut", id: "s2_2_1", tr: "*Orada mısın?!* Korkmana gerek yok!" },
                { t: 2.6, d: 1.3, kim: "gunes", id: "s2_2_2", tr: "Dur… bu sefer yankı *geri dönmedi*. Sanki biri sesi havada kaptı!" },
                { t: 3.8, d: .8, kim: "golge", id: "s2_2_3", tr: "~…hi hi… bu ses… sıcak…~", ton: "fisilti" },
                { t: 5.4, d: 1.6, kim: "murekkep", id: "s2_2_4", tr: "Şimdi de *sesleri* mi çalıyor?! Arşiv iyice karıştı— peşinden gidin!" }]
            },
            // P3: ikisi birlikte seslenir; Kül gölgeden ilk kez cevap verir; Mürekkep panikle defterinden siler
            { muzik: "hk_zafer", sure: 8.6, kamera: { x: [[0, 470], [3, 380], [6.2, 520]], y: 400, z: [[0, 1.1], [3, 1.22], [6.2, 1.12]] },
              oyuncular: {
                bulut: { x: [[0, 335]], poz: [[0, "seslen"], [1.9, "sevin"], [3.45, "sasir"]], ifade: [[0, "kararli"], [1.6, "sevinc"], [3.4, "saskin"], [4.6, "mutlu"]], bak: [[0, 0], [3.3, -1], [6, 1]] },
                gunes: { x: [[0, 665]], poz: [[0, "seslen"], [1.95, "sevin"], [3.5, "sasir"]], ifade: [[0, "kararli"], [1.6, "sevinc"], [3.4, "saskin"], [4.6, "utangac"]], bak: [[0, 0], [3.3, -1], [6, 1]] }
              },
              golge: { x: [[0, 100], [2.6, 100], [2.9, 195, "o"], [5.2, 195], [5.6, 60, "i"]], y: [[0, 470]], r: [[0, 44]], a: [[0, 0], [2.6, 0], [2.85, .9], [5.2, .9], [5.6, 0]],
                ifade: [[0, "merak"], [3, "sevinc"], [4.8, "mahcup"]], bak: [[0, 1]], egil: [[0, 0], [2.9, .2]], parla: [[0, 0]], kol: [[0, 0]], karanlik: 1 },
              murekkep: { tas: 1, r: 34, x: [[0, 900], [5.7, 900], [6, 840, "o"]], y: [[0, 470]], a: [[0, 0], [5.65, 0], [5.7, 1]], ifade: [[0, "telas"]], bak: [[0, -1]], poz: [[0, ""], [6.4, "yaz"], [7.6, ""]] },
              cizim: [{ t: 6.5, d: .7, tur: "sil", x: 820, y: 330, s: 60, sil: 1 }],
              olay: [{ t: .3, tur: "dalga", x: 500, y: 330, hx: 500, hy: 330, n: 3 }, { t: 1.15, tur: "dalga", x: 500, y: 330, hx: 500, hy: 360, n: 3, geri: 1 }, { t: 2.95, tur: "dalga", x: 230, y: 420, hx: 470, hy: 340, n: 1, mor: 1 }],
              soz: [{ t: .3, d: .9, kim: "gunes", id: "s2_3_1", tr: "İkimiz birden! *MERHABA!*" },
                { t: 1.2, d: .9, kim: "yanki", id: "s2_3_2", tr: "~…merhaba… merhaba…~", ton: "fisilti", x: 480, y: 215 },
                { t: 3, d: 1, kim: "golge", id: "s2_3_3", tr: "~…mer… ha… ba…~", ton: "fisilti" },
                { t: 4.3, d: 1.4, kim: "gunes", id: "s2_3_4", tr: "Dur… yankı çoktan bitti. Az önce *o* bize cevap verdi!" },
                { t: 6, d: 1.9, kim: "murekkep", id: "s2_3_5", tr: "^Hayır, hayır!^ Hayaletler konuşmaz! Bunu kayıttan… ^hemen sileyim!^", ton: "telas" }]
            }
          ]
        },
        3: {
          ani: { ad: "Kırık Köprü", ikon: "harita" }, dekor: "kopru",
          p: [
            // P1: Güneş uçurum köprüsüne hızla fırlar; Bulut haritayı açıp onu son anda uyarır
            { muzik: "hk_gorev", sure: 6.2, kamera: { x: [[0, 420], [2.2, 520], [4.5, 500]], y: 330, z: [[0, 1], [3.2, 1.1]] },
              oyuncular: {
                gunes: { x: [[0, -120], [1.2, 650, "o"], [3.6, 650], [4.2, 560, "o"]], poz: [[0, "bekle"], [1.3, "hop"], [3.5, "sasir"], [4.3, "bekle"]], ifade: [[0, "sevinc"], [3.4, "saskin"]], bak: [[0, 1], [3.4, -1]] },
                bulut: { x: [[0, -280], [2.1, 350, "o"]], poz: [[0, "bekle"], [2.2, "harita"]], ifade: [[0, "kararli"], [3.6, "mutlu"]], bak: [[0, 1]] }
              },
              ani: { x: [[0, 740]], y: [[0, 240]], a: [[0, 1]] },
              soz: [{ t: 1.3, d: 1.4, kim: "gunes", id: "s3_1_1", tr: "Baksana, üçüncü kor tam köprünün ortasında! *Koşup alıyorum!*" },
                { t: 2.9, d: 1.5, kim: "bulut", id: "s3_1_2", tr: "^DUR!^ Haritada o taşlar *çatlak* görünüyor— bir adım daha atsan uçacaksın!" },
                { t: 4.5, d: 1.4, kim: "gunes", id: "s3_1_3", tr: "Tamam, tamam… ayaklarım boşluğa bastı bile, *geri çekiliyorum!*" }]
            },
            // P2: Kül köprü kemerinden fırlayıp Güneş'in zıplayışını taklit eder, koru kapıp uçar; Mürekkep telaşla atlar
            { muzik: "hk_gizem", sure: 8.4, kamera: { x: [[0, 500], [4.2, 560], [6.4, 500]], y: 330, z: [[0, 1.06], [4.2, 1.12], [6.8, 1.04]] },
              oyuncular: {
                bulut: { x: [[0, 350], [3.7, 350], [4.2, 260, "o"], [6.6, 360]], poz: [[0, "harita"], [3.75, "egil"], [6.2, "bekle"]], ifade: [[0, "kararli"], [3.7, "saskin"], [6.4, "kararli"]], bak: [[0, 1], [5.2, 1]] },
                gunes: { x: [[0, 560], [3.65, 560], [4.2, 420, "o"], [6.6, 520]], poz: [[0, "bekle"], [3.7, "sasir"], [4.2, "egil"], [6.2, "bekle"]], ifade: [[0, "saskin"], [6.3, "kararli"]], bak: [[0, 1], [5.2, 1]] }
              },
              golge: { x: [[0, 980], [1.6, 980], [2.4, 740, "o"], [3.6, 740], [4.2, 540, "o"], [4.9, 980, "i"]], y: [[0, 560], [1.6, 560], [2.4, 420, "o"], [2.8, 340, "o"], [3.3, 430, "i"], [4.2, 310, "o"], [4.9, 360]], r: [[0, 50], [4.9, 32]],
                a: [[0, 0], [1.55, 0], [1.8, .96], [4.75, .96], [4.95, 0]], sx: [[0, 1], [3.3, 1.22], [3.55, 1], [4.3, 1.2]], sy: [[0, 1], [3.3, .82], [3.55, 1], [4.3, .85]],
                ifade: [[0, "merak"], [2.4, "yaramaz"], [3.5, "sevinc"]], bak: [[0, -1], [4.2, 1]], parla: [[0, 0], [3.4, 0], [3.55, 1]], kol: [[0, 0], [3.1, 1], [3.6, 0]], egil: [[0, 0], [2.4, -.16], [4.3, .22]] },
              ani: { x: [[0, 740], [3.2, 740], [3.55, 740]], y: [[0, 240], [3.2, 240], [3.55, 405, "i"]], a: [[0, 1], [3.52, 1], [3.58, 0]] },
              murekkep: { tas: 1, r: 34, x: [[0, 140], [5.1, 140], [5.6, 210, "o"]], y: [[0, 720], [5.1, 720], [5.5, 470, "b"]], a: [[0, 0], [5.05, 0], [5.1, 1]], ifade: [[0, "telas"]], bak: [[0, 1]], poz: [[0, ""], [5.7, "isaret"], [7.2, ""]] },
              olay: [{ t: 1.85, tur: "korku", x: 740, y: 390 }, { t: 3.55, tur: "yut", x: 740, y: 405 }, { t: 4.1, tur: "kikir", x: 560, y: 310 }],
              soz: [{ t: .3, d: 1.2, kim: "bulut", id: "s3_2_1", tr: "Sakin ol, köprünün kenarından *dengeli* geçersek…" },
                { t: 2.0, d: 1.2, kim: "gunes", id: "s3_2_2", tr: "^YİNE O!^ Alttan çıktı— bir de benim gibi zıplıyor!" },
                { t: 3.6, d: .9, kim: "golge", id: "s3_2_3", tr: "~…hop… hop… düştüm mü?…~", ton: "fisilti" },
                { t: 5.5, d: 1.7, kim: "murekkep", id: "s3_2_4", tr: "Köprüyü çizerken *uçan hayalet* eklememiştim! Çabuk, öbür yakaya!" }]
            },
            // P3 ödül: Güneş haritaya bakmaya söz verir; Kül korkuluktan bakıp harita katlamayı taklit eder
            { muzik: "hk_zafer", sure: 7.8, kamera: { x: [[0, 480], [3.6, 540]], y: 370, z: [[0, 1.05], [3.6, 1.12]] },
              oyuncular: {
                bulut: { x: [[0, 380]], poz: [[0, "harita"], [2.8, "sevin"]], ifade: [[0, "mutlu"], [2.8, "sevinc"]], bak: [[0, 1], [5.2, 1]] },
                gunes: { x: [[0, 600]], poz: [[0, "bekle"], [1.4, "of"], [3.1, "hop"]], ifade: [[0, "utangac"], [3.0, "sevinc"]], bak: [[0, -1], [5.2, 1]] }
              },
              ani: { x: [[0, 500], [.8, 490]], y: [[0, 410], [.8, 290, "o"], [1.2, 340]], a: [[0, 0], [.1, 1], [1.15, 1], [1.25, 0]] },
              golge: { x: [[0, 960], [4.4, 960], [4.8, 835, "o"], [6.8, 835], [7.2, 990, "i"]], y: [[0, 490]], r: [[0, 48]], a: [[0, 0], [4.4, 0], [4.7, .9], [6.9, .9], [7.25, 0]],
                ifade: [[0, "merak"], [5.2, "sevinc"]], bak: [[0, -1], [6.9, 1]], kol: [[0, 0], [5.0, 1], [6.2, 0]], parla: [[0, 0]] },
              olay: [{ t: 1.2, tur: "parilti", x: 490, y: 340 }],
              soz: [{ t: 1.3, d: 1.5, kim: "gunes", id: "s3_3_1", tr: "Tamam, kabul— bundan sonra koşmadan önce *haritaya* bakacağım." },
                { t: 3.0, d: 1.3, kim: "bulut", id: "s3_3_2", tr: "Bunu kayda geçiyorum! Bir de şu köşeye bak…" },
                { t: 4.9, d: 1.3, kim: "golge", id: "s3_3_3", tr: "~…harita… katla… olmadı…~", ton: "fisilti" },
                { t: 6.3, d: 1.2, kim: "gunes", id: "s3_3_4", tr: "İnanmıyorum, elini harita gibi katlamaya çalışıyor!" }]
            }
          ]
        },
        4: {
          ani: { ad: "Ters Oklar", ikon: "unlem" }, dekor: "salon",
          p: [
            // P1: Mürekkep koridora dev oklar çizer ve kusursuz planıyla övünür
            { muzik: "hk_senlik", sure: 6.0, kamera: { x: [[0, 470], [2.4, 520]], y: 330, z: [[0, 1.02], [2.6, 1.1]] },
              oyuncular: {
                bulut: { x: [[0, 280]], poz: [[0, "bekle"], [3.6, "harita"]], ifade: [[0, "mutlu"], [3.6, "saskin"]], bak: [[0, 1]] },
                gunes: { x: [[0, 680]], poz: [[0, "bekle"], [1.6, "hop"]], ifade: [[0, "sevinc"]], bak: [[0, -1]] }
              },
              murekkep: { tas: 1, r: 36, x: [[0, 490]], y: [[0, 470]], a: [[0, 1]], ifade: [[0, "mutlu"], [2.8, "kararli"]], bak: [[0, 1], [3.2, -1]], poz: [[0, "yaz"], [2.6, "isaret"], [4.4, ""]] },
              cizim: [{ t: .6, d: 2.8, tur: "liste", x: 490, y: 215, s: 72 }],
              ani: { x: [[0, 790]], y: [[0, 240]], a: [[0, 1]] },
              soz: [{ t: .5, d: 1.7, kim: "murekkep", id: "s4_1_1", tr: "İşte *kusursuz* rota! Duvara okları çizdim— sadece onları izleyin!" },
                { t: 2.4, d: 1.4, kim: "gunes", id: "s4_1_2", tr: "Süper! Düşünmeye gerek yok, ok nereyi gösteriyorsa oraya!" },
                { t: 4.0, d: 1.5, kim: "bulut", id: "s4_1_3", tr: "Bir saniye… o oklar az önce *öbür tarafı* göstermiyor muydu?" }]
            },
            // P2: Kül gizlice gelip koru kapar; Güneş ters oka koşup tökezler ve düşer!
            { muzik: "hk_gizem", sure: 8.2, kamera: { x: [[0, 520], [3.6, 460], [5.8, 520]], y: 330, z: [[0, 1.06], [3.8, 1.12], [6.4, 1.04]] },
              oyuncular: {
                bulut: { x: [[0, 280], [4.5, 280], [5.4, 380, "o"]], poz: [[0, "harita"], [3.3, "sasir"], [5.2, "bekle"]], ifade: [[0, "saskin"], [5.4, "kararli"]], bak: [[0, 1]] },
                gunes: { x: [[0, 680], [2.4, 680], [3.2, 410, "o"], [5.8, 410], [6.6, 520, "o"]], poz: [[0, "bekle"], [3.25, "dus"], [5.85, "bekle"]], ifade: [[0, "sevinc"], [3.2, "saskin"], [5.9, "kizgin"]], bak: [[0, -1], [5.9, 1]] }
              },
              murekkep: { tas: 1, r: 36, x: [[0, 490], [2.8, 490], [3.4, 190, "o"]], y: [[0, 470], [2.9, 390, "o"], [3.4, 470, "i"]], a: [[0, 1]], ifade: [[0, "mutlu"], [2.8, "telas"], [5.4, "kizgin"]], bak: [[0, 1]], poz: [[0, ""], [5.5, "kollar"], [7.0, ""]] },
              golge: { x: [[0, 960], [1.3, 960], [2.1, 780, "o"], [3.2, 620, "o"], [4.2, 990, "i"]], y: [[0, 220], [2.1, 380, "o"], [3.2, 320, "o"], [4.2, 300]], r: [[0, 50]],
                a: [[0, 0], [1.25, 0], [1.5, .95], [4.05, .95], [4.25, 0]], ifade: [[0, "yaramaz"], [2.5, "sevinc"]], bak: [[0, -1], [3.4, 1]], parla: [[0, 0], [2.15, 1]], kol: [[0, 0], [1.8, 1], [2.4, 0]] },
              ani: { x: [[0, 790], [2.1, 780]], y: [[0, 240], [2.15, 380, "i"]], a: [[0, 1], [2.12, 1], [2.18, 0]] },
              olay: [{ t: 2.15, tur: "yut", x: 780, y: 380 }, { t: 2.6, tur: "kikir", x: 690, y: 310 }, { t: 3.3, tur: "sicra", x: 410, y: 505 }],
              soz: [{ t: .3, d: 1.0, kim: "gunes", id: "s4_2_1", tr: "Ok sola dönüyor— *hızlanıyorum!*" },
                { t: 2.3, d: .9, kim: "golge", id: "s4_2_2", tr: "~…hi hi… ters… yön…~", ton: "fisilti" },
                { t: 3.4, d: 1.4, kim: "gunes", id: "s4_2_3", tr: "^AH!^ Sütuna çarptım— bu okları *hayalet* çevirmiş!" },
                { t: 5.3, d: 1.8, kim: "murekkep", id: "s4_2_4", tr: "^BENİM OKLARIMA DOKUNDU!^ Kimse arşivimi karalayamaz— yakalayın şunu!", ton: "telas" }]
            },
            // P3 ödül: kor döner; Mürekkep ters oku öfkeyle silerken ikili gülüşür
            { muzik: "hk_zafer", sure: 7.4, kamera: { x: [[0, 500], [3.8, 540]], y: 375, z: [[0, 1.05], [3.8, 1.12]] },
              oyuncular: {
                bulut: { x: [[0, 360]], poz: [[0, "sevin"], [2.6, "bekle"]], ifade: [[0, "sevinc"], [2.6, "mutlu"]], bak: [[0, 1]] },
                gunes: { x: [[0, 620]], poz: [[0, "hop"], [2.6, "bekle"]], ifade: [[0, "sevinc"]], bak: [[0, -1]] }
              },
              ani: { x: [[0, 500], [.8, 490]], y: [[0, 410], [.8, 295, "o"], [1.2, 340]], a: [[0, 0], [.1, 1], [1.15, 1], [1.25, 0]] },
              murekkep: { tas: 1, r: 34, x: [[0, 820]], y: [[0, 470]], a: [[0, 1]], ifade: [[0, "kizgin"], [4.6, "telas"]], bak: [[0, -1]], poz: [[0, "yaz"], [4.5, "kollar"]] },
              cizim: [{ t: 2.2, d: 1.4, tur: "sil", x: 800, y: 320, s: 58, sil: 1 }],
              olay: [{ t: 1.2, tur: "parilti", x: 490, y: 340 }],
              soz: [{ t: 1.3, d: 1.4, kim: "gunes", id: "s4_3_1", tr: "Dördüncü kor bizde! Mürekkep, senin oklar yine *ters* bakıyor!" },
                { t: 3.1, d: 1.7, kim: "murekkep", id: "s4_3_2", tr: "^Dönmüyorlar!^ Ben onları sanat eseri gibi çizdim— sadece ışık ters!" },
                { t: 5.0, d: 1.5, kim: "bulut", id: "s4_3_3", tr: "İlerideki kapıdan renkli ışık sızıyor… orası tapınağın *sunağı* olmalı." }]
            }
          ]
        },
        5: {
          ani: { ad: "Gül Pencere", ikon: "fener" }, dekor: "sunak",
          p: [
            // P1: Gül pencereli kutsal sunağa girerler; ortada parlak bir Anı Koru parlıyor
            { muzik: "hk_yanki", sure: 6.2, kamera: { x: [[0, 440], [2.6, 500]], y: 330, z: [[0, .98], [3.2, 1.1]] },
              oyuncular: {
                bulut: { x: [[0, -180], [1.8, 320, "o"]], poz: [[0, "bekle"], [2.0, "harita"]], ifade: [[0, "saskin"], [2.2, "mutlu"]], bak: [[0, 1]] },
                gunes: { x: [[0, -60], [1.5, 680, "o"]], poz: [[0, "bekle"], [1.8, "sevin"]], ifade: [[0, "sevinc"]], bak: [[0, -1]] }
              },
              ani: { x: [[0, 500]], y: [[0, 260]], a: [[0, 1]] },
              soz: [{ t: 1.6, d: 1.6, kim: "bulut", id: "s5_1_1", tr: "Vay canına… şu gül pencereye bak. Burası tapınağın kalbi gibi." },
                { t: 3.4, d: 1.7, kim: "gunes", id: "s5_1_2", tr: "Beşinci kor da tam sunağın üstünde duruyor… ama bu sefer *sessiz*." }]
            },
            // P2: Kül saldırmak için değil, ısınmak için kora yaklaşır; Mürekkep silgiyle atılınca şimşek çakıp kaçar!
            { muzik: "hk_gizem", sure: 9.0, kamera: { x: [[0, 500], [3.4, 500], [6.2, 540]], y: 335, z: [[0, 1.06], [2.8, 1.18], [5.4, 1.05]] },
              oyuncular: {
                bulut: { x: [[0, 320], [5.0, 320], [5.6, 250, "o"]], poz: [[0, "bekle"], [4.8, "sasir"], [5.6, "egil"]], ifade: [[0, "saskin"], [3.0, "uzgun"], [5.0, "saskin"]], bak: [[0, 1]] },
                gunes: { x: [[0, 680], [5.0, 680], [5.6, 755, "o"]], poz: [[0, "bekle"], [4.8, "sasir"], [5.6, "egil"]], ifade: [[0, "saskin"], [3.0, "mutlu"], [5.0, "saskin"]], bak: [[0, -1]] }
              },
              golge: { x: [[0, 500], [4.9, 500], [5.5, 730, "o"], [6.2, 990, "i"]], y: [[0, 120], [1.6, 365, "o"], [4.9, 365], [5.5, 290, "o"], [6.2, 340]], r: [[0, 54], [6.2, 34]],
                a: [[0, 0], [.5, 0], [1.0, .95], [6.0, .95], [6.25, 0]], ifade: [[0, "merak"], [2.2, "mahcup"], [4.9, "saskin"]], bak: [[0, 0], [5.0, 1]], parla: [[0, 0], [5.0, 1]], kol: [[0, 0], [1.8, 1], [4.8, 1], [5.2, 0]] },
              ani: { x: [[0, 500]], y: [[0, 260], [4.9, 260], [5.2, 350, "i"]], a: [[0, 1], [5.18, 1], [5.24, 0]] },
              murekkep: { tas: 1, r: 35, x: [[0, 120], [4.1, 120], [4.8, 395, "o"], [6.4, 395]], y: [[0, 470]], a: [[0, 0], [4.05, 0], [4.15, 1]], ifade: [[0, "kizgin"], [6.0, "telas"]], bak: [[0, 1]], poz: [[0, ""], [4.7, "kollar"], [6.2, ""]] },
              olay: [{ t: 5.0, tur: "korku", x: 500, y: 350 }, { t: 5.22, tur: "yut", x: 500, y: 350 }],
              soz: [{ t: 1.4, d: 1.5, kim: "golge", id: "s5_2_1", tr: "~…neden… sizinki hiç sönmüyor?… çok soğuk…~", ton: "fisilti" },
                { t: 3.1, d: 1.1, kim: "bulut", id: "s5_2_2", tr: "Şşşt… korkutmak istemiyor. Sadece *ellerini ısıtıyor*." },
                { t: 4.4, d: 1.4, kim: "murekkep", id: "s5_2_3", tr: "^YAKALANDIN, LEKE!^ Silgim hazır— bu sefer kaçamazsın!", ton: "telas" },
                { t: 6.4, d: 1.7, kim: "gunes", id: "s5_2_4", tr: "Mürekkep, dur! Onu *sen* korkuttun— yine korla kaçtı!" }]
            },
            // P3 ödül: Bulut Mürekkep'i sorgular; yarı yola gelindi!
            { muzik: "hk_zafer", sure: 8.0, kamera: { x: [[0, 500], [4.0, 520]], y: 370, z: [[0, 1.05], [4.0, 1.12]] },
              oyuncular: {
                bulut: { x: [[0, 350]], poz: [[0, "bekle"], [2.6, "harita"]], ifade: [[0, "kararli"], [2.6, "uzgun"]], bak: [[0, 1]] },
                gunes: { x: [[0, 650]], poz: [[0, "sevin"], [2.8, "bekle"]], ifade: [[0, "sevinc"], [3.0, "kararli"]], bak: [[0, -1]] }
              },
              ani: { x: [[0, 500], [.8, 500]], y: [[0, 410], [.8, 280, "o"], [1.2, 330]], a: [[0, 0], [.1, 1], [1.15, 1], [1.25, 0]] },
              murekkep: { tas: 1, r: 35, x: [[0, 500]], y: [[0, 470]], a: [[0, 1]], ifade: [[0, "telas"], [4.8, "kizgin"]], bak: [[0, -1], [4.2, 1]], poz: [[0, ""], [4.8, "isaret"]] },
              olay: [{ t: 1.2, tur: "parilti", x: 500, y: 330 }],
              soz: [{ t: 1.3, d: 1.5, kim: "gunes", id: "s5_3_1", tr: "Yarı yolu geçtik! Beş kor tamam, beş kaldı!" },
                { t: 3.0, d: 1.8, kim: "bulut", id: "s5_3_2", tr: "Mürekkep… ona neden sürekli *leke* diyorsun? Az önce titriyordu." },
                { t: 5.0, d: 2.0, kim: "murekkep", id: "s5_3_3", tr: "^Kül titremez!^ Sadece… rüzgâr esti! Hadi, üst geçide çıkıyoruz!", ton: "telas" }]
            }
          ]
        },
        6: {
          ani: { ad: "Rüzgâr Geçidi", ikon: "nota" }, dekor: "kopru",
          p: [
            // P1: Yüksek köprüde sert rüzgâr eser; Bulut'un haritası havalanır!
            { muzik: "hk_gorev", sure: 6.0, kamera: { x: [[0, 460], [2.8, 530]], y: 330, z: [[0, 1.02], [3.0, 1.1]] },
              oyuncular: {
                bulut: { x: [[0, 310]], poz: [[0, "harita"], [2.6, "sasir"]], ifade: [[0, "kararli"], [2.6, "saskin"]], bak: [[0, 1]] },
                gunes: { x: [[0, 650]], poz: [[0, "bekle"], [3.6, "hop"]], ifade: [[0, "mutlu"], [3.5, "sevinc"]], bak: [[0, -1], [3.5, 1]] }
              },
              ani: { x: [[0, 770]], y: [[0, 235]], a: [[0, 1]] },
              olay: [{ t: 2.4, tur: "dalga", x: 180, y: 310, hx: 820, hy: 270, n: 3 }],
              soz: [{ t: .6, d: 1.6, kim: "bulut", id: "s6_1_1", tr: "Bu yükseklikte rüzgâr çok sert… haritayı sıkı tutmalıyım—" },
                { t: 2.6, d: 1.3, kim: "bulut", id: "s6_1_2", tr: "^EYVAH!^ Elimden uçtu— bütün notlarım gidiyor!" },
                { t: 4.1, d: 1.4, kim: "gunes", id: "s6_1_3", tr: "Merak etme, uçan kâğıt yakalamakta *üstümde* kimse yoktur!" }]
            },
            // P2: Güneş zıplayıp kaçırır; Kül haritayı havada yakalar, ters bakar, koru alıp haritayı Güneş'in kafasına bırakır!
            { muzik: "hk_gizem", sure: 8.4, kamera: { x: [[0, 530], [4.0, 500]], y: 330, z: [[0, 1.06], [4.2, 1.12]] },
              oyuncular: {
                bulut: { x: [[0, 310], [4.8, 310], [5.6, 380, "o"]], poz: [[0, "sasir"], [4.8, "bekle"]], ifade: [[0, "saskin"], [5.2, "mutlu"]], bak: [[0, 1]] },
                gunes: { x: [[0, 650], [1.6, 560, "o"], [3.4, 560], [4.1, 610, "o"]], poz: [[0, "hop"], [1.8, "dus"], [4.2, "sasir"]], ifade: [[0, "sevinc"], [1.8, "saskin"], [4.4, "mutlu"]], bak: [[0, 1], [4.2, -1]] }
              },
              golge: { x: [[0, 960], [2.0, 760, "o"], [3.5, 570, "o"], [4.8, 990, "i"]], y: [[0, 190], [2.0, 270, "o"], [3.5, 310, "o"], [4.8, 250]], r: [[0, 50]],
                a: [[0, 0], [1.3, 0], [1.6, .95], [4.65, .95], [4.85, 0]], ifade: [[0, "merak"], [2.4, "sevinc"], [3.6, "yaramaz"]], bak: [[0, -1], [4.0, 1]], parla: [[0, 0], [2.1, 1]], kol: [[0, 0], [2.2, 1], [3.8, 0]] },
              ani: { x: [[0, 770], [2.05, 760]], y: [[0, 235], [2.1, 280, "i"]], a: [[0, 1], [2.08, 1], [2.14, 0]] },
              olay: [{ t: 1.85, tur: "sicra", x: 560, y: 505 }, { t: 2.1, tur: "yut", x: 760, y: 280 }, { t: 3.4, tur: "kikir", x: 570, y: 290 }],
              soz: [{ t: .4, d: 1.1, kim: "gunes", id: "s6_2_1", tr: "Yakaladım— yok, *kaydım!* Yere yapıştım!" },
                { t: 2.4, d: 1.2, kim: "golge", id: "s6_2_2", tr: "~…bu çizgiler… ne güzel… al, düşmesin…~", ton: "fisilti" },
                { t: 4.2, d: 1.6, kim: "gunes", id: "s6_2_3", tr: "Dur bir saniye… koru kaptı ama haritayı *tam kafama* bıraktı!" },
                { t: 6.1, d: 1.6, kim: "bulut", id: "s6_2_4", tr: "Uçuruma düşmesine izin vermedi… Hadi, altıncı koru geri alalım!" }]
            },
            // P3 ödül: Bulut haritanın boş köşesinde Kül'ün bıraktığı minik kül izini fark eder
            { muzik: "hk_zafer", sure: 7.4, kamera: { x: [[0, 480], [3.5, 420]], y: 375, z: [[0, 1.05], [3.5, 1.14]] },
              oyuncular: {
                bulut: { x: [[0, 380]], poz: [[0, "harita"], [3.4, "sevin"]], ifade: [[0, "saskin"], [3.4, "mutlu"]], bak: [[0, 1]] },
                gunes: { x: [[0, 620]], poz: [[0, "hop"], [3.2, "bekle"]], ifade: [[0, "sevinc"], [3.4, "saskin"]], bak: [[0, -1]] }
              },
              ani: { x: [[0, 500], [.8, 490]], y: [[0, 410], [.8, 290, "o"], [1.2, 340]], a: [[0, 0], [.1, 1], [1.15, 1], [1.25, 0]] },
              olay: [{ t: 1.2, tur: "parilti", x: 490, y: 340 }],
              soz: [{ t: 1.3, d: 1.6, kim: "bulut", id: "s6_3_1", tr: "Bak şu köşeye… haritada minik bir *kül izi* bırakmış. Bir yıldız çizmeye çalışmış!" },
                { t: 3.3, d: 1.5, kim: "gunes", id: "s6_3_2", tr: "Bence bu hayalet bizimle *oyun* oynuyor. Bir dahakine ben onu korkutacağım!" },
                { t: 5.1, d: 1.5, kim: "bulut", id: "s6_3_3", tr: "Lütfen sütunlara çarpmadan yap bunu… yedinci oda bizi bekliyor." }]
            }
          ]
        },
        7: {
          ani: { ad: "Karanlık Oyun", ikon: "soru" }, dekor: "salon",
          p: [
            // P1: Güneş bu sefer hayaleti korkutmaya kararlı; sessizce pusu kurarlar
            { muzik: "hk_yanki", sure: 5.8, kamera: { x: [[0, 480], [2.6, 520]], y: 330, z: [[0, 1.04], [2.6, 1.12]] },
              oyuncular: {
                bulut: { x: [[0, 320]], poz: [[0, "egil"]], ifade: [[0, "saskin"], [2.8, "mutlu"]], bak: [[0, 1]] },
                gunes: { x: [[0, 640]], poz: [[0, "comel"]], ifade: [[0, "kararli"]], bak: [[0, -1]] }
              },
              ani: { x: [[0, 500]], y: [[0, 245]], a: [[0, 1]] },
              soz: [{ t: .6, d: 1.6, kim: "gunes", id: "s7_1_1", tr: "Şşşt… fenerler titredi. Bu sefer *biz* onu korkutacağız!" },
                { t: 2.5, d: 1.5, kim: "bulut", id: "s7_1_2", tr: "Bu fikir hiç güvenli gelmiyor… hem arkandan biri yaklaşıyor." },
                { t: 4.1, d: 1.2, kim: "gunes", id: "s7_1_3", tr: "Hazır ol… üüüç… ikiii…" }]
            },
            // P2: Güneş "BÖÖÖ!" diye Mürekkep'i zıplatır; Kül arkadan taklit edip koru kapar!
            { muzik: "hk_gizem", sure: 8.6, kamera: { x: [[0, 500], [2.8, 560], [5.8, 500]], y: 330, z: [[0, 1.08], [2.8, 1.15], [6.2, 1.04]] },
              oyuncular: {
                bulut: { x: [[0, 320], [3.6, 320], [4.4, 370, "o"]], poz: [[0, "sasir"], [3.6, "sevin"]], ifade: [[0, "saskin"], [3.8, "sevinc"]], bak: [[0, 1]] },
                gunes: { x: [[0, 640], [1.0, 560, "o"], [4.0, 560], [4.8, 630, "o"]], poz: [[0, "seslen"], [1.6, "sasir"], [4.2, "bekle"]], ifade: [[0, "sevinc"], [1.8, "saskin"], [4.4, "utangac"]], bak: [[0, -1], [3.4, 1]] }
              },
              murekkep: { tas: 1, r: 36, x: [[0, 440], [1.2, 440], [1.8, 220, "o"]], y: [[0, 470], [1.1, 300, "o"], [1.6, 470, "i"]], a: [[0, 1]], ifade: [[0, "saskin"], [1.1, "telas"], [5.6, "kizgin"]], bak: [[0, 1]], poz: [[0, ""], [1.1, "kollar"], [5.5, "isaret"]] },
              golge: { x: [[0, 960], [2.6, 960], [3.3, 520, "o"], [4.5, 980, "i"]], y: [[0, 210], [3.3, 310, "o"], [4.5, 290]], r: [[0, 50]],
                a: [[0, 0], [2.5, 0], [2.8, .95], [4.35, .95], [4.55, 0]], ifade: [[0, "yaramaz"], [3.4, "sevinc"]], bak: [[0, -1], [3.8, 1]], parla: [[0, 0], [3.35, 1]], kol: [[0, 0], [3.1, 1], [3.9, 0]] },
              ani: { x: [[0, 500], [3.3, 515]], y: [[0, 245], [3.35, 310, "i"]], a: [[0, 1], [3.32, 1], [3.38, 0]] },
              olay: [{ t: 1.05, tur: "sicra", x: 440, y: 495 }, { t: 3.35, tur: "yut", x: 515, y: 310 }, { t: 3.7, tur: "kikir", x: 640, y: 290 }],
              soz: [{ t: .3, d: 1.1, kim: "gunes", id: "s7_2_1", tr: "^BÖÖÖ!^ YAKALADIM SENİ— ay, *Mürekkep?!*" },
                { t: 1.6, d: 1.2, kim: "murekkep", id: "s7_2_2", tr: "^HOKKAM DÖKÜLDÜ!^ Kalbim yerinden çıkıyordu— ne yapıyorsunuz siz?!", ton: "telas" },
                { t: 3.4, d: .9, kim: "golge", id: "s7_2_3", tr: "~…bööö… hi hi…~", ton: "fisilti" },
                { t: 5.2, d: 1.7, kim: "bulut", id: "s7_2_4", tr: "Sen Mürekkep'i korkuturken o *bizi* korkutup yedinci koru kaptı!" }]
            },
            // P3 ödül: kor geri döner; Kül kemerden el sallar
            { muzik: "hk_zafer", sure: 7.2, kamera: { x: [[0, 500], [3.4, 540]], y: 375, z: [[0, 1.05], [3.4, 1.12]] },
              oyuncular: {
                bulut: { x: [[0, 360]], poz: [[0, "sevin"], [3.6, "bekle"]], ifade: [[0, "sevinc"], [3.8, "mutlu"]], bak: [[0, 1]] },
                gunes: { x: [[0, 620]], poz: [[0, "hop"], [3.6, "sasir"]], ifade: [[0, "sevinc"], [3.8, "saskin"]], bak: [[0, -1], [3.8, 1]] }
              },
              ani: { x: [[0, 500], [.8, 490]], y: [[0, 410], [.8, 290, "o"], [1.2, 340]], a: [[0, 0], [.1, 1], [1.15, 1], [1.25, 0]] },
              golge: { x: [[0, 960], [3.4, 960], [3.9, 825, "o"], [6.2, 825], [6.6, 990, "i"]], y: [[0, 390]], r: [[0, 46]], a: [[0, 0], [3.4, 0], [3.7, .92], [6.25, .92], [6.65, 0]],
                ifade: [[0, "sevinc"]], bak: [[0, -1], [6.2, 1]], kol: [[0, 0], [4.0, 1], [5.8, 0]], parla: [[0, 0]] },
              olay: [{ t: 1.2, tur: "parilti", x: 490, y: 340 }],
              soz: [{ t: 1.3, d: 1.5, kim: "gunes", id: "s7_3_1", tr: "Yedinci kor tamam! Mürekkep hâlâ köşede mürekkebini topluyor." },
                { t: 3.9, d: 1.0, kim: "golge", id: "s7_3_2", tr: "~…oyun… güzel…~", ton: "fisilti" },
                { t: 5.2, d: 1.5, kim: "bulut", id: "s7_3_3", tr: "Bize *el salladı*! Artık bizden kaçmıyor, sadece oyunu sürdürüyor." }]
            }
          ]
        },
        8: {
          ani: { ad: "İki Adım Önde", ikon: "el" }, dekor: "kopru",
          p: [
            // P1: İkili ilk kez tam uyumla plan yapar: Bulut zamanlar, Güneş atlar!
            { muzik: "hk_gorev", sure: 6.0, kamera: { x: [[0, 460], [2.6, 520]], y: 330, z: [[0, 1.02], [2.8, 1.1]] },
              oyuncular: {
                bulut: { x: [[0, 320]], poz: [[0, "harita"], [3.8, "bekle"]], ifade: [[0, "kararli"]], bak: [[0, 1]] },
                gunes: { x: [[0, 620]], poz: [[0, "bekle"], [1.8, "hop"]], ifade: [[0, "sevinc"], [3.8, "kararli"]], bak: [[0, -1]] }
              },
              ani: { x: [[0, 770]], y: [[0, 240]], a: [[0, 1]] },
              soz: [{ t: .6, d: 1.6, kim: "gunes", id: "s8_1_1", tr: "Üç… iki… bir… tamam, bu sefer *senin* işaretini bekliyorum!" },
                { t: 2.5, d: 1.5, kim: "bulut", id: "s8_1_2", tr: "Bir saniye, kafamda çiziyorum… tamam! Rüzgâr dinince *sola* atla!" },
                { t: 4.2, d: 1.3, kim: "gunes", id: "s8_1_3", tr: "Anlaştık! Bu sefer hayalet bizi şaşırtamayacak!" }]
            },
            // P2: İkili harika koordine olur; Kül araya girince şaşırır, koru zar zor kapıp siste yuvarlanır!
            { muzik: "hk_gizem", sure: 8.0, kamera: { x: [[0, 500], [3.6, 560], [6.0, 500]], y: 330, z: [[0, 1.06], [3.8, 1.12]] },
              oyuncular: {
                bulut: { x: [[0, 320], [1.6, 460, "o"], [5.0, 460]], poz: [[0, "bekle"], [1.7, "hop"], [3.4, "sevin"]], ifade: [[0, "kararli"], [3.4, "sevinc"]], bak: [[0, 1]] },
                gunes: { x: [[0, 620], [1.6, 700, "o"], [3.6, 620, "o"]], poz: [[0, "hop"], [2.2, "sevin"], [3.8, "bekle"]], ifade: [[0, "sevinc"], [3.8, "kararli"]], bak: [[0, 1], [4.2, -1]] }
              },
              golge: { x: [[0, 980], [1.5, 980], [2.4, 770, "o"], [3.3, 620, "o"], [4.4, 990, "i"]], y: [[0, 170], [2.4, 290, "o"], [3.3, 440, "o"], [4.4, 340]], r: [[0, 48]],
                a: [[0, 0], [1.45, 0], [1.7, .95], [4.25, .95], [4.45, 0]], ifade: [[0, "yaramaz"], [2.7, "saskin"], [3.5, "mahcup"]], bak: [[0, -1], [3.6, 1]], parla: [[0, 0], [2.5, 1]], egil: [[0, 0], [3.3, -.35], [4.2, .2]] },
              ani: { x: [[0, 770], [2.45, 770]], y: [[0, 240], [2.5, 290, "i"]], a: [[0, 1], [2.48, 1], [2.54, 0]] },
              olay: [{ t: 2.5, tur: "yut", x: 770, y: 290 }, { t: 3.3, tur: "sicra", x: 620, y: 495 }],
              soz: [{ t: .4, d: 1.1, kim: "bulut", id: "s8_2_1", tr: "*ŞİMDİ!* Köprü sabit, atla!" },
                { t: 2.6, d: 1.1, kim: "golge", id: "s8_2_2", tr: "~…ah! nasıl… anlaştınız?…~", ton: "fisilti" },
                { t: 4.4, d: 1.6, kim: "gunes", id: "s8_2_3", tr: "Gördün mü?! Az daha yakalıyorduk— sendeleyip sise daldı!" },
                { t: 6.2, d: 1.4, kim: "bulut", id: "s8_2_4", tr: "Birlikte hareket edince *iki adım öndeyiz*. Sekizinci koru alalım!" }]
            },
            // P3 ödül: İlk gerçek beşlik! Kül gölgeden havaya tek başına beşlik çakmayı dener
            { muzik: "hk_zafer", sure: 7.6, kamera: { x: [[0, 490], [3.8, 560]], y: 375, z: [[0, 1.06], [3.8, 1.14]] },
              oyuncular: {
                bulut: { x: [[0, 420]], poz: [[0, "bekle"], [1.4, "cakR"], [3.2, "sevin"]], ifade: [[0, "mutlu"], [1.4, "sevinc"]], bak: [[0, 1]] },
                gunes: { x: [[0, 560]], poz: [[0, "bekle"], [1.4, "cakL"], [3.2, "sevin"]], ifade: [[0, "mutlu"], [1.4, "sevinc"]], bak: [[0, -1], [4.8, 1]] }
              },
              ani: { x: [[0, 490], [.8, 490]], y: [[0, 410], [.8, 285, "o"], [1.2, 335]], a: [[0, 0], [.1, 1], [1.15, 1], [1.25, 0]] },
              golge: { x: [[0, 960], [3.8, 960], [4.3, 825, "o"], [6.6, 825], [7.0, 990, "i"]], y: [[0, 470]], r: [[0, 46]], a: [[0, 0], [3.8, 0], [4.1, .9], [6.65, .9], [7.05, 0]],
                ifade: [[0, "merak"], [4.8, "mahcup"]], bak: [[0, -1], [6.6, 1]], kol: [[0, 0], [4.5, 1], [5.8, 0]], parla: [[0, 0]] },
              olay: [{ t: 1.2, tur: "parilti", x: 490, y: 335 }, { t: 1.72, tur: "cak", x: 490, y: 380 }],
              soz: [{ t: 1.6, d: 1.3, kim: "gunes", id: "s8_3_1", tr: "*ÇAK!* Harika ekip olduk, kabul et!" },
                { t: 3.1, d: 1.2, kim: "bulut", id: "s8_3_2", tr: "İtiraf ediyorum… seninle koşmak eğlenceliymiş." },
                { t: 4.8, d: 1.1, kim: "golge", id: "s8_3_3", tr: "~…çak… kimse… yok…~", ton: "fisilti" },
                { t: 6.1, d: 1.2, kim: "bulut", id: "s8_3_4", tr: "Gördün mü? Havaya *tek başına* beşlik çakmaya çalıştı…" }]
            }
          ]
        },
        9: {
          ani: { ad: "Silgi İzi", ikon: "kalp" }, dekor: "sunak",
          p: [
            // P1: Sunakta silinmiş eski bir sayfa bulurlar — dramatik ironi dorukta!
            { muzik: "hk_yanki", sure: 6.4, kamera: { x: [[0, 480], [2.8, 500]], y: 335, z: [[0, 1.02], [2.8, 1.14]] },
              oyuncular: {
                bulut: { x: [[0, 350]], poz: [[0, "comel"], [2.2, "harita"]], ifade: [[0, "saskin"], [2.4, "uzgun"]], bak: [[0, 1]] },
                gunes: { x: [[0, 640]], poz: [[0, "bekle"], [3.6, "sasir"]], ifade: [[0, "mutlu"], [3.6, "saskin"]], bak: [[0, -1]] }
              },
              ani: { x: [[0, 500]], y: [[0, 255]], a: [[0, 1]] },
              soz: [{ t: .8, d: 1.8, kim: "bulut", id: "s9_1_1", tr: "Dur… yerde yırtık bir arşiv sayfası var. Üstü *silgiyle* kazınmış." },
                { t: 2.9, d: 1.6, kim: "gunes", id: "s9_1_2", tr: "Baksana, kenarları kül renginde! Bunu kim neden silmiş?" },
                { t: 4.7, d: 1.3, kim: "bulut", id: "s9_1_3", tr: "Bu el yazısı… *Mürekkep'in* el yazısı!" }]
            },
            // P2: Mürekkep donakalır; Kül titreyerek belirir ("…benim… sayfam…") ve 9. koru alıp son kapıya kaçar
            { muzik: "hk_gizem", sure: 9.0, kamera: { x: [[0, 500], [4.2, 520]], y: 335, z: [[0, 1.08], [3.6, 1.18], [6.4, 1.06]] },
              oyuncular: {
                bulut: { x: [[0, 350]], poz: [[0, "harita"], [3.8, "sasir"]], ifade: [[0, "kararli"], [3.8, "uzgun"]], bak: [[0, 1]] },
                gunes: { x: [[0, 640]], poz: [[0, "bekle"], [3.8, "sasir"]], ifade: [[0, "saskin"], [4.0, "kararli"]], bak: [[0, -1], [4.2, 0]] }
              },
              murekkep: { tas: 1, r: 35, x: [[0, 150], [1.0, 230, "o"]], y: [[0, 470]], a: [[0, 1]], ifade: [[0, "telas"], [4.4, "saskin"]], bak: [[0, 1]], poz: [[0, "kollar"], [3.6, ""]] },
              golge: { x: [[0, 500], [5.2, 500], [6.2, 990, "i"]], y: [[0, 120], [2.4, 340, "o"], [5.2, 340], [6.2, 260]], r: [[0, 54], [6.2, 34]],
                a: [[0, 0], [1.6, 0], [2.1, .95], [6.0, .95], [6.25, 0]], ifade: [[0, "mahcup"], [3.6, "merak"]], bak: [[0, -1], [5.3, 1]], parla: [[0, 0], [5.1, 1]], kol: [[0, 0], [2.6, 1], [5.4, 0]] },
              ani: { x: [[0, 500]], y: [[0, 255], [5.0, 255], [5.25, 340, "i"]], a: [[0, 1], [5.22, 1], [5.28, 0]] },
              olay: [{ t: 2.1, tur: "korku", x: 500, y: 340 }, { t: 5.25, tur: "yut", x: 500, y: 340 }],
              soz: [{ t: .4, d: 1.5, kim: "murekkep", id: "s9_2_1", tr: "^O-onu nereden buldunuz?!^ Eski bir taslak o, verin bana!", ton: "telas" },
                { t: 2.6, d: 1.4, kim: "golge", id: "s9_2_2", tr: "~…o sayfa… benimdi… neden sildin?…~", ton: "fisilti" },
                { t: 4.3, d: 1.5, kim: "murekkep", id: "s9_2_3", tr: "B-ben sadece temiz bir arşiv istedim! *Kusurlu* anılar kitaba uymaz!" },
                { t: 6.4, d: 1.7, kim: "gunes", id: "s9_2_4", tr: "Dokuzuncu korla kapıya gitti! Bize her şeyi anlatacaksın, Mürekkep!" }]
            },
            // P3 ödül: 9. kor döner; son 1 kor ve büyük kapı kaldı
            { muzik: "hk_zafer", sure: 7.4, kamera: { x: [[0, 500]], y: 375, z: [[0, 1.06], [3.6, 1.14]] },
              oyuncular: {
                bulut: { x: [[0, 360]], poz: [[0, "harita"]], ifade: [[0, "kararli"]], bak: [[0, 1]] },
                gunes: { x: [[0, 640]], poz: [[0, "bekle"], [3.4, "hop"]], ifade: [[0, "kararli"], [3.6, "sevinc"]], bak: [[0, -1]] }
              },
              ani: { x: [[0, 500], [.8, 500]], y: [[0, 410], [.8, 285, "o"], [1.2, 335]], a: [[0, 0], [.1, 1], [1.15, 1], [1.25, 0]] },
              murekkep: { tas: 1, r: 35, x: [[0, 500]], y: [[0, 470]], a: [[0, 1]], ifade: [[0, "telas"]], bak: [[0, 0]], poz: [[0, ""]] },
              olay: [{ t: 1.2, tur: "parilti", x: 500, y: 335 }],
              soz: [{ t: 1.4, d: 1.7, kim: "bulut", id: "s9_3_1", tr: "Dokuz kor tamamlandı… Tapınağın büyük kapısı uğulduyor." },
                { t: 3.4, d: 1.7, kim: "gunes", id: "s9_3_2", tr: "Son bir kor kaldı. Bu sefer hem koru alacağız hem *Kül'le* konuşacağız!" },
                { t: 5.3, d: 1.5, kim: "murekkep", id: "s9_3_3", tr: "Tamam… tamam… büyük kapı açılıyor. *Son oda* önümüzde!" }]
            }
          ]
        },
        10: {
          ani: { ad: "Onuncu Kor", ikon: "yildiz" }, dekor: "tapinak",
          p: [
            // P1: Büyük Obsidyen Kapı'ya dönüş! 9 rün altın alevle parlıyor; sadece en tepedeki 10. rün karanlık!
            { muzik: "hk_senlik", sure: 6.2, kamera: { x: [[0, 460], [2.8, 500]], y: 330, z: [[0, .98], [3.0, 1.08]] },
              oyuncular: {
                bulut: { x: [[0, 320]], poz: [[0, "harita"], [2.6, "sevin"]], ifade: [[0, "sevinc"]], bak: [[0, 1]] },
                gunes: { x: [[0, 680]], poz: [[0, "hop"], [2.8, "bekle"]], ifade: [[0, "sevinc"]], bak: [[0, -1]] }
              },
              ani: { x: [[0, 500]], y: [[0, 220]], a: [[0, 1]] },
              soz: [{ t: .8, d: 1.7, kim: "gunes", id: "s10_1_1", tr: "Baksana— kemerdeki *dokuz rün* alev alev yanıyor! Sadece en tepedeki kaldı!" },
                { t: 2.8, d: 1.6, kim: "bulut", id: "s10_1_2", tr: "Onuncu kor tam kapının üstünde… ama gölge yine burada." },
                { t: 4.6, d: 1.2, kim: "gunes", id: "s10_1_3", tr: "Bu sefer korkutmaya gelmemiş… *bak!*" }]
            },
            // P2: Kül son koru göğsüne bastırır; kapı gürleyince panikleyip içeri süzülür!
            { muzik: "hk_gizem", sure: 8.6, kamera: { x: [[0, 500], [4.4, 520]], y: 330, z: [[0, 1.06], [3.2, 1.18], [5.8, 1.04]] },
              oyuncular: {
                bulut: { x: [[0, 320], [5.6, 320], [6.4, 410, "o"]], poz: [[0, "bekle"], [4.8, "sasir"], [6.2, "harita"]], ifade: [[0, "uzgun"], [4.8, "saskin"], [6.2, "kararli"]], bak: [[0, 1]] },
                gunes: { x: [[0, 680], [5.6, 680], [6.4, 590, "o"]], poz: [[0, "bekle"], [4.8, "sasir"], [6.2, "hop"]], ifade: [[0, "uzgun"], [4.8, "saskin"], [6.2, "kararli"]], bak: [[0, -1]] }
              },
              golge: { x: [[0, 500], [4.8, 500], [5.6, 500]], y: [[0, 120], [1.8, 290, "o"], [4.8, 290], [5.6, 465, "i"]], r: [[0, 56], [5.6, 26]],
                a: [[0, 0], [.5, 0], [1.0, .96], [5.45, .96], [5.65, 0]], ifade: [[0, "mahcup"], [4.8, "saskin"]], bak: [[0, 0]], parla: [[0, 0], [2.4, 1]], kol: [[0, 0], [2.0, 1], [5.0, 1], [5.4, 0]], arka: 5.45 },
              ani: { x: [[0, 500]], y: [[0, 220], [2.2, 220], [2.6, 290, "i"]], a: [[0, 1], [2.58, 1], [2.64, 0]] },
              olay: [{ t: 2.6, tur: "yut", x: 500, y: 290 }, { t: 4.85, tur: "korku", x: 500, y: 340 }],
              soz: [{ t: 1.4, d: 1.6, kim: "golge", id: "s10_2_1", tr: "~…lütfen… sadece bir dakika daha sıcak kalayım…~", ton: "fisilti" },
                { t: 3.3, d: 1.4, kim: "bulut", id: "s10_2_2", tr: "Sana söz veriyoruz *Kül*— seni kimsenin silmesine izin vermeyeceğiz!" },
                { t: 5.0, d: 1.2, kim: "golge", id: "s10_2_3", tr: "~…kapı… çok gürültülü…~", ton: "fisilti" },
                { t: 6.4, d: 1.7, kim: "gunes", id: "s10_2_4", tr: "Son koru alıp içeri süzüldü! Hadi— 1. bölümü *birlikte* kapatalım!" }]
            },
            // P3 1. BÖLÜM FİNALİ: 10/10 rün alev alev yanar! Beşlik, haritaya ilk yıldız, Mürekkep'in damgası ve Kül'ün sıcak vedası!
            { muzik: "hk_zafer", sure: 9.2, kamera: { x: [[0, 500], [4.0, 520], [7.0, 500]], y: 360, z: [[0, 1.02], [4.0, 1.12], [7.0, 1.04]] },
              oyuncular: {
                bulut: { x: [[0, 390]], poz: [[0, "sevin"], [2.0, "cakR"], [4.0, "harita"]], ifade: [[0, "sevinc"]], bak: [[0, 1]] },
                gunes: { x: [[0, 580]], poz: [[0, "sevin"], [2.0, "cakL"], [4.2, "hop"]], ifade: [[0, "sevinc"]], bak: [[0, -1], [6.4, 1]] }
              },
              ani: { x: [[0, 500], [.9, 500]], y: [[0, 420], [.9, 210, "o"], [1.25, 250]], a: [[0, 0], [.1, 1], [1.2, 1], [1.3, 0]] },
              murekkep: { tas: 1, r: 36, x: [[0, 210]], y: [[0, 470]], a: [[0, 1]], ifade: [[0, "mutlu"], [5.8, "saskin"]], bak: [[0, 1]], poz: [[0, "yaz"], [4.6, ""]] },
              cizim: [{ t: 3.6, d: 1.4, tur: "tik", x: 500, y: 215, s: 68 }],
              golge: { x: [[0, 960], [5.6, 960], [6.2, 825, "o"], [8.4, 825], [8.9, 1000, "i"]], y: [[0, 355]], r: [[0, 50]], a: [[0, 0], [5.6, 0], [5.9, .95], [8.5, .95], [8.95, 0]],
                ifade: [[0, "sevinc"]], bak: [[0, -1], [8.4, 1]], kol: [[0, 0], [6.3, 1], [8.0, 0]], parla: [[0, .65]] },
              olay: [{ t: 1.25, tur: "parilti", x: 500, y: 250 }, { t: 2.32, tur: "cak", x: 485, y: 380 }],
              soz: [{ t: 1.4, d: 1.6, kim: "gunes", id: "s10_3_1", tr: "*ONUNCU KOR TAMAM!* Bütün rünler yandı— tapınak ışıl ışıl!" },
                { t: 3.3, d: 1.8, kim: "murekkep", id: "s10_3_2", tr: "İnanılmaz! 1. Bölüm eksiksiz kapandı… *Eski Tapınak* arşivlendi!" },
                { t: 5.3, d: 1.4, kim: "bulut", id: "s10_3_3", tr: "Haritama ilk yıldızı çizdim. Bak… *Kül* bizi izliyor." },
                { t: 7.0, d: 1.8, kim: "golge", id: "s10_3_4", tr: "~…teşekkür… ederim… sonraki… kapıda… görüşürüz…~", ton: "fisilti" }]
            }
          ]
        }
      };
      var SAYFA_DUNYA = { ad: "1. Bölüm · Eski Tapınak", sayfa: 10 };
      function sayfaAl(no) {
        if (!no || no < 1 || no > 200) return null;
        if (SAYFA_BETIK[no]) return SAYFA_BETIK[no];
        if (typeof sayfaUret === "function") { var u = sayfaUret(no); if (u) { SAYFA_BETIK[no] = u; return u; } }
        return null;
      }

      // ---- düzen: yatayda üstte iki panel + altta geniş panel; dikeyde alt alta (webtoon gibi) ----
      function sayfaDuzen(W, H) {
        if (W / H < 1) return { PW: 900, PH: 2290, r: [[30, 90, 840, 700], [30, 814, 840, 700], [30, 1538, 840, 700]] };
        return { PW: 1600, PH: 1000, r: [[40, 84, 748, 452], [812, 84, 748, 452], [40, 560, 1520, 404]] };
      }
      function sayfaGenis(r, m) { return [r[0] - m, r[1] - m, r[2] + m * 2, r[3] + m * 2]; }
      function sayfaKarisik(a, b, k) { return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k, a[3] + (b[3] - a[3]) * k]; }
      function sayfaHash(i) { var s = Math.sin(i * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); }

      // ---- dekor (panel düzlemi 1000×600, zemin 520) ----
      function sayfaMesale(x, X, Y, t, s) {
        var fl = Math.sin(t * 13 + X) * .5 + Math.sin(t * 7.3 + X * .3) * .5;
        var g = x.createRadialGradient(X, Y - 20, 4, X, Y - 20, 150 * s); g.addColorStop(0, "rgba(255,190,100,.42)"); g.addColorStop(1, "rgba(255,140,60,0)");
        x.fillStyle = g; x.fillRect(X - 150 * s, Y - 170 * s, 300 * s, 300 * s);
        x.fillStyle = "#4a3426"; x.fillRect(X - 6 * s, Y - 6 * s, 12 * s, 34 * s); x.fillStyle = "#6b4a34"; x.fillRect(X - 10 * s, Y - 10 * s, 20 * s, 8 * s);
        x.fillStyle = "#ff8a2a"; x.beginPath(); x.moveTo(X - 10 * s, Y - 10 * s); x.quadraticCurveTo(X - 12 * s, Y - 30 * s, X + fl * 4 * s, Y - (46 + fl * 6) * s); x.quadraticCurveTo(X + 12 * s, Y - 28 * s, X + 10 * s, Y - 10 * s); x.fill();
        x.fillStyle = "#ffe08a"; x.beginPath(); x.moveTo(X - 5 * s, Y - 11 * s); x.quadraticCurveTo(X - 5 * s, Y - 24 * s, X + fl * 2 * s, Y - (32 + fl * 4) * s); x.quadraticCurveTo(X + 6 * s, Y - 22 * s, X + 5 * s, Y - 11 * s); x.fill();
        // Dead Cells tarzı meşaleden yükselen canlı kor kıvılcımları
        for (var ei = 0; ei < 4; ei += 1) {
          var ep = (t * (1.1 + ei * .25) + ei * .37 + X * .01) % 1;
          var ex2 = X + Math.sin(t * 5 + ei * 2.4) * 11 * s * ep, ey2 = Y - 22 * s - ep * 68 * s;
          x.fillStyle = "rgba(255," + Math.round(215 - ep * 110) + ",80," + ((1 - ep) * .85).toFixed(2) + ")";
          x.beginPath(); x.arc(ex2, ey2, (2.4 - ep * 1.4) * s, 0, 7); x.fill();
        }
      }
      function sayfaTaslar(x, X0, Y0, X1, Y1, h, renk, tohum) {
        for (var y = Y0, row = 0; y < Y1; y += h, row += 1) {
          var w = h * 1.9, off = row % 2 ? w * .5 : 0;
          for (var X = X0 - off, i = 0; X < X1; X += w, i += 1) {
            var hs = sayfaHash(tohum + row * 31 + i), k = hs * .16 - .08;
            var bx2 = Math.max(X0, X) + 2, by2 = y + 2, bw2 = Math.min(X1, X + w) - bx2 - 2, bh2 = Math.min(h, Y1 - y) - 4;
            if (bw2 <= 4 || bh2 <= 4) continue;
            x.fillStyle = hdShade(renk, k); x.fillRect(bx2, by2, bw2, bh2);
            // Machinarium el cizimi tas dokusu: pas/is lekesi + murekkep kontur catlagi + capraz kalem taramasi
            if (hs > .68) {
              x.fillStyle = hs > .84 ? "rgba(130,82,42,.2)" : "rgba(18,12,8,.18)";
              x.fillRect(bx2 + 2, by2 + 2, bw2 - 4, bh2 - 4);
            }
            x.strokeStyle = "rgba(18,12,8,.34)"; x.lineWidth = 1.1;
            x.beginPath(); x.moveTo(bx2 + 1, by2 + 1); x.lineTo(bx2 + bw2 - 1, by2 + (hs - .5) * 3); x.lineTo(bx2 + bw2 - 1, by2 + bh2 - 1); x.stroke();
            if (((row + i) % 4) === 0) sayfaTaramaCiz(x, bx2 + 3, by2 + 3, bw2 * .48, bh2 - 6, 6, "rgba(22,14,8,.22)", .75);
          }
        }
      }
      function sayfaSutun(x, X, Y0, Y1, w, renk) {
        x.fillStyle = hdShade(renk, -.25); x.fillRect(X - w / 2 - 10, Y0 - 18, w + 20, 18); x.fillRect(X - w / 2 - 10, Y1 - 16, w + 20, 16);
        var g = x.createLinearGradient(X - w / 2, 0, X + w / 2, 0); g.addColorStop(0, hdShade(renk, .1)); g.addColorStop(.5, renk); g.addColorStop(1, hdShade(renk, -.35));
        x.fillStyle = g; x.fillRect(X - w / 2, Y0, w, Y1 - Y0 - 16);
        x.strokeStyle = "rgba(0,0,0,.12)"; x.lineWidth = 2; for (var i = 1; i < 4; i += 1) { x.beginPath(); x.moveTo(X - w / 2 + w * i / 4, Y0); x.lineTo(X - w / 2 + w * i / 4, Y1 - 16); x.stroke(); }
      }
      function sayfaSarmasik(x, X, Y, n, t) {
        x.strokeStyle = "#3f7a3a"; x.lineWidth = 4; x.beginPath(); x.moveTo(X, Y);
        for (var i = 1; i <= n; i += 1) x.lineTo(X + Math.sin(i * 1.3 + t * 1.2) * 6, Y + i * 22);
        x.stroke(); x.fillStyle = "#58a04e";
        for (var j = 1; j <= n; j += 1) { x.beginPath(); x.ellipse(X + Math.sin(j * 1.3 + t * 1.2) * 6 + (j % 2 ? 8 : -8), Y + j * 22 - 6, 8, 5, j % 2 ? .5 : -.5, 0, 7); x.fill(); }
      }
      function sayfaKapi(x, X, Y, w, h, t) {
        var g = x.createLinearGradient(0, Y - h, 0, Y); g.addColorStop(0, "#0c0816"); g.addColorStop(1, "#1d1428");
        x.fillStyle = g; x.beginPath(); x.moveTo(X - w / 2, Y); x.lineTo(X - w / 2, Y - h + w / 2); x.arc(X, Y - h + w / 2, w / 2, Math.PI, 0); x.lineTo(X + w / 2, Y); x.fill();
        x.strokeStyle = "#8a6d52"; x.lineWidth = 8; x.stroke();
        // içeride uzak labirent: iki solgun duvar çizgisi
        x.strokeStyle = "rgba(170,140,220," + (.12 + .05 * Math.sin(t * 2)) + ")"; x.lineWidth = 3; x.beginPath(); x.moveTo(X - w * .3, Y - h * .35); x.lineTo(X + w * .1, Y - h * .35); x.lineTo(X + w * .1, Y - h * .55); x.stroke();
      }
      // Machinarium tarzi sepia eskiz + suluboya yikama + capraz kalem taramasi yardimcilari
      function sayfaTaramaCiz(x, rx, ry, rw, rh, adim, col, a) {
        x.save(); x.beginPath(); x.rect(rx, ry, rw, rh); x.clip();
        x.strokeStyle = col || "rgba(43,30,21,.22)"; x.lineWidth = Math.max(.8, (adim || 8) * .12); x.globalAlpha = a == null ? 1 : a;
        var st = Math.max(4, adim || 8);
        x.beginPath();
        for (var i = -rh; i < rw + rh; i += st) { x.moveTo(rx + i, ry); x.lineTo(rx + i - rh * .75, ry + rh); }
        x.stroke(); x.restore();
      }
      function sayfaBantCiz(x, cx, cy, w, h, aci) {
        x.save(); x.translate(cx, cy); x.rotate(aci || -.35);
        x.fillStyle = "rgba(42,26,12,.22)";
        x.fillRect(-w / 2 + 1.5, -h / 2 + 2, w, h);
        x.fillStyle = "rgba(218,188,120,.78)";
        x.beginPath();
        x.moveTo(-w / 2, -h / 2); x.lineTo(w / 2, -h / 2);
        for (var ri = 0; ri < 4; ri += 1) x.lineTo(w / 2 - (ri % 2 ? 2.5 : 0), -h / 2 + h * (ri + .5) / 4);
        x.lineTo(w / 2, h / 2); x.lineTo(-w / 2, h / 2);
        for (var li = 3; li >= 0; li -= 1) x.lineTo(-w / 2 + (li % 2 ? 2.5 : 0), -h / 2 + h * (li + .5) / 4);
        x.closePath(); x.fill();
        x.strokeStyle = "rgba(116,82,42,.42)"; x.lineWidth = 1; x.stroke();
        x.restore();
      }
      function sayfaDisliCiz(x, cx, cy, r, disSayisi, fill, stroke) {
        x.save(); x.translate(cx, cy);
        x.fillStyle = fill || "#2e2218"; x.strokeStyle = stroke || "#120c08"; x.lineWidth = 2.2;
        x.beginPath();
        for (var i = 0; i < disSayisi * 2; i += 1) {
          var a0 = (i * Math.PI) / disSayisi, rr = i % 2 === 0 ? r * 1.16 : r * .92;
          if (i === 0) x.moveTo(Math.cos(a0) * rr, Math.sin(a0) * rr);
          else x.lineTo(Math.cos(a0) * rr, Math.sin(a0) * rr);
        }
        x.closePath(); x.fill(); x.stroke();
        x.beginPath(); x.arc(0, 0, r * .48, 0, 7); x.stroke();
        x.fillStyle = stroke || "#120c08"; x.beginPath(); x.arc(0, 0, r * .16, 0, 7); x.fill();
        x.restore();
      }
      function sayfaMachinariumDoku(x, wn, tur, pal) {
        // 1) Steampunk/Machinarium cark dislilileri, kenar borulari, percinli demir cerceve ve asili lamba/kablolar
        x.save();
        sayfaDisliCiz(x, -10, 76, 68, 12, "rgba(42,30,20,.68)", "rgba(18,12,8,.78)");
        sayfaDisliCiz(x, 1020, 92, 74, 14, "rgba(42,30,20,.65)", "rgba(18,12,8,.78)");
        sayfaDisliCiz(x, 946, 56, 36, 9, "rgba(74,52,32,.6)", "rgba(18,12,8,.75)");
        x.strokeStyle = "#1b1410"; x.lineWidth = 14;
        x.beginPath(); x.moveTo(-40, 22); x.lineTo(1040, 22); x.stroke();
        x.strokeStyle = "rgba(196,144,88,.34)"; x.lineWidth = 3;
        x.beginPath(); x.moveTo(-40, 18); x.lineTo(1040, 18); x.stroke();
        [[36, "#4a3326", "#9a6c44"], [964, "#4a3326", "#9a6c44"]].forEach(function (bp) {
          x.fillStyle = bp[1]; x.fillRect(bp[0] - 9, -20, 18, 560);
          x.fillStyle = bp[2]; x.fillRect(bp[0] - 4, -20, 5, 560);
          x.strokeStyle = "#140e0a"; x.lineWidth = 2; x.strokeRect(bp[0] - 9, -20, 18, 560);
          [90, 250, 410].forEach(function (vy) {
            x.fillStyle = "#6e4e34"; x.fillRect(bp[0] - 14, vy - 7, 28, 14);
            x.strokeStyle = "#140e0a"; x.strokeRect(bp[0] - 14, vy - 7, 28, 14);
            x.fillStyle = "#d9a44e"; x.beginPath(); x.arc(bp[0], vy, 3.2, 0, 7); x.fill();
          });
        });
        // Asili kablolar + sol ustte sarkik sicak tungsten fener ampulu
        x.strokeStyle = "rgba(18,14,12,.68)"; x.lineWidth = 2.6;
        [[40, 32, 310, 88], [680, 24, 960, 74]].forEach(function (cb) {
          x.beginPath(); x.moveTo(cb[0], cb[1]); x.quadraticCurveTo((cb[0] + cb[2]) / 2, cb[3], cb[2], cb[1] + 14); x.stroke();
        });
        x.beginPath(); x.moveTo(190, -10); x.lineTo(190, 72); x.stroke();
        var blg = x.createRadialGradient(190, 82, 2, 190, 82, 74);
        blg.addColorStop(0, "rgba(255,212,126,.36)"); blg.addColorStop(1, "rgba(255,180,80,0)");
        x.fillStyle = blg; x.beginPath(); x.arc(190, 82, 74, 0, 7); x.fill();
        x.fillStyle = "#4c3828"; x.fillRect(184, 68, 12, 8);
        x.fillStyle = "#ffebb0"; x.strokeStyle = "#1e140c"; x.lineWidth = 1.6;
        x.beginPath(); x.arc(190, 84, 9, 0, 7); x.fill(); x.stroke();
        // 2) Machinarium eskitilmis tas catlaklari + yogun cift yonlu kalem taramasi + bakir basinc saati
        sayfaTaramaCiz(x, -80, 0, 210, 520, 9, "rgba(15,10,8,.34)", .9);
        sayfaTaramaCiz(x, 870, 0, 210, 520, 9, "rgba(15,10,8,.34)", .9);
        sayfaTaramaCiz(x, -80, 515, 1160, 140, 11, "rgba(10,8,6,.26)", .75);
        // Sol demir direk uzerinde kucuk analog basinc gostergesi
        x.save(); x.translate(64, 172);
        x.strokeStyle = "#1a110b"; x.lineWidth = 6; x.beginPath(); x.moveTo(-26, 0); x.lineTo(0, 0); x.stroke();
        x.fillStyle = "#5a4129"; x.strokeStyle = "#160e08"; x.lineWidth = 2.2;
        x.beginPath(); x.arc(0, 0, 20, 0, 7); x.fill(); x.stroke();
        x.fillStyle = "#ead8ae"; x.beginPath(); x.arc(0, 0, 14, 0, 7); x.fill(); x.stroke();
        for (var gi3 = 0; gi3 < 7; gi3 += 1) { var ga3 = Math.PI * .8 + gi3 * Math.PI * 1.4 / 6; x.strokeStyle = gi3 >= 5 ? "#a62e1e" : "#2b1d12"; x.lineWidth = 1.4; x.beginPath(); x.moveTo(Math.cos(ga3) * 9.5, Math.sin(ga3) * 9.5); x.lineTo(Math.cos(ga3) * 12.5, Math.sin(ga3) * 12.5); x.stroke(); }
        x.strokeStyle = "#b83628"; x.lineWidth = 1.8; x.beginPath(); x.moveTo(0, 0); x.lineTo(6.5, -7.5); x.stroke();
        x.fillStyle = "#c8963e"; x.beginPath(); x.arc(0, 0, 2.4, 0, 7); x.fill();
        x.restore();
        x.strokeStyle = "rgba(18,12,8,.48)"; x.lineWidth = 1.8;
        [[210, 290, 238, 318, 226, 344], [765, 220, 790, 254, 774, 282], [440, 540, 482, 558, 470, 582]].forEach(function (cr) {
          x.beginPath(); x.moveTo(cr[0], cr[1]); x.lineTo(cr[2], cr[3]); x.lineTo(cr[4], cr[5]); x.stroke();
        });
        // Creaks isik huzmeleri + Samorost/Botanicula ust sarmasik/zincir silueti + Machinarium kose percinleri
        [[135, 235, 360], [745, 835, 920]].forEach(function (bm, bi) {
          var bgBeam = x.createLinearGradient(bm[0], -20, bm[2], 560);
          bgBeam.addColorStop(0, "rgba(255,222,152,.075)");
          bgBeam.addColorStop(.55, "rgba(255,204,122,.035)");
          bgBeam.addColorStop(1, "rgba(255,190,108,0)");
          x.fillStyle = bgBeam;
          x.beginPath(); x.moveTo(bm[0], -20); x.lineTo(bm[1], -20); x.lineTo(bm[2], 580); x.lineTo(bm[0] + 65, 580); x.closePath(); x.fill();
        });
        x.strokeStyle = "rgba(16,11,7,.42)"; x.lineWidth = 2.4;
        for (var vi0 = 0; vi0 < 5; vi0 += 1) {
          var vx0 = vi0 < 2 ? 42 + vi0 * 78 : 790 + (vi0 - 2) * 74, vLen = 78 + (vi0 % 3) * 34;
          x.beginPath(); x.moveTo(vx0, -10);
          x.quadraticCurveTo(vx0 + (vi0 % 2 ? 14 : -14), vLen * .55, vx0 + (vi0 % 2 ? -6 : 8), vLen);
          x.stroke();
          if (wn >= 7 && wn <= 10 || wn === 18) {
            x.fillStyle = "rgba(42,58,34,.36)";
            x.beginPath(); x.ellipse(vx0 + 5, vLen * .5, 8, 4, .4, 0, 7); x.fill();
          } else {
            x.fillStyle = "rgba(182,132,68,.24)";
            x.beginPath(); x.arc(vx0 + (vi0 % 2 ? -6 : 8), vLen, 3.2, 0, 7); x.fill();
          }
        }
        // Zengin kagit greni + suluboya kahve halkasi & leke benekleri (onbellekte 0 FPS maliyeti!)
        x.strokeStyle = "rgba(122,74,34,.13)"; x.lineWidth = 2.6;
        x.beginPath(); x.arc(826, 552, 34, .3, 5.7); x.stroke();
        x.beginPath(); x.arc(146, 566, 22, 1.1, 6.0); x.stroke();
        for (var gi = 0; gi < 620; gi += 1) {
          var gx2 = sayfaHash(gi * 13 + wn * 5) * 1160 - 80, gy2 = sayfaHash(gi * 19 + wn * 7) * 640 - 20;
          x.fillStyle = gi % 6 === 0 ? "rgba(196,144,74,.085)" : gi % 3 === 0 ? "rgba(245,232,198,.055)" : "rgba(16,11,7,.11)";
          x.beginPath(); x.arc(gx2, gy2, gi % 14 === 0 ? 15 : (.9 + (gi % 3) * .85), 0, 7); x.fill();
        }
        // Sicak Amanita pas-sepya/bronz patina yikamasi (soğuk dijital tonlari fiziksel boyaya baglar)
        var wash = x.createLinearGradient(0, 0, 0, 620);
        wash.addColorStop(0, "rgba(58,38,18,.22)"); wash.addColorStop(.5, "rgba(136,88,42,.15)"); wash.addColorStop(1, "rgba(28,18,10,.32)");
        x.fillStyle = wash; x.fillRect(-100, -40, 1200, 680);
        x.restore();
      }
      var SAYFA_BG_CACHE = {};
      function sayfaDekor(x, tur, t, P) {
        var gAl = P && P.golge ? sIz(P.golge.a, t) : 0, korku = gAl > .15 ? Math.min(1, gAl * 1.15) : 0;
        var wn = Math.max(1, Math.min(20, Math.ceil((SAYFA.no || 1) / 10)));
        var WD = typeof sayfaDunyaBul === "function" ? sayfaDunyaBul(SAYFA.no) : null;
        var pal = WD && WD.pal ? WD.pal : ["#050510", "#24264a", "#2c314d", "#353b5c", "255,160,65", "130,150,220", "#ffcf66"];
        // 60+ FPS sabit offscreen statik sahne onbellegi: 20 ozgun dunya mimarisi + Machinarium el boyamasi patina!
        var cKey = "m2:" + wn + ":" + (wn === 1 ? tur : "w");
        var cv = SAYFA_BG_CACHE[cKey];
        if (!cv) {
          cv = document.createElement("canvas"); cv.width = 1200; cv.height = 680;
          var bx = cv.getContext("2d"); bx.translate(100, 40);
          if (wn === 1 && tur !== "tapinak") {
            if (tur === "kopru") {
              var kg = bx.createLinearGradient(0, -160, 0, 560); kg.addColorStop(0, pal[0]); kg.addColorStop(.5, hdShade(pal[1], -.15)); kg.addColorStop(.82, pal[1]); kg.addColorStop(1, pal[0]);
              bx.fillStyle = kg; bx.fillRect(-100, -40, 1200, 620);
              bx.fillStyle = "rgba(" + pal[5] + ",.22)"; bx.beginPath(); bx.arc(210, 85, 110, 0, 7); bx.fill();
              bx.fillStyle = "#dff4ff"; bx.beginPath(); bx.arc(210, 85, 34, 0, 7); bx.fill();
              bx.fillStyle = hdShade(pal[0], .08); bx.beginPath(); bx.moveTo(-100, 520);
              [[90, 340], [160, 230], [210, 230], [260, 350], [720, 360], [810, 210], [870, 210], [930, 340], [1100, 260]].forEach(function (pt) { bx.lineTo(pt[0], pt[1]); });
              bx.lineTo(1100, 560); bx.lineTo(-100, 560); bx.fill();
              bx.fillStyle = hdShade(pal[2], -.25); bx.fillRect(-100, 445, 1200, 75);
              sayfaTaslar(bx, -100, 450, 1100, 520, 26, pal[2], 19);
              [180, 500, 820].forEach(function (px2) { sayfaSutun(bx, px2, 330, 520, 46, pal[3]); });
            } else if (tur === "sunak") {
              bx.fillStyle = pal[0]; bx.fillRect(-100, -40, 1200, 620);
              sayfaTaslar(bx, -100, 20, 1100, 520, 38, hdShade(pal[2], -.12), 29);
              bx.save(); bx.translate(500, 210);
              bx.fillStyle = hdShade(pal[1], -.2); bx.beginPath(); bx.arc(0, 0, 118, 0, 7); bx.fill();
              for (var ri = 0; ri < 12; ri += 1) { var ra = ri * Math.PI / 6; bx.fillStyle = ri % 2 ? "rgba(" + pal[4] + ",.42)" : "rgba(" + pal[5] + ",.36)"; bx.beginPath(); bx.moveTo(0, 0); bx.arc(0, 0, 106, ra, ra + Math.PI / 6 - .06); bx.closePath(); bx.fill(); }
              bx.strokeStyle = "#0b0d1c"; bx.lineWidth = 6; bx.beginPath(); bx.arc(0, 0, 116, 0, 7); bx.stroke(); bx.beginPath(); bx.arc(0, 0, 52, 0, 7); bx.stroke();
              bx.restore();
              bx.fillStyle = "rgba(" + pal[4] + ",.16)"; bx.beginPath(); bx.moveTo(395, 190); bx.lineTo(605, 190); bx.lineTo(720, 540); bx.lineTo(280, 540); bx.closePath(); bx.fill();
              bx.fillStyle = hdShade(pal[0], .12); bx.fillRect(420, 446, 160, 74); bx.fillStyle = pal[3]; bx.fillRect(410, 436, 180, 16);
              bx.strokeStyle = pal[6]; bx.lineWidth = 2; bx.strokeRect(435, 460, 130, 42);
              sayfaSutun(bx, 250, 40, 520, 52, pal[3]); sayfaSutun(bx, 750, 40, 520, 52, pal[3]);
            } else {
              bx.fillStyle = pal[0]; bx.fillRect(-100, -40, 1200, 620);
              sayfaTaslar(bx, -100, 30, 1100, 520, 40, hdShade(pal[2], -.1), 7);
              [220, 780].forEach(function (wx) {
                bx.fillStyle = hdShade(pal[1], .05); bx.beginPath(); bx.moveTo(wx - 34, 210); bx.lineTo(wx - 34, 95); bx.arc(wx, 95, 34, Math.PI, 0); bx.lineTo(wx + 34, 210); bx.closePath(); bx.fill();
                bx.strokeStyle = "#0b0d1a"; bx.lineWidth = 4; bx.stroke();
                bx.fillStyle = "rgba(" + pal[5] + ",.13)"; bx.beginPath(); bx.moveTo(wx - 30, 110); bx.lineTo(wx + 30, 110); bx.lineTo(wx + (wx < 500 ? 170 : -40), 540); bx.lineTo(wx + (wx < 500 ? 40 : -170), 540); bx.closePath(); bx.fill();
              });
              sayfaSutun(bx, 330, 60, 520, 48, pal[3]); sayfaSutun(bx, 670, 60, 520, 48, pal[3]);
            }
            var zg0 = bx.createLinearGradient(0, 520, 0, 640); zg0.addColorStop(0, hdShade(pal[2], -.15)); zg0.addColorStop(1, pal[0]);
            bx.fillStyle = zg0; bx.fillRect(-100, 520, 1200, 160);
            bx.strokeStyle = "rgba(0,0,0,.35)"; bx.lineWidth = 2;
            for (var k3 = -1; k3 < 13; k3 += 1) { bx.beginPath(); bx.moveTo(k3 * 90, 520); bx.lineTo(k3 * 90 + (k3 * 90 - 500) * .45, 640); bx.stroke(); }
            bx.beginPath(); bx.moveTo(-100, 558); bx.lineTo(1100, 558); bx.moveTo(-100, 608); bx.lineTo(1100, 608); bx.stroke();
          } else if (typeof sayfaDunyaStatik === "function") {
            sayfaDunyaStatik(bx, wn, tur, pal);
          }
          sayfaMachinariumDoku(bx, wn, tur, pal);
          SAYFA_BG_CACHE[cKey] = cv;
        }
        x.drawImage(cv, -100, -40);
        // Hafif canli katman (60 FPS): dunyaya ozgu merkez gecit/isik + 10 dinamik run
        var mesaleGuc = Math.max(0, 1 - korku * .85);
        if (tur === "tapinak" || (wn > 1 && tur !== "kopru")) {
          if (wn === 1) {
            sayfaKapi(x, 500, 520, 162, 210, t);
          } else {
            // Dunyaya ozgu siluet gecit kemeri (her dunya kendi mimarisini korur!)
            x.save();
            var kG = x.createLinearGradient(0, 325, 0, 520);
            kG.addColorStop(0, pal[0]); kG.addColorStop(1, hdShade(pal[1], -.22));
            x.fillStyle = kG;
            x.beginPath(); x.moveTo(432, 520); x.lineTo(432, 405); x.arc(500, 405, 68, Math.PI, 0); x.lineTo(568, 520); x.closePath(); x.fill();
            x.strokeStyle = hdShade(pal[6] || "#c8963e", -.28); x.lineWidth = 5; x.stroke();
            x.strokeStyle = "#160e08"; x.lineWidth = 2; x.stroke();
            x.strokeStyle = "rgba(" + pal[4] + "," + (.18 + .07 * Math.sin(t * 2.2)) + ")"; x.lineWidth = 2.5;
            x.beginPath(); x.arc(500, 405, 52, Math.PI * 1.12, Math.PI * 1.88); x.stroke();
            x.restore();
          }
          var yanan = ((SAYFA.no - 1) % 10) + (SAYFA.faz === "son" && t > 1.2 ? 1 : 0);
          for (var si = 0; si < 10; si += 1) {
            var sa = Math.PI + .22 + si * (Math.PI - .44) / 9, sx2 = 500 + Math.cos(sa) * 116, sy2 = (wn === 1 ? 342 : 362) + Math.sin(sa) * 94, doluS = si < yanan;
            x.save(); x.translate(sx2, sy2);
            if (doluS || korku > .2) { x.fillStyle = doluS ? "rgba(" + pal[4] + ",.32)" : "rgba(110,235,255,.22)"; x.beginPath(); x.arc(0, 0, 14, 0, 7); x.fill(); }
            x.fillStyle = doluS ? pal[6] : korku > .2 ? "#6eeeff" : "rgba(14,16,32,.85)";
            x.strokeStyle = doluS ? "#fff5d6" : "rgba(130,170,220,.32)"; x.lineWidth = 1.4;
            x.beginPath(); x.moveTo(0, -7); x.lineTo(5, 0); x.lineTo(0, 7); x.lineTo(-5, 0); x.closePath();
            x.fill(); x.stroke(); x.restore();
          }
        }
        if (mesaleGuc > .08) {
          if (wn === 1 || tur === "kopru" || wn === 6 || wn === 7 || wn === 9 || wn === 16) {
            var mXs = tur === "kopru" && wn === 1 ? [180, 500, 820] : (tur === "sunak" && wn === 1 ? [250, 750] : [300, 700]);
            var mY = tur === "kopru" && wn === 1 ? 345 : 300;
            for (var mi = 0; mi < mXs.length; mi += 1) sayfaMesale(x, mXs[mi], mY, t, 1.05 * mesaleGuc);
          } else {
            // Diger dunyalarda temasina uygun renkli kristal / tungsten duvar lambalari
            [335, 665].forEach(function (lx3, lIdx) {
              var pulse = .75 + .25 * Math.sin(t * 4.5 + lIdx * 1.9);
              var gl = x.createRadialGradient(lx3, 315, 2, lx3, 315, 84 * mesaleGuc);
              gl.addColorStop(0, "rgba(" + pal[4] + "," + (.42 * mesaleGuc * pulse).toFixed(2) + ")");
              gl.addColorStop(1, "rgba(" + pal[4] + ",0)");
              x.fillStyle = gl; x.beginPath(); x.arc(lx3, 315, 84 * mesaleGuc, 0, 7); x.fill();
              x.fillStyle = "#2b1e15"; x.fillRect(lx3 - 4, 322, 8, 22);
              x.fillStyle = pal[6] || "#ffd36a"; x.strokeStyle = "#18100a"; x.lineWidth = 1.6;
              x.beginPath(); x.arc(lx3, 315, 7, 0, 7); x.fill(); x.stroke();
            });
          }
        }
      }
      // ön plan: sahne kenarlarinda cerceveleyen bronz-demir sutunlar + sepya toz sisi (karakterleri asla kapatmaz!)
      function sayfaOnPlan(x, tur, t) {
        [16, 984].forEach(function (cx) {
          sayfaSutun(x, cx, -100, 640, 54, "#241a13");
          x.fillStyle = "rgba(180,126,64,.18)"; x.fillRect(cx - 28, 210, 56, 8); x.fillRect(cx - 28, 420, 56, 8);
          x.fillStyle = "#b8843c"; [cx - 18, cx + 18].forEach(function (rx) { x.beginPath(); x.arc(rx, 214, 2.2, 0, 7); x.arc(rx, 424, 2.2, 0, 7); x.fill(); });
        });
        for (var sf = 0; sf < 3; sf += 1) {
          var sx3 = ((sf * 480 - t * (28 + sf * 9)) % 1600 + 1600) % 1600 - 250;
          var sg4 = x.createRadialGradient(sx3, 545, 10, sx3, 545, 220);
          sg4.addColorStop(0, "rgba(196,154,96,.1)"); sg4.addColorStop(1, "rgba(0,0,0,0)");
          x.fillStyle = sg4; x.beginPath(); x.ellipse(sx3, 545, 240, 52, 0, 0, 7); x.fill();
        }
      }

      // atmosfer (L18.2e): sıcak ışık huzmeleri, ışıkta süzülen toz zerreleri ve panel vinyeti
      function sayfaAtmosfer(x, tur, t) {
        var mt = sinemaReduced ? 0 : t;
        x.save();
        if (tur === "tapinak") {
          var sg1 = x.createLinearGradient(120, -40, 520, 560); sg1.addColorStop(0, "rgba(255,214,140,.14)"); sg1.addColorStop(.65, "rgba(255,190,110,.04)"); sg1.addColorStop(1, "rgba(255,180,100,0)");
          x.fillStyle = sg1; x.beginPath(); x.moveTo(40, -60); x.lineTo(290, -60); x.lineTo(660, 620); x.lineTo(320, 620); x.closePath(); x.fill();
          var sg2 = x.createLinearGradient(640, -40, 880, 560); sg2.addColorStop(0, "rgba(255,220,155,.1)"); sg2.addColorStop(1, "rgba(255,180,100,0)");
          x.fillStyle = sg2; x.beginPath(); x.moveTo(610, -60); x.lineTo(780, -60); x.lineTo(1060, 620); x.lineTo(820, 620); x.closePath(); x.fill();
        } else {
          var vg = x.createLinearGradient(500, -40, 500, 520); vg.addColorStop(0, "rgba(180,140,255,.11)"); vg.addColorStop(.6, "rgba(255,180,110,.04)"); vg.addColorStop(1, "rgba(0,0,0,0)");
          x.fillStyle = vg; x.beginPath(); x.moveTo(350, -60); x.lineTo(650, -60); x.lineTo(790, 560); x.lineTo(210, 560); x.closePath(); x.fill();
        }
        // ışıkta süzülen toz zerreleri (deterministik, çöp üretmez)
        for (var i = 0; i < 18; i += 1) {
          var bx = sayfaHash(i * 3 + 11) * 960 + 20, by = sayfaHash(i * 3 + 12) * 520 + 20;
          var px = (bx + Math.sin(mt * (.5 + sayfaHash(i + 40) * .5) + i * 1.7) * 26 + 1000) % 1000;
          var py = ((by - mt * (8 + sayfaHash(i + 70) * 10)) % 540 + 540) % 540;
          var al = (.2 + .35 * (.5 + .5 * Math.sin(mt * 2.2 + i * 2.1))) * (tur === "tapinak" ? .95 : .75);
          var rr = 1.6 + sayfaHash(i + 90) * 2.4;
          x.fillStyle = tur === "tapinak" ? "rgba(255,232,175," + al.toFixed(2) + ")" : (i % 3 ? "rgba(255,205,140," : "rgba(205,175,255,") + al.toFixed(2) + ")";
          x.beginPath(); x.arc(px, py, rr, 0, 7); x.fill();
        }
        x.restore();
      }
      function sayfaVinyet(x, tur, X0, Y0, RW, RH) {
        x.save(); x.setTransform(1, 0, 0, 1, 0, 0);
        var cx = X0 + RW / 2, cy = Y0 + RH / 2, r0 = Math.min(RW, RH) * .34, r1 = Math.hypot(RW, RH) * .56;
        var g = x.createRadialGradient(cx, cy, r0, cx, cy, r1);
        g.addColorStop(0, "rgba(24,16,10,0)");
        g.addColorStop(1, tur === "tapinak" ? "rgba(18,11,6,.36)" : "rgba(14,9,5,.48)");
        x.fillStyle = g; x.fillRect(X0, Y0, RW, RH);
        // Sicak sepya el boyamasi isik yikamasi + ince pasli murekkep hikaye cercevesi
        x.fillStyle = "rgba(182,126,64,.055)"; x.fillRect(X0, Y0, RW, RH);
        if (RW > 400) {
          x.strokeStyle = "rgba(28,18,10,.65)"; x.lineWidth = 6; x.strokeRect(X0 + 3, Y0 + 3, RW - 6, RH - 6);
          x.strokeStyle = "rgba(232,202,146,.22)"; x.lineWidth = 1.5; x.strokeRect(X0 + 9, Y0 + 9, RW - 18, RH - 18);
        }
        x.restore();
      }

      // ---- kahraman (sahne yönetmeninin sahneKahraman'ının panel sürümü) ----
      function sayfaDurum(id, type) {
        return SAYFA.a[id] || (SAYFA.a[id] = { key: type, moving: false, still: 1, phase: 0, face: 1, dirY: 1, sq: 0, hairO: 0, hairV: 0, blink: 0, blinkT: 1 + Math.random() * 2, cheer: 0, live: true, dist: 0, tv: 0, turnK: 0, hop: 0, walkAmt: 0, pers: HD_DEF[type].pers, lookX: 0 });
      }
      function sayfaToz(pi, px, py, n, yon, c) {
        SAYFA.cila.toz += 1;
        for (var i = 0; i < n; i += 1) {
          var sp = yon ? (yon * (35 + Math.random() * 75) + (Math.random() - .5) * 35) : ((Math.random() - .5) * 110);
          sayfaFx({ pi: pi, k: "toz", x: px + (Math.random() - .5) * 26, y: py + (Math.random() - .5) * 6, vx: sp, vy: -18 - Math.random() * 38, t: 0, life: .45 + Math.random() * .25, r: 6 + Math.random() * 6, c: c || "218,202,184" });
        }
      }
      function sayfaKahraman(x, pi, type, O, t, dt, konusan, canli) {
        var a = sayfaDurum(pi + type, type);
        var px = sIz(O.x, t), hz = (sIz(O.x, t + .06) - px) / .06;
        var pz = sAdim(O.poz, t), P = (SAYFA_POZ[pz.v] || SAYFA_POZ.bekle)(pz.lt) || {};
        // Konuşma beklerken, vuruş duraklamasında veya düşme/eğilme/savrulma pozunda olduğu yerde koşu bandı gibi yürümez!
        var durdu = !!(SAYFA.bekle || SAYFA.durak > 0);
        var ozelPoz = pz.v === "dus" || pz.v === "egil" || pz.v === "sasir" || pz.v === "irkil";
        var moving = !durdu && !ozelPoz && Math.abs(hz) > 25;
        if (konusan && !moving && (!pz.v || pz.v === "bekle")) P = SAHNE_POZ.konus(t);
        var bk = sIz(O.bak, t), nod = 0;
        // dinleyen konuşana döner, yeni sözde başını hafifçe sallar (L18.2d canlı karakterler)
        var kk = SAYFA.konKim, kp = kk && kk !== type && SAYFA.sonPos && SAYFA.sonPos[pi] && SAYFA.sonPos[pi][kk];
        if (kp && !moving && !ozelPoz) {
          bk = bk * .35 + (kp.x > px ? 1 : -1) * .65;
          var ke = SAYFA.konusma ? (performance.now() - SAYFA.konusma.bas) / 1000 : 9;
          if (ke >= 0 && ke < .45 && !sinemaReduced) nod = Math.sin(ke / .45 * Math.PI) * SAYFA_BOY * .025;
        }
        a.live = !sinemaReduced; a.moving = moving; a.dirY = moving ? 0 : 1; a.hold = false;
        // a.dist sıfırlanmaz — dururken bacak/zıplama aniden 180° atlamaz, walkAmt yumuşakça sönümlenir
        if (moving) { a.dist += dt * Math.min(9, Math.abs(hz) / 72); a.walkAmt = Math.min(1, a.walkAmt + dt * 12); } else { a.walkAmt = Math.max(0, a.walkAmt - dt * 10); }
        a.tv = a.dist - Math.floor(a.dist); a.phase = Math.PI * a.dist + Math.PI / 2;
        var flipL = moving && hz < 0;
        var hedefBak = flipL ? .8 : bk;
        a.lookX += (hedefBak - a.lookX) * Math.min(1, dt * 10);
        if (a.live) { a.hairV += (-a.hairO * 60 - a.hairV * 7) * dt; a.hairO += a.hairV * dt; }
        a.blinkT -= dt; if (a.blinkT < 0) { a.blink = .12; a.blinkT = 1.8 + Math.random() * 2.6; } a.blink = Math.max(0, a.blink - dt);
        a.ifade = sAdim(O.ifade, t).v || "";
        a.kolL = moving ? null : (P.kolL != null ? P.kolL : null); a.kolR = moving ? null : (P.kolR != null ? P.kolR : null);
        a.agiz = P.agiz ? .55 + .45 * Math.abs(Math.sin(t * 14)) : konusan ? .2 + .8 * Math.abs(Math.sin(t * 15)) : 0;
        var s = SAYFA_BOY, dy = (P.dy || 0) + nod, X = px + (P.dx || 0);
        // iniş tozu ve fren ezilmesi (L18.2e): koşup duran veya zıplayıp inen kahraman
        if (canli && dt > 0) {
          if (moving) {
            a.tozT = (a.tozT || 0) + dt;
            if (a.tozT > .15) { a.tozT = 0; sayfaToz(pi, px - Math.sign(hz) * 14, SAYFA_YER + 2, 2, -Math.sign(hz)); }
          }
          if (a.wasMoving && !moving && Math.abs(a.prevHz || 0) > 60) { a.stopSq = 1; a.stopYon = Math.sign(a.prevHz); sayfaToz(pi, px, SAYFA_YER + 2, 5, a.stopYon); }
          if (a.wasAir && dy >= -4) { a.stopSq = Math.max(a.stopSq || 0, .85); a.stopYon = 0; sayfaToz(pi, px, SAYFA_YER + 2, 5, 0); }
          a.wasMoving = moving; a.prevHz = hz; a.wasAir = dy < -12;
          a.stopSq = Math.max(0, (a.stopSq || 0) - dt * 4.5);
        }
        var sqE = a.stopSq > 0 && !sinemaReduced ? Math.sin(a.stopSq * Math.PI) : 0;
        var hopY = a.walkAmt > .02 && !sinemaReduced ? -Math.abs(Math.sin(a.phase)) * 8 * a.walkAmt : 0;
        var nefes = !moving && !ozelPoz && !sinemaReduced ? Math.sin(t * 3.1 + (type === "gunes" ? 1.4 : 0)) * .018 : 0;
        x.fillStyle = "rgba(10,4,18,.34)"; x.beginPath(); x.ellipse(px, SAYFA_YER + 3, s * .26 * (1 + (dy + hopY) / s * .8 + sqE * .12), s * .055, 0, 0, 7); x.fill();
        x.save(); x.translate(X, SAYFA_YER + dy + hopY);
        var rot = (P.rot || 0) + (a.stopYon || 0) * .055 * sqE + (a.walkAmt > .02 && !sinemaReduced ? Math.sin(a.phase) * .04 * a.walkAmt : 0);
        if (rot) x.rotate(rot);
        x.scale((P.sx || 1) * (1 + .14 * sqE - nefes * .5), (P.sy || 1) * (1 - .12 * sqE + nefes));
        if (flipL) x.scale(-1, 1);
        try { hdDrawHero(x, hdHeroLook(type), a, s, performance.now(), hdEye(HD_DEF[type].light)); } catch (e) {}
        x.restore();
        if (type === "bulut" && P.harita > 0) { var hy = SAYFA_YER + dy - s * .42; sahneHarita(x, X, hy, P.harita * .62, t); SAYFA.haritaYer = { x: X, y: hy, u: P.harita }; }
        if (type === "gunes" && !P.agiz) sahneIsik(x, X + s * .4, SAYFA_YER + dy - s * .4, t, .7);
        // Düşme pozunda (dus) başın üstünde dönen çizgi roman baş dönmesi yıldızları!
        if (pz.v === "dus" && !sinemaReduced) {
          var dzX = X - 36, dzY = SAYFA_YER + dy - 52;
          for (var di = 0; di < 3; di += 1) {
            var da = t * 5.2 + di * 2.09, dx2 = dzX + Math.cos(da) * 24, dy2 = dzY + Math.sin(da) * 8;
            x.fillStyle = "#ffd36a"; x.strokeStyle = "#140e24"; x.lineWidth = 1.6;
            x.beginPath(); x.arc(dx2, dy2, 4.5, 0, 7); x.fill(); x.stroke();
          }
        }
        // balon başın üstüne: uzun stiller (Uzun Figür, Oyuncak) daha yüksek (atölye uyumu)
        var boyK = { gercekci: 1.38, oyuncak: 1.46, blok: 1.16 }[hdLook().char] || 1.12;
        return { x: X, y: SAYFA_YER + dy - s * boyK };
      }

      // ---- İsimsiz / Kül: Sönmüş Yıldızın Örtülü Hayaleti (Machinarium / Hollow Knight ruhu) ----
      function sayfaGolgeCiz(x, cx, cy, r, t, g) {
        g = g || {};
        var red = typeof sinemaReduced !== "undefined" && sinemaReduced;
        var ifd = g.ifade || "merak", sx = g.sx || 1, sy = g.sy || 1;
        var eg = g.egil || 0, bk = Math.max(-1, Math.min(1, g.bak || 0));
        var par = Math.max(0, Math.min(1, g.parla || 0));
        var kol = Math.max(0, Math.min(1, g.kol || 0)), kolA = g.kolA || 0;
        var bob = red ? 0 : Math.sin(t * 2.9) * r * .045 - r * .04;
        var sway = red ? 0 : Math.sin(t * 2.0 + .5) * .038;
        var flutter = red ? 0 : Math.sin(t * 5.8) * .055;
        var trail = eg * 1.25 - bk * .2 + flutter;

        x.save();
        x.translate(cx, cy + bob);
        x.rotate(eg + sway);
        x.scale(sx, sy);

        // 1) Yumuşak atmosferik hale (sert vektör çemberi yok)
        var hl = x.createRadialGradient(0, -r * .58, r * .16, 0, -r * .58, r * (1.85 + par * .5));
        hl.addColorStop(0, par > .18 ? "rgba(255,212,118," + (.34 + .28 * par).toFixed(2) + ")" : "rgba(136,118,205,.24)");
        hl.addColorStop(.55, par > .18 ? "rgba(170,118,225,.18)" : "rgba(74,56,128,.12)");
        hl.addColorStop(1, "rgba(20,14,42,0)");
        x.fillStyle = hl;
        x.beginPath(); x.arc(0, -r * .58, r * 2.3, 0, 7); x.fill();

        // Süzülen kül ve kor zerreleri
        if (!red && !g.portre) {
          for (var mi = 0; mi < 5; mi += 1) {
            var ph = (t * (.52 + mi * .11) + mi * 1.2) % 1;
            var mx = Math.sin(t * 2.3 + mi * 1.9) * r * (.85 + ph * .35) + trail * r * ph * .35;
            var my = -r * .15 - ph * r * 1.45;
            x.fillStyle = (par > .2 && mi % 2 === 0) ? "rgba(255,222,130," + ((1 - ph) * .72).toFixed(2) + ")" : "rgba(196,184,238," + ((1 - ph) * .48).toFixed(2) + ")";
            x.beginPath(); x.arc(mx, my, r * (.042 - ph * .022), 0, 7); x.fill();
          }
        }

        // 2) Arkada dalgalanan iç pelerin astarı ve yıpranmış duman kuyrukları
        var tailShift = trail * r * .52;
        x.fillStyle = "#110b22";
        x.beginPath();
        x.moveTo(-r * .8, -r * .1);
        x.quadraticCurveTo(-r * .86 + tailShift * .4, r * .12, -r * .66 + tailShift + (red ? 0 : Math.sin(t * 5.0) * r * .07), r * .28);
        x.quadraticCurveTo(-r * .25 + tailShift * .5, r * .05, -r * .02 + tailShift * .7 + (red ? 0 : Math.cos(t * 4.6) * r * .06), r * .31);
        x.quadraticCurveTo(r * .28 + tailShift * .4, r * .06, r * .64 + tailShift + (red ? 0 : Math.sin(t * 5.5 + 1) * r * .07), r * .26);
        x.quadraticCurveTo(r * .86 + tailShift * .3, r * .1, r * .8, -r * .1);
        x.closePath(); x.fill();

        // 3) Hayalet kolları / duman iplikleri (uzanırken parlak kül parmakları)
        if (kol > .04) {
          var kA = kolA || 0;
          var reachSide = bk >= 0 ? 1 : -1;
          [-1, 1].forEach(function (k) {
            if (k !== reachSide && kA > .4) return;
            var bx = k * r * .66, by = -r * .42;
            var ex = k * r * (1.12 - .75 * kA) + k * kA * r * .15;
            var ey = -r * (.35 + .55 * kA) + (red ? 0 : Math.sin(t * 5 + k) * r * .05);
            x.strokeStyle = "rgba(42,30,74," + (.95 * kol).toFixed(2) + ")"; x.lineWidth = r * .18; x.lineCap = "round";
            x.beginPath(); x.moveTo(bx, by); x.quadraticCurveTo(bx + k * r * .4, by - r * .15, ex, ey); x.stroke();
            x.strokeStyle = "#0b0716"; x.lineWidth = Math.max(1.3, r * .04); x.stroke();
            var hg = x.createRadialGradient(ex, ey, 1, ex, ey, r * .19);
            hg.addColorStop(0, par > .2 ? "#fff4c2" : "#dfd2ff"); hg.addColorStop(.55, par > .2 ? "rgba(255,196,95,.5)" : "rgba(165,138,225,.35)"); hg.addColorStop(1, "rgba(0,0,0,0)");
            x.fillStyle = hg; x.beginPath(); x.arc(ex, ey, r * .19, 0, 7); x.fill();
          });
        }

        // 4) Ana örtü silüeti: tepede kıvrık Soluk Yıldız kukuletası + dökümlü pelerin kıvrımları
        var tipX = (bk * -.16 + flutter * 1.1 + eg * .5) * r, tipY = -r * 1.36;
        var w1 = red ? 0 : Math.sin(t * 4.5) * r * .04, w2 = red ? 0 : Math.cos(t * 4.0 + 1.1) * r * .04;
        var mood = g.mood || 0;
        var cTop = storyMix([72, 56, 114], [190, 145, 198], mood);
        var cMid = storyMix([42, 31, 74], [148, 98, 162], mood);
        var cBot = storyMix([20, 14, 40], [108, 66, 128], mood);

        var bg = x.createLinearGradient(-r * .7, tipY, r * .8, r * .14);
        bg.addColorStop(0, "rgb(" + cTop + ")");
        bg.addColorStop(.45, "rgb(" + cMid + ")");
        bg.addColorStop(1, par > .2 ? "rgba(104,54,76,.97)" : "rgb(" + cBot + ")");

        x.beginPath();
        x.moveTo(tipX, tipY);
        x.bezierCurveTo(r * .38 + tipX * .4, -r * 1.18, r * .86, -r * .82, r * .92, -r * .34);
        x.bezierCurveTo(r * .98, -r * .14, r * 1.02 + trail * r * .18, 0, r * .9 + w1, r * .11);
        x.quadraticCurveTo(r * .64, -r * .04 - w2, r * .38 + w2, r * .14);
        x.quadraticCurveTo(r * .14, -r * .02 + w1, w1, r * .16);
        x.quadraticCurveTo(-r * .16, -r * .02 - w2, -r * .4 + w2, r * .14);
        x.quadraticCurveTo(-r * .64, -r * .04 + w1, -r * .9 - w1, r * .11);
        x.bezierCurveTo(-r * 1.02 + trail * r * .18, 0, -r * .98, -r * .14, -r * .92, -r * .34);
        x.bezierCurveTo(-r * .86, -r * .82, -r * .38 + tipX * .5, -r * 1.18, tipX, tipY);
        x.closePath();
        x.fillStyle = bg; x.fill();

        // Yutulan anı korunun içten kumaşı ısıtan parıltısı
        if (par > .06) {
          x.save(); x.clip();
          var inG = x.createRadialGradient(0, -r * .24, r * .04, 0, -r * .24, r * .82);
          inG.addColorStop(0, "rgba(255,224,132," + (.58 * par).toFixed(2) + ")");
          inG.addColorStop(.52, "rgba(255,148,72," + (.28 * par).toFixed(2) + ")");
          inG.addColorStop(1, "rgba(255,110,50,0)");
          x.fillStyle = inG; x.fillRect(-r * 1.1, -r * 1.1, r * 2.2, r * 1.3);
          x.restore();
        }

        // Kalın mürekkep dış çizgisi + ay ışığı omuz vurgusu + Machinarium yama dikişi + kumaş pilisi gölgeleme
        x.lineWidth = Math.max(1.8, r * .062); x.strokeStyle = "#0b0716"; x.lineJoin = "round"; x.stroke();
        x.strokeStyle = "rgba(210,198,252,.42)"; x.lineWidth = Math.max(1.1, r * .03);
        x.beginPath(); x.moveTo(tipX - r * .05, tipY + r * .08); x.bezierCurveTo(-r * .36 + tipX * .4, -r * 1.06, -r * .78, -r * .74, -r * .82, -r * .32); x.stroke();
        x.strokeStyle = "rgba(182,166,222,.28)"; x.lineWidth = Math.max(1, r * .022);
        x.beginPath(); x.moveTo(-r * .72, -r * .22); x.quadraticCurveTo(-r * .56, -r * .04, -r * .48, r * .08);
        x.moveTo(r * .72, -r * .22); x.quadraticCurveTo(r * .56, -r * .04, r * .48, r * .08);
        x.moveTo(-r * .26, -r * .3); x.quadraticCurveTo(-r * .18, -r * .12, -r * .2, r * .05); x.stroke();
        x.strokeStyle = "rgba(232,208,154,.44)";
        x.beginPath(); x.moveTo(r * .3, -r * .95); x.lineTo(r * .5, -r * .84); x.moveTo(r * .35, -r * 1.0); x.lineTo(r * .44, -r * .8);
        x.moveTo(-r * .44, -r * .44); x.lineTo(-r * .32, -r * .36); x.moveTo(-r * .42, -r * .36); x.lineTo(-r * .34, -r * .44); x.stroke();

        // 5) Göğüs yarığı ve içinde soluk / yanan Anı Kor'u (çıkartma yıldız değil, pelerin içindeki çekirdek!)
        x.save();
        x.beginPath(); x.moveTo(0, -r * .42); x.quadraticCurveTo(r * .19, -r * .22, 0, -r * .02); x.quadraticCurveTo(-r * .19, -r * .22, 0, -r * .42); x.closePath();
        x.fillStyle = "#070410"; x.fill();
        x.strokeStyle = par > .2 ? "#dfb06a" : "#4b3b72"; x.lineWidth = Math.max(1.1, r * .03); x.stroke();
        x.clip();
        var starCoreR = r * (.115 + par * .055 + (red ? 0 : Math.sin(t * 5) * .01));
        var cg = x.createRadialGradient(0, -r * .22, 1, 0, -r * .22, r * .3);
        if (par > .18) { cg.addColorStop(0, "#fffbe0"); cg.addColorStop(.45, "rgba(255,204,88," + (.85 * par).toFixed(2) + ")"); cg.addColorStop(1, "rgba(255,140,48,0)"); }
        else { cg.addColorStop(0, "rgba(202,188,236,.75)"); cg.addColorStop(.55, "rgba(124,104,174,.3)"); cg.addColorStop(1, "rgba(40,30,70,0)"); }
        x.fillStyle = cg; x.beginPath(); x.arc(0, -r * .22, r * .3, 0, 7); x.fill();
        x.translate(0, -r * .22); x.fillStyle = par > .18 ? "#fff3b8" : "#b8acd6";
        x.beginPath();
        for (var si = 0; si < 8; si += 1) { var sa = si * Math.PI / 4, sr = si % 2 ? starCoreR * .42 : starCoreR; if (si) x.lineTo(Math.cos(sa) * sr, Math.sin(sa) * sr); else x.moveTo(Math.cos(sa) * sr, Math.sin(sa) * sr); }
        x.closePath(); x.fill();
        x.restore();

        // 6) Derin kapüşon yüz boşluğu & yaka atkısı
        var fx = bk * r * .13, fy = -r * .65;
        x.fillStyle = "#06040e";
        x.beginPath(); x.ellipse(fx, fy, r * .52, r * .34, 0, 0, 7); x.fill();
        x.strokeStyle = "#3c2e64"; x.lineWidth = Math.max(1.4, r * .044); x.stroke();
        x.fillStyle = "#342758"; x.strokeStyle = "#0d0919"; x.lineWidth = Math.max(1.2, r * .038);
        x.beginPath(); x.moveTo(-r * .56, -r * .44); x.quadraticCurveTo(0, -r * .28, r * .56, -r * .44);
        x.quadraticCurveTo(r * .5, -r * .3, 0, -r * .21); x.quadraticCurveTo(-r * .5, -r * .3, -r * .56, -r * .44);
        x.closePath(); x.fill(); x.stroke();

        // 7) İfadeli, ruhlu parlayan kehribar gözler
        var eyeY = fy - r * .01, eSep = r * .22, eBk = bk * r * .07;
        var blink = !red && (t % 3.6) < .11, saskin = ifd === "saskin" || ifd === "korku";
        var mahcup = ifd === "mahcup" || ifd === "utangac" || ifd === "uzgun", mutlu = ifd === "sevinc" || ifd === "mutlu", yaramaz = ifd === "yaramaz";
        if (par > .32 || mahcup) {
          [-1, 1].forEach(function (k) {
            x.fillStyle = mahcup ? "rgba(255,152,165,.34)" : "rgba(255,198,110,.26)";
            x.beginPath(); x.ellipse(fx + eBk + k * r * .31, eyeY + r * .13, r * .085, r * .045, 0, 0, 7); x.fill();
          });
        }
        [-1, 1].forEach(function (k) {
          var ex = fx + eBk + k * eSep, ey = eyeY + (ifd === "merak" && k > 0 ? -r * .02 : 0);
          var rx = r * (saskin ? .105 : ifd === "merak" && k > 0 ? .1 : .092), ry = r * (blink ? .015 : saskin ? .14 : mahcup ? .1 : .12);
          var eg2 = x.createRadialGradient(ex, ey, 1, ex, ey, r * .23);
          eg2.addColorStop(0, "rgba(255,228,136,.44)"); eg2.addColorStop(1, "rgba(255,180,80,0)");
          x.fillStyle = eg2; x.beginPath(); x.arc(ex, ey, r * .23, 0, 7); x.fill();
          if (blink) { x.strokeStyle = "#ffe68e"; x.lineWidth = Math.max(1.5, r * .048); x.lineCap = "round"; x.beginPath(); x.moveTo(ex - rx, ey); x.lineTo(ex + rx, ey); x.stroke(); return; }
          if (mutlu || (yaramaz && k > 0)) {
            x.strokeStyle = "#ffe588"; x.lineWidth = Math.max(2, r * .06); x.lineCap = "round";
            x.beginPath(); x.arc(ex, ey + r * .045, rx * 1.05, Math.PI * 1.12, Math.PI * 1.88); x.stroke(); return;
          }
          var ir = x.createRadialGradient(ex - rx * .2, ey - ry * .25, 1, ex, ey, ry * 1.2);
          ir.addColorStop(0, "#fffce6"); ir.addColorStop(.55, "#ffd566"); ir.addColorStop(1, "#e88b32");
          x.fillStyle = ir; x.beginPath(); x.ellipse(ex, ey, rx, ry, yaramaz && k < 0 ? -.12 : mahcup ? k * .22 : 0, 0, 7); x.fill();
          if (mahcup) {
            x.fillStyle = "#06040e"; x.beginPath(); x.moveTo(ex - rx * 1.2, ey - ry * 1.2); x.lineTo(ex + rx * 1.2, ey - ry * 1.2);
            x.lineTo(ex + rx * 1.2, ey - ry * (k < 0 ? .15 : .85)); x.lineTo(ex - rx * 1.2, ey - ry * (k < 0 ? .85 : .15)); x.closePath(); x.fill();
          } else if (saskin) { x.fillStyle = "#140b24"; x.beginPath(); x.arc(ex, ey, rx * .35, 0, 7); x.fill(); }
          x.fillStyle = "#ffffff"; x.beginPath(); x.arc(ex - rx * .28, ey - ry * .28, Math.max(1.2, rx * .28), 0, 7); x.fill();
        });
        if (yaramaz || mutlu) {
          x.strokeStyle = "rgba(255,226,150,.85)"; x.lineWidth = Math.max(1.3, r * .045); x.lineCap = "round";
          x.beginPath(); x.arc(fx + bk * r * .06, fy + r * .13, r * .11, .18 * Math.PI, .82 * Math.PI); x.stroke();
        }
        x.restore();
      }
      function sayfaGolge(x, pi, G, t) {
        var al = sIz(G.a, t); if (al <= .01) return null;
        var gx = sIz(G.x, t), gy = sIz(G.y, t), r = sIz(G.r, t), vx = (sIz(G.x, t + .05) - gx) / .05, vy = (sIz(G.y, t + .05) - gy) / .05;
        var spd = Math.hypot(vx, vy), gPar = sIz(G.parla, t);
        if (spd > 95 && !SAYFA.bekle && SAYFA.fx.length < 220 && Math.random() < .72) {
          sayfaFx({ pi: pi, k: "duman", x: gx - Math.sign(vx || 1) * r * .35, y: gy - r * .35 + (Math.random() - .5) * r * .4, vx: -vx * .08, vy: -14 - vy * .04, t: 0, life: .65, r: r * .42 });
          if (gPar > .2) sayfaFx({ pi: pi, k: "kivilcim", x: gx, y: gy - r * .4, vx: -vx * .12 + (Math.random() - .5) * 40, vy: -20 + (Math.random() - .5) * 40, t: 0, life: .55, r: 3.2, c: "255,214,110" });
        }
        x.save(); x.globalAlpha = al;
        sayfaGolgeCiz(x, gx, gy, r, t, { sx: G.sx ? sIz(G.sx, t) : 1, sy: G.sy ? sIz(G.sy, t) : 1, egil: G.egil ? sIz(G.egil, t) : 0, ifade: sAdim(G.ifade, t).v, bak: sIz(G.bak, t), parla: gPar, kol: sIz(G.kol, t), kolA: G.kolA ? sIz(G.kolA, t) : 0, mood: .15 });
        x.restore();
        return { x: gx, y: gy - r * 1.4 * (G.sy ? sIz(G.sy, t) : 1) };
      }

      // ---- anı koru (canlı altın-turuncu alev kalbi + etrafında dönen kıvılcımlar) ----
      function sayfaAni(x, pi, A, t) {
        var al = sIz(A.a, t); if (al <= .01) return;
        var ax = sIz(A.x, t), ay = sIz(A.y, t) + Math.sin(t * 3.4) * 5, v = Math.hypot(sIz(A.x, t + .05) - ax, sIz(A.y, t + .05) - sIz(A.y, t)) / .05;
        if ((v > 60 || Math.random() < .16) && SAYFA.fx.length < 220) sayfaFx({ pi: pi, k: "kivilcim", x: ax + (Math.random() - .5) * 14, y: ay, vx: (Math.random() - .5) * 32, vy: -24 - Math.random() * 28, t: 0, life: .65, r: 2.8, c: "255,195,90" });
        x.save(); x.globalAlpha = al; x.translate(ax, ay);
        // Parlayan Altın Yıldız (labirentteki hedef yıldızla %100 uyumlu, 60 FPS hafif çizim)
        x.fillStyle = "rgba(255,215,95,.26)"; x.beginPath(); x.arc(0, 0, 42, 0, 7); x.fill();
        x.fillStyle = "rgba(255,240,165,.42)"; x.beginPath(); x.arc(0, 0, 26, 0, 7); x.fill();
        var sr = 21 + Math.sin(t * 5) * 1.4;
        x.save(); x.rotate(Math.sin(t * 2.2) * .12);
        x.beginPath();
        for (var si = 0; si < 10; si += 1) {
          var ang = si * Math.PI / 5 - Math.PI / 2, rr = si % 2 ? sr * .46 : sr;
          if (si === 0) x.moveTo(Math.cos(ang) * rr, Math.sin(ang) * rr); else x.lineTo(Math.cos(ang) * rr, Math.sin(ang) * rr);
        }
        x.closePath(); x.fillStyle = "#ffd34d"; x.fill(); x.lineWidth = 2.6; x.strokeStyle = "#5c3408"; x.stroke();
        x.beginPath(); x.arc(0, 0, sr * .28, 0, 7); x.fillStyle = "#fff9dc"; x.fill();
        x.restore();
        for (var oi = 0; oi < 3; oi += 1) {
          var oa = t * 2.8 + oi * 2.09;
          x.fillStyle = "#ffe58a"; x.beginPath(); x.arc(Math.cos(oa) * 29, Math.sin(oa) * 15, 2.6, 0, 7); x.fill();
        }
        x.restore();
      }

      // ---- Machinarium sepya eskiz ikonlari (bulut balon & eskiz defteri icinde el cizimi!) ----
      function sayfaSimgeIc(x, k, s, t, mor) {
        x.lineCap = "round"; x.lineJoin = "round";
        var ink = "#2b1e15";
        if (k === "soru") {
          x.strokeStyle = "#6c4892"; x.lineWidth = s * .17; x.beginPath(); x.arc(0, -s * .18, s * .22, 1.05 * Math.PI, .45 * Math.PI); x.lineTo(0, s * .14); x.stroke();
          x.strokeStyle = ink; x.lineWidth = s * .07; x.stroke();
          x.fillStyle = "#6c4892"; x.beginPath(); x.arc(0, s * .34, s * .09, 0, 7); x.fill(); x.stroke();
        } else if (k === "unlem") {
          x.strokeStyle = "#b83628"; x.lineWidth = s * .18; x.beginPath(); x.moveTo(0, -s * .38); x.lineTo(0, s * .1); x.stroke();
          x.strokeStyle = ink; x.lineWidth = s * .06; x.stroke();
          x.fillStyle = "#b83628"; x.beginPath(); x.arc(0, s * .32, s * .09, 0, 7); x.fill(); x.stroke();
        } else if (k === "kalp" || k === "yildiz") {
          x.save(); x.rotate(Math.sin(t * 2) * .12);
          x.fillStyle = "#e6b43c"; x.strokeStyle = ink; x.lineWidth = s * .07;
          x.beginPath(); for (var i = 0; i < 10; i += 1) { var a = i * Math.PI / 5 - Math.PI / 2, rr = i % 2 ? s * .18 : s * .42; x.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); } x.closePath();
          x.fill(); x.stroke(); x.fillStyle = "#fff5d2"; x.beginPath(); x.arc(0, 0, s * .1, 0, 7); x.fill(); x.restore();
        } else if (k === "nota") {
          // Machinarium Kul/nota dusunce eskizi (yaramaz siluet + nota)
          var j = Math.sin(t * 6) * s * .04;
          x.fillStyle = "#524268"; x.strokeStyle = ink; x.lineWidth = s * .06;
          x.beginPath(); x.arc(0, s * .05 + j, s * .24, Math.PI, 0); x.lineTo(s * .24, s * .28 + j); x.lineTo(0, s * .22 + j); x.lineTo(-s * .24, s * .28 + j); x.closePath(); x.fill(); x.stroke();
          x.fillStyle = "#ffd34d"; x.beginPath(); x.arc(-s * .07, s * .06 + j, s * .045, 0, 7); x.arc(s * .07, s * .06 + j, s * .045, 0, 7); x.fill();
        } else if (k === "ses") {
          x.strokeStyle = "#9c5624"; x.lineWidth = s * .08;
          for (var w = 0; w < 3; w += 1) { var ph = (t * 1.6 + w / 3) % 1; x.globalAlpha = 1 - ph * .55; x.beginPath(); x.arc(-s * .28, 0, s * (.14 + .44 * ((w / 3 + t * .9) % 1)), -.7, .7); x.stroke(); }
          x.globalAlpha = 1; x.fillStyle = "#2b1e15"; x.beginPath(); x.arc(-s * .28, 0, s * .09, 0, 7); x.fill();
        } else if (k === "fener") {
          x.fillStyle = "rgba(232,175,68,.38)"; x.beginPath(); x.arc(0, s * .05, s * .38, 0, 7); x.fill();
          x.fillStyle = "#c96e2c"; x.strokeStyle = ink; x.lineWidth = s * .06; stilRR(x, -s * .18, -s * .2, s * .36, s * .46, s * .1); x.fill(); x.stroke();
          x.fillStyle = "#fff1bd"; stilRR(x, -s * .1, -s * .12, s * .2, s * .28, s * .06); x.fill();
        } else if (k === "el") {
          x.save(); x.rotate(Math.sin(t * 7) * .16 - .15); x.fillStyle = "#e6b43c"; x.strokeStyle = ink; x.lineWidth = s * .06;
          x.beginPath(); x.ellipse(0, s * .08, s * .2, s * .22, 0, 0, 7); x.fill(); x.stroke();
          for (var f = 0; f < 4; f += 1) { x.beginPath(); x.ellipse(-s * .15 + f * s * .1, -s * .17, s * .045, s * .13, 0, 0, 7); x.fill(); x.stroke(); } x.restore();
        } else if (k === "harita") {
          x.fillStyle = "#f2e2bf"; x.strokeStyle = ink; x.lineWidth = s * .06; stilRR(x, -s * .34, -s * .24, s * .68, s * .48, s * .05); x.fill(); x.stroke();
          x.strokeStyle = "#b83628"; x.lineWidth = s * .06; x.setLineDash([s * .08, s * .06]); x.beginPath(); x.moveTo(-s * .22, s * .12); x.quadraticCurveTo(0, -s * .16, s * .22, -s * .06); x.stroke(); x.setLineDash([]);
          x.strokeStyle = "#b83628"; x.beginPath(); x.moveTo(s * .15, -s * .13); x.lineTo(s * .25, -.01); x.moveTo(s * .25, -s * .13); x.lineTo(s * .15, -.01); x.stroke();
        }
      }
      // Machinarium usulu el cizimi bulut dusunce balonu (2 minik yukselen baloncuk + sepya kalem cizgisi!)
      function sayfaSimge(x, b, sp, t, s) {
        var lt = s.realLt != null ? s.realLt : (t - s.t), kap = s.realLt != null ? 99 : (s.t + s.d - t); if (lt < 0 || kap < 0 || !sp) return;
        var k = Math.min(1.06, sBack(lt / .24)) * (kap < .18 ? sEase(kap / .18) : 1), R = s.kucuk ? 32 : 42;
        var spX = sp.x || 500, spY = sp.y || 340;
        var rawY = spY - 48 - R * .45;
        var by = Math.max(146, Math.min(310, rawY)) - Math.sin(lt * 3.4) * 3;
        var offX = spX > 650 ? -82 : spX < 350 ? 82 : (s.kim === "gunes" ? -68 : 68);
        var bx = Math.max(105, Math.min(895, spX + offX));
        x.save(); x.translate(bx, by); x.scale(k, k);
        var fillC = s.mor ? "#ebe3f3" : "#f4e6c6", inkC = "#2b1f15";
        var ddx = Math.max(-56, Math.min(56, spX - bx)), ddy = Math.max(R * .95, Math.min(92, (spY - 8) - by));
        [[ddx * .42, ddy * .58, 7.2], [ddx * .74, ddy * .84, 4.6]].forEach(function (pt) {
          x.fillStyle = fillC; x.strokeStyle = inkC; x.lineWidth = 2.3;
          x.beginPath(); x.arc(pt[0], pt[1], pt[2], 0, 7); x.fill(); x.stroke();
        });
        x.fillStyle = "rgba(18,12,8,.3)";
        x.beginPath();
        for (var ci0 = 0; ci0 < 10; ci0 += 1) { var ca0 = ci0 * Math.PI * 2 / 10, pr0 = (.36 + (ci0 % 2) * .08) * R; x.arc(Math.cos(ca0) * R * .55 + 3, Math.sin(ca0) * R * .43 + 4, pr0, 0, 7); }
        x.fill();
        // Birinci el cizimi bulut konturu + ince ikinci murekkep darbesi (Machinarium el cizgisi!)
        x.fillStyle = fillC; x.strokeStyle = inkC; x.lineWidth = 2.6;
        x.beginPath();
        for (var ci = 0; ci < 10; ci += 1) { var ca = ci * Math.PI * 2 / 10, pr = (.37 + (ci % 2) * .08) * R; x.arc(Math.cos(ca) * R * .55, Math.sin(ca) * R * .43, pr, ca - .74, ca + .74); }
        x.closePath(); x.fill(); x.stroke();
        x.fillStyle = fillC; x.beginPath(); x.ellipse(0, 0, R * .74, R * .56, 0, 0, 7); x.fill();
        x.strokeStyle = "rgba(43,30,20,.26)"; x.lineWidth = 1.1;
        x.beginPath(); x.arc(1, 1, R * .66, .2, 2.7); x.stroke();
        sayfaTaramaCiz(x, -R * .65, R * .16, R * 1.3, R * .34, 6.5, "rgba(74,50,28,.16)", .7);
        sayfaSimgeIc(x, s.k, R * 1.25, t, s.mor);
        x.restore();
      }
      function sayfaSes(k) {
        if (!soundEnabled) return;
        try {
          if (k === "pop") tone(700 + Math.random() * 120, .05, "sine", .03);
          else if (k === "cak") { tone(1250, .04, "square", .028); tone(1650, .07, "triangle", .03); }
          else if (k === "puf") tone(180, .12, "sine", .03);
          else if (k === "yut") { tone(520, .08, "sine", .03); window.setTimeout(function () { tone(340, .12, "sine", .025); }, 70); }
          else if (k === "dalga") tone(440, .1, "triangle", .025);
          else if (k === "geri") tone(330, .1, "triangle", .015);
          else if (k === "kikir") [0, 90, 180].forEach(function (d, i) { window.setTimeout(function () { tone(300 + (i % 2) * 70, .05, "sine", .02); }, d); });
          else if (k === "ani") [0, 110, 220].forEach(function (d, i) { window.setTimeout(function () { tone([660, 880, 1100][i], .12, "sine", .03); }, d); });
        } catch (e) {}
      }
      function sayfaFx(p) { if (SAYFA.fx.length < 260) SAYFA.fx.push(p); }
      // çizgi roman ses yazısı (onomatope): olaylarla birlikte belirir
      function sayfaYazi(pi, m, x, y, b, c, aci) { sayfaFx({ pi: pi, k: "yazi", m: sCev(m), x: x, y: y, t: 0, life: .95, b: b || 56, c: c, aci: aci == null ? -.12 : aci }); }
      // duygu simgeleri (L18.2e): ifade değişince başın üstünde zıplayan manga işaretleri
      var SAYFA_DUYGU = { saskin: "unlem", merak: "soru", telas: "ter", kizgin: "ofke", sevinc: "parilti", yaramaz: "nota", uzgun: "ucnokta", mahcup: "ucnokta", utangac: "ucnokta" };
      function sayfaDuyguTetik(pi, kim, ifade, sp, side, t) {
        var key = SAYFA.faz + "|" + pi + "|" + kim, prev = SAYFA.ifadeSon[key];
        SAYFA.ifadeSon[key] = ifade || "";
        if (!sp || !ifade || prev === ifade) return;
        if (prev === undefined && t < .08) return;
        var tur = SAYFA_DUYGU[ifade]; if (!tur) return;
        var ey = sp.basY != null ? sp.basY : sp.y, ex = (side || 1) * (kim === "murekkep" ? 44 : 68), oy = kim === "murekkep" ? -24 : -48;
        SAYFA.cila.duygu += 1;
        sayfaFx({ pi: pi, k: "duygu", tur: tur, kim: kim, ox: ex, oy: oy, x: sp.x + ex, y: ey + oy, t: 0, life: 1.05, b: kim === "murekkep" ? 24 : 28 });
      }
      function sayfaOdak(pi, cx, cy, renk, life, tohum) {
        SAYFA.cila.odak += 1;
        sayfaFx({ pi: pi, k: "odak", x: cx, y: cy, t: 0, life: life || .48, c: renk || "#fff4cc", tohum: tohum || ("o" + pi) });
      }
      function sayfaDurakla(sn) {
        if (sinemaReduced) return;
        SAYFA.cila.durak += 1;
        SAYFA.durak = Math.max(SAYFA.durak || 0, sn);
      }
      function sayfaOlay(pi, P, t) {
        (P.olay || []).forEach(function (o, i) {
          var id = SAYFA.faz + pi + "_" + i; if (SAYFA.olay[id] || t < o.t) return; SAYFA.olay[id] = 1;
          if (o.tur === "cak" || o.tur === "cakMini") {
            if (o.tur === "cak") { sayfaYazi(pi, "ŞAK!", o.x, o.y - 90, o.buyuk ? 72 : 58, "#ffd23f", -.08); sayfaDurakla(o.buyuk ? .09 : .06); sayfaOdak(pi, o.x, o.y, "#fff2b8", .48, "c" + pi + i); SAYFA.sars = Math.max(SAYFA.sars || 0, o.buyuk ? .55 : .28); }
            var n = o.tur === "cakMini" ? 8 : o.buyuk ? 28 : 16, cc = o.tur === "cakMini" ? "200,160,255" : null;
            for (var j = 0; j < n; j += 1) { var an = j / n * 7 + Math.random() * .3, sp = (o.tur === "cakMini" ? 70 : 150) + Math.random() * 160; sayfaFx({ pi: pi, k: "kivilcim", x: o.x, y: o.y, vx: Math.cos(an) * sp, vy: Math.sin(an) * sp - 40, t: 0, life: .5 + Math.random() * .4, r: 3 + Math.random() * 3, c: cc || ["255,214,110", "255,160,200", "140,210,255"][j % 3], yer: 1 }); }
            sayfaFx({ pi: pi, k: "halka", x: o.x, y: o.y, t: 0, life: .35, r: o.tur === "cakMini" ? 20 : 46, c: cc || "255,240,200" });
            sayfaSes("cak"); if (o.buyuk) sayfaSes("ani");
          } else if (o.tur === "puf") { sayfaToz(pi, o.x, o.y, 6, 0); sayfaSes("puf"); }
          else if (o.tur === "sicra") { sayfaYazi(pi, "ŞAP!", o.x + 70, o.y - 70, 60, "#9fb6ff", .14); sayfaDurakla(.075); SAYFA.sars = Math.max(SAYFA.sars || 0, .42); sayfaOdak(pi, o.x, o.y - 30, "#d8d0ff", .46, "s" + pi + i); sayfaToz(pi, o.x, o.y + 6, 6, 0, "185,178,220"); for (var m2 = 0; m2 < 14; m2 += 1) { var a2 = Math.PI + Math.random() * Math.PI; sayfaFx({ pi: pi, k: "kivilcim", x: o.x, y: o.y, vx: Math.cos(a2) * (80 + Math.random() * 160), vy: Math.sin(a2) * (90 + Math.random() * 120), t: 0, life: .6, r: 4 + Math.random() * 4, c: "43,35,100", yer: 1 }); } sayfaFx({ pi: pi, k: "halka", x: o.x, y: o.y, t: 0, life: .3, r: 30, c: "60,50,140" }); sayfaSes("puf"); sayfaSes("pop"); }
          else if (o.tur === "korku") { SAYFA.sars = Math.max(SAYFA.sars || 0, .78); SAYFA.flas = .85; sayfaDurakla(.08); sayfaOdak(pi, o.x, o.y, "#7ef9ff", .65, "kr" + pi + i); dySfx("korku"); }
          else if (o.tur === "parilti") { sayfaYazi(pi, "PIRIL!", o.x, o.y - 110, 62, "#ffd23f", -.1); sayfaDurakla(.07); SAYFA.sars = Math.max(SAYFA.sars || 0, .34); sayfaOdak(pi, o.x, o.y, "#ffe89e", .52, "p" + pi + i); for (var p2 = 0; p2 < 22; p2 += 1) { var a3 = Math.random() * 7; sayfaFx({ pi: pi, k: "kivilcim", x: o.x, y: o.y, vx: Math.cos(a3) * (60 + Math.random() * 200), vy: Math.sin(a3) * (60 + Math.random() * 200) - 30, t: 0, life: .7, r: 3 + Math.random() * 3, c: "255,214,120" }); } sayfaFx({ pi: pi, k: "halka", x: o.x, y: o.y, t: 0, life: .45, r: 60, c: "255,230,160" }); sayfaSes("ani"); dySfx("yildiz"); }
          else if (o.tur === "muzik") SAYFA.muzikOlay = o.key;
          else if (o.tur === "yut") { sayfaYazi(pi, "HAP!", o.x + 30, o.y - 115, 48, "#e2c8ff", .1); sayfaDurakla(.085); SAYFA.sars = Math.max(SAYFA.sars || 0, .45); sayfaOdak(pi, o.x, o.y, "#d2b0ff", .48, "y" + pi + i); sayfaFx({ pi: pi, k: "halka", x: o.x, y: o.y, t: 0, life: .3, r: 30, c: "200,160,255" }); sayfaSes("yut"); }
          else if (o.tur === "kikir") { sayfaYazi(pi, "hi hi", o.x - 36, o.y - 148, 32, "#dfd0ff", -.14); for (var z = 0; z < 5; z += 1) sayfaFx({ pi: pi, k: "kivilcim", x: o.x + (Math.random() - .5) * 40, y: o.y - 20, vx: (Math.random() - .5) * 50, vy: -60 - Math.random() * 40, t: 0, life: .7, r: 2.5, c: "200,160,255" }); sayfaSes("kikir"); }
          else if (o.tur === "dalga") {
            if (o.yutul) SAYFA.sars = Math.max(SAYFA.sars || 0, .24);
            if (o.geri && o.n >= 3) sayfaOdak(pi, o.hx, o.hy, "#ffe4b5", .44, "d" + pi + i);
            for (var w = 0; w < o.n; w += 1) sayfaFx({ pi: pi, k: "dalga", x: o.x, y: o.y, hx: o.hx, hy: o.hy, t: -w * .16, life: o.geri ? .7 : .85, geri: o.geri, mor: o.mor, yutul: o.yutul });
            sayfaSes(o.geri ? "geri" : "dalga");
          }
        });
      }
      function sayfaFxCiz(x, pi, dt, pos, t) {
        SAYFA.fx.forEach(function (p) {
          if (p.pi !== pi || p.k === "duygu") return;
          var k = Math.max(0, p.t / p.life); if (p.t < 0) return;
          if (p.k === "kivilcim") { var px = p.x + p.vx * p.t, py = p.y + p.vy * p.t + (p.yer ? 220 * p.t * p.t : 0); x.fillStyle = "rgba(" + p.c + "," + (1 - k) + ")"; x.beginPath(); x.arc(px, py, p.r * (1 - k * .5), 0, 7); x.fill(); }
          else if (p.k === "halka") { x.strokeStyle = "rgba(" + p.c + "," + (1 - k) + ")"; x.lineWidth = 6 * (1 - k) + 1; x.beginPath(); x.arc(p.x, p.y, p.r * (.4 + k * 1.6), 0, 7); x.stroke(); }
          else if (p.k === "toz") { x.fillStyle = "rgba(" + (p.c || "190,180,200") + "," + (.55 * (1 - k)) + ")"; x.beginPath(); x.arc(p.x + p.vx * p.t, p.y + p.vy * p.t, p.r * (1 + k), 0, 7); x.fill(); }
          else if (p.k === "duman") { var dr = p.r * (1 + k), dx = p.x + p.vx * p.t, dy2 = p.y + p.vy * p.t, dg = x.createRadialGradient(dx, dy2, 0, dx, dy2, dr); dg.addColorStop(0, "rgba(110,60,160," + (.35 * (1 - k)) + ")"); dg.addColorStop(1, "rgba(60,30,100,0)"); x.fillStyle = dg; x.fillRect(dx - dr, dy2 - dr, dr * 2, dr * 2); }
          else if (p.k === "yazi") dySesYazi(x, p.m, p.x, p.y, p.b, k, p.c, p.aci);
          else if (p.k === "odak") dyOdakCiz(x, p.x, p.y, k, p.c, p.tohum);
          else if (p.k === "dalga") {
            // ses halkası: yumuşak şeffaf ses dalgası (konuşanların arasında süzülür, yüzü kapatmaz)
            var u = sOut(k), wu = .28 + .72 * u, cx = p.x + (p.hx - p.x) * wu, cy = p.y - 36 + (p.hy - p.y) * wu, rr = p.geri ? 36 - 18 * u : 14 + 28 * u;
            if (p.yutul && k > .6) rr *= Math.max(0, 1 - (k - .6) / .4) * 1.4;
            x.strokeStyle = p.mor ? "rgba(200,160,255," + (.55 * (1 - k * .7)).toFixed(2) + ")" : "rgba(255,196,120," + ((p.geri ? .42 * (1 - k) : .48 * (1 - k * .65))).toFixed(2) + ")";
            x.lineWidth = p.geri ? 2 : 2.8; x.beginPath(); x.arc(cx, cy, Math.max(1, rr), -.85, .85); x.stroke(); x.beginPath(); x.arc(cx, cy, Math.max(1, rr), Math.PI - .85, Math.PI + .85); x.stroke();
          }
        });
      }
      function sayfaDuyguCiz(x, pi, pos, t) {
        SAYFA.fx.forEach(function (p) {
          if (p.pi !== pi || p.k !== "duygu" || p.t < 0) return;
          var sp = pos && p.kim && pos[p.kim];
          var cx = sp ? sp.x + (p.ox || 0) : p.x, cy = sp ? (sp.basY != null ? sp.basY : sp.y) + (p.oy || 0) : p.y;
          dyDuyguCiz(x, p.tur, cx, cy, p.b || 38, Math.max(0, p.t / p.life), t);
        });
      }


      // ---- L20 Ek Karakterler: Demirgaga (kronikor), Kirpik (makas), Pirpir (pirpir) ----
      function sayfaKronikorCiz(x, cx, cy, r, t, g) {
        var bak = (g && g.bak) || 1, bob = Math.sin(t * 2.8) * r * .04;
        x.save(); x.translate(cx, cy + bob); x.scale(bak < 0 ? -1 : 1, 1);
        x.fillStyle = "rgba(12,8,4,.28)"; x.beginPath(); x.ellipse(0, r * 1.05, r * .72, r * .16, 0, 0, 7); x.fill();
        // Kurma anahtari (arkada doner)
        x.save(); x.translate(-r * .78, -r * .15); x.rotate(t * 1.6);
        x.strokeStyle = "#b88632"; x.lineWidth = Math.max(1.5, r * .08);
        x.beginPath(); x.moveTo(-r * .25, 0); x.lineTo(r * .25, 0); x.stroke();
        x.beginPath(); x.arc(-r * .28, -r * .14, r * .14, 0, 7); x.arc(-r * .28, r * .14, r * .14, 0, 7); x.stroke();
        x.restore();
        // Pirinc govde & kanatlar
        var bg = x.createLinearGradient(-r, -r, r, r); bg.addColorStop(0, "#8f6232"); bg.addColorStop(.5, "#5c3b1e"); bg.addColorStop(1, "#331e0d");
        x.fillStyle = bg; x.strokeStyle = "#180d06"; x.lineWidth = Math.max(1.8, r * .07);
        x.beginPath(); x.ellipse(0, 0, r * .72, r * .88, 0, 0, 7); x.fill(); x.stroke();
        x.fillStyle = "#c8963e"; x.beginPath(); x.ellipse(0, r * .22, r * .44, r * .46, 0, 0, 7); x.fill(); x.stroke();
        // Baykus kulak tuyleri + gozluklu amber gozler + demir gaga
        x.fillStyle = "#6e4822";
        [[-1, -.78], [1, -.78]].forEach(function (hr) {
          x.beginPath(); x.moveTo(hr[0] * r * .25, -r * .72); x.lineTo(hr[0] * r * .62, -r * 1.12); x.lineTo(hr[0] * r * .65, -r * .56); x.closePath(); x.fill(); x.stroke();
        });
        [[-r * .26, -r * .28], [r * .26, -r * .28]].forEach(function (ey) {
          x.fillStyle = "#2b1c10"; x.beginPath(); x.arc(ey[0], ey[1], r * .25, 0, 7); x.fill(); x.stroke();
          x.fillStyle = "#ffd666"; x.beginPath(); x.arc(ey[0], ey[1], r * .17, 0, 7); x.fill();
          x.fillStyle = "#1a0e05"; x.beginPath(); x.arc(ey[0] + r * .03, ey[1], r * .07, 0, 7); x.fill();
        });
        x.fillStyle = "#7b8492"; x.beginPath(); x.moveTo(-r * .11, -r * .12); x.lineTo(r * .11, -r * .12); x.lineTo(0, r * .1); x.closePath(); x.fill(); x.stroke();
        x.restore();
      }
      function sayfaMakasCiz(x, cx, cy, r, t, g) {
        var bak = (g && g.bak) || -1, snip = Math.abs(Math.sin(t * 4.5)) * .32;
        x.save(); x.translate(cx, cy); x.scale(bak < 0 ? -1 : 1, 1);
        x.fillStyle = "rgba(8,4,10,.34)"; x.beginPath(); x.ellipse(0, r * 1.15, r * .78, r * .18, 0, 0, 7); x.fill();
        // Uzun pasli komur pelerin
        var pg = x.createLinearGradient(0, -r * 1.25, 0, r * 1.15); pg.addColorStop(0, "#3a1b20"); pg.addColorStop(.5, "#231217"); pg.addColorStop(1, "#12090c");
        x.fillStyle = pg; x.strokeStyle = "#0a0406"; x.lineWidth = Math.max(1.8, r * .07);
        x.beginPath(); x.moveTo(0, -r * 1.32); x.quadraticCurveTo(r * .68, -r * .75, r * .74, r * 1.1);
        x.lineTo(-r * .74, r * 1.1); x.quadraticCurveTo(-r * .68, -r * .75, 0, -r * 1.32); x.closePath(); x.fill(); x.stroke();
        // Sivri pasli gozler
        x.fillStyle = "#ff786c";
        x.beginPath(); x.ellipse(-r * .18, -r * .68, r * .11, r * .06, -.2, 0, 7); x.ellipse(r * .18, -r * .68, r * .11, r * .06, .2, 0, 7); x.fill();
        // Dev pasli makas kollari
        x.save(); x.translate(r * .45, r * .08);
        [-snip - .15, snip + .15].forEach(function (ang) {
          x.save(); x.rotate(ang);
          x.fillStyle = "#a3aebc"; x.strokeStyle = "#221210"; x.lineWidth = Math.max(1.3, r * .05);
          x.beginPath(); x.moveTo(0, -r * .08); x.lineTo(r * .85, 0); x.lineTo(0, r * .08); x.closePath(); x.fill(); x.stroke();
          x.restore();
        });
        x.fillStyle = "#b87a38"; x.beginPath(); x.arc(0, 0, r * .12, 0, 7); x.fill(); x.stroke();
        x.restore(); x.restore();
      }
      function sayfaPirpirCiz(x, cx, cy, r, t, g) {
        var bob = Math.sin(t * 5.2) * r * .14, wing = Math.sin(t * 24) * .35;
        x.save(); x.translate(cx, cy + bob);
        // Parlayan kanatlar
        [[-1, -.35 - wing], [1, .35 + wing]].forEach(function (wg) {
          x.save(); x.rotate(wg[1]);
          x.fillStyle = "rgba(182,255,214,.42)"; x.strokeStyle = "#2c6b42"; x.lineWidth = Math.max(1, r * .06);
          x.beginPath(); x.ellipse(wg[0] * r * .62, -r * .18, r * .55, r * .24, wg[0] * .25, 0, 7); x.fill(); x.stroke();
          x.restore();
        });
        // Tomurcuk govde + isik feneri anteni
        x.fillStyle = "#48b66c"; x.strokeStyle = "#163d24"; x.lineWidth = Math.max(1.4, r * .07);
        x.beginPath(); x.arc(0, 0, r * .58, 0, 7); x.fill(); x.stroke();
        x.strokeStyle = "#2e6d42"; x.beginPath(); x.moveTo(0, -r * .56); x.quadraticCurveTo(r * .25, -r * .98, r * .4, -r * .88); x.stroke();
        var gl = x.createRadialGradient(r * .42, -r * .86, 1, r * .42, -r * .86, r * .55);
        gl.addColorStop(0, "rgba(220,255,160,.9)"); gl.addColorStop(1, "rgba(120,240,140,0)");
        x.fillStyle = gl; x.beginPath(); x.arc(r * .42, -r * .86, r * .55, 0, 7); x.fill();
        x.fillStyle = "#f4ff9c"; x.beginPath(); x.arc(r * .42, -r * .86, r * .18, 0, 7); x.fill();
        x.fillStyle = "#102818"; x.beginPath(); x.arc(-r * .18, -r * .08, r * .09, 0, 7); x.arc(r * .18, -r * .08, r * .09, 0, 7); x.fill();
        x.restore();
      }
      // ---- Mürekkep: kitabın çizeri (HIKAYE_PLANI 11a) — damla gövde, kalem ucu şapka, silgi kuyruk ----
      function sayfaMurekkepCiz(x, cx, cy, r, t, g) {
        var ifd = g.ifade || "", sx = g.sx || 1, sy = g.sy || 1, nef = 1 + Math.sin(t * 3.1) * .025;
        x.save(); x.translate(cx, cy); x.rotate((g.egil || 0) + (ifd === "telas" ? Math.sin(t * 22) * .03 : 0)); x.scale(sx * nef, sy / nef);
        // gölge
        x.fillStyle = "rgba(10,6,24,.3)"; x.beginPath(); x.ellipse(0, r * 1.12, r * .95, r * .18, 0, 0, 7); x.fill();
        // silgi kuyruk (arkada, sağ alt)
        x.save(); x.translate(r * .78, r * .62); x.rotate(.7 + Math.sin(t * 4) * .12);
        x.fillStyle = "#b9bfd0"; x.fillRect(-r * .16, -r * .12, r * .32, r * .2);
        x.fillStyle = "#ff8fb1"; stilRR(x, -r * .16, r * .06, r * .32, r * .36, r * .1); x.fill(); x.restore();
        // gövde: damla
        var g1 = x.createLinearGradient(-r, -r * 1.3, r, r * 1.1); g1.addColorStop(0, "#4a3d9a"); g1.addColorStop(.55, "#2b2364"); g1.addColorStop(1, "#140f33");
        x.fillStyle = g1; x.beginPath(); x.moveTo(0, -r * 1.35);
        x.bezierCurveTo(r * .35, -r * .9, r * 1.05, -r * .35, r, r * .15); x.arc(0, r * .15, r, 0, Math.PI);
        x.bezierCurveTo(-r * 1.05, -r * .35, -r * .35, -r * .9, 0, -r * 1.35); x.fill();
        x.strokeStyle = "#0d0a24"; x.lineWidth = Math.max(1.5, r * .07); x.stroke();
        sayfaTaramaCiz(x, r * .16, -r * .1, r * .72, r * 1.1, Math.max(3, r * .15), "rgba(12,8,34,.28)", .75);
        x.fillStyle = "rgba(255,255,255,.35)"; x.beginPath(); x.ellipse(-r * .42, -r * .25, r * .14, r * .3, -.4, 0, 7); x.fill();
        // kalem ucu şapka + pirinç bilezik
        x.fillStyle = "#c8963e"; x.strokeStyle = "#482f0c"; x.lineWidth = Math.max(1, r * .045);
        stilRR(x, -r * .36, -r * 1.24, r * .72, r * .16, r * .05); x.fill(); x.stroke();
        x.save(); x.translate(0, -r * 1.3); x.rotate(-.12 + Math.sin(t * 2.4) * .05);
        var gn = x.createLinearGradient(-r * .3, 0, r * .3, 0); gn.addColorStop(0, "#f7d77a"); gn.addColorStop(.5, "#e2a93a"); gn.addColorStop(1, "#9c6a1c");
        x.fillStyle = gn; x.beginPath(); x.moveTo(-r * .3, r * .1); x.quadraticCurveTo(-r * .32, -r * .35, 0, -r * .8); x.quadraticCurveTo(r * .32, -r * .35, r * .3, r * .1); x.closePath(); x.fill();
        x.strokeStyle = "#5c3d10"; x.lineWidth = Math.max(1, r * .05); x.stroke();
        x.beginPath(); x.moveTo(0, -r * .78); x.lineTo(0, -r * .2); x.stroke(); x.fillStyle = "#5c3d10"; x.beginPath(); x.arc(0, -r * .17, r * .06, 0, 7); x.fill();
        x.restore();
        // kollar (mürekkep iplikleri)
        var kL = g.kolL == null ? .3 + Math.sin(t * 3) * .1 : g.kolL, kR = g.kolR == null ? -.3 - Math.sin(t * 3 + 1) * .1 : g.kolR;
        [[-1, kL], [1, kR]].forEach(function (q) {
          var k = q[0], an = q[1], bx = k * r * .92, by = r * .2, ex = bx + k * Math.sin(Math.abs(an)) * r * .55, ey = by + Math.cos(an) * r * .55;
          x.strokeStyle = "#241c55"; x.lineWidth = r * .16; x.lineCap = "round"; x.beginPath(); x.moveTo(bx, by); x.quadraticCurveTo(bx + k * r * .25, by + r * .1, ex, ey); x.stroke();
          x.fillStyle = "#241c55"; x.beginPath(); x.arc(ex, ey, r * .13, 0, 7); x.fill();
        });
        // yüz
        var bak = (g.bak || 0) * r * .12, bl = (t % 3.1) < .09 ? .12 : 1, ek = ifd === "saskin" ? 1.25 : 1;
        [-1, 1].forEach(function (k) {
          var ex = k * r * .36 + bak, ey = -r * .1;
          x.fillStyle = "#fff"; x.beginPath(); x.ellipse(ex, ey, r * .25 * ek, r * .3 * ek * bl, 0, 0, 7); x.fill();
          if (bl > .5) { x.fillStyle = "#120c2a"; x.beginPath(); x.arc(ex + bak * .6, ey + r * .03, r * .14 * ek, 0, 7); x.fill(); x.fillStyle = "#fff"; x.beginPath(); x.arc(ex + bak * .6 - r * .05, ey - r * .04, r * .05, 0, 7); x.fill(); }
          var kt = ifd === "kizgin" ? .5 : ifd === "telas" ? -.45 : ifd === "utangac" ? -.3 : 0, kby = ey - r * (ifd === "saskin" ? .48 : .38);
          x.strokeStyle = "#0d0a24"; x.lineWidth = r * .08; x.lineCap = "round"; x.beginPath(); x.moveTo(ex - r * .2, kby + k * kt * r * .14 * -1); x.lineTo(ex + r * .2, kby + k * kt * r * .14); x.stroke();
        });
        var my = r * .42, ag = g.agiz || 0;
        x.fillStyle = "#3a0d24"; x.strokeStyle = "#0d0a24"; x.lineWidth = r * .07;
        if (ag > .05) { x.beginPath(); x.ellipse(bak * .5, my, r * .2, r * (.05 + .17 * ag), 0, 0, 7); x.fill(); }
        else if (ifd === "kizgin" || ifd === "telas") { x.beginPath(); x.moveTo(-r * .18 + bak * .5, my + r * .04); x.quadraticCurveTo(bak * .5, my - r * .06, r * .18 + bak * .5, my + r * .04); x.stroke(); }
        else if (ifd === "saskin") { x.beginPath(); x.ellipse(bak * .5, my, r * .09, r * .12, 0, 0, 7); x.fill(); }
        else { x.beginPath(); x.arc(bak * .5, my - r * .1, r * .18, .2 * Math.PI, .8 * Math.PI); x.stroke(); }
        if (ifd === "utangac") { x.fillStyle = "rgba(255,130,180,.45)"; [-1, 1].forEach(function (k) { x.beginPath(); x.ellipse(k * r * .55, r * .22, r * .14, r * .08, 0, 0, 7); x.fill(); }); }
        if (ifd === "telas") { x.fillStyle = "#7fb8ff"; x.beginPath(); x.ellipse(r * .78, -r * .55 + (t * 30 % 12), r * .07, r * .11, 0, 0, 7); x.fill(); }
        x.restore();
      }
      function sayfaMurekkep(x, pi, M, t, konusan, canli) {
        var al = sIz(M.a, t); if (al <= .01) return null;
        var mx = sIz(M.x, t), my = sIz(M.y, t), r = M.r || 34;
        if (canli) {
          var vy = (sIz(M.y, t + .05) - my) / .05, ma = SAYFA.mAir[pi] || { vy: 0 };
          if (ma.vy > 55 && vy <= 10 && my >= 460) sayfaToz(pi, mx, my + r * 1.05, 4, 0, "185,178,220");
          SAYFA.mAir[pi] = { vy: vy };
        }
        var pz = sAdim(M.poz, t), kol = {};
        if (pz.v === "isaret") kol = { kolR: -2.1, kolL: .3 }; else if (pz.v === "kollar") kol = { kolL: 2.4, kolR: -2.4 }; else if (pz.v === "yaz") kol = { kolR: -1.6 - Math.sin(t * 14) * .3, kolL: .3 };
        else if (konusan) kol = { kolL: .6 + Math.sin(t * 9) * .5, kolR: -.6 - Math.sin(t * 7 + 1) * .5 };
        x.save(); x.globalAlpha = al;
        sayfaMurekkepCiz(x, mx, my, r, t, { ifade: sAdim(M.ifade, t).v, bak: sIz(M.bak, t), sx: M.sx ? sIz(M.sx, t) : 1, sy: M.sy ? sIz(M.sy, t) : 1, egil: M.egil ? sIz(M.egil, t) : 0, agiz: konusan ? .2 + .8 * Math.abs(Math.sin(t * 18)) : 0, kolL: kol.kolL, kolR: kol.kolR });
        x.restore();
        return { x: mx, y: Math.min(300, my - r * 2.2 * (M.sy ? sIz(M.sy, t) : 1)), basY: my - r * 1.45 * (M.sy ? sIz(M.sy, t) : 1) }; // balon kahramanların başlarının üstünde kalır, duygu simgesi kendi başının yanında
      }
      // ---- mürekkeple havaya çizim (Mürekkep'in kalemi; Gölge'nin mor taklidi) ----
      function sayfaCizim(x, C, t) {
        (C || []).forEach(function (c) {
          var u = sKis((t - c.t) / c.d); if (u <= 0) return;
          var sol = c.sil ? 1 - sKis((t - c.t - c.d - .4) / .5) : 1 - sKis((t - c.t - c.d - 2.2) / .8); if (sol <= 0) return;
          x.save(); x.translate(c.x, c.y); x.globalAlpha = sol; x.strokeStyle = c.mor ? "#c9a8ff" : "#e5d5aa"; x.lineWidth = c.s * .08; x.lineCap = "round"; x.lineJoin = "round";
          var yol = function (pts) { var n = pts.length - 1, k = u * n, i = Math.floor(k); x.beginPath(); x.moveTo(pts[0][0], pts[0][1]); for (var j = 1; j <= Math.min(i, n); j += 1) x.lineTo(pts[j][0], pts[j][1]); if (i < n) { var f = k - i; x.lineTo(pts[i][0] + (pts[i + 1][0] - pts[i][0]) * f, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * f); } x.stroke(); };
          var w = function (v) { return c.egri ? v + Math.sin(v * .3 + c.t * 9) * c.s * .06 : v; };
          if (c.tur === "tik") yol([[-c.s * .5, 0], [w(-c.s * .1), c.s * .4], [c.s * .6, -c.s * .5]]);
          else if (c.tur === "liste") {
            for (var l = 0; l < 3; l += 1) { var lu = sKis(u * 3 - l); if (lu <= 0) continue; x.beginPath(); x.arc(-c.s * .6, -c.s * .4 + l * c.s * .45, c.s * .06, 0, 7); x.fillStyle = x.strokeStyle; x.fill(); x.beginPath(); x.moveTo(-c.s * .4, -c.s * .4 + l * c.s * .45); x.lineTo(-c.s * .4 + c.s * 1.2 * lu, -c.s * .4 + l * c.s * .45); x.stroke(); }
            if (u > .8) { x.globalAlpha = sol * sKis((u - .8) / .2); x.fillStyle = x.strokeStyle; x.font = "700 " + c.s * .9 + "px " + DY_FONT; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText("10", c.s * 1.25, -c.s * .05); }
          } else if (c.tur === "sil") { var pts = []; for (var z = 0; z <= 10; z += 1) pts.push([-c.s * .6 + z * c.s * .12, (z % 2 ? -1 : 1) * c.s * .25]); yol(pts); }
          x.restore();
        });
      }
      // ---- konuşma balonu (altyazı; panel düzleminde, ekranda okunur boyda) — L18.2d, kurallar sa_diyalog.js başında ----
      var SAYFA_BALON = { gunes: ["#fffdf6", "#2a1838"], bulut: ["#fffdf6", "#2a1838"], murekkep: ["#f3efff", "#1d1546"], golge: ["rgba(36,22,58,.95)", "#efe4ff"], yanki: ["rgba(255,252,244,.8)", "#5a4a5e"] };
      function sayfaBalon(x, s, sp, t, ma, gor) {
        var son = s.t + s.d + .7, lt = t - s.t; if (lt < 0 || t > son || !sp) return;
        var A = dyAyar(), metin = sCev(s.tr), P = dyParca(metin), k0 = SAYFA.konusma, simdi = k0 && k0.s === s, n = P.length;
        if (simdi && !SAYFA.zorla[s._id] && !sinemaReduced) {
          n = dyGorunen(P, performance.now() - k0.bas, A.ms);
          for (var bi = (k0.n || 0); bi < n; bi += 1) dyBlip(s.kim === "yanki" ? (k0.yankiKim || "gunes") : s.kim, P, bi);
          k0.n = n; if (n >= P.length && !k0.tamam) k0.tamam = performance.now();
        }
        var renk = SAYFA_BALON[s.kim] || SAYFA_BALON.bulut, kimRenk = dyRenk(s.kim), fs = Math.max(22, 15 / ma) * A.boy, pad = fs * .62, maxW = Math.min(gor[1] - gor[0] - 40, fs * 14);
        var fisil = s.ton === "fisilti" || s.kim === "yanki";
        var diken = s.ton === "telas" ? fs * .34 : 0; /* telaş/bağırma: dikenli balon */
        x.save();
        x.font = "800 " + fs + "px " + DY_FONT;
        var duz = dyDuz(metin), lines = sahneSatir(x, duz, maxW), bw = 0; lines.forEach(function (l) { bw = Math.max(bw, x.measureText(l).width); });
        bw += pad * 2; var bh = lines.length * fs * 1.24 + pad * 1.4;
        var k = Math.min(1.1, sBack(lt / .2)) * (t > son - .2 ? sEase((son - t) / .2) : 1);
        var ax = Math.max(gor[0] + bw / 2 + 12, Math.min(gor[1] - bw / 2 - 12, sp.x + (s.kim === "gunes" ? fs : s.kim === "bulut" ? -fs : 0))), ay = Math.max(gor[2] + bh + fs * 1.1, sp.y - fs * .5);
        var bx = ax - bw / 2, by = ay - bh;
        x.translate(sp.x, ay); x.scale(k, k); x.translate(-sp.x, -ay);
        if (s.ton === "telas" && !sinemaReduced) x.translate(Math.sin(t * 40) * fs * .04, 0);
        var rr = Math.min(fs * .9, bh / 2), tx = Math.max(bx + rr + 6, Math.min(bx + bw - rr - 6, sp.x));
        var kuyruk = s.kim === "yanki" ? null : [tx, sp.x, Math.max(by + bh + fs * .55, sp.y), fs * .42];
        // yarım ton gölge (çizgi roman baskısı), sonra balon gövdesi titrek el çizgisiyle
        x.save(); x.translate(fs * .18, fs * .2); dyKenar(x, bx, by, bw, bh, rr, kuyruk, s._id, fs * .1, diken); x.clip();
        x.fillStyle = "rgba(20,8,40,.38)"; var nok = fs * .32, dm = diken * 1.4; for (var hy = by - nok - dm; hy < by + bh + fs * 2 + dm; hy += nok) for (var hx = bx - nok - dm + ((hy / nok) % 2) * nok / 2; hx < bx + bw + nok + dm; hx += nok) { x.beginPath(); x.arc(hx, hy, nok * .26, 0, 7); x.fill(); }
        x.restore();
        dyKenar(x, bx, by, bw, bh, rr, kuyruk, s._id, fs * .1, diken);
        x.fillStyle = renk[0]; x.fill();
        x.lineWidth = Math.max(3, fs * .15); x.lineJoin = "round"; x.strokeStyle = s.kim === "golge" ? "#b58cff" : "#1a1030";
        if (fisil) x.setLineDash([fs * .32, fs * .26]);
        x.stroke(); x.setLineDash([]);
        if (s.kim === "murekkep") { x.fillStyle = "#2b2364"; [[.15, 1], [.8, .7], [.5, 1.2]].forEach(function (d, i) { x.beginPath(); x.arc(bx + bw * d[0], by + bh + fs * .2 * d[1] + Math.sin(t * 3 + i) * 2, fs * .09 * d[1], 0, 7); x.fill(); }); }
        // konuşan adı etiketi (XAG 104: konuşanı belirt) — karakterin kendi renginde
        if (s.kim !== "yanki") {
          var ad = dyAd(s.kim), afs = fs * .62; x.font = "800 " + afs + "px " + DY_FONT;
          var aw = x.measureText(ad).width + afs * 1.1, ah = afs * 1.45, axx = bx + fs * .35, ayy = by - ah * .62;
          x.save(); x.translate(axx + aw / 2, ayy + ah / 2); x.rotate(-.05); x.translate(-(axx + aw / 2), -(ayy + ah / 2));
          stilRR(x, axx, ayy, aw, ah, ah / 2); x.fillStyle = kimRenk; x.fill(); x.lineWidth = Math.max(2, fs * .1); x.strokeStyle = "#1a1030"; x.stroke();
          x.fillStyle = dyKoyu(kimRenk) ? "#fff" : "#1a1030"; x.textBaseline = "middle"; x.textAlign = "center"; x.fillText(ad, axx + aw / 2, ayy + ah / 2 + afs * .05);
          x.restore();
        }
        // metin: harf harf, efektlerle
        x.font = (fisil ? "600 " : "800 ") + fs + "px " + DY_FONT; x.textBaseline = "middle"; x.textAlign = "left";
        var sayac = 0, sat = 0, now = performance.now() / 1000;
        for (var li = 0; li < lines.length; li += 1) {
          var cx0 = bx + pad, cy0 = by + pad * .78 + (li + .5) * fs * 1.24, L = lines[li];
          for (var ci = 0; ci < L.length; ci += 1) {
            while (sayac < P.length && P[sayac].c !== L.charAt(ci)) sayac += 1;
            var pc = P[sayac] || { c: L.charAt(ci), ef: "" }; if (sayac >= n) { sat = 1; break; }
            var dx = 0, dy = 0, col = renk[1], ew = x.measureText(pc.c).width;
            if (pc.ef === "vurgu") { col = s.kim === "golge" ? "#ffd36a" : kimRenk === "#fffdf6" ? "#d2451e" : kimRenk; dy = -Math.abs(Math.sin(now * 6 + ci * .5)) * fs * .08; }
            else if (pc.ef === "dalga") dy = Math.sin(now * 5 + ci * .7) * fs * .1;
            else if (pc.ef === "titre") { dx = (Math.random() - .5) * fs * .08; dy = (Math.random() - .5) * fs * .08; }
            // yeni beliren harf hafif zıplar
            var yas = simdi && !SAYFA.zorla[s._id] ? (performance.now() - k0.bas) / A.ms - P[sayac].an : 9;
            if (yas < 2.5) dy -= (1 - yas / 2.5) * fs * .12;
            if (pc.ef === "vurgu" && dyKoyu(col) === false) { x.lineWidth = fs * .12; x.strokeStyle = "#1a1030"; x.strokeText(pc.c, cx0 + dx, cy0 + dy); }
            x.fillStyle = col; x.fillText(pc.c, cx0 + dx, cy0 + dy); cx0 += ew; sayac += 1;
          }
          if (sat) break;
          sayac += 1;
        }
        // ▼ ilerleme işareti: satır tamam ve okunuyor
        if (simdi && n >= P.length) { var bo = Math.abs(Math.sin(now * 5)) * fs * .15; x.fillStyle = kimRenk; x.strokeStyle = "#1a1030"; x.lineWidth = fs * .06; x.beginPath(); x.moveTo(bx + bw - pad * .9, by + bh - pad * .7 + bo); x.lineTo(bx + bw - pad * .3, by + bh - pad * .7 + bo); x.lineTo(bx + bw - pad * .6, by + bh - pad * .3 + bo); x.closePath(); x.fill(); x.stroke(); }
        x.restore();
      }
      // ---- Celeste / Nintendo tarzı canlı portre + alt arcade diyalog kutusu ----
      function sayfaPortreCiz(x, kim, px, py, sz, t, konusan, ifade, parla) {
        var r = sz * .14, kimRenk = dyRenk(kim), now = performance.now() / 1000;
        var talkBob = konusan && !sinemaReduced ? -Math.abs(Math.sin(now * 22)) * sz * .055 : 0;
        var nefes = !sinemaReduced ? Math.sin(now * 3.4) * .018 : 0;
        x.save();
        // Portre cercevesi: Machinarium yasli capraz taramali eskiz kagidi + percinli oksit bronz cerceve!
        stilRR(x, px, py, sz, sz, Math.min(5, r));
        var bg = x.createRadialGradient(px + sz * .5, py + sz * .42, sz * .06, px + sz * .5, py + sz * .5, sz * .75);
        if (ifade === "telas" || ifade === "kizgin") { bg.addColorStop(0, "#e6c79c"); bg.addColorStop(1, "#9a6c40"); }
        else if (ifade === "sevinc") { bg.addColorStop(0, "#f2e2bc"); bg.addColorStop(1, "#bfa26a"); }
        else if (kim === "golge") { bg.addColorStop(0, parla > 0 ? "#4a334e" : "#281e3c"); bg.addColorStop(1, "#110b20"); }
        else { bg.addColorStop(0, "#ead9b4"); bg.addColorStop(1, "#b49664"); }
        x.fillStyle = bg; x.fill();
        x.save(); stilRR(x, px + 3, py + 3, sz - 6, sz - 6, Math.max(2, r - 3)); x.clip();
        sayfaTaramaCiz(x, px + 3, py + 3, sz - 6, sz - 6, 7, "rgba(64,42,22,.16)", .75);
        if (ifade === "sevinc" && !sinemaReduced) {
          x.save(); x.translate(px + sz * .5, py + sz * .5); x.rotate(now * .55);
          x.fillStyle = "rgba(255,244,204,.24)";
          for (var ri = 0; ri < 8; ri += 1) { x.rotate(Math.PI / 4); x.beginPath(); x.moveTo(0, 0); x.lineTo(-sz * .08, -sz); x.lineTo(sz * .08, -sz); x.closePath(); x.fill(); }
          x.restore();
        } else if ((ifade === "telas" || ifade === "kizgin") && !sinemaReduced) {
          x.strokeStyle = "rgba(155,46,24,.28)"; x.lineWidth = 2;
          for (var li2 = 0; li2 < 6; li2 += 1) { var lx = px + ((li2 * 27 + now * 160) % (sz * 1.4)) - sz * .2; x.beginPath(); x.moveTo(lx, py + sz); x.lineTo(lx + sz * .35, py); x.stroke(); }
        } else if (kim === "golge") {
          for (var gi = 0; gi < 6; gi += 1) {
            var gx2 = px + sz * (.15 + .7 * sayfaHash(gi * 5 + 3)), gy2 = py + ((sz * sayfaHash(gi * 5 + 7) - now * 18) % sz + sz) % sz;
            x.fillStyle = parla > 0 ? "rgba(232,180,68,.55)" : "rgba(104,78,136,.42)";
            x.beginPath(); x.arc(gx2, gy2, 2.2, 0, 7); x.fill();
          }
        }
        if (kim === "bulut" || kim === "gunes") {
          var a = {
            key: kim, moving: false, still: 1, phase: 0, face: 1, dirY: 1, sq: 0, hairO: 0, hairV: 0,
            blink: (now % 3.6) > 3.46 ? .1 : 0, cheer: 0, live: !sinemaReduced, dist: 0, tv: 0, turnK: 0,
            hop: 0, walkAmt: 0, pers: HD_DEF[kim].pers, lookX: kim === "gunes" ? -.18 : .18,
            ifade: ifade || (konusan ? "mutlu" : ""), agiz: konusan ? .25 + .75 * Math.abs(Math.sin(now * 18)) : 0,
            kolL: null, kolR: null
          };
          var hs = sz * 1.36;
          x.save(); x.translate(px + sz * .5, py + sz * 1.46 + talkBob);
          x.scale(1 - nefes * .5, 1 + nefes);
          try { hdDrawHero(x, hdHeroLook(kim), a, hs, performance.now(), hdEye(HD_DEF[kim].light)); } catch (e) {}
          x.restore();
        } else if (kim === "murekkep") {
          var mr = sz * .34;
          x.save(); x.translate(px + sz * .5, py + sz * .62 + talkBob);
          x.scale(1 - nefes, 1 + nefes);
          sayfaMurekkepCiz(x, 0, 0, mr, now, { ifade: ifade || "mutlu", bak: -.2, agiz: konusan ? .8 : 0, sx: 1, sy: 1 });
          x.restore();
        } else if (kim === "golge") {
          var gr = sz * .45;
          x.save(); x.translate(px + sz * .5, py + sz * .85 + talkBob);
          sayfaGolgeCiz(x, 0, 0, gr, now, { ifade: ifade || "merak", bak: -.2, parla: parla || 0, sx: 1, sy: 1, portre: 1 });
          x.restore();
        } else if (kim === "kronikor") {
          x.save(); x.translate(px + sz * .5, py + sz * .56 + talkBob);
          sayfaKronikorCiz(x, 0, 0, sz * .36, now, { bak: 1 });
          x.restore();
        } else if (kim === "makas") {
          x.save(); x.translate(px + sz * .48, py + sz * .66 + talkBob);
          sayfaMakasCiz(x, 0, 0, sz * .36, now, { bak: -1 });
          x.restore();
        } else if (kim === "pirpir") {
          x.save(); x.translate(px + sz * .48, py + sz * .58 + talkBob);
          sayfaPirpirCiz(x, 0, 0, sz * .36, now, {});
          x.restore();
        }
        x.restore();
        // Oksitlenmis bronz/murekkep cift cerceve + 4 kose pirinc percini
        var brR = Math.min(5, r);
        stilRR(x, px, py, sz, sz, brR);
        x.lineWidth = Math.max(3, sz * .042); x.strokeStyle = "#2b1d12"; x.stroke();
        stilRR(x, px + 3, py + 3, sz - 6, sz - 6, Math.max(2, brR - 2));
        x.lineWidth = 1.6; x.strokeStyle = "#b58238"; x.stroke();
        [[px + 6, py + 6], [px + sz - 6, py + 6], [px + 6, py + sz - 6], [px + sz - 6, py + sz - 6]].forEach(function (rv2) {
          x.fillStyle = "#deb364"; x.beginPath(); x.arc(rv2[0], rv2[1], 2.1, 0, 7); x.fill();
        });
        x.restore();
      }
      function sayfaArcadeKutu(x, W, H, P, lt, spScreenX) {
        var k0 = SAYFA.konusma;
        if (!k0 || !P.soz || P.soz.indexOf(k0.s) < 0 || SAYFA.zorla[k0.s._id] || lt < k0.s.t) return;
        var s = k0.s, A = dyAyar(), metin = sCev(s.tr), Pm = dyParca(metin), now = performance.now() / 1000;
        var n = SAYFA.zorla[s._id] ? Pm.length : dyGorunen(Pm, performance.now() - k0.bas, A.ms);
        for (var bi = (k0.n || 0); bi < n; bi += 1) dyBlip(s.kim === "yanki" ? (k0.yankiKim || "gunes") : s.kim, Pm, bi);
        k0.n = n; if (n >= Pm.length && !k0.tamam) k0.tamam = performance.now();
        var konusan = !k0.tamam, kimRenk = dyRenk(s.kim), fisil = s.ton === "fisilti" || s.kim === "yanki", telas = s.ton === "telas";
        var por = W < H, u = Math.min(W, H) / 720;
        var bw = Math.min(W * (por ? .94 : .84), 980);
        var bustSz = s.kim === "yanki" ? 0 : Math.round(Math.min(por ? 104 : 152, bw * .19));
        var pad = Math.round(Math.max(14, 18 * u));
        var txtMaxW = Math.max(130, bw - pad * 2.8 - (bustSz ? bustSz + pad * 1.15 : 0));
        var fs = Math.round(Math.max(15, (por ? 18 : 21) * u) * Math.min(1.42, A.boy));
        x.save(); x.setTransform(1, 0, 0, 1, 0, 0);
        x.font = (fisil ? "600 " : "800 ") + fs + "px " + DY_FONT;
        var duzMetin = dyDuz(metin), lines = sahneSatir(x, duzMetin, txtMaxW), maxBh = Math.round(H * .26);
        while (fs > 12 && (lines.length > 3 || lines.length * fs * 1.3 + pad * 1.8 > maxBh)) {
          fs -= 1; x.font = (fisil ? "600 " : "800 ") + fs + "px " + DY_FONT; lines = sahneSatir(x, duzMetin, txtMaxW);
        }
        var bh = Math.min(maxBh, Math.max(Math.round((por ? 78 : 96) * u) + pad * 1.2, lines.length * fs * 1.3 + pad * 1.8));
        var bx = (W - bw) / 2, by = H - bh - Math.max(12, 18 * u), rr = Math.round(4 * u);
        var openU = Math.min(1, (performance.now() - k0.bas) / 180);
        var pop = sinemaReduced ? 1 : (.92 + .08 * sBack(openU));
        var sx = telas && !sinemaReduced && konusan ? Math.sin(now * 20) * 1.4 : 0;
        var sy = telas && !sinemaReduced && konusan ? Math.cos(now * 24) * 1.1 : 0;
        x.translate(bx + bw / 2 + sx, by + bh / 2 + sy); x.scale(pop, pop); x.translate(-(bx + bw / 2), -(by + bh / 2));
        var kenarRenk = "#22150c";
        x.save(); x.fillStyle = "rgba(8,6,4,.62)"; stilRR(x, bx + 5, by + 7, bw, bh, rr + 3); x.fill(); x.restore();
        x.fillStyle = "#312014"; stilRR(x, bx - 4 * u, by - 4 * u, bw + 8 * u, bh + 8 * u, rr + 4); x.fill();
        x.strokeStyle = "#160d07"; x.lineWidth = Math.max(2, 2.4 * u); x.stroke();
        var bg = x.createLinearGradient(bx, by, bx, by + bh);
        bg.addColorStop(0, s.kim === "golge" ? "#e8ded2" : "#f2e3b8");
        bg.addColorStop(1, s.kim === "golge" ? "#cab9ac" : "#d0b57c");
        if (typeof dyKenar === "function") dyKenar(x, bx, by, bw, bh, rr + 2, null, s._id || "p", 2.2, 0);
        else stilRR(x, bx, by, bw, bh, rr + 2);
        x.fillStyle = bg; x.fill();
        x.lineWidth = Math.max(2.2, 2.8 * u); x.strokeStyle = kenarRenk;
        if (fisil) x.setLineDash([8 * u, 6 * u]);
        x.stroke(); x.setLineDash([]);
        x.strokeStyle = "rgba(136,84,32,.36)"; x.lineWidth = Math.max(1, 1.3 * u);
        stilRR(x, bx + 5 * u, by + 5 * u, bw - 10 * u, bh - 10 * u, rr); x.stroke();
        x.strokeStyle = "rgba(96,68,36,.13)"; x.lineWidth = 1;
        for (var ry2 = by + 24 * u; ry2 < by + bh - 12 * u; ry2 += 18 * u) { x.beginPath(); x.moveTo(bx + 18, ry2); x.lineTo(bx + bw - 18, ry2); x.stroke(); }
        sayfaTaramaCiz(x, bx + bw - 74 * u, by + 6 * u, 68 * u, bh - 12 * u, 7, "rgba(74,48,24,.12)", .55);
        x.strokeStyle = "rgba(112,64,24,.18)"; x.lineWidth = 2.4; x.beginPath(); x.arc(bx + bw - 34 * u, by + bh - 18 * u, 16 * u, 0, 5.2); x.stroke();
        sayfaBantCiz(x, bx + bw - 22 * u, by + 3 * u, 34 * u, 11 * u, .45);
        sayfaBantCiz(x, bx + 22 * u, by + 3 * u, 34 * u, 11 * u, -.42);
        [[bx + 8 * u, by + 8 * u], [bx + bw - 8 * u, by + 8 * u], [bx + 8 * u, by + bh - 8 * u], [bx + bw - 8 * u, by + bh - 8 * u]].forEach(function (rv3) {
          x.fillStyle = "#c99642"; x.beginPath(); x.arc(rv3[0], rv3[1], 2.5 * u, 0, 7); x.fill();
          x.strokeStyle = "#24170d"; x.lineWidth = 1; x.stroke();
        });
        if (!sagPortre) {
          x.fillStyle = "rgba(138,39,24,.78)"; x.beginPath(); x.arc(bx + bw - 22 * u, by + bh - 20 * u, 8.5 * u, 0, 7); x.fill();
          x.strokeStyle = "rgba(255,222,158,.5)"; x.lineWidth = 1; x.beginPath(); x.arc(bx + bw - 22 * u, by + bh - 20 * u, 5.5 * u, 0, 7); x.stroke();
        }
        var sagPortre = s.kim === "murekkep" || s.kim === "golge";
        var slideU = sinemaReduced ? 1 : sBack(Math.min(1, (performance.now() - k0.bas) / 210));
        var tx0 = bx + pad;
        if (bustSz > 0) {
          var slideOff = (1 - slideU) * (sagPortre ? 84 : -84);
          var bpx = (sagPortre ? (bx + bw - pad * .6 - bustSz) : (bx + pad * .6)) + slideOff;
          var bpy = by + bh - bustSz - Math.round(8 * u);
          var ifd = s.kim === "bulut" || s.kim === "gunes" ? sAdim(P.oyuncular[s.kim].ifade, lt).v : s.kim === "murekkep" && P.murekkep ? sAdim(P.murekkep.ifade, lt).v : s.kim === "golge" && P.golge ? sAdim(P.golge.ifade, lt).v : "";
          var gPar = s.kim === "golge" && P.golge ? sIz(P.golge.parla, lt) : 0;
          sayfaTaramaCiz(x, bpx + 8, Math.max(by - 28, bpy + 8), bustSz - 16, bustSz - 16, 7, "rgba(74,48,26,.16)", .7);
          sayfaPortreCiz(x, s.kim, bpx, bpy, bustSz, lt, konusan, ifd, gPar);
          if (!sagPortre) tx0 = bx + pad * 1.6 + bustSz;
        }
        // Konusan adi: oksitlenmis bakir / kayrak metal percinli plaka (neon hap yok!)
        if (s.kim !== "yanki") {
          var ad = dyAd(s.kim).toUpperCase(), afs = Math.round(fs * .68);
          x.font = "800 " + afs + "px " + DY_FONT;
          var aw = x.measureText(ad).width + afs * 1.8, ah = afs * 1.58;
          var axx = sagPortre ? (bx + bw - pad * 1.6 - bustSz - aw) : tx0, ayy = by - ah * .62;
          var plCol = s.kim === "gunes" ? "#915324" : s.kim === "bulut" ? "#345e7d" : s.kim === "golge" ? "#4e3f64" : "#5e4c3a";
          x.fillStyle = "rgba(12,8,5,.5)"; stilRR(x, axx + 2, ayy + 3, aw, ah, 3); x.fill();
          x.fillStyle = plCol; stilRR(x, axx, ayy, aw, ah, 3); x.fill();
          x.lineWidth = Math.max(2, 2.4 * u); x.strokeStyle = "#1b120b"; stilRR(x, axx, ayy, aw, ah, 3); x.stroke();
          x.fillStyle = "#dfb262";
          [axx + 6 * u, axx + aw - 6 * u].forEach(function (rx3) { x.beginPath(); x.arc(rx3, ayy + ah / 2, 1.9 * u, 0, 7); x.fill(); });
          x.fillStyle = "#f9edd4"; x.textBaseline = "middle"; x.textAlign = "center";
          x.fillText(ad, axx + aw / 2, ayy + ah / 2 + 1);
        }
        // Harf harf el yazisi murekkep metni (kutu ic sinirlarina kesin clip -> SIFIR TASMA!)
        x.save();
        x.beginPath(); x.rect(tx0 - 4, by + 8, txtMaxW + 8, bh - 16); x.clip();
        x.font = (fisil ? "600 " : "800 ") + fs + "px " + DY_FONT; x.textBaseline = "middle"; x.textAlign = "left";
        var sayac = 0, sat = 0, tyStart = by + (bh - lines.length * fs * 1.32) / 2 + fs * .66;
        for (var li = 0; li < lines.length; li += 1) {
          var cx0 = tx0, cy0 = tyStart + li * fs * 1.32, L = lines[li];
          for (var ci = 0; ci < L.length; ci += 1) {
            while (sayac < Pm.length && Pm[sayac].c !== L.charAt(ci)) sayac += 1;
            var pc = Pm[sayac] || { c: L.charAt(ci), ef: "" }; if (sayac >= n) { sat = 1; break; }
            var dx = 0, dy = 0, col = fisil ? "#4a3868" : "#241910", ew = x.measureText(pc.c).width;
            if (pc.ef === "vurgu") { col = "#b84818"; dy = -Math.abs(Math.sin(now * 5 + ci * .45)) * fs * .07; }
            else if (pc.ef === "dalga") { col = "#4e397a"; dy = Math.sin(now * 4 + ci * .6) * fs * .08; }
            else if (pc.ef === "titre") { col = "#a62418"; dx = Math.sin(now * 24 + ci) * fs * .04; dy = Math.cos(now * 22 + ci) * fs * .04; }
            var yas = !SAYFA.zorla[s._id] ? (performance.now() - k0.bas) / A.ms - Pm[sayac].an : 9;
            if (yas < 2.2) dy -= (1 - yas / 2.2) * fs * .12;
            x.fillStyle = col; x.fillText(pc.c, cx0 + dx, cy0 + dy); cx0 += ew; sayac += 1;
          }
          if (sat) break;
          sayac += 1;
        }
        x.restore();
        // ▼ Zıplayan sepya/pirinc ilerleme oku + ince otomatik akis cizgisi
        if (n >= Pm.length) {
          var bo = sinemaReduced ? 0 : Math.abs(Math.sin(now * 5.5)) * 5 * u;
          var ix = sagPortre ? (bx + pad + 12 * u) : (bx + bw - pad - 12 * u), iy = by + bh - pad * .85;
          x.fillStyle = "#b84818"; x.strokeStyle = "#2b1f15"; x.lineWidth = 2;
          x.beginPath(); x.moveTo(ix - 7 * u, iy - 5 * u + bo); x.lineTo(ix + 7 * u, iy - 5 * u + bo); x.lineTo(ix, iy + 5 * u + bo); x.closePath(); x.fill(); x.stroke();
          var okuMs = Math.max(1500, dyDuz(metin).length / A.oku * 1000);
          var prog = k0.tamam ? Math.min(1, Math.max(0, (performance.now() - k0.tamam) / okuMs)) : 0;
          x.fillStyle = "rgba(92,68,42,.22)"; x.fillRect(bx + 12, by + bh - 6, (bw - 24), 2.5);
          x.fillStyle = "#b87a24"; x.fillRect(bx + 12, by + bh - 6, (bw - 24) * prog, 2.5);
        }
        x.restore();
      }
      function sayfaSunum() { return SAYFA.sunum || "portre"; }
      function sayfaEtkinMod() {
        var s = sayfaSunum();
        if (s === "hibrit") return SAYFA.no === 1 ? "portre" : "yazisiz";
        return s;
      }
      function sayfaSozIkon(s) {
        var tr = (s.tr || "").toLowerCase();
        if (s.ton === "telas" || tr.indexOf("!") >= 0 && tr.indexOf("?") >= 0) return "unlem";
        if (tr.indexOf("harita") >= 0 || tr.indexOf("atlas") >= 0 || tr.indexOf("kemer") >= 0) return "harita";
        if (tr.indexOf("yankı") >= 0 || tr.indexOf("merhaba") >= 0 || tr.indexOf("ses") >= 0) return "ses";
        if (tr.indexOf("?") >= 0) return "soru";
        if (s.kim === "golge" || s.ton === "fisilti") return "nota";
        if (tr.indexOf("yıldız") >= 0 || tr.indexOf("sıcak") >= 0) return "yildiz";
        return "kalp";
      }
      // ---- konuşma akışı: tıklama/Boşluk her an anında ilerletir; tıklanmazsa okuma süresi dolunca kendiliğinden akar ----
      function sayfaKonusma(pi, P, t) {
        if (sayfaEtkinMod() === "yazisiz") { SAYFA.bekle = false; return; }
        (P.soz || []).forEach(function (s, i) {
          s._id = SAYFA.no + "_" + pi + "_" + i;
          var id = SAYFA.faz + "|" + s._id;
          if (t >= s.t && !SAYFA.basladi[id]) {
            SAYFA.basladi[id] = 1;
            if (t >= s.t + s.d) { SAYFA.zorla[s._id] = 1; return; } /* atlama/sarma ile geçilen satır beklemeden geçer */
            var onceki = SAYFA.konusma, metin = sCev(s.tr);
            SAYFA.konusma = { s: s, bas: performance.now(), n: 0, tamam: 0, lt: t, yankiKim: onceki ? onceki.s.kim : "gunes" };
            try { $("sayfaSr").textContent = dyAd(s.kim) + ": " + dyDuz(metin); } catch (e) {}
            dySfx("ac");
            // karakter motifi: sayfada ilk sözünde (müzik katmanı)
            if (!SAYFA.motif[s.kim]) { SAYFA.motif[s.kim] = 1; sayfaMotif(s.kim); }
          }
        });
        var k = SAYFA.konusma, A = dyAyar();
        if (k && P.soz && P.soz.indexOf(k.s) >= 0) k.lt = t;
        if (!k || !P.soz || P.soz.indexOf(k.s) < 0 || SAYFA.zorla[k.s._id] || t < k.s.t + k.s.d) { SAYFA.bekle = false; return; }
        var Pm = dyParca(sCev(k.s.tr)), simdi = performance.now();
        var yazildi = k.tamam || (simdi - k.bas >= dyBitisMs(Pm, A.ms) ? (k.tamam = simdi) : 0);
        var okuMs = Math.max(1500, dyDuz(sCev(k.s.tr)).length / A.oku * 1000);
        SAYFA.bekle = !(yazildi && simdi - yazildi >= okuMs);
        if (!SAYFA.bekle) SAYFA.zorla[k.s._id] = 1;
      }
      function sayfaKonusan(P, t) {
        var k = SAYFA.konusma; if (!k || !P.soz || P.soz.indexOf(k.s) < 0 || t < k.s.t || SAYFA.zorla[k.s._id]) return null;
        return k.tamam ? null : k.s.kim;
      }
      // karakter motifleri (leitmotif): Mürekkep hızlı ve kıvrak, Gölge yumuşak ve inen; kahramanların motifi müzikte
      var SAYFA_MOTIF = {
        murekkep: [[0, 784, "square", .05, .022], [.07, 988, "square", .05, .022], [.14, 1175, "square", .05, .022], [.24, 1568, "triangle", .12, .03]],
        golge: [[0, 659, "sine", .35, .03], [.28, 523, "sine", .35, .028], [.56, 494, "sine", .6, .026], [.56, 247, "sine", .7, .015]],
        gunes: [[0, 523, "triangle", .08, .03], [.09, 784, "triangle", .14, .032]],
        bulut: [[0, 392, "sine", .12, .03], [.12, 523, "sine", .18, .03]]
      };
      // hikâye müziği: panelin teması, panel içindeki "muzik" olayı onu değiştirir (yatay yeniden sıralama, GDC 2021 Sackboy)
      function sayfaMuzik(B, P) {
        var key = SAYFA.muzikOlay || P.muzik || B.muzik; if (!key) return;
        SAYFA.muzikKey = key;
        if (!store.music || typeof musPlay !== "function" || (MUS.key === key && MUS.node)) return;
        var simdi = performance.now(); if (SAYFA.muzikDene && simdi - SAYFA.muzikDene < 600) return; SAYFA.muzikDene = simdi;
        musPlay(key);
      }
      function sayfaMotif(kim) {
        if (!soundEnabled || !SAYFA_MOTIF[kim]) return;
        try { SAYFA_MOTIF[kim].forEach(function (n) { tone(n[1], n[3], n[2], n[4], n[0]); }); } catch (e) {}
      }

      // ---- panel ----
      function sayfaPanelM(rect, P, S, ox, oy, t, tamEkran) {
        var K = P.kamera, sc = Math.min(Math.max(rect[2] / 1000, rect[3] / 600), rect[3] / 380) * sayfaK(K.z, t || 0), kx = sayfaK(K.x, t || 0), ky = sayfaK(K.y, t || 0) + (tamEkran === true ? 72 : 0);
        return { a: S * sc, e: ox + S * (rect[0] + rect[2] / 2 - kx * sc), f: oy + S * (rect[1] + rect[3] / 2 - ky * sc), sc: sc };
      }
      function sayfaPanel(x, B, pi, t, dt, rect, S, ox, oy, durum, canli, tamEkran) {
        var P = B.p[pi], m = sayfaPanelM(rect, P, S, ox, oy, t, tamEkran), X0 = ox + rect[0] * S, Y0 = oy + rect[1] * S, RW = rect[2] * S, RH = rect[3] * S;
        x.save(); x.setTransform(1, 0, 0, 1, 0, 0);
        x.beginPath(); x.rect(X0, Y0, RW, RH); x.clip();
        if (durum === "muhur") {
          // açılmamış ödül paneli: anı burada dönecek
          var g = x.createLinearGradient(X0, Y0, X0, Y0 + RH); g.addColorStop(0, "#2a1d44"); g.addColorStop(1, "#140e22"); x.fillStyle = g; x.fillRect(X0, Y0, RW, RH);
          var cx = X0 + RW / 2, cy = Y0 + RH / 2, rr = Math.min(RW, RH) * .16, pu = .85 + .15 * Math.sin(performance.now() / 300);
          var og = x.createRadialGradient(cx, cy, 0, cx, cy, rr * 2.2 * pu); og.addColorStop(0, "rgba(255,214,120,.35)"); og.addColorStop(1, "rgba(255,214,120,0)"); x.fillStyle = og; x.fillRect(cx - rr * 3, cy - rr * 3, rr * 6, rr * 6);
          x.strokeStyle = "rgba(255,230,170,.7)"; x.setLineDash([rr * .25, rr * .18]); x.lineWidth = Math.max(2, rr * .08); x.beginPath(); x.arc(cx, cy, rr, 0, 7); x.stroke(); x.setLineDash([]);
          x.translate(cx, cy); sayfaSimgeIc(x, B.ani.ikon, rr * 1.1, performance.now() / 1000, true);
          x.restore(); return;
        }
        x.setTransform(m.a, 0, 0, m.a, m.e + (SAYFA.ox || 0), m.f + (SAYFA.oy || 0));
        if (canli) { if (SAYFA.muzikPi !== SAYFA.faz + pi) { SAYFA.muzikPi = SAYFA.faz + pi; SAYFA.muzikOlay = null; } sayfaOlay(pi, P, t); sayfaKonusma(pi, P, t); sayfaMuzik(B, P); }
        var kon = canli ? sayfaKonusan(P, t) : null;
        SAYFA.konKim = canli && SAYFA.konusma && P.soz && P.soz.indexOf(SAYFA.konusma.s) >= 0 && !SAYFA.zorla[SAYFA.konusma.s._id] ? SAYFA.konusma.s.kim : null;
        sayfaDekor(x, B.dekor, t, P);
        var pos = {};
        var gArka = P.golge && (P.golge.karanlik || (P.golge.arka != null && t >= P.golge.arka));
        if (gArka) pos.golge = sayfaGolge(x, pi, P.golge, t);
        if (P.murekkep && !P.murekkep.tas) pos.murekkep = sayfaMurekkep(x, pi, P.murekkep, t, kon === "murekkep", canli);
        if (P.kronikor) {
          var ka = sIz(P.kronikor.a, t);
          if (ka > .02) { var kx3 = sIz(P.kronikor.x, t), ky3 = sIz(P.kronikor.y, t); x.save(); x.globalAlpha = ka; sayfaKronikorCiz(x, kx3, ky3, sIz(P.kronikor.r, t) || 34, t, { bak: sAdim(P.kronikor.bak, t).v || 1 }); x.restore(); pos.kronikor = { x: kx3, y: ky3 }; }
        }
        if (P.makas) {
          var ma = sIz(P.makas.a, t);
          if (ma > .02) { var mx3 = sIz(P.makas.x, t), my3 = sIz(P.makas.y, t); x.save(); x.globalAlpha = ma; sayfaMakasCiz(x, mx3, my3, sIz(P.makas.r, t) || 44, t, { bak: sAdim(P.makas.bak, t).v || -1 }); x.restore(); pos.makas = { x: mx3, y: my3 }; }
        }
        if (P.pirpir) {
          var pa = sIz(P.pirpir.a, t);
          if (pa > .02) { var px3 = sIz(P.pirpir.x, t), py3 = sIz(P.pirpir.y, t); x.save(); x.globalAlpha = pa; sayfaPirpirCiz(x, px3, py3, sIz(P.pirpir.r, t) || 22, t, {}); x.restore(); pos.pirpir = { x: px3, y: py3 }; }
        }
        pos.bulut = sayfaKahraman(x, pi, "bulut", P.oyuncular.bulut, t, dt, kon === "bulut", canli);
        pos.gunes = sayfaKahraman(x, pi, "gunes", P.oyuncular.gunes, t, dt, kon === "gunes", canli);
        if (P.ani) sayfaAni(x, pi, P.ani, t);
        if (P.golge && !gArka) pos.golge = sayfaGolge(x, pi, P.golge, t);
        sayfaFxCiz(x, pi, dt, pos, t);
        sayfaOnPlan(x, B.dekor, t);
        sayfaCizim(x, P.cizim, t);
        sayfaAtmosfer(x, B.dekor, t);
        (P.simge || []).forEach(function (s) { sayfaSimge(x, null, s.kim === "kapi" ? { x: s.x, y: s.y } : pos[s.kim], t, s); if (canli && t >= s.t && !SAYFA.olay["s" + SAYFA.faz + pi + s.t]) { SAYFA.olay["s" + SAYFA.faz + pi + s.t] = 1; sayfaSes("pop"); } });
        sayfaVinyet(x, B.dekor, X0, Y0, RW, RH);
        // İsimsiz sahnedeyken dramatik mor-gece ışık kararması (altın yıldız ışığını öne çıkarır!)
        if (P.golge && canli) {
          var gAl = sIz(P.golge.a, t);
          if (gAl > .15) {
            x.save(); x.setTransform(1, 0, 0, 1, 0, 0);
            var gxS = m.e + sIz(P.golge.x, t) * m.a, gyS = m.f + (sIz(P.golge.y, t) - 45) * m.a;
            var ng = x.createRadialGradient(gxS, gyS, Math.min(RW, RH) * .12, gxS, gyS, Math.max(RW, RH) * .78);
            ng.addColorStop(0, "rgba(18,8,38,0)"); ng.addColorStop(1, "rgba(10,5,26," + (gAl * .34).toFixed(2) + ")");
            x.fillStyle = ng; x.fillRect(X0, Y0, RW, RH);
            x.restore();
          }
        }
        if (durum === "acil") { x.setTransform(1, 0, 0, 1, 0, 0); x.fillStyle = "rgba(20,14,34," + (1 - SAYFA.acil) + ")"; x.fillRect(X0, Y0, RW, RH); }
        x.restore();
        // çerçeveden taşan Mürekkep, duygu simgeleri ve balonlar kırpılmadan çizilir (çizgi roman dilinin oyunu)
        x.save(); x.setTransform(m.a, 0, 0, m.a, m.e + (SAYFA.ox || 0), m.f + (SAYFA.oy || 0));
        if (P.murekkep && P.murekkep.tas) pos.murekkep = sayfaMurekkep(x, pi, P.murekkep, t, kon === "murekkep", canli);
        if (canli) {
          SAYFA.sonPos = SAYFA.sonPos || {}; SAYFA.sonPos[pi] = pos;
          sayfaDuyguTetik(pi, "bulut", sAdim(P.oyuncular.bulut.ifade, t).v, pos.bulut, -1, t);
          sayfaDuyguTetik(pi, "gunes", sAdim(P.oyuncular.gunes.ifade, t).v, pos.gunes, 1, t);
          if (P.murekkep && pos.murekkep) sayfaDuyguTetik(pi, "murekkep", sAdim(P.murekkep.ifade, t).v, pos.murekkep, 1, t);
          if (P.golge && pos.golge) sayfaDuyguTetik(pi, "golge", sAdim(P.golge.ifade, t).v, pos.golge, -1, t);
          sayfaDuyguCiz(x, pi, pos, t);
        }
        if (sayfaEtkinMod() === "yazisiz" && canli) {
          (P.soz || []).forEach(function (s) {
            var sp = s.kim === "yanki" ? { x: 500, y: 270 } : pos[s.kim];
            if (!sp) return;
            sayfaSimge(x, null, sp, t, { t: s.t, d: Math.max(1.1, s.d), k: sayfaSozIkon(s), kim: s.kim, mor: s.kim === "golge" ? 1 : 0 });
            if (t >= s.t && !SAYFA.olay["ys" + SAYFA.faz + pi + s.t]) { SAYFA.olay["ys" + SAYFA.faz + pi + s.t] = 1; dySfx(s.ton === "telas" ? "sasir" : s.kim === "golge" ? "yildiz" : "ac"); }
          });
        } else if (canli) {
          // Portre/Cizgi/Birlesim modlarinda alt diyalog kutusu zaten konusmayi gosterir;
          // yalniz alt kutu yoksa veya yankiysa kucuk bulut dusunce vinyeti ciz
          var kAkt2 = SAYFA.konusma;
          if (kAkt2 && P.soz && P.soz.indexOf(kAkt2.s) >= 0 && !SAYFA.zorla[kAkt2.s._id] && t >= kAkt2.s.t && kAkt2.s.kim === "yanki") {
            var sp2 = { x: 500, y: 255 };
            sayfaSimge(x, null, sp2, t, { t: kAkt2.s.t, d: 99, realLt: Math.max(.08, (performance.now() - kAkt2.bas) / 1000), k: sayfaSozIkon(kAkt2.s), kim: kAkt2.s.kim, mor: 0, kucuk: 1 });
          }
          if (!tamEkran && (canli || durum === "")) {
            var gor = [(X0 - m.e) / m.a, (X0 + RW - m.e) / m.a, (Y0 - m.f) / m.a, (Y0 + RH - m.f) / m.a];
            (P.soz || []).forEach(function (s) { var sp = s.kim === "yanki" ? { x: s.x, y: s.y } : pos[s.kim]; if (canli) sayfaBalon(x, s, sp, t, m.a, gor); });
          }
        }
        x.restore();
        return m;
      }
      // duran panel: bir kez ayrı tuvale çizilir, sonra kopyalanır (ölçek %5 adımlarla; kamera geçişinde birkaç kez yenilenir)
      var SAYFA_SAKLI = {};
      function sayfaLookSig() {
        var s = "rev:" + (window._KL_LOOK_REV || 0) + "|px:" + (window._KL_PX_REV || 0);
        try {
          var lObj = typeof hdLook === "function" ? hdLook() : null;
          s += "|" + (lObj ? lObj.char + "|" + lObj.mode + "|" + JSON.stringify(lObj.heroes) : "");
          if (typeof skinRecipes !== "undefined") s += "|r:" + JSON.stringify(skinRecipes);
          if (typeof skinGenViews !== "undefined") s += "|g:" + JSON.stringify(skinGenViews);
          if (typeof skinSaved !== "undefined" && skinSaved) {
            ["bulut", "gunes"].forEach(function (ch) {
              var sv = skinSaved[ch];
              if (sv && sv.front) s += "|" + ch + ":" + JSON.stringify(sv.front);
            });
          }
        } catch (e) {}
        return s;
      }
      function sayfaInvalidateKitap() { SAYFA_KITAP_YAPRAK = {}; }
      function sayfaInvalidateLook() { SAYFA_KITAP_YAPRAK = {}; SAYFA_SAKLI = {}; SAYFA._kitapPend = false; }
      function sayfaSakli(x, B, no, i, lt, rect, S, ox, oy) {
        var Sq = Math.max(.05, Math.ceil(S * 20) / 20), key = [no, i, lt.toFixed(2), rect.join(","), Sq, sayfaLookSig()].join("|"), c = SAYFA_SAKLI[no + "_" + i];
        if (!c || c.key !== key) {
          var cv = (c && c.cv) || document.createElement("canvas"), w = Math.max(1, Math.ceil(rect[2] * Sq)), h = Math.max(1, Math.ceil(rect[3] * Sq));
          if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
          var cx = cv.getContext("2d"); cx.setTransform(1, 0, 0, 1, 0, 0); cx.clearRect(0, 0, w, h);
          var ox0 = SAYFA.ox, oy0 = SAYFA.oy; SAYFA.ox = 0; SAYFA.oy = 0;
          sayfaPanel(cx, B, i, lt, 0, rect, Sq, -rect[0] * Sq, -rect[1] * Sq, "", false);
          SAYFA.ox = ox0; SAYFA.oy = oy0;
          c = SAYFA_SAKLI[no + "_" + i] = { key: key, cv: cv };
        }
        x.setTransform(1, 0, 0, 1, 0, 0); x.drawImage(c.cv, ox + rect[0] * S, oy + rect[1] * S, rect[2] * S, rect[3] * S);
      }
      function sayfaCerceve(x, rect, S, ox, oy, aktif, altin, noIdx) {
        x.setTransform(1, 0, 0, 1, 0, 0);
        var rx = ox + rect[0] * S, ry = oy + rect[1] * S, rw = rect[2] * S, rh = rect[3] * S;
        if (altin && aktif) {
          x.save(); x.shadowColor = "rgba(255,205,95,.55)"; x.shadowBlur = Math.max(8, 18 * S);
          x.strokeStyle = "#ffd36a"; x.lineWidth = Math.max(3, 9 * S); x.lineJoin = "round";
          x.strokeRect(rx, ry, rw, rh); x.restore();
        }
        x.strokeStyle = "#22160d"; x.lineWidth = Math.max(2.2, 6 * S); x.lineJoin = "round";
        x.strokeRect(rx, ry, rw, rh);
        x.strokeStyle = "rgba(182,134,62,.35)"; x.lineWidth = Math.max(1, 1.8 * S);
        x.strokeRect(rx + 4 * S, ry + 4 * S, rw - 8 * S, rh - 8 * S);
        // Aktif panelde pirinç köşe perçinleri & köşebentler + grafik roman panel numarası (I, II, III)
        if (rw > 90) {
          [[rx + 7 * S, ry + 7 * S], [rx + rw - 7 * S, ry + 7 * S], [rx + 7 * S, ry + rh - 7 * S], [rx + rw - 7 * S, ry + rh - 7 * S]].forEach(function (rv) {
            x.fillStyle = "#c8963e"; x.beginPath(); x.arc(rv[0], rv[1], Math.max(1.8, 3 * S), 0, 7); x.fill();
            x.strokeStyle = "#22160d"; x.lineWidth = Math.max(.8, 1 * S); x.stroke();
          });
        }
        if (altin && aktif && rw > 120) {
          var cl = Math.max(12, 22 * S);
          x.strokeStyle = "#ffd36a"; x.lineWidth = Math.max(2.5, 4 * S); x.lineCap = "round";
          [[rx, ry, 1, 1], [rx + rw, ry, -1, 1], [rx, ry + rh, 1, -1], [rx + rw, ry + rh, -1, -1]].forEach(function (c) {
            x.beginPath(); x.moveTo(c[0] + c[2] * cl, c[1]); x.lineTo(c[0], c[1]); x.lineTo(c[0], c[1] + c[3] * cl); x.stroke();
          });
        }
        if (noIdx != null && rw > 90) {
          var rom = ["I", "II", "III"][noIdx] || "", bs = Math.max(18, (altin ? 32 : 26) * S);
          x.fillStyle = aktif ? "#e6c06d" : "#dfd0ae"; x.strokeStyle = "#22160d"; x.lineWidth = Math.max(1.6, 2.8 * S);
          stilRR(x, rx + 8 * S, ry + 8 * S, bs, bs * .78, 4 * S); x.fill(); x.stroke();
          x.fillStyle = "#22160d"; x.font = "800 " + Math.round(bs * .5) + "px " + DY_FONT; x.textAlign = "center"; x.textBaseline = "middle";
          x.fillText(rom, rx + 8 * S + bs / 2, ry + 8 * S + bs * .41);
        }
        if (!aktif) { x.fillStyle = "rgba(232,216,184,.36)"; x.fillRect(rx, ry, rw, rh); }
      }

      // ---- labirent (Machinarium taslak tahtasindan HD diorama labirentine donusum!) ----
      var SAYFA_LAB_CACHE = { key: "", cv: null, walls: [], cols: 11, rows: 7 };
      function sayfaLabirent(x, W, H, u, t, no) {
        var cols = 11, rows = 7, noN = no || 1;
        var cs = Math.min(W * .82 / cols, H * .64 / rows), bwM = cs * cols, bhM = cs * rows;
        var ox = (W - bwM) / 2, oy = (H - bhM) / 2 + H * .03;
        var lKey = noN + "|" + W + "|" + H + "|" + (store.lang || "tr");
        if (SAYFA_LAB_CACHE.key !== lKey || !SAYFA_LAB_CACHE.cv) {
          var seed = noN * 17, st = [0], rnd = function () { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; };
          var vis = {}; vis[0] = 1; var path = [], walls = [];
          while (st.length) {
            var c = st[st.length - 1], cx = c % cols, cy = Math.floor(c / cols), nb = [];
            [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(function (d) { var nx = cx + d[0], ny = cy + d[1]; if (nx >= 0 && ny >= 0 && nx < cols && ny < rows && !vis[ny * cols + nx]) nb.push(ny * cols + nx); });
            if (!nb.length) { st.pop(); continue; }
            var n = nb[Math.floor(rnd() * nb.length)]; vis[n] = 1; path.push([c, n]); st.push(n);
          }
          var open = {}; path.forEach(function (p) { open[Math.min(p[0], p[1]) + "_" + Math.max(p[0], p[1])] = 1; });
          for (var y = 0; y <= rows; y += 1) for (var X = 0; X < cols; X += 1) { if (y === 0 || y === rows || !open[((y - 1) * cols + X) + "_" + (y * cols + X)]) walls.push([X, y, X + 1, y]); }
          for (var X2 = 0; X2 <= cols; X2 += 1) for (var y2 = 0; y2 < rows; y2 += 1) { if (X2 === 0 || X2 === cols || !open[(y2 * cols + X2 - 1) + "_" + (y2 * cols + X2)]) walls.push([X2, y2, X2, y2 + 1]); }
          var cv = SAYFA_LAB_CACHE.cv || document.createElement("canvas");
          cv.width = W; cv.height = H;
          var lx = cv.getContext("2d");
          var WD = typeof sayfaDunyaBul === "function" ? sayfaDunyaBul(noN) : SAYFA_DUNYA;
          var pal = WD && WD.pal ? WD.pal : ["#0e0a08", "#2d241c", "#473728", "#614935", "232,164,66", "110,168,214", "#f2c14e"];
          var crL = Math.min(W, H) * .12, padB = Math.max(14, cs * .38);
          // 1) Machinarium atolye calisma masasi + kose carklari + pasli boru cercevesi
          lx.setTransform(1, 0, 0, 1, 0, 0); lx.fillStyle = "#120d09"; lx.fillRect(0, 0, W, H);
          [[0, 0], [W, 0], [0, H], [W, H]].forEach(function (gc, gi2) { sayfaDisliCiz(lx, gc[0], gc[1], crL * (gi2 % 2 ? .95 : 1.15), 11, "#2a1f16", "#090604"); });
          lx.strokeStyle = "rgba(130,90,48,.22)"; lx.lineWidth = Math.max(6, W * .009);
          lx.beginPath(); lx.moveTo(0, H * .08); lx.lineTo(W, H * .08); lx.moveTo(0, H * .92); lx.lineTo(W, H * .92); lx.stroke();
          // 2) Katmanli yasli harita/taslak altligi + bakir kose tokalari + maskeleme bandi
          lx.fillStyle = "rgba(3,2,2,.78)"; stilRR(lx, ox - padB + 6, oy - padB - cs * .44 + 8, bwM + padB * 2, bhM + padB * 2 + cs * .44, 8); lx.fill();
          var pg = lx.createLinearGradient(ox - padB, oy - padB - cs * .44, ox + bwM + padB, oy + bhM + padB);
          pg.addColorStop(0, "#d8c28e"); pg.addColorStop(1, "#b4975e");
          lx.fillStyle = pg; stilRR(lx, ox - padB, oy - padB - cs * .44, bwM + padB * 2, bhM + padB * 2 + cs * .44, 6); lx.fill();
          lx.strokeStyle = "#22160d"; lx.lineWidth = 3; lx.stroke();
          sayfaTaramaCiz(lx, ox - padB + 4, oy - padB - cs * .4, bwM + padB * 2 - 8, 22, 6, "rgba(64,42,20,.16)", .7);
          sayfaBantCiz(lx, ox - padB + 20, oy - padB - cs * .44, 34, 11, -.4);
          sayfaBantCiz(lx, ox + bwM + padB - 20, oy - padB - cs * .44, 34, 11, .4);
          [[ox - padB + 9, oy - padB - cs * .44 + 9], [ox + bwM + padB - 9, oy - padB - cs * .44 + 9], [ox - padB + 9, oy + bhM + padB - 9], [ox + bwM + padB - 9, oy + bhM + padB - 9]].forEach(function (rv) {
            lx.fillStyle = "#dfb364"; lx.strokeStyle = "#22160d"; lx.lineWidth = 1.2;
            lx.beginPath(); lx.arc(rv[0], rv[1], Math.max(2.6, cs * .06), 0, 7); lx.fill(); lx.stroke();
          });
          // Ust baslik seridi (oyun dunyasi + bolum numarasi)
          lx.fillStyle = "#24170d"; lx.font = "800 " + Math.round(Math.max(12, Math.min(20, cs * .32))) + "px " + DY_FONT;
          lx.textAlign = "center"; lx.textBaseline = "middle";
          lx.fillText((sCev(WD.ad) + "  ·  " + noN).toUpperCase(), ox + bwM / 2, oy - padB * .65 - cs * .22, bwM);
          // 3) Tas zemin karolari + yosunlu/sepya mozaik derinligi + pusula/yildiz kaidesi
          lx.fillStyle = "#1a130e"; lx.fillRect(ox - 4, oy - 4, bwM + 8, bhM + 8);
          var flBase = hdShade(pal[2] || "#473728", .18);
          for (var gy2 = 0; gy2 < rows; gy2 += 1) {
            for (var gx2 = 0; gx2 < cols; gx2 += 1) {
              var hs = sayfaHash(noN * 41 + gy2 * 13 + gx2);
              var tx2 = ox + gx2 * cs, ty2 = oy + gy2 * cs;
              lx.fillStyle = hdShade(flBase, hs * .14 - .07);
              lx.fillRect(tx2 + 1, ty2 + 1, cs - 2, cs - 2);
              lx.strokeStyle = "rgba(22,14,8,.34)"; lx.lineWidth = 1;
              lx.strokeRect(tx2 + 1, ty2 + 1, cs - 2, cs - 2);
              if (hs > .74) sayfaTaramaCiz(lx, tx2 + 3, ty2 + 3, cs * .45, cs * .45, 5, "rgba(24,16,8,.16)", .65);
            }
          }
          // Baslangic zemin runleri & orta yildiz kaidesi
          [[0, 0, "rgba(72,180,235,.26)"], [cols - 1, rows - 1, "rgba(240,116,56,.26)"]].forEach(function (sp3) {
            lx.fillStyle = sp3[2]; lx.beginPath(); lx.arc(ox + (sp3[0] + .5) * cs, oy + (sp3[1] + .5) * cs, cs * .36, 0, 7); lx.fill();
            lx.strokeStyle = "rgba(255,245,214,.35)"; lx.lineWidth = 1.5; lx.stroke();
          });
          var hcx = ox + ((cols >> 1) + .5) * cs, hcy = oy + ((rows >> 1) + .5) * cs;
          lx.fillStyle = "rgba(234,179,72,.22)"; lx.beginPath(); lx.arc(hcx, hcy, cs * .42, 0, 7); lx.fill();
          lx.strokeStyle = "rgba(234,179,72,.6)"; lx.lineWidth = 1.6; lx.stroke();
          SAYFA_LAB_CACHE = { key: lKey, cv: cv, walls: walls, cols: cols, rows: rows };
        }
        x.setTransform(1, 0, 0, 1, 0, 0);
        x.drawImage(SAYFA_LAB_CACHE.cv, 0, 0);
        // 4) Kabartmali tas/bronz labirent duvarlari (temiz 3 gecisli ek yeri: golge -> tas govde -> isik vurgu)
        var wallArr = SAYFA_LAB_CACHE.walls, nShow = Math.floor(wallArr.length * sEase(u)), lw = Math.max(4, cs * .17);
        x.lineCap = "square";
        var wPass = function (col, wid, oyw, ohl) {
          x.strokeStyle = col; x.lineWidth = wid; x.beginPath();
          for (var wi = 0; wi < nShow; wi += 1) {
            var q = wallArr[(wi * 7) % wallArr.length];
            x.moveTo(ox + q[0] * cs, oy + q[1] * cs + oyw);
            x.lineTo(ox + q[2] * cs, oy + q[3] * cs + (ohl != null ? ohl : oyw));
          }
          x.stroke();
        };
        wPass("#160f09", lw + 3.5, 2, 2);
        wPass("#8a6842", lw, 0, 0);
        wPass("rgba(244,218,162,.42)", Math.max(1.2, lw * .26), -lw * .16, -lw * .16);
        x.lineCap = "round";
        // Duvar kose percinleri (ic kose vurgusu)
        if (u > .45) {
          x.fillStyle = "#c8963e";
          for (var wk = 0; wk < nShow; wk += 2) {
            var qk = wallArr[(wk * 7) % wallArr.length];
            x.beginPath(); x.arc(ox + qk[0] * cs, oy + qk[1] * cs, Math.max(1.5, lw * .22), 0, 7); x.fill();
          }
        }
        // 5) Gercek kahramanlar (hdDrawHero!), merkezde parlayan Kayip Altin Yildiz ve canli isik atmosferi
        if (u > .35) {
          var al = sEase((u - .35) / .5), hx = ox + ((cols >> 1) + .5) * cs, hy = oy + ((rows >> 1) + .5) * cs;
          x.save(); x.globalAlpha = al;
          var sg = x.createRadialGradient(hx, hy, 2, hx, hy, cs * 1.4);
          sg.addColorStop(0, "rgba(255,218,110,.55)"); sg.addColorStop(1, "rgba(255,190,60,0)");
          x.fillStyle = sg; x.beginPath(); x.arc(hx, hy, cs * 1.4, 0, 7); x.fill();
          x.translate(hx, hy); sayfaSimgeIc(x, "yildiz", cs * .92, t, false); x.setTransform(1, 0, 0, 1, 0, 0);
          var nefesL = sinemaReduced ? 0 : Math.sin(t * 3.4) * .02;
          [[ox + cs * .5, oy + cs * .84, "bulut"], [ox + cs * (cols - .5), oy + cs * (rows - .16), "gunes"]].forEach(function (hd2) {
            x.fillStyle = "rgba(12,8,5,.42)"; x.beginPath(); x.ellipse(hd2[0], hd2[1], cs * .26, cs * .08, 0, 0, 7); x.fill();
            x.save(); x.translate(hd2[0], hd2[1]); x.scale(1 - nefesL, 1 + nefesL);
            try {
              hdDrawHero(x, hdHeroLook(hd2[2]), { key: hd2[2], moving: false, still: 1, phase: 0, face: 1, dirY: 1, sq: 0, hairO: 0, hairV: 0, blink: 0, cheer: 0, live: !sinemaReduced, lookX: hd2[2] === "bulut" ? .2 : -.2, pers: HD_DEF[hd2[2]].pers }, cs * .76, performance.now(), hdEye(HD_DEF[hd2[2]].light));
            } catch (e) {
              x.fillStyle = hd2[2] === "bulut" ? "#4ab8ff" : "#ff9a3c"; x.beginPath(); x.arc(0, -cs * .34, cs * .26, 0, 7); x.fill();
            }
            x.restore();
          });
          if (sayfaSunum() === "hibrit") {
            var bTxt = sCev(noN === 1 ? "Sen ışığı tut, ben haritayı açıyorum!" : "Yankı izi burada— ikimiz birden!");
            var bfs = Math.max(13, Math.min(18, cs * .28)), bx = ox + cs * .4, by = oy - bfs * 1.9;
            x.font = "800 " + bfs + "px " + DY_FONT;
            var bw2 = x.measureText(bTxt).width + bfs * 1.4, bh2 = bfs * 1.85;
            stilRR(x, bx, by, bw2, bh2, 4); x.fillStyle = "#efe0be"; x.fill();
            x.lineWidth = 2; x.strokeStyle = "#24170d"; x.stroke();
            x.fillStyle = "#24170d"; x.textAlign = "left"; x.textBaseline = "middle";
            x.fillText(bTxt, bx + bfs * .7, by + bh2 / 2 + 1);
          }
          x.restore();
        }
        return { cs: cs };
      }

      // ---- akış ----
      // faz "on": P1 → P2 → haritaya yakınlaş → labirent (bölüm başlar). faz "son": sayfa → mühür açılır → P3 → bütün sayfa + anı kartı.
      // faz "tekrar": kitaptan yeniden izleme (P1 → P2 → P3, labirent yok).
      function sayfaZaman(B) {
        var p = B.p, T = { };
        if (SAYFA.faz === "on") { T.p1 = .25; T.g1 = T.p1 + p[0].sure; T.p2 = T.g1 + .45; T.z = T.p2 + p[1].sure; T.lab = T.z + 1; T.son = T.lab + .9; }
        else if (SAYFA.faz === "son") { T.ac = .45; T.g = T.ac + .7; T.p3 = T.g + .75; T.cik = T.p3 + p[2].sure; T.son = T.cik + 1; }
        else { T.p1 = .35; T.g1 = T.p1 + p[0].sure; T.p2 = T.g1 + .5; T.g2 = T.p2 + p[1].sure; T.p3 = T.g2 + .7; T.cik = T.p3 + p[2].sure; T.son = T.cik + 1; }
        return T;
      }
      function sayfaCiz(c, t, dt) {
        var B = sayfaAl(SAYFA.no), x = c.getContext("2d"), W = c.width, H = c.height, D = sayfaDuzen(W, H), T = sayfaZaman(B), R = D.r;
        var tam = [0, 0, D.PW, D.PH + 110], foc = function (i) { return sayfaGenis(R[i], 26); }, view, lt = [0, 0, 0], durum = ["", "", "muhur"], aktif = -1, mazeU = -1;
        var mv = sinemaReduced ? function (u) { return u < .5 ? 0 : 1; } : sEase;
        SAYFA.sars = Math.max(0, (SAYFA.sars || 0) - dt * 1.8); var sh = sinemaReduced ? 0 : SAYFA.sars * SAYFA.sars * 14 * Math.min(W, H) / 900;
        SAYFA.ox = (Math.random() - .5) * sh; SAYFA.oy = (Math.random() - .5) * sh;
        if (SAYFA.faz === "on") {
          lt = [t - T.p1, t - T.p2, 0];
          if (t < T.g1) { view = foc(0); aktif = 0; }
          else if (t < T.p2) { view = sayfaKarisik(foc(0), foc(1), mv((t - T.g1) / (T.p2 - T.g1))); aktif = 1; }
          else if (t < T.z) { view = foc(1); aktif = 1; }
          else {
            aktif = 1; lt[1] = B.p[1].sure;
            var hp = SAYFA.haritaPage || [R[1][0] + R[1][2] * .4, R[1][1] + R[1][3] * .6, 60];
            var hedef = [hp[0] - hp[2] * 1.6, hp[1] - hp[2], hp[2] * 3.2, hp[2] * 2];
            view = sayfaKarisik(foc(1), hedef, sIn((t - T.z) / (T.lab - T.z)) * .97);
            if (t > T.z) mazeU = Math.min(1, (t - T.z) / Math.max(.4, T.son - T.z - .12));
          }
        } else if (SAYFA.faz === "son") {
          lt = [B.p[0].sure, B.p[1].sure, t - T.p3]; durum[2] = t < T.ac ? "muhur" : t < T.g ? "acil" : "";
          SAYFA.acil = sKis((t - T.ac) / (T.g - T.ac));
          if (t >= T.ac && !SAYFA.olay.muhur) { SAYFA.olay.muhur = 1; sayfaSes("ani"); for (var j = 0; j < 30; j += 1) { var r2 = R[2], an = Math.random() * 7; SAYFA.muhurFx = SAYFA.muhurFx || []; SAYFA.muhurFx.push({ x: r2[0] + r2[2] / 2, y: r2[1] + r2[3] / 2, vx: Math.cos(an) * (120 + Math.random() * 260), vy: Math.sin(an) * (80 + Math.random() * 160), t: 0 }); } }
          if (t < T.g) view = tam; else if (t < T.p3) view = sayfaKarisik(tam, foc(2), mv((t - T.g) / (T.p3 - T.g))); else if (t < T.cik) view = foc(2); else view = sayfaKarisik(foc(2), tam, mv((t - T.cik) / (T.son - T.cik)));
          aktif = (t >= T.g && t < T.cik) ? 2 : -1; if (t < T.g) lt[2] = 0;
          if (t < .45) mazeU = 1 + (1 - t / .45) * 0 - 0, SAYFA.mazeOut = 1 - t / .45; else SAYFA.mazeOut = 0;
        } else {
          lt = [t - T.p1, t - T.p2, t - T.p3]; durum[2] = "";
          if (t < T.g1) { view = foc(0); aktif = 0; } else if (t < T.p2) { view = sayfaKarisik(foc(0), foc(1), mv((t - T.g1) / (T.p2 - T.g1))); aktif = 1; }
          else if (t < T.g2) { view = foc(1); aktif = 1; } else if (t < T.p3) { view = sayfaKarisik(foc(1), foc(2), mv((t - T.g2) / (T.p3 - T.g2))); aktif = 2; }
          else if (t < T.cik) { view = foc(2); aktif = 2; } else { view = sayfaKarisik(foc(2), tam, mv((t - T.cik) / (T.son - T.cik))); aktif = 2; }
        }
        var S = Math.min(W / view[2], H / view[3]), ox = W / 2 - (view[0] + view[2] / 2) * S, oy = H / 2 - (view[1] + view[3] / 2) * S;
        var mod = sayfaEtkinMod();
        var birlesim = mod === "birlesim";
        // 1+3 Birleşim: aktif çizgi roman panelini üst %74'te konumla ki alttaki canlı portreli kutu karakterleri hiç kapatmasın!
        if (birlesim && aktif >= 0 && ((SAYFA.faz === "on" && t < T.z) || (SAYFA.faz === "son" && t >= T.g && t < T.cik) || (SAYFA.faz === "tekrar" && t < T.cik))) {
          var ustH = H * .75;
          S = Math.min(W / view[2], ustH / view[3]);
          ox = W / 2 - (view[0] + view[2] / 2) * S;
          oy = ustH / 2 - (view[1] + view[3] / 2) * S + (W < H ? H * .03 : H * .02);
        }
        // Tam ekran sinematik sahne (Stil 1: Portreli, Stil 2: Yazısız Gorogoa, Stil 4: Hibrit); Stil 3 (Çizgi Roman) ve 1+3 Birleşim 3 panelli kâğıt sayfada akar
        var tamSahne = mod !== "cizgi" && !birlesim && ((SAYFA.faz === "on" && t < T.z) || (SAYFA.faz === "son" && t >= T.g && t < T.cik) || (SAYFA.faz === "tekrar" && t < T.cik));
        if (tamSahne && aktif >= 0) {
          var ltiA = Math.max(0, Math.min(B.p[aktif].sure, lt[aktif]));
          x.setTransform(1, 0, 0, 1, 0, 0); x.fillStyle = "#0d1019"; x.fillRect(0, 0, W, H);
          sayfaPanel(x, B, aktif, ltiA, dt, [0, 0, W, H], 1, 0, 0, "", true, mod === "portre");
          // İnce üst sinema şeridi + sol üst Obsidian & Carved Brass bölüm rozeti
          var u = Math.min(W, H) / 720, barH = Math.round(Math.max(10, 14 * u));
          x.setTransform(1, 0, 0, 1, 0, 0);
          x.fillStyle = "rgba(13,16,25,.76)"; x.fillRect(0, 0, W, barH);
          // Machinarium usulu dikisli parsomen ayirac etiketi + pirinc percin
          var badgeH = Math.round(34 * u), badgeX = Math.round(14 * u), badgeY = Math.round(Math.max(12, 16 * u));
          var dunyaAd = typeof sayfaDunyaBul === "function" ? sayfaDunyaBul(SAYFA.no).ad : SAYFA_DUNYA.ad;
          var baslik = (sCev(dunyaAd) + "  /  " + sCev(B.ani.ad)).toUpperCase();
          x.font = "800 " + Math.round(13.5 * u) + "px " + DY_FONT;
          var badgeW = Math.min(W * .54, x.measureText(baslik).width + 38 * u);
          x.fillStyle = "rgba(10,8,6,.5)"; stilRR(x, badgeX + 2, badgeY + 4, badgeW, badgeH, 5); x.fill();
          x.fillStyle = "#efe2c4"; stilRR(x, badgeX, badgeY, badgeW, badgeH, 5); x.fill();
          x.strokeStyle = "#2b1f15"; x.lineWidth = 2; stilRR(x, badgeX, badgeY, badgeW, badgeH, 5); x.stroke();
          x.fillStyle = "#c8963e"; x.beginPath(); x.arc(badgeX + 12 * u, badgeY + badgeH / 2, 3.5 * u, 0, 7); x.fill();
          x.strokeStyle = "#2b1f15"; x.lineWidth = 1; x.stroke();
          x.fillStyle = "#241910"; x.textAlign = "left"; x.textBaseline = "middle";
          x.fillText(baslik, badgeX + 23 * u, badgeY + badgeH / 2 + 1, badgeW - 32 * u);
          // Korku anında yumuşak 100 ms spektral ışık parıltısı (gözü yormaz)
          if (SAYFA.flas > 0 && !sinemaReduced) {
            x.fillStyle = "rgba(180,245,255," + (SAYFA.flas * .24).toFixed(2) + ")"; x.fillRect(0, 0, W, H);
            SAYFA.flas = Math.max(0, SAYFA.flas - dt * 7.5);
          }
          // Portreli modda altta canlı portreli Nintendo/Celeste diyalog kutusu (Yazısız modda kutu yok!)
          if (mod === "portre") sayfaArcadeKutu(x, W, H, B.p[aktif], ltiA);
          // Sahneler arası yumuşak sinematik geçiş (0.45 sn)
          var gecis = 0;
          if (SAYFA.faz === "on" && t >= T.g1 && t < T.p2) gecis = Math.sin(((t - T.g1) / (T.p2 - T.g1)) * Math.PI);
          else if (SAYFA.faz === "tekrar" && t >= T.g1 && t < T.p2) gecis = Math.sin(((t - T.g1) / (T.p2 - T.g1)) * Math.PI);
          else if (SAYFA.faz === "tekrar" && t >= T.g2 && t < T.p3) gecis = Math.sin(((t - T.g2) / (T.p3 - T.g2)) * Math.PI);
          if (gecis > .01) { x.fillStyle = "rgba(10,7,20," + (gecis * .78).toFixed(2) + ")"; x.fillRect(0, 0, W, H); }
          if (SAYFA.faz !== "son" && t < .25) { x.fillStyle = "rgba(0,0,0," + (1 - t / .25) + ")"; x.fillRect(0, 0, W, H); }
          SAYFA.fx = SAYFA.fx.filter(function (p) { p.t += dt; return p.t < p.life; });
          if (SAYFA.tikFx && SAYFA.tikFx.length) {
            x.setTransform(1, 0, 0, 1, 0, 0);
            SAYFA.tikFx = SAYFA.tikFx.filter(function (sp) {
              sp.t += dt; sp.px += sp.vx * dt; sp.py += sp.vy * dt;
              var pr = sp.t / sp.life;
              if (pr >= 1) return false;
              x.save(); x.globalAlpha = 1 - pr;
              x.fillStyle = sp.col; x.beginPath(); x.arc(sp.px, sp.py, sp.r * (1 - pr * .5), 0, 7); x.fill();
              x.restore();
              return true;
            });
          }
          return T;
        }
        // kâğıt sayfa: Machinarium koyu atolye masasi + 3B kalin kitap yapragi golgesi, percin ve doku
        x.setTransform(1, 0, 0, 1, 0, 0);
        var desk = x.createRadialGradient(W * .5, H * .4, W * .08, W * .5, H * .5, Math.max(W, H) * .72);
        desk.addColorStop(0, "#2b1f15"); desk.addColorStop(1, "#0e0a07");
        x.fillStyle = desk; x.fillRect(0, 0, W, H);
        // Kalın kitap yaprağı gölgesi ve katmanlı kâğıt kenarı
        x.fillStyle = "rgba(4,2,10,.62)"; x.fillRect(ox + 10 * S, oy + 12 * S, D.PW * S, D.PH * S);
        x.fillStyle = "#c9b58e"; x.fillRect(ox + 6 * S, oy + 6 * S, D.PW * S, D.PH * S);
        x.fillStyle = "#dfd0ae"; x.fillRect(ox + 3 * S, oy + 3 * S, D.PW * S, D.PH * S);
        var pGrad = x.createLinearGradient(ox, oy, ox + D.PW * S, oy + D.PH * S);
        pGrad.addColorStop(0, "#f2e5c8"); pGrad.addColorStop(.55, "#ead9b4"); pGrad.addColorStop(1, "#dbc495");
        x.fillStyle = pGrad; x.fillRect(ox, oy, D.PW * S, D.PH * S);
        sayfaTaramaCiz(x, ox + 10 * S, oy + 10 * S, 90 * S, D.PH * S - 20 * S, Math.max(6, 12 * S), "rgba(84,56,28,.06)", .6);
        x.strokeStyle = "#2b1d12"; x.lineWidth = Math.max(1.8, 3.4 * S); x.strokeRect(ox, oy, D.PW * S, D.PH * S);
        x.strokeStyle = "rgba(154,108,52,.35)"; x.lineWidth = Math.max(1, 1.4 * S); x.strokeRect(ox + 7 * S, oy + 7 * S, D.PW * S - 14 * S, D.PH * S - 14 * S);
        x.strokeStyle = "rgba(116,72,34,.13)"; x.lineWidth = Math.max(1.2, 2.2 * S);
        x.beginPath(); x.arc(ox + D.PW * .89 * S, oy + D.PH * .88 * S, 36 * S, .4, 5.4); x.stroke();
        [[ox + 16 * S, oy + 16 * S], [ox + D.PW * S - 16 * S, oy + 16 * S], [ox + 16 * S, oy + D.PH * S - 16 * S], [ox + D.PW * S - 16 * S, oy + D.PH * S - 16 * S]].forEach(function (rv4) {
          x.fillStyle = "#c8963e"; x.beginPath(); x.arc(rv4[0], rv4[1], 3.2 * S, 0, 7); x.fill();
          x.strokeStyle = "#2b1d12"; x.lineWidth = Math.max(.8, 1.1 * S); x.stroke();
        });
        x.fillStyle = "rgba(128,88,44,.085)"; for (var d = 0; d < 64; d += 1) x.fillRect(ox + sayfaHash(d) * D.PW * S, oy + sayfaHash(d + 40) * D.PH * S, (2 + (d % 3)) * S, (2 + (d % 2)) * S);
        // başlık + aktif bölümün 10 adet 5 köşeli mini yıldız ilerlemesi (Storyteller + Anı Yıldızları!)
        var wObj = typeof sayfaDunyaBul === "function" ? sayfaDunyaBul(SAYFA.no) : SAYFA_DUNYA, pBas = ((wObj.no || 1) - 1) * 10, pTop = wObj.sayfa || SAYFA_DUNYA.sayfa;
        x.fillStyle = "#3a2a46"; x.font = "800 " + (30 * S) + "px " + DY_FONT; x.textBaseline = "middle"; x.textAlign = "left";
        x.fillText(sCev(wObj.ad), ox + R[0][0] * S, oy + 46 * S);
        for (var pp = 0; pp < pTop; pp += 1) {
          var pNo = pBas + pp + 1;
          var dolu = SAYFA.gor[pNo] || (pNo === SAYFA.no && SAYFA.faz !== "on" && (SAYFA.faz === "tekrar" || t > T.cik)), curP = pNo === SAYFA.no;
          var px2 = ox + (D.PW - 38 - (pTop - pp) * 34) * S, py2 = oy + 46 * S, sr2 = (curP ? 14 : 10.5) * S;
          x.save(); x.translate(px2, py2);
          x.fillStyle = dolu ? "#ffb43c" : curP ? "#b58cff" : "#d9ccb8";
          x.strokeStyle = dolu ? "#7a4d12" : "#3a2a46"; x.lineWidth = Math.max(1, 1.8 * S);
          x.beginPath(); for (var spt = 0; spt < 10; spt += 1) { var ang2 = spt * Math.PI / 5 - Math.PI / 2, rr2 = spt % 2 ? sr2 * .45 : sr2; if (spt) x.lineTo(Math.cos(ang2) * rr2, Math.sin(ang2) * rr2); else x.moveTo(Math.cos(ang2) * rr2, Math.sin(ang2) * rr2); } x.closePath();
          x.fill(); x.stroke(); x.restore();
        }
        // Panel değişiminde yumuşak sayfa geçiş sesi
        if (aktif >= 0 && SAYFA.sonAktif !== SAYFA.faz + "_" + aktif) {
          if (SAYFA.sonAktif) dySfx("sayfa");
          SAYFA.sonAktif = SAYFA.faz + "_" + aktif;
        }
        // paneller
        var ms = [];
        for (var i = 0; i < 3; i += 1) {
          var st = durum[i]; if (i === 2 && SAYFA.faz === "on") st = "muhur";
          var lti = Math.max(0, Math.min(B.p[i].sure, lt[i]));
          if (i === aktif || st) ms[i] = sayfaPanel(x, B, i, lti, i === aktif ? dt : 0, R[i], S, ox, oy, st, i === aktif, birlesim ? "birlesim" : false);
          else sayfaSakli(x, B, SAYFA.no, i, lti, R[i], S, ox, oy);
          sayfaCerceve(x, R[i], S, ox, oy, i === aktif || aktif < 0, birlesim, i);
        }
        // 1+3 Birleşim: 3 panelli çizgi roman sayfasının altında, aktif paneldeki konuşana işaret eden canlı portreli Nintendo/Celeste kutusu!
        if (birlesim && aktif >= 0 && ((SAYFA.faz === "on" && t < T.z) || (SAYFA.faz === "son" && t >= T.g && t < T.cik) || (SAYFA.faz === "tekrar" && t < T.cik))) {
          var spX = null, kAkt = SAYFA.konusma, mAkt = ms[aktif];
          if (kAkt && mAkt && SAYFA.sonPos && SAYFA.sonPos[aktif] && SAYFA.sonPos[aktif][kAkt.s.kim]) {
            spX = mAkt.e + SAYFA.sonPos[aktif][kAkt.s.kim].x * mAkt.a;
          }
          sayfaArcadeKutu(x, W, H, B.p[aktif], Math.max(0, Math.min(B.p[aktif].sure, lt[aktif])), spX);
        }
        // haritanın sayfa konumu (yakınlaşma hedefi): P2 sonunda mavinin haritası
        if (SAYFA.faz === "on" && SAYFA.haritaYer && aktif === 1 && t < T.z) {
          var P2 = B.p[1], m2 = sayfaPanelM(R[1], P2, 1, 0, 0, Math.max(0, Math.min(P2.sure, lt[1])));
          SAYFA.haritaPage = [m2.e + SAYFA.haritaYer.x * m2.a, m2.f + SAYFA.haritaYer.y * m2.a, 48 * m2.a];
        }
        if (SAYFA.muhurFx) { x.setTransform(1, 0, 0, 1, 0, 0); SAYFA.muhurFx = SAYFA.muhurFx.filter(function (p) { p.t += dt; return p.t < .9; }); SAYFA.muhurFx.forEach(function (p) { x.fillStyle = "rgba(255,214,120," + (1 - p.t / .9) + ")"; x.beginPath(); x.arc(ox + (p.x + p.vx * p.t) * S, oy + (p.y + p.vy * p.t + 200 * p.t * p.t) * S, 4 * S + 1, 0, 7); x.fill(); }); }
        SAYFA.fx = SAYFA.fx.filter(function (p) { p.t += dt; return p.t < p.life; });
        // labirente geçiş / labirentten dönüş
        if (mazeU >= 0 && SAYFA.faz === "on") { x.save(); x.globalAlpha = sKis(mazeU * 2.2); sayfaLabirent(x, W, H, sKis(mazeU), t, SAYFA.no); x.restore(); }
        if (SAYFA.faz === "son" && SAYFA.mazeOut > 0) { x.save(); x.globalAlpha = SAYFA.mazeOut; sayfaLabirent(x, W, H, 1, t, SAYFA.no); x.restore(); }
        // giriş kararması
        if (SAYFA.faz !== "son" && t < .25) { x.setTransform(1, 0, 0, 1, 0, 0); x.fillStyle = "rgba(0,0,0," + (1 - t / .25) + ")"; x.fillRect(0, 0, W, H); }
        return T;
      }

      // ---- Lost Journal x Machinarium Eskitilmis Atolye Masasi, Deri Cilt & 3D Sayfa Cevirme (60 FPS onbellekli!) ----
      var SAYFA_KITAP_CACHE = { key: "", cv: null, hit: [] };
      var SAYFA_KITAP_MASA = { key: "", cv: null, box: null };
      var SAYFA_KITAP_YAPRAK = {};
      var SAYFA_BOOK_SERIF = '"Palatino Linotype", "Book Antiqua", Georgia, "Times New Roman", serif';
      var SAYFA_BOOK_HAND = '"Segoe Print", "Bradley Hand", "Palatino Linotype", Georgia, cursive, serif';
      var SAYFA_BOOK_MONO = '"Courier New", Consolas, monospace';
      function sayfaUst(s) {
        s = String(s || "");
        try { return (store.lang || "tr") === "en" ? s.toUpperCase() : s.toLocaleUpperCase("tr-TR"); }
        catch (e) { return s.toUpperCase(); }
      }
      function sayfaEskizCizgi(kx, x1, y1, x2, y2, u, seed) {
        var h1 = sayfaHash(seed * 7 + 1) - .5, h2 = sayfaHash(seed * 13 + 3) - .5;
        var mx = (x1 + x2) / 2 + h1 * 4 * u, my = (y1 + y2) / 2 + h2 * 4 * u;
        kx.beginPath(); kx.moveTo(x1 - h1 * 1.5 * u, y1 - h2 * 1.5 * u);
        kx.quadraticCurveTo(mx, my, x2 + h2 * 1.5 * u, y2 + h1 * 1.5 * u);
        kx.stroke();
      }
      function sayfaEskizKahraman(kx, tur, cx, cy, h, u, yon, seed, aks) {
        var ink = "#22160d", s = h / 22;
        kx.save(); kx.translate(cx, cy);
        kx.fillStyle = "rgba(38,24,12,.28)"; kx.beginPath(); kx.ellipse(0, h * .07, h * .52, h * .14, 0, 0, 7); kx.fill();
        kx.strokeStyle = ink; kx.lineWidth = Math.max(1.1, 1.5 * u); kx.lineCap = "round"; kx.lineJoin = "round";
        if (tur === "bulut" || tur === "gunes") {
          var dir = yon < 0 ? -1 : 1, su = tur === "bulut";
          // Atölye / görünüm özelleştirmeleri (stil, saç, renk, kıyafet, aksesuar) deftere canlı yansır
          if (typeof hdDrawHero === "function" && typeof hdHeroLook === "function" && typeof HD_DEF !== "undefined" && HD_DEF[tur]) {
            var ch = typeof hdLook === "function" ? hdLook().char : "v3";
            var boyK = { gercekci: 1.38, oyuncak: 1.46, blok: 1.16 }[ch] || 1.12;
            var heroS = Math.max(14, (h * .98) / boyK);
            var aHero = {
              key: tur,
              moving: aks === "kos",
              hold: true,
              still: aks === "kos" ? 0 : 1,
              dist: aks === "kos" ? .48 : 0,
              tv: aks === "kos" ? .36 : 0,
              phase: aks === "kos" ? 1.15 : 0,
              face: 1,
              dirY: aks === "kos" ? 0 : 1,
              sq: 0, hairO: 0, hairV: 0, blink: 0,
              cheer: aks === "sevin" ? 1 : 0,
              hop: aks === "sevin" ? .18 : 0,
              live: false,
              lookX: dir * .22,
              ifade: aks === "sas" ? "saskin" : aks === "sevin" ? "sevinc" : (aks === "uzan" ? "kararli" : "mutlu"),
              agiz: aks === "sas" || aks === "sevin" ? .65 : 0,
              kolL: aks === "sevin" ? -2.1 : null,
              kolR: aks === "sevin" ? 2.1 : aks === "uzan" ? -1.35 : null,
              pers: HD_DEF[tur].pers || { bob: 1, hair: 1, calm: 0 }
            };
            kx.save();
            kx.globalAlpha *= .94;
            if (dir < 0) kx.scale(-1, 1);
            try {
              hdDrawHero(kx, hdHeroLook(tur), aHero, heroS, 1000, hdEye(HD_DEF[tur].light));
              if (ch === "piksel" && typeof STIL_PX !== "undefined") {
                var pxC = STIL_PX[tur + (aHero.dirY === 0 ? "-side" : "") + ":0"] || STIL_PX[tur + ":0"];
                if (pxC && !pxC.ok) SAYFA._kitapPend = true;
              }
            } catch (e) {}
            kx.restore();
            kx.restore();
            return;
          }
          var str = aks === "kos" ? 4.5 * s : 2.4 * s;
          sayfaEskizCizgi(kx, -2.2 * s, -4 * s, -str * .8, 1.5 * s, u, seed + 1);
          sayfaEskizCizgi(kx, 2.2 * s, -4 * s, str * 1.1, 1.5 * s, u, seed + 2);
          kx.fillStyle = "#3a2a1e";
          kx.fillRect(-str * .8 - 2 * s, .5 * s, 4 * s, 2.5 * s); kx.fillRect(str * 1.1 - 2 * s, .5 * s, 4 * s, 2.5 * s);
          kx.fillStyle = su ? "rgba(74,148,196,.46)" : "rgba(218,128,46,.5)";
          kx.beginPath(); kx.moveTo(-5.5 * s, -11 * s); kx.lineTo(5.5 * s, -11 * s); kx.lineTo(6.5 * s, -3 * s); kx.lineTo(-6.5 * s, -3 * s); kx.closePath();
          kx.fill(); kx.stroke();
          sayfaEskizCizgi(kx, -1.5 * s, -10.5 * s, -2 * s, -3.5 * s, u, seed + 3);
          var armUp = aks === "sevin" ? -18 * s : (aks === "uzan" ? -11 * s : -7 * s);
          sayfaEskizCizgi(kx, -5 * s, -10 * s, -8.5 * s, aks === "sevin" ? -17 * s : -5.5 * s, u, seed + 4);
          sayfaEskizCizgi(kx, 5 * s, -10 * s, 9 * s * dir, armUp, u, seed + 5);
          kx.fillStyle = "#f2ddc0"; kx.beginPath(); kx.ellipse(0, -16.5 * s, 6.2 * s, 5.8 * s, 0, 0, 7); kx.fill(); kx.stroke();
          if (su) {
            kx.fillStyle = "rgba(62,134,192,.68)";
            kx.beginPath(); kx.arc(0, -17.5 * s, 6.9 * s, Math.PI - .25, .25); kx.lineTo(7.4 * s, -11 * s); kx.lineTo(-7.4 * s, -11 * s); kx.closePath(); kx.fill(); kx.stroke();
            kx.fillStyle = "#f2ddc0"; kx.beginPath(); kx.ellipse(dir * 1.1 * s, -16 * s, 5 * s, 4.4 * s, 0, 0, 7); kx.fill(); kx.stroke();
          } else {
            kx.fillStyle = "rgba(62,48,40,.82)";
            kx.beginPath(); kx.moveTo(-6.4 * s, -17.5 * s);
            [[-4.5, -24.5], [-1, -21.5], [1.5, -25.5], [4.5, -21.5], [7, -23.5], [6.2, -17]].forEach(function (pt) { kx.lineTo(pt[0] * s, pt[1] * s); });
            kx.closePath(); kx.fill(); kx.stroke();
          }
          kx.fillStyle = ink;
          kx.beginPath(); kx.arc((dir * 1.1 - 1.6) * s, -16.2 * s, 1.05 * s, 0, 7); kx.arc((dir * 1.1 + 1.8) * s, -16.2 * s, 1.05 * s, 0, 7); kx.fill();
          if (aks === "sas" || aks === "sevin") { kx.beginPath(); kx.arc(dir * 1.1 * s, -13.6 * s, 1.1 * s, 0, 7); kx.fill(); }
          else { kx.beginPath(); kx.arc(dir * 1.1 * s, -14.2 * s, 1.6 * s, .15 * Math.PI, .85 * Math.PI); kx.stroke(); }
        } else if (tur === "kul") {
          kx.fillStyle = "rgba(48,34,76,.62)";
          kx.beginPath();
          kx.moveTo(-.6 * s, -22 * s);
          kx.bezierCurveTo(6 * s, -18 * s, 9 * s, -10 * s, 9.5 * s, -.5 * s);
          kx.quadraticCurveTo(5 * s, -2.8 * s, .8 * s, 1.4 * s);
          kx.quadraticCurveTo(-4 * s, -2.5 * s, -9.2 * s, 0);
          kx.bezierCurveTo(-8.8 * s, -10 * s, -5.8 * s, -18 * s, -.6 * s, -22 * s);
          kx.closePath();
          kx.fill(); kx.stroke();
          sayfaTaramaCiz(kx, -8 * s, -13 * s, 7 * s, 12 * s, Math.max(3, 4 * u), "rgba(26,18,12,.38)", .75);
          kx.fillStyle = "#160f24";
          kx.beginPath(); kx.ellipse(yon * 1.4 * s, -12.5 * s, 5.2 * s, 4 * s, 0, 0, 7); kx.fill(); kx.stroke();
          kx.fillStyle = "#ffd968";
          kx.beginPath(); kx.ellipse((yon * 1.4 - 1.9) * s, -12.6 * s, 1.15 * s, 1.45 * s, 0, 0, 7);
          kx.ellipse((yon * 1.4 + 2.1) * s, -12.6 * s, 1.15 * s, 1.45 * s, 0, 0, 7); kx.fill();
          kx.fillStyle = "rgba(255,220,120,.72)";
          kx.beginPath(); kx.arc(0, -4.5 * s, 1.7 * s, 0, 7); kx.fill();
        }
        kx.restore();
      }
      function sayfaKitapOkCiz(kx, x1, y1, x2, y2, u, cp1, cp2) {
        kx.save();
        kx.strokeStyle = "rgba(116,52,22,.82)"; kx.lineWidth = Math.max(1.8, 2.8 * u); kx.lineCap = "round";
        kx.setLineDash([6 * u, 4.5 * u]);
        kx.beginPath(); kx.moveTo(x1, y1);
        var cax, cay;
        if (cp2) { kx.bezierCurveTo(cp1[0], cp1[1], cp2[0], cp2[1], x2, y2); cax = cp2[0]; cay = cp2[1]; }
        else { kx.quadraticCurveTo(cp1[0], cp1[1], x2, y2); cax = cp1[0]; cay = cp1[1]; }
        kx.stroke(); kx.setLineDash([]);
        var ang = Math.atan2(y2 - cay, x2 - cax), aw = 10.5 * u;
        kx.beginPath();
        kx.moveTo(x2 - Math.cos(ang - .52) * aw, y2 - Math.sin(ang - .52) * aw);
        kx.lineTo(x2, y2);
        kx.lineTo(x2 - Math.cos(ang + .52) * aw, y2 - Math.sin(ang + .52) * aw);
        kx.stroke(); kx.restore();
      }
      function sayfaRoman(n) {
        return ["", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII", "XIII", "XIV", "XV", "XVI", "XVII", "XVIII", "XIX", "XX"][n] || String(n);
      }
      function sayfaEskizCiz(kx, B, no, wn, i, X, Y, w, h, u, gor) {
        var porCard = w > 440 * u;
        var capH = porCard ? Math.max(22, 42 * u) : Math.max(19, 25.5 * u), imgH = h - capH, ink = "#24160c";
        var WD = typeof sayfaDunyaBul === "function" ? sayfaDunyaBul(no) : null;
        kx.save();
        // Eskitilmis arşiv kartı çok katmanlı düşen gölgesi
        kx.fillStyle = "rgba(22,12,6,.28)"; kx.fillRect(X + 4.5 * u, Y + 5.5 * u, w, h);
        kx.fillStyle = "rgba(38,20,10,.16)"; kx.fillRect(X + 2.2 * u, Y + 2.8 * u, w, h);
        var pg = kx.createLinearGradient(X, Y, X, Y + h);
        pg.addColorStop(0, gor ? "#ece0b4" : "#d0be93");
        pg.addColorStop(.72, gor ? "#d8bf84" : "#bc9f68");
        pg.addColorStop(1, gor ? "#c1a264" : "#a8884d");
        kx.fillStyle = pg; kx.fillRect(X, Y, w, h);
        kx.save(); kx.beginPath(); kx.rect(X + 1, Y + 1, w - 2, imgH - 1); kx.clip();
        if (!gor) {
          // Kilitli Taslak kareleri: Gravity Falls mucit taslagi, cetvel cizgisi ve gizli muhur silueti
          kx.strokeStyle = "rgba(74,48,22,.16)"; kx.lineWidth = Math.max(.8, u);
          for (var gx0 = X + w * .18; gx0 < X + w; gx0 += w * .18) { kx.beginPath(); kx.moveTo(gx0, Y); kx.lineTo(gx0, Y + imgH); kx.stroke(); }
          for (var gy1 = Y + imgH * .22; gy1 < Y + imgH; gy1 += imgH * .22) { kx.beginPath(); kx.moveTo(X, gy1); kx.lineTo(X + w, gy1); kx.stroke(); }
          sayfaTaramaCiz(kx, X, Y, w * .45, imgH * .45, Math.max(5, 7 * u), "rgba(62,38,16,.14)", .6);
          sayfaTaramaCiz(kx, X + w * .55, Y + imgH * .55, w * .45, imgH * .45, Math.max(5, 7 * u), "rgba(62,38,16,.14)", .6);
          kx.strokeStyle = "rgba(62,38,16,.44)"; kx.lineWidth = Math.max(1.1, 1.5 * u);
          kx.setLineDash([4 * u, 4 * u]);
          kx.beginPath(); kx.arc(X + w * .5, Y + imgH * .48, Math.min(w, imgH) * .29, 0, 7); kx.stroke();
          kx.beginPath(); kx.arc(X + w * .5, Y + imgH * .48, Math.min(w, imgH) * .18, 0, 7); kx.stroke();
          kx.setLineDash([]);
          kx.beginPath(); kx.moveTo(X + w * .14, Y + imgH * .82); kx.lineTo(X + w * .86, Y + imgH * .82); kx.stroke();
          for (var tk = 0; tk < 7; tk += 1) {
            var tkX = X + w * (.2 + tk * .1);
            kx.beginPath(); kx.moveTo(tkX, Y + imgH * .82); kx.lineTo(tkX, Y + imgH * (tk % 2 ? .78 : .75)); kx.stroke();
          }
          if (B && B.ani && B.ani.ikon) {
            kx.save(); kx.globalAlpha = .24; kx.translate(X + w * .5, Y + imgH * .48);
            sayfaSimgeIc(kx, B.ani.ikon, Math.min(w, imgH) * .36, 0, false);
            kx.restore();
          }
          kx.fillStyle = "rgba(74,44,18,.52)"; kx.font = "italic 700 " + Math.round(Math.max(10, 12 * u)) + "px " + SAYFA_BOOK_MONO;
          kx.textAlign = "left"; kx.textBaseline = "top";
          kx.fillText("#" + no + " · " + sayfaRoman(wn), X + 10 * u, Y + 10 * u);
          kx.strokeStyle = "rgba(68,42,18,.3)"; kx.lineWidth = Math.max(.8, 1.1 * u);
          kx.strokeRect(X + 4 * u, Y + 4 * u, w - 8 * u, imgH - 8 * u);
          kx.restore();
        } else {
        var wc = kx.createLinearGradient(X, Y, X, Y + imgH);
        wc.addColorStop(0, "rgba(116,74,34,.25)"); wc.addColorStop(.58, "rgba(168,120,58,.08)"); wc.addColorStop(1, "rgba(68,40,16,.24)");
        kx.fillStyle = wc; kx.fillRect(X, Y, w, imgH);
        if (WD && WD.pal && WD.pal[4]) {
          kx.fillStyle = "rgba(" + WD.pal[4] + ",.11)";
          kx.fillRect(X, Y, w, imgH * .68);
        }
        // İç çerçeve yaşlı yanık kenar & kat izi patina
        var vgCard = kx.createRadialGradient(X + w / 2, Y + imgH / 2, w * .24, X + w / 2, Y + imgH / 2, Math.hypot(w, imgH) * .56);
        vgCard.addColorStop(0, "rgba(0,0,0,0)"); vgCard.addColorStop(1, "rgba(48,26,10,.22)");
        kx.fillStyle = vgCard; kx.fillRect(X, Y, w, imgH);
        var gy0 = Y + imgH * .82, bhStone = imgH * .16, bwStone = w * .17, sc = Math.min(w, imgH * 1.45);
        var compMode = (wn + i) % 4;
        // 20 dünyaya özgü el-çizimi mimari tema
        var skipWall = (wn === 4 || wn === 5 || wn === 6 || wn === 7 || wn === 8 || wn === 12 || wn === 13 || wn === 14 || wn === 16 || wn === 17 || wn === 18 || wn === 19 || wn === 20);
        if (!skipWall) {
          kx.strokeStyle = "rgba(62,40,20,.26)"; kx.lineWidth = Math.max(.8, 1.15 * u);
          for (var rs = 0; rs < 4; rs += 1) {
            var syS = Y + rs * bhStone + imgH * .14;
            sayfaEskizCizgi(kx, X + 4 * u, syS, X + w - 4 * u, syS, u, no * 19 + rs);
            for (var cs = 0; cs < 6; cs += 1) {
              if ((rs + cs + no + i) % 3 === 0) continue;
              var sxS = X + (cs + (rs % 2) * .45) * bwStone;
              sayfaEskizCizgi(kx, sxS, syS, sxS, syS + bhStone, u, no * 23 + rs * 7 + cs);
            }
          }
        }
        sayfaTaramaCiz(kx, X, Y, w * .34, imgH * .6, Math.max(4.5, 6 * u), "rgba(42,26,12,.22)", .8);
        sayfaTaramaCiz(kx, X + w * .68, Y + imgH * .44, w * .32, imgH * .56, Math.max(4.5, 6 * u), "rgba(42,26,12,.22)", .8);
        kx.fillStyle = "rgba(62,42,24,.38)"; kx.fillRect(X, Y, w, imgH * .085);
        var lxLamp = X + w * ((i % 2) ? .26 : .72), lyLamp = Y + imgH * .22;
        kx.strokeStyle = ink; kx.lineWidth = Math.max(1, 1.4 * u);
        sayfaEskizCizgi(kx, lxLamp, Y + imgH * .08, lxLamp, lyLamp - 4 * u, u, no * 5 + 1);
        var lgLamp = kx.createRadialGradient(lxLamp, lyLamp, 1, lxLamp, lyLamp, w * .18);
        lgLamp.addColorStop(0, "rgba(255,232,148,.48)"); lgLamp.addColorStop(1, "rgba(255,210,110,0)");
        kx.fillStyle = lgLamp; kx.beginPath(); kx.arc(lxLamp, lyLamp, w * .18, 0, 7); kx.fill();
        kx.fillStyle = "#fff1b8"; kx.beginPath(); kx.arc(lxLamp, lyLamp, Math.max(3, 5 * u), 0, 7); kx.fill(); kx.stroke();
        kx.strokeStyle = "rgba(48,30,14,.64)"; kx.lineWidth = Math.max(1.2, 1.8 * u);
        sayfaEskizCizgi(kx, X + 4 * u, gy0, X + w - 4 * u, gy0, u, no * 3 + 2);
        if (wn === 1 || wn === 10) {
          if (i % 4 === 0) {
            kx.strokeRect(X + w * .1, gy0 - imgH * .54, w * .1, imgH * .54);
            kx.beginPath(); kx.arc(X + w * .52, gy0 - imgH * .28, w * .17, Math.PI, 0); kx.stroke();
            sayfaEskizCizgi(kx, X + w * .35, gy0 - imgH * .28, X + w * .35, gy0, u, no + 1);
            sayfaEskizCizgi(kx, X + w * .69, gy0 - imgH * .28, X + w * .69, gy0, u, no + 2);
          } else if (i % 4 === 1) {
            sayfaDisliCiz(kx, X + w * .76, Y + imgH * .34, sc * .2, 9, "rgba(128,88,44,.38)", "rgba(44,26,12,.68)");
            kx.beginPath(); kx.arc(X + w * .34, gy0 - imgH * .24, w * .14, Math.PI, 0); kx.stroke();
            sayfaEskizCizgi(kx, X + w * .2, gy0 - imgH * .24, X + w * .2, gy0, u, no + 3);
            sayfaEskizCizgi(kx, X + w * .48, gy0 - imgH * .24, X + w * .48, gy0, u, no + 4);
          } else if (i % 4 === 2) {
            kx.fillStyle = "rgba(255,214,118,.22)";
            kx.beginPath(); kx.moveTo(X + w * .14, Y + imgH * .16); kx.lineTo(X + w * .28, Y + imgH * .16); kx.lineTo(X + w * .46, gy0); kx.lineTo(X + w * .08, gy0); kx.closePath(); kx.fill();
            kx.strokeRect(X + w * .14, Y + imgH * .16, w * .14, imgH * .38);
            kx.strokeRect(X + w * .74, gy0 - imgH * .48, w * .09, imgH * .48);
          } else {
            kx.strokeRect(X + w * .16, Y + imgH * .12, w * .68, imgH * .1);
            for (var gf = 0; gf < 5; gf += 1) {
              var gxF = X + w * (.23 + gf * .135);
              kx.beginPath(); kx.arc(gxF, Y + imgH * .17, 3.5 * u, 0, 7); kx.stroke();
            }
            kx.beginPath(); kx.arc(X + w * .5, gy0 - imgH * .24, w * .19, Math.PI, 0); kx.stroke();
          }
          if (wn === 10) {
            for (var fi = 0; fi < 4; fi += 1) {
              var fxL = X + w * (.2 + fi * .2), fyL = Y + imgH * .26;
              kx.fillStyle = "#ffd966"; kx.beginPath(); kx.arc(fxL, fyL, 3.2 * u, 0, 7); kx.fill(); kx.stroke();
            }
          }
        } else if (wn === 2 || wn === 6) {
          [[.16, .48], [.48, .58], [.78, .42]].forEach(function (sp2, si2) {
            kx.fillStyle = "rgba(125,210,235,.22)";
            kx.beginPath(); kx.moveTo(X + w * sp2[0] - sc * .07, gy0); kx.lineTo(X + w * sp2[0], gy0 - imgH * sp2[1]); kx.lineTo(X + w * sp2[0] + sc * .07, gy0); kx.closePath(); kx.fill(); kx.stroke();
            kx.beginPath(); kx.moveTo(X + w * (sp2[0] + .08) - sc * .04, Y + imgH * .085); kx.lineTo(X + w * (sp2[0] + .08), Y + imgH * (.24 + si2 * .04)); kx.lineTo(X + w * (sp2[0] + .08) + sc * .04, Y + imgH * .085); kx.stroke();
          });
        } else if (wn === 13) {
          // Uyku Kapsulleri: cam kriyo-tupler, pirinc manifoldlar ve kabarciklar
          [.14, .44, .74].forEach(function (cxT, ciT) {
            kx.fillStyle = "rgba(120,214,228,.18)"; kx.fillRect(X + w * cxT, gy0 - imgH * .64, w * .11, imgH * .56);
            kx.strokeRect(X + w * cxT, gy0 - imgH * .64, w * .11, imgH * .56);
            kx.fillStyle = "rgba(96,62,28,.35)"; kx.fillRect(X + w * cxT - 3 * u, gy0 - imgH * .68, w * .11 + 6 * u, imgH * .06);
            kx.fillRect(X + w * cxT - 3 * u, gy0 - imgH * .1, w * .11 + 6 * u, imgH * .1);
            kx.beginPath(); kx.arc(X + w * (cxT + .055), gy0 - imgH * (.28 + ciT * .09), 3.4 * u, 0, 7); kx.stroke();
          });
        } else if (wn === 3 || wn === 9) {
          kx.beginPath(); kx.moveTo(X + w * .08, Y + imgH * .22); kx.lineTo(X + w * .16, gy0 - imgH * .28); kx.lineTo(X + w * .12, gy0); kx.stroke();
          kx.beginPath(); kx.moveTo(X + w * .88, Y + imgH * .16); kx.lineTo(X + w * .76, gy0 - imgH * .32); kx.lineTo(X + w * .84, gy0); kx.stroke();
          if (wn === 9) { kx.strokeStyle = "rgba(195,70,40,.65)"; kx.beginPath(); kx.moveTo(X + w * .42, Y + imgH * .12); kx.lineTo(X + w * .48, Y + imgH * .32); kx.lineTo(X + w * .44, Y + imgH * .36); kx.lineTo(X + w * .52, gy0 - imgH * .18); kx.stroke(); }
        } else if (wn === 16) {
          // Maden Vagonu: ahsap galeri destek kirişleri + ray + sallanan maden feneri
          [.14, .82].forEach(function (mxT) {
            kx.fillStyle = "rgba(86,54,26,.24)"; kx.fillRect(X + w * mxT, Y + imgH * .12, w * .065, gy0 - Y - imgH * .12);
            kx.strokeRect(X + w * mxT, Y + imgH * .12, w * .065, gy0 - Y - imgH * .12);
          });
          kx.fillRect(X + w * .12, Y + imgH * .12, w * .78, imgH * .07);
          kx.strokeRect(X + w * .12, Y + imgH * .12, w * .78, imgH * .07);
          sayfaEskizCizgi(kx, X + w * .16, Y + imgH * .19, X + w * .34, Y + imgH * .36, u, no + 5);
          sayfaEskizCizgi(kx, X + w * .82, Y + imgH * .19, X + w * .64, Y + imgH * .36, u, no + 6);
        } else if (wn === 4) {
          // Kaya Sahnesi: çapraz sahne spot ışıkları + ikiz amfi kuleleri + kablo yayı
          kx.fillStyle = "rgba(255,212,115,.16)";
          kx.beginPath(); kx.moveTo(X + w * .16, Y + imgH * .08); kx.lineTo(X + w * .52, gy0); kx.lineTo(X + w * .28, gy0); kx.closePath(); kx.fill();
          kx.beginPath(); kx.moveTo(X + w * .84, Y + imgH * .08); kx.lineTo(X + w * .72, gy0); kx.lineTo(X + w * .48, gy0); kx.closePath(); kx.fill();
          [[.06, .46], [.83, .42]].forEach(function (ap) {
            kx.fillStyle = "rgba(86,42,64,.24)"; kx.fillRect(X + w * ap[0], gy0 - imgH * ap[1], w * .11, imgH * ap[1]);
            kx.strokeRect(X + w * ap[0], gy0 - imgH * ap[1], w * .11, imgH * ap[1]);
            kx.beginPath(); kx.arc(X + w * (ap[0] + .055), gy0 - imgH * ap[1] * .55, sc * .04, 0, 7); kx.stroke();
          });
          kx.beginPath(); kx.moveTo(X + w * .22, Y + imgH * .14); kx.quadraticCurveTo(X + w * .5, Y + imgH * .32, X + w * .78, Y + imgH * .14); kx.stroke();
        } else if (wn === 5) {
          [[.08, .54, .12], [.22, .38, .1], [.58, .48, .14], [.76, .62, .13]].forEach(function (bld) {
            kx.fillStyle = "rgba(42,30,18,.16)"; kx.fillRect(X + w * bld[0], gy0 - imgH * bld[1], w * bld[2], imgH * bld[1]);
            kx.strokeRect(X + w * bld[0], gy0 - imgH * bld[1], w * bld[2], imgH * bld[1]);
          });
          kx.beginPath(); kx.moveTo(X + w * .1, Y + imgH * .24); kx.quadraticCurveTo(X + w * .48, Y + imgH * .36, X + w * .88, Y + imgH * .22); kx.stroke();
        } else if (wn === 7) {
          [[.1, .08], [.86, .09]].forEach(function (tr) {
            kx.fillStyle = "rgba(56,40,20,.2)"; kx.fillRect(X + w * tr[0], Y + imgH * .085, w * tr[1], gy0 - Y - imgH * .085);
            kx.strokeRect(X + w * tr[0], Y + imgH * .085, w * tr[1], gy0 - Y - imgH * .085);
          });
          for (var vi = 0; vi < 3; vi += 1) {
            kx.beginPath(); kx.moveTo(X + w * (.24 + vi * .22), Y + imgH * .085);
            kx.quadraticCurveTo(X + w * (.26 + vi * .22), Y + imgH * .34, X + w * (.22 + vi * .22), Y + imgH * (.44 - vi * .05)); kx.stroke();
          }
        } else if (wn === 18) {
          // Mantar Batakligi: Botanicula dev parlak mantar sapkalari + spor noktalari
          [[.16, .42, .08], [.82, .5, .09]].forEach(function (ms) {
            var mxS = X + w * ms[0], mhS = imgH * ms[1];
            kx.strokeRect(mxS - 3 * u, gy0 - mhS * .75, 6 * u, mhS * .75);
            kx.fillStyle = "rgba(182,134,74,.28)";
            kx.beginPath(); kx.ellipse(mxS, gy0 - mhS * .75, w * ms[2], imgH * .11, 0, Math.PI, 0); kx.closePath(); kx.fill(); kx.stroke();
          });
          for (var spI = 0; spI < 5; spI += 1) {
            kx.fillStyle = "rgba(255,232,148,.65)";
            kx.beginPath(); kx.arc(X + w * (.28 + spI * .11), Y + imgH * (.26 + (spI % 2) * .12), 2.3 * u, 0, 7); kx.fill();
          }
        } else if (wn === 8 || wn === 12 || wn === 14) {
          kx.strokeStyle = "rgba(116,74,148,.58)";
          kx.beginPath(); kx.ellipse(X + w * .52, gy0 - imgH * .34, sc * .15, imgH * .24, 0, 0, 7); kx.stroke();
          kx.beginPath(); kx.ellipse(X + w * .52, gy0 - imgH * .34, sc * .09, imgH * .15, 0, 0, 7); kx.stroke();
        } else if (wn === 11 || wn === 15) {
          sayfaDisliCiz(kx, X + w * .74, Y + imgH * .38, sc * .2, 10, "rgba(138,94,48,.24)", "rgba(48,30,14,.64)");
          sayfaDisliCiz(kx, X + w * .55, Y + imgH * .28, sc * .12, 8, "rgba(138,94,48,.2)", "rgba(48,30,14,.58)");
          sayfaDisliCiz(kx, X + w * .15, gy0 - imgH * .42, sc * .12, 8, "rgba(138,94,48,.16)", "rgba(48,30,14,.5)");
          kx.beginPath(); kx.moveTo(X + w * .88, Y + imgH * .085); kx.lineTo(X + w * .88, gy0); kx.stroke();
        } else if (wn === 19) {
          // Gozlemevi Tepesi: kubbe yarigi + pirinc teleskop namlusu + yildiz isini
          kx.beginPath(); kx.arc(X + w * .5, gy0 - imgH * .12, sc * .28, Math.PI, 0); kx.stroke();
          kx.fillStyle = "rgba(255,222,126,.16)";
          kx.beginPath(); kx.moveTo(X + w * .58, Y + imgH * .16); kx.lineTo(X + w * .86, Y + imgH * .085); kx.lineTo(X + w * .92, Y + imgH * .28); kx.closePath(); kx.fill();
          kx.save(); kx.translate(X + w * .48, gy0 - imgH * .34); kx.rotate(-.42);
          kx.fillStyle = "rgba(176,126,56,.34)"; kx.fillRect(-10 * u, -4 * u, w * .22, 8 * u); kx.strokeRect(-10 * u, -4 * u, w * .22, 8 * u);
          kx.restore();
        } else if (wn === 20) {
          // Yildizlarin Kalbi (Final): usturlap halkalari + iki anit sutun
          [w * .14, w * .8].forEach(function (px2) {
            kx.fillStyle = "rgba(116,80,42,.22)"; kx.fillRect(X + px2, gy0 - imgH * .56, w * .06, imgH * .56);
            kx.strokeRect(X + px2, gy0 - imgH * .56, w * .06, imgH * .56);
          });
          kx.beginPath(); kx.arc(X + w * .5, Y + imgH * .38, sc * .24, 0, 7); kx.stroke();
          kx.beginPath(); kx.arc(X + w * .5, Y + imgH * .38, sc * .15, .4, 5.5); kx.stroke();
        } else {
          kx.beginPath(); kx.arc(X + w * .52, Y + imgH * .38, sc * .22, 0, 7); kx.stroke();
          kx.beginPath(); kx.arc(X + w * .52, Y + imgH * .38, sc * .12, .3, 5.2); kx.stroke();
          kx.setLineDash([3 * u, 4 * u]);
          kx.beginPath(); kx.moveTo(X + w * .14, Y + imgH * .24); kx.lineTo(X + w * .52, Y + imgH * .18); kx.lineTo(X + w * .84, Y + imgH * .3); kx.stroke();
          kx.setLineDash([]);
        }
        var kh = Math.max(24, imgH * (compMode === 3 ? .42 : .38));
        var bPos = [[.22, 0, "uzan"], [.18, 0, "sas"], [.22, -.08, "kos"], [.24, 0, "sas"], [.22, 0, "uzan"], [.17, 0, "uzan"], [.26, 0, "uzan"], [.22, -.04, "kos"], [.28, 0, "sevin"], [.35, -.05, "sevin"]][i] || [.22, 0, "uzan"];
        var gPos = [[.42, 0, "uzan"], [.68, -.06, "sas"], [.44, -.12, "kos"], [.52, -.06, "sas"], [.46, 0, "uzan"], [.34, 0, "uzan"], [.6, -.08, "sevin"], [.42, -.05, "kos"], [.5, 0, "sevin"], [.58, -.05, "sevin"]][i] || [.45, 0, "uzan"];
        var swapPair = (wn + i) % 2 === 1, shX = (((wn * 3 + i) % 5) - 2) * .018;
        var bFx = Math.max(.14, Math.min(.72, (swapPair ? gPos[0] : bPos[0]) + shX));
        var gFx = Math.max(.16, Math.min(.74, (swapPair ? bPos[0] : gPos[0]) - shX));
        var bFy = bPos[1] + ((wn % 3 === 0 && i % 3 === 2) ? -.04 : 0), gFy = gPos[1] + ((wn % 4 === 0 && i % 2 === 1) ? -.04 : 0);
        var bX = X + w * bFx, bY = gy0 + bFy * imgH, gX = X + w * gFx, gY = gy0 + gFy * imgH;
        var kFx = [.78, .5, .8, .82, .78, .78, .82, .8, .82, .86][i] || .78;
        var kY = gy0 - (i % 2 && i < 9 ? imgH * .14 : 0);
        if (compMode === 1 && i < 9) {
          // Teras / balkon kompozisyonu: sagda yuksek tas sahanlik + soldan bakan kahramanlar
          var ledgeY = gy0 - imgH * .22;
          kx.fillStyle = "rgba(86,58,30,.22)"; kx.fillRect(X + w * .62, ledgeY, w * .34, gy0 - ledgeY);
          kx.strokeStyle = "rgba(48,30,14,.62)"; kx.strokeRect(X + w * .62, ledgeY, w * .34, gy0 - ledgeY);
          bFx = .2; gFx = .38; bX = X + w * bFx; gX = X + w * gFx;
          kFx = .8; kY = ledgeY;
        } else if (compMode === 2 && w > 155 * u && i < 9) {
          // Saha arsiv kompozisyonu: kenarda Murekkep silueti + kahramanlar iceride iz surer
          bFx = .32; gFx = .52; bX = X + w * bFx; gX = X + w * gFx;
          kx.save();
          sayfaMurekkepCiz(kx, X + w * .11, gy0 - kh * .28, kh * .38, 0, { ifade: "merak", bak: .35, agiz: 0, sx: 1, sy: 1 });
          kx.restore();
        } else if (compMode === 3 && i < 9) {
          // Capraz kiris & yakin kadraj: capraz kiris golgesi + karsilikli bakan kahramanlar
          kx.strokeStyle = "rgba(48,30,14,.34)"; kx.lineWidth = Math.max(1.2, 2.2 * u);
          sayfaEskizCizgi(kx, X + w * .04, Y + imgH * .26, X + w * .92, Y + imgH * .085, u, no + 71);
          bFx = .24; gFx = .54; bX = X + w * bFx; gX = X + w * gFx;
        }
        var bDir = bFx > gFx ? -1 : 1, gDir = gFx > bFx ? 1 : -1;
        // Asili minik pirinc fener tavan teli (Machinarium atmosferi) + zemin eskiz golge cizgileri
        if (w > 145 * u && i % 2 === 0) {
          var lhx = X + w * .18, lhy = Y + imgH * .16;
          kx.strokeStyle = "rgba(42,26,14,.55)"; kx.lineWidth = Math.max(1, 1.3 * u);
          kx.beginPath(); kx.moveTo(lhx, Y + 4 * u); kx.lineTo(lhx, lhy); kx.stroke();
          kx.fillStyle = "rgba(255,216,120,.34)"; kx.beginPath(); kx.arc(lhx, lhy + 5 * u, 10 * u, 0, 7); kx.fill();
          kx.fillStyle = "#f2c14e"; kx.strokeStyle = "#2b1d12"; kx.lineWidth = Math.max(1, 1.2 * u);
          kx.beginPath(); kx.arc(lhx, lhy + 4 * u, 4 * u, 0, 7); kx.fill(); kx.stroke();
        }
        kx.fillStyle = "rgba(44,28,14,.2)";
        [bX, gX].forEach(function (hx3) { kx.beginPath(); kx.ellipse(hx3, gy0 + 2 * u, kh * .24, kh * .055, 0, 0, 7); kx.fill(); });
        kx.strokeStyle = ink; kx.lineWidth = Math.max(1.1, 1.6 * u);
        if (i === 1) {
          kx.strokeStyle = "#2d6992"; kx.beginPath(); kx.moveTo(X + w * .3, gy0 + 2); kx.quadraticCurveTo(X + w * .45, gy0 - 9 * u, X + w * .6, gy0 + 2); kx.stroke();
        } else if (i === 3) {
          kx.fillStyle = "rgba(162,48,22,.4)"; kx.beginPath(); kx.moveTo(X + w * .34, gy0); kx.lineTo(X + w * .39, gy0 - kh * .45); kx.lineTo(X + w * .44, gy0); kx.fill(); kx.stroke();
        } else if (i === 5) {
          kx.fillStyle = "rgba(255,222,126,.34)"; kx.beginPath(); kx.moveTo(gX + kh * .25, gY - kh * .45); kx.lineTo(X + w * .86, Y + imgH * .24); kx.lineTo(X + w * .88, gy0); kx.closePath(); kx.fill();
        } else if (i === 6) {
          kx.fillStyle = "rgba(156,100,44,.48)"; kx.fillRect(X + w * .4, gy0 - kh * .45, kh * .5, kh * .45); kx.strokeRect(X + w * .4, gy0 - kh * .45, kh * .5, kh * .45);
          sayfaEskizCizgi(kx, X + w * .4, gy0 - kh * .45, X + w * .4 + kh * .5, gy0, u, no + 12);
        } else if (i === 7) {
          kx.strokeStyle = "rgba(48,30,14,.58)"; for (var sl = 0; sl < 3; sl += 1) sayfaEskizCizgi(kx, X + w * .06, bY - kh * (.7 - sl * .22), X + w * .16, bY - kh * (.7 - sl * .22), u, no + sl);
        } else if (i === 8) {
          kx.fillStyle = "#e6b43c"; kx.beginPath(); kx.arc(gX + kh * .5, gY - kh * .5, kh * .16, 0, 7); kx.fill(); kx.stroke();
          sayfaEskizCizgi(kx, gX + kh * .66, gY - kh * .5, gX + kh * .95, gY - kh * .5, u, no + 15);
        }
        sayfaEskizKahraman(kx, "bulut", bX, bY, kh, u, bDir, no * 5 + 1, bPos[2]);
        sayfaEskizKahraman(kx, "gunes", gX, gY, kh, u, gDir, no * 5 + 2, gPos[2]);
        var kX = X + w * kFx;
        if (i < 9) {
          sayfaEskizKahraman(kx, "kul", kX, kY, kh * 1.05, u, -1, no * 5 + 3, "");
          kx.save(); kx.translate(kX + kh * .38, kY - kh * .95); sayfaSimgeIc(kx, "yildiz", kh * .55, 0, false); kx.restore();
          kx.strokeStyle = "rgba(155,48,22,.72)"; kx.setLineDash([4 * u, 3 * u]);
          kx.beginPath(); kx.moveTo((bX + gX) / 2, Math.min(bY, gY) - kh * .85); kx.quadraticCurveTo((bX + kX) / 2, gy0 - kh * 1.4, kX - kh * .32, kY - kh * .6); kx.stroke();
          kx.setLineDash([]);
        } else {
          sayfaEskizKahraman(kx, "kul", kX, gy0, kh * .88, u, -1, no * 5 + 3, "");
          kx.save(); kx.translate((bX + gX) / 2, Y + imgH * .29); sayfaSimgeIc(kx, "yildiz", kh * 1.15, 0, false); kx.restore();
        }
        if (B && B.ani && B.ani.ikon && w > 170 * u && i < 9) {
          var hostX = i % 2 ? gX : bX, bx3 = Math.max(X + w * .24, Math.min(X + w * .76, hostX + (i % 2 ? -kh * .35 : kh * .25))), by3 = Y + imgH * .25, br3 = Math.max(10, kh * .42);
          kx.fillStyle = "#fbf2dc"; kx.strokeStyle = ink; kx.lineWidth = Math.max(1.2, 1.5 * u);
          kx.beginPath(); kx.arc(hostX, by3 + br3 * 1.02, br3 * .18, 0, 7); kx.fill(); kx.stroke();
          kx.beginPath(); for (var cbi = 0; cbi < 8; cbi += 1) { var cba = cbi * Math.PI * 2 / 8; kx.arc(bx3 + Math.cos(cba) * br3 * .65, by3 + Math.sin(cba) * br3 * .46, br3 * .44, cba - .8, cba + .8); }
          kx.closePath(); kx.fill(); kx.stroke();
          kx.fillStyle = "#fbf2dc"; kx.beginPath(); kx.ellipse(bx3, by3, br3 * .88, br3 * .62, 0, 0, 7); kx.fill();
          kx.save(); kx.translate(bx3, by3); sayfaSimgeIc(kx, B.ani.ikon, br3 * 1.32, 0, false); kx.restore();
        }
        // İnce ic arşiv kenar çerçevesi + Amanita/Gravity Falls saha damgası (açık kartlarda canlı derinlik)
        if (w > 130 * u) {
          var stX = X + w - 18 * u, stY = Y + 16 * u;
          kx.save(); kx.translate(stX, stY);
          if (i % 3 === 0) {
            kx.strokeStyle = "rgba(44,92,48,.68)"; kx.fillStyle = "rgba(104,174,88,.34)"; kx.lineWidth = Math.max(1, 1.3 * u);
            kx.beginPath(); kx.ellipse(-3 * u, 0, 5 * u, 2.6 * u, -.5, 0, 7); kx.ellipse(3 * u, -2 * u, 5 * u, 2.6 * u, .5, 0, 7); kx.fill(); kx.stroke();
            kx.beginPath(); kx.moveTo(0, 7 * u); kx.lineTo(0, -1 * u); kx.stroke();
          } else if (i % 3 === 1) {
            sayfaDisliCiz(kx, 0, 0, 8 * u, 7, "rgba(176,126,52,.42)", "rgba(54,32,12,.72)");
          } else {
            kx.strokeStyle = "rgba(128,36,20,.65)"; kx.lineWidth = Math.max(1, 1.3 * u);
            kx.beginPath(); kx.moveTo(0, -7 * u); kx.lineTo(7 * u, 5 * u); kx.lineTo(-7 * u, 5 * u); kx.closePath(); kx.stroke();
            kx.beginPath(); kx.arc(0, 1 * u, 2.2 * u, 0, 7); kx.stroke();
          }
          kx.restore();
          kx.fillStyle = "rgba(92,46,20,.68)"; kx.font = "italic 700 " + Math.max(9, 10.5 * u) + "px " + SAYFA_BOOK_MONO;
          kx.textAlign = "left"; kx.textBaseline = "top";
          kx.fillText("★ " + no, X + 8 * u, Y + 8 * u);
        }
        kx.strokeStyle = "rgba(68,42,18,.3)"; kx.lineWidth = Math.max(.8, 1.1 * u);
        kx.strokeRect(X + 4 * u, Y + 4 * u, w - 8 * u, imgH - 8 * u);
        kx.restore();
        }
        if (!gor) {
          var lx = X + w - 18 * u, ly = Y + imgH - 18 * u, ls = Math.max(7, 9 * u);
          kx.fillStyle = "rgba(42,24,10,.78)"; kx.beginPath(); kx.arc(lx, ly, ls * 1.15, 0, 7); kx.fill();
          kx.strokeStyle = "#f2dfb0"; kx.lineWidth = Math.max(1.2, 1.6 * u);
          kx.beginPath(); kx.arc(lx, ly - ls * .28, ls * .36, Math.PI, 0); kx.stroke();
          kx.strokeRect(lx - ls * .5, ly - ls * .22, ls, ls * .8);
        }
        // Engraved antique brass-ruled caption plaque + ornamental ticks
        var capGrad = kx.createLinearGradient(X, Y + h - capH, X, Y + h);
        capGrad.addColorStop(0, gor ? "#e5ce94" : "#ceb57b"); capGrad.addColorStop(1, gor ? "#cca964" : "#b8995d");
        kx.fillStyle = capGrad; kx.fillRect(X + 1, Y + h - capH, w - 2, capH - 1);
        kx.strokeStyle = "rgba(64,38,16,.72)"; kx.lineWidth = Math.max(1.1, 1.6 * u);
        sayfaEskizCizgi(kx, X + 2 * u, Y + h - capH, X + w - 2 * u, Y + h - capH, u, no + 40);
        kx.strokeStyle = "rgba(130,80,32,.42)"; kx.lineWidth = Math.max(.8, 1 * u);
        kx.beginPath(); kx.moveTo(X + 4 * u, Y + h - capH + 3.5 * u); kx.lineTo(X + w - 4 * u, Y + h - capH + 3.5 * u); kx.stroke();
        kx.fillStyle = gor ? "#8a2718" : "rgba(74,48,26,.48)";
        [X + 10 * u, X + w - 10 * u].forEach(function (dx2) {
          kx.beginPath(); kx.arc(dx2, Y + h - capH * .44, Math.max(1.6, 2.3 * u), 0, 7); kx.fill();
        });
        kx.fillStyle = gor ? "#221409" : "rgba(56,36,18,.75)";
        kx.font = "700 " + Math.round((porCard ? 25 : (w > 340 * u ? 15 : 13)) * u) + "px " + SAYFA_BOOK_SERIF;
        kx.textAlign = "center"; kx.textBaseline = "middle";
        var altMetin = gor && B ? (no + " · " + sCev(B.ani.ad)) : (no + " · " + sCev("Taslak"));
        kx.fillText(altMetin, X + w / 2, Y + h - capH * .44, w - 28 * u);
        // Dış el çizimi çoklu çerçeve stilleri (Machinarium x Journal defter çeşitliliği)
        if (typeof dyKenar === "function") dyKenar(kx, X, Y, w, h, 3 * u, null, "kb" + no, 1.9 * u, 0);
        else { kx.beginPath(); kx.rect(X, Y, w, h); }
        kx.strokeStyle = gor ? "#24160c" : "rgba(74,48,26,.68)"; kx.lineWidth = Math.max(1.9, 2.8 * u); kx.stroke();
        var pm = (porCard ? 20 : 15) * u, frameKind = i % 3;
        if (frameKind === 0) {
          [[X, Y, 1, 1], [X + w, Y, -1, 1], [X, Y + h - capH, 1, -1], [X + w, Y + h - capH, -1, -1]].forEach(function (cr) {
            kx.fillStyle = gor ? "#8b5d2b" : "#6c5232"; kx.strokeStyle = "#201208"; kx.lineWidth = Math.max(.9, 1.2 * u);
            kx.beginPath(); kx.moveTo(cr[0], cr[1]); kx.lineTo(cr[0] + cr[2] * pm, cr[1]); kx.lineTo(cr[0], cr[1] + cr[3] * pm); kx.closePath(); kx.fill(); kx.stroke();
          });
        } else if (frameKind === 1) {
          kx.strokeStyle = "rgba(92,52,20,.5)"; kx.setLineDash([4 * u, 3 * u]);
          kx.strokeRect(X - 2.5 * u, Y - 2.5 * u, w + 5 * u, h + 5 * u);
          kx.setLineDash([]);
          sayfaBantCiz(kx, X + w - 16 * u, Y + 3 * u, 28 * u, 10 * u, .45);
          sayfaBantCiz(kx, X + 18 * u, Y + h - 3 * u, 24 * u, 9 * u, -.35);
        } else {
          [[X + 7 * u, Y + 7 * u], [X + w - 7 * u, Y + 7 * u], [X + 7 * u, Y + h - capH - 6 * u], [X + w - 7 * u, Y + h - capH - 6 * u]].forEach(function (rv3) {
            kx.fillStyle = "#c99642"; kx.strokeStyle = "#221409"; kx.lineWidth = Math.max(1, 1.2 * u);
            kx.beginPath(); kx.arc(rv3[0], rv3[1], Math.max(2.3, 3.2 * u), 0, 7); kx.fill(); kx.stroke();
          });
        }
        if (i === 9) {
          // 10. Final Karesi altın taç süsü
          kx.fillStyle = "#c99642"; kx.strokeStyle = "#221409"; kx.lineWidth = Math.max(1, 1.4 * u);
          kx.fillRect(X + w * .38, Y - 6 * u, w * .24, 9 * u); kx.strokeRect(X + w * .38, Y - 6 * u, w * .24, 9 * u);
        }
        // Kıvrımlı balmumu / oksitli pirinç sıra mührü
        var nr = porCard ? Math.max(10, 19 * u) : Math.max(9.5, 13 * u), nx2 = X + nr + (porCard ? 9 : 6.5) * u, ny2 = Y + nr + (porCard ? 9 : 6.5) * u;
        kx.fillStyle = gor ? "#8b2718" : "#6b5134"; kx.strokeStyle = "#221409"; kx.lineWidth = Math.max(1.2, 1.6 * u);
        kx.beginPath();
        for (var wi2 = 0; wi2 < 16; wi2 += 1) {
          var wa = wi2 * Math.PI * 2 / 16, wr = nr * (wi2 % 2 ? .88 : 1.04);
          if (wi2) kx.lineTo(nx2 + Math.cos(wa) * wr, ny2 + Math.sin(wa) * wr); else kx.moveTo(nx2 + Math.cos(wa) * wr, ny2 + Math.sin(wa) * wr);
        }
        kx.closePath(); kx.fill(); kx.stroke();
        kx.strokeStyle = "rgba(255,222,158,.45)"; kx.lineWidth = Math.max(.9, 1.1 * u);
        kx.beginPath(); kx.arc(nx2, ny2, nr * .72, 0, 7); kx.stroke();
        kx.fillStyle = "#fcf1d8"; kx.font = "700 " + Math.round(nr * 1.08) + "px " + SAYFA_BOOK_SERIF;
        kx.fillText(String(i + 1), nx2, ny2 + u);
        if (frameKind !== 1) {
          kx.fillStyle = "#8a2718"; kx.strokeStyle = "#221409"; kx.lineWidth = Math.max(1, 1.3 * u);
          kx.beginPath(); kx.arc(X + w - 10 * u, Y + 10 * u, Math.max(2.6, 3.6 * u), 0, 7); kx.fill(); kx.stroke();
        }
        kx.restore();
      }
      function sayfaKitapMasaAl(W, H, por, wn) {
        wn = wn || 1;
        var bw = por ? Math.min(W * .92, H * .54) : Math.min(W * .85, H * 1.48), bh = por ? (bw / .54) : (bw / 1.6), bx = (W - bw) / 2, by = (H - bh) / 2 - (por ? H * .03 : H * .018), u = bw / 1600;
        var lLayers = Math.max(1, Math.min(6, Math.round(1 + (wn - 1) / 19 * 5))), rLayers = Math.max(1, Math.min(6, Math.round(1 + (20 - wn) / 19 * 5)));
        var key = "desk3|" + lLayers + "_" + rLayers + "|" + W + "|" + H + "|" + (por ? 1 : 0);
        if (SAYFA_KITAP_MASA.key === key && SAYFA_KITAP_MASA.cv) return SAYFA_KITAP_MASA;
        var cv = SAYFA_KITAP_MASA.cv || document.createElement("canvas");
        cv.width = W; cv.height = H;
        var kx = cv.getContext("2d");
        kx.setTransform(1, 0, 0, 1, 0, 0);

        // 1) Eskitilmis ahsap atolye tezgahi + tahta damarlari + pasli borular & basinc saati
        var dg = kx.createRadialGradient(W * .64, H * .34, W * .06, W * .5, H * .5, Math.max(W, H) * .78);
        dg.addColorStop(0, "#2f2117"); dg.addColorStop(.58, "#19110c"); dg.addColorStop(1, "#090604");
        kx.fillStyle = dg; kx.fillRect(0, 0, W, H);
        var plankN = por ? 10 : 7;
        for (var pl = 0; pl < plankN; pl += 1) {
          var py0 = pl * (H / plankN), py1 = (pl + 1) * (H / plankN);
          kx.fillStyle = pl % 2 ? "rgba(18,10,6,.24)" : "rgba(78,50,26,.09)";
          kx.fillRect(0, py0, W, py1 - py0);
          kx.strokeStyle = "rgba(8,5,3,.64)"; kx.lineWidth = 2.4;
          kx.beginPath(); kx.moveTo(0, py0); kx.lineTo(W, py0); kx.stroke();
          kx.strokeStyle = "rgba(116,78,40,.14)"; kx.lineWidth = 1;
          for (var gr = 0; gr < 5; gr += 1) {
            var gy3 = py0 + (py1 - py0) * (.16 + gr * .19);
            kx.beginPath(); kx.moveTo(0, gy3); kx.bezierCurveTo(W * .3, gy3 + (pl % 2 ? 5 : -5), W * .7, gy3 + (pl % 2 ? -4 : 4), W, gy3); kx.stroke();
          }
        }
        // Tezgah ust/alt patinali bakir borulari + percinli kelepceler
        [H * .07, H * .93].forEach(function (byP) {
          kx.strokeStyle = "#5c3c24"; kx.lineWidth = Math.max(11, W * .013);
          kx.beginPath(); kx.moveTo(0, byP); kx.lineTo(W, byP); kx.stroke();
          kx.strokeStyle = "rgba(228,172,96,.48)"; kx.lineWidth = Math.max(2, W * .003);
          kx.beginPath(); kx.moveTo(0, byP - W * .003); kx.lineTo(W, byP - W * .003); kx.stroke();
          for (var rp2 = W * .15; rp2 < W * .9; rp2 += W * .23) {
            kx.fillStyle = "#7a502c"; kx.strokeStyle = "#160d07"; kx.lineWidth = 1.6;
            kx.fillRect(rp2 - 8, byP - 11, 16, 22); kx.strokeRect(rp2 - 8, byP - 11, 16, 22);
            kx.fillStyle = "#eac06b"; kx.beginPath(); kx.arc(rp2, byP - 5, 2, 0, 7); kx.arc(rp2, byP + 5, 2, 0, 7); kx.fill();
          }
        });
        var gaugeBox = null, lampPos = null, magBox = null;
        if (!por && bx > 58) {
          // Sol marj: pirinc basinc gostergesi + antik hokka + tuy divit kalem
          var gxL = bx * .44, gyL = H * .26, grL = Math.min(28, bx * .32);
          gaugeBox = { x: gxL, y: gyL, r: grL };
          kx.strokeStyle = "#3c281b"; kx.lineWidth = 9; kx.beginPath(); kx.moveTo(gxL, 0); kx.lineTo(gxL, H * .44); kx.stroke();
          kx.fillStyle = "#7a5738"; kx.strokeStyle = "#140b06"; kx.lineWidth = 2;
          kx.beginPath(); kx.arc(gxL, gyL, grL, 0, 7); kx.fill(); kx.stroke();
          kx.fillStyle = "#ead9b4"; kx.beginPath(); kx.arc(gxL, gyL, grL * .74, 0, 7); kx.fill(); kx.stroke();
          for (var gt = 0; gt <= 4; gt += 1) {
            var ga = -2.3 + gt * 1.15;
            kx.strokeStyle = gt === 4 ? "#8e2c1a" : "#382414"; kx.lineWidth = 1.4;
            kx.beginPath(); kx.moveTo(gxL + Math.cos(ga) * grL * .48, gyL + Math.sin(ga) * grL * .48); kx.lineTo(gxL + Math.cos(ga) * grL * .68, gyL + Math.sin(ga) * grL * .68); kx.stroke();
          }
          kx.strokeStyle = "rgba(255,255,255,.35)"; kx.lineWidth = 1.5; kx.beginPath(); kx.arc(gxL, gyL, grL * .62, -2.5, -1.2); kx.stroke();
          // Hokka + altin uclu kalem (alt sol marj)
          var ix = bx * .46, iy = H * .64, isz = Math.min(26, bx * .31);
          kx.fillStyle = "rgba(4,2,2,.6)"; stilRR(kx, ix - isz + 4, iy - isz * .4 + 5, isz * 2, isz * 1.45, 6); kx.fill();
          kx.fillStyle = "#1b142c"; kx.strokeStyle = "#5c422c"; kx.lineWidth = 2;
          stilRR(kx, ix - isz, iy - isz * .4, isz * 2, isz * 1.45, 6); kx.fill(); kx.stroke();
          kx.fillStyle = "rgba(180,170,220,.18)"; kx.fillRect(ix - isz * .7, iy - isz * .2, isz * .45, isz * .9);
          kx.fillStyle = "#c28c3e"; kx.fillRect(ix - isz * .48, iy - isz * .78, isz * .96, isz * .42); kx.strokeRect(ix - isz * .48, iy - isz * .78, isz * .96, isz * .42);
          kx.strokeStyle = "#d8b062"; kx.lineWidth = 2.6; kx.beginPath(); kx.moveTo(ix, iy - isz * .65); kx.lineTo(ix + isz * .85, iy - isz * 2.2); kx.stroke();
          kx.fillStyle = "#ecd7a8"; kx.beginPath(); kx.ellipse(ix + isz * .65, iy - isz * 1.75, isz * .26, isz * .65, .38, 0, 7); kx.fill(); kx.stroke();

          // Sag marj: mafsalli bakir masa lambasi + buyutec mercek
          var lmpX = bx + bw + (W - bx - bw) * .54, lmpY = H * .22;
          lampPos = { x: lmpX, y: lmpY };
          var lHalo = kx.createRadialGradient(lmpX - 70, lmpY + 70, 12, lmpX - 110, lmpY + 120, bw * .56);
          lHalo.addColorStop(0, "rgba(255,212,126,.24)"); lHalo.addColorStop(1, "rgba(255,170,70,0)");
          kx.fillStyle = lHalo; kx.fillRect(0, 0, W, H);
          kx.strokeStyle = "#5e412a"; kx.lineWidth = 6; kx.beginPath(); kx.moveTo(W + 10, lmpY - 40); kx.lineTo(lmpX + 26, lmpY - 26); kx.lineTo(lmpX, lmpY); kx.stroke();
          kx.fillStyle = "#d29a42"; kx.strokeStyle = "#160d07"; kx.lineWidth = 1.6;
          kx.beginPath(); kx.arc(lmpX + 26, lmpY - 26, 5.5, 0, 7); kx.fill(); kx.stroke();
          kx.fillStyle = "#8a5a32";
          kx.beginPath(); kx.moveTo(lmpX - 28, lmpY + 30); kx.lineTo(lmpX - 12, lmpY); kx.lineTo(lmpX + 12, lmpY); kx.lineTo(lmpX + 28, lmpY + 30); kx.closePath(); kx.fill(); kx.stroke();
          kx.fillStyle = "#fff1b8"; kx.beginPath(); kx.arc(lmpX, lmpY + 32, 8, 0, 7); kx.fill();
          // Pirinc buyutec (sag alt marj) + sol alt kumpas/pergel
          var mgX = lmpX, mgY = H * .68, mgR = Math.min(26, (W - bx - bw) * .28);
          magBox = { x: mgX, y: mgY, r: mgR };
          kx.strokeStyle = "#8f622c"; kx.lineWidth = 6; kx.beginPath(); kx.moveTo(mgX + mgR * .6, mgY + mgR * .6); kx.lineTo(mgX + mgR * 1.6, mgY + mgR * 1.65); kx.stroke();
          kx.fillStyle = "rgba(185,222,235,.18)"; kx.strokeStyle = "#c89642"; kx.lineWidth = 4.5;
          kx.beginPath(); kx.arc(mgX, mgY, mgR, 0, 7); kx.fill(); kx.stroke();
          kx.strokeStyle = "rgba(255,255,255,.32)"; kx.lineWidth = 2; kx.beginPath(); kx.arc(mgX, mgY, mgR * .68, 3.6, 4.7); kx.stroke();
          if (bx > 72) {
            var cpX = bx * .46, cpY = H * .82;
            kx.save(); kx.translate(cpX, cpY); kx.rotate(-.24);
            kx.fillStyle = "rgba(0,0,0,.42)"; kx.beginPath(); kx.ellipse(2, 26, 12, 34, 0, 0, 7); kx.fill();
            kx.strokeStyle = "#c8963e"; kx.lineWidth = 3; kx.lineCap = "round";
            kx.beginPath(); kx.moveTo(0, -12); kx.lineTo(-10, 52); kx.moveTo(0, -12); kx.lineTo(11, 49); kx.stroke();
            kx.fillStyle = "#e0b362"; kx.strokeStyle = "#22160d"; kx.lineWidth = 1.6;
            kx.beginPath(); kx.arc(0, -12, 6.8, 0, 7); kx.fill(); kx.stroke();
            kx.restore();
          }
        }
        // 2) Lost Journal x Machinarium Kalin Deri Cilt, Kabartmali Pirinc Koselikler & Agir Tokali Kayis
        var cov = Math.round(36 * u);
        kx.fillStyle = "rgba(2,1,1,.9)"; stilRR(kx, bx - cov + 12 * u, by - cov + 18 * u, bw + cov * 2, bh + cov * 2, 16 * u); kx.fill();
        if (!por) {
          // Sag kenar agir pirinc tokali deri kilit kayisi + percinleri
          var stY = by + bh * .48, stX = bx + bw + cov;
          kx.fillStyle = "#561a14"; kx.strokeStyle = "#120604"; kx.lineWidth = 2;
          stilRR(kx, stX - 14 * u, stY - 26 * u, 48 * u, 52 * u, 8 * u); kx.fill(); kx.stroke();
          kx.fillStyle = "#d49b44"; kx.fillRect(stX + 6 * u, stY - 16 * u, 18 * u, 32 * u); kx.strokeRect(stX + 6 * u, stY - 16 * u, 18 * u, 32 * u);
          kx.fillStyle = "#22120a"; kx.beginPath(); kx.arc(stX + 15 * u, stY, 3.4 * u, 0, 7); kx.fill();
        }
        // Bordo-maun derin eskitme deri cilt + ortada kabartma sirt baglantisi
        var lg = kx.createLinearGradient(bx - cov, by - cov, bx + bw + cov, by + bh + cov);
        lg.addColorStop(0, "#631e17"); lg.addColorStop(.42, "#42130f"); lg.addColorStop(.78, "#2e0c0a"); lg.addColorStop(1, "#180505");
        kx.fillStyle = lg; stilRR(kx, bx - cov, by - cov, bw + cov * 2, bh + cov * 2, 14 * u); kx.fill();
        kx.strokeStyle = "#0e0403"; kx.lineWidth = Math.max(2, 3.4 * u); kx.stroke();
        // Cilt kenar yanigi ve yipranma izleri + altin varak cift dikis borduru + kenar percinleri
        for (var lc = 0; lc < 36; lc += 1) {
          var lcx = bx - cov + sayfaHash(lc * 17 + 3) * (bw + cov * 2), lcy = by - cov + sayfaHash(lc * 23 + 9) * (bh + cov * 2);
          kx.strokeStyle = lc % 3 ? "rgba(18,6,4,.5)" : "rgba(176,88,48,.24)"; kx.lineWidth = 1.2;
          kx.beginPath(); kx.moveTo(lcx, lcy); kx.lineTo(lcx + (sayfaHash(lc) - .5) * 32 * u, lcy + (sayfaHash(lc + 2) - .5) * 20 * u); kx.stroke();
        }
        kx.strokeStyle = "rgba(226,174,90,.55)"; kx.lineWidth = Math.max(1.4, 2.3 * u); kx.setLineDash([7 * u, 5 * u]);
        stilRR(kx, bx - cov * .68, by - cov * .68, bw + cov * 1.36, bh + cov * 1.36, 10 * u); kx.stroke(); kx.setLineDash([]);
        for (var br = 1; br <= 7; br += 1) {
          var brx = bx + bw * (br / 8);
          [by - cov * .5, by + bh + cov * .5].forEach(function (bry) {
            kx.fillStyle = "#c99642"; kx.strokeStyle = "#1a0a04"; kx.lineWidth = 1.2;
            kx.beginPath(); kx.arc(brx, bry, 3.2 * u, 0, 7); kx.fill(); kx.stroke();
          });
        }
        // Oymali ve percinli Esrarengiz Kasaba x Machinarium pirinc kose zirhlari
        var ks = 64 * u, kt = 23 * u, kn = 10 * u;
        [[bx - cov, by - cov, 1, 1], [bx + bw + cov, by - cov, -1, 1], [bx - cov, by + bh + cov, 1, -1], [bx + bw + cov, by + bh + cov, -1, -1]].forEach(function (cp) {
          var cg = kx.createLinearGradient(cp[0], cp[1], cp[0] + cp[2] * ks, cp[1] + cp[3] * ks);
          cg.addColorStop(0, "#d49b44"); cg.addColorStop(.5, "#9c6626"); cg.addColorStop(1, "#6f4416");
          kx.fillStyle = cg; kx.strokeStyle = "#1e0e06"; kx.lineWidth = 1.7;
          kx.beginPath();
          kx.moveTo(cp[0], cp[1]);
          kx.lineTo(cp[0] + cp[2] * ks, cp[1]);
          kx.lineTo(cp[0] + cp[2] * (ks - kn), cp[1] + cp[3] * kt);
          kx.lineTo(cp[0] + cp[2] * (kt + 3 * u), cp[1] + cp[3] * (kt + 3 * u));
          kx.lineTo(cp[0] + cp[2] * kt, cp[1] + cp[3] * (ks - kn));
          kx.lineTo(cp[0], cp[1] + cp[3] * ks);
          kx.closePath(); kx.fill(); kx.stroke();
          kx.strokeStyle = "rgba(255,228,158,.38)"; kx.lineWidth = 1;
          kx.beginPath(); kx.moveTo(cp[0] + cp[2] * 4 * u, cp[1] + cp[3] * 4 * u); kx.lineTo(cp[0] + cp[2] * (ks - 12 * u), cp[1] + cp[3] * 4 * u);
          kx.moveTo(cp[0] + cp[2] * 4 * u, cp[1] + cp[3] * 4 * u); kx.lineTo(cp[0] + cp[2] * 4 * u, cp[1] + cp[3] * (ks - 12 * u)); kx.stroke();
          [[.18, .18], [.74, .18], [.18, .74]].forEach(function (rv) {
            kx.fillStyle = "#f2d68f"; kx.strokeStyle = "#2b160a"; kx.lineWidth = 1.1;
            kx.beginPath(); kx.arc(cp[0] + cp[2] * ks * rv[0], cp[1] + cp[3] * ks * rv[1], 3.1 * u, 0, 7); kx.fill(); kx.stroke();
          });
        });
        // Dinamik sayfa kalinligi: sol tarafta okunan yapraklar, sag tarafta bekleyen yapraklar!
        for (var ly = Math.max(lLayers, rLayers); ly >= 1; ly -= 1) {
          var oL = ly <= lLayers ? ly * 3.2 * u : 0, oR = ly <= rLayers ? ly * 3.2 * u : 0;
          var oY = ly * 2.1 * u;
          kx.fillStyle = ly % 2 ? "#a28554" : "#c1a774";
          kx.fillRect(bx - oL, by + oY * .65, bw + oL + oR, bh - oY * 1.3);
          kx.strokeStyle = "rgba(42,24,10,.4)"; kx.lineWidth = 1; kx.strokeRect(bx - oL, by + oY * .65, bw + oL + oR, bh - oY * 1.3);
        }
        // Sarkan yıpranmış kumaş ayraç kurdelesi + sol alt masaya iliştirilmiş gizli şifre pusulası
        if (!por) {
          var rxM = bx + bw / 2 + 18 * u, ryM = by + bh;
          kx.fillStyle = "#8a1e18"; kx.strokeStyle = "#240806"; kx.lineWidth = 1.5;
          kx.beginPath(); kx.moveTo(rxM - 9 * u, ryM - 6 * u); kx.lineTo(rxM + 9 * u, ryM - 6 * u); kx.lineTo(rxM + 12 * u, ryM + 40 * u); kx.lineTo(rxM + 1 * u, ryM + 27 * u); kx.lineTo(rxM - 10 * u, ryM + 42 * u); kx.closePath(); kx.fill(); kx.stroke();
          if (bx > 72) {
            var ntX = bx * .46, ntY = H * .44;
            kx.save(); kx.translate(ntX, ntY); kx.rotate(-.12);
            kx.fillStyle = "rgba(0,0,0,.45)"; kx.fillRect(-28, -22, 56, 44);
            kx.fillStyle = "#d9c290"; kx.strokeStyle = "#3a2410"; kx.lineWidth = 1.4;
            kx.fillRect(-30, -24, 56, 44); kx.strokeRect(-30, -24, 56, 44);
            kx.strokeStyle = "rgba(128,36,20,.68)"; kx.lineWidth = 1.2;
            kx.beginPath(); kx.moveTo(0, -14); kx.lineTo(11, 5); kx.lineTo(-11, 5); kx.closePath(); kx.stroke();
            kx.beginPath(); kx.arc(0, -1, 3.5, 0, 7); kx.stroke();
            kx.fillStyle = "#5c361a"; kx.beginPath(); kx.arc(0, -19, 3, 0, 7); kx.fill();
            kx.restore();
          }
        }
        SAYFA_KITAP_MASA = { key: key, cv: cv, box: { bw: bw, bh: bh, bx: bx, by: by, u: u, por: por, midX: bx + bw / 2, cov: cov, gauge: gaugeBox, lamp: lampPos, mag: magBox } };
        return SAYFA_KITAP_MASA;
      }

      function sayfaKitapSpreadAl(wn, W, H, por, B) {
        var basNo = (wn - 1) * 10, gorMask = "";
        for (var gm = 1; gm <= 10; gm += 1) gorMask += (SAYFA.onizle || SAYFA.gor[basNo + gm]) ? "1" : "0";
        var aygAcik = typeof aygitCozulduMu === "function" && aygitCozulduMu(wn);
        var sKey = "sp7|" + wn + "|" + W + "|" + H + "|" + gorMask + "|" + (SAYFA.onizle ? "P1" : "P0") + "|" + (aygAcik ? "1" : "0") + "|" + (store.lang || "tr") + "|" + sayfaLookSig();
        var cached = SAYFA_KITAP_YAPRAK[sKey];
        if (cached && cached.cv && (!cached.pend || (performance.now() - (cached.tPend || 0)) < 35)) return cached;
        SAYFA._kitapPend = false;
        var cv = document.createElement("canvas"); cv.width = W; cv.height = H;
        var kx = cv.getContext("2d");
        var WD = typeof sayfaDunyaBul === "function" ? sayfaDunyaBul(basNo + 1) : SAYFA_DUNYA;
        var bw = B.bw, bh = B.bh, bx = B.bx, by = B.by, u = B.u, midX = B.midX, cov = B.cov;
        var tabs = [], sealRect = [bx + 54 * u, by + 576 * u, 146 * u, 194 * u];

        // 1) 3B cilt orta cukuru egimli, derin eskitilmis yipranmis parsomen yapragi (4 kose katlanabilir)
        var maxR = Math.hypot(bw / 2, bh / 2) * 1.05;
        var pg = kx.createRadialGradient(midX, by + bh / 2, Math.min(bw, bh) * .16, midX, by + bh / 2, maxR);
        pg.addColorStop(0, "#efe0b4"); pg.addColorStop(.62, "#d8bc80"); pg.addColorStop(.9, "#b1894c"); pg.addColorStop(1, "#8d6433");
        kx.fillStyle = pg;
        var cfTop = 28 * u, cfBot = 36 * u;
        kx.beginPath();
        kx.moveTo(bx + (wn > 1 ? cfTop : 0), by);
        for (var te = 1; te < 24; te += 1) {
          var tf = te / 24, dipT = !por ? Math.exp(-Math.pow((tf - .5) * 6.5, 2)) * 8.5 * u : 0;
          if ((wn > 1 && bw * tf < cfTop + 6 * u) || (wn < 20 && bw * (1 - tf) < cfTop + 6 * u)) continue;
          kx.lineTo(bx + bw * tf, by + dipT + (sayfaHash(wn * 7 + te) - .5) * 4.4 * u);
        }
        kx.lineTo(bx + bw - (wn < 20 ? cfTop : 0), by);
        if (wn < 20) kx.lineTo(bx + bw, by + cfTop);
        for (var re = 1; re < 16; re += 1) {
          var ryE = by + bh * re / 16;
          if (wn < 20 && (ryE < by + cfTop + 8 * u || ryE > by + bh - cfBot - 8 * u)) continue;
          kx.lineTo(bx + bw - sayfaHash(wn * 11 + re) * 4.2 * u, ryE);
        }
        if (wn < 20) kx.lineTo(bx + bw, by + bh - cfBot);
        kx.lineTo(bx + bw - (wn < 20 ? cfBot : 0), by + bh);
        for (var be = 23; be >= 1; be -= 1) {
          var bf = be / 24, dipB = !por ? Math.exp(-Math.pow((bf - .5) * 6.5, 2)) * 7.5 * u : 0;
          if ((wn > 1 && bw * bf < cfBot + 6 * u) || (wn < 20 && bw * (1 - bf) < cfBot + 6 * u)) continue;
          kx.lineTo(bx + bw * bf, by + bh + dipB - (sayfaHash(wn * 19 + be) * 4.4 * u));
        }
        kx.lineTo(bx + (wn > 1 ? cfBot : 0), by + bh);
        if (wn > 1) kx.lineTo(bx, by + bh - cfBot);
        for (var le = 15; le >= 1; le -= 1) {
          var lyE = by + bh * le / 16;
          if (wn > 1 && (lyE < by + cfTop + 8 * u || lyE > by + bh - cfBot - 8 * u)) continue;
          kx.lineTo(bx + sayfaHash(wn * 29 + le) * 4.2 * u, lyE);
        }
        if (wn > 1) kx.lineTo(bx, by + cfTop);
        kx.closePath();
        kx.fill();
        kx.strokeStyle = "rgba(48,28,10,.64)"; kx.lineWidth = Math.max(1.2, 1.9 * u); kx.stroke();

        kx.save(); kx.clip();
        if (WD && WD.pal && WD.pal[4]) {
          kx.fillStyle = "rgba(" + WD.pal[4] + ",.055)";
          kx.fillRect(bx, by, bw, bh);
        }
        // Kagit uzerinde orantili yasli yanik kenar vinyeti + katlama kirisigi + cay/pas lekesi benekleri
        var edgeV = kx.createRadialGradient(midX, by + bh / 2, maxR * .38, midX, by + bh / 2, maxR);
        edgeV.addColorStop(0, "rgba(0,0,0,0)"); edgeV.addColorStop(.7, "rgba(88,50,18,.12)"); edgeV.addColorStop(1, "rgba(38,20,6,.34)");
        kx.fillStyle = edgeV; kx.fillRect(bx, by, bw, bh);
        // Antika harita yatay ve dikey katlama kirisiklari + arsiv milimetre cizgileri
        var fyCr = by + bh * .51;
        var crG = kx.createLinearGradient(0, fyCr - 12 * u, 0, fyCr + 12 * u);
        crG.addColorStop(0, "rgba(44,24,8,0)"); crG.addColorStop(.48, "rgba(44,24,8,.16)"); crG.addColorStop(.52, "rgba(255,244,210,.22)"); crG.addColorStop(1, "rgba(44,24,8,0)");
        kx.fillStyle = crG; kx.fillRect(bx, fyCr - 12 * u, bw, 24 * u);
        for (var mtick = 1; mtick < 26; mtick += 1) {
          var txM = bx + bw * (mtick / 26);
          kx.strokeStyle = "rgba(74,46,20,.19)"; kx.lineWidth = 1;
          kx.beginPath(); kx.moveTo(txM, by); kx.lineTo(txM, by + (mtick % 5 === 0 ? 11 : 6) * u); kx.stroke();
        }
        // Kenarlarda el cizimi pergel/cark teknik eskiz cizgileri (Machinarium defter havasi)
        kx.strokeStyle = "rgba(68,42,20,.16)"; kx.lineWidth = Math.max(1, 1.5 * u);
        kx.beginPath(); kx.arc(bx + bw * .08, by + bh * .14, 48 * u, .2, 2.5); kx.stroke();
        kx.beginPath(); kx.arc(bx + bw * .93, by + bh * .86, 54 * u, 3.1, 5.4); kx.stroke();
        for (var sp = 0; sp < 640; sp += 1) {
          kx.fillStyle = sp % 7 === 0 ? "rgba(96,52,16,.16)" : sp % 3 === 0 ? "rgba(68,40,14,.11)" : "rgba(255,244,212,.09)";
          kx.beginPath(); kx.arc(bx + sayfaHash(sp * 7 + wn * 3) * bw, by + sayfaHash(sp * 11 + wn * 5) * bh, (sp % 14 === 0 ? 16 : 1.1 + (sp % 4) * 1.3) * u, 0, 7); kx.fill();
        }
        // Baskili kirmizi mum muhru + gizemli 6 kolu altin yildiz amblemi
        if (!por) {
          var mxW = bx + bw - 54 * u, myW = by + 58 * u, mrW = 19 * u;
          kx.fillStyle = "rgba(42,14,8,.34)"; kx.beginPath(); kx.arc(mxW + 2, myW + 3, mrW, 0, 7); kx.fill();
          kx.fillStyle = "#8a1e16"; kx.strokeStyle = "#3a0e08"; kx.lineWidth = 1.6;
          kx.beginPath();
          for (var wj = 0; wj < 14; wj += 1) {
            var wa2 = wj * Math.PI * 2 / 14, wr2 = mrW * (wj % 2 ? .9 : 1.05);
            if (wj) kx.lineTo(mxW + Math.cos(wa2) * wr2, myW + Math.sin(wa2) * wr2); else kx.moveTo(mxW + Math.cos(wa2) * wr2, myW + Math.sin(wa2) * wr2);
          }
          kx.closePath(); kx.fill(); kx.stroke();
          kx.strokeStyle = "rgba(244,203,116,.68)"; kx.lineWidth = 1.2; kx.beginPath(); kx.arc(mxW, myW, mrW * .66, 0, 7); kx.stroke();
          kx.save(); kx.translate(mxW, myW); kx.strokeStyle = "#f4cb74"; kx.lineWidth = Math.max(1, 1.35 * u);
          kx.beginPath();
          for (var sr = 0; sr < 6; sr += 1) { var sa = sr * Math.PI / 3; kx.moveTo(0, 0); kx.lineTo(Math.cos(sa) * mrW * .44, Math.sin(sa) * mrW * .44); }
          kx.stroke(); kx.restore();
        }
        // Çift kahve / mürekkep halka lekesi + ince çapraz kenar taramaları
        var stains = [[por ? .82 : .1, por ? .16 : .83, 36], [por ? .18 : .91, por ? .88 : .18, 28]];
        stains.forEach(function (st4, idx) {
          var cx4 = bx + bw * st4[0], cy4 = by + bh * st4[1], sr4 = st4[2] * u;
          kx.strokeStyle = idx === 0 ? "rgba(108,58,20,.19)" : "rgba(44,32,62,.14)";
          kx.lineWidth = Math.max(2, 4.2 * u); kx.beginPath(); kx.arc(cx4, cy4, sr4, .2, 5.7); kx.stroke();
          kx.lineWidth = Math.max(1, 1.8 * u); kx.beginPath(); kx.arc(cx4 + 3 * u, cy4 + 2 * u, sr4 * 1.08, 1.0, 4.6); kx.stroke();
        });
        sayfaTaramaCiz(kx, bx + 10 * u, by + 10 * u, 95 * u, 42 * u, 7 * u, "rgba(56,36,16,.2)", .7);
        sayfaTaramaCiz(kx, bx + bw - 105 * u, by + bh - 52 * u, 95 * u, 42 * u, 7 * u, "rgba(56,36,16,.2)", .7);

        // Orta cilt kat yeri + el dikişleri + koyu pas gölgesi
        if (!por) {
          var sg = kx.createLinearGradient(midX - 68 * u, 0, midX + 68 * u, 0);
          sg.addColorStop(0, "rgba(62,42,22,0)"); sg.addColorStop(.5, "rgba(32,18,8,.46)"); sg.addColorStop(1, "rgba(62,42,22,0)");
          kx.fillStyle = sg; kx.fillRect(midX - 68 * u, by, 136 * u, bh);
          kx.strokeStyle = "rgba(48,30,14,.62)"; kx.lineWidth = Math.max(1.5, 2.4 * u);
          kx.beginPath(); kx.moveTo(midX, by); kx.lineTo(midX, by + bh); kx.stroke();
          for (var st = 0; st < 4; st += 1) {
            var sy3 = by + bh * (.15 + st * .19);
            kx.strokeStyle = "#4d321c"; kx.lineWidth = Math.max(1.8, 2.6 * u); kx.lineCap = "round";
            kx.beginPath(); kx.moveTo(midX - 11 * u, sy3 - 4 * u); kx.lineTo(midX + 11 * u, sy3 + 4 * u);
            kx.moveTo(midX + 11 * u, sy3 - 4 * u); kx.lineTo(midX - 11 * u, sy3 + 4 * u); kx.stroke();
            kx.fillStyle = "#22140a"; kx.beginPath(); kx.arc(midX - 11 * u, sy3 - 4 * u, 1.8 * u, 0, 7); kx.arc(midX + 11 * u, sy3 + 4 * u, 1.8 * u, 0, 7); kx.fill();
          }
          // Sag alt sayfa kivrimi ve antik yipranma izi
          kx.strokeStyle = "rgba(92,58,24,.26)"; kx.lineWidth = Math.max(1, 1.4 * u);
          kx.beginPath(); kx.moveTo(bx + bw - 28 * u, by + bh); kx.lineTo(bx + bw, by + bh - 24 * u); kx.stroke();
        }

        // Kıvrılmış 4 dış köşe (üst ve alt köşelerin tümü tutulup çevrilebilir!)
        var drawCorner = function (cx, cy, dx, dy, sz, dirSym) {
          kx.fillStyle = "rgba(38,22,10,.3)"; kx.beginPath(); kx.moveTo(cx + dx * (sz + 4 * u), cy); kx.lineTo(cx, cy + dy * (sz + 4 * u)); kx.lineTo(cx, cy); kx.closePath(); kx.fill();
          var fg = kx.createLinearGradient(cx, cy, cx + dx * sz, cy + dy * sz);
          fg.addColorStop(0, "#d7be88"); fg.addColorStop(1, "#f2e2b8");
          kx.fillStyle = fg; kx.strokeStyle = "#5c3e1e"; kx.lineWidth = Math.max(1.1, 1.4 * u);
          kx.beginPath(); kx.moveTo(cx + dx * sz, cy); kx.lineTo(cx + dx * (sz - 6 * u), cy + dy * (sz - 6 * u)); kx.lineTo(cx, cy + dy * sz); kx.closePath(); kx.fill(); kx.stroke();
          kx.fillStyle = "#7a441e"; kx.font = "700 " + Math.round(sz * .38) + "px " + SAYFA_BOOK_SERIF;
          kx.fillText(dirSym, cx + dx * sz * .36, cy + dy * sz * .3);
        };
        if (wn < 20) {
          drawCorner(bx + bw, by, -1, 1, 28 * u, "▸");
          drawCorner(bx + bw, by + bh, -1, -1, 36 * u, "▸");
        }
        if (wn > 1) {
          drawCorner(bx, by, 1, 1, 28 * u, "◂");
          drawCorner(bx, by + bh, 1, -1, 36 * u, "◂");
        }

        // Çift çizgili Journal sayfa iç çerçevesi + gümüş ataç
        kx.strokeStyle = "rgba(86,58,32,.36)"; kx.lineWidth = Math.max(1.2, 2 * u);
        kx.strokeRect(bx + 22 * u, by + 20 * u, bw - 44 * u, bh - 40 * u);
        kx.strokeStyle = "rgba(116,74,34,.2)"; kx.lineWidth = Math.max(.8, 1.1 * u);
        kx.strokeRect(bx + 27 * u, by + 25 * u, bw - 54 * u, bh - 50 * u);
        var clX = bx + bw * (por ? .18 : .56), clY = by + 10 * u;
        kx.strokeStyle = "#78808c"; kx.lineWidth = Math.max(1.5, 2.4 * u);
        kx.beginPath(); kx.moveTo(clX - 7 * u, clY); kx.lineTo(clX - 7 * u, clY + 26 * u); kx.arc(clX, clY + 26 * u, 7 * u, Math.PI, 0, true); kx.lineTo(clX + 7 * u, clY + 6 * u); kx.arc(clX + 2 * u, clY + 6 * u, 5 * u, 0, Math.PI, true); kx.lineTo(clX - 3 * u, clY + 22 * u); kx.stroke();

        kx.textAlign = "center"; kx.textBaseline = "middle";
        if (!por) {
          // Sol marjda Oktagonal Kabartmali Lost Journal madalyonu + Kurgulu Parsomen Rulosu Baslik
          var mrX = bx + 58 * u, mrY = by + 56 * u;
          kx.fillStyle = "#5c1a14"; kx.strokeStyle = "#d19b42"; kx.lineWidth = Math.max(1.6, 2.4 * u);
          kx.beginPath();
          for (var oc = 0; oc < 8; oc += 1) {
            var oa = oc * Math.PI / 4 + Math.PI / 8, orad = 23 * u;
            if (oc) kx.lineTo(mrX + Math.cos(oa) * orad, mrY + Math.sin(oa) * orad); else kx.moveTo(mrX + Math.cos(oa) * orad, mrY + Math.sin(oa) * orad);
          }
          kx.closePath(); kx.fill(); kx.stroke();
          kx.strokeStyle = "rgba(255,222,158,.52)"; kx.lineWidth = Math.max(.9, 1.2 * u);
          kx.beginPath(); kx.arc(mrX, mrY, 16.5 * u, 0, 7); kx.stroke();
          kx.fillStyle = "#faecc8"; kx.font = "700 " + 16 * u + "px " + SAYFA_BOOK_SERIF;
          kx.fillText(sayfaRoman(wn), mrX, mrY + 1 * u);
          // Sol baslik kurgulu arsiv seridi
          kx.save();
          kx.fillStyle = "rgba(92,50,18,.14)"; kx.strokeStyle = "rgba(74,40,16,.55)"; kx.lineWidth = 1.4;
          kx.beginPath(); kx.moveTo(bx + 150 * u, by + 27 * u); kx.lineTo(bx + bw * .46, by + 27 * u); kx.lineTo(bx + bw * .445, by + 46 * u); kx.lineTo(bx + bw * .46, by + 65 * u); kx.lineTo(bx + 150 * u, by + 65 * u); kx.lineTo(bx + 164 * u, by + 46 * u); kx.closePath();
          kx.fill(); kx.stroke();
          kx.fillStyle = "#24150c"; kx.font = "700 " + 32 * u + "px " + SAYFA_BOOK_SERIF;
          kx.fillText("✦ " + sayfaUst(sCev("Yıldız Atlası")) + " ✦", bx + bw * .275, by + 46 * u);
          kx.restore();
          kx.fillStyle = "rgba(92,52,22,.85)"; kx.font = "italic 600 " + 12 * u + "px " + SAYFA_BOOK_SERIF;
          kx.fillText(sCev("Mürekkep Arşivi · Saha Defteri"), bx + bw * .275, by + 77 * u);
          // Sag baslik pirinc/kirmizi kitap kartusu
          kx.save();
          kx.fillStyle = "rgba(108,35,18,.1)"; kx.strokeStyle = "rgba(108,35,18,.48)"; kx.lineWidth = 1.3;
          stilRR(kx, bx + bw * .535, by + 35 * u, bw * .31, 42 * u, 6 * u); kx.fill(); kx.stroke();
          kx.restore();
          kx.fillStyle = "#6c2312"; kx.font = "700 " + 26 * u + "px " + SAYFA_BOOK_SERIF;
          kx.fillText(sayfaUst(sCev(WD.ad)), bx + bw * .69, by + 56 * u, bw * .29);
          kx.strokeStyle = "rgba(112,60,26,.52)"; kx.lineWidth = Math.max(1.4, 2 * u);
          kx.beginPath(); kx.moveTo(bx + 80 * u, by + 91 * u); kx.lineTo(midX - 50 * u, by + 91 * u); kx.moveTo(midX + 50 * u, by + 91 * u); kx.lineTo(bx + bw - 80 * u, by + 91 * u); kx.stroke();
          // Dikey sol marj olcek cetveli + gizli şifre damgasi (Esrarengiz Kasaba dolulugu)
          kx.strokeStyle = "rgba(74,40,16,.28)"; kx.lineWidth = 1;
          kx.beginPath(); kx.moveTo(bx + 42 * u, by + 132 * u); kx.lineTo(bx + 42 * u, by + 536 * u); kx.stroke();
          for (var scT = 0; scT <= 14; scT += 1) {
            var syT = by + 132 * u + scT * 28.8 * u;
            kx.beginPath(); kx.moveTo(bx + 42 * u, syT); kx.lineTo(bx + (scT % 2 ? 48 : 54) * u, syT); kx.stroke();
          }
          kx.fillStyle = "rgba(122,36,20,.65)"; kx.font = "italic 600 " + 10.5 * u + "px " + SAYFA_BOOK_HAND;
          kx.fillText("⊞ · ☽ · ★", bx + 56 * u, by + 554 * u);
          kx.fillStyle = "rgba(122,36,20,.78)";
          kx.fillText("⚑ " + sCev("DİKKAT!"), bx + bw * .42, by + 114 * u);
          kx.fillText("🗝 " + sCev("ŞİFRE"), bx + bw * .58, by + 114 * u);
          kx.fillStyle = "rgba(74,40,16,.8)"; kx.font = "700 " + 11 * u + "px " + SAYFA_BOOK_MONO;
          kx.fillText(sCev("S. 1–5"), bx + 54 * u, by + bh - 26 * u);
          kx.fillText(sCev("S. 6–10"), bx + bw - 64 * u, by + bh - 26 * u);
          kx.fillStyle = "rgba(122,36,20,.68)"; kx.font = "italic 600 " + 11 * u + "px " + SAYFA_BOOK_HAND;
          kx.fillText("★ · Ω · " + sayfaRoman(wn), bx + 132 * u, by + bh - 26 * u);
          kx.fillText("Φ · " + (wn * 17 % 99 + 10), bx + bw - 148 * u, by + bh - 26 * u);
          kx.save(); kx.translate(bx + bw - 160 * u, by + 57 * u); kx.rotate(.04);
          kx.fillStyle = "rgba(38,22,10,.26)"; kx.fillRect(-66 * u + 2, -18 * u + 3, 132 * u, 36 * u);
          kx.fillStyle = "#efe0ae"; kx.strokeStyle = "rgba(110,74,34,.62)"; kx.lineWidth = 1.4;
          kx.fillRect(-66 * u, -18 * u, 132 * u, 36 * u); kx.strokeRect(-66 * u, -18 * u, 132 * u, 36 * u);
          kx.fillStyle = "#a8762c"; kx.beginPath(); kx.arc(-55 * u, 0, 3 * u, 0, 7); kx.fill(); kx.stroke();
          sayfaBantCiz(kx, 0, -18 * u, 36 * u, 10 * u, -.12);
          kx.fillStyle = "#6c2312"; kx.font = "700 " + 11.5 * u + "px " + SAYFA_BOOK_MONO;
          kx.fillText(sCev("ARŞİV · 10 KOR"), 4 * u, 1.5 * u, 106 * u);
          kx.restore();

          // Sol alt ve sağ iç boş nişlerde Esrarengiz Kasaba x Machinarium Şematik Diyagramları
          // A) Sol alt niş (58..198, 578..772): döngüsel Şifre Çarkı / Dişli Düzeneği / Kristal Kırılım Şeması
          var dCx = bx + 128 * u, dCy = by + 654 * u, dR = 54 * u, dVar = wn % 3;
          kx.save();
          kx.fillStyle = "rgba(122,82,36,.08)"; kx.strokeStyle = "rgba(74,44,18,.48)"; kx.lineWidth = Math.max(1.1, 1.5 * u);
          stilRR(kx, bx + 54 * u, by + 576 * u, 146 * u, 194 * u, 6 * u); kx.fill(); kx.stroke();
          kx.setLineDash([4 * u, 3 * u]);
          kx.strokeRect(bx + 59 * u, by + 581 * u, 136 * u, 184 * u);
          kx.setLineDash([]);
          kx.strokeStyle = "rgba(56,30,12,.72)";
          if (dVar === 0) {
            kx.beginPath(); kx.arc(dCx, dCy, dR, 0, 7); kx.stroke();
            kx.beginPath(); kx.arc(dCx, dCy, dR * .68, 0, 7); kx.stroke();
            for (var wt = 0; wt < 12; wt += 1) {
              var wa = wt * Math.PI * 2 / 12;
              kx.beginPath(); kx.moveTo(dCx + Math.cos(wa) * dR * .68, dCy + Math.sin(wa) * dR * .68);
              kx.lineTo(dCx + Math.cos(wa) * dR, dCy + Math.sin(wa) * dR); kx.stroke();
            }
            kx.strokeStyle = "rgba(138,32,20,.78)";
            kx.beginPath(); kx.moveTo(dCx, dCy - dR * .58); kx.lineTo(dCx + dR * .48, dCy + dR * .38); kx.lineTo(dCx - dR * .48, dCy + dR * .38); kx.closePath(); kx.stroke();
            kx.beginPath(); kx.arc(dCx, dCy + dR * .06, dR * .16, 0, 7); kx.stroke();
          } else if (dVar === 1) {
            sayfaDisliCiz(kx, dCx - 16 * u, dCy - 12 * u, 28 * u, 9, "rgba(148,104,48,.32)", "rgba(56,30,12,.75)");
            sayfaDisliCiz(kx, dCx + 22 * u, dCy + 20 * u, 22 * u, 8, "rgba(148,104,48,.32)", "rgba(56,30,12,.75)");
            kx.strokeStyle = "rgba(138,32,20,.75)"; kx.beginPath(); kx.arc(dCx - 16 * u, dCy - 12 * u, 36 * u, -.5, 1.2); kx.stroke();
          } else {
            kx.fillStyle = "rgba(255,212,110,.26)";
            kx.beginPath(); kx.moveTo(dCx, dCy - 42 * u); kx.lineTo(dCx + 28 * u, dCy); kx.lineTo(dCx, dCy + 42 * u); kx.lineTo(dCx - 28 * u, dCy); kx.closePath(); kx.fill(); kx.stroke();
            kx.strokeStyle = "rgba(138,32,20,.75)"; kx.setLineDash([4 * u, 3 * u]);
            kx.beginPath(); kx.moveTo(dCx - 54 * u, dCy - 12 * u); kx.lineTo(dCx + 54 * u, dCy + 22 * u); kx.stroke();
            kx.setLineDash([]);
          }
          for (var mp = 0; mp < 4; mp += 1) {
            var mpx = bx + 78 * u + mp * 32 * u, mpy = by + 728 * u;
            kx.fillStyle = mp % 2 ? "#4a2c16" : "#d8be84"; kx.strokeStyle = "#3a2210"; kx.lineWidth = 1.2;
            kx.beginPath(); kx.arc(mpx, mpy, 6.5 * u, 0, 7); kx.fill(); kx.stroke();
          }
          kx.fillStyle = "#7a2414"; kx.font = "italic 600 " + 11.5 * u + "px " + SAYFA_BOOK_HAND;
          kx.fillText(sCev("GÖZLEM NOTU"), dCx, by + 754 * u, 134 * u);
          kx.fillStyle = aygAcik ? "#235c32" : "#6c2312"; kx.strokeStyle = "rgba(44,24,10,.55)"; kx.lineWidth = Math.max(.8, 1.1 * u);
          stilRR(kx, bx + 74 * u, by + 731 * u, 106 * u, 16 * u, 4 * u); kx.fill(); kx.stroke();
          kx.fillStyle = aygAcik ? "#d4ffd9" : "#f7e2a8"; kx.font = "800 " + 9.5 * u + "px " + SAYFA_BOOK_MONO;
          kx.fillText(sCev(aygAcik ? "MÜHÜR AÇIK" : "MÜHÜRÜ AÇ"), dCx, by + 739.5 * u, 100 * u);
          kx.restore();

          // B) Sağ iç niş (834..978, 576..770): Kül Anomalisi veya Mürekkep Saha Eskizi
          var sCx = bx + 906 * u, sCy = by + 654 * u;
          kx.save();
          kx.fillStyle = "rgba(122,82,36,.08)"; kx.strokeStyle = "rgba(74,44,18,.48)"; kx.lineWidth = Math.max(1.1, 1.5 * u);
          stilRR(kx, bx + 834 * u, by + 576 * u, 146 * u, 194 * u, 6 * u); kx.fill(); kx.stroke();
          sayfaTaramaCiz(kx, bx + 840 * u, by + 582 * u, 134 * u, 60 * u, 6.5 * u, "rgba(64,38,16,.14)", .8);
          if (wn % 2 === 1) {
            sayfaEskizKahraman(kx, "kul", sCx, sCy + 34 * u, 82 * u, u, -1, wn * 7, "");
            kx.save(); kx.translate(sCx - 22 * u, sCy - 24 * u); sayfaSimgeIc(kx, "yildiz", 18 * u, 0, false); kx.restore();
            kx.strokeStyle = "rgba(138,32,20,.78)"; kx.lineWidth = 1.3; kx.setLineDash([3.5 * u, 3 * u]);
            kx.beginPath(); kx.moveTo(sCx - 20 * u, sCy - 18 * u); kx.lineTo(sCx - 52 * u, sCy - 42 * u); kx.stroke();
            kx.setLineDash([]);
            kx.fillStyle = "#7a2414"; kx.font = "italic 600 " + 11.5 * u + "px " + SAYFA_BOOK_HAND;
            kx.fillText(sCev("KÜL İZİ"), sCx, by + 754 * u, 134 * u);
          } else {
            sayfaMurekkepCiz(kx, sCx, sCy + 4 * u, 34 * u, 0, { ifade: "merak", bak: -.3, agiz: 0, sx: 1, sy: 1 });
            kx.strokeStyle = "rgba(56,30,12,.68)"; kx.lineWidth = 1.2; kx.setLineDash([4 * u, 3 * u]);
            kx.beginPath(); kx.arc(sCx, sCy, 48 * u, .4, 2.7); kx.stroke(); kx.setLineDash([]);
            kx.fillStyle = "#7a2414"; kx.font = "italic 600 " + 11.5 * u + "px " + SAYFA_BOOK_HAND;
            kx.fillText(sCev("ARŞİV İZİ"), sCx, by + 754 * u, 134 * u);
          }
          kx.restore();
        } else {
          kx.fillStyle = "#24150c"; kx.font = "700 " + 54 * u + "px " + SAYFA_BOOK_SERIF;
          kx.fillText(sayfaUst(sCev("Yıldız Atlası")), bx + bw / 2, by + 80 * u);
          kx.fillStyle = "rgba(92,52,22,.82)"; kx.font = "italic 600 " + 21 * u + "px " + SAYFA_BOOK_SERIF;
          kx.fillText(sCev("Mürekkep Arşivi · Saha Defteri"), bx + bw / 2, by + 122 * u);
          kx.fillStyle = "#6c2312"; kx.font = "700 " + 36 * u + "px " + SAYFA_BOOK_SERIF;
          kx.fillText(sayfaUst(sCev(WD.ad)), bx + bw / 2, by + 170 * u);
          kx.strokeStyle = "rgba(112,60,26,.48)"; kx.lineWidth = Math.max(1.4, 2 * u);
          kx.beginPath(); kx.moveTo(bx + bw * .2, by + 206 * u); kx.lineTo(bx + bw * .8, by + 206 * u); kx.stroke();
        }

        var rectL = [
          [74, 128, 326, 192], [436, 136, 306, 184],
          [76, 356, 316, 186], [430, 360, 314, 186],
          [212, 578, 380, 194],
          [852, 134, 314, 186], [1204, 128, 322, 192],
          [856, 358, 316, 186], [1202, 356, 324, 186],
          [990, 578, 398, 194]
        ];
        var hit = [], boxes = [];
        for (var i = 0; i < 10; i += 1) {
          var no = basNo + i + 1, var_ = sayfaAl(no), gor = Boolean(SAYFA.onizle || SAYFA.gor[no]), X, Y, w, h;
          if (!por) {
            var rc = rectL[i]; X = bx + rc[0] * u; Y = by + rc[1] * u; w = rc[2] * u; h = rc[3] * u;
          } else {
            var gw = bw * .84, cw = gw / 2, ch = cw * .56, gx = bx + (bw - gw) / 2, gy = by + 240 * u;
            X = gx + (i % 2) * cw + cw * .06; Y = gy + Math.floor(i / 2) * (ch + 18 * u); w = cw * .88; h = ch;
          }
          boxes.push([X, Y, w, h]);
          sayfaEskizCiz(kx, var_, no, wn, i, X, Y, w, h, u, gor);
          hit.push([X, Y, w, h, no]);
        }
        for (var ai = 0; ai < 9; ai += 1) {
          var bA = boxes[ai], bB = boxes[ai + 1];
          if (!por && ai === 4) sayfaKitapOkCiz(kx, bA[0] + bA[2] + 3 * u, bA[1] + bA[3] * .45, bB[0] - 4 * u, bB[1] + bB[3] * .5, u, [midX - 10 * u, bA[1] + bA[3] * .45], [midX - 18 * u, bB[1] + bB[3] * .5]);
          else if (bA[0] > bB[0] + 60 * u) { var ry1 = bA[1] + bA[3] + 3 * u, ry2 = bB[1] - 3 * u; sayfaKitapOkCiz(kx, bA[0] + bA[2] * .18, ry1, bB[0] + bB[2] * .82, ry2, u, [bA[0] + bA[2] * .18, (ry1 + ry2) / 2], [bB[0] + bB[2] * .82, (ry1 + ry2) / 2]); }
          else if (Math.abs(bB[1] - bA[1]) > 80 * u) { var dx1 = bA[0] + bA[2] * .5, dy1 = bA[1] + bA[3] + 3 * u, dy2 = bB[1] - 3 * u; sayfaKitapOkCiz(kx, dx1, dy1, bB[0] + bB[2] * .84, dy2, u, [dx1 + 22 * u, (dy1 + dy2) / 2], null); }
          else { var hx1 = bA[0] + bA[2] + 3 * u, hy1 = bA[1] + bA[3] * .5, hx2 = bB[0] - 4 * u, hy2 = bB[1] + bB[3] * .5; sayfaKitapOkCiz(kx, hx1, hy1, hx2, hy2, u, [(hx1 + hx2) / 2, (hy1 + hy2) / 2 - 14 * u], null); }
        }
        var ay = por ? (by + 240 * u + 5 * (bw * .42 * .56 + 18 * u) + 34 * u) : (by + 826 * u);
        if (!por) {
          kx.fillStyle = "rgba(74,42,16,.12)"; kx.strokeStyle = "rgba(92,56,24,.45)"; kx.lineWidth = Math.max(1.2, 1.8 * u);
          stilRR(kx, bx + bw * .17, ay + 12 * u, bw * .66, 64 * u, 12 * u); kx.fill(); kx.stroke();
        }
        kx.strokeStyle = "rgba(116,74,34,.28)"; kx.setLineDash([6 * u, 6 * u]); kx.lineWidth = Math.max(1.2, 1.8 * u);
        kx.beginPath(); kx.moveTo(bx + 70 * u, ay - 20 * u); kx.lineTo(bx + bw - 70 * u, ay - 20 * u); kx.stroke(); kx.setLineDash([]);
        kx.fillStyle = "#ead49e"; kx.fillRect(bx + bw / 2 - (por ? 120 : 94) * u, ay - (por ? 20 : 12) * u, (por ? 240 : 188) * u, (por ? 38 : 24) * u);
        kx.fillStyle = "#6c2312"; kx.font = "700 " + (por ? 36 : 21) * u + "px " + SAYFA_BOOK_SERIF; kx.fillText("✦ " + sayfaUst(sCev("Anı Albümü")) + " ✦", bx + bw / 2, ay);
        for (var j = 0; j < 10; j += 1) {
          var no2 = basNo + j + 1, ax = bx + bw / 2 + (j - 4.5) * (por ? 128 : 96) * u, cy2 = ay + (por ? 78 : 44) * u, rr = (por ? 42 : 25) * u, b2 = sayfaAl(no2), acikJ = Boolean(SAYFA.onizle || SAYFA.gor[no2]);
          kx.fillStyle = acikJ ? "#3a271a" : "rgba(130,98,64,.22)"; kx.beginPath(); kx.arc(ax, cy2, rr, 0, 7); kx.fill();
          kx.strokeStyle = acikJ ? "#d19b3e" : "rgba(92,66,40,.42)"; kx.lineWidth = Math.max(1.5, 2.3 * u); kx.stroke();
          if (acikJ && b2) { kx.save(); kx.translate(ax, cy2); sayfaSimgeIc(kx, b2.ani.ikon, rr * 1.15, 0, true); kx.restore(); }
        }
        // Dikey telefonda alt parsomen alani: Saha Defteri Arşiv Özeti (0 ölü boşluk!)
        if (por) {
          var gorCnt = 0; for (var gi2 = 1; gi2 <= 10; gi2 += 1) if (SAYFA.gor[basNo + gi2]) gorCnt += 1;
          var cardY = ay + 148 * u, cardH = Math.max(120 * u, by + bh - cardY - 62 * u), cardW = bw * .84, cardX = bx + (bw - cardW) / 2;
          sealRect = cardH > 90 * u ? [cardX, cardY, cardW, cardH] : null;
          if (cardH > 90 * u) {
            kx.fillStyle = "rgba(82,50,20,.14)"; kx.strokeStyle = "rgba(92,58,26,.45)"; kx.lineWidth = Math.max(1.4, 2 * u);
            stilRR(kx, cardX, cardY, cardW, cardH, 10 * u); kx.fill(); kx.stroke();
            var medX = cardX + 86 * u, colMid = cardX + 150 * u + (cardW - 170 * u) / 2, colW = Math.max(120 * u, cardW - 180 * u);
            kx.fillStyle = "#5c1a14"; kx.strokeStyle = "#d19b3e";
            kx.beginPath(); kx.arc(medX, cardY + cardH * .5, 42 * u, 0, 7); kx.fill(); kx.stroke();
            kx.fillStyle = "#f2dfb0"; kx.font = "700 " + 32 * u + "px " + SAYFA_BOOK_SERIF;
            kx.textAlign = "center"; kx.textBaseline = "middle";
            kx.fillText(sayfaRoman(wn), medX, cardY + cardH * .5 + 2 * u);
            kx.fillStyle = "#5c2012"; kx.font = "700 " + 30 * u + "px " + SAYFA_BOOK_SERIF;
            kx.fillText(sCev("ARŞİV · 10 KOR") + "  ·  " + sCev(WD.ad), colMid, cardY + cardH * .27, colW);
            kx.fillStyle = "#2b190d"; kx.font = "700 " + 32 * u + "px " + SAYFA_BOOK_SERIF;
            kx.fillText(sCev("KAZILAN ANILAR") + ": " + gorCnt + " / 10", colMid, cardY + cardH * .52, colW);
            for (var kp = 0; kp < 10; kp += 1) {
              var kpx = colMid + (kp - 4.5) * 62 * u, kpy = cardY + cardH * .77, okKp = SAYFA.gor[basNo + kp + 1];
              kx.fillStyle = okKp ? "#5c1a14" : "rgba(92,66,40,.22)";
              kx.strokeStyle = okKp ? "#d19b3e" : "#482c18"; kx.lineWidth = Math.max(1.3, 2 * u);
              kx.beginPath(); kx.arc(kpx, kpy, 16 * u, 0, 7); kx.fill(); kx.stroke();
              if (okKp) { kx.fillStyle = "#ffd36a"; kx.beginPath(); kx.arc(kpx, kpy, 5.5 * u, 0, 7); kx.fill(); }
            }
          }
        }
        // Ust orta cilt menteseleri (yaprak katmaninin ustune)
        if (!por) {
          [by - cov + 8 * u, by + bh + cov - 36 * u].forEach(function (hy3) {
            kx.fillStyle = "#5c4a3e"; kx.strokeStyle = "#1a110b"; kx.lineWidth = 1.6;
            kx.fillRect(midX - 24 * u, hy3, 48 * u, 28 * u); kx.strokeRect(midX - 24 * u, hy3, 48 * u, 28 * u);
            kx.fillStyle = "#deb364"; kx.beginPath(); kx.arc(midX - 12 * u, hy3 + 14 * u, 3.2 * u, 0, 7); kx.arc(midX + 12 * u, hy3 + 14 * u, 3.2 * u, 0, 7); kx.fill();
          });
        }
        kx.restore();

        // Cache en fazla 4 bolum saklar (bellek dostu)
        var ksArr = Object.keys(SAYFA_KITAP_YAPRAK);
        if (ksArr.length > 4) delete SAYFA_KITAP_YAPRAK[ksArr[0]];
        SAYFA_KITAP_YAPRAK[sKey] = { cv: cv, hit: hit, tabs: tabs, sealRect: por ? sealRect : [bx + 54 * u, by + 576 * u, 146 * u, 194 * u], pend: !!SAYFA._kitapPend, tPend: performance.now() };
        return SAYFA_KITAP_YAPRAK[sKey];
      }

      function sayfaYaprakCiz(x, spFrom, spTo, dir, uGlob, isPeek, B, por, lagBias, fromTop) {
        var halfW = B.bw / 2, flipAir = Math.sin(uGlob * Math.PI), topCurl = !!fromTop;
        if (!por) {
          // 1) Sabit alt katmanlar: hareketsiz kalan taraf (spFrom) ve altinda ortaya cikan yeni taraf (spTo)
          if (dir > 0) {
            x.drawImage(spFrom.cv, B.bx, B.by - 32 * B.u, halfW, B.bh + 40 * B.u, B.bx, B.by - 32 * B.u, halfW, B.bh + 40 * B.u);
            x.drawImage(spTo.cv, B.midX, B.by - 32 * B.u, halfW, B.bh + 40 * B.u, B.midX, B.by - 32 * B.u, halfW, B.bh + 40 * B.u);
          } else {
            x.drawImage(spTo.cv, B.bx, B.by - 32 * B.u, halfW, B.bh + 40 * B.u, B.bx, B.by - 32 * B.u, halfW, B.bh + 40 * B.u);
            x.drawImage(spFrom.cv, B.midX, B.by - 32 * B.u, halfW, B.bh + 40 * B.u, B.midX, B.by - 32 * B.u, halfW, B.bh + 40 * B.u);
          }
          var N = 100, sh = B.bh / N, lagMax = Math.max(.08, Math.min(.26, .16 + (lagBias || 0))), strips = [];
          for (var si = 0; si <= N; si += 1) {
            var yf = si / N, leadDist = topCurl ? yf : (1 - yf);
            var uS = isPeek
              ? Math.max(0, uGlob * Math.pow(Math.max(0, 1 - leadDist / .48), 1.35))
              : Math.max(0, Math.min(1, uGlob * (1 + lagMax) - leadDist * lagMax));
            var angS = uS * Math.PI, cosS = Math.cos(angS), sinS = Math.sin(angS);
            var tipRel = dir > 0 ? (halfW * cosS) : (-halfW * cosS);
            var foldRel = dir > 0 ? ((halfW + tipRel) / 2) : ((-halfW + tipRel) / 2);
            var archW = .34 + .66 * (1 - leadDist * .65);
            var archY = (-sinS * (isPeek ? 16 : 28) * archW + (uS > .48 ? Math.sin((uS - .48) * 6.04) * 4.5 * archW : 0)) * B.u;
            strips.push({ y: B.by + yf * B.bh, uS: uS, sinS: sinS, tipX: B.midX + tipRel, foldX: B.midX + foldRel, archY: archY });
          }
          // 2) Yeni acilan taraf (spTo) uzerine bukulen yapragin kat izi yumusak golgesi
          x.save();
          x.beginPath();
          for (var gi0 = 0; gi0 <= N; gi0 += 1) {
            var s0 = strips[gi0], sxOut = s0.foldX + (dir > 0 ? 1 : -1) * Math.max(2 * B.u, s0.sinS * 44 * B.u);
            if (gi0 === 0) x.moveTo(s0.foldX, s0.y); else x.lineTo(s0.foldX, s0.y);
          }
          for (var gi1 = N; gi1 >= 0; gi1 -= 1) {
            var s1 = strips[gi1];
            x.lineTo(s1.foldX + (dir > 0 ? 1 : -1) * Math.max(2 * B.u, s1.sinS * 44 * B.u), s1.y);
          }
          x.closePath();
          x.fillStyle = "rgba(18,10,4," + (isPeek ? .24 : .32 * Math.max(.35, flipAir)).toFixed(2) + ")"; x.fill();
          x.restore();
          // 3) Kalkan sayfanin henuz bukulmemis kismi [midX .. foldX] 1:1 net cizilir
          x.save();
          x.beginPath();
          x.moveTo(B.midX, B.by - 12);
          for (var fi = 0; fi <= N; fi += 1) x.lineTo(strips[fi].foldX, strips[fi].y);
          x.lineTo(B.midX, B.by + B.bh + 14);
          x.closePath();
          x.clip();
          var rxBase = dir > 0 ? B.midX : B.bx;
          x.drawImage(spFrom.cv, rxBase, B.by - 12, halfW, B.bh + 26, rxBase, B.by - 12, halfW, B.bh + 26);
          x.restore();
          // 4) Havada kavis cizen kanadin altina dusen genis yumusak golge poligonu
          x.save();
          x.beginPath();
          for (var di0 = 0; di0 <= N; di0 += 1) {
            var ds0 = strips[di0], dxDrop = ds0.tipX + (dir > 0 ? -1 : 1) * ds0.sinS * 30 * B.u;
            if (di0 === 0) x.moveTo(dxDrop, ds0.y + ds0.sinS * 14 * B.u);
            else x.lineTo(dxDrop, ds0.y + ds0.sinS * 14 * B.u);
          }
          for (var di1 = N; di1 >= 0; di1 -= 1) x.lineTo(strips[di1].foldX, strips[di1].y + strips[di1].sinS * 10 * B.u);
          x.closePath();
          x.fillStyle = "rgba(16,8,3," + (isPeek ? .26 : .38 * flipAir).toFixed(2) + ")"; x.fill();
          x.restore();
          // 5) Gercek kagit kanadi [tipX .. foldX] -> egimli seritler (0 basamak, 1:1 net tipografi!) + arka yuz silindir golgesi
          x.save();
          x.beginPath();
          for (var wi0 = 0; wi0 <= N; wi0 += 1) {
            var ws0 = strips[wi0];
            if (wi0 === 0) x.moveTo(ws0.tipX, ws0.y + ws0.archY); else x.lineTo(ws0.tipX, ws0.y + ws0.archY);
          }
          for (var wi1 = N; wi1 >= 0; wi1 -= 1) x.lineTo(strips[wi1].foldX, strips[wi1].y + strips[wi1].archY);
          x.closePath();
          x.clip();
          for (var si2 = 0; si2 < N; si2 += 1) {
            var sa = strips[si2], sb = strips[si2 + 1];
            var xMin = Math.min(sa.tipX, sb.tipX, sa.foldX, sb.foldX), xMax = Math.max(sa.tipX, sb.tipX, sa.foldX, sb.foldX);
            var flapW = xMax - xMin;
            if (flapW < 1.5) continue;
            var uMid = (sa.uS + sb.uS) / 2, sinMid = (sa.sinS + sb.sinS) / 2;
            var dstY = sa.y + sa.archY, dh = Math.max(1.2, (sb.y + sb.archY) - dstY);
            var skewX = (sb.tipX - sa.tipX) / sh;
            x.save();
            x.transform(1, 0, skewX, dh / sh, dir > 0 ? sa.tipX : (sa.tipX - halfW), dstY);
            x.drawImage(spTo.cv, dir > 0 ? B.bx : B.midX, sa.y, halfW, sh + .45, 0, 0, halfW, sh + .45);
            x.restore();
            var veil = isPeek ? .74 : Math.pow(Math.max(0, 1 - uMid * 1.12), 1.35) * .66;
            if (veil > .01) {
              x.fillStyle = "rgba(235,214,162," + veil.toFixed(2) + ")";
              x.fillRect(xMin, dstY, flapW + 2, dh + .4);
            }
            var cg = x.createLinearGradient(xMin, 0, xMax, 0);
            var crEdge = Math.min(.92, Math.max(.65, 1 - 14 * B.u / Math.max(2, flapW)));
            if (dir > 0) {
              cg.addColorStop(0, "rgba(74,48,22," + (.12 * sinMid).toFixed(2) + ")");
              cg.addColorStop(crEdge, "rgba(255,248,220," + (.46 * Math.max(.22, sinMid)).toFixed(2) + ")");
              cg.addColorStop(1, "rgba(28,16,6," + (.48 * Math.max(.25, sinMid)).toFixed(2) + ")");
            } else {
              cg.addColorStop(0, "rgba(28,16,6," + (.48 * Math.max(.25, sinMid)).toFixed(2) + ")");
              cg.addColorStop(1 - crEdge, "rgba(255,248,220," + (.46 * Math.max(.22, sinMid)).toFixed(2) + ")");
              cg.addColorStop(1, "rgba(74,48,22," + (.12 * sinMid).toFixed(2) + ")");
            }
            x.fillStyle = cg; x.fillRect(xMin, dstY, flapW + 2, dh + .4);
          }
          x.restore();
          // 6) Kagit dis ucu + rulo sirt cizgisi
          x.save(); x.lineCap = "round"; x.lineJoin = "round";
          x.beginPath(); x.moveTo(strips[0].tipX, strips[0].y + strips[0].archY);
          for (var ti = 1; ti <= N; ti += 1) x.lineTo(strips[ti].tipX, strips[ti].y + strips[ti].archY);
          x.strokeStyle = "rgba(44,26,10,.55)"; x.lineWidth = Math.max(2, 3.2 * B.u); x.stroke();
          x.strokeStyle = "#f2dfb0"; x.lineWidth = Math.max(1.1, 1.8 * B.u); x.stroke();
          x.beginPath(); x.moveTo(strips[0].foldX, strips[0].y + strips[0].archY);
          for (var ri = 1; ri <= N; ri += 1) x.lineTo(strips[ri].foldX, strips[ri].y + strips[ri].archY);
          x.strokeStyle = "rgba(255,246,216," + (isPeek ? .45 : .62 * flipAir).toFixed(2) + ")"; x.lineWidth = Math.max(1.8, (2.5 + 3 * flipAir) * B.u); x.stroke();
          x.restore();
        } else {
          // Dikey telefonda 64 seritli gercek katlama cizgili sayfa kivrimi!
          x.drawImage(spTo.cv, 0, 0);
          var Np = 64, shp = B.bh / Np, lagP = .16, pPts = [];
          for (var pi = 0; pi <= Np; pi += 1) {
            var yfp = pi / Np, leadP = topCurl ? yfp : (1 - yfp);
            var uP = isPeek ? Math.max(0, uGlob * Math.pow(Math.max(0, 1 - leadP / .44), 1.35)) : Math.max(0, Math.min(1, uGlob * (1 + lagP) - leadP * lagP));
            var angP = uP * Math.PI, cosP = Math.cos(angP), sinP = Math.sin(angP);
            var tipP = dir > 0 ? (B.bx + B.bw * cosP) : (B.bx + B.bw * (1 - cosP));
            var foldP = dir > 0 ? (B.bx + B.bw * (1 + cosP) / 2) : (B.bx + B.bw * (1 - cosP) / 2);
            pPts.push({ tip: tipP, fold: foldP, y: B.by + yfp * B.bh, liftY: -sinP * 16 * B.u * (.35 + .65 * (1 - leadP * .6)), sinP: sinP, uP: uP });
          }
          x.save();
          x.beginPath();
          x.moveTo(dir > 0 ? B.bx : B.bx + B.bw, B.by);
          for (var pgi = 0; pgi <= Np; pgi += 1) x.lineTo(pPts[pgi].fold, pPts[pgi].y);
          x.lineTo(dir > 0 ? B.bx : B.bx + B.bw, B.by + B.bh);
          x.closePath(); x.clip();
          x.drawImage(spFrom.cv, 0, 0);
          x.restore();
          x.save();
          x.beginPath();
          for (var pti = 0; pti <= Np; pti += 1) { var pA = pPts[pti]; if (pti === 0) x.moveTo(pA.tip, pA.y + pA.liftY); else x.lineTo(pA.tip, pA.y + pA.liftY); }
          for (var pbi = Np; pbi >= 0; pbi -= 1) { var pB = pPts[pbi]; x.lineTo(pB.fold, pB.y + pB.liftY); }
          x.closePath();
          var pgP = x.createLinearGradient(B.bx, 0, B.bx + B.bw, 0);
          pgP.addColorStop(0, "#dfca96"); pgP.addColorStop(.5, "#f5e4b8"); pgP.addColorStop(1, "#baa066");
          x.fillStyle = pgP; x.fill();
          x.strokeStyle = "rgba(44,26,10,.52)"; x.lineWidth = Math.max(2, 3.6 * B.u); x.stroke();
          x.restore();
        }
      }

      function sayfaKitapCiz(c) {
        var x = c.getContext("2d"), W = c.width, H = c.height, por = W / H < 1;
        var wn = Math.max(1, Math.min(20, SAYFA.kitapDunya || 1)), now = performance.now();
        var red = typeof sinemaReduced !== "undefined" && sinemaReduced;
        var desk = sayfaKitapMasaAl(W, H, por, wn), B = desk.box;
        var spTo = sayfaKitapSpreadAl(wn, W, H, por, B);
        SAYFA.kitapHit = spTo.hit;
        SAYFA.kitapTabs = spTo.tabs || [];
        SAYFA.kitapSealRect = spTo.sealRect || null;
        SAYFA.kitapBox = B;

        x.setTransform(1, 0, 0, 1, 0, 0);
        x.drawImage(desk.cv, 0, 0);

        // Masa kosesinde yavasca donen canli pirinc carklar + canli basinc ibresi & lamba titremesi
        var crG = Math.min(W, H) * .105, angG = red ? 0 : now / 1000 * .18;
        [[0, 0, 1.1, 1], [W, 0, .95, -1.1], [0, H, .95, -.9], [W, H, 1.15, 1.15]].forEach(function (gc, gi2) {
          x.save(); x.translate(gc[0], gc[1]); x.rotate(angG * gc[3] + gi2);
          sayfaDisliCiz(x, 0, 0, crG * gc[2], 11, "#312318", "#0c0705");
          x.restore();
        });
        if (!red && B.gauge) {
          var gg = B.gauge, ga = -.6 + Math.sin(now / 700) * .28 + Math.sin(now / 1900) * .14;
          x.save(); x.strokeStyle = "#8e2c1a"; x.lineWidth = 2.4; x.lineCap = "round";
          x.beginPath(); x.moveTo(gg.x, gg.y); x.lineTo(gg.x + Math.cos(ga) * gg.r * .6, gg.y + Math.sin(ga) * gg.r * .6); x.stroke();
          x.fillStyle = "#5c3c22"; x.beginPath(); x.arc(gg.x, gg.y, 3.2, 0, 7); x.fill(); x.restore();
        }
        if (!red && B.lamp) {
          var la = .04 + .022 * Math.sin(now / 420) + .012 * Math.sin(now / 170);
          var lgL = x.createRadialGradient(B.lamp.x - 100, B.lamp.y + 110, 10, B.lamp.x - 130, B.lamp.y + 140, B.bw * .52);
          lgL.addColorStop(0, "rgba(255,222,140," + la.toFixed(3) + ")"); lgL.addColorStop(1, "rgba(255,180,80,0)");
          x.fillStyle = lgL; x.fillRect(0, 0, W, H);
        }

        // Acilis yaylanma olcegi
        var openU = SAYFA.kitapAcT0 && !red ? Math.min(1, (now - SAYFA.kitapAcT0) / 340) : 1;
        var sc = openU < 1 ? (.93 + .07 * sBack(openU)) : 1;
        x.save();
        if (sc !== 1) { x.translate(W / 2, H / 2); x.scale(sc, sc); x.translate(-W / 2, -H / 2); }

        var cev = SAYFA.kitapCevir, drag = SAYFA.kitapDrag, hov = SAYFA.kitapHover || {};
        var hovTarget = (!cev && !drag && hov.corner) ? 1 : 0;
        SAYFA.kitapHoverAmt = (SAYFA.kitapHoverAmt || 0) + (hovTarget - (SAYFA.kitapHoverAmt || 0)) * (red ? 1 : .18);
        var flipAir = 0, flipDir = 1;

        if (drag && drag.active && !red) {
          var spDFrom = sayfaKitapSpreadAl(drag.from, W, H, por, B), spDTo = sayfaKitapSpreadAl(drag.to, W, H, por, B);
          flipAir = Math.sin(drag.u * Math.PI); flipDir = drag.dir;
          sayfaYaprakCiz(x, spDFrom, spDTo, drag.dir, drag.u, false, B, por, drag.lagBias || 0, !!drag.fromTop);
        } else if (cev && !red) {
          var rawU = Math.min(1, (now - cev.t0) / cev.dur);
          if (rawU >= 1) {
            SAYFA.kitapCevir = null;
            x.drawImage(spTo.cv, 0, 0);
          } else {
            var fromU = cev.fromU || 0;
            var eU = cev.cancel
              ? (fromU * Math.pow(1 - rawU, 1.8))
              : (fromU + (1 - fromU) * (rawU < .34 ? Math.pow(rawU / .34, .88) * .28
                : (rawU < .82 ? .28 + Math.pow((rawU - .34) / .48, 1.38) * .64
                : .92 + (1 - Math.pow(1 - (rawU - .82) / .18, 2.3)) * .08)));
            var spFrom = sayfaKitapSpreadAl(cev.from, W, H, por, B), spCTo = sayfaKitapSpreadAl(cev.to, W, H, por, B);
            flipAir = Math.sin(eU * Math.PI); flipDir = cev.dir;
            sayfaYaprakCiz(x, spFrom, spCTo, cev.dir, eU, false, B, por, cev.lagBias || 0, !!cev.fromTop);
          }
        } else if (!red && SAYFA.kitapHoverAmt > .015 && hov.corner) {
          var peekWn = Math.max(1, Math.min(20, wn + hov.corner));
          if (peekWn !== wn) {
            var spPeek = sayfaKitapSpreadAl(peekWn, W, H, por, B);
            sayfaYaprakCiz(x, spTo, spPeek, hov.corner, SAYFA.kitapHoverAmt * .14, true, B, por, 0, !!hov.fromTop);
          } else x.drawImage(spTo.cv, 0, 0);
        } else {
          x.drawImage(spTo.cv, 0, 0);
        }
        // Uzerine gelinen acik hikaye karesinde canli pirinc cerceve isiltisi + Mor Isik & Muhur notu etkilesimi
        if (!cev && !(drag && drag.active) && hov.panelNo && SAYFA.gor[hov.panelNo]) {
          (SAYFA.kitapHit || []).forEach(function (ht) {
            if (ht[4] === hov.panelNo) {
              x.save(); x.strokeStyle = "#ffd670"; x.lineWidth = Math.max(2.5, 4 * B.u);
              x.shadowColor = "rgba(255,212,96,.55)"; x.shadowBlur = 12 * B.u;
              x.strokeRect(ht[0] - 2 * B.u, ht[1] - 2 * B.u, ht[2] + 4 * B.u, ht[3] + 4 * B.u);
              x.restore();
            }
          });
        }
        if (!cev && !(drag && drag.active) && SAYFA.kitapSealRect && hov.seal) {
          var sr = SAYFA.kitapSealRect;
          x.save(); x.strokeStyle = "#ffdf78"; x.lineWidth = Math.max(2.5, 3.6 * B.u);
          x.shadowColor = "rgba(255,205,90,.65)"; x.shadowBlur = 14 * B.u;
          stilRR(x, sr[0] - 2 * B.u, sr[1] - 2 * B.u, sr[2] + 4 * B.u, sr[3] + 4 * B.u, 8 * B.u); x.stroke();
          x.restore();
        }
        if (B.mag && (SAYFA.uvOn || hov.mag)) {
          x.save();
          x.strokeStyle = SAYFA.uvOn ? "#7ce8ff" : "#ffe082"; x.lineWidth = 3;
          x.shadowColor = SAYFA.uvOn ? "rgba(130,220,255,.78)" : "rgba(255,215,110,.65)"; x.shadowBlur = 14;
          x.beginPath(); x.arc(B.mag.x, B.mag.y, B.mag.r + 3, 0, 7); x.stroke();
          if (SAYFA.uvOn) {
            x.fillStyle = "rgba(116,74,255,.28)";
            x.beginPath(); x.arc(B.mag.x, B.mag.y, B.mag.r - 2, 0, 7); x.fill();
          }
          x.restore();
        }
        if (SAYFA.uvOn && !cev && !(drag && drag.active)) {
          var uvPt = SAYFA.uvPt || { x: B.midX, y: B.by + B.bh * .48 };
          var uvR = Math.max(105 * B.u, Math.min(B.bw, B.bh) * .31);
          x.save();
          x.fillStyle = "rgba(8,5,24,.38)";
          x.fillRect(B.bx, B.by, B.bw, B.bh);
          x.beginPath(); x.arc(uvPt.x, uvPt.y, uvR, 0, 7); x.clip();
          var uvG = x.createRadialGradient(uvPt.x, uvPt.y, uvR * .1, uvPt.x, uvPt.y, uvR);
          uvG.addColorStop(0, "rgba(76,236,255,.32)"); uvG.addColorStop(.65, "rgba(130,86,255,.42)"); uvG.addColorStop(1, "rgba(28,12,74,.65)");
          x.fillStyle = uvG; x.fillRect(uvPt.x - uvR, uvPt.y - uvR, uvR * 2, uvR * 2);
          var spX = B.midX, spY = B.by + B.bh * .48, cR = Math.min(B.bw, B.bh) * .33;
          x.strokeStyle = "rgba(118,242,255,.78)"; x.lineWidth = Math.max(1.5, 2.2 * B.u);
          x.shadowColor = "#7cf2ff"; x.shadowBlur = 10 * B.u;
          x.beginPath(); x.arc(spX, spY, cR, 0, 7); x.stroke();
          x.beginPath(); x.arc(spX, spY, cR * .74, 0, 7); x.stroke();
          x.beginPath(); x.arc(uvPt.x, uvPt.y, uvR * .84, 0, 7); x.stroke();
          for (var rgI = 0; rgI < 6; rgI += 1) {
            var agI = rgI * Math.PI / 3;
            x.fillStyle = "#a5f3ff"; x.font = "700 " + 18 * B.u + "px " + SAYFA_BOOK_MONO;
            x.textAlign = "center"; x.textBaseline = "middle";
            x.fillText(["★", "☾", "◈", "☼", "⊞", "Ω"][rgI], spX + Math.cos(agI) * cR * .87, spY + Math.sin(agI) * cR * .87);
          }
          var ipObj = typeof aygitIpucu === "function" ? aygitIpucu(wn) : null;
          if (ipObj && ipObj.ipucu) {
            var boxW = Math.min(uvR * 1.78, B.bw * .42), txC = Math.max(B.bx + boxW * .54, Math.min(B.bx + B.bw - boxW * .54, uvPt.x));
            var tyC = Math.max(B.by + 96 * B.u, Math.min(B.by + B.bh - 96 * B.u, uvPt.y));
            x.save();
            x.shadowBlur = 0;
            x.fillStyle = "rgba(16,8,44,.76)";
            stilRR(x, txC - boxW * .5, tyC - 42 * B.u, boxW, 84 * B.u, 10 * B.u); x.fill();
            x.strokeStyle = "rgba(124,232,255,.55)"; x.lineWidth = 1.4; x.stroke();
            x.fillStyle = "#ffe082"; x.font = "800 " + 12.5 * B.u + "px " + SAYFA_BOOK_MONO;
            x.textAlign = "center"; x.textBaseline = "middle";
            x.fillText("◈ " + sCev(ipObj.ad).toUpperCase() + " ◈", txC, tyC - 24 * B.u, boxW - 14 * B.u);
            var words = sCev(ipObj.ipucu).split(" "), half = Math.ceil(words.length / 2);
            var l1 = words.slice(0, half).join(" "), l2 = words.slice(half).join(" ");
            x.fillStyle = "#9ef6ff"; x.font = "700 " + 11.5 * B.u + "px " + SAYFA_BOOK_MONO;
            x.fillText(l1, txC, tyC - 2 * B.u, boxW - 14 * B.u);
            if (l2) x.fillText(l2, txC, tyC + 14 * B.u, boxW - 14 * B.u);
            x.fillStyle = "#d8b4fe"; x.font = "700 " + 10.5 * B.u + "px " + SAYFA_BOOK_MONO;
            x.fillText("∆ Θ Ω · " + (wn * 13 + 7) + " Hz · 🗝", txC, tyC + 31 * B.u, boxW - 14 * B.u);
            x.restore();
          }
          (SAYFA.kitapHit || []).forEach(function (ht, hi2) {
            if (!SAYFA.gor[ht[4]]) return;
            x.strokeStyle = "rgba(167,139,250,.75)"; x.lineWidth = 1.5;
            x.strokeRect(ht[0] + 4 * B.u, ht[1] + 4 * B.u, ht[2] - 8 * B.u, ht[3] - 8 * B.u);
            x.fillStyle = "#a5f3ff"; x.font = "italic 700 " + 10.5 * B.u + "px " + SAYFA_BOOK_MONO;
            x.textAlign = "left";
            x.fillText("#" + ht[4] + " ★ " + ((wn * 19 + hi2 * 7) % 89 + 10), ht[0] + 10 * B.u, ht[1] + 18 * B.u);
          });
          x.restore();
          x.save();
          x.strokeStyle = "#7ce8ff"; x.lineWidth = Math.max(2, 3 * B.u);
          x.shadowColor = "rgba(124,232,255,.72)"; x.shadowBlur = 12 * B.u;
          x.beginPath(); x.arc(uvPt.x, uvPt.y, uvR, 0, 7); x.stroke();
          x.restore();
        }
        x.restore();

        // Canlı lamba toz zerreleri (Machinarium atmosferi; sayfa çevrilirken hava akımıyla savrulur)
        if (!red) {
          var mt = now / 1000, airX = flipAir * 32 * B.u * (-flipDir);
          for (var di = 0; di < 10; di += 1) {
            var dx2 = B.bx + B.bw * (.1 + .82 * sayfaHash(di * 5 + 3)) + Math.sin(mt * .6 + di) * 18 + airX * (.5 + .5 * sayfaHash(di + 9));
            var dy2 = B.by + ((B.bh * sayfaHash(di * 9 + 7) - mt * (10 + (di % 4) * 4)) % B.bh + B.bh) % B.bh;
            var al2 = .18 + .25 * Math.sin(mt * 1.9 + di * 2.1);
            x.fillStyle = "rgba(255,226,158," + al2.toFixed(2) + ")";
            x.beginPath(); x.arc(dx2, dy2, 1.5 + (di % 2) * .8, 0, 7); x.fill();
          }
        }
      }

      // ---- oynatıcı ----
      function sayfaKur() {
        if ($("ovSayfa")) return;
        var st = document.createElement("style");
        st.textContent = "#ovSayfa{position:fixed;inset:0;z-index:81;background:#120d09}#ovSayfa[hidden]{display:none}#ovSayfa canvas{width:100%;height:100%;display:block;touch-action:manipulation;cursor:pointer}" +
          "#ovSayfa .sayfa-ust{position:absolute;top:max(10px,env(safe-area-inset-top));right:max(10px,env(safe-area-inset-right));display:flex;gap:8px}" +
          "#ovSayfa .sayfa-sunum{position:absolute;top:max(56px,calc(env(safe-area-inset-top) + 46px));left:50%;transform:translateX(-50%);display:flex;gap:6px;flex-wrap:wrap;justify-content:center;max-width:94vw;z-index:2}" +
          "#ovSayfa .sayfa-sunum[hidden]{display:none}#ovSayfa .sayfa-sunum .btn{min-height:36px;padding:4px 12px;font-size:13px}" +
          "#ovSayfa .sayfa-sunum .btn.sec{background:#c89038;color:#1e1208;border-color:#ead29c}" +
          "#ovSayfa .sayfa-alt{position:absolute;bottom:max(16px,env(safe-area-inset-bottom));left:0;right:0;display:flex;gap:10px;justify-content:center;flex-wrap:wrap;padding:0 10px}" +
          "#ovSayfa .btn{min-height:44px;background:radial-gradient(circle at 6px 6px,#dfb364 1.8px,transparent 2px),radial-gradient(circle at calc(100% - 6px) 6px,#dfb364 1.8px,transparent 2px),linear-gradient(180deg,#443020,#261910);color:#f3e5c2;border:2px solid #150d08;border-radius:4px;padding:6px 17px;font:800 13.5px \"KL Baloo\",system-ui,sans-serif;letter-spacing:.04em;text-transform:uppercase;cursor:pointer;box-shadow:inset 0 1px 0 rgba(235,204,142,.22),0 3px 0 #0c0704;transition:transform .08s,box-shadow .08s,border-color .12s,color .12s}" +
          "#ovSayfa .btn:hover{border-color:#c89038;color:#ffe29e}#ovSayfa .btn:active{transform:translateY(2px);box-shadow:0 1px 0 #0c0704}" +
          "#ovSayfa .sayfa-alt .btn:last-child{background:radial-gradient(circle at 6px 6px,#462a10 1.8px,transparent 2px),radial-gradient(circle at calc(100% - 6px) 6px,#462a10 1.8px,transparent 2px),linear-gradient(180deg,#d8a042,#a26d22);color:#221307;border-color:#26160a;box-shadow:inset 0 1px 0 rgba(255,244,208,.4),0 3px 0 #462a08}" +
          "#ovSayfa .sayfa-alt .btn:last-child:hover{color:#160a02;filter:brightness(1.06)}" +
          "#ovSayfa .btn:focus-visible{outline:3px solid #eab348;outline-offset:2px}" +
          "#ovSayfa .sayfa-kart{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%) scale(.75);opacity:0;transition:transform .32s cubic-bezier(.3,1.5,.5,1),opacity .25s;background:linear-gradient(180deg,#ead8ae,#ccb37c);color:#22150b;border:3px solid #26180d;border-radius:4px;padding:18px 34px;font:800 clamp(20px,5vw,28px) \"KL Baloo\",system-ui,sans-serif;letter-spacing:.04em;text-transform:uppercase;text-align:center;white-space:nowrap;box-shadow:inset 0 0 0 2px #b58238,0 10px 32px rgba(0,0,0,.72);pointer-events:none}" +
          "#ovSayfa .sayfa-kart.on{transform:translate(-50%,-50%) scale(1);opacity:1}#ovSayfa .sayfa-kart small{display:block;font:800 13px \"KL Baloo\",system-ui,sans-serif;letter-spacing:.1em;color:#8c3c18;margin-bottom:4px}" +
          "#ovSayfa.is-kitap .sayfa-ust{display:none}" +
          "#ovSayfa .sayfa-fihrist{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;background:rgba(10,6,4,.74);z-index:5;padding:12px}#ovSayfa .sayfa-fihrist[hidden]{display:none}" +
          "#ovSayfa .fih-kutu{width:min(760px,96vw);max-height:min(84dvh,720px);overflow:auto;background:linear-gradient(180deg,#ecdab0,#cfb57d);color:#24170d;border:3px solid #2b1a0e;border-radius:6px;padding:14px 16px;box-shadow:inset 0 0 0 2px #b68338,0 14px 40px rgba(0,0,0,.78)}" +
          "#ovSayfa .fih-ust{display:flex;align-items:center;justify-content:space-between;gap:10px;border-bottom:2px dashed rgba(104,64,26,.45);padding-bottom:8px;margin-bottom:10px}" +
          "#ovSayfa .fih-ust b{font:700 18px \"Palatino Linotype\",\"Book Antiqua\",Georgia,serif;letter-spacing:.04em;text-transform:uppercase}" +
          "#ovSayfa .fih-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(168px,1fr));gap:8px}" +
          "#ovSayfa .fih-kart{display:flex;align-items:center;justify-content:space-between;gap:6px;min-height:46px;padding:6px 10px;text-align:left;background:rgba(82,48,18,.1);color:#24170d;border:1.8px solid rgba(74,44,18,.42);border-radius:4px;font:700 12.5px \"Palatino Linotype\",\"Book Antiqua\",Georgia,serif;cursor:pointer;transition:transform .08s,border-color .12s,background .12s}" +
          "#ovSayfa.is-kitap .btn{font-family:\"Palatino Linotype\",\"Book Antiqua\",Georgia,serif;background:radial-gradient(circle at 6px 6px,#dfb364 1.8px,transparent 2px),radial-gradient(circle at calc(100% - 6px) 6px,#dfb364 1.8px,transparent 2px),linear-gradient(180deg,#4c1c16,#2c0c09);border-color:#180604}" +
          "#ovSayfa.is-kitap .sayfa-alt .btn:last-child{background:radial-gradient(circle at 6px 6px,#462a10 1.8px,transparent 2px),radial-gradient(circle at calc(100% - 6px) 6px,#462a10 1.8px,transparent 2px),linear-gradient(180deg,#d8a042,#a26d22);color:#221307}" +
          "@media (max-width:600px){#ovSayfa.is-kitap .sayfa-alt{gap:5px;padding:0 6px;bottom:max(10px,env(safe-area-inset-bottom))}#ovSayfa.is-kitap .btn{padding:4px 8px;font-size:11px;letter-spacing:.01em;min-height:40px}}" +
          "#ovSayfa .fih-kart:hover{border-color:#9e4e18;background:rgba(218,162,64,.24);transform:translateY(-1px)}" +
          "#ovSayfa .fih-kart.sec{background:linear-gradient(180deg,#d8a042,#a26d22);color:#1d1006;border-color:#26160a}" +
          "#ovSayfa .fih-kart small{opacity:.82;font-weight:800;white-space:nowrap}";
        document.head.appendChild(st);
        var ov = document.createElement("div");
        ov.id = "ovSayfa"; ov.hidden = true; ov.setAttribute("role", "dialog"); ov.setAttribute("aria-modal", "true"); ov.setAttribute("aria-label", "Hikâye sayfası");
        ov.innerHTML = '<canvas id="sayfaCanvas" aria-hidden="true"></canvas><p id="sayfaSr" aria-live="polite" style="position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)"></p>' +
          '<div class="sayfa-sunum" id="sayfaSunumBar" hidden></div>' +
          '<div class="sayfa-ust"><button id="sayfaBoy" class="btn" type="button"></button><button id="sayfaHiz" class="btn" type="button"></button><button id="sayfaAtla" class="btn" type="button">Atla ⏭</button></div>' +
          '<div class="sayfa-kart" id="sayfaKart"><small id="sayfaKartUst"></small><span id="sayfaKartAd"></span></div>' +
          '<div class="sayfa-fihrist" id="sayfaFihrist" hidden><div class="fih-kutu"><div class="fih-ust"><b id="fihBaslik"></b><div style="display:flex;gap:8px;align-items:center"><button id="fihOnizle" class="btn" type="button"></button><button id="fihKapat" class="btn" type="button">✕</button></div></div><div class="fih-grid" id="fihGrid"></div></div></div>' +
          '<div class="sayfa-alt" id="sayfaAlt"></div>';
        document.body.appendChild(ov);
        if ($("fihKapat")) $("fihKapat").addEventListener("click", function () { $("sayfaFihrist").hidden = true; });
        if ($("fihOnizle")) $("fihOnizle").addEventListener("click", function () { SAYFA.onizle = !SAYFA.onizle; $("sayfaFihrist").hidden = true; sayfaInvalidateKitap(); });
        if ($("sayfaFihrist")) $("sayfaFihrist").addEventListener("click", function (e) { if (e.target === $("sayfaFihrist")) $("sayfaFihrist").hidden = true; });
        // Yalnız ?prototip=... modunda görünen 4 stil karşılaştırma çubuğu
        var sBar = $("sayfaSunumBar");
        [["portre", "1 · Portreli"], ["yazisiz", "2 · Yazısız"], ["cizgi", "3 · Çizgi Roman"], ["hibrit", "4 · Hibrit"], ["birlesim", "5 · 1+3 Birleşim"]].forEach(function (it) {
          var b = document.createElement("button"); b.className = "btn"; b.type = "button"; b.dataset.sunum = it[0]; b.textContent = sCev(it[1]);
          b.addEventListener("click", function () { SAYFA.sunum = it[0]; sayfaSunumGuncelle(); sayfaBasla(SAYFA.no || 1, SAYFA.faz || "on"); });
          sBar.appendChild(b);
        });
        function sayfaSunumGuncelle() {
          var b2 = $("sayfaSunumBar"); if (!b2) return;
          b2.hidden = true;
        }
        SAYFA._sunumGuncelle = sayfaSunumGuncelle;
        $("sayfaAtla").addEventListener("click", sayfaAtla);
        // yazı ayarları (XAG 104: boyut %200'e kadar; yazma hızı yavaş/orta/hızlı)
        var yaziYaz = function () {
          var A = dyAyar(), hz = { yavas: "Yavaş", orta: "Orta", hizli: "Hızlı" }[A.hiz];
          $("sayfaBoy").textContent = "Aa " + Math.round(A.boy * 100) + "%"; $("sayfaBoy").setAttribute("aria-label", sCev("Yazı boyutu") + " " + Math.round(A.boy * 100) + "%");
          $("sayfaHiz").textContent = "✎ " + sCev(hz); $("sayfaHiz").setAttribute("aria-label", sCev("Yazma hızı") + ": " + sCev(hz));
        };
        $("sayfaBoy").addEventListener("click", function () { var b = dyAyar().boy; store.yaziBoy = b === 1 ? 1.5 : b === 1.5 ? 2 : 1; try { saveStore(); } catch (e) {} yaziYaz(); });
        $("sayfaHiz").addEventListener("click", function () { var h = dyAyar().hiz; store.yaziHiz = h === "orta" ? "hizli" : h === "hizli" ? "yavas" : "orta"; try { saveStore(); } catch (e) {} yaziYaz(); });
        yaziYaz();
        function sayfaIleri() {
          var T = SAYFA.T; if (!T) return;
          var k = SAYFA.konusma;
          try { getAudio(); } catch (e) {}
          // Nintendo usulü: yazılıyorsa önce tamamla; tamamsa satırı bitirip anında sonraki ana geç
          if (k && !SAYFA.zorla[k.s._id] && (k.lt == null || k.lt >= k.s.t)) {
            if (!k.tamam) { k.tamam = performance.now(); k.n = 1e9; k.bas = -1e9; dySfx("tamam"); return; }
            dySfx("ileri");
            SAYFA.zorla[k.s._id] = 1; SAYFA.bekle = false;
            var ltNow = k.lt != null ? k.lt : SAYFA.t;
            if (ltNow < k.s.t + k.s.d) SAYFA.t0 -= (k.s.t + k.s.d - ltNow) * 1000;
            return;
          }
          var t = SAYFA.t, sinir = [T.g1, T.z, T.g2, T.cik, T.lab, T.son].filter(function (v) { return v && v > t + .05; }).sort(function (a, b) { return a - b; })[0];
          if (sinir) { dySfx("ileri"); SAYFA.t0 -= (sinir - t) * 1000; }
        }
        function sayfaToC(e) {
          var r = $("sayfaCanvas").getBoundingClientRect(), k = $("sayfaCanvas").width / Math.max(1, r.width);
          return { x: (e.clientX - r.left) * k, y: (e.clientY - r.top) * k };
        }
        $("sayfaCanvas").addEventListener("pointermove", function (e) {
          if (!SAYFA.kitapOn || !SAYFA.kitapBox) return;
          var pt = sayfaToC(e), kb = SAYFA.kitapBox, wnCur = SAYFA.kitapDunya || 1;
          SAYFA.uvPt = pt;
          var drag = SAYFA.kitapDrag;
          if (drag) {
            var dx = pt.x - drag.startX, dy = pt.y - drag.startY;
            if (!drag.active && Math.abs(dx) > 14 * kb.u && Math.abs(dx) > Math.abs(dy) * .85) {
              var tryDir = dx < 0 ? 1 : -1, nTo = wnCur + tryDir;
              if (nTo >= 1 && nTo <= 20) { drag.active = true; drag.dir = tryDir; drag.from = wnCur; drag.to = nTo; }
            }
            if (drag.active) {
              var span = kb.por ? kb.bw * .7 : kb.bw * .56;
              var rawD = Math.max(.02, Math.min(.96, (drag.dir > 0 ? (drag.startX - pt.x) : (pt.x - drag.startX)) / span));
              drag.vel = (rawD - (drag.u || 0)); drag.u = rawD;
              drag.lagBias = Math.max(-.08, Math.min(.08, (drag.startY - pt.y) / kb.bh * .25));
            }
            return;
          }
          var corX = Math.max(92 * kb.u, kb.bw * .08), corY = Math.max(110 * kb.u, kb.bh * .26), cHit = 0, hTop = false;
          if (wnCur < 20 && pt.x > kb.bx + kb.bw - corX) {
            if (pt.y >= kb.by - 20 * kb.u && pt.y < kb.by + corY) { cHit = 1; hTop = true; }
            else if (pt.y > kb.by + kb.bh - corY && pt.y <= kb.by + kb.bh + 24 * kb.u) { cHit = 1; hTop = false; }
          } else if (wnCur > 1 && pt.x < kb.bx + corX) {
            if (pt.y >= kb.by - 20 * kb.u && pt.y < kb.by + corY) { cHit = -1; hTop = true; }
            else if (pt.y > kb.by + kb.bh - corY && pt.y <= kb.by + kb.bh + 24 * kb.u) { cHit = -1; hTop = false; }
          }
          var pHit = 0, sHit = false, mHit = false;
          if (!cHit) (SAYFA.kitapHit || []).forEach(function (h) { if (pt.x > h[0] && pt.x < h[0] + h[2] && pt.y > h[1] && pt.y < h[1] + h[3]) pHit = h[4]; });
          if (SAYFA.kitapSealRect) {
            var srH = SAYFA.kitapSealRect;
            sHit = pt.x >= srH[0] && pt.x <= srH[0] + srH[2] && pt.y >= srH[1] && pt.y <= srH[1] + srH[3];
          }
          if (kb.mag) mHit = Math.hypot(pt.x - kb.mag.x, pt.y - kb.mag.y) <= kb.mag.r * 1.45;
          SAYFA.kitapHover = { corner: cHit, fromTop: hTop, panelNo: pHit, seal: sHit, mag: mHit };
        });
        $("sayfaCanvas").addEventListener("pointerdown", function (e) {
          if (!SAYFA.kitapOn || SAYFA.kitapCevir) return;
          var pt = sayfaToC(e), kb = SAYFA.kitapBox;
          SAYFA.kitapDrag = { startX: pt.x, startY: pt.y, active: false, u: 0, vel: 0, lagBias: 0, fromTop: kb ? (pt.y < kb.by + kb.bh * .5) : false };
        });
        function sayfaDragBitir() {
          var drag = SAYFA.kitapDrag;
          if (!drag) return;
          SAYFA.kitapDrag = null;
          if (!drag.active) return;
          SAYFA._skipClick = performance.now();
          if (drag.u > .34 || drag.vel > .04) {
            SAYFA.kitapDunya = drag.to;
            SAYFA.kitapCevir = { from: drag.from, to: drag.to, dir: drag.dir, fromTop: !!drag.fromTop, t0: performance.now(), dur: Math.max(220, Math.round((1 - drag.u) * 760)), fromU: drag.u, lagBias: drag.lagBias || 0 };
            dySfx("sayfaCevir");
            sayfaKitapDugmeYenile();
          } else {
            SAYFA.kitapCevir = { from: drag.from, to: drag.to, dir: drag.dir, fromTop: !!drag.fromTop, t0: performance.now(), dur: Math.max(150, Math.round(drag.u * 420)), fromU: drag.u, cancel: true, lagBias: drag.lagBias || 0 };
          }
        }
        $("sayfaCanvas").addEventListener("pointerup", sayfaDragBitir);
        $("sayfaCanvas").addEventListener("pointercancel", sayfaDragBitir);
        $("sayfaCanvas").addEventListener("pointerleave", function () { SAYFA.kitapHover = { corner: 0, fromTop: false, panelNo: 0 }; sayfaDragBitir(); });
        // dokunuş / Boşluk / Enter: oyuncu kontrollü Nintendo ritmi
        $("sayfaCanvas").addEventListener("click", function (e) {
          if (SAYFA.kitapOn) {
            if (SAYFA._skipClick && performance.now() - SAYFA._skipClick < 220) return;
            try { if (store.music && typeof getAudio === "function" && getAudio() && typeof musPlay === "function" && (!MUS || MUS.key !== "hk_atlas" || !MUS.node)) musPlay("hk_atlas"); } catch (e2) {}
            var pt = sayfaToC(e), px = pt.x, py = pt.y, kbHit = SAYFA.kitapBox, wnNow = SAYFA.kitapDunya || 1;
            SAYFA.uvPt = pt;
            if (SAYFA.kitapSealRect) {
              var srK = SAYFA.kitapSealRect;
              if (px >= srK[0] && px <= srK[0] + srK[2] && py >= srK[1] && py <= srK[1] + srK[3] && typeof aygitAc === "function") {
                aygitAc(wnNow, function () { if (typeof sayfaInvalidateKitap === "function") sayfaInvalidateKitap(); });
                return;
              }
            }
            if (kbHit && kbHit.mag && Math.hypot(px - kbHit.mag.x, py - kbHit.mag.y) <= kbHit.mag.r * 1.45) {
              SAYFA.uvOn = !SAYFA.uvOn;
              sayfaKitapDugmeYenile();
              dySfx(SAYFA.uvOn ? "yildiz" : "ac");
              return;
            }
            var hitCard = false;
            (SAYFA.kitapTabs || []).forEach(function (tb) {
              if (!hitCard && px > tb[0] && px < tb[0] + tb[2] && py > tb[1] && py < tb[1] + tb[3]) { hitCard = true; sayfaKitap(tb[4]); }
            });
            if (!hitCard) (SAYFA.kitapHit || []).forEach(function (h) { if (SAYFA.gor[h[4]] && px > h[0] && px < h[0] + h[2] && py > h[1] && py < h[1] + h[3]) { hitCard = true; sayfaBasla(h[4], "tekrar"); } });
            if (!hitCard && SAYFA.kitapBox) {
              var kb = SAYFA.kitapBox, cX = Math.max(92 * kb.u, kb.bw * .08), cY = Math.max(110 * kb.u, kb.bh * .26), wnCur = SAYFA.kitapDunya || 1;
              if (wnCur < 20 && px > kb.bx + kb.bw - cX && (py < kb.by + cY || py > kb.by + kb.bh - cY)) sayfaKitap(wnCur + 1, py < kb.by + cY);
              else if (wnCur > 1 && px < kb.bx + cX && (py < kb.by + cY || py > kb.by + kb.bh - cY)) sayfaKitap(wnCur - 1, py < kb.by + cY);
            }
            return;
          }
          var ptCut = sayfaToC(e);
          if (ptCut.y < $("sayfaCanvas").height * .38) {
            SAYFA.tikFx = SAYFA.tikFx || [];
            for (var sfi = 0; sfi < 7; sfi += 1) {
              var ang = sfi * Math.PI * 2 / 7;
              SAYFA.tikFx.push({ px: ptCut.x, py: ptCut.y, vx: Math.cos(ang) * 95, vy: Math.sin(ang) * 95, t: 0, life: .55, r: 4.5, col: sfi % 2 ? "#fff4b8" : "#ffd34d" });
            }
            dySfx("yildiz");
          }
          sayfaIleri();
        });
        document.addEventListener("keydown", function (e) {
          if ($("ovSayfa").hidden) return;
          if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); if (SAYFA.kitapOn && $("sayfaFihrist") && !$("sayfaFihrist").hidden) { $("sayfaFihrist").hidden = true; return; } sayfaKapat(); }
          else if (SAYFA.kitapOn) {
            var wnCur = SAYFA.kitapDunya || 1;
            if (e.key === "ArrowRight" && wnCur < 20) { e.preventDefault(); e.stopPropagation(); sayfaKitap(wnCur + 1); }
            else if (e.key === "ArrowLeft" && wnCur > 1) { e.preventDefault(); e.stopPropagation(); sayfaKitap(wnCur - 1); }
          }
          else if ((e.key === " " || e.key === "Enter") && !SAYFA.kitapOn && !SAYFA.bitti) {
            if (document.activeElement && document.activeElement.tagName === "BUTTON") return;
            e.preventDefault(); e.stopPropagation(); sayfaIleri();
          }
        }, true);
      }
      function sayfaDugmeler(list) {
        var alt = $("sayfaAlt"); alt.innerHTML = "";
        list.forEach(function (d) { var b = document.createElement("button"); b.className = "btn"; b.type = "button"; b.textContent = sCev(d[0]); b.addEventListener("click", d[1]); alt.appendChild(b); });
        if (alt.firstChild) try { alt.lastChild.focus({ preventScroll: true }); } catch (e) {}
      }
      function sayfaBasla(no, faz, doneCb) {
        var B = sayfaAl(no);
        if (!B) { if (typeof doneCb === "function") doneCb(); return; }
        sayfaKur();
        SAYFA.no = no; SAYFA.faz = faz || "on"; SAYFA.oyunCb = typeof doneCb === "function" ? doneCb : null;
        SAYFA.a = {}; SAYFA.fx = []; SAYFA.olay = {}; SAYFA.muhurFx = []; SAYFA.bitti = false; SAYFA.kitapOn = false;
        SAYFA.haritaPage = null; SAYFA.haritaYer = null; SAYFA.last = 0; SAYFA.t0 = performance.now(); SAYFA.on = true;
        SAYFA.basladi = {}; SAYFA.konusma = null; SAYFA.bekle = false; SAYFA.zorla = {}; SAYFA.tik = {}; SAYFA.motif = {}; SAYFA.muzikPi = null; SAYFA.sonAktif = null;
        SAYFA.durak = 0; SAYFA.ifadeSon = {}; SAYFA.mAir = {}; SAYFA.cila = { duygu: 0, odak: 0, toz: 0, durak: 0 };
        SAYFA.on = true; $("ovSayfa").hidden = false; $("ovSayfa").classList.remove("is-kitap"); $("sayfaAtla").hidden = false; $("sayfaKart").classList.remove("on"); sayfaDugmeler([]);
        if (SAYFA._sunumGuncelle) SAYFA._sunumGuncelle();
        $("sayfaSr").textContent = sCev("Hikâye sayfası") + " " + no + ": " + sCev(B.ani.ad);
        if (!SAYFA.raf) SAYFA.raf = window.requestAnimationFrame(sayfaDongu);
      }
      function sayfaDongu(now) {
        SAYFA.raf = 0;
        if (!SAYFA.on || $("ovSayfa").hidden) return;
        var c = $("sayfaCanvas"), dpr = Math.min(1.5, window.devicePixelRatio || 1);
        var w = Math.round(c.clientWidth * dpr), h = Math.round(c.clientHeight * dpr), k = Math.min(1, 1920 / Math.max(w, 1));
        w = Math.round(w * k); h = Math.round(h * k);
        if (w > 0 && (c.width !== w || c.height !== h)) { c.width = w; c.height = h; }
        var dt = SAYFA.last ? Math.min(.05, (now - SAYFA.last) / 1000) : .016;
        // konuşma sürerken (ses henüz bitmediyse) ya da büyük vuruş duraklamasında (hit-stop) sayfa zamanı kısa süre durur
        if (SAYFA.durak > 0 && SAYFA.last && !sinemaReduced) { SAYFA.t0 += now - SAYFA.last; SAYFA.durak = Math.max(0, SAYFA.durak - dt); }
        else if (SAYFA.bekle && SAYFA.last) { SAYFA.t0 += now - SAYFA.last; SAYFA.bekleS += dt; if (SAYFA.bekleS > 25) SAYFA.bekle = false; } else SAYFA.bekleS = 0;
        SAYFA.last = now;
        if (SAYFA.kitapOn) { try { sayfaKitapCiz(c); } catch (e) { if (window.console) console.warn("kitap", e); } SAYFA.raf = window.requestAnimationFrame(sayfaDongu); return; }
        var B0 = sayfaAl(SAYFA.no); if (!B0) return;
        var T = sayfaZaman(B0), t = Math.min(T.son, (now - SAYFA.t0) / 1000); SAYFA.t = t; SAYFA.T = T;
        try { sayfaCiz(c, t, dt); } catch (e) { if (window.console) console.warn("sayfa", e); }
        if (t >= T.son && !SAYFA.bitti) sayfaBitti();
        SAYFA.raf = window.requestAnimationFrame(sayfaDongu);
      }
      function sayfaBitti() {
        SAYFA.bitti = true; $("sayfaAtla").hidden = true;
        var no = SAYFA.no, B = sayfaAl(no);
        if (SAYFA.faz === "on") {
          if (SAYFA.oyunCb) {
            var cb = SAYFA.oyunCb; SAYFA.oyunCb = null;
            if (!store.sayfaOnGor || typeof store.sayfaOnGor !== "object") store.sayfaOnGor = {};
            store.sayfaOnGor[no] = 1; try { saveStore(); } catch (e) {}
            sayfaKapat(); cb(); return;
          }
          sayfaDugmeler([["Bölümü bitir (prototip) ✓", function () { sayfaBasla(no, "son"); }]]);
        } else {
          var yeni = !SAYFA.gor[no]; SAYFA.gor[no] = 1;
          if (!store.sayfaGor || typeof store.sayfaGor !== "object") store.sayfaGor = {};
          store.sayfaGor[no] = 1; try { saveStore(); } catch (e) {}
          if (SAYFA.faz === "son") {
            $("sayfaKartUst").textContent = sCev("Anı") + " " + no + " / 200"; $("sayfaKartAd").textContent = sCev(B.ani.ad);
            $("sayfaKart").classList.add("on"); if (yeni) sayfaSes("ani");
            window.setTimeout(function () { $("sayfaKart").classList.remove("on"); }, 2200);
          }
          if (SAYFA.oyunCb) {
            var cb2 = SAYFA.oyunCb; SAYFA.oyunCb = null;
            sayfaDugmeler([["Kitap 📖", function () { sayfaKitap(Math.ceil(no / 10)); }], ["Devam ▶", function () { sayfaKapat(); cb2(); }]]);
            return;
          }
          var d = [["Kitap 📖", function () { sayfaKitap(Math.ceil(no / 10)); }]];
          if (sayfaAl(no + 1)) d.push(["Sonraki ▶", function () { sayfaBasla(no + 1, "on"); }]); else d.push(["Kapat", sayfaKapat]);
          sayfaDugmeler(d);
        }
      }
      function sayfaAtla() {
        // ⏭: bölüm öncesinde labirente, ödülde sayfanın sonuna gider
        var T = SAYFA.T; if (!T) return;
        SAYFA.konusma = null; SAYFA.bekle = false; SAYFA.durak = 0;
        SAYFA.t0 = performance.now() - T.son * 1000;
        if (!SAYFA.bitti) sayfaBitti();
      }
      function sayfaFihristAc() {
        var box = $("sayfaFihrist"), grid = $("fihGrid");
        if (!box || !grid) return;
        $("fihBaslik").textContent = sCev("1–20 Bölüm Fihristi");
        if ($("fihOnizle")) $("fihOnizle").textContent = sCev(SAYFA.onizle ? "Gerçek İlerleme" : "Dolu Önizleme ✦");
        grid.innerHTML = "";
        for (var w = 1; w <= 20; w += 1) {
          (function (wn) {
            var bas = (wn - 1) * 10, wd = typeof sayfaDunyaBul === "function" ? sayfaDunyaBul(bas + 1) : SAYFA_DUNYA, gor = 0;
            for (var i = 1; i <= 10; i += 1) if (SAYFA.gor[bas + i]) gor += 1;
            var btn = document.createElement("button");
            btn.type = "button"; btn.className = "fih-kart" + (SAYFA.kitapDunya === wn ? " sec" : "");
            btn.innerHTML = "<span>" + sayfaRoman(wn) + " · " + sCev(wd.ad).replace(/^\d+\.\s*[^·]+·\s*/i, "") + "</span><small>" + gor + "/10</small>";
            btn.addEventListener("click", function () { box.hidden = true; sayfaKitap(wn); });
            grid.appendChild(btn);
          })(w);
        }
        box.hidden = false;
      }
      function sayfaKitapDugmeYenile() {
        var d = [];
        if (SAYFA.kitapDunya > 1) d.push(["◀ Önceki Bölüm", function () { sayfaKitap(SAYFA.kitapDunya - 1); }]);
        if (SAYFA.kitapDunya === 1 && typeof sahneOynat === "function") d.push(["Önsöz ✦", function () { var m = SAYFA.donusModal; SAYFA.donusModal = null; sayfaKapat(); sahneOynat("acilis", function () { SAYFA.donusModal = m; sayfaKitap(1); }); }]);
        d.push(["İçindekiler ☰", sayfaFihristAc]);
        d.push([SAYFA.uvOn ? "Mor Işık ✓" : "Mor Işık 🔮", function () { SAYFA.uvOn = !SAYFA.uvOn; sayfaKitapDugmeYenile(); dySfx(SAYFA.uvOn ? "yildiz" : "ac"); }]);
        d.push(["Kapat", sayfaKapat]);
        if (SAYFA.kitapDunya < 20) d.push(["Sonraki Bölüm ▶", function () { sayfaKitap(SAYFA.kitapDunya + 1); }]);
        sayfaDugmeler(d);
      }
      function sayfaKitap(wn, fromTop) {
        sayfaKur();
        if ($("sayfaFihrist")) $("sayfaFihrist").hidden = true;
        var prev = SAYFA.kitapOn ? SAYFA.kitapDunya : null;
        if (wn) SAYFA.kitapDunya = Math.max(1, Math.min(20, wn));
        else if (!SAYFA.kitapDunya) SAYFA.kitapDunya = 1;
        if (!SAYFA.kitapOn) { SAYFA.kitapAcT0 = performance.now(); SAYFA.kitapCevir = null; SAYFA.kitapDrag = null; }
        else if (prev && prev !== SAYFA.kitapDunya) {
          SAYFA.kitapCevir = { from: prev, to: SAYFA.kitapDunya, dir: SAYFA.kitapDunya > prev ? 1 : -1, fromTop: !!fromTop, t0: performance.now(), dur: 860 };
          dySfx("sayfaCevir");
        }
        SAYFA.kitapOn = true; SAYFA.on = true; SAYFA.muzikKey = "hk_atlas";
        try { if (store.music && typeof getAudio === "function" && getAudio() && typeof musPlay === "function") musPlay("hk_atlas"); } catch (e) {}
        $("ovSayfa").hidden = false; $("ovSayfa").classList.add("is-kitap"); $("sayfaAtla").hidden = true; $("sayfaKart").classList.remove("on");
        sayfaKitapDugmeYenile();
        if (!SAYFA.raf) SAYFA.raf = window.requestAnimationFrame(sayfaDongu);
      }
      // zamanda git (test ve "yeniden"): geri sarınca olaylar yeniden tetiklenir, bitiş düğmeleri kalkar
      function sayfaGit(t) {
        if (SAYFA.kitapOn) return;
        if (t < (SAYFA.t || 0)) { SAYFA.olay = {}; SAYFA.fx = []; SAYFA.muhurFx = []; SAYFA.basladi = {}; SAYFA.zorla = {}; SAYFA.tik = {}; SAYFA.konusma = null; SAYFA.motif = {}; SAYFA.ifadeSon = {}; SAYFA.mAir = {}; SAYFA.cila = { duygu: 0, odak: 0, toz: 0, durak: 0 }; }
        SAYFA.bekle = false; SAYFA.durak = 0;
        if (SAYFA.bitti && SAYFA.T && t < SAYFA.T.son) { SAYFA.bitti = false; $("sayfaAtla").hidden = false; $("sayfaKart").classList.remove("on"); sayfaDugmeler([]); }
        SAYFA.t0 = performance.now() - t * 1000;
      }
      function sayfaKapat() { var wasKitap = SAYFA.kitapOn; SAYFA.bekle = false; SAYFA.durak = 0; SAYFA.kitapDrag = null; SAYFA.kitapHover = null; SAYFA.uvOn = false; SAYFA.onizle = false; if ($("sayfaFihrist")) $("sayfaFihrist").hidden = true; if (typeof musStop === "function") musStop(true); SAYFA.muzikPi = null; SAYFA.on = false; SAYFA.kitapOn = false; if ($("ovSayfa")) { $("ovSayfa").hidden = true; $("ovSayfa").classList.remove("is-kitap"); } if (wasKitap && SAYFA.donusModal && $(SAYFA.donusModal)) $(SAYFA.donusModal).hidden = false; SAYFA.donusModal = null; }
      (function sayfaInit() {
        if (store && store.sayfaGor && typeof store.sayfaGor === "object") {
          Object.keys(store.sayfaGor).forEach(function (k) { SAYFA.gor[k] = 1; });
        }
        var q = /[?&]prototip=(sayfa[0-9]+|kitap_dolu|kitap)/.exec(location.search);
        var qs = /[?&]sunum=(portre|yazisiz|cizgi|hibrit|birlesim)/.exec(location.search);
        if (qs) SAYFA.sunum = qs[1];
        if (q) window.setTimeout(function () { if (q[1] === "kitap" || q[1] === "kitap_dolu") { SAYFA.onizle = true; sayfaKitap(1); } else sayfaBasla(+q[1].slice(5), "on"); }, 400);
        // Gerçek 1-200 oyun akışı bağlantısı (otomatik testlerde __kl.storyTest yoksa botları bölmez)
        function sayfaOyunIzin(no) {
          if (store.story === false) return false;
          if (window.__kl && !window.__kl.sayfaOyunTest) return false;
          return no >= 1 && no <= 200 && !!sayfaAl(no);
        }
        function sayfaAcilisVeyaOn(n, startFn) {
          if (n === 1 && !window.__kl && !store.sayfaAcilisGor && typeof sahneOynat === "function") {
            store.sayfaAcilisGor = 1;
            try { saveStore(); } catch (e) {}
            sahneOynat("acilis", function () { sayfaBasla(1, "on", startFn); });
            return;
          }
          sayfaBasla(n, "on", startFn);
        }
        if (typeof startMazeLevel === "function") {
          var baseStartMaze = startMazeLevel;
          startMazeLevel = function (level) {
            var n = Number(level), self = this, args = arguments;
            if (sayfaOyunIzin(n) && !(store.sayfaOnGor && store.sayfaOnGor[n]) && !(typeof online !== "undefined" && online && online.role)) {
              sayfaAcilisVeyaOn(n, function () { baseStartMaze.apply(self, args); });
              return;
            }
            return baseStartMaze.apply(this, arguments);
          };
        }
        if (typeof startCoop === "function") {
          var baseStartCoopS = startCoop;
          startCoop = function (level, opts) {
            var n = Number(level), self = this, args = arguments;
            if (!(opts && opts.race) && sayfaOyunIzin(n) && !(store.sayfaOnGor && store.sayfaOnGor[n]) && !(typeof online !== "undefined" && online && online.role)) {
              sayfaAcilisVeyaOn(n, function () { baseStartCoopS.apply(self, args); });
              return;
            }
            return baseStartCoopS.apply(this, arguments);
          };
        }
        if (typeof advStart === "function") {
          var baseAdvStartS = advStart;
          advStart = function (level) {
            var n = Number(level), self = this, args = arguments;
            if (sayfaOyunIzin(n) && !(store.sayfaOnGor && store.sayfaOnGor[n]) && !(typeof online !== "undefined" && online && online.role)) {
              sayfaAcilisVeyaOn(n, function () { baseAdvStartS.apply(self, args); });
              return;
            }
            return baseAdvStartS.apply(this, arguments);
          };
        }
        if (typeof finishMazeLevel === "function") {
          var baseFinishS = finishMazeLevel;
          finishMazeLevel = function (success) {
            var g = typeof mazeGame !== "undefined" ? mazeGame : null, was = g && g.complete;
            var res = baseFinishS.apply(this, arguments);
            if (g && !was && success !== false && !g.race && (g.kind === "campaign" || g.kind === "coop" || g.kind === "adv")) {
              var lv = g.kind === "adv" && g.adv ? Number(g.adv.level) : Number(g.level);
              if (sayfaOyunIzin(lv) && !SAYFA.gor[lv]) {
                window.setTimeout(function () { if (mazeGame === g) sayfaBasla(lv, "son", function () {}); }, 750);
              }
            }
            return res;
          };
        }
        function sayfaKitapAc() {
          SAYFA.donusModal = null;
          if ($("ovPause") && !$("ovPause").hidden) { SAYFA.donusModal = "ovPause"; $("ovPause").hidden = true; }
          else if ($("ovSettings") && !$("ovSettings").hidden) { SAYFA.donusModal = "ovSettings"; $("ovSettings").hidden = true; }
          var lv = typeof mazeGame !== "undefined" && mazeGame ? ((mazeGame.adv && mazeGame.adv.level) || mazeGame.level || (store && store.advLevel) || 1) : ((store && store.advLevel) || 1);
          sayfaKitap(Math.max(1, Math.min(20, Math.ceil(Number(lv) / 10) || 1)));
        }
        if ($("btnSayfaKitap")) $("btnSayfaKitap").addEventListener("click", function () { SAYFA.donusModal = ($("ovSettings") && !$("ovSettings").hidden) ? "ovSettings" : null; if (SAYFA.donusModal) $("ovSettings").hidden = true; sayfaKitap(1); });
        if ($("btnTitleBook")) $("btnTitleBook").addEventListener("click", sayfaKitapAc);
        if ($("btnTitleBookCard")) $("btnTitleBookCard").addEventListener("click", sayfaKitapAc);
        if ($("pauseBook")) $("pauseBook").addEventListener("click", sayfaKitapAc);
        window.setTimeout(function () {
          if (window.__kl) window.__kl.sayfa = { basla: sayfaBasla, kapat: sayfaKapat, kitap: sayfaKitap, betik: SAYFA_BETIK, al: sayfaAl, git: sayfaGit, olc: function (t, n) { var c = $("sayfaCanvas"), s = performance.now(); for (var i = 0; i < n; i += 1) sayfaCiz(c, t, .016); return (performance.now() - s) / n; }, durum: function () { return { on: SAYFA.on, no: SAYFA.no, faz: SAYFA.faz, t: SAYFA.t, bitti: SAYFA.bitti, kitap: SAYFA.kitapOn, kitapDunya: SAYFA.kitapDunya, gor: Object.keys(SAYFA.gor), T: SAYFA.T, konusma: SAYFA.konusma ? SAYFA.konusma.s.id : null, bekle: SAYFA.bekle, basladi: Object.keys(SAYFA.basladi), zorla: Object.keys(SAYFA.zorla), muzik: SAYFA.muzikKey || null, yazi: dyAyar(), cila: Object.assign({}, SAYFA.cila) }; } };
        }, 0);
      })();
