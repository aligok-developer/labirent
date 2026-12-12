import asyncio, os, re, sys, tempfile, shutil, threading, http.server, functools, socket
from playwright.async_api import async_playwright

"""Hız (L15): service worker ve sürüm uyumu.
1) Derleme: dist/index.html'de 12 haneli kl-surum meta etiketi var, dist/sw.js aynı sürümü taşıyor.
2) ?sw=1 ile açılan sayfa service worker'ı kurar; ikinci açılış service worker'dan gelir.
3) Ağ kapalıyken sayfa yine açılır (önbellekten), oyun ekranı çalışır, JS hatası yok.
4) Yeni sürüm yayınlanınca (sunucudaki sayfa ve sw.js değişir) ikinci açılışta yeni sürüm gelir.
5) Sürüm el sıkışması: arkadaş farklı sürüm bildirirse sayfa sunucudaki yeni sürümü önbelleğe yazar ve kendini yeniler."""
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DIST = os.path.join(ROOT, "dist")


def free_port():
    s = socket.socket(); s.bind(("127.0.0.1", 0)); p = s.getsockname()[1]; s.close(); return p


class Sessiz(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
    def end_headers(self):
        self.send_header("Cache-Control", "no-cache")
        super().end_headers()


def serve(d):
    port = free_port()
    srv = http.server.ThreadingHTTPServer(("127.0.0.1", port), functools.partial(Sessiz, directory=d))
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    return srv, port


def surum(html):
    m = re.search(r'<meta name="kl-surum" content="([0-9a-f]{12})">', html)
    return m and m.group(1)


async def yokla(pg, ifade, beklenen, sure=15):
    for _ in range(int(sure / .25)):
        try:
            if await pg.evaluate(ifade) == beklenen: return True
        except Exception:
            pass  # sayfa yenileniyor
        await pg.wait_for_timeout(250)
    return False


async def main():
    res = {}
    html = open(os.path.join(DIST, "index.html"), encoding="utf-8").read()
    sw = open(os.path.join(DIST, "sw.js"), encoding="utf-8").read()
    v1 = surum(html)
    res["meta_surum"] = bool(v1)
    res["sw_ayni_surum"] = bool(v1) and ('"%s"' % v1) in sw
    d = tempfile.mkdtemp(prefix="klsw_")
    shutil.copy(os.path.join(DIST, "index.html"), d); shutil.copy(os.path.join(DIST, "sw.js"), d)
    srv, port = serve(d)
    url = "http://127.0.0.1:%d/?sw=1" % port
    errs = []
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=os.environ.get("KL_BROWSER_PATH", "/usr/bin/google-chrome"), args=["--no-sandbox", "--mute-audio"])
        ctx = await b.new_context(viewport={"width": 1280, "height": 800}, locale="tr-TR")
        pg = await ctx.new_page()
        pg.on("pageerror", lambda e: errs.append(str(e)[:200]))
        await pg.goto(url)
        res["kayit"] = await pg.evaluate("""async()=>{for(let i=0;i<60;i++){const r=await navigator.serviceWorker.getRegistration();if(r&&r.active)return true;await new Promise(x=>setTimeout(x,200));}return false;}""")
        await pg.reload(); await pg.wait_for_timeout(600)
        res["ikinci_acilis_sw"] = await pg.evaluate("()=>!!navigator.serviceWorker.controller")
        res["ikinci_acilis_surum"] = await pg.evaluate("()=>document.querySelector('meta[name=kl-surum]').content") == v1
        # 3) ağ kapalı
        await ctx.set_offline(True)
        await pg.reload(); await pg.wait_for_timeout(800)
        res["cevrimdisi_acilis"] = await pg.evaluate("()=>document.title==='Labirent' && !!document.getElementById('pickDuo')")
        await pg.evaluate("()=>document.querySelectorAll('.overlay').forEach(o=>o.hidden=true)")
        await pg.evaluate("()=>document.getElementById('pickDuo').click()"); await pg.wait_for_timeout(700)
        res["cevrimdisi_ekran_gecisi"] = await pg.evaluate("()=>{const s=document.getElementById('screenCoop');return !!s&&!s.hidden}")
        await ctx.set_offline(False)
        # 4) yeni sürüm yayını: sayfa ve sw.js değişir
        v2 = "abcdef123456" if v1 != "abcdef123456" else "123456abcdef"
        open(os.path.join(d, "index.html"), "w", encoding="utf-8").write(html.replace(v1, v2))
        open(os.path.join(d, "sw.js"), "w", encoding="utf-8").write(sw.replace(v1, v2))
        await pg.reload(); await pg.wait_for_timeout(1500)   # bu açılış önbellekten (eski), arka planda yeni iner
        await pg.reload(); await pg.wait_for_timeout(800)
        res["yeni_surum_geldi"] = await pg.evaluate("()=>document.querySelector('meta[name=kl-surum]').content") == v2
        # 5) sürüm el sıkışması: sunucuda v3 var, sayfa v2; arkadaş v3 bildirir → sayfa v3'e yenilenir
        v3 = "fedcba654321"
        open(os.path.join(d, "index.html"), "w", encoding="utf-8").write(html.replace(v1, v3))
        await pg.evaluate("(v)=>window.klSurumDenetle(v)", v3)
        # sayfa kendini yeniler: sabit bekleme yerine yenileme bitene kadar yokla (yavaş makinede 2,5 sn yetmiyordu,
        # yenilenen sayfayı okumak "Execution context was destroyed" hatası veriyordu)
        res["el_sikisma_yeniledi"] = await yokla(pg, "()=>document.querySelector('meta[name=kl-surum]').content", v3)
        # aynı sürüm bildirilirse hiçbir şey olmaz
        await pg.wait_for_load_state("load")
        await pg.evaluate("(v)=>window.klSurumDenetle(v)", v3); await pg.wait_for_timeout(500)
        res["ayni_surumde_sessiz"] = await pg.evaluate("()=>document.querySelector('meta[name=kl-surum]').content") == v3
        # yerelde ?sw=1 olmadan kayıt yok (testler ve paketler etkilenmez)
        ctx2 = await b.new_context()
        pg2 = await ctx2.new_page()
        await pg2.goto("http://127.0.0.1:%d/" % port); await pg2.wait_for_timeout(2500)
        res["yerelde_kayit_yok"] = await pg2.evaluate("async()=>!(await navigator.serviceWorker.getRegistration())")
        await b.close()
    srv.shutdown()
    res["hata_yok"] = not errs
    for k, v in res.items(): print(k, v)
    if errs: print("errors", errs)
    print("SWTEST", "OK" if all(res.values()) else "FAIL")

asyncio.run(main())
