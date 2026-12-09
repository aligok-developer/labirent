"""Faz G veri ve çözücü kabul denetimi."""
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
levels = json.loads((ROOT / "levels" / "levels.json").read_text(encoding="utf-8"))
assert "@" in "".join(levels["164"]["map"]), "rüzgâr öğreticisi eksik"
for k in ("164", "168", "170"):
    assert levels[k]["macro"], (k, "rüzgâr makrosu eksik")
assert "V" not in "".join(levels["188"]["map"] + levels["189"]["map"] + levels["190"]["map"]), "mevcut bölümler bozuldu"
for k in ("188", "189", "190", "191", "196", "200"):
    assert levels[k]["macro"], (k, "öğretici/final makrosu eksik")
src = (ROOT / "src" / "sa_adventure.js").read_text(encoding="utf-8")
assert "advRotatePortals" in src and "adv_dash" in src and "ADV_LOCAL_BELT" in src
print("GFAZ OK")
