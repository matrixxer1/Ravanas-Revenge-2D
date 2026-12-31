// ===== sound: everything is synthesised, nothing is loaded =====
const AU = { ctx: null, mus: .7, sfx: .8, voi: 1, cur: null, duck: 0 };
const mtof = m => 440 * Math.pow(2, (m - 69) / 12);
function auInit() {
  if (AU.ctx) { if (AU.ctx.state === 'suspended') AU.ctx.resume().catch(() => {}); return; }
  try { const A = window.AudioContext || window.webkitAudioContext; if (!A) return; const c = AU.ctx = new A();
    AU.out = c.createDynamicsCompressor(); AU.out.connect(c.destination); AU.mg = c.createGain(); AU.sg = c.createGain(); AU.ag = c.createGain(); AU.vg = c.createGain(); AU.vg.connect(AU.out); AU.mg.connect(AU.out); AU.sg.connect(AU.out); AU.ag.connect(AU.out);
    const n = c.sampleRate, b = AU.noise = c.createBuffer(1, n * 2, n), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    // echo for the strings
    const dl = c.createDelay(1), fb = c.createGain(), lp = c.createBiquadFilter(); dl.delayTime.value = .31; fb.gain.value = .33; lp.type = 'lowpass'; lp.frequency.value = 1700; AU.echo = c.createGain(); AU.echo.gain.value = .3; AU.echo.connect(dl); dl.connect(lp); lp.connect(fb); fb.connect(dl); lp.connect(AU.mg);
    // water and insects
    const w = c.createBufferSource(); w.buffer = b; w.loop = true; const wf = c.createBiquadFilter(); wf.type = 'lowpass'; wf.frequency.value = 420; AU.water = c.createGain(); AU.water.gain.value = 0; w.connect(wf); wf.connect(AU.water); AU.water.connect(AU.ag); w.start();
    const q = c.createOscillator(), qg = c.createGain(), l1 = c.createOscillator(), l1g = c.createGain(), l2 = c.createOscillator(), l2g = c.createGain(); q.type = 'triangle'; q.frequency.value = 4300; l1.type = 'square'; l1.frequency.value = 27; l1g.gain.value = .5; l2.frequency.value = .35; l2g.gain.value = .5; qg.gain.value = 0; AU.bugs = c.createGain(); AU.bugs.gain.value = 0; l1.connect(l1g); l1g.connect(qg.gain); q.connect(qg); const ig = c.createGain(); ig.gain.value = .5; l2.connect(l2g); l2g.connect(ig.gain); qg.connect(ig); ig.connect(AU.bugs); AU.bugs.connect(AU.ag); q.start(); l1.start(); l2.start();
    auVol(); voiceAll(); } catch (e) { AU.ctx = null; }
}
function auVol() { if (!AU.ctx) return; const t = AU.ctx.currentTime; AU.mg.gain.setTargetAtTime(AU.mus * .5 * (AU.duck || VOX.now ? .42 : 1), t, .08); AU.sg.gain.setTargetAtTime(AU.sfx, t, .05); AU.vg.gain.setTargetAtTime(AU.voi * 1.25, t, .05); AU.ag.gain.setTargetAtTime(AU.sfx, t, .05); }
const amb = (w, b) => { if (AU.ctx) { const t = AU.ctx.currentTime; AU.water.gain.setTargetAtTime(w, t, .6); AU.bugs.gain.setTargetAtTime(b, t, .1); } };
function tone(o) { // {f,f2,t,d,g,type,pan,lp,dest,a}
  const c = AU.ctx, t = o.t || c.currentTime, s = c.createOscillator(), g = c.createGain(); s.type = o.type || 'sine'; s.frequency.setValueAtTime(o.f, t); if (o.f2) s.frequency.exponentialRampToValueAtTime(o.f2, t + (o.ft || o.d)); g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(o.g, t + (o.a || .003)); g.gain.exponentialRampToValueAtTime(.0001, t + o.d); let n = g; s.connect(g);
  if (o.lp) { const f = c.createBiquadFilter(); f.type = 'lowpass'; f.frequency.setValueAtTime(o.lp, t); if (o.lp2) f.frequency.exponentialRampToValueAtTime(o.lp2, t + o.d); n.connect(f); n = f; } if (o.pan && c.createStereoPanner) { const p = c.createStereoPanner(); p.pan.value = clamp(o.pan, -1, 1); n.connect(p); n = p; } n.connect(o.dest || AU.sg); if (o.echo) n.connect(AU.echo); s.start(t); s.stop(t + o.d + .02);
}
function noise(o) { const c = AU.ctx, t = o.t || c.currentTime, s = c.createBufferSource(), g = c.createGain(), f = c.createBiquadFilter(); s.buffer = AU.noise; s.loop = true; f.type = o.type || 'bandpass'; f.Q.value = o.q || 1; f.frequency.setValueAtTime(o.f, t); if (o.f2) f.frequency.exponentialRampToValueAtTime(o.f2, t + o.d); g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(o.g, t + (o.a || .003)); g.gain.exponentialRampToValueAtTime(.0001, t + o.d); s.connect(f); f.connect(g); let n = g; if (o.pan && c.createStereoPanner) { const p = c.createStereoPanner(); p.pan.value = clamp(o.pan, -1, 1); n.connect(p); n = p; } n.connect(o.dest || AU.sg); s.start(t, Math.random()); s.stop(t + o.d + .02); }
const bronzeHit = (f, g, d, pan, t) => { for (const [m, k, q] of [[1, 1, 1], [2.01, .55, .8], [2.74, .45, .6], [4.1, .3, .4], [5.43, .2, .3]]) tone({ f: f * m, d: d * q, g: g * k, pan, t }); };
const SFX = {
  knock: (p, t) => { tone({ f: 320, f2: 190, d: .11, g: .5, pan: p, t }); noise({ f: 900, d: .04, g: .35, pan: p, t, q: 2 }); },
  scrape: p => { noise({ f: 700, f2: 420, d: .7, g: .22, pan: p, q: 4, a: .1 }); },
  swing: p => noise({ f: 1100, f2: 380, d: .14, g: .22, pan: p, q: 1.4 }),
  swingB: p => noise({ f: 700, f2: 200, d: .26, g: .34, pan: p, q: 1.2 }),
  reed: p => { noise({ f: 2600, f2: 1100, d: .07, g: .5, pan: p, q: 1.2 }); tone({ f: 240, f2: 110, d: .09, g: .3, type: 'triangle', pan: p }); },
  drum: p => { tone({ f: 170, f2: 62, d: .22, g: .7, pan: p }); noise({ f: 380, d: .05, g: .25, pan: p }); },
  heavy: p => { tone({ f: 130, f2: 38, d: .4, g: .9, pan: p }); noise({ f: 260, d: .2, g: .5, pan: p, type: 'lowpass' }); },
  parry: p => { bronzeHit(880, .22, .7, p); noise({ f: 5200, d: .05, g: .3, pan: p }); },
  brk: p => { bronzeHit(196, .3, 1.1, p); tone({ f: 90, f2: 40, d: .4, g: .6, pan: p }); },
  dodge: p => noise({ f: 520, f2: 1300, d: .18, g: .16, pan: p, q: .8 }),
  perfect: p => { tone({ f: 1320, f2: 660, d: .5, g: .14, pan: p }); noise({ f: 3000, f2: 700, d: .35, g: .12, pan: p, q: 3 }); },
  hurt: p => { tone({ f: 210, f2: 80, d: .18, g: .5, type: 'square', lp: 900, pan: p }); noise({ f: 600, d: .1, g: .4, pan: p }); },
  drink: p => { for (let i = 0; i < 3; i++) tone({ f: 420 + i * 60, f2: 700 + i * 80, d: .07, g: .16, t: AU.ctx.currentTime + i * .1, pan: p }); },
  glint: p => tone({ f: 2400, d: .09, g: .2, type: 'triangle', pan: p }),
  rasp: p => { tone({ f: 420, f2: 120, d: .5, g: .16, type: 'sawtooth', lp: 1100, pan: p }); noise({ f: 1500, f2: 500, d: .5, g: .12, pan: p, q: 3 }); },
  rumble: p => { tone({ f: 58, f2: 44, d: .9, g: .4, type: 'triangle', pan: p, a: .1 }); noise({ f: 90, d: .8, g: .4, type: 'lowpass', pan: p, a: .1 }); },
  creak: p => { for (let i = 0; i < 5; i++) tone({ f: 640 + i * 55, f2: 560 + i * 40, d: .06, g: .08, type: 'square', lp: 2200, t: AU.ctx.currentTime + i * .1, pan: p }); },
  splash: p => { noise({ f: 1400, f2: 400, d: .35, g: .35, pan: p, q: .7 }); },
  wave: p => { noise({ f: 300, f2: 1500, d: .5, g: .7, q: .5, a: .15 }); noise({ f: 900, f2: 200, d: 1.4, g: .5, q: .5, a: .3 }); },
  chain: p => { for (let i = 0; i < 6; i++) bronzeHit(500 + Math.random() * 400, .05, .16, p, AU.ctx.currentTime + i * .055); },
  clank: p => bronzeHit(140, .35, 1.4, p),
  gear: p => { for (let i = 0; i < 8; i++) { noise({ f: 480, d: .05, g: .3, t: AU.ctx.currentTime + i * .13, q: 3 }); } tone({ f: 70, f2: 50, d: 1.2, g: .4, type: 'sawtooth', lp: 260 }); },
  lamp: p => { [62, 69, 74, 78].forEach((m, i) => tone({ f: mtof(m), d: 1.2, g: .13, type: 'triangle', t: AU.ctx.currentTime + i * .09 })); noise({ f: 800, f2: 2400, d: .3, g: .1 }); },
  shell: p => { tone({ f: 1250, d: .08, g: .12, type: 'triangle' }); tone({ f: 1680, d: .12, g: .1, type: 'triangle', t: AU.ctx.currentTime + .06 }); },
  item: p => [62, 66, 69, 74, 78, 81].forEach((m, i) => tone({ f: mtof(m), d: .7, g: .13, type: 'triangle', t: AU.ctx.currentTime + i * .08 })),
  ui: p => tone({ f: 520, d: .05, g: .1, type: 'triangle' }), ok: p => { tone({ f: 520, d: .06, g: .12, type: 'triangle' }); tone({ f: 780, d: .1, g: .1, type: 'triangle', t: AU.ctx.currentTime + .05 }); }, no: p => tone({ f: 150, d: .12, g: .16, type: 'square', lp: 600 }),
  step: p => noise({ f: 300 + Math.random() * 140, d: .045, g: .07, pan: p, q: .9 }), wade: p => noise({ f: 900, f2: 500, d: .1, g: .07, pan: p }),
  super: p => { tone({ f: 110, f2: 440, d: .35, g: .3, type: 'sawtooth', lp: 900 }); noise({ f: 400, f2: 2600, d: .35, g: .3, q: .8 }); },
  rope: p => { noise({ f: 1800, f2: 300, d: .16, g: .6, q: 1 }); tone({ f: 150, f2: 50, d: .3, g: .6 }); },
  roar: p => { tone({ f: 98, f2: 62, d: 1.5, g: .5, type: 'sawtooth', lp: 500, a: .08 }); tone({ f: 104, f2: 60, d: 1.5, g: .4, type: 'sawtooth', lp: 420, a: .08 }); bronzeHit(82, .3, 1.8, 0); },
  hoof: p => { tone({ f: 95, f2: 45, d: .16, g: .55, pan: p }); noise({ f: 500, d: .06, g: .3, pan: p }); },
  die: p => { tone({ f: 330, f2: 60, d: .5, g: .2, type: 'triangle', pan: p }); noise({ f: 1700, f2: 300, d: .5, g: .25, pan: p, q: .8 }); },
  defeat: p => { [62, 61, 57, 50].forEach((m, i) => tone({ f: mtof(m), d: 1.6, g: .18, type: 'triangle', t: AU.ctx.currentTime + i * .28 })); },
  text: p => tone({ f: 260 + Math.random() * 40, d: .025, g: .035, type: 'square', lp: 1300 }),
};
function sfx(n, x, y) { if (!AU.ctx || AU.ctx.state !== 'running' || !SFX[n]) return; let p = 0; if (x !== undefined && EAR) { p = clamp(((x - y) - (EAR.x - EAR.y)) / 9, -.9, .9); const d = hyp(x - EAR.x, y - EAR.y); if (d > 16) return; } try { SFX[n](p); } catch (e) {} }

// ---- recorded voices. VOICE[key] = { a: base64 mp3, d: seconds, e: loudness 0-9 at 30 Hz, w: who, t: words }
let EAR = null, VOICE = {}; const VOX = { now: null, buf: {}, end: 0, last: {} };
function voiceBuf(k) { const v = VOICE[k]; if (!v || !AU.ctx || VOX.buf[k]) return; VOX.buf[k] = 'wait'; try { const b = atob(v.a), u = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); AU.ctx.decodeAudioData(u.buffer).then(q => { VOX.buf[k] = q; }).catch(() => { VOX.buf[k] = null; }); } catch (e) { VOX.buf[k] = null; } }
const voiceAll = () => { for (const k in VOICE) voiceBuf(k); };
function playVoice(k, o = {}) { // main = one spoken line at a time; otherwise a grunt that may overlap
  const v = VOICE[k]; if (!v) return 0; const main = !o.fx; if (main) { stopVoice(); VOX.now = { k, t: 0, d: v.d, e: v.e }; auVol(); } const b = VOX.buf[k]; if (!AU.ctx || AU.ctx.state !== 'running' || !b || b === 'wait') { voiceBuf(k); return v.d; }
  const s = AU.ctx.createBufferSource(), g = AU.ctx.createGain(); s.buffer = b; s.playbackRate.value = o.rate || 1; g.gain.value = o.g || 1; s.connect(g); let n = g; if (o.pan && AU.ctx.createStereoPanner) { const p = AU.ctx.createStereoPanner(); p.pan.value = clamp(o.pan, -.8, .8); g.connect(p); n = p; } n.connect(AU.vg); s.start(); if (main) VOX.now.s = s; if (o.amb) VOX.amb = { s, g, t: AU.ctx.currentTime + v.d }; return v.d; }
// people in the background: one of them at a time, and they fall silent when a fight starts
const ambOn = () => !!(VOX.amb && AU.ctx && VOX.amb.t > AU.ctx.currentTime), ambStop = () => { const a = VOX.amb; if (!a || !AU.ctx) return; VOX.amb = null; try { a.g.gain.setTargetAtTime(.0001, AU.ctx.currentTime, .10); a.s.stop(AU.ctx.currentTime + .6); } catch (e) {} };
function stopVoice() { const n = VOX.now; if (n) { try { n.s && n.s.stop(); } catch (e) {} VOX.now = null; auVol(); } }
function voiceTick() { const n = VOX.now; if (n && (n.t += 1 / 60) > n.d) { VOX.now = null; auVol(); } }
const talkOf = () => { const n = VOX.now; return n ? +(n.e[n.t * 30 | 0] || 0) / 9 : 0; };
function grunt(list, o = {}) { if (VOX.now && o.quiet) return; let k; do k = list[Math.random() * list.length | 0]; while (list.length > 1 && k === VOX.last[list[0]]); VOX.last[list[0]] = k; playVoice(k, { fx: 1, g: o.g || .75, rate: rnd(.95, 1.07), pan: o.pan }); }

// ---- music. Notes are midi numbers, 0 = rest, one entry per step
const N_ = s => s.trim().split(/\s+/).map(v => v === '.' ? 0 : +v);
const SONG = {
  title: { bpm: 74, st: 4, bar: 14, lead: N_('74 . . 77 . 76 . 74 . . 69 . . .   70 . . 74 . 72 . 70 . 69 . . . .   67 . 69 . 70 . 74 . 72 . 70 . 69 .   66 . . 69 . . 74 . . . . . . .'), bass: N_('38 . . . . . . 45 . . . . . .   43 . . . . . . 50 . . . . . .   36 . . . . . . 43 . . . . . .   38 . . . . . . 45 . . . 38 . .'), dr: 'L...h..L..h.h.', pad: [50, 57, 62] },
  tale: { bpm: 60, st: 4, bar: 14, lead: N_('. . . . . . . 62 . . 65 . . .   . . . . 64 . . 62 . . . . . .   . . . . . . . 60 . . 62 . . .   . . 57 . . . . . . . . . . .'), bass: N_('38 . . . . . . . . . . . . .   . . . . . . . 36 . . . . . .'), dr: '..............', pad: [38, 45, 50] },
  dread: { bpm: 92, st: 4, bar: 14, lead: N_('. . . . . . . . . . . . . .'), bass: N_('38 . . 39 . . 38 . . . 36 . . .'), dr: 'L..h..L...L.h.', pad: [38, 39, 45] },
  reservoir: { bpm: 84, st: 4, bar: 12, lead: N_('. . . . . . . . . . . .   69 . . 72 . 74 . . . . . .   . . . . 77 . 74 . 72 . 69 .   67 . . . . . . . . . . .   . . . . . . . . . . . .   69 . . 72 . 74 . . 79 . 77 .   74 . . 72 . . 69 . . 67 . .   62 . . . . . . . . . . .'), bass: N_('38 . . . . . 45 . . . . .   . . . . . . . . . . . .   41 . . . . . 48 . . . . .   36 . . . . . 43 . . . . .'), dr: '......h.....', pad: [50, 57], q: 1 },
  fight: { bpm: 112, st: 4, bar: 12, lead: N_('. . . . . . . . . . . .'), bass: N_('38 . 38 . . 38 39 . 38 . 36 .   38 . 38 . . 38 41 . 39 . 38 .'), dr: 'L.h.L.hhL.h.', pad: [] },
  ox: { bpm: 126, st: 4, bar: 14, lead: N_('62 . 63 . 66 . 67 . 66 . 63 . 62 .   . . . . 69 . 70 . 69 . 67 . 66 .   62 . 63 . 66 . 67 . 69 . 70 . 72 .   70 . 69 . 67 . 66 . 63 . . . . .'), bass: N_('38 38 . 38 . 38 38 . 39 . 39 . 38 .   36 36 . 36 . 36 36 . 38 . 39 . 41 .'), dr: 'L.hL.hL.hL.hh.', pad: [38] },
  ox2: { bpm: 140, st: 4, bar: 14, lead: N_('74 . 75 . 78 . 79 . 78 . 75 . 74 75   74 . 70 . 69 . 67 . 66 . 67 . 69 .   74 . 75 . 78 . 79 . 81 . 82 . 84 .   82 81 79 . 78 79 78 . 75 . 74 . . .'), bass: N_('38 38 50 38 . 38 38 50 39 . 39 51 38 .   36 36 48 36 . 36 36 48 38 . 39 51 41 .'), dr: 'LhhLhhLhLhLhhh', pad: [38, 45] },
  after: { bpm: 66, st: 4, bar: 12, lead: N_('74 . . 78 . . 81 . . 79 . .   78 . . 74 . . 76 . . . . .   74 . . 78 . . 83 . . 81 . .   79 . 78 . 76 . 74 . . . . .'), bass: N_('38 . . . . . 45 . . . . .   43 . . . . . 45 . . . . .'), dr: '............', pad: [50, 57, 66] },
};
const pluck = (m, t, g, long) => { const f = mtof(m); tone({ f, d: long || .55, g, type: 'sawtooth', lp: 2600, lp2: 380, t, dest: AU.mg, echo: 1 }); tone({ f: f * 2.002, d: .22, g: g * .35, type: 'triangle', t, dest: AU.mg }); };
function playMusic(n) { if (AU.cur === n) return; AU.cur = n; AU.i = 0; AU.next = AU.ctx ? AU.ctx.currentTime + .15 : 0; }
function musicTick() { voiceTick(); const c = AU.ctx; if (!c || c.state !== 'running' || !AU.cur) return; const s = SONG[AU.cur]; if (!s) return; if (AU.next < c.currentTime - .3) AU.next = c.currentTime + .05; const dt = 60 / s.bpm / 2 / (s.q ? 1 : 1);
  while (AU.next < c.currentTime + .22) { const i = AU.i, t = AU.next, l = s.lead[i % s.lead.length], b = s.bass[i % s.bass.length], d = s.dr[i % s.dr.length]; if (l) pluck(l, t, .15); if (b) { tone({ f: mtof(b), d: .5, g: .26, type: 'triangle', t, dest: AU.mg }); tone({ f: mtof(b), d: .3, g: .08, type: 'sawtooth', lp: 500, t, dest: AU.mg }); } if (d === 'L') { tone({ f: 128, f2: 54, d: .2, g: .42, t, dest: AU.mg }); noise({ f: 300, d: .04, g: .1, t, dest: AU.mg }); } if (d === 'h') { tone({ f: 330, f2: 210, d: .08, g: .16, t, dest: AU.mg }); noise({ f: 1900, d: .035, g: .1, t, dest: AU.mg }); }
    if (i % s.bar === 0) for (const p of s.pad) tone({ f: mtof(p), d: dt * s.bar * 1.05, g: .035, type: 'triangle', a: .3, t, dest: AU.mg }); AU.i++; AU.next = t + dt; } }
