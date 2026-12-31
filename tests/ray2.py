import asyncio
from run import session
# the whole thing as a player does it: turn the mirrors by hand, open the yard, go in, fight, die there, come back, fight again
J="""()=>{const L=[];MENU.length=0;cine=null;load=null;gsub=null;S=NEW();S.F={introSeen:1,ox:1};S.seen.tut=1;for(const q of 'abcdefghijklmnopqrstuvwxyz')for(let i=0;i<40;i++)S.seen[q+i]=1;for(const k in ROOMN)S.met['r'+k]=1;killed={};S.lamp='B2';enterRoom('B2',...LAMPP.B2);mode='play';pop=null;foes=foes.filter(f=>f.def.elite);camps=[];
 const segs=()=>suns.reduce((n,s)=>n+s.seg.length,0),inY=()=>{let n=0;for(const s of suns)for(const e of s.seg)for(let t=0;t<=1;t+=.02){const x=lerp(e[0],e[3],t),y=lerp(e[1],e[4],t);if(x>-3&&x<6.5&&y>22.6&&y<28.4)n++;}return n;};
 const run=n=>{for(let i=0;i<n;i++){step();}};
 let press=0;for(const g of glasses){for(let k=0;k<8&&!F().crackB2;k++){}}
 const turn=(id,want)=>{const g=glasses.find(g=>g.id===id),a=acts.find(a=>a.label==='Turn the mirror'&&a.x===g.x&&a.y===g.y);let n=0;while(g.dir!==want&&n++<9){pl.act=null;a.fn();run(16);press++;}};turn('b2a',0);turn('b2b',1);
 L.push(['mirrors turned by hand',press,'rays',segs()]);let t=0;while(!F().crackB2&&t++<400)run(1);L.push(['yard opened after',t]);run(30);L.push(['half a second later, ray in the yard',inY()]);run(60);L.push(['one and a half seconds later, rays',segs()]);
 pl.x=2;pl.y=25;pl.gz=pl.z=R.hAt(2,25);const c=foes.find(f=>f.type==='captain');let seen=0,dur=0;for(let i=0;i<1500;i++){pl.hp=maxHP();step();dur++;if(segs())seen++;}L.push(['captain awake',c&&c.st!=='sleep','ticks of the fight with a ray',seen,'of',dur]);
 pl.inv=0;pl.act=null;hitPl(9999,{x:pl.x+1,y:pl.y});for(let i=0;i<400;i++)step();L.push(['died and came back',mode,room]);seen=0;for(let i=0;i<300;i++){pl.hp=maxHP();step();if(segs())seen++;}L.push(['rays after coming back',seen]);
 const J_=JSON.parse(JSON.stringify(S));S=J_;enterRoom('B2',2,25,0);mode='play';seen=0;for(let i=0;i<300;i++){pl.hp=maxHP();step();if(segs())seen++;}L.push(['rays after loading the save',seen]);return L;}"""
async def f(pg,shot,errs):
    await pg.evaluate("TEST.hold=1")
    for l in await pg.evaluate(J): print(l)
    print(errs[:2])
asyncio.run(session(f,1440,810))
