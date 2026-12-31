from numba import njit
@njit
def uvtri(X,Y,Zv,UV,T,img,Z):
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
                Z[y,x]=z; img[y,x,0]=w*UV[a,0]+u*UV[b,0]+v*UV[c,0]; img[y,x,1]=w*UV[a,1]+u*UV[b,1]+v*UV[c,1]
