// ===== Regions 2 and 3: ground plans from the design book =====
const thin = (R, x0, y0, x1, y1, z, m) => { R.thin = R.thin || new Uint8Array(R.nx * R.ny); R.each((x, y, k) => { if (x > x0 && x < x1 && y > y0 && y < y1) { R.H[k] = z; R.M[k] = matId(m); R.thin[k] = 1; } }); };
const cov = (R, x, y, r) => { const c = R.col(x, y, r); c.cov = 1; return c; };
const blockP = (R, x, y, z, w, l, h, ramp, mat, r) => { R.prop(() => box(x, y, z, w, l, h, 0, ramp, mat)); return cov(R, x, y, r || max(w, l) * .56); };
const archP = (R, x, y, z, w, h, ax, ramp, mat, th = .5) => R.prop(() => { const P = (t, u) => ax ? [x + t, y, u] : [x, y + t, u], bx = ax ? [.42, th] : [th, .42]; for (const s of [-1, 1]) { const p = P(s * (w / 2 + .15), z); box(p[0], p[1], z, bx[0], bx[1], h - w / 2, 0, ramp, mat); } for (let k = 0; k <= 9; k++) { const a = k / 9 * Math.PI, p = P(Math.cos(a) * (w / 2 + .15), 0); box(p[0], p[1], z + h - w / 2 + Math.sin(a) * (w / 2) - .12, bx[0], bx[1], .34, 0, ramp, mat); } });
const ropeP = (a, b, sag, r = .04, ramp = C.coir) => { let p = a; for (let k = 1; k <= 8; k++) { const t = k / 8, q = V3.lerp(a, b, t); q[2] -= Math.sin(t * Math.PI) * sag; cap(p, q, r, r, ramp); p = q; } };
const pawP = (R, x, y, z, s, len) => R.prop(() => { const mf = (X, Y, Z, v, d) => MAT.rock.s(X, Y + X * .3, Z, v + .06, d); ell([x - len * .35, y, z + 1.1 * s], AX, AY, AZ, len * .62, 1.55 * s, 1.35 * s, C.rock, mf); for (const k of [-1.05, -.35, .35, 1.05]) { ell([x + len * .22, y + k * s, z + .62 * s], AX, AY, AZ, 1.1 * s, .42 * s, .72 * s, C.rock, mf); let p = [x + len * .22 + 1.0 * s, y + k * s, z + .75 * s]; for (let i = 1; i <= 4; i++) { const q = [p[0] + .26 * s, y + k * s, z + (.75 - i * i * .045) * s]; cap(p, q, (.25 - i * .045) * s, (.21 - i * .045) * s, C.sand); p = q; } } });
const boatMarks = (x, y, z, s, ax) => { for (const [d, w, h] of [[-.9, .5, 0], [0, .95, .12], [.95, .5, 0]]) { let p = null; for (let k = 0; k <= 6; k++) { const t = k / 6 * 2 - 1, q = ax ? [x + (d + t * w * .5) * s, y, z + (h + t * t * .22) * s] : [x, y + (d + t * w * .5) * s, z + (h + t * t * .22) * s]; if (p) cap(p, q, .045 * s, .045 * s, C.rock); p = q; } } };
Object.assign(GEO, {
  B1(F) { // The measured gardens, 36 x 18 m
    const big = !F.stage, R = new Room(18, 38, 7, big ? BIG.B1.ext : undefined); R.id = 'B1'; R.ztop = 10; R.sky = 'haze'; R.lev = big ? [-5, .28, .06] : [-5, .28]; R.lg = .28; R.flow = [0, -.5]; if (big) land(R, BIG.B1); const core = (x, y) => x > -1.3 && x < 21 && y > -9 && y < 38;
    R.each((x, y, k) => { if (big && (!core(x, y) || R.onLand(x, y))) return; let z = .3, m = fbm(x * .3 + 4, y * .3) > .47 ? 'grass' : 'sand'; if (y < -2.6 + nz(x, y) * 1.6) { z = 6.5 + nz(x * 1.7, y * 1.7) * 3 + min(3, -y * .3); m = 'rock'; R.S[k] = 1; } if (!big && (x < -2 + nz(x, y) || x > 21)) { z = .55; m = 'grass'; } R.set(k, z, m); });
    R.rect(7.4, -1.5, 10.6, 38, .3, 'brick'); R.rect(-.6, 31.5, 19.6, 32.7, .3, 'pave'); R.rect(-.6, 3, 19.6, 4.4, .3, 'pave'); R.rect(17.6, 3, 19.6, 32.7, .3, 'pave'); R.rect(-.6, 3, .4, 32.7, .3, 'pave');
    R.pools = [[1, 20, 6.8, 31], [11.2, 20, 17, 31], [1, 5, 6.8, 16.5], [11.2, 5, 17, 16.5]]; for (const [a, b, c, d] of R.pools) { R.rect(a, b, c, d, .55, 'pave'); R.rect(a + .6, b + .6, c - .6, d - .6, -.45, 'tile', { body: 1 }); }
    R.jets = []; for (const [a, b, c, d] of R.pools) for (const t of [.2, .5, .8]) R.jets.push([(a + c) / 2, lerp(b, d, t)]); R.wrong = [3.9, 10.75];
    for (const [a, b] of R.jets) R.prop(() => { cyl(a, b, -.45, .34, .30, .24, C.sand, MAT.pave.s, 12); cyl(a, b, .34, .48, .16, .10, C.verd, null, 10); });
    for (const b of [34, 30, 26, 22, 18, 14, 10, 6]) for (const a of [6.95, 11.05]) { blockP(R, a, b, .3, .74, .74, 1.0, C.sand, MAT.pave.s, .46); R.prop(() => box(a, b, 1.3, .86, .86, .12, 0, C.sand, MAT.pave.s)); }
    // the relief, with the way on behind it
    R.prop(() => { box(3.4, .9, .3, 3.8, .42, 2.5, 0, C.rock, MAT.rock.s); box(3.4, .9, 2.8, 4.2, .6, .22, 0, C.sand, MAT.pave.s); }); R.seg(1.6, .9, 5.2, .9, .3).cov = 0;
    R.prop(() => { for (const y of [10.6, 13.4]) for (const x of [18, 19.2]) cap([x, y, .3], [x, y, 3.2], .09, .08, C.wood, plankMf(0)); cap([18, 10.4, 3.2], [18, 13.6, 3.2], .08, .08, C.wood); cap([19.2, 10.4, 3.2], [19.2, 13.6, 3.2], .08, .08, C.wood); box(18.6, 12, 3.1, 1.5, .3, .25, 0, C.wood, plankMf(0)); });
    for (const [a, b] of [[18, 10.6], [18, 13.4], [19.2, 10.6], [19.2, 13.4]]) R.col(a, b, .12);
    if (!big) { pTree(R, 15.6, 36.2, .3, 1.1, { seed: 51, n: 30, h: 4.8, sp: 3 }); pTree(R, 1.6, 36.6, .3, .8, { seed: 52, n: 18 }); } if (!big) { pTree(R, 21.6, 27, .5, .85, { seed: 53, n: 18 }); pTree(R, 21.8, 8.5, .5, .8, { seed: 54, n: 18 }); pTree(R, -3, 19, .5, .9, { seed: 55, n: 20 }); pTree(R, -3.4, 33, .5, .8, { seed: 56, n: 16 }); }
    for (const [a, b] of [[4, 34], [13, 32.9], [12.6, 1.6], [18.8, 2], [0, 34], [16.4, 33]]) pBush(R, a, b, .3, 1, a + b); for (let k = 0; k < 20; k++) pTuft(R, hash(k, 2) * 19, k & 1 ? 33 + hash(k, 5) * 4 : -.5 + hash(k, 5) * 3, .3, 5);
    if (big) { BIG.B1.dress(R, F); rim(R, BIG.B1); } return R; },
  B2(F) { // The split mountain, 26 x 28 m
    const big = !F.stage, R = new Room(26, 28, 6, big ? BIG.B2.ext : undefined); R.id = 'B2'; R.ztop = 9; R.sky = 'haze'; R.nowater = true; const r = 'rock'; if (big) land(R, BIG.B2);
    R.rect(18.5, 21, 23.5, 28.5, .3, r); R.rect(14.5, 15.5, 23.5, 21.5, .3, r); R.rect(20.5, 9.5, 26.5, 15.6, .3, r); R.rect(23.4, 9.5, 26.5, 25, .3, r);
    R.rect(8.5, 15.5, 14.5, 19, (x, y) => .3 + (floor((14.5 - x) / .5) + 1) * .2, r); R.rect(3.5, 11.5, 8.5, 19.5, 2.7, r); R.rect(2.5, -2.4, 9.5, 3, 2.7, r); R.rect(-3, 20.6, 6.6, 28.4, .9, 'pave');
    R.rect(16.4, 9.5, 20.4, 14.4, -2.95, r); if (!big) cliffs(R, { hi: 3.3, lo: .45, dh: 7, dl: 4 }); else BIG.B2.dress(R, F);
    // keep the drop under the bridge open
    R.each((x, y, k) => { if (x > 1.5 && x < 11.5 && y > 3 && y < 11.5) { R.H[k] = -3; R.S[k] = 0; } }); thin(R, 5, 3, 7.6, 11.5, 2.7, 'plankx');
    R.prop(() => { for (const x of [5.05, 7.55]) { for (let y = 3; y <= 11.6; y += 1.7) cap([x, y, 2.6], [x, y, 3.65], .06, .05, C.wood); ropeP([x, 2.6, 3.6], [x, 11.8, 3.6], .16); ropeP([x, 2.6, 3.15], [x, 11.8, 3.15], .16, .03); }
      // the leaning stone and the marked rope
      ell([11.6, 14.6, 2.6], V3.nrm([.2, .75, .62]), [1, 0, 0], V3.nrm([-.1, -.62, .75]), 2.3, 1.25, .8, C.rock, (X, Y, Z, v, d) => MAT.rock.s(X, Y, Z, v, d)); for (const [x, z] of [[14.2, .5], [11.4, 1.7], [8.8, 2.8]]) cap([x, 15.8, z - .2], [x, 15.8, z + 1.0], .07, .06, C.wood); ropeP([14.2, 15.8, 1.4], [11.4, 15.8, 2.6], .12); ropeP([11.4, 15.8, 2.6], [8.8, 15.8, 3.7], .12); for (const [x, z] of [[13.3, 1.7], [12.2, 2.15], [10.2, 3.0]]) for (const k of [-1, 1]) cap([x + k * .07, 15.8, z], [x + k * .05, 15.86, z - .22], .055, .045, C.white);
      const kn = [5.05, 7.4, 3.9]; for (let k = 0; k < 6; k++) ell([kn[0] - .1, kn[1], 2.9 + k * .30], ...rotA(k), .34, .30, .20, C.coir); cap([kn[0] - .1, kn[1], 4.4], [kn[0] - .4, kn[1], 6.4], .07, .06, C.coir); });
    cov(R, 5.15, 7.4, .42); R.seg(4.9, 3, 4.9, 11.5, .1); R.seg(7.7, 3, 7.7, 11.5, .1);
    pTuft(R, 17, 17.2, .3); pTuft(R, 22.6, 18.4, .3); pTuft(R, 25.8, 12, .3); pTuft(R, 7.6, 13, 2.7); pTuft(R, 3.6, 1.6, 2.7); pTuft(R, -2, 27.4, .9); pRock(R, 22.6, 11.2, .3, 1.1, 4, C.rock); R.col(22.6, 11.2, .55); pRock(R, 15.4, 20.6, .3, .9, 6, C.rock); R.col(15.4, 20.6, .45);
    return R; },
  B3(F) { // The wall that listens, 30 x 5 m
    const big = !F.stage, R = new Room(10, 32, 5, big ? BIG.B3.ext : undefined); R.id = 'B3'; R.ztop = 8; R.sky = 'haze'; R.nowater = true; if (big) land(R, BIG.B3); const xo = y => 6.4 + Math.sin(y * .21 + .4) * .8;
    R.each((x, y, k) => { if (y < 0 || y > 32 || (x > 1.5 && big && R.onLand(x, y))) return; const e = xo(y); if (x < 1.5) { if (x > -1.5) { R.set(k, x > .4 ? 4.3 : 5 + nz(x, y) * 2, x > .4 ? 'plaster' : 'rock'); R.S[k] = 1; } else { R.set(k, 6.4 + nz(x, y) * 3, 'rock'); R.S[k] = 1; } } else if (x < e) R.set(k, .5, 'pave'); else if (x < e + .6) { R.set(k, 1.15, 'pave'); R.S[k] = 1; } });
    R.mirror = { x: 1.5, y0: 2.6, y1: 31.5, top: 4.3 }; R.stripes = [26, 20.5, 15];
    R.prop(() => { for (const y of R.stripes) quad([1.55, y - .22, .51], [xo(y) - .05, y - .22, .51], [xo(y) - .05, y + .22, .51], [1.55, y + .22, .51], C.rock, (X, Y, Z, v, d) => pick(C.rock, v - .1 + (hash(floor(X * 9), floor(Y * 9)) - .5) * .3, d), [0, 0, 1]);
      // replica panel in a free-standing brass frame, and the bench under it
      const fx0 = 3.6, a = 7.6, b = 10.6; for (const y of [a, b]) { cap([fx0, y, .5], [fx0, y, 2.9], .08, .08, C.brass); ball(fx0, y, 2.95, .13, C.gold); } cap([fx0, a, 1.3], [fx0, b, 1.3], .06, .06, C.brass); cap([fx0, a, 2.8], [fx0, b, 2.8], .07, .07, C.brass); quad([fx0, a, 1.35], [fx0, b, 1.35], [fx0, b, 2.75], [fx0, a, 2.75], C.honey, (X, Y, Z, v, d) => MAT.plaster.s(X, Y, Z, v, d), [1, 0, 0]);
      box(4.35, 9.1, .5, .9, 2.8, .52, 0, C.rock, MAT.rock.s); boatMarks(4.82, 9.1, .62, .55, 0); });
    R.seg(3.6, 7.6, 3.6, 10.6, .12); R.seg(4.35, 8, 4.35, 10.2, .5); R.gate = R.seg(1.5, 2.4, 6.6, 2.4, .25); if (F.wall) R.gate.off = true;
    R.prop(() => { for (const x of [1.7, 6.3]) box(x, 2.4, .5, .5, .6, 3.1, 0, C.rock, MAT.rock.s); box(4, 2.4, 3.6, 5.2, .7, .5, 0, C.sand, MAT.pave.s); });
    pTuft(R, 5.9, 29, .5); pTuft(R, 2, 22.6, .5); pTuft(R, 6.4, 12, .5);
    if (big) BIG.B3.dress(R, F); return R; },
  B4(F) { // Between the paws, 20 x 22 m
    const big = !F.stage, R = new Room(22, 24, 6, big ? BIG.B4.ext : undefined); R.id = 'B4'; R.ztop = 12; R.sky = 'haze'; R.nowater = true; if (big) land(R, BIG.B4);
    R.rect(15, 1, big ? 21.4 : 21.5, 23, .3, 'pave'); R.rect(5, 10, 15, 14, (x, y) => .3 + (floor((15 - x) / .5) + 1) * .15, 'brick'); R.rect(.8, 7.5, 5, 16.5, 3.3, 'pave'); R.rect(12.4, 15.6, 15, 18.6, .3, 'pave'); R.rect(12.4, 4.4, 15, 7.4, .3, 'pave');
    R.each((x, y, k) => { if (R.H[k] > -2.9 || (big && (y > 25 || y < -3.6))) return; if (x < 15 && x > -6 && y > -5 && y < 29) { const e = (y > 14 && y < 20) || (y > 4 && y < 10); let z = -3; if (x > 5 && e) z = 1.7 + (15 - x) * .16 + nz(x, y); else if (x <= 5 && x > .8) z = 4.2 + nz(x, y) * 2 + (y < 7.5 || y > 16.5 ? 1.2 : 0); else if (x <= .8) z = 5.4 + nz(x, y) * 3 + min(3, (.8 - x) * .8); else if (y > 1 && y < 23) z = 1.4 + nz(x, y) * 1.5 + (15 - x) * .12; if (z > -2.9) { R.set(k, z, 'rock'); R.S[k] = 1; } } else if (x < 22.1 && x > 15 && (y < 1 && y > .4 || y > 23 && y < 23.6)) { R.set(k, .95, 'pave'); R.S[k] = 1; } else if (x >= 21.5 && x < 22.1 && y > .4 && y < 23.6) { R.set(k, .95, 'pave'); R.S[k] = 1; } });
    pawP(R, 15.4, 17.9, .3, .98, 5.4); pawP(R, 15.4, 6.1, .3, .98, 5.4); R.rect(12.4, 15.6, 15, 18.6, .3, 'pave');
    for (const y of [16.8, 17.55, 18.25, 18.9]) R.col(16.9, y, .5); for (const y of [5.1, 5.75, 6.45, 7.1]) R.col(16.9, y, .5); R.col(15.6, 19.2, .9); R.col(15.6, 4.8, .9);
    R.prop(() => { for (const y of [9.8, 14.2]) { for (let k = 0; k < 11; k++) { const x = 15 - k, z = .3 + k * .3; box(x, y, z, 1.05, .34, .95, 0, C.sand, MAT.pave.s); } } // three scratches on the rail, pointing at the shade
      for (let k = 0; k < 3; k++) cap([13.2 - k * 1.7, 14.38, 1.25 + k * .51], [12.5 - k * 1.7, 14.38, 1.75 + k * .51], .05, .035, C.dark);
      cap([16.4, 14.8, .32], [16.4, 9, .32], .035, .035, C.dark); cap([16.4, 9, .32], [17.6, 3.0, .32], .035, .035, C.dark); // cable groove
      quad([1.2, 8, 3.34], [2.2, 8, 3.34], [2.2, 16, 3.34], [1.2, 16, 3.34], C.foam, (X, Y, Z, v, d) => pick(C.foam, v + Math.sin(Y * 5) * .2, d), [0, 0, 1]);
      for (const [x, y] of [[17, 21.9], [18.6, 21.9]]) cap([x, y, .3], [x, y, 2.7], .09, .08, C.wood, plankMf(0)); cap([16.8, 21.9, 2.6], [18.8, 21.9, 2.6], .08, .08, C.wood); });
    for (let k = 0; k < 11; k++) for (const y of [9.8, 14.2]) R.col(15 - k, y, .3); pTuft(R, 20.6, 8, .3); pTuft(R, 18, 1.8, .3); if (!big) pBush(R, 20.8, 2.2, .3, .9, 5);
    if (big) BIG.B4.dress(R, F); return R; },
  B5(F) { // The Gilt Kite: 22 x 16 m roof with an ankle-deep pool
    const R = new Room(20, 24, 6); R.ztop = 8; R.sky = 'haze'; R.lev = [-5, .46]; R.lg = .46; R.flow = [.1, .3]; R.pool = 1;
    R.rect(1.5, 1, 18.5, 23, .5, 'pave'); R.rect(4, 4, 16, 20, .3, 'tile', { body: 1 });
    R.each((x, y, k) => { if (R.H[k] > -2.9) return; const g = (y > 10.6 && y < 13.4 && x > 18) || (F.kite && x > 8.4 && x < 11.6 && y < 1 && y > -1.6); if (g && x < 20) { R.set(k, .5, 'pave'); return; } if (x > .9 && x < 19.1 && y > .4 && y < 23.6) { R.set(k, x < 1.5 || y < 1 ? 1.7 : .95, x < 1.5 || y < 1 ? 'rock' : 'pave'); R.S[k] = 1; } });
    R.shade_ = [[6, 7.4], [12.6, 12.4], [6.4, 17]]; for (const [a, b] of R.shade_) { blockP(R, a, b, .3, 1.7, 1.7, 2.1, C.brick, MAT.brick.s, .98); R.prop(() => { box(a, b, 2.4, 2.1, 2.1, .22, 0, C.sand, MAT.pave.s); }); R.rect(a - .5, b - .5, a + .5, b + .5, 1.6, 'brick', { solid: 1 }); }
    R.prop(() => { for (const [x, y] of [[1.9, 1.4], [1.9, 12], [1.9, 22.6], [18.1, 1.4], [18.1, 22.6]]) { box(x, y, .5, .8, .8, 1.5, 0, C.sand, MAT.pave.s); ball(x, y, 2.2, .3, C.gold); } });
    for (const [x, y] of [[1.9, 1.4], [1.9, 12], [1.9, 22.6], [18.1, 1.4], [18.1, 22.6]]) R.col(x, y, .5);
    return R; },
  C1(F) { // The hanging road, 32 x 10 m
    const big = !F.stage, R = new Room(12, 36, 6, big ? BIG.C1.ext : undefined); R.id = 'C1'; R.ztop = 9; R.sky = F.dawn ? 'dawn' : 'stars'; R.nowater = true; R.falls = { x: -1.2, y0: 7, y1: 30, z0: -7, z1: 9 }; if (big) land(R, BIG.C1);
    if (!big) R.each((x, y, k) => { const n = nz(x, y) * 1.6; if (x > 1.4 + n * .3 && x < 11 + n && y > 27 && y < 36 + n) R.set(k, .9, 'slate'); if (x > 1.2 + n * .3 && x < 11 + n && y > -1 && y < 9) R.set(k, .9, 'slate'); if (x <= 1.4 + n * .3 && x > -2.5 && y > 28.5 && y < 38) { R.set(k, 4.2 + n * 2, 'slate'); R.S[k] = 1; } if ((x <= 1.2 + n * .3 && x > -3 && y > -4 && y < 7.6) || (y <= -1 && y > -5 && x > -3 && x < 12 + n)) { R.set(k, 4 + n * 2 + (y < -2 ? 1 : 0), 'slate'); R.S[k] = 1; } });
    if (!big || F.c1br) thin(R, 4.6, 8.8, 7.6, 27.2, .9, 'plankx'); else { thin(R, 4.6, 8.8, 7.6, 14, .9, 'plankx'); thin(R, 4.6, 21.4, 7.6, 27.2, .9, 'plankx'); }
    R.prop(() => { for (const x of [4.65, 7.55]) { for (let y = 9; y <= 27.2; y += 2.0) if (!big || F.c1br || y < 14 || y > 21.4) cap([x, y, .8], [x, y, 1.85], .06, .05, C.wood); for (const h of [1.8, 1.35]) ropeP([x, 8.6, h + .05], [x, 27.4, h + .05], big && !F.c1br ? 1.3 : .10, h > 1.5 ? .045 : .03, C.coir); if (!big) for (let k = 0; k < 9; k++) ball(x, 10 + k * 1.9, 1.8, .06, C.grass); } for (const y of [8.6, 27.4]) for (const x of [4.65, 7.55]) { cap([x, y, .7], [x, y, 2.7], .14, .11, C.wood, plankMf(0)); ball(x, y, 2.75, .14, C.brass); }
      // overhang above the lamp
      if (!big) ell([2.4, 31.6, 4.4], AX, AY, AZ, 2.6, 3.2, .8, C.slate, (X, Y, Z, v, d) => MAT.slate.s(X, Y, Z, v, d)); });
    archP(R, 2.6, -.6, .9, 2.0, 2.8, 1, C.slate, MAT.slate.s, .9); R.prop(() => quad([1.6, -.7, .9], [3.6, -.7, .9], [3.6, -.7, 3.4], [1.6, -.7, 3.4], C.dark, (X, Y, Z, v, d) => pick(C.dark, .1, d), [0, 1, 0]));
    R.seg(4.5, 8.8, 4.5, 27.2, .1); R.seg(7.7, 8.8, 7.7, 27.2, .1); if (big) BIG.C1.dress(R, F); else pRock(R, 9.6, 28.6, .9, 1, 3, C.slate); if (!big) R.col(9.6, 28.6, .5); if (!big) pRock(R, 9.8, 5.6, .9, 1.2, 7, C.slate); if (!big) R.col(9.8, 5.6, .6); if (!big) pBush(R, 10.4, 2.4, .9, .9, 4);
    if (big && F.loom) { R.each((x, y, k) => { if (x > 2.3 && x < 4.3 && y > 27 && y < 29.5) { R.set(k, y > 29 ? 1.12 : y > 28.5 ? 1.34 : y > 28 ? 1.56 : y > 27.5 ? 1.78 : 2.0, 'slate'); R.S[k] = 0; } }); }
    return R; },
  C2(F) { // The late echo, 28 x 24 m
    const big = !F.stage, R = new Room(28, 26, 5, big ? BIG.C2.ext : undefined); R.id = 'C2'; if (big) land(R, BIG.C2); R.ztop = 6; R.nowater = true; R.bg = 0x0b0a12; R.sky = 'stars'; const m = 'slate', z = .3;
    R.ch = [{ c: [20, 19], r: 3.7, ok: 2, d: [[20, 22.5], [16.5, 19], [20, 15.5]] }, { c: [12, 8], r: 3.7, ok: 0, d: [[12, 11.5], [8.5, 8], [12, 4.5]] }, { c: [4.6, 17], r: 3.5, ok: 1, d: [[4.6, 20.3], [1.3, 17], [4.6, 13.7]] }];
    R.each((x, y, k) => { for (const q of R.ch) { const a = abs(x - q.c[0]), b = abs(y - q.c[1]); if (big ? max(a, b) < q.r - .2 && a + b < q.r * 1.66 : hyp(a, b) < q.r) { R.set(k, z, m); } } });
    R.rect(23.2, 18, 28, 20, z, m); R.rect(18.6, 22.2, 21.6, 26, z, m); R.rect(14.6, 18, 16.8, 20, z, m); R.rect(19, 7, 21, 15.8, z, m); R.rect(15.2, 7, 21, 9, z, m);
    R.rect(11, 11.2, 13, 18, z, m); R.rect(7.6, 16, 13, 18, z, m); R.rect(10.4, .8, 13.6, 4.8, z, m); R.rect(6.2, 7, 8.8, 9, z, m); R.rect(-1.6, 16, 1.6, 18, z, m); R.rect(3.6, 20, 5.6, 22.8, z, m); R.rect(3.6, 11.4, 5.6, 14, z, m);
    if (!big) cliffs(R, { hi: 2.5, lo: .3, dh: 5, dl: 4, m: 'slate' }); else BIG.C2.dress(R, F); R.dry = [14.2, 6.0, 1.15];
    for (const q of R.ch) q.d.forEach(([a, b], i) => archP(R, a, b, z, 1.9, 2.5, i === 1 ? 0 : 1, C.stone, MAT.slate.s, .42)); R.prop(() => { for (const q of R.ch) { const [a, b] = [q.c[0] + 1.3, q.c[1] + 1.3]; cap([a, b, z], [a, b, z + 1.9], .06, .05, C.wood); cap([a, b, z + 1.85], [a - .5, b, z + 1.9], .045, .04, C.wood); } for (let k = 0; k < 9; k++) { const q = R.ch[k % 3], a = k * 2.3; cap([q.c[0] - 2.7 + (k % 3) * .3, q.c[1] - 1.6 + k * .2, z + 4.2], [q.c[0] - 2.7 + (k % 3) * .3, q.c[1] - 1.6 + k * .2, z + 3.4], .14, .02, C.slate); } });
    for (const q of R.ch) R.col(q.c[0] + 1.3, q.c[1] + 1.3, .12);
    R.prop(() => { const [a, b, r] = R.dry; for (let k = 0; k < 20; k++) { const u = k / 20 * TAU; ell([a + Math.cos(u) * r, b + Math.sin(u) * r, z + .02], AX, AY, AZ, .16, .16, .03, C.sand); } });
    return R; },
  C3(F) { // The loom in the gale, 18 x 20 m
    const big = !F.stage, R = new Room(20, 20, 6, big ? BIG.C3.ext : undefined); R.id = 'C3'; R.ztop = 8; R.sky = F.dawn ? 'dawn' : 'stars'; R.nowater = true; const f = .9; if (big) land(R, BIG.C3);
    thin(R, 1, 1, 19, 19, f, 'plank'); R.rect(.4, .4, 1, 19, f + 3, 'weave', { solid: 1 }); R.rect(.4, .4, 19, 1, f + 3, 'weave', { solid: 1 }); R.rect(1, .4, 1, .4, f, 'plank'); R.rect(19, .4, 19.5, 19.5, f + .45, 'plank', { solid: 1 }); R.rect(.4, 19, 19.5, 19.5, f + .45, 'plank', { solid: 1 });
    R.rect(3.4, .4, 6.2, 1, f, 'plank', { solid: 0 }); R.rect(3.4, -3, 6.2, .6, f, 'slate'); for (const [a, b, h] of [[6.2, 8.8, .55], [8.8, 9.4, .95], [9.4, 9.9, 1.5], [9.9, 10.3, 2.2], [10.3, 10.6, 2.6]]) R.rect(a, .4, b, 1, f + h, 'weave', { solid: 1 }); // the wall is torn down here, so the ring on the balcony behind it can be seen if (F.loom) { R.rect(19, 3.6, 19.5, 6.4, f, 'plank', { solid: 0 }); R.rect(19.4, 3.6, 20.5, 6.4, f, 'slate'); for (let k = 0; k < 5; k++) R.rect(20.5 + k * .5, 4, 21 + k * .5, 6, f - .26 * (k + 1), 'slate'); R.rect(23, 4, 24.4, 6, f - 1.56, 'slate'); }
    // the loom: a low heavy frame that stops threads
    R.rect(8, 6.4, 10, 13.6, f + 1.0, 'plankx', { solid: 1 }); R.prop(() => { for (const y of [6.6, 13.4]) for (const x of [8.2, 9.8]) cap([x, y, f], [x, y, f + 3.3], .10, .09, C.wood, plankMf(0)); for (const x of [8.2, 9.8]) cap([x, 6.4, f + 3.2], [x, 13.6, f + 3.2], .10, .10, C.wood, plankMf(1.57)); for (let k = 0; k < 26; k++) { const y = 6.9 + k * .25; cap([8.2, y, f + 3.1], [9.6, y, f + 1.1], .014, .014, C.white); } cap([9.0, 3.2, f + 3.5], [9.0, 16.8, f + 3.5], .09, .09, C.wood); for (const y of [3.2, 16.8]) cap([9, y, f], [9, y, f + 3.6], .11, .09, C.wood, plankMf(0)); });
    R.col(9, 3.2, .14); R.col(9, 16.8, .14); R.hatch = [15.6, 15.4]; R.prop(() => { const [a, b] = R.hatch; for (const [x, y, w, l] of [[a - 1.25, b, .2, 2.7], [a + 1.25, b, .2, 2.7], [a, b - 1.25, 2.7, .2], [a, b + 1.25, 2.7, .2]]) box(x, y, f, w, l, .10, 0, C.wood, plankMf(0)); quad([a - 1.15, b - 1.15, f + .01], [a + 1.15, b - 1.15, f + .01], [a + 1.15, b + 1.15, f + .01], [a - 1.15, b + 1.15, f + .01], C.dark, (X, Y, Z, v, d) => pick(C.dark, .12, d), [0, 0, 1]); });
    if (big) BIG.C3.dress(R, F); R.scraps = [[5, 12.4], [12.6, 8.4], [13.4, 12.2], [5.4, 5.6], [14.6, 5.2]].map(([x, y]) => ({ x, y, cut: 0 }));
    return R; },
  C4(F) { // The last casting, 24 x 18 m
    const R = new Room(24, 20, 6, F.stage ? undefined : BIG.C4.ext); R.id = 'C4'; R.ztop = 8; R.sky = F.dawn ? 'dawn' : 'stars'; R.lev = [-5, .16]; R.lg = .16; R.flow = [-.7, 0]; if (!F.stage) land(R, BIG.C4);
    R.rect(1, 1, 23, 19, .3, 'ash'); R.rect(1, 8.4, 23, 11.6, .3, 'slate'); R.rect(18.6, 11.6, 23, 15.2, .3, 'slate'); R.rect(1, 15.2, 23, 18.2, -.12, 'slate', { body: 1 }); R.rect(1, 18.2, 23, 19, .55, 'slate');
    R.rect(.2, .2, 1, 19.6, 3.6, 'slate', { solid: 1 }); R.rect(.2, .2, 23, 1, 3.6, 'slate', { solid: 1 }); R.rect(.2, 8.6, 1, 11.4, .3, 'slate', { solid: 0 }); R.rect(-2, 8.6, .4, 11.4, .3, 'slate'); R.rect(23, .2, 23.6, 19.6, .75, 'slate', { solid: 1 }); R.rect(23, 8.6, 23.6, 11.4, .3, 'slate', { solid: 0 }); if (F.stage) R.rect(23.4, 8.6, 25.4, 11.4, .3, 'slate'); R.rect(.2, 19, 23.6, 19.6, .95, 'slate', { solid: 1 }); R.rect(.2, 16, 1, 16.6, .9, 'slate', { solid: 1 });
    R.prop(() => { // moulds in rows, waist high
      for (const x of [16.6, 13.8, 11, 8.2, 5.4]) for (const y of [7.4, 12.6]) { box(x, y, .3, 1.5, 1.0, .85, 0, C.iron, MAT.ash.s); ell([x, y, 1.15], AX, AY, AZ, .46, .34, .10, C.ember); }
      // four bells on beams, large to small
      for (const x of [19.4, 10.6]) cap([x, 4.4, .3], [x, 4.4, 4.3], .13, .11, C.wood, plankMf(0)); cap([19.6, 4.4, 4.2], [10.4, 4.4, 4.2], .13, .13, C.wood, plankMf(0)); for (const [x, r] of [[18.2, .52], [16, .42], [14, .33], [12.3, .25]]) { cap([x, 4.4, 4.2], [x, 4.4, 4.2 - .5], .03, .03, C.dark); greatBell([x, 4.4, 3.7], [0, 0, -1], r); }
      // lean-to over the lamp, furnace in the bay
      for (const [x, y] of [[19, 15], [22.6, 15], [22.6, 11.9], [19, 11.9]]) cap([x, y, .3], [x, y, y > 14 ? 2.5 : 3.3], .08, .07, C.wood); box(3.2, 3.2, .3, 2.6, 2.8, 2.5, 0, C.iron, MAT.brick.s); quad([4.51, 2.4, .5], [4.51, 4, .5], [4.51, 4, 1.7], [4.51, 2.4, 1.7], C.ember, (X, Y, Z, v, d) => pick(C.ember, .5 + (fbm(Y * 3, Z * 3) - .5) * .9, d), [1, 0, 0]); cyl(3.2, 3.2, 2.8, 5.2, .6, .42, C.iron, MAT.brick.s, 12); });
    for (const x of [16.6, 13.8, 11, 8.2, 5.4]) for (const y of [7.4, 12.6]) { const c = cov(R, x, y, .62); } R.seg(2.2, 3.2, 4.2, 3.2, 1.3); R.col(19.4, 4.4, .16); R.col(10.6, 4.4, .16); for (const [x, y] of [[19, 15], [22.6, 15], [22.6, 11.9], [19, 11.9]]) R.col(x, y, .1);
    if (!F.stage) { // the cold kiln, bricked up behind the east wall
      R.rect(7, -.2, 9, 1.05, .3, 'slate', { solid: 0 });
      R.prop(() => { ell([8, -13.4, .3], AX, AY, AZ, 1.7, 1.5, 2.3, C.iron, (X, Y, Z, v, d) => Y > -12.9 && abs(X - 8) < .5 && Z < 1.4 ? pick(C.dark, .15, d) : MAT.brick.s(X, Y, Z, v - .1, d)); for (const [a, b, r] of [[4.6, -11.8, .5], [11.6, -6.8, .36]]) greatBell([a, b, .8], [.2, .3, -.9], r); for (let k = 0; k < 9; k++) { const a = k / 9 * TAU; ell([8 + Math.cos(a) * 4.2, -9.4 + Math.sin(a) * 4.0, .3], AX, AY, AZ, .35, .25, .10, C.grey); } }); R.col(8, -13.4, 1.7); R.col(4.6, -11.8, .55); R.col(11.6, -6.8, .4); BIG.C4.dress(R, F); shrineFront(R);
      }
    return R; },
  C5(F) { // the open court, 22 m across
    const R = new Room(26, 26, 6); R.ztop = 8; R.sky = F.dawn ? 'dawn' : 'stars'; R.lev = [.40]; R.flow = [.3, .2]; R.wmin = 4; R.dryF = (x, y) => { const a = x - 13, b = y - 13, q = a * a + b * b; return q < 27.8 ? false : q > 29.4 ? true : Math.sqrt(q) > 5.35 + Math.sin(Math.atan2(b, a) * 5 + TIME * .6) * .07; }; R.falls = { x: .6, y0: 3, y1: 23, z0: -7, z1: 9 };
    R.each((x, y, k) => { const q = hyp(x - 13, y - 13); if (q < 11.1) R.set(k, .3, 'court'); else if (x > 23 && x < 28.6 && y > 11.4 && y < 14.6) R.set(k, .3, 'slate'); });
    R.posts = []; for (let k = 0; k < 10; k++) { const a = (k + .5) / 10 * TAU; R.posts.push([13 + Math.cos(a) * 9.7, 13 + Math.sin(a) * 9.7]); } R.prop(() => { for (const [x, y] of R.posts) { const a = Math.atan2(13 - y, 13 - x); box(x, y, .3, .6, .6, .22, a, C.stone, MAT.slate.s); cap([x, y, .5], [x + Math.cos(a) * .22, y + Math.sin(a) * .22, 2.7], .24, .13, C.slate, (X, Y, Z, v, d) => pick(C.slate, v + (vn(X * 6 + Y * 6, Z * 3) - .5) * .3, d)); ball(x + Math.cos(a) * .22, y + Math.sin(a) * .22, 2.75, .16, C.verd); } }); for (const [x, y] of R.posts) cov(R, x, y, .36);
    return R; },
});
// a sheet of falling water behind a place
function fallsPass(F0, t) { const { x: X, y0, y1, z0, z1 } = F0, zt = z1 * VZ, zb = z0 * VZ, a = t * 46; for (let x = 0; x < W; x++) { const df = (x + camX + .5) / 16, Y = X - df; if (Y < y0 || Y > y1) continue; const g = (X + Y) * 8 - camY, ya = max(0, floor(g - zt)), yb = min(H - 1, floor(g - zb)), ed = min(Y - y0, y1 - Y), u = floor(Y * 7); for (let y = ya; y <= yb; y++) { const z = g - y - .5, i = y * W + x; if (FZ[i] > z) continue; const n = WN[((z * .55 + a + (u & 7) * 9) & 127) << 7 | (Y * 9) & 127], m = WN[((z * .2 + a * .6) & 127) << 7 | (Y * 23 + 30) & 127], b = BAY[(y + camY & 3) << 2 | x + camX & 3]; if (ed < 1.4 && ed / 1.4 < b + .5) continue; const v = n * .6 + m * .4 + b * 44; FC[i] = v > 172 ? 0xffffff : v > 146 ? 0xc4e0ec : v > 118 ? 0x90bcd8 : v > 88 ? 0x5c8cb4 : v > 64 ? 0x493d69 : 0x2a2550; FZ[i] = z; } } }
