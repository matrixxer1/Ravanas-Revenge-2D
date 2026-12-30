import asyncio
from run import session
async def f(pg,shot,errs):
    await pg.evaluate("TEST.hold=1")
    for r in ['A1','A2','A3','A4']:
        print(r,await pg.evaluate("""r=>{MENU.length=0;cine=null;load=null;S=NEW();S.F={introSeen:1};S.seen.tut=1;for(const k in ROOMN)S.met['r'+k]=1;killed={};enterRoom(r,...LAMPP[r]);mode='play';const o=[];const P=actors.filter(a=>a.life&&a.m!=='beast'),M=foes.map(f=>[f.type+' '+f.id,f.hx,f.hy]);for(const c of camps)c.w.forEach((w,i)=>w.forEach(q=>{M.push([c.id+(i+1)+' '+q[0],q[1],q[2]]);const s=spotNear(q[1],q[2],R.hAt(q[1],q[2]));if(!s)o.push('NO SPOT '+c.id+(i+1)+' '+q);else if(hyp(s[0]-q[1],s[1]-q[2])>1.3)o.push('moved '+c.id+(i+1)+' '+q);}));
          for(const [n,x,y] of M)for(const a of P){const pts=a.route?a.route.map(q=>[q[0],q[1]]):[[a.x,a.y]];const d=Math.min(...pts.map(p=>hyp(p[0]-x,p[1]-y)));if(d<7)o.push(n+' near '+a.m+' '+d.toFixed(1));}
          return 'mobs '+foes.length+' waves '+camps.reduce((s,c)=>s+c.w.length,0)+' in waves '+camps.reduce((s,c)=>s+c.w.reduce((t,w)=>t+w.length,0),0)+' | '+o.join(' ; ')}""",r))
asyncio.run(session(f))
