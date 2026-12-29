import asyncio,sys,json
from run import session,HERE
from fights import J
K={'kite':('B5',16.4,12,3.14,{}),'mother':('C5',24,13,3.14,{'kite':1,'trial':1}),'king':('C5',20,13,3.14,{'kite':1,'trial':1,'mother':1,'kingSeen':1})}
async def f(pg,shot,errs):
    await pg.evaluate("TEST.hold=1"); await pg.evaluate(open(HERE/'bot2.js',encoding='utf-8').read())
    J2=J.replace("const only=foes.filter(f=>f.type===type)[0]; if(!only)return 'none';","if(type==='king')return BOT.bossRun(type); const only=foes.filter(f=>f.type===type)[0]; if(!only)return 'none';")
    for t in sys.argv[1].split(','):
        for d in (0,1,2):
            for sd in (7,23):
                a,x,y,w,F=K[t]; await pg.evaluate('HL.length=0'); print(d,sd,await pg.evaluate(J2,[a,x,y,w,t,d,sd,F,'hook']),flush=True); print('   ',await pg.evaluate('HL.join("; ")'),flush=True)
                if errs: print(errs); return
if __name__=='__main__': asyncio.run(session(f))
