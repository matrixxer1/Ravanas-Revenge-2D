import asyncio
from run import session
J="""([r,k,seed])=>{MENU.length=0;cine=null;load=null;S=NEW();S.F={introSeen:1,ox:1,...(r[0]==='C'?{kite:1}:{})};S.seen.tut=1;for(const q of 'abcdefghijklmnopqrstuvwxyz')for(let i=0;i<40;i++)S.seen[q+i]=1;for(const q in ROOMN)S.met['r'+q]=1;S.weps=Object.keys(WEP);S.arms=Object.keys(ARM);S.wep=SETS[k].w;S.arm=SETS[k].a;killed={};enterRoom(r,...LAMPP[r]);mode='play';
 let s=seed;const rn=()=>(s=(s*16807)%2147483647)/2147483647;const bad=[];let kills=0,seen=new Set();const T=Object.keys(FT).filter(t=>!FT[t].boss&&!FT[t].copy&&!FT[t].elite&&(r[0]==='C'?['walker','dancer','hound','hbell','bat','eel']:['archer','guard','macaque','stilt','fleck']).includes(t));
 const pts=[];R.each&&R.each((x,y)=>{if(rn()<.002&&R.free(x,y,R.hAt(x,y))&&R.hAt(x,y)>-1&&(!R.zn||R.zn(x,y)))pts.push([x,y]);});
 for(let i=0;i<5200;i++){ if(i%650===0){const p=pts[rn()*pts.length|0]||LAMPP[r];pl.x=p[0];pl.y=p[1];pl.gz=pl.z=R.hAt(p[0],p[1]);pl.act=null;camSnap=1;foes=foes.filter(f=>f.def.boss);for(let j=0;j<4;j++){for(let q=0;q<30;q++){const a=rn()*TAU,d=1.5+rn()*2.5,x=p[0]+Math.cos(a)*d,y=p[1]+Math.sin(a)*d,z=R.hAt(x,y);if(R.free(x,y,z)&&abs(z-pl.gz)<.8&&(!R.zn||R.zn(x,y))){const f=mkFoe(T[rn()*T.length|0],x,y,{});f.st='move';foes.push(f);break;}}}if(k==='face')SX&&SX.faces.length<3&&faceWake();}
  const u=rn();let n=null,bd=9;for(const f of foes)if(alive(f)){const d=foeD(f);if(d<bd){bd=d;n=f;}} inp.ax=n&&bd>1?[(n.x-pl.x)/ (bd+1),(n.y-pl.y)/(bd+1)]:[0,0]; if(u<.05)inp.q.atk=1;else if(u<.062)inp.q.heavy=1;else if(u<.07)inp.q.dodge=1;else if(u<.075)inp.q.parry=1;
  while(MENU.length)closeMenu();if(mode==='cine')endCine();if(mode!=='play'){mode='play';load=null;}pl.hp=max(pl.hp,60);S.charge=min(S.charge,99);step();if(room!==r){bad.push(['room',room]);break;}if(i%9===0){AL=1;render();}
  for(const f of foes){if(f.dead){if(!seen.has(f)){seen.add(f);kills++;}continue;}const h=R.hAt(f.x,f.y);if(!f.def.fly&&(h<-2.5||(R.zn&&!R.zn(f.x,f.y))||!isFinite(f.x)))bad.push([f.type,+f.x.toFixed(1),+f.y.toFixed(1),+h.toFixed(1)]);}
  if(!isFinite(pl.x)||R.hAt(pl.x,pl.y)<-2.5&&!airborne(pl))bad.push(['pl',pl.x,pl.y]);}
 inp.ax=[0,0];return [kills,bad.length,bad.slice(0,3),lights.length,parts.length];}"""
async def f(pg,shot,errs):
    await pg.evaluate("TEST.hold=1")
    for r in ['B2','C1','C2','C3','C4']:
        for k in ['storm','thread','face','bell','dance']:
            print(r,k,await pg.evaluate(J,[r,k,77]),errs[-1:],flush=True); errs.clear()
asyncio.run(session(f,1280,720))
