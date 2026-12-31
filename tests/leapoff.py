import asyncio
from run import session
from PIL import Image
async def f(pg,shot,errs):
    await pg.evaluate("TEST.hold=1")
    for r,t,x,y,F in (('A5','ox',12,12,{}),('B5','kite',10,12,{'ox':1}),('C5','mother',13,13,{'ox':1,'kite':1,'trial':1})):
        o=await pg.evaluate("""([r,t,x,y,F])=>{MENU.length=0;cine=null;load=null;S=NEW();S.F={introSeen:1,...F};S.diff=1;S.seen.tut=1;for(const k in ROOMN)S.met['r'+k]=1;killed={};enterRoom(r,...LAMPP[r]||[x-3,y,0]);mode='play';foes=foes.filter(q=>q.type===t);trigs=[];camps=[];const f=foes[0];f.x=x;f.y=y;f.gz=f.z=R.hAt(x,y);f.yaw=.6;f.st='broken';f.wait=300;f.brk=300;f.hp=30;boss=f;pl.x=x+1.0;pl.y=y+(f.len?2.4:1.4);pl.gz=pl.z=R.hAt(pl.x,pl.y);f.wakeIf=null;BOT.st(5);f.brk=300;inp.q.atk=1;step();let n=0;const L=[];while(rip&&n++<600)step();let px=pl.x,py=pl.y,pz=pl.z,mx=0;for(let i=0;i<60&&mode==='play';i++){step();mx=Math.max(mx,hyp(pl.x-px,pl.y-py,pl.z-pz));px=pl.x;py=pl.y;pz=pl.z;if(i%5===0)L.push([hyp(pl.x-f.x,pl.y-f.y).toFixed(1),(pl.z-pl.gz).toFixed(1)].join('/'));}return t+' biggest step '+mx.toFixed(2)+' '+L.join(' ')}""",[r,t,x,y,F]); print(o)
asyncio.run(session(f))
