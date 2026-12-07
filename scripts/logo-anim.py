import re, subprocess, math, sys
import numpy as np
from PIL import Image
from skimage.morphology import skeletonize
from scipy import ndimage as ndi
import networkx as nx

SRC='/home/claude/estudiodistinto/public/logo.svg'
S=3  # factor de rasterizado
svg=open(SRC).read()
vb=re.search(r'viewBox="([^"]*)"',svg).group(1).split(); X0,Y0,W,H=map(float,vb)
groups=re.findall(r'(<g transform="[^"]*">)<path d="([^"]*)" fill="#10069F" fill-rule="evenodd"/></g>',svg)
groups.sort(key=lambda g: float(re.search(r'translate\(([^,]*),([^)]*)\)',g[0]).group(2)))  # arriba primero

def raster(g):
    s=f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{X0} {Y0} {W} {H}" width="{int(W*S)}" height="{int(H*S)}">{g[0]}<path d="{g[1]}" fill="#000" fill-rule="evenodd"/></g></svg>'
    open('t.svg','w').write(s)
    subprocess.run(['rsvg-convert','t.svg','-o','t.png','-b','white'],check=True)
    a=np.array(Image.open('t.png').convert('L'))
    return a<128

NB=[(-1,-1),(-1,0),(-1,1),(0,-1),(0,1),(1,-1),(1,0),(1,1)]
def strokes_from_mask(m):
    sk=skeletonize(m)
    dist=ndi.distance_transform_edt(m)
    G=nx.Graph()
    ys,xs=np.nonzero(sk)
    pts=set(zip(ys.tolist(),xs.tolist()))
    for (y,x) in pts:
        for dy,dx in NB:
            q=(y+dy,x+dx)
            if q in pts: G.add_edge((y,x),q)
    # quitar triángulos: diagonales redundantes
    for n in list(G.nodes):
        pass
    return G,dist

def prune(G,minlen=10,iters=2):
    for _ in range(iters):
        ends=[n for n in G if G.degree(n)==1]
        for e in ends:
            if e not in G: continue
            path=[e]; cur=e; prev=None
            while True:
                nb=[n for n in G[cur] if n!=prev]
                if len(nb)!=1: break
                prev,cur=cur,nb[0]; path.append(cur)
                if G.degree(cur)!=2: break
                if len(path)>minlen: break
            if len(path)<=minlen and G.degree(path[-1])>=3:
                G.remove_nodes_from(path[:-1])
        G.remove_nodes_from([n for n in list(G) if G.degree(n)==0])
    return G

def chains(G):
    nodes={n for n in G if G.degree(n)!=2}
    seen=set(); out=[]
    def walk(a,b):
        p=[a,b]; prev,cur=a,b
        while cur not in nodes:
            nxt=[n for n in G[cur] if n!=prev]
            if not nxt: break
            prev,cur=cur,nxt[0]; p.append(cur)
            if cur==a: break
        return p
    for n in nodes:
        for m in G[n]:
            key=(n,m)
            if key in seen: continue
            p=walk(n,m)
            seen.add((p[0],p[1])); seen.add((p[-1],p[-2]))
            out.append(p)
    # ciclos puros
    visited=set(x for c in out for x in c)
    for comp in nx.connected_components(G):
        if not (comp & visited):
            start=next(iter(comp)); p=walk(start,next(iter(G[start])))
            out.append(p)
    return out

def direction(p,end,k=8):
    seg=p[:k+1] if end==0 else p[-k-1:][::-1]
    (y0,x0),(y1,x1)=seg[0],seg[-1]
    d=np.array([x1-x0,y1-y0],float); n=np.linalg.norm(d)
    return d/n if n else d

def stitch(G,ch):
    # cluster de junciones
    J={n for n in G if G.degree(n)>=3}
    Jg=G.subgraph(J); cid={}
    for i,c in enumerate(nx.connected_components(Jg)):
        for n in c: cid[n]=i
    ends=[]  # (chain idx, which end, node-cluster key)
    for i,p in enumerate(ch):
        for e,n in ((0,p[0]),(1,p[-1])):
            key=('J',cid[n]) if n in cid else ('E',n)
            ends.append((i,e,key))
    from collections import defaultdict
    byk=defaultdict(list)
    for i,e,k in ends: byk[k].append((i,e))
    link={}  # (i,e)->(j,f)
    for k,lst in byk.items():
        if k[0]!='J' or len(lst)<2: continue
        cand=[]
        for a in range(len(lst)):
            for b in range(a+1,len(lst)):
                (i,e),(j,f)=lst[a],lst[b]
                if i==j: continue
                da=direction(ch[i],e); db=direction(ch[j],f)
                cosang=-np.dot(da,db)  # 1 = recto
                cand.append((cosang,lst[a],lst[b]))
        cand.sort(reverse=True); used=set()
        for c,a,b in cand:
            if c<0.35: break
            if a in used or b in used: continue
            link[a]=b; link[b]=a; used.add(a); used.add(b)
    # armar strokes
    done=set(); strokes=[]
    for i in range(len(ch)):
        if i in done: continue
        # ir al principio
        cur,e=i,0; path_ids=[]
        # retroceder
        start=(i,0); seenb={i}
        while start in link:
            j,f=link[start]
            if j in seenb: break
            seenb.add(j); start=(j,1-f)
        # ahora recorrer desde start
        j,e=start; seq=[]
        while True:
            seq.append((j,e)); done.add(j)
            nxt=link.get((j,1-e))
            if not nxt or nxt[0] in done: break
            j,e=nxt[0],nxt[1]
        poly=[]
        for j,e in seq:
            p=ch[j] if e==0 else ch[j][::-1]
            poly+=p
        strokes.append(poly)
    return strokes

def rdp(pts,eps):
    pts=np.array(pts,float)
    if len(pts)<3: return pts
    a,b=pts[0],pts[-1]; ab=b-a; L=np.linalg.norm(ab)
    if L==0: d=np.linalg.norm(pts-a,axis=1)
    else: d=np.abs(ab[0]*(pts[:,1]-a[1])-ab[1]*(pts[:,0]-a[0]))/L
    i=int(np.argmax(d))
    if d[i]>eps:
        l=rdp(pts[:i+1],eps); r=rdp(pts[i:],eps); return np.vstack([l[:-1],r])
    return np.array([a,b])

def smooth_path(P):
    # P: Nx2 en (x,y) unidades del viewBox; Catmull-Rom -> cúbicas
    if len(P)==2: return f'M{P[0][0]:.1f},{P[0][1]:.1f}L{P[1][0]:.1f},{P[1][1]:.1f}'
    d=f'M{P[0][0]:.1f},{P[0][1]:.1f}'
    for i in range(len(P)-1):
        p0=P[max(i-1,0)];p1=P[i];p2=P[i+1];p3=P[min(i+2,len(P)-1)]
        c1=p1+(p2-p0)/6; c2=p2-(p3-p1)/6
        d+=f'C{c1[0]:.1f},{c1[1]:.1f} {c2[0]:.1f},{c2[1]:.1f} {p2[0]:.1f},{p2[1]:.1f}'
    return d

def plen(P): return float(np.sum(np.linalg.norm(np.diff(P,axis=0),axis=1)))

all_words=[]
widths=[]
for g in groups:
    m=raster(g)
    G,dist=strokes_from_mask(m)
    G=prune(G)
    ch=chains(G)
    st=stitch(G,ch)
    words=[]
    for poly in st:
        yx=np.array(poly,float)
        if len(yx)<6: continue
        widths+= [dist[y,x] for y,x in poly[::4]]
        xy=yx[:,::-1]
        # orientar: de izquierda a derecha
        if xy[0,0]>xy[-1,0]: xy=xy[::-1]
        s=rdp(xy,1.6)
        P=np.column_stack([X0+s[:,0]/S, Y0+s[:,1]/S])
        words.append(P)
    all_words.append(words)
    print('palabra: strokes',len(words))
sw=float(np.median(widths))*2/S
print('ancho de trazo (u)',round(sw,2))

# orden dentro de cada palabra: por x inicial; trazos largos casi rectos (tachas) al final
out_paths=[]; t=0.0
SPEED=1400.0  # unidades/seg
for words in all_words:
    ws=[]
    xs_all=np.concatenate(words); wx=xs_all[:,0].max()-xs_all[:,0].min()
    for P in words:
        ext=P[:,0].max()-P[:,0].min()
        straight=(ext/ max(plen(P),1e-6))>0.9 and ext>0.35*wx
        ws.append((1 if straight else 0, P[:,0].min(), P))
    ws.sort(key=lambda x:(x[0],x[1]))
    for _,_,P in ws:
        L=plen(P); dur=max(0.08,L/SPEED)
        out_paths.append((smooth_path(P),dur,t))
        t+=dur+0.03
    t+=0.2
TOTAL=t
print('total',round(TOTAL,2),'trazos',len(out_paths))

groups_svg=''.join(f'{g[0]}<path d="{g[1]}" fill="#10069F" fill-rule="evenodd"/></g>' for g in groups)
paths=''.join(f'<path class="s" pathLength="1" style="animation-delay:{d:.2f}s;animation-duration:{u:.2f}s" d="{p}"/>' for p,u,d in out_paths)
style=f'''<style>
.s{{fill:none;stroke:#10069F;stroke-width:{sw*0.9:.2f};stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:1;stroke-dashoffset:1;animation:d 1s ease-in-out forwards}}
@keyframes d{{to{{stroke-dashoffset:0}}}}
.f{{opacity:0;animation:f .35s linear {TOTAL:.2f}s forwards}}
@keyframes f{{to{{opacity:1}}}}
@media (prefers-reduced-motion:reduce){{.s{{animation:none;stroke-dashoffset:0}}.f{{animation:none;opacity:1}}}}
</style>'''
svgout=f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{X0:g} {Y0:g} {W:g} {H:g}" width="{W:g}" height="{H:g}">{style}<g>{paths}</g><g class="f">{groups_svg}</g></svg>'
open('/home/claude/estudiodistinto/public/logo-anim.svg','w').write(svgout)
open('total.txt','w').write(f'{TOTAL:.2f}')
