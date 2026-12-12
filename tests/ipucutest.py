"""Faz B ipucu testi: (1) her Macera bölümünde bot makro çözümü oynarken, her adımdan önce
ipucu tam o adımı gösteriyor; (2) sapma olunca 'N kez geri al' önerisi doğru; (3) 💡 düğmesi
3 kademe, ayar kapatınca gizleniyor, 'Takıldın mı?' parlaması, düğme ≥44 px; konsol hatası yok."""
import os, sys, json, asyncio
from playwright.async_api import async_playwright
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
URL = os.environ.get("KL_URL", "http://127.0.0.1:8766/_kl_test.html")
L = json.load(open(os.path.join(ROOT, 'levels', 'levels.json'), encoding='utf-8'))
src = open(os.path.join(ROOT, 'tests', 'advbot.py'), encoding='utf-8').read()
BOT = src.split('BOT="""', 1)[1].split('"""', 1)[0]
CHK = """sigk++; { const pl=__kl.hintPlan(); const hi=m[0]==='a'?0:1; const p0=pos(hi); const g1=__kl.game;
  const triv=(m[1]==='walk'&&p0.x===m[2][0]&&p0.y===m[2][1])||(m[1]==='water'&&((hi===g1.ctx?g1.wet:g1.heroes[hi].wet)>0));
  if(!pl||pl.off||pl.done){ if(!triv) bad.push([sigk-1,'plan',pl&&pl.off?'off':(pl&&pl.done?'done':'yok')]); }
  else if(!triv && pl.i!==sigk-1) bad.push([sigk-1,'i',pl.i]); }"""
BOT = BOT.replace("let steps=0;", "let steps=0; let sigk=0; const bad=[];", 1)
BOT = BOT.replace(" for(const m of macro){\n   const g=__kl.game; if(!g||g.complete) break;", " for(const m of macro){\n   const g=__kl.game; if(!g||g.complete) break; " + CHK, 1)
BOT = BOT.replace("return {ok: Boolean(g&&g.complete), steps", "return {ok: Boolean(g&&g.complete), bad, steps", 1)
assert BOT.count('bad.push') == 2 and 'bad, steps' in BOT
DEV = """async (lv)=>{ const sleep=ms=>new Promise(r=>setTimeout(r,ms)); __kl.start(lv); await sleep(60);
 const g=__kl.game; if(!g.adv.crates.length) return 'yok';
 const p0=__kl.hintPlan(); if(!p0||p0.off) return 'başlangıç '+JSON.stringify(p0);
 __kl.advSnapPush();
 const busy=(x,y)=>g.grid[y][x]!==0||g.objects[x+','+y]||g.adv.crates.some(c=>c.x===x&&c.y===y)||g.heroes.some(h=>h.x===x&&h.y===y)||(g.player.x===x&&g.player.y===y);
 const c=g.adv.crates[0]; let moved=false;
 for(let y=1;y<14&&!moved;y++) for(let x=1;x<14&&!moved;x++) if(!busy(x,y)){ c.x=x; c.y=y; moved=true; }
 if(!moved) return 'yer yok';
 const p1=__kl.hintPlan(); if(!p1||!p1.off||p1.back!==1) return 'sapma '+JSON.stringify(p1);
 __kl.advUndo(); await sleep(40);
 const p2=__kl.hintPlan(); if(!p2||p2.off) return 'geri '+JSON.stringify(p2);
 return 'ok'; }"""
UI = """async ()=>{ const sleep=ms=>new Promise(r=>setTimeout(r,ms)); const q=s=>document.querySelectorAll('#mazeGrid '+s).length;
 __kl.start(101); await sleep(400); const b=document.getElementById('btnHint'); const out={};
 out.vis=!b.hidden; const r=b.getBoundingClientRect(); out.size=[Math.round(r.width),Math.round(r.height)];
 document.querySelectorAll('.overlay').forEach(o=>o.hidden=true); const ec=document.getElementById('edgeCoach'); if(ec) ec.hidden=true; b.click(); await sleep(60); out.k1=[q('.kl-hint-ring'),q('.kl-hint-who'),q('.kl-hint-path')]; out.b1=document.getElementById('hintCount').textContent;
 b.click(); await sleep(60); out.k2=[q('.kl-hint-ring'),q('.kl-hint-who'),q('.kl-hint-arrow')]; out.b2=document.getElementById('hintCount').textContent;
 b.click(); await sleep(60); out.k3=[q('.kl-hint-ring'),q('.kl-hint-who'),q('.kl-hint-path')]; out.b3=document.getElementById('hintCount').textContent;
 out.toast=[...document.querySelectorAll('.adv-toast')].map(t=>t.textContent).pop();
 const g=__kl.game; g.started=true; __kl.hintTick(); g.adv.undoN=(g.adv.undoN||0)+6; __kl.hintTick(); out.nudge=b.classList.contains('kl-hint-nudge');
 document.getElementById('tglHints').click(); __kl.hintTick(); out.off=b.hidden; document.getElementById('tglHints').click(); __kl.hintTick(); out.on=!b.hidden;
 __kl.start(5); await sleep(200); out.s1=document.getElementById('hintCount').textContent===String(__kl.game.hintsLeft); out.s1vis=!b.hidden;
 return out; }"""
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=os.environ.get("KL_BROWSER_PATH", "/usr/bin/google-chrome"), args=["--no-sandbox", "--mute-audio"])
        pg = await (await b.new_context(viewport={"width": 390, "height": 844}, has_touch=True)).new_page()
        errs = []
        pg.on("pageerror", lambda e: errs.append(str(e)))
        pg.on("console", lambda m: m.type == "error" and errs.append(m.text[:200]))
        await pg.goto(URL); await pg.wait_for_timeout(500)
        fails = []; nhs = 0
        for k in sorted(L, key=int):
            if 'hs' in L[k]: nhs += 1
            macro = [[m[0], m[1], list(m[2])] + list(m[3:]) for m in L[k]['macro']]
            r = await pg.evaluate(BOT, {"lv": int(k), "macro": macro})
            if not r.get('ok') or r.get('bad'): fails.append((k, r.get('ok'), r.get('bad'), r.get('err')))
            await pg.evaluate("()=>{document.querySelectorAll('.overlay').forEach(o=>o.hidden=true)}")
        print("bölüm", len(L), "hs", nhs, "eşleşmeyen", fails[:8], flush=True)
        dev = {}
        for k in sorted(L, key=int):
            d = await pg.evaluate(DEV, int(k)); dev[d] = dev.get(d, 0) + 1
            if d not in ('ok', 'yok'): fails.append((k, 'sapma', d))
            await pg.evaluate("()=>{document.querySelectorAll('.overlay').forEach(o=>o.hidden=true)}")
        print("sapma", dev, flush=True)
        ui = await pg.evaluate(UI)
        print("arayüz", ui)
        uiok = (ui['vis'] and min(ui['size']) >= 44 and ui['k1'] == [1, 0, 0] and ui['k2'][0] == 1 and ui['k2'][1] == 1 and ui['k2'][2] == 1
                and ui['k3'][2] > 0 and ui['b1'] == '2' and ui['b2'] == '3' and ui['b3'] == '3' and ui['nudge'] and ui['off'] and ui['on'] and ui['s1vis'] and ui['s1'])
        if not uiok: fails.append(('ui', ui))
        shots = os.environ.get("KL_SHOTS", "/tmp/kl_shots"); os.makedirs(shots, exist_ok=True)
        await pg.evaluate("async()=>{__kl.start(101); await new Promise(r=>setTimeout(r,300)); const b=document.getElementById('btnHint'); const ec=document.getElementById('edgeCoach'); if(ec) ec.hidden=true; b.click(); b.click(); b.click();}")
        await pg.wait_for_timeout(900); await pg.screenshot(path=shots + "/ipucu.png")
        ok = not fails and not errs and nhs == len(L)
        print("IPUCUSONUC", "OK" if ok else "HATA", fails[:6], errs[:4])
        await b.close()
asyncio.run(main())
