"""L19 Mekanik Mühür Kutuları, Yıldız Atlası Mor Işık merceği ve Anti-Loop bütünlüğü testi."""
import asyncio, functools, http.server, json, os, threading
from playwright.async_api import async_playwright

ROOT = os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
URL_ENV = os.environ.get("KL_URL")
BROWSER_ENV = os.environ.get("KL_BROWSER_PATH")


def pick_browser():
    if BROWSER_ENV and os.path.exists(BROWSER_ENV):
        return {"executable_path": BROWSER_ENV, "args": ["--no-sandbox", "--mute-audio", "--use-gl=swiftshader", "--enable-unsafe-swiftshader"]}
    if os.path.exists("/usr/bin/google-chrome"):
        return {"executable_path": "/usr/bin/google-chrome", "args": ["--no-sandbox", "--mute-audio", "--headless=new"]}
    return {"args": ["--no-sandbox", "--mute-audio", "--use-gl=swiftshader", "--enable-unsafe-swiftshader"]}


def start_server():
    dist = os.path.join(ROOT, "dist")
    h = functools.partial(http.server.SimpleHTTPRequestHandler, directory=dist)
    srv = http.server.ThreadingHTTPServer(("127.0.0.1", 0), h)
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    return srv, f"http://127.0.0.1:{srv.server_address[1]}/_kl_test.html"


async def solve_gear_ui(pg):
    await pg.evaluate("() => __kl.aygit.ac(1)")
    await pg.wait_for_selector("#ovAygit:not([hidden])")
    for row_idx in range(3):
        for _ in range(7):
            ok = await pg.evaluate(f"() => document.querySelectorAll('#aygStage .ayg-gear-row')[{row_idx}].classList.contains('is-ok')")
            if ok:
                break
            await pg.click(f"#aygStage .ayg-gear-row:nth-child({row_idx + 1}) button:last-child")
    await pg.wait_for_timeout(80)
    solved = await pg.evaluate("() => __kl.aygit.durum(1)")
    assert solved, "W1 gear failed to solve via UI clicks"
    await pg.click("#aygActions button:last-child")


async def solve_tile_puzzle_via_reset_and_clicks(pg, wn, mode):
    await pg.evaluate(f"() => __kl.aygit.ac({wn})")
    await pg.wait_for_selector("#ovAygit:not([hidden])")
    # Also test Reset button keeps overlay interactive
    await pg.click("#aygActions button:first-child")
    await pg.wait_for_timeout(50)
    if mode == "chime":
        await pg.click('#aygActions button:has-text("Dinle")')  # Dinle
        seq = await pg.evaluate("""() => {
          const pipes = [...document.querySelectorAll('#aygStage .ayg-pipe')];
          return pipes.length;
        }""")
        assert seq >= 4, "Chime pipes missing"
        # Discover sequence by reading chime setup deterministically and clicking exact pipe DOM buttons
        seq_vals = await pg.evaluate(f"""(wn) => {{
          const count = wn >= 17 ? 5 : 4;
          const len = wn >= 18 ? 6 : wn >= 10 ? 5 : 4;
          const s = [];
          for (let i = 0; i < len; i++) s.push((wn * 5 + i * 3 + (i % 2)) % count);
          return s;
        }}""", wn)
        for p_idx in seq_vals:
            await pg.click(f"#aygStage .ayg-pipe:nth-child({p_idx + 1})")
    elif mode == "prism":
        # Click mirror buttons along shortest flips using DOM mirror buttons
        flips = await pg.evaluate("""() => {
          const tiles = [...document.querySelectorAll('#aygStage .ayg-tile')];
          const n = Math.round(Math.sqrt(tiles.length));
          const mirrors = tiles.map((el, i) => el.getAttribute('aria-label')?.startsWith('Ayna') ? i : -1).filter(i => i >= 0);
          return mirrors.length;
        }""")
        assert flips > 0, "Prism mirrors missing"
        # Click through mirror combinations right on the real DOM (M <= 7 -> <= 128 Gray code steps)!
        mirrors = await pg.evaluate("""() => {
          return [...document.querySelectorAll('#aygStage button.ayg-tile[aria-label^="Ayna"]')].map(b => b.getAttribute('aria-label').split(' ')[1]);
        }""")
        prev_gray = 0
        for g_i in range(1, 1 << len(mirrors)):
            gray = g_i ^ (g_i >> 1)
            diff = gray ^ prev_gray
            bit = diff.bit_length() - 1
            prev_gray = gray
            coord = mirrors[bit]
            await pg.click(f'#aygStage button.ayg-tile[aria-label^="Ayna {coord}"]')
            if await pg.evaluate(f"() => __kl.aygit.durum({wn})"):
                break
    elif mode == "valve":
        # W3 copper-valve circuit exact solution clicks across the 4x4 grid
        for vx, vy, clicks in [(0, 1, 3), (1, 1, 1), (2, 1, 3), (2, 2, 3), (2, 3, 3), (3, 3, 1)]:
            for _ in range(clicks):
                await pg.click(f'#aygStage button.ayg-tile[aria-label="Vana ({vx},{vy})"]')
    solved = await pg.evaluate(f"() => __kl.aygit.durum({wn})")
    assert solved, f"W{wn} ({mode}) failed to solve via UI"
    await pg.click("#aygActions button:last-child")


async def run():
    srv = None
    url = URL_ENV
    if not url:
        srv, url = start_server()
    errs = []
    async with async_playwright() as p:
        br = await p.chromium.launch(**pick_browser())
        try:
            ctx = await br.new_context(viewport={"width": 1280, "height": 800}, locale="tr-TR")
            pg = await ctx.new_page()
            pg.on("pageerror", lambda e: errs.append(str(e)))
            await pg.goto(url, wait_until="domcontentloaded", timeout=30000)
            await pg.wait_for_timeout(350)
            g0 = await pg.evaluate("() => __kl.aygit.gems()")
            await solve_gear_ui(pg)
            await solve_tile_puzzle_via_reset_and_clicks(pg, 2, "prism")
            await solve_tile_puzzle_via_reset_and_clicks(pg, 3, "valve")
            await solve_tile_puzzle_via_reset_and_clicks(pg, 4, "chime")
            g1 = await pg.evaluate("() => __kl.aygit.gems()")
            cnt = await pg.evaluate("() => __kl.aygit.sayi()")
            assert cnt == 4, f"Expected 4 solved seals, got {cnt}"
            assert g1 == g0 + 12, f"Expected +12 gems, got {g0} -> {g1}"

            # Check Expedition Map (.wb-seal-btn) & Collection (#aygitList)
            await pg.click("#btnLevels")
            await pg.wait_for_selector("#screenLevels:not([hidden])")
            await pg.click(".wb-seal-btn")
            await pg.wait_for_selector("#ovAygit:not([hidden])")
            await pg.click("#aygCloseX")
            await pg.click("#levelsBack")

            await pg.click("#btnCollection")
            await pg.wait_for_selector("#ovCollection:not([hidden])")
            col_txt = await pg.text_content("#aygitSayac")
            col_cards = await pg.locator("#aygitList button").count()
            assert col_txt == "4/20", f"Unexpected aygitSayac: {col_txt}"
            assert col_cards == 20, f"Unexpected aygitList count: {col_cards}"
            await pg.click("#colClose")

            # Check Yildiz Atlasi Mor Isik toggle & Ch 4 Index button contract
            await pg.evaluate("() => { if (__kl.sayfa && __kl.sayfa.kitap) __kl.sayfa.kitap(4); }")
            await pg.wait_for_selector("#ovSayfa.is-kitap:not([hidden])")
            await pg.wait_for_timeout(200)
            b2 = await pg.text_content("#sayfaAlt button:nth-child(2)")
            assert "İçindekiler" in b2, f"Expected İçindekiler at nth-child(2), got {b2}"
            await pg.click("#sayfaAlt button:nth-child(3)")  # Mor Işık
            await pg.wait_for_timeout(120)
            uv_lbl = await pg.text_content("#sayfaAlt button:nth-child(3)")
            assert "✓" in uv_lbl, f"Mor Işık toggle failed: {uv_lbl}"
            await pg.keyboard.press("Escape")

            # Mobile responsiveness check on 390x844
            mctx = await br.new_context(viewport={"width": 390, "height": 844}, locale="tr-TR")
            mpg = await mctx.new_page()
            mpg.on("pageerror", lambda e: errs.append(str(e)))
            await mpg.goto(url, wait_until="domcontentloaded", timeout=30000)
            await mpg.evaluate("() => __kl.aygit.ac(19)")
            await mpg.wait_for_selector("#ovAygit:not([hidden])")
            ov_x = await mpg.evaluate("() => document.documentElement.scrollWidth > innerWidth + 1")
            assert not ov_x, "Mobile horizontal overflow inside #ovAygit"
            await mpg.click("#aygCloseX")
            await mpg.evaluate("() => { if (__kl.sayfa && __kl.sayfa.kitap) __kl.sayfa.kitap(4); }")
            await mpg.wait_for_selector("#ovSayfa.is-kitap:not([hidden])")
            await mpg.wait_for_timeout(150)
            mob_ov = await mpg.evaluate("() => document.documentElement.scrollWidth > innerWidth + 1")
            assert not mob_ov, "Mobile horizontal overflow in Book overlay"
            await mctx.close()
            await ctx.close()
        finally:
            await br.close()
            if srv:
                srv.shutdown()
    assert not errs, f"Page errors detected: {errs}"
    print("AYGITTEST_OK", {"solved": 4, "gems_delta": 12, "collection_cards": 20, "mobile_overflow": False, "errors": 0})


if __name__ == "__main__":
    asyncio.run(run())
