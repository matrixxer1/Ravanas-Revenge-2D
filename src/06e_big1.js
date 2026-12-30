// ===== Region 1 at full size. Each plan wraps new country round an old core, so every old position still holds =====
const scatter = (R, st, test, f) => { let n = 0; for (let x = -R.mx + 1; x < R.X1 - 1; x += st) for (let y = -R.my + 1; y < R.Y1 - 1; y += st) { const a = x + (hash(floor(x * 9), floor(y * 9)) - .5) * st * .9, b = y + (hash(floor(y * 7), floor(x * 5)) - .5) * st * .9, z = R.hAt(a, b); if (z < -2.5 || R.S[R.ci(a, b)]) continue; let c = 0; for (const [u, v] of [[0, 0], [.9, 0], [-.9, 0], [0, .9], [0, -.9]]) if (R.onLand(a + u, b + v) || (ZONE[R.id] && ZONE[R.id](a + u, b + v))) c = 1; if (test(a, b, z, c)) f(a, b, z, n++); } };
// a side way worth seeing: two stone-footed posts with cloth, set outside the walking width
const pGate = (R, x, y, yw, w, ramp = C.red) => { for (const s of [-1, 1]) { const a = x - Math.sin(yw) * s * w, c = y + Math.cos(yw) * s * w, z = max(R.hAt(a, c), -.2); R.prop(() => { box(a, c, z - .2, .42, .42, .5, yw, C.stone, MAT.stone.s); cap([a, c, z + .2], [a, c, z + 2.0], .075, .06, C.wood); ball(a, c, z + 2.06, .10, C.gold); }); R.col(a, c, .14); (R.flags = R.flags || []).push([a, c, z + 1.95, ramp]); } };
const PLK3 = [22.2, -11.0, 28.4, -7.8, .3, 'plank']; // the fallen plank walk that joins the two halves of the marsh
const BIG = {
  A1: { ext: [12, 36, 16, 8], green: 1, rim: 'green',
    walk: [
      { p: [[7.1, 2, 1.4], [7.1, -6, 1.4], [8.6, -13, 1.4], [8.2, -22, 1.4], [6.4, -29, 1.4], [6.6, -35, 1.4]], w: 1.75, z: 1.4 }, // the bund, running on east
      { o: [17.5, -17, 7.4, 8.4], z: .5 }, { p: [[8.8, -13.5, 1.4], [11.6, -13.8, .55], [13, -14, .5]], w: 1.35 }, // the village and its ramp
      { p: [[15, -10, .5], [14.6, -6.4, .3]], w: 1.2 }, { r: [9.7, -6.7, 20.6, 8.2], z: .22, m: 'grass' }, // the young rice
      { p: [[20, -1, .25], [23.4, .4, .4]], w: 1.4 }, { o: [26.2, 1.2, 4.0, 5.2], z: .4 }, // banana grove
      { o: [-10.0, -20.6, 5.4, 6.2], z: .4 }, { p: [[7.6, -20.2, 1.4], [5.4, -20.2, 1.4], [2.6, -20.2, .45], [1.0, -20.2, .45]], w: 2.0, m: 'pale', flat: 1 }, { p: [[1.6, -20.2, .45], [-7.4, -20.2, .45]], w: 1.45, m: 'plank', flat: 1 }, { p: [[-.6, -20.2, .45], [-.6, -15.2, .45]], w: 1.05, m: 'plankx', flat: 1 }, // the fishing pier, with broad steps down to it
      { o: [.8, -8.8, 4.2, 4.3], z: .45 }, { p: [[7.2, -9.4, 1.4], [5.6, -9.4, 1.4], [3.0, -9.2, .5]], w: 1.95, m: 'pale', flat: 1 }, // boat yard, with broad steps
      { o: [12.6, -28.6, 3.6, 3.2], z: 1.0 }, { p: [[7.2, -28, 1.4], [10.4, -28.4, 1.0]], w: 1.1 }, // under the banyan
      { p: [[8.0, 19.4, .5], [9.2, 22.6, .4], [13, 25, .4], [17, 24, .45]], w: 1.4 }, { o: [20.4, 23.8, 5.6, 5.0], z: .5 }, // the old shrine
    ],
    wild: (x, y, d, z) => (x > 9.4 || (y > 21 && x > 6)) && !(y > 8.4 && y < 20 && x < 20 && x < 13 + nz(x, y) * 5) && d > -3.4 - nz(x * 2, y * 2) * 4 ? [min(z, .55) - .08, 'grass'] : null,
    noRim: (x, y) => (x > 1.6 && x < 7.6 && y > -23.4 && y < -17) || (x > 2.4 && x < 7 && y > -12.4 && y < -6.2),
    dress(R, F) {
      pGate(R, 5.2, -20.2, 0, 2.35, C.teal); pGate(R, 5.3, -9.4, 0, 2.3, C.ochre);
      // the village: huts at the back so the green stays open
      pHut(R, 12.9, -20.6, { door: 's', w: 2.6, l: 3.2, sd: 1 }); pHut(R, 17.2, -23.6, { door: 'w', w: 3.4, l: 2.5, sd: 2, ramp: C.clay }); pHut(R, 22.0, -21.4, { door: 'w', w: 2.8, l: 2.6, sd: 3 });
      pFire(R, 17.2, -16.8, .5); pWell(R, 12.2, -16.4, .5); R.prop(() => { cyl(21, -15.4, .5, .95, .26, .32, C.wood, null, 14); }); R.col(21, -15.4, .34); pRack(R, 23.2, -17.6, .5, 1.2, 2.2, 'cloth'); pHay(R, 14.6, -10.8, .5, .8); pHay(R, 22.6, -11.6, .5, .9); pCart(R, 19.8, -9.9, .5, .5, 'sack');
      for (const [a, b, s] of [[14.6, -20.2, 1], [14.9, -19.6, .8], [16.3, -21.6, 1.1], [20.4, -20.2, .9], [18.3, -17.6, .8], [12.9, -15.2, 1]]) pPot(R, a, b, .5, s); for (const [a, b, f] of [[19.4, -21.8, C.reed], [19.9, -21.4, C.grass], [15.6, -17.4, C.steel], [22.2, -14.4, C.pale]]) pBask(R, a, b, .5, 1, f); pLog(R, 18.4, -15.6, .5, .3); pLog(R, 16.4, -18.2, .5, 1.9, 1.2);
      // fields
      pScare(R, 15.6, 1.4, .1, .6); pCrop(R, 10, -6.2, 12.4, -3.2, -.12); pCrop(R, 13.4, -1.6, 15.9, 2.6, -.12); pCrop(R, 17, -6.2, 19.4, -3, -.12); pCrop(R, 10, 3, 12.4, 7.2, -.12); pCrop(R, 17, 3.2, 19.2, 7, -.12);
      for (const [a, b, s] of [[24.6, -1.6, 1], [27.6, -.4, 1.1], [28, 2.6, .9], [25, 4.6, 1.05], [27.2, 4.4, .8]]) pBanana(R, a, b, .4, s, a | 0);
      // fishing pier and its island
      for (let k = 0; k < 6; k++) { pPost(R, .4 - k * 1.7, -21.85, -1, 1.75, .07); pPost(R, .4 - k * 1.7, -18.55, -1, 1.75, .07); } for (const b of [-17.4, -15.0]) { pPost(R, -1.85, b, -1, 1.7, .07); pPost(R, .65, b, -1, 1.7, .07); } pRack(R, -9.0, -25.4, .4, .2, 1.9); pRack(R, -10.4, -15.8, .4, .1, 1.7); pShed(R, -13.4, -22.4, 1.8, 2.2); pBask(R, -12.0, -24.0, .4, 1.1, C.steel); pBask(R, -.1, -15.5, .45, 1, C.steel); pPot(R, -7.6, -16.6, .4);
      // boat yard
      R.prop(() => { canoe(-.6, -8.9, .55, .25, 3.8, 0, .1); for (let k = 0; k < 5; k++) box(2.3, -5.5 + k * .02, .45 + k * .08, 1.8 - k * .1, .5, .07, .2, C.wood, plankMf(.2)); }); for (const k of [-1, 0, 1]) R.col(-.6 + Math.cos(.25) * k * 1.1, -8.9 + Math.sin(.25) * k * 1.1, .46); R.seg(1.6, -5.6, 3.0, -5.4, .3); pLog(R, -1.6, -5.6, .45, .9, 1.6);
      // banyan, shrine
      pTree(R, 13.9, -30.4, 1.0, 1.05, { seed: 31, n: 26, h: 4.6, sp: 2.8 }); pLog(R, 11.6, -29.8, 1, .1, 1.5, .2); pStupa(R, 21.8, 22.2, .5, 1.05); for (const [a, b, r] of [[18.6, 19.6, C.red], [24.8, 25.6, C.gold], [18.0, 27.6, C.white]]) pFlag(R, a, b, .5, 2.6, r); pStone(R, 14.6, 22.6, .4, .8); pStone(R, 10.6, 22.0, .4, .7);
      pStone(R, 5.5, -26, 1.4, .8); pStone(R, 9.6, -17.2, 1.4, .7);
      for (const [a, b, h, s] of [[10.3, -9.2, 5.2, 2], [11, -24, 5.6, 3], [24.8, -13.6, 5, 4], [25.2, -18.6, 5.6, 5], [23, -26, 5.2, 6], [13.2, 21.8, 5, 7], [-14.8, -18.6, 4.6, 8], [-7.0, -25.6, 5, 9], [2.4, -13.6, 5, 10], [22.4, 10, 5.2, 11], [28.6, -4, 5, 12], [9.8, -32.6, 5.4, 13], [15.6, 28.4, 5.2, 14]]) pPalm(R, a, b, max(.2, R.hAt(a, b)), h, s);
      scatter(R, 2.5, (x, y, z, c) => !c && z > .2 && z < 1.2, (x, y, z, n) => { const h = hash(n, 8); if (h > .82 && x < 24) pPalm(R, x, y, z, 4.6 + h, n); else if (h > .5) pBush(R, x, y, z, 1 + h * .5, n); else if (h > .3) pTuft(R, x, y, z, 8, C.grass, .7); else if (h > .2) pBanana(R, x, y, z, .9, n); });
      scatter(R, 1.7, (x, y, z, c) => c && z > .2 && !(x > 9.5 && y > -7 && y < 9), (x, y, z, n) => { if (hash(n, 6) > .55) pTuft(R, x, y, z, 4, C.grass, .28); });
      for (const [a, b, n, q] of [[-3, -12, 9, 2], [-7, -13, 11, 3], [2, -15, 8, 2], [-10, -14, 9, 2], [3, -25, 10, 3], [-2, -27, 11, 3], [-7, -30, 9, 2], [1, -33, 10, 3], [-5, -4, 9, 2], [13, 13.6, 10, 3], [15, 17, 9, 2], [3, 26, 11, 3]]) pLotus(R, a, b, 0, n, q, floor(a * 3 + b));
      R.meadow = 1;
    } },
  A2: { ext: [18, 16, 18, 32], green: 1, rim: (x, y) => x > 15 && y > 31 && y < 52 ? hash(floor(x), floor(y)) > .5 ? 'brick' : 'green' : 'green',
    walk: [
      { o: [10, 51.4, 3.6, 3.8], z: .6 }, { p: [[10, 52], [11.6, 45], [9.2, 38], [8.6, 31], [9, 25]], w: 1.6, z: .6 }, // the works road
      { o: [24, 41, 7.8, 7.2], z: .6 }, { p: [[11.2, 43.6], [18, 42]], w: 1.5, z: .6 }, // the brickyard
      { o: [-6.4, 37.4, 6.6, 6.2], z: .6 }, { p: [[8.8, 36], [0, 36.6]], w: 1.4, z: .6 }, { p: [[-10.0, 39.4], [-14.4, 45.6]], w: 2.0, z: .6 }, { o: [-15.4, 47.2, 4.6, 4.2], z: .6 }, // the canal gang, and their store
      { o: [13.2, 31.2, 3.3, 3.2], z: .6 }, // the works camp, with its lamp
      { p: [[25.4, 35], [28.2, 28], [28.6, 20], [27.6, 14]], w: 1.25, z: .6 }, { o: [27.4, 14, 4.6, 2.9], z: .6 }, // a track to the foot of the south wall
      { p: [[28.4, 41.0], [31.0, 45.6], [32.8, 49.8]], w: 1.75, z: .6 }, { o: [33.4, 51.4, 3.8, 3.6], z: .6 }, // behind the kilns
      { r: [26.2, 6.8, 28.8, 12], z: .6, m: 'brick', flat: 1 }, { r: [26.6, 4.6, 28.4, 7.4], z: .5, m: 'stone' }, { o: [27.5, -.6, 6.4, 5.9], z: .22, m: 'stone', flat: 1 }, // the dry sluice behind the wall
      { o: [10.6, -10.2, 8.4, 4.2], z: .6 }, { p: [[8, -10.6], [6, -14.6]], w: 1.7, z: .6 }, // the far bank, long enough to keep people and creatures apart
    ],
    wild: (x, y, d, z) => y > 10.2 && (y > 27 || x > 17.5) && !(y < 11 && x > 13) && d > -3.2 - nz(x * 2, y * 2) * 4 ? [min(z, .6) - .08, 'grass'] : y < -4 && x > -12 && x < 20 && d > -2.6 ? [.5, 'grass'] : x > 19.6 && y < 7.7 ? [-3, 'mud'] : null,
    noRim: (x, y) => x > 19.6 && y < 11,
    dress(R, F) {
      // the hidden sluice: high walls behind, a low kerb in front, a finger of water that never moves
      for (const [a, b, c, d, z] of [[19.9, -7.4, 20.7, 7.6, 3.4], [20.7, -7.4, 35.2, -6.7, 3.4]]) R.rect(a, b, c, d, z, 'brick'); R.each((x, y, k) => { const q = hyp((x - 27.5) / 6.4, (y + .6) / 5.9); if (x > 20.6 && x < 35.2 && y > -6.8 && y < 7.6 && !(x > 26.4 && x < 28.6 && y > 4)) { if (q > 1.02 && q < 1.17) R.set(k, x > 27.5 || y > 1 ? .95 : 1.6, 'stone'); else if (q >= 1.17 && !(x > 34)) R.set(k, x + y > 30 ? .6 : 1.9, 'brick'); } if (q < .99) R.B[k] = 3; });
      R.rect(25.6, 4.8, 29.4, 7.8, 1.3, 'brick'); R.rect(26.2, 7.4, 28.8, 10.4, .6, 'brick'); R.rect(26.6, 4.2, 28.4, 7.6, .44, 'stone');
      R.prop(() => { gear([21.4, -2, 2.2], 0, 1.5, .3, .3, C.bronze, 14); gear([24.6, -6.3, 2.0], Math.PI / 2, 1.2, .3, .8, C.bronze, 12); chainV([[21.8, 1.6, 3.2], [22, 1.7, 2.4], [22.1, 1.8, 1.6], [22.4, 2, .9], [23, 2.4, .3]], .09); chainV([[29, -6.2, 3.3], [29, -6, 2.4], [29.1, -5.8, 1.5], [29.4, -5.2, .5]], .09); for (const [a, b] of [[31.6, -3.4], [23.2, 3.2]]) { cyl(a, b, .2, .72, .34, .28, C.bronze, null, 12); } }); R.col(31.6, -3.4, .34); R.col(23.2, 3.2, .34);
      pCrack(R, 26.2, 10.0, 28.8, 10.0, { flag: 'crackA2', z: .6, h: 1.6, lit: 1, ramp: C.brick.slice(0, 5), say: 'The bricks fall. Cold, still air comes out.' });
      // brickyard
      pKiln(R, 27.6, 44.6, .6, 1); pKiln(R, 21.8, 46.9, .6, .9); pShed(R, 19.4, 38, 2.4, 3.4); for (const [a, b, n, q] of [[20.2, 43.6, 4, .1], [21.6, 44, 3, .2], [29.8, 40.2, 4, 1.4], [30, 38.6, 3, 1.5], [19.2, 38.8, 3, 0], [19.4, 37, 4, 0], [26.4, 36.4, 2, .4]]) pBricks(R, a, b, .6, n, q); pCart(R, 17.6, 44.4, .6, .4, 'brick'); R.prop(() => { for (let i = 0; i < 5; i++) for (let j = 0; j < 4; j++) box(23.6 + i * .62, 38.6 + j * .42, .6, .42, .24, .12, 0, C.clay); }); R.prop(() => { ell([25.4, 41.4, .6], AX, AY, AZ, 1.1, .9, .12, C.mud); }); pPot(R, 26.8, 42.0, .6, 1.2); pPot(R, 18.6, 40.4, .6, 1);
      // canal: a gate being dragged up by hand
      R.rect(-9.6, 28.4, -3.8, 29.0, 1.3, 'stone'); R.rect(-7.6, 28.4, -5.8, 29, -.3, 'stone'); for (const x of [-7.9, -5.5]) pPost(R, x, 28.8, .6, 2.6, .16, C.stone); R.prop(() => { cap([-8.1, 28.8, 3.1], [-5.3, 28.8, 3.1], .10, .10, C.wood); box(-6.7, 28.8, .3, 1.8, .18, 1.5, 0, C.wood, plankMf(1.57)); cap([-6.7, 28.8, 1.8], [-6.7, 28.8, 3.1], .035, .035, C.coir); }); R.seg(-9.6, 29, -3.8, 29, .3);
      for (const [a, b] of [[-2.4, 40.6], [-1.6, 39.8]]) pBask(R, a, b, .6, 1.2, C.mud); pHut(R, -10.4, 33.4, { door: 's', w: 2.2, l: 2.6, ramp: C.wood, sd: 5 }); pLog(R, -3.4, 34.4, .6, .8, 1.8); pCart(R, -1.6, 34.0, .6, 1.8); pShed(R, -17.8, 48.4, 1.8, 2.2); pGate(R, -11.2, 41.2, 2.19, 2.4, C.brick);
      // camp
      pHut(R, 11.6, 28.6, { door: 'w', w: 2.2, l: 1.8, h: 1.4, rh: 1.1, ramp: C.cream, sd: 7 }); pFire(R, 14.4, 32.4, .6); pLog(R, 13.4, 33.2, .6, .2); pPot(R, 15.4, 31.6, .6); pRack(R, 15.8, 29.8, .6, 1.4, 1.6, 'cloth'); pBask(R, 11.4, 32.8, .6, 1, C.reed);
      for (const [a, b] of [[7.2, 48.6], [13.2, 47.6], [6.6, 34], [30.6, 24.6], [25.6, 18.2]]) pStone(R, a, b, R.hAt(a, b), .8); pFlag(R, 12.6, 50.6, .6, 2.8, C.brick); pFlag(R, 7.6, 50.4, .6, 2.8, C.brick); pLog(R, 17.4, -9.6, .6, 1.2); pFire(R, 15.8, -11.4, .6); pTree(R, 2.6, -13.2, .6, .85, { seed: 41, n: 20 });
      for (const [a, b, h, s] of [[4.6, 42.4, 5, 21], [15.6, 47.4, 5.4, 22], [33, 41.4, 5, 23], [-13, 36.4, 5.2, 24], [1.2, 31.8, 5, 25], [24.4, 29.4, 5.4, 26], [32.4, 18.4, 5, 27], [13.6, -13.8, 5, 28], [36.6, 47.2, 5.4, 29]]) pPalm(R, a, b, max(.2, R.hAt(a, b)), h, s);
      scatter(R, 2.6, (x, y, z, c) => !c && z > .2 && z < 1 && (y > 11 || y < -5), (x, y, z, n) => { const h = hash(n, 8); if (h > .86 && y > 11) pPalm(R, x, y, z, 4.6 + h, n); else if (h > .52) pBush(R, x, y, z, 1 + h * .5, n); else if (h > .3) pTuft(R, x, y, z, 8, C.grass, .7); else if (h > .18) pRock(R, x, y, z, .9, n); });
      scatter(R, 1.8, (x, y, z, c) => c && z > .4 && y > 20 && !(x > 18 && x < 31 && y > 35), (x, y, z, n) => { if (hash(n, 6) > .6) pTuft(R, x, y, z, 4, C.grass, .28); });
      for (const [a, b, n, q] of [[2, 47, 10, 3], [-2, 50, 9, 2], [18, 34, 10, 3], [20, 26, 11, 3], [-16, 30, 9, 2], [-2, 23, 11, 3], [22, 20, 9, 2], [-10, 16, 11, 3], [-14, 22, 9, 2], [18, 15, 9, 3]]) if (R.hAt(a, b) < -.5) pLotus(R, a, b, 0, n, q, floor(abs(a) * 3 + b));
    } },
  A3: { ext: [20, 22, 22, 34], rim: 'reed',
    walk: [
      { o: [24, 60.4, 3.6, 3.4], z: .3 }, { p: [[24, 60], [21.8, 53], [22.4, 50.6]], w: 1.4, z: .3 }, { p: [[22.2, 51.4], [26.6, 45.2]], w: .95, z: .35, m: 'plank', flat: 1 }, { o: [27, 43.4, 3.0, 2.8], z: .3 }, { p: [[26.4, 42.6], [23.6, 37], [23.1, 29]], w: 1.4, z: .3 }, // in from the west
      { p: [[21.8, 52], [13, 48.8]], w: 1.25, z: .3 }, { o: [5.8, 47.4, 9.2, 7.4], z: .35 }, // the reed cutters' village
      { p: [[1.2, 44.2], [-6.4, 38.4], [-10.8, 30.4]], w: 1.4, z: .35, m: 'plankx', flat: 1 }, { o: [-12.0, 26.0, 5.6, 5.6], z: .3 }, // heron island
      { p: [[28.6, 42.6], [35.2, 39], [38.8, 32], [40.6, 24]], w: 1.3, z: .35, m: 'plank', flat: 1 }, { o: [41, 17.6, 5.8, 6.0], z: .25, m: 'stone' }, // the drowned shrine
      { p: [[41, 12.6], [38.6, 4], [32.6, -4]], w: 1.5, z: .3 }, { o: [31.0, -7.6, 4.4, 4.2], z: .3 }, { o: [20.8, -10.8, 2.8, 2.6], z: .3 }, { p: [[21.4, -10.8], [17, -14.6]], w: 1.9, z: .3 }, // round the south side
      { p: [[6.8, -5.4], [6.4, -9.4], [10, -14], [16, -17]], w: 1.35, z: .3 }, { o: [17, -17.6, 3.6, 3.2], z: .3 }, // out to the granary
    ],
    wild: (x, y, d, z) => d < -.5 && d > -5.5 - nz(x * 2, y * 2) * 5 ? [-.32 + nz(x * 4, y * 4) * .3, 'mud'] : null,
    dress(R, F) {
      const sea = (x, y, z, n) => { const h = hash(n, 3); if (h > .42) pTuft(R, x, y, z, 7 + (h * 5 | 0), h > .8 ? C.grass : C.reed, 1.2 + h * .9); else if (h < .10) pLotus(R, x, y, 0, 6, 2, n); };
      scatter(R, 1.35, (x, y, z, c) => !c && z < .1 && !(x > 1 && x < 28.5 && y > 1 && y < 28.5), sea);
      for (const [a, b, d, w, l, s] of [[5.0, 42.6, 's', 2.4, 2.8, 41], [10.6, 42.6, 'w', 2.6, 2.2, 42], [-.4, 50.8, 's', 2.4, 2.6, 43]]) pHut(R, a, b, { door: d, w, l, sd: s, ramp: C.reed });
      pFire(R, 6.4, 47.4, .35); pLog(R, 7.6, 48.6, .35, .3); pRack(R, 12.2, 45.8, .35, 1.3, 1.8, 'net'); pCart(R, 11.6, 50.2, .35, .4, 'reed'); for (const [a, b] of [[2.8, 53.2], [4.4, 53.6], [9.8, 52.6]]) pHay(R, a, b, .35, .7); pBask(R, 7.0, 45.0, .35, 1, C.reed); pPot(R, 7.4, 43.0, .35); for (let k = 0; k < 7; k++) R.prop(() => cap([5.6 + k * .5, 53.4, .35], [5.6 + k * .5, 53.0, 1.9 + hash(k, 1) * .3], .09, .06, C.reed));
      // heron island and the drowned shrine
      pTree(R, -14, 23.4, .3, .9, { seed: 51, n: 22 }); pRock(R, -9.6, 24, .3, .9, 3); pStone(R, -12.4, 30.0, .3, .7);
      pStupa(R, 42.2, 15.4, .25, 1.15); for (const [a, b, h] of [[37.4, 14.4, 2.4], [37, 18.6, 1.1], [38.6, 22, 2.0], [44.6, 21.4, .8], [45.6, 17.8, 2.6], [40.4, 12.4, 1.5]]) pPillar(R, a, b, .25, h, .26); R.prop(() => { box(40, 21.0, .25, 2.4, .5, .45, .7, C.stone, MAT.stone.s); box(44.2, 19.8, .25, .5, 1.8, .4, .3, C.stone, MAT.stone.s); }); R.seg(39.2, 20.4, 40.8, 21.6, .3); R.col(44.2, 19.8, .6); pLotus(R, 40.2, 17.6, .25, 7, 3, 4); pFlag(R, 38.4, 25.0, .35, 2.4, C.white);
      for (const [a, b, h, s] of [[29.8, 58.4, 5, 51], [18.6, 62, 5.2, 52], [-2, 53.4, 5, 53], [13.8, 43.2, 5.4, 54], [20.8, -20.6, 5, 55], [33.6, -10.8, 5.2, 56], [46.8, 12.4, 5, 57]]) if (R.hAt(a, b) > -1) pPalm(R, a, b, max(-.2, R.hAt(a, b)), h, s);
      scatter(R, 1.9, (x, y, z, c) => c && z > .2 && z < .5 && !(x > 1.5 && x < 28 && y > 1.5 && y < 28) && MATK[R.M[R.ci(x, y)]] === 'earth', (x, y, z, n) => { if (hash(n, 6) > .5) pTuft(R, x, y, z, 4, n & 1 ? C.grass : C.reed, .34); });
      if (F.plank3) openLand(R, ...PLK3); pGate(R, 28.4, -9.4, 0, 2.1, C.teal);
    } },
  A4: { ext: [14, 26, 18, 20], green: 1, rim: 'green',
    walk: [
      { o: [8, 41.4, 3.4, 3.2], z: .4 }, { o: [7.6, 35.6, 9.0, 4.9], z: .4 }, { p: [[7.5, 32.4, .4], [7.5, 29.6, .3]], w: 1.0, z: .3 }, // the threshing floor
      { p: [[14, 36.4], [19.6, 31.6], [20.6, 25.6]], w: 1.2, z: .4 }, { o: [25.4, 25.8, 5.6, 6.2], z: .35 }, // the scarecrow field
      { p: [[20.6, 25], [18.8, 21.4]], w: 1.0, z: .35 }, { o: [17.8, 18.8, 2.8, 3.8], z: .3 }, // below the granary's south side
      { p: [[18.4, 3], [19, -4], [15.4, -11], [11, -18]], w: 1.45, z: .35 }, { o: [10, -21, 3.8, 3.4], z: .4 }, // the road to the basin
      { p: [[18.6, -6], [23, -7.4]], w: 1.7, z: .35 }, { o: [27.4, -8.6, 6.2, 6.4], z: .3, m: 'pale' }, // the salt pans
      { p: [[10.6, -15.6], [4, -12.0]], w: 1.6, z: .35 }, { o: [0, -10.4, 5.4, 4.6], z: .4 }, // the empty houses
    ],
    wild: (x, y, d, z) => (y > 30 || y < -1.5 || x > 20.5) && d > -3 - nz(x * 2, y * 2) * 4 ? [min(z, .5) - .08, 'grass'] : null,
    dress(R, F) {
      pHut(R, 3.4, 33.0, { door: 's', w: 2.6, l: 2.8, sd: 61 }); pHut(R, 13.0, 31.6, { door: 'w', w: 2.6, l: 2.0, sd: 62, ramp: C.clay }); for (const [a, b, s] of [[1.6, 36.4, 1.1], [2.2, 38.6, 1], [14.6, 38.4, 1.1], [12.8, 39.8, .8]]) pHay(R, a, b, .4, s); R.prop(() => ell([8.4, 36.2, .4], AX, AY, AZ, 2.1, 1.9, .05, C.reed, (X, Y, Z, v, d) => pick(C.reed, v + (hash(floor(X * 12), floor(Y * 12)) - .5) * .5, d))); pPost(R, 8.4, 36.2, .4, 1.1, .08);
      pCart(R, 11.8, 34.4, .4, 1.0, 'sack'); R.prop(() => { for (const [a, b, z] of [[5.6, 32.6, 0], [5.2, 33.2, 0], [5.5, 32.9, .42], [9.6, 32.8, 0]]) ell([a, b, .4 + z + .24], ...rotA(a), .42, .28, .26, C.cream); box(10.4, 33.0, .4, .9, .6, .55, 0, C.wood, plankMf(0)); }); R.col(5.4, 32.9, .6); R.col(10.4, 33, .5);
      for (const [a, b, q] of [[23.2, 23.4, .4], [27.6, 22.6, 2], [28.4, 27.4, 1.2], [23.4, 28.8, 2.8]]) pScare(R, a, b, .35, q); pCrop(R, 24.2, 24.4, 27.2, 26.8, .35, C.reed, .6, .6); pCrop(R, 24.6, 28, 27.4, 30, .35, C.reed, .6, .6);
      for (const [a, b] of [[25.4, -10.4], [28.2, -10.8], [25.2, -7], [28.4, -7.2]]) { R.rect(a - 1.1, b - 1.2, a + 1.1, b + 1.2, .16, 'pale'); R.prop(() => { for (let k = 0; k < 3; k++) cyl(a + (k - 1) * .5, b + (k & 1) * .5, .16, .5, .24, .03, C.white, null, 10); }); } pShed(R, 30.4, -11.6, 1.8, 2.2, { ramp: C.coir }); pBask(R, 26.8, -4.6, .3, 1.1, C.white); pBask(R, 27.4, -4.4, .3, 1, C.white);
      pHut(R, -1.4, -12.4, { door: 's', w: 2.4, l: 2.6, sd: 63, ramp: C.mud }); pHut(R, 1.6, -13.4, { door: 'w', w: 2.2, l: 2, sd: 64, ramp: C.mud }); pPot(R, 1.2, -10.2, .4); pBask(R, 2.2, -9.8, .4); pStone(R, 13, -14, .35, .9); pStone(R, 12.0, -21.6, .4, .9); pStone(R, 7.8, -21.8, .4, .9); pFlag(R, 6.8, -20, .4, 2.6, C.red); pFlag(R, 13.2, -19.4, .4, 2.6, C.red); pTree(R, 14.4, -23.6, .3, .85, { seed: 65, n: 20 });
      for (const [a, b, h, s] of [[-3.4, 36.6, 5.2, 61], [18.6, 37.6, 5, 62], [31.6, 21, 5.2, 63], [22, 2.6, 5, 64], [22.4, -14, 5.2, 65], [6.2, -8, 5, 66], [-5.4, -8, 5.2, 67], [34.4, -4, 5, 68], [16.4, 41.6, 5.2, 69]]) pPalm(R, a, b, max(.1, R.hAt(a, b)), h, s);
      scatter(R, 2.5, (x, y, z, c) => !c && z > .2 && z < .6 && (y > 30 || y < -1.5 || x > 20.5), (x, y, z, n) => { const h = hash(n, 8); if (h > .84) pPalm(R, x, y, z, 4.6 + h, n); else if (h > .5) pBush(R, x, y, z, 1 + h * .5, n); else if (h > .28) pTuft(R, x, y, z, 8, h > .4 ? C.grass : C.reed, .8); });
      scatter(R, 1.8, (x, y, z, c) => c && z > .25 && z < .5 && (y > 24 || y < 0) && !(x > 20 && y < -2), (x, y, z, n) => { if (hash(n, 6) > .6) pTuft(R, x, y, z, 4, C.grass, .3); });
      for (const [a, b, n, q] of [[-8, 26, 11, 3], [1, 28, 9, 2], [-6, 14, 12, 4], [-10, 4, 10, 3], [24, 14, 10, 3], [28, 8, 11, 3], [13, 25, 9, 2], [6, 0, 10, 3], [26, 1, 9, 2]]) if (R.hAt(a, b) < -.3) pLotus(R, a, b, 0, n, q, floor(abs(a) * 3 + b));
    } },
};
// lay a plank or open a gap while someone is there: ground, border and all
const openLand = (R, x0, y0, x1, y1, z, m) => { R.rect(x0, y0, x1, y1, z, m); const G2 = R.nx * 2; for (let j = floor((y0 + R.my) * 4); j < (y1 + R.my) * 4; j++) for (let i = floor((x0 + R.mx) * 4); i < (x1 + R.mx) * 4; i++) { const x = i / 4 + .125 - R.mx, y = j / 4 + .125 - R.my; if (y > y0 + .3 && y < y1 - .3) R.zg[j * G2 + i] = 1; } };
