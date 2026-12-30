import asyncio,json
from run import session,HERE
# the special item at the right moment throws each guardian open; at the wrong moment it does not
JS="""([type,sup,sts,room,x,y,ph])=>{MENU.length=0;cine=null;load=null;S=NEW();S.F={introSeen:1,trial:1,kingSeen:1};S.sups=['wake','still','image','silence'];S.sup=sup;for(const k in ROOMN)S.met['r'+k]=1;for(const k of 'abcdefghijklmnopqrstuvwxyz')for(let i=0;i<40;i++)S.seen[k+i]=1;if(type==='king')S.F.mother=1;killed={};enterRoom(room,x,y,0);mode='play';
 if(type==='king')startKing();else BOT.go(...({ox:[6,12],kite:[14,12],mother:[21,13]})[type],400,.5); BOT.settle(); const out=[];let f=foes.find(f=>f.type===type);if(!f)return 'no foe '+foes.map(f=>f.type);boss=boss||f;f.hp=f.max*ph;pl.hp=9999;
 let k=0,used=0,h=0,b=0,st0='';let maxb=0;while(k++<9000&&!used){pl.hp=9999;pl.inv=5;step();f=foes.find(q=>q.type===type&&!q.def.copy);if(sts==='copies'?copies().length>0&&f.st==='hover'||copies().length>0&&f.st==='idle':sts.split('/').includes(f.st)&&f.t>6){st0=f.st;h=f.hp;S.charge=100;pl.act=null;BOT.tap('super');used=1;}}
 if(!used)return type+' never reached '+sts+' (in '+f.st+')'; for(let i=0;i<30;i++)step(); b=f.brk;const d1=h-f.hp;const nb=foes.filter(q=>q.def.copy&&alive(q)).length;let n=0;while(f.brk>0&&n++<400){step();}const a=f.st;for(let i=0;i<200;i++){pl.inv=5;step();}
 return [type,'ph'+ph,sup,'at',st0,'| broken for',b,'| damage',d1,'| copies left',nb,'| after',a,'->',f.st,'| waves',waves.length,'lev',R.lev.map(v=>v.toFixed(2))].join(' ');}"""
async def f(pg,shot,errs):
    await pg.evaluate("TEST.hold=1"); await pg.evaluate(open(HERE/'bot2.js',encoding='utf-8').read())
    for a in [['ox','still','draw/surge','A5',-2.4,12,.5],['ox','still','idle','A5',-2.4,12,.5],['kite','image','copies','B5',16.4,12,.5],['kite','image','hover','B5',16.4,12,1],['mother','silence','slamw/taps/pair','C5',24.6,13,.9],['mother','silence','taps/pair','C5',24.6,13,.4],['mother','silence','idle','C5',24.6,13,.9],['king','still','drink/wave','C5',18.4,13,1],['king','image','copies','C5',18.4,13,.6],['king','silence','choir','C5',18.4,13,.3]]:
        print(await pg.evaluate(JS,a),flush=True)
        if errs: print(errs[-1][:300]); errs.clear()
asyncio.run(session(f))
