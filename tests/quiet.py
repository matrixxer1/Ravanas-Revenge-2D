import asyncio,os
from run import session
J="""async()=>{auInit();try{await AU.ctx.resume()}catch(e){}const out={state:AU.ctx.state};let V=[],F=[];const p0=playVoice;playVoice=(k,o)=>{V.push([tick,k]);return p0(k,o);};const s0=sfx;sfx=(n,x,y)=>{F.push(n);return s0(n,x,y);};
 const go=(r,at,F_={})=>{MENU.length=0;cine=null;load=null;gsub=null;S=NEW();S.F={introSeen:1,ox:1,kite:1,...F_};S.seen.tut=1;for(const q of 'abcdefghijklmnopqrstuvwxyz')for(let i=0;i<40;i++)S.seen[q+i]=1;S.seen.fell=1;for(const k in ROOMN)S.met['r'+k]=1;killed={};enterRoom(r,...at);mode='play';pop=null;for(let i=0;i<20;i++)step();V=[];F=[];};
 const run=(n,f)=>{for(let i=0;i<n;i++){pl.hp=maxHP();f&&f(i);step();}};
 // two minutes beside the worshippers, nothing awake
 go('C2',[13,37.4,0]);foes=[];camps=[];run(7200,()=>{pl.x=13;pl.y=37.4;});out.calm2min=V.length;
 // a minute of fighting right beside them
 go('C2',[13,37.4,0]);run(3600,()=>{pl.x=13;pl.y=37.4;pl.act=null;pl.inv=9;for(const f of foes)if(alive(f)&&f.st==='idle')go_(f);});out.fight1min=V.length;out.awake=foes.filter(f=>alive(f)&&f.st!=='idle').length;
 // falling twelve times in a minute
 go('C2',[-15,-5.6,0]);run(12*300,i=>{if(i%300===5){pl.act=null;fallPl();}});out.falls12={voices:V.length,which:V.map(v=>v[1]).join(' ')};
 // standing by the swinging bells for half a minute
 const sw=()=>{const b=swings.find(b=>!b.A)||swings[0];return b;};go('C1',LAMPP.C1);if(!swings.length)go('C3',LAMPP.C3);const b=sw();if(b){pl.x=b.x+3;pl.y=b.y+3;F=[];const X=pl.x,Y=pl.y;run(1800,()=>{pl.x=X;pl.y=Y;pl.act=null;pl.inv=9;});out.bells30s=F.filter(n=>n==='dodge').length+' whooshes, '+swings.length+' bells';}
 go('B2',LAMPP.B2);foes=[];camps=[];const m=masks[0];if(m){run(7200,()=>{pl.x=m.x+4;pl.y=m.y+4;});out.overseer2min=V.length;}
 return out;}"""
async def f(pg,shot,errs):
    await pg.evaluate("TEST.hold=1;window.go_=0"); await pg.evaluate("()=>{window.go_=null}")
    print(os.environ.get('GAME','new'),await pg.evaluate(J.replace('go_(f)',"go0(f)").replace("async()=>{","async()=>{const go0=f=>{f.st='move';f.t=0;f.wait=60;};",1)),errs[:2])
asyncio.run(session(f,960,540))
