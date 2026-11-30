import math, random
from shapely.geometry import Polygon, Point, LineString, box, MultiPolygon
from shapely.ops import unary_union

INK="#24394a"; MG="#A3215F"; LAND="#EEDB9E"; COAST="#3a3a2a"; B5="#b4d9e8"; B10="#d5ebf3"; ISO="#7aa9bf"
COL={"r":"#D32F2F","g":"#2E7D32","y":"#F2C230","k":"#111","w":"#fff","b":"#1E5BB8"}

def catmull(pts, closed=True, samples=6):
    out=[]; n=len(pts); rng=range(n) if closed else range(n-1)
    for i in rng:
        p0=pts[i-1] if (closed or i>0) else pts[0]; p1=pts[i]; p2=pts[(i+1)%n]; p3=pts[(i+2)%n] if (closed or i+2<n) else pts[-1]
        for k in range(samples):
            t=k/samples; t2=t*t; t3=t2*t
            x=.5*((2*p1[0])+(-p0[0]+p2[0])*t+(2*p0[0]-5*p1[0]+4*p2[0]-p3[0])*t2+(-p0[0]+3*p1[0]-3*p2[0]+p3[0])*t3)
            y=.5*((2*p1[1])+(-p0[1]+p2[1])*t+(2*p0[1]-5*p1[1]+4*p2[1]-p3[1])*t2+(-p0[1]+3*p1[1]-3*p2[1]+p3[1])*t3)
            out.append((x,y))
    if not closed: out.append(pts[-1])
    return out

def blob(cx,cy,rx,ry,seed,n=36,rough=.2,rot=0):
    r=random.Random(seed); a=[r.uniform(-1,1) for _ in range(6)]; ph=[r.uniform(0,6.3) for _ in range(6)]
    pts=[]
    for i in range(n):
        t=2*math.pi*i/n; f=1
        for k in range(6): f+=rough*a[k]/(k+1)*math.sin((k+2)*t+ph[k])
        x=rx*f*math.cos(t); y=ry*f*math.sin(t)
        pts.append((cx+x*math.cos(rot)-y*math.sin(rot), cy+x*math.sin(rot)+y*math.cos(rot)))
    return Polygon(catmull(pts))

def coast(pts): return Polygon(catmull(pts,closed=True,samples=5))

def gpath(g):
    if g.is_empty: return ""
    polys=[g] if g.geom_type=="Polygon" else [p for p in getattr(g,"geoms",[]) if p.geom_type=="Polygon"]
    d=""
    for p in polys:
        for ring in [p.exterior,*p.interiors]:
            c=list(ring.coords); d+="M"+" L".join(f"{x:.1f} {y:.1f}" for x,y in c)+" Z "
    return d

class Chart:
    def __init__(s,lat0,lat1,lon0,lon1,W=1400,X0=90,X1=1310,top=90):
        s.lat0,s.lat1,s.lon0,s.lon1=lat0,lat1,lon0,lon1
        s.X0,s.X1=X0,X1; s.kx=(X1-X0)/(lon1-lon0); s.ky=s.kx/math.cos(math.radians((lat0+lat1)/120))
        s.Y0=top+18; s.Y1=s.Y0+(lat1-lat0)*s.ky; s.W=W; s.H=s.Y1+240
        s.land=[]; s.out=[]; s.top=[]; s.exc=[]; s.shoals=[]; s.letters=[]; s.lights=[]
    def P(s,lat,lon): return (s.X0+(lon-s.lon0)*s.kx, s.Y1-(lat-s.lat0)*s.ky)
    def ex(s,x0,y0,x1,y1): s.exc.append((x0,y0,x1,y1))
    def t(s,x,y,txt,size=15,anchor="start",it=False,fill=INK,cls="nm",extra=""):
        s.top.append(f'<text x="{x:.0f}" y="{y:.0f}" class="{cls}" font-size="{size}" text-anchor="{anchor}" fill="{fill}"{" font-style=\"italic\"" if it else ""} {extra}>{txt}</text>')
        w=len(txt)*size*.5; x0=x if anchor=="start" else x-w/2 if anchor=="middle" else x-w
        s.ex(x0-6,y-size-4,x0+w+6,y+6)
    def name(s,x,y,txt,size=30,sp=8,rot=0,fill=COAST):
        s.top.append(f'<text x="{x}" y="{y}" class="cn" font-size="{size}" letter-spacing="{sp}" fill="{fill}" text-anchor="middle" transform="rotate({rot} {x} {y})">{txt}</text>')
        w=len(txt)*(size*.6+sp); s.ex(x-w/2-6,y-size,x+w/2+6,y+8)
    # ---- features
    def light(s,x,y,ang,label,lx,ly,anchor="start",nm=None,nx=None,ny=None):
        s.top.append(f'<g transform="translate({x:.1f} {y:.1f})"><path d="M0 0 C 8 -6 22 -10 34 -4 C 22 2 8 4 0 0 Z" transform="rotate({ang})" fill="{MG}"/><path d="M0 -7 L2 -2 L7 0 L2 2 L0 7 L-2 2 L-7 0 L-2 -2 Z" fill="#111"/></g>')
        s.ex(x-30,y-30,x+30,y+30); s.t(lx,ly,label,14,anchor); s.lights.append((nm or label,round(x),round(y),label))
        if nm: s.t(nx,ny,nm,16,anchor,it=True)
    def buoy(s,x,y,kind,label=None,lx=None,ly=None,anchor="start"):
        bands={"port":"r","stbd":"g","N":"ky","S":"yk","E":"kyk","W":"yky","iso":"krk","safe":"rw","spec":"y","new":"by"}[kind]
        vert=kind in("safe","new")
        g=f'<g transform="translate({x:.1f} {y:.1f})"><circle cx="0" cy="0" r="2.6" fill="none" stroke="#111"/>'
        body="M-7 -2 L-4 -20 L4 -20 L7 -2 Z"
        g+=f'<clipPath id="bc{len(s.top)}"><path d="{body}"/></clipPath><g clip-path="url(#bc{len(s.top)})">'
        if vert:
            for i in range(6): g+=f'<rect x="{-7+i*14/6:.2f}" y="-20" width="{14/6+.3:.2f}" height="18" fill="{COL[bands[i%2]]}"/>'
        else:
            n=len(bands)
            for i,c in enumerate(bands): g+=f'<rect x="-7" y="{-20+i*18/n:.2f}" width="14" height="{18/n+.3:.2f}" fill="{COL[c]}"/>'
        g+=f'</g><path d="{body}" fill="none" stroke="#111" stroke-width=".8"/><line x1="0" y1="-20" x2="0" y2="-26" stroke="#111"/>'
        cu=lambda cy,up,c="#111": f'<path d="M0 {cy-5} L5 {cy+4} L-5 {cy+4} Z" fill="{c}"/>' if up else f'<path d="M0 {cy+5} L5 {cy-4} L-5 {cy-4} Z" fill="{c}"/>'
        tm={"port":'<rect x="-4.5" y="-36" width="9" height="9" fill="#D32F2F" stroke="#111" stroke-width=".5"/>',
            "stbd":cu(-31,True,"#2E7D32"),"N":cu(-39,True)+cu(-30,True),"S":cu(-39,False)+cu(-30,False),
            "E":cu(-39,True)+cu(-29,False),"W":cu(-39,False)+cu(-29,True),
            "iso":'<circle cx="0" cy="-37" r="3.6" fill="#111"/><circle cx="0" cy="-29.5" r="3.6" fill="#111"/>',
            "safe":'<circle cx="0" cy="-31" r="4.5" fill="#D32F2F"/>',
            "spec":'<path d="M-4 -36 L4 -27 M4 -36 L-4 -27" stroke="#c9a000" stroke-width="2.4"/>',
            "new":'<path d="M0 -37 L0 -27 M-5 -32 L5 -32" stroke="#c9a000" stroke-width="2.4"/>'}[kind]
        g+=tm+'</g>'; s.top.append(g); s.ex(x-14,y-46,x+14,y+8)
        if label: s.t(lx if lx is not None else x+12,ly if ly is not None else y-22,label,12,anchor)
        if label: s.lights.append(({"port":"Lijeva lateralna oznaka","stbd":"Desna lateralna oznaka","N":"Sjeverna kardinalna oznaka","S":"Južna kardinalna oznaka","E":"Istočna kardinalna oznaka","W":"Zapadna kardinalna oznaka","iso":"Oznaka osamljene opasnosti","safe":"Oznaka sigurne vode","spec":"Posebna oznaka","new":"Oznaka nove opasnosti"}[kind],round(x),round(y),label))
    def anchorage(s,x,y,col=MG):
        s.top.append(f'<g transform="translate({x} {y})" stroke="{col}" fill="none" stroke-width="2"><line x1="0" y1="-12" x2="0" y2="10"/><line x1="-7" y1="-6" x2="7" y2="-6"/><path d="M-10 4 Q0 14 10 4"/><circle cx="0" cy="-15" r="3"/></g>'); s.ex(x-16,y-22,x+16,y+16)
    def noanchor(s,x,y):
        s.top.append(f'<g transform="translate({x} {y})" stroke="{MG}" fill="none" stroke-width="1.6"><line x1="0" y1="-9" x2="0" y2="8"/><line x1="-5" y1="-4" x2="5" y2="-4"/><path d="M-7 3 Q0 11 7 3"/><line x1="-10" y1="-10" x2="10" y2="10"/></g>'); s.ex(x-14,y-14,x+14,y+14)
    def wavy(s,x1,y1,x2,y2,label=None):
        L=math.hypot(x2-x1,y2-y1); n=max(int(L/10),2); dx,dy=(x2-x1)/n,(y2-y1)/n; m=math.hypot(dx,dy); ux,uy=-dy/m,dx/m
        d=f"M{x1} {y1}"
        for i in range(1,n+1): a=4*(1 if i%2 else -1); d+=f" Q{x1+dx*(i-.5)+ux*a:.1f} {y1+dy*(i-.5)+uy*a:.1f} {x1+dx*i:.1f} {y1+dy*i:.1f}"
        s.out.append(f'<path d="{d}" fill="none" stroke="{MG}" stroke-width="1.4"/>')
        for k in range(0,n+1,2): s.ex(x1+dx*k-12,y1+dy*k-12,x1+dx*k+12,y1+dy*k+12)
        if label:
            ang=math.degrees(math.atan2(y2-y1,x2-x1)); mx,my=(x1+x2)/2+ux*16,(y1+y2)/2+uy*16
            if ang>90 or ang<-90: ang+=180
            s.top.append(f'<text x="{mx:.0f}" y="{my:.0f}" class="nm" font-size="13" font-style="italic" fill="{MG}" text-anchor="middle" transform="rotate({ang:.1f} {mx:.0f} {my:.0f})">{label}</text>'); s.ex(mx-60,my-40,mx+60,my+40)
    def dashline(s,pts,col=MG,dash="7 5",w=1.2,exc=True):
        s.out.append(f'<path d="M'+" L".join(f"{x:.1f} {y:.1f}" for x,y in pts)+f'" fill="none" stroke="{col}" stroke-dasharray="{dash}" stroke-width="{w}"/>')
        if exc:
            for (xa,ya),(xb,yb) in zip(pts,pts[1:]):
                n=max(int(math.hypot(xb-xa,yb-ya)/20),1)
                for k in range(n+1): xx,yy=xa+(xb-xa)*k/n,ya+(yb-ya)*k/n; s.ex(xx-10,yy-10,xx+10,yy+10)
    def area(s,pts,label,lx,ly,col=MG):
        s.out.append(f'<polygon points="{" ".join(f"{x},{y}" for x,y in pts)}" fill="none" stroke="{col}" stroke-dasharray="9 5" stroke-width="1.4"/>')
        xs=[p[0] for p in pts]; ys=[p[1] for p in pts]; s.ex(min(xs),min(ys),max(xs),max(ys))
        for i,l in enumerate(label.split("|")): s.top.append(f'<text x="{lx}" y="{ly+i*16}" class="nm" font-size="14" font-style="italic" fill="{col}" text-anchor="middle">{l}</text>')
    def shoal(s,x,y,depth,name=None,nx=None,ny=None):
        s.shoals.append((x,y,depth)); s.top.append(f'<circle cx="{x}" cy="{y}" r="19" fill="{B5}" stroke="{INK}" stroke-dasharray="3 3"/><text x="{x}" y="{y+5}" class="snd" text-anchor="middle">({depth})</text>'); s.ex(x-26,y-26,x+26,y+26)
        if name: s.t(nx,ny,name,13,it=True)
    def wreck(s,x,y,label="podrtina"):
        s.top.append(f'<g transform="translate({x} {y})" stroke="{INK}" stroke-width="2"><line x1="-12" y1="0" x2="12" y2="0"/><line x1="0" y1="-6" x2="0" y2="6"/><line x1="-6" y1="-5" x2="-6" y2="5"/><line x1="6" y1="-5" x2="6" y2="5"/></g>'); s.ex(x-16,y-10,x+16,y+10)
        if label: s.t(x+16,y+5,label,13,it=True)
    def rock(s,x,y,label=None):
        s.top.append(f'<g transform="translate({x} {y})" stroke="{INK}" stroke-width="1.6"><line x1="-6" y1="0" x2="6" y2="0"/><line x1="0" y1="-6" x2="0" y2="6"/><line x1="-4" y1="-4" x2="4" y2="4"/><line x1="-4" y1="4" x2="4" y2="-4"/></g>'); s.shoals.append((x,y,1)); s.ex(x-12,y-12,x+12,y+12)
        if label: s.t(x+10,y-8,label,13,it=True)
    def sector(s,x,y,secs,R=260):
        # secs: list of (from_bearing_true_from_sea, to_bearing, colorletter) bearings measured from seaward toward light
        lines=set()
        for a,b,c in secs:
            for br in (a,b): lines.add(br)
            mid=(a+((b-a)%360)/2)%360
            # direction from light outward is bearing+180
            ang=math.radians(mid+180); lx,ly=x+math.sin(ang)*R*.62,y-math.cos(ang)*R*.62
            s.top.append(f'<text x="{lx:.0f}" y="{ly:.0f}" class="cn" font-size="16" text-anchor="middle" fill="{ {"B":"#7a6500","C":"#C62828","Z":"#2E7D32"}[c] }">{ {"B":"Bijelo","C":"Crveno","Z":"Zeleno"}[c] }</text>'); s.ex(lx-34,ly-18,lx+34,ly+6)
            a1,a2=math.radians(a+180),math.radians(a+180+((b-a)%360))
            p1=(x+math.sin(a1)*R*.5,y-math.cos(a1)*R*.5);p2=(x+math.sin(a2)*R*.5,y-math.cos(a2)*R*.5)
            s.out.append(f'<path d="M{p1[0]:.1f} {p1[1]:.1f} A{R*.5} {R*.5} 0 0 1 {p2[0]:.1f} {p2[1]:.1f}" fill="none" stroke="#555" stroke-dasharray="3 4"/>')
        for br in lines:
            ang=math.radians(br+180); s.out.append(f'<line x1="{x}" y1="{y}" x2="{x+math.sin(ang)*R:.1f}" y2="{y-math.cos(ang)*R:.1f}" stroke="#555" stroke-dasharray="6 5" stroke-width="1"/>')
    def leading(s,p1,p2,length,bear_txt):
        (x1,y1),(x2,y2)=p1,p2; dx,dy=x1-x2,y1-y2; m=math.hypot(dx,dy); ux,uy=dx/m,dy/m
        ex_,ey_=x1+ux*length,y1+uy*length
        s.out.append(f'<line x1="{x2:.1f}" y1="{y2:.1f}" x2="{ex_:.1f}" y2="{ey_:.1f}" stroke="#111" stroke-width="1.3"/>')
        for xx,yy in (p1,p2): s.top.append(f'<circle cx="{xx:.1f}" cy="{yy:.1f}" r="4.5" fill="#fff" stroke="#111" stroke-width="1.6"/>')
        n=int(length/20)
        for k in range(n): xx,yy=x1+ux*k*20,y1+uy*k*20; s.ex(xx-12,yy-12,xx+12,yy+12)
        mx,my=x1+ux*length*.7,y1+uy*length*.7; ang=math.degrees(math.atan2(uy,ux))
        if ang>90 or ang<-90: ang+=180
        s.top.append(f'<text x="{mx:.0f}" y="{my-8:.0f}" class="cn" font-size="16" text-anchor="middle" transform="rotate({ang:.1f} {mx:.0f} {my:.0f})">{bear_txt}</text>')
    def breakwater(s,pts,w=7):
        s.top.append(f'<path d="M'+" L".join(f"{x:.1f} {y:.1f}" for x,y in pts)+f'" fill="none" stroke="{COAST}" stroke-width="{w}" stroke-linecap="square"/>')
        for x,y in pts: s.ex(x-10,y-10,x+10,y+10)
    def portlight(s,x,y,col,ang,label,lx,ly,anchor="start"):
        s.top.append(f'<g transform="translate({x:.1f} {y:.1f})"><path d="M0 0 C 7 -5 18 -8 27 -3 C 18 2 7 3 0 0 Z" transform="rotate({ang})" fill="{MG}"/><circle r="3.2" fill="{COL[col]}" stroke="#111" stroke-width=".8"/></g>'); s.t(lx,ly,label,12,anchor); s.lights.append(('Lučko svjetlo, '+('lijevi' if col=='r' else 'desni')+' lukobran',round(x),round(y),label))
    def peak(s,x,y,h): s.top.append(f'<circle cx="{x}" cy="{y}" r="3" fill="{COAST}"/><text x="{x+8}" y="{y-5}" class="nm" font-size="14">{h}</text>')
    def village(s,x,y,name,anchor="start"):
        for i in range(6): s.top.append(f'<rect x="{x-12+(i%3)*9}" y="{y-6+(i//3)*8}" width="6" height="5" fill="{COAST}"/>')
        s.top.append(f'<text x="{x+(20 if anchor=="start" else -20)}" y="{y+4}" class="nm" font-size="15" text-anchor="{anchor}">{name}</text>')
    def letter(s,x,y,t): s.letters.append((x,y,t)); s.ex(x-8,y-14,x+20,y+4)
    # ---- render
    def render(s,title,subtitle,scale_txt,var_txt,var_deg,rose,seed=4,contours=None,n_snd=130):
        X0,X1,Y0,Y1=s.X0,s.X1,s.Y0,s.Y1
        frame=box(X0,Y0,X1,Y1); L=unary_union(s.land)
        cx_,cy_,R_=rose; s.ex(cx_-R_-28,cy_-R_-40,cx_+R_+28,cy_+R_+22)
        o=[f'<svg xmlns="http://www.w3.org/2000/svg" width="{s.W}" height="{s.H:.0f}" viewBox="0 0 {s.W} {s.H:.0f}" font-family="Barlow, Arial, sans-serif" data-georef="X0={X0};X1={X1};Y0={Y0:.2f};Y1={Y1:.2f};lat={s.lat0}-{s.lat1};lon={s.lon0}-{s.lon1};unit=minutes">']
        o.append(f'''<defs><style>.cn{{font-family:"Barlow Condensed","Arial Narrow",Arial,sans-serif}}.snd{{font-family:"Barlow Condensed","Arial Narrow",Arial,sans-serif;font-style:italic;font-size:15px;fill:{INK}}}.nm{{font-family:"Barlow Condensed","Arial Narrow",Arial,sans-serif;fill:{INK}}}</style><clipPath id="cl"><rect x="{X0}" y="{Y0:.1f}" width="{X1-X0}" height="{Y1-Y0:.1f}"/></clipPath></defs>''')
        o.append(f'<rect width="{s.W}" height="{s.H:.0f}" fill="#fbfbf7"/><g clip-path="url(#cl)"><rect x="{X0}" y="{Y0:.1f}" width="{X1-X0}" height="{Y1-Y0:.1f}" fill="#fff"/>')
        shoalg=unary_union([Point(x,y).buffer(19) for x,y,d in s.shoals if d<5]) if s.shoals else None
        for d,fill in [(150,None),(62,None),(34,B10),(16,B5)]:
            g=L.buffer(d,resolution=12).intersection(frame.buffer(200))
            if fill: o.append(f'<path d="{gpath(g)}" fill="{fill}" stroke="{ISO}" stroke-width="1" fill-rule="evenodd"/>')
            else: o.append(f'<path d="{gpath(g)}" fill="none" stroke="{ISO}" stroke-width="1" {"stroke-dasharray=\"10 4 2 4\"" if d==62 else ""}/>')
        o+=s.out
        for poly in s.land: o.append(f'<path d="{gpath(poly)}" fill="{LAND}" stroke="{COAST}" stroke-width="1.6" fill-rule="evenodd"/>')
        if contours:
            for poly,cen,scs in contours:
                for sc in scs:
                    cx,cy=cen; pts=[(cx+(x-cx)*sc,cy+(y-cy)*sc) for x,y in poly.exterior.coords]
                    o.append(f'<path d="M'+" L".join(f"{x:.1f} {y:.1f}" for x,y in pts)+' Z" fill="none" stroke="#b39a55" stroke-width="1"/>')
        # soundings
        r=random.Random(seed); snd=[]; tries=0
        bp=[(0,1),(16,5),(34,10),(62,20),(150,50),(420,85)]
        while len(snd)<n_snd and tries<9000:
            tries+=1; x=r.uniform(X0+18,X1-18); y=r.uniform(Y0+20,Y1-14); p=Point(x,y)
            if L.contains(p): continue
            dd=L.distance(p)
            if dd<11: continue
            if any(math.hypot(x-a,y-b)<46 for a,b,_ in snd): continue
            if any(a-4<x<c+4 and b-4<y<d+4 for a,b,c,d in s.exc): continue
            for k in range(len(bp)-1):
                if dd<=bp[k+1][0]:
                    (a0,v0),(a1,v1)=bp[k],bp[k+1]; dep=v0+(dd-a0)/(a1-a0)*(v1-v0)+r.uniform(-.25,.25)*(v1-v0); break
            else: dep=85+r.uniform(-4,5)
            for sx,sy,sd in s.shoals:
                q=math.hypot(x-sx,y-sy)
                if q<90: dep=min(dep,sd+q*.25)
            snd.append((x,y,max(dep,.5)))
        for x,y,dep in snd:
            if dep<20 and r.random()<.6:
                i=int(dep); f=int(round((dep-i)*10))%10
                o.append(f'<text x="{x:.0f}" y="{y:.0f}" class="snd" text-anchor="middle">{i}<tspan font-size="10" dy="4">{f}</tspan></text>')
            else: o.append(f'<text x="{x:.0f}" y="{y:.0f}" class="snd" text-anchor="middle">{int(round(dep))}</text>')
        for x,y,t in s.letters: o.append(f'<text x="{x}" y="{y}" class="nm" font-style="italic" font-size="14">{t}</text>')
        o+=s.top
        # rose
        cx,cy,R=rose
        rs=f'<g transform="translate({cx} {cy})" stroke="{MG}" fill="none"><circle r="{R}" stroke-width="1.2"/><circle r="{R-12}" stroke-width=".8"/>'
        for d in range(0,360,2):
            l=12 if d%10==0 else 6; a=math.radians(d)
            rs+=f'<line x1="{math.sin(a)*R:.1f}" y1="{-math.cos(a)*R:.1f}" x2="{math.sin(a)*(R-l):.1f}" y2="{-math.cos(a)*(R-l):.1f}" stroke-width="{1 if d%10==0 else .6}"/>'
        for d in range(0,360,30):
            a=math.radians(d); rs+=f'<text x="{math.sin(a)*(R+14):.1f}" y="{-math.cos(a)*(R+14)+4:.1f}" font-size="11" fill="{MG}" stroke="none" text-anchor="middle" class="cn">{d:03d}</text>'
        v=math.radians(var_deg)
        rs+=f'<line x1="0" y1="{R-14}" x2="0" y2="{-R+14}" stroke-width=".8"/><line x1="{-(R-14)}" y1="0" x2="{R-14}" y2="0" stroke-width=".8"/><line x1="0" y1="0" x2="{math.sin(v)*(R-28):.1f}" y2="{-math.cos(v)*(R-28):.1f}" stroke-width="1.8"/><path d="M0 {-R-30} l5 10 l-10 0 z" fill="{MG}" stroke="none"/>'
        rs+=f'<text x="7" y="-30" font-size="10" fill="{MG}" stroke="none" class="cn" transform="rotate(-90 7 -30)">{var_txt}</text></g>'
        o.append(rs)
        o.append('</g>')
        # frame & scales
        o.append(f'<rect x="{X0}" y="{Y0:.1f}" width="{X1-X0}" height="{Y1-Y0:.1f}" fill="none" stroke="#111" stroke-width="1.5"/><rect x="{X0-14}" y="{Y0-14:.1f}" width="{X1-X0+28}" height="{Y1-Y0+28:.1f}" fill="none" stroke="#111"/>')
        for side in (X0-14,X1):
            for m in range(s.lat0,s.lat1):
                ya=s.P(m,s.lon0)[1]; yb=s.P(m+1,s.lon0)[1]
                o.append(f'<rect x="{side+3}" y="{yb:.1f}" width="8" height="{ya-yb:.1f}" fill="{"#111" if m%2 else "#fff"}" stroke="#111" stroke-width=".6"/>')
                for t in range(1,10):
                    yt=ya-(ya-yb)*t/10; o.append(f'<line x1="{side+(0 if side<X0 else 11)}" y1="{yt:.1f}" x2="{side+(3 if side<X0 else 14)}" y2="{yt:.1f}" stroke="#111" stroke-width=".6"/>')
        for m in range(s.lat0,s.lat1+1):
            y=s.P(m,s.lon0)[1]; o.append(f'<text x="{X0-20}" y="{y+4:.1f}" class="nm" font-size="13" text-anchor="end">{m%60}\'</text><text x="{X1+20}" y="{y+4:.1f}" class="nm" font-size="13">{m%60}\'</text>')
            if m%5==0: o.append(f'<line x1="{X0}" y1="{y:.1f}" x2="{X1}" y2="{y:.1f}" stroke="#111" stroke-width=".7"/>')
        for side in (Y0-14,Y1):
            for m in range(s.lon0,s.lon1):
                xa=s.P(s.lat0,m)[0]; xb=s.P(s.lat0,m+1)[0]
                o.append(f'<rect x="{xa:.1f}" y="{side+3:.1f}" width="{xb-xa:.1f}" height="8" fill="{"#111" if m%2 else "#fff"}" stroke="#111" stroke-width=".6"/>')
                for t in range(1,10):
                    xt=xa+(xb-xa)*t/10; o.append(f'<line x1="{xt:.1f}" y1="{side+(0 if side<Y0 else 11):.1f}" x2="{xt:.1f}" y2="{side+(3 if side<Y0 else 14):.1f}" stroke="#111" stroke-width=".6"/>')
        for m in range(s.lon0,s.lon1+1):
            x=s.P(s.lat0,m)[0]
            o.append(f'<text x="{x:.1f}" y="{Y0-22:.1f}" class="nm" font-size="13" text-anchor="middle">{m%60}\'</text><text x="{x:.1f}" y="{Y1+34:.1f}" class="nm" font-size="13" text-anchor="middle">{m%60}\'</text>')
            if m%5==0: o.append(f'<line x1="{x:.1f}" y1="{Y0:.1f}" x2="{x:.1f}" y2="{Y1:.1f}" stroke="#111" stroke-width=".7"/>')
        lm=[m for m in range(s.lon0,s.lon1+1) if m%5==0][len([m for m in range(s.lon0,s.lon1+1) if m%5==0])//2]
        o.append(f'<text x="{s.P(s.lat0,lm)[0]:.0f}" y="{Y1+52:.0f}" class="nm" font-size="15" text-anchor="middle">{lm//60}°{lm%60:02d}\' istočno</text>')
        cands=[m for m in range(s.lat0,s.lat1+1) if m%5==0]; la=min(cands,key=lambda m:abs(m-(s.lat0+s.lat1)/2)); yy=s.P(la,s.lon0)[1]
        o.append(f'<text x="{X0-58}" y="{yy:.0f}" class="nm" font-size="15" text-anchor="middle" transform="rotate(-90 {X0-58} {yy:.0f})">{la//60}°{la%60:02d}\' sjeverno</text>')
        # footer
        tx,ty=X0,Y1+75
        o.append(f'<rect x="{tx}" y="{ty:.0f}" width="360" height="150" fill="#fff" stroke="#111"/><text x="{tx+180}" y="{ty+30:.0f}" class="cn" font-size="22" text-anchor="middle" letter-spacing="2">{title}</text>')
        o.append(f'<text x="{tx+180}" y="{ty+52:.0f}" class="nm" font-size="15" text-anchor="middle">{subtitle}</text><text x="{tx+180}" y="{ty+74:.0f}" class="nm" font-size="14" text-anchor="middle">{scale_txt}</text><text x="{tx+180}" y="{ty+93:.0f}" class="nm" font-size="13" text-anchor="middle">Plavo: plitko more do 5 i do 10 metara</text>')
        bx,by=tx+40,ty+118; L1=s.ky
        for i in range(10): o.append(f'<rect x="{bx+i*L1/10:.1f}" y="{by:.0f}" width="{L1/10:.1f}" height="7" fill="{"#111" if i%2 else "#fff"}" stroke="#111" stroke-width=".6"/>')
        o.append(f'<rect x="{bx+L1:.1f}" y="{by:.0f}" width="{L1:.1f}" height="7" fill="#111"/>')
        for v,lab in [(0,"0"),(L1,"1"),(2*L1,"2 nautičke milje")]:
            o.append(f'<text x="{bx+v:.1f}" y="{by+22:.0f}" class="nm" font-size="12" text-anchor="{"start" if v==0 else "middle"}">{lab}</text>')
        o.append(f'<text x="{X1}" y="{Y1+100:.0f}" class="nm" font-size="15" text-anchor="end" fill="{MG}">Nije za navigaciju. Izrađeno samo za vježbu.</text><text x="{X1}" y="{Y1+122:.0f}" class="nm" font-size="13" text-anchor="end">Visine i dubine u metrima. Dubine se odnose na nisku vodu, visine na srednju razinu mora.</text>')
        o.append('</svg>')
        return "\n".join(o)
