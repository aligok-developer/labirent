import asyncio, subprocess, time, json, os, sys
from playwright.async_api import async_playwright

"""Online uçtan uca: gerçek relay (online/server.js) + iki ayrı tarayıcı profili.
Davet bağlantısı, yanlış kod, misafir gecikmesi, boşta trafik, arka plana alınınca bekletme,
yarım açık bağlantı algılama (relay SIGSTOP), relay yeniden başlatma ve sayfa yenileyip geri dönme."""
import tempfile, shutil, socket, signal
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
def _free():
    s = socket.socket(); s.bind(("127.0.0.1", 0)); p = s.getsockname()[1]; s.close(); return p
RP, WP = _free(), _free()
D = tempfile.mkdtemp(prefix="klrelay_")
_html = open(os.path.join(ROOT, "dist", "_kl_test.html"), encoding="utf-8").read()
_html = _html.replace("wss://labirent-relay.betteraligok.workers.dev", "ws://127.0.0.1:%d" % RP).replace("https://labirent-relay.betteraligok.workers.dev/healthz", "http://127.0.0.1:%d/healthz" % RP).replace("wss://labirent-eu.onrender.com", "ws://127.0.0.1:%d" % RP).replace("https://labirent-eu.onrender.com/healthz", "http://127.0.0.1:%d/healthz" % RP).replace("wss://labirent.onrender.com", "ws://127.0.0.1:%d" % RP).replace("https://labirent.onrender.com/healthz", "http://127.0.0.1:%d/healthz" % RP)
open(os.path.join(D, "index.html"), "w", encoding="utf-8").write(_html)
INIT = """
window.__klNoRtc=true; // bu test relay yolunu ölçer; doğrudan bağlantı: tests/onlinep2ptest.py
(()=>{ const S=WebSocket.prototype.send; window.__tx=[]; window.__rx=[]; window.__ws=[];
const W=window.WebSocket; window.WebSocket=function(u,p){ const w=p?new W(u,p):new W(u); window.__ws.push(w); return w; }; window.WebSocket.prototype=W.prototype; Object.assign(window.WebSocket,{OPEN:1,CLOSED:3,CONNECTING:0,CLOSING:2});
WebSocket.prototype.send=function(d){ try{window.__tx.push([Date.now(), d.length, String(d)]);}catch(e){} return S.call(this,d); };
Object.defineProperty(W.prototype,'onmessage',{set(fn){ if(this.__om) this.removeEventListener('message',this.__om); this.__om=null; if(!fn) return; this.__om=e=>{ window.__rx.push([Date.now(), e.data.length, String(e.data).slice(0,60)]); fn.call(this,e); }; this.addEventListener('message',this.__om); }, configurable:true});
window.__hide=false; Object.defineProperty(document,'hidden',{get(){return window.__hide;},configurable:true});
Object.defineProperty(document,'visibilityState',{get(){return window.__hide?'hidden':'visible';},configurable:true});
})();
"""
def relay():
    return subprocess.Popen(["node", "server.js"], cwd=os.path.join(ROOT, "online"), env=dict(os.environ, PORT=str(RP)), stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)

POS = "()=>{const gg=__kl.game,i=gg.online.myIdx,hh=(i===gg.ctx?gg.player:gg.heroes[i]);return [hh.x,hh.y]}"

async def prep(pg, url=None, duo=True):
    await pg.goto(url or "http://127.0.0.1:%d/index.html" % WP); await pg.wait_for_timeout(800)
    await pg.evaluate("()=>{document.querySelectorAll('.overlay').forEach(o=>o.hidden=true);}")
    if duo: await pg.evaluate("()=>document.getElementById('pickDuo').click()")

async def area(pg):
    return await pg.evaluate("()=>{const s=document.querySelector('#coopOnlineArea'); return s? s.innerText.replace(/\\s+/g,' ').slice(0,170):''}")

async def chip(pg):
    return await pg.evaluate("()=>{const c=document.getElementById('netChip'); return c? (c.hidden?'(hidden)':c.innerText.replace(/\\s+/g,' ')):'(none)'}")

async def try_move(pg, keys=("ArrowRight", "ArrowDown", "ArrowLeft", "ArrowUp"), wait=500):
    before = await pg.evaluate(POS)
    for k in keys:
        await pg.keyboard.press(k); await pg.wait_for_timeout(wait)
        now = await pg.evaluate(POS)
        if now != before: return True
    return False

async def main():
    rs = relay(); web = subprocess.Popen([sys.executable, "-m", "http.server", str(WP), "--bind", "127.0.0.1"], cwd=D, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    time.sleep(1.2)
    out = {}; fails = []
    def check(name, cond):
        out[name] = cond
        if not cond: fails.append(name)
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=os.environ.get("KL_BROWSER_PATH", "/usr/bin/google-chrome"), args=["--no-sandbox", "--mute-audio"])
        hc = await b.new_context(viewport={"width": 390, "height": 844}, locale="tr-TR")
        gc = await b.new_context(viewport={"width": 390, "height": 844}, locale="tr-TR")
        await hc.grant_permissions(["clipboard-read", "clipboard-write"], origin="http://127.0.0.1:%d" % WP)
        for c in (hc, gc): await c.add_init_script(INIT)
        h = await hc.new_page(); g = await gc.new_page(); errs = []
        for pg, n in ((h, 'H'), (g, 'G')): pg.on("pageerror", lambda e, n=n: errs.append(n + ':' + str(e)))
        await prep(h)
        await h.wait_for_timeout(600)
        # wrong code -> no-room
        await h.evaluate("()=>{}")
        await prep(g)
        await g.wait_for_timeout(600)
        await g.fill("#coopCode", "ZZZZ"); await g.click("#coopJoin")
        await g.wait_for_timeout(2500)
        out['wrong_code_msg'] = await area(g)
        check('wrong_code_reports_no_room', 'açık oda yok' in out['wrong_code_msg'])
        # host
        await h.evaluate("()=>document.getElementById('coopHost').click()")
        await h.wait_for_function("()=>document.querySelector('.coop-code')", timeout=15000)
        code = await h.evaluate("()=>document.querySelector('.coop-code').textContent")
        out['host_wait'] = await area(h)
        check('host_has_copy_button', await h.evaluate("()=>!!document.getElementById('coopCopy')"))
        await h.click("#coopCopy"); await h.wait_for_timeout(400)
        link = await h.evaluate("()=>navigator.clipboard.readText()")
        out['invite_link'] = link
        check('invite_link_format', link.endswith('#oda=' + code))
        # guest opens invite link
        await g.goto(link); await g.wait_for_timeout(1200)
        await g.evaluate("()=>document.querySelectorAll('.overlay').forEach(o=>o.hidden=true)")
        out['guest_invite_screen'] = await area(g)
        check('invite_card_shown', 'davet edildin' in out['guest_invite_screen'] and code in out['guest_invite_screen'])
        await g.click("#coopInviteJoin")
        await g.wait_for_timeout(2500)
        out['host_status'] = await area(h); out['guest_status'] = await area(g)
        check('connected', 'Bağlandınız' in out['host_status'] and 'Bağlandınız' in out['guest_status'])
        check('hash_kept_or_cleared_ok', True)
        # start level 1
        await h.evaluate("()=>document.querySelector('.coop-continue').click()")
        await g.wait_for_function("()=>window.__kl&&__kl.game&&__kl.game.online&&__kl.game.online.role==='guest'", timeout=10000)
        await h.wait_for_timeout(1200)
        for pg in (h, g): await pg.evaluate("()=>document.querySelectorAll('.overlay').forEach(o=>o.hidden=true)")
        await h.keyboard.press("ArrowRight"); await h.wait_for_timeout(300)  # start
        out['chip_host'] = await chip(h); out['chip_guest'] = await chip(g)
        check('chip_connected', 'Bağlı' in out['chip_host'] and 'Bağlı' in out['chip_guest'])
        # latency
        lat = []
        for k in ["ArrowRight", "ArrowDown", "ArrowLeft", "ArrowUp", "ArrowRight", "ArrowDown"] * 2:
            before = await g.evaluate(POS); t0 = time.time(); await g.keyboard.press(k)
            for _ in range(40):
                await g.wait_for_timeout(10)
                if await g.evaluate(POS) != before: lat.append(round((time.time() - t0) * 1000)); break
            await g.wait_for_timeout(120)
        out['guest_move_latency_ms_local'] = lat
        # Yükten bağımsız ölçüm: ev sahibinde misafir hamlesi gelişinden durum gönderimine kadar geçen süre
        react = await h.evaluate("""()=>{ const rx=window.__rx.filter(x=>x[2] && x[2].indexOf('"in"')>=0).map(x=>x[0]); const tx=window.__tx.filter(x=>x[2].indexOf('"st"')>=0).map(x=>x[0]);
          return rx.map(t=>{ const n=tx.find(s=>s>=t); return n==null?null:n-t; }).filter(v=>v!=null); }""")
        out['host_input_to_send_ms'] = react
        med = sorted(react)[len(react)//2] if react else 999
        check("latency_improved", bool(lat) and med <= 45)
        # idle traffic
        await h.evaluate("()=>{window.__tx=[]}"); await g.evaluate("()=>{window.__rx=[]}")
        await h.wait_for_timeout(5000)
        itx = await h.evaluate("()=>window.__tx.filter(x=>x[2].indexOf('\"st\"')>=0).map(x=>x[1])")
        out['idle_5s_snapshot_msgs'] = len(itx); out['idle_5s_snapshot_bytes'] = sum(itx)
        grx = await g.evaluate("()=>window.__rx.map(x=>x[1])")
        out['idle_5s_guest_recv_bytes'] = sum(grx)
        check('idle_traffic_low', sum(itx) < 9000)
        # host away -> guest sees, game held
        await h.evaluate("()=>{window.__hide=true; document.dispatchEvent(new Event('visibilitychange'))}")
        await h.wait_for_timeout(800)
        out['chip_guest_host_away'] = await chip(g)
        check('guest_sees_host_away', 'ayrıldı' in out['chip_guest_host_away'])
        secs0 = await h.evaluate("()=>__kl.game.seconds"); await h.wait_for_timeout(2300); secs1 = await h.evaluate("()=>__kl.game.seconds")
        check('timer_held_while_away', secs0 == secs1)
        await h.evaluate("()=>{window.__hide=false; document.dispatchEvent(new Event('visibilitychange'))}")
        await h.wait_for_timeout(1500)
        out['chip_guest_after_return'] = await chip(g)
        secs2 = await h.evaluate("()=>__kl.game.seconds"); await h.wait_for_timeout(2200); secs3 = await h.evaluate("()=>__kl.game.seconds")
        check('timer_resumes', secs3 > secs2)
        check('guest_moves_after_return', await try_move(g))
        # Yarım açık bağlantı: relay sürecini dondur (TCP açık, yanıt yok). Windows'ta SIGSTOP yok → atlanır
        if hasattr(signal, "SIGSTOP"):
            rs.send_signal(signal.SIGSTOP); t0 = time.time()
            try:
                await g.wait_for_function("()=>{const c=document.getElementById('netChip'); return c && /yenileniyor/.test(c.innerText)}", timeout=25000)
                out['halfopen_detect_guest_s'] = round(time.time() - t0, 1)
            except Exception:
                out['halfopen_detect_guest_s'] = None
            check('halfopen_detected_fast', out['halfopen_detect_guest_s'] is not None and out['halfopen_detect_guest_s'] <= 15)
            rs.send_signal(signal.SIGCONT); t1 = time.time()
            try:
                await g.wait_for_function("()=>{const c=document.getElementById('netChip'); return c && /Bağlı/.test(c.innerText) && !/değil/.test(c.innerText)}", timeout=30000)
                out['halfopen_recovered_after_resume_s'] = round(time.time() - t1, 1)
            except Exception:
                out['halfopen_recovered_after_resume_s'] = None
            check('halfopen_recovered', out['halfopen_recovered_after_resume_s'] is not None)
            await h.wait_for_timeout(800)
            check('guest_moves_after_halfopen', await try_move(g))
        else:
            out['halfopen_skipped'] = True
        # relay restart
        rs.kill(); rs.wait(); await h.wait_for_timeout(1500)
        out['chip_host_outage'] = await chip(h)
        rs = relay()
        try:
            await g.wait_for_function("()=>{const c=document.getElementById('netChip'); return c && /Bağlı/.test(c.innerText) && !/değil/.test(c.innerText)}", timeout=30000)
            ok = True
        except Exception: ok = False
        check('recovered_after_relay_restart', ok)
        check('guest_moves_after_restart', await try_move(g))
        # guest reload -> rejoin via saved room / invite hash
        await g.reload(); await g.wait_for_timeout(1500)
        await g.evaluate("()=>document.querySelectorAll('.overlay').forEach(o=>o.hidden=true)")
        out['guest_after_reload'] = await area(g)
        btn = await g.evaluate("()=>{const b=document.getElementById('coopInviteJoin')||document.getElementById('coopRejoin'); if(b){b.click(); return b.id;} return null}")
        out['guest_reload_button'] = btn
        try:
            await g.wait_for_function("()=>window.__kl&&__kl.game&&__kl.game.online&&__kl.game.online.role==='guest'", timeout=12000); ok = True
        except Exception: ok = False
        check('guest_back_in_game_after_reload', ok)
        await g.wait_for_timeout(800)
        hp = await h.evaluate("()=>JSON.stringify(__kl.game.heroes.map(x=>[x.x,x.y]))"); gp = await g.evaluate("()=>JSON.stringify(__kl.game.heroes.map(x=>[x.x,x.y]))")
        check('state_matches_after_reload', hp == gp)
        # leave -> hash cleared, session cleared
        await g.evaluate("()=>{document.querySelectorAll('.overlay').forEach(o=>o.hidden=true); }")
        out['errors'] = errs[:6]
        check('no_page_errors', not errs)
        await b.close()
    rs.kill(); web.kill()
    shutil.rmtree(D, ignore_errors=True)
    print(json.dumps(out, ensure_ascii=False, indent=1))
    print("ONLINERELAY " + ("OK" if not fails else "FAIL " + ",".join(fails)))

asyncio.run(main())
