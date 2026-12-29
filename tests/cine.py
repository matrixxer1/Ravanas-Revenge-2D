import asyncio,sys
from run import session
ids=sys.argv[1].split(','); every=int(sys.argv[2]) if len(sys.argv)>2 else 90
w=int(sys.argv[3]) if len(sys.argv)>3 else 1280; h=int(sys.argv[4]) if len(sys.argv)>4 else 720
async def go(pg,shot,errs):
    await pg.evaluate("window.TEST.hold=1; S=NEW(); 0")
    for id in ids:
        n=await pg.evaluate("""(id)=>{ if(!window.S0){ window.S0=1; } const FL={mouth:{ox:1},wall:{ox:1},maker:{ox:1,kite:1},refuse:{ox:1,kite:1},revision:{ox:1,kite:1,mother:1},count:{ox:1,kite:1,mother:1}}; S.F={...(FL[id]||{})}; const A={wall:['B3',3.6,15.0,-1.57],mouth:['A5',9,15.4,0],maker:['B5',12.2,14.6,-2.3],refuse:['C5',21.4,13,3.14],revision:['C5',15,13,3.14],count:['C5',15,13,3.14],credits:['C5',15,13,3.14]}[id]; if(A) enterRoom(...A); window.fin=0; playCine(id,()=>{window.fin=1;mode='title';}, id==='look'?'A1':id==='wall'?[3.6,15]:undefined); return 1; }""",id)
        k=0
        while k<120:
            r=await pg.evaluate("""(n)=>{ for(let i=0;i<n;i++){ if(window.fin) return -1; step(); if(i%2===0&&i>n-8){AL=1;render();} } return cine?[cine.sub?cine.sub.k:'',+cine.f.toFixed(2)]:0; }""",every)
            if r==-1: break
            await shot(f'{id}_{k:03d}'); print(id,k,r,flush=True); k+=1
            if errs: print(errs[:2]); break
asyncio.run(session(go,w,h))
