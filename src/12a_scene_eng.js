// ===== the menu scenes: real 3D places drawn as pixel art. Everything in the 12 files lives inside VISTA =====
const VISTA = (() => {
let MESH = null;
// ---- a small real-3D engine that ends in pixel art: true perspective cameras, but every pixel is picked from a short list of colours
const TAU = Math.PI * 2, clamp = (v, a, b) => Math.min(b, Math.max(a, v)), mixn = (a, b, t) => a + (b - a) * t, smooth = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const rng = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const v3 = { add: (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]], sub: (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], mul: (a, s) => [a[0] * s, a[1] * s, a[2] * s], dot: (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], cross: (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], len: a => Math.hypot(a[0], a[1], a[2]), norm: a => { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; }, mix: (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t] };
const m4 = {
  id: () => [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1],
  mul: (a, b) => { const o = new Array(16); for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) o[c * 4 + r] = a[r] * b[c * 4] + a[4 + r] * b[c * 4 + 1] + a[8 + r] * b[c * 4 + 2] + a[12 + r] * b[c * 4 + 3]; return o; },
  // place: position, turn (yaw, pitch, roll), size
  put: (p, yaw = 0, pitch = 0, roll = 0, s = 1) => { const [a, b] = [Math.cos(yaw), Math.sin(yaw)], [c, d] = [Math.cos(pitch), Math.sin(pitch)], [e, f] = [Math.cos(roll), Math.sin(roll)], S = Array.isArray(s) ? s : [s, s, s]; const R = [[a * e + b * d * f, c * f, -b * e + a * d * f], [-a * f + b * d * e, c * e, b * f + a * d * e], [b * c, -d, a * c]]; return [...v3.mul(R[0], S[0]), 0, ...v3.mul(R[1], S[1]), 0, ...v3.mul(R[2], S[2]), 0, ...p, 1]; },
  pt: (m, p) => [m[0] * p[0] + m[4] * p[1] + m[8] * p[2] + m[12], m[1] * p[0] + m[5] * p[1] + m[9] * p[2] + m[13], m[2] * p[0] + m[6] * p[1] + m[10] * p[2] + m[14]],
  dir: (m, p) => v3.norm([m[0] * p[0] + m[4] * p[1] + m[8] * p[2], m[1] * p[0] + m[5] * p[1] + m[9] * p[2], m[2] * p[0] + m[6] * p[1] + m[10] * p[2]]),
  undir: (m, p) => v3.norm([m[0] * p[0] + m[1] * p[1] + m[2] * p[2], m[4] * p[0] + m[5] * p[1] + m[6] * p[2], m[8] * p[0] + m[9] * p[1] + m[10] * p[2]]),
  look: (e, t, roll = 0) => { const f = v3.norm(v3.sub(t, e)); let r = v3.norm(v3.cross([0, 1, 0], f)), u = v3.cross(f, r); const c = Math.cos(roll), s = Math.sin(roll); [r, u] = [v3.add(v3.mul(r, c), v3.mul(u, s)), v3.add(v3.mul(u, c), v3.mul(r, -s))]; return { r, u, f, m: [r[0], u[0], -f[0], 0, r[1], u[1], -f[1], 0, r[2], u[2], -f[2], 0, -v3.dot(r, e), -v3.dot(u, e), v3.dot(f, e), 1] }; },
  persp: (fov, as, n, f) => { const t = 1 / Math.tan(fov / 2); return [t / as, 0, 0, 0, 0, t, 0, 0, 0, 0, (f + n) / (n - f), -1, 0, 0, 2 * f * n / (n - f), 0]; }
};
// ---- shapes. Each corner: place 3, facing 3, picture place 2, extra 4 (material, crease shade, how much the wind moves it, wind timing)
class Geo {
  constructor() { this.a = []; this.X = m4.id(); this.on = 0; }
  at(m, fn) { const o = this.X; this.X = m4.mul(o, m); fn(this); this.X = o; return this; }
  v(p, n, u, m, ao = 1, w = 0, ph = 0) { const q = m4.pt(this.X, p), k = m4.dir(this.X, n); this.a.push(q[0], q[1], q[2], k[0], k[1], k[2], u[0], u[1], m, ao, w, ph); }
  quad(p, m, o = {}) { const n = o.n || v3.norm(v3.cross(v3.sub(p[1], p[0]), v3.sub(p[2], p[0]))), U = o.u || [[0, 0], [1, 0], [1, 1], [0, 1]], A = o.ao || [1, 1, 1, 1], WW = o.w || [0, 0, 0, 0], ph = o.ph || 0; for (const i of [0, 1, 2, 0, 2, 3]) this.v(p[i], o.ns ? o.ns[i] : n, U[i], m, A[i], WW[i], ph); }
  tri(p, m, o = {}) { const n = o.n || v3.norm(v3.cross(v3.sub(p[1], p[0]), v3.sub(p[2], p[0]))), U = o.u || [[0, 0], [1, 0], [.5, 1]], A = o.ao || [1, 1, 1], WW = o.w || [0, 0, 0]; for (const i of [0, 1, 2]) this.v(p[i], n, U[i], m, A[i], WW[i], o.ph || 0); }
  // box: middle, half sizes. Picture runs along the longest side
  box(c, h, m, o = {}) { const [x, y, z] = c, [a, b, d] = h, s = o.us || 1, F = [[[1, 0, 0], [0, 0, -1], [0, 1, 0]], [[-1, 0, 0], [0, 0, 1], [0, 1, 0]], [[0, 1, 0], [1, 0, 0], [0, 0, -1]], [[0, -1, 0], [1, 0, 0], [0, 0, 1]], [[0, 0, 1], [1, 0, 0], [0, 1, 0]], [[0, 0, -1], [-1, 0, 0], [0, 1, 0]]], H = [a, b, d]; const L = H.indexOf(Math.max(...H));
    F.forEach(([n, u, w], f) => { if (o.skip && o.skip.includes(f)) return; const hu = Math.abs(v3.dot(u, H)), hw = Math.abs(v3.dot(w, H)), hn = Math.abs(v3.dot(n, H)), lu = Math.abs(u[L]) > .5, o_ = (o.seed || 0) + f * 1.7; const P = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([i, j]) => [x + n[0] * hn + u[0] * hu * i + w[0] * hw * j, y + n[1] * hn + u[1] * hu * i + w[1] * hw * j, z + n[2] * hn + u[2] * hu * i + w[2] * hw * j]); const U = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([i, j]) => lu ? [(i * hu) * s + o_, (j * hw) * s + o_] : [(j * hw) * s + o_, (i * hu) * s + o_]); const ao = o.ao0 === undefined ? null : P.map(p => mixn(o.ao0, 1, clamp((p[1] - (y - b)) / (2 * b || 1), 0, 1))); this.quad(P, o.top !== undefined && f === 2 ? o.top : m, { n, u: U, ao, w: o.w ? P.map(p => o.w(p)) : null, ph: o.ph }); }); }
  // round thing along a path of points with a radius at each
  tube(pts, rad, m, o = {}) { const k = o.k || 8, R = [], q = pts.length; let up = o.up || [0, 0, 1], L = 0; for (let i = 0; i < q; i++) { const t = v3.norm(v3.sub(pts[Math.min(q - 1, i + 1)], pts[Math.max(0, i - 1)])); let s = v3.cross(t, up); if (v3.len(s) < .05) s = v3.cross(t, [1, 0, .01]); s = v3.norm(s); const b = v3.norm(v3.cross(s, t)); up = b; if (i) L += v3.len(v3.sub(pts[i], pts[i - 1])); const r = Array.isArray(rad) ? rad[i] : rad; R.push([...Array(k + 1)].map((_, j) => { const a = j / k * TAU, n = v3.add(v3.mul(s, Math.cos(a)), v3.mul(b, Math.sin(a) * (o.flat || 1))); return { p: v3.add(pts[i], v3.mul(n, r)), n: v3.norm(n), u: [L * (o.us || 1), j / k * (o.vs || 1)] }; })); } const w = o.w || (() => 0), ao = o.ao || (() => 1); for (let i = 0; i < q - 1; i++) for (let j = 0; j < k; j++) { const Q = [[i, j], [i + 1, j], [i + 1, j + 1], [i, j + 1]]; this.quad(Q.map(([a, b]) => R[a][b].p), m, { ns: Q.map(([a, b]) => R[a][b].n), u: Q.map(([a, b]) => R[a][b].u), w: Q.map(([a]) => w(a / (q - 1))), ao: Q.map(([a]) => ao(a / (q - 1))), ph: o.ph }); } if (o.cap) for (const e of [0, q - 1]) { const c = pts[e], n = v3.norm(v3.sub(c, pts[e ? e - 1 : 1])); for (let j = 0; j < k; j++) this.tri([c, R[e][j].p, R[e][j + 1].p], o.capm === undefined ? m : o.capm, { n, u: [[0, 0], [.1, 0], [.1, .1]] }); } }
  // turned thing (pot, post, lamp): list of [height, radius]
  lathe(c, prof, m, o = {}) { const k = o.k || 10; for (let i = 0; i < prof.length - 1; i++) { const [y0, r0] = prof[i], [y1, r1] = prof[i + 1], sl = (r0 - r1) / (Math.abs(y1 - y0) + 1e-5); for (let j = 0; j < k; j++) { const a = j / k * TAU, b = (j + 1) / k * TAU, P = (r, t, y) => [c[0] + Math.cos(t) * r, c[1] + y, c[2] + Math.sin(t) * r], N = t => v3.norm([Math.cos(t), clamp(sl, -3, 3), Math.sin(t)]); this.quad([P(r0, a, y0), P(r1, a, y1), P(r1, b, y1), P(r0, b, y0)], m, { ns: [N(a), N(a), N(b), N(b)], u: [[a, y0], [a, y1], [b, y1], [b, y0]].map(q => [q[0] * (o.us || 1), q[1] * (o.us || 1)]) }); } } }
  // one palm or banana leaf: a curved strip with leaflets hanging from it
  frond(base, dir, len, m, o = {}) { const n = o.n || 14, dr = o.droop || 1, wd = o.width || .34, side = v3.norm(v3.cross(dir, [0, 1, 0])), ph = o.ph || 0, P = t => [base[0] + dir[0] * len * t, base[1] + (dir[1] * t - dr * t * t * .75) * len + (o.lift || 0) * Math.sin(t * Math.PI), base[2] + dir[2] * len * t]; let q = P(0); for (let i = 1; i <= n; i++) { const t = i / n, p = P(t), T = v3.norm(v3.sub(p, q)), up = v3.norm(v3.cross(side, T)), w0 = (i - 1) / n, W0 = w0 * w0 * (o.sway || .5), W1 = t * t * (o.sway || .5); const l = wd * len * Math.sin(Math.PI * clamp(.12 + t * .86, 0, 1)) * (.9 + .2 * Math.sin(i * 2.3)); for (const s of [-1, 1]) { const out = v3.add(v3.add(v3.mul(side, s * l), v3.mul(T, l * .55)), [0, -l * (o.hang || .55), 0]), nn = v3.norm(v3.add(v3.mul(up, up[1] < 0 ? -1 : 1), v3.mul(side, s * .5))); const e = v3.add(v3.mix(q, p, .3), out); this.quad([q, p, v3.add(e, v3.mul(T, len / n * .16)), e], m, { n: nn, u: [[0, 0], [.2, 0], [.2, 1], [0, 1]], ao: [.62, .62, 1, 1], w: [W0, W1, W1 * 1.25 + .02, W1 * 1.25 + .02], ph: ph + i * .13 }); } q = p; } }
  palm(b, h, o = {}) { const r = rng(o.seed || 1), lx = o.lean ? o.lean[0] : .1, lz = o.lean ? o.lean[1] : 0, pts = [], n = 9; for (let i = 0; i <= n; i++) { const t = i / n; pts.push([b[0] + lx * h * t * t, b[1] + h * t, b[2] + lz * h * t * t]); } const s = o.s || 1; this.tube(pts, pts.map((_, i) => (.17 - .075 * i / n + (i ? 0 : .07)) * s), o.bark || M.bark, { k: 7, us: 3, w: t => t * t * .10, ph: o.ph || 0 }); const T = pts[n], k = o.k || 13; for (let i = 0; i < k; i++) { const a = i / k * TAU + r() * .4, e = .9 - (i % 3) * .55 + r() * .25; this.frond(T, v3.norm([Math.cos(a), e, Math.sin(a)]), (1.9 + r() * .7) * s * (o.fl || 1), o.leaf || M.palm, { droop: .85 + r() * .35, ph: (o.ph || 0) + i, n: o.n || 12, sway: .55, width: .24 }); } for (let i = 0; i < 5; i++) { const a = i * 1.3 + r(); this.ball([T[0] + Math.cos(a) * .17 * s, T[1] - .13 * s, T[2] + Math.sin(a) * .17 * s], .12 * s, o.nut || M.bark, { k: 6 }); } }
  ball(c, r, m, o = {}) { const k = o.k || 8, h = Math.max(3, k >> 1), R = Array.isArray(r) ? r : [r, r, r]; for (let i = 0; i < h; i++) for (let j = 0; j < k; j++) { const P = (a, b) => { const y = Math.cos(a / h * Math.PI), s = Math.sin(a / h * Math.PI), t = b / k * TAU; return [s * Math.cos(t), y, s * Math.sin(t)]; }, Q = [P(i, j), P(i, j + 1), P(i + 1, j + 1), P(i + 1, j)]; this.quad(Q.map(q => [c[0] + q[0] * R[0], c[1] + q[1] * R[1], c[2] + q[2] * R[2]]), m, { ns: Q, u: Q.map(q => [q[0] + q[2], q[1]]), ao: Q.map(q => .72 + .28 * (q[1] * .5 + .5)) }); } }
  // roof of layered palm thatch: ridge ends, eave drop, half width
  thatch(a, b, half, drop, m, o = {}) { const r = rng(o.seed || 3), L = v3.sub(b, a), D = v3.norm(L), S = v3.norm(v3.cross(D, [0, 1, 0])), rows = o.rows || 6, len = v3.len(L), n = Math.max(6, len * (o.den || 5) | 0); for (const s of [-1, 1]) for (let k = 0; k < rows; k++) for (let i = 0; i < n; i++) { const t0 = k / rows, t1 = (k + 1.55) / rows, x0 = i / n * len, x1 = (i + 1.05) / n * len, j = r() * .10, P = (x, t, l) => v3.add(v3.add(v3.add(a, v3.mul(D, x)), v3.mul(S, s * half * t)), [0, -drop * t + l, 0]), q = .05 * (rows - k) / rows; const nn = v3.norm(v3.add(v3.mul(S, s * drop * .8), v3.add([0, half, 0], v3.mul(D, (r() - .5) * .5)))); this.quad([P(x0, t0, .03), P(x1, t0, .03), P(x1 - .01, t1 + j, .045), P(x0 + .01, t1 + j + r() * .05, .045)], m, { n: nn, u: [[i, 0], [i + 1, 0], [i + 1, 1], [i, 1]], ao: [.55, .55, 1, 1], w: [0, 0, k === rows - 1 ? .02 : 0, k === rows - 1 ? .02 : 0], ph: i }); } }
  mesh(q, o = {}) { const g = q.g || (q.g = unpack(q)), mm = o.mats || [0]; for (let i = 0; i < g.t.length; i++) { const k = g.t[i], p = [g.p[k * 3], g.p[k * 3 + 1], g.p[k * 3 + 2]], m = mm[g.m[i / 3 | 0]]; this.v(p, [g.n[k * 3], g.n[k * 3 + 1], g.n[k * 3 + 2]], [p[0], p[1]], m, g.a[k], o.w ? o.w(p, m) : 0, o.ph || 0); } return this; }
}
function unpack(q) { const B = s => { const b = atob(s), u = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return u.buffer; }, P = new Uint16Array(B(q.p)), N = new Int8Array(B(q.n)), A = new Uint8Array(B(q.a)), p = new Float32Array(P.length); for (let i = 0; i < P.length; i++) { const j = i % 3; p[i] = q.lo[j] + (q.hi[j] - q.lo[j]) * P[i] / 65535; } return { p, n: Float32Array.from(N, v => v / 127), a: Float32Array.from(A, v => v / 255), t: new Uint16Array(B(q.t)), m: new Uint8Array(B(q.m)) }; }
// ---- materials: own colour, surface pattern, pattern strength, shine. The list is shared by all scenes
const M = {}, MAT = []; const mat = (n, hex, tex = 0, amp = 0, shine = 0, o = {}) => { M[n] = MAT.length; MAT.push({ n, hex, tex, amp, shine, ...o }); };
mat('sky', '#000000'); mat('water', '#2f8f8a'); mat('wood', '#a8764a', 1, .8); mat('wooddk', '#6f4a34', 1, .8); mat('thatch', '#c09a58', 2, .7); mat('stone', '#9a948c', 3, .7); mat('bark', '#8f7258', 4, .7); mat('palm', '#5f9a3c', 5, .3); mat('grass', '#6da048', 5, .3); mat('mud', '#a35a34', 9, .8); mat('sail', '#e0cfa4', 6, .5, 0, { two: 1 }); mat('rope', '#c9a06a', 4, .5); mat('plaster', '#cdb79a', 3, .5); mat('clay', '#b8623c', 3, .4); mat('brass', '#eabb55', 7, .3, .6); mat('flame', '#ffd070', 0, 0, 0, { glow: 1 }); mat('glass', '#ffb050', 0, 0, 0, { glow: 1 });
mat('skin', '#b06a40', 0, 0, .15); mat('hair', '#2c2438', 0, 0, .25); mat('red', '#c8382e', 6, .25); mat('blue', '#4a5ab0', 6, .25); mat('trim', '#ea9040', 0, 0); mat('gold', '#f2c24c', 7, .35, .7); mat('steel', '#c4d2dc', 0, 0, .9); mat('leather', '#8a5634', 0, 0);
mat('face', '#e8a24c', 8, .9, .35); mat('fgold', '#f7cf5e', 7, .5, .7); mat('fred', '#c22c30', 0, 0, .4); mat('fdark', '#4a2c3c', 0, 0, .2); mat('tooth', '#f4e8cc', 0, 0, .4); mat('maw', '#4a0c18', 0, 0); mat('eye', '#ffe08a', 0, 0, 0, { glow: 1 }); mat('eyewhite', '#f0e2c0', 0, 0, .3); mat('cloud', '#c8d0dc', 0, 0); mat('lotus', '#4f9a62', 5, .2); mat('petal', '#f2a0b8', 0, 0); mat('bird', '#22202e', 0, 0); mat('ink', '#8a1e24', 0, 0); mat('lit', '#ffd878', 0, 0, 0, { glow: 1 }); mat('leafdk', '#2f6a48', 5, .3); mat('rock', '#7d7a80', 3, .9); mat('white', '#eee6d8', 3, .3); mat('cut', '#3a2420', 0, 0); mat('far', '#5a7a7a', 3, .3); mat('foam', '#dff2ea', 0, 0);
const hexc = h => [parseInt(h.slice(1, 3), 16) / 255, parseInt(h.slice(3, 5), 16) / 255, parseInt(h.slice(5, 7), 16) / 255], lin = c => c.map(v => v ** 2.2), gam = c => c.map(v => clamp(v, 0, 1) ** (1 / 2.2));
const lab = c => { const [r, g, b] = lin(c), l = Math.cbrt(.4122 * r + .5363 * g + .0515 * b), m = Math.cbrt(.2119 * r + .6807 * g + .1074 * b), s = Math.cbrt(.0883 * r + .2817 * g + .63 * b); return [.2105 * l + .7936 * m - .0041 * s, 1.978 * l - 2.4286 * m + .4506 * s, .0259 * l + .7828 * m - .8087 * s]; };
// colour steps for one material under one light: from the shadow colour up to the light colour, eight steps
const NST = 8; function ramp(hex, L) { let a = lin(hexc(hex)); const gy = a[0] * .3 + a[1] * .55 + a[2] * .15; a = a.map(v => mixn(v, gy, L.ds || 0)); const sh = lin(hexc(L.sh)), li = lin(hexc(L.li)), hi = lin(hexc(L.hi || L.li)), o = []; for (let i = 0; i < NST; i++) { const t = i / (NST - 1), k = smooth(0, .95, t); let c = a.map((v, j) => mixn(v, .5, .10) * mixn(sh[j] * (L.sk || 1.4), li[j] * (L.lk || 1.35), k) * mixn(.10, 1.18, t ** 1.35)); c = c.map((v, j) => mixn(v, sh[j] * .8, (1 - t) ** 2 * .62)); const h = smooth(.74, 1, t) * (L.hk === undefined ? .42 : L.hk); c = c.map((v, j) => mixn(v, hi[j], h)); o.push(gam(c)); } return o; }
// ---- shaders
const COMMON = `#version 300 es
precision highp float;precision highp int;precision highp sampler2D;
float h1(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float s=0.,a=.5;for(int i=0;i<4;i++){s+=a*vn(p);p=p*2.03+vec2(17.1,9.2);a*=.5;}return s;}
float fb2(vec2 p){float s=0.,a=.6;for(int i=0;i<2;i++){s+=a*vn(p);p=p*2.1+vec2(7.1,3.2);a*=.5;}return s;}
float bayer(vec2 p){ivec2 q=ivec2(p)&3;int b=(q.x^q.y);int v=((b&1)<<3)|((q.y&1)<<2)|((b&2))|((q.y&2)>>1);return (float(v)+.5)/16.-.5;}
float bay2(vec2 p){ivec2 q=ivec2(p)&1;return (float(((q.x^q.y)<<1)|q.y)+.5)/4.-.5;}
vec2 pk(float d){d=clamp(d,0.,1.)*255.;return vec2(floor(d)/255.,fract(d));}
float up(vec2 v){return (v.x*255.+v.y)/255.;}
`;
const VS = COMMON + `layout(location=0) in vec3 p;layout(location=1) in vec3 n;layout(location=2) in vec2 u;layout(location=3) in vec4 e;
uniform mat4 VP,MM;uniform vec3 cam,wind;uniform float T,swayK,flipY;out vec3 vW,vN,vO;out vec2 vU;out float vA;flat out int vM;
void main(){vec4 w=MM*vec4(p,1.);if(e.z>0.){float t=T*1.7+e.w*1.3+w.x*.35+w.z*.3;float g=.55+.45*sin(T*.6+w.x*.2)+.25*sin(t*2.7);w.xyz+=(wind*(g+.35*sin(t*3.1))+vec3(.18*sin(t*4.3),.12*sin(t*3.7+1.),.18*cos(t*3.9)))*e.z*swayK;}
vW=w.xyz;vN=mat3(MM)*n;vO=p;vU=u;vA=e.y;vM=int(e.x+.5);gl_Position=VP*vec4(w.x,w.y*flipY,w.z,1.);}`;
const FS = COMMON + `in vec3 vW,vN,vO;in vec2 vU;in float vA;flat in int vM;layout(location=0) out vec4 o0;layout(location=1) out vec4 o1;
uniform vec3 cam,keyD,rimD;uniform vec4 key;/*ambient,key,rim,flash*/uniform vec4 PL[8];/*pos,radius*/uniform vec4 PC[8];/*strength,isWarm,flicker,-*/uniform int nPL;uniform float FARD,T,clipY,LB,open,wake;uniform vec3 lookO,eyeC;uniform int kind;uniform sampler2D MT,TX;uniform float sel;uniform mat4 VM;uniform vec3 texP;uniform float wet;
float tex(int t,vec2 u,vec3 o,float a){float v=0.;
 if(t==1){float g=fb2(vec2(u.x*2.2,u.y*26.))-.5;float k=vn(vec2(u.x*1.3,u.y*5.));v=g*.75-step(.80,vn(vec2(u.x*5.,u.y*44.)))*.30+(k-.5)*.45;}
 else if(t==2){v=(vn(vec2(u.x*11.,u.y*1.8))-.5)*1.3+(u.y-.5)*.25;}
 else if(t==3){float f=fbm(o.xy*2.3+o.z*1.7);v=(f-.5)*1.3-step(.71,vn(o.xz*9.+o.y*7.))*.22;}
 else if(t==4){v=sin(u.x*24.+vn(vec2(u.x*3.,u.y*4.))*3.)*.28+(vn(vec2(u.x*9.,u.y*9.))-.5)*.5;}
 else if(t==5){v=(vn(u*vec2(5.,3.)+o.xz*3.)-.5)*.9;}
 else if(t==6){v=(fbm(u*5.)-.5)*1.1+(vn(u*vec2(60.,3.))-.5)*.3;}
 else if(t==7){v=(fbm(o.xy*4.+o.z*3.)-.45)*1.2;}
 else if(t==8){float f=fbm(o.xy*3.1+o.z*2.3+4.);v=(f-.5)*.9;float c=abs(fbm(o.xy*2.2+o.zx*1.1+11.)-.5);v-=smoothstep(.022,.0,c)*.65;v-=smoothstep(.62,.74,vn(o.xy*7.+o.zy*5.))*.20;}
 else if(t==9){v=(fbm(o.xz*1.4)-.5)*1.3+(vn(o.xz*9.)-.5)*.45;}
 return v*a;}
void main(){if(vW.y<clipY)discard;int m=vM;vec3 V=normalize(cam-vW),N=normalize(vN);if(dot(N,V)<0.)N=-N;float ao=vA,gl=0.,add=0.;vec4 mt=texelFetch(MT,ivec2(m,0),0);int tt=int(mt.x*255.+.5);float am=mt.y,sh=mt.z;
 if(kind==1){ // eyeball. eyeC: which way it looks, in its own space
  vec3 d=normalize(vO);float a=acos(clamp(dot(d,normalize(lookO)),-1.,1.));float hot=wake;gl=0.;if(a<.20){m=${M.maw};}else if(a<.62){m=${M.eye};gl=mix(.10,.95,hot)-smoothstep(.36,.62,a)*.30*hot;}else{m=hot>.02?${M.eye}:${M.eyewhite};gl=mix(.0,.42,hot)*(1.-smoothstep(.62,1.5,a)*.6);}gl-=smoothstep(.05,.62,d.y)*.26*hot;}
 if(kind==2){vec3 d=normalize(vO);float el=atan(d.y,d.z);if(d.z<-.2)discard;float up=mix(-.34,.62,open),lo=mix(-.36,-.62,open);if(el<up&&el>lo)discard;ao=.92-.45*smoothstep(.12,.0,el-up)*step(up,el);if(el>=up&&el<up+.10)m=${M.fdark};}
 if(kind==3){ // painted cloth. red channel: paint, green: which word, blue: stain, alpha: hole
  vec4 q=texture(TX,vU);if(q.a<.5)discard;add-=(q.b)*.42;if(q.r>.2){float w=floor(q.g*255./20.+.5);bool on=w>0.&&abs(w-1.-sel)<.5;if(q.r>.5){m=on?${M.lit}:${M.ink};if(on)gl=texP.x;}else if(on){m=${M.ink};add-=.35;}}}
 if(kind==4){ // plank with cut letters. green: which word
  vec4 q=texture(TX,vU);if(q.r<.5){float w=floor(q.g*255./20.+.5);bool on=w>0.&&abs(w-1.-sel)<.5;if(q.b<.2||(!on&&q.b<.7))discard;if(on){m=${M.cut};add-=.8;}}if(fract(vW.z/texP.y+texP.z)<.07)discard;if(q.r>.5){float w=floor(q.g*255./20.+.5);bool on=w>0.&&abs(w-1.-sel)<.5;m=on?${M.lit}:${M.cut};if(on)gl=texP.x*(.92+.16*fb2(vU*vec2(60.,30.)+vec2(0.,-T*1.6)));else{add-=.80;}}else if(m!=${M.cut}){add+=.38;}}
 if(m==${M.water}){o0=vec4(float(m)/255.,0.,0.,0.);vec3 nv=vec3(0,1,0);o1=vec4(.5,1.,pk(length(vW-cam)/FARD));return;}
 float hemi=.62+.38*N.y;float nl=max(0.,dot(N,keyD));float cool=key.x*hemi*mix(.35,1.,ao)+key.y*nl*mix(.55,1.,ao);
 float rim=pow(1.-max(0.,dot(N,V)),2.5)*max(0.,dot(N,rimD)*.7+.3);cool+=key.z*rim;cool+=key.w*max(0.,dot(N,normalize(vec3(.3,.8,.4)))+.2);
 float warm=0.;for(int i=0;i<nPL;i++){vec3 d=PL[i].xyz-vW;float l=length(d);d/=l;float a=max(0.,dot(N,d)*.80+.20);float f=PC[i].x*a/(1.+(l*l)/(PL[i].w*PL[i].w));vec3 H=normalize(d+V);f+=sh*PC[i].x*pow(max(0.,dot(N,H)),22.)*1.1/(1.+l*l/(PL[i].w*PL[i].w));if(PC[i].y>.5)warm+=f*mix(.5,1.,ao);else cool+=f*mix(.5,1.,ao);}
 vec3 HK=normalize(keyD+V);cool+=(sh*.8+wet*step(.6,N.y)*.5)*key.y*pow(max(0.,dot(N,HK)),20.);
 float tx=tex(tt,vU,vO,am)+add;float k=1.+tx;cool=max(0.,cool*k+LB);warm=max(0.,warm*k);
 float glow=texelFetch(MT,ivec2(m,0),0).w;if(glow>.5){cool=gl;warm=1.;if(m==${M.flame}||m==${M.glass})cool=.8+.2*vA;}
 vec3 vn_=normalize(mat3(VM)*N);o0=vec4(float(m)/255.,clamp(cool*.5,0.,1.),clamp(warm*.5,0.,1.),glow>.5?1.:.5);o1=vec4(vn_.xy*.5+.5,pk(length(vW-cam)/FARD));}`;
// sky fills a small picture of its own: red = which of the sky colour rows, green = level
const QV = `#version 300 es
layout(location=0) in vec2 p;out vec2 q;void main(){q=p*.5+.5;gl_Position=vec4(p,0.,1.);}`;
const skyFS = body => COMMON + `in vec2 q;out vec4 o;uniform vec3 cR,cU,cF;uniform vec2 tanF,RES;uniform float T,flash;uniform vec3 keyD;
${body}
void main(){vec3 d=normalize(cF+cR*(q.x*2.-1.)*tanF.x+cU*(q.y*2.-1.)*tanF.y);o=sky(d,gl_FragCoord.xy);}`;
// the step that makes it pixel art: pick one material per pixel, step the light, draw edges, add mist, then snap to the palette
const RS = COMMON + `in vec2 q;out vec4 o;uniform sampler2D G0,G1,SK,RP,RF,PALT,SR,TX;uniform ivec2 RES;uniform int SS,NP,mirror;uniform float T,FARD,edge,dith,flash,sel,glowT;uniform vec3 cR,cU,cF,cam;uniform vec2 tanF;uniform vec4 FOG;/*start,end,height falloff,most*/uniform vec3 FC0,FC1;uniform vec4 HL[8];/*screen xy,size,strength*/uniform vec3 HC;uniform int nHL;uniform vec3 WC0,WC1;uniform vec4 WP;/*ripple size,ripple strength,tint,spark*/uniform vec4 TW;/*word picture on the water: x,z middle, sizes*/uniform float hasTW;uniform mat4 VP;uniform sampler2D TT;uniform vec4 TR;uniform float hasTT;uniform vec3 TC0,TC1,TC2;
vec4 g0(ivec2 c){return texelFetch(G0,c,0);}
vec3 rmp(int m,float lv,float warm){int i=int(clamp(lv,0.,.999)*float(${NST}));return texelFetch(RP,ivec2(i+(warm>.5?${NST}:0),m),0).rgb;}
float dep(ivec2 a){a=clamp(a,ivec2(0),RES-1);return up(texelFetch(G1,a*SS+SS/2,0).zw);}
vec3 snap(vec3 c){float b=1e9;vec3 r=c;for(int i=0;i<NP;i++){vec3 k=texelFetch(PALT,ivec2(i,0),0).rgb;vec3 d=k-c;float e=dot(d*d,vec3(.9,1.5,.7))+.25*pow(dot(d,vec3(.3,.59,.11)),2.);if(e<b){b=e;r=k;}}return r;}
vec3 skyc(vec2 u){vec4 s=texture(SK,u);int row=int(s.r*255.+.5);float b=mirror==1?0.:bayer(gl_FragCoord.xy);int i=int(clamp(s.g+b*s.b*.12,0.,.999)*16.);return texelFetch(SR,ivec2(i,row),0).rgb;}
void main(){ivec2 a=ivec2(gl_FragCoord.xy);float by=mirror==1?0.:bayer(gl_FragCoord.xy);int bm=0;float best=-1.;float c=0.,w=0.,d=0.,n=0.,fl=0.;vec2 nn=vec2(0);
 int S=SS*SS;for(int i=0;i<S;i++){vec4 s=g0(a*SS+ivec2(i%SS,i/SS));int m=int(s.r*255.+.5);float k=0.;for(int j=0;j<S;j++){if(int(g0(a*SS+ivec2(j%SS,j/SS)).r*255.+.5)==m)k+=1.;}k+=m==0?-.4:0.;if(k>best){best=k;bm=m;}}
 for(int i=0;i<S;i++){ivec2 p=a*SS+ivec2(i%SS,i/SS);vec4 s=g0(p);if(int(s.r*255.+.5)==bm){vec4 t=texelFetch(G1,p,0);c+=s.g*2.;w+=s.b*2.;fl=s.a;d+=up(t.zw);nn+=t.xy;n+=1.;}}
 c/=n;w/=n;d/=n;nn=nn/n*2.-1.;vec3 col;vec3 ray=normalize(cF+cR*(q.x*2.-1.)*tanF.x+cU*(q.y*2.-1.)*tanF.y);float dist=d*FARD;vec3 wp=cam+ray*dist;float fog=0.;
 if(bm==0){col=skyc(q);fog=0.;if(hasTT>.5&&mirror==0){vec2 u=vec2((gl_FragCoord.x-TR.x)/TR.z,1.-(gl_FragCoord.y-TR.y)/TR.w);if(all(greaterThan(u,vec2(0)))&&all(lessThan(u,vec2(1)))){vec2 e=1.5/TR.zw;float t0=texture(TT,u).r;float sh=texture(TT,u-vec2(e.x,e.y)).r;float sh2=max(texture(TT,u+vec2(e.x,0.)).r,max(texture(TT,u-vec2(e.x,0.)).r,max(texture(TT,u+vec2(0.,e.y)).r,texture(TT,u-vec2(0.,e.y)).r)));if(t0>.5){float k=u.y+by*.22+(vn(gl_FragCoord.xy*.05+T*.2)-.5)*.25;col=k<.42?TC2:k<.68?TC1:TC0;}else if(max(sh,sh2)>.5)col=mix(col,FC1*.35,.8);}}}
 else if(bm==${M.water}){dist=cam.y/max(1e-4,-ray.y);wp=cam+ray*dist;
  float sz=abs(WP.x);float t=T;float far=clamp(dist/70.,0.,1.);vec2 rp=WP.x<0.?vec2(wp.x/(dist*.16+.05),log(dist+.2)*7.+t*.55)/sz:wp.xz*vec2(1.,2.6)/sz+vec2(t*.22,t*.45);
  float r1=fb2(rp*vec2(.55,1.)),r2=fb2(rp*vec2(1.2,2.7)+vec2(-t*.35,t*.4));float rr=(r1-.45)*1.0+(r2-.45)*.85;
  float am=WP.y*(WP.x<0.?1.:mix(1.,.35,far));vec2 off=vec2(rr*.35,rr*1.1)*am;vec2 uv=vec2(q.x,1.-q.y);
  // same direction, turned over at the surface
  vec4 mp=VP*vec4(wp+reflect(ray,vec3(0,1,0))*200.,1.);vec3 R=texture(RF,clamp(q+off,.002,.998)).rgb;
  float fr=mix(.38,.92,pow(1.-clamp(-ray.y,0.,1.),2.2));vec3 deep=mix(WC0,WC1,clamp(.5+rr*1.2,0.,1.));col=mix(deep,R*mix(vec3(1),WC1*1.6,WP.z),fr);
  vec2 bp=WP.x<0.?rp*vec2(.8,2.2)+vec2(t*.2,0.):vec2(wp.x*.7,wp.z*3.4)/sz+vec2(t*.3,t*.9);float band=step(.60,vn(bp));col=mix(col,col*1.30+WC1*.10,band*.8*(1.-far*.6));float dk=step(vn(bp*1.13+vec2(9.,3.)),.34);col=mix(col,col*.70,dk*.8);
  vec2 s1=WP.x<0.?rp*vec2(1.6,3.6)+vec2(t*.5,0.):wp.xz*vec2(3.,8.)/sz+vec2(t*.6,t*1.4);float sp=step(1.-WP.w,vn(s1)*vn(s1*.31-t*.3)*1.25);col=mix(col,min(vec3(1),R*1.5+.14),sp*(1.-far*.5));
  if(hasTW>.5){vec2 wu=vec2((r2-.45)*.42+sin(wp.z*2.6/sz+t*1.6)*.10,(r1-.45)*.22)*TW.w*.030;vec2 tuv=vec2((wp.x-TW.x)/TW.z+.5,.5-(wp.z-TW.y)/TW.w)*1.+vec2(wu.x/TW.z*2.2,wu.y/TW.w*2.2);if(all(greaterThan(tuv,vec2(0)))&&all(lessThan(tuv,vec2(1)))){vec4 x=texture(TX,tuv);float wd=floor(x.g*255./20.+.5);bool on=wd>0.&&abs(wd-1.-sel)<.5;float ed=texture(TX,tuv+vec2(.0,.018)).r;float brk=step(on?.92:.85,vn(vec2(wp.x*.55,wp.z*4.2)/sz+vec2(t*.35,t*1.1)));if(x.r>.5&&brk<.5){float hh=.60+.35*fb2(wp.xz*3.+t*.8);col=on?mix(vec3(1.,.86,.45),vec3(1.,.97,.80),step(.62,hh+by*.3))*mix(.92,1.,glowT):mix(HC,vec3(1.,.93,.78),.35+.25*step(.70,hh));}else if(ed>.5&&x.r<.5){col*=.62;}else if(on){col=mix(col,vec3(1.,.72,.35),.22);}}}
  fog=smoothstep(FOG.x,FOG.y,dist)*FOG.w;}
 else{float lvl=c+w;float wm=step(.40+by*.12,w/(c+w+1e-4))*step(.05,w);vec4 fo=vec4(0);
  float od=0.,cr=0.;for(int i=0;i<4;i++){ivec2 o2=i==0?ivec2(1,0):i==1?ivec2(-1,0):i==2?ivec2(0,1):ivec2(0,-1);float e=dep(a+o2);float df=(e-d)*FARD;if(df>.05+dist*.035)od=1.;else if(abs(df)<.02+dist*.012){vec2 n2=texelFetch(G1,clamp(a+o2,ivec2(0),RES-1)*SS+SS/2,0).xy*2.-1.;cr+=dot(n2-nn,vec2(o2));}}
  if(fl>.8){lvl=c;wm=1.;}
  else{lvl=lvl/(1.+lvl*.28);lvl+=clamp(cr,-.6,.6)*.16;lvl+=by*dith;if(od>.5&&edge>0.)lvl=lvl*(1.-edge)-.03;}
  col=rmp(bm,lvl,wm);fog=smoothstep(FOG.x,FOG.y,dist)*FOG.w;fog=max(fog,FOG.w*smoothstep(FOG.x*.5,FOG.y,dist)*exp(-max(0.,wp.y)*FOG.z));if(fl>.8)fog*=.35;}
 fog=floor(fog*7.+.5+by*.42)/7.;col=mix(col,mix(FC0,FC1,clamp(ray.y*3.+.25,0.,1.)),clamp(fog,0.,1.));
 for(int i=0;i<nHL;i++){vec2 u=(gl_FragCoord.xy-HL[i].xy)/HL[i].z;float g=exp(-dot(u,u)*2.2)*HL[i].w;g=floor(g*6.+.5+by*.5)/6.;col=mix(col,min(vec3(1),col*.7+HC*.62),clamp(g,0.,1.)*.75);}
 col+=flash*.10;if(mirror==1){o=vec4(col,1.);return;}
 o=vec4(snap(col+by*dith*.16),1.);}`;
const OV = COMMON + `in vec2 q;out vec4 o;uniform sampler2D C;uniform vec2 RES;uniform float T,rain,slant;uniform vec3 RC0,RC1;
void main(){vec2 a=floor(gl_FragCoord.xy);vec3 c=texelFetch(C,ivec2(a),0).rgb;
 for(int k=0;k<3;k++){float s=float(k);float sp=mix(300.,520.,s*.5),w=mix(7.,17.,s*.5),L=mix(7.,20.,s*.5);vec2 p=vec2(a.x+a.y*slant*(1.+s*.25),RES.y-a.y);float col=floor(p.x/w);float r=h1(vec2(col,s*7.+3.));float y=p.y-T*sp*(.8+.4*r)-r*997.;float cell=floor(y/(L*7.));float r2=h1(vec2(col*3.1+s,cell));float f=mod(y,L*7.);if(r2<rain*(.75-.12*s)&&f<L*(.6+.6*r2)&&floor(mod(p.x,w))==floor(r2*w*.99))c=mix(c,k==2?RC1:RC0,k==0?.42:.62);}
 o=vec4(c,1.);}`;
const PV = `#version 300 es
layout(location=0) in vec4 p;layout(location=1) in vec4 c;uniform mat4 VP;uniform vec3 cam;uniform vec2 RES;out vec4 vc;out float vd;void main(){vd=length(p.xyz-cam);gl_Position=VP*vec4(p.xyz,1.);gl_PointSize=max(1.,floor(p.w+.5));vc=c;}`;
const PF = `#version 300 es
precision highp float;precision highp int;in vec4 vc;in float vd;uniform sampler2D G1;uniform float FARD;uniform int SS;out vec4 o;void main(){vec4 t=texelFetch(G1,ivec2(gl_FragCoord.xy)*SS,0);float d=(t.z*255.+t.w)/255.*FARD;if(vd>d+.15&&vc.a<1.5)discard;o=vec4(vc.rgb,1.);if(vc.a>.4&&vc.a<.6){vec2 q=gl_PointCoord-.5;if(dot(q,q)>.25)discard;}}`;
