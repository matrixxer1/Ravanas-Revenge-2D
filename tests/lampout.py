# from every lamp you wake at, can you walk away in all directions? (also with the pedlar beside it)
import asyncio; from run import *
async def f(pg,shot,errs):
    ev=pg.evaluate; await ev("TEST.hold=1;1"); await ev(open(HERE/'bot2.js',encoding='utf-8').read())
    print(await ev("""()=>{const o=[];for(const id in LAMPP){MENU.length=0;cine=null;load=null;S=NEW();S.F={introSeen:1,ox:1,kite:1,mother:1,loom:1};S.seen.tut=1;for(const k in ROOMN)S.met['r'+k]=1;for(const k of 'abcdefghijklmnopqrstuvwxyz')for(let i=0;i<40;i++)S.seen[k+i]=1;killed={};
      const r=id.slice(0,2);let ok=0,mx=0;const fr=[];for(let q=0;q<8;q++){enterRoom(r,...LAMPP[id]);mode='play';foes=[];spawnFoes=()=>{};const x=pl.x,y=pl.y,a=q/8*TAU;if(!q)fr.push(R.free(x,y,R.hAt(x,y))?1:0);for(let i=0;i<60;i++){BOT.steer(x+Math.cos(a)*9,y+Math.sin(a)*9);step()}const d=hyp(pl.x-x,pl.y-y);if(d>1.2)ok++;mx=max(mx,d)}const p=actors.find(a=>a.m==='pedlar');o.push(id+' '+LAMPP[id].slice(0,2)+' free '+fr+' ways '+ok+'/8 max '+mx.toFixed(1)+(p?' pedlar '+[p.x.toFixed(1),p.y.toFixed(1)]:''))}return o.join('\\n')}"""))
asyncio.run(session(f,960,540))
