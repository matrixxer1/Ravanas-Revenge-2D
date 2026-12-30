import asyncio
from run import session
# no beast may ever come near a creature: its home, its walk and its wandering against every start, wave and leash
async def f(pg,shot,errs):
    await pg.evaluate("TEST.hold=1")
    for r in ['B1','B2','B3','B4']:
        print(r,await pg.evaluate("""r=>{MENU.length=0;cine=null;load=null;S=NEW();S.F={introSeen:1,ox:1};for(const k in ROOMN)S.met['r'+k]=1;killed={};enterRoom(r,...LAMPP[r]);const M=[];for(const f of foes)M.push([f.x,f.y,f.type+' '+f.id]);for(const c of camps)for(const w of c.w)for(const q of w)if(q[1]!==undefined)M.push([q[1],q[2],c.id+' '+q[0]]);const o=[];let n=0,min_=99;for(const a of actors){if(a.m!=='beast')continue;n++;const P=[[a.x,a.y,0]];if(a.route)for(const q of a.route)P.push([q[0],q[1],0]);const rr=a.route?0:(a.r||3);for(const [x,y] of P)for(const m of M){const d=hyp(x-m[0],y-m[1])-rr;if(d<min_)min_=d;if(d<7)o.push('('+x.toFixed(1)+','+y.toFixed(1)+' r'+rr+') to '+m[2]+' '+m[0]+','+m[1]+' = '+d.toFixed(1));}}return 'beasts '+n+' people '+actors.filter(a=>a.life&&a.m!=='beast').length+' creatures '+foes.length+'+'+camps.reduce((a,c)=>a+c.w.reduce((q,z)=>q+z.length,0),0)+' nearest '+min_.toFixed(1)+' '+[...new Set(o)].slice(0,12).join(' | ')}""",r))
asyncio.run(session(f))
