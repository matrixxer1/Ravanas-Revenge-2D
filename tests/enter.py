import asyncio,sys
from run import session
# walk at a side entrance from many spots and angles, the way a person holds a stick: how often do you get in without steering again?
DOORS=[('A1','pier',(7.1,-20.2),(1.0,-20.2)),('A1','boat yard',(7.1,-9.0),(2.2,-8.6)),('A2','store by M8',(-9.0,38.4),(-14.4,45.8)),('A2','kiln side path',(28.2,40.6),(32.2,49.4)),('A3','houses by N5',(3.4,46.6),(-2.0,41.8)),('A3','plank S2 east',(30.6,-6.8),(26.6,-9.4)),('A3','plank S2 west',(20.2,-11.6),(24.4,-9.4))]
async def f(pg,shot,errs):
    await pg.evaluate("TEST.hold=1")
    for r,n,a,b in DOORS:
        print(r,n,await pg.evaluate("""([r,a,b])=>{MENU.length=0;cine=null;load=null;S=NEW();S.F={introSeen:1,plank3:1,towerOpen:1};S.seen.tut=1;for(const k in ROOMN)S.met['r'+k]=1;killed={};enterRoom(r,...LAMPP[r]);mode='play';foes=[];actors=[];trigs=[];portals=[];if(typeof camps!=='undefined')camps=[];
          const L=hyp(b[0]-a[0],b[1]-a[1]),ux=(b[0]-a[0])/L,uy=(b[1]-a[1])/L;let ok=0,n=0;for(let s=-2;s<=2;s+=.5)for(let g=-25;g<=25;g+=12.5){const x=a[0]-uy*s,y=a[1]+ux*s;if(!R.free(x,y,R.hAt(x,y)))continue;n++;pl.x=x;pl.y=y;pl.gz=pl.z=R.hAt(x,y);pl.act=null;const t=Math.atan2(uy,ux)+g*Math.PI/180;for(let i=0;i<L/4.1*60*1.25;i++)R.move(pl,Math.cos(t)*4.1/60,Math.sin(t)*4.1/60);if((pl.x-a[0])*ux+(pl.y-a[1])*uy>L*.72)ok++;}return ok+' of '+n}""",[r,a,b]))
asyncio.run(session(f))
