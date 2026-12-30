# B4: dying in the middle of the feast fight starts it again from the first wave, and the chest opens at the end
import asyncio
from run import session
async def f(pg,shot,errs):
    await pg.evaluate("TEST.hold=1")
    print(await pg.evaluate("""()=>{const o=[];MENU.length=0;cine=null;load=null;S=NEW();S.F={introSeen:1,ox:1};S.seen.tut=1;for(const k in ROOMN)S.met['r'+k]=1;for(const k of 'abcdefghijklmnopqrstuvwxyz')for(let i=0;i<40;i++)S.seen[k+i]=1;S.lamps.B4=1;S.lamp='B4';killed={};enterRoom('B4',...LAMPP.B4);mode='play';
     const go=()=>{pl.x=26.6;pl.y=-13;pl.gz=pl.z=R.hAt(pl.x,pl.y);const a=acts.find(a=>/curtain/.test(typeof a.label==='function'?a.label():a.label));return a&&(!a.on||a.on())?a:null;};const run=(n,k)=>{for(let i=0;i<n;i++){if(k)pl.hp=9999;step();}};
     const live=()=>foes.filter(f=>(f.id||'').startsWith('hall')&&!f.dead);const c=()=>camps.find(c=>c.id==='hall');
     for(let round=0;round<3;round++){let a=go();if(!a){o.push('no curtain act round '+round);break;}a.fn();run(140,1);const w1=live().length;if(round<2){for(const f of live())killFoe(f);run(200,1);const w2=live().length;o.push(['round',round,'wave1',w1,'wave2',w2,'n',c().n]);pl.hp=0;die();for(let i=0;i<900&&!(mode==='play'&&pl.hp>0&&!load);i++){if(mode==='cine')endCine();inp.p={use:1,atk:1};step();}run(40);o.push(['back',room,mode,'n',c().n,'left',live().length]);}
       else{for(let k=0;k<3;k++){o.push(['wave',k+1,live().length]);for(const f of live())killFoe(f);run(260,1);}o.push(['done',S.F.hall,'seal',S.F.sl_cSilk]);const b=go();o.push(['curtain act',!!b]);if(b){b.fn();run(200,1);}o.push([Object.keys(S.F).filter(k=>/feast|hall|curt|king/i.test(k))]);}}
     return o.map(x=>JSON.stringify(x)).join('\\n');}"""))
asyncio.run(session(f))
