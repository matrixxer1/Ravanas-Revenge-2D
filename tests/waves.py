# Region 3: play every group through and count what really arrives in each wave, from four places the player might stand
import asyncio
from run import session
async def f(pg,shot,errs):
    await pg.evaluate("TEST.hold=1")
    print(await pg.evaluate("""()=>{const o=[];let bad=0;for(const r of ['C1','C2','C3','C4']){for(let k=0;k<4;k++){MENU.length=0;cine=null;load=null;S=NEW();S.F={introSeen:1,ox:1,kite:1};S.seen.tut=1;for(const q in ROOMN)S.met['r'+q]=1;for(const q of 'abcdefghijklmnopqrstuvwxyz')for(let i=0;i<40;i++)S.seen[q+i]=1;killed={};enterRoom(r,...LAMPP[r]);mode='play';
      for(const c of camps){const h=campHome(c),p=spotNear(h[0]+[2,-2,2,-2][k],h[1]+[2,2,-2,-2][k],R.hAt(...h))||h;const at=()=>{pl.x=p[0];pl.y=p[1];pl.gz=pl.z=R.hAt(...p);pl.hp=9999;pl.act=null;};const z=[c.of.filter(id=>foes.some(f=>f.id===id&&!f.dead)).length];at();for(const id of c.of){const f=foes.find(f=>f.id===id);if(f)killFoe(f);}
        for(let w=0;w<c.w.length;w++){let t=0;const n0=w+1;while(c.n<n0&&t++<400){at();step();}for(let i=0;i<130;i++){at();step();}const L=foes.filter(f=>!f.dead&&(f.id||'').startsWith(c.id+n0+'_'));z.push(L.length);for(const f of L){const g=R.hAt(f.x,f.y);if(g<-2)o.push(r+' '+c.id+' off ground');killFoe(f);}}
        for(let i=0;i<60;i++){at();step();}const want=[c.of.length,...c.w.map(w=>w.length)].join(),ok=z.join()===want&&campDone(c);if(!ok){bad++;o.push(r+' '+c.id+' stand '+k+' got '+z+' want '+want+' done '+campDone(c));}else if(k===0)o.push(r+' '+c.id+' '+z);}
      const s=chests_.filter(q=>guarded((sealed_.find(s=>s.flag===q.flag)||{}).by));if(s.length){bad++;o.push(r+' still sealed '+s.map(q=>q.flag));}}}
     return o.join('\\n')+'\\nbad '+bad;}"""))
asyncio.run(session(f))
