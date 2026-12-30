import asyncio,sys
from run import session,HERE
from PIL import Image
SET=[('A1','crawler',7,-10),('A1','husk',7,-10),('A1','crab',7,-10),('A1','spout',7,-10),('A1','lotus',7,-10),('B1','archer',9,20),('B1','guard',9,20),('B1','fleck',9,20),('B2','macaque',12,17.2),('B1','stilt',9,20),('C1','walker',6,18),('C1','hbell',6,18),('C1','hound',6,18),('C2','bat',20,24),('C1','eel',6,18)]
async def f(pg,shot,errs):
    await pg.evaluate("TEST.hold=1"); rows=[]
    for r,t,x,y in SET:
        ok=await pg.evaluate("""([r,t,x,y])=>{MENU.length=0;cine=null;load=null;S=NEW();S.F={introSeen:1};S.seen.tut=1;S.seen.t3=1;for(const k in ROOMN)S.met['r'+k]=1;killed={};enterRoom(r,...LAMPP[r]||[x-3,y,0]);mode='play';foes=[];trigs=[];camps=[];pop=null;pops=[];const f=mkFoe(t,x,y,{yaw:.8});foes.push(f);pl.x=x+1.4;pl.y=y+1.9;if(!R.free(pl.x,pl.y,R.hAt(pl.x,pl.y))){pl.x=x+1.2;pl.y=y+.8;}pl.gz=pl.z=R.hAt(pl.x,pl.y);camSnap=1;for(let i=0;i<10;i++){f.st='idle';f.t=0;step();}rise(f);window.SF=f;return SPAWN[t].n}""",[r,t,x,y])
        ims=[]
        for k in (.1,.25,.42,.6,.78,.93,1.05):
            await pg.evaluate(f"(()=>{{let n=0;while(SF.st==='spawn'&&SF.t<{int(k*ok)}&&n++<200)step();AL=1;render();flip();}})()"); await pg.screenshot(path=str(HERE/'out'/'r.png')); ims.append(Image.open(str(HERE/'out'/'r.png')).convert('RGB').crop((500,170,980,560)).resize((240,195),Image.LANCZOS))
        o=Image.new('RGB',(240*7,195)); [o.paste(im,(i*240,0)) for i,im in enumerate(ims)]; rows.append(o)
        await pg.evaluate("BOT.st(60)"); print(t,await pg.evaluate("SF.st+' '+SF.hp"))
    o=Image.new('RGB',(1680,195*len(rows))); [o.paste(r,(0,195*i)) for i,r in enumerate(rows)]; o.save(str(HERE/'out'/'spawn.png'))
asyncio.run(session(f))
