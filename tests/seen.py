import sys; from run import *
JSF=r"""()=>{
 window.SEEN=(r,flags)=>{MENU.length=0;cine=null;load=null;S=NEW();S.F={introSeen:1,...(r>'A5'?{ox:1}:{}),...(r>'B5'?{kite:1}:{}),...flags};S.seen.tut=1;for(const k in ROOMN)S.met['r'+k]=1;killed={};const l=LAMPP[r]||[12,12,0];enterRoom(r,l[0],l[1],0);mode='play';tut=null;boss=null;camps=[];const T0=[...trigs];trigs=[];
  const c0=comp,out=[];let cap_=null;
  const shade=()=>{const T=TMP;if(T.x1<T.x0)return [0,0,{}];const x0=max(1,T.x0-1),y0=max(1,T.y0-1),x1=min(T.w-2,T.x1+1),y1=min(T.h-2,T.y1+1),dx=Math.round(T.ax-180)-camX,dy=Math.round(T.ay-205)-camY;let n=0,v=0;for(let j=y0;j<=y1;j++)for(let i=x0;i<=x1;i++){const z=T.z[j*T.w+i];if(z<-999)continue;const X=i+dx,Y=j+dy;if(X<2||Y<2||X>=W-2||Y>=H-2)continue;n++;const zz=z+T.zo,f=Y*W+X;if(max(FZ[f],EZ[f])<=zz+2.5)v++;}return [n,v]};
  const go_=(x,y)=>{pl.x=x;pl.y=y;pl.z=pl.gz=R.hAt(x,y);pl.gone=1;camSnap=1;camUpdate();for(const q of R.roofs)q.a=q.hide(x,y,0)?0:1;camSnap0=1;AL=1;drawWorld();};
  const near2=(x,y)=>{const z=R.hAt(x,y);for(const q of [1.2,1.7,2.3,3])for(let k=0;k<16;k++){const a=k/16*TAU+.785,u=x+Math.cos(a)*q,v=y+Math.sin(a)*q;if(R.free(u,v,z)&&abs(R.hAt(u,v)-z)<.7&&(!R.zn||R.zn(u,v)))return [u,v];}return [x,y]};
  // what stands in front: every column of sample points up a post
  const post=(x,y,z,h,w)=>{let n=0,v=0;for(let q=.15;q<=h;q+=.12)for(const s of [-w,0,w]){const X=Math.round((x+s-(y-s))*16)-camX,Y=Math.round((x+y)*8-(z+q)*VZ)-camY;if(X<2||Y<2||X>=W-2||Y>=H-2)continue;n++;const f=Y*W+X;if(max(FZ[f],EZ[f])<=(z+q)*VZ+7)v++;}return [n,v]};
  const P=(kind,name,x,y,fn)=>{const [u,v]=near2(x,y);go_(u,v);const [n,s]=fn();out.push([kind,name,+x.toFixed(1),+y.toFixed(1),n?Math.round(s/n*100):-1,n])};
  for(const l of lights)if(l.lamp)P('lamp',l.lamp,l.x,l.y,()=>post(l.x,l.y,R.hAt(l.x,l.y),1.7,.12));
  for(const c of chests_){const v=live.find(q=>abs(q.x-c.x)<.01&&abs(q.y-c.y)<.01);P('chest',c.flag,c.x,c.y,()=>{begin(v.x,v.y,v.z);v.d();return shade()})}
  for(const a of actors.filter(a=>a.m==='pedlar'))P('trader','pedlar',a.x,a.y,()=>{let q;comp=()=>{q=q||shade()};try{drawActor(a)}finally{comp=c0}return q||[0,0]});
  for(const q of portals)P('ring',q.name||'',q.x,q.y,()=>{let n=0,v=0;for(let k=0;k<40;k++)for(const m of [.4,.75,1]){const a=k/40*TAU,x=q.x+Math.cos(a)*q.r*m,y=q.y+Math.sin(a)*q.r*m,X=Math.round((x-y)*16)-camX,Y=Math.round((x+y)*8-q.z*VZ)-camY;if(X<2||Y<2||X>=W-2||Y>=H-2)continue;n++;if(max(FZ[Y*W+X],EZ[Y*W+X])<=q.z*VZ+9)v++;}return [n,v]});
  for(const a of acts){if(a.x===undefined)continue;let l='';try{l=typeof a.label==='function'?a.label():a.label}catch(e){}if(lights.some(q=>q.lamp&&hyp(q.x-a.x,q.y-a.y)<.8)||chests_.some(c=>hyp(c.x-a.x,c.y-a.y)<.8)||/pedlar/.test(l))continue;const w=actors.find(q=>hyp(q.x-a.x,q.y-a.y)<.5&&q.vis!==0);P(w?'person':'thing',l+(a.on&&!a.on()?' (later)':''),a.x,a.y,()=>{if(w){let q;comp=()=>{q=q||shade()};try{drawActor(w)}finally{comp=c0}if(q&&q[0])return q}return post(a.x,a.y,R.hAt(a.x,a.y),min(1.2,(a.ih||1.75)-.4),.1)})}
  // people with nothing to say count too
  for(const a of actors)if(a.life&&a.m!=='pedlar'&&a.vis!==0&&!acts.some(q=>q.x!==undefined&&hyp(q.x-a.x,q.y-a.y)<.5))P('silent',a.m,a.x,a.y,()=>{let q;comp=()=>{q=q||shade()};try{drawActor(a)}finally{comp=c0}return q||[0,0]});
  pl.gone=0;return out};return 1}"""
# python3 seen.py AREAS LIMIT done   also: how it looks once every wave is beaten and every puzzle is solved
DONE={k:1 for k in 'loom clue hollow c1br c4br pans cist cutB2 pwom petal work wall leafDoor hoist hall court yard sunB1 shortB1 shutter ladder reedGate plank plank3 towerOpen fk_pil fk_bell fk_nave fk_hall fk_cloth fk_pup fk_choir fk_cast'.split()}
async def f(pg,shot,errs):
    await pg.evaluate("TEST.hold=1;1"); await pg.evaluate(JSF); lim=int(sys.argv[2]) if len(sys.argv)>2 else 80
    for r in (sys.argv[1].split(',') if len(sys.argv)>1 and sys.argv[1]!='all' else ['A1','A2','A3','A4','A5','B1','B2','B3','B4','B5','C1','C2','C3','C4','C5']):
        o=await pg.evaluate("([r,f])=>SEEN(r,f)",[r,DONE if 'done' in sys.argv else {}]); bad=sorted([q for q in o if q[4]<lim],key=lambda q:q[4]); print(r,len(o),'checked, below',lim,'%:'); [print('   ',*q[:5],'%') for q in bad]
if __name__=='__main__': asyncio.run(session(f,1440,810))
