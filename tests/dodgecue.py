from run import *
async def f(pg,shot,errs):
    ev=pg.evaluate; await ev("TEST.hold=1;1")
    await ev("""()=>{window.LOG=[];const c0=cueAt;cueAt=(x,y,n)=>{LOG.push(['cue',LT,n]);c0(x,y,n)};const h0=hitPl;const pd0=scap;scap=(...a)=>{if(a[0]==='Perfect dodge')LOG.push(['perfect',LT,'timed']);return pd0(...a)};hitPl=(d,o)=>{const r=h0(d,o);if(r!=='miss'||o.kind==='floor')LOG.push([r,LT,o.kind]);return r};window.LT=0;
     window.DT=(room_,type,d,pre,diff,react)=>{MENU.length=0;cine=null;load=null;S=NEW();S.diff=diff;S.F={introSeen:1,ox:room_!=='A5',kite:room_!=='B5'};for(const k in ROOMN)S.met['r'+k]=1;S.seen.tut=1;S.seen.rdc=1;const l=LAMPP[room_]||[12,12,0];enterRoom(room_,l[0],l[1],0);mode='play';load=null;pl.inv=0;tut=null;foes=[];boss=null;camps=[];trigs=[];shots=[];waves=[];rip=null;endT=0;
       // open ground: the middle of an arena
       const cx=CXY[room_][0],cy=CXY[room_][1];const f=mkFoe(type,cx,cy,{yaw:0});foes.push(f);f.hx=cx;f.hy=cy;f.x=cx;f.y=cy;f.gz=R.hAt(cx,cy);if(f.def.boss)boss=f;pl.x=cx+d;pl.y=cy;pl.gz=R.hAt(pl.x,pl.y);pl.yaw=Math.PI;pl.hp=9999;pl.act=null;f.leash=99;pre(f);LOG=[];LT=0;let cue=-1,out=null,dg=0;const X=pl.x,Y=pl.y;
       for(let i=0;i<420;i++){LT++;pl.hp=9999;pl.st=99;const n0=LOG.length;worldTick();if(!pl.act&&!dg){pl.x=X;pl.y=Y;}
         if(cue<0){const c=LOG.find(q=>q[0]==='cue');if(c)cue=c[1];}
         if(react!==null&&cue>0&&LT===cue+react&&!pl.act){pl.yaw=Math.PI/2;tryAct('dodge');dg=1}
         const h=LOG.find(q=>['hit','perfect','parry'].includes(q[0])&&q[1]>=LT);if(h){out=[h[0],h[1]-cue,h[2]];break} if(dg&&LT>cue+45){out=['safe',0,''];break}}
       return [cue,out,LOG.filter(q=>q[0]==='cue').length]};window.CXY={A5:[12,12],B5:[10,12],C5:[13,13]};return 1}""")
    T=[('A5','lotus',2.2,"f=>{go(f,'wind');f.t=0}"),('A5','tender',3.4,"f=>{f.atk='hook';go(f,'wind')}"),('A5','ox',5,"f=>{go(f,'scrape')}"),('A5','ox',7.5,"f=>{go(f,'scrape')}"),('A5','ox',5,"f=>{f.two=1;go(f,'draw');const p=[[17,14],[15,17],[8,16],[16,8]].find(q=>R.hAt(q[0],q[1])<.4)||[17,14];pl.x=p[0];pl.y=p[1];pl.gz=R.hAt(pl.x,pl.y)}"),
       ('C5','captain',4,"f=>{go(f,'rushw')}"),('C5','captain',6,"f=>{go(f,'rushw')}"),('C5','fleck',4,"f=>{go(f,'wind')}"),('C5','macaque',4,"f=>{go(f,'leapw')}"),('C5','stilt',4,"f=>{go(f,'wind')}"),('C5','eel',4,"f=>{f.aim=0;go(f,'wind')}"),('C5','smith',2,"f=>{f.atk='sweep';go(f,'wind')}"),
       ('B5','kite',4.5,"f=>{f.alt=1.6;go(f,'spread')}"),('C5','mother',1.6,"f=>{go(f,'slamw')}"),('C5','mother',5,"f=>{go(f,'slamw')}"),('C5','mother',1.4,"f=>{go(f,'taps')}"),('C5','king',4,"f=>{go(f,'drink');}"),('C5','hbell',1.6,"f=>{go(f,'wind')}"),('C5','hbell',3.6,"f=>{go(f,'wind')}"),
       ('C5','dancer',1.5,"f=>{go(f,'spinw')}"),('C5','weaver',4,"f=>{f.pup=2;go(f,'wind')}"),('C5','weaver',2.2,"f=>{f.pup=2;go(f,'spinw')}"),('C5','weaver',5,"f=>{f.pup=2;go(f,'floorw')}")]
    for diff in (1,0,2):
        print('--- difficulty',diff,'lead',await ev(f"(S.diff={diff},dLead())")); good=0
        for r,t,d,p in T:
            a=await ev(f"DT('{r}','{t}',{d},{p},{diff},null)"); b=[ (await ev(f"DT('{r}','{t}',{d},{p},{diff},{k})"))[1] for k in (9,11,13,15)]
            res=[x[0] if x else None for x in b]; good+=(res[1]=='perfect' and res[2]=='perfect')
            if diff==1 or (res[1]!='perfect' or res[2]!='perfect'): print(f"{t:8} d={d} cue at {a[0]} hit after {a[1]} cues {a[2]}  react 9/11/13/15:",res)
        print('perfect with a 0.18 to 0.22 s reaction:',good,'of',len(T))
asyncio.run(session(f,960,540))
