import sys
from run import *
from PIL import Image
async def f(pg,shot,errs):
    ev=pg.evaluate; await ev(open(HERE/'bot2.js').read()); await ev("TEST.hold=1;1"); ims=[]
    async def pic():
        await ev("AL=1;for(let i=0;i<12;i++)render();flip();1"); await pg.screenshot(path='out_s.png'); ims.append(Image.open('out_s.png').convert('RGB').resize((960,540)))
    await ev("""()=>{window.SET=()=>{MENU.length=0;cine=null;load=null;S=NEW();S.F={introSeen:1,ox:1,kite:1,mother:1,trial:1,kingSeen:1,ending:1,creditSeen:1,dawn:1,loom:1,tender:1,captain:1,smith:1,weaver:1};for(const k in ROOMN)S.met['r'+k]=1;S.seen.tut=1;for(const k of 'abcdefghijklmnopqrstuvwxyz')for(let i=0;i<40;i++)S.seen[k+i]=1;S.shells=777;S.lamp='C5';S.diff=1;killed={};enterRoom('C5',12,12,-2.3);mode='play'};SET();for(let i=0;i<130;i++)step()}""")
    await pic()
    await ev("pl.x=9.9;pl.y=9.9;for(let i=0;i<260;i++)step();1"); await pic()
    print(await ev("inp.near?inp.near.label:(typeof nearAct!=='undefined'?String(nearAct&&nearAct.label):'?')"))
    await ev("S.seen.re_ox0=S.seen.re_ox1=S.seen.re_king2=S.seen.re_kite1=1;agnMenu();step();1"); await pic()
    for k in ['ox','kite','mother','king','tender','captain','weaver','smith']:
        print(k,await ev("""(k)=>{MENU.length=0;SET();for(let i=0;i<20;i++)step();const S0=JSON.stringify(S);const q=AGB.find(q=>q[0]===k);agnGo(q,2);let n=0;while((load||mode==='load')&&n++<100)step();for(let i=0;i<150;i++){pl.inv=99;step()}const o=foes.find(f=>f.type===k);const r=[room,o?o.st+' '+o.hp+' '+hyp(o.x-pl.x,o.y-pl.y).toFixed(1):'NONE','diff '+S.diff,'free '+R.free(pl.x,pl.y,pl.gz),foes.length+' foes',mode];window.S0=S0;return r}""",k)); await pic()
        print('   ',await ev("""(k)=>{const o=foes.find(f=>f.type===k);if(!o)return 'no';let n=0;while(AGN&&n++<4000){pl.inv=99;if(o.st==='sleep')go(o,'move');if(k==='king'&&n===5){o.hp=1;}if(!o.dead&&n>10){if(k==='king'){if(!o.gap&&!o.cutT)hurtFoe(o,99999,0,{});else if(!o.cutT){o.gapT=200;inp.q.atk=1}}else hurtFoe(o,99999,0,{})}step()}let m=0;while((load||mode!=='play')&&m++<300)step();const a=JSON.parse(S0),b=JSON.parse(JSON.stringify(S));const d=[];const cmp=(x,y,p)=>{for(const j of new Set([...Object.keys(x||{}),...Object.keys(y||{})])){const u=x&&x[j],v=y&&y[j];if(typeof u==='object'&&typeof v==='object')cmp(u,v,p+'.'+j);else if(u!==v)d.push(p+'.'+j+' '+u+'>'+v)}};cmp(a,b,'S');return [n,room,mode,!!AGN,S.shells,d.join(' | ')]}""",k))
    print('defeat',await ev("""()=>{MENU.length=0;SET();for(let i=0;i<20;i++)step();agnGo(AGB[0],0);let n=0;while((load||mode==='load')&&n++<100)step();for(let i=0;i<60;i++)step();pl.hp=0;die();n=0;while(AGN&&n++<900)step();while((load||mode!=='play')&&n++<1200)step();return [room,mode,S.shells,S.deaths,S.diff,pl.hp,S.pile]}"""))
    s=Image.new('RGB',(1920,540*(-(-len(ims)//2)))); [s.paste(m,((i%2)*960,(i//2)*540)) for i,m in enumerate(ims)]; s.save('out_ag.png')
asyncio.run(session(f,1440,810))
