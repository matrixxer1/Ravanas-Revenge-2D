# Region 3: which pieces of ground hang together on foot, which by leaping, and is every item, person and creature on ground that can be reached and left again
import asyncio,json
from run import session
async def f(pg,shot,errs):
    await pg.evaluate("TEST.hold=1;TEST.floats=1")
    for r in ['C1','C2','C3','C4']:
        print(r,await pg.evaluate("""([r,F])=>{MENU.length=0;cine=null;load=null;S=NEW();S.F={introSeen:1,ox:1,kite:1,...F};S.seen.tut=1;for(const k in ROOMN)S.met['r'+k]=1;killed={};enterRoom(r,...LAMPP[r],0);mode='play';TEST.floats=1;for(let i=0;i<40;i++){pl.hp=100;step();}
          const st=.4,key=(i,j)=>i+','+j,C=new Map(),comps=[];const free=(x,y)=>{const h=R.hAt(x,y);return h>-2.5&&R.free(x,y,h)?h:null};
          const X0=-R.mx,Y0=-R.my,nx=floor(R.nx/2/st),ny=floor(R.ny/2/st);for(let i=0;i<nx;i++)for(let j=0;j<ny;j++){if(C.has(key(i,j)))continue;const h0=free(X0+i*st,Y0+j*st);if(h0===null)continue;const id=comps.length,cells=[],q=[[i,j,h0]];C.set(key(i,j),id);while(q.length){const [a,b,h]=q.pop();cells.push([a,b,h]);for(const [u,v] of [[1,0],[-1,0],[0,1],[0,-1]]){const k=key(a+u,b+v);if(C.has(k))continue;const g=free(X0+(a+u)*st,Y0+(b+v)*st);if(g===null||abs(g-h)>.5)continue;C.set(k,id);q.push([a+u,b+v,g]);}}comps.push(cells);}
          const at=(x,y)=>{for(let R_=0;R_<4;R_++)for(let u=-R_;u<=R_;u++)for(let v=-R_;v<=R_;v++){const k=key(Math.round((x-X0)/st)+u,Math.round((y-Y0)/st)+v);if(C.has(k))return C.get(k);}return -1};
          const L={};foes=[];comps.forEach((cs,id)=>{if(cs.length<4)return;for(const [a,b,h] of cs){if([[1,0],[-1,0],[0,1],[0,-1]].every(([u,v])=>C.has(key(a+u,b+v))))continue;for(let k=0;k<16;k++){pl.x=X0+a*st;pl.y=Y0+b*st;pl.gz=pl.z=h;pl.act=null;pl.st=100;pl.hp=100;const q=k/16*TAU;if(leapTry([Math.cos(q),Math.sin(q)])&&pl.act&&pl.act.n==='leap'){const t=at(pl.act.b[0],pl.act.b[1]);if(t!==id&&t>=0){const g=id+'>'+t;L[g]=(L[g]||0)+1;}}pl.act=null;}}});
          for(const b of swings)if(b.A){const a=at(...b.A),c=at(...b.B);L[a+'>'+c]=99;L[c+'>'+a]=99;}
          const S0=at(...LAMPP[r]),go=(fwd)=>{const seen=new Set([S0]),q=[S0];while(q.length){const a=q.pop();for(const e in L){const [x,y]=e.split('>').map(Number);const [p,n]=fwd?[x,y]:[y,x];if(p===a&&!seen.has(n)){seen.add(n);q.push(n);}}}return seen};const A=go(1),B=go(0);
          const big=comps.map((c,i)=>[i,c.length]).filter(c=>c[1]>=4).map(([i,n])=>{const c=comps[i],m=c[n>>1];return i+':'+(n*st*st|0)+'m2@'+(X0+m[0]*st).toFixed(0)+','+(Y0+m[1]*st).toFixed(0)+(A.has(i)?'':' NOTIN')+(B.has(i)?'':' NOTOUT')});
          enterRoom(r,...LAMPP[r],0);const miss=[];const chk=(n,x,y,rr)=>{let ok=0;for(let k=0;k<20&&!ok;k++){const a=k/20*TAU;const i=at(x+Math.cos(a)*rr,y+Math.sin(a)*rr);if(i>=0&&A.has(i)&&B.has(i))ok=1;}if(!ok)miss.push(n+' '+x.toFixed(1)+','+y.toFixed(1));};
          for(const a of acts)chk('act '+(typeof a.label==='function'?a.label():a.label),a.x,a.y,min(.9,a.r*.7));for(const p of portals)chk('portal '+p.to,p.x,p.y,.3);for(const f of foes)chk('foe '+f.type,f.x,f.y,.5);
          return big.join(' | ')+'\\n   links '+Object.entries(L).map(e=>e.join('x')).join(' ')+'\\n   MISS '+(miss.join('; ')||'none')}""",[r,{}]))
asyncio.run(session(f))
