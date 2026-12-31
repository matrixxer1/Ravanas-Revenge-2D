import asyncio,json
from run import session
from PIL import Image
SET="""(arm,wep)=>{MENU.length=0;cine=null;load=null;S=NEW();S.F={introSeen:1};S.arm=arm;S.wep=wep;S.arms=[arm];S.weps=[wep];for(const k in ROOMN)S.met['r'+k]=1;for(const k in SETS)S.seen['set_'+k]=1;S.seen.tut=S.seen.t3=S.seen.mask=1;killed={};enterRoom('A1',...LAMPP.A1);mode='play';foes=[];trigs=[];camps=[];pop=null;pops=[];gots=[];got=null;pl.x=7;pl.y=-10;pl.gz=pl.z=R.hAt(7,-10);camSnap=1;for(let i=0;i<30;i++){step();}return [SX.faces.length,SX.kc]}"""
async def f(pg,shot,errs):
    await pg.evaluate("TEST.hold=1"); st="[SX.faces.length,SX.kc]"
    print('start',await pg.evaluate(f"({SET})('faces','knife')"))
    # perfect parry: a blow that can be parried lands inside the window
    print('parry',await pg.evaluate("""()=>{const o=[];for(let n=0;n<3;n++){pl.act=null;pl.st=maxSt();inp.q.parry=1;step();let r='';for(let i=0;i<14&&r!=='parry';i++){step();if(pl.t>=dif().pb)r=hitPl(10,{kind:'parry',x:pl.x+Math.cos(pl.yaw),y:pl.y+Math.sin(pl.yaw)});}o.push(r+' '+SX.faces.length+'/'+SX.kc);for(let i=0;i<60;i++)step();}return o}"""))
    print('dodge',await pg.evaluate("""()=>{const o=[];for(let n=0;n<2;n++){pl.st=maxSt();begins('dodge',{d:[1,0],x0:pl.x,y0:pl.y});perfDodge(pl.act);o.push(SX.faces.length+'/'+SX.kc);for(let i=0;i<60;i++)step();}return o}"""))
    print('heavy',await pg.evaluate("""()=>{const o=[];SX.faces=[];SX.kc=0;for(const full of [1,0]){const f=mkFoe('husk',pl.x+1.2,pl.y,{});foes=[f];f.gz=f.z=pl.gz;f.hp=f.max=9999;f.st='sleep';pl.act=null;pl.yaw=0;pl.st=maxSt();pl.buf=['heavy',12];for(let i=0;i<150;i++){inp.mb[2]=full?1:i<5?1:0;f.st='sleep';pl.yaw=0;step();}o.push((full?'full ':'quick ')+SX.faces.length+'/'+SX.kc+' hp '+Math.round(f.hp));}inp.mb[2]=0;foes=[];return o}"""))
    print('kill',await pg.evaluate("()=>{SX.kc=0;SX.faces=[];const o=[];for(let i=0;i<5;i++){const f=mkFoe('husk',pl.x+3,pl.y,{});foes=[f];killFoe(f);o.push(SX.faces.length+'/'+SX.kc)}foes=[];return o}"))
    print('blow',await pg.evaluate("()=>{const h=pl.hp;pl.inv=0;pl.act=null;const r=hitPl(20,{kind:'dodge',x:pl.x+1,y:pl.y});return [r,h,pl.hp,SX.faces.length]}"))
    print('load',await pg.evaluate("()=>{faceGain(5);faceGain(3);step();const a=[SX.faces.length,SX.kc];save();const s=JSON.parse(JSON.stringify(S));S=mend(s);pl.act=null;enterRoom('A1',7,-10,0);mode='play';step();step();return [a,[SX.faces.length,SX.kc]]}"))
    ims=[]
    for w in ('knife','spear','scythe'):
        await pg.evaluate(f"({SET})('faces','{w}')"); await pg.evaluate("()=>{faceGain(5);faceGain(5);faceGain(3);foes=[];for(let i=0;i<70;i++){step();}pop=null;pops=[];render();render();flip()}"); await pg.screenshot(path='/tmp/g.png'); ims.append(Image.open('/tmp/g.png').convert('RGB').crop((360,140,1080,680)).resize((640,480))); hud=Image.open('/tmp/g.png').convert('RGB').crop((0,520,480,810)).resize((640,387))
        ims.append(hud)
    O=Image.new('RGB',(1920,870)); [O.paste(im,((i//2)*640,(i%2)*480)) for i,im in enumerate(ims)]; O.save('/tmp/ghosts.png')
asyncio.run(session(f))
