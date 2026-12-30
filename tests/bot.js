// test bot: drives the real input layer, steps the real simulation
window.BOT={log:[],
 path(tx,ty,near=.5){ const m=R.mg,nx=R.nx,ny=R.ny,cell=(x,y)=>[Math.floor((x+m)*2),Math.floor((y+m)*2)],ctr=(i,j)=>[i/2+.25-m,j/2+.25-m]; const [si,sj]=cell(pl.x,pl.y),[ti,tj]=cell(tx,ty); const prev=new Int32Array(nx*ny).fill(-2),q=[sj*nx+si]; prev[q[0]]=-1; let end=-1,best=1e9,bi=q[0];
  const blocked=(x,y,z)=>{ for(const c of R.cols){ if(c.off||(c.z!==undefined&&Math.abs(c.z-z)>1.2))continue; let cx=c.x,cy=c.y; if(c.x1!==undefined){const ux=c.x1-c.x,uy=c.y1-c.y,t=clamp(((x-c.x)*ux+(y-c.y)*uy)/(ux*ux+uy*uy||1),0,1);cx+=ux*t;cy+=uy*t;} if(hyp(x-cx,y-cy)<c.r+.3)return true;} return false; };
  while(q.length){ const k=q.shift(),i=k%nx,j=k/nx|0,[x,y]=ctr(i,j),z=R.H[k]; const d=hyp(x-tx,y-ty); if(d<best){best=d;bi=k;} if(d<near){end=k;break;} for(const [a,b] of [[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){ const u=i+a,v=j+b; if(u<0||v<0||u>=nx||v>=ny)continue; const n=v*nx+u; if(prev[n]!==-2)continue; const [X,Y]=ctr(u,v); if(!R.walk(X,Y,z,.24)||blocked(X,Y,z))continue; if(a&&b&&(!R.walk(x+a*.5,y,z,.2)||!R.walk(x,y+b*.5,z,.2)))continue; prev[n]=k; q.push(n);} }
  if(end<0){ return {ok:false,best,pts:[]}; } const pts=[]; let k=end; while(k>=0){ pts.unshift(ctr(k%nx,k/nx|0)); k=prev[k]; } return {ok:true,pts}; },
 steer(x,y){ const dx=x-pl.x,dy=y-pl.y,l=hyp(dx,dy)||1; inp.ax=[(dx-dy)/l*.7071,(dx+dy)/l*.7071]; },
 st(n=1){ for(let i=0;i<n;i++) step(); },
 tap(a){ inp.q[a]=1; },
 fight(maxT=5400,only){ // returns true when no awake foes nearby
  let t=0; const hp0=pl.hp; while(t++<maxT&&mode==='play'){ const L=foes.filter(f=>alive(f)&&f.st!=='sleep'&&(!only||f.type===only)&&(f.st!=='idle'||dTo(f)<6.5)&&dTo(f)<12&&lvl(f)); if(!L.length){inp.ax=[0,0];return true;} L.sort((a,b)=>foeD(a)-foeD(b)); const f=L[0]; this.duel(f); step(); } inp.ax=[0,0]; return false; },
 duel(f){ inp.ax=[0,0]; const d=foeD(f),y=Math.atan2(f.y-pl.y,f.x-pl.x); pl.lock=f; if(pl.hp<maxHP()*.4&&S.drinks>0&&!f.tell&&!pl.act){this.tap('drink');return;}
  if(S.charge>=100&&!pl.act&&(f.brk>0||f.st==='rec'||f.st==='jam'||f.st==='bow')&&d<(S.sup==='wake'?4:3)){this.tap('super');return;}
  const th=foes.filter(q=>alive(q)&&q.tell); for(const q of th){ const k=q.tell.k,w={crawler:.65,husk:q.st==='wind2'?.6:.9,crab:.85,tender:q.atk==='jab'?.8:1.2,ox:q.st==='fwind'?.65:1.1,lotus:.95}[q.type]; const n=wt(w||1); if((k==='glint'||k==='line')&&(q.st==='wind'||q.st==='wind2'||q.st==='fwind')&&foeD(q)<3.4){ const lead=q.type==='crawler'?-1:q.type==='husk'&&q.st==='wind'?2:2; if(q.t===n-3+(q.type==='crawler'?3:0)&&(!pl.act||allows('parry'))){pl.lock=q;this.tap('parry');return;} if(q.t>n-26)return; }
    if(k==='lane'){ const c=Math.cos(q.tell.yaw),s=Math.sin(q.tell.yaw),dx=pl.x-q.x,dy=pl.y-q.y,v=-dx*s+dy*c,sd=v>=0?1:-1; if(q.t>n*.3){ if(abs(v)<q.tell.w+.7){ this.steer(pl.x-s*sd*2,pl.y+c*sd*2); if(q.t>n-14&&abs(v)<q.tell.w+.3&&!pl.act)this.tap('dodge'); } return; } }
    if(k==='circle'&&hyp(pl.x-q.tell.x,pl.y-q.tell.y)<1.6){ this.steer(pl.x+(pl.x-q.tell.x||1),pl.y+(pl.y-q.tell.y)); return; }
    if(k==='flood'){ let b=null,bd=99; for(const a of R.aprons){const e=hyp(a[0]-pl.x,a[1]-pl.y);if(e<bd){bd=e;b=a;}} if(bd>.6)this.steer(...b); return; } }
  if(R.surge||f.st==='surge')return; if(f.type==='ox'&&f.st==='charge'){return;}
  const reach=1.35; if(d>reach){ const [a,b]=near(f,pl.x,pl.y); const p=this.path(a,b,f.r+1.2); if(p.ok&&p.pts.length>2)this.steer(...p.pts[1]); else this.steer(a,b); return; } if(pl.st>30&&allows('atk')&&!pl.buf)this.tap(f.st==='rec'&&pl.st>70&&!pl.act&&f.type!=='crawler'?'heavy':'atk'); },
 go(x,y,maxT=2400,near=.55){ let t=0; const r0=room; while(t<maxT&&mode==='play'&&room===r0){ if(foes.some(f=>alive(f)&&!['idle','sleep','home'].includes(f.st)&&dTo(f)<(f.def.sp?7:3.2)&&lvl(f))){ if(!this.fight()) return 'fight '+pl.hp; } if(hyp(pl.x-x,pl.y-y)<near){inp.ax=[0,0];return 'ok';} const p=this.path(x,y,near*.9); if(!p.ok){inp.ax=[0,0];return 'nopath best '+p.best.toFixed(2)+' at '+pl.x.toFixed(1)+','+pl.y.toFixed(1);} const q=p.pts[Math.min(1,p.pts.length-1)]; for(let k=0;k<4;k++){this.steer(...q);step();t++;} } inp.ax=[0,0]; return mode==='play'&&room===r0?'timeout '+pl.x.toFixed(1)+','+pl.y.toFixed(1):'left:'+mode+':'+(load?load.to:room); },
 use(){ inp.ax=[0,0]; this.st(12); if(card&&card.k==='item'){this.st(24);this.tap('use');this.st(2);} this.tap('use'); this.st(60); },
 portal(x,y){ const r0=room,a=this.go(x,y,2400,.5); let n=0; while(room===r0&&mode==='play'&&n++<60)step(); return a+' waited '+n+' -> '+(load?load.to:mode)+' | '+this.settle(); },
 settle(){ let n=0; while(mode!=='play'&&n++<4000){ if(mode==='cine')endCine(); step(); } while(MENU.length)closeMenu(); this.st(20); return room+' '+mode; },
};
