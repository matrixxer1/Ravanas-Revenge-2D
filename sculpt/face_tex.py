# the portrait, sorted into materials (skin, warm skin, hair, lips, gold) and light or dark
import numpy as np,cv2
from scipy import ndimage as ndi
def tex():
    im=cv2.imread('/tmp/book/gen/sahan_in.png',cv2.IMREAD_UNCHANGED); H,W=im.shape[:2]; A=im[...,3]>110; rgb=im[...,2::-1].astype('f4')/255; L=(rgb@[.30,.55,.15]); hsv=cv2.cvtColor(im[...,:3],cv2.COLOR_BGR2HSV).astype('f4'); lab=cv2.cvtColor(rgb,cv2.COLOR_RGB2LAB); sat=hsv[...,1]/255; hue=hsv[...,0]*2; Y,X=np.mgrid[:H,:W]; chroma=np.hypot(lab[...,1],lab[...,2])
    o=lambda p:np.array([[180+x/4,230+y/4] for x,y in p]); poly=lambda p:cv2.fillPoly(np.zeros((H*4,W*4),'u1'),[np.round(o(p)*4).astype('i4')],1)[::4,::4]>0
    c=np.ones((H,W),'u1')
    hair=((lab[...,0]<25)&(chroma<24))|((chroma<15)&(lab[...,0]<62)&((Y<330)|(X<185)|(X>470)|(Y>440))&(Y<600)); hair=ndi.median_filter(hair.astype('u1'),3)>0
    warm=ndi.gaussian_filter(np.where(A&~hair,lab[...,1]-lab[...,2]*.62,0),5)/np.maximum(ndi.gaussian_filter((A&~hair).astype('f4'),5),.05); c[warm>np.percentile(warm[A&~hair],68)]=2
    c[hair]=3
    lips=poly([(505,915),(560,868),(640,832),(700,805),(740,825),(790,805),(860,835),(940,885),(985,920),(930,945),(860,968),(740,975),(630,965),(560,940)]); c[lips&~((lab[...,0]<20)&(chroma<14))]=4
    gold=(Y>425)&(Y<500)&((X<212)|(X>462))&(hue>28)&(hue<62)&(sat>.55)&(lab[...,0]>28); gold=ndi.binary_closing(gold,iterations=2); c[gold]=5
    # light: what the painter put in, without the broad light and shade (the scene brings its own)
    t=np.zeros((H,W),'f4')
    for ids,s,a in (((1,2),16,.45),((3,),30,.9),((4,),20,.6),((5,),20,.9)):
        q=np.isin(c,ids)&A; m=L[q].mean(); b=ndi.gaussian_filter(np.where(q,L,0),s)/np.maximum(ndi.gaussian_filter(q.astype('f4'),s),.03); r=(L/np.maximum(b,.02))*(1-a)+(L/m)*a; r=np.where(r>1,1+(r-1)*(.75 if 1 in ids else .55),r); t[q]=(r[q]-1)
    e1=poly([(345,384),(390,336),(440,321),(497,334),(545,363),(588,391),(540,394),(480,398),(420,399),(370,394)]); e2=poly([(903,385),(950,344),(1000,326),(1057,334),(1096,360),(1114,386),(1060,398),(1010,400),(950,394)])
    g=np.clip(128+t/1.5*255,1,255).astype('u1'); c[~A]=0; g[~A]=128
    eyes=np.zeros((H,W),'u1'); eyes[e1|e2]=1
    ey=[[(180+440/4)/W,(230+358/4)/H,30/W,9.6/H],[(180+1010/4)/W,(230+362/4)/H,28/W,9.6/H]]
    return c,g,eyes,ey,A
if __name__=='__main__':
    c,g,e,ey,A=tex(); P=np.array([[90,90,90],[190,120,80],[200,105,75],[50,42,60],[170,80,70],[240,200,80]],'f4'); im=P[c]*(1+(g[...,None]/255.-.502)*1.5); im[e>0]=(230,230,220); cv2.imwrite('/tmp/ftex.png',cv2.resize(np.clip(im,0,255).astype('u1')[...,::-1],None,fx=1.8,fy=1.8,interpolation=cv2.INTER_NEAREST)); print([(c==k).sum() for k in range(6)],ey)
