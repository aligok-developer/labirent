import asyncio, os
from playwright.async_api import async_playwright

"""Kayıt taşıma testi (L5): eski sürümün kayıt anahtarındaki ilerleme yeni anahtara bir kez kopyalanır.
1) Yalnız eski kayıt varken: ayarlar ve karakter tarifleri yeni anahtarda, oyun eski ilerlemeyle açılır, eski kayıt silinmez.
2) Yeni kayıt zaten varsa eski kayıt onu ezmez.
3) Oyun bundan sonra yalnız yeni anahtara yazar."""
URL = os.environ.get("KL_URL", "http://127.0.0.1:8766/_kl_test.html")
OLD = "kalbiminLabirenti.genel.v1"  # icerik-izin: eski kayıt anahtarı (taşıma testi)
NEW = "labirent.kayit.v1"
BLANK = URL.rsplit("/", 1)[0] + "/kayit-test-bos-sayfa"  # aynı kökenden, oyun çalışmayan bir sayfa (404); "/" oyunun kendisini açar


async def main():
    res = {}; fails = []
    def check(name, cond):
        res[name] = cond
        if not cond: fails.append(name)
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=os.environ.get("KL_BROWSER_PATH", "/usr/bin/google-chrome"), args=["--no-sandbox", "--mute-audio"])
        ctx = await b.new_context(viewport={"width": 390, "height": 844}, locale="tr-TR")
        pg = await ctx.new_page(); errs = []
        pg.on("pageerror", lambda e: errs.append(str(e)))
        # 1) yalnız eski kayıt (eski sürümü oynamış, yeni sürümü ilk kez açan oyuncu)
        await pg.goto(BLANK)
        await pg.evaluate("""([o])=>{localStorage.clear();
          localStorage.setItem(o, JSON.stringify({mode:'hard', lang:'tr', controls:'pad'}));
          localStorage.setItem(o+'.skins.r', JSON.stringify({bulut:{hair:'bun', hairC:'#123456'}}));
          localStorage.setItem(o+'.editor', JSON.stringify({maps:[]}));}""", [OLD])
        await pg.goto(URL); await pg.wait_for_timeout(800)
        st = await pg.evaluate("""([o,n])=>({mode:__kl.store.mode, controls:__kl.store.controls,
          nw:!!localStorage.getItem(n), skins:localStorage.getItem(n+'.skins.r'), ed:!!localStorage.getItem(n+'.editor'),
          oldKept:!!localStorage.getItem(o) && !!localStorage.getItem(o+'.skins.r')})""", [OLD, NEW])
        res['migrated'] = st
        check('old_progress_loaded', st['mode'] == 'hard' and st['controls'] == 'pad')
        check('keys_copied', st['nw'] and st['ed'] and st['skins'] and '#123456' in st['skins'])
        check('old_kept', st['oldKept'])
        # 3) yeni yazımlar yalnız yeni anahtara
        await pg.evaluate("()=>{__kl.setMode('medium');}")
        await pg.wait_for_timeout(200)
        wr = await pg.evaluate("([o,n])=>({n:JSON.parse(localStorage.getItem(n)).mode, o:JSON.parse(localStorage.getItem(o)).mode})", [OLD, NEW])
        res['writes'] = wr
        check('writes_new_key_only', wr['n'] == 'medium' and wr['o'] == 'hard')
        # 2) yeni kayıt varken eski kayıt ezmez
        await pg.goto(BLANK)
        await pg.evaluate("""([o,n])=>{localStorage.clear(); localStorage.setItem(n, JSON.stringify({mode:'easy'})); localStorage.setItem(o, JSON.stringify({mode:'hard'}));}""", [OLD, NEW])
        await pg.goto(URL); await pg.wait_for_timeout(800)
        keep = await pg.evaluate("()=>__kl.store.mode")
        res['no_overwrite'] = keep
        check('new_save_not_overwritten', keep == 'easy')
        await pg.evaluate("()=>localStorage.clear()")
        await b.close()
        res['errors'] = errs
        check('no_page_errors', not errs)
    for k, v in res.items(): print(k, v)
    print("KAYITSONUC OK" if not fails else "KAYITSONUC FAIL " + ",".join(fails))

asyncio.run(main())
