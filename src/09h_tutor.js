// ===== the first two baskets teach the two answers to a white glint. Time stops before every step =====
let tut = null;
const tutLock = () => !!(tut && (tut.stop || tut.hold));
const GOON = p => p.use || p.ok || p.click || p.atk || p.close, tutFoe = id => foes.find(f => f.id === id);
// each step: title, words, a picture, the key to press (or none = go on), what happens then
const LESSON = {
  lock1: { ic: 'lock', t: 'Lock on', s: 'A basket that walks. Lock on, so you always face it.', key: 'lock', lab: 'Lock on', go(f) { pl.lock = f; sfx('ok'); tut.f = f; tut.hold = 1; f.wait = 20; go(f, 'move'); f.wait = 16; step_('see1'); } },
  see1: { ic: 'eye', t: 'Watch it', s: 'Its rim lifts. Wait for the white glint.', run: 1, until: f => f.st === 'wind' && f.gl > 0, next: 'glint1' },
  glint1: { ic: 'eye', t: 'White glint', s: 'This glint means a strike you can parry. Next, wait until it is almost touching you.', go() { step_('fly1'); } },
  fly1: { ic: 'shield', t: 'Get ready', s: 'Not yet...', run: 1, until: f => f.st === 'act' && (dTo(f) < 1.25 || f.t >= 7), next: 'parry' },
  parry: { ic: 'shield', t: 'Parry now!', s: 'Just before it touches you. This is the moment to learn.', key: 'parry', lab: 'Parry', now: 1, go(f) { pl.inv = 0; begins('parry'); pl.t = 5; pl.yaw = Math.atan2(f.y - pl.y, f.x - pl.x); f.done = false; { const s = S.seen.rip; S.seen.rip = 1; strike(f, true, 1, 'parry'); S.seen.rip = s; } f.brk = 0; f.post = 0; go(f, 'reel'); f.hop = 0; f.flip = 9999; f.wait = 1e9; rays(pl.x + Math.cos(pl.yaw) * .7, pl.y + Math.sin(pl.yaw) * .7, pl.gz + 1.2, { r: 40, l: 30 }); step_('show1'); } },
  show1: { run: 1, quiet: 1, n: 24, next: 'told1' },
  told1: { ic: 'shield', t: 'Perfect parry', s: 'A ring of sparks and a clang. The hit does nothing to you, and the creature is thrown on its back.', go() { step_('light'); } },
  light: { ic: 'sword', t: 'Light attack', s: 'It is helpless. Strike it, and keep pressing. Four in a row end with a wide cut.', key: 'atk', lab: 'Strike', go(f) { tut.hold = 0; pl.act = null; tryAct('atk'); step_('free1'); } },
  free1: { ic: 'sword', t: 'Light attack', s: 'Keep striking until it breaks.', run: 1, until: f => f.dead, next: 'coins' },
  coins: { ic: 'gourd', t: 'Shells', s: 'Creatures spill Shells. Walk over them to pick them up.', run: 1, n: 110, go2() { const c = tutFoe('c2'); if (!c) { tutEnd(); return true; } c.hide = 0; S.seen.a1b = 1; rise(c); c.hp = min(c.hp, 30); tut.f = c; step_('weave'); return true; } },
  weave: { ic: 'eye', t: 'Another one', s: 'Creatures can appear out of nothing. You will see it coming.', run: 1, until: f => f.st !== 'spawn', next: 'lock2' },
  lock2: { ic: 'lock', t: 'Lock on', s: 'Face this one too. This time you will dodge.', key: 'lock', lab: 'Lock on', go(f) { pl.lock = f; sfx('ok'); tut.hold = 1; go(f, 'move'); f.wait = 12; step_('see2'); } },
  see2: { ic: 'eye', t: 'Watch it', s: 'Wait for the glint.', run: 1, until: f => f.st === 'wind' && f.gl > 0, next: 'fly2' },
  fly2: { ic: 'dodge', t: 'Get ready', s: 'Not yet...', run: 1, until: f => f.st === 'act' && (dTo(f) < 1.25 || f.t >= 7), next: 'dodge' },
  dodge: { ic: 'dodge', t: 'Dodge now!', s: 'At the last moment, step through the strike. Hold a direction to choose where you go.', key: 'dodge', lab: 'Dodge', now: 1, go(f) { const d = inp.dir(), y = dirTo(f) + Math.PI; let m = d[0] || d[1] ? d : null; if (!m) { for (const u of [1.5, -1.5, 2.2, -2.2, .8]) { const q = [Math.cos(y + u), Math.sin(y + u)]; if (R.free(pl.x + q[0] * 1.6, pl.y + q[1] * 1.6, pl.gz)) { m = q; break; } } m = m || [Math.cos(y + Math.PI), Math.sin(y + Math.PI)]; } pl.inv = 0; begins('dodge', { d: m, x0: pl.x, y0: pl.y, back: false }); pl.yaw = Math.atan2(m[1], m[0]); pl.t = 4; hitPl(1, { kind: 'parry', x: f.x, y: f.y }); f.done = true; if (!OPT.calm) slow = 44; step_('show2'); } },
  show2: { run: 1, quiet: 1, n: 46, next: 'told2' },
  told2: { ic: 'dodge', t: 'Perfect dodge', s: 'A pale shadow stays behind and the world slows down. You also get some stamina back.', go(f) { go(f, 'rec'); f.wait = 900; step_('heavy'); } },
  heavy: { ic: 'heavy', t: 'Heavy attack', s: 'Now hit it hard. Slow, but it breaks a guard far faster. Hold the button for an even harder blow.', key: 'heavy', lab: 'Heavy', go(f) { tut.hold = 0; pl.act = null; pl.st = maxSt(); pl.lock = f; tryAct('heavy'); step_('free2'); } },
  free2: { ic: 'heavy', t: 'Heavy attack', s: 'Finish it with a heavy attack.', run: 1, until: f => f.dead, next: 'end' },
  end: { run: 1, quiet: 1, n: 40, go2() { tutEnd(1); return true; } },
};
const step_ = k => { tut.k = k; tut.t = 0; tut.stop = LESSON[k].run ? 0 : 1; if (tut.stop) sfx('ui'); };
function tutEnd(done) { const f = tut && tut.f; tut = null; S.seen.tut = 1; S.seen.t2 = S.seen.t3 = 1; if (f && !f.dead) { f.flip = min(f.flip || 0, 60); f.wait = min(f.wait || 0, 60); if (f.t > 60) f.t = 0; } if (!done) { const c = tutFoe('c2'); if (c && c.hide) S.seen.tutS = 1; } popUp({ t: 'Remember', s: 'White glint: ' + keyPlain('parry') + ' to parry or ' + keyPlain('dodge') + ' to dodge. Red ground: get out of the way. ' + keyPlain('drink') + ' drinks from the gourd.', ic: 'lamp' }); save(); }
function tutStart() { const f = tutFoe('c1'); tut = { f, k: '', t: 0, stop: 1, hold: 0, ak: 0 }; pop = null; pops = []; foot = null; hushTalk(); pl.act = null; pl.mv = 0; f.yaw = dirTo(f); step_('lock1'); }
// returns true while time stands still
function tutTick() { const q = LESSON[tut.k], p = inp.p, f = tut.f; tut.t++; if (inp.p.pause) { inp.p = {}; if (pl.hp > 0) { sfx('ui'); confirmBox('Skip the whole lesson? It teaches parry, dodge, light and heavy attacks. You will not see it again in this game.', () => tutEnd(), 'No, keep learning', 'Yes, skip it'); } return true; } if (pl.hp <= 0) { tut = null; return false; }
  if (tut.stop) { if (tut.t > (q.key ? 4 : 16) && (q.key ? p[q.key] : GOON(p))) { inp.p = {}; q.go(f); return true; } if (!q.key || !p.journal) { inp.p = {}; } tick++; if (impN > 0) impN--; snapPrev(); camUpdate(); return true; }
  if (tut.hold) { inp.p = {}; inp.h = {}; inp.ax = [0, 0]; pl.buf = null; pl.st = maxSt(); if (f && f.st === 'move' && !pl.act) pl.yaw = turnTo(pl.yaw, Math.atan2(f.y - pl.y, f.x - pl.x), .2); }
  if (q.n ? tut.t >= q.n : q.until && q.until(f)) { if (q.go2) return q.go2(f); if (q.next === 'end' || !LESSON[q.next].run) { step_(q.next); return !!tut.stop; } step_(q.next); } return false; }
const tutCam = (x, y, z) => { const f = tut.f, sp = f && f.st === 'spawn', on = f && !f.dead && (sp || dTo(f) < 6); if (sp) return [lerp(pl.x, f.x, .8), lerp(pl.y, f.y, .8), pl.z + .4, 1.6]; return on ? [(pl.x + f.x) / 2, (pl.y + f.y) / 2, pl.z + .35, LESSON[tut.k].until && !tut.hold ? 1 : 1.5] : [x, y, z, 1]; };
function tutDraw() { if (!tut) return; const q = LESSON[tut.k]; if (q.quiet) return; popBox = null; onLayer(() => tutBox(q)); if (q.key && tut.stop) { const on = tick % 30 < 18, [a, b] = uiP(pl.x, pl.y, pl.z + 2.5); text('b', keyName(q.key) + ' ' + q.lab, a, b - 6 - (on ? 1 : 0), on ? 0xffffff : COL.gold, { c: 1, ol: 1 }); } }
function tutBox(q) { const w = POPW + 12, x = W - w - 8, y = 7, L = wrap('b', q.s, w - 16), h = 30 + L.length * 12 + (q.key || tut.stop ? 23 : 5) + 13, on = tick % 30 < 18;
  panel(x, y, w, h, .95); if (tut.stop) rect(x + 1, y + 1, w - 2, 1, on ? 0xfff6de : COL.gold); rect(x + 7, y + 6, 18, 18, 0x7a2430, .9); sign(q.ic, x + 10, y + 9, COL.gold); text('b', q.t, x + 32, y + 8, q.now ? on ? 0xffffff : 0xff8a5c : COL.gold); L.forEach((l, i) => text('b', l, x + 9, y + 27 + i * 12, COL.text)); const by = y + 30 + L.length * 12;
  if (q.key && tut.stop) { const k = keyName(q.key), lw = tw('b', k + ' ' + q.lab) + 16; rect(x + 8, by, lw, 17, on ? 0x7a2430 : 0x3a1a34); rect(x + 8, by + 16, lw, 1, COL.gold); text('b', k + ' ' + q.lab, x + 16, by + 1, on ? 0xffffff : COL.gold); } else if (tut.stop) text('b', nextCap() + ' go on', x + 9, by + 1, on ? 0xffffff : COL.gold);
  text('b', keyName('pause') + ' skip the lesson', x + w - 7, y + h - 15, COL.dim, { r: 1 }); }
