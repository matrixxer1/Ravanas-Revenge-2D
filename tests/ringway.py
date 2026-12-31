# does any ring stand in the only way through? walks every area twice, with and without the rings as walls
import asyncio; from run import *
async def f(pg,shot,errs):
    ev=pg.evaluate; await ev("TEST.hold=1;1")
    print(await ev("""()=>{const out=[];const set=(r,fl)=>{MENU.length=0;cine=null;load=null;S=NEW();S.F={introSeen:1,...fl};S.seen.tut=1;for(const k in ROOMN)S.met['r'+k]=1;for(const k of 'abcdefghijklmnopqrstuvwxyz')for(let i=0;i<40;i++)S.seen[k+i]=1;killed={}};
      const A={ox:1,kite:1,mother:1,loom:1,wall:1,towerOpen:1,plank:1,plank3:1,reedGate:1,shutter:1,ladder:1,crackA2:1,crackB2:1,crackC3:1,crackC4:1,tender:1,captain:1,smith:1,weaver:1,sunB1:1,shortB1:1,cutB2:1,yard:1,work:1,pwom:1,leafDoor:1,hoist:1,hall:1,court:1,c1br:1,c4br:1};
      for(const r in ROOMN){set(r,A);enterRoom(r,...(LAMPP[r]||[12,13]));const rooms=portals.filter(p=>!p.on||p.on()).map(p=>({...p}));const st=.35,K=(i,j)=>i*100000+j;
        const flood=(x0,y0,W)=>{const seen=new Map(),q=[[0,0]];seen.set(K(0,0),1);while(q.length){const [i,j]=q.shift(),x=x0+i*st,y=y0+j*st,z=R.hAt(x,y);for(const [a,b] of [[1,0],[-1,0],[0,1],[0,-1]]){const k=K(i+a,j+b);if(seen.has(k))continue;const X=x+a*st,Y=y+b*st,Z=R.hAt(X,Y);if(Z<-2||abs(Z-z)>.62||!R.free(X,Y,Z)||(R.zn&&!R.zn(X,Y)))continue;if(W&&rooms.some(p=>hyp(p.x-X,p.y-Y)<p.r&&abs(p.z-Z)<1))continue;seen.set(k,1);q.push([i+a,j+b])}}return seen};
        const starts=Object.keys(LAMPP).filter(k=>k.slice(0,2)===r).map(k=>[k,...LAMPP[k]]);if(!starts.length)starts.push([r,...rooms[0]?[R.entry[0],R.entry[1]]:[12,13]]);
        for(const [k,x,y] of starts){const a=flood(x,y,0),b=flood(x,y,1);const ringA=rooms.reduce((s,p)=>s+Math.PI*p.r*p.r,0);const lost=(a.size-b.size)*st*st;out.push(k+' ground '+(a.size*st*st).toFixed(0)+' m2, cut off by rings '+(lost).toFixed(0)+' m2 (rings themselves '+ringA.toFixed(0)+')'+(lost>ringA+6?'   <<<<<':''))}}
      return out.join('\\n')}"""))
asyncio.run(session(f,960,540))
