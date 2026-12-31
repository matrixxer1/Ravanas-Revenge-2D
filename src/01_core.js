// ===== core: maths, palette, frame buffers =====
const VZ = 19.6, PX = 22.627;            // screen pixels per metre: height, and round shapes
const TAU = Math.PI * 2, clamp = (v, a, b) => v < a ? a : v > b ? b : v, lerp = (a, b, t) => a + (b - a) * t;
const hyp = Math.hypot, sgn = Math.sign, abs = Math.abs, min = Math.min, max = Math.max, floor = Math.floor;
const ease = t => t * t * (3 - 2 * t), easeOut = t => 1 - (1 - t) * (1 - t), easeIn = t => t * t;
const angDiff = (a, b) => { let d = (a - b) % TAU; if (d > Math.PI) d -= TAU; if (d < -Math.PI) d += TAU; return d; };
const turnTo = (a, b, m) => a + clamp(angDiff(b, a), -m, m);
const hash = (x, y = 0) => { let h = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263) | 0; h = Math.imul(h ^ h >>> 13, 1274126177); return ((h ^ h >>> 16) >>> 0) / 4294967296; };
const vn = (x, y) => { const i = floor(x), j = floor(y), u = ease(x - i), v = ease(y - j); return lerp(lerp(hash(i, j), hash(i + 1, j), u), lerp(hash(i, j + 1), hash(i + 1, j + 1), u), v); };
const fbm = (x, y) => vn(x, y) * .55 + vn(x * 2.1 + 9, y * 2.1 + 4) * .3 + vn(x * 4.3 + 2, y * 4.3 + 7) * .15;
const BAY = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map(v => (v + .5) / 16 - .5);
const rnd = (a = 1, b) => b === undefined ? Math.random() * a : a + Math.random() * (b - a);

const hx = s => parseInt(s, 16), rampOf = s => s.split(' ').map(hx);
const mixc = (a, b, t) => { const r = (a >> 16) + ((b >> 16) - (a >> 16)) * t, g = (a >> 8 & 255) + ((b >> 8 & 255) - (a >> 8 & 255)) * t, l = (a & 255) + ((b & 255) - (a & 255)) * t; return r << 16 | g << 8 | l; };
const mulc = (a, k) => { const r = min(255, (a >> 16) * k), g = min(255, (a >> 8 & 255) * k), b = min(255, (a & 255) * k); return r << 16 | g << 8 | b; };
const addc = (a, b, t) => { const r = min(255, (a >> 16) + (b >> 16) * t), g = min(255, (a >> 8 & 255) + (b >> 8 & 255) * t), l = min(255, (a & 255) + (b & 255) * t); return r << 16 | g << 8 | l; };

// colour ramps, dark to light, taken from the paintings
const C = {
  clay: rampOf('2c1420 4a2226 66322a 864632 a45e40 be7c52 dca274'),
  grass: rampOf('16241f 22382a 30522e 487436 6c9440 98b44c ccd06c'),
  stone: rampOf('241f2e 3b3442 574c56 786a6a 9b8a7f bfab94 e0cfb0'),
  pale: rampOf('3b3442 5c5058 83767a ab9e94 cfc2ac ece0c4 fff6de'),
  brick: rampOf('2a1220 4a1e24 6e2c28 943f2d b85735 d97a48 f0a468'),
  wood: rampOf('1e1419 35231f 503629 705038 93704a b8935f dcbb80'),
  dark: rampOf('0f0c16 1c1720 2c232a 40332f 594638 77604a'),
  reed: rampOf('1f1d18 383320 5a5028 807136 a89648 ccba66 eedd94'),
  coir: rampOf('24161a 40281f 623f26 875a30 ae7d42 d0a45c ecca84'),
  wick: rampOf('2a1c18 483322 6b4e2a 917038 b8954c dcbc6e f6dfa0'),
  skin: rampOf('2a1216 4a241e 6e3a28 925234 b36e46 d08e60'),
  indigo: rampOf('0c0c22 16163a 232552 34376e 4c5490 7a86b8'),
  red: rampOf('3a0a1a 681422 9a2028 c8342e e8563c ff8a5c'),
  hair: rampOf('0a0812 14101c 221a2a 362a3a 54445a'),
  steel: rampOf('2a2c3c 4c5464 7a8694 a8b6bc dce6e4 ffffff'),
  brass: rampOf('2a1a1c 503220 80562a b28236 dcae4c f8dc88 fff8d0'),
  gold: rampOf('4a2c1c 80562a c08a34 ecba50 ffe08a fff8d0'),
  bronze: rampOf('1c1218 34221f 503626 72502f 96703a bc944c e2c072'),
  verd: rampOf('122a2c 1d4644 2f6a60 4f9080 80b8a0 b4dcc0'),
  cream: rampOf('3a2e34 685a56 988a78 c4b698 e8dcb8'),
  leaf: rampOf('0e1c1e 163028 224a2e 386a34 5c8a3c 8cab48 c8c862'),
  pink: rampOf('4a1838 7e2a54 b44478 dc6c9c f4a0c0 ffd4dc'),
  mud: rampOf('1e1418 34242096 4e3426 6e4c34 8e6846 ac865c'.replace('34242096', '342420')),
  shell: rampOf('1a1c26 2c3038 444644 626052 868064 b0a880'),
  claw: rampOf('4a1a1c 80301e b4502a dc7c3c f8b068'),
  water: rampOf('12303a 1b4f58 257a7c 3f9a92 6cbcaa a8dcc4 e8f8e8'),
  white: rampOf('8a86a0 b8b4c0 dcd8d4 f4eee0 ffffff'),
  lotus: rampOf('143028 1e4a34 32683c 528a48 80aa58 b4c874'),
};
const INK = 0x120d1a;

// ---- final palette lookup (32 levels per channel -> nearest of the shared palette)
let LUT, PALRGB;
function buildLUT(pal) {
  PALRGB = pal; LUT = new Uint32Array(32768);
  const lin = pal.map(p => [p[0], p[1], p[2]]);
  for (let i = 0; i < 32768; i++) {
    const r = (i >> 10) * 8.226, g = (i >> 5 & 31) * 8.226, b = (i & 31) * 8.226; let bd = 1e9, bi = 0;
    for (let k = 0; k < lin.length; k++) { const p = lin[k], rm = (r + p[0]) / 2, dr = r - p[0], dg = g - p[1], db = b - p[2], d = (2 + rm / 256) * dr * dr + 4 * dg * dg + (2 + (255 - rm) / 256) * db * db; if (d < bd) { bd = d; bi = k; } }
    const p = pal[bi]; LUT[i] = 0xff000000 | p[2] << 16 | p[1] << 8 | p[0];
  }
}

// dawn grade: warm lights, plum shadows
const GR = new Uint8Array(256), GG = new Uint8Array(256), GB = new Uint8Array(256);
function setGrade(m, a) { for (let i = 0; i < 256; i++) { GR[i] = clamp(i * m[0] + a[0], 0, 255); GG[i] = clamp(i * m[1] + a[1], 0, 255); GB[i] = clamp(i * m[2] + a[2], 0, 255); } }
const DAWN = [[1.0, .955, .93], [5, 0, 9]]; setGrade(...DAWN);
const grade = c => GR[c >> 16] << 16 | GG[c >> 8 & 255] << 8 | GB[c & 255];

// ---- frame buffer. FC = colour (0xRRGGBB), FZ = height of the visible point in pixels.
// On one screen pixel a higher point is always nearer the camera, so height doubles as depth.
let W = 480, H = 270, FC, FZ, SM, smId = 1, IMG, OUT, camX = 0, camY = 0;
// Four picture layers: the world, the moving figures (each placed between pixels), effects, and the interface.
let EZ, WIMG, WO, XIMG, XB, xUsed = false, AIMG, AB, camFx = 0, camFy = 0, ZM = 1, AL = 1, KS = 1;
const ATW = 1024, ATH = 768, ED = []; let atX = 0, atY = 0, atH = 0;
function sizeFrame(w, h, ctx) {
  W = w; H = h; FC = new Int32Array(w * h); FZ = new Float32Array(w * h); EZ = new Float32Array(w * h); LM = new Float32Array(w * h); SM = new Uint16Array(w * h);
  IMG = ctx.createImageData(w, h); OUT = new Uint32Array(IMG.data.buffer); WIMG = ctx.createImageData(w, h); WO = new Uint32Array(WIMG.data.buffer); XIMG = ctx.createImageData(w, h); XB = new Uint32Array(XIMG.data.buffer);
  if (!AIMG) { AIMG = ctx.createImageData(ATW, ATH); AB = new Uint32Array(AIMG.data.buffer); }
}
const lut = c => LUT[(c >> 19) << 10 | (c >> 11 & 31) << 5 | (c >> 3 & 31)], lutG = c => LUT[(GR[c >> 16] >> 3) << 10 | (GG[c >> 8 & 255] >> 3) << 5 | GB[c & 255] >> 3];
function atlas(w, h) { if (atX + w > ATW) { atX = 0; atY += atH; atH = 0; } if (atY + h > ATH) return -1; const r = atY * ATW + atX; atX += w; if (h > atH) atH = h; return r; }

// ===== model raster: every shape is drawn into the current target G with a height test =====
let G = null, GS = 1; // GS = drawing scale of the model (children are smaller, portraits larger)
const LV = { r: .60, u: .52, c: .608 };   // light for characters in view space (right, up, toward camera)
const SUN = (() => { const v = [.64, -.36, .46], l = hyp(...v); return v.map(a => a / l); })();
const SV = { r: (SUN[0] - SUN[1]) * .7071, u: -.3536 * (SUN[0] + SUN[1]) + .866 * SUN[2], c: .6124 * (SUN[0] + SUN[1]) + .5 * SUN[2] };
const newTarget = (w, h, bake) => ({ w, h, ox: 0, oy: 0, c: new Int32Array(w * h), z: new Float32Array(w * h).fill(-9999), s: bake ? new Int32Array(w * h) : null, x0: w, y0: h, x1: 0, y1: 0, cano: null });
const TMP = newTarget(360, 300);
function begin(x, y, z, gs = 1) { // start a character model centred on a world point
  G = TMP; if (G.x1 >= G.x0) for (let j = max(0, G.y0); j <= min(G.h - 1, G.y1); j++) G.z.fill(-9999, j * G.w + max(0, G.x0), j * G.w + min(G.w, G.x1 + 1));
  G.x0 = G.w; G.y0 = G.h; G.x1 = 0; G.y1 = 0; GS = gs; G.ax = (x - y) * 16; G.ay = (x + y) * 8 - z * VZ; G.ox = G.ax * gs - 180; G.oy = G.ay * gs - 205; G.zo = z * VZ * (1 - gs);
}
const bb = (a, b, c, d) => { if (a < G.x0) G.x0 = a; if (b < G.y0) G.y0 = b; if (c > G.x1) G.x1 = c; if (d > G.y1) G.y1 = d; };
const pick = (ramp, v, d) => { const n = ramp.length - 1; let i = Math.round(v * n + (d || 0)); return ramp[i < 0 ? 0 : i > n ? n : i]; };
const SHTINT = 0x241c4a;
// write one lit pixel
function put(i, zp, ramp, nr, nu, nc, px, py, mf, lx, ly, lz) {
  if (G.s) {
    const L = SV, nd = nr * L.r + nu * L.u + nc * L.c, nz = nu * .866 + nc * .5, d = BAY[(py & 3) << 2 | px & 3] * .9;
    const v = .24 + .74 * max(0, nd) + .06 * nz, a = .16 + .20 * max(0, nz) + .10 * nc;
    if (G.kf) G.k[i] = G.kf; else if (G.k) G.k[i] = 0;
    const sx = px + G.ox + .5, sy = py + G.oy + .5, su = (sy + zp) / 8, df = sx / 16;
    if (mf) { const X = (su + df) / 2, Y = (su - df) / 2; const c = mf(X, Y, zp / VZ, v, d, lx, ly, lz); if (c < 0) return; G.z[i] = zp; G.c[i] = c; G.s[i] = mixc(mf(X, Y, zp / VZ, a, d, lx, ly, lz), SHTINT, .3); }
    else { G.z[i] = zp; G.c[i] = pick(ramp, v, d); G.s[i] = mixc(pick(ramp, a, d), SHTINT, .3); }
  } else {
    const v = .27 + .70 * (nr * LV.r + nu * LV.u + nc * LV.c);
    let c = mf ? mf(lx, ly, lz, v) : pick(ramp, v, 0); if (c < 0) return;
    G.z[i] = zp; G.c[i] = c;
  }
}
function ball(x, y, z, r, ramp, mf) {
  const cx = (x - y) * 16 * GS - G.ox, cy = ((x + y) * 8 - z * VZ) * GS - G.oy, R = max(.72, r * PX * GS), cz = z * VZ * GS, R2 = R * R;
  const x0 = max(0, Math.ceil(cx - R - .5)), x1 = min(G.w - 1, floor(cx + R - .5)), y0 = max(0, Math.ceil(cy - R - .5)), y1 = min(G.h - 1, floor(cy + R - .5));
  if (x1 < x0 || y1 < y0) { const px = floor(cx), py = floor(cy); if (px >= 0 && py >= 0 && px < G.w && py < G.h) { const i = py * G.w + px; if (cz > G.z[i]) { put(i, cz, ramp, 0, .5, .8, px, py, mf, 0, 0, 0); bb(px, py, px, py); } } return; }
  bb(x0, y0, x1, y1);
  for (let py = y0; py <= y1; py++) for (let px = x0; px <= x1; px++) {
    const dx = px + .5 - cx, dy = py + .5 - cy, q = R2 - dx * dx - dy * dy; if (q < 0) continue;
    const dz = Math.sqrt(q), zp = cz + (-dy * .866 + dz * .5) * .866, i = py * G.w + px; if (zp <= G.z[i]) continue;
    put(i, zp, ramp, dx / R, -dy / R, dz / R, px, py, mf, dx / R, -dy / R, dz / R);
  }
}
function cap(a, b, ra, rb, ramp, mf) { // tapered limb
  const d = hyp((a[0] - b[0] - a[1] + b[1]) * 16, (a[0] - b[0] + a[1] - b[1]) * 8 - (a[2] - b[2]) * VZ) * GS, n = max(1, Math.ceil(d / max(.9, min(ra, rb) * PX * GS * (GS > 1.6 ? .22 : .7))));
  for (let k = 0; k <= n; k++) { const t = k / n; ball(lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t), lerp(ra, rb, t), ramp, mf); }
}
// ellipsoid with free axes. a1,a2,a3 = unit axes in world space, l1..l3 = half lengths. mf gets local -1..1 coords.
function ell(p, a1, a2, a3, l1, l2, l3, ramp, mf) {
  const cx = (p[0] - p[1]) * 16 * GS - G.ox, cy = ((p[0] + p[1]) * 8 - p[2] * VZ) * GS - G.oy, cz = p[2] * VZ * GS, V = [];
  for (const [a, l] of [[a1, l1], [a2, l2], [a3, l3]]) V.push([(a[0] - a[1]) * .7071, -.3536 * (a[0] + a[1]) + .866 * a[2], .6124 * (a[0] + a[1]) + .5 * a[2], l * PX * GS]);
  let m11 = 0, m12 = 0, m13 = 0, m22 = 0, m23 = 0, m33 = 0, ex = 0, ey = 0;
  for (const v of V) { const k = 1 / (v[3] * v[3]); m11 += v[0] * v[0] * k; m12 += v[0] * v[1] * k; m13 += v[0] * v[2] * k; m22 += v[1] * v[1] * k; m23 += v[1] * v[2] * k; m33 += v[2] * v[2] * k; ex += (v[0] * v[3]) ** 2; ey += (v[1] * v[3]) ** 2; }
  ex = Math.sqrt(ex); ey = Math.sqrt(ey);
  const x0 = max(0, floor(cx - ex)), x1 = min(G.w - 1, floor(cx + ex)), y0 = max(0, floor(cy - ey)), y1 = min(G.h - 1, floor(cy + ey)); if (x1 < x0 || y1 < y0) return; bb(x0, y0, x1, y1);
  for (let py = y0; py <= y1; py++) for (let px = x0; px <= x1; px++) {
    const r = px + .5 - cx, u = cy - py - .5, B = m13 * r + m23 * u, K = m11 * r * r + 2 * m12 * r * u + m22 * u * u - 1, D = B * B - m33 * K; if (D < 0) continue;
    const c = (-B + Math.sqrt(D)) / m33, zp = cz + (u * .866 + c * .5) * .866, i = py * G.w + px; if (zp <= G.z[i]) continue;
    let nr = m11 * r + m12 * u + m13 * c, nu = m12 * r + m22 * u + m23 * c, nc = m13 * r + m23 * u + m33 * c; const l = 1 / Math.sqrt(nr * nr + nu * nu + nc * nc);
    let q1 = 0, q2 = 0, q3 = 0; if (mf && !G.s) { q1 = (r * V[0][0] + u * V[0][1] + c * V[0][2]) / V[0][3]; q2 = (r * V[1][0] + u * V[1][1] + c * V[1][2]) / V[1][3]; q3 = (r * V[2][0] + u * V[2][1] + c * V[2][2]) / V[2][3]; }
    put(i, zp, ramp, nr * l, nu * l, nc * l, px, py, mf, q1, q2, q3);
  }
}
function tri(a, b, c, ramp, mf, nrm) {
  let nx, ny, nz; if (nrm) [nx, ny, nz] = nrm; else { const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2], vx = c[0] - a[0], vy = c[1] - a[1], vz = c[2] - a[2]; nx = uy * vz - uz * vy; ny = uz * vx - ux * vz; nz = ux * vy - uy * vx; const l = hyp(nx, ny, nz) || 1; nx /= l; ny /= l; nz /= l; }
  let nr = (nx - ny) * .7071, nu = -.3536 * (nx + ny) + .866 * nz, nc = .6124 * (nx + ny) + .5 * nz; if (nc < 0) { nr = -nr; nu = -nu; nc = -nc; }
  const ax = (a[0] - a[1]) * 16 * GS - G.ox, ay = ((a[0] + a[1]) * 8 - a[2] * VZ) * GS - G.oy, bx = (b[0] - b[1]) * 16 * GS - G.ox, by = ((b[0] + b[1]) * 8 - b[2] * VZ) * GS - G.oy, cx = (c[0] - c[1]) * 16 * GS - G.ox, cy = ((c[0] + c[1]) * 8 - c[2] * VZ) * GS - G.oy;
  const A = (bx - ax) * (cy - ay) - (cx - ax) * (by - ay); if (abs(A) < .01) return;
  const x0 = max(0, floor(min(ax, bx, cx))), x1 = min(G.w - 1, Math.ceil(max(ax, bx, cx))), y0 = max(0, floor(min(ay, by, cy))), y1 = min(G.h - 1, Math.ceil(max(ay, by, cy))); if (x1 < x0 || y1 < y0) return; bb(x0, y0, x1, y1);
  const e = -.0005;
  for (let py = y0; py <= y1; py++) for (let px = x0; px <= x1; px++) {
    const x = px + .5, y = py + .5, w1 = ((x - ax) * (cy - ay) - (cx - ax) * (y - ay)) / A, w2 = ((bx - ax) * (y - ay) - (x - ax) * (by - ay)) / A, w0 = 1 - w1 - w2; if (w0 < e || w1 < e || w2 < e) continue;
    const zp = (a[2] * w0 + b[2] * w1 + c[2] * w2) * VZ * GS, i = py * G.w + px; if (zp <= G.z[i]) continue;
    put(i, zp, ramp, nr, nu, nc, px, py, mf, w1, w2, 0);
  }
}
const quad = (a, b, c, d, ramp, mf, n) => { tri(a, b, c, ramp, mf, n); tri(a, c, d, ramp, mf, n); };
function box(x, y, z, lx, ly, lz, yaw, ramp, mf) { // x,y = centre, z = base
  const c = Math.cos(yaw || 0), s = Math.sin(yaw || 0), P = (a, b, h) => [x + a * lx / 2 * c - b * ly / 2 * s, y + a * lx / 2 * s + b * ly / 2 * c, z + h * lz];
  const v = [P(-1, -1, 0), P(1, -1, 0), P(1, 1, 0), P(-1, 1, 0), P(-1, -1, 1), P(1, -1, 1), P(1, 1, 1), P(-1, 1, 1)];
  quad(v[4], v[5], v[6], v[7], ramp, mf, [0, 0, 1]);
  const F = [[0, 1, 5, 4, s, -c], [1, 2, 6, 5, c, s], [2, 3, 7, 6, -s, c], [3, 0, 4, 7, -c, -s]];
  for (const f of F) if (f[4] + f[5] > 0) quad(v[f[0]], v[f[1]], v[f[2]], v[f[3]], ramp, mf, [f[4], f[5], 0]);
}
function cyl(x, y, z0, z1, r0, r1, ramp, mf, n = 16, top = true) {
  for (let k = 0; k < n; k++) { const a = k / n * TAU, b = (k + 1) / n * TAU, m = (a + b) / 2; if (Math.cos(m) + Math.sin(m) < -.35 && r1 >= r0 * .6) continue;
    const A = [x + Math.cos(a) * r0, y + Math.sin(a) * r0, z0], B = [x + Math.cos(b) * r0, y + Math.sin(b) * r0, z0], D = [x + Math.cos(b) * r1, y + Math.sin(b) * r1, z1], E = [x + Math.cos(a) * r1, y + Math.sin(a) * r1, z1];
    const sl = (r0 - r1) / (z1 - z0 || 1), l = hyp(1, sl); quad(A, B, D, E, ramp, mf, [Math.cos(m) / l, Math.sin(m) / l, sl / l]); if (top) tri([x, y, z1], D, E, ramp, mf, [0, 0, 1]); }
}
const V3 = { add: (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k], sub: (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], lerp: (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)], len: a => hyp(a[0], a[1], a[2]), nrm: a => { const l = hyp(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; }, cross: (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], dot: (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2] };
function ik(a, t, l1, l2, hint) { // two-bone joint position
  let d = V3.sub(t, a), L = V3.len(d); const m = (l1 + l2) * .995; if (L > m) { t = V3.add(a, d, m / L); d = V3.sub(t, a); L = m; } L = max(L, .02);
  const k = (l1 * l1 - l2 * l2 + L * L) / (2 * L), h = Math.sqrt(max(0, l1 * l1 - k * k)), u = V3.nrm(d); let p = V3.add(hint, u, -V3.dot(hint, u)); p = V3.nrm(p);
  return [V3.add(V3.add(a, u, k), p, h), t];
}
let RL = null; // water level to mirror characters in, or null
let ELS = []; // lights that can reach the figure being finished
let WARM = false, LK = 0, LM; // at night, lamps keep their own colour instead of turning blue
function litc(c, X, Y, z) { LK = 0; const u = (Y + camY + .5 + z) / 8, d = (X + camX + .5) / 16; for (const l of ELS) { const dx = (u + d) / 2 - l.x, dy = (u - d) / 2 - l.y, dz = z / VZ - l.z, q = Math.sqrt(dx * dx + dy * dy + dz * dz) / l.r; if (q >= 1) continue; const m = floor((1 - q) * 5 + .5) / 5 * (l.k === undefined ? 1 : l.k), lc = l.c; if (m <= 0) continue; if (m > LK) LK = m; c = min(255, (c >> 16) * (1 + (lc >> 16) / 255 * m) + (lc >> 16) * m * .10) << 16 | min(255, (c >> 8 & 255) * (1 + (lc >> 8 & 255) / 255 * m) + (lc >> 8 & 255) * m * .10) << 8 | min(255, (c & 255) * (1 + (lc & 255) / 255 * m) + (lc & 255) * m * .08); } return c; }
// finish a model. o.world: part of the scenery grid. Otherwise it becomes a sprite that can sit between pixels.
function comp(o = {}) {
  const T = TMP; if (T.x1 < T.x0) return; const x0 = max(1, T.x0 - 1), y0 = max(1, T.y0 - 1), x1 = min(T.w - 2, T.x1 + 1), y1 = min(T.h - 2, T.y1 + 1), wx = T.ax - 180, wy = T.ay - 205, dx = Math.round(wx) - camX, dy = Math.round(wy) - camY, w = T.w, zo = T.zo, gz = o.g === undefined || o.g === null ? null : o.g * VZ; GS = 1;
  if (dx + x1 < 0 || dy + y1 < 0 || dx + x0 >= W + 120 || dy + y0 >= H + 40) return;
  const fl = o.flash || 0, fc = o.fc || 0xffffff, dis = o.dis || 0, gh = o.ghost || 0, out = o.out === undefined ? INK : o.out, tint = o.tint || 0, tc = o.tc || 0, wl = o.wl === undefined ? -999 : o.wl;
  if (gz !== null && !gh) { const id = smId++; if (smId > 65000) { smId = 1; SM.fill(0); } const kx = -SUN[0] / SUN[2] * .62 / VZ, ky = -SUN[1] / SUN[2] * .62 / VZ, sx = (kx - ky) * 16, sy = (kx + ky) * 8;
    for (let j = y0; j <= y1; j++) for (let i = x0; i <= x1; i++) { let z = T.z[j * w + i]; if (z < -999 || (dis && hash(i, j) < dis)) continue; z += zo; const h = z - gz; if (h < -3) continue;
      const X = Math.round(i + dx + sx * h), Y = Math.round(j + dy + h + sy * h);
      for (let q = 0; q < 2; q++) { const x = X + q; if (x < 0 || Y < 0 || x >= W || Y >= H) continue; const k = Y * W + x; if (SM[k] === id || abs(FZ[k] - gz) > 9) continue; SM[k] = id; FC[k] = mixc(FC[k], 0x1c1440, .40); } } }
  const wld = o.world, sw = x1 - x0 + 1, sh = y1 - y0 + 1; let at = 0, p0 = 0; if (!wld) { at = atlas(sw, sh); if (at < 0) return; const lx = T.ax - camX, ly = T.ay - camY; ELS = NLIT ? NLIT.filter(l => (l.k === undefined || l.k > .02) && abs((l.x - l.y) * 16 - camX - lx) < l.r * PX + 90 && abs((l.x + l.y) * 8 - l.z * VZ - camY - ly) < l.r * PX + 110) : []; }
  const DZ = wld ? FZ : EZ;
  for (let j = y0; j <= y1; j++) { const Y = j + dy; p0 = wld ? 0 : at + (j - y0) * ATW; for (let i = x0; i <= x1; i++) { const X = i + dx, A = wld ? 0 : p0 + i - x0; if (X < 0 || Y < 0 || X >= W || Y >= H) { if (!wld) AB[A] = 0; continue; }
    const k = j * w + i, f = Y * W + X; let z = T.z[k], c = -1, zz = 0;
    if (z > -999) {
      if (!(dis && hash(i, j) < dis) && !(gh && (i + j & 1))) {
        c = T.c[k]; if (T.z[k + 1] - z > 9 || T.z[k - 1] - z > 9 || T.z[k - w] - z > 12 || T.z[k + w] - z > 9) c = mixc(c, out, .62);
        if (tint) c = mixc(c, tc, tint); if (fl) c = mixc(c, fc, fl); zz = z + zo;
        if (zz + 1.5 < DZ[f] && !o.top) c = o.sil && !(i + j & 1) ? -2 - mixc(o.sil, c, .35) : -1; else if (RL !== null && zz > RL && !o.noref) reflOf(X, Y, zz, RL, c); } }
    else if (!gh) { const a = T.z[k - 1], b = T.z[k + 1], e = T.z[k - w], d = T.z[k + w], m = max(a, b, e, d); if (m > -999 && !(dis && hash(i, j) < dis + .2)) { zz = m - 1 + zo; if (zz >= DZ[f] - 1.5) c = fl > .5 ? fc : out; else if (o.sil && !(i + j & 1)) c = -2 - mixc(o.sil, INK, .5); } }
    if (c === -1) { if (!wld) AB[A] = 0; continue; } if (impN && !wld) { AB[A] = lut(impN > 3 ? o.hero ? 0xb0202c : 0x1a0812 : o.hero ? 0xffd76a : 0xffffff); if (zz > EZ[f]) EZ[f] = zz; continue; }
    if (c < -1) { c = -2 - c; if (wld) FC[f] = c; else AB[A] = lutG(c); continue; }
    if (wld) { FC[f] = c; if (zz > FZ[f]) FZ[f] = zz; } else { if (zz > EZ[f]) EZ[f] = zz; if (zz < wl) { const dm = (wl - zz) / VZ; c = dm < .06 ? mixc(c, 0xf4f4e4, .6) : mixc(c, 0x22706e, min(.86, .42 + dm * .9)); } LK = 0; if (ELS.length) c = litc(c, X, Y, zz); AB[A] = o.nog ? lut(c) : WARM && LK > 0 ? lut(mixc(gradeC(c), c, min(1, LK * 1.15))) : lutG(c); }
  } }
  if (!wld) ED.push({ a: at, w: sw, h: sh, x: wx + x0, y: wy + y0 });
}
const gradeC = c => (GR[c >> 16] | 0) << 16 | (GG[c >> 8 & 255] | 0) << 8 | (GB[c & 255] | 0);
let NLIT = null;
