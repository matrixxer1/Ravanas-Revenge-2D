import cv2,numpy as np
def classes(im,bg):  # 0 back, 1 skin, 2 gold, 3 red, 4 blue, 5 dark(hair, cord)
    f=cv2.GaussianBlur(im,(0,0),1.6); h=cv2.cvtColor(f,cv2.COLOR_BGR2HSV).astype(int); d=np.abs(f.astype(int)-np.array(bg)).sum(-1); H,S,V=h[...,0]*2,h[...,1]/255,h[...,2]/255; c=np.zeros(im.shape[:2],'u1'); fig=(d>34)|(S>.28); c[fig]=1
    c[fig&(H>30)&(H<62)&(S>.42)&(V>.22)]=2; c[fig&((H<9)|(H>345))&(S>.62)&(V>.15)]=3; c[fig&(H>200)&(H<262)&(S>.33)]=4
    for k,z in ((2,17),(3,21)): m=cv2.morphologyEx((c==k).astype('u1'),cv2.MORPH_CLOSE,np.ones((z,z))); m=cv2.morphologyEx(m,cv2.MORPH_OPEN,np.ones((7,7))); c[(c==k)&(m==0)]=1; c[m>0]=k
    return c
def sdf(m): m=m.astype('u1'); return np.clip(cv2.distanceTransform(1-m,cv2.DIST_L2,5)-cv2.distanceTransform(m,cv2.DIST_L2,5),-60,60)
def go(render,paint,out,labels=None,aff0=None):
    a=cv2.imread(render); p=cv2.imread(paint); H,W=a.shape[:2]; ca=labels; bgp=np.median(p[:60,:60].reshape(-1,3),0); cp=classes(p,bgp)
    A=[sdf(ca>0)]+[sdf(ca==k) for k in (2,3,4)]; P=[sdf(cp>0)]+[sdf(cp==k) for k in (2,3,4)]
    # affine by gradient descent on the outlines
    Y,X=np.mgrid[:H:6,:W:6]; X=X.astype('f4'); Y=Y.astype('f4'); q=np.array(aff0 if aff0 is not None else [1,0,-42,0,1,10],'f8'); As=[z[::6,::6].ravel() for z in A]; w=np.exp(-(np.stack(As).__abs__().min(0)/22)**2)
    from scipy.optimize import least_squares
    def f(q): x=(q[0]*X+q[1]*Y+q[2]).astype('f4'); y=(q[3]*X+q[4]*Y+q[5]).astype('f4'); return np.concatenate([(cv2.remap(z.astype('f4'),x,y,cv2.INTER_LINEAR,borderValue=60).ravel()-a_)*w for z,a_ in zip(P,As)])*.1
    r=least_squares(f,q,x_scale=[.01,.01,5,.01,.01,5],loss='soft_l1',max_nfev=60); q=r.x; print('affine',q.round(4),'left',round(float(np.abs(r.fun).mean()),4))
    YY,XX=np.mgrid[:H,:W].astype('f4'); mx,my=(q[0]*XX+q[1]*YY+q[2]).astype('f4'),(q[3]*XX+q[4]*YY+q[5]).astype('f4')
    # the rest: small smooth moves along the outlines
    for s in (30,20,13):
        for _ in range(14):
            num=np.zeros((H,W,2),'f4'); den=np.zeros((H,W),'f4')
            for z,a_ in zip(P,A):
                b=cv2.remap(z.astype('f4'),mx,my,cv2.INTER_LINEAR,borderValue=60); gx=cv2.Sobel(b,cv2.CV_32F,1,0,ksize=3)/8; gy=cv2.Sobel(b,cv2.CV_32F,0,1,ksize=3)/8; n=gx*gx+gy*gy+.05; e=(a_-b).astype('f4'); w=np.exp(-(np.abs(a_)/9)**2)*(np.abs(e)<26); num[...,0]+=w*e*gx/n; num[...,1]+=w*e*gy/n; den+=w
            f2=np.stack([cv2.GaussianBlur(num[...,k],(0,0),s) for k in (0,1)],-1)/(cv2.GaussianBlur(den,(0,0),s)+.02)[...,None]; mx+=f2[...,0]*.6; my+=f2[...,1]*.6
    o=cv2.remap(p,mx,my,cv2.INTER_CUBIC,borderMode=cv2.BORDER_REPLICATE); cv2.imwrite(out,o); co=classes(o,bgp); print('agree',round(float((co==ca)[ca>0].mean()),3)); return o,ca,mx,my
if __name__=='__main__':
    import pickle; from render import *; o={}; o['skin'],o['head'],o['cloth'],o['cut'],_=pickle.load(open('fig.pkl','rb')); V,N,T,M,P=gather(o); Z,I,B=ids(512+V[:,0]*175,768-(V[:,1]-4.65)*175,V[:,2],T.astype('i8'),1024,1536); m=np.where(I>=0,M[np.maximum(I,0)],-1); L=np.zeros(I.shape,'u1'); L[I>=0]=1
    for a,b in ((2,2),(1,3),(4,4)): L[m==a]=b
    o,ca,mx,my=go('front.png','paint1c.png','paint1w.png',L); e=cv2.morphologyEx(ca,cv2.MORPH_GRADIENT,np.ones((3,3)))>0; q=o.copy(); q[e]=(0,255,0); cv2.imwrite('/tmp/al.jpg',q[340:1536])
