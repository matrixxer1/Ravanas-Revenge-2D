import asyncio,sys
from run import session,HERE
from PIL import Image
async def f(pg,shot,errs):
    await pg.evaluate("TEST.hold=1; window.RUN=()=>{let n=0;while(mode!=='play'&&n++<9000){if(mode==='cine'&&n%7===0)endCine();step();}return n}; window.CNT=()=>room+' people '+actors.filter(a=>a.life&&a.m!=='beast').length+' animals '+actors.filter(a=>a.m==='beast').length+' echo '+actors.filter(a=>a.m==='nila').length")
    print(await pg.evaluate("(()=>{MENU.length=0;start(NEW());RUN();BOT.st(5);return CNT()})()"))
    i=0; ims=[]
    async def snap(l):
        await pg.evaluate("(()=>{AL=1;render();flip();})()"); await pg.screenshot(path=str(HERE/'out'/f't{len(ims)}.png')); im=Image.open(str(HERE/'out'/f't{len(ims)}.png')).convert('RGB'); ims.append(im); print(len(ims),l,await pg.evaluate("[tut&&tut.k,tut&&tut.stop,pl.hp,foes.filter(f=>['c1','c2'].includes(f.id)).map(f=>f.id+':'+f.st+':'+Math.round(f.hp)+':'+dTo(f).toFixed(1)).join(' '),coins.length,S.shells].join(' ')"))
    await pg.evaluate("BOT.st(100)"); await snap('move hint')
    await pg.evaluate("(()=>{let n=0;while(!tut&&n++<900){BOT.steer(7,4.6);step();}inp.ax=[0,0];})()"); await pg.evaluate("BOT.st(12)"); await snap('lock')
    keys={'lock1':'lock','parry':'parry','light':'atk','lock2':'lock','dodge':'dodge','heavy':'heavy'}
    last=None
    for _ in range(3000):
        k=await pg.evaluate("tut?tut.k+(tut.stop?'!':''):''")
        if not k: break
        s=k.rstrip('!')
        if k.endswith('!'):
            await pg.evaluate("BOT.st(20)"); await snap(s); await pg.evaluate(f"BOT.tap('{keys.get(s,'use')}');BOT.st(1)")
            if s in('parry','dodge'): await pg.evaluate("BOT.st(10)"); await snap('effect of '+s)
        else:
            if s in('free1',): await pg.evaluate("if(tick%6===0)BOT.tap('atk');BOT.st(1)")
            else: await pg.evaluate("BOT.st(1)")
            if s=='weave' and await pg.evaluate("tut&&tut.f.t") in(16,34,52): await snap('weave')
            if s!=last and s in('coins',): await pg.evaluate("BOT.st(12)"); await snap(s)
        last=s
    await pg.evaluate("BOT.st(20)"); await snap('end'); print(await pg.evaluate("JSON.stringify([S.seen.tut,S.seen.tutS,mode])"))
    w,h=720,405; o=Image.new('RGB',(w*3,h*((len(ims)+2)//3)))
    for i,im in enumerate(ims): o.paste(im.resize((w,h),Image.LANCZOS),((i%3)*w,(i//3)*h))
    o.save(str(HERE/'out'/'tut.png')); print(o.size)
asyncio.run(session(f))
