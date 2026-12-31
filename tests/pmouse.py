from rungl import *
async def f(pg,shot,errs):
    ev=pg.evaluate; await ev("TEST.hold=1;1"); await ev("()=>{MENU.length=0;cine=null;load=null;S=NEW();S.F={introSeen:1};for(const k in ROOMN)S.met['r'+k]=1;S.seen.tut=1;return 1}")
    bad=0
    for r in ['A5','B5','C5','C2','A1']:
        await ev("(r)=>{MENU.length=0;const l=LAMPP[r]||[12,12,0];enterRoom(r,l[0],l[1],0);mode='play';load=null;pauseMenu();for(let i=0;i<20;i++)step();render();return 1}",r); o=[]
        for k in range(6):
            p=await ev("(k)=>{const p=VISTA.live.st.proj(VISTA.S.words[k].mid());return [p[0]*KS/VISTA.live.res/devicePixelRatio,p[1]*KS/VISTA.live.res/devicePixelRatio]}",k); await pg.mouse.move(p[0],p[1]); await pg.mouse.move(p[0]+1,p[1]); await ev("(()=>{for(let i=0;i<3;i++){render();step()}render();return 1})()"); o.append(await ev("[MENU[0].i,inp.over]"))
        ok=all(a[0]==i for i,a in enumerate(o)); bad+=not ok; print(r,o if not ok else 'ok',end=' ')
    print('\nbad',bad)
    # a real click on Resume
    p=await ev("(()=>{const p=VISTA.live.st.proj(VISTA.S.words[0].mid());return [p[0]*KS/VISTA.live.res,p[1]*KS/VISTA.live.res]})()"); await ev("TEST.hold=0;1"); await pg.mouse.move(p[0],p[1]); await pg.wait_for_timeout(600); await pg.mouse.click(p[0],p[1]); await pg.wait_for_timeout(700); print('after click',await ev("[MENU.length,mode]"))
    await pg.keyboard.press('Escape'); await pg.wait_for_timeout(900); print('esc opens',await ev("[MENU.length,sceneUp()]")); await pg.keyboard.press('Escape'); await pg.wait_for_timeout(700); print('esc closes',await ev("[MENU.length,mode]"))
asyncio.run(session(f,1440,810))
