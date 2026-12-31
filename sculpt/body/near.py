# the player's own right hand, exactly as the eye sees it: x right, y up, z towards the eye (all in the scene's units, the eye at 0)
from render import *
SC=.128; XF=U([-.60,.46,-.65]); PN=np.array([-.80,-.02,.60]); PN=U(PN-XF*(PN@XF)); WR=np.array([.452,-.188,-.60])
def near():
    m=Man(MIX); limb(m,'R',(-1.12,3.02,3.05),(-.55,-1,-.35),(1,.1,-.15)); curl(m,'R',[(66,90,42),(71,94,44),(75,95,44),(79,91,42)]); thumb(m,'R',*TH); 
    m.R['wrist.R']=m.R['wrist.R']@rot((0,0,1),0); P=m.solve(); T=tris(F); T=T[(T<13380).all(1)]
    w=W[:, [BI[b] for b in BN if b.endswith('.R') and (b.startswith(('upperarm','lowerarm','wrist','finger','metacarpal')))]].sum(1); keep=(w>.55)[T].all(1); v,t=clean(P,T[keep]); v,t=subdivide_loop(v,t,iterations=2); v=np.array(v); t=np.array(t)
    E_=m.at('lowerarm01.R____head','lowerarm01.R'); H=m.at('wrist.R____head','wrist.R'); f=U(H-E_); k=m.at('finger2-1.R____head','finger2-1.R'); p=m.at('finger5-1.R____head','finger5-1.R'); n=U(np.cross(k-H,p-H)); n=U(n-f*(n@f)); s=np.cross(n,f)
    s2=np.cross(PN,XF); Q=np.outer(XF,f)+np.outer(PN,n)+np.outer(s2,s); tr=lambda q:(q-H)@Q.T*SC+WR
    L=[]; pr=lambda w,h:[(-w,-.02),(-w,h*.9),(-w*.86,h*1.25),(-w*.72,h*.8),(-w*.5,h*.9),(0,h*1.15),(w*.5,h*.9),(w*.72,h*.8),(w*.86,h*1.25),(w,h*.9),(w,-.02)]; bead=lambda q,i:np.where((q>.3)&(q<.7),.012*np.cos(i*2*np.pi/6),0)
    q0=(v-E_)@f; L.append((*band(v,('lowerarm01.R','lowerarm02.R'),m,.905,pr(.13,.045),bead,.07),2)); c_,d_,O_,R_=limbring(v,('lowerarm01.R','lowerarm02.R'),m,.80,.07,96); L.append((*tube(c_+O_*(R_+.035)[:,None],.034,10),2))
    for g,wd in ((.50,.055),(.46,.050),(.42,.050)): c_,d_,O_,R_=limbring(v,('lowerarm01.R','lowerarm02.R'),m,g,.07,120); a=np.arange(120); L.append((*tube(c_+O_*(R_+.02)[:,None]+d_*(.012*np.sin(a*2*np.pi/15))[:,None],.042+.008*np.cos(a*2*np.pi/5),8),3))
    grip=(m.at('finger3-2.R____head','finger3-2.R')+m.at('finger3-3.R____head','finger3-3.R')+m.at('finger3-1.R____head','finger3-1.R'))/3; low=(m.at('finger5-2.R____head','finger5-2.R')+m.at('finger5-1.R____head','finger5-1.R')+m.at('finger5-3.R____head','finger5-3.R'))/3
    return dict(v=tr(v),t=t,L=[(tr(a),b,c) for a,b,c in L],hold=tr(low),grip=tr(grip))
def parts(o):
    V=[o['v']];N=[nrm(o['v'],o['t'])];T=[o['t']];M=[np.zeros(len(o['t']),int)];n=len(o['v'])
    for a,b,c in o['L']: V.append(a);N.append(nrm(a,b));T.append(b+n);M.append(np.full(len(b),c));n+=len(a)
    return np.concatenate(V),np.concatenate(N),np.concatenate(T),np.concatenate(M)
TF=.5333; 
def persp(V,W_,H_,c,k):  # what the eye sees: k pixels for one unit of the picture plane at distance 1
    z=-V[:,2]; ok=z>.05; z=np.maximum(z,.05); return W_/2+(V[:,0]/z-c[0])*k,H_/2-(V[:,1]/z-c[1])*k,-z
if __name__=='__main__':
    o=near(); V,N,T,M=parts(o); AO=occl(V,N,T.astype('i8'),90,700); pickle.dump((o,AO),open('near.pkl','wb')); print(len(V),len(T),'hold',o['hold'].round(3),'grip',o['grip'].round(3))
    for name,W_,H_,c,k in (('scene',960,540,(0,0),270/TF),('close',1536,1024,(.74,-.275),1500)):
        X,Y,Z=persp(V,W_,H_,c,k); keep=(-V[T][:,:,2]>.08).all(1); Z_,I,B=ids(X,Y,Z,T[keep].astype('i8'),W_,H_); ok=I>=0; t=T[keep][I[ok]]; b=B[ok]; g=lambda A:(A[t]*b[...,None]).sum(1); n=g(N); n/=np.linalg.norm(n,axis=1)[:,None]; pos=g(V); vd=-pos/np.linalg.norm(pos,axis=1)[:,None]; n*=np.sign((n*vd).sum(1))[:,None]; ao=(AO[t]*b).sum(1); l=U([-.5,.62,.6]); s=(np.clip(n@l,0,1)*.9+.32+.14*np.clip(n@U([.7,-.3,.6]),0,1))*(.45+.55*ao); mm=M[keep][I[ok]]; col=COL[mm]*s[:,None]+(mm==2)[:,None]*(np.clip((n*U(l+np.array([0,0,1]))).sum(1),0,1)**24*120)[:,None]; im=np.zeros((H_,W_,3)); im[:]=(58,54,60); im[ok]=col; cv2.imwrite(f'near_{name}.png',np.clip(im,0,255).astype('u1')[...,::-1])
