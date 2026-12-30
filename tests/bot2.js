// second bot layer: reads the tells of every creature and guardian
Object.assign(BOT,{ dbg:[], hitlog:{},
 press(a){ this.tap(a); },
 glints(){ for(const f of foes){ if(!alive(f))continue; if(f.gl>0){ f._g=tick; f._gq=f.gl; f.gl=0; } } },
 contact(q){ const d=dTo(q); switch(q.type){ case'hound':case'bat':return Math.max(3,(d-.85)/.2); case'kite':case'kitec':return Math.max(1,(d-1.7)/.3); case'king':return q.st==='thw'||q.st==='th'?Math.max(2,(d-3.1)/.26):2; case'kingc':return Math.max(2,(d-3)/.26); case'crawler':return Math.max(4,(d-.85)/.14); default:return 2; } },
 react(){ const p=pl; this.glints();
  for(const s of shots){ if(s.own)continue; const dx=p.x-s.x,dy=p.y-s.y,v=hyp(s.vx,s.vy)||1,al=(dx*s.vx+dy*s.vy)/v,off=Math.abs(-dx*s.vy+dy*s.vx)/v; if(al<0||off>.75)continue; const t=al/v; if(s.parry){ if(t<=9&&t>4&&allows('parry')){ p.lock=s.f||p.lock; this.tap('parry'); return 1; } } else if(t<=9&&allows('dodge')){ const k=(-dx*s.vy+dy*s.vx)>0?1:-1; this.steer(p.x-s.vy*k*9,p.y+s.vx*k*9); this.tap('dodge'); return 1; } if(t<16)return 1; }
  for(const w of waves){ if(w.k==='ring'){ const d=hyp(p.x-w.x,p.y-w.y); if(w.safe&&w.safe(p.x,p.y))continue; const t=(d-w.r-.42)/w.v+(w.wait>0?w.wait:0); if(w.hit||d<w.r-.4)continue; if(t<=7&&t>-2&&allows('dodge')){ this.steer(w.x,w.y); this.tap('dodge'); return 1; } if(t<20&&!foes.some(q=>q.st==='choir')){inp.ax=[0,0];return 1;} } }
  if(R.gap){ const [y,h]=R.gap; if(Math.abs(p.y-y)>h*.45){ this.steer(p.x,y); if(Math.abs(p.y-y)>3&&allows('dodge')&&p.st>60&&!p.act)this.tap('dodge'); return 1; } inp.ax=[0,0]; const k=foes.find(f=>f.type==='king'); if(!k||k.st==='wave'||k.t>30)return 1; }
  const T=foes.filter(q=>alive(q)&&(q.tell||q._g||q.vm)).sort((a,b)=>dTo(a)-dTo(b));
  for(const q of T){ if(q.vm&&hyp(p.x-q.vm[0],p.y-q.vm[1])<2.3){ const a=Math.atan2(p.y-q.vm[1],p.x-q.vm[0]); this.steer(p.x+Math.cos(a)*2,p.y+Math.sin(a)*2); if(allows('dodge')&&q.vent>400)this.tap('dodge'); return 1; }
   if(q._g){ const el=tick-q._g, c=this.contact(q), at=q._gq+c-6; const reach={king:5.8,kingc:5.5,kite:9.5,kitec:9.5,hound:5,bat:5,walker:3.7,mother:3.6,captain:3.4,smith:3.6,crawler:3.6}[q.type]||3.2; if(el>q._gq+40){q._g=0;} else if(foeD(q)<reach){ if(el>=at&&el<at+4&&allows('parry')){ p.lock=q; this.tap('parry'); q._g=0; return 1; } if(el<at)return 1; } }
   const t=q.tell; if(!t)continue; const w=q.t;
   if(t.k==='lane'){ const c=Math.cos(t.yaw),s=Math.sin(t.yaw),dx=p.x-q.x,dy=p.y-q.y,u=dx*c+dy*s,v=-dx*s+dy*c,sd=v>=0?1:-1; if(u>-1&&u<t.len+1&&Math.abs(v)<t.w+.6){ this.steer(p.x-s*sd*2,p.y+c*sd*2); if(t.p>.75&&allows('dodge'))this.tap('dodge'); return 1; } }
   if(t.k==='cone'){ const a=angDiff(Math.atan2(p.y-q.y,p.x-q.x),t.yaw),d=dTo(q),ha=t.ang*Math.PI/360; if(d<t.len+.8&&Math.abs(a)<ha+.35){ if(q.type==='smith'){ const b=Math.atan2(p.y-q.y,p.x-q.x); this.steer(p.x+Math.cos(b)*2,p.y+Math.sin(b)*2); } else { const s=a>=0?1:-1,b=t.yaw+Math.PI/2*s; this.steer(p.x+Math.cos(b)*2,p.y+Math.sin(b)*2); } const n=t.p?q.t/t.p:60; if(n-q.t<=(q.type==='smith'?4:6)&&allows('dodge'))this.tap('dodge'); return 1; } }
   if(t.k==='tri'&&q.type!=='mother'){ const d=hyp(p.x-t.x,p.y-t.y),r=(t.r||.8)+.9; const mv=t.p>.55; if(d<r){ if(!mv)return 0; const b=Math.atan2(p.y-t.y,p.x-t.x)+.001,f0=Math.atan2(t.y-q.y,t.x-q.x),e=f0+Math.PI/2*(angDiff(b,f0)>=0?1:-1); this.steer(p.x+Math.cos(e)*2,p.y+Math.sin(e)*2); if(t.p>.9&&allows('dodge'))this.tap('dodge'); return 1; } }
   if(t.k==='tri'&&q.type==='mother'&&q.st==='slamw'){ const d=hyp(p.x-t.x,p.y-t.y); if(d<1.9){ const a=Math.atan2(p.y-q.y,p.x-q.x); this.steer(p.x+Math.cos(a)*3,p.y+Math.sin(a)*3); return 1; } if(t.p>.7){inp.ax=[0,0];return 1;} }
   if(q.type==='mother'&&q.st==='taps'){ const a=Math.atan2(p.y-q.y,p.x-q.x); if(dTo(q)<3.6)this.steer(p.x+Math.cos(a)*3,p.y+Math.sin(a)*3); return 1; }
   if(t.k==='posts'){ const bp=behindPost(q); if(!R.poles)return 0; if(!bp(p.x,p.y)){ let b=null,bd=99; for(const [x,y] of (R.poles?R.poles.P:[])){ const a=Math.atan2(y-q.y,x-q.x),X=x+Math.cos(a)*.9,Y=y+Math.sin(a)*.9,d=hyp(X-p.x,Y-p.y); if(d<bd){bd=d;b=[X,Y];} } const pt=this.path(b[0],b[1],.3); this.steer(...(pt.ok&&pt.pts.length>1?pt.pts[1]:b)); return 1; } inp.ax=[0,0]; return 1; }
   if(t.k==='circle'&&!t.c&&hyp(p.x-t.x,p.y-t.y)<1.6){ this.steer(p.x+(p.x-t.x||1),p.y+(p.y-t.y)); return 1; } }
  return 0; },
 old:BOT.duel,
 duel(f){ inp.ax=[0,0]; if(['ox','husk','crab','tender','lotus','spout'].includes(f.type)||R.surge&&f.type==='ox')return this.old(f); const p=pl,d=foeD(f); if(!f.def.copy)p.lock=f; if(this.react())return;
  const B=f.def.boss,open=f.brk>0||(B?f.def.open.includes(f.st)||f.st==='broken':['rec','reel'].includes(f.st)); if(p.hp<maxHP()*.45&&S.drinks>0&&!p.act&&!T0(f)&&d>1.2){ this.tap('drink'); return; }
  if(S.charge>=100&&!p.act&&open&&d<3){ this.tap('super'); return; }
  if(B&&!open){ const want=f.type==='kite'?99:f.type==='king'?2.2:2.2; if(d>want+.3){ this.near_(f); } return; }
  if(f.type==='bat'&&f.st==='move'){ if(d>2.5)this.near_(f); return; } if(f.type==='archer'&&d>1.35){ this.near_(f); return; }
  if((f.type==='guard'||f.type==='captain')&&!open&&!(f.fold>0)){ if(d>1.4)this.near_(f); return; }
  if(d>1.35){ this.near_(f); return; } if(p.st>30&&allows('atk')&&!p.buf)this.tap(open&&p.st>70&&!p.act&&(f.wait-f.t>45||f.brk>0)?'heavy':'atk'); },
 near_(f){ const [a,b]=near(f,pl.x,pl.y),p=this.path(a,b,f.r+1.2); if(p.ok&&p.pts.length>2)this.steer(...p.pts[1]); else this.steer(a,b); },
 boss(type,maxT=30000){ let k=0; const t0=S.time; while(k++<maxT&&mode==='play'&&endT===0){ const f=foes.find(q=>q.type===type&&alive(q)); if(!f||f.gap)break; this.duel(f); step(); } inp.ax=[0,0]; const f=foes.find(q=>q.type===type); return JSON.stringify({type,sec:((S.time-t0)/60).toFixed(0),hp:pl.hp,drinks:S.drinks,mode,endT,left:f?Math.round(f.hp):-1,gap:f&&f.gap}); },
});
const T0=f=>f.tell&&f.tell.k!=='line'; { const h=hitPl; window.HITS={}; }
BOT.bossRun=function(type){ if(type==='kite'){ this.go(14,12,300,.4); } if(type==='mother'){ this.go(21,13,300,.4);} if(type==='king'){ startKing(); } const r=this.boss(type); return r+' dmg '+S.dmgTaken+' parries '+(window.PAR||0); };
1;
if(!window.HP0){ window.HP0=hitPl; window.HL=[]; hitPl=function(d,o){ const h=pl.hp,r=HP0(d,o); if(pl.hp<h){ const f=foes.filter(q=>alive(q)).sort((a,b)=>dTo(a)-dTo(b))[0]; HL.push([o.kind,f?f.type+':'+f.st+':'+f.t:'',h-pl.hp,pl.act?pl.act.n+pl.t:'-',f?+foeD(f).toFixed(1):0].join(' ')); } return r; }; } 1;
