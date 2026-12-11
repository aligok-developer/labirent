(opts) => {
 // Kahramana duyarlı bölüm denetimi (1–100, tek oyunculu ve iki kişilik).
 // Oyunun kurallarını kahraman başına uygular:
 //  Bulut (tek oyunculu oyunda her zaman bu kurallar): lavın üstüne basamaz, düz çizgide karşıya atlar
 //    (iniş hücresi açık olmalı); alevi ancak ıslakken (sudan en çok wetSteps adım) ya da kovayla söndürür;
 //    buz bloğunu geçemez; suya basabilir.
 //  Güneş (iki kişilik): lavda ve alevde yürür, buz bloğunu eritir, suya basamaz.
 // Kum saati kapısı: plakaya basılınca kapılar plateTime saniye açık kalır; tek oyunculu oyunda plakadan kapıya
 //  en kısa yol plateSteps adımı geçmemeli (kutuyla plaka sabitlenebiliyorsa süre sınırı yok).
 // Sonuç: her bölüm için "issues" (oynanamaz/eksik) ve "warns" (anlamsız yerleşim) listeleri.
 const K=(x,y)=>x+','+y, D=[[0,-1],[1,0],[0,1],[-1,0]];
 const need=o=>(o&&o.c)||(o&&o.heart?'heart':'any');
 const ITEMS=['shard','chest','gkey','cage','key','lever','box','boots','guitar','dye','dog','cat','kchest','ckey','plate','water','bucket','hplate'];
 const BLOCKERS=['gate','ldoor','tgate','hgate','lgate','fire','lava','iceblock'];
 function mulberry(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}

 function solve(g, tun, wallAt){
  const ob={}; Object.keys(g.objects).forEach(k=>{ ob[k]=Object.assign({},g.objects[k]); });
  if(wallAt) delete ob[wallAt];
  const isOpen=(x,y)=>!(wallAt&&K(x,y)===wallAt)&&g.grid[y]&&g.grid[y][x]===0;
  const heroes=g.duo?g.heroes.map(h=>({type:h.type==='gunes'?'gunes':'bulut',start:{x:h.x,y:h.y}})):[{type:'bulut',start:{x:g.start.x,y:g.start.y}}];
  const ring={}; let ck=0, bucket=false, boxSeen=false; const plates=new Set(), waters=new Set(), notes=[];
  let wetFire=new Set();
  function enter(x,y,hero){ // bu hücreye girilebilir mi (lav hariç; lav ayrıca ele alınır)
   if(!isOpen(x,y)) return false; const o=ob[K(x,y)]; if(!o) return true;
   if(o.type==='gate'&&!o.open) return false; if(o.type==='ldoor'&&!o.open) return false; if(o.type==='tgate'&&!o.open) return false;
   if(o.type==='hgate'&&!o.open) return false; if(o.type==='lgate'&&!o.open) return false; if(o.type==='hole') return false;
   if(o.type==='iceblock'&&hero==='bulut') return false;
   if(o.type==='water'&&hero==='gunes') return false;
   if(o.type==='fire'&&hero==='bulut'&&!bucket&&!wetFire.has(K(x,y))) return false;
   return true; }
  function step(x,y,dx,dy,hero){ // tek hamlenin varış hücresi ya da null
   const nx=x+dx, ny=y+dy, o=ob[K(nx,ny)];
   if(o&&o.type==='lava'&&isOpen(nx,ny)){
    if(hero==='gunes') return [nx,ny];
    const lx=nx+dx, ly=ny+dy, lo=ob[K(lx,ly)];
    if(lo&&lo.type==='lava') return null;
    return enter(lx,ly,hero)?[lx,ly]:null; }
   return enter(nx,ny,hero)?[nx,ny]:null; }
  function bfs(sx,sy,hero,limit){ const dist={}; dist[K(sx,sy)]=0; const q=[[sx,sy]];
   for(let qi=0;qi<q.length;qi++){ const [x,y]=q[qi]; const d=dist[K(x,y)]; if(limit!=null&&d>=limit) continue; const o=ob[K(x,y)];
    const nbs=(o&&o.type==='portal'&&o.pair)?[[o.pair.x,o.pair.y]]:D.map(([dx,dy])=>step(x,y,dx,dy,hero)).filter(Boolean);
    for(const [nx,ny] of nbs){ const k=K(nx,ny); if(k in dist) continue; dist[k]=d+1; q.push([nx,ny]); } }
   return dist; }
  let reach=heroes.map(()=>({})), guard=0, changed=true;
  while(changed&&guard<300){ guard++; changed=false;
   reach=heroes.map(h=>bfs(h.start.x,h.start.y,h.type));
   const any={}; reach.forEach(r=>Object.keys(r).forEach(k=>any[k]=1));
   for(const k in any){ const o=ob[k]; if(!o) continue;
    if(o.type==='ckey'&&!o.taken){ o.taken=1; ck++; changed=true; }
    if(o.type==='kchest'&&!o.taken&&ck>0){ o.taken=1; ck--; ring[o.c]=(ring[o.c]||0)+1; changed=true; }
    if(o.type==='key'&&!o.taken){ o.taken=1; ring[need(o)]=(ring[need(o)]||0)+1; changed=true; }
    if(o.type==='lever'&&!o.pulled){ o.pulled=1; for(const k2 in ob) if(ob[k2].type==='ldoor'&&ob[k2].c===o.c) ob[k2].open=1; changed=true; }
    if(o.type==='plate'&&!plates.has(k)){ plates.add(k); changed=true; }
    if(o.type==='box'&&!boxSeen){ boxSeen=true; changed=true; }
    if(o.type==='bucket'&&!bucket){ bucket=true; changed=true; }
    if(o.type==='water'&&!waters.has(k)){ waters.add(k); changed=true; }
    if(o.type==='iceblock'&&reach.some((r,hi)=>heroes[hi].type==='gunes'&&k in r)){ delete ob[k]; changed=true; continue; }
    if(o.type==='fire'&&reach.some((r,hi)=>heroes[hi].type==='bulut'&&k in r)){ o.type='ash'; changed=true; continue; }
    if(o.type==='mirror'&&!o.seen){ o.seen=1; const allM=Object.keys(ob).filter(k2=>ob[k2].type==='mirror'); if(allM.every(k2=>ob[k2].seen||any[k2])){ for(const k2 in ob) if(ob[k2].type==='lgate') ob[k2].open=1; } changed=true; }
   }
   // Islaklık: sudan en çok wetSteps hamlede ulaşılan alevler söndürülebilir (yalnız Bulut için gerekli)
   if(heroes.some(h=>h.type==='bulut')){
    for(const w of waters){ const [wx,wy]=w.split(',').map(Number);
     // alevlerin kendisi bu aramada geçilmez; alevin hücresine ulaşmak yeterli
     const dist={}; dist[w]=0; const q=[[wx,wy]];
     for(let qi=0;qi<q.length;qi++){ const [x,y]=q[qi]; const d=dist[K(x,y)]; if(d>=tun.wetSteps) continue;
      for(const [dx,dy] of D){ let nx=x+dx, ny=y+dy, cost=1; if(!isOpen(nx,ny)) continue; let o=ob[K(nx,ny)];
       if(o&&o.type==='lava'){ nx+=dx; ny+=dy; cost=2; if(!isOpen(nx,ny)) continue; o=ob[K(nx,ny)]; if(o&&o.type==='lava') continue; }
       const k=K(nx,ny); if(k in dist) continue; if(d+cost>tun.wetSteps) continue;
       if(o&&o.type==='fire'){ if(!wetFire.has(k)){ wetFire.add(k); changed=true; } continue; }
       if(!enter(nx,ny,'bulut')) continue; dist[k]=d+cost; q.push([nx,ny]); } } } }
   // Kum saati kapıları
   for(const k in ob){ const o=ob[k]; if(o.type!=='tgate'||o.open||!plates.size) continue;
    if(g.duo||boxSeen){ o.open=1; changed=true; continue; }
    // tüm kum saati kapıları birlikte açılır; plakadan bu kapıya, kapılar açıkken, en kısa yol
    const was={}; for(const k2 in ob) if(ob[k2].type==='tgate'){ was[k2]=ob[k2].open; ob[k2].open=1; }
    let best=1e9; for(const p of plates){ const [px,py]=p.split(',').map(Number); const dd=bfs(px,py,'bulut'); if(k in dd) best=Math.min(best,dd[k]); }
    for(const k2 in was) ob[k2].open=was[k2];
    if(best<=tun.plateSteps){ o.open=1; changed=true; }
    else o.best=best;
   }
   // Pembe kapı (iki kişilik): öbür kahraman aynı gruptaki plakaya ulaşabiliyorsa açılır
   if(g.duo){ for(const k in ob){ const o=ob[k]; if(o.type!=='hgate'||o.open) continue;
     const ok=Object.keys(ob).some(k2=>ob[k2].type==='hplate'&&(ob[k2].g==null||o.g==null||ob[k2].g===o.g)&&reach.some(r=>k2 in r));
     if(ok){ o.open=1; changed=true; } } }
   // Anahtarla kapı aç (birer birer)
   for(const k in ob){ const o=ob[k]; if(o.type!=='gate'||o.open) continue; const [x,y]=k.split(',').map(Number);
    if(!D.some(([dx,dy])=>reach.some(r=>K(x+dx,y+dy) in r))) continue; const n=need(o);
    if((ring[n]||0)>0){ ring[n]--; o.open=1; changed=true; break; }
    if(n!=='heart'&&n!=='any'&&(ring.any||0)>0){ ring.any--; o.open=1; changed=true; break; } }
  }
  for(const k in ob){ const o=ob[k]; if(o.type==='tgate'&&!o.open&&plates.size) notes.push('TGATE_COK_UZAK '+k+' yol='+(o.best==null||o.best>=1e9?'yok':o.best)+'>'+tun.plateSteps); }
  const gk=K(g.goal.x,g.goal.y);
  const out={ goalAll: reach.every(r=>gk in r), goalAny: reach.some(r=>gk in r), unreach:[], notes, reachAny:{} };
  reach.forEach(r=>Object.keys(r).forEach(k=>out.reachAny[k]=1));
  for(const k in g.objects){ const t=g.objects[k].type; if(ITEMS.includes(t)&&!out.reachAny[k]) out.unreach.push(t+'@'+k); }
  return out; }

 function audit(g, tun){
  const issues=[], warns=[];
  const a=solve(g,tun,null);
  if(!(g.duo?a.goalAll:a.goalAny)) issues.push('HEDEF_ULASILAMAZ'+(g.duo&&a.goalAny?'(biri)':''));
  if(a.unreach.length) issues.push('ULASILAMAYAN '+a.unreach.join(' '));
  a.notes.forEach(n=>issues.push(n));
  // Lav kavşakta: Bulut lavın üstünde duramaz, yan kola giremez
  for(const k in g.objects){ if(g.objects[k].type!=='lava') continue; const [x,y]=k.split(',').map(Number);
   const open=D.filter(([dx,dy])=>g.grid[y+dy]&&g.grid[y+dy][x+dx]===0).length; if(open>=3) issues.push('LAV_KAVSAKTA@'+k); }
  // Anlamsız engel: engel duvar olsa da hiçbir hedef/eşya kaybedilmiyorsa (çıkmazı ya da dolanılabilen yolu kapatıyor)
  if(opts.pointless){
   const imp=Object.keys(g.objects).filter(k=>ITEMS.includes(g.objects[k].type)&&a.reachAny[k]).concat([K(g.goal.x,g.goal.y)]);
   for(const k in g.objects){ const t=g.objects[k].type; if(!BLOCKERS.includes(t)) continue;
    const b=solve(g,tun,k); const lost=imp.filter(i=>!b.reachAny[i]);
    if(!lost.length) warns.push('BOS_ENGEL '+t+'@'+k); } }
  return {issues,warns}; }

 const SYM={gate:'G',ldoor:'D',tgate:'T',hgate:'H',lgate:'L',fire:'F',lava:'V',iceblock:'I',water:'w',key:'k',lever:'l',plate:'p',hplate:'h',shard:'*',chest:'c',gkey:'g',cage:'C',box:'b',boots:'o',guitar:'u',dye:'y',dog:'d',cat:'t',kchest:'K',ckey:'q',vent:'^',ice:'~',portal:'O',portalout:'0',poison:'!',belt:'=',crumble:'x',bucket:'B',mirror:'/',emitter:'E',detector:'R',hole:'_'};
 function dump(g, sol){ const rows=[]; for(let y=0;y<g.size;y++){ let r=''; for(let x=0;x<g.size;x++){ const k=K(x,y), o=g.objects[k];
    let ch=g.grid[y][x]===0?'.':'#'; if(o) ch=SYM[o.type]||'?'; if(x===g.start.x&&y===g.start.y) ch='S'; if(x===g.goal.x&&y===g.goal.y) ch='@';
    if(sol&&g.grid[y][x]===0&&!sol.reachAny[k]&&ch==='.') ch=','; r+=ch; } rows.push(r); } return rows.join('\n'); }
 if(opts.dumpOne){ const L=opts.dumpOne; let seed=opts.seed0+L*7919;
  if(opts.coop) __kl.coop(L, seed); else { const old=Math.random; Math.random=mulberry(seed); try{ __kl.start(L); } finally { Math.random=old; } }
  const g=__kl.game, tun0=__kl.enemies.tuning(opts.mode), sol=solve(g,tun0,null);
  return [{L,seed,dump:dump(g,sol),audit:audit(g,tun0),objs:Object.keys(g.objects).map(k=>k+':'+JSON.stringify(g.objects[k])).join(' '),heroes:(g.heroes||[]).map(h=>h.type+'@'+h.x+','+h.y).join(' ')}]; }
 const res=[];
 const tun=__kl.enemies.tuning(opts.mode);
 for(const L of opts.levels){
  let seed=opts.seed0+L*7919;
  if(opts.coop) __kl.coop(L, seed);
  else { const old=Math.random; Math.random=mulberry(seed); try{ __kl.start(L); } finally { Math.random=old; } }
  const g=__kl.game; if(!g){ res.push({L,seed,issues:['BASLAMADI'],warns:[]}); continue; }
  const r=audit(g,tun);
  res.push({L,seed,duo:!!g.duo,issues:r.issues,warns:r.warns});
 }
 return res; }
