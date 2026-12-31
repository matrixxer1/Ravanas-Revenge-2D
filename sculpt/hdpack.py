# fine models from a painting: mesh from the image model + the painting itself as material and light, packed small into models.js
import numpy as np,trimesh,gzip,json,base64,sys,cv2,fast_simplification as fs
from numba import njit
from scipy import ndimage as ndi
@njit
def zbuf(X,Y,Z,T,n):
    D=np.full((n,n),-1e9)
    for k in range(len(T)):
        a,b,c=T[k]; x0=max(0,int(min(X[a],X[b],X[c]))); x1=min(n-1,int(max(X[a],X[b],X[c]))+1); y0=max(0,int(min(Y[a],Y[b],Y[c]))); y1=min(n-1,int(max(Y[a],Y[b],Y[c]))+1); d=(X[b]-X[a])*(Y[c]-Y[a])-(X[c]-X[a])*(Y[b]-Y[a])
        if abs(d)<1e-9: continue
        for y in range(y0,y1+1):
            for x in range(x0,x1+1):
                u=((x-X[a])*(Y[c]-Y[a])-(X[c]-X[a])*(y-Y[a]))/d; v=((X[b]-X[a])*(y-Y[a])-(x-X[a])*(Y[b]-Y[a]))/d; w=1-u-v
                if u<-.01 or v<-.01 or w<-.01: continue
                z=w*Z[a]+u*Z[b]+v*Z[c]
                if z>D[y,x]: D[y,x]=z
    return D
def occl(v,n,t,k=72,size=420,eps=.012):
    c=(v.min(0)+v.max(0))/2; R=np.abs(v-c).max()*1.8; s=np.zeros(len(v)); w=np.zeros(len(v)); g=(1+5**.5)/2
    for i in range(k):
        y=1-2*(i+.5)/k; r=(1-y*y)**.5; a=2*np.pi*i/g; d=np.array([r*np.cos(a),y,r*np.sin(a)]); h=np.array([0,1,0]) if abs(y)<.9 else np.array([1,0,0]); X=np.cross(h,d); X/=np.linalg.norm(X); Y=np.cross(d,X); q=v-c; px=(q@X/R*.5+.5)*size; py=(q@Y/R*.5+.5)*size; pz=q@d; D=zbuf(px,py,pz,t,size); vis=pz>=D[np.clip(py.round().astype(int),0,size-1),np.clip(px.round().astype(int),0,size-1)]-eps*R; f=np.clip(n@d,0,1); s+=vis*f; w+=f
    return np.clip(s/np.maximum(w,1e-6),0,1)
def load(f,tris,small=.004):
    import scipy.sparse as sp,os; from scipy.sparse.csgraph import connected_components as cc
    g=f+'.npz'
    if os.path.exists(g): z=np.load(g); v,t=z['v'],z['t']
    else:
        m=trimesh.load(f,process=False); v,t=np.asarray(m.vertices,'f4'),np.asarray(m.faces,'i4'); del m
        if len(t)>300000: v,t=fs.simplify(v,t,target_count=300000)
        np.savez(g,v=v,t=t)
    n,l=cc(sp.coo_matrix((np.ones(len(t)*2,'i1'),(np.r_[t[:,0],t[:,1]],np.r_[t[:,1],t[:,2]])),shape=(len(v),)*2),directed=False); c=np.bincount(l[t[:,0]],minlength=n); print('parts',np.sort(c)[::-1][:6]); t=t[c[l[t[:,0]]]>c.max()*small]; u,i=np.unique(t,return_inverse=True); v,t=v[u],i.reshape(-1,3).astype('i4')
    if len(t)>tris: v,t=fs.simplify(v,t,target_count=tris)
    m=trimesh.Trimesh(v,t,process=False); print(m.vertices.shape,m.faces.shape,m.bounds.round(3).tolist()); return m
def order(t):
    # corners in a cache-friendly order make smaller files
    return t
def zz(a): a=a.astype(np.int64); return ((a<<1)^(a>>63))
def planes(a): a=a.astype(np.uint32); assert a.max()<65536,a.max(); return (a&255).astype('u1').tobytes()+(a>>8).astype('u1').tobytes()
def strip(v,t): # walk the surface from triangle to neighbour, so that steps stay small
    import collections; E=collections.defaultdict(list)
    for i,(a,b,c) in enumerate(t):
        for e in ((a,b),(b,c),(c,a)): E[min(e),max(e)].append(i)
    done=np.zeros(len(t),bool); out=[]
    for s in np.argsort(-v[t].mean(1)[:,1]):
        if done[s]: continue
        q=collections.deque([s]); done[s]=1
        while q:
            i=q.popleft(); out.append(i); a,b,c=t[i]
            for e in ((a,b),(b,c),(c,a)):
                for j in E[min(e),max(e)]:
                    if not done[j]: done[j]=1; q.append(j)
    return t[np.array(out)]
def pack(models,out):
    H={}; B=bytearray()
    for n,m in models.items():
        v=m['v']; t=strip(v,m['t']).reshape(-1).astype(np.int64); order=np.full(len(v),-1); seq=[]
        for i in t:
            if order[i]<0: order[i]=len(seq); seq.append(i)
        seq=np.array(seq); t=order[t]; v=v[seq]; nn=np.round(m['n'][seq]*127).astype('i1'); a=np.round(m['ao'][seq]*255).astype('u1'); lo,hi=v.min(0),v.max(0); q=np.round((v-lo)/(hi-lo).max()*8191).astype(np.int64)
        hw=np.maximum.accumulate(np.concatenate([[-1],t[:-1]]))+1; code=hw-t; assert code.min()>=0
        d=np.diff(q,axis=0,prepend=0); start=len(B); B+=planes(code); [B.extend(planes(zz(d[:,k]))) for k in range(3)]; [B.extend(((nn[:,k].astype(int)-np.concatenate([[0],nn[:-1,k]]).astype(int))&255).astype('u1').tobytes()) for k in range(3)]; B+=((a.astype(int)-np.concatenate([[0],a[:-1]]).astype(int))&255).astype('u1').tobytes()
        for k in ('w','w2'): B+=np.round(m.get(k,np.zeros(len(m['v'])))[seq]*255).astype('u1').tobytes()
        th,tw=m['tr'].shape; B+=m['tr'].astype('u1').tobytes(); B+=m['tg'].astype('u1').tobytes()
        H[n]=dict(hd=1,o=start,nv=len(v),nt=len(t)//3,lo=[round(float(x),4) for x in lo],s=float((hi-lo).max()/8191),tw=tw,th=th,**m.get('x',{})); print(n,len(v),len(t)//3,'bytes so far',len(B))
    z=gzip.compress(bytes(B),9); open(out,'w').write('window.RR_MODELS='+json.dumps(dict(h=H,z=base64.b64encode(z).decode()),separators=(',',':'))+';'); print(len(B),len(z),'file',len(z)*4//3)
