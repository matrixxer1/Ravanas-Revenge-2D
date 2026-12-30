# from every stone or plank to every piece of ground near it, and back: walk or leap straight across, no dead strips
import asyncio
from run import session,HERE
async def f(pg,shot,errs):
    await pg.evaluate("TEST.hold=1"); await pg.evaluate(open(HERE/'bot2.js').read())
    print(await pg.evaluate("""()=>{const o=[];for(const r of ['C1','C2','C3','C4']){MENU.length=0;cine=null;load=null;S=NEW();S.F={introSeen:1,ox:1,kite:1};S.seen.tut=1;for(const k in ROOMN)S.met['r'+k]=1;for(const k of 'abcdefghijklmnopqrstuvwxyz')for(let i=0;i<40;i++)S.seen[k+i]=1;S.seen.lp1=1;S.seen.ride=1;killed={};enterRoom(r,...LAMPP[r]);mode='play';foes=[];trigs=[];for(const b of swings)if(!b.A)b.amp=0,b.x=b.y=-90;
      const ok=(x,y)=>{const h=R.hAt(x,y);return h>-2&&R.free(x,y,h)&&(!R.zn||R.zn(x,y));};
      const go=(x0,y0,z0,x,y,s)=>{let k=0;pl.act=null;while(s&&k++<1200&&!(s.kind!=='beat'||(beatOn(s)>90&&s.k>.9)))step();if(s&&s.kind==='drop'){k=0;while(k++<900&&s.st)step();}pl.x=x0;pl.y=y0;pl.gz=pl.z=z0;pl.act=null;pl.st=200;pl.hp=maxHP();let l=0;for(let i=0;i<110;i++){const d=hyp(pl.x-x,pl.y-y);if(d<.6)return 1;if(pl.act&&pl.act.n==='fall')return 0;BOT.steer(x,y);if(i>10&&!pl.act&&!airborne(pl)&&l<3&&hyp(pl.vx||0,pl.vy||0)<.01){pl.lock=null;BOT.tap('dodge');l++;}step();}return hyp(pl.x-x,pl.y-y)<.8?1:0;};
      for(const s of slabs){let best=null;for(let a=0;a<48;a++){const u=a/48*TAU;for(let q=.8;q<4.6;q+=.1){const x=s.x+Math.cos(u)*q,y=s.y+Math.sin(u)*q;if(Math.abs(x-s.x)<s.w/2+.1&&Math.abs(y-s.y)<s.l/2+.1)continue;if(ok(x,y)){if(!best||q<best[2])best=[x,y,q,u];break;}}}
        if(!best){o.push(r+' stone '+s.x+','+s.y+' no ground near');continue;}const x=best[0]+Math.cos(best[3])*.9,y=best[1]+Math.sin(best[3])*.9;const [X,Y]=ok(x,y)?[x,y]:best;const a=go(s.x,s.y,s.z,X,Y,s),b=go(X,Y,R.hAt(X,Y),s.x,s.y,s);o.push(r+' stone '+s.x+','+s.y+' '+s.kind+' to '+X.toFixed(1)+','+Y.toFixed(1)+' gap '+best[2].toFixed(1)+(a?' off ok':' OFF FAIL')+(b?' on ok':' ON FAIL'));}}
     return o.join('\\n');}"""))
asyncio.run(session(f))
