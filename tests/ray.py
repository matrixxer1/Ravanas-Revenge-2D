import asyncio
from run import session
J="""([r,flag,mir,at])=>{MENU.length=0;cine=null;load=null;gsub=null;S=NEW();S.F={introSeen:1,ox:1};for(const k in mir)S.F['mir_'+k]=mir[k];S.seen.tut=1;for(const q of 'abcdefghijklmnopqrstuvwxyz')for(let i=0;i<40;i++)S.seen[q+i]=1;for(const k in ROOMN)S.met['r'+k]=1;killed={};enterRoom(r,...at);mode='play';pop=null;foes=[];camps=[];
 const L=locks.find(l=>l.flag===flag),s=suns.find(s=>s.flag===flag);let t=0;const past=[];while(!F()[flag]&&t++<600){pl.hp=maxHP();step();}const opened=t;
 let mx=0,left=0;for(let i=0;i<90;i++){pl.hp=maxHP();step();if(s.seg.length){left=i;const e=s.seg[s.seg.length-1];mx=max(mx,hyp(e[3]-L.x,e[4]-L.y));}}
 const g=glasses.filter(g=>g.flag===flag).map(g=>g.lit),turn=acts.filter(a=>a.label==='Turn the mirror'&&(!a.on||a.on())&&glasses.some(g=>g.flag===flag&&g.x===a.x&&g.y===a.y)).length;
 enterRoom(r,...at);mode='play';for(let i=0;i<5;i++)step();const s2=suns.find(s=>s.flag===flag);return {opened,lightLeftFor:left,furthestPastLock:+mx.toFixed(2),mirrorsLit:g,mirrorsStillTurn:turn,afterReload:s2.seg.length,otherRays:suns.filter(q=>q.flag!==flag&&q.k>0).length};}"""
async def f(pg,shot,errs):
    await pg.evaluate("TEST.hold=1")
    base=[('B1','sunB1',{'b1':2},[34.9,12,1.5]),('B2','crackB2',{'b2a':0,'b2b':1},[-5.2,16,1]),('B3','pwom',{'b3a':5,'b3b':4},[9,49,1]),('B3','work',{'b3c':2,'b3d':0},[22,18,0])]
    for r,fl,m,at in base: print(r,fl,await pg.evaluate(J,[r,fl,m,at]),errs[-1:])
    await pg.evaluate("""()=>{MENU.length=0;cine=null;load=null;S=NEW();S.F={introSeen:1,ox:1,mir_b2a:0,mir_b2b:1};S.seen.tut=1;for(const q of 'abcdefghijklmnopqrstuvwxyz')for(let i=0;i<40;i++)S.seen[q+i]=1;for(const k in ROOMN)S.met['r'+k]=1;killed={};enterRoom('B2',1.4,25,1);mode='play';pop=null;for(let i=0;i<30;i++){pl.hp=maxHP();step();}AL=1;render();flip();}"""); await pg.screenshot(path='out/v_ray0.png')
    await pg.evaluate("()=>{for(let i=0;i<360;i++){pl.hp=maxHP();step();}pop=null;pops=[];AL=1;render();flip();}"); await pg.screenshot(path='out/v_ray1.png')
asyncio.run(session(f,1440,810))
