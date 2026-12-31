import asyncio,json,sys
from run import session
# what does the player do in the ticks after a finishing move? every armour, a few enemies, standing still and holding the stick
async def f(pg,shot,errs):
    await pg.evaluate("TEST.hold=1"); arms=await pg.evaluate("Object.keys(ARM)"); weps=await pg.evaluate("Object.keys(WEP)"); print(arms,weps)
    for t in (sys.argv[1].split(',') if len(sys.argv)>1 else ('husk','crawler','crab','guard','hound')):
        out={}
        for a in arms:
            for w in (weps if len(sys.argv)>2 else ['oar' if 'oar' in weps else weps[0]]+[x for x in ('urumi','needle','scythe','cleaver','fan') if x in weps]):
                r=json.loads(await pg.evaluate("""([t,arm,wep])=>{MENU.length=0;cine=null;load=null;S=NEW();S.F={introSeen:1};S.seen.tut=1;S.seen.t3=1;S.arms=Object.keys(ARM);S.weps=Object.keys(WEP);S.arm=arm;S.wep=wep;for(const k in ROOMN)S.met['r'+k]=1;for(const k in SETS)S.seen['set_'+k]=1;killed={};enterRoom('A1',...LAMPP.A1);mode='play';trigs=[];camps=[];pop=null;pops=[];gots=[];got=null;
                  const x=7,y=-10;foes=[];const f=mkFoe(t,x,y,{yaw:.8});foes.push(f);f.x=x;f.y=y;f.gz=f.z=R.hAt(x,y);f.st='broken';f.t=1;f.wait=300;f.brk=300;f.hp=f.max=900;const a=1.1,d=f.r+1.0;pl.x=x+Math.cos(a)*d;pl.y=y+Math.sin(a)*d;pl.gz=pl.z=R.hAt(pl.x,pl.y);pl.yaw=a+Math.PI;for(let i=0;i<20;i++){f.brk=300;step();}inp.q.atk=1;step();if(!rip)return JSON.stringify({no:1});
                  let L=[];let n=0;while(rip&&n++<400){step();L.push([pl.x,pl.y,pl.yaw,pl.act&&pl.act.n]);}const e=L.length,at=L[e-2];for(let i=0;i<50;i++){step();L.push([pl.x,pl.y,pl.yaw,pl.act&&pl.act.n]);}
                  let mx=0,mi=0,dy=0;for(let i=e-6;i<L.length;i++){const q=hyp(L[i][0]-L[i-1][0],L[i][1]-L[i-1][1]);if(q>mx){mx=q;mi=i-e;}dy=max(dy,abs(angDiff(L[i][2],L[i-1][2])));}const z=L[L.length-1];return JSON.stringify({dead:f.dead?1:0,jump:+mx.toFixed(2),at:mi,turn:+dy.toFixed(2),total:+hyp(z[0]-at[0],z[1]-at[1]).toFixed(2)});}""",[t,a,w]))
                out.setdefault(json.dumps(r),[]).append(a+'/'+w)
        for k,v in out.items(): print(t,k,len(v),v[:6])
asyncio.run(session(f))
