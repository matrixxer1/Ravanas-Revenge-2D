# all models of the menu scenes, packed small: corners renumbered in the order they are used, steps between neighbours, then gzip
import numpy as np,gzip,json,base64
L=['head0','head1','head2','sahan','cloud0','cloud1','ox','oxjaw','kite','lion','mother','tender','smith','smitharm','hand','maw','mawlo','folk']
H={}; B=bytearray()
def zz(a): a=a.astype(np.int64); return ((a<<1)^(a>>63))
def planes(a): a=a.astype(np.uint32); assert a.max()<65536,a.max(); return (a&255).astype('u1').tobytes()+(a>>8).astype('u1').tobytes()
for n in L:
    m=np.load(n+'.npz'); v=m['v']; t=m['t'].reshape(-1).astype(np.int64); order=np.full(len(v),-1); seq=[]
    for i in t:
        if order[i]<0: order[i]=len(seq); seq.append(i)
    seq=np.array(seq); t=order[t]; v=v[seq]; nn=np.round(m['n'][seq]*127).astype('i1'); a=np.round(m['ao'][seq]*255).astype('u1'); lo,hi=v.min(0),v.max(0); q=np.round((v-lo)/(hi-lo).max()*8191).astype(np.int64)
    hw=np.maximum.accumulate(np.concatenate([[-1],t[:-1]]))+1; code=hw-t; assert code.min()>=0
    d=np.diff(q,axis=0,prepend=0); start=len(B); B+=planes(code); [B.extend(planes(zz(d[:,k]))) for k in range(3)]; [B.extend(((nn[:,k].astype(int)-np.concatenate([[0],nn[:-1,k]]).astype(int))&255).astype('u1').tobytes()) for k in range(3)]; B+=((a.astype(int)-np.concatenate([[0],a[:-1]]).astype(int))&255).astype('u1').tobytes(); B+=m['m'].astype('u1').tobytes()
    H[n]=dict(o=start,nv=len(v),nt=len(t)//3,lo=[round(float(x),4) for x in lo],s=float((hi-lo).max()/8191))
z=gzip.compress(bytes(B),9); json.dump(dict(h=H,z=base64.b64encode(z).decode()),open('mesh_pack.json','w'),separators=(',',':')); print(len(B),len(z),len(z)*4//3)
