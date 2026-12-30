import asyncio,sys
from run import session,HERE
from PIL import Image
async def f(pg,shot,errs):
    async def ev(j): return await pg.evaluate(j)
    await ev("""TEST.hold=1;window.ER=(r,x,y)=>{MENU.length=0;cine=null;load=null;S=NEW();S.F={introSeen:1};S.seen.tut=1;S.seen.t3=1;S.seen.t1=1;S.seen.tmap=1;for(const k in ROOMN)S.met['r'+k]=1;killed={};enterRoom(r,x,y,0);mode='play';pop=null;pops=[];foot=null;};window.DR=()=>{AL=1;animT=-1;render();flip();};1""")
    vw=pg.viewport_size; k=vw['width']
    async def boxpt(): return await ev("(()=>{DR();const r=CV.getBoundingClientRect();return popBox?[(popBox[0]+popBox[2]/2-1)/VW*r.width,(popBox[1]+popBox[3]/2-1)/VH*r.height]:null})()")
    st="(()=>[pop&&(pop.t||pop.s).slice(0,18),pops.length,pl.act&&pl.act.n,gsub&&gsub.k].join(' | '))()"
    await ev("ER('A1',14,-13);foes=[];popUp({t:'One',s:'First hint text here.',ic:'mark'});popUp({t:'Two',s:'Second hint.',ic:'mark'});BOT.st(30)"); b=await boxpt()
    await pg.mouse.click(*b); await ev("BOT.st(3)"); print('click on the box:',await ev(st)); await pg.mouse.click(300,500); await ev("BOT.st(3)"); print('click anywhere in peace:',await ev(st)); await pg.mouse.click(300,500); await ev("BOT.st(3)"); print('nothing open, click strikes:',await ev(st))
    await ev("ER('A1',14,-13);{const f=mkFoe('husk',18,-13,{});f.st='move';foes=[f];}popUp({t:'One',s:'First hint text here.',ic:'mark'});BOT.st(30)"); await pg.mouse.click(300,500); await ev("BOT.st(3)"); print('click away in a fight strikes:',await ev(st)); b=await boxpt(); await ev("BOT.st(60)"); await pg.mouse.click(*b); await ev("BOT.st(3)"); print('click on the box in a fight closes:',await ev(st))
    await ev("ER('A1',14,-13);foes=[];popUp({t:'One',s:'First.',ic:'mark'});BOT.st(30)"); await pg.keyboard.press('x'); await ev("BOT.st(3)"); print('X key:',await ev(st))
    await ev("tell('sahan','s14');BOT.st(6)"); await pg.keyboard.press('x'); await ev("BOT.st(3)"); a=await ev("gsub&&gsub.full"); await pg.keyboard.press('x'); await ev("BOT.st(3)"); print('speech: first X shows all',a,'second closes',await ev(st))
    # pictures at this window size
    ims=[]
    async def snap():
        await ev("DR()"); await pg.screenshot(path=str(HERE/'out'/'p.png')); ims.append(Image.open(str(HERE/'out'/'p.png')).convert('RGB'))
    await ev("inp.dev='mouse';ER('A4',9,31);foes=[];tell('vclerk','gk1',{now:1});gsub.t=9;popUp({k:'item',t:'Still Water',s:'Equipped now. '+SUP.still.u,ic:'still'});BOT.st(20)"); await snap()
    await ev("gsub=null;stopVoice();BOT.st(20)"); await snap()
    await ev("ER('A1',7,8.6);S.seen.tut=0;S.seen.t3=0;BOT.st(30);inp.dev='mouse';BOT.st(40)"); await snap(); await ev("inp.dev='pad';ER('A4',4.9,12);foes=[];pop=null;read('Families owed grain','A list of households, each with a measure of rice beside it. Every signature has been replaced by the same looping mark.');inp.dev='pad';BOT.st(20)"); await snap()
    w,h=ims[0].size; o=Image.new('RGB',(w*2,h*2)); [o.paste(im,((i%2)*w,(i//2)*h)) for i,im in enumerate(ims)]; o.thumbnail((1500,1500)); o.save(str(HERE/'out'/f'pop{k}.png'))
asyncio.run(session(f,int(sys.argv[1]),int(sys.argv[2])))
