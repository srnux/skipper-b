import math, random
random.seed(7)
W,H=1400,1130
X0,X1,Y0,Y1=90,1310,90,910   # chart frame
LAT0,LAT1=43*60+22,43*60+29   # minutes (bottom, top)
LON0,LON1=16*60+10,16*60+25
kx=(X1-X0)/(LON1-LON0); ky=kx/math.cos(math.radians(43.42))
# vertical fit: 7' * ky
H_needed=(LAT1-LAT0)*ky
Y0=int((Y1+Y0)/2-H_needed/2); Y1=int(Y0+H_needed)
def P(lat,lon): return (X0+(lon-LON0)*kx, Y1-(lat-LAT0)*ky)

def blob(cx,cy,rx,ry,seed,n=90,rough=.18,rot=0):
    r=random.Random(seed); a=[r.uniform(-1,1) for _ in range(7)]; ph=[r.uniform(0,6.3) for _ in range(7)]
    pts=[]
    for i in range(n):
        t=2*math.pi*i/n; f=1
        for k in range(7): f+=rough*a[k]/(k+1)*math.sin((k+2)*t+ph[k])
        x=rx*f*math.cos(t); y=ry*f*math.sin(t)
        xr=x*math.cos(rot)-y*math.sin(rot); yr=x*math.sin(rot)+y*math.cos(rot)
        pts.append((cx+xr,cy+yr))
    return pts
def scale(pts,c,s,extra=0):
    cx,cy=c; out=[]
    for x,y in pts:
        dx,dy=x-cx,y-cy; d=math.hypot(dx,dy) or 1
        out.append((cx+dx*s+dx/d*extra, cy+dy*s+dy/d*extra))
    return out
def path(pts):
    # smooth closed path via Catmull-Rom
    n=len(pts); d=f"M{pts[0][0]:.1f} {pts[0][1]:.1f}"
    for i in range(n):
        p0,p1,p2,p3=pts[i-1],pts[i],pts[(i+1)%n],pts[(i+2)%n]
        c1=(p1[0]+(p2[0]-p0[0])/6,p1[1]+(p2[1]-p0[1])/6); c2=(p2[0]-(p3[0]-p1[0])/6,p2[1]-(p3[1]-p1[1])/6)
        d+=f" C{c1[0]:.1f} {c1[1]:.1f} {c2[0]:.1f} {c2[1]:.1f} {p2[0]:.1f} {p2[1]:.1f}"
    return d+" Z"
def inside(pt,poly):
    x,y=pt; c=False
    for i in range(len(poly)):
        x1,y1=poly[i-1]; x2,y2=poly[i]
        if (y1>y)!=(y2>y) and x<(x2-x1)*(y-y1)/(y2-y1)+x1: c=not c
    return c
def dist(pt,poly): return min(math.hypot(pt[0]-x,pt[1]-y) for x,y in poly)

# islands
I1=blob(520,560,250,120,3,rot=-.35)        # Otok Lastovac
I2=blob(1010,690,120,70,11,rot=.4)          # Otok Mrkan
I3=blob(800,355,24,15,5,n=40,rough=.1)      # Hrid Galeb (small)
# mainland top-right
ML=[(X1,Y0),(X1,260),(1240,250),(1190,215),(1150,230),(1080,190),(1010,175),(960,140),(900,130),(860,Y0)]
islands=[I1,I2,I3]
cent=[(520,560),(1010,690),(800,355)]
def land_d(pt):
    ds=[dist(pt,p) for p in islands]+[dist(pt,ML)]
    if any(inside(pt,p) for p in islands) or inside(pt,ML): return -1
    return min(ds)
s=[]
s.append(f'<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" viewBox="0 0 {W} {H}" font-family="Barlow, Arial, sans-serif">')
s.append('''<defs><style>
.cn{font-family:"Barlow Condensed","Arial Narrow",Arial,sans-serif}
.snd{font-family:"Barlow Condensed","Arial Narrow",Arial,sans-serif;font-style:italic;font-size:15px;fill:#24394a}
.nm{font-family:"Barlow Condensed","Arial Narrow",Arial,sans-serif;font-size:15px;fill:#24394a}
.mg{fill:#A3215F}
</style>
<clipPath id="cl"><rect x="%d" y="%d" width="%d" height="%d"/></clipPath></defs>'''%(X0,Y0,X1-X0,Y1-Y0))
s.append(f'<rect width="{W}" height="{H}" fill="#fbfbf7"/>')
s.append(f'<g clip-path="url(#cl)"><rect x="{X0}" y="{Y0}" width="{X1-X0}" height="{Y1-Y0}" fill="#ffffff"/>')
# depth bands: 20m light blue, 10m blue, 5m darker
for poly,c in zip(islands,cent):
    s.append(f'<path d="{path(scale(poly,c,1,62))}" fill="none" stroke="#7aa9bf" stroke-width="1" stroke-dasharray="8 4 2 4"/>')  # 50? use as 20
for poly,c in zip(islands,cent):
    s.append(f'<path d="{path(scale(poly,c,1,34))}" fill="#d5ebf3" stroke="#7aa9bf" stroke-width="1"/>')  # 10 m
for poly,c in zip(islands,cent):
    s.append(f'<path d="{path(scale(poly,c,1,16))}" fill="#b4d9e8" stroke="#7aa9bf" stroke-width="1"/>')  # 5 m
# mainland shallow
mls=" ".join(f"{x},{y+26}" for x,y in ML[1:-1])
s.append(f'<polygon points="{X1},{Y0} {X1},{286} {mls} {860},{Y0}" fill="#d5ebf3" stroke="#7aa9bf"/>')
# 50 m line big
s.append(f'<path d="{path(scale(I1,cent[0],1,150))}" fill="none" stroke="#7aa9bf" stroke-width="1"/>')
# land
for poly in islands: s.append(f'<path d="{path(poly)}" fill="#EEDB9E" stroke="#3a3a2a" stroke-width="1.6"/>')
s.append('<polygon points="%s" fill="#EEDB9E" stroke="#3a3a2a" stroke-width="1.6"/>'%" ".join(f"{x},{y}" for x,y in ML))
# contour on land (izohipse)
for k,sc in enumerate([.72,.45,.2]):
    s.append(f'<path d="{path(scale(I1,(500,555),sc))}" fill="none" stroke="#b39a55" stroke-width="1"/>')
s.append(f'<path d="{path(scale(I2,cent[1],.5))}" fill="none" stroke="#b39a55" stroke-width="1"/>')
s.append('<circle cx="497" cy="553" r="3" fill="#3a3a2a"/><text x="505" y="548" class="nm" font-size="14">217</text>')
# harbour on I1 north side: find coastal point
s.append('</g>')
SC=s
# soundings
wx_,wy_=min(I1,key=lambda p:p[0]);ex_,ey_=max(I2,key=lambda p:p[0]);nx_,ny_=min(I1,key=lambda p:p[1]);sx_,sy_=max(I1,key=lambda p:p[1])
EXC=[(wx_-20,wy_-40,wx_+170,wy_+40),(ex_-150,ey_-40,ex_+20,ey_+40),(780,330,980,385),(nx_-130,ny_-80,nx_+130,ny_+10),(sx_-80,sy_+30,sx_+60,sy_+70),(640,690,780,800),(540,785,650,815),(960,250,1160,620),(1040,590,1260,820),(140,140,385,385),(690,560,900,720),(420,560,690,620),(860,640,1010,720)]
r=random.Random(4); snd=[]
tries=0
while len(snd)<120 and tries<6000:
    tries+=1
    x=r.uniform(X0+20,X1-20); y=r.uniform(Y0+20,Y1-20)
    d=land_d((x,y))
    if d<10: continue
    if any(math.hypot(x-a,y-b)<48 for a,b,_ in snd): continue
    if any(bx0<x<bx1 and by0<y<by1 for bx0,by0,bx1,by1 in EXC): continue
    import bisect
    bp=[(0,1),(16,5),(34,10),(62,20),(150,50),(400,80)]
    for k in range(len(bp)-1):
        if d<=bp[k+1][0]:
            (a0,v0),(a1,v1)=bp[k],bp[k+1];dep=v0+(d-a0)/(a1-a0)*(v1-v0)+r.uniform(-.8,.8)*(v1-v0)*.3;break
    else: dep=78+r.uniform(-3,4)
    if (x>1150 and y<300): dep=min(dep,30)
    snd.append((x,y,dep))
for x,y,dep in snd:
    if 640<x<760 and 700<y<800: continue
    if dep<20 and r.random()<.6:
        i=int(dep); f=int(round((dep-i)*10))%10
        SC.append(f'<text x="{x:.0f}" y="{y:.0f}" class="snd" text-anchor="middle">{i}<tspan font-size="10" dy="4">{f}</tspan></text>')
    else:
        SC.append(f'<text x="{x:.0f}" y="{y:.0f}" class="snd" text-anchor="middle">{int(round(dep))}</text>')
# bottom quality letters
for x,y,t in [(360,430,"P"),(700,640,"M"),(1120,560,"PM"),(250,760,"K"),(930,470,"Š"),(1200,820,"M")]:
    SC.append(f'<text x="{x}" y="{y}" class="nm" font-style="italic" font-size="14">{t}</text>')
# names
SC.append('<text x="470" y="600" class="cn" font-size="34" letter-spacing="9" fill="#3a3a2a">LASTOVAC</text>')
SC.append('<text x="975" y="705" class="cn" font-size="22" letter-spacing="5" fill="#3a3a2a">MRKAN</text>')
SC.append('<text x="1170" y="150" class="cn" font-size="20" letter-spacing="4" fill="#3a3a2a">KOPNO</text>')
SC.append('<text x="735" y="690" class="cn" font-size="26" letter-spacing="16" fill="#5b7686" transform="rotate(-28 735 690)">KANAL</text>')
# Rt names and lights
def light(x,y,ang,txt,tx,ty,anchor="start"):
    SC.append(f'<g transform="translate({x} {y})"><path d="M0 0 C 8 -6 22 -10 34 -4 C 22 2 8 4 0 0 Z" transform="rotate({ang})" class="mg"/><path d="M0 -7 L2 -2 L7 0 L2 2 L0 7 L-2 2 L-7 0 L-2 -2 Z" fill="#111"/></g>')
    SC.append(f'<text x="{tx}" y="{ty}" class="nm" font-size="14" text-anchor="{anchor}">{txt}</text>')
# west cape of I1 approx
wx,wy=min(I1,key=lambda p:p[0])
light(wx,wy,200,"B Bl(2) 10s 21m 10M",wx+12,wy+26)
SC.append(f'<text x="{wx+12}" y="{wy-12}" class="nm" font-style="italic" font-size="16">Rt Kosa</text>')
ex,ey=max(I2,key=lambda p:p[0])
light(ex,ey,-20,"B Bl 5s 15m 8M",ex-10,ey+28,"end")
SC.append(f'<text x="{ex-10}" y="{ey-14}" class="nm" font-style="italic" font-size="16" text-anchor="end">Rt Vir</text>')
# Hrid Galeb isolated danger beacon
SC.append('<text x="834" y="346" class="nm" font-style="italic" font-size="16">Hrid Galeb</text>')
light(800,355,-60,"B Bl(2) 5s 9m 5M",834,372)
# harbour north coast I1: top-most point
nx,ny=min(I1,key=lambda p:p[1])
SC.append(f'<text x="{nx-30}" y="{ny-72}" class="nm" font-style="italic" font-size="16" text-anchor="end">Luka Brižna</text>')
SC.append(f'<path d="M{nx-40} {ny+4} L{nx-40} {ny-22} L{nx-6} {ny-22}" fill="none" stroke="#3a3a2a" stroke-width="5"/><path d="M{nx+40} {ny+6} L{nx+40} {ny-22} L{nx+8} {ny-22}" fill="none" stroke="#3a3a2a" stroke-width="5"/>')
SC.append(f'<g transform="translate({nx-6} {ny-22})"><path d="M0 0 C -8 -6 -20 -10 -30 -4 C -20 2 -8 4 0 0 Z" class="mg"/><circle r="3" fill="#111"/></g><text x="{nx-26}" y="{ny-50}" class="nm" font-size="12" text-anchor="end">C Bl 3s 7m 3M</text>')
SC.append(f'<g transform="translate({nx+8} {ny-22})"><path d="M0 0 C 8 -6 20 -10 30 -4 C 20 2 8 4 0 0 Z" class="mg"/><circle r="3" fill="#111"/></g><text x="{nx+26}" y="{ny-32}" class="nm" font-size="12">Z Bl 3s 7m 3M</text>')
# anchorage in bay south of I1
sx,sy=max(I1,key=lambda p:p[1])
SC.append(f'<g transform="translate({sx-60} {sy+50})" stroke="#A3215F" fill="none" stroke-width="2"><line x1="0" y1="-12" x2="0" y2="10"/><line x1="-7" y1="-6" x2="7" y2="-6"/><path d="M-10 4 Q0 14 10 4"/><circle cx="0" cy="-15" r="3"/></g>')
SC.append(f'<text x="{sx-40}" y="{sy+56}" class="nm" font-style="italic" font-size="15">Uvala Tiha</text>')
# shoal with north cardinal
SC.append('<circle cx="690" cy="760" r="20" fill="#b4d9e8" stroke="#24394a" stroke-dasharray="3 3"/><text x="690" y="765" class="snd" text-anchor="middle">(3)</text><text x="716" y="790" class="nm" font-size="13" font-style="italic">Plič Ježić</text>')
def buoy(x,y,top,txt):
    g=f'<g transform="translate({x} {y})"><path d="M-6 0 L-3 -16 L3 -16 L6 0 Z" fill="#111" stroke="#111"/><path d="M-6 0 L-4.5 -8 L4.5 -8 L6 0 Z" fill="#F2C230"/><line x1="0" y1="-16" x2="0" y2="-22" stroke="#111"/>'
    if top=="N": g+='<path d="M0 -36 L4 -30 L-4 -30 Z M0 -29 L4 -23 L-4 -23 Z" fill="#111"/>'
    g+='<circle cx="0" cy="2" r="2.5" fill="none" stroke="#111"/></g>'
    SC.append(g); SC.append(f'<text x="{x+10}" y="{y-24}" class="nm" font-size="12">{txt}</text>')
buoy(690,718,"N","B K Bl")
# wreck
SC.append('<g transform="translate(560 800)" stroke="#24394a" stroke-width="2"><line x1="-12" y1="0" x2="12" y2="0"/><line x1="0" y1="-6" x2="0" y2="6"/><line x1="-6" y1="-5" x2="-6" y2="5"/><line x1="6" y1="-5" x2="6" y2="5"/></g><text x="576" y="805" class="nm" font-size="13" font-style="italic">podrtina</text>')
# submarine cable between I1 east tip and mainland with no-anchoring
def wavy(x1,y1,x2,y2):
    L=math.hypot(x2-x1,y2-y1); n=int(L/10); dx,dy=(x2-x1)/n,(y2-y1)/n; ux,uy=-dy/ math.hypot(dx,dy),dx/math.hypot(dx,dy)
    d=f"M{x1} {y1}"
    for i in range(1,n+1): a=4*(1 if i%2 else -1); d+=f" Q{x1+dx*(i-.5)+ux*a:.1f} {y1+dy*(i-.5)+uy*a:.1f} {x1+dx*i:.1f} {y1+dy*i:.1f}"
    return d
SC.append(f'<path d="{wavy(1010,600,1100,262)}" fill="none" stroke="#A3215F" stroke-width="1.4"/>')
SC.append('<path d="M975 600 L1062 268 M1048 606 L1138 272" stroke="#A3215F" stroke-dasharray="7 5" fill="none"/>')
for x,y in [(1030,540),(1078,360)]:
    SC.append(f'<g transform="translate({x} {y})" stroke="#A3215F" fill="none" stroke-width="1.6"><line x1="0" y1="-9" x2="0" y2="8"/><line x1="-5" y1="-4" x2="5" y2="-4"/><path d="M-7 3 Q0 11 7 3"/><line x1="-10" y1="-10" x2="10" y2="10"/></g>')
SC.append('<text x="1075" y="430" class="nm" font-size="13" font-style="italic" fill="#A3215F" transform="rotate(-76 1075 430)">podmorski kabel</text>')
# compass rose
cx,cy,R=262,262,95
rose=f'<g transform="translate({cx} {cy})" stroke="#A3215F" fill="none">'
rose+=f'<circle r="{R}" stroke-width="1.2"/><circle r="{R-12}" stroke-width=".8"/>'
for d in range(0,360,2):
    l=12 if d%10==0 else 6
    a=math.radians(d); x1,y1=math.sin(a)*R,-math.cos(a)*R; x2,y2=math.sin(a)*(R-l),-math.cos(a)*(R-l)
    rose+=f'<line x1="{x1:.1f}" y1="{y1:.1f}" x2="{x2:.1f}" y2="{y2:.1f}" stroke-width="{1 if d%10==0 else .6}"/>'
for d in range(0,360,30):
    a=math.radians(d); rose+=f'<text x="{math.sin(a)*(R+14):.1f}" y="{-math.cos(a)*(R+14)+4:.1f}" font-size="11" fill="#A3215F" stroke="none" text-anchor="middle" class="cn">{d:03d}</text>'
v=math.radians(2.3); rose+=f'<line x1="0" y1="{R-14}" x2="0" y2="{-R+14}" stroke-width=".8"/><line x1="{-(R-14)}" y1="0" x2="{R-14}" y2="0" stroke-width=".8"/>'
rose+=f'<line x1="0" y1="0" x2="{math.sin(v)*(R-30):.1f}" y2="{-math.cos(v)*(R-30):.1f}" stroke-width="1.6"/><path d="M0 {-R-30} l5 10 l-10 0 z" fill="#A3215F" stroke="none"/>'
rose+=f'<text x="6" y="-30" font-size="10" fill="#A3215F" stroke="none" class="cn" transform="rotate(-90 6 -30)">2°20\'E 2016 (6\'E)</text></g>'
SC.append(rose)
# frame and graduated borders
SC.append(f'<rect x="{X0}" y="{Y0}" width="{X1-X0}" height="{Y1-Y0}" fill="none" stroke="#111" stroke-width="1.5"/>')
SC.append(f'<rect x="{X0-14}" y="{Y0-14}" width="{X1-X0+28}" height="{Y1-Y0+28}" fill="none" stroke="#111" stroke-width="1"/>')
# lat scale left and right: minute bands alternating, tenth ticks
for side in (X0-14,X1):
    for m in range(LAT0,LAT1):
        ya=P(m,LON0)[1]; yb=P(m+1,LON0)[1]
        SC.append(f'<rect x="{side+3}" y="{yb:.1f}" width="8" height="{ya-yb:.1f}" fill="{"#111" if m%2 else "#fff"}" stroke="#111" stroke-width=".6"/>')
        for t in range(1,10):
            yt=ya-(ya-yb)*t/10; SC.append(f'<line x1="{side+(0 if side<X0 else 11)}" y1="{yt:.1f}" x2="{side+(3 if side<X0 else 14)}" y2="{yt:.1f}" stroke="#111" stroke-width=".6"/>')
for m in range(LAT0,LAT1+1):
    y=P(m,LON0)[1]; mm=m%60
    SC.append(f'<text x="{X0-20}" y="{y+4:.1f}" class="nm" font-size="13" text-anchor="end">{mm}\'</text><text x="{X1+20}" y="{y+4:.1f}" class="nm" font-size="13">{mm}\'</text>')
for side in (Y0-14,Y1):
    for m in range(LON0,LON1):
        xa=P(LAT0,m)[0]; xb=P(LAT0,m+1)[0]
        SC.append(f'<rect x="{xa:.1f}" y="{side+3}" width="{xb-xa:.1f}" height="8" fill="{"#111" if m%2 else "#fff"}" stroke="#111" stroke-width=".6"/>')
for m in range(LON0,LON1+1):
    x=P(LAT0,m)[0]; mm=m%60
    if m%5==0:
        SC.append(f'<line x1="{x:.1f}" y1="{Y0}" x2="{x:.1f}" y2="{Y1}" stroke="#111" stroke-width=".7"/>')
    SC.append(f'<text x="{x:.1f}" y="{Y0-22}" class="nm" font-size="13" text-anchor="middle">{mm}\'</text><text x="{x:.1f}" y="{Y1+34}" class="nm" font-size="13" text-anchor="middle">{mm}\'</text>')
for m in range(LAT0,LAT1+1):
    if m%5==0:
        y=P(m,LON0)[1]; SC.append(f'<line x1="{X0}" y1="{y:.1f}" x2="{X1}" y2="{y:.1f}" stroke="#111" stroke-width=".7"/>')
# degree labels
SC.append(f'<text x="{P(LAT0,LON0+10)[0]:.0f}" y="{Y1+52}" class="cn" font-size="15" text-anchor="middle">16°20\' istočno</text>')
SC.append(f'<text x="{X0-28}" y="{P(LAT0+3,LON0)[1]:.0f}" class="cn" font-size="15" text-anchor="middle" transform="rotate(-90 {X0-58} {P(LAT0+3,LON0)[1]:.0f})">43°25\' sjeverno</text>')
# title block
tx,ty=X0,Y1+75
SC.append(f'<rect x="{tx}" y="{ty}" width="330" height="150" fill="#fff" stroke="#111"/>')
SC.append(f'<text x="{tx+165}" y="{ty+30}" class="cn" font-size="22" text-anchor="middle" letter-spacing="2">VJEŽBOVNA KARTA 1</text>')
SC.append(f'<text x="{tx+165}" y="{ty+52}" class="nm" font-size="15" text-anchor="middle">Otoci Lastovac i Mrkan (izmišljeno područje)</text>')
SC.append(f'<text x="{tx+165}" y="{ty+74}" class="nm" font-size="14" text-anchor="middle">Mjerilo približno 1 : 50 000. Dubine u metrima.</text>')
SC.append(f'<text x="{tx+165}" y="{ty+93}" class="nm" font-size="13" text-anchor="middle">Plavo: plitko more do 5 i do 10 metara</text>')
# scale bar 1 NM = ky px
bx,by=tx+40,ty+118; L1=ky
for i in range(10):
    SC.append(f'<rect x="{bx+i*L1/10:.1f}" y="{by}" width="{L1/10:.1f}" height="7" fill="{"#111" if i%2 else "#fff"}" stroke="#111" stroke-width=".6"/>')
SC.append(f'<rect x="{bx+L1:.1f}" y="{by}" width="{L1:.1f}" height="7" fill="#111"/><rect x="{bx+2*L1:.1f}" y="{by}" width="{L1/2:.1f}" height="7" fill="#fff" stroke="#111" stroke-width=".6"/>')
for v,lab in [(0,"0"),(L1,"1"),(2*L1,"2 nautičke milje")]:
    SC.append(f'<text x="{bx+v:.1f}" y="{by+22}" class="nm" font-size="12" text-anchor="{"start" if v==0 else "middle"}">{lab}</text>')
SC.append(f'<text x="{X1}" y="{Y1+100}" class="nm" font-size="15" text-anchor="end" fill="#A3215F">Nije za navigaciju. Izrađeno samo za vježbu.</text>')
SC.append(f'<text x="{X1}" y="{Y1+122}" class="nm" font-size="13" text-anchor="end">Visine i dubine u metrima. Dubine se odnose na nisku vodu, visine na srednju razinu mora.</text>')
SC.append('</svg>')
open('/home/claude/vk/vjezbovna-karta-1.svg','w').write("\n".join(SC))
import json
nx2,ny2=min(I1,key=lambda p:p[1])
json.dump(dict(X0=X0,X1=X1,Y0=Y0,Y1=Y1,W=W,H=H,lat=[LAT0,LAT1],lon=[LON0,LON1],lights=[['Rt Kosa',round(wx),round(wy),'B Bl(2) 10s 21m 10M'],['Rt Vir',round(ex),round(ey),'B Bl 5s 15m 8M'],['Hrid Galeb',800,355,'B Bl(2) 5s 9m 5M'],['Luka Brižna, lijevi lukobran',round(nx2-6),round(ny2-22),'C Bl 3s 7m 3M'],['Luka Brižna, desni lukobran',round(nx2+8),round(ny2-22),'Z Bl 3s 7m 3M']]),open('/home/claude/vk/meta1.json','w'),ensure_ascii=False)
print(Y0,Y1)
