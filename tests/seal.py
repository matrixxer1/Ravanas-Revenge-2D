import asyncio
from run import session,HERE
async def f(pg,shot,errs):
    await pg.evaluate("TEST.hold=1")
    for i,(r,x,y) in enumerate([('C1',34,-21.4),('A2',-17,47.6),('B1',42.2,44.4)]):
        print(await pg.evaluate("""([r,x,y])=>{MENU.length=0;cine=null;load=null;S=NEW();S.F={introSeen:1,ox:1};S.seen.tut=1;for(const k in ROOMN)S.met['r'+k]=1;killed={};enterRoom(r,x,y,0);mode='play';foes=[];for(let i=0;i<30;i++){step();foes=[];}pop=null;const n=near1();if(n)n.fn();for(let i=0;i<60;i++){step();foes=[];render();}flip();return (n?(typeof n.label==='function'?n.label():n.label):'none')+' '+JSON.stringify(seals)}""",[r,x,y])); await pg.screenshot(path=f'{HERE}/out/se_{i}.png')
    print(errs[:2])
asyncio.run(session(f))
