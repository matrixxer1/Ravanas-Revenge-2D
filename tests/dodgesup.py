import asyncio
from run import session
from PIL import Image
# a perfect dodge fills a third of the super: against a real blow, three times, with and without the charm
async def f(pg,shot,errs):
    await pg.evaluate("TEST.hold=1"); ims=[]
    for ch in ('','clap'):
        print(ch or 'no charm',await pg.evaluate("""(ch)=>{MENU.length=0;cine=null;load=null;S=NEW();S.F={introSeen:1};S.seen.tut=1;if(ch){S.charms=[ch];S.wornc=[ch];for(const k of ['worn','ch','charm','chs'])if(Array.isArray(S[k]))S[k]=[ch];}for(const k in ROOMN)S.met['r'+k]=1;enterRoom('A1',7,-10,0);mode='play';foes=[];trigs=[];camps=[];const o=['worn '+worn('clap')];S.charge=0;
          for(let n=0;n<4;n++){pl.st=maxSt();pl.act=null;pl.inv=0;begins('dodge',{d:[1,0],x0:pl.x,y0:pl.y});let r='',k=0;while(pl.act&&pl.act.n==='dodge'&&k++<40){step();if(!r&&pl.t>=dif().q[0]+1)r=hitPl(10,{kind:'dodge',x:pl.x+1,y:pl.y});}o.push(r+' '+S.charge.toFixed(1)+' shows '+Math.floor(S.charge)+'%');for(let i=0;i<40;i++)step();}
          S.charge=0;pl.act=null;begins('dodge',{d:[1,0],x0:pl.x,y0:pl.y});for(let i=0;i<40;i++)step();o.push('plain dodge '+S.charge);pl.act=null;pl.st=maxSt();S.charge=100;inp.q.super=1;step();o.push('super starts '+(pl.act&&pl.act.n)+' left '+S.charge);return o.join(' | ')}""",ch))
    await pg.evaluate("()=>{for(let i=0;i<200;i++)step();S.charge=0;pl.act=null;begins('dodge',{d:[1,0],x0:pl.x,y0:pl.y});perfDodge(pl.act)}")
    for n in (2,8,10): await pg.evaluate("(n)=>{for(let i=0;i<n;i++){step();render();}flip()}",n); await pg.screenshot(path='/tmp/ds.png'); ims.append(Image.open('/tmp/ds.png').convert('RGB').crop((0,560,360,810)).resize((640,444)))
    O=Image.new('RGB',(1920,444)); [O.paste(m,(i*640,0)) for i,m in enumerate(ims)]; O.save('/tmp/ds.png')
asyncio.run(session(f))
