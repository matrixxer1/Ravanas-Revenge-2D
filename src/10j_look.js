// ===== looking around in the pause scenes: the mouse, the right stick, or the phone itself =====
const GYR = { at: 0, d: null, b: null, x: 0, y: 0, asked: 0, has: 0 }, coarse = () => { try { return matchMedia('(pointer: coarse)').matches; } catch (e) { return false; } };
const gyrM = (a, b, g) => { const r = Math.PI / 180, cA = Math.cos(a * r), sA = Math.sin(a * r), cB = Math.cos(b * r), sB = Math.sin(b * r), cG = Math.cos(g * r), sG = Math.sin(g * r); return [cA * cG - sA * sB * sG, -cB * sA, cG * sA * sB + cA * sG, cG * sA + cA * sB * sG, cA * cB, sA * sG - cA * cG * sB, -cB * sG, sB, cB * cG]; };
// how far the phone has turned since the scene opened, as seen on the screen whichever way it is held. 22 degrees is a full look
function gyrEvent(e) {
  if (e.beta === null || e.beta === undefined || e.gamma === null) return; GYR.at = performance.now(); GYR.has = 1; const m = gyrM(e.alpha || 0, e.beta, e.gamma); if (!GYR.b) GYR.b = m; const b = GYR.b, D = (i, j) => b[i] * m[j] + b[3 + i] * m[3 + j] + b[6 + i] * m[6 + j];
  const rx = (D(2, 1) - D(1, 2)) / 2, ry = (D(0, 2) - D(2, 0)) / 2, th = ((screen.orientation && screen.orientation.angle) || window.orientation || 0) * Math.PI / 180, c = Math.cos(th), s = Math.sin(th), k = 1 / Math.sin(22 * Math.PI / 180);
  GYR.x = clamp(-(rx * s + ry * c) * k, -1.15, 1.15); GYR.y = clamp((rx * c - ry * s) * k, -1.15, 1.15);
  // held at the edge for long, that way of holding it slowly becomes the new middle
  const q = hyp(GYR.x, GYR.y) > .9 ? .012 : .0025; for (let i = 0; i < 9; i++) b[i] = lerp(b[i], m[i], q); for (let r = 0; r < 9; r += 3) { const l = Math.hypot(b[r], b[r + 1], b[r + 2]) || 1; b[r] /= l; b[r + 1] /= l; b[r + 2] /= l; }
}
const gyrHold = () => { GYR.b = null; GYR.x = GYR.y = 0; };
function gyrStart() { // iPhones only allow this from a tap, after asking the player once
  if (GYR.asked || typeof DeviceOrientationEvent === 'undefined' || !coarse()) return; GYR.asked = 1; const go = () => addEventListener('deviceorientation', gyrEvent), ask = DeviceOrientationEvent.requestPermission; try { if (typeof ask === 'function') ask.call(DeviceOrientationEvent).then(r => { if (r === 'granted') go(); }).catch(() => {}); else go(); } catch (e) {}
}
addEventListener('touchend', gyrStart, { passive: true }); addEventListener('orientationchange', gyrHold);
const gyrOn = () => GYR.has && OPT.gyro !== 0 && performance.now() - GYR.at < 600;
const lookXY = () => { const r = inp.rs || [0, 0]; if (TCH.m && !gyrOn()) return [(inp.mx - 1) / VW * 2 - 1, 1 - (inp.my - 1) / VH * 2]; if (gyrOn()) return [GYR.x, GYR.y]; if (hyp(r[0], r[1]) > .15 || inp.dev === 'pad') return [r[0], -r[1]]; return coarse() ? [0, 0] : [(inp.mx - 1) / VW * 2 - 1, 1 - (inp.my - 1) / VH * 2]; };
