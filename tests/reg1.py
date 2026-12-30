import asyncio,sys,json
from run import session,HERE
# a whole Region 1 run through the real controls. opt.skip = main road only
R="""(diff,seed,opt)=>{ let s=seed; Math.random=()=>{s=(s*16807)%2147483647;return s/2147483647}; MENU.length=0; cine=null; load=null; const n=NEW(); n.diff=diff; S=n; const log=[],T=[]; HL.length=0; start(n); BOT.settle(); S.seen.tut=1;
 const mk=l=>T.push(l+' '+Math.round(S.time/60)+'s hp'+pl.hp+' d'+S.drinks+' sh'+S.shells+' ko'+S.deaths), chk=()=>{ if(mode==='defeat'||pl.hp<=0){log.push('DIED '+room+' '+HL.slice(-3).join('|'));BOT.settle();return 1;} };
 const g=(...a)=>{let r=BOT.go(...a),k=0; while(/^fight|timeout/.test(r)&&k++<3&&!chk())r=BOT.go(...a); if(r!=='ok'&&!r.startsWith('left:'))log.push(room+' '+a+' '+r); chk(); return r;}, P=(x,y)=>{const a=room;const r=BOT.portal(x,y); if(room===a)log.push('portal stuck '+a+' '+r+' '+[pl.gz.toFixed(2),pl.act&&pl.act.n,pl.st|0,JSON.stringify(BOT.path(x,y,.45).pts.slice(0,3)),foes.filter(f=>alive(f)&&dTo(f)<9).map(f=>f.type+' '+f.st+' '+f.x.toFixed(1)+','+f.y.toFixed(1)),R.cols.filter(c=>!c.off&&hyp(c.x-pl.x,c.y-pl.y)<1.5).map(c=>[c.x,c.y,c.x1,c.y1,c.r].join())].join(' ; ')); chk(); return r;}, use=()=>{BOT.use();BOT.st(40);if(card&&card.k==='item'){BOT.tap('use');BOT.st(3);}while(MENU.length)closeMenu();}, rest=()=>{BOT.use();BOT.st(70); const ok=MENU.length>0; if(!ok)log.push('no lamp menu '+room+' '+(near1()&&near1().label)); while(S.free>0||S.shells>=40+20*(S.n+1)&&S.heart+S.breath+S.edge<9){ if(S.free>0)S.free--; else {S.shells-=40+20*(S.n+1);S.n++;} const k=S.heart<=S.edge?'heart':'edge'; S[S[k]<3?k:'breath']++; } while(MENU.length)closeMenu(); pl.hp=maxHP(); BOT.st(30);}, need=(c,m)=>{if(!c)log.push('MISSING '+m);};
 const chest=(x,y,f)=>{const M={cBone:'isle',cHook:'store',cBbell:'kilns',cSpear:'heron',cThread:'east',cHusk:'under',cOil:'pans',reed:'floor'};BOT.fight();g(x,y,2400,1.2);{const c=camps.find(c=>c.id===M[f]);let k=0;const r0=room;while(c&&room===r0&&!campDone(c)&&k++<18&&pl.hp>0){BOT.fight(4000);BOT.st(45);const h=campHome(c);const q=(c.live||[]).concat(foes.filter(f=>c.of.includes(f.id))).find(f=>alive(f));if(q)BOT.go(q.x,q.y,900,2);else if(hyp(pl.x-h[0],pl.y-h[1])>8)BOT.go(h[0],h[1],900,3);}if(c&&!campDone(c))log.push('camp '+c.id+' '+c.n+'/'+c.w.length);g(x,y,2400,1.2);}BOT.fight();g(x,y,2400,1.2);use();if(!S.F[f]){BOT.fight();g(x,y,2400,1.1);use();}need(S.F[f],f);};
 // A1
 g(7,8.5);g(7,5.5);BOT.fight();g(7,3);BOT.fight();
 if(!opt.skip){ chest(-13.4,-21.2,'cBone');for(let i=0;i<4&&!S.F.oA1;i++){g(28.2,1.6,3600,1.1);BOT.fight();use();BOT.fight();}need(S.F.oA1,'oil A1');S.shells=max(S.shells,12);for(let i=0;i<4&&!S.F.cSeed;i++){g(20.4,22.9,4800,1.2);BOT.fight();S.shells=max(S.shells,12);use();BOT.fight();}need(S.F.cSeed,'cSeed');g(7,12,3600); }
 mk('A1');P(6.6,-32.8);
 // A2
 g(12.4,32.2,3600,.35);rest();
 if(!opt.skip){ chest(-17.8,48.6,'cHook');if(S.F.cHook)S.wep='hook';chest(35.4,53.0,'cBbell');g(12.4,32.2,4800,.35);rest();g(27.5,11.0,4800,.5);BOT.fight();let k=0;while(!S.F.crackA2&&k++<8){pl.yaw=-1.57;inp.ax=[0,0];pl.lock=null;BOT.tap('atk');BOT.st(40);}need(S.F.crackA2,'crack');g(27.5,2.5);BOT.fight(9000);need(S.F.tender,'tender');BOT.st(40);if(card)BOT.tap('use');need(S.sups.includes('still')&&S.sup==='still','still water '+S.sup); }
 g(12.4,32.2,4800,.35);rest();g(9,20);BOT.fight();g(9,11.8);BOT.fight();g(6.2,7.6);inp.held.add('KeyE');BOT.st(75);inp.held.delete('KeyE');BOT.st(420);need(S.F.towerOpen,'tower');mk('A2');P(6,-14);
 // A3
 if(!opt.skip){ g(9.8,48.2,4800,.35);rest();chest(-16.0,25,'cSpear');for(let i=0;i<4&&!S.F.oA3;i++){g(42,17.2,6000,1.1);BOT.fight();use();BOT.fight();}need(S.F.oA3,'oil A3');chest(33.8,-8.6,'cThread');g(29.2,-8.8,2400,.8);use();need(S.F.plank3,'plank3');BOT.st(120); }
 else { for(const [x,y] of [[23.2,24],[23.2,14.7],[14.7,14.7],[14.7,23.2],[6.2,23.2],[6.2,14.7],[6.2,6.2],[6.8,1.2]])g(x,y); BOT.st(90); }
 mk('A3');P(17,-19);
 // A4
 g(11.2,19.8,3600,.5);rest();if(!opt.skip){ chest(16.2,16.6,'cHusk');g(11.2,19.8,3600,.5);rest();chest(30.6,-11.8,'cOil');for(let i=0;i<4&&!S.F.oA4;i++){g(-2.8,-10.2,3600,1.1);BOT.fight();use();BOT.fight();}need(S.F.oA4,'oil A4');g(11.2,19.8,4800,.5);rest(); }
 mk('A4');P(9.6,-22.8);if(opt.sup)S.sup=opt.sup;
 // A5
 g(4.6,12);BOT.st(140);let k=0;const b0=S.time,h0=pl.hp;let ru=0;while(!S.F.ox&&k++<30000&&mode!=='defeat'){if(boss)BOT.duel(boss);else g(6,12);if(opt.time&&boss&&S.sup==='still'&&S.charge>=100&&['draw','surge'].includes(boss.st)&&!pl.act){BOT.tap('super');}step();if(boss&&boss.ruin>0&&!ru){ru=1;}}
 T.push('ox '+(S.F.ox?'won':'lost')+' '+((S.time-b0)/60).toFixed(0)+'s hp'+pl.hp+' ruin'+ru);{let k=0;while(k++<6000&&(mode!=='play'||endT>0)){if(mode==='cine')endCine();step();}while(MENU.length)closeMenu();BOT.st(30);}if(S.F.ox){BOT.st(200);if(card)BOT.tap('use');P(12,3.9);BOT.st(80);need(room==='B1','B1 '+room);}
 return JSON.stringify({diff,T,log,room,deaths:S.deaths,dmg:S.dmgTaken,weps:S.weps,arms:S.arms,sups:S.sups,charms:S.charms,worn:S.worn,notes:S.notes.length}); }"""
async def f(pg,shot,errs):
    await pg.evaluate("TEST.hold=1"); await pg.evaluate(open(HERE/'bot2.js').read())
    opt=json.loads(sys.argv[2]) if len(sys.argv)>2 else {}
    for d in [int(x) for x in (sys.argv[1] if len(sys.argv)>1 else '1').split(',')]:
        r=json.loads(await pg.evaluate(f"({R})({d},{opt.get('seed',7)},{json.dumps(opt)})"))
        for k,v in r.items():
            if k in('T','log'): print(k); [print('   ',x) for x in v]
            else: print(k,v)
        if errs: print(errs[:3]); break
if __name__=='__main__': asyncio.run(session(f))
