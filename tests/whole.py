import asyncio,json
from run import session,HERE
from full2 import R as R2
from reg1 import R as R1
async def f(pg,shot,errs):
    await pg.evaluate("TEST.hold=1"); await pg.evaluate(open(HERE/'bot2.js').read())
    import sys
    for d in [int(c) for c in (sys.argv[1] if len(sys.argv)>1 else '012')]:
        a=json.loads(await pg.evaluate(f"({R1})({d},7,{{}})")); print(d,'Region 1',a['room'],a['T'][-1],'deaths',a['deaths'],'log',a['log'])
        await pg.evaluate("save();1")
        r=json.loads(await pg.evaluate(f"({R2})({d},7,"+json.dumps({"cont":1,"wep":"cleaver"})+")")); print('  rest',r.get('room'),r.get('goal'),'deaths',r.get('deaths'),'log',r['log'],'notes',r.get('notes'),r['T'][-1])
    print(await pg.evaluate("JSON.stringify([S.F,Object.keys(S.lamps),S.weps,S.arms,S.sups,S.time/3600])"))
if __name__=="__main__": asyncio.run(session(f))
