// ===== characters: posed from a small skeleton every frame, straight into pixels =====
const loc = (x, y, z, yaw, k = 1) => { const c = Math.cos(yaw), s = Math.sin(yaw), P = (f, r, u) => [x + (f * c - r * s) * k, y + (f * s + r * c) * k, z + u * k]; P.d = (f, r, u) => [f * c - r * s, f * s + r * c, u]; P.k = k; return P; };
const snap = (a, n = 16) => Math.round(a / TAU * n) / n * TAU;
const ring = (P, c, F, S, rf, rs, n, off = 0) => { const o = []; for (let k = 0; k < n; k++) { const a = k / n * TAU + off, cf = Math.cos(a) * rf, sr = Math.sin(a) * rs; o.push([c[0] + F[0] * cf + S[0] * sr, c[1] + F[1] * cf + S[1] * sr, c[2] + F[2] * cf + S[2] * sr]); } return o; };
const skin2 = (A, B, ramp, mf) => { const n = A.length; for (let k = 0; k < n; k++) { const j = (k + 1) % n; quad(A[k], A[j], B[j], B[k], typeof ramp === 'function' ? ramp(k) : ramp, mf); } };

// pose: pelvis f,s,u | lean, twist, head turn | right hand | left hand | right foot | left foot | blade direction | roll
const IDLE = [0, 0, .90, .05, .22, -.15, .10, .44, .84, .10, -.42, .86, -.14, .17, 0, .15, -.16, 0, .45, .30, -.80, 0];
const pose = o => { const p = IDLE.slice(); const M = { p: 0, lean: 3, tw: 4, head: 5, R: 6, L: 9, rf: 12, lf: 15, S: 18, roll: 21 }; for (const k in o) { const v = o[k], i = M[k]; if (Array.isArray(v)) v.forEach((q, j) => p[i + j] = q); else p[i] = v; } return p; };
const PO = {
  idle: IDLE,
  a1w: pose({ p: [-.05, 0, .86], lean: -.04, tw: -.75, R: [.02, -.28, 1.62], L: [.28, -.38, 1.05], S: [-.5, -.45, .75], rf: [-.32, .2, 0], lf: [.22, -.16, 0] }),
  a1m: pose({ p: [.10, 0, .82], lean: .16, tw: .05, R: [.62, .02, 1.22], L: [.05, -.45, 1.0], S: [.95, .05, .15], rf: [.28, .2, 0], lf: [-.22, -.18, 0] }),
  a1e: pose({ p: [.14, .02, .78], lean: .28, tw: .7, R: [.36, .50, .66], L: [-.12, -.46, 1.02], S: [.30, .62, -.70], rf: [.38, .2, 0], lf: [-.30, -.18, 0] }),
  a2w: pose({ p: [.08, .04, .76], lean: .26, tw: .85, R: [.12, .56, .68], L: [.24, -.28, 1.05], S: [-.35, .80, -.45], rf: [.34, .2, 0], lf: [-.28, -.18, 0] }),
  a2m: pose({ p: [.12, 0, .82], lean: .12, tw: 0, R: [.66, .06, 1.06], L: [-.05, -.45, .95], S: [.97, .1, .1], rf: [.3, .2, 0], lf: [-.25, -.18, 0] }),
  a2e: pose({ p: [.06, -.02, .88], lean: -.02, tw: -.7, R: [.26, -.34, 1.52], L: [-.10, -.42, .85], S: [.10, -.70, .70], rf: [.2, .2, 0], lf: [-.2, -.18, 0] }),
  a3w: pose({ p: [-.14, 0, .80], lean: -.05, tw: .7, R: [-.30, .34, 1.16], L: [.42, -.24, 1.25], S: [1, -.05, .02], rf: [-.42, .2, 0], lf: [.24, -.14, 0] }),
  a3e: pose({ p: [.26, 0, .74], lean: .30, tw: -.55, R: [.92, .02, 1.16], L: [-.36, -.44, 1.05], S: [1, 0, .02], rf: [-.46, .18, 0], lf: [.58, -.14, 0] }),
  a4w: pose({ p: [-.06, 0, .78], lean: .08, tw: -1.1, R: [-.08, -.48, 1.06], L: [.02, -.42, 1.0], S: [-.70, -.70, .05], rf: [.2, .24, 0], lf: [-.3, -.2, 0] }),
  a4m: pose({ p: [.10, 0, .72], lean: .20, tw: 0, R: [.66, .04, .98], L: [.60, -.10, .96], S: [1, .05, 0], rf: [.34, .22, 0], lf: [-.3, -.2, 0] }),
  a4e: pose({ p: [.04, .04, .50], lean: .26, tw: 1.25, R: [-.10, .58, .62], L: [.22, .10, .72], S: [-.72, .68, -.05], rf: [-.40, .18, 0], lf: [.40, -.18, 0] }),
  kw: pose({ p: [-.08, 0, .90], lean: -.18, tw: .15, R: [-.06, .12, 2.02], L: [-.02, -.06, 1.98], S: [-.55, 0, .83], rf: [-.26, .2, 0], lf: [.26, -.18, 0] }),
  kc: pose({ p: [-.14, 0, .80], lean: -.24, tw: .2, R: [-.14, .12, 1.96], L: [-.10, -.06, 1.92], S: [-.80, 0, .6], rf: [-.36, .22, 0], lf: [.34, -.18, 0] }),
  km: pose({ p: [.10, 0, .82], lean: .18, tw: 0, R: [.62, .06, 1.60], L: [.58, -.08, 1.56], S: [.72, 0, .70], rf: [-.24, .2, 0], lf: [.36, -.18, 0] }),
  ke: pose({ p: [.20, 0, .60], lean: .62, tw: 0, R: [.78, .05, .62], L: [.74, -.08, .60], S: [.90, 0, -.40], rf: [-.40, .2, 0], lf: [.46, -.18, 0] }),
  dc: pose({ p: [-.04, 0, .62], lean: .34, tw: .2, R: [.02, .46, .72], L: [.20, -.40, .74], S: [-.7, .4, -.2], rf: [-.2, .2, 0], lf: [.16, -.18, 0] }),
  dm: pose({ p: [.10, 0, .56], lean: .72, tw: .35, R: [-.30, .48, .74], L: [.40, -.30, .66], S: [-.92, .3, .1], rf: [-.52, .16, .06], lf: [.42, -.16, .06] }),
  de: pose({ p: [.06, 0, .66], lean: .30, tw: .3, R: [-.05, .48, .74], L: [.30, -.36, .84], S: [-.3, .6, -.5], rf: [-.34, .2, 0], lf: [.34, -.18, 0] }),
  pw: pose({ p: [0, 0, .82], lean: .04, tw: .45, R: [-.10, .48, .92], L: [.30, -.30, 1.24], S: [-.2, .6, -.6] }),
  pc: pose({ p: [.08, 0, .80], lean: .10, tw: .85, R: [-.22, .46, .92], L: [.60, -.08, 1.36], S: [-.4, .6, -.6], rf: [-.3, .2, 0], lf: [.32, -.16, 0] }),
  pf: pose({ p: [.10, 0, .78], lean: .24, tw: -.2, R: [.10, .46, .84], L: [.34, -.46, .92] }),
  dr: pose({ lean: -.12, tw: 0, R: [.04, .40, .86], L: [.24, -.05, 1.72], S: [.3, .3, -.9], head: 0 }),
  hu: pose({ p: [-.12, 0, .82], lean: -.42, tw: .3, R: [-.10, .56, 1.12], L: [.12, -.56, 1.16], S: [.2, .8, .3], rf: [-.30, .2, 0], lf: [.24, -.18, 0] }),
  kn: pose({ p: [-.04, 0, .44], lean: .22, tw: 0, R: [.42, .22, .66], L: [.24, -.22, .60], S: [.1, 0, -.99], rf: [-.44, .16, 0], lf: [.28, -.16, 0] }),
  dead: pose({ p: [-.1, 0, .16], lean: 1.45, tw: .2, R: [.8, .46, .1], L: [.7, -.42, .1], S: [.8, .5, 0], rf: [-.7, .2, 0], lf: [-.66, -.2, 0] }),
  riw: pose({ p: [-.10, 0, .84], lean: -.05, tw: .9, R: [-.24, .42, 1.30], L: [.44, -.20, 1.30], S: [-.6, .2, .75], rf: [-.36, .2, 0], lf: [.26, -.16, 0] }),
  rie: pose({ p: [.26, 0, .78], lean: .30, tw: -.65, R: [.80, -.04, 1.20], L: [-.20, -.46, 1.0], S: [-.55, .3, .78], rf: [-.44, .18, 0], lf: [.56, -.14, 0] }),
  fww: pose({ p: [-.08, .04, .66], lean: .40, tw: 1.0, R: [-.26, .52, .42], L: [.34, -.26, .92], S: [-.75, .45, -.40], rf: [-.36, .24, 0], lf: [.28, -.18, 0] }),
  fwe: pose({ p: [.16, 0, .72], lean: .10, tw: -.6, R: [.74, -.16, 1.36], L: [-.24, -.48, 1.0], S: [.72, -.2, .68], rf: [.30, .22, 0], lf: [-.36, -.18, 0] }),
  stw: pose({ p: [0, 0, .92], lean: -.10, tw: 0, R: [.16, .50, 1.34], L: [.16, -.50, 1.34], S: [.2, .5, .8], rf: [.30, .16, .46], lf: [-.06, -.14, 0] }),
  ste: pose({ p: [.06, 0, .62], lean: .30, tw: 0, R: [.22, .54, .66], L: [.22, -.54, .70], S: [.4, .7, -.5], rf: [.30, .24, 0], lf: [-.24, -.22, 0] }),
};
const mixP = (a, b, t) => { const o = new Array(22); for (let i = 0; i < 22; i++) o[i] = a[i] + (b[i] - a[i]) * t; const l = hyp(o[18], o[19], o[20]) || 1; o[18] /= l; o[19] /= l; o[20] /= l; return o; };
// keys: [tick, pose] pairs; e.g. track([[0,A],[8,B],[12,C]], t)
const track = (K, t) => { if (t <= K[0][0]) return K[0][1]; for (let i = 0; i + 1 < K.length; i++) if (t < K[i + 1][0]) { const q = (t - K[i][0]) / (K[i + 1][0] - K[i][0]); return mixP(K[i][1], K[i + 1][1], (K[i + 1][2] || ease)(q)); } return K[K.length - 1][1]; };
const runPose = (ph, k, armed = 1) => { const s = Math.sin(ph), c = Math.cos(ph), q = .5 * k; return pose({ p: [.02, 0, .88 + abs(c) * .05 * k - .02], lean: .10 + .22 * k, tw: s * .28 * k, head: 0, R: [-.22 * k - s * .20 * k + .08, .46, .84 + .06 * k], L: [s * .42 * k + .08, -.40, .92 + abs(s) * .14 * k], rf: [s * q, .13, max(0, c) * .26 * k], lf: [-s * q, -.13, max(0, -c) * .26 * k], S: [-.62 * k + .4 * (1 - k), .42, -.42 - .3 * (1 - k)] }); };

const trimMf = (a, b) => (u, v, w, l) => (u * 9 | 0) & 1 ? pick(a, l, 0) : pick(b, l, 0);
const CANE = (a, b, c, l) => { const k = floor(c * 7) & 1, j = floor(a * 6 + k * .5) & 1; return pick(C.coir, l + (k ? .12 : -.14) + (j ? .05 : -.05), 0); };
function heroModel(P, p, o) { // o: weapon, armour, rings, sash[], t
  const wk = o.wet, J = (f, s, u) => P(f, s, u), D = P.d, lean = p[3], tw = p[4];
  const U = D(Math.sin(lean), 0, Math.cos(lean)), F0 = D(Math.cos(lean), 0, -Math.sin(lean)), S0 = D(0, 1, 0);
  const F = V3.add([F0[0] * Math.cos(tw), F0[1] * Math.cos(tw), F0[2] * Math.cos(tw)], S0, Math.sin(tw)), S = V3.add([S0[0] * Math.cos(tw), S0[1] * Math.cos(tw), S0[2] * Math.cos(tw)], F0, -Math.sin(tw));
  const pv = J(p[0], p[1], p[2]), at = (f, s, u) => V3.add(V3.add(V3.add(pv, U, u), F, f), S, s);
  // legs
  const fwd = D(1, 0, .1), legs = [];
  for (const k of [0, 1]) { const sd = k ? -1 : 1, hip = V3.add(V3.add(pv, S0, sd * .10), U, -.03), ft = J(p[12 + k * 3], p[13 + k * 3], p[14 + k * 3] + .09), [kn, an] = ik(hip, ft, .44, .44, fwd); legs.push([kn, an]); cap(hip, kn, .105, .09, C.cream); cap(kn, V3.lerp(kn, an, .55), .09, .078, C.cream); cap(V3.lerp(kn, an, .55), an, .058, .05, C.skin); const toe = V3.add(an, D(1, sd * .12, 0), .15); cap([an[0], an[1], an[2] - .045], [toe[0], toe[1], an[2] - .055], .055, .045, C.skin); ball(an[0], an[1], an[2] - .005, .055, C.dark); }
  // wrap
  const hu = max(J(0, 0, .20)[2], pv[2] - .56), hc = V3.lerp(V3.lerp(legs[0][0], legs[1][0], .5), pv, .15), n = 12, W0 = ring(P, V3.add(pv, U, .10), F0, S0, .165, .20, n), hem = [], hem2 = [], mid = [], gh = J(0, 0, 0)[2];
  const pts = legs.map(([kn, an]) => { const t = clamp((kn[2] - hu) / (kn[2] - an[2] || 1), 0, 1); return kn[2] < hu ? kn : V3.lerp(kn, an, t); });
  for (let k = 0; k < n; k++) { const a = k / n * TAU, d = D(Math.cos(a), Math.sin(a), 0); let r = .215; for (const q of pts) r = max(r, (q[0] - hc[0]) * d[0] + (q[1] - hc[1]) * d[1] + .115); for (const l of legs) r = max(r, (l[0][0] - hc[0]) * d[0] + (l[0][1] - hc[1]) * d[1] + .10); const z = hu + (k & 1 ? .03 : -.02) + (Math.sin(a) > .5 ? -.07 : 0), h = [hc[0] + d[0] * r, hc[1] + d[1] * r, max(gh + .1, z)]; hem.push(h); hem2.push(V3.lerp(h, W0[k], .16)); mid.push(V3.add(V3.lerp(h, W0[k], .55), d, .03)); }
  skin2(W0, mid, C.indigo); skin2(mid, hem2, C.indigo); skin2(hem2, hem, k => k & 1 ? C.indigo : C.cream);
  // red sash at the waist
  skin2(ring(P, V3.add(pv, U, .02), F0, S0, .19, .225, n), ring(P, V3.add(pv, U, .17), F, S, .165, .20, n), C.red); ball(...at(.10, .19, .08), .07, C.red);
  // torso
  const body = o.arm === 'reed' ? C.coir : C.skin, tm = o.arm === 'reed' ? CANE : null;
  ell(at(0, 0, .27), F, S, U, .13, .175, .17, body, tm); ell(at(.01, 0, .45), F, S, U, .15, .235, .16, body, tm);
  if (!tm) cap(at(.14, -.17, .56), at(.13, .15, .20), .026, .026, C.dark); else cap(at(.12, -.18, .20), at(.12, .18, .20), .025, .025, C.dark); if (!tm) cap(at(-.14, -.17, .56), at(-.13, .15, .20), .026, .026, C.dark);
  for (let r = 0; r < (o.rings || 0); r++) { const c = at(.165, 0, .47 - r * .10), rm = [C.verd, C.gold, C.dark][r]; for (let k = 0; k < 6; k++) { const a = k / 6 * TAU; ball(...V3.add(V3.add(c, S, Math.cos(a) * .045), U, Math.sin(a) * .045), .02, rm); } if (o.glow) ball(...c, .03, [0x2fd0c4, 0x8ff0e0, 0xffffff]); }
  cap(at(0, 0, .56), at(.01, 0, .68), .07, .065, C.skin);
  // head
  const hd = at(.02 + Math.sin(lean) * .02, 0, .82), hy = p[5], HF = V3.nrm(V3.add([F[0] * Math.cos(hy - tw * .6), F[1] * Math.cos(hy - tw * .6), F[2] * .5], S, Math.sin(hy - tw * .6))), HS = V3.nrm(V3.cross(U, HF)), h = (f, s, u) => V3.add(V3.add(V3.add(hd, HF, f), HS, s), U, u);
  ball(...hd, .15, C.skin); ell(h(.035, 0, -.095), HF, HS, U, .125, .115, .07, C.hair); ball(...h(.15, 0, -.012), .034, C.skin); cap(h(.135, -.035, -.055), h(.135, .035, -.055), .022, .022, C.hair);
  for (const k of [-1, 1]) { ball(...h(.136, k * .06, .025), .018, C.dark); ball(...h(.02, k * .148, -.03), .03, C.gold); }
  ell(h(-.045, 0, .05), HF, HS, U, .155, .162, .135, C.hair); ell(h(-.10, 0, -.06), HF, HS, U, .09, .12, .12, C.hair); const kb = o.brake || 0; cap(h(-.05, 0, .16), h(-.06 + kb * .08, 0, .24), .05, .045, C.gold); ball(...h(-.07 + kb * .14, 0, .30), .085, C.hair); ball(...h(-.13 + kb * .14, .03, .28), .05, C.hair);
  // arms
  const RH = J(p[6], p[7], p[8]), LH = J(p[9], p[10], p[11]), sr = at(0, .245, .53), sl = at(0, -.245, .53);
  const [er, rh] = ik(sr, RH, .32, .31, V3.add(D(-.6, .6, -.6), S, .3)), [el, lh] = ik(sl, LH, .32, .31, V3.add(D(-.6, -.6, -.6), S, -.3));
  cap(sr, er, .082, .066, C.skin); cap(er, rh, .064, .05, C.skin); cap(V3.lerp(er, rh, .62), V3.lerp(er, rh, .86), .064, .060, C.brass); ball(...rh, .062, C.skin);
  cap(sl, el, .082, .066, C.skin); cap(el, lh, .064, .05, C.skin); cap(V3.lerp(el, lh, .5), V3.lerp(el, lh, .88), .074, .066, C.brass); ball(...lh, .062, C.skin);
  ell(at(0, -.27, .55), S, F, U, .13, .125, .115, C.brass, (a, b, c, l) => pick(C.brass, l + (c < -.1 && c > -.45 ? -.26 : 0), 0)); ball(...V3.lerp(sl, el, .42), .088, C.brass);
  // blade
  const Sd = D(p[18], p[19], p[20]), up = V3.nrm(V3.cross(Sd, V3.nrm(V3.cross(Sd, U)))); const B = (t, k = 0) => V3.add(V3.add(rh, Sd, t), up, k); o.tip = B(.98, -.1); o.base = B(.22);
  if (!o.hide) {
    cap(B(-.12), B(.07), .034, .034, C.dark); ball(...B(-.13), .045, C.gold); cap(V3.add(B(.09), S, .06), V3.add(B(.09), S, -.06), .036, .036, C.gold);
    if (o.wep === 'hook') { cap(B(.1), B(.74), .036, .034, C.steel); for (let k = 0; k < 6; k++) { const a = k / 6 * 3.9, b = (k + 1) / 6 * 3.9, q = z => B(.74 + Math.sin(z) * .17, .17 - Math.cos(z) * .17); cap(q(a), q(b), .042 - k * .004, .038 - k * .004, C.steel); } }
    else for (let k = 0; k < 7; k++) { const a = k / 7, b = (k + 1) / 7, cv = t => -.17 * t * t + .05 * t; cap(B(.12 + a * .82, cv(a)), B(.12 + b * .82, cv(b)), .040 * (1 - a * .55), .040 * (1 - b * .6), C.steel); }
  }
  if (o.cup) { ball(...V3.add(lh, U, .06), .055, C.brick); }
  // trailing sash
  o.hip = at(-.02, .21, .06); if (o.step) o.step(o.hip);
  if (o.sash) for (let i = 0; i + 1 < o.sash.length; i++) { const a = o.sash[i], b = o.sash[i + 1]; cap(a, b, .075 - i * .005, .07 - i * .005, C.red); cap(V3.add(a, F0, .07), V3.add(b, F0, .08), .05, .045, C.red); }
}
// hanging cloth
function sashStep(e, hip) { const s = e.sash || (e.sash = [...Array(6)].map((_, i) => [hip[0], hip[1], hip[2] - i * .13, hip[0], hip[1], hip[2] - i * .13])); s[0][0] = hip[0]; s[0][1] = hip[1]; s[0][2] = hip[2]; for (let i = 1; i < s.length; i++) { const q = s[i], vx = (q[0] - q[3]) * .86, vy = (q[1] - q[4]) * .86, vz = (q[2] - q[5]) * .86; q[3] = q[0]; q[4] = q[1]; q[5] = q[2]; q[0] += vx + Math.sin(TIME * 2.3 + i) * .0012; q[1] += vy; q[2] += vz - .011; } for (let k = 0; k < 3; k++) for (let i = 1; i < s.length; i++) { const a = s[i - 1], b = s[i], dx = b[0] - a[0], dy = b[1] - a[1], dz = b[2] - a[2], d = hyp(dx, dy, dz) || 1, m = (d - .13) / d; b[0] -= dx * m; b[1] -= dy * m; b[2] -= dz * m; const gx = b[0] - e.x, gy = b[1] - e.y, g = hyp(gx, gy); if (g < .2) { b[0] = e.x + gx / (g || 1) * .2; b[1] = e.y + gy / (g || 1) * .2; } if (b[2] < e.z + .06) b[2] = e.z + .06; } }

// ---- creatures. a = animation numbers supplied by the AI
const WICK = (r, z) => (a, b, c, l) => { const k = floor(c * z), j = floor(Math.atan2(b, a) * r); return pick(C.wick, l + ((k + j) & 1 ? .2 : -.2) + (k % 3 ? 0 : .08), 0); };
const reedLeg = (hip, ft, up, R = 1) => { const [k, f] = ik(hip, ft, .34 * R, .42 * R, up); cap(hip, k, .042, .036, C.reed); cap(k, f, .036, .014, C.reed); ball(...k, .048, C.coir); };
const MOD = {
  crawler(P, a) { const h = .32 + a.hop + (a.crouch || 0) * -.14, tl = a.tilt || 0, U = P.d(Math.sin(tl), 0, Math.cos(tl)), F = P.d(Math.cos(tl), 0, -Math.sin(tl)), S = P.d(0, 1, 0), c = P(0, 0, h), at = u => V3.add(c, U, u); const R = [[0, .36], [.05, .38], [.2, .34], [.38, .25], [.54, .15], [.62, .12]]; let q = null; const n = 14;
    for (let i = 0; i < R.length; i++) { const r = ring(P, at(R[i][0]), F, S, R[i][1], R[i][1], n); if (q) for (let k = 0; k < n; k++) { const j = (k + 1) % n; quad(q[k], q[j], r[j], r[k], C.wick, (u, v, w, l) => pick(C.wick, l + ((k + i) & 1 ? .15 : -.2), 0)); } q = r; }
    for (let k = 0; k < n; k++) { const x = k / n * TAU, y = (k + 1) / n * TAU, g = z => V3.add(V3.add(at(.02), F, Math.cos(z) * .38), S, Math.sin(z) * .38); cap(g(x), g(y), .035, .035, C.coir); const m = z => V3.add(V3.add(at(.36), F, Math.cos(z) * .26), S, Math.sin(z) * .26); cap(m(x), m(y), .022, .022, C.coir); } for (let k = 0; k < 6; k++) { const x = k / 6 * TAU, y = (k + 1) / 6 * TAU, g = z => V3.add(V3.add(at(.70), S, Math.cos(z) * .07), U, Math.sin(z) * .07); cap(g(x), g(y), .022, .022, C.coir); }
    if (tl > .5) ell(at(.05), F, S, U, .30, .30, .05, C.dark);
    for (let k = 0; k < 6; k++) { const an = (k + .5) / 6 * TAU, sd = Math.sin(an), cf = Math.cos(an), ph = a.ph + (k & 1) * Math.PI, st = Math.sin(ph) * .12 * a.mv, lf = max(0, Math.cos(ph)) * .12 * a.mv; const hip = V3.add(V3.add(at(.02), F, cf * .34), S, sd * .34); const ft = a.flip ? V3.add(V3.add(hip, F, cf * .3 + Math.sin(TIME * 20 + k) * .05), S, sd * .3) : P(cf * .74 + st, sd * .74, max(0, a.hop * .8) + lf + (a.hop > .1 ? -.02 : 0)); reedLeg(hip, ft, P.d(cf * .6, sd * .6, 1)); } },
  husk(P, a) { huskBody(P, a, 1, 0); },
  tender(P, a) { huskBody(P, a, 1.22, 1); },
  spout(P, a) { const y = a.rise; for (let k = 0; k < 9; k++) { const an = k / 9 * TAU + .3, r = .34 + hash(k, 3) * .16; cap(P(0, 0, .22 * y + .05), P(Math.cos(an) * r, Math.sin(an) * r, .03), .12, .05, C.mud); } ell(P(0, 0, .08), P.d(1, 0, 0), P.d(0, 1, 0), AZ, .40, .40, .24 * y + .06, C.mud); if (y > .15) { const n = a.nod || 0, b = P(0, 0, .22 * y), m = P(.03, 0, .22 + .24 * y), t = P(.22 + n * .1, 0, .28 + .42 * y - n * .16); cap(b, m, .15, .145, C.brick); cap(m, t, .14, .15, C.brick); for (const q of [.2, .75]) { const c = V3.lerp(b, m, q); ell(c, P.d(1, 0, 0), P.d(0, 1, 0), AZ, .165, .165, .02, C.claw); } const d = P.d(.8, 0, .25 - n * .5), op = .06 + (a.open || 0) * .09; const lip = V3.add(t, d, .14); ell(V3.add(lip, AZ, op), P.d(1, 0, .3), P.d(0, 1, 0), AZ, .17, .16, .055, C.brick); ell(V3.add(lip, AZ, -op), P.d(1, 0, -.3), P.d(0, 1, 0), AZ, .17, .16, .055, C.brick); ball(...V3.add(t, d, .12), .10, C.dark); } for (const [f, s] of [[-.3, .24], [.12, -.38], [-.2, -.3]]) ball(...P(f, s, .2 * y + .08), .05, C.grass); },
  lotus(P, a) { for (let k = 0; k < 6; k++) { const an = k / 6 * TAU, c = P(Math.cos(an) * .42, Math.sin(an) * .42, .05); ell(c, P.d(1, 0, 0), P.d(0, 1, 0), AZ, .26, .24, .04, C.lotus); } const op = a.open, bu = .52 + a.sway * .03, sh = a.shake || 0;
    for (let k = 0; k < 7; k++) { const an = k / 7 * TAU + .2, ca = Math.cos(an), sa = Math.sin(an), sp = .16 + op * .22; ell(P(ca * sp + sh, sa * sp, bu - op * .1), V3.nrm(P.d(ca * (.25 + op * .9), sa * (.25 + op * .9), 1)), P.d(-sa, ca, 0), V3.nrm(P.d(-ca, -sa, .25 + op)), .36, .17, .07, C.pink, (u, v, w, l) => pick(C.pink, l + u * .18 - .05, 0)); } ell(P(sh, 0, bu), P.d(1, 0, 0), P.d(0, 1, 0), AZ, .2 - op * .04, .2 - op * .04, .40 - op * .18, op > .5 ? C.gold : C.pink); cap(P(0, 0, .02), P(0, 0, .3), .07, .08, C.dark);
    for (let k = 0; k < 3; k++) { const an = [2.3, -2.3, 0][k]; const ls = k === 2 ? a.lash || 0 : 0; let pr = P(Math.cos(an) * .3, Math.sin(an) * .3, .1); const N = 9; for (let i = 1; i <= N; i++) { const t = i / N, cu = t * 4.2 + Math.sin(TIME * 1.7 + k) * .3; const coil = P(Math.cos(an) * (.42 + t * .2 + Math.sin(cu) * .14), Math.sin(an) * (.42 + t * .2) + Math.cos(cu) * .05, .1 + t * .75 - max(0, t - .6) * .9 + Math.cos(cu) * .05), st = P(.3 + t * 2.75, Math.sin(t * 6 + ls * 5) * .1 * (1 - ls), .16 + Math.sin(t * 3.1) * .14); const q = V3.lerp(coil, st, ls); cap(pr, q, .042, .036, C.lotus); ball(q[0], q[1], q[2] + .055, .02, C.claw); pr = q; } } },
  crab(P, a) { const h = .34 + (a.bob || 0) * .03 - (a.flip ? .1 : 0), ti = a.plank || 0; ell(P(0, 0, h), P.d(1, 0, .12), P.d(0, 1, 0), P.d(-.12, 0, 1), .36, .50, .20, C.shell, (u, v, w, l) => w < -.25 ? pick(C.cream, l, 0) : pick(C.shell, l + (hash(floor(u * 7), floor(v * 9)) - .5) * .3, 0)); for (const k of [-1, 1]) { ball(...P(.33, k * .13, h + .13), .045, C.claw); ball(...P(.36, k * .13, h + .15), .025, C.dark); }
    for (const sd of [-1, 1]) { for (let k = 0; k < 3; k++) { const ph = a.ph + k * 2.1 + (sd > 0 ? Math.PI : 0), hip = P(-.02 - k * .13, sd * .42, h), ft = P(.10 - k * .24 + Math.sin(ph) * .1 * a.mv, sd * (.84 + k * .02), max(0, Math.cos(ph)) * .1 * a.mv); const [kn, f] = ik(hip, ft, .3, .36, P.d(0, sd * .4, 1)); cap(hip, kn, .06, .05, C.shell); cap(kn, f, .045, .02, C.claw); }
      const big = sd < 0 ? 1.15 : .95, cl = a.claw || 0, e1 = P(.36 + cl * .1, sd * .52, h - .02 + cl * .1), w = P(.58 + cl * .32 + (a.pinch || 0) * .3, sd * (.34 - cl * .1), h - .06 + cl * .16); cap(P(.24, sd * .36, h), e1, .08, .08, C.shell); cap(e1, w, .09, .12 * big, C.shell); const d = P.d(.8, -sd * .45, 0), op = .10 - (a.pinch || 0) * .07; for (const q of [-1, 1]) cap(V3.add(w, P.d(.05, sd * q * .07, 0)), V3.add(V3.add(w, d, .27 * big), P.d(0, sd * q * op, 0)), .085 * big, .03, C.claw); }
    if (!a.noplank) { const y = P.d(0, 1, 0), pf = -.03 - (a.flip || 0) * .5, pz = h + .24 + ti * .1 - (a.flip || 0) * .32; for (let k = 0; k < 8; k++) { const t0 = -1 + k / 4, t1 = -1 + (k + 1) / 4, cu = t => .14 * t * t * (t > 0 ? 1.6 : .4), g = (t, f, u) => P(pf + f, t * .74, pz + cu(t) + u + t * ti * .12); quad(g(t0, -.17, 0), g(t1, -.17, 0), g(t1, .17, .03), g(t0, .17, .03), k % 3 === 1 ? C.brick : C.wood); quad(g(t0, .17, .03), g(t1, .17, .03), g(t1, .17, .15), g(t0, .17, .15), k & 1 ? C.wood : C.brick); quad(g(t0, -.17, 0), g(t1, -.17, 0), g(t1, -.17, .13), g(t0, -.17, .13), C.wood); } if (!a.flip) for (const k of [-.36, .36]) { cap(P(.16, k, pz + .16), P(.26, k * .8, h - .02), .035, .035, C.coir); cap(P(-.2, k, pz + .13), P(.16, k, pz + .16), .035, .035, C.coir); } } },
};
function huskBody(P, a, sc, big) { // empty coir coat; big = the Chain Tender
  const lean = a.lean || 0, tw = a.tw || 0, U = P.d(Math.sin(lean), 0, Math.cos(lean)), F0 = P.d(Math.cos(lean), 0, -Math.sin(lean)), S0 = P.d(0, 1, 0), F = V3.add([F0[0] * Math.cos(tw), F0[1] * Math.cos(tw), F0[2] * Math.cos(tw)], S0, Math.sin(tw)), S = V3.add([S0[0] * Math.cos(tw), S0[1] * Math.cos(tw), S0[2] * Math.cos(tw)], F0, -Math.sin(tw)), pu = (.86 - (a.down || 0) * .42) * sc, pv = P(a.pf || 0, 0, pu + Math.sin(TIME * 2 + a.ph) * .012), k = sc, at = (f, s, u) => V3.add(V3.add(V3.add(pv, U, u * k), F, f * k), S, s * k);
  const wm = (rows, n) => (i) => (q) => C.coir, n = 12, fray = (r, i) => r.map((p, j) => [p[0], p[1], p[2] + (hash(j, i + floor(k * 9)) - .5) * .09 * k]);
  for (const sd of [1, -1]) { const st = (a.step ? Math.sin(a.ph + (sd > 0 ? 0 : Math.PI)) : 0) * .22 * a.mv, ft = P((sd > 0 ? -.10 : .14) * k + st, sd * .16 * k, .09 * k + max(0, Math.cos(a.ph + (sd > 0 ? 0 : Math.PI))) * .08 * a.mv), hip = V3.add(pv, S0, sd * .12 * k), [kn, an] = ik(hip, ft, .42 * k, .42 * k, P.d(1, 0, 0)); cap(kn, an, .085 * k, .075 * k, C.coir); cap(an, V3.add(an, P.d(1, 0, 0), .16 * k), .075 * k, .06 * k, C.coir); }
  const tier = (c0, r0, c1, r1, i) => { const A = ring(P, c0, F0, S0, r0 * k, r0 * 1.12 * k, n), B = fray(ring(P, c1, F0, S0, r1 * k, r1 * 1.1 * k, n, .1), i); for (let j = 0; j < n; j++) { const q = (j + 1) % n; quad(A[j], A[q], B[q], B[j], C.coir, (u, v, w, l) => pick(C.coir, l + ((j + i) & 1 ? .10 : -.13) + (u > .8 ? -.1 : 0), 0)); } };
  const base = a.pf || 0, foot = u => { const c = P(base * .5, 0, u * k); return c; };
  tier(at(0, 0, -.12), .24, foot(.24 - (a.down || 0) * .16), .37, 3); tier(at(0, 0, .12), .19, foot(.46 - (a.down || 0) * .3), .31, 2); tier(at(0, 0, .46), .20, at(0, 0, .0), .235, 1);
  ell(at(0, 0, .40), F, S, U, .18 * k, (.25 + big * .06) * k, .22 * k, C.coir, (u, v, w, l) => pick(C.coir, l + ((floor(w * 6) + floor(v * 6)) & 1 ? .1 : -.13), 0)); cap(at(.17, -.18, .06), at(.17, .18, .06), .035 * k, .035 * k, C.wick);
  // hood, hollow
  const hd = at(.03, 0, .76), HF = V3.nrm(F); ell(hd, F, S, U, .165 * k, .165 * k, .20 * k, C.coir, (u, v, w, l) => { const e = v * v * 1.5 + (w + .1) * (w + .1) * 1.25; if (u > .25 && e < .62) return big && (floor(v * 5 + 9) & 1) && w > .05 ? pick(C.coir, l - .2, 0) : 0x0d0a14; return pick(C.coir, l + (floor(w * 7) & 1 ? .12 : -.12), 0); }); ball(...at(-.05, 0, .95), .07 * k, C.coir);
  // arms and sleeves
  const RH = P(...a.R.map(v => v * k)), LH = P(...a.L.map(v => v * k)), sr = at(0, .27 + big * .05, .50), sl = at(0, -.27 - big * .05, .50), [er, rh] = ik(sr, RH, .34 * k, .34 * k, P.d(-.5, .7, -.5)), [el, lh] = ik(sl, LH, .34 * k, .34 * k, P.d(-.5, -.7, -.5));
  for (const [s, e, h] of [[sr, er, rh], [sl, el, lh]]) { cap(s, e, .10 * k, .10 * k, C.coir, (x, y, z, l) => pick(C.coir, l + (hash(floor(x * 4), floor(y * 5)) - .5) * .3, 0)); cap(e, h, .10 * k, .065 * k, C.coir); ball(...e, .125 * k, C.coir); ball(...h, .07 * k, C.wick); if (big) { ball(...s, .16 * k, C.coir); } }
  const Sd = V3.nrm(P.d(...a.S));
  if (big) { cap(V3.add(rh, Sd, -.2), V3.add(rh, Sd, .5), .04, .04, C.dark); const up = V3.nrm(V3.cross(Sd, V3.nrm(V3.cross(Sd, [0, 0, 1])))), q = z => V3.add(V3.add(rh, Sd, .72 + Math.sin(z) * .24), up, .24 - Math.cos(z) * .24); cap(V3.add(rh, Sd, .45), q(0), .055, .05, C.steel); for (let i = 0; i < 8; i++) cap(q(i / 8 * 4), q((i + 1) / 8 * 4), .062 - i * .005, .058 - i * .005, C.steel); a.tip = q(2); for (const z of [0, 1]) { const pts = []; for (let i = 0; i <= 7; i++) { const t = i / 7, an = (z ? -1 : 1) * (t - .5) * 2.2; pts.push(at(.21 * Math.cos(an) + .02, .33 * Math.sin(an) * (z ? -1 : 1), .56 - t * .5 + (z ? .08 : 0))); } chainV(pts, .045, C.steel); } if (a.chain) chainV(a.chain, .045, C.steel); }
  else { const pt = t => V3.add(rh, Sd, t); cap(pt(-1.15), pt(.95), .034, .036, C.wood); cap(pt(.95), pt(1.22), .055, .025, C.steel); a.tip = pt(1.2); }
}
// The Gate Ox. local units in metres, 3.2 m at the shoulder with wheels
const OXP = (a, b, c, l) => { const n = hash(floor(a * 13 + 40), floor(c * 11 + b * 3 + 40)); return pick(C.bronze, l + (n > .8 ? .11 : n < .2 ? -.12 : 0) - .06, 0); };
const OXB = (a, b, c, l) => { if (abs(a - .30) < .055 || abs(a + .42) < .05) return pick(C.gold, l, 0); if (abs(c + .30) < .05 && abs(b) > .5) return pick(C.gold, l - .05, 0); const n = hash(floor(a * 15 + 40), floor(c * 11 + 40)); if (n > .93) return pick(C.verd, l, 0); return pick(a > -.42 && a < .30 && c > -.3 ? C.bronze : C.bronze, l + (n > .7 ? .12 : n < .26 ? -.13 : 0) - (a > -.42 && a < .30 && c > -.3 ? .06 : 0), 0); };
MOD.ox = function (P, a) {
  const dn = a.down || 0, br = Math.sin(TIME * 1.6) * .02, h = 1.86 - dn * .62 + br, pit = a.pitch || 0, U = P.d(-Math.sin(pit), 0, Math.cos(pit)), F = P.d(Math.cos(pit), 0, Math.sin(pit)), S = P.d(0, 1, 0), c0 = P(0, 0, h), at = (f, s, u) => V3.add(V3.add(V3.add(c0, F, f), S, s), U, u);
  // legs
  for (const [f, s, ph] of [[1.05, .52, 0], [1.05, -.52, Math.PI], [-1.15, .52, Math.PI], [-1.15, -.52, 0]]) { const st = Math.sin(a.ph + ph) * .42 * a.mv, lf = max(0, Math.cos(a.ph + ph)) * .34 * a.mv + (f > 0 && s > 0 ? (a.scrape || 0) * .3 : 0), sc = f > 0 && s > 0 ? -(a.scrape || 0) * .55 * Math.sin((a.scrapeT || 0) * 9) : 0; const hip = at(f, s, -.25), ft = P(f + st + sc + (dn > .5 ? .35 : 0), s * 1.08, .16 + lf), [kn, an] = ik(hip, ft, .82, .78, P.d(f > 0 ? .9 : -.9, 0, 0)); cap(hip, kn, .36, .24, C.bronze, OXP); cap(kn, an, .22, .18, C.bronze, OXP); cap(V3.lerp(kn, an, .55), V3.lerp(kn, an, .72), .245, .245, C.gold); cap(an, [an[0], an[1], an[2] - .12], .2, .24, C.dark); for (let k = 0; k < 6; k++) { const q = k / 6 * TAU; ball(an[0] + Math.cos(q) * .22, an[1] + Math.sin(q) * .22, an[2] + .1, .05, C.gold); } }
  // body
  ell(at(-.12, 0, 0), F, S, U, 1.62, .82, .86, C.bronze, OXB); ell(at(.85, 0, .20), F, S, U, .85, .74, .84, C.bronze, OXB); ell(at(-1.1, 0, .02), F, S, U, .66, .70, .74, C.bronze, OXP);
  for (const [f, u, s] of [[.75, 1.02, 1], [-.1, .90, 1.25], [-1.0, .76, 1]]) { const b = at(f, 0, u); ell(b, F, S, U, .2 * s, .2 * s, .10 * s, C.gold); cap(b, V3.add(b, U, .3 * s), .075 * s, .02, C.gold); }
  // wheels on each flank
  for (const sd of [-1, 1]) { const w = at(-.32, sd * 1.02, .26), R = 1.02, sp = a.wheel * 1, Q = (an, q, d = 0) => V3.add(V3.add(V3.add(w, F, Math.cos(an) * q), U, Math.sin(an) * q), S, sd * d); const N = 18; for (let k = 0; k < N; k++) { const u = k / N * TAU, v = (k + 1) / N * TAU; for (const d of [-.17, .17]) cap(Q(u, R, d), Q(v, R, d), .10, .10, k % 3 ? C.wood : C.brass); quad(Q(u, R * 1.04, -.17), Q(v, R * 1.04, -.17), Q(v, R * 1.04, .17), Q(u, R * 1.04, .17), C.dark); } for (let k = 0; k < 6; k++) { const u = sp + k / 6 * TAU; cap(Q(u, .1, .1), Q(u, R, .14), .085, .07, C.wood); } for (let k = 0; k < 10; k++) { const u = sp + k / 10 * TAU, A = Q(u, R * .92, -.2), B = Q(u, R * .92, .2), D = Q(u + .07, R * 1.2, .2), E = Q(u + .07, R * 1.2, -.2); quad(A, B, D, E, C.wood); cap(A, E, .045, .045, C.wood); cap(B, D, .045, .045, C.wood); cap(D, E, .05, .05, C.brass); } ball(...V3.add(w, S, sd * .22), .17, C.gold); if (a.water > .02) for (let k = 0; k < 5; k++) { const bx = V3.add(w, F, (a.wdir > 0 ? -1 : 1) * (R * .95 + k * .035)), top = bx[2] + .3 - k * .1, ln = (1.2 + hash(k, sd + 2) * .6) * a.water, sh = (TIME * 3 + k * .37) % .4; for (let z = sh; z < ln; z += .4) cap([bx[0] + S[0] * sd * (k - 2) * .07, bx[1] + S[1] * sd * (k - 2) * .07, max(P(0, 0, .1)[2], top - z)], [bx[0] + S[0] * sd * (k - 2) * .07, bx[1] + S[1] * sd * (k - 2) * .07, max(P(0, 0, .05)[2], top - z - .26)], .04, .025, C.water.slice(4)); } }
  // neck and head
  const hf = 2.02 + (a.thrust || 0) * .45, hu = .20 - (a.head || 0) * .95, hs = (a.swing || 0) * .75, hc = at(hf, hs, hu), nk = at(1.35, hs * .3, .22); cap(nk, V3.lerp(nk, hc, .75), .58, .40, C.bronze, OXP); cap(V3.add(nk, U, -.4), V3.add(V3.lerp(nk, hc, .5), U, -.34), .28, .2, C.gold);
  const ht = a.swing || 0, hp = -.45 - (a.head || 0) * .35 + (a.up || 0) * .8, HF = V3.nrm(V3.add(V3.add([F[0] * Math.cos(hp), F[1] * Math.cos(hp), F[2] * Math.cos(hp)], U, Math.sin(hp)), S, ht * .7)), HS = V3.nrm(V3.cross(U, HF)).map(v => v * (V3.dot(V3.cross(U, HF), S) < 0 ? -1 : 1)), HU = V3.nrm(V3.cross(HF, HS)).map(v => v * (V3.dot(V3.cross(HF, HS), U) < 0 ? -1 : 1)), hz = 1.28, H = (f, s, u) => V3.add(V3.add(V3.add(hc, HF, f * hz), HS, s * hz), HU, u * hz);
  ell(H(0, 0, 0), HF, HS, HU, .59, .45, .46, C.bronze, OXP); ell(H(.40, 0, -.06), HF, HS, HU, .40, .29, .29, C.bronze, OXP); ell(H(.60, 0, -.08), HF, HS, HU, .18, .25, .20, C.dark); if (a.jaw) ell(H(.42, 0, -.28 - a.jaw * .12), HF, HS, HU, .36, .22, .10, C.bronze);
  ell(H(.10, 0, .27), HF, HS, HU, .40, .25, .14, C.gold); ball(...H(.22, 0, .34), .07, C.pink); for (const s of [-1, 1]) { ball(...H(.24, s * .25, .10), .07, a.eye ? [0xff8a3c, 0xffd76a, 0xffffff] : [0x7d1a26, 0xe23b32, 0xffd76a]); ball(...H(.66, s * .09, -.05), .04, C.hair); ell(H(-.14, s * .46, -.02), HS, HF, HU,   .30, .11, .16, C.bronze);
    let pr = H(-.10, s * .26, .22); for (let k = 1; k <= 9; k++) { const t = k / 9, q = H(-.10 + t * .28 - t * t * .1, s * (.26 + Math.sin(t * 1.7) * .78), .22 + t * t * .62 - Math.sin(t * 3) * .10); cap(pr, q,   .17 * (1 - (k - 1) / 10.5), .17 * (1 - k / 11), k === 3 || k === 6 ? C.gold : C.brass); pr = q; } }
  for (let k = 0; k < 7; k++) { const u = k / 7 * TAU, v = (k + 1) / 7 * TAU; cap(H(.72, Math.cos(u) * .12, -.22 + Math.sin(u) * .12), H(.72, Math.cos(v) * .12, -.22 + Math.sin(v) * .12), .03, .03, C.gold); } a.nose = H(.72, 0, -.34); a.mouth = H(.66, 0, -.12); if (a.chain) chainV(a.chain, .05, C.bronze);
  let t0 = at(-1.72, 0, .35); for (let k = 1; k <= 6; k++) { const q = at(-1.78 - Math.sin(k * .5) * .22, Math.sin(TIME * 2 + k * .5) * .05 * k, .35 - k * .22); cap(t0, q, .06, k === 6 ? .1 : .05, k === 6 ? C.hair : C.bronze); t0 = q; }
};
