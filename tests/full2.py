import asyncio,sys,json
from run import session,HERE
# from the first garden to the last cut, through the real input layer
R="""(diff,seed,opt)=>{ let s=seed; Math.random=()=>{s=(s*16807)%2147483647;return s/2147483647}; MENU.length=0; cine=null; load=null; const n=NEW(); n.diff=diff; if(!opt.cont)S=n; if(!opt.cont){ S.F={introSeen:1,ox:1}; for(const k of ['A1','A2','A3','A4','A5'])S.met['r'+k]=1; S.lamps={A1:1,A4:1}; S.lamp='A4'; S.sups=['wake']; S.weps=['knife','hook']; S.wep='hook'; S.shells=200; S.heart=1; S.edge=1; S.breath=0; S.n=2; killed={}; enterRoom('B1',9,34.4,-1.57); mode='play'; pl.hp=maxHP(); } const log=[],T=[]; HL.length=0;
 const mk=(l)=>T.push(l+' '+Math.round(S.time/60)+'s hp'+pl.hp+' d'+S.drinks+' sh'+S.shells);
 const chk=()=>{ if(mode==='defeat'||pl.hp<=0){log.push('DIED '+room+' '+HL.slice(-3).join('|'));BOT.settle();return 1;} };
 const g=(...a)=>{let r=BOT.go(...a),k=0; while(/^fight|timeout/.test(r)&&k++<3&&!chk())r=BOT.go(...a); if(r!=='ok'&&!r.startsWith('left:'))log.push(room+' '+a+' '+r); chk(); return r;}, P=(x,y)=>{const a=room;const r=BOT.portal(x,y); if(room===a)log.push('portal stuck '+a+' '+r); chk(); return r;}, use=()=>{BOT.use();BOT.st(40);}, rest=()=>{use();BOT.st(30); const ok=MENU.length>0; if(!ok)log.push('no lamp menu '+room); while(S.shells>=40+20*(S.n+1)&&S.heart+S.breath+S.edge<9){ S.shells-=40+20*(S.n+1);S.n++; const k=S.heart<=S.edge?'heart':'edge'; S[S[k]<3?k:'breath']++; } while(MENU.length)closeMenu(); pl.hp=maxHP(); BOT.st(30);} , fin=()=>{let k=0;while(k++<6000&&(mode!=='play'||endT>0)){if(mode==='cine')endCine();step();}while(MENU.length)closeMenu();BOT.st(30);}, need=(c,m)=>{if(!c)log.push('MISSING '+m);};
 const brk=(yw,fl)=>{let k=0;while(!S.F[fl]&&k++<10){pl.lock=null;BOT.steer(pl.x+Math.cos(yw),pl.y+Math.sin(yw));BOT.tap('atk');BOT.st(2);inp.ax=[0,0];BOT.st(38);}need(S.F[fl],fl);BOT.st(30);};
 // B1
 g(12.2,33);rest();g(9,24);BOT.fight();g(9,14);BOT.fight();g(6.45,12.2,2400,.5);use();need(S.F.nozzle,'nozzle');g(9,4);BOT.fight();g(4.4,3.6);BOT.fight();mk('B1');P(5.9,-.9);
 // B2
 g(21,18);BOT.fight();g(15.6,17.6);BOT.fight();g(9,18);BOT.fight();if(!opt.skip){g(25.4,10.6,2400,1.2);use();need(S.F.cMirror,'mirror chest '+pl.x.toFixed(1)+','+pl.y.toFixed(1));g(9,18);g(6.2,16.5,2400,.4);brk(1.57,'crackB2');g(6,18.6);use();BOT.st(80);BOT.fight();g(2,24);BOT.fight(9000);need(S.F.captain,'captain');BOT.st(40);if(card)BOT.tap('use');need(S.sup==='image','image '+S.sup);g(-1,25.8,2400,.35);use();need(S.F.yard,'yard');BOT.st(60);g(4.4,21.8,2400,.4);use();BOT.st(120);need(pl.gz>2,'back up ladder '+pl.gz+' '+pl.x+','+pl.y);} g(6.2,10);g(5.4,2.6);BOT.fight();mk('B2');P(4.4,-1.1);
 // B3
 g(3.6,17);g(3.6,13.6);fin();need(S.F.wall,'wall');if(!opt.skip){g(5.5,10.3,2400,.35);BOT.tap('use');BOT.st(20);BOT.tap('use');BOT.st(20);g(5.5,7.9,2400,.35);BOT.tap('use');BOT.st(60);need(S.F.oar,'oar');} mk('B3');g(3.9,4);P(3.9,1.05);
 // B4
 g(14.6,17.6);rest();if(!opt.skip){g(16.4,15,2400,.5);BOT.st(30);need(S.F.leafDoor,'plate');g(17.6,3.9,2400,.5);use();need(S.F.leaf,'leaf');g(17.8,20.6);use();need(S.F.hoist,'hoist');use();BOT.settle();need(room==='B1','hoist down '+room);g(18.2,12);use();BOT.settle();need(room==='B4','hoist up '+room);} g(13,12);BOT.fight();mk('B4');P(2.6,12);
 // B5
 g(14,12);T.push(BOT.boss('kite'));if(chk())return JSON.stringify({diff,T,log,room});fin();need(S.F.kite,'kite');need(room==='B5','B5 after '+room);mk('B5');P(10,.2);
 // C1
 g(7.4,30.6);rest();g(6,26);g(6,20);BOT.fight();g(6,14);BOT.st(200);g(6,8);BOT.fight();mk('C1');P(2.6,.5);
 // C2
 if(!R.ch)return JSON.stringify({diff,T,log,room});const Q=R.ch; for(let i=0;i<3;i++){ const q=R.ch[i]; g(q.c[0]+.9,q.c[1]+1.2,2400,.6);BOT.fight();use();BOT.st(60);const d=q.d[q.ok];g(d[0],d[1],2400,.6);BOT.fight();} need(S.F.ech0&&S.F.ech1&&S.F.ech2,'arches '+JSON.stringify(S.F));mk('C2');P(-.8,17);
 // C3
 g(12,12);BOT.fight();g(10.4,15.6,2400,.5);BOT.fight();if(!opt.skip){use();g(10.4,4.4,2400,.5);use();g(10.8,10,2400,.5);BOT.fight();use();need(S.F.loom,'loom');BOT.st(300);BOT.settle();} mk('C3');P(4.8,-1.6);
 // C4
 g(19.8,13);rest();g(17,9);BOT.fight();if(!opt.skip){g(21.6,2.4,2400,1.2);BOT.fight();use();need(S.F.cCleaver,'cleaver chest');g(8,1.9,2400,.4);BOT.fight();brk(-1.57,'crackC4');g(8,-6.5);BOT.fight(9000);need(S.F.smith,'smith');BOT.st(40);if(card)BOT.tap('use');need(S.sup==='silence','silence '+S.sup);g(5.7,6.0,2400,.5);use();need(S.F.clue,'clue');} g(1.6,13.4);use();mk('C4');if(opt.sup)S.sup=opt.sup;P(-.9,10);
 // C5
 g(21,13);fin();T.push(BOT.boss('mother'));if(chk())return JSON.stringify({diff,T,log,room});fin();need(S.F.mother,'mother');mk('C5');g(14.4,12.6);rest();S.wep=opt.wep||S.wep;g(12.9,13.2,2400,.5);use();need(MENU.length>0,'bell menu');if(MENU.length){MENU[0].items[1].fn();} fin();need(boss&&boss.type==='king','king '+mode);T.push(BOT.boss('king'));if(chk())return JSON.stringify({diff,T,log,room});BOT.st(60);BOT.tap('atk');let k=0;while(k++<400&&mode==='play'){if(k%50===0)BOT.tap('atk');step();}need(mode==='cine'&&cine.id==='count','ending '+mode);fin();need(S.F.ending,'ending flag');mk('END');
 return JSON.stringify({diff,T,log,room,mode,lamp:S.lamp,dmg:S.dmgTaken,deaths:S.deaths,arms:S.arms,weps:S.weps,sups:S.sups,notes:S.notes.length,heart:S.heart,edge:S.edge,goal:S.goal}); }"""
async def f(pg,shot,errs):
    await pg.evaluate("TEST.hold=1"); await pg.evaluate(open(HERE/'bot2.js',encoding='utf-8').read())
    ds=[int(x) for x in (sys.argv[1] if len(sys.argv)>1 else '1').split(',')]; opt=json.loads(sys.argv[2]) if len(sys.argv)>2 else {}
    for d in ds:
        r=json.loads(await pg.evaluate(f"({R})({d},7,{json.dumps(opt)})"))
        for k,v in r.items():
            if k in('T','log'): print(k); [print('   ',x) for x in v]
            else: print(k,v)
        if errs: print(errs[:3]); break
if __name__=='__main__': asyncio.run(session(f))
