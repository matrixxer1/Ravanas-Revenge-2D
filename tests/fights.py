import asyncio,sys,json
from run import session,HERE
# one creature or guardian at a time: does each fight end, how long, how much damage
J="""([r,x,y,yaw,type,diff,seed,F,wep])=>{ let s=seed; Math.random=()=>{s=(s*16807)%2147483647;return s/2147483647}; MENU.length=0; cine=null; S=NEW(); S.diff=diff; S.met={}; for(const k in ROOMN)S.met['r'+k]=1; S.seen={b1:1,b2:1,sig:1,c2:1}; S.F={introSeen:1,ox:1,...F}; S.weps=['knife','hook','leaf','cleaver']; if(wep){S.wep=wep;S.heart=2;S.breath=2;S.edge=2;} killed={}; load=null; enterRoom(r,x,y,yaw); mode='play'; pl.hp=maxHP(); S.drinks=maxDr(); S.dmgTaken=0;
 const only=foes.filter(f=>f.type===type)[0]; if(!only)return 'none'; foes=[only]; only.hide=0; if(only.st==='sleep'&&!only.def.boss){only.wakeIf=null;go(only,'move');} for(const t of trigs) if(!only.def.boss)t.off=1; let t0=S.time,k=0;
 if(only.def.boss){ return BOT.bossRun(type); }
 while(k++<7200&&mode==='play'&&alive(only)){ if(only.st==='idle'||dTo(only)>8)BOT.near_(only); else BOT.duel(only); step(); } inp.ax=[0,0]; return JSON.stringify({type,sec:((S.time-t0)/60).toFixed(1),dmg:S.dmgTaken,hp:pl.hp,left:Math.round(only.hp),st:only.st,at:[only.x.toFixed(1),only.y.toFixed(1)],me:[pl.x.toFixed(1),pl.y.toFixed(1)],mode}); }"""
L=[('B1',9,22,-1.57,'archer'),('B1',9,8,-1.57,'fleck'),('B1',5,3.7,3.1,'stilt'),('B2',15,19.5,3.14,'macaque'),('B2',5,24,3.1,'captain'),('B4',12,12,3.14,'guard'),('C1',6,24,-1.57,'hound'),('C1',6,8,-1.57,'hbell'),('C2',12,6,-1.57,'bat'),('C3',8.5,10.6,3.14,'walker'),('C4',18,8,-2,'eel'),('C4',11,6,3.14,'smith')]
async def f(pg,shot,errs):
    await pg.evaluate("TEST.hold=1"); await pg.evaluate(open(HERE/'bot2.js',encoding='utf-8').read())
    for d in (0,1,2):
        for q in L:
            if len(sys.argv)>1 and q[4] not in sys.argv[1].split(','): continue
            print(d,await pg.evaluate(J,[*q,d,7,{},None]),flush=True)
        if errs: print(errs); break
if __name__=='__main__': asyncio.run(session(f))
