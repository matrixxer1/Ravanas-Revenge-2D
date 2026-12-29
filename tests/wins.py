import asyncio,sys,json
from run import session,HERE
from fights import J
from boss2 import K
K={**K,'ox':('A5',-2,12,0,{'ox':0})}
async def f(pg,shot,errs):
    await pg.evaluate("TEST.hold=1"); await pg.evaluate(open(HERE/'bot2.js',encoding='utf-8').read())
    J2=J.replace("const only=foes.filter(f=>f.type===type)[0]; if(!only)return 'none';","if(type==='king')return BOT.bossRun(type); const only=foes.filter(f=>f.type===type)[0]; if(!only)return 'none';")
    for t in sys.argv[1].split(','):
        for d in (1,2):
            o=[]
            for sd in range(3,23):
                a,x,y,w,F=K[t]; await pg.evaluate('HL.length=0'); r=await pg.evaluate(J2,[a,x,y,w,t,d,sd,F,'hook']); o.append(r)
            print(t,d,str(o[0])[:160]); 
            s=[json.dumps(q) for q in o]; print('   won',sum(('"hp":0' not in q.replace(' ','') and 'defeat' not in q) for q in s),'/',len(s),flush=True); 
            if len(sys.argv)>2: print('\n'.join(q[:200] for q in s))
if __name__=='__main__': asyncio.run(session(f))
