# a painting raised into a relief: depth from Depth Anything V2 Small (Apache 2.0), colour and light from hd_paint
from hd_paint import *
def relief(f,dep,K,nx,deep,scale=1.,sig=18,a=.45,fine=.010,sm=1.2,clipd=None,up=.7,wfun=None,ao_k=56,seed=1,fixd=None):
    C,g,hx,A,bb,L=paint(f,K,sig,a,seed,scale,up); H,W=C.shape; d=cv2.resize(np.load(dep),(W,H),interpolation=cv2.INTER_AREA); d=ndi.gaussian_filter(d,.8)
    if fixd is not None: d=fixd(d,H,W)
    if clipd: d=np.clip(d,*clipd)
    # outside the outline the depth of the nearest inside point goes on, so edges do not fall away
    idx=ndi.distance_transform_edt(~ndi.binary_erosion(A,iterations=3),return_distances=False,return_indices=True); d=d[idx[0],idx[1]]; q=d[A]; d=(d-np.percentile(q,1))/(np.percentile(q,99)-np.percentile(q,1))
    hp=ndi.gaussian_filter(L,1.0)-ndi.gaussian_filter(L,6); hp=np.where(A,hp,0); h=ndi.gaussian_filter(d,sm)*deep+np.clip(hp,-.25,.25)*fine*4
    asp=H/W; ny=int(round(nx*asp)); xs=np.linspace(0,W-1,nx+1); ys=np.linspace(0,H-1,ny+1); X,Y=np.meshgrid(xs,ys); z=ndi.map_coordinates(ndi.gaussian_filter(h,W/nx*.35),[Y,X],order=1); v=np.c_[(X.ravel()/(W-1)-.5)*2,-(Y.ravel()/(H-1)-.5)*2*asp,z.ravel()]
    # normals from the full picture, finer than the net of corners
    px=2/(W-1); hs=ndi.gaussian_filter(h,1.1); gy,gx=np.gradient(hs,px); lim=lambda s:np.clip(s,-3,3); N=np.dstack([-lim(gx),lim(gy),np.ones_like(h)]); N/=np.linalg.norm(N,axis=2)[...,None]; n=np.stack([ndi.map_coordinates(ndi.gaussian_filter(N[...,k],W/nx*.3),[Y,X],order=1).ravel() for k in range(3)],1); n/=np.linalg.norm(n,axis=1)[:,None]
    Af=ndi.binary_dilation(A,iterations=2); i,j=np.meshgrid(np.arange(nx),np.arange(ny)); i,j=i.ravel(),j.ravel(); S=np.pad(np.cumsum(np.cumsum(Af,0),1),((1,0),(1,0))); r=lambda a,m:np.clip(np.round(a).astype(int),0,m); x0,x1,y0,y1=r(xs[i],W),r(xs[i+1]+1,W),r(ys[j],H),r(ys[j+1]+1,H); keep=(S[y1,x1]-S[y0,x1]-S[y1,x0]+S[y0,x0])>0; i,j=i[keep],j[keep]; p=lambda a,b:b*(nx+1)+a
    t=np.r_[np.c_[p(i,j),p(i,j+1),p(i+1,j+1)],np.c_[p(i,j),p(i+1,j+1),p(i+1,j)]]; u,inv=np.unique(t,return_inverse=True); v,n,t=v[u],n[u],inv.reshape(-1,3).astype('i8'); w,w2=wfun(v[:,0],v[:,1],d,H,W) if wfun else (np.zeros(len(v)),)*2
    ao=occl(v,n,t,ao_k,400,.02); ao=np.clip(.25+ao*.95,0,1); print(f,'corners',len(v),'triangles',len(t),(H,W))
    return dict(v=v,n=n,t=t,ao=ao,w=w,w2=w2,tr=C,tg=g,x=dict(uv=[-1,.5,round(float(asp),5),round(float(.5/asp),5),0],hex=hx,rel=1))
S_=lambda a,b,x:(lambda k:k*k*(3-2*k))(np.clip((x-a)/(b-a),0,1))
