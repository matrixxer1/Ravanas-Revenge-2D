# any painting sorted into a few materials by colour (k-means), with the painter's light kept as light or dark
import numpy as np,cv2; from scipy import ndimage as ndi; from hdpack import *; from hd_sahan import smooth
def paint(f,K,sig=18,a=.45,seed=1,scale=1.,up=.7,shrink=2,hexmix=0):
    im=cv2.imread(f,cv2.IMREAD_UNCHANGED)
    if scale!=1: im=cv2.resize(im,None,fx=scale,fy=scale,interpolation=cv2.INTER_AREA)
    A=im[...,3]>120; bb=np.where(A); bb=(bb[1].min(),bb[0].min(),bb[1].max()+1,bb[0].max()+1); A2=ndi.binary_erosion(A,iterations=shrink); rgb=im[...,2::-1].astype('f4')/255; lab=cv2.cvtColor(rgb,cv2.COLOR_RGB2LAB); L=rgb@np.array([.30,.55,.15],'f4')
    q=ndi.gaussian_filter(lab,(1.2,1.2,0)); F=np.c_[q[A2][:,0]*.55,q[A2][:,1]*1.5,q[A2][:,2]*1.2].astype('f4'); cv2.setRNGSeed(seed); _,l,c=cv2.kmeans(F[::7],K,None,(3,40,.2),3,cv2.KMEANS_PP_CENTERS); o=np.argsort(c[:,0]); c=c[o]; fl=((F[:,None]-c[None])**2).sum(2).argmin(1)
    C=np.zeros(A.shape,'u1'); C[A2]=fl+1; e=A&~A2; idx=ndi.distance_transform_edt(~A2,return_distances=False,return_indices=True); C[e]=C[idx[0][e],idx[1][e]]
    C=np.where(A,ndi.median_filter(C,3),0); g=np.full(A.shape,128.,'f4'); hexs=['']
    for k in range(1,K+1):
        s=(C==k); m=L[s&A2]; mean=np.median(m) if len(m) else .3; col=np.median(rgb[s&A2],axis=0) if len(m) else np.array([.4,.4,.4]); hexs.append('#%02x%02x%02x'%tuple(int(v*255) for v in np.clip(col*(.42/max(mean,.05))**.45,0,1)))
        b=ndi.gaussian_filter(np.where(A,L,0),sig)/np.maximum(ndi.gaussian_filter(A.astype('f4'),sig),.05); r=(L/np.maximum(b,.03))*(1-a)+(L/max(mean,.03))*a; r=np.where(r>1,1+(r-1)*up,r); g[s]=128+(r[s]-1)/1.5*255
    return C,np.clip(g,1,255).astype('u1'),hexs,A,bb,L
def fit(f,tris,C,bb,k=60,flat=None,sm=0):
    m=load(f,tris); v=np.array(m.vertices,'f8'); t=np.array(m.faces,'i8'); H,W=C.shape
    if sm: v=smooth(v,t,np.ones(len(v)),sm)
    n=np.array(trimesh.Trimesh(v,t,process=False).vertex_normals); lo,hi=v.min(0),v.max(0); ao=occl(v,n,t,k,400)
    # u = (x-ux)*uk, v = v0+(vy-y)*vk, the outline of the model on the outline of the painting
    x0,y0,x1,y1=bb; uv=[lo[0],(x1-x0)/W/(hi[0]-lo[0]),hi[1],(y1-y0)/H/(hi[1]-lo[1]),y0/H]; return v,n,t,ao,[round(float(a),5) for a in uv]
def show(name,m,yaws=(0,.5,-.9),S=800):
    import uvr; from raster import tri; C,g=m['tr'],m['tg']; H,W=C.shape; P=np.array([[40,40,40]]+[[int(h[i:i+2],16) for i in (1,3,5)] for h in m['x']['hex'][1:]],'f4'); im=np.clip(P[C]*(1+(g[...,None]/255.-.502)*1.5),0,255); v,n,t,ao=m['v'],m['n'],m['t'],m['ao']; u=m['x']['uv']; uv=np.c_[(v[:,0]-u[0])*u[1]*W,(u[4]+(u[2]-v[:,1])*u[3])*H]; out=[]; c=(v.min(0)+v.max(0))/2; R0=np.abs(v-c).max()*1.05
    for yaw in yaws:
        cc,s=np.cos(yaw),np.sin(yaw); R=np.array([[cc,0,s],[0,1,0],[-s,0,cc]]); q=(v-c)@R.T/R0; mm=n@R.T; k=S*.5; img=np.zeros((S,S,3)); Z=np.full((S,S),-1e9); X,Y=S/2+q[:,0]*k,S/2-q[:,1]*k; tri(X,Y,q[:,2],mm,ao,t,np.full((len(t),3),255.),np.array([-.4,.45,.8]),img,Z); UU=np.zeros((S,S,3)); Zc=np.full((S,S),-1e9); uvr.uvtri(X,Y,q[:,2],uv,t,UU,Zc); col=im[np.clip(UU[...,1].astype(int),0,H-1),np.clip(UU[...,0].astype(int),0,W-1)]; out.append(np.clip(np.where(Zc[...,None]>-1e8,col*img/190.,30),0,255).astype('u1'))
    cv2.imwrite(f'/tmp/{name}.png',np.hstack(out)[...,::-1])
