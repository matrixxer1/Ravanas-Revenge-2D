window.TRAP=(room,seeds,opt={})=>{ // flood with the real movement code, then find places with no way back
 const q=.25,key=(x,y)=>Math.round(x/q)+','+Math.round(y/q),N=new Map(),Q=[]; const add=(x,y,z)=>{const k=key(x,y);if(!N.has(k)){N.set(k,{x,y,z,o:[],i:N.size});Q.push(k);}return k;};
 const S0=seeds.map(s=>add(s[0],s[1],R.hAt(s[0],s[1])));
 while(Q.length){const k=Q.shift(),n=N.get(k);for(let d=0;d<16;d++){const a=d/16*TAU,e={x:n.x,y:n.y,gz:n.z,r:.3};for(let s=0;s<3;s++)R.move(e,Math.cos(a)*.11,Math.sin(a)*.11);if(opt.gate&&opt.gate(e))continue;const t=add(e.x,e.y,e.gz);if(t!==k)n.o.push(t);}if(N.size>90000)break;}
 const rev=new Map();for(const [k,n] of N)for(const t of n.o){if(!rev.has(t))rev.set(t,[]);rev.get(t).push(k);}
 const B=new Set(S0),P=[...S0];while(P.length){const k=P.pop();for(const f of rev.get(k)||[])if(!B.has(f)){B.add(f);P.push(f);}}
 const trap=[...N].filter(([k])=>!B.has(k)).map(([,n])=>n),wade=[...N.values()].filter(n=>R.lev[R.B[Math.max(0,R.ci(n.x,n.y))]]>n.z+.05&&!R.nowater&&!(R.dryF&&R.dryF(n.x,n.y))),out=[...N.values()].filter(n=>n.x<0||n.y<0||n.x>R.w||n.y>R.h);
 return {N,B,trap,wade,out};};1;
