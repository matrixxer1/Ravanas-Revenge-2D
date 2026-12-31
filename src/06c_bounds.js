// ===== where a body may stand: every place has a hard border, and the border can be seen =====
const inR = (x, y, a, b, c, d) => x > a && x < c && y > b && y < d, inE = (x, y, cx, cy, rx, ry) => ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 < 1, inP = (x, y, P) => { let c = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) { const [a, b] = P[i], [d, e] = P[j]; if ((b > y) !== (e > y) && x < (d - a) * (y - b) / (e - b) + a) c = !c; } return c; };
const oval = (cx, cy, rx, ry, a0, a1, n) => { const o = []; for (let i = 0; i <= n; i++) { const a = (a0 + (a1 - a0) * i / n) * Math.PI / 180; o.push([cx + Math.cos(a) * rx, cy + Math.sin(a) * ry]); } return o; };
function fence(R, pts, kind, o = {}) { // stakes and rope, a handrail, or a low run of dressed stone
  const st = o.step || (kind === 'kerb' ? 1.05 : 1.5), P = []; for (let i = 0; i + 1 < pts.length; i++) { const [a, b] = pts[i], [c, d] = pts[i + 1], L = hyp(c - a, d - b), n = max(1, Math.round(L / st)); for (let k = i ? 1 : 0; k <= n; k++) P.push([lerp(a, c, k / n), lerp(b, d, k / n)]); }
  R.prop(() => { const zs = P.map(([x, y]) => o.z !== undefined ? o.z : R.hAt(x, y)), ramp = o.ramp || C.wood; for (let i = 0; i < P.length; i++) { const [x, y] = P[i], z = zs[i]; if (z < -2.5) continue; const q = P[i + 1], z1 = zs[i + 1];
    if (kind === 'kerb') { if (!q || z1 < -2.5) continue; const L = hyp(q[0] - x, q[1] - y), yw = Math.atan2(q[1] - y, q[0] - x), h = (o.h || .4) * (.92 + hash(i, 7) * .16); box((x + q[0]) / 2, (y + q[1]) / 2, min(z, z1), L - .05, o.w || .30, h, yw, ramp, null); continue; }
    const h = kind === 'rail' ? .82 : .74 + hash(i, 3) * .14; cap([x, y, z - .15], [x, y, z + h], .062, .05, ramp); if (kind === 'rope') ball(x, y, z + h, .062, ramp); if (!q || z1 < -2.5) continue;
    if (kind === 'rail') for (const f of [.78, .42]) cap([x, y, z + f], [q[0], q[1], z1 + f], .042, .042, ramp); else for (const f of [.62, .34]) { let p = [x, y, z + f]; for (let k = 1; k <= 5; k++) { const t = k / 5, s = [lerp(x, q[0], t), lerp(y, q[1], t), lerp(z, z1, t) + f - Math.sin(t * Math.PI) * .10]; cap(p, s, .028, .028, C.coir); p = s; } } } });
}
const ISLE = [[14.0, 4.6], [15.1, 2.9], [16.0, 1.4], [17.6, .8], [19.7, .8], [20.7, 2.1], [21.2, 3.5], [20.8, 6.5], [19.9, 8.5], [18.5, 9.2], [16.7, 9.2], [15.6, 8.7], [14.0, 8.6]];
const ZONE = {
  A1: (x, y) => inE(x, y, 7.2, 13, 5.3, 7.75) || inR(x, y, 5.55, -1.3, 8.65, 9.6),
  A2: (x, y) => inR(x, y, 4.95, 4.95, 13.05, 13.05) || inR(x, y, 7.55, 12.9, 10.45, 20) || inR(x, y, 6.1, 15.9, 11.9, 20) || (y > 19.45 && inE(x, y, 9, 20.5, 5.75, 6.6)) || inR(x, y, 5.9, -4.4, 12.1, 5.1) || inR(x, y, 5.1, -6.8, 12.9, -3.9),
  A3: (x, y) => inR(x, y, 1.9, 1.9, 27.5, 27.6) || inR(x, y, 20.3, 27.3, 25.7, 32.5) || inR(x, y, 4.8, .2, 8.9, 2.3) || inR(x, y, 5.9, -3.6, 7.7, .5) || inR(x, y, 4.8, -5.8, 8.8, -2.9),
  A4: (x, y) => inR(x, y, 3.3, 2.6, 14.1, 20.1) || inR(x, y, 6.85, 19.9, 8.15, 30.7) || inP(x, y, ISLE) || inR(x, y, 12.6, 4.6, 15.8, 8.7),
  A5: (x, y) => hyp(x - 12, y - 12) < 9.6 || inR(x, y, -6.9, 10.6, 3.6, 14) || inR(x, y, 10.5, 1.3, 13.5, 3.8),
  B1: (x, y) => inR(x, y, -.95, -2.6, 20.6, 37.5),
  B2: (x, y) => inR(x, y, 18.5, 21, 23.5, 28.5) || inR(x, y, 14.5, 15.5, 23.5, 21.5) || inR(x, y, 20.5, 9.5, 26.5, 15.6) || inR(x, y, 23.4, 9.5, 26.5, 25) || inR(x, y, 8.5, 15.5, 14.6, 19) || inR(x, y, 3.5, 11.4, 8.6, 19.5) || inR(x, y, 2.5, -2.4, 9.5, 3.1) || inR(x, y, -3, 20.6, 6.6, 28.4) || inR(x, y, 5, 2.9, 7.6, 11.6),
  B3: (x, y) => x > 1.5 && x < 6.4 + Math.sin(y * .21 + .4) * .8 && y > 0 && y < 32,
  B4: (x, y) => inR(x, y, 15, 1, 21.4, 23) || inR(x, y, 4.9, 10, 15.1, 14) || inR(x, y, .8, 7.5, 5, 16.5) || inR(x, y, 12.4, 15.6, 15.1, 18.6) || inR(x, y, 12.4, 4.4, 15.1, 7.4),
  C5: (x, y) => hyp(x - 13, y - 13) < 10.98 || inR(x, y, 22.6, 11.4, 28.4, 14.6),
};
const WETK = { ramp: C.slate, h: .30, w: .24 }, RAILS = {
  A1: R => { fence(R, [[9.45, 8.75], ...oval(7.2, 13, 5.5, 8.0, -28, 66, 10)], 'rope'); fence(R, oval(7.2, 13, 5.5, 8.0, 98, 206, 12), 'rope'); },
  A2: R => { fence(R, oval(9, 20.5, 6.0, 6.95, -4, 62, 5), 'rope'); fence(R, oval(9, 20.5, 6.0, 6.95, 116, 184, 5), 'rope'); for (const x of [4.75, 13.25]) fence(R, [[x, -6.9], [x, -4.1]], 'rope', { step: .95 }); },
  A3: R => { for (const x of [20.05, 25.95]) fence(R, [[x, 28], [x, 30.6]], 'rope'); for (const x of [4.6, 9.0]) fence(R, [[x, -3.1], [x, -5.6]], 'rail'); },
  A4: R => { fence(R, [[14.35, 9.0], [14.35, 20.35], [8.45, 20.35]], 'rail'); fence(R, [[6.4, 20.35], [3.15, 20.35], [3.15, 16.9]], 'rail'); for (const x of [6.62, 8.38]) fence(R, [[x, 23.6], [x, 30.3]], 'rail'); fence(R, [[14.75, 3.0], [15.75, 1.2], [16.6, .7]], 'rope'); fence(R, [[21.0, 1.9], [21.55, 3.4], [21.15, 6.6], [20.2, 8.75], [18.6, 9.5], [16.6, 9.5], [15.3, 8.95]], 'rope'); },
  A5: R => { if (S.F.ox) R.each((x, y, k) => { if (hyp(x - 12, y - 3.95) < 1.5 && R.H[k] > -.1 && R.H[k] < .13) R.set(k, .13, 'pale'); }); fence(R, oval(12, 12, 9.85, 9.85, -22, 136, 26), 'kerb', { ramp: C.stone, h: .42 }); fence(R, [[10.3, .85], [13.7, .85]], 'kerb', { ramp: C.stone, h: .95, w: .6, step: .85 }); },
  B1: R => { const k = { ramp: C.sand, h: .46 }; for (const [a, b] of [[-1.6, 1.8], [5.4, 24], [28.2, 37.8]]) fence(R, [[-1.2, a], [-1.2, b]], 'kerb', k); for (const [a, b] of [[-1.6, 1.7], [5.6, 28.6], [33, 37.8]]) fence(R, [[20.95, a], [20.95, b]], 'kerb', k); fence(R, [[-1.2, 37.8], [6.4, 37.8]], 'kerb', k); fence(R, [[11.6, 37.8], [20.95, 37.8]], 'kerb', k); },
  B2: R => { for (const p of [[[2.7, 2.8], [4.85, 2.8]], [[7.7, 2.8], [9.3, 2.8]], [[3.7, 11.7], [4.85, 11.7]], [[7.7, 11.7], [8.3, 11.7]], [[7.0, 19.2], [8.3, 19.2]]]) fence(R, p, 'rope', { step: .9 }); fence(R, [[26.2, 14.8], [26.2, 24.8], [23.6, 24.8]], 'rope'); fence(R, [[-2.8, 28.2], [6.3, 28.2], [6.3, 20.9]], 'rope'); },
  B4: R => { const k = { ramp: C.sand, h: .36 }; fence(R, [[15.2, 23.15], [18.0, 23.15]], 'kerb', k); fence(R, [[21.7, 22.9], [21.7, 16.3]], 'kerb', k); fence(R, [[21.7, 7.7], [21.7, 1.8]], 'kerb', k); },
  B5: R => { const k = { ramp: C.sand, h: .34 }; fence(R, [[2.2, 22.95], [17.8, 22.95]], 'kerb', k); fence(R, [[18.55, 22.2], [18.55, 13.75], [19.85, 13.75], [19.85, 10.25], [18.55, 10.25], [18.55, 1.8]], 'kerb', k); fence(R, [[8.7, -.3], [8.7, -1.3], [11.3, -1.3], [11.3, -.3]], 'kerb', k); },
  C1: R => { if (!S.F.stage && R.tq) return; fence(R, [[4.3, 8.8], [1.25, 8.8]], 'rope'); fence(R, [[8.0, 8.8], [10.8, 8.8], [10.8, 5.2]], 'rope'); fence(R, [[1.7, 27.2], [4.3, 27.2]], 'rope'); fence(R, [[8.0, 27.2], [10.8, 27.2], [10.8, 29.6]], 'rope'); fence(R, [[10.8, 34], [10.8, 35.8], [2.2, 35.8]], 'rope'); },
  C3: R => { fence(R, [[.8, 19.2], [19.0, 19.2], [19.0, 14.6]], 'rail'); fence(R, [[19.0, 11.8], [19.0, 6.75]], 'rail'); fence(R, [[19.0, 3.25], [19.0, .9]], 'rail'); fence(R, [[3.7, -.3], [3.7, -2.8], [5.8, -2.8], [5.8, -.3]], 'kerb', WETK); if (S.F.loom) { fence(R, [[19.8, 3.8], [24.4, 3.8]], 'kerb', WETK); fence(R, [[19.8, 6.2], [24.4, 6.2]], 'kerb', { ...WETK, h: .2 }); fence(R, [[24.5, 3.8], [24.5, 6.2]], 'kerb', WETK); } },
  C4: R => { fence(R, [[-.2, 8.7], [-1.8, 8.7], [-1.8, 11.3], [-.2, 11.3]], 'kerb', WETK); },
  C5: R => { fence(R, oval(13, 13, 11.0, 11.0, 13, 347, 64), 'kerb', WETK); fence(R, [[24.5, 11.7], [28.3, 11.7], [28.3, 14.3], [24.5, 14.3]], 'kerb', WETK); },
};
const court = (x, y) => hyp(x - 13, y - 13) < 10.98 && (x < 23.1 || y < 10.9 || y > 15.1), LOCK = { ox: [(x, y) => hyp(x - 12, y - 12) < 9.6 && x > 3.4, [7, 12]], kite: [(x, y) => y > .7 && x < (y > 9.9 && y < 14.1 ? 17.5 : 18.4), [14, 9]], mother: [court, [19, 13]], king: [court, [18.4, 13]] };
const setBounds = id => { if (ZONE[id]) { const z = ZONE[id], q = R.onLand; R.zone(q ? (x, y) => q(x, y) || z(x, y) : z); } R.lip = id === 'C5' ? 0 : .14; if (RAILS[id]) RAILS[id](R); }, sealArena = type => { [R.lock, R.spot] = LOCK[type]; }, sealed = () => !!(boss && !boss.dead);
function rescue(quiet) { // put the player back on sure footing
  const p = pl, good = q => q && R.free(q[0], q[1], R.hAt(q[0], q[1])), q = (quiet ? [p.safe, R.spot, R.entry] : [R.lock ? R.spot : R.entry, p.safe]).find(good) || R.entry;
  for (let i = 0; i < 12; i++) P_(p.x + rnd(-.3, .3), p.y + rnd(-.3, .3), p.gz + rnd(0, 1.4), { vz: .02, l: 34, c: 0x8ff0e0, s: 2 });
  p.x = q[0]; p.y = q[1]; p.gz = p.z = R.hAt(p.x, p.y); p.lost = 0; p.hist.length = 0; for (const o of portals) { o.arm = 0; o.t = 0; } if (p.act && p.act.n !== 'dead') { p.act = null; p.t = 0; } p.inv = max(p.inv || 0, 40); camSnap = 1; sfx('ui'); if (!quiet) say('Back on firm ground.', COL.teal, 120);
}
function stayOn(p) { // the last net: a body that has somehow left the ground goes back to it
  if (R.lock && !sealed()) R.lock = null; const a = p.act && p.act.n; if (a === 'climb' || AIR[a] || a === 'dead' || p.hp <= 0) { p.lost = 0; return; }
  const h = R.hAt(p.x, p.y), i = R.ci(p.x, p.y); if (i < 0 || h < -2.5 || (R.zn && !R.zn(p.x, p.y)) || (R.lock && !R.lock(p.x, p.y)) || R.lev[R.B[i]] - h > .9) { if ((p.lost = (p.lost || 0) + 1) > 8) rescue(true); } else p.lost = 0;
}
