# every lamp: which creatures would notice a player who rests there, at once or within ten seconds
import asyncio
from run import session
async def f(pg,shot,errs):
    await pg.evaluate("TEST.hold=1")
    print(await pg.evaluate("""()=>{const o=[];for(const k in LAMPP){MENU.length=0;cine=null;load=null;S=NEW();S.F={introSeen:1,ox:1};S.seen.tut=1;for(const q in ROOMN)S.met['r'+q]=1;killed={};enterRoom(lampAt_(k),...LAMPP[k],0);mode='play';const hot=new Set();for(let i=0;i<600;i++){pl.hp=100;step();for(const f of foes)if(alive(f)&&!['idle','home','sleep'].includes(f.st)&&dTo(f)<11)hot.add(f.id+' '+f.type+' '+f.x.toFixed(0)+','+f.y.toFixed(0));if(hot.size>3)break;}o.push(k+' '+LAMPP[k]+' near '+foes.filter(alive).map(f=>[dTo(f),f.id+f.type]).sort((a,b)=>a[0]-b[0]).slice(0,2).map(a=>a[1]+' '+a[0].toFixed(1)).join(', ')+' | hunts: '+[...hot].slice(0,3).join('; '));}return o.join('\\n')}"""))
asyncio.run(session(f))
