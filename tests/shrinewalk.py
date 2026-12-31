import asyncio
from run import session
from PIL import Image
# the shrine door: walk straight in, come back out, dodge in, fight beside it, and the hollow wall next to it still works
GO="""(x,y,yaw)=>{MENU.length=0;cine=null;load=null;S=NEW();S.F={introSeen:1,ox:1,kite:1,smith:1,trial:1};for(const k in ROOMN)S.met['r'+k]=1;S.seen.tut=1;killed={};enterRoom('C4',x,y,yaw);mode='play';foes=[];spawnFoes=()=>{};camps=[];pop=null;pops=[];actors=actors.filter(a=>0);}"""
async def f(pg,shot,errs):
    await pg.evaluate("TEST.hold=1"); await pg.evaluate("window.GO_="+GO)
    print(await pg.evaluate("""()=>{const o=[];const walk=(dx,dy,n)=>{let k=0;const a=[];while(k++<n&&mode==='play'){BOT.steer(pl.x+dx,pl.y+dy);step();if(k%15===0)a.push(pl.x.toFixed(1)+':'+shrO.toFixed(1));}inp.ax=[0,0];return k+' ticks '+a.join(' ');};
      GO_(7,10,3.14);o.push('walk in: '+walk(-1,0,400)+' > '+(load&&load.to));for(let i=0;i<400&&room!=='C5';i++)step();for(let i=0;i<120;i++)step();o.push('  arrives '+room+' '+pl.x.toFixed(1)+','+pl.y.toFixed(1)+' '+mode);
      if(mode==='cine')endCine();foes=[];boss=null;R.gt&&(R.gt.off=true);trigs=[];const k0=walk(1,0,500);o.push('walk back: '+k0.slice(0,12)+' > '+(load&&load.to));for(let i=0;i<400&&room!=='C4';i++)step();for(let i=0;i<60;i++)step();foes=[];o.push('  arrives '+room+' '+pl.x.toFixed(1)+','+pl.y.toFixed(1)+' '+mode+' doors '+shrO.toFixed(2));for(let i=0;i<200;i++)step();o.push('  standing there 200 ticks: '+room+' '+mode);walk(1,0,120);for(let i=0;i<60;i++)step();o.push('  walked off: doors '+shrO.toFixed(2)+' at '+pl.x.toFixed(1));
      for(const y of [8.9,9.4,10.6,11.1]){GO_(4,y,3.14);const r=walk(-1,0,260);o.push('from y '+y+': '+(load?'in':'NOT IN '+pl.x.toFixed(2)+','+pl.y.toFixed(2)));}
      GO_(3,10,3.14);BOT.steer(pl.x-1,pl.y);inp.q.dodge=1;for(let i=0;i<40&&!load;i++){BOT.steer(pl.x-1,pl.y);step();}inp.ax=[0,0];o.push('dodge in: '+(load?'in':'no'));
      GO_(1.5,10,3.14);const f=mkFoe('walker',3.2,10,{});foes=[f];for(let i=0;i<30;i++){f.st='move';step();}let n=0;for(let i=0;i<240&&!load;i++){f.hp=f.max;pl.hp=maxHP();pl.yaw=3.14;if(i%25===0)inp.q.atk=1;step();n++;}o.push('swinging at the threshold in a fight: '+(load?'carried off after '+n:'stays, x '+pl.x.toFixed(2)));
      return o.join('\\n')}"""))
    await pg.evaluate("""()=>{GO_(3.0,6.0,3.14);S.F.clue=1;for(let i=0;i<80;i++){foes=[];step();}pop=null;pops=[];camSnap=1;for(let i=0;i<5;i++){step();render();}flip()}"""); await pg.screenshot(path='/tmp/hw.png')
    print(await pg.evaluate("""()=>{pl.x=1.9;pl.y=6.5;pl.yaw=Math.PI;for(let q=0;q<9&&!S.F.hollow;q++){pl.st=99;pl.act=null;inp.q.atk=1;for(let i=0;i<40;i++){foes=[];step();}}inp.q.use=1;for(let i=0;i<60;i++)step();return 'hollow wall '+S.F.hollow+' wire '+S.F.wire}"""))
asyncio.run(session(f,1440,810))
