# a man from the free MakeHuman base mesh (CC0): shape, skeleton, pose
import numpy as np,json
D='/home/claude/mh/'
def load():
    V=[];F=[];g=''
    for l in open(D+'base.obj'):
        if l.startswith('v '): V.append(l.split()[1:4])
        elif l.startswith('g '): g=l.split()[1]
        elif l.startswith('f ') and g=='body': F.append([int(x.split('/')[0])-1 for x in l.split()[1:]])
    return np.array(V,'f8'),F
def tgt(n):
    I=[];X=[]
    for l in open(D+'targets/'+n+'.target'):
        if l[0]=='#' or not l.strip(): continue
        a=l.split(); I.append(int(a[0])); X.append([float(q) for q in a[1:4]])
    return np.array(I),np.array(X)
V0,F=load()
def shape(mix):
    v=V0.copy()
    for n,k in mix.items(): i,x=tgt(n); v[i]+=x*k
    return v
SK=json.load(open(D+'default.mhskel')); WT=json.load(open(D+'weights.mhw'))['weights']; BN=list(SK['bones']); BI={b:i for i,b in enumerate(BN)}
order=[]; 
def walk(b):
    order.append(b)
    for c in BN:
        if SK['bones'][c]['parent']==b: walk(c)
walk('root')
def joints(v): return {k:v[i].mean(0) for k,i in SK['joints'].items()}
def rot(ax,a):
    ax=np.array(ax,'f8'); ax=ax/np.linalg.norm(ax); K=np.array([[0,-ax[2],ax[1]],[ax[2],0,-ax[0]],[-ax[1],ax[0],0]]); return np.eye(3)+np.sin(a)*K+(1-np.cos(a))*K@K
W=np.zeros((len(V0),len(BN)),'f4')
for b,l in WT.items():
    for i,w in l: W[i,BI[b]]=w
s=W.sum(1); W[s>0]/=s[s>0][:,None]
class Man:
    def __init__(s,mix): s.v=shape(mix); s.j=joints(s.v); s.R={}; s.head=lambda b:s.j[SK['bones'][b]['head']]; s.tail=lambda b:s.j[SK['bones'][b]['tail']]
    # turn bone b (and all that hangs on it) about an axis given in the resting pose, by angle a. Several turns add up, the last one outermost
    def turn(s,b,ax,a): s.R[b]=rot(ax,a)@s.R.get(b,np.eye(3)); return s
    def solve(s):
        M={}
        for b in order:
            p=SK['bones'][b]['parent']; h=s.head(b); L=np.eye(4); L[:3,:3]=s.R.get(b,np.eye(3)); L[:3,3]=h-L[:3,:3]@h; M[b]=(M[p] if p else np.eye(4))@L
        s.M=M; A=np.stack([M[b] for b in BN]); T=np.einsum('ij,jkl->ikl',W,A); T[W.sum(1)<=0]=np.eye(4); s.p=np.einsum('ikl,il->ik',T,np.c_[s.v,np.ones(len(s.v))])[:,:3]; return s.p
    def at(s,j,b): return (s.M[b]@np.r_[s.j[j],1])[:3]
def tris(F): return np.array([[f[0],f[i],f[i+1]] for f in F for i in range(1,len(f)-1)])
