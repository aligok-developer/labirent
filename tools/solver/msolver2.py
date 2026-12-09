# Makro çözücü v2: buz zemin (kayma), buz blok (Bulut kaydırır, Güneş eritir), suyu dondurma.
# Diğer kahramanın çapası (gerçek konumu) itme/kaydırma hedefini engeller. Bölgeler yönlü olduğu için anahtar = erişim kümesi.
import sys, json
from collections import deque
from solver import parse, D
def msolve(m, maxstates=2_000_000, magnet=False):
    wall,water,plates,doors,G,gems,ice0=m['wall'],m['water'],m['plates'],m['doors'],m['G'],m['gems'],m['ice']
    emits,det,hard=m['emit'],m['det'],m['hardwall']
    portal=m.get('portal',{})
    levers=m.get('levers',{}); twalls=m.get('twalls',{})
    TOG={'A':0,'B':1}
    fans=m.get('fans',{})
    switchfans=m.get('switchfans',set())
    lanes0=set()
    for f,d in fans.items():
        dirs=(d,(-d[0],-d[1])) if f in switchfans else (d,)
        for fd in dirs:
            x=f
            for _ in range(30):
                x=(x[0]+fd[0],x[1]+fd[1])
                if x in wall: break
                lanes0.add(x)
    stage0=set(lanes0)|{(p[0]+dx,p[1]+dy) for p in lanes0 for dx,dy,_ in D}
    def windmap(cr,Lp,op,tog,rafts=frozenset()):
        W={}
        if not fans: return W
        for f,d in fans.items():
            if tog[0]==1:
                if f not in switchfans: continue
                d=(-d[0],-d[1])
            x=f
            for _ in range(30):
                x=(x[0]+d[0],x[1]+d[1])
                if x in wall or x in cr or x==Lp or x in portal or x in levers or x in gems or gblk(x,rafts): break
                if x in doors and not op.get(doors[x],False): break
                if x in twalls and up(x,tog): break
                W[x]=d
        return W
    def blow(p,W,cr,holes,Lp,op,tog,rafts=frozenset()):
        d=W.get(p)
        if not d: return p
        for _ in range(30):
            n=(p[0]+d[0],p[1]+d[1])
            if n in wall or n in cr or n==Lp or n in portal or n in levers or n in gems or n in holes or gblk(n,rafts): break
            if n in doors and not op.get(doors[n],False): break
            if n in twalls and up(n,tog): break
            p=n
        return p
    def norm(s):
        A,L,crt,holes,rafts,frozen,tog=s
        if not fans: return s
        cr=dict(crt); op=opened(cr,(A,L))
        W=windmap(cr,L,op,tog,rafts)
        return (blow(A,W,cr,holes,L,op,tog,rafts),)+s[1:]
    def up(p,tog):
        g,inv=twalls[p]; return (tog[TOG[g]]==1)==bool(inv)
    for dp,dc in doors.items():
        for dx,dy,_ in D:
            q=(dp[0]+dx,dp[1]+dy)
            assert not (q in plates and plates[q]==dc), ('plaka kapıya bitişik', dp)
    byc={}; dbyc={}
    for p,c in plates.items(): byc.setdefault(c,[]).append(p)
    for p,c in det.items(): dbyc.setdefault(c,[]).append(p)
    colors=set(byc)|set(dbyc)
    def trace(cr,dop):
        lit=set()
        for e,d in emits.items():
            x,y=e; dx,dy=d
            for _ in range(200):
                x+=dx; y+=dy; p=(x,y)
                if p in hard or p in emits: break
                if p in doors and not dop.get(doors[p],False): break
                if p in twalls and up(p,TG[0]): break
                if p in cr:
                    v=cr[p]
                    if v not in (2,3): break
                    dx,dy=((-dy,-dx) if v==2 else (dy,dx)); continue
                if p in det: lit.add(p); break
                if p in portal: x,y=portal[p][0]
        return lit
    def opened(cr,anchors):
        res={c:False for c in colors}
        for _ in range(3):
            lit=trace(cr,res) if emits else set()
            new={c: all((q in cr) or q in anchors for q in byc.get(c,[])) and all(q in lit for q in dbyc.get(c,[])) for c in colors}
            if new==res: break
            res=new
        return res
    TG=[(0,0)]
    def gblk(t,rafts): return ('T',)+t in rafts or ('E',)+t in rafts
    def enter(t,isGunes,cr,holes,rafts,frozen,op):
        if gblk(t,rafts): return False
        if t in wall or t in holes or t in cr or t in portal or t in levers: return False
        if t in twalls and up(t,TG[0]): return False
        if t in water and t not in rafts and t not in frozen and isGunes: return False
        if t in doors and not op.get(doors[t],False): return False
        return True
    def slide(t,d,isGunes,cr,holes,rafts,frozen,op):
        g=0
        while (t in ice0 or t in frozen) and g<40:
            n=(t[0]+d[0],t[1]+d[1])
            if not enter(n,isGunes,cr,holes,rafts,frozen,op): break
            t=n; g+=1
        return t
    belts=m.get('belts',{})
    beltgrp=m.get('beltgrp',{})
    def carry(t,isGunes,cr,holes,rafts,frozen,op):
        for _ in range(40):
            d=belts.get(t)
            if d is None: break
            if TG[0][0 if beltgrp.get(t)=='A' else 1]==1: d=(-d[0],-d[1])
            n=(t[0]+d[0],t[1]+d[1])
            if not enter(n,isGunes,cr,holes,rafts,frozen,op): break
            t=n
        return t
    bstage=sorted({(p[0]+dx,p[1]+dy) for p in belts for dx,dy,_ in D}-set(belts))
    def useP(t,isGunes,cr):
        q2,c=portal[t]
        if c=='1' and not isGunes: return None
        if c=='2' and isGunes: return None
        if q2 in cr: return None
        return q2
    def reach(start,isGunes,cr,holes,rafts,frozen,op,W=None,Lp=None):
        seen={start}; q=[start]
        while q:
            p=q.pop()
            for dx,dy,_ in D:
                t=(p[0]+dx,p[1]+dy)
                if t in portal:
                    t=useP(t,isGunes,cr)
                    if t is None: continue
                    if t in seen: continue
                    seen.add(t); q.append(t); continue
                if not enter(t,isGunes,cr,holes,rafts,frozen,op): continue
                t=slide(t,(dx,dy),isGunes,cr,holes,rafts,frozen,op)
                if t in belts: t=carry(t,isGunes,cr,holes,rafts,frozen,op)
                if W and t in W: t=blow(t,W,cr,holes,Lp,op,TG[0],rafts)
                if t in seen: continue
                seen.add(t); q.append(t)
        return seen
    def key(s):
        A,L,crt,holes,rafts,frozen,tog=s
        TG[0]=tog
        cr=dict(crt)
        opa=opened(cr,(L,))
        ka=A if (A in plates or A==G or A in levers or A in lanes0) else frozenset(reach(A,False,cr,holes,rafts,frozen,opa,windmap(cr,L,opa,tog,rafts),L))
        kl=L if (L in plates or L==G or L in levers or L in lanes0) else frozenset(reach(L,True,cr,holes,rafts,frozen,opened(cr,(A,))))
        return (ka,kl,crt,holes,rafts,frozen,tog)
    garden=bool(m.get('thorns') or m.get('seeds'))
    start=(m['A'],m['L'],tuple(sorted(m['crates'].items())),frozenset(m['holes']),frozenset({('T',)+p for p in m.get('thorns',())}|{('E',)+p for p in m.get('seeds',())}),frozenset(),(0,0))
    start=norm(start)
    k0=key(start); prev={k0:None}; q=deque([(start,k0)]); n=0
    while q:
        s,ks=q.popleft(); n+=1
        A,L,crt,holes,rafts,frozen,tog=s
        TG[0]=tog
        if A==G and L==G:
            path=[]; cur=ks
            while prev[cur]: cur,mv=prev[cur]; path.append(mv)
            return dict(ok=True,macro=len(path),pushes=sum(1 for p in path if p[1]=='push'),path=path[::-1],states=n)
        if n>maxstates: return dict(ok=False,reason='limit',states=n)
        cr=dict(crt)
        for hi in (0,1):
            me=A if hi==0 else L; other=L if hi==0 else A; isGunes=hi==1
            op=opened(cr,(other,))
            R=reach(me,isGunes,cr,holes,rafts,frozen,op,None if isGunes else windmap(cr,L,op,tog,rafts),L)
            def emit(ns,mv):
                if len(ns)==6: ns=ns+(tog,)
                ns=norm(ns)
                kn=key(ns); TG[0]=tog
                if kn not in prev: prev[kn]=(ks,mv); q.append((ns,kn))
            # şalterler: bölgeye komşu şaltere bas (ya da üstündeysen in-çık)
            for lv,gname in levers.items():
                adj=any(((lv[0]+dx,lv[1]+dy) in R) for dx,dy,_ in D)
                if not adj: continue
                if lv in cr: continue
                gi=TOG[gname]; nt=list(tog); nt[gi]=1-nt[gi]; nt=tuple(nt)
                okk=True
                for p2,(g2,inv) in twalls.items():
                    if g2!=gname: continue
                    if (nt[gi]==1)==bool(inv) and (p2 in cr or p2==other or p2==lv): okk=False; break
                if not okk: continue
                ns=norm(((lv,L) if hi==0 else (A,lv))+(crt,holes,rafts,frozen,nt))
                kn=key(ns); TG[0]=tog
                if kn not in prev: prev[kn]=(ks,('al'[hi],'lever',lv)); q.append((ns,kn))
            if garden:
                for s0 in R:
                    for dx,dy,ch in D:
                        t=(s0[0]+dx,s0[1]+dy)
                        if isGunes and ('T',)+t in rafts:
                            seen={t}; qq=[t]
                            while qq:
                                p=qq.pop()
                                for ex,ey,_ in D:
                                    a2=(p[0]+ex,p[1]+ey)
                                    if a2 in seen: continue
                                    if ('T',)+a2 in rafts or ('V',)+a2 in rafts: seen.add(a2); qq.append(a2)
                            if any(c in cr or c==other or c==s0 for c in seen): continue
                            nr=set(rafts); nh=set(holes)
                            for c in seen:
                                if ('T',)+c in nr: nr.discard(('T',)+c)
                                else: nr.discard(('V',)+c); nh.add(c)
                            emit(((s0,L) if hi==0 else (A,s0))+(crt,frozenset(nh),frozenset(nr),frozen),('al'[hi],'burn',s0,ch))
                        elif not isGunes and ('E',)+t in rafts:
                            nr=set(rafts); nr.discard(('E',)+t); nh=set(holes)
                            n2=(t[0]+dx,t[1]+dy)
                            while n2 in nh and n2 not in wall:
                                nh.discard(n2); nr.add(('V',)+n2); n2=(n2[0]+dx,n2[1]+dy)
                            emit(((s0,L) if hi==0 else (A,s0))+(crt,frozenset(nh),frozenset(nr),frozen),('al'[hi],'water',s0,ch))
            if magnet:
                def rayfree(p,ray=False):
                    if p in hard or p in emits or p in det or p in portal or p in levers or p in gems or p in holes or gblk(p,rafts): return False
                    if p in water and p not in rafts and p not in frozen and not ray: return False
                    if p in doors and not op.get(doors[p],False): return False
                    if p in twalls and up(p,tog): return False
                    if p==other: return False
                    return True
                for s0 in R:
                    for dx,dy,ch in D:
                        x=(s0[0]+dx,s0[1]+dy); dist=1
                        while rayfree(x,True) and x not in cr and dist<30: x=(x[0]+dx,x[1]+dy); dist+=1
                        if cr.get(x)!=1: continue
                        ncr=dict(cr); nh=holes
                        if isGunes:
                            if dist==1: continue
                            t1=(s0[0]+dx,s0[1]+dy)
                            if t1 in water and t1 not in rafts and t1 not in frozen: continue
                            del ncr[x]; ncr[t1]=1
                        else:
                            b=x; moved=False
                            while True:
                                nb=(b[0]+dx,b[1]+dy)
                                if nb in nh and nb!=other: nh=nh-{nb}; b=None; moved=True; break
                                if not rayfree(nb) or nb in ncr or nb==G or nb==s0: break
                                b=nb; moved=True
                            if not moved: continue
                            del ncr[x]
                            if b is not None: ncr[b]=1
                        emit(((s0,L) if hi==0 else (A,s0))+(tuple(sorted(ncr.items())),nh,rafts,frozen),('al'[hi],'mag',s0,ch))
            for c in list(plates)+[G]+(list(lanes0) if isGunes else list(stage0))+bstage:
                if c in R and c!=me and c not in cr:
                    emit(((c,L) if hi==0 else (A,c))+(crt,holes,rafts,frozen),('al'[hi],'walk',c))
            for t,hv in cr.items():
                if hv==1 and not isGunes: continue
                for dx,dy,ch in D:
                    sxy=(t[0]-dx,t[1]-dy)
                    if sxy not in R: continue
                    ncr=dict(cr); nh=holes; nr=rafts; nf=frozen
                    opp=opened(cr,(other,sxy))
                    if hv==4 and isGunes:
                        del ncr[t]
                        emit(((sxy,L) if hi==0 else (A,sxy))+(tuple(sorted(ncr.items())),nh,nr,nf),('al'[hi],'push',sxy,ch))
                        continue
                    def blocked(b):
                        if gblk(b,rafts) or b in belts: return True
                        if b in wall or b in cr or b==G or b in gems or b==oth[0] or b in levers: return True
                        if b in twalls and up(b,tog): return True
                        if b in doors and not opp.get(doors[b],False): return True
                        return False
                    b=(t[0]+dx,t[1]+dy)
                    if b in portal:
                        if hv==4: continue
                        pq=portal[b][0]; e2=(pq[0]+dx,pq[1]+dy)
                        if (e2 in twalls and up(e2,tog)) or e2 in levers: continue
                        if gblk(e2,rafts) or e2 in belts: continue
                        if e2 in hard or e2 in emits or e2 in det or e2 in portal or e2 in cr or e2==other or e2==me or e2==G or e2 in gems: continue
                        if e2 in doors and not opp.get(doors[e2],False): continue
                        del ncr[t]
                        if e2 in holes:
                            if hv>=2: continue
                            nh=holes-{e2}
                        elif e2 in water and e2 not in rafts and e2 not in frozen:
                            if hv!=0: continue
                            nr=rafts|{e2}
                        else: ncr[e2]=hv
                        emit(((sxy,L) if hi==0 else (A,sxy))+(tuple(sorted(ncr.items())),nh,nr,nf),('al'[hi],'push',sxy,ch))
                        continue
                    oth=[other]; reloc=None
                    if b==other and hv!=4 and not fans and not (other in plates or other==G or other in levers):
                        for ex,ey,_ in D:
                            c2=(b[0]+ex,b[1]+ey)
                            if c2 in (t,sxy) or c2 in ice0 or c2 in frozen or c2 in portal: continue
                            if enter(c2,not isGunes,cr,holes,rafts,frozen,opened(cr,(me,))): reloc=c2; break
                        if reloc is None: continue
                        oth[0]=None
                    if blocked(b): continue
                    del ncr[t]
                    if hv==4:
                        x=t
                        while True:
                            nb=(x[0]+dx,x[1]+dy)
                            if blocked(nb) or nb in ncr or nb in portal: break
                            x=nb
                            if x in nh: nh=nh-{x}; x=None; break
                            if x in water and x not in nr and x not in nf: nf=nf|{x}; x=None; break
                        if x is not None: ncr[x]=4
                    else:
                        if hv>=2 and ((b in holes) or (b in water and b not in rafts and b not in frozen)): continue
                        if b in holes: nh=holes-{b}
                        elif b in water and b not in rafts and b not in frozen:
                            if hv: continue
                            nr=rafts|{b}
                        else: ncr[b]=hv
                    o2=reloc or other
                    opn=opened(ncr,(o2,))
                    land=t
                    if enter(t,isGunes,ncr,nh,nr,nf,opn): land=slide(t,(dx,dy),isGunes,ncr,nh,nr,nf,opn)
                    if land in belts: land=carry(land,isGunes,ncr,nh,nr,nf,opn)
                    emit(((land,o2) if hi==0 else (o2,land))+(tuple(sorted(ncr.items())),nh,nr,nf),('al'[hi],'push',sxy,ch))
    return dict(ok=False,reason='no',states=n)
if __name__=='__main__':
    lv=json.load(open(sys.argv[1])); only=sys.argv[2:]
    for k in sorted(lv,key=int):
        if only and k not in only: continue
        r=msolve(parse(lv[k]['map']))
        print(k, lv[k]['name'], 'OK' if r['ok'] else 'YOK:'+r.get('reason',''), r.get('macro'), r.get('pushes'), r['states'], flush=True)
