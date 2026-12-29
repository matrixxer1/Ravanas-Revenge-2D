import asyncio,sys
from run import session,HERE
from traps import L,ALL
# a careless player: random runs, dodges, swings and knockbacks in every place; never off the ground, never cut off, only portals travel
JS="""([r,x,y,F,n,seed])=>{MENU.length=0;cine=null;load=null;S=NEW();S.F={...F};for(const k in ROOMN)S.met['r'+k]=1;for(const k of 'abcdefghijklmnopqrstuvwxyz')for(let i=0;i<40;i++)S.seen[k+i]=1;killed={};enterRoom(r,x,y,0);mode='play';let s=seed;const rn=()=>(s=(s*16807)%2147483647)/2147483647;
 const T0=travel;let trav=[],res=0;const rs=rescue;let bad=[],inPor=0,mx=0;const out={};let dir=[1,0],bossOn=0;
 travel=(...a)=>{const q=portals.find(q=>hyp(pl.x-q.x,pl.y-q.y)<q.r+.05);trav.push([a[0],q?1:0,+pl.x.toFixed(1),+pl.y.toFixed(1)]);for(const q of portals){q.arm=0;q.t=0;}};
 rescue=(q)=>{res++;bad.push(['rescue',+pl.x.toFixed(2),+pl.y.toFixed(2),pl.act?pl.act.n:'']);rs(q);};
 for(let i=0;i<n;i++){ if(i%Math.floor(14+rn()*50)===0){const a=rn()*TAU;dir=[Math.cos(a),Math.sin(a)];} inp.ax=dir;const u=rn();if(u<.03)inp.q.dodge=1;else if(u<.05)inp.q.atk=1;else if(u<.056)inp.q.heavy=1;else if(u<.0565)begins('hurt',{yaw:rn()*TAU,d:20,v:.12}); if(rn()<.004){const a=rn()*TAU;for(let k=0;k<10;k++)R.move(pl,Math.cos(a)*.25,Math.sin(a)*.25);} 
  if(mode!=='play'){if(mode==='cine'){endCine();}while(MENU.length)closeMenu();if(mode!=='play'&&mode!=='load')mode='play';load=null;}
  pl.hp=maxHP();pl.st=100;step();if(boss&&!boss.dead)bossOn++;if(room!==r){bad.push(['room',room]);break;} const h=R.hAt(pl.x,pl.y);if(h<-2.5||(R.zn&&!R.zn(pl.x,pl.y)))bad.push(['off',+pl.x.toFixed(2),+pl.y.toFixed(2),pl.act?pl.act.n:'']);if(R.lock&&!R.lock(pl.x,pl.y))bad.push(['lock',+pl.x.toFixed(2),+pl.y.toFixed(2),pl.act?pl.act.n:'']);
 }
 travel=T0;rescue=rs;inp.ax=[0,0];boss=null;R.lock=null;foes=[];const t=TRAP(r,[[pl.x,pl.y]]);const reach=portals.filter(p=>[...t.N.values()].some(n=>hyp(n.x-p.x,n.y-p.y)<p.r-.1)).length;
 return {end:[+pl.x.toFixed(2),+pl.y.toFixed(2)],cells:t.N.size,por:reach+'/'+portals.length,trav:trav.length,offPortal:trav.filter(a=>!a[1]),bossOn,rescued:res,bad:bad.slice(0,6),nbad:bad.length}}"""
async def f(pg,shot,errs):
    await pg.evaluate("TEST.hold=1"); await pg.evaluate(open(HERE/'traps.js',encoding='utf-8').read())
    rooms=sys.argv[1].split(',') if len(sys.argv)>1 and sys.argv[1]!='-' else list(L); n=int(sys.argv[2]) if len(sys.argv)>2 else 6000
    for r in rooms:
        x,y=L[r]
        for nm,F in (('start',{'introSeen':1,'trial':1}),('all',ALL)):
            for sd in (7,99,1234):
                o=await pg.evaluate(JS,[r,x,y,F,n,sd]); 
                print(r,nm,sd,o,flush=True)
                if errs: print('ERR',errs[-1][:300]); errs.clear()
if __name__=='__main__': asyncio.run(session(f))
