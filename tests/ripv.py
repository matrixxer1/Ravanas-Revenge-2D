import asyncio,sys
from run import session,HERE
from PIL import Image
# every finish, as strips of frames
SET=[('A1','husk',7,-10),('A1','crawler',7,-10),('A1','crab',7,-10),('A5','ox',12,12),('B5','kite',10,12),('C5','mother',13,13),('C5','king',13,13),('A2','tender',27.5,-1),('B2','captain',1.4,24),('C4','smith',8,-11)]
async def f(pg,shot,errs):
    pick=sys.argv[1].split(',') if len(sys.argv)>1 else [s[1] for s in SET]
    await pg.evaluate("TEST.hold=1")
    for r,t,x,y in SET:
        if t not in pick: continue
        T=[int(v) for v in sys.argv[2].split(',')] if len(sys.argv)>2 else [4,11,14,24,37,42,56,70]
        if len(sys.argv)<=2:
            T={'ox':[8,24,35,44,60,86,96,112],'kite':[14,27,40,62,84,90,100,112],'mother':[10,13,30,52,64,78,84,100],'king':[12,28,44,70,86,94,108,120],'tender':[8,11,40,54,70,73,80,96],'captain':[14,26,32,46,58,64,76,88],'smith':[8,11,34,50,60,66,74,90],'crawler':[6,14,18,26,35,40,50,60],'crab':[6,14,18,26,35,40,50,60]}.get(t,T)
        print(t,await pg.evaluate("""([r,t,x,y])=>{MENU.length=0;cine=null;load=null;S=NEW();S.F={introSeen:1};S.seen.tut=1;S.seen.t3=1;for(const k in ROOMN)S.met['r'+k]=1;killed={};enterRoom(r,...LAMPP[r]||[x-3,y,0]);mode='play';foes=foes.filter(q=>q.def.boss&&q.type===t);trigs=[];camps=[];pop=null;pops=[];
          let f=foes[0]; if(!f||t==='king'){foes=[];f=mkFoe(t,x,y,{yaw:Math.PI*.25});foes.push(f);} f.x=x;f.y=y;f.gz=f.z=R.hAt(x,y);f.yaw=.6;if(f.def.boss)boss=f; f.st='broken';f.t=1;f.wait=300;f.brk=300;f.post=f.pmax;const a=1.1,d=f.r+1.1;pl.x=x+Math.cos(a)*d*(f.len?1.6:1);pl.y=y+Math.sin(a)*d*(f.len?1.6:1);pl.gz=pl.z=R.hAt(pl.x,pl.y);pl.yaw=a+Math.PI;camSnap=1;for(let i=0;i<30;i++){f.brk=300;step();}inp.q.atk=1;step();return [pl.act&&pl.act.n,foeD(f).toFixed(2),R.free(pl.x,pl.y,pl.gz)].join(' ')}""",[r,t,x,y]))
        ims=[]
        for k in T:
            await pg.evaluate(f"(()=>{{let n=0;while(pl.act&&pl.act.n==='riposte'&&pl.t<{k}&&n++<400)step();AL=1;render();flip();}})()"); await pg.screenshot(path=str(HERE/'out'/'r.png')); ims.append(Image.open(str(HERE/'out'/'r.png')).convert('RGB').crop((300,60,1140,750)).resize((420,345),Image.LANCZOS))
        o=Image.new('RGB',(420*4,345*2)); [o.paste(im,((i%4)*420,(i//4)*345)) for i,im in enumerate(ims)]; o.save(str(HERE/'out'/f'rip_{t}.png'))
        print('  after',await pg.evaluate("(()=>{BOT.st(80);return [mode,pl.act&&pl.act.n,!!rip,R.free(pl.x,pl.y,pl.gz),foes.map(f=>f.type+' '+Math.round(f.hp)+'/'+f.max+' '+f.st)].join(' ')})()"))
asyncio.run(session(f))
