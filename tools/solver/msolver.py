# Makro çözücü: durum = iki kahramanın "çapa" hücresi + sandıklar + çukurlar + sallar.
# Kahraman serbestçe yürür; geçişler yalnızca: plakaya/kalbe yürü, sandık it.
import sys, json
from collections import deque
from solver import parse, D
def msolve(m, maxstates=3_000_000):
    wall,water,plates,doors,G,gems=m['wall'],m['water'],m['plates'],m['doors'],m['G'],m['gems']
    for dp,dc in doors.items():
        for dx,dy,_ in D:
            q=(dp[0]+dx,dp[1]+dy)
            assert not (q in plates and plates[q]==dc), ('plaka kapıya bitişik', dp)
    byc={}
    for p,c in plates.items(): byc.setdefault(c,[]).append(p)
    emits,det,hard=m['emit'],m['det'],m['hardwall']
    dbyc={}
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
                if p in cr:
                    v=cr[p]
                    if v<2: break
                    dx,dy=((-dy,-dx) if v==2 else (dy,dx)); continue
                if p in det: lit.add(p); break
        return lit
    def opened(cr,anchors):
        res={c:False for c in colors}
        for _ in range(3):
            lit=trace(cr,res) if emits else set()
            new={c: all((q in cr) or q in anchors for q in byc.get(c,[])) and all(q in lit for q in dbyc.get(c,[])) for c in colors}
            if new==res: break
            res=new
        return res
    def reach(start,isGunes,cr,holes,rafts,op):
        seen={start}; q=[start]
        while q:
            p=q.pop()
            for dx,dy,_ in D:
                t=(p[0]+dx,p[1]+dy)
                if t in seen or t in wall or t in holes or t in cr: continue
                if t in water and t not in rafts and isGunes: continue
                if t in doors and not op.get(doors[t],False): continue
                seen.add(t); q.append(t)
        return seen
    def key(s):
        A,L,crt,holes,rafts=s
        cr=dict(crt)
        ka=A if (A in plates or A==G) else ('R',min(reach(A,False,cr,holes,rafts,opened(cr,(L,)))))
        kl=L if (L in plates or L==G) else ('R',min(reach(L,True,cr,holes,rafts,opened(cr,(A,)))))
        return (ka,kl,crt,holes,rafts)
    start=(m['A'],m['L'],tuple(sorted(m['crates'].items())),frozenset(m['holes']),frozenset())
    k0=key(start); prev={k0:None}; q=deque([(start,k0)]); n=0
    while q:
        s,ks=q.popleft(); n+=1
        A,L,crt,holes,rafts=s
        if A==G and L==G:
            path=[]; cur=ks
            while prev[cur]: cur,mv=prev[cur]; path.append(mv)
            return dict(ok=True,macro=len(path),pushes=sum(1 for p in path if p[1]=='push'),path=path[::-1],states=n)
        if n>maxstates: return dict(ok=False,reason='limit',states=n)
        cr=dict(crt)
        for hi in (0,1):
            me=A if hi==0 else L; other=L if hi==0 else A; isGunes=hi==1
            op=opened(cr,(other,))
            R=reach(me,isGunes,cr,holes,rafts,op)
            def emit(ns,mv):
                kn=key(ns)
                if kn not in prev: prev[kn]=(ks,mv); q.append((ns,kn))
            for c in list(plates)+[G]:
                if c in R and c!=me and c not in cr:
                    emit(((c,L) if hi==0 else (A,c))+(crt,holes,rafts),('al'[hi],'walk',c))
            for t,hv in cr.items():
                if hv==1 and not isGunes: continue
                for dx,dy,ch in D:
                    sxy=(t[0]-dx,t[1]-dy)
                    if sxy not in R: continue
                    b=(t[0]+dx,t[1]+dy)
                    if b in wall or b in cr or b==G or b in gems: continue
                    if b==other and (other in plates or other==G): continue
                    if b in doors and not opened(cr,(other,sxy)).get(doors[b],False): continue
                    ncr=dict(cr); del ncr[t]; nh=holes; nr=rafts
                    if hv>=2 and ((b in holes) or (b in water and b not in rafts)): continue
                    if b in holes: nh=holes-{b}
                    elif b in water and b not in rafts:
                        if hv: continue
                        nr=rafts|{b}
                    else: ncr[b]=hv
                    emit(((t,L) if hi==0 else (A,t))+(tuple(sorted(ncr.items())),nh,nr),('al'[hi],'push',sxy,ch))
    return dict(ok=False,reason='no',states=n)
if __name__=='__main__':
    lv=json.load(open(sys.argv[1])); only=sys.argv[2:] 
    for k in sorted(lv,key=int):
        if only and k not in only: continue
        m=parse(lv[k]['map']); r=msolve(m)
        print(k, lv[k]['name'], 'OK' if r['ok'] else 'YOK:'+r.get('reason',''), 'makro',r.get('macro'),'itme',r.get('pushes'), 'durum', r['states'], flush=True)
