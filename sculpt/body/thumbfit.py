import sahan_pose as S; from pose import *
m=S.body(); G=lambda j,b:(m.M[b]@np.r_[m.j[j],1])[:3]
def seg(p,a,b): ab=b-a; h=np.clip((p-a)@ab/(ab@ab),0,1); return np.linalg.norm(p-a-h*ab)
H=m.head('wrist.R'); k=m.head('finger2-1.R'); p=m.head('finger5-1.R'); n0=U(np.cross(k-H,p-H)); fl=[(f'finger{i}-{j}.R') for i in (2,3) for j in (1,2,3)]; J=SK['bones']
bones=[(G(J[b]['head'],b),G(J[b]['tail'],b)) for b in fl]; n=U(m.M['wrist.R'][:3,:3]@n0); f=U(m.M['wrist.R'][:3,:3]@U(m.head('finger3-1.R')-H)); tgt=(bones[1][1]*.55+bones[4][0]*.45)*1.0+n*.17   # over the middle of index and middle finger
rng=np.random.default_rng(1); best=(1e9,)
base=dict(m.R)
def cost(q):
    S.thumb(m,'R',(q[0],q[1]),q[2],q[3]); m.solve(); h=[G(J[f'finger1-{i}.R']['head'],f'finger1-{i}.R') for i in (1,2,3)]+[G(J['finger1-3.R']['tail'],'finger1-3.R')]; c=np.linalg.norm(h[3]-tgt)*3
    for a,b,r in ((h[1],h[2],.235),(h[2],h[3],.215)):
        for x in np.linspace(0,1,6):
            z=a+(b-a)*x
            for u,v in bones: c+=max(0,r-seg(z,u,v))*8
    return c+.004*abs(q[1])+.003*abs(q[0])+.002*max(0,q[2]-45)
for it in range(1100):
    q=np.r_[rng.uniform(-80,80),rng.uniform(-60,60),rng.uniform(0,60),rng.uniform(0,70)] if it<500 else np.clip(best[1]+rng.normal(0,10 if it<800 else 3,4),[-90,-70,0,0],[90,70,65,75]); c=cost(q)
    if c<best[0]: best=(c,q)
print(best); q=best[1]; s=open('sahan_pose.py').read(); import re; s=re.sub(r"TH=.*",f"TH=(({q[0]:.1f},{q[1]:.1f}),{q[2]:.1f},{q[3]:.1f})",s); open('sahan_pose.py','w').write(s)
