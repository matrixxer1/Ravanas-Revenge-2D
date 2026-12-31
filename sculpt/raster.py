import numpy as np
from numba import njit
@njit
def tri(X,Y,Zv,N,A,T,C,l,img,Z):
    H,W=Z.shape
    for k in range(len(T)):
        a,b,c=T[k]; x0=max(0,int(min(X[a],X[b],X[c]))); x1=min(W-1,int(max(X[a],X[b],X[c]))+1); y0=max(0,int(min(Y[a],Y[b],Y[c]))); y1=min(H-1,int(max(Y[a],Y[b],Y[c]))+1); d=(X[b]-X[a])*(Y[c]-Y[a])-(X[c]-X[a])*(Y[b]-Y[a])
        if d>=0: continue
        for y in range(y0,y1+1):
            for x in range(x0,x1+1):
                u=((x-X[a])*(Y[c]-Y[a])-(X[c]-X[a])*(y-Y[a]))/d; v=((X[b]-X[a])*(y-Y[a])-(x-X[a])*(Y[b]-Y[a]))/d; w=1-u-v
                if u<0 or v<0 or w<0: continue
                z=w*Zv[a]+u*Zv[b]+v*Zv[c]
                if z<=Z[y,x]: continue
                Z[y,x]=z; n=w*N[a]+u*N[b]+v*N[c]; ao=w*A[a]+u*A[b]+v*A[c]; s=max(0.,n[0]*l[0]+n[1]*l[1]+n[2]*l[2])*.8+.18+.12*n[1]; s=max(.03,s)*(.35+.65*ao)
                for q in range(3): img[y,x,q]=C[k,q]*s*1.15
