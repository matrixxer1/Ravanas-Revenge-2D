// ===== the dodge cue: at the last moment a red warning flashes, and a double chime sounds. Pressing dodge on it is a perfect dodge =====
// how many ticks before the blow the flash comes: the middle of the perfect window, plus the time a person needs to react
const dLead = () => { const q = dif().q; return Math.round((q[0] + q[1]) / 2) + 12; };
let lastCue = -99;
function cueAt(x, y, near_) { lastCue = tick; if (near_) { snd('dodgeC', x, y, 'Dodge now'); if (!S.seen.rdc) { S.seen.rdc = 1; later(50, () => say('Red ground cannot be parried. Dodge when it flashes.', COL.gold, 260)); } } }
// is the player standing in, or almost in, the marked ground?
function inTell(f) { const t = f.tell; if (!t || t.k === 'wallT' || t.k === 'flood') return true; const e = .7; if (t.k === 'lane') return inLane(f.x, f.y, t.yaw, t.len + e, t.w + e); if (t.k === 'cone') return inArc(f.x, f.y, t.yaw, t.len + e, min(360, t.ang + 30)); if (t.k === 'tri') return hyp(pl.x - t.x, pl.y - t.y) < (t.r || .8) + 1.1; if (t.k === 'ring') return hyp(pl.x - f.x, pl.y - f.y) < t.r + 1; return hyp(pl.x - f.x, pl.y - f.y) < 6; }
// eta: ticks until the blow would land on the player
function dodgeAt(f, eta) { const L = dLead(); if (eta > L + 3) f.dk = 0; if (f.dk || eta > L) return; f.dk = 1; f.df = f.df0 = max(8, Math.round(eta)); f.dn = inTell(f); cueAt(f.x, f.y, f.dn); }
// a dodge that was timed right counts as perfect even if it has already carried the player out of the red ground
function wellDodged() { const a = pl.act; if (mode === 'play' && pl.hp > 0 && a && a.n === 'dodge' && !a.perf && pl.t >= dif().q[0] && pl.t <= dif().q[1]) perfDodge(a); }
const stillRed = f => !f.dk || f.df > 0;
// a charging ox: ticks until it reaches something that far away, t ticks into the charge
const oxRun = (d, t) => { let s = 0, k = 0; while (s < d - 3.1 && k < 90) { k++; s += min(.24, .06 + (t + k) * .025); } return k; };
// rings and walls of sound or water carry their own flash
function waveCue(w, eta) { const L = dLead(); if (w.dk || eta > L || eta < 0) return; w.dk = 1; if (tick - lastCue < 24) return; w.df = w.df0 = max(8, Math.round(eta)); cueAt(pl.x, pl.y, 1); }
const flashK = q => { const u = 1 - q.df / (q.df0 || 1); return u < .12 ? .6 + u / .3 : Math.pow(1 - (u - .12) / .88, .55); };
const flashC = (q, k) => q && (q[1] >= .88 ? [mixc(q[0], 0xffffff, .9 * k), 1] : [mixc(q[0], 0xff2c1c, k), q[1] + (.92 - q[1]) * k]);
{ const d0 = drawTell, m0 = decal; drawTell = f => { if (!(f.df > 0)) return d0(f); const k = flashK(f), flood = f.tell && f.tell.k === 'flood'; let n = 0; // safe ground (pale blue) never turns red
  decal = (x, y, z, r, fn, tol) => { const first = n++ === 0; if (flood && !first) return m0(x, y, z, r, fn, tol); m0(x, y, z, r, (a, b, c, d) => { const q = fn(a, b, c, d); return q && !flood && (q[0] === 0x8ff0e0 || q[0] === 0x2fd0c4) ? q : flashC(q, k); }, tol); }; try { d0(f); } finally { decal = m0; } }; }
