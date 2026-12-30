import asyncio
from run import session
async def f(pg,shot,errs):
    await pg.evaluate("TEST.hold=1")
    for r,t,x,y,F in (('A5','ox',12,12,{}),('B5','kite',10,12,{'ox':1}),('C5','mother',13,13,{'ox':1,'kite':1,'trial':1}),('C5','king',13,13,{'ox':1,'kite':1,'mother':1,'kingSeen':1}),('A2','tender',27.5,-1,{'crackA2':1}),('B2','captain',1.4,24,{'ox':1,'crackB2':1}),('C4','smith',8,-11,{'ox':1,'kite':1,'crackC4':1}),('C3','weaver',-15,-11,{'ox':1,'kite':1,'crackC3':1})):
        print(t,await pg.evaluate("""([r,t,x,y,F])=>{MENU.length=0;cine=null;load=null;S=NEW();S.F={introSeen:1,...F};S.diff=1;S.seen.tut=1;for(const k in ROOMN)S.met['r'+k]=1;killed={};enterRoom(r,...LAMPP[r]||[x-3,y,0]);mode='play';foes=foes.filter(q=>q.type===t);trigs=[];camps=[];let f=foes[0];if(!f){f=mkFoe(t,x,y,{});foes=[f];}f.x=x;f.y=y;f.gz=f.z=R.hAt(x,y);f.yaw=.6;f.st='broken';f.wait=300;f.brk=300;f.hp=30;if(f.def.boss)boss=f;pl.x=x+1.0;pl.y=y+(f.len?2.4:1.4);pl.gz=pl.z=R.hAt(pl.x,pl.y);f.wakeIf=null;BOT.st(5);f.brk=300;inp.q.atk=1;step();const o=[pl.act&&pl.act.n];let n=0;while(rip&&n++<600)step();o.push('after '+n+' foe '+f.st+' hp'+Math.round(f.hp)+' gap'+(f.gap||0)+' endT'+endT+' player '+hyp(pl.x-f.x,pl.y-f.y).toFixed(1)+'m away z'+(pl.z-pl.gz).toFixed(2));
          if(t==='king'){BOT.st(200);o.push('later: '+f.st+' hp left '+pl.hp);inp.q.atk=1;}let k=0,c='';while(k++<700&&!c){step();if(mode==='cine')c=cine.id;}o.push('scene '+(c||'-')+' mode '+mode+' room '+room);o.push('weps '+S.weps+' flag '+(S.F.weaver||0));return o.join(' | ')}""",[r,t,x,y,F]))
asyncio.run(session(f))
