"""Kampanya atlası: sezonsuz 1–200 görünümü ve başarıyla açılan bölüm ilerlemesi."""
import asyncio
import functools
import http.server
import os
import threading

from playwright.async_api import async_playwright

ROOT = os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
BROWSER = os.environ.get("KL_BROWSER_PATH")


def start_server():
    dist = os.path.join(ROOT, "dist")
    handler = functools.partial(http.server.SimpleHTTPRequestHandler, directory=dist)
    server = http.server.ThreadingHTTPServer(("127.0.0.1", 0), handler)
    threading.Thread(target=server.serve_forever, daemon=True).start()
    return server, f"http://127.0.0.1:{server.server_address[1]}/_kl_test.html"


async def main():
    server, url = start_server()
    async with async_playwright() as playwright:
        launch = {"args": ["--no-sandbox", "--mute-audio"]}
        if BROWSER and os.path.exists(BROWSER):
            launch["executable_path"] = BROWSER
        elif os.path.exists("/usr/bin/google-chrome"):
            launch["executable_path"] = "/usr/bin/google-chrome"
        browser = await playwright.chromium.launch(**launch)
        page = await browser.new_page(viewport={"width": 390, "height": 844})
        errors = []
        page.on("pageerror", lambda error: errors.append(str(error)))
        await page.goto(url)
        await page.wait_for_timeout(300)

        result = await page.evaluate("""() => {
          const s = __kl.store;
          s.lang = "tr";
          s.progress.easy = {unlocked:1, stars:{}, best:{}, recent:[]};
          s.adv = {stars:{}, best:{}};
          s.coop = {unlocked:1, stars:{}};
          s.story = true;
          __kl.setAllLevelsOpen(false);
          __kl.levels();
          const state = () => ({
            worlds: document.querySelectorAll('.world-band').length,
            nodes: document.querySelectorAll('.map-node').length,
            hasSeasons: Boolean(document.querySelector('#seasonTabs')),
            level1Disabled: document.querySelector('.map-node').disabled,
            level2Disabled: document.querySelectorAll('.map-node')[1].disabled,
            level101Disabled: document.querySelectorAll('.map-node')[100].disabled,
            title: document.querySelector('#levelsTitle').textContent,
            starsTotal: document.querySelector('#starTotal').textContent,
            atlasBeat: document.querySelector('#atlasJournal').dataset.beat,
            atlasText: document.querySelector('#atlasJournalText').textContent,
            atlasSteps: document.querySelectorAll('#atlasJournalTrail span').length,
            atlasFits: document.querySelector('#atlasJournal').scrollWidth <= document.querySelector('#atlasJournal').clientWidth,
            backdrop: getComputedStyle(document.querySelector('.world-band'), '::before').backgroundImage,
            sealLabels: [...document.querySelectorAll('.wb-seal-btn')].filter(b => /mühür|🔒|🔐|🔏/i.test((b.textContent || '') + (b.getAttribute('aria-label') || ''))).map(b => (b.textContent || '') + '|' + (b.getAttribute('aria-label') || ''))
          });
          const start = state();
          for (let l = 1; l < 25; l++) s.progress.easy.stars[l] = 1;
          s.progress.easy.unlocked = 25;
          __kl.levels();
          const at25 = document.querySelector('#atlasJournal').dataset.beat;
          s.progress.easy = {unlocked:1, stars:{}, best:{}, recent:[]};
          __kl.levels();
          __kl.adv(101);
          const deniedBefore100 = !__kl.game;
          __kl.start(1);
          __kl.ui.finish(true);
          const level2Unlocked = s.progress.easy.unlocked === 2;
          s.progress.easy.stars[100] = 1;
          s.progress.easy.unlocked = 100;
          __kl.levels();
          const after100 = {
            level101Disabled: document.querySelectorAll('.map-node')[100].disabled,
            level102Disabled: document.querySelectorAll('.map-node')[101].disabled,
            atlasBeat: document.querySelector('#atlasJournal').dataset.beat
          };
          __kl.adv(102);
          const level102Denied = !__kl.game;
          __kl.adv(101);
          const level101Started = Boolean(__kl.game && __kl.game.adv && __kl.game.adv.level === 101);
          __kl.ui.finish(true);
          __kl.levels();
          const after101 = {
            level101Disabled: document.querySelectorAll('.map-node')[100].disabled,
            level102Disabled: document.querySelectorAll('.map-node')[101].disabled,
            level102Current: document.querySelectorAll('.map-node')[101].classList.contains('is-current'),
            atlasBeat: document.querySelector('#atlasJournal').dataset.beat
          };
          for (let l = 101; l <= 200; l++) s.adv.stars[l] = 1;
          __kl.levels();
          const endingBeat = document.querySelector('#atlasJournal').dataset.beat;
          s.story = false;
          __kl.levels();
          const storyOffHidesJournal = document.querySelector('#atlasJournal').hidden;
          s.story = true;
          __kl.coop(1, 39);
          __kl.ui.finish(true);
          document.querySelector('#resLevels').click();
          const coopJournalHidden = document.querySelector('#atlasJournal').hidden;
          return {start, at25, deniedBefore100, level2Unlocked, after100, level102Denied, level101Started, after101, endingBeat, storyOffHidesJournal, coopJournalHidden};
        }""")
        await browser.close()
    server.shutdown()

    assert not errors, "browser errors: " + repr(errors[:3])
    assert result["start"]["worlds"] == 20, result
    assert result["start"]["nodes"] == 200, result
    assert not result["start"]["hasSeasons"], result
    assert not result["start"]["level1Disabled"] and result["start"]["level2Disabled"], result
    assert result["start"]["level101Disabled"], result
    assert result["start"]["title"] == "Yıldız Atlası", result
    assert result["start"]["starsTotal"] == "★ 0/600", result
    assert result["start"]["atlasBeat"] == "opening", result
    assert "ilk yıldız söndü" in result["start"]["atlasText"], result
    assert result["start"]["atlasSteps"] == 11 and result["start"]["atlasFits"], result
    assert "radial-gradient" in result["start"]["backdrop"], result
    assert result["at25"] == "level25", result
    assert not result["start"]["sealLabels"], result
    assert result["deniedBefore100"], result
    assert result["level2Unlocked"], result
    assert result["after100"] == {"level101Disabled": False, "level102Disabled": True, "atlasBeat": "level101"}, result
    assert result["level102Denied"] and result["level101Started"], result
    assert result["after101"] == {"level101Disabled": False, "level102Disabled": False, "level102Current": True, "atlasBeat": "level101"}, result
    assert result["endingBeat"] == "ending" and result["storyOffHidesJournal"] and result["coopJournalHidden"], result
    print("KAMPANYASONUC OK · 20 dünya/200 bölüm · sıralı açılma · olay günlüğü · atlas atmosferi")


asyncio.run(main())
