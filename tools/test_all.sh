#!/usr/bin/env bash
# Kalbimin Labirenti — tek komutluk regresyon testi.
# Kullanım: bash tools/test_all.sh [hizli]
set -u
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
DIST="$ROOT/dist"; PORT="${KL_PORT:-8766}"
export KL_URL="http://127.0.0.1:$PORT/_kl_test.html" KL_SHOTS="${KL_SHOTS:-/tmp/kl_shots}"
mkdir -p "$KL_SHOTS"
python3 "$ROOT/tools/build.py" "$DIST" || exit 1
(cd "$DIST" && python3 -m http.server "$PORT" --bind 127.0.0.1 >/tmp/kl_http.log 2>&1) & SRV=$!
trap 'kill $SRV 2>/dev/null' EXIT
sleep 1
FAIL=0; SUM=""
ok(){ SUM="$SUM\n✅ $1"; }; bad(){ SUM="$SUM\n❌ $1"; FAIL=1; }
LEVELS="w11_final w12_sorted w13_final w14_final w15_final w16_final w17_final w18_final w19_final w20_final"
[ "${1:-}" = "hizli" ] && LEVELS="w11_final w20_final"
TOT=0
for w in $LEVELS; do
  n=$(timeout 900 python3 "$ROOT/tests/advbot.py" "$ROOT/levels/$w.json" "/tmp/kl_bot_$w.json" | grep -c "'ok': True")
  TOT=$((TOT+n)); [ "$n" = "10" ] && ok "Bot $w 10/10" || bad "Bot $w $n/10"
done
out=$(timeout 300 python3 "$ROOT/tests/sweep.py" 2>&1 | tail -1); echo "$out" | grep -q "ERR none" && ok "Ekran taraması" || bad "Ekran taraması: $out"
out=$(timeout 300 python3 "$ROOT/tests/minitest.py" 2>&1 | tail -1); [ "$out" = "ERR []" ] && ok "Mini oyunlar" || bad "Mini oyunlar: $out"
out=$(timeout 300 python3 "$ROOT/tests/onlinetest.py" 2>&1); echo "$out" | grep -q "^ERR \[\]" && [ "$(echo "$out" | grep -c "'complete': True, 'title'")" -ge 4 ] && ok "Online (iki sekme)" || bad "Online: $(echo "$out" | tail -2)"
out=$(timeout 120 python3 "$ROOT/tests/hdtest.py" 2>&1 | grep HDSONUC); echo "$out" | grep -q "HDSONUC OK" && ok "Yeni görünüm (HD, PixiJS)" || bad "Yeni görünüm: $out"
if [ "${1:-}" != "hizli" ]; then
  n=$(cd "$ROOT/tests/s1audit" && timeout 590 python3 run.py 2>&1 | grep -c "bad 0 / 100"); [ "$n" = "12" ] && ok "Sezon 1 denetimi 12/12" || bad "Sezon 1 denetimi $n/12"
fi
echo -e "\n===== ÖZET =====$SUM"
exit $FAIL
