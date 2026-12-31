# small signed-distance sculpting kit: shapes on a grid -> smooth mesh with normals, soft shadow in creases, and a material per triangle
import numpy as np
from skimage.measure import marching_cubes
import fast_simplification as fs
V=lambda *a:np.array(a,dtype=np.float32)
def ln(p): return np.sqrt((p*p).sum(-1))
def sph(p,c,r): return ln(p-V(*c))-r
def ell(p,c,r,rot=None):
    q=p-V(*c)
    if rot is not None: q=q@rot
    r=V(*r); k0=ln(q/r); k1=ln(q/(r*r)); return k0*(k0-1)/np.maximum(k1,1e-6)
def cap(p,a,b,ra,rb=None):
    a=V(*a); b=V(*b); rb=ra if rb is None else rb; ab=b-a; h=np.clip(((p-a)@ab)/max(1e-9,float(ab@ab)),0,1); return ln(p-a-h[...,None]*ab)-(ra+(rb-ra)*h)
def curve(p,pts,r,n=14):
    # tapered tube through points (Catmull-Rom)
    P=[V(*q) for q in pts]; P=[2*P[0]-P[1]]+P+[2*P[-1]-P[-2]]; out=[]
    m=len(P)-3
    for s in range(m):
        for i in range(n):
            t=i/n; a,b,c,d=P[s:s+4]; out.append(.5*((2*b)+(-a+c)*t+(2*a-5*b+4*c-d)*t*t+(-a+3*b-3*c+d)*t**3))
    out.append(P[-2]); R=np.interp(np.linspace(0,1,len(out)),np.linspace(0,1,len(r)),r); d=None
    for i in range(len(out)-1):
        e=cap(p,out[i],out[i+1],float(R[i]),float(R[i+1])); d=e if d is None else np.minimum(d,e)
    return d
def box(p,c,h,r=0.,rot=None):
    q=p-V(*c)
    if rot is not None: q=q@rot
    q=np.abs(q)-V(*h)+r; return ln(np.maximum(q,0))+np.minimum(q.max(-1),0)-r
def tor(p,c,R,r,ax=1):
    q=p-V(*c); o=[i for i in range(3) if i!=ax]; a=np.sqrt(q[...,o[0]]**2+q[...,o[1]]**2)-R; return np.sqrt(a*a+q[...,ax]**2)-r
def lathe(p,c,prof,ax=1):
    # prof: [(height, radius)...] upright shape
    q=p-V(*c); o=[i for i in range(3) if i!=ax]; rr=np.sqrt(q[...,o[0]]**2+q[...,o[1]]**2); y=q[...,ax]; H=[a for a,_ in prof]; R=[b for _,b in prof]
    f=np.interp(y,H,R); d=rr-f; sl=max(1.,.6*max(abs((R[i+1]-R[i])/max(1e-3,H[i+1]-H[i])) for i in range(len(R)-1) )); d=d/min(sl,3.); return np.maximum(d,np.maximum(H[0]-y,y-H[-1]))
def smin(a,b,k): h=np.clip(.5+.5*(b-a)/k,0,1); return b+(a-b)*h-k*h*(1-h)
def smax(a,b,k): return -smin(-a,-b,k)
def rotm(ax,ang):
    c,s=np.cos(ang),np.sin(ang); i=np.eye(3,dtype=np.float32); a,b=[(1,2),(2,0),(0,1)][ax]; i[a,a]=c;i[b,b]=c;i[a,b]=-s;i[b,a]=s; return i
sx=lambda p:np.concatenate([np.abs(p[...,:1]),p[...,1:]],-1)
def build(f,lo,hi,step,target,ao=(.03,.08,.18,.32),chunk=64):
    """f(p) -> list of (material, distance). returns verts, tris, normals, ao, tri material"""
    ax=[np.arange(lo[i],hi[i]+step,step,dtype=np.float32) for i in range(3)]; D=np.empty([len(a) for a in ax],np.float32)
    for i in range(0,len(ax[0]),chunk):
        g=np.stack(np.meshgrid(ax[0][i:i+chunk],ax[1],ax[2],indexing='ij'),-1); L=f(g); d=L[0][1]
        for _,e in L[1:]: d=np.minimum(d,e)
        D[i:i+chunk]=d
    v,t,_,_=marching_cubes(D,0.); v=v*step+np.array(lo); v=v.astype(np.float32); t=t.astype(np.int32)
    if len(t)>target: v,t=fs.simplify(v,t[:, ::1],target_reduction=1-target/len(t),agg=5)
    v=v.astype(np.float32); ev=lambda q:np.min([e for _,e in f(q)],0); e=step*.7; n=np.stack([ev(v+V(e,0,0))-ev(v-V(e,0,0)),ev(v+V(0,e,0))-ev(v-V(0,e,0)),ev(v+V(0,0,e))-ev(v-V(0,0,e))],-1); n/=np.maximum(ln(n)[:,None],1e-6)
    # which way do triangles face
    fn=np.cross(v[t[:,1]]-v[t[:,0]],v[t[:,2]]-v[t[:,0]]); flip=(fn*(n[t].mean(1))).sum(-1)<0; t[flip]=t[flip][:,[0,2,1]]
    o=np.zeros(len(v)); w=1.
    for h in ao: o+=w*np.clip((h-ev(v+n*h))/h,0,1); w*=.75
    o=np.clip(1-o*.42,0,1); c=v[t].mean(1); L=f(c); m=np.array([a for a,_ in L])[np.argmin(np.stack([e for _,e in L]),0)]
    return dict(v=v,t=t,n=n.astype(np.float32),ao=o.astype(np.float32),m=m.astype(np.uint8))
def merge(*M):
    o=0; R=dict(v=[],t=[],n=[],ao=[],m=[])
    for q in M: R['v'].append(q['v']); R['t'].append(q['t']+o); R['n'].append(q['n']); R['ao'].append(q['ao']); R['m'].append(q['m']); o+=len(q['v'])
    return {k:np.concatenate(a) for k,a in R.items()}
def look(m,path,cols,view=(0,0),size=(500,640),light=(-.5,.7,.6),dist=None):
    # quick picture to judge the sculpt
    from PIL import Image
    y,p=view; R=rotm(1,-y)@rotm(0,p); Rv=rotm(0,p)@rotm(1,-y); v=m['v']@Rv.T; n=m['n']@Rv.T; lo,hi=v.min(0),v.max(0); s=min(size[0]/(hi[0]-lo[0]),size[1]/(hi[1]-lo[1]))*.94; X=(v[:,0]-(lo[0]+hi[0])/2)*s+size[0]/2; Y=size[1]/2-(v[:,1]-(lo[1]+hi[1])/2)*s
    from raster import tri
    img=np.zeros((size[1],size[0],3),np.float32); Z=np.full((size[1],size[0]),-1e9,np.float32); l=np.array(light,dtype=np.float32); l/=np.linalg.norm(l)
    C=np.array(cols,dtype=np.float32); tri(X.astype(np.float32),Y.astype(np.float32),v[:,2],n,m['ao'],m['t'],C[m['m']],l,img,Z); Image.fromarray(np.clip(img,0,255).astype(np.uint8)).save(path)
