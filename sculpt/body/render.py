# the whole figure in its colours, straight from the front, as the base for the painting
from dress import *; from numba import njit
sys.path.insert(0,'/home/claude/menu'); from hdpack import occl
COL=np.array([[176,108,66],[168,34,30],[226,172,62],[92,56,38],[52,66,140],[214,126,48],[200,140,110.]])
def gather(o):
    n0,n1=normals(o); V=[o['skin'][0],o['head'][0]]; N=[n0,n1]; T=[o['skin'][1],o['head'][1]+len(V[0])]; M=[np.zeros(len(T[0]),int),np.zeros(len(T[1]),int)]; n=len(V[0])+len(V[1]); P=[0,len(V[0]),n]
    for q,t,mm in o['cloth']: T.append(t+n); V.append(q); N.append(nrm(q,t)); M.append(np.broadcast_to(mm,(len(t),)).astype(int)); n+=len(q); P.append(n)
    return np.concatenate(V),np.concatenate(N),np.concatenate(T),np.concatenate(M),P
@njit
def ids(X,Y,Zv,T,W,H):
    Z=np.full((H,W),-1e9); I=np.full((H,W),-1); BC=np.zeros((H,W,3))
    for k in range(len(T)):
        a,b,c=T[k]; x0=max(0,int(min(X[a],X[b],X[c]))); x1=min(W-1,int(max(X[a],X[b],X[c]))+1); y0=max(0,int(min(Y[a],Y[b],Y[c]))); y1=min(H-1,int(max(Y[a],Y[b],Y[c]))+1); d=(X[b]-X[a])*(Y[c]-Y[a])-(X[c]-X[a])*(Y[b]-Y[a])
        if d==0: continue
        for y in range(y0,y1+1):
            for x in range(x0,x1+1):
                u=((x-X[a])*(Y[c]-Y[a])-(X[c]-X[a])*(y-Y[a]))/d; v=((X[b]-X[a])*(y-Y[a])-(x-X[a])*(Y[b]-Y[a]))/d; w=1-u-v
                if u<-1e-6 or v<-1e-6 or w<-1e-6: continue
                z=w*Zv[a]+u*Zv[b]+v*Zv[c]
                if z>Z[y,x]: Z[y,x]=z; I[y,x]=k; BC[y,x,0]=w; BC[y,x,1]=u; BC[y,x,2]=v
    return Z,I,BC
def front(o,W,H,k,c,bg=(58,54,60)):
    V,N,T,M,P=gather(o); Z,I,B=ids(W/2+(V[:,0]-c[0])*k,H/2-(V[:,1]-c[1])*k,V[:,2],T.astype('i8'),W,H); ok=I>=0; t=T[I[ok]]; b=B[ok]; f=lambda A:(A[t]*b[...,None]).sum(1); n=f(N); n/=np.maximum(np.linalg.norm(n,axis=1),1e-9)[:,None]; ao=(AO[t]*b).sum(1) if (AO:=globals().get('AOV')) is not None else np.ones(len(t)); col=COL[M[I[ok]]].copy()
    # the head shows the portrait itself
    d=o['head'][2]; port=cv2.imread('/tmp/book/gen/sahan_in.png',cv2.IMREAD_UNCHANGED); ph,pw=port.shape[:2]; bv=d['v']; u=np.zeros((len(V),2)); u[P[1]:P[2],0]=(bv[:,0]+.95)/1.863*pw; u[P[1]:P[2],1]=30+(.957-bv[:,1])/1.962*(ph-30); hd=(t>=P[1]).all(1)&(t<P[2]).all(1); uv=f(u); px=port[np.clip(uv[:,1].astype(int),0,ph-1),np.clip(uv[:,0].astype(int),0,pw-1)][:,2::-1].astype('f8')
    l=np.array([-.42,.55,.72]); l/=np.linalg.norm(l); s=np.clip(n@l,0,1)*.95+.30+.12*np.clip(n@U([.8,.2,.3]),0,1); s=s*(.45+.55*ao); g=(M[I[ok]]==2); h=np.clip(n@U(l+np.array([0,0,1])),0,1)**(24); img=col*s[:,None]+g[:,None]*h[:,None]*120; img[hd]=px[hd]; im=np.zeros((H,W,3)); im[:]=bg; im[ok]=img; return np.clip(im,0,255).astype('u1'),I,B,(V,N,T,M,P)
if __name__=='__main__':
    o=dress(make()); V,N,T,M,P=gather(o); AOV=occl(V,N,T.astype('i8'),90,700); pickle.dump((o['skin'],o['head'],o['cloth'],o['cut'],AOV),open('fig.pkl','wb')); im,I,B,_=front(o,1024,1536,175,(0,4.65)); cv2.imwrite('front.png',im[...,::-1]); print(len(T))
