import asyncio
from run import session,HERE
async def f(pg,shot,errs):
    await pg.evaluate("TEST.hold=1")
    await pg.evaluate("""()=>{MENU.length=0;cine=null;load=null;S=NEW();S.F={introSeen:1,ox:1,kite:1};S.seen.tut=1;for(const k of ['s33','s37','lp1'])S.seen[k]=1;for(const k in ROOMN)S.met['r'+k]=1;for(const k in FT)S.met[k]=1;killed={};S.weps=['needle'];S.wep='needle';S.arms=['mantle'];S.arm='mantle';enterRoom('C1',35.4,6.6,-2.4);mode='play';for(const f of foes.filter(f=>/^n[456]/.test(f.id))){f.dead=1;f.dt=99;roomK()[f.id]=1;}const c=camps.find(c=>c.id==='bell');c.n=c.w.length+1;foes=[];roomK()['~bell']=c.n;}""")
    async def pic(n,t):
        await pg.evaluate("(t)=>{for(let i=0;i<t;i++){pl.hp=maxHP();step();}AL=1;render();flip();}",t); await pg.screenshot(path=f'{HERE}/out/wk_{n}.png')
    await pic(0,62); await pic(1,80); await pic(2,60); await pic(3,95)
    await pg.evaluate("""()=>{F().crackC3=1;enterRoom('C3',-14.4,-8,-1.6);mode='play';foes=foes.filter(f=>f.type==='weaver');tell('weaver','wv1',{now:1});}"""); await pic(4,50)
    await pg.evaluate("""()=>{enterRoom('C1',33.2,-20.8,-1.6);mode='play';foes=[];pop=null;}"""); await pic(5,20)
    await pg.evaluate("()=>{near1()&&near1().fn();}"); await pic(6,14)
    await pg.evaluate("()=>{pop=null;optMenu();for(let i=0;i<3;i++){render();}flip();}"); await pg.screenshot(path='out/wk_7.png'); print(errs[:3], await pg.evaluate("MENU[0].items.map(i=>i.label).join(' | ')"))
    print(await pg.evaluate("()=>{const m=MENU[0];const d=m.items.find(i=>i.label==='Dialogue');d.right();const a=m.items.map(i=>i.label).join(' | ');d.right();return a}"))
asyncio.run(session(f))
