// ===== scenery pieces (drawn once into the room picture) and small live props =====
const AX = [1, 0, 0], AY = [0, 1, 0], AZ = [0, 0, 1];
const rotA = y => [[Math.cos(y), Math.sin(y), 0], [-Math.sin(y), Math.cos(y), 0], AZ];
// ---- places that must stay in plain sight: lamps, chests, rings and the things to look at. No plant grows in front of them
const KEEP = { A1: [[8.4, 11.4], [6.6, -32.8], [5.9, 12.6], [-13.4, -21.2]], A2: [[10, 54], [6, -14], [-17.8, 48.6], [34.8, 52.4]], A3: [[33.5, -8.9], [-16, 25], [17, -19], [24, 62.4]], A4: [[16.2, 16.6], [30.6, -11.8], [8.6, 33.4], [8, 43.2], [9.6, -22.8], [13, 18]] };
// w: how wide the plant is, h: how high. A palm hides things with its crown, a bush with its body
function hides(x, y, w, h, crown = 0) { for (const [a, b] of KEEP[room] || []) { const s = abs((x - y) - (a - b)), d = (x + y) - (a + b); if (d < -.4) continue; if (crown ? s < w + .5 && d > ((h - crown) * VZ - 36) / 8 && d < (h + .8) * VZ / 8 || s < .5 && d < h * VZ / 8 : s < w + .7 && d < h * VZ / 8 + .8) return true; } return false; }
function pTree(R, x, y, z, s = 1, o = {}) {
  const bark = (X, Y, Z, v, d) => pick(C.dark.concat(C.wood.slice(3, 5)), v * .95 + (vn((X - Y) * 7, Z * 2.2) - .5) * .55, d), rs = o.seed || 1, h = (o.h || 4.6) * s, lean = o.lean || [0, 0];
  R.prop(() => {
    const top = [x + lean[0], y + lean[1], z + h];
    for (let k = 0; k < 7; k++) { const a = k / 7 * TAU + rs, l = (1.1 + hash(k, rs) * .9) * s; cap([x, y, z + .55 * s], [x + Math.cos(a) * l, y + Math.sin(a) * l, z + .02], .32 * s, .07 * s, C.wood, bark); }
    cap([x, y, z], V3.lerp([x, y, z], top, .5), .66 * s, .44 * s, C.wood, bark); cap(V3.lerp([x, y, z], top, .5), top, .44 * s, .34 * s, C.wood, bark);
    for (let k = 0; k < 6; k++) { const a = k / 6 * TAU + rs * 2; cap(V3.lerp([x, y, z], top, .72 + k * .04), [top[0] + Math.cos(a) * 1.9 * s, top[1] + Math.sin(a) * 1.9 * s, top[2] + .7 * s], .2 * s, .08 * s, C.wood, bark); }
    G.kf = 1;
    const leaf = (X, Y, Z, v, d) => { const q = floor((X + Y) * 4 - Z * 9.8), k = hash(floor((X - Y) * 5.4 + (q & 1) * .5), q); return pick(C.leaf, v * 1.02 + (k > .7 ? .2 : k < .34 ? -.2 : 0) - .1, d * .5); };
    for (let k = 0; k < (o.n || 24) * 2.2; k++) { const a = hash(k, rs) * TAU, q = Math.sqrt(hash(rs, k + 9)) * (o.sp || 2.5) * 1.12 * s, rr = (.42 + hash(k, 3) * .5) * s, cx = top[0] + Math.cos(a) * q, cy = top[1] + Math.sin(a) * q, cz = top[2] + (.9 - q / (o.sp || 2.5) * .75 + hash(k, 8) * .6) * s; ball(cx, cy, cz, rr, C.leaf, leaf); R.cano.push([cx, cy, cz, rr]); }
    G.kf = 0;
    if (o.jack) for (const [a, q, r] of [[.4, 2.3, .24], [2.4, 1.7, .3], [5.4, 2.9, .22], [1.2, 3.2, .2]]) ell([x + Math.cos(a) * .55, y + Math.sin(a) * .55, z + q], AX, AY, AZ, r * .8, r * .8, r * 1.25, C.grass, (X, Y, Z, v, d) => pick(C.grass, v + .22 + (hash(floor(X * 16 - Y * 16), floor(Z * 18)) - .5) * .3, d));
  });
  R.col(x, y, .7 * s);
}
function pBush(R, x, y, z, s = 1, sd = 1) { if (hides(x, y, .75 * s, .9 * s)) return; R.prop(() => { for (let k = 0; k < 7; k++) { const a = hash(k, sd) * TAU, q = hash(sd, k) * .5 * s; ball(x + Math.cos(a) * q, y + Math.sin(a) * q, z + (.12 + hash(k, 5) * .3) * s, (.2 + hash(k, 7) * .16) * s, C.leaf, (X, Y, Z, v, d) => pick(C.leaf, v + (hash(floor((X - Y) * 9), floor((X + Y) * 5 - Z * 10)) - .5) * .4, d * .6)); } }); }
function pTuft(R, x, y, z, n = 6, ramp = C.grass, h = .5) { if (h > .6 && hides(x, y, .3, h)) return; R.prop(() => { for (let k = 0; k < n; k++) { const a = hash(k, floor(x * 9)) * TAU, q = hash(k, floor(y * 9)) * .22; cap([x + Math.cos(a) * q, y + Math.sin(a) * q, z], [x + Math.cos(a) * (q + .16), y + Math.sin(a) * (q + .16), z + h * (.6 + hash(k, 2) * .6)], .03, .012, ramp); } }); }
function pLotus(R, x, y, z, n = 5, fl = 1, sd = 1) {
  R.prop(() => { for (let k = 0; k < n; k++) { const a = hash(k, sd) * TAU, q = Math.sqrt(hash(sd, k)) * n * .13, r = .2 + hash(k, 4) * .16, px = x + Math.cos(a) * q, py = y + Math.sin(a) * q, na = hash(k, 6) * TAU; ell([px, py, z + .03 + hash(k, 1) * .05], AX, AY, AZ, r, r, .035, C.lotus, (X, Y, Z, v, d) => { const an = Math.atan2(Y - py, X - px); if (abs(angDiff(an, na)) < .28 && hyp(X - px, Y - py) > .05) return -1; return pick(C.lotus, v + (abs(Math.sin(an * 5)) < .2 ? -.12 : .04), d); }); }
    for (let k = 0; k < fl; k++) { const a = hash(k + 50, sd) * TAU, q = hash(sd, k + 40) * .5, px = x + Math.cos(a) * q, py = y + Math.sin(a) * q, zz = z + .18 + hash(k, sd) * .2; cap([px, py, z], [px, py, zz], .02, .02, C.lotus); bloom(px, py, zz, .15); } });
}
function bloom(x, y, z, r) { for (let k = 0; k < 6; k++) { const a = k / 6 * TAU; ell([x + Math.cos(a) * r * .6, y + Math.sin(a) * r * .6, z + r * .35], V3.nrm([Math.cos(a), Math.sin(a), 1]), [-Math.sin(a), Math.cos(a), 0], V3.nrm([-Math.cos(a), -Math.sin(a), 1]), r * .7, r * .36, r * .2, C.pink); } ell([x, y, z + r * .55], AX, AY, AZ, r * .42, r * .42, r * .8, C.pink); ball(x, y, z + r * .9, r * .2, C.gold); }
const plankMf = yaw => (X, Y, Z, v, d) => { const c = Math.cos(yaw), s = Math.sin(yaw), a = X * c + Y * s, b = -X * s + Y * c; return pick(C.wood, v + (vn(a * 1.5, b * 9 + Z * 9) - .5) * .4 - (abs((b + Z) * 5 - Math.round((b + Z) * 5)) < .09 ? .2 : 0), d); };
// upturned or upright canoe. up=1 is right way up
function canoe(x, y, z, yaw, len, up, tilt = 0) {
  const c = Math.cos(yaw), s = Math.sin(yaw), P = (a, b, h) => [x + a * c - b * s, y + a * s + b * c, z + h], n = 12, mf = G.s ? (X, Y, Z, v, d) => { const cc = Math.cos(yaw), ss = Math.sin(yaw), a = (X - x) * cc + (Y - y) * ss, b = -(X - x) * ss + (Y - y) * cc, q = floor((abs(b) + (Z - z) * .8) * 7 + 9); return pick(C.wood, v - .2 + (hash(q, floor(a * 1.1 + q)) - .5) * .2 + (vn(a * 5, b * 9 + Z * 9) - .5) * .25 - (((abs(b) + (Z - z) * .8) * 7 + 9) % 1 < .16 ? .16 : 0), d); } : null, w = t => .5 * Math.sqrt(max(0, 1 - Math.pow(abs(t), 2.6))), kl = t => .46 * (1 - .25 * t * t * t * t), rise = t => .28 * Math.pow(abs(t), 3);
  for (let k = 0; k < n; k++) { const t0 = -1 + k / n * 2, t1 = -1 + (k + 1) / n * 2, m = 5; for (let j = 0; j < m; j++) { const a0 = j / m * Math.PI, a1 = (j + 1) / m * Math.PI, pt = (t, a) => { const wd = w(t), b = Math.cos(a) * wd, h = Math.sin(a) * kl(t); return up ? P(t * len / 2, b, .5 - h + rise(t)) : P(t * len / 2, b + tilt * h, h + rise(t) * -.1); }; quad(pt(t0, a0), pt(t1, a0), pt(t1, a1), pt(t0, a1), C.wood, mf); }
    if (up) { cap(P(t0 * len / 2, w(t0), .5 + rise(t0)), P(t1 * len / 2, w(t1), .5 + rise(t1)), .045, .045, C.wood); cap(P(t0 * len / 2, -w(t0), .5 + rise(t0)), P(t1 * len / 2, -w(t1), .5 + rise(t1)), .045, .045, C.wood); } else { cap(P(t0 * len / 2, 0, kl(t0) + .01), P(t1 * len / 2, 0, kl(t1) + .01), .04, .04, C.wood); } }
  if (up) for (const t of [-.45, 0, .45]) cap(P(t * len / 2, -w(t), .42), P(t * len / 2, w(t), .42), .06, .06, C.wood);
}
// brass oil lamp with twin flame
function oilLamp(x, y, z, lit, t) {
  cyl(x, y, z, z + .1, .24, .2, C.brass); cyl(x, y, z + .1, z + .2, .13, .07, C.brass, null, 10); cap([x, y, z + .2], [x, y, z + .82], .05, .05, C.brass); ball(x, y, z + .42, .085, C.brass); ball(x, y, z + .6, .07, C.brass);
  ell([x, y, z + .86], AX, AY, AZ, .25, .25, .07, C.brass); cap([x, y, z + .86], [x, y, z + 1.08], .035, .03, C.brass); ball(x, y, z + 1.12, .055, C.brass);
  for (const k of [-1, 1]) ball(x + k * .19, y - k * .19, z + .9, .05, C.brass);
}
function ladder(x, y, z0, z1, ax, ay, lean = 0) { const lx = -ay * lean, ly = ax * lean; for (const k of [-1, 1]) cap([x + ax * .24 * k, y + ay * .24 * k, z0], [x + ax * .24 * k + lx, y + ay * .24 * k + ly, z1], .045, .045, C.wood); for (let z = z0 + .25; z < z1; z += .33) { const t = (z - z0) / (z1 - z0 || 1); cap([x - ax * .24 + lx * t, y - ay * .24 + ly * t, z], [x + ax * .24 + lx * t, y + ay * .24 + ly * t, z], .032, .032, C.coir); } }
// woven reed fence
function pFence(R, x0, y0, x1, y1, h = 1.15, o = {}) {
  const l = hyp(x1 - x0, y1 - y0), ux = (x1 - x0) / l, uy = (y1 - y0) / l, off = o.th === undefined ? .09 : o.th, za = R.hAt((x0 + x1) / 2, (y0 + y1) / 2);
  const mf = sg => (X, Y, Z, v, d) => { const a = (X - x0) * ux + (Y - y0) * uy, q = floor(a * 13 + sg * 5), top = h + (hash(q, floor(x0 * 7 + y0 * 3)) - .45) * .34, r = Z - za; if (r > top) return -1; if (abs(r - h * .38) < .055 || abs(r - h * .78) < .055) return pick(C.coir, v + ((q & 1) ? .12 : -.05), d); return pick(C.reed, v + (hash(q, 3) - .5) * .42 + (r > top - .16 ? .2 : 0) - (r < .15 ? .15 : 0) - (hash(q * 3, 1) > .86 ? .22 : 0), d); };
  R.prop(() => { const nx = -uy * off, ny = ux * off; for (const s of [-1, 1]) quad([x0 + nx * s, y0 + ny * s, za - .1], [x1 + nx * s, y1 + ny * s, za - .1], [x1 + nx * s, y1 + ny * s, za + h + .3], [x0 + nx * s, y0 + ny * s, za + h + .3], C.reed, mf(s)); for (let a = .1; a < l; a += 1.35) cap([x0 + ux * a, y0 + uy * a, za], [x0 + ux * a, y0 + uy * a, za + h + .22], .07, .055, C.wood); });
  const c = R.seg(x0, y0, x1, y1, .12); c.tall = h > .9; return c;
}
const pPost = (R, x, y, z, h, r = .09, ramp = C.wood) => { R.prop(() => { cap([x, y, z - .1], [x, y, z + h], r * 1.1, r, ramp, plankMf(0)); ell([x, y, z + h], AX, AY, AZ, r, r, .03, C.wood); }); R.col(x, y, r); };
const pPillar = (R, x, y, z, h, r = .3, ramp = C.stone, mat = MAT.stone.s) => { R.prop(() => { box(x, y, z, r * 2.5, r * 2.5, .18, 0, ramp, mat); cyl(x, y, z + .18, z + h - .15, r, r * .9, ramp, mat, 18); box(x, y, z + h - .15, r * 2.4, r * 2.4, .15, 0, ramp, mat); }); R.col(x, y, r * 1.1); };
const pRock = (R, x, y, z, s, sd = 1, ramp = C.stone) => R.prop(() => { for (let k = 0; k < 4; k++) ell([x + (hash(k, sd) - .5) * s * .7, y + (hash(sd, k) - .5) * s * .7, z + s * .15], ...rotA(hash(k, 9) * 3), s * (.3 + hash(k, sd + 2) * .25), s * .3, s * (.25 + hash(k, 1) * .2), ramp, (X, Y, Z, v, d) => pick(ramp, v + (fbm(X * 4, Y * 4 + Z * 4) - .5) * .4, d)); });
function gear(p, ax, r, th, turn, ramp = C.bronze, teeth = 12) { // toothed wheel. ax = facing yaw (horizontal axle)
  const a = [Math.cos(ax), Math.sin(ax), 0], b = [-Math.sin(ax), Math.cos(ax), 0], P = (an, q, d = 0) => [p[0] + b[0] * Math.cos(an) * q + a[0] * d, p[1] + b[1] * Math.cos(an) * q + a[1] * d, p[2] + Math.sin(an) * q];
  for (let k = 0; k < 20; k++) { const u = k / 20 * TAU, v = (k + 1) / 20 * TAU; for (const d of [-th / 2, th / 2]) cap(P(u, r, d), P(v, r, d), .1 * r, .1 * r, ramp); } for (let k = 0; k < 6; k++) cap(p, P(turn + k / 6 * TAU, r), .07 * r, .06 * r, ramp); for (let k = 0; k < teeth; k++) { const u = turn + k / teeth * TAU; cap(P(u, r), P(u, r * 1.18), .09 * r, .08 * r, ramp); } ball(p[0] + a[0] * th * .6, p[1] + a[1] * th * .6, p[2], .2 * r, ramp);
}
function chainV(pts, r = .06, ramp = C.bronze) { for (let i = 0; i + 1 < pts.length; i++) { const a = pts[i], b = pts[i + 1], m = V3.lerp(a, b, .5); cap(V3.lerp(a, b, .1), V3.lerp(a, b, .9), i & 1 ? r : r * .62, i & 1 ? r : r * .62, ramp); } }

function chainRing(pts, r, th, ramp) { // big open links, turned alternately
  for (let i = 0; i + 1 < pts.length; i++) { const a = pts[i], b = pts[i + 1], m = V3.lerp(a, b, .5), d = V3.nrm(V3.sub(b, a)), l = V3.len(V3.sub(b, a)) * .68, s = i & 1 ? [.7071, -.7071, 0] : [.5, .5, .1]; let p = null; for (let k = 0; k <= 10; k++) { const u = k / 10 * TAU, q = V3.add(V3.add(m, d, Math.cos(u) * l), s, Math.sin(u) * r); if (p) cap(p, q, th, th, ramp); p = q; } } }
