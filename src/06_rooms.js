// ===== Region 1: ground plans. North is up-left, east is up-right, south down-right, west down-left =====
const nz = (x, y, s = 1) => (fbm(x * .35 * s + 11, y * .35 * s + 5) - .5);
const GEO = {
  A1(F) { // The empty landing, 22 x 14 m
    const R = new Room(14, 22, 7, F.stage ? undefined : BIG.A1.ext); R.id = 'A1'; R.ztop = 9; R.flow = [-.25, -.6]; if (!F.stage) land(R, BIG.A1);
    R.each((x, y, k) => { if (y < -7 || y > 29 || x < -7 || x > 21) return;
      const e = hyp((x - 7.2) / 5.6, (y - 13) / 8.2) + nz(x, y) * .55; let z = -3, m = 'earth';
      if (e < 1.28) z = -1.2; if (e < 1.17) z = -.3; if (e < 1.08) z = .1; if (e < 1) z = .35; if (e < .9) z = .55;
      if (z < .3) m = 'mud';
      // bund: a raised bank running east, stone lip on the lake side
      if (x > 5 && x < 9.2 && y < 9.5) { const r = clamp((9.4 - y) / 2.6, 0, 1); const h = .55 + floor(r * 8 + .01) / 8 * .85; z = max(z, h); m = r >= 1 ? 'earth' : 'plankx'; if (x < 5.55 || x > 8.65) { m = 'stone'; z = r >= 1 ? 1.62 : h; if (r < 1 && r > 0) { m = 'earth'; z = h - .1; } } }
      else if (x >= 9.2 && y < 8.6 && z < .2 && !(y < -6.8 && !F.stage)) { // paddies below the bund
        const gx = (x - 9.2) % 3.4, gy = (y + 30) % 4.6; z = gx < .5 || gy < .5 ? .22 : -.12; m = z > 0 ? 'grass' : 'paddy'; if (x > 19 - abs(nz(x, y)) * 6) z = -3; }
      if (z > -2.9 && (z > .2 || R.H[k] < z || (x >= 9.2 && y < 8.6))) R.set(k, z, m);
    });
    R.rect(8.65, -7, 9.2, 8.4, 1.62, 'stone'); R.rect(5, -7, 5.55, 6.9, 1.62, 'stone');
    pTree(R, 2.4, 18.2, .55, 1.05, { jack: 1, seed: 3, lean: [-.7, .5], n: 30, sp: 2.9, h: 4.4 });
    pTree(R, 17.4, 24.6, -.3, .8, { seed: 8, n: 18 }); pTree(R, 19.4, 9.6, -.1, .8, { seed: 5, n: 18 });
    // timber landing of the granary, high over the west canoe
    R.prop(() => { for (const [a, b] of [[-1.6, 12.1], [.5, 12.1], [-1.6, 14.7], [.5, 14.7]]) cap([a, b, -1.4], [a, b, 3.5], .13, .11, C.wood, plankMf(0)); box(-.55, 13.4, 3.45, 2.7, 3.1, .16, 0, C.wood, plankMf(1.57)); for (const b of [12.1, 13.4, 14.7]) cap([-1.7, b, 3.6], [-1.7, b, 4.3], .06, .06, C.wood); cap([-1.7, 12, 4.25], [-1.7, 14.8, 4.25], .06, .06, C.wood); });
    if (!F.ox) { R.prop(() => { canoe(3.7, 13.9, .5, 1.25, 4.3, 0, .1); canoe(3.4, 9.9, .4, 1.05, 3.9, 0, -.12); });
      for (const [a, b, q, n] of [[3.7, 13.9, 1.25, 4], [3.4, 9.9, 1.05, 4]]) for (let k = -1; k <= 1; k++) R.col(a + Math.cos(q) * k * 1.2, b + Math.sin(q) * k * 1.2, .48); }
    pPost(R, 8.4, 11.4, .5, .95, .07); pPost(R, 2.2, 7.4, -.3, 1.6, .1); pPost(R, 2.6, 6.3, -.6, 1.7, .1); pPost(R, 11.3, 15.8, .3, 1.2, .1);
    pLotus(R, 1.2, 8.6, 0, 9, 3, 2); pLotus(R, .4, 5.2, 0, 11, 4, 3); pLotus(R, 13, 13.2, 0, 8, 2, 6); pLotus(R, 11.6, 19.9, 0, 9, 3, 9); pLotus(R, 6, 23.2, 0, 10, 3, 7); pLotus(R, -3.6, 9.8, 0, 9, 2, 8); pLotus(R, 2, -1, 0, 10, 3, 4); pLotus(R, -2, 21, 0, 9, 3, 14);
    for (const [a, b] of [[8.8, 9.7], [10.6, 11.2], [9.6, 17.5], [6.2, 18.6], [1.9, 12], [4.7, 16.2], [6.1, 4], [8.1, 1.7], [5.9, -1.5]]) pTuft(R, a, b, R.hAt(a, b));
    pBush(R, 11, 9.8, .3, 1.1, 3); pBush(R, 5.4, 19.3, .4, 1.2, 4); pBush(R, 10.8, 13.6, .3, 1, 5); pRock(R, 9.9, 15.2, .5, .9, 3); pRock(R, 2.4, 11.6, .4, .7, 5);
    R.prop(() => { // fish baskets by the bund
      for (const [a, b, r] of [[6.05, 6.35, .3], [8.2, 5.6, .26]]) { cyl(a, b, R.hAt(a, b), R.hAt(a, b) + r * 1.7, r, r * .75, C.wick, (X, Y, Z, v, d) => pick(C.wick, v + ((floor(Z * 12) + floor((X - Y) * 12)) & 1 ? .12 : -.1), d), 14); } });
    if (!F.stage) { BIG.A1.dress(R, F); rim(R, BIG.A1); } return R;
  },
  A2(F) { // Chainhouse, 18 x 24 m
    const big = !F.stage, R = new Room(18, 24, 7, big ? BIG.A2.ext : undefined); R.id = 'A2'; R.ztop = 9.5; R.lev = [0, F.towerOpen ? -1.55 : .34, F.towerOpen ? .28 : -.75, .34]; R.flow = [0, -.5]; if (big) land(R, BIG.A2); const N0 = big ? -25 : -7, S1 = big ? 43 : 25, S2 = big ? 20.5 : 25;
    R.each((x, y, k) => {
      const e = hyp((x - 9) / 6.4, (y - 20.5) / 7.4) + nz(x, y) * .5; let z = -3, m = 'earth';
      if (e < 1.16) { z = -.3; m = 'mud'; } if (e < 1.06) z = .15; if (e < .98) { z = .6; m = 'earth'; }
      if (z > -2.9 && (z > .2 || R.H[k] < z)) R.set(k, z, m);
    });
    // the reservoir wall north and south of the tower
    R.rect(N0, 7.6, 4.4, 10.2, 2.3, 'brick'); R.rect(N0, 7.6, 4.4, 8.1, 2.75, 'stone'); R.rect(13.6, 7.6, S1, 10.2, big ? 2.1 : 1.1, 'brick'); R.rect(13.6, 7.6, S1, 8.1, big ? 2.5 : 1.45, 'stone');
    // lower pool (body 2) either side of the approach
    R.rect(2.2, 14, 5.6, 19, -1.3, 'mud', { body: 2 }); R.rect(12.4, 14, 15.8, 19, -1.3, 'mud', { body: 2 }); R.rect(1.7, 13.6, 2.2, 19.5, .9, 'stone'); R.rect(15.8, 13.6, 16.3, 19.5, .9, 'stone'); R.rect(1.7, 19, 6.1, 19.5, .9, 'stone'); R.rect(11.9, 19, 16.3, 19.5, .9, 'stone'); R.rect(5.6, 14, 6.1, 19.5, .9, 'stone'); R.rect(11.9, 14, 12.4, 19.5, .9, 'stone');
    // tower: tall back walls, cut-away front walls
    R.rect(4, 4, 14, 14, .6, 'stone'); R.rect(4, 4, 5, 14, 5.2, 'brick'); R.rect(4, 4, 14, 5, 5.2, 'brick'); R.rect(4, 13, 14, 14, 1.15, 'brick'); R.rect(13, 4, 14, 14, 1.15, 'brick');
    R.rect(7.6, 13, 10.4, 14, .6, 'pale'); R.rect(7.6, 14, 10.4, 16, .6, 'stone'); R.rect(7.6, 4, 10.4, 5, .6, 'pale');
    R.rect(6.1, 14, 7.6, 17, 1.5, 'brick'); R.rect(10.4, 14, 11.9, 17, 1.5, 'brick'); R.rect(6.1, 16.5, 7.6, 18, 1.05, 'brick'); R.rect(10.4, 16.5, 11.9, 18, 1.05, 'brick');
    // shaft
    R.rect(8, 8, 10.5, 10.5, -3.6, 'stone', { solid: 1 });
    // winding platform on the north wall
    R.rect(5, 6, 6.6, 9, 1.45, 'plank'); R.rect(5, 9, 6.6, 9.5, 1.15, 'pale'); R.rect(5, 9.5, 6.6, 10, .88, 'pale');
    // the drowned steps, east
    for (let k = 0; k < 5; k++) { R.rect(6.6, 3.5 - k * .5, 11.4, 4 - k * .5, .6 - (k + 1) * .36, 'pale', { body: 1 }); R.rect(6.6, -2 - k * .5, 11.4, -1.5 - k * .5, -1.2 + k * .36, 'pale', { body: 1 }); }
    R.rect(6.6, -1.5, 11.4, 1.5, -1.2, 'pale', { body: 1 }); R.rect(N0, -4, 6.1, 4, -1.7, 'mud', { body: 1 }); R.rect(11.9, -4, S2, 4, -1.7, 'mud', { body: 1 }); R.rect(6.1, -4, 6.6, 4, .9, 'stone'); R.rect(11.4, -4, 11.9, 4, .9, 'stone');
    R.rect(big ? -14 : -7, -7, S2, -4, .6, 'earth'); R.rect(N0, 4, 4, 7.6, .9, 'grass'); R.rect(14, 4, S2, 7.6, .9, 'grass');
    R.dark = (X, Y, Z) => X > 4.4 && X < 13.2 && Y > 4.4 && Y < 13.2 && Z < 5 && !(X > 10.2 && X < 12.6 && Y > 8.6 && Y < 11.2 && Z < .8);
    // arch over the east door, wall trims
    R.prop(() => { for (let k = 0; k <= 10; k++) { const a = k / 10 * Math.PI; box(9 + Math.cos(a) * 1.6, 4.55, 2.6 + Math.sin(a) * 1.3, .55, 1.06, .4, 0, C.stone, MAT.stone.s); } for (const a of [7.4, 10.6]) box(a, 4.55, .6, .4, 1.06, 2.1, 0, C.stone, MAT.stone.s); box(9, 4.5, 3.9, 3.6, 1, 1.3, 0, C.brick, MAT.brick.s);
      for (const p of [[4.5, 4.5], [4.5, 9.2], [4.5, 13.6], [9, 4.5], [13.6, 4.5]]) box(p[0], p[1], 5.2, 1.3, 1.3, .3, 0, C.stone, MAT.stone.s);
      box(4.55, 9, 3.2, 1.1, 10, .16, 0, C.stone, MAT.stone.s); box(9, 4.55, 5.05, 10, 1.1, .16, 0, C.stone, MAT.stone.s);
      // beam that carries the chain
      box(9.25, 9.25, 5.6, .3, 10.4, .3, 0, C.wood, plankMf(1.57)); cyl(9.25, 9.25, 5.35, 5.95, .34, .34, C.bronze, null, 14);
      // rail round the shaft
      for (const [a, b] of [[7.9, 7.9], [9.25, 7.9], [10.6, 7.9], [7.9, 9.25], [10.6, 9.25], [7.9, 10.6], [9.25, 10.6], [10.6, 10.6]]) cap([a, b, .5], [a, b, 1.35], .06, .06, C.wood); for (const h of [.95, 1.3]) for (const q of [[7.9, 7.9, 10.6, 7.9], [7.9, 10.6, 10.6, 10.6], [7.9, 7.9, 7.9, 10.6], [10.6, 7.9, 10.6, 10.6]]) cap([q[0], q[1], h], [q[2], q[3], h], .045, .045, C.wood); });
    R.seg(7.9, 7.9, 10.6, 7.9, .1); R.seg(7.9, 10.6, 10.6, 10.6, .1); R.seg(7.9, 7.9, 7.9, 10.6, .1); R.seg(10.6, 7.9, 10.6, 10.6, .1);
    pTree(R, 1.4, 25.5, .2, .9, { seed: 6, n: 22, lean: [-.4, .4] }); pTree(R, 17.4, 24, -.3, .75, { seed: 9, n: 18 });
    pTree(R, 1, 5.6, .9, .7, { seed: 12, n: 16 }); pTree(R, 18, -5.6, .6, .8, { seed: 15, n: 18 }); pTree(R, 1.5, -5.4, .6, .85, { seed: 17, n: 18 });
    for (const [a, b] of [[4.6, 21.4], [13.8, 21.2], [6.4, 24.5], [12, 19.9], [5, -5], [13, -5.4]]) pTuft(R, a, b, R.hAt(a, b)); pBush(R, 13.6, 23, .6, 1, 6); pBush(R, 4.4, 23.4, .6, 1, 2); pRock(R, 14.2, 19.9, .6, .8, 4); pRock(R, 3.6, 20.8, .5, .9, 7);
    pLotus(R, 20, 13.5, 0, 12, 4, 3); pLotus(R, 3.6, 28.5, 0, 9, 3, 5); pLotus(R, 17, 28, 0, 8, 2, 4);
    // the tower seen from outside
    R.roofs.push({ b: [3, 3, 15, 15, 9.5], hide: (x, y) => x > 3 && x < 14.6 && y > 2 && y < 14.6, draw: () => {
      const br = MAT.brick.s, st = MAT.stone.s;
      quad([4, 14, .6], [7.6, 14, .6], [7.6, 14, 5.4], [4, 14, 5.4], C.brick, br, [0, 1, 0]); quad([10.4, 14, .6], [14, 14, .6], [14, 14, 5.4], [10.4, 14, 5.4], C.brick, br, [0, 1, 0]);
      quad([7.6, 14, .6], [10.4, 14, .6], [10.4, 14, 5.4], [7.6, 14, 5.4], C.brick, (X, Y, Z, v, d) => { const q = hyp((X - 9) / 1.4, max(0, Z - 2.7) / 1.35); if (q < 1 && Z < 4.05) return -1; if (q < 1.18 || (Z < 2.7 && false)) return st(X, Y + X, Z, v + .1, d); return br(X, Y, Z, v, d); }, [0, 1, 0]);
      quad([14, 4, .6], [14, 14, .6], [14, 14, 5.4], [14, 4, 5.4], C.brick, br, [1, 0, 0]); box(9, 9, 5.3, 10.7, 10.7, .35, 0, C.stone, st);
      for (const a of [4.7, 9, 13.3]) for (const b of [4.7, 9, 13.3]) if (a !== 9 || b !== 9) box(a, b, 5.6, .55, .55, 1.5, 0, C.brick, br);
      const rf = (X, Y, Z, v, d) => pick(C.brick, v + ((floor(Z * 9) & 1) ? .1 : -.1) + (hash(floor((X - Y) * 5), floor(Z * 9)) - .5) * .25, d), a = [3.3, 3.3, 7.1], b = [14.7, 3.3, 7.1], c = [14.7, 14.7, 7.1], e = [3.3, 14.7, 7.1], t = [9, 9, 9.1];
      tri(b, c, t, C.brick, rf); tri(c, e, t, C.brick, rf); tri(a, b, t, C.brick, rf); tri(e, a, t, C.brick, rf); cap(t, [9, 9, 9.45], .12, .03, C.brass);
    } });
    if (big) { BIG.A2.dress(R, F); rim(R, BIG.A2); } return R;
  },
  A3(F) { // Reed compass, 30 x 30 m
    const big = !F.stage, R = new Room(30, 30, 6, big ? BIG.A3.ext : undefined); R.id = 'A3'; R.ztop = big ? 7 : 6; R.flow = [0, -.4]; const E = [2, 10.5, 19, 27.5]; if (big) land(R, BIG.A3);
    R.each((x, y, k) => { if (x < -6 || x > 36 || y < -6 || y > 36) return; const n = nz(x, y) * 3.2; let z = -3, m = 'earth'; const d = min(x - 1 + n, 29 - x + n, y - 1 + n, 29.5 - y + n); if (d > -1.2) { z = -.35; m = 'mud'; } if (d > -.6) z = 0; if (d > 0) { z = .3; m = 'earth'; }
      const inx = x > 2 && x < 27.5, iny = y > 2 && y < 27.5; if (inx && iny) { z = .3; m = 'earth'; }
      if (x > 20 && x < 26 && y > 27 && (!big || y < 31)) { z = .3; m = 'earth'; }
      if (z > -2.9 && (z > .2 || R.H[k] < z)) R.set(k, z, m); });
    // north-east lip: the gap before the granary plank
    R.rect(3, big ? -3 : -6, 11, 2, -3, 'mud'); R.rect(4.5, .5, 9, 2, .3, 'plankx'); R.rect(4.5, -6, 9, -3, .3, 'plank'); if (F.plank) R.rect(6.2, -3, 7.6, .5, .3, 'plank');
    R.rect(9.6, 8, 10.4, 9.6, -.1, 'mud');
    const G2 = 1; // half a gate
    const gx = [6.25, 14.75, 23.25]; // chamber centres, north to south and east to west
    const wallX = (x, a, b, gate) => { if (gate === undefined) pFence(R, x, a, x, b); else { pFence(R, x, a, x, gate - G2); pFence(R, x, gate + G2, x, b); } };
    const wallY = (y, a, b, gate) => { if (gate === undefined) pFence(R, a, y, b, y); else { pFence(R, a, y, gate - G2, y); pFence(R, gate + G2, y, b, y); } };
    // outer ring
    wallY(27.5, E[0], E[2]); wallY(27.5, E[2], E[3], 23.25); wallX(27.5, E[0], E[3]); wallX(2, E[0], E[3]); wallY(2, E[0], E[1], 6.75); wallY(2, E[1], E[3]);
    // between columns (walls of constant y): col3|col2 at 10.5, col2|col1 at 19
    wallY(10.5, E[0], E[1], gx[0]); wallY(10.5, E[1], E[2], gx[1]); wallY(10.5, E[2], E[3], gx[2]);
    wallY(19, E[0], E[1], gx[0]); wallY(19, E[1], E[2], gx[1]); wallY(19, E[2], E[3], gx[2]);
    // between rows (walls of constant x): row1|row2 at 10.5, row2|row3 at 19
    wallX(10.5, E[0], E[1]); wallX(10.5, E[1], E[2]); wallX(10.5, E[2], E[3], gx[2]);
    wallX(19, E[1], E[2], gx[1]); wallX(19, E[2], E[3]);
    wallX(19, E[0], E[1], gx[0]); R.returnGate = pFenceLive(R, 19, gx[0] - G2, 19, gx[0] + G2, !!F.reedGate);
    // inner bends so each chamber turns the path
    pFence(R, 21.4, 21.2, 25, 21.2); pFence(R, 13, 13, 13, 16.6); pFence(R, 4.4, 13.2, 7.6, 13.2); pFence(R, 5, 24, 5, 21);
    pTree(R, 28.6, 16.5, 0, .75, { seed: 21, n: 16 }); pTree(R, .3, 26.8, .2, .9, { seed: 23, n: 20 }); pTree(R, .2, 14, .2, .75, { seed: 25, n: 16 });
    for (let k = 0; k < 34; k++) { const a = 2.7 + hash(k, 2) * 24, b = 2.7 + hash(k, 6) * 24; pTuft(R, a, b, .3, 5, k % 3 ? C.grass : C.reed, .45); }
    for (let k = 0; k < 14; k++) pTuft(R, 28.6 + hash(k, 1), 2 + k * 1.9, 0, 7, C.reed, 1.3); for (let k = 0; k < 12; k++) pTuft(R, 12 + k * 1.3, .6 + hash(k, 3) * .6, 0, 7, C.reed, 1.2);
    pLotus(R, 31.5, 6, 0, 12, 4, 3); pLotus(R, 33, 24, 0, 11, 3, 4); pLotus(R, 1.6, -3.4, 0, 9, 3, 5); pLotus(R, 13, -2.6, 0, 11, 4, 6); pLotus(R, -3, 8, 0, 10, 3, 7); pLotus(R, 12, 32.5, 0, 11, 3, 8);
    // cloth strips on the right gates, pointing downstream
    R.cloths = [[23.25, 19, -1, 0], [19, 14.75, 0, -1], [14.75, 19, 0, 1], [10.5, 23.25, 0, -1], [6.25, 19, -1, 0], [6.25, 10.5, -1, 0], [6.75, 2, -1, 0]];
    if (big) { BIG.A3.dress(R, F); rim(R, BIG.A3); } return R;
  },
  A4(F) { // Hunger on stilts, 24 x 16 m
    const big = !F.stage, R = new Room(16, 24, 7, big ? BIG.A4.ext : undefined); R.id = 'A4'; R.ztop = 7.5; R.flow = [0, -.4]; const f = 1.5; if (big) land(R, BIG.A4);
    R.each((x, y, k) => { const e = hyp((x - 17.5) / 3.6, (y - 5) / 5) + nz(x, y) * .6; if (e < 1.1 && R.H[k] < -.2) R.set(k, -.2, 'mud'); if (e < 1) R.set(k, .3, 'earth'); });
    R.rect(6.4, 22.5, 8.6, big ? 30.5 : 31, .3, 'plank'); for (let k = 0; k < 4; k++) R.rect(6.4, 22 - k * .5, 8.6, 22.5 - k * .5, .3 + (k + 1) * .3, 'plank');
    R.rect(3, 16.5, 14.6, 20.5, f, 'plankx'); // porch
    R.rect(3, 3, 13, 16.5, f, 'plankx'); R.rect(13, 5, 14.6, 16.5, f, 'plank'); // floor and south ledge
    // walls: tall behind, low in front
    R.rect(2.5, 2.5, 3, 16.5, f + 3, 'weave'); R.rect(2.5, 2.5, 13, 3, f + 3, 'weave'); R.rect(3, 16, 13, 16.5, f + .55, 'weave'); R.rect(12.5, 3, 13, 16.5, f + .55, 'weave');
    R.rect(6.5, 16, 8.5, 16.5, f, 'plankx'); R.rect(12.5, 5.5, 13, 7.5, f, 'plank'); R.rect(3, 9, 13, 9.5, f + .95, 'weave'); R.rect(8, 9, 10, 9.5, f, 'plankx');
    // loft on the north side
    R.rect(3, 3, 5.6, 8.9, f + 2.05, 'plankx'); R.rect(5.6, 3, 5.7, 8.9, f + 2.05, 'plank'); R.rect(4, 2.5, 5.5, 3, f + 2.05, 'plankx'); // an opening in the east wall, where the ladder goes over
    // steps down to the basin road
    for (let k = 0; k < 5; k++) R.rect(14.6 + k * .5, 6, 15.1 + k * .5, 8, f - (k + 1) * .24, 'plank');
    R.dark = (X, Y, Z) => X > 2.8 && X < 12.8 && Y > 2.8 && Y < 16.3 && Z < f + 2.4 && Z > f - .1 && !(F.shutter ? (X > 6.2 && X < 9.4 && Y > 3.4 && Y < 7) : 0) && !(X > 9.8 && X < 11.6 && Y > 11 && Y < 12.6);
    R.prop(() => {
      const pil = (a, b, h) => { box(a, b, -1.6, .55, .55, 1.6 + .1, 0, C.stone, MAT.stone.s); box(a, b, 0, .42, .42, h, 0, C.wood, plankMf(0)); };
      for (const b of [3, 6.3, 9.6, 12.9, 16.3]) { pil(13.1, b, f + .7); pil(2.7, b, f + 3); } for (const a of [5.8, 9, 12.4]) { pil(a, 2.7, f + 3); } for (const a of [3.2, 6.3, 8.8, 14.5]) pil(a, 20.4, f - .1); for (const b of [7.8, 11.5, 15.2, 18.6]) pil(14.5, b, f - .1);
      // storage bins
      const bin = (a, b, h = 1.35, r = .72) => { cyl(a, b, f, f + h, r, r * .94, C.coir, (X, Y, Z, v, d) => pick(C.coir, v + ((floor(Z * 8) & 1) ? .1 : -.08) + (hash(floor((X - Y) * 9), floor(Z * 8)) - .5) * .2, d), 20); ell([a, b, f + h], AX, AY, AZ, r * .9, r * .9, .28, C.reed, (X, Y, Z, v, d) => pick(C.reed, v + (hash(floor(X * 18), floor(Y * 18)) - .5) * .5, d)); for (const q of [.25, h - .2]) for (let k = 0; k < 24; k++) { const u = k / 24 * TAU, w = u + TAU / 24; cap([a + Math.cos(u) * r, b + Math.sin(u) * r, f + q], [a + Math.cos(w) * r, b + Math.sin(w) * r, f + q], .035, .035, C.wood); } };
      for (const [a, b] of [[4.2, 14.9], [4.2, 13.1], [4.2, 11.3], [11.4, 14.6], [11.4, 10.6], [11.6, 3.9]]) bin(a, b);
      // sacks, one torn
      const sack = (a, b, z, s, q) => ell([a, b, z + .24 * s], ...rotA(q), .42 * s, .28 * s, .26 * s, C.cream, (X, Y, Z, v, d) => pick(C.cream, v + (hash(floor(X * 14), floor(Y * 14 + Z * 9)) - .5) * .25, d));
      sack(6.9, 14.4, f, 1, .3); sack(6.9, 13.7, f, 1, .5); sack(6.9, 14.1, f + .42, 1, .2); sack(9.9, 4.6, f, 1, 1.2); sack(8.8, 18.2, f, 1, .4);
      ell([7.2, 13.1, f], AX, AY, AZ, .7, .5, .16, C.pale, (X, Y, Z, v, d) => pick(C.pale, v + (hash(floor(X * 20), floor(Y * 20)) - .5) * .5, d));
      // loft rail and family board
      for (const b of [3.3, 5.2, 7, 8.7]) cap([5.55, b, f + 2.05], [5.55, b, f + 2.75], .05, .05, C.wood); cap([5.55, 3.2, f + 2.7], [5.55, 5.3, f + 2.7], .05, .05, C.wood); cap([5.55, 7, f + 2.7], [5.55, 8.8, f + 2.7], .05, .05, C.wood);
      box(3.12, 6.6, f + 2.75, .1, 1.5, .8, 0, C.wood, (X, Y, Z, v, d) => floor(Z * 9) % 2 && hash(floor(Y * 12), floor(Z * 9)) > .4 ? pick(C.pale, v, d) : pick(C.dark, v + .2, d));
    });
    for (const [a, b] of [[4.2, 14.9], [4.2, 13.1], [4.2, 11.3], [11.4, 14.6], [11.4, 10.6], [11.6, 3.9]]) R.col(a, b, .74); R.col(6.9, 14.1, .5); R.col(9.9, 4.6, .4);
    pLotus(R, 12, 23.5, 0, 13, 5, 2); pLotus(R, 3, 24, 0, 11, 4, 3); pLotus(R, 18.5, 14, 0, 12, 4, 5); pLotus(R, 0, 10, 0, 10, 3, 6); pLotus(R, 8, -2, 0, 11, 3, 7); pLotus(R, 13, 28, 0, 10, 3, 9);
    pTree(R, 19.6, 3.4, .3, .8, { seed: 31, n: 18 }); pBush(R, 18.4, 8.6, .3, 1, 4);
    R.roofs.push({ b: [1.5, 1.5, 15, 18, 7.2], hide: (x, y, z) => x > 2.5 && x < 13 && y > 2 && y < 16.6, draw: () => {
      const wv = MAT.weave.s; quad([3, 16.5, f], [6.5, 16.5, f], [6.5, 16.5, f + 3], [3, 16.5, f + 3], C.coir, wv, [0, 1, 0]); quad([8.5, 16.5, f], [13, 16.5, f], [13, 16.5, f + 3], [8.5, 16.5, f + 3], C.coir, wv, [0, 1, 0]); quad([6.5, 16.5, f + 2.2], [8.5, 16.5, f + 2.2], [8.5, 16.5, f + 3], [6.5, 16.5, f + 3], C.coir, wv, [0, 1, 0]);
      quad([13, 2.5, f], [13, 5.5, f], [13, 5.5, f + 3], [13, 2.5, f + 3], C.coir, wv, [1, 0, 0]); quad([13, 7.5, f], [13, 16.5, f], [13, 16.5, f + 3], [13, 7.5, f + 3], C.coir, wv, [1, 0, 0]); quad([13, 5.5, f + 2.2], [13, 7.5, f + 2.2], [13, 7.5, f + 3], [13, 5.5, f + 3], C.coir, wv, [1, 0, 0]);
      for (const b of [3, 6.3, 9.6, 12.9, 16.3]) box(13.15, b, 0, .42, .42, f + 3, 0, C.wood, plankMf(0));
      const tl = (X, Y, Z, v, d) => { const u = floor(Y * 4), w = floor((Z + X * .0) * 7); return pick(C.brick, v + (Y * 4 - u < .25 ? -.2 : .06) + (hash(u, w) - .5) * .3 + (Z * 7 - w < .2 ? -.12 : 0), d); }, r0 = f + 2.75, r1 = f + 5.3;
      quad([14.7, 1.6, r0], [14.7, 17.6, r0], [8, 15.6, r1], [8, 3.6, r1], C.brick, tl); quad([1.4, 1.6, r0], [1.4, 17.6, r0], [8, 15.6, r1], [8, 3.6, r1], C.brick, tl); tri([14.7, 17.6, r0], [1.4, 17.6, r0], [8, 15.6, r1], C.brick, (X, Y, Z, v, d) => tl(Y, X, Z, v, d)); cap([8, 3.4, r1 + .05], [8, 15.8, r1 + .05], .16, .16, C.brick); cap([8, 15.8, r1], [8, 16.5, r1 + .55], .14, .05, C.brick); cap([8, 3.4, r1], [8, 2.7, r1 + .55], .14, .05, C.brick);
    } });
    if (big) { BIG.A4.dress(R, F); rim(R, BIG.A4); } return R;
  },
  A5(F) { // The Gate Ox, 18 m stepped basin
    const R = new Room(24, 24, 7); R.ztop = 8; R.lev = [0, F.ox ? -.5 : .16, F.ox ? .05 : -2]; const cx = 12, cy = 12; R.flow = [.2, .5];
    R.aprons = [[0, 5.9], [TAU / 3, 5.9], [TAU * 2 / 3, 5.9]].map(([a, q]) => [cx + Math.cos(a) * q, cy + Math.sin(a) * q]);
    R.each((x, y, k) => {
      const dx = x - cx, dy = y - cy, q = hyp(dx, dy), back = clamp((-(dx + dy) / q + .35) * 1.4, 0, 1); let z = -3, m = 'stone', b = 0;
      if (q < 9.2) { z = q < 2.6 ? .2 : 0; m = 'crack'; b = 1; }
      else if (q < 13.4) { const s = floor((q - 9.2) / 1.05) + 1; z = s * .5 * back + (back < .2 ? (s < 2 ? .3 : 0) : 0); if (s >= 4 && back > .45) z = 2.9 + (floor(Math.atan2(dy, dx) * 14) & 1 ? .4 : 0); if (back < .2 && s >= 2) { z = -.2 - (s - 2) * .5; m = 'mud'; } }
      else if (q < 16 + nz(x, y) * 4 && back > .3) { z = 1.4; m = 'grass'; }
      for (const [ax, ay] of R.aprons) { const d = hyp(x - ax, y - ay); if (d < 2.5) { z = d < 1.8 ? .62 : .32; m = 'pale'; } }
      // entry stair from the north rim
      if (y > 10.6 && y < 13.4 && x < 3.2 && x > -7) { z = clamp(floor((3.3 - x) / .5) * .25, 0, 1.75); m = 'pale'; b = 0; } if ((abs(y - 10.35) < .3 || abs(y - 13.65) < .3) && x < 2.9 && x > -7) { z = clamp((3.3 - x) * .5 + .45, .5, 2.3); m = 'stone'; }
      // east spillway behind the gate
      if (x > 10.5 && x < 13.5 && y < 3.2) { z = -.15; m = 'stone'; b = 2; } if ((abs(x - 10) < .55 || abs(x - 14) < .55) && y < 2.9 && y > -7) { z = y > .5 ? 3.6 : 1.7; m = 'stone'; b = 0; }
      if (z > -2.9) { R.set(k, z, m); R.B[k] = b; }
    });
    if (F.ox) { R.lev[1] = .06; }
    R.prop(() => { // gate towers and gears, pale chevrons
      for (const a of [9.1, 14.9]) { box(a, 1.6, 0, 1.9, 2.2, 4.3, 0, C.stone, MAT.stone.s); for (const u of [-.6, .6]) for (const w of [-.7, .7]) box(a + u, 1.6 + w, 4.3, .6, .6, .5, 0, C.stone, MAT.stone.s); }
      box(12, 1.7, 3.6, 4.2, .7, .5, 0, C.wood, plankMf(0)); gear([8.2, 3.2, 2], Math.PI / 2, .95, .3, .3); gear([15.8, 3.2, 2], Math.PI / 2, .95, .3, .8);
      for (const [a, b] of R.aprons) { const an = Math.atan2(cy - b, cx - a), ca = Math.cos(an), sa = Math.sin(an); for (const q of [-.7, 0, .7]) for (const s of [-1, 1]) cap([a + ca * (q + .45), b + sa * (q + .45), .63], [a + ca * (q - .15) - sa * .75 * s, b + sa * (q - .15) + ca * .75 * s, .63], .075, .075, C.white); }
    });
    R.gate = R.seg(10.5, 2.2, 13.5, 2.2, .3); if (F.ox) R.gate.off = true; R.seg(9.1, 1.6, 9.1, 2, 1.1); R.seg(14.9, 1.6, 14.9, 2, 1.1); R.col(8.2, 3.2, .7); R.col(15.8, 3.2, .7);
    pTree(R, .4, 2.4, 1.4, 1, { seed: 41, n: 22 }); pTree(R, .6, 21.2, 1.4, .9, { seed: 43, n: 20 }); pTree(R, 18.5, -3.2, 1.4, .8, { seed: 44, n: 16 }); pBush(R, 5.6, .4, 1.4, 1.2, 2); pBush(R, -.6, 17.4, 1.4, 1, 3);
    pLotus(R, 25, 20, 0, 12, 4, 3); pLotus(R, 19, 25.5, 0, 12, 4, 4); pLotus(R, 27, 11, 0, 9, 3, 5);
    return R;
  },
};
// ===== stage sets for the story scenes =====
function towerSmall(x, y, z) { // the chainhouse seen from the landing: 7 x 7 m, arch and chain facing west
  const br = MAT.brick.s, st = MAT.stone.s, h = z + 5.6, a = x + 7, b = y + 7, m = x + 3.5;
  quad([x, b, z - 1], [a, b, z - 1], [a, b, h], [x, b, h], C.brick, (X, Y, Z, v, d) => { const q = hyp((X - m) / 1.5, max(0, Z - z - 2.5) / 1.5); if (q < 1 && Z > z - .8) return pick(C.dark, v * .5, d); if (q < 1.2 && Z > z - .8) return st(X, Y + X, Z, v + .1, d); return br(X, Y, Z, v, d); }, [0, 1, 0]);
  quad([a, y, z - 1], [a, b, z - 1], [a, b, h], [a, y, h], C.brick, br, [1, 0, 0]); box(m, y + 3.5, h, 7.6, 7.6, .32, 0, C.stone, st); for (const u of [.6, 3.5, 6.4]) for (const w of [.6, 3.5, 6.4]) if (u !== 3.5 || w !== 3.5) box(x + u, y + w, h + .3, .5, .5, 1.3, 0, C.brick, br);
  const rf = (X, Y, Z, v, d) => pick(C.brick, v + ((floor(Z * 9) & 1) ? .1 : -.1) + (hash(floor((X - Y) * 5), floor(Z * 9)) - .5) * .25, d), t = [m, y + 3.5, h + 3.4], c = [[x - .5, y - .5, h + 1.6], [a + .5, y - .5, h + 1.6], [a + .5, b + .5, h + 1.6], [x - .5, b + .5, h + 1.6]]; for (let k = 0; k < 4; k++) tri(c[k], c[(k + 1) % 4], t, C.brick, rf); cap(t, [t[0], t[1], t[2] + .4], .12, .03, C.brass); box(m, b + .5, z + 4.6, .3, 1.6, .28, 0, C.wood, plankMf(1.57)); }
Object.assign(GEO, {
  LAND(F) { // the landing, the bund, the old sluice and the tower in one place
    const R = new Room(16, 36, 7); R.ztop = 12; R.flow = [.05, .6]; R.lev = [0, -.32];
    R.each((x, y, k) => { const Y = y - 14, e = hyp((x - 7.2) / 5.6, (Y - 13) / 8.2) + nz(x, Y) * .55; let z = -3, m = 'earth'; if (e < 1.28) z = -1.2; if (e < 1.17) z = -.3; if (e < 1.08) z = .1; if (e < 1) z = .35; if (e < .9) z = .55; if (z < .3) m = 'mud';
      if (x > 5 && x < 9.2 && Y < 9.5 && y > 1) { const r = clamp((9.4 - Y) / 2.6, 0, 1), h = .55 + floor(r * 8 + .01) / 8 * .85; z = max(z, h); m = r >= 1 ? 'earth' : 'plankx'; if (x < 5.55 || x > 8.65) { m = 'stone'; z = r >= 1 ? 1.62 : h; if (r < 1 && r > 0) { m = 'earth'; z = h - .1; } } }
      else if (x >= 9.2 && Y < 8.6 && y > 1 && z < .2) { const gx = (x - 9.2) % 3.4, gy = (Y + 30) % 4.6; z = gx < .5 || gy < .5 ? .22 : -.12; m = z > 0 ? 'grass' : F.after ? 'paddy' : 'clay'; if (!F.after) R.B[k] = 1; if (x > 19.5 - abs(nz(x, Y)) * 6) { z = -3; R.B[k] = 0; } }
      if (z > -2.9) R.set(k, z, m); });
    R.rect(3.2, -6, 10.8, 1.2, 1.4, 'stone'); // tower footing
    R.prop(() => { towerSmall(3.5, -6.2, 1.4);
      // jetty
      for (const [a, b] of [[1.5, 26.2], [1.5, 28], [3, 26.2], [3, 28]]) cap([a, b, -1.4], [a, b, .75], .1, .09, C.wood, plankMf(0)); box(2.5, 27.1, .42, 2.6, 2.1, .13, 0, C.wood, plankMf(0));
      // sluice in the south lip of the bund
      for (const b of [17.7, 19.9]) box(8.95, b, .2, .8, .5, 2.5, 0, C.stone, MAT.stone.s); box(8.95, 18.8, 2.55, .5, 2.9, .28, 0, C.wood, plankMf(1.57)); box(9.05, 18.8, -.2, .16, 1.75, 1.75, 0, C.wood, plankMf(1.57)); cap([8.95, 18.8, 1.4], [8.95, 18.8, 3.0], .07, .07, C.bronze); for (let k = 0; k < 8; k++) { const a = k / 8 * TAU, b = (k + 1) / 8 * TAU, q = u => [8.95 + Math.cos(u) * .36, 18.8 + Math.sin(u) * .36, 3.0]; cap(q(a), q(b), .05, .05, C.bronze); cap([8.95, 18.8, 3.0], q(a), .035, .035, C.bronze); }
      if (F.after) { canoe(3.7, 27.9, .5, 1.25, 4.3, 0, .1); canoe(3.4, 23.9, .4, 1.05, 3.9, 0, -.12); } });
    R.rect(1.2, 26, 3.8, 28.2, .55, 'plank');
    for (const [x, y] of [[8.95, 17.7], [8.95, 19.9]]) R.col(x, y, .4);
    pTree(R, 2.4, 32.2, .55, 1.05, { jack: 1, seed: 3, lean: [-.7, .5], n: 30, sp: 2.9, h: 4.4 }); pTree(R, 17.4, 38, -.3, .8, { seed: 8, n: 18 }); pTree(R, 20.4, 20, -.1, .8, { seed: 5, n: 18 }); pTree(R, 13.4, -3, .2, .9, { seed: 12, n: 20 }); pTree(R, .6, 1.4, -.4, .85, { seed: 14, n: 18 });
    pLotus(R, 1.2, 21.6, 0, 9, 3, 2); pLotus(R, 13, 27.2, 0, 8, 2, 6); pLotus(R, 11.6, 33.9, 0, 9, 3, 9); pLotus(R, -3.6, 23.8, 0, 9, 2, 8); pLotus(R, 1, 12, 0, 10, 3, 4); pLotus(R, -2, 35, 0, 9, 3, 14); pLotus(R, -1, 6, 0, 9, 3, 11);
    for (const [a, b] of [[8.8, 23.7], [10.6, 25.2], [9.6, 31.5], [6.2, 32.6], [4.7, 30.2], [6.1, 18], [8.1, 13.7], [5.9, 10.5]]) pTuft(R, a, b, R.hAt(a, b)); pBush(R, 11, 23.8, .3, 1.1, 3); pBush(R, 5.4, 33.3, .4, 1.2, 4); pBush(R, 10.8, 27.6, .3, 1, 5); pRock(R, 9.9, 29.2, .5, .9, 3); pRock(R, 2.4, 25, .4, .7, 5); pPost(R, 8.4, 25.4, .5, .95, .07);
    return R; },
  TALE() { // four islands of the old man's story, floating in the dark
    const R = new Room(14, 58, 5); R.ztop = 8; R.bg = 0x140f1e; R.nowater = true;
    const isl = (cy, rx, ry, z, m) => R.each((x, y, k) => { const e = hyp((x - 7) / rx, (y - cy) / ry) + nz(x, y) * .5; if (e < 1) R.set(k, z - (e > .88 ? .25 : 0), m); });
    isl(6, 6, 6, .5, 'crack'); isl(21, 5.6, 5.6, .5, 'stone'); isl(36, 6, 6, .4, 'earth'); isl(51, 6.4, 6, .5, 'pale');
    // 1 the king's terrace
    for (let k = 0; k < 3; k++) R.rect(4.6 + k * .5, .8, 9.4 - k * .5, 3.6 - k * .7, .75 + k * .25, 'pale'); R.prop(() => { for (const a of [3, 11]) for (const b of [2, 5.6]) { cyl(a, b, .4, 3.2, .3, .26, C.brick, MAT.brick.s, 14); box(a, b, 3.2, .8, .8, .25, 0, C.stone, MAT.stone.s); } box(7, 1.2, 1.2, 1.5, .5, 2, 0, C.gold, null); });
    // 2 the foundry
    R.prop(() => { box(7, 17.4, .5, 2.6, 1.6, 2.2, 0, C.brick, MAT.brick.s); quad([6.2, 18.22, .6], [7.8, 18.22, .6], [7.8, 18.22, 1.8], [6.2, 18.22, 1.8], C.glow, null, [0, 1, 0]); cap([7, 17.2, 2.7], [7, 17.2, 4.2], .4, .3, C.brick, MAT.brick.s); box(9.6, 21.2, .5, .7, .5, .6, 0, C.steel, null); });
    // 3 a village on the water's edge
    R.each((x, y, k) => { if (y > 38.4 && y < 46 && R.H[k] > -2.9) R.set(k, -.6, 'mud'); }); R.nowater = false; R.lev = [-99, .12]; R.lg = .12; R.each((x, y, k) => { if (y > 38.4 && y < 44 && R.H[k] > -2.9) R.B[k] = 1; });
    R.prop(() => { const wv = MAT.weave.s; box(4.6, 33.4, .4, 2.6, 2.4, 1.5, 0, C.coir, wv); const a = [3, 31.9, 1.9], b = [6.2, 31.9, 1.9], c = [6.2, 34.9, 1.9], e = [3, 34.9, 1.9], t = [4.6, 33.4, 3.4], rf = (X, Y, Z, v, d) => pick(C.reed, v + (hash(floor((X - Y) * 9), floor(Z * 6)) - .5) * .4, d); tri(b, c, t, C.reed, rf); tri(c, e, t, C.reed, rf); quad([4.2, 34.62, .4], [5, 34.62, .4], [5, 34.62, 1.5], [4.2, 34.62, 1.5], C.dark, null, [0, 1, 0]); });
    pTree(R, 10.4, 32.4, .4, .7, { seed: 6, n: 14 }); pTuft(R, 9, 37.6, .4, 7, C.reed, 1); pTuft(R, 3.4, 37.8, .4, 7, C.reed, 1.1);
    // 4 three locks
    R.prop(() => { for (const x of [3.4, 7, 10.6]) { cyl(x, 48.6, .5, .85, 1.1, 1.1, C.stone, MAT.stone.s, 18); } for (const s of [-1, 1]) cap([7 + s * .7, 48.6, .8], [7 + s * .7, 48.6, 2.9], .08, .08, C.gold); cap([6.3, 48.6, 2.9], [7.7, 48.6, 2.9], .08, .08, C.gold); quad([6.4, 48.6, .95], [7.6, 48.6, .95], [7.6, 48.6, 2.8], [6.4, 48.6, 2.8], C.white, null, [.2, .9, .3]); for (const s of [-1, 1]) cap([10.6 + s * .9, 48.6, .8], [10.6 + s * .7, 48.6, 3.1], .08, .08, C.wood); cap([9.8, 48.6, 3.1], [11.4, 48.6, 3.1], .09, .09, C.wood); ell([10.6, 48.6, 2.2], AX, AY, AZ, .5, .5, .65, C.brass); ell([10.6, 48.6, 1.65], AX, AY, AZ, .62, .62, .12, C.brass); });
    return R; },
  DEEP() { // the lake bed
    const R = new Room(18, 18, 5); R.ztop = 7; R.bg = 0x0a1c26; R.nowater = true; R.each((x, y, k) => { const e = hyp(x - 9, y - 9) / 12 + nz(x, y) * .3; if (e < 1) R.set(k, floor(fbm(x * .3, y * .3) * 4) * .3, vn(x, y) > .6 ? 'stone' : 'mud'); });
    for (let k = 0; k < 26; k++) { const a = hash(k, 2) * TAU, q = 3.5 + hash(k, 5) * 6; pTuft(R, 9 + Math.cos(a) * q, 9 + Math.sin(a) * q, R.hAt(9 + Math.cos(a) * q, 9 + Math.sin(a) * q), 8, C.leaf, 1.6 + hash(k, 8)); } pRock(R, 4, 12, .4, 1.4, 3); pRock(R, 14, 6, .4, 1.6, 6); pRock(R, 13, 13.5, .3, 1.2, 9); return R; },
  ROCK() { // the red rock in the east
    const R = new Room(30, 30, 5); R.ztop = 13; R.flow = [0, -.6]; R.each((x, y, k) => { const d = min(x, 30 - x, y, 30 - y) + nz(x, y) * 5; let z = d > -1 ? .3 : -.4, m = 'earth'; if (fbm(x * .4, y * .4) > .52) m = 'grass'; const e = hyp((x - 9) / 5.6, (y - 10) / 7) + nz(x * 1.6, y * 1.6) * .28; if (e < 1.25) { z = 1; m = 'grass'; } if (e < 1.1) z = 2.2; if (e < 1) { z = 8.6 + floor(nz(x, y) * 4) * .4; m = 'grass'; } if (e < .5) z = 9.4; if (x > 17.4 && x < 19.6 && y > -3) { z = .45; m = 'stone'; } if (d > -1.6) R.set(k, z, m); });
    MAT.rockS = MAT.rockS || 1; R.rockSide = true; R.prop(() => { box(9, 9, 9.6, 3.4, 4.4, .8, 0, C.brick, MAT.brick.s); box(9, 9, 10.4, 2, 2.6, .8, 0, C.brick, MAT.brick.s); }); for (let k = 0; k < 16; k++) { const a = 1 + hash(k, 2) * 28, b = 14 + hash(k, 7) * 15; if ((a < 16.3 || a > 25) && hyp((a - 9) / 7, (b - 10) / 8.6) > 1.1) pTree(R, a, b, .3, .5 + hash(k, 4) * .2, { seed: k + 60, n: 10 }); } return R; },
});
// a fence panel that can swing open during play
function pFenceLive(R, x0, y0, x1, y1, open) { const c = R.seg(x0, y0, x1, y1, .12); c.tall = true; c.off = open; return { c, open, k: open ? 1 : 0, x0, y0, x1, y1 }; }
