import asyncio,json
from run import session,HERE
# dialogue that waits: nothing moves on without a press, every line is shown, two presses per line at most, no line lost
JS="""([id,at,adv,speed,press])=>{OPT.adv=adv;OPT.speed=speed;MENU.length=0;cine=null;S=NEW();S.F={introSeen:1,ox:1,kite:1,mother:1};if(at)enterRoom(...at);const seen=[];let fin=0,held=0,n=0,wait=0,lines={};const pv=playVoice;playVoice=(k,o)=>{seen.push(k);};playCine(id,()=>{fin=1;},id==='look'?'A1':id==='wall'?[3.6,15]:undefined);
 let last=null,t0=0;for(;n<200000&&!fin;n++){inp.q={};const s=cine.sub;if(s!==last){if(last)lines[last.k]=+(last.t).toFixed(1);last=s;t0=n;}if(holding(cine)){held++;}
  if(press&&holding(cine)&&++wait>30){inp.q.click=1;wait=0;}
  step();if(n%60===0)render();}
 if(last)lines[last.k]=+last.t.toFixed(1);playVoice=pv;return {id,fin,sec:Math.round(n/60),held:Math.round(held/60),n:seen.length,lines};}"""
A={'tale':None,'cross':None,'voice':None,'mouth':['A5',9,15.4,0],'wall':['B3',3.6,15.0,-1.57],'maker':['B5',12.2,14.6,-2.3],'refuse':['C5',21.4,13,3.14],'revision':['C5',15,13,3.14],'count':['C5',15,13,3.14],'look':['A1',7,14,0]}
async def f(pg,shot,errs):
    await pg.evaluate("TEST.hold=1"); 
    for id,at in A.items():
        a=await pg.evaluate(JS,[id,at,1,1,1]); b=await pg.evaluate(JS,[id,at,0,1,0]); c=await pg.evaluate(JS,[id,at,0,0,0])
        print(id,'click: done',a['fin'],a['sec'],'s,',a['n'],'lines | by itself',b['fin'],b['sec'],'s,',b['n'],'| slow',c['sec'],'s | shortest', sorted((v,k) for k,v in b['lines'].items())[:3], 'same lines',list(a['lines'])==list(b['lines']))
        if errs: print('ERR',errs[-1][:300]); errs.clear()
    s=await pg.evaluate(JS.replace('n<200000','n<9000'),['cross',None,1,1,0]); print('no press for 150 s: done',s['fin'],'lines shown',s['n'])
asyncio.run(session(f))
