# cloth and gold made to measure round the posed body. Materials: 0 skin, 1 red cloth, 2 gold, 3 cord, 4 blue cloth, 5 orange hem, 6 nails and lips
from figure import *
def tube(C,r,k=8,closed=True):
    C=np.array(C); n=len(C); d=np.roll(C,-1,0)-np.roll(C,1,0) if closed else np.gradient(C,axis=0); d/=np.linalg.norm(d,axis=1)[:,None]; up=U(C.mean(0)-C[0]) if closed else np.array([0,0,1.]); A=np.cross(d,up); A/=np.maximum(np.linalg.norm(A,axis=1),1e-6)[:,None]; B=np.cross(d,A); a=np.arange(k)/k*2*np.pi; r=np.broadcast_to(np.array(r,'f8'),(n,)); P=C[:,None]+r[:,None,None]*(np.cos(a)[None,:,None]*A[:,None]+np.sin(a)[None,:,None]*B[:,None]); 
    if closed: P=np.r_[P,P[:1]]
    return grid(P,True)
def limbring(v,bone,m,f,w,n=72):  # tight closed curve round a limb, across the bone at fraction f, and the outward directions
    a=m.at(SK['bones'][bone[0]]['head'],bone[0]); b=m.at(SK['bones'][bone[1]]['tail'],bone[1]); d=U(b-a); c=a+(b-a)*f; X=U(np.cross(d,[0,0,1])); Y=np.cross(d,X); q=v-c; s=(np.abs(q@d)<w)&(np.linalg.norm(q-np.outer(q@d,d),axis=1)<.60); R=support(np.c_[q[s]@X,q[s]@Y],0,0,n); an=np.arange(n)/n*2*np.pi; return c,d,np.sin(an)[:,None]*X+np.cos(an)[:,None]*Y,R
def band(v,bone,m,f,prof,pat=None,w=.10):  # prof: [(along, out)...]
    c,d,O,R=limbring(v,bone,m,f,w); n=len(R); P=[]; 
    for j,(h,o) in enumerate(prof): e=pat(j/len(prof),np.arange(n)) if pat else 0; P.append(c+d*h+O*(R+o+e)[:,None])
    return grid(np.stack(P),True)
def dress(o):
    m=o['m']; v,t=o['skin']; L=[]; pn=lambda a,f,y=0,k=0:noise(20+np.sin(a)*f+k*3.1,20+np.cos(a)*f+y,k)
    arm=np.zeros(len(v),bool)  # leave the arms out when measuring the waist
    A=[m.at(SK['bones'][b]['head'],b) for b in ('upperarm01.L','lowerarm01.L','wrist.L','finger3-1.L')]+[m.at('finger3-3.L____tail','finger3-3.L')]; B=[m.at(SK['bones'][b]['head'],b) for b in ('upperarm01.R','lowerarm01.R','wrist.R','finger3-1.R')]
    for K in (A,B):
        for i,(a,b) in enumerate(zip(K,K[1:])): ab=b-a; h=np.clip((v-a)@ab/(ab@ab),0,1); arm|=np.linalg.norm(v-a-h[:,None]*ab,axis=1)<(.62 if i<2 else .88)
    b=v[~arm]; N=360; an=np.arange(N)/N*2*np.pi; D=np.c_[np.sin(an),np.cos(an)]
    def prof(y,w=.12): q=b[np.abs(b[:,1]-y)<w]; return support(q[:,[0,2]],0.,.12,N)
    ys=np.linspace(2.45,-4.6,60); PR=np.stack([prof(y) for y in ys]); 
    for i in range(1,len(PR)): PR[i]=np.maximum(PR[i],PR[i-1]*.0+PR[i])
    hang=np.maximum.accumulate(PR*(1-.0),0)   # cloth hangs straight down from the widest place above
    R=lambda y,H=hang:np.stack([np.interp(-y,-ys,H[:,k]) for k in range(N)],-1)
    # sarong: pleats fall from the sash and open downwards, one side is wrapped over the other
    J=130; I=300; ia=np.arange(I)/I*2*np.pi; Y=np.linspace(1.9,-4.15,J); P=np.zeros((J,I,3)); base=R(Y)[:, (np.arange(I)*N//I)]
    for j,y in enumerate(Y):
        k=ss(1.9,-3.6,y); wob=pn(ia,2.1,y*.45,3)*1.7; fr=np.exp(-((np.angle(np.exp(1j*(ia-.42))))/.55)**2)
        f=(.105*np.abs(np.sin(ia*7+wob*1.1+y*.10))**.8+.055*np.sin(ia*19+wob*2.2)+.030*np.sin(ia*37+wob*3))*(.18+1.05*k)*ss(1.35,.75,y)+fr*(.05+.16*k)*ss(1.35,.75,y)*(.6+.4*np.sin(ia*26+wob))
        lap=.07*ss(1.35,.8,y)*ss(-.05,.0,np.sin(ia-.95-k*.16))*(np.cos(ia-.95-k*.16)>0); wr=.034*(pn(ia,6,y*3.6,9)-.5)*(1.2-k)
        hem=.10*np.sin(ia*3+.8)+.05*np.sin(ia*7) if y<-3.9 else 0
        r=base[j]*(1-.02*k)+.05+f+lap+wr+.10*k; P[j]=np.c_[np.sin(ia)*r,np.full(I,y)+hem*ss(-3.7,-4.15,y),.12+np.cos(ia)*r]
    q,tt=grid(P,True); cy=q[tt].mean(1)[:,1]; hemm=(q[tt].mean(1)[:,1]<-3.72+.0); L.append((q,tt,np.where(hemm,5,4)))
    # sash: one long cloth wound five times, each turn lies over the one below
    J=96; Y=np.linspace(2.42,1.12,J); P=np.zeros((J,I,3)); bs=R(Y,PR)[:, (np.arange(I)*N//I)]
    for j,y in enumerate(Y):
        s=(2.42-y)/1.30; ph=s*(4.6+.5*np.sin(ia+1))+.50*np.sin(ia+.6)+.30*np.sin(ia*2+2.1)+(pn(ia,2.4,0,5)-.5)*1.5; fz=np.mod(ph,1.); lay=.075+.085*fz**.8*ss(1.,.90,fz)+.013*(pn(ia,5,ph*2.3,6)-.5)*2+.008*np.sin(ph*2*np.pi*2.6+3*pn(ia,3,0,8))
        kn=np.exp(-((np.angle(np.exp(1j*(ia-.62))))/.40)**2); wr=.022*np.sin(ia*46+s*9+4*pn(ia,5,s*3,2))*kn; e=ss(0,.08,s)*ss(1,.94,s); r=bs[j]*(1-.02*(1-e))+(lay+wr+.05*np.sin(np.pi*np.clip(s,0,1)))*e+.030+.03*s; P[j]=np.c_[np.sin(ia)*r,np.full(I,y),.12+np.cos(ia)*r]
    q,tt=grid(P,True); L.append((q,tt,np.full(len(tt),1)))
    # its knot and two ends, on his left hip
    a0=.62; r0=float(np.interp(a0,an,R(np.array([1.72]),PR)[0])); c=np.array([np.sin(a0)*(r0+.16),1.72,.12+np.cos(a0)*(r0+.16)]); out=U([np.sin(a0),0,np.cos(a0)]); lat=np.cross([0,1,0],out)
    th=np.linspace(0,2*np.pi,48,endpoint=False); ph=np.linspace(0,np.pi,30); G=np.zeros((30,48,3))
    for j,p in enumerate(ph): rr=1+.10*np.sin(th*3+p*5)+.05*np.sin(th*7-p*8); G[j]=c+np.outer(np.sin(p)*np.cos(th)*rr*.20,out)+np.outer(np.sin(p)*np.sin(th)*rr*.27,lat)+np.outer(np.full(48,np.cos(p)*.25)*rr,[0,1,0])
    q,tt=grid(G,True); L.append((q,tt,np.full(len(tt),1)))
    for w0,ln,sh,sw in ((.27,2.05,.10,.0),(.22,1.55,-.16,1.7)):
        G=np.zeros((60,22,3))
        for j in range(60):
            s=j/59; y=1.60-ln*s; rr=float(np.interp(a0,an,R(np.array([min(1.6,y)]))[0]))+.26+.10*s+.04*np.sin(s*7+sw); u=np.linspace(-1,1,22); wd=w0*(.45+.75*s); fo=.055*np.sin(u*5.5+s*4+sw)*(.5+.6*s); cc=np.array([np.sin(a0)*rr,y,.12+np.cos(a0)*rr])+lat*(sh*(s+.4)+.05*np.sin(s*5+sw)); G[j]=cc+np.outer(u*wd,lat)+np.outer(fo,out)
        q,tt=grid(G); L.append((q,tt,np.full(len(tt),1)))
    # gold: arm rings, bracelets. A raised middle, two rims
    pr=lambda w,h:[(-w,-.02),(-w,h*.9),(-w*.86,h*1.25),(-w*.72,h*.8),(-w*.5,h*.9),(0,h*1.15),(w*.5,h*.9),(w*.72,h*.8),(w*.86,h*1.25),(w,h*.9),(w,-.02)]; bead=lambda s,i:np.where((s>.3)&(s<.7),.012*np.cos(i*2*np.pi/6),0)
    for s in 'LR':
        L.append((*band(v,('upperarm01.'+s,'upperarm02.'+s),m,.60,pr(.20,.040),bead,.12),2)); L.append((*band(v,('lowerarm01.'+s,'lowerarm02.'+s),m,.90,pr(.13,.045),bead,.07),2))
        c_,d_,O_,R_=limbring(v,('lowerarm01.'+s,'lowerarm02.'+s),m,.79,.07); L.append((*tube(c_+O_*(R_+.035)[:,None],.034,7),2))
    # necklace: where a tilted plane cuts the body, a cord with a drop of gold
    bt=o['head'][0]; a=np.arange(150)/150*2*np.pi; f=.5+.5*np.cos(a); C=np.c_[np.sin(a)*(.98-.30*f),6.30-1.32*f**1.6-.10*np.sin(a)**2,-.75+f*2.1]
    allv=np.r_[v,bt]; alln=np.r_[nrm(v,t),nrm(bt,o['head'][1])]; tr=cKDTree(allv)
    for _ in range(14): dd,ix=tr.query(C); C=C-(((C-allv[ix])*alln[ix]).sum(1)-.03)[:,None]*alln[ix]*.8; C=.5*C+.25*np.roll(C,1,0)+.25*np.roll(C,-1,0)
    L.append((*tube(C,.026,7),3)); lo=C[np.argmin(C[:,1])]; dd,i=tr.query(lo); th=np.linspace(0,2*np.pi,20,endpoint=False); G=[]
    for s,rr in ((0,.0),(.05,.035),(.10,.045),(.20,.085),(.30,.105),(.38,.09),(.45,.045),(.48,.0)): G.append(lo+np.array([0,.03-s,.05+.04*s])+np.c_[np.sin(th)*rr,th*0,np.cos(th)*rr*.7])
    L.append((*grid(np.stack(G),True),2)); o['cloth']=L; return o
if __name__=='__main__':
    import time; t0=time.time(); o=dress(make()); pickle.dump({k:o[k] for k in ('skin','head','cloth')},open('/tmp/fig.pkl','wb')); C=np.array([[205,140,100],[190,40,40],[245,200,90],[110,70,50],[70,86,168],[235,150,70],[220,160,130.]]); V=[o['skin'][0],o['head'][0]]; TT=[o['skin'][1],o['head'][1]+len(V[0])]; M=[np.zeros(len(TT[0]),int),np.zeros(len(TT[1]),int)]; n=len(V[0])+len(V[1])
    for q,t,mm in o['cloth']: TT.append(t+n); V.append(q); M.append(np.broadcast_to(mm,(len(t),)).astype(int)); n+=len(q)
    V,TT,M=np.concatenate(V),np.concatenate(TT),np.concatenate(M); print(len(V),len(TT),round(time.time()-t0,1)); ims=[shot(V,TT,y,0,(0,.2,0),46,(480,860),col=C[M]) for y in (0,.5,-.5)]+[shot(V,TT,y,0,(0,3.9,0),118,(620,860),col=C[M]) for y in (0,.5)]; cv2.imwrite('/tmp/f2.png',np.hstack(ims)[...,::-1])
