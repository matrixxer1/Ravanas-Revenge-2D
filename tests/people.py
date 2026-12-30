import asyncio,os
from run import session
async def f(pg,shot,errs):
    await pg.evaluate("""TEST.hold=1;window.RUN=()=>{let n=0;while((mode!=='play'||load)&&n++<9000){if(mode==='cine'&&n%5===0)endCine();step();}return n};
      window.SET=()=>{S.seen.tut=1;pl.inv=1e9;foes=[];};
      window.WANT=(r)=>{const s=JSON.stringify(S);const k=killed;const A=actors;return A};
      window.CNT=()=>actors.filter(a=>a.life&&a.vis).length;1""")
    out=await pg.evaluate("""()=>{const o=[];const say_=(l)=>{BOT.st(10);o.push(l+' '+room+' '+CNT());};
      MENU.length=0;parts=[];start(NEW());RUN();SET();say_('new game, first arrival');
      for(const [r,x,y] of [['A2',10,51.6],['A3',24,60],['A4',8,41]]){travel(r,x,y,0);RUN();SET();say_('first arrival');}
      travel('A1',...LAMPP.A1);RUN();SET();say_('coming back');
      rest('A1');MENU.length=0;say_('after resting');
      pl.hp=1;pl.inv=0;pl.act=null;hitPl(999,{kind:'floor',x:pl.x+1,y:pl.y});BOT.st(300);RUN();SET();say_('after dying');
      S.lamps.A4=1;travel('A4',...LAMPP.A4);RUN();SET();say_('lamp travel');
      const p=[room,pl.x,pl.y,pl.yaw];playCine('tale',()=>{enterRoom(...p);mode='play';});RUN();SET();say_('after a replayed scene');
      save();const s=readSave();MENU.length=0;titleMenu();for(let i=0;i<20;i++)step();render();MENU.length=0;parts=[];start(s);RUN();SET();say_('quit and continue');
      for(const t of [1,2,3]){MENU.length=0;parts=[];start(NEW());RUN();SET();say_('new game again '+t);}
      return o}""")
    for l in out: print('  ',l)
for g in ('v6.html','Ravanas_Revenge_2D.html'):
    print(g); os.environ['GAME']=g; asyncio.run(session(f))
