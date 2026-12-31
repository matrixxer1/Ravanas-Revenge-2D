# every puzzle that used to lead nowhere: solve it by hand and check the outcome
import asyncio,sys
from run import *
from PIL import Image
SET="""(r,x,y,fl={},yaw=0)=>{MENU.length=0;cine=null;load=null;S=NEW();S.F={introSeen:1,...(r>'A5'?{ox:1}:{}),...(r>'B5'?{kite:1}:{}),...fl};S.seen.tut=1;for(const k in ROOMN)S.met['r'+k]=1;for(const k of 'abcdefghijklmnopqrstuvwxyz')for(let i=0;i<40;i++)S.seen[k+i]=1;S.seen.lp1=1;S.seen.ride=1;killed={};enterRoom(r,x,y,yaw);mode='play';foes=[];spawnFoes=()=>{};window.ST=n=>{for(let i=0;i<n;i++){if(card)BOT.tap('use');else if(MENU.length)MENU.length=0;step()}};window.NR=()=>{const n=near1();return n?(typeof n.label==='function'?n.label():n.label):null};window.US=()=>{BOT.tap('use');step();step()};ST(20);return NR()}"""
async def f(pg,shot,errs):
    ev=pg.evaluate; ims=[]
    async def pic(n):
        await ev("(()=>{AL=1;render();flip();return 1})()"); p=f'{HERE}/out/pz_{n}.png'; await pg.screenshot(path=p); ims.append(p)
    await ev("TEST.hold=1;1"); await ev(open(HERE/'bot2.js',encoding='utf-8').read())
    # 1 cord
    print('cord', await ev(f"({SET})('A1',8.8,12.6)")); print(await ev("(()=>{const a=S.shells;US();ST(4);const o=[S.F.cord];US();US();const l=[NR()];for(let i=0;i<3&&!S.F.cord;i++){US();ST(3)}ST(100);window.a0=a;return [o,S.F.cord,l,S.shells]})()")); await pic('cord1'); print(await ev("(()=>{ST(48);return coins.length})()")); await pic('cord2'); print(await ev("(()=>{ST(400);return [S.shells-a0,S.notes.map(n=>n.id+': '+n.body)]})()"))
    # again: no second bag
    print(await ev("(()=>{const a=S.shells;for(let i=0;i<4;i++){US();ST(3)}ST(400);return S.shells-a})()"))
    # 2 clay
    print('clay', await ev(f"({SET})('C4',3.4,7.6)")); await pic('clay0'); print(await ev("(()=>{US();ST(60);const c=R.cracks.find(c=>c.y===6.5);return [S.F.clue,c.done,NR()]})()")); await pic('clay1'); await ev("(()=>{ST(200);pl.x=2.1;pl.y=6.6;pl.yaw=Math.PI;camSnap=1;ST(10)})()"); await pic('clay2')
    print(await ev("(()=>{const o=[];for(let i=0;i<9&&!S.F.hollow;i++){pl.lock=null;pl.x=2.2;pl.y=6.6;BOT.steer(pl.x-1,pl.y);BOT.tap('atk');BOT.st(2);inp.ax=[0,0];BOT.st(38);o.push(S.F.hollow||0)}pop=null;ST(20);return [o,NR()]})()")); await pic('clay3'); print(await ev("(()=>{BOT.tap('use');for(let i=0;i<40;i++)step();return [S.F.wire,!!card,S.notes.map(n=>n.id+': '+n.body)]})()")); await pic('clay4'); print(await ev("(()=>{ST(60);pl.x=3.6;pl.y=7;ST(5);return NR()})()"))
    # 3 loom
    print('loom', await ev(f"({SET})('C3',9.6,14.6)")); print(await ev("(()=>{const o=[NR()];US();ST(40);ST(20);pl.x=10.6;pl.y=4.6;ST(4);o.push(NR());US();ST(40);pl.x=11.6;pl.y=10;ST(4);o.push(NR());BOT.tap('use');for(let i=0;i<44;i++)step();o.push(S.F.loom,!!card);return o})()")); await pic('loom1'); print(await ev("(()=>{let k=0;while(!S.seen.loomP&&k++<900)ST(1);ST(60);return [k,camT&&camT.t,room,pl.x,pl.y]})()")); await pic('loom2'); print(await ev("(()=>{ST(300);return [mode,camT,pl.x,pl.y,portals.map(p=>[p.to,!p.on||p.on()])]})()"))
    # 4 strip and threads
    print('strip', await ev(f"({SET})('C3',7.4,13.2)")); print(await ev("(()=>{US();ST(20);US();ST(20);return [S.F.strip,S.notes.map(n=>n.body)]})()")); await ev("(()=>{pl.x=-15;pl.y=6;camSnap=1;ST(20)})()"); await pic('strip')
    # 5 echoes
    print('echo', await ev(f"({SET})('C2',21,21)")); print(await ev("(()=>{const o=[],a=S.shells;R.ch.forEach((q,i)=>{const [x,y]=q.d[q.ok];pl.x=x;pl.y=y;pl.z=pl.gz=R.hAt(x,y);camSnap=1;ST(20);o.push([x,y,S.F['ech'+i]])});ST(60);window.a0=a;return o})()")); await pic('echo1'); print(await ev("(()=>{ST(500);const r=S.shells-a0;pl.x=6.6;pl.y=9.4;pl.z=pl.gz=R.hAt(6.6,9.4);camSnap=1;ST(20);return r})()")); await pic('echo2')
    # the false door marks, close
    # 6 notches
    print('notch', await ev(f"({SET})('C2',1.2,16.6)")); print(await ev("(()=>{US();for(let i=0;i<10;i++)step();return S.notes.map(n=>n.body)})()")); await pic('notch')
    # 7 scratches
    print('scratch', await ev(f"({SET})('B4',11.6,12.6)")); print(await ev("(()=>{US();for(let i=0;i<10;i++)step();return S.notes.map(n=>n.body)})()"))
    # 8 the Kite: is the chalk side really safe?
    print('kite', await ev("""()=>{const out={};for(const kn of [0,1])for(const safe of [0,1]){let hits=0,n=0;for(let b=0;b<3;b++)for(const q of [0,1.6,3.2,4.7]){MENU.length=0;cine=null;load=null;S=NEW();S.F={introSeen:1,ox:1};S.seen.tut=1;for(const k in ROOMN)S.met['r'+k]=1;for(const k of 'abcdefghijklmnopqrstuvwxyz')for(let i=0;i<40;i++)S.seen[k+i]=1;if(kn)S.notes.push({id:'scratch',title:'',body:''});killed={};enterRoom('B5',14,12,0);mode='play';trigs=[];const f=foes.find(f=>f.type==='kite'),[a,c]=R.shade_[b];f.x=clamp(a+Math.cos(q)*4.6,3.4,16.6);f.y=clamp(c+Math.sin(q)*4.6,3.2,20.8);go(f,'spread');const u=Math.atan2(c-f.y,a-f.x);pl.x=a+Math.cos(u)*(safe?1.95:-1.95);pl.y=c+Math.sin(u)*(safe?1.95:-1.95);if(!R.free(pl.x,pl.y,R.hAt(pl.x,pl.y)))continue;pl.z=pl.gz=R.hAt(pl.x,pl.y);const h=pl.hp;let k=0;while(k++<240&&f.st!=='hover'){step();if(card)card=null}n++;if(pl.hp<h)hits++;}out[(kn?'read':'unread')+(safe?' behind':' in front')]=hits+' of '+n+' hit'}return out}""".strip().join(['(',')()'])))
    print(await ev("""()=>{MENU.length=0;S=NEW();S.F={introSeen:1,ox:1};S.seen.tut=1;for(const k in ROOMN)S.met['r'+k]=1;S.notes.push({id:'scratch',title:'',body:''});killed={};enterRoom('B5',14,14.4,0);mode='play';trigs=[];pop=null;pops=[];const f=foes.find(f=>f.type==='kite');f.x=8.6;f.y=9.6;go(f,'spread');pl.x=13.9;pl.y=13.8;camSnap=1;for(let i=0;i<50;i++)step();return f.st}""".join(['(',')()']))); await pic('kite')
    # 9 Ravana: open time and damage with and without
    print('king', await ev("""()=>{const o=[];for(const [n,w] of [[0,0],[1,0],[0,1]]){MENU.length=0;cine=null;load=null;S=NEW();S.F={introSeen:1,ox:1,kite:1,mother:1,...(w?{wire:1}:{})};S.seen.tut=1;S.seen.mo5=1;for(const k in ROOMN)S.met['r'+k]=1;for(const k of 'abcdefghijklmnopqrstuvwxyz')for(let i=0;i<40;i++)S.seen[k+i]=1;if(n)S.notes.push({id:'tenth',title:'',body:''});killed={};enterRoom('C5',19,13,0);mode='play';startKing();for(let i=0;i<200;i++)step();const f=foes.find(f=>f.type==='king');f.hp=f.max*.3;f.ph_=3;f.x=13;f.y=13;go(f,'choir');pl.x=22;pl.y=13;let k=0;while(f.st==='choir'&&k++<1200){pl.hp=999;step()}const wt=f.wait;const h=f.hp;hurtFoe(f,20,0,{});const d=h-f.hp;let m=0;while(f.st==='open'&&m++<600){pl.hp=999;step()}o.push([n?'notches':w?'wire':'none','open '+m,'20 -> '+d])}return o}""".join(['(',')()'])))
    print(await ev("""()=>{const f=foes.find(f=>f.type==='king');go(f,'open');f.wait=400;f.x=13;f.y=13;pl.x=15.2;pl.y=14.4;pop=null;pops=[];camSnap=1;for(let i=0;i<40;i++){pl.hp=130;step()}return f.st}""".join(['(',')()']))); await pic('king')
    w=960; T=[Image.open(p).convert('RGB').resize((720,405)) for p in ims]; n=(len(T)+1)//2; im=Image.new('RGB',(1440,405*n)); [im.paste(t,(i%2*720,i//2*405)) for i,t in enumerate(T)]; im.save(f'{HERE}/out/pz.png'); print(len(T))
asyncio.run(session(f,1440,810))
