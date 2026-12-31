import asyncio; from run import *
async def f(pg,shot,errs):
    await pg.evaluate("TEST.hold=1;1")
    print(await pg.evaluate("""()=>{const out=[],P={};for(const r in ROOMN){MENU.length=0;cine=null;load=null;S=NEW();S.F={introSeen:1,ox:1,kite:1,loom:1};S.seen.tut=1;for(const k in ROOMN)S.met['r'+k]=1;killed={};enterRoom(r,...(LAMPP[r]||[0,0]));P[r]=portals.map(p=>({...p}))}
      for(const r in P)for(const p of P[r]){const keys=Object.keys(p);const to=p.to||p.r||p.room;const q=p.x2!==undefined?[p.x2,p.y2]:p.tx!==undefined?[p.tx,p.ty]:p.at||null;if(!to||!q){out.push(r+' keys '+keys.join());continue}
        enterRoom(to,q[0],q[1]);const z=R.hAt(q[0],q[1]);let ok=R.free(q[0],q[1],z);let d=99;for(const o of portals)d=min(d,hyp(o.x-q[0],o.y-q[1]));out.push([r,to,q.join(),z.toFixed(1),ok?'free':'BLOCKED',d.toFixed(2)+(d<1.7?' TOO CLOSE':'')].join(' '))}return out.join('\\n')}"""))
asyncio.run(session(f,960,540))
