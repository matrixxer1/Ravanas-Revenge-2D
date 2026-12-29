import asyncio,json
from run import session,HERE
from full2 import R as R2
R1="(diff,seed)=>{ let s=seed; Math.random=()=>{s=(s*16807)%2147483647;return s/2147483647}; MENU.length=0; const n=NEW(); n.diff=diff; S=n; const log=[]; start(n); BOT.settle(); const g=(...a)=>{const r=BOT.go(...a); if(r!=='ok'&&!r.startsWith('left:load'))log.push(room+' '+a+' '+r); if(mode==='defeat'||pl.hp<=0){log.push('died '+room);BOT.settle();}return r;}, P=(x,y)=>{const a=room;const r=BOT.portal(x,y); if(room===a&&!/END/.test(r))log.push('portal stuck '+a+' '+r); return r;};\n g(7,8.5);g(7,5.5);BOT.fight();g(7,3);BOT.fight();P(7.1,.4);g(9,16);g(9,11.8);BOT.fight();g(6.2,7.6);inp.held.add('KeyE');BOT.st(75);inp.held.delete('KeyE');BOT.st(420);P(9,-5.5);\n for(const [x,y] of [[23.2,24],[23.2,14.7],[14.7,14.7],[14.7,23.2],[6.2,23.2],[6.2,14.7],[6.2,6.2],[6.8,1.2]])g(x,y); BOT.st(90); P(6.9,-4.6);g(11,17.6);BOT.use();MENU.length=0;BOT.st(10); const pre=[pl.hp,S.shells,Math.round(S.time/60)]; g(13.8,16);g(13.8,7);P(19,7);g(4.6,12);BOT.st(140); let k=0; const b0=S.time; while(!S.F.ox&&k++<30000&&mode!=='defeat'){ if(boss)BOT.duel(boss);else g(6,12); step(); if(k%3===0&&0)render(); } const bt=((S.time-b0)/60).toFixed(0); const w=S.F.ox?'won':'lost'; BOT.settle(); if(S.F.ox){ BOT.st(200); P(12,3.9); BOT.st(80);} {let n=0;while(room==='A5'&&n++<3){BOT.st(60);BOT.settle();BOT.portal(12,3.9);}} return JSON.stringify({diff,room,pre,boss:w,bt,hp:pl.hp,dmg:S.dmgTaken,deaths:S.deaths,mode,log}); }"
async def f(pg,shot,errs):
    await pg.evaluate("TEST.hold=1"); await pg.evaluate(open(HERE/'bot2.js',encoding='utf-8').read())
    for d in (0,1,2):
        a=json.loads(await pg.evaluate(f"({R1})({d},7)")); print(d,'R1',a['room'],a['boss'],a['deaths'])
        await pg.evaluate("save();1")
        r=json.loads(await pg.evaluate(f"({R2})({d},7,"+json.dumps({"cont":1,"wep":"cleaver"})+")")); print('  rest',r.get('room'),r.get('goal'),'deaths',r.get('deaths'),'log',r['log'],'notes',r.get('notes'),r['T'][-1])
    print(await pg.evaluate("JSON.stringify([S.F,Object.keys(S.lamps),S.weps,S.arms,S.sups,S.time/3600])"))
if __name__=="__main__": asyncio.run(session(f))
