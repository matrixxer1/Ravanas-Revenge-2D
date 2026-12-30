import asyncio,sys
from run import session,HERE
async def f(pg,shot,errs):
    await pg.evaluate("TEST.hold=1")
    await pg.evaluate("""()=>{MENU.length=0;cine=null;load=null;S=NEW();S.F={introSeen:1,ox:1};for(const k in ROOMN)S.met['r'+k]=1;for(const k in LAMPP)S.lamps[k]=1;S.weps=Object.keys(WEP);S.wep='spear';S.arms=Object.keys(ARM);S.arm='crest';S.sups=Object.keys(SUP);S.charms=Object.keys(CHM);S.worn=['seed'];S.shells=240;for(let i=0;i<14;i++){WEP['zz'+i]={...WEP.glaive,n:'Test '+i};S.weps.push('zz'+i);}enterRoom('B1',...LAMPP.B1);mode='play';lampMenu('B1');}""")
    async def pic(n):
        await pg.evaluate("(()=>{for(let k=0;k<30;k++){TIME+=1/60;tick++;render();}flip();})()"); await pg.screenshot(path=f'{HERE}/out/ls_{n}.png')
    k=lambda s:pg.evaluate("(s)=>{for(const a of s.split(' ')){inp.p={[a]:1};menuTick();inp.p={};render();}const m=MENU[0];return [m.i,m.sc,m.vr,m.nc,m.items.length]}",s)
    print(await k('ok')); await pic('0'); print(await k('down down down down down')); await pic('1')
    print(await pg.evaluate("(()=>{const o=[];const m=MENU[0];inp.mx=m.gx+20;for(const d of [-1,-1,-1,-1,-1,1,1,1,1,1,1,1]){inp.p={whl:d};menuTick();inp.p={};render();o.push(m.sc+':'+m.i);}return o.join(' ')})()"))
    print(await k('back'));
    await pg.evaluate("(()=>{const m=MENU[0];m.show(6);})()"); print(await k('ok down')); await pic('2')
sz=(844,390) if len(sys.argv)>1 else (1440,810)
asyncio.run(session(f,*sz))
