import sys
from run import *
from PIL import Image
async def f(pg,shot,errs):
    await pg.evaluate("TEST.hold=1;1"); ims=[]
    for r,x,y,X,Y in [('C3',18.2,5,23.6,5),('C1',3.4,31.6,3.3,27.8)]:
        print(r,await pg.evaluate("""([r,x,y,X,Y])=>{MENU.length=0;cine=null;load=null;S=NEW();S.F={introSeen:1,ox:1,kite:1,loom:1};for(const k in ROOMN)S.met['r'+k]=1;S.seen.tut=1;for(const k of 'abcdefghijklmnopqrstuvwxyz')for(let i=0;i<40;i++)S.seen[k+i]=1;S.seen.loomP=1;killed={};enterRoom(r,x,y,0);mode='play';foes=[];boss=null;pop=null;pops=[];const o=[];for(let i=0;i<400&&room===r;i++){foes=[];BOT.steer(X,Y);step();if(i%12===0)o.push([pl.x.toFixed(2),pl.y.toFixed(2),pl.gz.toFixed(2)].join());if(hyp(pl.x-X,pl.y-Y)<1.2&&!window.SH){window.SH=1;break}}return o.join(' ')+' => '+room}""",[r,x,y,X,Y]))
        await pg.evaluate("for(let i=0;i<30;i++)camUpdate();AL=1;render();flip();1"); await pg.screenshot(path='out_s.png'); ims.append(Image.open('out_s.png').convert('RGB'))
        print(await pg.evaluate("""([X,Y,r])=>{window.SH=0;for(let i=0;i<200&&room===r;i++){foes=[];BOT.steer(X,Y);step()}for(let i=0;i<60;i++){inp.ax=[0,0];step()}return room+' '+pl.x+','+pl.y+' '+mode}""",[X,Y,r]))
    s=Image.new('RGB',(1440,810*2)); [s.paste(m,(0,i*810)) for i,m in enumerate(ims)]; s.save('out_stair.png')
asyncio.run(session(f,1440,810))
