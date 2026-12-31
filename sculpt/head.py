import sys; from sdf import *
# materials: 0 face, 1 gold, 2 red gem and lips, 3 dark (hair, brows, moustache), 4 teeth, 5 inside of the mouth
def head(kind=0):
    k=kind
    def f(p):
        q=sx(p); x,y,z=q[...,0],q[...,1],q[...,2]
        d=ell(q,(0,.14,-.06),(.80,.95,.86)); d=smin(d,ell(q,(0,-.46,.12),(.60,.52,.62)),.22); d=smin(d,ell(q,(0,-.88,.36),(.25,.17,.24)),.16)
        d=smin(d,ell(q,(.50,-.12,.46),(.22,.19,.24)),.14)                     # cheekbones
        d=smin(d,ell(q,(.26,-.40,.70),(.26,.20,.18)),.14)                     # mouth mound
        d=smax(d,-ell(q,(.33,.115,.90),(.235,.150,.26)),.07)                  # eye sockets
        d=smin(d,curve(q,[(.07,.20,.90),(.24,.33,.88),(.46,.43,.72),(.68,.33,.46)],[.085,.10,.09,.05]),.07)  # brow bones
        d=smin(d,curve(q,[(.13,.0,.84),(.32,-.075,.86),(.52,-.01,.72)],[.03,.035,.02]),.06)   # lower lids
        d=smin(d,cap(q,(0,.24,.84),(0,-.10,1.03),.075,.10),.07)               # nose
        d=smin(d,ell(q,(0,-.17,1.03),(.135,.105,.14)),.07); d=smin(d,ell(q,(.145,-.20,.91),(.10,.085,.11)),.05)
        d=smax(d,-ell(q,(.085,-.265,1.0),(.045,.04,.07)),.03)
        d=smax(d,-curve(q,[(.20,-.16,.96),(.36,-.30,.84),(.42,-.50,.72)],[.018,.028,.012]),.05)  # folds beside the nose
        op=[.105,.05,.17][k]
        lip_y=-.47
        cav=ell(q,(0,lip_y,.86),(.33,op,.34)); d=smax(d,-cav,.03)
        up=curve(q,[(0,lip_y+op+.035,.965),(.16,lip_y+op+.045,.93),(.36,lip_y+.01,.76)],[.050,.055,.022]); lo=curve(q,[(0,lip_y-op-.035,.93),(.18,lip_y-op-.02,.88),(.36,lip_y,.76)],[.062,.055,.022])
        ear=ell(q,(.83,.02,-.06),(.085,.25,.17)); ear=smin(ear,ell(q,(.83,-.30,-.04),(.055,.22,.075)),.08); ear=smax(ear,-ell(q,(.915,.03,-.02),(.05,.15,.10)),.03); d=smin(d,ear,.05)
        d=smin(d,cap(q,(0,-.8,-.18),(0,-1.25,-.25),.42,.50),.2)
        # moustache, brows, hair
        g=.010*np.sin((q[...,1]*1.0+q[...,0]*.35)*95)
        mo=curve(q,[(.05,-.325,1.045),(.22,-.36,1.0),(.46,-.40,.84),(.70,-.28,.66),(.79,-.08,.60),(.70,.02,.64)] if k!=1 else [(.05,-.325,1.045),(.22,-.37,1.0),(.42,-.50,.84),(.54,-.72,.66),(.52,-.92,.60)],[.055,.085,.078,.052,.034,.012])+g
        br=curve(q,[(.09,.235,.965),(.26,.385,.945),(.48,.50,.78),(.70,.42,.50)],[.030,.052,.045,.010])+g*.6
        hair=np.minimum(ell(q,(0,.30,-.16),(.86,.80,.84)),1e9); hair=smax(hair,-(y-.0-.55*np.clip(z+.05,0,1)),.05)+.012*np.sin(q[...,1]*40+q[...,2]*18)
        side=curve(q,[(.80,.40,.18),(.83,.10,.16),(.76,-.18,.22)],[.07,.055,.015])+g
        dark=np.minimum(np.minimum(mo,br),np.minimum(hair,side))
        if k==1:
            bd=curve(q,[(0,-.80,.52),(0,-.98,.60),(0,-1.16,.70),(0,-1.30,.86)],[.20,.17,.10,.012])+.014*np.sin(q[...,0]*70+q[...,1]*14); dark=np.minimum(dark,bd)
        # teeth
        tee=np.minimum.reduce([ell(q,(.045+.088*i,lip_y+op*.75,.895-.035*i*i*.5),(.040,.055,.05)) for i in range(3)]+[ell(q,(.045+.088*i,lip_y-op*.85,.86-.035*i*i*.5),(.038,.045,.045)) for i in range(3)])
        fang=cap(q,(.255,lip_y+op*.55,.87),(.285,lip_y-op-.10,.92),.048,.010); tusk=curve(q,[(.30,lip_y-op*.6,.84),(.36,lip_y+.02,.92),(.345,lip_y+.17,.95)],[.046,.036,.008]); tee=np.minimum(tee,np.minimum(fang,tusk) if k!=1 else fang)
        inside=ell(q,(0,lip_y,.62),(.34,op+.05,.22))
        # crown
        a=np.arctan2(p[...,0],p[...,2]); rr=np.sqrt(p[...,0]**2+(p[...,2]+.08)**2)
        band=lathe(p,(0,0,-.08),[(.50,.86),(.53,.93),(.60,.93),(.63,.88),(.78,.87),(.80,.93),(.86,.93),(.90,.80)]); band=np.minimum(band,1e9)
        beads=np.sqrt((rr-.92)**2+(p[...,1]-.705)**2+(((a*14/np.pi+.5)%1-.5)*np.pi/14*.92)**2)-.052
        t1=[(.86,.82),(.98,.84),(1.06,.70),(1.10,.62),(1.14,.66),(1.22,.64),(1.30,.48),(1.34,.44),(1.38,.47),(1.45,.44),(1.54,.28),(1.58,.26),(1.62,.30),(1.70,.24),(1.80,.12),(2.02,.045),(2.14,.012)]
        tier=lathe(p,(0,0,-.08),t1)-.012*np.abs(np.sin(a*9))
        # flame plates standing round the band, tallest in front
        pl=np.full(p.shape[:-1],9.,np.float32)
        for i in range(-3,4):
            an=i*.50; h=[.62,.52,.44,.36][abs(i)]; c,s=np.cos(an),np.sin(an); u=p[...,0]*c-(p[...,2]+.08)*s; w=p[...,0]*s+(p[...,2]+.08)*c; yy=(p[...,1]-.80)/h; ww=.215*np.sqrt(np.clip(1-yy,0,1))*np.clip(.72+1.2*yy*(1-yy),0,2); e=np.maximum(np.abs(u)-ww,np.abs(w-(.885+.10*yy*yy))-.030)*.8; e=np.maximum(e,np.maximum(p[...,1]-(.80+h),.80-p[...,1])); e=smax(e,-(np.sqrt((u*1.0)**2+(p[...,1]-(.80+h*.36))**2)-.055),.01) if abs(i)>0 else e; pl=np.minimum(pl,e)
        gem=np.minimum(ell(p,(0,.99,.90),(.085,.13,.06)),ell(p,(0,.70,.86),(.10,.10,.07)))
        for i in (-2,-1,1,2): an=i*.50; gem=np.minimum(gem,sph(p,(np.sin(an)*.90,.80+[0,.52,.44][abs(i)]*.36,np.cos(an)*.90-.08),.050))
        gold=np.minimum(np.minimum(band,tier),np.minimum(pl,beads))
        er=np.minimum(tor(q,(.90,-.52,-.02),.115,.040,0),ell(q,(.90,-.52,-.02),(.035,.07,.07))); er=np.minimum(er,sph(q,(.90,-.70,-.02),.055)); gold=np.minimum(gold,er)
        neck=tor(p,(0,-1.12,-.20),.50,.06,1); gold=np.minimum(gold,neck)
        lips=np.minimum(up,lo)
        base=np.maximum(p[...,1]*0-9,-(p[...,1]+(1.22 if k!=1 else 1.36)))
        return [(a_,np.maximum(e,base)) for a_,e in ((0,d),(1,gold),(2,np.minimum(gem,lips)),(3,dark),(4,tee),(5,inside))]
    return f
COL=[(236,176,96),(250,214,110),(196,46,44),(74,44,54),(250,240,214),(70,14,24)]
if __name__=='__main__':
    import time
    for k in ([int(a) for a in sys.argv[1:]] or [0]):
        t=time.time(); m=build(head(k),(-1.1,-1.42,-1.12),(1.1,2.2,1.25),.022,16000); print(k,len(m['v']),len(m['t']),round(time.time()-t)); np.savez(f'head{k}.npz',**m)
        look(m,f'/tmp/h{k}a.png',COL,(0.,0.)); look(m,f'/tmp/h{k}b.png',COL,(.6,-.35)); look(m,f'/tmp/h{k}c.png',COL,(-.9,0.))
        from PIL import Image
        s=Image.new('RGB',(1500,640)); [s.paste(Image.open(f'/tmp/h{k}{c}.png'),(i*500,0)) for i,c in enumerate('abc')]; s.save(f'/tmp/h{k}.png')
