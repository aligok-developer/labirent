# Sezon 2 çözücü: iki kahraman + sandıklar + çukur/su + basınç plakası/kapı (tam durum uzayı BFS)
import sys, json
from collections import deque
D=[(0,-1,'U'),(1,0,'R'),(0,1,'D'),(-1,0,'L')]
PLATES='pqs'; DOORS='PQS'
EMIT={'>':(1,0),'<':(-1,0),'^':(0,-1),'v':(0,1)}; DET={'g':'p','u':'q','o':'s'}   # p/P yeşil, q/Q mor, s/S turuncu
def parse(rows):
    H=len(rows); W=len(rows[0])
    assert all(len(r)==W for r in rows), [len(r) for r in rows]
    wall=set(); water=set(); holes=set(); plates={}; doors={}; gems={}; crates={}; emit={}; det={}; wall_soft=set(); ice=set(); portals={}; levers={}; twalls={}; fans={}; thorns=set(); seeds=set(); belts={}; beltgrp={}
    A=L=G=None
    for y,r in enumerate(rows):
        for x,c in enumerate(r):
            p=(x,y)
            if c=='#': wall.add(p)
            elif c=='A': A=p
            elif c=='L': L=p
            elif c=='H': G=p
            elif c=='~': water.add(p)
            elif c=='O': holes.add(p)
            elif c in PLATES: plates[p]=c
            elif c in DOORS: doors[p]=c.lower()
            elif c=='r': gems[p]='gunes'
            elif c=='b': gems[p]='bulut'
            elif c=='B': crates[p]=0
            elif c=='I': crates[p]=1
            elif c=='M': crates[p]=2
            elif c=='N': crates[p]=3
            elif c=='K': crates[p]=4
            elif c=='=': ice.add(p)
            elif c in '123': portals.setdefault(c,[]).append(p)
            elif c in 'jk': levers[p]='A' if c=='j' else 'B'
            elif c in 'JZXW': twalls[p]=({'J':('A',0),'Z':('A',1),'X':('B',0),'W':('B',1)})[c]
            elif c in 'RYUD': belts[p]={'R':(1,0),'Y':(-1,0),'U':(0,-1),'D':(0,1)}[c]; beltgrp[p]='B'
            elif c in 'VC': belts[p]=(1,0); beltgrp[p]='A' if c=='V' else 'B'
            elif c=='T': thorns.add(p)
            elif c=='E': seeds.add(p)
            elif c in '0468@': fans[p]=({'6':(1,0),'4':(-1,0),'8':(0,-1),'0':(0,1),'@':(1,0)})[c]; wall_soft.add(p)
            elif c in EMIT: emit[p]=EMIT[c]; wall_soft.add(p)
            elif c in DET: det[p]=DET[c]; wall_soft.add(p)
            elif c in '.': pass
            else: raise ValueError('bilinmeyen '+c)
    assert A and L and G
    portal={p:(ps[(i+1)%len(ps)],c) for c,ps in portals.items() if len(ps)>=2 for i,p in enumerate(ps)}
    return dict(W=W,H=H,wall=wall|wall_soft,hardwall=wall,water=water,holes=holes,plates=plates,doors=doors,gems=gems,crates=crates,A=A,L=L,G=G,emit=emit,det=det,ice=ice,levers=levers,twalls=twalls,fans=fans,switchfans={(x,y) for y,row in enumerate(rows) for x,c in enumerate(row) if c=='@'},thorns=thorns,seeds=seeds,belts=belts,beltgrp=beltgrp,portal=portal)
def solve(m, maxstates=4_000_000, want_path=True):
    wall,water,plates,doors,G=m['wall'],m['water'],m['plates'],m['doors'],m['G']
    byc={}
    for p,c in plates.items(): byc.setdefault(c,[]).append(p)
    def door_open(p,c,cr,A,L):
        if p in cr or p==A or p==L: return True
        ps=byc.get(c,[])
        return bool(ps) and all((q in cr) or q==A or q==L for q in ps)
    start=(m['A'],m['L'],tuple(sorted(m['crates'].items())),frozenset(m['holes']),frozenset())
    prev={start:None}; q=deque([start]); n=0
    while q:
        s=q.popleft(); n+=1
        A,L,crt,holes,rafts=s
        if A==G and L==G:
            path=[]; cur=s
            while prev[cur]: cur,mv=prev[cur]; path.append(mv)
            return dict(ok=True,len=len(path),path=path[::-1],states=n)
        if n>maxstates: return dict(ok=False,reason='limit',states=n)
        cr=dict(crt)
        for hi in (0,1):
            me=A if hi==0 else L; other=L if hi==0 else A; isGunes=hi==1
            for dx,dy,ch in D:
                t=(me[0]+dx,me[1]+dy)
                if t in wall or t in holes: continue
                if t in water and t not in rafts and isGunes: continue
                if t in doors and not door_open(t,doors[t],cr,A,L): continue
                ncr=cr; nh=holes; nr=rafts
                if t in cr:
                    hv=cr[t]
                    if hv and not isGunes: continue
                    b=(t[0]+dx,t[1]+dy)
                    if b in wall or b in cr or b==other or b==G or b in m['gems']: continue
                    if b in doors and not door_open(b,doors[b],cr,A,L): continue
                    ncr=dict(cr); del ncr[t]
                    if b in holes: nh=holes-{b}
                    elif b in water and b not in rafts:
                        if hv: continue
                        nr=rafts|{b}
                    else: ncr[b]=hv
                nA,nL=(t,L) if hi==0 else (A,t)
                ns=(nA,nL,tuple(sorted(ncr.items())),nh,nr)
                if ns not in prev:
                    prev[ns]=(s,('a' if hi==0 else 'l')+ch); q.append(ns)
    return dict(ok=False,reason='no',states=n)
if __name__=='__main__':
    lv=json.load(open(sys.argv[1]))
    for k in sorted(lv,key=int):
        m=parse(lv[k]['map']); r=solve(m)
        print(k, lv[k]['name'], 'OK' if r['ok'] else 'YOK', r.get('len'), 'durum', r['states'])
