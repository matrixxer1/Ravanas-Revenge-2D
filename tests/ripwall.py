import asyncio
from run import session
# finishing moves everywhere enemies really stand, from eight sides: he must always end where he can walk back to where he began
async def f(pg,shot,errs):
    await pg.evaluate("TEST.hold=1")
    for r in ('A1','A2','A3','A4','B1','B2','B3','B4','C1','C2','C3','C4'):
        print(r,await pg.evaluate("""(r)=>{MENU.length=0;cine=null;load=null;S=NEW();S.F={introSeen:1,...(r>'A5'?{ox:1}:{}),...(r>'B5'?{kite:1}:{})};for(const k in ROOMN)S.met['r'+k]=1;S.seen.tut=1;killed={};enterRoom(r,...LAMPP[r]);mode='play';const P=foes.filter(f=>!f.def.boss&&!f.def.elite&&!f.ghosty&&!['eel','spout'].includes(f.type)).map(f=>[f.type,f.x,f.y]);trigs=[];camps=[];let n=0,bad=[],mx=0;
          for(const [t,x,y] of P)for(let k=0;k<8;k++){const a=k/8*TAU,X=x+Math.cos(a)*1.25,Y=y+Math.sin(a)*1.25,h=R.hAt(X,Y);if(!R.free(X,Y,h)||!ripWalk(X,Y,x,y))continue;const f=mkFoe(t,x,y,{});foes=[f];f.gz=f.z=R.hAt(x,y);f.st='broken';f.wait=300;f.brk=300;if(k&1)f.hp=f.max=900;pl.act=null;pl.hp=maxHP();pl.x=X;pl.y=Y;pl.gz=pl.z=h;pl.yaw=a+Math.PI;begins('x');pl.act=null;startRip(f);let m=0,px=pl.x,py=pl.y;while(rip&&m++<300){const w=rip.t>rip.d-18;step();if(w)mx=Math.max(mx,hyp(pl.x-px,pl.y-py));px=pl.x;py=pl.y;}n++;if(!ripWalk(pl.x,pl.y,X,Y)||!R.free(pl.x,pl.y,pl.gz))bad.push([t,x.toFixed(1),y.toFixed(1),k,pl.x.toFixed(1),pl.y.toFixed(1)].join(' '));}
          return n+' moves, biggest step at the end '+mx.toFixed(2)+', cut off '+bad.length+' '+bad.slice(0,4).join(' | ')}""",r))
asyncio.run(session(f))
