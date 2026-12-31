from pose import *
def thumb(m,s,a,b,c):
    n=0; H=m.head('wrist.'+s); k=m.head('finger2-1.'+s); p=m.head('finger5-1.'+s); n=U(np.cross(k-H,p-H)); n=n if s=='R' else -n; f=U(m.head('finger3-1.'+s)-H); lat=U(np.cross(f,n))
    # opposition round the length of the hand, then bend
    m.R[f'finger1-1.{s}']=rot(f,np.radians(a[0])*(1 if s=='R' else -1))@rot(lat,np.radians(a[1])); d=U(m.tail(f'finger1-2.{s}')-m.head(f'finger1-2.{s}')); ax=U(np.cross(d,U(p-k)))
    m.R[f'finger1-2.{s}']=rot(ax,np.radians(b)); m.R[f'finger1-3.{s}']=rot(ax,np.radians(c))
TH=((-9.7,-7.7),29.1,51.1)
def body(grip=True):
    m=Man(MIX); m.R['shoulder01.L']=rot((0,0,1),-.10); m.R['shoulder01.R']=rot((0,0,1),.06); m.R['clavicle.L']=rot((0,0,1),-.04)
    limb(m,'R',(-1.12,3.02,3.05),(-.55,-1,-.35),(1,.1,-.15)); limb(m,'L',(2.62,.72,.42),(.25,0,-1),(-1,0,-.35))
    curl(m,'R',[(68,92,42),(72,94,44),(76,94,44),(80,90,42)]); thumb(m,'R',*TH); curl(m,'L',[(14,20,10),(18,24,12),(22,28,14),(26,30,16)]); thumb(m,'L',(8,0),10,12)
    for s,k in (('L',1),('R',-1)): m.R['upperleg01.'+s]=rot((0,0,1),-.055*k)
    m.solve(); return m
if __name__=='__main__':
    m=body(); t=tris(F); P=m.p; S=(520,860); ims=[shot(P,t,y,0,(0,.2,0),46,S) for y in (0,.5,-.5)]; h=(m.at('wrist.R____head','wrist.R')+m.at('finger3-1.R____head','finger3-1.R'))/2; ims2=[shot(P,t,y,p,tuple(h),230,(520,420)) for y,p in ((0,0),(.9,0),(1.57,0))]; cv2.imwrite('/tmp/m2.png',np.vstack([np.hstack(ims),np.hstack(ims2)])[...,::-1])
