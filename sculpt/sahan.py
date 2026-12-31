import sys; from sdf import *
# materials: 0 skin, 1 hair, 2 red cloth, 3 blue cloth, 4 orange trim, 5 gold, 6 steel, 7 gourd and leather
RS,RE,RH=(.205,1.405,.0),(.345,1.165,-.075),(.43,.945,.03)
LS,LE,LH=(-.205,1.405,.0),(-.385,1.235,.10),(-.455,1.455,.29)
def arm(p,S,E,H):
    S,E,H=map(np.array,(S,E,H)); d=cap(p,S,E,.054,.041); m=(S*.55+E*.45); a=E-S; 
    d=smin(d,ell(p,m+V(0,-.004,-.020),(.050,.090,.046)),.03); d=smin(d,ell(p,S*.72+E*.28+V(0,0,.014),(.047,.075,.043)),.03)
    d=smin(d,sph(p,S+V(np.sign(S[0])*.012,-.012,0),.072),.05)
    f=cap(p,E,H,.043,.027); f=smin(f,ell(p,E*.72+H*.28,(.048,.066,.046)),.03); d=smin(d,f,.02)
    h=H+(H-E)/np.linalg.norm(H-E)*.045; d=smin(d,ell(p,h,(.042,.046,.040)),.02)
    return d,h
def f(p):
    x,y,z=p[...,0],p[...,1],p[...,2]; q=sx(p)
    t=ell(p,(0,1.285,.0),(.170,.215,.118)); t=smin(t,ell(p,(0,1.06,.0),(.132,.17,.098)),.08); t=smin(t,ell(p,(0,.94,.0),(.158,.12,.115)),.06)
    t=smin(t,ell(q,(.112,1.255,-.030),(.074,.165,.082)),.035)
    t=smin(t,cap(q,(.0,1.485,-.018),(.175,1.425,-.012),.046,.040),.045)
    t=smin(t,ell(q,(.082,1.345,-.098),(.060,.080,.034),rotm(2,-.35)),.030)
    t=smin(t,ell(p,(0,1.375,-.088),(.052,.140,.040)),.030)
    t=smin(t,cap(q,(.042,.95,-.080),(.036,1.20,-.092),.034,.030),.030)
    t=smax(t,-cap(p,(0,1.42,-.150),(0,.95,-.128),.020,.024),.030)
    t=smax(t,-cap(q,(.150,1.36,-.125),(.105,1.20,-.142),.012,.016),.030)
    t=smin(t,ell(q,(.078,1.345,.088),(.080,.062,.040)),.03)
    a1,hr=arm(p,RS,RE,RH); a2,hl=arm(p,LS,LE,LH); t=smin(t,np.minimum(a1,a2),.035)
    t=smin(t,cap(p,(0,1.42,-.012),(0,1.565,.010),.060,.054),.035)
    hd=ell(p,(0,1.645,.012),(.079,.104,.096)); hd=smin(hd,ell(p,(0,1.585,.045),(.054,.050,.056)),.04); hd=smin(hd,cap(p,(0,1.655,.100),(0,1.622,.122),.010,.016),.02); hd=smin(hd,ell(q,(.081,1.632,.004),(.012,.028,.018)),.01); t=smin(t,hd,.02)
    lg=9.
    for hip,kn,an,ft in (((.09,.85,0),(.125,.50,-.01),(.165,.085,-.075),(.185,.030,.005)),((-.09,.85,0),(-.135,.50,.075),(-.190,.085,.085),(-.215,.030,.165))):
        l=cap(p,hip,kn,.085,.058); l=smin(l,cap(p,kn,an,.052,.031),.03); K,A=np.array(kn),np.array(an); l=smin(l,ell(p,K*.68+A*.32+V(0,0,-.022),(.050,.100,.050)),.03); F=np.array(ft); l=smin(l,cap(p,tuple(A+V(0,-.045,-.005)),tuple(F+V(np.sign(F[0])*.02,-.002,.060)),.034,.028),.03); l=smin(l,ell(p,F+V(np.sign(F[0])*.022,-.004,.085),(.046,.022,.040)),.02); lg=np.minimum(lg,l)
    skin=np.minimum(t,lg)
    # sarong, hitched to the knee, folds deepen downwards
    a=np.arctan2(x,z-.0); cx=np.interp(y,[.40,.7,1.0],[.0,.0,0]); cz=np.interp(y,[.40,.7,1.0],[.022,.012,0.]); rr=np.sqrt((x/1.22)**2+(z-cz)**2); dep=np.clip((1.0-y)/.6,0,1)
    fold=(.020*np.sin(a*9+y*5)+.012*np.sin(a*17-y*9+1.3)+.010*np.sin(a*5+y*14))*dep
    R=np.interp(y,[.40,.46,.60,.80,.94,1.03],[.232,.226,.200,.165,.138,.122])+fold; hem=.425+.030*np.sin(a*3+.8)+.018*np.sin(a*7)
    s=np.maximum(np.maximum((rr-R)*.72,hem-y),y-1.03); s=np.maximum(s,-np.maximum((rr-R+.022)*.72,y-.86)); 
    trim=np.maximum(s-.004,np.maximum(hem+.018-y,y-(hem+.060)))
    # a second fold wrapped over the hip
    w=np.maximum(np.maximum((rr-R-.012)*.72,(.70+.20*np.sin(a*.5+.6))-y),y-1.02)
    sash=np.minimum(tor(p*V(.80,1,1),(0,1.005,0),.120,.030),tor(p*V(.80,1,1),(0,.965,.0),.128,.026)); sash=np.minimum(sash,ell(p,(-.105,.985,-.125),(.045,.040,.034)))+.003*np.sin(a*22+y*90)
    hair=ell(p,(0,1.668,-.010),(.089,.103,.105)); hair=smax(hair,-(ell(p,(0,1.60,.085),(.085,.105,.075))),.02); hair=smax(hair,1.575-y,.015); hair=hair+.0035*np.sin(x*150+y*40); bun=ell(p,(.0,1.775,-.070),(.054,.050,.054))+.004*np.sin((x+y*.8)*130); hair=np.minimum(hair,np.minimum(bun,cap(p,(0,1.73,-.055),(0,1.76,-.066),.030)))
    band=tor((p-V(0,1.668,-.004))@rotm(0,-.18),(0,0,0),.0905,.0115); band=np.minimum(band,ell(p,(0,1.652,-.103),(.022,.018,.014))); tie=tor(p-V(0,1.742,-.060),(0,0,0),.033,.010)
    A=lambda S,E,t:tuple(np.array(S)*(1-t)+np.array(E)*t)
    gold=np.minimum.reduce([cap(p,A(RS,RE,.40),A(RS,RE,.47),.058),cap(p,A(LS,LE,.40),A(LS,LE,.47),.058),cap(p,A(RE,RH,.86),A(RE,RH,.93),.035),cap(p,A(LE,LH,.86),A(LE,LH,.93),.035),tor((p-V(0,1.462,-.004))@rotm(0,.42),(0,0,0),.074,.007)])
    # curved ferryman's blade
    n=np.cross(V(.25,-.6,-.12),V(1,0,.35)); n/=np.linalg.norm(n); hr=np.array(hr); g0=hr+V(-.035,.085,.02); g1=hr+V(.03,-.075,-.012)
    bl=curve(p,[tuple(g1),tuple(g1+V(.055,-.16,-.04)),tuple(g1+V(.135,-.34,-.085)),tuple(g1+V(.265,-.505,-.140))],[.021,.030,.036,.004]); bl=np.maximum(bl,np.abs((p-g1.astype(np.float32))@n.astype(np.float32))-.0065)
    grip=cap(p,tuple(g0),tuple(g1),.0145); guard=np.minimum(ell(p,g1,(.040,.013,.028)),sph(p,g0,.022))
    gourd=np.minimum(smin(sph(p,(.165,.865,-.150),.062),sph(p,(.150,.955,-.150),.034),.03),cap(p,(.15,.98,-.15),(.146,1.012,-.15),.012)); strap=tor((p-V(0,1.21,-.005))@rotm(2,.72)*V(.80,1,1.12),(0,0,0),.158,.0105,1)
    return [(0,skin),(1,hair),(2,np.minimum(sash,np.minimum(band,tie))),(3,np.minimum(s,w)),(4,trim),(5,np.minimum(gold,guard)),(6,bl),(7,np.minimum(np.minimum(gourd,grip),strap))]
COL=[(196,120,72),(44,34,52),(206,56,46),(70,86,168),(240,150,70),(248,208,104),(206,220,232),(140,88,54)]
if __name__=='__main__':
    m=build(f,(-.60,-.02,-.36),(.86,1.86,.42),.0085,24000,ao=(.015,.04,.08,.14)); print(len(m['v']),len(m['t'])); np.savez('sahan.npz',**m)
    from PIL import Image
    for c,v in zip('abc',((3.14,0),(3.14+.6,.25),(0.3,0))): look(m,f'/tmp/s{c}.png',COL,v,(480,680))
    s=Image.new('RGB',(1440,680)); [s.paste(Image.open(f'/tmp/s{c}.png'),(i*480,0)) for i,c in enumerate('abc')]; s.save('/tmp/s.png')
