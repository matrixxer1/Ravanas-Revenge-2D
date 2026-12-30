import asyncio
from run import session
# from every lamp: dying, quitting and continuing, and the travel page all bring you back to the right one
async def f(pg,shot,errs):
    await pg.evaluate("TEST.hold=1")
    print(await pg.evaluate("""()=>{const o=[];for(const k in LAMPP){MENU.length=0;cine=null;load=null;S=NEW();S.F={introSeen:1,ox:1};S.seen.tut=1;for(const q in ROOMN)S.met['r'+q]=1;for(const q in LAMPP)S.lamps[q]=1;killed={};enterRoom(lampAt_(k),...LAMPP[k],0);mode='play';rest(k);while(MENU.length)closeMenu();const at=()=>room+(hyp(pl.x-LAMPP[k][0],pl.y-LAMPP[k][1])<1.2?' ok':' WRONG '+pl.x.toFixed(1)+','+pl.y.toFixed(1));pl.inv=0;pl.act=null;pl.hp=1;hitPl(999,{kind:'x',x:pl.x+1,y:pl.y});BOT.settle();const a=at();
      save();const s=readSave();MENU.length=0;titleMenu();MENU.length=0;start(s);BOT.settle();const b=at();
      const from=k==='A1'?'A4':'A1';enterRoom(from,...LAMPP[from],0);mode='play';lampMenu(from);const m=MENU[0];m.show(SLOTS.findIndex(q=>q.k==='t'),1);m.items.find(q=>q.id===k).fn();BOT.settle();o.push(k+' died: '+a+' | continue: '+b+' | travel: '+at());}return o.join('\\n')}"""))
asyncio.run(session(f))
