# Sahan from head to foot: the painted head on an anatomical body, with sarong, sash, necklace and gold. Units of the head model
import pickle,sys; from sahan_pose import *; import trimesh; from scipy.spatial import cKDTree
from trimesh.remesh import subdivide_loop
ss=lambda a,b,x:np.clip((x-a)/(b-a),0,1)**2*(3-2*np.clip((x-a)/(b-a),0,1))
S=1.72; B0=np.array([.0,.167,.04]); M0=np.array([0.,7.80,.17])
to_b=lambda p:(p-M0)/S+B0; to_m=lambda p:(p-B0)*S+M0
def clean(v,t):
    u,i=np.unique(t,return_inverse=True); return v[u],i.reshape(-1,3)
def noise(x,y,s=0):  # smooth value noise
    h=lambda i,j:np.modf(np.abs(np.sin(i*127.1+j*311.7+s*74.7)*43758.5453))[0]; i,j=np.floor(x),np.floor(y); a,b=x-i,y-j; a=a*a*(3-2*a); b=b*b*(3-2*b); return (h(i,j)*(1-a)+h(i+1,j)*a)*(1-b)+(h(i,j+1)*(1-a)+h(i+1,j+1)*a)*b
def grid(P,wrap=False):  # P[j,i] -> mesh
    J,I=P.shape[:2]; id=np.arange(J*I).reshape(J,I); r=np.roll(id,-1,1) if wrap else id[:,1:]; l=id if wrap else id[:,:-1]; a,b,c,d=l[:-1],r[:-1],r[1:],l[1:]; return P.reshape(-1,3),np.r_[np.stack([a,c,b],-1).reshape(-1,3),np.stack([a,d,c],-1).reshape(-1,3)]
def support(pts,cx,cz,n=360):  # distance to the tight skin round a flat set of points, for every direction
    a=np.arange(n)/n*2*np.pi; D=np.c_[np.sin(a),np.cos(a)]; h=((pts-[cx,cz])@D.T).max(0); d=a[:,None]-a[None]; c=np.cos(d); q=np.where(c>.05,h[None]/np.maximum(c,.05),1e9); return q.min(1)
def normals(o):  # shading runs on over the join of the necks
    v,t=o['skin']; bv,bt,d=o['head']; n=nrm(v,t); m=nrm(bv,bt); k=np.clip(1-(bv[:,1]-o['cut'])/.30,0,1); k=k*k*(3-2*k); dd,ix=cKDTree(v).query(bv); m=m*(1-k)[:,None]+n[ix]*k[:,None]; return n,m/np.maximum(np.linalg.norm(m,axis=1),1e-9)[:,None]
def make():
    m=body(); P=m.p.copy(); T=tris(F); nb=13380; T=T[(T<nb).all(1)]
    d=pickle.load(open('/home/claude/menu/hd_cache/sahan.pkl','rb')); bv=to_m(d['v'].astype('f8')); bt=d['t']
    v,t=clean(P,T); v,t=subdivide_loop(v,t,iterations=1); v,t=np.array(v),np.array(t)
    out={'m':m}
    # ---- the join: both necks get the same ring at one height, and grow into each other above and below it
    cut=-.665; cM=to_m(np.array([0,cut,0]))[1]; zc=.13
    def ring(p,y,w,n=72):
        q=p[np.abs(p[:,1]-y)<w]; r=np.hypot(q[:,0],q[:,2]-zc); q,r=q[r<1.6],r[r<1.6]; a=np.arctan2(q[:,0],q[:,2]-zc)%(2*np.pi); o=np.arange(n)/n*2*np.pi; d=np.abs((a[None]-o[:,None]+np.pi)%(2*np.pi)-np.pi); g=np.exp(-(d/.12)**2); R=(g*r).sum(1)/g.sum(1); f=np.fft.rfft(R); f[7:]=0; return np.fft.irfft(f,n)
    at=lambda R,p:np.interp((np.arctan2(p[:,0],p[:,2]-zc)%(2*np.pi))/(2*np.pi)*72,np.arange(73),np.r_[R,R[0]])
    Rh=ring(bv,cM,.05); Rb=ring(v,cM,.07); R0=Rh*.55+Rb*.45
    def pull(p,R,w): k=1+(at(R0,p)/at(R,p)-1)*w; o=p.copy(); o[:,0]*=k; o[:,2]=zc+(p[:,2]-zc)*k; return o
    v=pull(v,Rb,ss(cM-.62,cM,v[:,1])*(np.hypot(v[:,0],v[:,2]-zc)<2.2)); bv2=pull(bv,Rh,ss(cM+.42,cM,bv[:,1]))
    up=(v[:,1]>cM+.02)&(np.abs(v[:,0])<1.6); v[up]=np.c_[v[up,0]*.93,v[up,1],zc+(v[up,2]-zc)*.93]; t=t[~((v[:,1]>cM+.12)&(np.abs(v[:,0])<1.6))[t].all(1)]
    bt2=bt[(bv2[:,1]>cM-.015)[bt].any(1)]; low=bv2[:,1]<cM-.015; bv2[low,1]=cM-.015; q=pull(bv,Rh,np.ones(len(bv))); bv2[low]=np.c_[q[low,0]*.985,bv2[low,1],zc+(q[low,2]-zc)*.985]
    out['cut']=cM; out['head']=(bv2,bt2,d); out['skin']=(v,t); return out
if __name__=='__main__':
    o=make(); v,t=o['skin']; bv,bt,d=o['head']; V=np.r_[v,bv]; TT=np.r_[t,bt+len(v)]; col=np.r_[np.tile([[205,140,100.]],(len(t),1)),np.tile([[190,130,95.]],(len(bt),1))]
    ims=[shot(V,TT,y,0,(0,.2,0),46,(480,860),col=col) for y in (0,.5,-.5)]+[shot(V,TT,y,0,(0,6.6,0),140,(620,860),col=col) for y in (0,.7)]; cv2.imwrite('/tmp/f1.png',np.hstack(ims)[...,::-1]); print(len(v),len(t),len(bt))
