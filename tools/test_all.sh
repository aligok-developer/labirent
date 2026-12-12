#!/usr/bin/env bash
# Labirent — tek komutluk regresyon testi.
# Kullanım: bash tools/test_all.sh [hizli]
set -u
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
DIST="$ROOT/dist"; PORT="${KL_PORT:-8766}"
export KL_URL="http://127.0.0.1:$PORT/_kl_test.html" KL_SHOTS="${KL_SHOTS:-/tmp/kl_shots}"
mkdir -p "$KL_SHOTS"
python3 "$ROOT/tools/build.py" "$DIST" || exit 1
# Port doluysa eski bir sunucu eski derlemeyi sunuyor olabilir: testler yanlış koda karşı koşmasın
if python3 -c "import socket,sys;s=socket.socket();sys.exit(0 if s.connect_ex(('127.0.0.1',$PORT))==0 else 1)"; then echo "❌ Port $PORT dolu (eski test sunucusu?). Kapatıp yeniden çalıştır ya da KL_PORT ver."; exit 1; fi
(cd "$DIST" && python3 -m http.server "$PORT" --bind 127.0.0.1 >/tmp/kl_http.log 2>&1) & SRV=$!
trap 'kill $SRV 2>/dev/null' EXIT
sleep 1
FAIL=0; SUM=""
# Her sonuç anında da yazılır: uzun koşu yarıda kesilirse o ana kadarki sonuçlar günlükte kalır
ok(){ SUM="$SUM\n✅ $1"; echo "✅ $1 ($(date +%H:%M:%S))"; }; bad(){ SUM="$SUM\n❌ $1"; FAIL=1; echo "❌ $1 ($(date +%H:%M:%S))"; }
LEVELS="w11_final w12_sorted w13_final w14_final w15_final w16_final w17_final w18_final w19_final w20_final"
[ "${1:-}" = "hizli" ] && LEVELS="w11_final w20_final"
TOT=0
for w in $LEVELS; do
  n=$(timeout 900 python3 "$ROOT/tests/advbot.py" "$ROOT/levels/$w.json" "/tmp/kl_bot_$w.json" | grep -c "'ok': True")
  TOT=$((TOT+n)); [ "$n" = "10" ] && ok "Bot $w 10/10" || bad "Bot $w $n/10"
done
out=$(python3 "$ROOT/tools/yapi_denetle.py" 2>&1 | tail -1); [ "$out" = "YAPI OK" ] && ok "Ad ve klasör standardı" || bad "Yapı: $(python3 "$ROOT/tools/yapi_denetle.py" | head -3)"
out=$(python3 "$ROOT/tools/icerik_tara.py" 2>&1 | tail -1); [ "$out" = "ICERIK OK" ] && ok "İçerik taraması (kişisel/romantik iz yok)" || bad "İçerik taraması: $(python3 "$ROOT/tools/icerik_tara.py" | head -5)"
out=$(timeout 300 python3 "$ROOT/tests/sweep.py" 2>&1 | tail -1); echo "$out" | grep -q "ERR none" && ok "Ekran taraması" || bad "Ekran taraması: $out"
out=$(timeout 600 python3 "$ROOT/tests/maymuntest.py" 400 7 2>&1 | grep MAYMUN); echo "$out" | grep -q "MAYMUN OK" && ok "Rastgele kullanıcı testi (telefon/masaüstü/yatay, 1.200 dokunuş ve tuş, JS hatası yok)" || bad "Rastgele kullanıcı: $out"
out=$(timeout 300 python3 "$ROOT/tests/minitest.py" 2>&1 | tail -1); [ "$out" = "ERR []" ] && ok "Mini oyunlar" || bad "Mini oyunlar: $out"
out=$(timeout 300 python3 "$ROOT/tests/duraktest.py" 2>&1 | grep "^DURAK "); [ "$out" = "DURAK OK" ] && ok "Mini oyun durakları (4./8. bölüm, E ile kart, bölüme dönüş, ödül)" || bad "Durak: $out"
out=$(timeout 300 python3 "$ROOT/tests/onlinetest.py" 2>&1); echo "$out" | grep -q "^ERR \[\]" && [ "$(echo "$out" | grep -c "'complete': True, 'title'")" -ge 4 ] && ok "Online (iki sekme)" || bad "Online: $(echo "$out" | tail -2)"
out=$(timeout 240 python3 "$ROOT/tests/swtest.py" 2>&1 | tail -3 | tr "\n" " "); echo "$out" | grep -q "SWTEST OK" && ok "Anında açılış (service worker: önbellekten açılış, çevrimdışı, yeni sürüm, online sürüm uyumu)" || bad "Service worker: $out"
out=$(timeout 120 python3 "$ROOT/tests/yontest.py" 2>&1 | grep YONTEST); echo "$out" | grep -q "YONTEST OK" && ok "Yürüme yönü (7 stil × 2 kahraman: sola bakış sağa bakışın aynası)" || bad "Yürüme yönü: $out"
out=$(timeout 120 python3 "$ROOT/tests/hdtest.py" 2>&1 | grep HDSONUC); echo "$out" | grep -q "HDSONUC OK" && ok "Yeni görünüm (HD, PixiJS)" || bad "Yeni görünüm: $out"
out=$(timeout 120 python3 "$ROOT/tests/kayittest.py" 2>&1 | grep KAYITSONUC); echo "$out" | grep -q "KAYITSONUC OK" && ok "Kayıt taşıma (eski sürümün ilerlemesi yeni anahtara, üzerine yazmaz)" || bad "Kayıt taşıma: $out"
out=$(timeout 120 python3 "$ROOT/tests/animaltest.py" 2>&1 | grep ANIMALSONUC); echo "$out" | grep -q "ANIMALSONUC OK" && ok "Hayvanlar (stil, duvar üstü kedi, sakin köpek: oturur/uyur, kedi uyur/sokulur, kazı izi)" || bad "Hayvanlar: $out"
out=$(timeout 120 python3 "$ROOT/tests/shadowtest.py" 2>&1 | grep GOLGETEST); echo "$out" | grep -q "GOLGETEST OK" && ok "Gölge takibi ve kaçış penceresi" || bad "Gölge davranışı: $out"
if command -v node >/dev/null; then
  (cd "$ROOT/online" && npm ci --ignore-scripts --no-audit --no-fund >/dev/null 2>&1) || bad "Online relay bağımlılıkları kurulamadı"
  out=$(timeout 180 node "$ROOT/tests/relaycapacity.cjs" 2>&1 | tail -1); echo "$out" | grep -q "RELAYCAPACITY OK" && ok "Online relay (500 oda / 1.000 bağlantı, oda ve bağlantı sınırları)" || bad "Online relay kapasitesi: $out"
  out=$(timeout 120 node "$ROOT/tests/relayprotocol.cjs" 2>&1 | tail -1); echo "$out" | grep -q "RELAYPROTOCOL OK" && ok "Online relay protokolü (yanlış kod, yeniden bağlanma, ping, yama, durum boyutu sınırı, hız/IP sınırı)" || bad "Online relay protokolü: $out"
  out=$(timeout 300 python3 "$ROOT/tests/onlinerelaytest.py" 2>&1 | grep ONLINERELAY); echo "$out" | grep -q "ONLINERELAY OK" && ok "Online uçtan uca (davet bağlantısı, gecikme, trafik, bekletme, kopma algılama, yenileme)" || bad "Online uçtan uca: $out"
  out=$(timeout 300 python3 "$ROOT/tests/onlinewaketest.py" 2>&1 | grep ONLINEWAKE); echo "$out" | grep -q "ONLINEWAKE OK" && ok "Uyuyan sunucu (uyanma beklenir, hata yok, oda kurulur)" || bad "Uyuyan sunucu: $out"
  out=$(timeout 300 python3 "$ROOT/tests/onlineminitest.py" 2>&1 | grep ONLINEMINI); echo "$out" | grep -q "ONLINEMINI OK" && ok "Online mini oyunlar (10 oyun + Final Turnuvası, geri sayım, eşitleme, ışın/ebe/ritim/sumo, rövanş)" || bad "Online mini: $out"
  out=$(timeout 300 python3 "$ROOT/tests/onlinedurak.py" 2>&1 | grep "^ONLINEDURAK"); [ "$out" = "ONLINEDURAK OK" ] && ok "Online mini oyun durağı (davet, katıl/ret, iki taraf bölüme döner, Macera sandıkları)" || bad "Online durak: $out"
  out=$(timeout 240 python3 "$ROOT/tests/onlinepausetest.py" 2>&1 | grep ONLINEPAUSE); echo "$out" | grep -q "ONLINEPAUSE OK" && ok "Online ortak duraklatma (biri durdurunca ikisi de durur, biri devam edince ikisi sürer)" || bad "Online duraklatma: $out"
  out=$(timeout 240 python3 "$ROOT/tests/onsokettest.py" 2>&1 | grep -E "ONSOKET|oda_kur_ms|Error" | tail -2 | tr "\n" " "); echo "$out" | grep -q "ONSOKET OK" && ok "Oda kur anında (önden açılan aktarıcı bağlantısı, misafir katılır, hamleler akar)" || bad "Önden bağlantı: $out"
  out=$(timeout 300 python3 "$ROOT/tests/onlineedgetest.py" 2>&1 | grep -E "ADIM|ONLINEEDGE|Error|exceeded" | tail -3 | tr "\n" " "); echo "$out" | grep -q "ONLINEEDGE OK" && ok "Online kenar durumları (misafirin sekmesi kapanır/döner, ev sahibi yeniler)" || bad "Online kenar: $out"
  out=$(timeout 300 python3 "$ROOT/tests/onlinep2ptest.py" 2>&1 | grep ONLINEP2P); echo "$out" | grep -q "ONLINEP2P OK" && ok "Online doğrudan bağlantı (WebRTC, relay yedeği)" || bad "Online doğrudan: $out"
  out=$(timeout 240 python3 "$ROOT/tests/onlinepredtest.py" 2>&1 | grep ONLINEPRED); echo "$out" | grep -q "ONLINEPRED OK" && ok "Online hareket tahmini (gecikmeli relay), aynı ağdaki odalar, claude.ai'de ortak relay" || bad "Online tahmin: $out"
fi
out=$(timeout 120 python3 "$ROOT/tests/muziktest.py" 2>&1 | grep MUZIKSONUC); echo "$out" | grep -q "MUZIKSONUC OK" && ok "Müzik (ZzFXM, dünya temaları)" || bad "Müzik: $out"
out=$(timeout 900 python3 "$ROOT/tests/ipucutest.py" 2>&1 | grep IPUCUSONUC); echo "$out" | grep -q "IPUCUSONUC OK" && ok "İpucu sistemi (100 bölüm, sapma, 3 kademe)" || bad "İpucu: $out"
out=$(timeout 1800 python3 "$ROOT/tests/bolumtest.py" --tur 2 --bos 2>&1 | grep BOLUMSONUC); echo "$out" | grep -q "BOLUMSONUC OK" && ok "Bölüm denetimi (kahramana göre çözülebilirlik, kum saati süresi, lav kavşağı, boş/dolanılan engel; 1.200 bölüm)" || bad "Bölüm denetimi: $out"
out=$(timeout 300 python3 "$ROOT/tests/gameplaytest.py" 2>&1 | grep OYUNSTANDARTSONUC); echo "$out" | grep -q "OYUNSTANDARTSONUC OK" && ok "Rastgele oynanış standartları (10.200 seed)" || bad "Oynanış standartları: $out"
out=$(timeout 120 python3 "$ROOT/tests/abilitymobiletest.py" 2>&1 | grep YETENEKMOBILSONUC); echo "$out" | grep -q "YETENEKMOBILSONUC OK" && ok "Yetenek dairesi (dokun, sürükleyip nişan, tahtayla çakışmaz)" || bad "Mobil yetenek: $out"
out=$(timeout 300 python3 "$ROOT/tests/hikayetest.py" 2>&1 | grep HIKAYESONUC); echo "$out" | grep -q "HIKAYESONUC OK" && ok "Hikâye sahneleri (41 sahne, 83 panel, akış, taşma)" || bad "Hikâye: $out"
out=$(timeout 120 python3 "$ROOT/tests/hikayeonlinetest.py" 2>&1 | grep HIKAYEONLINE); echo "$out" | grep -q "HIKAYEONLINE OK" && ok "Online hikâye host/misafir eşitlemesi" || bad "Online hikâye: $out"
out=$(timeout 120 python3 "$ROOT/tests/tepkitest.py" 2>&1 | grep TEPKISONUC); echo "$out" | grep -q "TEPKISONUC OK" && ok "Karakter tepkileri (esneme, selam, beşlik, online ifade çarkı)" || bad "Karakter tepkileri: $out"
out=$(timeout 120 python3 "$ROOT/tests/anitest.py" 2>&1 | grep ANISONUC); echo "$out" | grep -q "ANISONUC OK" && ok "Anı kartları (20 dünya, açılış, koleksiyon, İngilizce)" || bad "Anı kartları: $out"
out=$(timeout 120 python3 "$ROOT/tests/sahnetest.py" 2>&1 | grep SAHNESONUC); echo "$out" | grep -q "SAHNESONUC OK" && ok "Sahne yönetmeni (açılış sahnesi prototipi, balon, son, İngilizce, telefon)" || bad "Sahne yönetmeni: $out"
out=$(timeout 120 python3 "$ROOT/tests/sayfatest.py" 2>&1 | grep SAYFASONUC); echo "$out" | grep -q "SAYFASONUC OK" && ok "Bölüm sayfaları (çizgi roman prototipi, akış, kitap, İngilizce, telefon)" || bad "Bölüm sayfaları: $out"
out=$(timeout 200 python3 "$ROOT/tests/erisimtest.py" 2>&1 | grep ERISIMSONUC); echo "$out" | grep -q "ERISIMSONUC OK" && ok "Erişilebilirlik (renk simgeleri, el, oyun kolu)" || bad "Erişim: $out"
out=$(timeout 200 python3 "$ROOT/tests/diltest.py" 2>&1 | grep DILSONUC); echo "$out" | grep -q "DILSONUC OK" && ok "İngilizce dil desteği (çeviri, geçiş, taşma)" || bad "Dil: $out"
out=$(timeout 300 python3 "$ROOT/tests/mobiltest.py" 2>&1 | grep MOBILSONUC); echo "$out" | grep -q "OK" && ok "Mobil (4 cihaz × dikey/yatay, dokunma)" || bad "Mobil: $out"
if command -v WebKitWebDriver >/dev/null && command -v xvfb-run >/dev/null; then
  out=$(timeout 300 xvfb-run -a python3 "$ROOT/tests/webkittest.py" 2>&1 | grep WEBKITSONUC); echo "$out" | grep -q "OK" && ok "Safari motoru (WebKit)" || bad "WebKit: $out"
fi
if [ -x "$ROOT/platforms/masaustu/node_modules/.bin/electron" ] && command -v xvfb-run >/dev/null; then
  [ -d "$ROOT/platforms/masaustu/node_modules/electron/dist" ] || (cd "$ROOT/platforms/masaustu" && node node_modules/electron/install.js >/dev/null 2>&1)
  mkdir -p "$ROOT/platforms/masaustu/oyun" && python3 "$ROOT/tools/build.py" "$ROOT/platforms/masaustu/oyun" >/dev/null
  out=$(cd "$ROOT/platforms/masaustu" && KL_TEST=1 timeout 120 xvfb-run -a ./node_modules/.bin/electron . --no-sandbox 2>&1 | grep KLTEST); echo "$out" | grep -q '"oyun":true,"pixi":true,"ses":true,"hatalar":\[\]' && ok "Masaüstü uygulaması (Electron)" || bad "Masaüstü: $out"
fi
if [ "${1:-}" != "hizli" ]; then
  n=$(cd "$ROOT/tests/s1audit" && timeout 590 python3 run.py 2>&1 | grep -c "bad 0 / 100"); [ "$n" = "12" ] && ok "Sezon 1 denetimi 12/12" || bad "Sezon 1 denetimi $n/12"
fi
echo -e "\n===== ÖZET =====$SUM"
exit $FAIL
