import asyncio,json,sys
from run import session
async def f(pg,shot,errs):
    await pg.evaluate("TEST.hold=1")
    r=await pg.evaluate("""()=>{const out=[];const T={},X4={};for(const r of ['A1','A2','A3','A4','B1','B2','B3','B4','C1','C2','C3','C4']){MENU.length=0;cine=null;load=null;S=NEW();S.F={introSeen:1,...(r[0]!=='A'?{ox:1}:{}),...(r[0]==='C'?{kite:1}:{})};S.seen.tut=1;for(const k in ROOMN)S.met['r'+k]=1;killed={};const L=LAMPP[r];try{enterRoom(r,...L);}catch(e){out.push(r+' ERR '+e.message+(e.stack||'').slice(0,300));continue;}mode='play';for(let i=0;i<8;i++)step();
      const bad=(x,y)=>{const h=R.hAt(x,y);return h<-2||!R.walk(x,y,h,.2)};
      const near=(x,y)=>{for(let q=.75;q<1.35;q+=.15)for(let k=0;k<16;k++){const X=x+Math.cos(k/16*TAU)*q,Y=y+Math.sin(k/16*TAU)*q;if(R.free(X,Y,R.hAt(X,Y))&&(!R.zn||R.zn(X,Y)))return 1;}return 0;};
      for(const f of foes)if(!f.hide&&!f.fixz&&bad(f.x,f.y))out.push(r+' foe '+f.type+' '+f.id+' '+f.x.toFixed(1)+','+f.y.toFixed(1)+' h'+R.hAt(f.x,f.y).toFixed(1));
      for(const c of camps){const tot=(c.of.length?1:0)+c.w.length;const all=[...(c.of.length?[c.of]:[]),...c.w];const gu=chests_.filter((q,i)=>sealed_.some(s=>s.flag===q.flag&&s.by===c.id)).map(q=>q.flag);const z=all.map(w=>w.length).join(),four=tot===4,big=all[2]&&all[2].length===4;if(r[0]==='C'){const q=X4[r]=X4[r]||{four:0,big:0};q.four+=four;q.big+=big;}if(tot>(r[0]==='C'?4:3)||all.some((w,i)=>w.length>(r[0]==='C'&&i===2&&!four?4:3))||(tot>=3&&all[1].length!==2)||(gu.length&&tot<3))out.push(r+' RULE '+c.id+' '+z);if(four||big)out.push(r+' '+c.id+' '+z+(gu.length?' chest':''));for(const id of c.of)if(!foes.some(f=>f.id===id))out.push(r+' camp '+c.id+' has no '+id);for(const w of c.w)for(const q of w)if(q[1]!==undefined&&bad(q[1],q[2]))out.push(r+' wave '+c.id+' '+q);(T[r[0]]=T[r[0]]||{g:0,ch:0,m:0,s:0});T[r[0]].g++;T[r[0]].ch+=gu.length;T[r[0]].m+=all.reduce((a,w)=>a+w.length,0);}
      for(const q of chests_){if(!near(q.x,q.y))out.push(r+' chest '+q.flag+' unreachable');if(!sealed_.some(s=>s.flag===q.flag))out.push(r+' chest '+q.flag+' has no guard');const s=sealed_.find(s=>s.flag===q.flag);if(s&&!camps.some(c=>c.id===s.by))out.push(r+' chest '+q.flag+' guard missing '+s.by);}
      const inC=new Set(camps.flatMap(c=>c.of));T[r[0]].s=(T[r[0]].s||0)+foes.filter(f=>!inC.has(f.id)).length;const tr=actors.find(a=>a.m==='pedlar');if(TRADE[r]&&!tr)out.push(r+' no pedlar');if(tr)out.push(r+' pedlar at '+tr.x.toFixed(1)+','+tr.y.toFixed(1)+' lamp '+LAMPP[TRADE[r]].slice(0,2));}
      for(const r of ['C1','C2','C3','C4'])if(!X4[r]||X4[r].four!==1||X4[r].big!==2)out.push(r+' RULE four-wave '+JSON.stringify(X4[r]));return out.join('\\n')+'\\n'+JSON.stringify(T);}""")
    print(r); print(errs[:2])
asyncio.run(session(f))
