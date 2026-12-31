# painted body, lamp arm and near hand -> the same kind of fine model as the face, with the same skin treatment
from near import *; from scipy import ndimage as ndi; sys.path.insert(0,'/home/claude/menu'); from hdpack import pack
# ---- what the face does with its paint, measured on the portrait
im=cv2.imread('/tmp/book/gen/sahan_in.png',cv2.IMREAD_UNCHANGED); A=im[...,3]>110; import face_tex; fc,fg,_,_,_=face_tex.tex(); lum=lambda x:(x[...,2::-1].astype('f4')/255)@[.30,.55,.15]; FL=lum(im); sk=np.isin(fc,(1,2))&A; FM=float(FL[sk].mean()); lab=lambda x:cv2.cvtColor(x[...,2::-1].astype('f4')/255,cv2.COLOR_RGB2LAB)
def warm(x,m,s): l=lab(x); return ndi.gaussian_filter(np.where(m,l[...,1]-l[...,2]*.62,0),s)/np.maximum(ndi.gaussian_filter(m.astype('f4'),s),.05)
WT_=float(np.percentile(warm(im,sk,5)[sk],62)); print('face: light',round(FM,3),'warm limit',round(WT_,2),'share',round(float((fc[sk]==2).mean()),2), 'mean g',round(float(fg[sk].mean()),1))
def light(x,cls,sc):  # cls: 1 skin, 2 gold, 3 red, 4 blue, 5 cord. sc: pixels here for one pixel of the portrait
    L=lum(x); t=np.zeros(L.shape,'f4'); c=np.zeros(L.shape,'u1')
    for k,s,a,m0 in ((1,16*sc,.45,None),(2,20*sc,.9,None),(3,20*sc,.75,None),(4,24*sc,.7,None),(5,14*sc,.8,None)):
        q=cls==k
        if not q.any(): continue
        m=float(L[q].mean()); b=ndi.gaussian_filter(np.where(q,L,0),s)/np.maximum(ndi.gaussian_filter(q.astype('f4'),s),.03); r=(L/np.maximum(b,.02))*(1-a)+(L/m)*a; r=np.where(r>1,1+(r-1)*(.75 if k==1 else .55),r); t[q]=r[q]-1; c[q]=1
        if k==1: w=warm(x,q,5*sc); lim=np.percentile(w[q],100*(1-float((fc[sk]==2).mean()))); c[q&(w>lim)]=2; print('skin light',round(m,3),'against',round(FM,3))
    return c,np.clip(128+t/1.5*255,1,255).astype('u1')
def fill(c,g,ok):  # nothing beside the figure is left empty: the nearest paint runs on
    ix=ndi.distance_transform_edt(~ok,return_distances=False,return_indices=True); return c[tuple(ix)],g[tuple(ix)]
def small(c,g,f):  # to texture size, no finer than the picture on screen can show: light averaged, kind by what covers most of it
    h,w=c.shape; H,W=h//f*f,w//f*f; k=[cv2.resize((c[:H,:W]==i).astype('f4'),(W//f,H//f),interpolation=cv2.INTER_AREA) for i in range(6)]; q=cv2.resize(g[:H,:W].astype('f4'),(W//f,H//f),interpolation=cv2.INTER_AREA); q=q+(q-cv2.GaussianBlur(q,(0,0),1.6))*.45; return np.argmax(k,0).astype('u1'),np.clip(q,1,255).astype('u1')
if __name__=='__main__':
    MM=pickle.load(open('/home/claude/menu/hd_cache/sahan.pkl','rb')); o={}; o['skin'],o['head'],o['cloth'],o['cut'],AOV=pickle.load(open('fig.pkl','rb')); V,N,T,M,P=gather(o); K,c0,W_,H_=175,(0,4.65),1024,1536; bmat={0:1,1:3,2:2,3:5,4:4,5:4,6:1}
    X,Y=W_/2+(V[:,0]-c0[0])*K,H_/2-(V[:,1]-c0[1])*K; paint=cv2.imread('paint1w.png')
    # the arm that holds the lamp is a layer of its own
    m=body(); E_,Wr=m.at('lowerarm01.R____head','lowerarm01.R'),m.at('wrist.R____head','wrist.R'); f=U(Wr-E_); along=(V-E_)@f; rad=np.linalg.norm(V-E_-np.outer(along,f),axis=1); arm=(along>-.05)&(rad<1.15)&(V[:,2]>.55+0*V[:,0]); arm&=~((np.arange(len(V))>=P[1])&(np.arange(len(V))<P[2])); body_like=(V[:,2]<1.55)&(V[:,0]>-1.9)&(along<9)&(rad>.62); arm&=~body_like
    ta=arm[T].all(1); head=(T>=P[1]).all(1)&(T<P[2]).all(1); face=np.cross(V[T[:,1]]-V[T[:,0]],V[T[:,2]]-V[T[:,0]]); face/=np.maximum(np.linalg.norm(face,axis=1),1e-12)[:,None]; seen=face[:,2]>-.45
    hid=(M==0)&~ta&(V[T][:,:,1].max(1)<1.55)&(V[T][:,:,1].min(1)>-3.4)&(np.abs(V[T][:,:,0]).max(1)<1.62)   # skin under the cloth
    out={}
    def tex(tri,sel_img):
        Z,I,B=ids(X,Y,V[:,2],T[tri].astype('i8'),W_,H_); c=np.zeros(I.shape,'u1'); mm=M[tri]; 
        for k,v in bmat.items(): c[(I>=0)&(mm[np.maximum(I,0)]==k)]=v
        return c
    full=tex(np.ones(len(T),bool),0); ZA,IA,_=ids(X,Y,V[:,2],T.astype('i8'),W_,H_); isarm=(IA>=0)&ta[np.maximum(IA,0)]; ishead=(IA>=0)&head[np.maximum(IA,0)]
    c,g=light(paint,np.where(ishead,0,full),301/365)
    uvx=lambda f:dict(uv=[round(float(a),6) for a in ((0-W_/2/K-M0[0])/S+B0[0],K*S/W_,(c0[1]+H_/2/K-M0[1])/S+B0[1],K*S/H_,0)])
    def model(tri,tr,tg,x):
        u,i=np.unique(T[tri],return_inverse=True); mt=np.zeros(len(u),int); mt[i.reshape(-1,3).ravel()]=np.repeat(M[tri],3); return dict(v=to_b(V[u]),n=N[u],t=i.reshape(-1,3),ao=AOV[u],w=np.zeros(len(u)),w2=mt/255.,tr=tr,tg=tg,x=dict(x,pm=1))
    for name,tri,vis in (('sbody',~ta&~head&seen&~hid&(V[T][:,:,1].max(1)>M0[1]+S*(-6.2-B0[1])),(full>0)&~isarm&~ishead),('sarm',ta&seen,isarm)):
        # behind the arm the skin is painted on from its surroundings
        vis_=ndi.binary_erosion(vis,iterations=2)
        if name=='sbody': near_=ndi.binary_dilation(isarm,iterations=5); gg=cv2.inpaint(g,(near_&(tex(tri,0)>0)).astype('u1')*255,9,cv2.INPAINT_TELEA); cc,g2=fill(c,gg,vis_&~near_|((near_)&(tex(tri,0)>0)&(c>0)))
        else: cc,g2=fill(c,g,vis_)
        a,b=small(cc,g2,4); out[name]=model(tri,a,b,uvx(4)); print(name,len(out[name]['v']),len(out[name]['t']),a.shape)
    # head: cut at the join, neck bends above it
    bv,bt,d=o['head']; n1=normals(o)[1]; u,i=np.unique(bt,return_inverse=True); w=ss(o['cut']+.02,o['cut']+.62,bv[:,1]+np.clip(-(bv[:,2]-.1),0,.6)*.10); out['sahan']=dict(v=to_b(bv[u]),n=n1[u],t=i.reshape(-1,3),ao=np.minimum(MM['ao'],1)[u],w=w[u],w2=MM['w2'][u]*(w[u]>.5),tr=MM['tr'],tg=MM['tg'],x=MM['x'])
    # near hand
    q,AO=pickle.load(open('near.pkl','rb')); q['L']=[(a,b,3 if i==1 else k) for i,(a,b,k) in enumerate(q['L'])]; V,N,T,M=parts(q); W2,H2=1536,1024; X2,Y2,Z2=persp(V,W2,H2,(.74,-.275),1500); keep=(-V[T][:,:,2]>.08).all(1); Z_,I,B=ids(X2,Y2,Z2,T[keep].astype('i8'),W2,H2); mm=np.where(I>=0,M[keep][np.maximum(I,0)],-1); cl=np.zeros(I.shape,'u1')
    for k,v in bmat.items(): cl[mm==k]=v
    p2=cv2.imread('paint2w.png'); c,g=light(p2,cl,2.0); cc,gg=fill(c,g,ndi.binary_erosion(cl>0,iterations=2)); a,b=small(cc,gg,4)
    vd=-V/np.linalg.norm(V,axis=1)[:,None]; fn=np.cross(V[T[:,1]]-V[T[:,0]],V[T[:,2]]-V[T[:,0]]); s=(fn*vd[T].mean(1)).sum(1)>-.35*np.linalg.norm(fn,axis=1); u,i=np.unique(T[s],return_inverse=True); mt=np.zeros(len(u),int); mt[i.ravel()]=np.repeat(M[s],3); out['shand']=dict(v=V[u],n=N[u],t=i.reshape(-1,3),ao=AO[u],w=np.zeros(len(u)),w2=mt/255.,tr=a,tg=b,x=dict(per=[.74,-.275,1500/W2,1500/H2],pm=1,hold=[round(float(z),4) for z in q['hold']])); print('shand',len(u),s.sum(),a.shape)
    low=(m.at('finger5-2.R____head','finger5-2.R')+m.at('finger5-1.R____head','finger5-1.R')+m.at('finger5-3.R____head','finger5-3.R'))/3; out['sarm']['x']['hold']=[round(float(z),4) for z in to_b(low)]
    pickle.dump(out,open('out.pkl','wb')); A_={n:pickle.load(open(f'/home/claude/menu/hd_cache/{n}.pkl','rb')) for n in ('king','ox','kite')}; pack({**{k:out[k] for k in ('sahan','sbody','sarm','shand')},**A_},'/home/claude/mh/models.js')
    cv2.imwrite('/tmp/tg.png',np.hstack([cv2.resize(out[k]['tg'],(512,768)) for k in ('sbody','sarm')]+[cv2.resize(out['shand']['tg'],(1152,768))]))
