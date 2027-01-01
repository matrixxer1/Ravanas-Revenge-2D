// ===== the scenes run beside the game, in a thread of their own, so that building or drawing one never holds the game up =====
// The game only says what it wants to see (open, tick, sel, draw) and shows the newest finished picture. Where threads cannot draw, the same code runs in the game's own thread
const VISTA = (() => {
  const LOOP = `let ch=Promise.resolve(),last=null,bolt=0;const T={};
const say=(o,t)=>postMessage(o,t||[]);
const pic=(id,W,H)=>{E.draw(W,H);const b=E.canvas.transferToImageBitmap();say({k:'pic',id,b,i:E.info(),T:E.T,bolt},[b]);bolt=0;};
const open=m=>{const a=performance.now(),ok=E.open(m.name,m.words,m.opt);if(!ok){say({k:'off'});return;}E.sel(m.sel||0);if(m.still)E.still();else E.tick(0,0,1,null);const b=performance.now();pic(m.id,m.W,m.H);if(!m.still)E.T=m.opt.from||0;say({k:'made',id:m.id,ms:b-a,all:performance.now()-a});};
const H={async boot(m){try{const f=new FontFace('RTitle',m.font,{weight:'900'});await f.load();self.fonts.add(f);const ok=await E.boot(m.mesh,on=>{say({k:on?'on':'off'});if(on&&last)open(last);});say({k:'boot',ok});}catch(e){say({k:'boot',ok:false,why:e.message});}},
async models(m){let r=0;try{r=await E.models(m.q);}catch(x){console.warn(x);}if(r&&last&&last.name!=='title'&&!E.S)open(last);},
open(m){last=m;open(m);},
still(m){if(!last||last.id!==m.id||!E.S)return say({k:'idle'});last.sel=m.sel;last.still=1;E.sel(m.sel);E.still();pic(m.id,m.W,m.H);},
frame(m){if(!last||last.id!==m.id||!E.S)return say({k:'idle'});const a=performance.now();last.still=0;if(m.zero)E.T=0;E.sel(m.sel);if(m.pulse)E.pulse();for(let i=0;i<m.n;i++)E.tick(m.mx,m.my,m.calm,()=>{bolt=1;});pic(m.id,m.W,m.H);}};
onmessage=e=>{ch=ch.then(()=>H[e.data.k](e.data)).catch(x=>{console.warn(x);say({k:'bad',id:last&&last.id});});};`;
  const inPoly = (p, x, y) => { let c = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) if ((p[i][1] > y) !== (p[j][1] > y) && x < (p[j][0] - p[i][0]) * (y - p[i][1]) / (p[j][1] - p[i][1]) + p[i][0]) c = !c; return c; };
  let E = null, wk = null, ok = false, S = null, ids = 0, img = null, busy = 0, n = 0, zero = 0, pulse = 0, look = [0, 0, 0], bolt = null, SW = 480, SH = 270, waits = [], still = false, shot = '', scv = null;
  // which still picture is wanted: this scene, this word, this size
  const want = () => (S.id || S.key) + '|' + S.sel + '|' + SW + 'x' + SH;
  const live = { get T() { return E ? E.T : 0; }, set T(v) { if (E) E.T = v; else zero = 1; }, get S() { return E ? E.S : S; }, get st() { return E && E.live.st; }, made: 0, all: 0, get key() { return S ? S.key : ''; }, get thread() { return !!wk; } };
  const font = () => { for (const s of document.styleSheets) { let R; try { R = s.cssRules; } catch (e) { continue; } for (const r of R) if (r.style && /RTitle/.test(r.style.getPropertyValue('font-family') || '')) { const m = /base64,([^"')]+)/.exec(r.style.getPropertyValue('src') || r.cssText); if (m) { const b = atob(m[1]), u = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return u.buffer; } } } return null; };
  // the finest models are inside the page, or in a file beside it. That file gets a new name whenever it changes, so that no browser hands out an old copy
  const fine = to => { const go = () => { const q = window.RR_MODELS; if (q) { window.RR_MODELS = null; to(q); } }; const L = ['models-2.js', 'models.js'], next = () => { if (window.RR_MODELS) return go(); const f = L.shift(); if (!f) return; const s = document.createElement('script'); s.src = f; s.onload = s.onerror = next; document.head.appendChild(s); }; next(); };
  const done = () => { const w = waits; waits = []; w.forEach(f => f()); };
  const heard = m => { if (m.k === 'pic') { busy = 0; if (m.bolt && bolt) bolt(); if (!S || m.id !== S.id) { m.b.close(); return; } if (img) img.close(); img = m.b; S.i = m.i; S.ready = true; live.pics = (live.pics || 0) + 1; done(); } else if (m.k === 'idle') { busy = 0; shot = ''; } else if (m.k === 'made') { live.made = m.ms; live.all = m.all; } else if (m.k === 'bad') { busy = 0; if (S && m.id === S.id) { S.bad = 1; S.ready = false; done(); } } else if (m.k === 'off') { ok = false; busy = 0; done(); } else if (m.k === 'on') { ok = true; busy = 0; } };
  const start = (mesh, f) => new Promise(res => { let w; try { const u = URL.createObjectURL(new Blob(['const E=(' + VISTA_SRC.toString() + ')();' + LOOP], { type: 'text/javascript' })); w = new Worker(u); } catch (e) { return res(false); } const to = setTimeout(() => { w.terminate(); res(false); }, 9000), no = () => { clearTimeout(to); w.terminate(); res(false); }; w.onerror = no; w.onmessage = e => { if (e.data.k !== 'boot') return; if (!e.data.ok) return no(); clearTimeout(to); w.onmessage = q => heard(q.data); w.onerror = () => heard({ k: 'off' }); wk = w; res(true); }; w.postMessage({ k: 'boot', mesh, font: f }); });
  return {
    async boot(mesh) { const f = !window.TESTGL && window.Worker && window.OffscreenCanvas && window.FontFace && !/nothread/.test(location.hash) ? font() : null; if (f && await start(mesh, f)) { ok = true; fine(q => wk.postMessage({ k: 'models', q })); return true; } E = VISTA_SRC(); ok = await E.boot(mesh); if (ok) fine(q => E.models(q).then(() => { if (still && !E.S && S) { E.open(S.name, S.words, JSON.parse(S.key.split('|').pop())); shot = ''; } })); return ok; },
    // still: the scene is one picture, made again only when another word is chosen. For slow devices
    get still() { return still; }, set still(v) { v = !!v; if (v === still) return; still = v; shot = ''; n = 0; },
    // alive: scenes can be shown at all. ok: and the one asked for has no fault, else its menu is a plain one
    get alive() { return E ? E.ok : ok; }, get ok() { return this.alive && !(S && S.bad); }, get canvas() { return E ? still && scv || E.canvas : img; }, get S() { return S; }, get ready() { return !!S && (E ? !!E.S : S.ready); }, live,
    // once the scene that was asked for can be shown (or after ms)
    settled(ms = 4000) { return this.ready || !this.ok ? Promise.resolve() : new Promise(r => { waits.push(r); setTimeout(r, ms); }); },
    size(W, H) { SW = W; SH = H; },
    open(name, words, opt = {}) { if (!this.alive) return false; const key = name + '|' + words.join('|') + '|' + JSON.stringify(opt); if (E) { const r = E.open(name, words, opt); S = r ? { name, key, words, i: still && S && S.key === key ? S.i : null, sel: E.S.sel } : null; return r; } if (S && S.key === key) return true; S = { name, key, id: ++ids, words, sel: 0, ready: false, i: null }; n = 0; zero = 0; busy = 1; wk.postMessage({ k: 'open', id: S.id, name, words, opt, W: SW, H: SH, still }); shot = still ? want() : ''; return true; },
    tick(mx, my, calm, b) { if (still) return; if (E) { if (!E.S && S) E.open(S.name, S.words, JSON.parse(S.key.split('|').pop())); E.tick(mx, my, calm, b); return; } n = Math.min(n + 1, 8); look = [mx, my, calm]; bolt = b; },
    draw(W, H) { SW = W; SH = H; if (still) { if (!S || want() === shot) return; if (E) { if (!E.S) return; shot = want(); E.sel(S.sel); E.still(); E.draw(W, H); S.i = E.info(); if (!scv) scv = document.createElement('canvas'); scv.width = W; scv.height = H; scv.getContext('2d').drawImage(E.canvas, 0, 0); return; } if (busy) return; shot = want(); busy = 1; n = zero = pulse = 0; wk.postMessage({ k: 'still', id: S.id, sel: S.sel, W, H }); return; }
      if (E) { E.draw(W, H); S.i = E.info(); return; } if (busy || !S) return; busy = 1; wk.postMessage({ k: 'frame', id: S.id, n, mx: look[0], my: look[1], calm: look[2], sel: S.sel, pulse, zero, W, H }); n = 0; pulse = 0; zero = 0; },
    sel(i) { if (E) E.sel(i); if (S) S.sel = i; }, pulse() { if (E) E.pulse(); else pulse = 1; },
    // words that stand in rows are walked like text: across a row and on to the next, or straight up and down
    walk(i, p) { const g = S && S.i && S.i.grid; if (!g) return -1; const f = g.flat(), k = f.indexOf(i), r = g.findIndex(q => q.includes(i)), c = g[r].indexOf(i), v = p.down ? 1 : p.up ? -1 : 0; if (v) { const q = g[(r + v + g.length) % g.length]; return q[Math.min(c, q.length - 1)]; } return p.right ? f[(k + 1) % f.length] : p.left ? f[(k - 1 + f.length) % f.length] : i; },
    // the word to the left or right of word i, as they stand on the screen now. -1 if there is none
    beside(i, d) { const P = S && S.i && S.i.mid; if (!P) return -1; const a = P[i]; if (P.length === 6 && P.every(Boolean) && Math.max(P[0][0], P[1][0], P[2][0]) < Math.min(P[3][0], P[4][0], P[5][0]) - 40) return i < 3 === d > 0 ? i + d * 3 : -1; let b = -1, bs = 1e9; if (a) P.forEach((p, k) => { if (!p || k === i) return; const x = (p[0] - a[0]) * d, y = Math.abs(p[1] - a[1]); if (x < 30 || y > x * 1.2) return; const s = x + y * 2.5; if (s < bs) { bs = s; b = k; } }); return b; },
    hit(x, y) { const q = S && S.i && S.i.poly; return q ? q.findIndex(p => p && inPoly(p, x, y)) : -1; }
  };
})();
