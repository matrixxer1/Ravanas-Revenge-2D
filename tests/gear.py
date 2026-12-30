import asyncio,sys
from run import session,HERE
w=int(sys.argv[1]) if len(sys.argv)>1 else 1440; h=int(sys.argv[2]) if len(sys.argv)>2 else 810
async def f(pg,shot,errs):
    await pg.evaluate("TEST.hold=1"); await pg.evaluate(open(HERE/'bot2.js',encoding='utf-8').read())
    await pg.evaluate("(()=>{MENU.length=0;cine=null;load=null;S=NEW();S.F={introSeen:1,ox:1,kite:1,mother:1};for(const k in ROOMN)S.met['r'+k]=1;S.lamps={A1:1,A4:1,B1:1,C1:1,C4:1};S.weps=['knife','hook','leaf'];S.arms=['boat','reed','mirror','mantle'];S.sups=['wake','still','oar','image','silence'];S.shells=340;S.heart=2;S.edge=1;S.n=3;enterRoom('C4',19.6,13,.5);mode='play';card=null;toast=toast2=null;BOT.st(30);lampMenu('C4');})()")
    async def go(n,i,k=40):
        await pg.evaluate(f"(()=>{{MENU[MENU.length-1].i={i};for(let k=0;k<{k};k++){{TIME+=1/60;tick++;render();}}flip();}})()"); await pg.screenshot(path=f'{HERE}/out/g_{n}.png'); print(n,errs[-1:] )
    for n,i in (('knife',0),('leaf',2),('none',3),('reed',5),('mirror',6),('mantle',7),('still',9),('heart',13)): await go(n,i)
    await pg.evaluate("travelMenu('C4')"); await go('travel',0)
asyncio.run(session(f,w,h))
