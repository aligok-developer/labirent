# BAŞLA — Labirent

Her yapay zekâ ajanı (Claude, Codex, Gemini, Copilot, Cursor…) işe **bu dosyayla** başlar. Bütün belgeler bu klasördedir; projede başka .md yoktur (kökte yalnız `README.md` ve ajan yönlendirmeleri `AGENTS.md`/`CLAUDE.md`/`GEMINI.md`).

## 1. Okuma sırası (gerisini okuma)
1. Bu dosya.
2. `FAZ_PLANI.md` → Bölüm 0 (sıradaki faz + **kilit**), 2 (klasörler, ad standardı, kurallar), 3 (derleme/test/teslim), 3b (tasarruf), sonra yalnız sıradaki fazın bölümü.
3. İşe göre gerekirse: `PLATFORMLAR.md` (paketleme), `SEZON2_PLAN.md` (bölüm/mekanik), `SES_PLANI.md` (ses), `KUTUPHANELER.md` (yeni kütüphane, lisans), `GORSEL_ARASTIRMA.md` (görsel), `YOL_HARITASI.md` (büyük resim, geçmiş).
4. Kodda bir şey ararken dosyaları baştan okuma: `grep -n` kullan.

## 2. Çok-ajan kuralları (sapma olmasın)
1. **Tek plan:** Yalnız `FAZ_PLANI.md`'deki sıradaki fazı yap. Plan dışı iş isteği gelirse önce plana madde olarak ekle, sonra yap.
2. **Kilit:** Başlarken Bölüm 0'daki "Aktif çalışma" satırını doldur, bitince boşalt. Dolu kilit varsa dokunma, kullanıcıya sor.
3. **Tek kaynak:** Bu klasör (`11-labirent/proje`, GitHub deposu) projenin tek kaynağıdır; kod burada, belgeler `plan/` içinde. Başka kopya yok. Geliştirmeler platformlara (web, masaüstü, mobil) yöneliktir.
4. **Tek standart:** Ad kuralları `FAZ_PLANI.md` Bölüm 2'de; `python tools/yapi_denetle.py` → `YAPI OK` olmadan iş bitmez.
5. **Kanıt olmadan "bitti" yok:** Oyun kodu değiştiyse `bash tools/test_all.sh` tamamen ✅. Bitmiş fazı `[x]` yap, günlüğe satır ekle, "Uygulama notları" yaz (sonraki ajan kodu yeniden keşfetmesin).
6. **Gizlilik ve lisans:** Projede gerçek kişi adı, kişisel içerik ya da telifli müzik/görsel olmaz. Kahraman adlarını oyuncu yazar (`NM()`); yeni kütüphane/varlık lisansı `plan/KUTUPHANELER.md`'ye yazılır.
7. Kullanıcıyla **Türkçe**, kısa konuş; token ve süre dikkatli harcanır.
8. **Git commit standardı:** Tüm commit mesajları `<Kapsam>: <Büyük harfle başlayan net Türkçe özet>` biçiminde olmalıdır (ör. `L7: Rastgele labirent fizik doğrulaması ve kalite standartları`, `Plan: Tasarım sistemi ve faz kilidi güncellendi`). Sondaki nokta kullanılmaz; İngilizce, küçük harfli özet veya ASCII Türkçe karakter (`s/c/g/o/u/i`) ile commit atılmaz.
