# what one full clear pays in every region, against everything Shells can be spent on
import asyncio,json
from run import session,HERE
async def f(pg,shot,errs):
    await pg.evaluate("TEST.hold=1")
    print(await pg.evaluate("""()=>{const T={};const sp0=shellPile;const src={};for(const r of ['A1','A2','A3','A4','B1','B2','B3','B4','C1','C2','C3','C4']){MENU.length=0;cine=null;load=null;S=NEW();S.F={introSeen:1,...(r[0]!=='A'?{ox:1}:{}),...(r[0]==='C'?{kite:1}:{})};S.seen.tut=1;for(const k in ROOMN)S.met['r'+k]=1;killed={};enterRoom(r,...LAMPP[r]);mode='play';const t=T[r]={g:0,w:0,s:0,e:0,p:0};const pay=ty=>FT[ty].pay;const ids=new Set(camps.flatMap(c=>c.of));for(const f of foes){const q=f.pay||f.def.pay||0;if(f.def.elite)t.e+=q;else if(ids.has(f.id))t.g+=q;else t.s+=q;}for(const c of camps)for(const w of c.w)for(const q of w)t.w+=pay(q[0]);}
      const R_={A:0,B:0,C:0};for(const r in T)R_[r[0]]+=T[r].g+T[r].w+T[r].s+T[r].e;R_.A+=FT.ox.pay;R_.B+=FT.kite.pay;R_.C+=FT.mother.pay;
      let up=0;S=NEW();for(let i=0;i<24;i++){up+=rankCost();S.heart<8?S.heart++:S.breath<8?S.breath++:S.edge++;}const sh={};for(const k in WEP){let c=0;S.shp={};for(let i=0;i<5;i++){c+=shpCost(k);S.shp[k]=i+1;}sh[k]=c;}const st=STOCK.reduce((a,q)=>a+q.p.reduce((x,y)=>x+y,0),0);
      return JSON.stringify({rooms:T,regions:R_,ranks:up,sharpen:sh,sharpAll:Object.values(sh).reduce((a,b)=>a+b,0),shop:st},null,0)}"""))
    import re,glob
    for r,pats in {'A':['09g_big1.js'],'B':['09j_big2.js'],'C':['09l_big3.js']}.items():
        s=open(HERE.parent/'src'/pats[0]).read(); L=re.findall(r"shellPile\([^,]+, [^,]+, '\w+', (\d+)\)",s); print(r,'piles',len(L),sum(map(int,L)))
asyncio.run(session(f))
