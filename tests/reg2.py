import asyncio
from run import session,HERE
ALL="{ox:1,introSeen:1,tender:1,crackA2:1,crackB2:1,crackC4:1,plank3:1,towerOpen:1,reedGate:1,plank:1,shutter:1,ladder:1,nozzle:1,captain:1,yard:1,wall:1,oar:1,leaf:1,leafDoor:1,hoist:1,kite:1,ech0:1,ech1:1,ech2:1,loom:1,smith:1,clue:1,trial:1,mother:1,kingSeen:1,ending:1,dawn:1,cache2:1,reed:1,creditSeen:1}"
async def f(pg,shot,errs):
    ev=pg.evaluate
    await ev("TEST.hold=1"); await ev(open(HERE/'bot2.js',encoding='utf-8').read())
    setup="(F,room,x,y,yaw)=>{MENU.length=0;cine=null;load=null;mode='play';S=NEW();S.F=F;for(const k in ROOMN)S.met['r'+k]=1;S.lamps={A1:1,A4:1,B1:1,B4:1,C1:1,C4:1,C5:1};S.lamp='C4';killed={};enterRoom(room,x,y,yaw);pl.hp=maxHP();BOT.st(30);}"
    # 1 after dawn: every room loads, portals form one connected route both ways, no ordinary foes
    print('dawn rooms', await ev(f"(()=>{{const o=[];const su={setup};for(const r of Object.keys(ROOMN)){{const l={{A1:[7.9,13.6],A2:[10,51.6],A3:[24,60],A4:[8,41],A5:[-2,12],B1:[9,34],B2:[21,25.6],B3:[3.8,28],B4:[19.2,19.4],B5:[16.4,12],C1:[6,31],C2:[25,19],C3:[14.6,12],C4:[21,10],C5:[24.6,13]}}[r];su({ALL},r,...l,0);let u=0;for(let i=0;i<90;i++){{step();if(i%9===0)render();}}o.push(r+' foes '+foes.filter(f=>alive(f)&&!f.hide).map(f=>f.type)+' portals '+portals.filter(p=>!p.on||p.on()).map(p=>p.to));}}return o.join('\\n')}})()"))
    # 2 every open portal is reachable from every other entry in dawn state
    print('reach', await ev(f"""(()=>{{const o=[],su={setup};const ent={{}};for(const r of Object.keys(ROOMN)){{su({ALL},r,...(({{A1:[7.9,13.6],A2:[10,51.6],A3:[24,60],A4:[8,41],A5:[-2,12],B1:[9,34],B2:[21,25.6],B3:[3.8,28],B4:[19.2,19.4],B5:[16.4,12],C1:[6,31],C2:[25,19],C3:[14.6,12],C4:[21,10],C5:[24.6,13]}})[r]),0);for(const p of portals)if(!p.on||p.on())(ent[p.to]=ent[p.to]||[]).push([p.tx,p.ty,r]);}} for(const r in ent)for(const [x,y,from] of ent[r]){{su({ALL},r,x,y,0);for(const p of portals){{if(p.on&&!p.on())continue;const q=BOT.path(p.x,p.y,.8);if(!q.ok)o.push(r+' from '+from+' ('+x+','+y+') to '+p.to+' best '+q.best.toFixed(2));}}}} return o.join('\\n')||'all reachable'}})()"""))
    # 3 covered stair both ways
    print('stair', await ev(f"(()=>{{const su={setup};su({ALL},'C3',12,10,0);const a=BOT.portal(20.8,5);const b=room;const c=BOT.portal(9.9,34);return [a,b,c,room]}})()"))
    # 4 loom solved live, then stairs open after its reload
    print('loom', await ev(f"(()=>{{const F={ALL};F.loom=0;F.dawn=0;const su={setup};su(F,'C3',12,12,0);foes=[];BOT.go(10.4,15.6,2400,.5);BOT.use();BOT.go(10.4,4.4,2400,.5);BOT.use();BOT.go(10.8,10,2400,.5);BOT.use();BOT.st(420);BOT.settle();const a=BOT.portal(20.8,5);return [S.F.loom,S.arms.join(),a,room]}})()"))
    # 5 death in C2 returns to lamp C4 and drops shells
    print('death', await ev(f"(()=>{{const F={ALL};F.dawn=0;F.ending=0;const su={setup};su(F,'C2',25,19,3);S.shells=77;S.lamp='C1';pl.hp=1;hitPl(50,{{kind:'x',x:20,y:19}});BOT.settle();return [room,S.pile&&S.pile.n,S.deaths,pl.hp,S.drinks,maxDr()]}})()"))
    # 6 quitting at the gap resumes there
    print('gap', await ev(f"(()=>{{const F={ALL};F.dawn=0;F.ending=0;F.pending=1;const su={setup};su(F,'C4',21,10,3);save();const s=readSave();start(s);BOT.settle();BOT.st(60);const k=foes.find(f=>f.gap);BOT.tap('atk');let n=0;while(n++<200&&mode==='play')step();return [room,!!k,mode,cine&&cine.id]}})()"))
    # 7 every replay from the pause menu returns to where he stood
    print('replay', await ev(f"(()=>{{const su={setup};const o=[];su({ALL},'B4',13.7,18.6,0);for(let i=0;i<SCN.length;i++){{replayMenu();MENU[MENU.length-1].items[i].fn();for(let k=0;k<120;k++){{step();if(k%20===0)render();}}const id=cine&&cine.id;endCine();o.push(id+':'+room+':'+mode+':'+S.F.dawn+':'+pl.x.toFixed(1));}}return o.join(' ')}})()"))
    # 8 king refight after ending is not possible; before ending leaving it is
    print('leave', await ev(f"(()=>{{const F={ALL};F.dawn=0;F.ending=0;const su={setup};su(F,'C5',12.9,13.6,3);BOT.use();const n=MENU.length;MENU[0].items[0].fn();BOT.st(20);const p=BOT.path(27.4,13,.6).ok;return [n,mode,p,portals.map(p=>!p.on||p.on())]}})()"))
    # 9 old save from build 2 (finished region 1)
    print('old', await ev("(()=>{const s=NEW();s.F={ox:1,introSeen:1,ladder:1,towerOpen:1,reedGate:1,plank:1,shutter:1};s.met={rA1:1,rA2:1,rA3:1,rA4:1,rA5:1};s.lamps={A1:1,A4:1};s.lamp='A4';s.goal='Go through the open gate, east to the red rock.';delete s.seen;LS.set('rr2d.save',JSON.stringify(s));const q=readSave();start(q);BOT.settle();return [room,S.goal,JSON.stringify(S.seen)]})()"))
    print('old2', await ev("(()=>{const a=BOT.go(18.6,1),b=BOT.portal(9.6,-22.8);BOT.settle();const c=BOT.portal(12,3.9);BOT.settle();return [a,b,c,room,S.goal]})()"))
    # 10 travel to every lamp
    print('lamps', await ev(f"(()=>{{const su={setup};const o=[];su({ALL},'A1',7.9,13.6,0);for(const k in LAMPP){{travel(lampAt_(k),...LAMPP[k]);BOT.settle();const n=near1();o.push(k+':'+room+':'+(n?(typeof n.label==='function'?n.label():n.label):'none')+':'+BOT.path(portals[0].x,portals[0].y,.8).ok);}}return o.join(' ')}})()"))
    print(errs[:4])
asyncio.run(session(f))
