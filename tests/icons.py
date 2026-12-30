import asyncio,sys
from run import session,HERE
async def f(pg,shot,errs):
    await pg.evaluate("TEST.hold=1"); names=sys.argv[1].split(',') if len(sys.argv)>1 and sys.argv[1]!='-' else await pg.evaluate("Object.keys(ICO)")
    u=await pg.evaluate("""([names,Z])=>{const cv=document.createElement('canvas');const col=6,cw=48+32+24+16+20;cv.width=cw*Math.min(col,names.length)*Z;cv.height=(60*Math.ceil(names.length/col))*Z;const x=cv.getContext('2d');x.fillStyle='#1a1430';x.fillRect(0,0,cv.width,cv.height);x.font='14px sans-serif';names.forEach((n,k)=>{const X=(k%col)*cw,Y=Math.floor(k/col)*60;let dx=2;for(const S of [48,32,24,16]){const c=icon(n,S);for(let j=0;j<S;j++)for(let i=0;i<S;i++){const v=c[j*S+i];if(v<0)continue;x.fillStyle='#'+(v&0xffffff).toString(16).padStart(6,'0');x.fillRect((X+dx+i)*Z,(Y+2+j)*Z,Z,Z);}dx+=S+3;}x.fillStyle='#fff';x.fillText(n,(X+54)*Z,(Y+48)*Z);});return cv.toDataURL();}""",[names,int(sys.argv[2]) if len(sys.argv)>2 else 3])
    import base64; open(HERE/'out'/'icons.png','wb').write(base64.b64decode(u.split(',')[1]))
if __name__=='__main__': asyncio.run(session(f))
