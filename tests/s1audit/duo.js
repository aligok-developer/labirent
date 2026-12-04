(opts) => {
 const out=[];
 for (const L of opts.levels) {
  __kl.coop(L, 5000+L*17+opts.salt); const g=__kl.game;
  const cells=[]; const id={}; for(let y=0;y<g.size;y++) for(let x=0;x<g.size;x++) if(g.grid[y][x]===0){ id[x+','+y]=cells.length; cells.push([x,y]); }
  const obj=i=>g.objects[cells[i][0]+','+cells[i][1]];
  const nbr=cells.map(([x,y])=>[[0,-1],[1,0],[0,1],[-1,0]].map(([dx,dy])=>id[(x+dx)+','+(y+dy)]).filter(v=>v!==undefined));
  const plateG=i=>{const o=obj(i); return o&&o.type==='hplate'?(o.g==null?'*':o.g):null;};
  const boxed=new Set(Object.values(g.objects).filter(o=>o.type==='hplate'&&o.box).map(o=>o.g));
  function canEnter(c, other){ const o=obj(c); if(!o||o.type!=='hgate') return true; const pg=plateG(other); return pg!=null && (pg==='*'||o.g==null||pg===o.g); }
  const N=cells.length, s=id[g.start.x+','+g.start.y], goal=id[g.goal.x+','+g.goal.y];
  const seen=new Uint8Array(N*N); const q=[s*N+s]; seen[s*N+s]=1; let ok=false;
  while(q.length){ const st=q.pop(); const a=Math.floor(st/N), b=st%N; if(a===goal&&b===goal){ok=true;break;}
    for(const na of nbr[a]) if(canEnter(na,b)){ const k=na*N+b; if(!seen[k]){seen[k]=1;q.push(k);} }
    for(const nb of nbr[b]) if(canEnter(nb,a)){ const k=a*N+nb; if(!seen[k]){seen[k]=1;q.push(k);} } }
  out.push({L, ok, hg:Object.values(g.objects).filter(o=>o.type==='hgate').length});
 }
 return out; }
