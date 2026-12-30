import asyncio,sys,json
from run import session
from traps import L,ALL
# how much of the ground you can stand on is covered by something nearer the camera (checked at chest height)
async def f(pg,shot,errs):
    await pg.evaluate("TEST.hold=1")
    for r in sys.argv[1].split(','):
        x,y=L[r]
        o=await pg.evaluate("""([r,x,y,F])=>{MENU.length=0;cine=null;load=null;S=NEW();S.F={...F};for(const k in ROOMN)S.met['r'+k]=1;enterRoom(r,x,y,0);const T=R.T,g={};let n=0,b=0;const B=[];for(let X=-R.mx;X<R.X1;X+=.5)for(let Y=-R.my;Y<R.Y1;Y+=.5){const h=R.hAt(X,Y);if(h<-1||!R.free(X,Y,h)||(R.zn&&!R.zn(X,Y)))continue;n++;const px=Math.round((X-Y)*16-T.ox),py=Math.round((X+Y)*8-(h+1.1)*VZ-T.oy);if(T.z[py*T.w+px]>(h+1.2)*VZ){b++;const k=Math.floor(X/3)*3+','+Math.floor(Y/3)*3;g[k]=(g[k]||0)+1;}}
          return [n,b,Object.entries(g).filter(e=>e[1]>=12).sort((a,b)=>b[1]-a[1]).map(e=>e[0]+':'+e[1])]}""",[r,x,y,ALL])
        print(r,'cells',o[0],'hidden',o[1],round(100*o[1]/o[0],1),'%',' '.join(o[2]))
if __name__=='__main__': asyncio.run(session(f))
