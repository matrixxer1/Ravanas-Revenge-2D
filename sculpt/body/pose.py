from mh import *; from view import *
MIX={'asian-male-young':.55,'african-male-young':.45,'universal-male-young-maxmuscle-averageweight':.85,'universal-male-young-maxmuscle-minweight':.15,'male-young-maxmuscle-averageweight-idealproportions':.5,'stomach-tone-incr':.9,'torso-muscle-pectoral-incr':.45,'torso-muscle-dorsi-incr':.35,'r-upperarm-muscle-incr':.3,'l-upperarm-muscle-incr':.3,'r-upperarm-shoulder-muscle-incr':.35,'l-upperarm-shoulder-muscle-incr':.35,'r-lowerarm-muscle-incr':.3,'l-lowerarm-muscle-incr':.3}
U=lambda a:np.array(a,'f8')/np.linalg.norm(a)
def aim(a,b):  # the turn that takes direction a to direction b
    a,b=U(a),U(b); c=np.cross(a,b); s=np.linalg.norm(c); return np.eye(3) if s<1e-9 else rot(c,np.arctan2(s,a@b))
def chain(m,b):
    R=np.eye(3); L=[]
    while b: L.append(b); b=SK['bones'][b]['parent']
    for q in L[::-1]: R=R@m.R.get(q,np.eye(3))
    return R
def limb(m,s,T,hint,palm):  # arm s ('L','R'): wrist to T, elbow towards hint, palm facing palm
    S=m.head('upperarm01.'+s); E=m.head('lowerarm01.'+s); H=m.head('wrist.'+s); m.solve(); P=(m.M['shoulder01.'+s]@np.r_[S,1])[:3]; a,b=np.linalg.norm(E-S),np.linalg.norm(H-E); d=np.array(T,'f8')-P; D=min(np.linalg.norm(d),(a+b)*.995); u=U(d); x=(a*a-b*b+D*D)/(2*D); h=np.sqrt(max(0,a*a-x*x)); w=np.array(hint,'f8'); w=U(w-u*(w@u)); e=P+u*x+w*h
    Rp=chain(m,'shoulder01.'+s); m.R['upperarm01.'+s]=aim(E-S,Rp.T@(e-P)); Rq=chain(m,'upperarm02.'+s); m.R['lowerarm01.'+s]=aim(H-E,Rq.T@(P+u*D-e))
    # which way the palm looks at rest
    k=m.head('finger2-1.'+s); p=m.head('finger5-1.'+s); n=U(np.cross(k-H,p-H)); n=n if s=='R' else -n; f=chain(m,'lowerarm01.'+s); ax=U(f@(H-E)); n1=f@n; n1=U(n1-ax*(n1@ax)); q=np.array(palm,'f8'); q=U(q-ax*(q@ax)); ang=np.arctan2(np.cross(n1,q)@ax,n1@q); r0=U(H-E); m.R['lowerarm02.'+s]=rot(r0,ang*.55); m.R['wrist.'+s]=rot(r0,ang*.45); return n
def curl(m,s,A,spread=0):  # fingers 2..5: three bends each, in degrees
    H=m.head('wrist.'+s); k=m.head('finger2-1.'+s); p=m.head('finger5-1.'+s); n=U(np.cross(k-H,p-H)); n=n if s=='R' else -n; 
    for i,a in zip((2,3,4,5),A):
        f=U(m.tail(f'finger{i}-1.{s}')-m.head(f'finger{i}-1.{s}')); ax=U(np.cross(f,n))
        for j,g in enumerate(a): m.R[f'finger{i}-{j+1}.{s}']=rot(ax,np.radians(g))
    return n
