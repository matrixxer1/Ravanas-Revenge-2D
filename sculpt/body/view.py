import sys; sys.path.insert(0,'/home/claude/menu'); import numpy as np,cv2; from raster import tri
def nrm(v,t):
    f=np.cross(v[t[:,1]]-v[t[:,0]],v[t[:,2]]-v[t[:,0]]); n=np.zeros_like(v)
    for k in range(3): np.add.at(n,t[:,k],f)
    return n/np.maximum(np.linalg.norm(n,axis=1),1e-9)[:,None]
def shot(v,t,yaw=0,pit=0,c=(0,0,0),k=40,S=(500,800),col=(200,140,100),ao=None,n=None):
    v=v.astype('f8'); n=nrm(v,t) if n is None else n.astype('f8'); W,H=S; a,s=np.cos(yaw),np.sin(yaw); R=np.array([[a,0,s],[0,1,0],[-s,0,a]]); a,s=np.cos(pit),np.sin(pit); R=np.array([[1,0,0],[0,a,-s],[0,s,a]])@R; q=(v-np.array(c))@R.T; m=n@R.T; I=np.full((H,W,3),30.); Z=np.full((H,W),-1e9); tri(W/2+q[:,0]*k,H/2-q[:,1]*k,q[:,2],m,np.ones(len(v)) if ao is None else ao.astype('f8'),t.astype('i8'),np.tile(np.array(col,'f8'),(len(t),1)) if np.ndim(col)==1 else col,np.array([-.45,.55,.7]),I,Z); return np.clip(I,0,255).astype('u1')
