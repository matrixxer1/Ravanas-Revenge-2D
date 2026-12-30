import asyncio,sys,json
from run import session,HERE
# every villager can be spoken to, says every line in turn, the voice exists, and they take cover when a creature hunts nearby
async def f(pg,shot,errs):
    await pg.evaluate("TEST.hold=1"); await pg.evaluate(open(HERE/'bot2.js').read())
    for r in (sys.argv[1].split(',') if len(sys.argv)>1 else ['A1','A2','A3','A4','B1','B2','B3','B4']):
        for F in ({'introSeen':1},{'introSeen':1,'ox':1,**({'kite':1,'cist':1,'cutB2':1,'work':1,'pwom':1,'court':1,'crackB2':1} if r[0]=='B' else {})}):
            print(r,'after' if 'ox' in F else 'before',await pg.evaluate("""([r,F])=>{MENU.length=0;cine=null;load=null;S=NEW();S.F={...F};for(const k in ROOMN)S.met['r'+k]=1;killed={};enterRoom(r,...LAMPP[r]);mode='play';foes=[];const o=[],said=new Set();
              for(const a of acts.filter(a=>a.talk&&(!a.on||a.on()))){for(let k=0;k<3;k++){let spot=null;for(let i=0;i<16&&!spot;i++){const q=i/16*TAU,x=a.x+Math.cos(q)*1.15,y=a.y+Math.sin(q)*1.15;if(R.free(x,y,R.hAt(x,y)))spot=[x,y];}if(!spot){o.push('no room beside '+a.label());break;}pl.x=spot[0];pl.y=spot[1];pl.gz=pl.z=R.hAt(...spot);gsub=null;gq.length=0;card=null;inp.ax=[0,0];pl.act=null;const n=near1();if(n!==a){o.push((typeof a.label==='function'?a.label():a.label)+' hidden by '+(n?(typeof n.label==='function'?n.label():n.label):'nothing'));}a.fn();if(gsub)said.add(gsub.k);else o.push('silent '+(typeof a.label==='function'?a.label():a.label));for(let i=0;i<30;i++)step();while(MENU.length)closeMenu();}}
              const v=actors.find(a=>a.life&&a.T!==undefined&&a.job&&!a.seat&&!a.route);let sc='-';if(v){pl.x=v.x+2.5;pl.y=v.y;const q=mkFoe('crawler',v.x+2,v.y,{});q.st='move';foes.push(q);for(let i=0;i<20;i++){q.st='move';q.x=v.x+2;step();}sc=v.m+' scare '+v.scare;foes=[];}
              return [...said].join(' ')+' | '+sc+' | '+(o.join('; ')||'ok')}""",[r,F]))
    print(errs[:3])
if __name__=='__main__': asyncio.run(session(f))
