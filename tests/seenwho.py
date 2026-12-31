# which piece of scenery stands in front of a point? prints the line of code that placed it
import sys,re,collections; from run import *
Q=[tuple(a.split(',')) for a in sys.argv[1:]]
HT=open(ROOT/'Ravanas_Revenge_2D.html',encoding='utf-8').read().split('\n')
async def f(pg,shot,errs):
    await pg.evaluate("TEST.hold=1;1")
    for q in Q:
        r,x,y,h,w=q[0],float(q[1]),float(q[2]),float(q[3]),float(q[4]); fl=q[5] if len(q)>5 else ''
        o=await pg.evaluate("""([r,x,y,h,w,fl])=>{MENU.length=0;cine=null;load=null;S=NEW();S.F={introSeen:1,...(r>'A5'?{ox:1}:{}),...(r>'B5'?{kite:1}:{}),...(fl?{[fl]:1}:{})};for(const k in ROOMN)S.met['r'+k]=1;S.seen.tut=1;killed={};
          enterRoom(r,...LAMPP[r]);const z0=R.hAt(x,y);const hit=[];const Pr=Object.getPrototypeOf(R),p0=Pr.prop;const pts=[];if(h===0){for(let i=0;i<40;i++)for(const m of [.4,.75,1]){const a=i/40*TAU;pts.push([x+Math.cos(a)*w*m,y+Math.sin(a)*w*m,z0])}}else for(let q=.1;q<=h;q+=.1)for(const s of [-w,-w/2,0,w/2,w])pts.push([x+s,y-s,z0+q]);
          const smp=()=>pts.map(([a,b,c])=>{const X=Math.round((a-b)*16)-G.ox,Y=Math.round((a+b)*8-c*VZ)-G.oy;return X<0||Y<0||X>=G.w||Y>=G.h?-999:G.z[Y*G.w+X]});
          Pr.prop=function(f){const st=new Error().stack.split('\\n').slice(2,5).join('|');const g=()=>{let a=null;try{a=smp()}catch(e){}f();if(a){const b=smp();let n=0;b.forEach((v,i)=>{if(v>a[i]+.5&&v>pts[i][2]*VZ+7)n++});if(n)hit.push([n,st])}};return p0.call(this,g)};
          FG=null;const last=room;room='';enterRoom(r,...LAMPP[r]);Pr.prop=p0;return {n:pts.length,hit:hit.sort((a,b)=>b[0]-a[0]).slice(0,6)}}""",[r,x,y,h,w,fl])
        print('==',*q,'points',o['n'])
        for n,st in o['hit']:
            m=re.findall(r'html:(\d+):(\d+)',st); out=[]
            for l,c in m[:2]:
                t=HT[int(l)-1]; i=int(c)-1; out.append(t[i:i+90])
            print('  ',n,' || '.join(out))
asyncio.run(session(f,960,540))
