// ===== rooms: height grid, painted materials, baking, water, light, collision =====
const vor = (x, y) => { let a = 9, b = 9, id = 0; const i = floor(x), j = floor(y); for (let u = -1; u < 2; u++) for (let v = -1; v < 2; v++) { const h = hash(i + u, j + v), k = hash(j + v + 91, i + u + 17), d = hyp(i + u + h - x, j + v + k - y); if (d < a) { b = a; a = d; id = h; } else if (d < b) b = d; } return [a, b, id]; };
const MAT = {
  clay: { t: (X, Y, Z, v, d) => { const n = fbm(X * 1.1, Y * 1.1), p = hash(floor(X * 9), floor(Y * 9)); v += (n - .5) * .5 - .04; if (p > .982) v += .22; else if (p < .015) v -= .18; return pick(C.clay, v, d); }, s: (X, Y, Z, v, d) => pick(C.clay, v - .1 + (vn((X + Y) * 6, Z * 9) - .5) * .4, d) },
  earth: { t: (X, Y, Z, v, d) => { const g = fbm(X * .55 + 3, Y * .55 + 8), e = g + (hash(floor(X * 11), floor(Y * 11)) - .5) * .14; return e > .56 ? MAT.grass.t(X, Y, Z, v, d) : MAT.clay.t(X, Y, Z, v, d); }, s: (X, Y, Z, v, d) => MAT.clay.s(X, Y, Z, v, d) },
  grass: { t: (X, Y, Z, v, d) => { const s = (X - Y) * 16, u = (X + Y) * 8, k = hash(floor(s / 2), floor(u / 3 + hash(floor(s / 2)) * 3)); v += (fbm(X, Y) - .5) * .4 + (k > .78 ? .16 : k < .2 ? -.12 : 0) - .03; return pick(C.grass, v, d * .6); }, s: (X, Y, Z, v, d) => pick(C.clay, v - .16 + (vn((X + Y) * 6, Z * 9) - .5) * .4, d) },
  stone: { t: (X, Y, Z, v, d) => { const r = floor(Y / .9), o = (r & 1) * .7, c = floor((X + o) / 1.4), fx = (X + o) / 1.4 - c, fy = Y / .9 - r, h = hash(c, r); v += (h - .5) * .18 + (fbm(X * 2, Y * 2) - .5) * .24; if (fx < .045 || fy < .07) v -= .3; else if (fx < .09 || fy < .13) v += .08; if (abs(vn(X * 1.7 + 5, Y * 1.7) - .5) < .014) v -= .24; return moss(pick(C.stone, v, d), X, Y, Z, v, d, .62); }, s: (X, Y, Z, v, d) => { const q = floor(Z / .5 + 40), o = (q & 1) * .5, u = (abs(X * 2 - Math.round(X * 2)) < .02 ? Y : X) + o, c = floor(u / 1), fz = Z / .5 + 40 - q, fu = u - c; v += (hash(c, q) - .5) * .22 + (vn(u * 5, Z * 6) - .5) * .2; if (fz < .1 || fu < .05) v -= .28; return moss(pick(C.stone, v, d), u, Z * 2, Z, v, d, .64); } },
  brick: { t: (X, Y, Z, v, d) => { const r = floor(Y / .28), u = X / .56 + (r & 1) * .5, c = floor(u); v += (hash(c, r) - .5) * .2 + (fbm(X, Y) - .5) * .3; if (Y / .28 - r < .16 || u - c < .1) v -= .2; return pick(C.brick, v, d); }, s: (X, Y, Z, v, d) => { const q = floor(Z / .22 + 90), w = (abs(X * 2 - Math.round(X * 2)) < .02 ? Y : X), u = w / .5 + (q & 1) * .5, c = floor(u); v += (hash(c, q) - .5) * .2 + (vn(w * 1.3, Z * 1.1) - .5) * .5; if (Z / .22 + 90 - q < .2 || u - c < .1) v -= .22; return moss(pick(C.brick, v, d), w, Z * 1.4, Z, v, d, .7); } },
  pale: { t: (X, Y, Z, v, d) => { v += (fbm(X * 2, Y * 2) - .5) * .25; if (abs(Y * 2 - Math.round(Y * 2)) < .06) v -= .2; return pick(C.pale, v - .03, d); }, s: (X, Y, Z, v, d) => pick(C.pale, v + (vn((X + Y) * 4, Z * 7) - .5) * .25, d) },
  plank: { t: (X, Y, Z, v, d) => { const r = floor(Y / .3), f = Y / .3 - r; v += (hash(r, 5) - .5) * .28 + (vn(X * 1.2, Y * 9) - .5) * .22; if (f < .14) v -= .34; if (hash(r, floor(X * 1.6)) > .9 && abs(X * 1.6 - Math.round(X * 1.6)) < .1) v -= .2; return pick(C.wood, v, d); }, s: (X, Y, Z, v, d) => pick(C.wood, v - .12 + (vn((X + Y) * 9, Z * 2) - .5) * .3, d) },
  plankx: { t: (X, Y, Z, v, d) => MAT.plank.t(Y, X, Z, v, d), s: (X, Y, Z, v, d) => MAT.plank.s(X, Y, Z, v, d) },
  crack: { t: (X, Y, Z, v, d) => { const [a, b, h] = vor(X * .95, Y * .95); v += (h - .5) * .22 + (fbm(X * 2, Y * 2) - .5) * .25; if (b - a < .07) v -= .34; else if (b - a < .13) v += .08; return pick(h > .82 ? C.stone : C.brick, v - .02, d); }, s: (X, Y, Z, v, d) => MAT.stone.s(X, Y, Z, v, d) },
  mud: { t: (X, Y, Z, v, d) => pick(C.mud, v + (fbm(X * 1.5, Y * 1.5) - .5) * .5, d), s: (X, Y, Z, v, d) => pick(C.mud, v - .1, d) },
  paddy: { t: (X, Y, Z, v, d) => { const s = floor((X - Y) * 8), u = (X + Y) * 8, k = hash(s, floor(u / 5)); return k > .45 && (u + s * 3 & 7) < 5 ? pick(C.grass, v + .1 + (k - .7) * .5, d) : pick(C.mud, v - .1, d); }, s: (X, Y, Z, v, d) => pick(C.mud, v - .1, d) },
  weave: { t: (X, Y, Z, v, d) => weaveC(X, Y, v, d), s: (X, Y, Z, v, d) => weaveC((abs(X * 2 - Math.round(X * 2)) < .02 ? Y : X), Z, v, d) },
};
const weaveC = (u, w, v, d) => { const a = floor(u * 9), b = floor(w * 9); v += ((a + b) & 1 ? .1 : -.08) + (hash(a, b) - .5) * .16; if (abs(u / 1.5 - Math.round(u / 1.5)) < .035) return pick(C.wood, v - .1, d); return pick(C.coir, v, d); };
const moss = (c, u, w, Z, v, d, th) => { const m = fbm(u * .8 + 20, w * .8 + 5); return m > th ? pick(C.grass, v - .12 + (m - th), d) : c; };
const MATK = Object.keys(MAT), matId = k => MATK.indexOf(k);
const WN = (() => { // tileable noise for water
  const n = 128, a = new Uint8Array(n * n), g = (s, p) => { const o = new Float32Array(n * n); for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const fx = x / n * p, fy = y / n * p, i = floor(fx), j = floor(fy), u = ease(fx - i), v = ease(fy - j), h = (a, b) => hash((a % p) + s, (b % p) + s * 3); o[y * n + x] = lerp(lerp(h(i, j), h(i + 1, j), u), lerp(h(i, j + 1), h(i + 1, j + 1), u), v); } return o; };
  const A = g(11, 12), B = g(37, 26); for (let i = 0; i < n * n; i++) a[i] = clamp((A[i] * .68 + B[i] * .32) * 255, 0, 255); return a;
})();

const SLIDE = [.35, -.35, .7, -.7, 1.05, -1.05].map(a => [Math.cos(a) * Math.cos(a), Math.cos(a) * Math.sin(a)]);
class Room {
  constructor(w, h, mg = 6, ext = [0, 0, 0, 0]) { // ext: extra metres of land to the north, east, south and west of the plan
    const [n_, e_, s_, w_] = ext; this.mx = mg + n_; this.my = mg + e_; this.X1 = w + s_ + mg; this.Y1 = h + w_ + mg; this.nx = (this.X1 + this.mx) * 2; this.ny = (this.Y1 + this.my) * 2; const n = this.nx * this.ny;
    this.H = new Float32Array(n).fill(-3); this.M = new Uint8Array(n); this.S = new Uint8Array(n); this.B = new Uint8Array(n); this.lev = [0]; this.flow = [0, 0]; this.lip = .14;
    this.props = []; this.roofs = []; this.cols = []; this.cano = []; this.lights = []; this.dark = null; this.hot = null; this.ztop = 9;
  }
  ci(x, y) { const i = floor((x + this.mx) * 2), j = floor((y + this.my) * 2); return i < 0 || j < 0 || i >= this.nx || j >= this.ny ? -1 : j * this.nx + i; }
  hAt(x, y) { const i = this.ci(x, y); return i < 0 ? -3 : this.H[i]; }
  each(f) { for (let j = 0; j < this.ny; j++) for (let i = 0; i < this.nx; i++) { const k = j * this.nx + i; f(i / 2 + .25 - this.mx, j / 2 + .25 - this.my, k); } }
  set(k, z, m) { this.H[k] = z; if (m) this.M[k] = matId(m); }
  rect(x0, y0, x1, y1, z, m, o = {}) { this.each((x, y, k) => { if (x > x0 && x < x1 && y > y0 && y < y1) { this.H[k] = typeof z === 'function' ? z(x, y) : z; if (m) this.M[k] = matId(m); if (o.solid !== undefined) this.S[k] = o.solid; if (o.body !== undefined) this.B[k] = o.body; } }); }
  prop(f) { this.props.push(f); }
  col(x, y, r) { const c = { x, y, r }; this.cols.push(c); return c; }
  seg(x0, y0, x1, y1, r = .15) { const c = { x: x0, y: y0, x1, y1, r }; this.cols.push(c); return c; }
  bake() {
    const mx = this.mx, my = this.my, zt = this.ztop * VZ, x0 = floor((-mx - this.Y1) * 16), x1 = Math.ceil((this.X1 + my) * 16), y0 = floor(-(mx + my) * 8 - zt), y1 = Math.ceil((this.X1 + this.Y1) * 8 + (this.deep ? 190 : 40)), low = this.deep ? -14 : -3;
    const T = newTarget(x1 - x0, y1 - y0, true); T.k = new Uint8Array(T.w * T.h); T.kf = 0; T.ox = x0; T.oy = y0; T.z.fill(this.deep ? -1e4 : -60); T.c.fill(this.bg || 0x122a34); T.s.fill(this.bg || 0x122a34); G = T; GS = 1;
    // terrain
    for (let j = 0; j < this.ny; j++) for (let i = 0; i < this.nx; i++) {
      const k = j * this.nx + i, h = this.H[k]; if (h < -2.9) continue; const mt = MAT[MATK[this.M[k]]], ax = i / 2 - mx, ay = j / 2 - my, zp = h * VZ;
      const sx0 = floor((ax - ay - .5) * 16) - x0, sy0 = floor((ax + ay) * 8 - zp) - y0;
      for (let py = max(0, sy0 - 1); py <= min(T.h - 1, sy0 + 9); py++) for (let px = max(0, sx0 - 1); px <= min(T.w - 1, sx0 + 17); px++) {
        const u = (py + y0 + .5 + zp) / 8, d = (px + x0 + .5) / 16, X = (u + d) / 2, Y = (u - d) / 2; if (floor((X + mx) * 2) !== i || floor((Y + my) * 2) !== j) continue; const q = py * T.w + px; if (zp <= T.z[q]) continue; this.pp(T, q, zp, mt.t, X, Y, h, 0, .866, .5, px, py);
      }
      const tn = this.thin && this.thin[k] ? zp - 6 : this.deep ? this.deep[k] * VZ : -1e9, he0 = i + 1 < this.nx ? this.H[k + 1] : -3, hs0 = j + 1 < this.ny ? this.H[k + this.nx] : -3, he = he0 < -2.9 ? low : he0, hs = hs0 < -2.9 ? low : hs0;
      if (he < h) for (let px = max(0, sx0); px < min(T.w, sx0 + 18); px++) { const d = (px + x0 + .5) / 16, X = ax + .5, Y = X - d; if (floor((Y + my) * 2) !== j) continue; const g = (X + Y) * 8; for (let py = max(0, floor(g - zp - y0)); py < T.h; py++) { const z = g - (py + y0 + .5); if (z > zp) continue; if (z <= he * VZ || z < tn) break; const q = py * T.w + px; if (z <= T.z[q]) continue; this.pp(T, q, z, mt.s, X, Y, z / VZ, .7071, -.3536, .6124, px, py); } }
      if (hs < h) for (let px = max(0, sx0); px < min(T.w, sx0 + 18); px++) { const d = (px + x0 + .5) / 16, Y = ay + .5, X = Y + d; if (floor((X + mx) * 2) !== i) continue; const g = (X + Y) * 8; for (let py = max(0, floor(g - zp - y0)); py < T.h; py++) { const z = g - (py + y0 + .5); if (z > zp) continue; if (z <= hs * VZ || z < tn) break; const q = py * T.w + px; if (z <= T.z[q]) continue; this.pp(T, q, z, mt.s, X, Y, z / VZ, -.7071, -.3536, .6124, px, py); } }
    }
    for (const f of this.props) { T.kf = 0; f(this); } T.kf = 0;
    if (this.deep) for (let i = 0; i < T.z.length; i++) { const z = T.z[i]; T.z[i] = z < -9000 ? -60 : z < -48 ? -48 : z; }
    this.shade(T); this.T = T; T.s = null; T.k = null;
    for (const r of this.roofs) { const b = r.b, X0 = floor((b[0] - b[3]) * 16) - 8, X1 = Math.ceil((b[2] - b[1]) * 16) + 8, Y0 = floor((b[0] + b[1]) * 8 - b[4] * VZ) - 8, Y1 = Math.ceil((b[2] + b[3]) * 8) + 8, t = newTarget(X1 - X0, Y1 - Y0, true); t.ox = X0; t.oy = Y0; G = t; r.draw(this); t.s = null; r.T = t; r.a = 1; }
    G = TMP;
  }
  pp(T, q, zp, fn, X, Y, Z, nr, nu, nc, px, py) { const nd = nr * SV.r + nu * SV.u + nc * SV.c, nz = nu * .866 + nc * .5, d = BAY[(py & 3) << 2 | px & 3] * .9; T.z[q] = zp; T.k[q] = 0; T.c[q] = fn(X, Y, Z, .24 + .74 * max(0, nd) + .06 * nz, d); T.s[q] = mixc(fn(X, Y, Z, .16 + .2 * max(0, nz) + .1 * nc, d), SHTINT, .3); }
  shade(T) { // long dawn shadows + contact darkening
    const mx = this.mx, my = this.my, S = 8, nx = this.nx * 4, ny = this.ny * 4, sh = new Float32Array(nx * ny).fill(-9), c0 = new Float32Array(nx * ny).fill(99), c1 = new Float32Array(nx * ny).fill(-9);
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) sh[j * nx + i] = this.H[(j >> 2) * this.nx + (i >> 2)];
    const wh = T.w * T.h; for (let i = 0; i < wh; i++) { const zp = T.z[i]; if (zp < -40 || T.k[i]) continue; const u = ((i / T.w | 0) + T.oy + .5 + zp) / 8, d = (i % T.w + T.ox + .5) / 16, a = ((u + d) / 2 + mx) * S | 0, b = ((u - d) / 2 + my) * S | 0; if (a < 0 || b < 0 || a >= nx || b >= ny) continue; const k = b * nx + a, z = zp / VZ; if (z > sh[k]) sh[k] = z; }
    for (const [x, y, z, r] of this.cano) for (let b = max(0, ((y - r + my) * S) | 0); b < min(ny, (y + r + my) * S); b++) for (let a = max(0, ((x - r + mx) * S) | 0); a < min(nx, (x + r + mx) * S); a++) { const q = hyp(a / S - mx - x, b / S - my - y); if (q > r || vn(a * .22, b * .22) > .64) continue; const k = b * nx + a, t = Math.sqrt(r * r - q * q) * .6; c0[k] = min(c0[k], z - t); c1[k] = max(c1[k], z + t); }
    const hl = hyp(SUN[0], SUN[1]), lx = SUN[0] / hl, ly = SUN[1] / hl, sl = SUN[2] / hl, zm = this.ztop;
    for (let py = 0; py < T.h; py++) for (let px = 0; px < T.w; px++) {
      const i = py * T.w + px, zp = T.z[i]; if (zp < -45) continue; const u = (py + T.oy + .5 + zp) / 8, d = (px + T.ox + .5) / 16, X = (u + d) / 2, Y = (u - d) / 2, Z = zp / VZ; let s = 0;
      if (this.dark && this.dark(X, Y, Z)) s = 1; else { let t = .16 + (BAY[(py & 3) << 2 | px & 3] + .5) * .1; for (let k = 0; k < 40 && !s; k++) { const z = Z + t * sl + .05; if (z > zm) break; const a = (X + lx * t + mx) * S | 0, b = (Y + ly * t + my) * S | 0; if (a < 0 || b < 0 || a >= nx || b >= ny) break; const q = b * nx + a; if (sh[q] > z + .02 || (z > c0[q] && z < c1[q] && !T.k[i])) s = 1; t += .1 + k * .012; } }
      if (this.lit && this.lit(X, Y, Z)) continue; // firelight reaches it from the front, whatever stands in the sun's way
      if (s) T.c[i] = T.s[i];
      let ao = 0; for (let k = 0; k < 4; k++) { const a = (X + [.3, -.3, .3, -.3][k] + mx) * S | 0, b = (Y + [.3, .3, -.3, -.3][k] + my) * S | 0; if (a >= 0 && b >= 0 && a < nx && b < ny && sh[b * nx + a] > Z + .3) ao++; }
      if (ao && ao / 4 + BAY[(py & 3) << 2 | px & 3] * .5 > .3) T.c[i] = mulc(T.c[i], .8);
    }
    // still-water mirror image of the scenery
    const R = this.R = new Int32Array(wh).fill(-1), rz = new Float32Array(wh).fill(999), L = (this.lg === undefined ? this.lev[0] : this.lg) * VZ;
    for (let py = 0; py < T.h; py++) for (let px = 0; px < T.w; px++) { const i = py * T.w + px, h = T.z[i] - L; if (h < 0) continue; const y = py + 2 * h | 0; if (y >= T.h) continue; const k = y * T.w + px; if (h < rz[k]) { rz[k] = h; R[k] = T.c[i]; } }
  }
  // ---- collision
  zone(f) { this.zn = f; }
  spotOK(x, y, z, big) { // one point of a body: ground within a step, no deep water, inside the border
    const i = this.ci(x, y); if (i < 0 || this.S[i]) return false; const h = this.H[i]; if (h > z + (big ? .7 : .5) || h < z - (big ? .9 : .5) || this.lev[this.B[i]] - h > (big ? 1.2 : .5)) return false;
    return big || ((!this.zn || this.zn(x, y)) && (!this.lock || this.lock(x, y)));
  }
  walk(x, y, z, r, big) { // can a body of radius r stand here, coming from height z?
    if (!this.spotOK(x, y, z, big)) return false;
    for (let k = 0; k < 8; k++) { const c = Math.cos(k / 8 * TAU), s = Math.sin(k / 8 * TAU); if (!this.spotOK(x + c * r, y + s * r, z, big)) return false; if (!big && this.hAt(x + c * (r + this.lip), y + s * (r + this.lip)) < z - 1.3) return false; } return true; // and keep a little back from any real drop
  }
  hard(x, y, z) { const i = this.ci(x, y); if (i < 0 || this.S[i]) return true; const h = this.H[i]; return h > z + .9 || h < z - 1.3 || this.lev[this.B[i]] - h > .5 || !!(this.zn && !this.zn(x, y)) || !!(this.lock && !this.lock(x, y)); }
  bad(x, y, z, r) { let n = this.hard(x, y, z) ? 20 : 0; for (let k = 0; k < 8; k++) { const c = Math.cos(k / 8 * TAU), s = Math.sin(k / 8 * TAU); if (this.hard(x + c * r, y + s * r, z)) n += 2; if (this.hAt(x + c * (r + this.lip), y + s * (r + this.lip)) < z - 1.3) n++; } return n; } // how far a body is over a wall, a drop, deep water or the border
  free(x, y, z) { if (!this.walk(x, y, z, .24)) return false; for (const c of this.cols) { if (c.off || (c.z !== undefined && abs(c.z - z) > 1.2)) continue; let cx = c.x, cy = c.y; if (c.x1 !== undefined) { const ux = c.x1 - c.x, uy = c.y1 - c.y, t = clamp(((x - c.x) * ux + (y - c.y) * uy) / (ux * ux + uy * uy || 1), 0, 1); cx += ux * t; cy += uy * t; } if (hyp(x - cx, y - cy) < c.r + .27) return false; } return true; }
  move(e, dx, dy) { // slide along whatever blocks
    const n = max(1, Math.ceil(hyp(dx, dy) / .12)); dx /= n; dy /= n; let hit = false; const r = e.r * .8;
    for (let s = 0; s < n; s++) {
      const z = e.gz; let ok = (x, y) => this.walk(x, y, z, r, e.big);
      if (!ok(e.x, e.y)) { // pressed over an edge: ease back in, and never let a step lead further out
        if (e.big) { const f = this.zn; ok = (x, y) => this.walk(x, y, z, .04, true); let ax = 0, ay = 0; for (let k = 0; k < 8; k++) { const c = Math.cos(k / 8 * TAU), q = Math.sin(k / 8 * TAU); if (!this.spotOK(e.x + c * r, e.y + q * r, z, true)) { ax -= c; ay -= q; } } const l = hyp(ax, ay); if (l > .1 && ok(e.x + ax / l * .03, e.y + ay / l * .03)) { e.x += ax / l * .03; e.y += ay / l * .03; } }
        else { let ax = 0, ay = 0, b = this.bad(e.x, e.y, z, r); for (let k = 0; k < 8; k++) { const c = Math.cos(k / 8 * TAU), q = Math.sin(k / 8 * TAU); if (!this.spotOK(e.x + c * r, e.y + q * r, z) || this.hAt(e.x + c * (r + this.lip), e.y + q * (r + this.lip)) < z - 1.3) { ax -= c; ay -= q; } } const l = hyp(ax, ay), t = l > .1 ? this.bad(e.x + ax / l * .035, e.y + ay / l * .035, z, r) : 99; if (t <= b) { e.x += ax / l * .035; e.y += ay / l * .035; b = t; } ok = (x, y) => this.bad(x, y, z, r) <= b && this.spotOK(x, y, z); }
      }
      if (ok(e.x + dx, e.y + dy)) { e.x += dx; e.y += dy; } else { hit = true; let done = 0; if (!e.big) for (const [c, q] of SLIDE) { const X = dx * c - dy * q, Y = dx * q + dy * c; if (ok(e.x + X, e.y + Y)) { e.x += X; e.y += Y; done = 1; break; } } if (!done) { if (dx && ok(e.x + dx, e.y)) e.x += dx; else if (dy && ok(e.x, e.y + dy)) e.y += dy; } }
      e.gz = this.hAt(e.x, e.y); if (this.push(e)) hit = true;
    } return hit;
  }
  push(e) { let hit = false; for (const c of this.cols) { if (c.off || (c.z !== undefined && abs(c.z - e.gz) > 1.2)) continue; let cx = c.x, cy = c.y; if (c.x1 !== undefined) { const ux = c.x1 - c.x, uy = c.y1 - c.y, t = clamp(((e.x - c.x) * ux + (e.y - c.y) * uy) / (ux * ux + uy * uy || 1), 0, 1); cx += ux * t; cy += uy * t; } const dx = e.x - cx, dy = e.y - cy, d = hyp(dx, dy), m = c.r + e.r; if (d < m) { const k = d || 1, nx = cx + dx / k * m, ny = cy + dy / k * m; if (this.walk(nx, ny, e.gz, e.r * .5, e.big)) { e.x = nx; e.y = ny; } hit = true; } } return hit; }
  sees(ax, ay, bx, by, z) { const d = hyp(bx - ax, by - ay), n = Math.ceil(d / .4); for (let k = 1; k < n; k++) { const x = lerp(ax, bx, k / n), y = lerp(ay, by, k / n); if (this.hAt(x, y) > z + 1.1) return false; } for (const c of this.cols) if (c.tall && !c.off && c.x1 !== undefined && segX(ax, ay, bx, by, c.x, c.y, c.x1, c.y1)) return false; return true; }
}
const segX = (a, b, c, d, p, q, r, s) => { const det = (c - a) * (s - q) - (r - p) * (d - b); if (!det) return false; const l = ((s - q) * (r - a) + (p - r) * (s - b)) / det, g = ((b - d) * (r - a) + (c - a) * (s - b)) / det; return l > 0 && l < 1 && g > 0 && g < 1; };

// ---- per-frame passes
function blitRoom(R) {
  const bg = R.bg || 0x122a34, T = R.T, x0 = camX - T.ox, y0 = camY - T.oy;
  for (let y = 0; y < H; y++) { const sy = y0 + y, o = y * W; if (sy < 0 || sy >= T.h) { FC.fill(bg, o, o + W); FZ.fill(-60, o, o + W); continue; }
    const a = max(0, -x0), b = min(W, T.w - x0); if (a > 0) { FC.fill(bg, o, o + a); FZ.fill(-60, o, o + a); } if (b < W) { const q = max(0, b); FC.fill(bg, o + q, o + W); FZ.fill(-60, o + q, o + W); }
    if (b > a) { const s = sy * T.w + x0; FC.set(T.c.subarray(s + a, s + b), o + a); FZ.set(T.z.subarray(s + a, s + b), o + a); } }
  for (const r of R.roofs) if (r.a > .02) { const t = r.T, rx = t.ox - camX, ry = t.oy - camY; for (let j = max(0, -ry); j < min(t.h, H - ry); j++) for (let i = max(0, -rx); i < min(t.w, W - rx); i++) { const k = j * t.w + i, z = t.z[k]; if (z < -999) continue; const X = i + rx, Y = j + ry, f = Y * W + X; if (z > FZ[f] && BAY[(Y & 3) << 2 | X & 3] + .5 < r.a) { FZ[f] = z; FC[f] = t.c[k]; } } }
}
let RB, RS, rsId = 1;
const reflOf = (i, j, z, L, c) => { const y = j + 2 * (z - L) | 0; if (y >= 0 && y < H) { RB[y * W + i] = c; RS[y * W + i] = rsId; } };
// Water rows take turns: half are worked out afresh, the rest slide over from the last picture.
let DM = null, DMU = 0, TELLON = 0, PW, NW, PL_, NL_, wX = 0, wY = 0, wR = null, wPar = 0;
function waterPass(R, t) {
  if (R.nowater) return; if (!PW || PW.length !== W * H) { PW = new Int32Array(W * H); NW = new Int32Array(W * H); PL_ = new Float32Array(W * H); NL_ = new Float32Array(W * H); wR = null; } const dcx = camX - wX, dcy = camY - wY, keep = wR === R && abs(dcx) < 40 && abs(dcy) < 40; wX = camX; wY = camY; wR = R; wPar ^= 1; { const q = PW; PW = NW; NW = q; NW.fill(-1); const v = PL_; PL_ = NL_; NL_ = v; }
  let mx = -99; for (const l of R.lev) mx = max(mx, l); mx *= VZ; const surge = R.surge, multi = R.lev.length > 1 || surge, L0 = (R.lg === undefined ? R.lev[0] : R.lg) * VZ, T = R.T, fx = R.flow[0], fy = R.flow[1], tq = t * 6 | 0, amp = surge ? surge.h * VZ : 0; mx += amp;
  const a1 = t * 5 + fx * t * 14, b1 = t * 3.2 + fy * t * 14, a2 = -t * 4 + fx * t * 14, b2 = t * 4.4 + fy * t * 14;
  for (let y = 0; y < H; y++) { const old = keep && (y + camY & 1) === wPar && y + dcy >= 0 && y + dcy < H, oy = (y + dcy) * W + dcx, sy = y + camY + .5, top = (1 - y / H) * .22, ty = y + camY - T.oy;
    for (let x = 0; x < W; x++) {
      const i = y * W + x, zp = FZ[i]; if (zp >= mx || (R.sky && zp < (R.wmin === undefined ? -50 : R.wmin))) continue; if (old && !surge && !(DMU && DM[i]) && x + dcx >= 0 && x + dcx < W) { const pc = PW[oy + x]; if (pc >= 0 && RS[i] !== rsId && RS[i + 2] !== rsId && RS[i - 2] !== rsId) { const l = PL_[oy + x]; if (zp < l) { FC[i] = pc; FZ[i] = l; NW[i] = pc; NL_[i] = l; continue; } } } const df = (x + camX + .5) / 16; let L = L0, X, Y, foam = 0, sg = 0;
      if (multi) { let u = (sy + L0) / 8; X = (u + df) / 2; Y = (u - df) / 2; let c = R.ci(X, Y); let b = c < 0 ? 0 : R.B[c]; L = R.lev[b] * VZ; if (b) { u = (sy + L) / 8; X = (u + df) / 2; Y = (u - df) / 2; c = R.ci(X, Y); b = c < 0 ? 0 : R.B[c]; L = R.lev[b] * VZ; }
        if (surge) { const q = surge.f(X, Y); if (q > 0) { sg = 1; L += q * VZ; foam = q > surge.h * .6 ? 1 : 0; } } if (zp >= L) continue; }
      else if (zp >= L) continue;
      const u = (sy + L) / 8; X = (u + df) / 2; Y = (u - df) / 2; if (!sg && R.dryF && R.dryF(X, Y)) continue; const dm = (L - zp) / VZ;
      const n1 = WN[((Y * 9 + b1) & 127) << 7 | (X * 9 + a1) & 127], n2 = WN[((Y * 7 + b2 + 40) & 127) << 7 | (X * 7 + a2) & 127], w = n1 - n2;
      const xs = x + camX, ys = y + camY; const jt = BAY[(ys & 3) << 2 | xs & 3] * 1.3; let c, big = WN[((Y * 2 + t + jt) & 127) << 7 | (X * 2 + t - jt) & 127] / 255;
      if (dm < .5) c = mixc(FC[i], 0x22706e, min(.7, .34 + dm * .8)); else { const v = clamp(.13 + big * .40 - min(dm, 3) * .035 + (w > 46 ? .07 : 0), 0, .5); c = pick(C.water, v, BAY[(ys & 3) << 2 | xs & 3] * .55); if (dm < 1.3) c = mixc(FC[i], c, .5 + dm * .35); }
      if (dm >= .3) { const st = WN[((ys * 5.3) & 127) << 7 | (xs * .42 + ys * 3 + t * 2.4) & 127]; if (st > 196 - top * 190) c = mixc(c, st > 214 - top * 120 ? 0xd89a90 : 0x7a68a0, .34 + top * .4); }
      // reflections
      const o = w >> 5, rx = x + o; let r = -1; if (rx >= 0 && rx < W && RS[y * W + rx] === rsId) r = RB[y * W + rx]; else if (ty >= 0 && ty < T.h) { const qx = rx + camX - T.ox; if (qx >= 0 && qx < T.w) r = R.R[ty * T.w + qx]; }
      if (r >= 0) c = mixc(c, mulc(r, .72), .46);
      if (w > -4 && w < 4 && n1 > 128) c = mixc(c, dm < .5 ? 0xb8e0d0 : 0x6fc0b0, .42);
      const gl = hash((xs >> 2) + (ys & 1) * 7, ys * 3 + (tq >> 1)); if (n1 > 172 && gl > .94) c = big > .5 ? 0xffd9a0 : 0xf0a878;
      if (y > 0 && y < H - 1) { const ua = FZ[i - W] - L, da = FZ[i + W] - L, uu = ua > .4 && ua < 4, dd = da > .4 && da < 11 && dm < 3; if (uu || dd) c = mixc(c, 0xfbeed8, n2 > 90 ? .85 : .5); else if (y > 1 && abs(FZ[i - 2 * W] - L - 2.2) < 1.8 && n1 > 120) c = mixc(c, 0xfbeed8, .55); else if (y > 7 && abs(FZ[i - (4 + (n2 >> 6)) * W] - L - 3) < 2.4 && w > 10 && w < 30) c = mixc(c, 0xd8e8d8, .4); }
      if (foam) c = mixc(c, 0xffffff, hash(x, y + tq) > .3 ? .85 : .4);
      if (DMU && DM[i]) c = mixc(c, FC[i], .45 + DM[i] / 255 * .45); FC[i] = c; FZ[i] = L; NW[i] = c; NL_[i] = L; } if (0) break; } if (DMU) { DM.fill(0); DMU = 0; }
}
function lightPass(ls) { for (const l of ls) { if (l.k !== undefined && l.k < .015) continue; const r = l.r * (l.f ? 1 + Math.sin(TIME * 11 + l.x) * .02 + Math.sin(TIME * 23) * .015 : 1), R = r * PX, cx = (l.x - l.y) * 16 - camX, cy = (l.x + l.y) * 8 - l.z * VZ - camY, k0 = l.k || 1;
  for (let y = max(0, floor(cy - R)); y < min(H, cy + R); y++) for (let x = max(0, floor(cx - R)); x < min(W, cx + R); x++) { const i = y * W + x, zp = FZ[i], u = (y + camY + .5 + zp) / 8, d = (x + camX + .5) / 16, dx = (u + d) / 2 - l.x, dy = (u - d) / 2 - l.y, dz = zp / VZ - l.z, q = Math.sqrt(dx * dx + dy * dy + dz * dz) / r; if (q >= 1) continue; const e = floor((1 - q) * 5 + BAY[(y & 3) << 2 | x & 3] * .9 + .5) / 5; if (e <= 0) continue; const c = FC[i], lc = l.c, m = e * k0; if (WARM && m > LM[i]) LM[i] = m; FC[i] = min(255, (c >> 16) * (1 + (lc >> 16) / 255 * m) + (lc >> 16) * m * .10) << 16 | min(255, (c >> 8 & 255) * (1 + (lc >> 8 & 255) / 255 * m) + (lc >> 8 & 255) * m * .10) << 8 | min(255, (c & 255) * (1 + (lc & 255) / 255 * m) + (lc & 255) * m * .08); } } }
// paint a pattern on the ground: fn(dx,dy) -> [colour, strength] or null
function decal(cx, cy, z, rad, fn, tol = 13) { const X = (cx - cy) * 16 - camX, Y = (cx + cy) * 8 - z * VZ - camY, R = rad * PX; for (let y = max(0, floor(Y - R / 2 - 8)); y < min(H, Y + R / 2 + 8); y++) for (let x = max(0, floor(X - R)); x < min(W, X + R); x++) { const i = y * W + x, zp = FZ[i]; if (abs(zp - z * VZ) > tol) continue; const u = (y + camY + .5 + zp) / 8, d = (x + camX + .5) / 16, r = fn((u + d) / 2 - cx, (u - d) / 2 - cy, x, y); if (r) { FC[i] = mixc(FC[i], r[0], r[1]); if (WARM) LM[i] = 1; if (TELLON) { DM[i] = r[1] * 255; DMU = 1; } } } }
function plot(x, y, z, c, s = 1, a = 1, bias = 2) { const X = Math.round((x - y) * 16 - camX), Y = Math.round((x + y) * 8 - z * VZ - camY), zp = z * VZ + bias, v = (lut(c) & 0xffffff | min(255, a * 255) << 24) >>> 0; xUsed = true; for (let j = 0; j < s; j++) for (let i = 0; i < s; i++) { const u = X + i, w = Y + j; if (u < 0 || w < 0 || u >= W || w >= H) continue; const k = w * W + u; if (zp >= EZ[k] && zp >= FZ[k]) XB[k] = v; } }
const xput = (X, Y, c, a = 1) => { if (X >= 0 && Y >= 0 && X < W && Y < H) { XB[Y * W + X] = (lut(c) & 0xffffff | min(255, a * 255) << 24) >>> 0; xUsed = true; } };
const toS = (x, y, z) => [Math.round((x - y) * 16 - camX), Math.round((x + y) * 8 - z * VZ - camY)];
let TIME = 0;
