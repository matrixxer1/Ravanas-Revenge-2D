// ===== one box for everything the game has to say. It sits in the top right corner, and any of it can be closed =====
// k: 'hint' advice, 'note' a small notice, 'item' something gained, 'page' something read, 'boss' a name.  Speech (gsub) uses the same box.
let pop = null, pops = [], foot = null, popBox = null, popOver = false;
const POPW = 190;
const popIcon = (s, c) => /shell/i.test(s) ? 'shell' : /^goal/i.test(s) ? 'mark' : /journal|map/i.test(s) ? 'page' : /ladder|plank|gate|hoist|awning/i.test(s) ? 'handles' : /lamp/i.test(s) ? 'lamp' : /knock|cord/i.test(s) ? 'cord' : /cloth|binding|scratch/i.test(s) ? 'cloth' : c === COL.gold ? 'lamp' : 'marks';
function popUp(o) {
  const n = nm(o.s || ''), p = { k: 'hint', ...o, s: n, t: o.t ? nm(o.t) : '', age: 0 }; if (pl) { p.x = pl.x; p.y = pl.y; } p.life = o.life || (p.k === 'item' ? 60 * 22 : p.k === 'page' ? 60 * 90 : p.k === 'boss' ? 330 : Math.round(max(540, readT(n) * 60 * 1.6)));
  if (pop && pop.s === p.s && pop.t === p.t) { pop.age = min(pop.age, 20); return p; } if (pops.some(q => q.s === p.s && q.t === p.t)) return p;
  if (!pop || pop.k === 'note' || (pop.k === 'page' && p.k === 'page') || p.k === 'boss') { if (pop && p.k === 'boss' && pop.k !== 'note') pops.unshift({ ...pop, age: 0 }); pop = p; } else { pops.push(p); if (pops.length > 5) { const i = pops.findIndex(q => q.k !== 'item'); pops.splice(i < 0 ? 0 : i, 1); } }
  return p;
}
const popNext = () => { pop = pops.shift() || null; if (pop && pl) { pop.x = pl.x; pop.y = pl.y; } };
function hushTalk() { if (gsub && gsub.at) gsub.at.talkT = 0; gsub = null; gq.length = 0; stopVoice(); }
function popClose() { // the first press shows the rest of a spoken line, the next one closes it
  if (gsub) { if (shown(gsub) < gsub.txt.length) { gsub.full = 1; return; } if (gq.length) { gsub = null; stopVoice(); const q = gq.shift(); tell(q[0], q[1], { ...q[2], now: 1 }); } else hushTalk(); sfx('ui'); return; }
  if (pop) { sfx('ui'); popNext(); }
}
const popClear = all => { pops = all ? [] : pops.filter(q => q.k !== 'page'); if (pop && (all || pop.k === 'page')) popNext(); foot = null; };
const popScene = () => { pops = pops.filter(q => q.k === 'item'); if (pop && pop.k !== 'item') popNext(); foot = null; };
// anything hunting close by? then a click is a strike, not a way to close the box
const hunted = () => foes.some(f => alive(f) && !['idle', 'home', 'sleep'].includes(f.st) && dTo(f) < 11);
function popTick() {
  if (foot && --foot.l <= 0) foot = null; if (gsub && gsub.at && pl) { const a = gsub.at, d = hyp(a.x - pl.x, a.y - pl.y); if (d > (gsub.far || 2.75)) hushTalk(); }
  if (gsub) { if (inp.p.close) popClose(); return; } if (!pop) return; pop.age++;
  if (inp.p.close || (inp.p.use && pop.age > 24 && ['item', 'page'].includes(pop.k) && !near1())) { popClose(); delete inp.p.use; return; }
  if (pop.k === 'page' && pop.age > 20 && hyp(pop.x - pl.x, pop.y - pl.y) > 3) { popNext(); return; }
  const n = pop.k === 'item' ? pop.life : pops.length ? min(pop.life, max(300, readT(pop.s) * 66)) : pop.life; if (pop.age > n) popNext();
}
const closeKey = () => inp.dev === 'touch' ? cap_('Tap') : inp.dev === 'mouse' ? cap_('Left click') + ' or ' + cap_(pretty(kc('close'))) : keyName('close');
const footIc = (x, y, s) => { const i = foot.ic; if (!i) return; if (ICO[i]) drawIcon(i, x, y, s); else sign(i, x + 1, y + 1, foot.c); };
// the box has a picture layer of its own with finer pixels, so it stays small and the words stay sharp
const PLW = 224, PLH = 250; let PCV, PCX, PIMG, POUT, PK = 2, popUsed = false;
function popSize() { PK = OPT.big ? KS : KS >= 3 ? Math.round(KS * .67) : KS; if (!PCV) { [PCV, PCX] = layer(PLW, PLH); PIMG = PCX.createImageData(PLW, PLH); POUT = new Uint32Array(PIMG.data.buffer); } }
function onLayer(f) { popSize(); if (!popUsed) POUT.fill(0); popUsed = true; const a = OUT, b = W, c = H; OUT = POUT; W = PLW; H = PLH; try { f(); } finally { OUT = a; W = b; H = c; } if (popBox) { const [x, y, w, h] = popBox; popBox = [(DW - (PLW - x) * PK) / KS + 1, y * PK / KS + 1, w * PK / KS, h * PK / KS]; } }
const popFlip = () => { if (popUsed) { PCX.putImageData(PIMG, 0, 0); CX.drawImage(PCV, DW - PLW * PK, 0, PLW * PK, PLH * PK); } };
const popDraw = () => { popBox = null; if (gsub || pop || foot) onLayer(popDraw_); };
function popDraw_() {
  const s = gsub, p = pop; let w = min(POPW, W - 16), q = 1; const lh = 12, y = 7; let x = W - w - 8, h, L, T = [];
  if (s) { if (!OPT.big) { x += w - 166; w = 166; } const P = 28, tx = x + P + 10, tw_ = w - P - 15, [n, col] = WHO[s.m] || ['', COL.text]; L = wrap('b', s.txt, tw_); h = max(P + 10, 17 + L.length * lh + 15); q = 1; panel(x, y, w, h, .90); portrait(s.m, x + 5, y + 5, P, talkOf()); text('b', nm(n), tx, y + 2, col); let c = shown(s); L.forEach((l, i) => { if (c > 0) text('b', l.slice(0, c), tx, y + 15 + i * lh, COL.text); c -= l.length + 1; }); }
  else if (p) { const big = ['item', 'boss', 'page'].includes(p.k), I = big ? 30 : 16, ic = p.ic, ix = ic ? I + 8 : 0; q = min(1, p.age / 8); if (p.t) T = wrap('b', p.t, w - 14 - ix); L = p.s ? wrap('b', p.s, w - 14 - (p.k === 'page' ? 0 : ix)) : []; const top = p.k === 'page' ? max(ic ? I + 7 : 0, T.length * lh + 3) : T.length * lh; h = max(ic ? I + 10 : 0, 5 + top + L.length * lh) + 15; const X = x + Math.round((1 - q) * 10);
    panel(X, y, w, h, .90); if (ic) { if (ICO[ic]) slot(X + 5, y + 5, I - 2, ic, {}); else sign(ic, X + 7, y + 7, COL.gold); if (p.age < 14 && p.k === 'item') rect(X + 5, y + 5, I, I, 0xffffff, 1 - p.age / 14); } T.forEach((l, i) => text('b', l, X + 7 + ix, y + 2 + i * lh, COL.gold)); L.forEach((l, i) => text('b', l, X + 7 + (p.k === 'page' ? 0 : ix), y + 3 + top + i * lh, p.c || COL.text)); }
  else { L = wrap('b', foot.s, w - 34); h = max(24, 7 + L.length * lh); panel(x, y, w, h, .88); footIc(x + 5, y + 4, 16); L.forEach((l, i) => text('b', l, x + 26, y + 3 + i * lh, foot.c)); popBox = [x, y, w, h]; return; }
  text('b', closeKey() + (s ? shown(s) < s.txt.length ? ' show all' : gq.length ? ' next' : ' close' : pops.length ? ' next, ' + pops.length + ' more' : ' close'), x + w - 7, y + h - 15, COL.dim, { r: 1 }); popBox = [x, y, w, h];
  if (foot) { const l = foot.s, fw = tw('s', l) + 26; rect(x + w - fw, y + h + 2, fw, 14, 0x0b0a12, .72); footIc(x + w - fw + 3, y + h + 2, 13); text('s', l, x + w - fw + 20, y + h + 5, foot.c); }
}
