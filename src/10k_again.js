// ===== when the story is over: a gate of still water in the last court. Any guardian can be met again behind it, and nothing done there changes the save =====
let AGN = null, agnI = 0; // the fight being played again: { k, keep: the save as it was }
const AGB = [ // key, name, picture, area, where he stands (x, y, facing), the flag that says "beaten", one line
  ['ox', 'The Gate Ox', 'bOx', 'A5', 5.6, 12, 0, 'ox', 'The keeper of the first lock.'],
  ['kite', 'The Gilt Kite', 'bKite', 'B5', 14.4, 12, Math.PI, 'kite', 'The keeper of the second lock.'],
  ['mother', 'The Bell Mother', 'bBell', 'C5', 21.2, 13, Math.PI, 'mother', 'She holds the space after the note.'],
  ['king', 'Ravana', 'bKing', 'C5', 18.4, 13, Math.PI, 'ending', 'Ten mouths above one empty throat.'],
  ['tender', 'The Chain Tender', 'still', 'A2', 27.5, 3.4, -Math.PI / 2, 'tender', 'It never stopped pulling.', 'crackA2'],
  ['captain', 'The Screen Captain', 'image', 'B2', 1.4, 27.2, -Math.PI / 2, 'captain', 'His panel takes every blow from the front.', 'crackB2'],
  ['weaver', 'The Thread Weaver', 'needle', 'C3', -15, -6.0, -Math.PI / 2, 'weaver', 'Everything here does what her threads tell it to.', 'crackC3'],
  ['smith', 'The Ash Smith', 'silence', 'C4', 8, -5.4, -Math.PI / 2, 'smith', 'Still at work long after the fire went out.', 'crackC4'],
];
const agnKnown = q => q[0] === 'king' || !!F()[q[7]], agnMark = (q, d) => S.seen['re_' + q[0] + d];
// through the water: the save is put aside whole, and the fight is played with a copy of it
function agnGo(q, d) {
  const keep = JSON.stringify(S); closeMenu(); sfx('perfect'); sfx('wave'); AGN = { k: q[0], q, d, keep, t: 0, won: 0 }; const f = S.F; S.diff = d; S.due = 0; S.pile = null; f.dawn = f.ending = f.pending = 0; f.trial = f.kingSeen = 1; if (q[0] !== 'king') f[q[7]] = 0; if (q[9]) f[q[9]] = 1; S.drinks = maxDr();
  load = { to: q[3], x: q[4], y: q[5], yaw: q[6], t: 0, go: () => { killed = {}; if (q[0] === 'king') startKing(); else enterRoom(q[3], q[4], q[5], q[6]); portals = []; const bp = q[0] === 'king' ? { k: 'boss', t: q[1], s: q[8], ic: q[2] } : null; chests_ = []; camps = []; actors = []; FG = null; popClear(1); gots = []; got = null; gotY = 0; if (q[9]) acts = []; else acts = acts.filter(a => !a.lamp); foes = foes.filter(o => o.type === q[0]); spawnFoes = () => {}; const o = foes[0]; if (o && q[9]) { o.onDie = null; o.hide = 0; boss = null; popUp({ k: 'boss', t: q[1], s: q[8], ic: q[2] }); } if (bp) popUp(bp); pl.hp = maxHP(); pl.st = maxSt(); say(DIFF[d].n + '. Your save is safe. Whatever happens here is only a memory.', COL.teal, 260); } }; mode = 'load'; pl.lock = null;
}
function agnEnd(won) { // back to the court as it was, with a mark in the gate if he won
  const q = AGN; if (!q) return; AGN = null; endG = null; FG = null; coins = []; stopVoice(); S = mend(JSON.parse(q.keep)); if (won) S.seen['re_' + q.k + q.d] = 1; pl.hp = maxHP(); mode = 'load';
  load = { to: 'C5', x: 9.7, y: 9.7, yaw: Math.PI * .25, t: 0, go: () => { killed = {}; enterRoom('C5', 9.7, 9.7, Math.PI * .25); pl.hp = maxHP(); pl.st = maxSt(); mode = 'play'; save(); mode = 'load'; if (won) { sfx('chime'); sparkle(AGP[0], AGP[1], 2, 40, [0xffd76a, 0xffffff, 0x8ff0e0]); } say(won ? q.q[1] + ' falls again. The gate keeps a mark for it.' : 'The memory lets you go. The gate is still open.', won ? COL.gold : COL.teal, 260); } };
}
function agnTick() { const a = AGN; if (!a || !a.q[9]) return; a.t++; if (a.t > 40 && !foes.some(f => f.type === a.k && !f.dead)) { if (++a.won === 1) { sfx('brk'); slow = 24; } if (a.won > 150) agnEnd(1); } }
// ---- the gate: a tall ring of bronze and gold with ten small faces going round it, and water standing upright inside
const AGP = [8.1, 8.1];
function agnGate() {
  const [x, y] = AGP, z = R.hAt(x, y), D = .7071, at = (u, h) => [x + u * D, y - u * D, z + h], rx = 1.45, rz = 1.95, c0 = 2.35, WC = [0x0e1a3a, 0x17406a, 0x1f7f8c, 0x2fd0c4, 0x8ff0e0, 0xe8fff4], GC = [0x5a1f6a, 0xa03a7a, 0xf08a4a, 0xffd76a, 0xfff4c0];
  lv(x, y, z + 2.2, () => { const t = TIME, near_ = clamp(1 - (hyp(pl.x - x, pl.y - y) - 1.5) / 5, 0, 1), sh = (u, v) => { const r = hyp(u, v); if (r > .97) return -1; const a = Math.atan2(v, u), s = Math.sin(a * 3 - r * 9 + t * 1.6) * .5 + Math.sin(a * 5 + r * 14 - t * 2.3) * .28 + Math.sin(r * 26 - t * 4) * .22 * near_, g = clamp(.42 + s * .34 + (r > .82 ? .28 : 0) - (r < .3 ? .22 : 0), 0, .999); return s * near_ > .52 - r * .1 ? GC[floor(g * 5)] : WC[floor(g * 6)]; };
    const A = at(-rx, c0 - rz), B = at(rx, c0 - rz), C_ = at(rx, c0 + rz), E = at(-rx, c0 + rz), nn = [D, D, 0]; tri(A, B, C_, C.teal, (p, q) => sh(-1 + 2 * p + 2 * q, -1 + 2 * q), nn); tri(A, C_, E, C.teal, (p, q) => sh(-1 + 2 * p, -1 + 2 * p + 2 * q), nn);
    let P = null; for (let i = 0; i <= 28; i++) { const a = i / 28 * TAU, p = at(Math.cos(a) * rx * 1.04, c0 + Math.sin(a) * rz * 1.04); if (P) cap(P, p, .13, .13, i % 4 === 0 ? C.gold : C.brass); P = p; } for (let i = 0; i < 10; i++) { const a = i / 10 * TAU + t * .22, p = at(Math.cos(a) * (rx + .38), c0 + Math.sin(a) * (rz + .34)), g = .5 + .5 * Math.sin(t * 2 + i * 1.9); ell(p, ...rotA(Math.PI / 4), .10, .17, .21, C.gold); for (const s of [-1, 1]) ball(p[0] + .10 + s * .06 * D, p[1] + .10 - s * .06 * D, p[2] + .04, .035, g > .5 ? C.scarlet : C.dark); }
    for (const s of [-1, 1]) { const p = at(s * 1.0, .1); box(p[0], p[1], z, .55, .8, .42, -Math.PI / 4, C.stone); box(p[0], p[1], z + .42, .42, .6, .16, -Math.PI / 4, C.gold); } }, { g: null });
  R.seg(x - 1.5 * D, y + 1.5 * D, x + 1.5 * D, y - 1.5 * D, .35); lights.push({ x: x + .8, y: y + .8, z: z + 1.8, r: 5.5, c: 0x4fd8d0, k: .7 });
  act({ x: x + 1.3, y: y + 1.3, r: 1.7, ih: 2.2, label: 'Look into the gate of still water', fn: () => agnMenu() });
  const f0 = R.tickFx; R.tickFx = () => { if (f0) f0(); if (tick % 4 === 0) { const a = rnd(TAU), p = at(Math.cos(a) * rx, c0 + Math.sin(a) * rz); P_(p[0], p[1], p[2], { vz: .012, vx: .01, vy: .01, l: 46, c: [0x8ff0e0, 0xffd76a, 0xffffff][rnd(3) | 0] }); } };
  if (!S.seen.agn) later(80, () => { if (S.seen.agn) return; S.seen.agn = 1; camT = { x, y, t: 200 }; sfx('wave'); sfx('chime'); sparkle(x, y, z + 2.2, 40, [0x8ff0e0, 0xffd76a, 0xffffff]); say('Water stands upright in the court. The guardians are still in there, and they remember you.', COL.teal, 320); save(); });
}
function agnMenu() {
  let d = S.diff; const turn = v => () => { d = (d + v + DIFF.length) % DIFF.length; }, it = AGB.map((q, i) => { const k = agnKnown(q); return { ic: k ? q[2] : 'mark', label: k ? q[1] : '? ? ?', dim: !k, left: turn(-1), right: turn(1), fn: () => { if (k) { agnI = i; agnGo(q, d); } } }; }); it.push({ ic: 'back', label: 'Step away', fn: closeMenu }); sfx('ui');
  openMenu({ items: it, i: agnI, draw: m => { const w = min(372, W - 16), h = 214, x = (W - w) / 2 | 0, y = max(2, (H - h) / 2 | 0), q = AGB[m.i], k = q && agnKnown(q); dim(.5); panel(x, y, w, h); text('t', 'The gate of still water', W / 2, y + 5, COL.gold, { c: 1 });
    // the three difficulties, side by side. Left and right change them from any line
    let X = x + 18; DIFF.forEach((D, i) => { const l = tw('b', D.n) + 16, on = i === d, hot = inp.mx >= X && inp.mx < X + l && inp.my >= y + 33 && inp.my < y + 49; if (hot && inp.p.click) { d = i; sfx('ui'); inp.p.click = 0; inp.over = -1; } rect(X, y + 33, l, 15, on ? 0x7a2430 : 0x1a1430, .9); rect(X, y + 47, l, 1, on ? COL.gold : hot ? COL.text : 0x574c56); text('b', D.n, X + l / 2, y + 34, on ? 0xfff6de : hot ? COL.text : COL.dim, { c: 1 }); X += l + 6; }); text('s', 'left and right', X + 4, y + 38, COL.dim);
    drawList(m, x + 20, y + 56, 176); for (let j = 0; j < AGB.length; j++) for (let e = 0; e < DIFF.length; e++) if (agnMark(AGB[j], e)) { const a = x + 172 + e * 8, b = y + 59 + j * 14; rect(a, b, 5, 5, [0x8ff0e0, 0xffd76a, 0xff5a3c][e]); rect(a + 1, b + 1, 2, 2, 0xffffff); }
    const px = x + 212, pw = w - 228; rect(px, y + 56, pw, 84, 0x120c22, .9); rect(px, y + 56, pw, 1, COL.gold); rect(px, y + 139, pw, 1, COL.gold); drawIcon(q && k ? q[2] : 'mark', px + pw / 2 - 28 | 0, y + 63, 56, k ? {} : { dim: .4 }); text('b', q && k ? q[1] : q ? 'Not met yet' : '', px + pw / 2, y + 123, COL.gold, { c: 1 }); const L = wrap('s', q ? k ? q[8] : 'One of the hidden guardians. Find it out there first.' : 'Back to the court.', pw); L.forEach((l, i) => text('s', l, px, y + 146 + i * 9, COL.text)); wrap('s', DIFF[d].note, pw).forEach((l, i) => text('s', l, px, y + 170 + i * 9, COL.teal)); text('s', 'A fight in the gate never changes your save.', px, y + 200, COL.dim); } });
}
