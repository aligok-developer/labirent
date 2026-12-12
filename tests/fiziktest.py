"""Fizik çözücü ve anti-kolay üretim regresyon testi (Faz L7).
Yatay buz kaymasında dikey dönüş kaçırma, lav-buz çakışması, kapı dibi anahtar
ve labirentin çeyreğine gelmeden erken bitiş hatalarının kapalı olduğunu doğrular."""
import asyncio, json, os
from playwright.async_api import async_playwright

URL = os.environ.get("KL_URL", "file:///" + os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "dist", "_kl_test.html")).replace("\\", "/"))
BROWSER = os.environ.get("KL_BROWSER_PATH", "/usr/bin/google-chrome")

TEST_JS = r"""async () => {
  const errs = [];
  const check = (name, cond, detail) => { if (!cond) errs.push({ name, detail }); };

  // 1) Yatay buz kavşakta iken dikeydeki kalbe asla dönülememesi → çözücü bunu reddetmeli
  const g1 = Array.from({ length: 9 }, () => Array(9).fill(1));
  for (let x = 1; x <= 7; x++) g1[4][x] = 0;
  g1[3][4] = 0; g1[2][4] = 0; g1[1][4] = 0; // dikeyde hedef kolu (4,1)
  const iceObj = { "2,4": { type: "ice" }, "3,4": { type: "ice" }, "4,4": { type: "ice" }, "5,4": { type: "ice" }, "6,4": { type: "ice" } };
  const pIceJunc = __kl.verifyPhysics(g1, { x: 1, y: 4 }, { x: 4, y: 1 }, iceObj, false, "easy");
  check("ice_junction_rejected", !pIceJunc.solvable && pIceJunc.issues.some(i => i.startsWith("hazard-on-junction:ice")), pIceJunc);

  // 2) Bitişiğinde lav olan buz → reddedilmeli
  const g2 = Array.from({ length: 9 }, () => Array(9).fill(1));
  for (let x = 1; x <= 7; x++) g2[4][x] = 0;
  const iceLavaObj = { "2,4": { type: "ice" }, "3,4": { type: "ice" }, "4,4": { type: "lava" } };
  const pIceLava = __kl.verifyPhysics(g2, { x: 1, y: 4 }, { x: 7, y: 4 }, iceLavaObj, false, "easy");
  check("ice_next_to_lava_rejected", !pIceLava.solvable && pIceLava.issues.some(i => i.startsWith("ice-adjacent-hazard:lava")), pIceLava);

  // 3) Kapanmış (duvarla ayrılmış) anahtar-kapı → çözücü reddetmeli
  const g3 = Array.from({ length: 9 }, () => Array(9).fill(1));
  for (let x = 1; x <= 7; x++) g3[4][x] = 0;
  const lockedObj = { "4,4": { type: "gate", open: false, c: "red" }, "6,4": { type: "key", c: "red" } };
  const pLock = __kl.verifyPhysics(g3, { x: 1, y: 4 }, { x: 7, y: 4 }, lockedObj, false, "easy");
  check("key_behind_gate_rejected", !pLock.solvable && pLock.issues.includes("goal-unreachable"), pLock);

  // 4) Geçerli buz + dikey dönüş (kavşak sonrası güvenli iniş karosu) → geçilebilir olmalı
  const iceSafeObj = { "2,4": { type: "ice" }, "3,4": { type: "ice" } }; // (4,4) düz zemin → 1 hamlede kayıp durulur + 3 adım yukarı = 4 hamle
  const pSafe = __kl.verifyPhysics(g1, { x: 1, y: 4 }, { x: 4, y: 1 }, iceSafeObj, false, "easy");
  check("safe_ice_before_turn_solvable", pSafe.solvable && pSafe.issues.length === 0 && pSafe.minSteps === 4, pSafe);

  // 5) Gerçek oyunda buzun ucunda lav varken Bulut lavın üstüne düşmeden önce durmalı (özel editör güvenliği)
  __kl.start(1);
  const gm = __kl.game;
  gm.size = 9;
  gm.grid = g2;
  gm.start = { x: 1, y: 4 };
  gm.goal = { x: 7, y: 4 };
  gm.player = { x: 1, y: 4 };
  gm.prevCell = { x: 1, y: 4 };
  gm.objects = { "2,4": { type: "ice" }, "3,4": { type: "ice" }, "4,4": { type: "lava" } };
  gm.vents = []; gm.wisps = []; gm.shadows = [];
  gm.duo = false; gm.ctx = 0; gm.heroes = [{ type: "bulut", skin: "bulut", x: 1, y: 4, wet: 0, facing: "right" }];
  gm.explored = Array.from({ length: 9 }, () => Array(9).fill(true));
  __kl.move(1, 0);
  check("runtime_ice_stops_before_lava", gm.player.x === 3 && gm.player.y === 4, { player: gm.player });

  // 6) Üretim kalite standartları denetimi (300 rastgele bölüm: erken bitiş, kapı dibi anahtar ve fizik sıkışması yok)
  const expectedMin = { easy: 18, medium: 22, hard: 26 };
  let checked = 0;
  for (const coop of [false, true]) {
    for (const mode of ["easy", "medium", "hard"]) {
      for (let i = 0; i < 50; i++) {
        const level = 3 + ((i * 2) % 98);
        const seed = 70001 + i * 3571 + (coop ? 911 : 0) + (mode === "hard" ? 31 : 0);
        const r = __kl.inspectStage(level, seed, mode, coop);
        const q = r && r.quality;
        checked++;
        if (!q || !q.ok) { errs.push({ name: "stage_quality", level, mode, coop, seed, issues: q && q.issues }); break; }
        if (q.pathLength < expectedMin[mode]) { errs.push({ name: "too_short", level, mode, len: q.pathLength }); break; }
        if (q.pathTurns < 5) { errs.push({ name: "few_turns", level, mode, turns: q.pathTurns }); break; }
        if (q.minKeyGateGap !== null && (q.minKeyGateGap < 5 || q.minKeyGateBfsDist < 7 || q.minKeyGateManhattan < 3)) {
          errs.push({ name: "close_key", level, mode, q }); break;
        }
        if (q.minLeverDoorGap !== null && (q.minLeverDoorGap < 5 || q.minLeverDoorBfsDist < 7)) {
          errs.push({ name: "close_lever", level, mode, q }); break;
        }
        if (!q.offPathAllKeys || !q.physicsSolvable || (q.physicsIssues && q.physicsIssues.length)) {
          errs.push({ name: "physics_or_onpath", level, mode, q }); break;
        }
      }
    }
  }
  return { checked, errs };
}"""

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=BROWSER, args=["--no-sandbox", "--mute-audio"])
        pg = await b.new_page()
        await pg.goto(URL, wait_until="domcontentloaded", timeout=30000)
        res = await pg.evaluate(TEST_JS)
        print(json.dumps(res, ensure_ascii=False))
        ok = not res["errs"] and res["checked"] == 300
        print("FIZIKTEST", "OK" if ok else "HATA")
        await b.close()
        raise SystemExit(0 if ok else 1)

asyncio.run(main())
