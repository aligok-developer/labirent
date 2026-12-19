"""Karakter tepkileri (L17.3): uzun beklemede esneme balonu ve gerinme; iki kahraman ayrıyken yan yana gelip durunca
birbirine döner ve el sallar (bir kez, 25 sn arayla); bölüm bitişinde yakınsa beşlik; online ifade çarkı yalnız online
odada görünür, seçilen ifade kendi kahramanında, gelen `ef` mesajı arkadaşın kahramanında balon açar; tekrar mesaj yok sayılır;
kampanya repliği dar telefon ekranında da görünür kalır."""
import asyncio, os
from playwright.async_api import async_playwright
URL = os.environ.get("KL_URL", "http://127.0.0.1:8766/_kl_test.html")
BROWSER = os.environ.get("KL_BROWSER_PATH", "/usr/bin/google-chrome")
KUR = """async (seed)=>{ const sleep=ms=>new Promise(r=>setTimeout(r,ms));
 __kl.store.story=false; document.querySelectorAll('.overlay').forEach(x=>x.hidden=true);
 __kl.coop(1, seed); await sleep(600); document.querySelectorAll('.overlay').forEach(x=>x.hidden=true);
 const g=__kl.game; g.paused=false; g.complete=false; return {duo:!!g.duo, n:g.heroes.length}; }"""
ESNE = """async ()=>{ const sleep=ms=>new Promise(r=>setTimeout(r,ms)); const st=__kl.hd.st, k=Object.keys(st)[0], a=st[k];
 a.tBos=11.8; a.esnedi=false; await sleep(700);
 const b=[...document.querySelectorAll('#mazeGrid .kl-balon')].map(x=>x.textContent);
 return {balon:b.includes('🥱'), esne:a.esneT>0, sq:a.sq<0}; }"""
SELAM = """async ()=>{ const sleep=ms=>new Promise(r=>setTimeout(r,ms)); const g=__kl.game, T=__kl.tepki.durum;
 document.querySelectorAll('#mazeGrid .kl-balon').forEach(x=>x.remove());
 const o=g.ctx===0?1:0; g.heroes[o].x=g.player.x+5; g.heroes[o].y=g.player.y; __kl.tepki.ciz(); await sleep(400);
 T.waveAt=-1e9; g.heroes[o].x=g.player.x+1; __kl.tepki.ciz(); await sleep(1700);
 const b1=[...document.querySelectorAll('#mazeGrid .kl-balon')].map(x=>x.textContent).join('');
 const st=__kl.hd.st, ks=Object.keys(st).filter(k=>st[k].x!==null), yuz=ks.map(k=>[st[k].dirY,st[k].face]);
 document.querySelectorAll('#mazeGrid .kl-balon').forEach(x=>x.remove()); await sleep(1500);
 const b2=document.querySelectorAll('#mazeGrid .kl-balon').length;
 return {el:b1.includes('👋'), gulus:b1.includes('😊'), yan:yuz.every(v=>v[0]===0), karsi:yuz.length===2&&yuz[0][1]!==yuz[1][1], tekrarYok:b2===0}; }"""
IFADE = """async ()=>{ const sleep=ms=>new Promise(r=>setTimeout(r,ms)); await sleep(1200);
 const b=document.getElementById('btnIfade'); const r={dugme:!!b, gizliYerel:!!b&&b.hidden};
 const g=__kl.game; const on=__kl.online(); const eskiRoom=on.room;
 on.room={presence:()=>{}}; g.online={myIdx:0}; await sleep(1200); r.gorunurOnline=!b.hidden;
 b.click(); await sleep(100); r.cark=!document.getElementById('ifadeCark').hidden; r.alti=document.querySelectorAll('#ifadeCark button').length;
 document.querySelectorAll('#mazeGrid .kl-balon').forEach(x=>x.remove());
 document.querySelector('#ifadeCark [data-ifade="1"]').click(); await sleep(100);
 r.kendi=[...document.querySelectorAll('#mazeGrid .kl-balon')].some(x=>x.textContent==='❤️'&&x.__actor===g.heroes[0].els.actor);
 r.carkKapandi=document.getElementById('ifadeCark').hidden;
 __kl.tepki.oku({px:{k:'ef',e:5,s:999001,f:'x'}}); await sleep(50);
 r.gelen=[...document.querySelectorAll('#mazeGrid .kl-balon')].some(x=>x.textContent==='🎉'&&x.__actor===g.heroes[1].els.actor);
 document.querySelectorAll('#mazeGrid .kl-balon').forEach(x=>x.remove());
 __kl.tepki.oku({px:{k:'ef',e:5,s:999001,f:'x'}}); await sleep(50); r.tekrarYok=document.querySelectorAll('#mazeGrid .kl-balon').length===0;
 on.room=eskiRoom; g.online=null; await sleep(1200); r.yineGizli=b.hidden; return r; }"""
HIKAYE = """async ()=>{ const sleep=ms=>new Promise(r=>setTimeout(r,ms)); const g=__kl.game;
 __kl.store.story=true; __kl.store.storyBeats={}; g.keys=1; g.storyBeatAt=0; __kl.tepki.hikaye(g); await sleep(250);
 const b=document.querySelector('#mazeGrid .kl-balon-hikaye');
 const metin=b&&b.textContent||''; const r={olay:metin.includes('Anahtarın ışığı')||metin.includes("key's light"),erisim:b&&b.getAttribute('role')==='status',tek:b&&document.querySelectorAll('#mazeGrid .kl-balon-hikaye').length===1};
 if(b)b.remove(); __kl.store.story=false; __kl.store.storyBeats={}; g.keys=1; __kl.tepki.hikaye(g); await sleep(100);
 r.kapali=!document.querySelector('#mazeGrid .kl-balon-hikaye'); __kl.store.story=true; return r; }"""
SINIR = """async ()=>{ const a=__kl.game.heroes[0].els.actor; a.style.setProperty('--ax','0'); a.style.setProperty('--ay','0');
 __kl.tepki.balon(a,{speaker:'Mavi',text:'Birlikte başka bir yol bulabiliriz.'},4000,'story'); await new Promise(r=>setTimeout(r,120));
 const b=document.querySelector('#mazeGrid .kl-balon-hikaye'), q=b&&b.getBoundingClientRect();
 const r={var:!!b,ustte:!!b&&b.classList.contains('kl-balon-alt'),ekranda:!!q&&q.left>=0&&q.top>=0&&q.right<=innerWidth+1&&q.bottom<=innerHeight+1};
 if(b)b.remove(); return r; }"""
HIKSYNC = """async ()=>{ const g=__kl.game; __kl.store.story=true; __kl.store.storyBeats={}; g.online={role:'guest',myIdx:0};
 __kl.tepki.hikayeOku({px:{k:'sb',e:'anahtar',l:g.level}}); await new Promise(r=>setTimeout(r,150));
 const b=document.querySelector('#mazeGrid .kl-balon-hikaye'); const r={gosterildi:!!b,tek:document.querySelectorAll('#mazeGrid .kl-balon-hikaye').length===1};
 g.online=null; return r; }"""
GOLGE = """async ()=>{ const g=__kl.game; __kl.store.story=true; __kl.store.storyBeats={}; g.storyBeatAt=0;
 const once=Object.keys(g.objects).length, grid=g.grid.map(r=>r.join('')).join('|'); __kl.tepki.hikaye(g);
 const c=g.storyCameo; if(!c)return {var:false}; g.explored[c.y][c.x]=true; g.player={x:c.x,y:c.y}; __kl.tepki.hikaye(g);
 __kl.tepki.hikaye(g);
 return {var:true,gorunur:c.el&&!c.el.classList.contains('is-hidden'),kacti:c.fled,konum:c.el.style.getPropertyValue('--wx')===String(c.exit.x)&&c.el.style.getPropertyValue('--wy')===String(c.exit.y),engel:Object.keys(g.objects).length===once,labirent:g.grid.map(r=>r.join('')).join('|')===grid,iz:!!document.querySelector('#mazeGrid .maze-float-text'),replik:!!document.querySelector('#mazeGrid .kl-balon-hikaye')}; }"""
async def main():
    async with async_playwright() as p:
        br = await p.chromium.launch(executable_path=BROWSER, args=["--no-sandbox", "--mute-audio", "--use-gl=swiftshader", "--enable-unsafe-swiftshader"])
        pg = await br.new_page(viewport={"width": 390, "height": 844}); errs = []
        pg.on("pageerror", lambda e: errs.append(str(e)))
        await pg.goto(URL); await pg.wait_for_timeout(600)
        res = {"kur": await pg.evaluate(KUR, 7)}
        res["esne"] = await pg.evaluate(ESNE); res["selam"] = await pg.evaluate(SELAM); res["ifade"] = await pg.evaluate(IFADE)
        res["hikaye"] = await pg.evaluate(HIKAYE); res["sinir"] = await pg.evaluate(SINIR)
        res["hiksync"] = await pg.evaluate(HIKSYNC)
        await pg.evaluate("async ()=>{__kl.coop(5,17); await new Promise(r=>setTimeout(r,600));}")
        res["golge"] = await pg.evaluate(GOLGE)
        fails = [k + "." + kk for k in ("esne", "selam", "ifade") for kk, v in res[k].items() if v is not True and kk != "alti"]
        fails.extend("hikaye." + kk for kk, v in res["hikaye"].items() if v is not True)
        fails.extend("hiksync." + kk for kk, v in res["hiksync"].items() if v is not True)
        fails.extend("golge." + kk for kk, v in res["golge"].items() if v is not True)
        fails.extend("sinir." + kk for kk, v in res["sinir"].items() if v is not True)
        if res["ifade"].get("alti") != 6: fails.append("ifade.alti")
        if not res["kur"]["duo"]: fails.append("duo")
        print(res); print("TEPKISONUC", "OK" if not fails and not errs else "HATA", fails, errs[:3])
        await br.close()
asyncio.run(main())
