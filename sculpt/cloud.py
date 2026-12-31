from sdf import *
def bank(seed,L,n,sq=.55):
    r=np.random.default_rng(seed); S=[]
    for i in range(n):
        t=r.uniform(-1,1); R=(.18+.30*r.random())*(1-.55*abs(t)); S.append((t*L,abs(r.normal(0,.20))*(1-.5*abs(t)),r.normal(0,.22),R))
    S.sort(key=lambda s:-s[3])
    for (x,y,z,R) in S[:n//3]:
        for j in range(4): a=r.uniform(0,6.28); e=r.uniform(.1,1.2); S.append((x+np.cos(a)*np.cos(e)*R*.9,y+np.sin(e)*R*.9,z+np.sin(a)*np.cos(e)*R*.9,R*r.uniform(.35,.6)))
    def f(p):
        d=None
        for x,y,z,R in S: e=ell(p,(x,y,z),(R,R*.82,R)); d=e if d is None else smin(d,e,.05)
        d=smax(d,-.06-p[...,1]*1.0,.10); d=d+.018*np.sin(p[...,0]*13+p[...,1]*7)*np.sin(p[...,1]*15+p[...,2]*9)
        return [(0,d)]
    return f
if __name__=='__main__':
    for i,(L,n) in enumerate(((1.6,26),(1.1,18))):
        m=build(bank(i+5,L,n),(-L-.7,-.3,-.95),(L+.7,1.0,.95),.03,5000,ao=(.05,.12,.25,.4)); np.savez(f'cloud{i}.npz',**m); print(len(m['t'])); look(m,f'/tmp/c{i}.png',[(220,225,240)],(0.2,-.15),(700,320))
