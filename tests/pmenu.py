from rungl import *
async def f(pg,shot,errs):
    ev=pg.evaluate; await ev("TEST.hold=1;1"); print('3d',await ev("VISTA.ok"))
    async def frame(n=1): await ev("(n)=>{for(let i=0;i<n;i++)step();AL=1;render();flip();return 1}",n)
    await ev("()=>{MENU.length=0;cine=null;load=null;S=NEW();S.F={introSeen:1};for(const k in ROOMN)S.met['r'+k]=1;S.seen.tut=1;return 1}")
    P=['A1','A2','A3','A4','A5','B1','B2','B3','B4','B5','C1','C2','C3','C4','C5']; bad=[]
    for r in P:
        q=await ev("""(r)=>{MENU.length=0;mode='play';const l=LAMPP[r]||[12,12,0];S.F.introSeen=1;const t=performance.now();enterRoom(r,l[0],l[1],0);const a=performance.now();pausePrep();const b=performance.now();mode='play';load=null;pauseMenu();const c=performance.now();return [r,Math.round(a-t),Math.round(b-a),Math.round(c-b),pauseScene()[0],JSON.stringify(pauseScene()[1])]}""",r)
        await frame(20); t=await ev("(()=>{const a=performance.now();render();flip();return Math.round(performance.now()-a)})()")
        # keys: walk down through all six, then left and right
        seq=[]; 
        for k in range(6):
            seq.append(await ev("MENU[0].i")); await ev("(()=>{inp.p={down:1};menuTick();inp.p={};render();return 1})()")
        lr=await ev("(()=>{MENU[0].i=0;const o=[0];for(const d of ['right','right','left']){inp.p={[d]:1};menuTick();inp.p={};render();o.push(MENU[0].i)}return o})()")
        # mouse: point at the middle of every word
        hit=await ev("""(()=>{const o=[];for(let k=0;k<6;k++){render();const p=VISTA.live.st.proj(VISTA.S.words[k].mid());p[0]/=VISTA.live.res;p[1]/=VISTA.live.res;inp.mx=p[0]+1;inp.my=p[1]+1;inp.mv=9;MENU[0].age=20;for(let i=0;i<3;i++){step();render()}o.push([MENU[0].i,Math.round(p[0]),Math.round(p[1])])}inp.mv=0;return o})()""")
        ok=[h[0] for h in hit]==list(range(6)) and seq==list(range(6)); inside=all(8<h[1]<474 and 6<h[2]<266 for h in hit)
        if not ok or not inside: bad.append((r,seq,hit))
        print(q,'draw',t,'ms lr',lr,'ok' if ok and inside else 'CHECK',flush=True)
    print('BAD',bad)
    # submenus over the scene, back again, options items, quit to title
    await ev("(()=>{MENU.length=0;enterRoom('A1',...LAMPP.A1);mode='play';pauseMenu();return 1})()"); await frame(30)
    for i,n in ((1,'journal'),(3,'options'),(4,'controls')):
        await ev("(i)=>{MENU[0].items[i].fn();return 1}",i); await frame(3); await pg.screenshot(path=f'/tmp/pm_{n}.png'); print(n,await ev("[MENU.length,sceneUp()]")); 
        if n=='options': print(await ev("MENU[1].items.map(i=>i.label)"))
        if n=='journal':
            await ev("(()=>{inp.p={right:1};menuTick();inp.p={};return 1})()"); print('turn page',await ev("[MENU.length,sceneUp()]"))
        await ev("(()=>{inp.p={back:1};menuTick();inp.p={};return 1})()"); print(' back',await ev("[MENU.length,sceneUp()]"))
    await ev("(()=>{MENU[0].items[0].fn();return 1})()"); await frame(2); print('resume',await ev("[MENU.length,mode,sceneOn]"))
    await ev("(()=>{pauseMenu();return 1})()"); await frame(3); await ev("(()=>{MENU[0].items[5].fn();return 1})()"); await frame(30); print('quit',await ev("[MENU.length,mode,sceneOn,VISTA.live.key.slice(0,12)]"))
asyncio.run(session(f,1440,810))
