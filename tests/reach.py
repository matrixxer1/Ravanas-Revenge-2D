import asyncio,sys,json
from run import session,HERE
# every thing to touch, every way out and every creature must be reachable from where the player comes in
ENT={'A1':[[7.9,13.6],[6.8,-30.2]],'A2':[[10,51.6],[6.6,-11.6]],'A3':[[24,60],[16.4,-16.6]],'A4':[[8,41],[10.2,-20.4],[4.6,4.2]],'A5':[[-2.4,12]],'B1':[[9,67],[6,1.9],[17.4,12]],'B2':[[22,62.2],[17.4,-18.4]],'B3':[[8.4,59.6],[3.9,4]],'B4':[[31,47.8],[17.8,20.2],[4.2,12]],'C4':[[21,10]]}
OPEN={k:1 for k in "towerOpen reedGate plank plank3 shutter crackA2 crackB2 crackC4 sunB1 shortB1 cutB2 work wall hoist yard leafDoor".split()}
async def f(pg,shot,errs):
    await pg.evaluate("TEST.hold=1;TEST.floats=1"); await pg.evaluate(open(HERE/'bot.js').read())
    for r,es in ENT.items():
        if len(sys.argv)>1 and r not in sys.argv[1].split(','): continue
        for nm,F in (('start',{}),('open',OPEN)):
            for e in es:
                print(r,nm,e,await pg.evaluate("""([r,e,F])=>{MENU.length=0;cine=null;load=null;S=NEW();S.F={introSeen:1,...F};for(const k in ROOMN)S.met['r'+k]=1;killed={};enterRoom(r,e[0],e[1],0);mode='play';for(let i=0;i<4;i++){floatTick();}const o=[];const fr=R.free(pl.x,pl.y,pl.gz);
                  const at=(x,y,n)=>BOT.path(x,y,n);if(!fr)o.push('ENTRY BLOCKED');
                  for(const p of portals){const q=at(p.x,p.y,.8);if(!q.ok)o.push('portal '+p.to+' '+q.best.toFixed(1));}
                  for(const a of acts){if(a.on&&!a.on())continue;const q=at(a.x,a.y,a.r-.15);if(!q.ok)o.push((typeof a.label==='function'?a.label():a.label)+' '+a.x.toFixed(1)+','+a.y.toFixed(1)+' off '+(q.best-a.r).toFixed(1));}
                  for(const f of foes){if(f.hide)continue;const q=at(f.x,f.y,f.r+1.2);if(!q.ok)o.push('foe '+f.type+' '+f.x+','+f.y+' '+q.best.toFixed(1));if(!f.def.fly&&!R.walk(f.x,f.y,f.gz,.1,f.big))o.push('foe off ground '+f.type+' '+f.x+','+f.y);}
                  for(const a of actors)if(a.route)for(let i=0;i<a.route.length;i++){const p=a.route[i],q=a.route[(i+1)%a.route.length],n=Math.ceil(hyp(q[0]-p[0],q[1]-p[1])/.4);for(let k=0;k<=n;k++){const x=lerp(p[0],q[0],k/n),y=lerp(p[1],q[1],k/n),h=R.hAt(x,y);if(h<R.lev[R.B[Math.max(0,R.ci(x,y))]]-.15||R.S[R.ci(x,y)]){o.push('route '+a.m+' '+x.toFixed(1)+','+y.toFixed(1)+' h'+h.toFixed(1));break;}}}
                  return o.join(' | ')||'ok'}""",[r,e,F]),flush=True)
    print(errs[:3])
if __name__=='__main__': asyncio.run(session(f))
