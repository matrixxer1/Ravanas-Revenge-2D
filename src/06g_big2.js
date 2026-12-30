// ===== Region 2 at full size: a palace laid around a red rock. The old plans sit inside the new ground, so every old position still holds =====
// rock rises behind the floors, but never so high that it covers ground someone could stand on
function crags(R, o = {}) { const H0 = R.H.slice(), nx = R.nx, ny = R.ny, S0 = R.S.slice(), fl = (i, j) => i >= 0 && j >= 0 && i < nx && j < ny && H0[j * nx + i] > -2.9 && !S0[j * nx + i], at = (i, j) => fl(i, j) ? H0[j * nx + i] : -9, hi = o.hi || 3.4, m = o.m || 'rock';
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { if (H0[j * nx + i] > -2.9) continue; const x = i / 2 + .25 - R.mx, y = j / 2 + .25 - R.my; if (o.skip && o.skip(x, y)) continue; let far = -9, fd = 99, near = -9, nd = 99; for (let r = 1; r <= 8; r++) for (const [a, b] of [[r, 0], [0, r], [r, r], [r, r >> 1], [r >> 1, r]]) { const h = at(i + a, j + b); if (h > -9 && r < fd) { far = h; fd = r; } if (r <= 4) { const g = at(i - a, j - b); if (g > -9 && r < nd) { near = g; nd = r; } } }
    if (far < -8 && near < -8) continue; const n = fbm(x * .6 + 3, y * .6 + 8); let z = near > -8 && (far < -8 || nd <= fd) ? near + (nd < 2 ? .42 : .2 - nd * .5) * (.7 + n * .7) : far + hi * (.45 + n * .95) * (fd < 2 ? .75 : 1); for (let t = 1; t <= 15; t++) { const h = at(i - t, j - t); for (const g of [h, at(i - t, j - t + 1), at(i - t + 1, j - t)]) if (g > -9) z = min(z, g + .408 * t + .18); } if (z < -2.6) continue; R.set(j * nx + i, z, m); R.S[j * nx + i] = 1; } }
const behind = (R, x, y) => [1.5, 2.5, 3.5, 4.5, 5.5, 6.5].some(d => R.onLand(x - d, y - d) || R.onLand(x - d - 1.2, y - d + 1.2) || R.onLand(x - d + 1.2, y - d - 1.2)); // would something tall here hide open ground?
const wetFill = (R, b, inW, z, wild) => R.each((x, y, k) => { if (inW(x, y)) { if (R.H[k] < R.lev[b] - .05) { if (R.H[k] < -2.9) R.set(k, z, 'mud'); R.B[k] = b; } } else if (R.H[k] < -2.9 && wild) { const w = wild(x, y); if (w) R.set(k, w[0], w[1]); } });
const pSlit = (R, x, y, z, dir, s = 1) => { const [a, b] = DIR8(dir); R.prop(() => { box(x - a * .35, y - b * .35, z, .8 * s, .8 * s, 2.5 * s, 0, C.rock, MAT.rock.s); box(x - a * .35, y - b * .35, z + 2.5 * s, 1.0 * s, 1.0 * s, .18, 0, C.sand, MAT.pave.s); for (let k = 0; k < 8; k++) { const q = k / 8 * TAU; ball(x + a * .06 + b * Math.cos(q) * .2, y + b * .06 - a * Math.cos(q) * .2, z + 1.45 + Math.sin(q) * .2, .06, C.gold); } ball(x + a * .05, y + b * .05, z + 1.45, .15, C.glow); }); R.col(x - a * .35, y - b * .35, .55 * s); };
Object.assign(BIG, {
  B1: { ext: [34, 5, 26, 38], water: .06, green: 0, rim: (x, y) => x > 26 && y < 19 || x < -21 && y > 37 ? 'crag' : y > 37.4 && x < 20 ? 'court' : 'garden',
    walk: [
      { r: [1, 60.5, 17, 70.5], z: .3, m: 'pave', flat: 1 }, { r: [6.4, 50, 11.6, 61], z: .3, m: 'brick', flat: 1 }, { r: [-1, 38.4, 19.8, 51], z: .3, m: 'pave', flat: 1 }, { r: [6.6, 36.8, 11.4, 39], z: .3, m: 'brick', flat: 1 }, // forecourt, causeway, gate court
      { p: [[16.2, 65], [22, 62.6], [25.6, 61.6]], w: 1.6, z: .3, m: 'sand' }, { o: [29.5, 61.4, 5.4, 4.8], z: .3, m: 'sand' }, // the old dove house
      { p: [[-.4, 44.4], [-7, 41.4], [-11, 35.8]], w: 1.8, z: .3, m: 'sand' }, { r: [-25, 17.6, -5, 36.4], z: .3, m: 'sand', flat: 1 }, { r: [-5.6, 24.2, -.4, 28], z: .3, m: 'pave', flat: 1 }, // the servants' yard
      { p: [[-12.4, 18.6, .3], [-12.4, 9.0, .55]], w: 1.7, m: 'sand' }, { o: [-14, 1.4, 9.4, 8.2], z: .55, m: 'grass' }, { p: [[-5.8, 3.6, .55], [-.3, 3.6, .3]], w: 1.6, m: 'pave' }, // the beast garden
      { p: [[-22.6, 35.2], [-27, 40.6]], w: 1.9, z: .3, m: 'sand' }, { o: [-28.4, 45.4, 5.8, 5.4], z: .3, m: 'pave' }, // the cistern
      { p: [[20.2, 3.7], [26.4, 3.6], [30, 5.2]], w: 1.8, z: .3, m: 'pave' }, { o: [35.2, 8.4, 8.8, 8.2], z: .3, m: 'sand' }, // the boulder garden
      { p: [[36, 15.4], [35.4, 20.4], [33.4, 25]], w: 1.8, z: .3, m: 'pave' }, { r: [25.4, 24.4, 41.5, 36.6], z: .3, m: 'pave', flat: 1 }, { r: [20.2, 28.8, 25.8, 32.8], z: .3, m: 'pave', flat: 1 }, // the lake terrace and its short way home
      { r: [32.4, 36.2, 36.5, 39.1], z: .3, m: 'pave', flat: 1 }, { o: [42, 47.4, 5, 4.6], z: .3, m: 'pave' }, { r: [39.4, 42.4, 43.4, 46], z: .3, m: 'pave', flat: 1 }, // the landing and the summer island
    ],
    noRim: (x, y) => (y > 50.6 && y < 60 && x > 5 && x < 13) || (x > 31 && x < 38 && y > 36.8 && y < 40) || (x > 19.6 && x < 26.6 && y > 28 && y < 33.6) || (x > -6 && x < 0 && y > 23.6 && y < 28.6) || (x > 5 && x < 13 && y > 36 && y < 39.6),
    dress(R, F) {
      const lake = (x, y) => hyp((x - 41) / 14, (y - 47) / 11.4) + (fbm(x * .3, y * .3) - .5) * .16 < 1, moat = (x, y) => y > 51.4 + fbm(x * .2, 3) * .8 && y < 59.6 - fbm(x * .2, 8) * .8 && x < 25; wetFill(R, 2, (x, y) => (lake(x, y) || moat(x, y)) && !(x < 21 && x > -1.4 && y < 38), -1.3, (x, y) => x > 19 && y > 37 && lake(x - 1, y - 1) ? null : y < -8.6 + nz(x, y) * 1.4 ? [5 + nz(x * 1.7, y * 1.7) * 3 - (y + 8) * .2, 'rock'] : [.2, 'grass']); R.each((x, y, k) => { if (y < -7.4 && R.H[k] > 1.5) R.S[k] = 1; });
      // gate towers and the causeway
      for (const x of [4.6, 13.4]) { R.prop(() => { box(x, 50.2, .3, 1.7, 1.3, 1.9, 0, C.sand, MAT.pave.s); box(x, 50.2, 2.2, 2.1, 1.7, .2, 0, C.crim, null); box(x, 50.2, 2.4, 1.3, 1.0, .5, 0, C.sand, MAT.pave.s); ell([x, 50.2, 2.9], AX, AY, AZ, .52, .44, .5, C.gold); cap([x, 50.2, 3.3], [x, 50.2, 3.8], .07, .015, C.gold); }); R.col(x, 50.2, 1.1); pLion(R, x, 48.0, .3, 1.57, .9); } for (const x of [6.0, 12.0]) fence(R, [[x, 51.2], [x, 60.2]], 'kerb', { ramp: C.sand, h: .5 }); for (const x of [2.4, 15.6]) pBan(R, x, 50.4, .3, 3.8); pMoon(R, 9, 50.6, .3, 1.9, 1.57);
      // forecourt: palanquin rest, banners, a mirror that sees who comes in
      for (const [x, y] of [[2.2, 61.6], [15.8, 61.6], [2.2, 69.4], [15.8, 69.4]]) pBan(R, x, y, .3, 3.6); pUrn(R, 4.4, 61.6, .3, 1); pUrn(R, 13.4, 61.6, .3, 1); pFrame(R, 1.9, 65.4, .3, 2.0, 2.7); pTopi(R, 3.0, 63.2, .3, 1, 1); pTopi(R, 3.0, 67.8, .3, 1, 1);
      // gate court
      pInlay(R, 3.4, 41.2, 14.6, 47.2, .3); pInlay(R, 4.2, 62.6, 14, 68.6, .3, C.pea, C.pale); pInlay(R, 30.8, 26.4, 38.2, 34.4, .3);
      for (const [a, b] of [[2, 40.4], [16.8, 40.4], [2, 47.4], [16.8, 47.4]]) pBowl(R, a, b, .3, .9); pHedge(R, .2, 43.2, .2, 48.8, .3); pHedge(R, 18.6, 42, 18.6, 48.6, .3); for (const x of [4.6, 13.4]) pTopi(R, x, 39.4, .3, 1.1, 1);
      // servants' yard: a kitchen that never cools, washing, a store and the place where they are counted
      pPavl(R, -20.2, 22.6, 5.0, 3.6, { h: 2.4 }); pHearth(R, -21.0, 21.4, .3); pWork(R, -18.4, 23.6, .3, 1.57, 'cup'); pHall(R, -8.0, 20.4, { w: 3.2, l: 3.6, door: 'w' }); pHall(R, -22.6, 30.6, { w: 3.0, l: 4.6, door: 's' }); pLine(R, -16.8, 18.8, -11.6, 18.8, .3, [C.white, C.crim, C.white]); pLine(R, -17.4, 20.6, -13.6, 20.6, .3, [C.crim, C.white]);
      R.rect(-16.6, 27.6, -11.4, 30.6, .55, 'pave'); R.rect(-16.1, 28.1, -11.9, 30.1, -.35, 'tile', { body: 1 }); for (const [a, b, s] of [[-17.6, 24.8, 1.1], [-16.8, 25.6, .9], [-22.8, 24.8, 1.1], [-9.6, 23.4, 1], [-10.4, 29.8, 1]]) pUrn(R, a, b, .3, s, C.clay); for (const [a, b, f] of [[-18.2, 20.4, C.reed], [-17.6, 20.0, C.cream], [-22.6, 23.4, C.leaf], [-10.8, 31.2, C.white], [-10.2, 27.4, C.crim]]) pBask(R, a, b, .3, 1.1, f); R.prop(() => { cyl(-20.6, 26.2, .3, .75, .26, .32, C.wood, null, 14); }); R.col(-20.6, 26.2, .34); for (const [a, b] of [[-6.4, 34.8], [-24, 18.6], [-6.4, 29.4]]) pTopi(R, a, b, .3, 1); pBan(R, -13.4, 34.6, .3, 3.2);
      // beast garden
      for (const [a, b, s] of [[-19.6, -2.6, .85], [-8.6, -3.4, .8], [-20.4, 5.8, .75]]) pTree(R, a, b, .55, s, { seed: floor(-a * 3), n: 20 }); pBowl(R, -14.4, 1.2, .55, 1.2); pHedge(R, -19.4, 1.0, -16.8, -1.8, .55); pHedge(R, -11.8, -2.4, -9.6, .4, .55); pHedge(R, -11.0, 5.0, -13.0, 7.0, .55, .7); for (const [a, b] of [[-17.4, 5.8], [-10.4, 2.0], [-14.6, -4.6]]) pTopi(R, a, b, .55, 1, 1); pBask(R, -12.0, 2.8, .55, 1.1, C.leaf); pBask(R, -16.6, 3.2, .55, 1, C.rose); pLotus(R, -14.4, 1.2, 1.4, 4, 1, 3);
      // the cistern
      R.rect(-31.4, 43.8, -27.8, 47.2, .62, 'pave'); R.rect(-30.8, 44.4, -28.4, 46.6, -.45, 'tile', { body: 1 }); for (const [a, b] of [[-25.2, 43.0], [-26.0, 48.6]]) pUrn(R, a, b, .3, 1.1, C.clay); pCart(R, -24.6, 46.6, .3, 1.8); pBoul(R, -33.0, 41.2, .3, 1.0, 4);
      // dove house, broken
      R.prop(() => { cyl(29.2, 58.2, .3, 2.5, 1.15, 1.0, C.sand, MAT.pave.s, 20); for (let k = 0; k < 9; k++) { const a = -.6 + k * .28; for (const z of [1.0, 1.6, 2.2]) ball(29.2 + Math.cos(a) * 1.05, 58.2 + Math.sin(a) * 1.05, z, .13, C.dark); } }); R.col(29.2, 58.2, 1.2); pBlock(R, 32.6, 64.0, .3, 1.4, .7, .5, .5); pBlock(R, 26.4, 64.2, .3, 1.0, .7, .4, 1.2);
      // boulder garden: steps cut into red stones, a slit of noon light, and the bronze gate it opens
      for (const [a, b, s, d] of [[29.6, 9.6, 1.25, 1], [39.4, 2.8, 1.35, 2], [32.8, 14.2, 1.1, 5], [40.2, 13.4, 1.15, 4], [30.4, 1.6, 1.0, 6]]) pBoul(R, a, b, .3, s, d); pSlit(R, 43.6, 9.0, .3, 4); pBan(R, 33.0, 20.2, .3, 3.0); pStone(R, 37.4, 17.6, .3, .8);
      // lake terrace, island
      for (const [a, b] of [[27, 26], [39.8, 26], [27, 35], [39.8, 35]]) pUrn(R, a, b, .3, 1.1); pPavl(R, 29.0, 29.6, 3.0, 3.0, { h: 2.4, two: 1 }); pFrame(R, 26.2, 31.0, .3, 2.0, 2.7); pHedge(R, 30.8, 25.2, 32.0, 25.2, .3); pHedge(R, 36, 25.2, 38.4, 25.2, .3); pTopi(R, 38.6, 30.6, .3, 1.2, 1); for (const x of [32.0, 36.9]) pBan(R, x, 36.0, .3, 3.0); pPavl(R, 42.2, 46.8, 3.4, 3.4, { h: 2.5, two: 1 }); pTopi(R, 39.4, 50.0, .3, .9, 1); pTopi(R, 45.4, 45.2, .3, .9, 1); pLotus(R, 36, 50, .06, 9, 3, 3); pLotus(R, 47.4, 41.6, .06, 9, 2, 5); pLotus(R, 40, 40.6, .06, 7, 2, 8); for (const [a, b] of [[-4, 55], [3, 54], [14.6, 56], [20, 54.4], [-14, 56]]) pLotus(R, a, b, .06, 9, 2, floor(abs(a) + b));
      for (const [a, b, h, s] of [[-17, 38.6, 5.2, 101], [22.6, 40, 5, 102], [21.8, 57.4, 5.2, 103], [-3.4, 64, 5.2, 104], [24, 14, 5, 105], [47, 24, 5.2, 106], [-27, 24, 5.4, 107], [20.6, 69, 5, 108], [46.6, 58, 5.2, 109], [-27.6, 10, 5.2, 110]]) if (!behind(R, a, b)) pPalm(R, a, b, max(.2, R.hAt(a, b)), h, s);
      scatter(R, 2.5, (x, y, z, c) => !c && z > .1 && z < 1.2 && !(x > -1.4 && x < 21 && y < 38), (x, y, z, n) => { const h = hash(n, 8); if (h > .86) { if (!behind(R, x, y)) pPalm(R, x, y, z, 4.6 + h, n); } else if (h > .52) pBush(R, x, y, z, 1 + h * .5, n); else if (h > .34) pTopi(R, x, y, z, .8 + h * .4, n & 1); else if (h > .2) pTuft(R, x, y, z, 8, C.grass, .7); });
    } },
  B2: { ext: [24, 24, 22, 42], rim: 'crag', noRim: () => true,
    walk: [
      { o: [22, 61, 5.6, 5.0], z: .3, m: 'rock' }, { p: [[21.4, 57], [19.8, 51], [21.2, 46]], w: 2.0, z: .3, m: 'rock' }, { o: [33, 46.4, 10.6, 8.4], z: .3, m: 'sand' }, { r: [42, 47.4, 47.4, 51.4], z: .3, m: 'sand', flat: 1 }, // the landing under the rock, the quarry
      { p: [[21.4, 47], [20.6, 38], [21, 27.4]], w: 2.2, z: .3, m: 'rock' }, { o: [20.6, 38, 4.4, 4.4], z: .3, m: 'rock' }, // the arch of boulders
      { p: [[37.6, 39.6], [40.4, 33], [39.6, 25.4], [37.8, 19]], w: 1.9, z: .3, m: 'rock' }, { o: [40.4, 30.4, 4.8, 4.4], z: .3, m: 'rock' }, { o: [36.8, 14.4, 7.8, 6.8], z: .3, m: 'pave' }, { p: [[30.4, 13.4], [25.4, 12.6]], w: 1.8, z: .3, m: 'rock' }, // round by the painters' cave
      { p: [[4.4, 14.4, 2.7], [-3.4, 14.4, 2.7], [-8.8, 13.4, 3.3]], w: 1.8, m: 'rock' }, { o: [-15.4, 11.4, 7.4, 6.8], z: 3.3, m: 'pave' }, // the sentry terrace
      { p: [[6, -1.6, 2.7], [6.2, -7.6, 2.7], [9.4, -12.8, 3.3]], w: 1.9, m: 'pave' }, { o: [14.4, -17, 8.4, 6.4], z: 3.3, m: 'pave' }, { r: [19.6, -15.6, 22, -12.4], z: 3.3, m: 'pave', flat: 1 }, { r: [26, -14, 32.6, -8], z: 3.3, m: 'pave', flat: 1 }, // the upper garden and the pillar nobody can reach
    ],
    dress(R, F) {
      crags(R, { hi: 3.6 });
      // landing
      pBoul(R, 26.2, 58.0, .3, 1.2, 3); pBan(R, 18.2, 63.4, .3, 3.2); pBan(R, 24.6, 64.6, .3, 3.2); pUrn(R, 18.4, 59.2, .3, 1.1);
      // quarry: blocks waiting for a staircase that is already finished
      for (const [a, b, w, l, h, q] of [[28.4, 41.6, 1.6, 1.0, .8, .2], [30.4, 40.8, 1.4, 1.0, .8, .1], [29.2, 40.6, 1.2, .9, 1.5, .15], [36.6, 40.8, 1.6, 1.1, .8, 1.4], [39.0, 43.2, 1.4, 1.0, .8, 1.2], [38.4, 51.6, 1.7, 1.1, .8, .4], [27.2, 50.6, 1.5, 1.0, .8, .8]]) pBlock(R, a, b, .3, w, l, h, q); R.prop(() => { for (const [a, b] of [[33.6, 39.4], [35.4, 39.2]]) { cap([a, b, .3], [a + .2, b + .3, 4.2], .08, .06, C.wood); } cap([33.7, 39.6, 4.1], [35.5, 39.4, 4.1], .07, .07, C.wood); cap([34.6, 39.5, 4.1], [34.6, 39.7, 1.6], .025, .025, C.coir); box(34.6, 39.7, .95, .9, .7, .62, .2, C.sand, null); }); R.col(33.6, 39.4, .15); R.col(35.4, 39.2, .15); R.col(34.6, 39.7, .6); pCart(R, 30.6, 52.0, .3, .3, 'brick'); pWork(R, 25.4, 46.6, .3, 1.57, 'cup'); pBask(R, 32.0, 43.0, .3, 1.1, C.sand); pBask(R, 36.4, 49.6, .3, 1.1, C.sand); pPavl(R, 33.4, 52.8, 3.4, 2.4, { h: 2.0, nofloor: 1 }); pCrack(R, 42.8, 47.5, 42.8, 51.3, { flag: 'cutB2', z: .3, h: 1.7, ramp: C.rock, mat: MAT.rock.s, say: 'The rockfall gives way. Someone is coughing in the dust behind it.' });
      // arch
      pBoul(R, 16.6, 39.4, .3, 1.5, 2); pBoul(R, 24.4, 34.4, .3, 1.2, 5); R.prop(() => ell([15.8, 33.8, 2.6], ...rotA(.6), 2.2, 1.7, 1.6, C.rock, BOULM)); pBan(R, 23.4, 44.4, .3, 3.2);
      // painters' cave: two walls of plaster with women half drawn
      for (const [y0, y1] of [[8.4, 11.4], [16.6, 19.8]]) { R.rect(29.6, y0, 30.6, y1, 3.5, 'plaster', { solid: 1 }); R.rect(29.6, y0 - .2, 30.6, y0 + .3, 3.8, 'rock', { solid: 1 }); } pWork(R, 33.6, 9.8, .3, 1.2, 'paint'); pWork(R, 34.4, 17.6, .3, 1.9, 'paint'); for (const [a, b, r] of [[33.4, 12.0, C.crim], [35.4, 8.6, C.gold], [33.2, 15.8, C.leaf], [39.2, 9.6, C.white]]) pBask(R, a, b, .3, .9, r); pHearth(R, 40.6, 9.4, .3); pLog(R, 39.8, 17.6, .3, .8, 1.6); pUrn(R, 42.6, 12.4, .3, 1);
      // sentry terrace
      pInlay(R, -18.6, 7.2, -11.2, 14.0, 3.3); pInlay(R, 10.4, -20.0, 18.6, -13.8, 3.3); pInlay(R, 33.0, 11.6, 40.0, 16.6, .3, C.pea, C.pale);
      pSlit(R, -17.5, 5.0, 3.3, 2); pPavl(R, -19.6, 12.4, 2.6, 3.0, { h: 2.2 }); pBan(R, -11.4, 6.6, 3.3, 3.2); pBan(R, -9.8, 9.2, 3.3, 3.2); pUrn(R, -12.6, 6.2, 3.3, 1); pBlock(R, -14.6, 17.2, 3.3, 1.8, .7, .6);
      // upper garden
      pBowl(R, 12.2, -17.4, 3.3, 1.2); for (const [a, b] of [[9.2, -19.6], [15.8, -13.0], [19.6, -18.8]]) pTopi(R, a, b, 3.3, 1.1, 1); pLion(R, 16.8, -21.6, 3.3, 1.2, 1); pLion(R, 21.0, -20.0, 3.3, 1.9, 1); pHedge(R, 8.0, -15.4, 9.8, -13.8, 3.3); pBan(R, 13.6, -21.8, 3.3, 3.4); pPavl(R, 29.8, -11.2, 3.0, 3.0, { h: 2.4, two: 1 });
      for (let k = 0; k < 26; k++) { const a = hash(k, 2), b = hash(k, 5), P = [[18, 60], [30, 50], [20, 42], [40, 27], [-15, 10], [14, -18], [36, 14]][k % 7], x = P[0] + (a - .5) * 11, y = P[1] + (b - .5) * 9, z = R.hAt(x, y); if (z > 0 && z < 3.6 && !R.S[R.ci(x, y)]) pTuft(R, x, y, z, 5, k & 1 ? C.grass : C.reed, .4); }
    } },
  B3: { ext: [6, 18, 34, 36], noRim: () => true,
    walk: [
      { r: [1.6, 51, 14, 63.4], z: .5, m: 'pave', flat: 1 }, { r: [1.6, 31, 8.2, 52], z: .5, m: 'pave', flat: 1 }, // stair court, painted gallery
      { p: [[13, 57], [19, 54.4], [22, 51]], w: 1.9, z: .5, m: 'sand' }, { o: [24, 46.4, 8.6, 6.8], z: .5, m: 'sand' }, { p: [[22, 40.6], [19, 34], [18, 26]], w: 1.9, z: .5, m: 'sand' }, // the broken terrace
      { r: [9.4, 9.4, 27, 26.6], z: .5, m: 'pave', flat: 1 }, { r: [5.4, 16.6, 10, 20.4], z: .5, m: 'pave', flat: 1 }, { r: [26.6, 15.6, 30.8, 20.4], z: .5, m: 'pave', flat: 1 }, { r: [30, 11.4, 41, 24.8], z: .5, m: 'pave', flat: 1 }, // the polishers' yard and the locked room
      { p: [[18, 10], [18, 4], [15.6, -1.4]], w: 1.9, z: .5, m: 'pave' }, { o: [14.6, -7, 8.0, 6.2], z: .5, m: 'sand' }, // the far terrace
    ],
    dress(R, F) {
      R.each((x, y, k) => { if (y >= 32 && y < 64 && x < 1.5 && x > -4.5) { const f = y < 51.4; R.set(k, x > .4 ? (f ? 4.5 : 3.4) : 5 + nz(x, y) * 2.6, x > .4 && f ? 'plaster' : 'rock'); R.S[k] = 1; } }); R.rect(.2, 31.9, 1.9, 32.6, 5, 'rock', { solid: 1 }); R.rect(.2, 51, 1.9, 51.8, 5, 'rock', { solid: 1 });
      crags(R, { hi: 3.2, skip: (x, y) => x < 1.6 && y > -1 });
      // painted clouds along the foot of the figures
      R.prop(() => { for (let k = 0; k < 40; k++) { const y = 33 + k * .46, r = .26 + hash(k, 3) * .22; ell([1.52, y, 1.32 + hash(k, 5) * .14], [1, 0, 0], AY, AZ, .03, r, r * .62, [C.cream, C.white, C.rose][k % 3], null); } for (const z of [.98, 4.34]) quad([1.53, 32.6, z], [1.53, 51, z], [1.53, 51, z + .12], [1.53, 32.6, z + .12], C.crim, null, [1, 0, 0]); });
      for (const y of [31.4, 36.6, 41.8, 51.6]) pRCol(R, 7.4, y, .5, 2.9, .15); fence(R, [[8.35, 32.6], [8.35, 50.6]], 'kerb', { ramp: C.sand, h: .5 });
      // stair court
      pSlit(R, 12.5, 62.4, .5, 6); for (const [a, b] of [[3.2, 53.0], [3.2, 62.2]]) pBan(R, a, b, .5, 3.4); pUrn(R, 2.8, 57.2, .5, 1.1); pLion(R, 3.4, 59.8, .5, 0, .85); pTopi(R, 5.4, 62.6, .5, 1, 1); fence(R, [[14.15, 63.5], [14.15, 59.4]], 'kerb', { ramp: C.sand, h: .45 }); fence(R, [[1.8, 63.55], [14.1, 63.55]], 'kerb', { ramp: C.sand, h: .45 });
      // broken terrace
      for (const [a, b, h] of [[19.4, 42.6, 2.4], [22.6, 40.9, 1.0], [27.4, 40.8, 2.6], [30.6, 44.0, 1.3]]) pRCol(R, a, b, .5, h, .19); pBlock(R, 28.6, 50.0, .5, 1.6, .7, .5, .6); pBlock(R, 19.0, 48.6, .5, 1.2, .8, .5, 1.1); pFrame(R, 17.0, 45.8, .5, 2.0, 2.6); pUrn(R, 25.2, 41.2, .5, 1);
      // polishers' yard
      pInlay(R, 13.6, 14.0, 26.0, 22.0, .5, C.pea, C.pale); pInlay(R, 31.6, 13.4, 39.6, 23.4, .5, C.crim, C.pale); pInlay(R, 3.0, 54.0, 11.6, 61.4, .5, C.crim, C.pale);
      pSlit(R, 10.4, 12, .5, 0); pPavl(R, 22.6, 12.2, 5.2, 3.0, { h: 2.3 }); pWork(R, 22.4, 12.0, .5, 0, 'mirror'); pWork(R, 12.6, 22.8, .5, 0, 'mirror'); pWork(R, 18.6, 23.6, .5, .3, 'gold'); pTopi(R, 11.4, 14.4, .5, 1, 1); pTopi(R, 11.4, 10.2, .5, 1, 1); for (const y of [23.0, 25.4]) pFrame(R, 10.6, y, .5, 1.6, 2.2); pLine(R, 19.4, 10.4, 19.4, 14.6, .5, [C.white, C.crim]); for (const [a, b, f] of [[24.8, 22.6, C.white], [15.8, 24.6, C.gold], [24.0, 24.8, C.cream]]) pBask(R, a, b, .5, 1.1, f); pUrn(R, 25.8, 10.6, .5, 1.1, C.clay); pBan(R, 26.0, 14.6, .5, 3.2); fence(R, [[27.15, 26.7], [27.15, 20.8]], 'kerb', { ramp: C.sand, h: .4 }); fence(R, [[20.6, 26.75], [27.1, 26.75]], 'kerb', { ramp: C.sand, h: .4 }); fence(R, [[9.5, 26.75], [15.6, 26.75]], 'kerb', { ramp: C.sand, h: .4 });
      // the locked room, open to the sky but not to the door
      for (const [a, b] of [[31.6, 13], [31.6, 23.4]]) pBan(R, a, b, .5, 3.2, C.dark); pWork(R, 34.0, 14.2, .5, 0, 'mirror'); pWork(R, 34.6, 21.8, .5, 0, 'mirror'); pWork(R, 38.6, 18.2, .5, 1.57, 'mirror'); pFrame(R, 30.9, 14.0, .5, 1.8, 2.5); pFrame(R, 30.9, 22.2, .5, 1.8, 2.5); R.prop(() => { for (let k = 0; k < 9; k++) { const a = 36 + hash(k, 2) * 3.4, b = 13 + hash(k, 4) * 10; quad([a, b, .52], [a + .4, b + .1, .53], [a + .3, b + .4, .53], [a - .05, b + .3, .52], C.glass); } }); pUrn(R, 40.0, 23.4, .5, 1); fence(R, [[41.15, 11.4], [41.15, 24.9], [30.4, 24.95]], 'kerb', { ramp: C.sand, h: .9 });
      // far terrace
      for (const [a, b, h] of [[8.8, -9.6, 2.6], [11.8, -12.2, 1.4], [18.0, -12.2, 2.4]]) pRCol(R, a, b, .5, h, .19); pBowl(R, 14.0, -9.6, .5, 1.1); pFrame(R, 7.6, -5.2, .5, 2.0, 2.6); pBlock(R, 20.0, -4.4, .5, 1.4, .8, .5, .4); pTopi(R, 20.6, -8.6, .5, 1, 1);
      for (let k = 0; k < 24; k++) { const P = [[24, 46], [14, -7], [20, 34], [8, 57]][k % 4], x = P[0] + (hash(k, 2) - .5) * 12, y = P[1] + (hash(k, 5) - .5) * 10, z = R.hAt(x, y); if (z > .4 && z < .6 && !R.S[R.ci(x, y)]) pTuft(R, x, y, z, 5, k & 1 ? C.grass : C.reed, .35); }
    } },
  B4: { ext: [4, 24, 24, 32], noRim: () => true,
    walk: [
      { o: [31, 46.4, 6.6, 5.4], z: .3, m: 'pave' }, { p: [[31, 42], [32.4, 35], [32, 28], [31.6, 22]], w: 2.1, z: .3, m: 'pave' }, { o: [32.4, 33.6, 4.6, 4.2], z: .3, m: 'pave' }, // up from the wall
      { o: [16.4, 37.6, 8.8, 7.2], z: .3, m: 'sand' }, { p: [[26.4, 45], [21.6, 42]], w: 1.9, z: .3, m: 'sand' }, { p: [[18.6, 31.8], [19.6, 26], [19.6, 21.8]], w: 1.5, z: .3, m: 'pave' }, // the lower kitchens
      { r: [23.4, -.6, 40, 23], z: .3, m: 'pave', flat: 1 }, { r: [20.6, 8, 24, 16], z: .3, m: 'pave', flat: 1 }, // the audience terrace, open to the claws
      { r: [29.6, -6.8, 34, 0], z: .3, m: 'pave', flat: 1 }, { r: [23, -21.6, 41, -6.2], z: .3, m: 'pave', flat: 1 }, // the hall of the dead king
      { r: [15.4, -8.6, 21, 1.6], z: .3, m: 'pave', flat: 1 }, { r: [-3.4, -10.6, 3.5, -4.6], z: 4.25, m: 'pave', flat: 1 }, // the foot of the hanging stair, and the shoulder of the lion
    ],
    dress(R, F) {
      crags(R, { hi: 3.0, skip: (x, y) => x < 15 && y > -4.8 && y < 30 && !(y > 24 && x > 4) });
      // the way up
      for (const [a, b] of [[27, 43.4], [35, 43.4]]) pLion(R, a, b, .3, 1.57, 1); pBan(R, 26.2, 47.4, .3, 3.4); pBan(R, 36.2, 47.6, .3, 3.4); pUrn(R, 28.9, 36.4, .3, 1); pUrn(R, 35.8, 31.2, .3, 1); pBlock(R, 29.6, 31.6, .3, 1.2, .8, .6, .6);
      // lower kitchens
      pPavl(R, 13.0, 34.6, 4.8, 3.4, { h: 2.3 }); pHearth(R, 12.4, 33.4, .3); pHearth(R, 17.6, 32.4, .3); pTable(R, 17.2, 38.4, .3, 1.0, 4.0, 2); pWork(R, 12.8, 36.0, .3, 0, 'cup'); pHall(R, 11.0, 40.4, { w: 2.8, l: 3.0, door: 's' }); for (const [a, b, f] of [[20.6, 35.4, C.leaf], [21.2, 36.2, C.rose], [15.0, 41.8, C.cream], [14.2, 42.4, C.reed]]) pBask(R, a, b, .3, 1.1, f); for (const [a, b] of [[22.8, 38.8], [22.2, 40.2], [9.8, 36.6]]) pUrn(R, a, b, .3, 1.1, C.clay); pLine(R, 14.8, 43.0, 19.4, 43.4, .3, [C.crim, C.white, C.crim]);
      // audience terrace
      pInlay(R, 26.2, 3.6, 38.8, 20.6, .3); pInlay(R, 27, 42.6, 35, 49.6, .3, C.pea, C.pale); pInlay(R, 26.0, -19.8, 39.4, -8.2, .3, C.pea, C.pale, 0);
      for (const y of [1.2, 6.4, 17.6, 21.8]) pRCol(R, 24.6, y, .3, 3.0, .2); for (const [a, b] of [[27.4, 2.0], [38.4, 2.0], [27.4, 21.4], [38.4, 21.4]]) pBowl(R, a, b, .3, 1.1); pLion(R, 25.0, 9.0, .3, 0, 1.15); pLion(R, 25.0, 15.0, .3, 0, 1.15); pMoon(R, 24.4, 12, .3, 2.4, 0); for (const [a, b] of [[29.0, 0.4], [35.0, .4]]) pBan(R, a, b, .3, 3.6); pUrn(R, 39.2, 7.8, .3, 1.1); pUrn(R, 39.2, 15.8, .3, 1.1); pBlock(R, 34.6, 11.6, .3, .9, 2.0, .7); fence(R, [[40.15, -.4], [40.15, 23.1], [34.6, 23.1]], 'kerb', { ramp: C.sand, h: .5 }); fence(R, [[29.4, 23.1], [23.6, 23.1]], 'kerb', { ramp: C.sand, h: .5 }); pSlit(R, 39.4, 19.2, .3, 4);
      // the hall: a feast laid every night for a man who cannot come
      pThrone(R, 24.6, -14, .3); pFrame(R, 24.0, -14, .8, 2.2, 3.0, 1); pTable(R, 30.4, -17.4, .3, 6.4, 1.1, 1); pTable(R, 30.4, -10.6, .3, 6.4, 1.1, 1); pTable(R, 37.6, -14, .3, 1.1, 4.4, 1); for (const [a, b] of [[24.6, -19.4], [29.2, -20.4], [34.0, -20.4], [38.8, -20.4], [24.6, -8.6]]) pRCol(R, a, b, .3, 3.2, .2); for (const [a, b] of [[26.6, -20.2], [31.6, -20.6], [36.4, -20.6]]) pBan(R, a, b, .3, 3.8); pUrn(R, 26.4, -8.0, .3, 1.1); pUrn(R, 39.8, -7.4, .3, 1.1); R.prop(() => quad([26.6, -14.8, .325], [36.4, -14.8, .325], [36.4, -13.2, .325], [26.6, -13.2, .325], C.crim, (X, Y, Z, v, d) => abs(Y + 14) > .68 ? pick(C.gold, v, d) : pick(C.crim, v - .05 + ((floor(X * 2) + floor(Y * 2)) & 1 ? .06 : -.04), d), [0, 0, 1])); fence(R, [[41.15, -21.4], [41.15, -6.1], [34.4, -6.1]], 'kerb', { ramp: C.sand, h: .5 }); fence(R, [[29.2, -6.1], [23.2, -6.1]], 'kerb', { ramp: C.sand, h: .5 });
      // foot of the hanging stair
      pUrn(R, 20.2, -7.4, .3, 1); pBan(R, 20.4, -1.2, .3, 3.2); pBan(R, 16.0, -4.8, .3, 3.2); pLion(R, -1.6, -9.2, 4.25, .6, .9); pTopi(R, 2.4, -9.8, 4.25, .9, 1);
      for (let k = 0; k < 20; k++) { const P = [[31, 46], [32, 33], [16, 38], [18, -4]][k % 4], x = P[0] + (hash(k, 2) - .5) * 11, y = P[1] + (hash(k, 5) - .5) * 9, z = R.hAt(x, y); if (z > .2 && z < .4 && !R.S[R.ci(x, y)]) pTuft(R, x, y, z, 5, k & 1 ? C.grass : C.reed, .35); }
    } },
});
