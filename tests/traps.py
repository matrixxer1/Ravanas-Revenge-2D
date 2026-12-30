import asyncio,sys,json
from run import session,HERE
L={'A1':[7.9,13.6],'A2':[10,51.6],'A3':[24,60],'A4':[8,41],'A5':[-2,12],'B1':[9,66],'B2':[22,61.6],'B3':[8.4,58.6],'B4':[31,46.8],'B5':[16.4,12],'C1':[7.2,31.6],'C2':[40,22],'C3':[24.4,44.6],'C4':[50,22.8],'C5':[24.6,13]}
ALL={k:1 for k in "ox introSeen tender towerOpen reedGate plank shutter ladder nozzle captain yard wall oar leaf leafDoor hoist kite ech0 ech1 ech2 loom smith clue trial mother kingSeen cache2 reed plank3 crackA2 crackB2 crackC4 sunB1 shortB1 cutB2 work cist court hall pwom".split()}
async def f(pg,shot,errs):
    await pg.evaluate("TEST.hold=1"); await pg.evaluate(open(HERE/'traps.js').read())
    for r,(x,y) in L.items():
        if len(sys.argv)>1 and r not in sys.argv[1].split(','): continue
        for nm,F in (('start',{'introSeen':1}),('all',ALL)):
            o=await pg.evaluate("""([r,x,y,F])=>{MENU.length=0;cine=null;load=null;S=NEW();S.F={...F};for(const k in ROOMN)S.met['r'+k]=1;killed={};enterRoom(r,x,y,0);mode='play';foes=[];const sd=[[x,y]];for(const p of portals)if((!p.on||p.on())&&R.hAt(p.x,p.y)>-2.5)sd.push([p.x,p.y]);const t=TRAP(r,sd);const box=a=>{const m={};for(const n of a){const k=Math.floor(n.x/2)*2+','+Math.floor(n.y/2)*2;m[k]=(m[k]||0)+1;}return Object.entries(m).sort((a,b)=>b[1]-a[1]).slice(0,14).map(e=>e[0]+':'+e[1]).join(' ');};window.LT=t;return [t.N.size,t.trap.length,box(t.trap),t.wade.length,box(t.wade),t.out.length,box(t.out)]}""",[r,x,y,F])
            print(r,nm,'cells',o[0],'| TRAP',o[1],o[2],'| wade',o[3],'| outside',o[5],o[6][:120],flush=True)
if __name__=='__main__': asyncio.run(session(f))
