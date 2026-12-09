import asyncio, os
from playwright.async_api import async_playwright

URL = os.environ.get('KL_URL', 'https://aligok-developer.github.io/labirent/')

async def main():
    async with async_playwright() as p:
        browser = await p.chromium.launch(executable_path=os.environ.get('KL_BROWSER_PATH', 'msedge'), args=['--no-sandbox'])
        ctx = await browser.new_context(viewport={'width': 390, 'height': 844})
        host, guest = await ctx.new_page(), await ctx.new_page()
        for page in (host, guest):
            await page.goto(URL, wait_until='networkidle')
            await page.locator('.overlay').evaluate_all('(xs)=>xs.forEach(x=>x.hidden=true)')
            await page.locator('#pickDuo').evaluate('(b)=>b.click()')
        await host.locator('.coop-ch[data-ch="bulut"]').click()
        await host.locator('#coopHost').click()
        await guest.wait_for_timeout(4000)
        code = await host.locator('.coop-code').inner_text()
        await guest.locator('#coopCode').fill(code)
        await guest.locator('#coopJoin').click()
        for _ in range(12):
            await host.wait_for_timeout(1000)
            status = await host.locator('.coop-status').inner_text()
            if 'Bağlandınız' in status: break
        guest_status = await guest.locator('.coop-status').inner_text()
        if 'Bağlandınız' not in status:
            raise RuntimeError('host bağlantı durumu beklenmedik: ' + status + ' / guest: ' + guest_status)
        adv = host.locator('#coopAdv')
        if await adv.count() and await adv.is_visible():
            await adv.click()
        await host.wait_for_timeout(800)
        print('LIVE_ONLINE_SMOKE OK', code, status)
        await browser.close()

asyncio.run(main())
