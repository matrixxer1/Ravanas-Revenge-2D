import asyncio
from run import session,HERE
async def one(w,h):
    async def f(pg,shot,errs):
        await pg.mouse.click(w//2,h//2); await pg.evaluate(open(HERE/'bot2.js',encoding='utf-8').read())
        for i,(r,x,y,a,F) in enumerate([('B2',6,16,-1.5,{}),('C1',6,24,-1.5,{'kite':1}),('C5',16,13,3.14,{'kite':1,'trial':1,'mother':1,'kingSeen':1})]):
            await pg.evaluate("""([r,x,y,a,F])=>{MENU.length=0;cine=null;load=null;S=NEW();for(const k in ROOMN)S.met['r'+k]=1;S.seen={b2:1};S.F={introSeen:1,ox:1,...F};enterRoom(r,x,y,a);mode='play';if(r==='C5')startKing();}""",[r,x,y,a,F])
            fr=await pg.evaluate("""()=>new Promise(res=>{let n=0,t0=performance.now(),k0=tick;const f=()=>{n++;if(performance.now()-t0>5000)res([(n/5).toFixed(1)+' fps',((tick-k0)/5).toFixed(1)+' ticks/s',AU.cur,mode]);else requestAnimationFrame(f)};requestAnimationFrame(f)})""")
            print(w,h,r,fr,len(errs)); await pg.screenshot(path=f'{HERE}/out/lv_{w}_{i}.png')
        await pg.evaluate("(()=>{window.TEST.hold=1;MENU.length=0;S.lamps={A1:1,A4:1,B1:1,B4:1,C1:1,C4:1,C5:1};S.F.mother=1;S.sups=['wake','still','oar','image','silence'];S.sup='image';enterRoom('C4',19.6,13,.5);mode='play';for(let i=0;i<5;i++)step();lampMenu('C4');MENU[0].i=2;render();flip();return 1})()"); await pg.screenshot(path=f'{HERE}/out/lv_{w}_3.png')
        await pg.evaluate("(()=>{MENU[0].items[6].fn();render();flip();return 1})()"); await pg.screenshot(path=f'{HERE}/out/lv_{w}_4.png')
        await pg.evaluate("(()=>{MENU.length=0;for(const n of ['The boats on the relief','A warm knot','Two short, one long','The return signal','Three white notches','The hollow model','A woven lesson'])note(n,n,'A crowned man teaches a child to count. Unrolled further, the same crown covers every mouth in the class. It goes on for a while.');journal();render();flip();return 1})()"); await pg.screenshot(path=f'{HERE}/out/lv_{w}_5.png')
        print(errs[:3])
    await session(f,w,h)
asyncio.run(one(800,450)); asyncio.run(one(1366,768))
