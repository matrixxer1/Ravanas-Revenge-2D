# every sealed chest: once its guards are gone, E opens it from any side you can stand on, and the thing inside is yours
import asyncio
from run import session,HERE
async def f(pg,shot,errs):
    await pg.evaluate("TEST.hold=1"); await pg.evaluate(open(HERE/'bot2.js').read())
    print(await pg.evaluate("""()=>{const o=[];let n=0;for(const r of ['A1','A2','A3','A4','B1','B2','B3','B4','C1','C2','C3','C4']){const set=()=>{MENU.length=0;cine=null;load=null;S=NEW();S.F={introSeen:1,...(r[0]!=='A'?{ox:1}:{}),...(r[0]==='C'?{kite:1}:{})};S.seen.tut=1;for(const k in ROOMN)S.met['r'+k]=1;for(const k of 'abcdefghijklmnopqrstuvwxyz')for(let i=0;i<40;i++)S.seen[k+i]=1;killed={};enterRoom(r,...LAMPP[r]);mode='play';foes=[];for(const c of camps){c.n=99;(killed[r]=killed[r]||{});for(const id of c.of)killed[r][id]=1;}for(let i=0;i<12;i++)step();};set();const L=chests_.map(q=>[q.flag,q.x,q.y]);
      for(const [fl,x,y] of L){n++;let ok=0,no=[];for(let k=0;k<12;k++){const a=k/12*TAU,X=x+Math.cos(a)*1.15,Y=y+Math.sin(a)*1.15,h=R.hAt(X,Y);if(h<-1||!R.free(X,Y,h)||(R.zn&&!R.zn(X,Y)))continue;pl.x=X;pl.y=Y;pl.gz=pl.z=h;pl.yaw=pl.face=a+Math.PI;pl.act=null;const q=near1();const lb=q&&(typeof q.label==='function'?q.label():q.label);if(!q||!/chest|open/i.test(lb))no.push(k+':'+lb);else ok++;}
        const a=[...Array(12).keys()].map(k=>k/12*TAU).find(a=>{const X=x+Math.cos(a)*1.1,Y=y+Math.sin(a)*1.1,h=R.hAt(X,Y);if(h<-1||!R.free(X,Y,h))return 0;pl.x=X;pl.y=Y;pl.gz=pl.z=h;pl.yaw=pl.face=a+Math.PI;const q=near1();return q&&/chest|open/i.test(typeof q.label==='function'?q.label():q.label);});if(a!==undefined){BOT.use();BOT.st(90);}o.push(r+' '+fl+' sides '+ok+' '+(no.length?'other '+no.join(' '):'')+(S.F[fl]?' opened':' NOT OPENED'));if(card)BOT.tap('use');BOT.st(5);MENU.length=0;}}
      return n+'\\n'+o.join('\\n');}"""))
asyncio.run(session(f))
