import asyncio,json,sys
from run import session
from PIL import Image
P=[('A1',7,-10,'boat','knife'),('A3',20,8,'crest','knife'),('B1',12,16,'boat','spear'),('B3',12,12,'mantle','urumi'),('C1',3,24,'boat','knife'),('C3',4,20,'halo','cleaver'),('C5',13,17,'faces','scythe'),('A1',7,-10,'silk','fan')]
async def f(pg,shot,errs):
    await pg.evaluate("TEST.hold=1"); O=Image.new('RGB',(480*4,360*2))
    for i,(r,x,y,a,w) in enumerate(P):
        o=await pg.evaluate("""([r,x,y,a,w])=>{MENU.length=0;cine=null;load=null;S=NEW();S.F={introSeen:1,...(r>'A5'?{ox:1}:{}),...(r>'B5'?{kite:1}:{}),...(r==='C5'?{mother:1,king:1}:{})};S.arm=a;S.wep=w;S.arms=[a];S.weps=[w];for(const k in ROOMN)S.met['r'+k]=1;for(const k in SETS)S.seen['set_'+k]=1;S.seen.tut=1;killed={};enterRoom(r,x,y,0);mode='play';foes=[];trigs=[];camps=[];boss=null;pop=null;pops=[];pl.x=x;pl.y=y;pl.z=pl.gz=R.hAt(x,y);camSnap=1;for(let i=0;i<70;i++){foes=[];step();}pop=null;pops=[];if(a==='faces')SX.faces=[{t:60,i:0,a:0,b:null,bt:0},{t:60,i:1,a:0,b:null,bt:0}];AL=1;for(let i=0;i<6;i++)render();flip();const q=uiP(pl.x,pl.y,pl.z+.8);return [q[0],q[1],W,JSON.stringify(lights.filter(l=>hyp(l.x-pl.x,l.y-pl.y)<l.r+2).map(l=>[l.r,l.c.toString(16),+l.k.toFixed(2),l.gear||0])),JSON.stringify(live.filter(l=>hyp(l.x-pl.x,l.y-pl.y)<4).map(l=>[l.hero||0,l.r,l.k]))]}""",[r,x,y,a,w]); print(r,a,w,o[3],o[4])
        await pg.screenshot(path='/tmp/g.png'); im=Image.open('/tmp/g.png').convert('RGB'); s=im.width/o[2]; cx,cy=o[0]*s,o[1]*s; O.paste(im.crop((int(cx-320),int(cy-240),int(cx+320),int(cy+240))).resize((480,360),Image.LANCZOS),((i%4)*480,(i//4)*360))
    O.save(sys.argv[1]+'.png')
asyncio.run(session(f))
