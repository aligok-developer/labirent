(opts) => {
 const res = [];
 const K=(x,y)=>x+','+y, D=[[0,-1],[1,0],[0,1],[-1,0]];
 const need=o=>(o&&o.c)||(o&&o.heart?'heart':'any');
 function solve(g, poisonBlocks){
   const ob = {}; Object.keys(g.objects).forEach(k=>ob[k]=Object.assign({},g.objects[k]));
   const ring={}; let wet=false; let ck=0; const issues=[];
   let reach={}; let changed=true; let guard=0;
   function pass(x,y){ if(!g.grid[y]||g.grid[y][x]!==0) return false; const o=ob[K(x,y)]; if(!o) return true;
     if(o.type==='gate'&&!o.open) return false; if(o.type==='ldoor'&&!o.open) return false; if(o.type==='tgate'&&!o.open) return false; if(o.type==='hgate'&&!o.open) return false;
     if(o.type==='poison'&&poisonBlocks) return false; if(o.type==='hole') return false; if(o.type==='lgate'&&!o.open) return false; if(o.type==='fire'&&!wet&&!g.duo) return false; return true; }
   while(changed && guard<200){ guard++; changed=false;
     reach={}; const q=[[g.start.x,g.start.y]]; reach[K(g.start.x,g.start.y)]=1;
     while(q.length){ const [x,y]=q.shift(); const o=ob[K(x,y)];
       const nb=(o&&o.type==='portal')?[[o.pair.x,o.pair.y]]:D.map(([dx,dy])=>[x+dx,y+dy]);
       for(const [nx,ny] of nb){ if(reach[K(nx,ny)]||!pass(nx,ny)) continue; reach[K(nx,ny)]=1; q.push([nx,ny]); } }
     for(const k in reach){ const o=ob[k]; if(!o) continue;
       if(o.type==='ckey'&&!o.taken){ o.taken=1; ck++; changed=true; }
       if(o.type==='kchest'&&!o.taken&&ck>0){ o.taken=1; ck--; ring[o.c]=(ring[o.c]||0)+1; changed=true; }
       if(o.type==='key'&&!o.taken){ o.taken=1; ring[need(o)]=(ring[need(o)]||0)+1; changed=true; }
       if(o.type==='lever'&&!o.pulled){ o.pulled=1; for(const k2 in ob){ if(ob[k2].type==='ldoor'&&ob[k2].c===o.c) ob[k2].open=1; } changed=true; }
       if(o.type==='plate'&&!o.used){ o.used=1; for(const k2 in ob) if(ob[k2].type==='tgate') ob[k2].open=1; changed=true; }
       if(o.type==='hplate'&&!o.used){ o.used=1; for(const k2 in ob) if(ob[k2].type==='hgate'&&(ob[k2].g==null||o.g==null||ob[k2].g===o.g)) ob[k2].open=1; changed=true; }
       if(o.type==='mirror'&&!o.seen){ o.seen=1; const allM=Object.keys(ob).filter(k2=>ob[k2].type==='mirror'); if(allM.every(k2=>ob[k2].seen||reach[k2])){ for(const k2 in ob) if(ob[k2].type==='lgate') ob[k2].open=1; } changed=true; }
       if((o.type==='water'||o.type==='bucket')&&!wet){ wet=true; changed=true; }
     }
     // open a gate adjacent to reach
     for(const k in ob){ const o=ob[k]; if(o.type!=='gate'||o.open) continue; const [x,y]=k.split(',').map(Number);
       if(!D.some(([dx,dy])=>reach[K(x+dx,y+dy)])) continue; const n=need(o);
       if((ring[n]||0)>0){ ring[n]--; o.open=1; changed=true; break; } }
   }
   const out={goal:!!reach[K(g.goal.x,g.goal.y)], unreach:[]};
   for(const k in ob){ const t=ob[k].type; if(['shard','chest','gkey','cage','key','lever','box','boots','guitar','dye','dog','cat','kchest','ckey'].includes(t) && !reach[k]) out.unreach.push(t+'@'+k); }
   out.closed=Object.keys(ob).filter(k=>['gate','ldoor'].includes(ob[k].type)&&!ob[k].open).map(k=>ob[k].type+':'+need(ob[k])+'@'+k);
   return out; }
 function stats(g){ const c={}; Object.values(g.objects).forEach(o=>{ const t=o.type+(o.c&&['key','gate','lever','ldoor','kchest'].includes(o.type)?':'+o.c:''); c[t]=(c[t]||0)+1; }); return c; }
 for (const L of opts.levels) {
   if (opts.coop) __kl.coop(L, 5000+L*17+opts.salt); else __kl.start(L);
   const g=__kl.game; const s=stats(g); const issues=[]; if(s.kchest){ issues.length=0; }
   const a=solve(g,false), b=solve(g,true);
   if(!a.goal) issues.push('GOAL_UNREACHABLE closed='+a.closed.join(' '));
   if(a.goal && !b.goal) issues.push('POISON_BLOCKS_GOAL');
   if(a.unreach.length) issues.push('UNREACH '+a.unreach.join(' '));
   const bu=b.unreach.filter(x=>!a.unreach.includes(x)); if(bu.length) issues.push('BEHIND_POISON '+bu.join(' '));
   // colors: every ldoor color has lever
   Object.keys(s).filter(t=>t.startsWith('ldoor:')).forEach(t=>{ if(!s['lever:'+t.slice(6)]) issues.push('NO_LEVER '+t); });
   Object.keys(s).filter(t=>t.startsWith('gate:')).forEach(t=>{ const c=t.slice(5); if((s['key:'+c]||0)+(s['kchest:'+c]||0)<s[t]) issues.push('KEYS<GATES '+t); });
   const gk=s.gkey||0, need2=(s.chest||0)+(s.cage||0); if(gk<need2) issues.push('GKEY<'+need2);
   // ended up with chest unopened? fine
   if(g.duo){ const hp=s.hplate||0, hg=s.hgate||0; if(hg && hp<hg) issues.push('HPLATE<HGATE'); }
   res.push({L, duo:g.duo, s, issues, lim:g.moveLimit, par:g.par, req:g.requiredMoves});
 }
 return res; }
