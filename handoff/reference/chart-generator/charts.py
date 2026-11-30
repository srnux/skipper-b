from vk import *
import math
import json
META={}
def save(name,svg):
    open(f"/home/claude/vk/{name}.svg","w").write(svg)
    META[name]=dict(X0=c.X0,X1=c.X1,Y0=round(c.Y0,2),Y1=round(c.Y1,2),W=c.W,H=round(c.H),lat=[c.lat0,c.lat1],lon=[c.lon0,c.lon1],lights=c.lights)

# ---------- 2: Luka Zaton i ulazni kanal
c=Chart(44*60+5,44*60+12,15*60,15*60+15)
ML=coast([(1000,-80),(985,120),(950,240),(905,330),(890,385),(960,425),(1060,445),(1090,495),(1050,545),(950,565),(885,610),(860,720),(820,840),(790,1050),(1500,1050),(1500,-80)])
I=blob(460,300,160,72,21,rot=.15)
R1=blob(700,250,16,11,3,n=16,rough=.1)
c.land=[ML,I,R1]
c.name(470,318,"SESTRICA",28,8); c.name(1230,700,"KOPNO",22,5)
wx,wy=min(I.exterior.coords,key=lambda p:p[0]); c.light(wx,wy,190,"B Bl 5s 22m 11M",wx-16,wy+30,"end",nm="Rt Pećina",nx=wx-16,ny=wy-14)
c.buoy(658,252,"W","B K Bl(9) 15s",lx=658,ly=196,anchor="middle"); c.t(722,240,"Hrid Pupak",13,it=True)
c.breakwater([(1000,435),(1000,478)]); c.breakwater([(1012,552),(1012,516)])
c.portlight(1000,478,"r",200,"C Bl 3s 6m 3M",992,470,"end"); c.portlight(1012,516,"g",160,"Z Bl 3s 6m 3M",1022,530)
c.t(1052,488,"Luka Zaton",15,it=True); c.village(1150,585,"Zaton")
c.leading((1140,497),(1185,497),560,"pokriveni smjer 090°")
for x,(yp,ys) in [(840,(458,528)),(720,(450,540))]:
    c.buoy(x,yp,"port","C Bl 4s" if x==840 else None); c.buoy(x,ys,"stbd","Z Bl 4s" if x==840 else None,ly=ys+22)
c.shoal(640,720,4,"Plič Kosa",668,700); c.buoy(640,790,"S","B K Bl(6)+D Bl 15s",lx=660,ly=800)
c.wavy(580,350,905,305,"podmorski kabel"); c.noanchor(660,330); c.noanchor(820,310)
c.anchorage(820,660); c.t(840,666,"sidrište",14,it=True)
c.peak(1230,250,"312")
for x,y,t in [(300,520,"P"),(560,600,"M"),(760,380,"PM"),(180,160,"K"),(450,840,"M")]: c.letter(x,y,t)
save("vjezbovna-karta-2",c.render("VJEŽBOVNA KARTA 2","Luka Zaton i ulazni kanal (izmišljeno)","Mjerilo približno 1 : 50 000. Dubine u metrima.","1°50'E 2014 (6'E)",1.8,(240,700,95),seed=9))

# ---------- 3: Prolaz Vratnik
c=Chart(43*60+40,43*60+47,17*60,17*60+15)
A=blob(330,500,240,125,31,rot=.18); B=blob(1010,430,230,115,44,rot=-.12)
c.land=[A,B]
c.name(320,520,"VELI OTOK",26,7); c.name(1030,455,"DUGAČ",24,7)
bx,by=min(B.exterior.coords,key=lambda p:p[0])
ax,ay=max(A.exterior.coords,key=lambda p:p[0])
c.t((ax+bx)/2,(ay+by)/2-120,"Prolaz Vratnik",17,"middle",it=True)
mx,my=(ax+bx)/2,(ay+by)/2+10
c.rock(mx,my+150); c.buoy(mx,my+150,"iso","B Bl(2) 5s",lx=mx+14,ly=my+140); c.t(mx+14,my+168,"Hrid Školjić",13,it=True)
brg=(math.degrees(math.atan2(bx-mx,-( by-(by-300)) )))%360
c.sector(bx,by,[(brg-32,brg-5,"C"),(brg-5,brg+5,"B"),(brg+5,brg+32,"C")],R=330)
c.light(bx,by,150,"BC Bl 4s 18m 8/5M",bx+18,by+4,nm="Rt Vrata",nx=bx+18,ny=by-16)
c.buoy(mx,150,"safe","B Izo 4s",lx=mx+14,ly=140)
c.area([(150,700),(330,700),(330,790),(150,790)],"uzgajalište|ribe",240,744,col="#9a7b00")
c.buoy(150,700,"spec"); c.buoy(330,790,"spec","Ž Bl 4s",lx=342,ly=780)
c.wreck(1120,720,"nova podrtina"); c.buoy(1120,680,"new","Pm Bl Ž/P 3s",lx=1134,ly=670)
uy=min(B.exterior.coords,key=lambda p:p[1]); c.anchorage(uy[0]+40,uy[1]-40); c.t(uy[0]+58,uy[1]-34,"Uvala Lučica",14,it=True)
c.village(uy[0]-60,uy[1]+30,"Lučica","end")
c.peak(290,495,"188"); c.peak(1040,420,"143")
c.shoal(520,260,6,"Plič Bok",548,250); c.buoy(520,214,"N","B K Bl",lx=536,ly=200)
for x,y,t in [(700,260,"P"),(560,780,"M"),(820,640,"PM"),(200,250,"K"),(1200,250,"M")]: c.letter(x,y,t)
save("vjezbovna-karta-3",c.render("VJEŽBOVNA KARTA 3","Prolaz Vratnik (izmišljeno)","Mjerilo približno 1 : 50 000. Dubine u metrima.","2°00'E 2010 (6'E)",2.0,(700,760,80),seed=12,contours=[(A,(320,500),[.6,.3]),(B,(1030,430),[.55])]))

# ---------- 4: Rt Oštri i otvoreno more
c=Chart(42*60+40,42*60+47,18*60,18*60+15)
ML=coast([(-100,-80),(-100,230),(120,250),(260,300),(380,330),(460,330),(530,380),(575,460),(610,540),(650,585),(700,570),(735,500),(770,420),(840,370),(930,345),(1020,330),(1120,285),(1250,255),(1500,245),(1500,-80)])
I=blob(330,640,55,30,5,n=20,rough=.12)
c.land=[ML,I]
c.name(700,200,"KOPNO",24,6); c.name(330,692,"OTOČIĆ MALI",15,3)
tip=max(ML.exterior.coords,key=lambda p:p[1] if 400<p[0]<900 else -1)
c.light(tip[0],tip[1],95,"B Bl(3) 15s 45m 20M",tip[0]+18,tip[1]+30,nm="Rt Oštri",nx=tip[0]+18,ny=tip[1]+48)
c.t(tip[0]+18,tip[1]+66,"Nauto 30s 2M",13)
c.rock(930,520); c.t(830,510,"Greben Sika",13,it=True); c.shoal(905,545,2); c.buoy(990,530,"E","B K Bl(3) 10s",lx=1004,ly=518)
c.buoy(640,860,"safe","B Izo 6s",lx=654,ly=850)
c.area([(120,780),(420,780),(420,880),(120,880)],"zabranjeno područje|vojno vježbalište",270,826)
c.breakwater([(300,318),(318,360)]); c.portlight(318,360,"r",120,"C Bl 3s 5m 3M",250,384,"start")
c.t(205,300,"Luka Sutivan",15,it=True); c.village(210,240,"Sutivan")
c.wavy(1170,280,1240,880,"podmorski kabel"); c.noanchor(1195,500); c.noanchor(1222,720)
c.anchorage(400,420); c.t(418,428,"Uvala Zala",14,it=True)
c.peak(620,250,"406"); c.peak(1000,180,"522")
c.buoy(270,600,"stbd","Z Bl 3s",lx=196,ly=596)
for x,y,t in [(500,560,"P"),(820,700,"M"),(200,480,"K"),(1240,420,"PM"),(560,760,"Š")]: c.letter(x,y,t)
save("vjezbovna-karta-4",c.render("VJEŽBOVNA KARTA 4","Rt Oštri i otvoreno more (izmišljeno)","Mjerilo približno 1 : 50 000. Dubine u metrima.","2°30'E 2012 (5'E)",2.5,(985,720,80),seed=21,contours=[(ML,(700,120),[])]))
json.dump(META,open("/home/claude/vk/meta.json","w"),ensure_ascii=False,indent=0);print("ok")
