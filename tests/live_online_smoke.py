import asyncio, os, time
from playwright.async_api import async_playwright

URL = os.environ.get('KL_URL', 'https://aligok-developer.github.io/labirent/')
HOST_BROWSER = os.environ.get('KL_HOST_BROWSER_PATH', os.environ.get('KL_BROWSER_PATH', r'C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe'))
GUEST_BROWSER = os.environ.get('KL_GUEST_BROWSER_PATH', r'C:\Program Files\BraveSoftware\Brave-Browser\Application\brave.exe')

async def main():
    async with async_playwright() as p:
        host_browser = await p.chromium.launch(executable_path=HOST_BROWSER, args=['--no-sandbox'])
        guest_browser = await p.chromium.launch(executable_path=GUEST_BROWSER, args=['--no-sandbox'])
        host_ctx = await host_browser.new_context(viewport={'width': 390, 'height': 844})
        guest_ctx = await guest_browser.new_context(viewport={'width': 390, 'height': 844})
        host, guest = await host_ctx.new_page(), await guest_ctx.new_page()
        frames = {'host': [], 'guest': []}
        sent_frames = {'host': [], 'guest': []}
        for page, side in ((host, 'host'), (guest, 'guest')):
            page.on('websocket', lambda socket, side=side: (socket.on('framereceived', lambda data: frames[side].append(data)), socket.on('framesent', lambda data: sent_frames[side].append(data))))
        for page in (host, guest):
            await page.goto(URL, wait_until='networkidle')
            await page.locator('.overlay').evaluate_all('(xs)=>xs.forEach(x=>x.hidden=true)')
            await page.locator('#pickDuo').evaluate('(b)=>b.click()')
        await host.locator('.coop-ch[data-ch="bulut"]').click()
        await host.locator('#coopHost').click()
        await guest.wait_for_timeout(4000)
        code = await host.locator('.coop-code').inner_text()
        await guest.locator('#coopCode').fill(code)
        join_started = time.monotonic()
        await guest.locator('#coopJoin').click()
        for _ in range(30):
            await host.wait_for_timeout(500)
            host_status, guest_status = await host.locator('.coop-status').inner_text(), await guest.locator('.coop-status').inner_text()
            if 'Bağlandınız' in host_status and 'Bağlandınız' in guest_status: break
        if 'Bağlandınız' not in host_status or 'Bağlandınız' not in guest_status:
            raise RuntimeError('iki tarayıcı bağlanamadı: host=' + host_status + ' / guest=' + guest_status + ' / sent=' + repr(sent_frames) + ' / received=' + repr(frames))
        join_seconds = round(time.monotonic() - join_started, 2)
        overflow_browser = await p.chromium.launch(executable_path=HOST_BROWSER, args=['--no-sandbox'])
        overflow_page = await overflow_browser.new_page(viewport={'width': 390, 'height': 844})
        overflow_frames = {'sent': [], 'received': []}
        overflow_page.on('websocket', lambda socket: (socket.on('framesent', lambda data: overflow_frames['sent'].append(data)), socket.on('framereceived', lambda data: overflow_frames['received'].append(data))))
        await overflow_page.goto(URL, wait_until='networkidle')
        await overflow_page.locator('.overlay').evaluate_all('(xs)=>xs.forEach(x=>x.hidden=true)')
        await overflow_page.locator('#pickDuo').evaluate('(b)=>b.click()')
        await overflow_page.locator('#coopCode').wait_for(timeout=15000)
        await overflow_page.locator('#coopCode').fill(code)
        await overflow_page.locator('#coopJoin').click()
        overflow_error = ''
        for _ in range(30):
            if await overflow_page.locator('.coop-err').count():
                overflow_error = await overflow_page.locator('.coop-err').inner_text()
                break
            await overflow_page.wait_for_timeout(500)
        if 'dolu' not in overflow_error.lower():
            overflow_status = await overflow_page.locator('.coop-status').inner_text()
            raise RuntimeError('dolu oda açıklaması beklenmedik: status=' + overflow_status + ' error=' + overflow_error + ' frames=' + repr(overflow_frames))
        await overflow_browser.close()
        adv = host.locator('#coopAdv')
        if await adv.count() and await adv.is_visible():
            await adv.click()
        await host.wait_for_timeout(800)
        print('LIVE_ONLINE_SMOKE OK', code, 'latency=', join_seconds, 's', 'host=', host_status, 'guest=', guest_status, 'full-room=', overflow_error)
        await host_browser.close()
        await guest_browser.close()

asyncio.run(main())
