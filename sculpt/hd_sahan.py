from hdpack import *; from face_tex import tex; from raster import tri
def smooth(v,t,w,k=8,back=-.53):
    import scipy.sparse as sp; n=len(v); i=np.r_[t[:,0],t[:,1],t[:,2],t[:,1],t[:,2],t[:,0]]; j=np.r_[t[:,1],t[:,2],t[:,0],t[:,0],t[:,1],t[:,2]]; A=sp.coo_matrix((np.ones(len(i)),(i,j)),shape=(n,n)).tocsr(); A.data[:]=1; D=sp.diags(1/np.maximum(np.asarray(A.sum(1)).ravel(),1)); A=D@A; v=v.copy()
    for q in range(k):
        for l in ((.5,back) if back else (.5,)): v+=(A@v-v)*(l*w)[:,None]
    return v
def make(tris=64000):
    v,n,t,ao,uv,c,g,eyes,ey=make_(tris); np.savez('/home/claude/hy3d/sah_v.npz',v=v); return v,n,t,ao,uv,c,g,eyes,ey
def make_(tris):
    m=load('/home/claude/hy3d/sahan.ply',tris); v=np.array(m.vertices,'f8'); t=np.array(m.faces,'i8'); c,g,eyes,ey,A=tex(); H,W=c.shape
    lo,hi=v.min(0),v.max(0); uv=np.c_[(v[:,0]-lo[0])/(hi[0]-lo[0])*W,30+(hi[1]-v[:,1])/(hi[1]-lo[1])*(H-30)]
    n=trimesh.Trimesh(v,t,process=False).vertex_normals; px=c[np.clip(uv[:,1].astype(int),0,H-1),np.clip(uv[:,0].astype(int),0,W-1)]
    hairz=(v[:,1]>.02)&((np.abs(v[:,0])>.42)|(v[:,1]>.52)|(v[:,2]<.0)); skin=(~hairz)|(v[:,1]<-.5); v=smooth(v,t,np.where(skin,1.,.0),10); n=np.array(trimesh.Trimesh(v,t,process=False).vertex_normals)
    # a loose curl left a pit in the forehead: that patch is laid flat on the curve of the skin round it
    r=np.hypot((uv[:,0]-436)/50,(uv[:,1]-234)/40); front=v[:,2]>.12; ring=front&(r>1.05)&(r<1.9)&(n[:,2]>.35)&(px!=3); Q=lambda p:np.c_[np.ones(len(p)),p[:,0],p[:,1],p[:,0]**2,p[:,0]*p[:,1],p[:,1]**2]; co=np.linalg.lstsq(Q(v[ring]),v[ring,2],rcond=None)[0]
    for _ in range(3): e=np.abs(Q(v[ring])@co-v[ring,2]); k=np.where(ring)[0][e<np.percentile(e,80)]; co=np.linalg.lstsq(Q(v[k]),v[k,2],rcond=None)[0]
    fw=np.where(front,np.clip((1.25-r)/.30,0,1),0); zt=Q(v)@co; v[:,2]=v[:,2]*(1-fw)+zt*fw; v=smooth(v,t,fw,12,0); n=np.array(trimesh.Trimesh(v,t,process=False).vertex_normals)
    ff=fw>.3; nz=np.c_[-(co[1]+2*co[3]*v[:,0]+co[4]*v[:,1]),-(co[2]+co[4]*v[:,0]+2*co[5]*v[:,1]),np.ones(len(v))]; nz/=np.linalg.norm(nz,axis=1)[:,None]; n=n*(1-fw[:,None])+nz*fw[:,None]; n/=np.linalg.norm(n,axis=1)[:,None]
    ao=occl(v,n,t,80,420); ao=np.where(ff,np.maximum(ao,np.median(ao[ring])),ao); return v,n,t,ao,uv,c,g,eyes,ey
def model(tris=64000):
    v,n,t,ao,uv,c,g,eyes,ey=make(tris); y,z=v[:,1],v[:,2]; s=lambda a,b,x:np.clip((x-a)/(b-a),0,1)**2*(3-2*np.clip((x-a)/(b-a),0,1))
    H,W=c.shape; hair=c[np.clip(uv[:,1].astype(int),0,H-1),np.clip(uv[:,0].astype(int),0,W-1)]==3
    w=s(-.80,-.40,y+np.clip(-z,0,.3)*.25); far=np.linalg.norm((v-[0,.12,-.12])/[.62,.66,.60],axis=1); w2=np.where((far>.92)&(y>-.45)&((np.abs(v[:,0])>.40)|(y>.45)),np.clip((far-.92)*1.6,0,.75),0); w=w*1.0
    # stray bits of the background between the curls are hair, and the warm patches stay on the face
    from scipy import ndimage as ndi
    sk=np.isin(c,(1,2)); l,k=ndi.label(sk); sz=np.bincount(l.ravel()); c=np.where(sk&(sz[l]<260),3,c); Y,X=np.mgrid[:H,:W]; rng=np.random.default_rng(1); f=np.hypot((X-355)/125,(Y-350)/175)+rng.random((H,W))*.35; c=np.where((c==2)&(f>1.15),1,c); c=np.where((c==2)&(rng.random((H,W))<.18),1,c)
    q=np.isin(c,(1,2)); gb=ndi.gaussian_filter(np.where(q,g,0).astype('f4'),1.1)/np.maximum(ndi.gaussian_filter(q.astype('f4'),1.1),.1); g=np.where(q,.62*gb+.38*g,g).astype('u1')
    fh=(X>375)&(X<476)&(Y>192)&(Y<266)&(np.hypot((X-420)/62,(Y-236)/44)<1); c=np.where(fh&(c==3),1,c); g=np.where(fh,ndi.gaussian_filter(g.astype('f4'),5),g).astype('u1')
    c=np.where((eyes>0),6,c).astype('u1'); lo,hi=v.min(0),v.max(0)
    # uv from place: u = (x-ux)*uk, v = (vy-y)*vk
    return dict(v=v,n=n,t=t,ao=ao,w=w,w2=w2,tr=c,tg=g,x=dict(uv=[round(float(a),5) for a in (-.95,1/1.863,.957,(H-30)/H/1.962,30/H)],ey=ey))

if __name__=='__main__':
    v,n,t,ao,uv,c,g,eyes,ey=make(); np.savez('/tmp/sah.npz',v=v,n=n,t=t,ao=ao,uv=uv); H,W=c.shape
    # check: the painting on the model
    P=np.array([[70,60,60],[190,120,80],[200,112,80],[50,42,60],[170,80,70],[240,200,80]],'f4'); im=np.clip(P[c]*(1+(g[...,None]/255.-.502)*1.5),0,255); im[eyes>0]=(235,235,225)
    import vmesh; out=[]
    for yaw in (0,.35,-.6):
        S=900; cc,s=np.cos(yaw),np.sin(yaw); R=np.array([[cc,0,s],[0,1,0],[-s,0,cc]]); q=v@R.T; m=n@R.T; k=S*.49; I=np.zeros((S,S,3)); Z=np.full((S,S),-1e9); U=np.c_[uv,np.ones(len(v))]; C=np.zeros((S,S,3))
        # colour = uv, light 1
        from raster import tri as T
        from numba import njit
        img=np.zeros((S,S,3)); Zb=np.full((S,S),-1e9); T(S/2+q[:,0]*k,S/2-q[:,1]*k,q[:,2],m,ao,t,np.full((len(t),3),255.),np.array([-.4,.45,.8]),img,Zb)
        # uv by nearest visible corner
        X=S/2+q[:,0]*k; Y=S/2-q[:,1]*k; UU=np.zeros((S,S,3)); Zc=np.full((S,S),-1e9)
        import uvr; uvr.uvtri(X,Y,q[:,2],uv,t,UU,Zc); ui=np.clip(UU[...,0].astype(int),0,W-1); vi=np.clip(UU[...,1].astype(int),0,H-1); col=im[vi,ui]; o=np.where(Zc[...,None]>-1e8,col*img/200.,40); out.append(np.clip(o,0,255).astype('u1'))
    cv2.imwrite('/tmp/sah.png',np.hstack(out)[...,::-1])
