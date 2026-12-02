"""Rebuild src/data.js: bright stars (HYG v4.1 via demo 65 sky.x3d), precession and obliquity (ERFA via the same demo), Petrie survey, and Gaia GCNS (scivis cosmos-data.js).
Run: python3 -I mkdata.py  (reads other folders, writes only src/data.js)"""
import re, json, math, struct, zlib, base64, hashlib
import os
B=os.environ.get('GIZA_NUMBERS','../demo-frontpage-95/docs/demos/blender-giza-numbers').rstrip('/')+'/'  # x3d.demo docs/demos/blender-giza-numbers
GCNS=os.environ.get('SCIVIS_COSMOS','../scivis/src/cosmos-data.js')
x=open(B+'v4/assets/sky.x3d').read(); sky=json.load(open(B+'v4/assets/sky-data.json')); cel=json.load(open(B+'v6/assets/celestial-data.json')); sur=json.load(open(B+'v6/assets/survey.json'))
i=x.index("DEF='StarsBright'"); g=lambda k: list(map(float,re.search(k+"='([^']*)'",x[i:]).group(1).split()))
P,S,C=g('positions'),g('scales'),g('sphericalHarmonicsDegree0Coef0'); n=sky['bright']
lab={l['i']:l for l in sky['labels']}; out=[]; err=[]
for k in range(n):
    p=P[3*k:3*k+3]; d=math.dist(p,(0,0,0)); sig=math.degrees(S[3*k]/d); m=2-math.log10(sig/0.10)/0.13
    if k in lab: err.append(abs(m-lab[k]['m'])); m=lab[k]['m']
    rgb=[.5+.28209479*c for c in C[3*k:3*k+3]]; out.append((p,d,m,rgb))
print('stars',n,'magnitude recovery vs labels: max %.3f mean %.3f'%(max(err),sum(err)/len(err)))
b=b''.join(struct.pack('<4f4B',*(c/s[1] for c in s[0]),s[1],max(0,min(255,round((s[2]+2)*25))),*[max(0,min(255,round(c*255))) for c in s[3]]) for s in out)
mv={m['i']:m['v'] for m in sky['movers'] if m['i']<n}
D=dict(n=n,stars=base64.b64encode(zlib.compress(b,9)).decode(),mag=base64.b64encode(zlib.compress(struct.pack('<%df'%n,*[s[2] for s in out]),9)).decode(),
 names=[[l['i'],l['n'],round(l['m'],2),l['d']] for l in sky['labels'] if l['t']==1 and l['i']<n],
 bayer=[[l['i'],l['n']] for l in sky['labels'] if l['t']==2 and l['i']<n and l['m']<3.6],
 lines=[[a,c,nm] for a,c,nm in sky['lines'] if a<n and c<n], movers=[[k]+v for k,v in mv.items()],
 prec=sky['precession'], obl=cel['obliquity'], survey=sur['squares']['casing'], survey_core=sur['squares']['core'], src='HYG v4.1 (David Nash, CC BY-SA 4.0); ERFA 2.0.1.5 ltp/ltpecl (Vondrak 2011) sampled every 50 years; Petrie 1883 ss.20-21', sky_sha256=hashlib.sha256(x.encode()).hexdigest())
c=open(GCNS).read(); gi=c.index('{'); G=json.loads(c[gi:c.rindex('}')+1]); print({k:(len(v) if hasattr(v,'__len__') else v) for k,v in G.items()})
dec=lambda s:zlib.decompress(base64.b64decode(s)); xyz=struct.unpack('<%dh'%(3*G['n']),dec(G['xyz'])); mg=struct.unpack('<%dh'%G['n'],dec(G['mg'])); col=struct.unpack('<%dh'%G['n'],dec(G['col']))
# which axes? match against HYG nearby stars turned to galactic
R=[[-0.0548755604,-0.8734370902,-0.4838350155],[0.4941094279,-0.4448296300,0.7469822445],[-0.8676661490,-0.1980763734,0.4559837762]]
near=[]
for p,d,m,rgb in out:
    dp=d/3.2615638
    if 8<dp<40: e=(p[2]/3.2615638,p[0]/3.2615638,p[1]/3.2615638); near.append([sum(R[a][j]*e[j] for j in range(3)) for a in range(3)])
import itertools
pts=[(xyz[3*k]/100,xyz[3*k+1]/100,xyz[3*k+2]/100) for k in range(G['n'])]; grid={}
for q in pts: grid.setdefault(tuple(int(v//1) for v in q),[]).append(q)
def score(f):
    h=0
    for s in near[:300]:
        q=f(s); c=tuple(int(v//1) for v in q); 
        h+=any(math.dist(q,r)<.35 for dx in(-1,0,1) for dy in(-1,0,1) for dz in(-1,0,1) for r in grid.get((c[0]+dx,c[1]+dy,c[2]+dz),()) )
    return h
best=[]
for pm in itertools.permutations(range(3)):
    for sg in itertools.product((1,-1),repeat=3): best.append((score(lambda s:[sg[a]*s[pm[a]] for a in range(3)]),pm,sg))
best.sort(reverse=True); print('GCNS axes (of 300):',best[:3])
D['gaia']=dict(n=G['n'],total=G['total'],xyz=G['xyz'],mg=G['mg'],col=G['col'],axes=[best[0][1],best[0][2]],matched=best[0][0],tried=300,src='Gaia Catalogue of Nearby Stars (Smart et al. 2021), ESA/Gaia/DPAC, through scivis cosmos-data.js')
s='window.GIZADATA='+json.dumps(D,separators=(',',':'),ensure_ascii=False)+';'; open('src/data.js','w').write(s); print(len(s)/1e6,'MB')
