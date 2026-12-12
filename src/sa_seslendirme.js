      // ---------- L18.2c Seslendirme (TR + EN) ----------
      // HIKAYE_PLANI Bölüm 12. Çalma sırası: (1) ses dosyası ses/<dil>/<kimlik>.mp3 (SESL_DOSYA listesinde varsa)
      // → (2) cihazın konuşma sentezi (Web Speech API) YALNIZ geliştirici açarsa (?cihazsesi=1 ya da store.cihazSesi) →
      // (3) hiçbiri yoksa null (çağıran tıkırtı çalar). Kullanıcı kararı (13 Aralık 2026): cihaz sentezi "berbat",
      // varsayılan kapalı; gerçek seslendirme kaliteli ses dosyalarıyla gelecek (kaynak kararı FAZ_PLANI L18.2c).
      // Konuşma sırasında müzik kısılır. Ayar: store.seslendirme (false = kapalı). Balon (altyazı) her zaman çağıranda.
      var SESL = { cal: null, sesler: [], hazir: false, kisik: false };
      // önceden üretilmiş (ElevenLabs, tools/ses_uret.py) ya da sanatçının kaydettiği ses dosyaları (dil → kimlik listesi)
      var SESL_DOSYA = %%SESL_DOSYA%%; // build.py doldurur: ses/<dil>/*.mp3
      // karakter ses profilleri (perde, hız, düzey); dosya yolunda da konuşanı ayırt etmek için kullanılır
      var SESL_PROFIL = {
        gunes: { pitch: 1.35, rate: 1.1, vol: 1 },
        bulut: { pitch: 1.0, rate: .93, vol: 1 },
        golge: { pitch: .55, rate: .78, vol: .55 },
        murekkep: { pitch: 1.75, rate: 1.22, vol: 1 },
        yanki: { pitch: 1.1, rate: .9, vol: .4 }
      };
      function seslDil() { return window.DIL && window.DIL.lang === "en" ? "en" : "tr"; }
      function seslAcik() { return store.seslendirme !== false; }
      var SESL_CIHAZ = /[?&]cihazsesi=1/.test(location.search);
      function seslCihaz() { return SESL_CIHAZ || store.cihazSesi === true; }
      function seslVar() { return typeof window.speechSynthesis !== "undefined" && typeof window.SpeechSynthesisUtterance !== "undefined"; }
      function seslSesleriAl() {
        if (!seslVar()) return [];
        try { var v = window.speechSynthesis.getVoices() || []; if (v.length) { SESL.sesler = v; SESL.hazir = true; } } catch (e) {}
        return SESL.sesler;
      }
      if (seslVar()) { seslSesleriAl(); try { window.speechSynthesis.addEventListener("voiceschanged", seslSesleriAl); } catch (e) {} }
      // dile uyan en iyi ses: önce "Natural/Neural/Online", sonra Google, sonra ilk eşleşen
      function seslSesSec(dil) {
        var v = seslSesleriAl().filter(function (s) { return (s.lang || "").toLowerCase().indexOf(dil) === 0; });
        if (!v.length) return null;
        var puan = function (s) { var n = s.name || ""; return (/natural|neural|online/i.test(n) ? 4 : 0) + (/google/i.test(n) ? 2 : 0) + (s.localService ? 0 : 1); };
        v.sort(function (a, b) { return puan(b) - puan(a); });
        return v[0];
      }
      function seslKis(evet) {
        if (SESL.kisik === evet) return; SESL.kisik = evet;
        try { if (MUS && MUS.gain && audioCtx) MUS.gain.gain.setTargetAtTime(evet ? .3 : 1, audioCtx.currentTime, .15); } catch (e) {}
      }
      // konuş: tutamaç döner { bitti, kaynak } ya da null (ses yok → çağıran tıkırtı kullanır)
      function seslKonus(kimlik, metin, kim, ton) {
        seslSus();
        if (!seslAcik() || !soundEnabled || !metin) return null;
        var dil = seslDil(), h = { bitti: false, kaynak: "", bas: performance.now() };
        var bitir = function () { if (h.bitti) return; h.bitti = true; if (SESL.cal === h) { SESL.cal = null; seslKis(false); } };
        if (kimlik && SESL_DOSYA[dil][kimlik]) {
          try {
            var au = new Audio("ses/" + dil + "/" + kimlik + ".mp3");
            au.volume = (SESL_PROFIL[kim] || {}).vol || 1;
            au.addEventListener("ended", bitir); au.addEventListener("error", bitir);
            au.play().catch(bitir);
            h.kaynak = "dosya"; h.dur = function () { try { au.pause(); } catch (e) {} bitir(); };
            SESL.cal = h; seslKis(true); return h;
          } catch (e) {}
        }
        if (!seslCihaz() || !seslVar()) return null;
        var ses = seslSesSec(dil); if (!ses) return null;
        try {
          var p = SESL_PROFIL[kim] || SESL_PROFIL.bulut, u = new SpeechSynthesisUtterance(metin.replace(/…/g, ", "));
          u.voice = ses; u.lang = ses.lang; u.pitch = Math.max(0, Math.min(2, p.pitch * (ton === "fisilti" ? .9 : 1))); u.rate = p.rate * (ton === "telas" ? 1.12 : ton === "fisilti" ? .9 : 1);
          u.volume = p.vol * (ton === "fisilti" ? .7 : 1);
          u.onend = bitir; u.onerror = bitir;
          window.speechSynthesis.speak(u);
          h.kaynak = "sentez"; h.dur = function () { try { window.speechSynthesis.cancel(); } catch (e) {} bitir(); };
          // bazı tarayıcılar onend göndermez: metin uzunluğuna göre üst sınır
          var ust = 1200 + metin.length * 110 / p.rate; window.setTimeout(bitir, ust);
          SESL.cal = h; seslKis(true); return h;
        } catch (e) { return null; }
      }
      function seslSus() { var h = SESL.cal; if (h && h.dur) h.dur(); SESL.cal = null; seslKis(false); }
      function seslAyar(acik) { store.seslendirme = !!acik; try { saveStore(); } catch (e) {} if (!acik) seslSus(); }
      window.setTimeout(function () {
        if (window.__kl) window.__kl.sesl = { konus: seslKonus, sus: seslSus, ayar: seslAyar, acik: seslAcik, ses: function () { var s = seslSesSec(seslDil()); return s ? s.name + " (" + s.lang + ")" : null; }, profil: SESL_PROFIL, dosya: SESL_DOSYA };
      }, 0);
