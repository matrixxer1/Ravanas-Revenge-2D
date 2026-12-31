# people hidden behind scenery (not behind each other), before and after everything is solved, with the nearest open spot
import sys; from run import *
from seen import DONE
JS=r"""([r,fl])=>{MENU.length=0;cine=null;load=null;S=NEW();S.F={introSeen:1,...(r>'A5'?{ox:1}:{}),...(r>'B5'?{kite:1}:{}),...fl};S.seen.tut=1;for(const k in ROOMN)S.met['r'+k]=1;killed={};enterRoom(r,...(LAMPP[r]||[12,12,0]));mode='play';foes=[];camps=[];trigs=[];const all=actors.filter(a=>a.life&&!a.route&&a.vis!==0),others=actors;actors=[];
 const look=(x,y)=>{pl.x=x+1;pl.y=y+1;pl.gone=1;pl.z=pl.gz=R.hAt(x,y);camSnap=1;camUpdate();for(const q of R.roofs)q.a=q.hide(x,y,0)?0:1;AL=1;drawWorld()};
 const post=(x,y,z,h=1.7,w=.22)=>{let n=0,v=0;for(let q=.15;q<=h;q+=.12)for(const s of [-w,-w/2,0,w/2,w]){const X=Math.round((x+s-(y-s))*16)-camX,Y=Math.round((x+y)*8-(z+q)*VZ)-camY;n++;if(X<2||Y<2||X>=W-2||Y>=H-2)continue;if(max(FZ[Y*W+X],EZ[Y*W+X])<=(z+q)*VZ+8)v++}return v/n};
 const out=[];for(const a of all){const h=/hen|dog|egret|crow/.test(a.m)?.5:a.m==='beast'?.9:/sit|kneel|chant|feast|mend/.test(a.job)?1.1:1.7,z=a.fixz?a.z:R.hAt(a.x,a.y);look(a.x,a.y);const v=post(a.x,a.y,z,h);if(v>=.75)continue;let b=null;
  for(let q=.4;q<=3.6&&!b;q+=.3)for(let k=0;k<24;k++){const u=k/24*TAU,x=a.x+Math.cos(u)*q,y=a.y+Math.sin(u)*q;if(!R.free(x,y,z)||abs(R.hAt(x,y)-z)>.15||(R.zn&&!R.zn(x,y)))continue;if(others.some(o=>o!==a&&hyp(o.x-x,o.y-y)<1)||portals.some(p=>hyp(p.x-x,p.y-y)<2)||lights.some(l=>l.lamp&&hyp(l.x-x,l.y-y)<1.5)||acts.some(c=>c.x!==undefined&&hyp(c.x-a.x,c.y-a.y)>.5&&hyp(c.x-x,c.y-y)<1.1)||hyp((LAMPP[r]||[99,99])[0]-x,(LAMPP[r]||[99,99])[1]-y)<1.2)continue;const w=post(x,y,z,h);if(w>.95){b=[+x.toFixed(1),+y.toFixed(1),Math.round(w*100)];break}}
  out.push([a.m,a.job||'',a.x,a.y,Math.round(v*100)+'%','->',b])}return [all.length,out]}"""
async def f(pg,shot,errs):
    await pg.evaluate("TEST.hold=1;1")
    for r in (sys.argv[1].split(',') if len(sys.argv)>1 and sys.argv[1]!='all' else 'A1 A2 A3 A4 A5 B1 B2 B3 B4 B5 C1 C2 C3 C4 C5'.split()):
        for nm,fl in (('start',{}),('done',DONE)):
            n,o=await pg.evaluate(JS,[r,fl]); print(r,nm,n,'people and animals'); [print('    ',*q) for q in o]
if __name__=='__main__': asyncio.run(session(f,1440,810))
