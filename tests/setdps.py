import asyncio
from run import session
J="""([k,on,n,boss,hv])=>{MENU.length=0;cine=null;load=null;S=NEW();S.F={introSeen:1,ox:1,kite:1};S.seen.tut=1;for(const q of ['lp1','s33','s37','b1','b2','rip','hide','mask','set_'+k])S.seen[q]=1;for(const r in ROOMN)S.met['r'+r]=1;S.weps=Object.keys(WEP);S.arms=Object.keys(ARM);S.wep=SETS[k].w;S.arm=on?SETS[k].a:'crest';killed={};enterRoom('C2',12,37.4,.5);mode='play';actors=[];foes=[];camps=[];trigs=[];
 const D={};for(let i=0;i<n;i++){const a=.5+(i-(n-1)/2)*.9,f=mkFoe('walker',pl.x+Math.cos(a)*1.5,pl.y+Math.sin(a)*1.5,{});f.def={...f.def,sp:0,tick:null,elite:boss?1:0,boss:0};f.hp=f.max=1e6;f.pmax=1e9;f.st='rec';f.wait=1e9;f.x9=f.x;f.y9=f.y;foes.push(f);}
 if(k==='face'&&on){for(let i=0;i<3;i++){SX=SX||SX0();}for(let i=0;i<3;i++)step();for(let i=0;i<3;i++)faceWake();}
 let hits=0,nh=0;const T=60*30;for(let i=0;i<T;i++){pl.hp=maxHP();pl.st=maxSt();for(const f of foes){f.x=f.x9;f.y=f.y9;f.gz=R.hAt(f.x,f.y);f.st='rec';f.wait=1e9;f.t=0;f.pmax=1e9;f.def.elite=boss?1:0;}pl.x=12;pl.y=37.4;pl.yaw=.5;
  if(!pl.act||(pl.act.n==='atk'&&!pl.buf)){const want=hv&&(k==='bell'?SX&&SX.sig>=10&&on:k==='thread'?(pl.act&&pl.act.i===4)||(SX&&SX.th.length&&SX.th[0].n>=4):k==='dance'?0:0);if(k==='dance'&&hv&&(!pl.act||pl.act.i===4)&&i-nh>60&&!pl.act){pl.buf=['dodge',12];nh=i;}else pl.buf=[want?'heavy':'atk',12];}
  step();}
 return foes.map(f=>Math.round((1e6-f.hp)/30));}"""
async def f(pg,shot,errs):
    await pg.evaluate("TEST.hold=1")
    for k in ['dance','storm','thread','face','bell']:
        o=[]
        for (on,hv) in [(0,0),(1,0),(1,1)]:
            o.append([await pg.evaluate(J,[k,on,1,1,hv]),await pg.evaluate(J,[k,on,3,0,hv])])
        print(k,'alone',o[0],'pair',o[1],'pair used well',o[2],errs[-1:])
asyncio.run(session(f,1440,810))
