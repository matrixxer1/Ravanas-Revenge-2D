import asyncio
from run import session,HERE
async def f(pg,shot,errs):
    ev=pg.evaluate; await ev("TEST.hold=1"); await ev(open(HERE/'bot2.js',encoding='utf-8').read())
    await ev("(()=>{MENU.length=0;cine=null;load=null;S=NEW();S.F={introSeen:1,ox:1};for(const k in ROOMN)S.met['r'+k]=1;S.lamps={A1:1,A4:1,C1:1};S.weps=['knife','hook','cleaver'];S.arms=['boat','mantle'];S.sups=['wake','oar'];S.shells=140;enterRoom('A1',6.6,13.4,-2.4);mode='play';card=null;BOT.st(20);render()})()")
    R="(()=>{for(let i=0;i<3;i++)step();render();flip();const m=MENU[MENU.length-1];return [m?m.items[m.i].id||m.items[m.i].label:null,S.wep,S.arm,S.sup,S.shells,S.heart,MENU.length,mode].join(' ')})()"
    async def key(*k):
        for q in k: await pg.keyboard.press(q); r=await ev(R)
        return r
    print('open', await key('KeyE'), await ev('BOT.st(70)'), await ev(R)); print('right', await key('ArrowRight')); print('equip hook', await key('KeyE')); print('locked leaf', await key('KeyD','KeyE')); print('cleaver', await key('KeyD','Enter'))
    print('down+E mantle', await key('KeyS','KeyE')); print('down', await key('KeyS')); print('to oar', await key('ArrowRight','Enter')); print('row 4', await key('KeyS')); print('left to edge/breath', await key('KeyA')); print('heart', await key('KeyA')); print('buy', await key('KeyE')); print('buy 2 (short of shells)', await key('KeyE','KeyE'))
    print('wrap', await key('KeyA')); print('travel', await key('KeyA','KeyE')); print('back out', await key('Escape'), '|', await key('Escape'))
    print('hero in the world wears', await ev("JSON.stringify([S.wep,S.arm,pl.kneel])"))
    # mouse
    await key('Escape'); await key('KeyE'); await ev('BOT.st(70)'); box=await ev("(()=>{const w=450<=W&&H>=246;return [W,H,VW,VH,innerWidth,innerHeight]})()"); 
    pos=await ev("""(()=>{const out={};const o=slot;const L=[];slot=(x,y,S,ic,q)=>{L.push([ic,x+S/2,y+S/2]);return o(x,y,S,ic,q)};render();slot=o;for(const [k,x,y] of L)out[k]=[(x-1)/VW*innerWidth,(y-1)/VH*innerHeight];return out})()""") 
    async def click(k): await pg.mouse.move(*pos[k]); await ev(R); await pg.mouse.click(*pos[k]); return await ev(R)
    print('mouse knife', await click('knife')); print('mouse boat', await click('boat')); print('mouse wake', await click('wake')); print('mouse locked reed', await click('reed')); print('mouse leave', await click('leave'))
    # pad
    PAD="(b)=>{const g={connected:true,buttons:Array.from({length:18},(_,i)=>({pressed:b.includes(i),value:0})),axes:[0,0]};navigator.getGamepads=()=>[g];pollPad();step();g.buttons.forEach(q=>q.pressed=false);pollPad();step();render();const m=MENU[MENU.length-1];return [m?m.items[m.i].id||m.items[m.i].label:null,S.wep,S.arm,S.sup,MENU.length,inp.dev].join(' ')}"
    await ev(PAD,[3]); await ev('BOT.st(70)'); print('pad open', await ev(R)); print('pad right, cross', await ev(PAD,[15]), '|', await ev(PAD,[0])); print('pad circle', await ev(PAD,[1]))
    # save and load again
    print('save keeps gear', await ev("(()=>{save();const s=readSave();return [s.wep,s.arm,s.sup,s.heart].join(' ')})()"))
    old=await ev("(()=>{const n=NEW();delete n.seen;n.F={introSeen:1};n.weps=['knife','hook'];n.wep='hook';localStorage.setItem('rr2d.save',JSON.stringify(n));const s=readSave();S=s;enterRoom('A1',6.6,13.4,-2.4);mode='play';lampMenu('A1');render();return [MENU[0].items[MENU[0].i].id,S.wep].join(' ')})()"); print('old save',old)
    # item card closes on use, does not also trigger the thing nearby
    print('card', await ev("(()=>{MENU.length=0;gain('Sluice Hook','Longer reach.');BOT.st(30);const a=!!card;inp.q.use=1;step();return [a,!!card,MENU.length]})()"))
    if errs: print(errs)
asyncio.run(session(f))
