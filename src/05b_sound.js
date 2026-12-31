// ===== more sound: glass, big bells, rain, and the songs of the archive and the court =====
Object.assign(SFX, {
  screech: p => { tone({ f: 1900, f2: 820, d: .55, g: .13, type: 'sawtooth', lp: 3600, pan: p }); tone({ f: 2350, f2: 990, d: .5, g: .09, type: 'square', lp: 3000, pan: p }); noise({ f: 3400, f2: 1300, d: .5, g: .16, pan: p, q: 3 }); },
  glass: p => { const t = AU.ctx.currentTime; for (let i = 0; i < 7; i++) tone({ f: 2100 + Math.random() * 3200, d: .10 + Math.random() * .22, g: .06, type: 'triangle', t: t + i * .028, pan: p }); noise({ f: 6200, d: .14, g: .16, pan: p, type: 'highpass' }); },
  hum: p => { for (const f of [110, 165, 220.7]) tone({ f, f2: f * 1.02, d: 1.1, g: .10, type: 'triangle', pan: p, a: .25 }); },
  bong: p => { bronzeHit(98, .42, 3.0, p); tone({ f: 49, d: 1.6, g: .4, pan: p, a: .02 }); noise({ f: 700, d: .05, g: .25, pan: p }); },
  steam: p => noise({ f: 2600, f2: 5200, d: .7, g: .22, pan: p, type: 'highpass', a: .06 }),
  chime: p => { bronzeHit(1174, .16, 1.0, p); },
  drip: p => { tone({ f: 900, f2: 1700, d: .06, g: .14, pan: p }); tone({ f: 1500, f2: 2100, d: .05, g: .07, t: AU.ctx.currentTime + .07, pan: p }); },
  tick: p => { bronzeHit(1500 + Math.random() * 900, .018, .10, p); },
  hushS: p => { noise({ f: 2400, f2: 180, d: .8, g: .4, pan: p, q: .6 }); tone({ f: 523, f2: 65, d: .9, g: .22, pan: p }); },
  // the pairs of gear: lightning, thread, a great bell, and the ten faces
  zap: p => { const t = AU.ctx.currentTime; noise({ f: 5200, f2: 900, d: .16, g: .5, pan: p, q: .7 }); noise({ f: 1500, f2: 120, d: .7, g: .42, pan: p, q: .6, t: t + .03 }); tone({ f: 1900, f2: 70, d: .20, g: .22, type: 'sawtooth', lp: 5200, pan: p }); tone({ f: 68, f2: 32, d: .7, g: .55, pan: p, t: t + .02 }); for (let i = 0; i < 5; i++) noise({ f: 6400, d: .03, g: .18, pan: p, type: 'highpass', t: t + .12 + i * .045 + Math.random() * .02 }); },
  pluck: p => { const f = [523, 587, 698][Math.random() * 3 | 0]; tone({ f, f2: f * .985, d: .22, g: .07, type: 'triangle', pan: p }); tone({ f: f * 2.01, d: .10, g: .035, type: 'triangle', pan: p }); },
  yank: p => { const t = AU.ctx.currentTime; tone({ f: 180, f2: 920, d: .16, g: .16, type: 'sawtooth', lp: 2600, pan: p }); for (let i = 0; i < 4; i++) tone({ f: 880 + i * 210, f2: 300, d: .16, g: .08, type: 'triangle', t: t + .12 + i * .018, pan: p }); noise({ f: 3200, f2: 500, d: .18, g: .34, t: t + .11, pan: p, q: .8 }); },
  toll: p => { const t = AU.ctx.currentTime; bronzeHit(73.4, .62, 4.2, p); bronzeHit(110, .22, 2.6, p, t + .02); tone({ f: 41, f2: 30, d: 1.3, g: .7, pan: p }); noise({ f: 900, f2: 90, d: .9, g: .55, pan: p, q: .5 }); noise({ f: 2600, f2: 700, d: 1.3, g: .12, pan: p, t: t + .08, a: .1 }); },
  wakes: p => { const t = AU.ctx.currentTime; [220, 277, 330].forEach((f, i) => tone({ f, f2: f * 1.5, d: .5, g: .07, type: 'triangle', t: t + i * .05, pan: p, a: .05 })); noise({ f: 700, f2: 2200, d: .5, g: .10, pan: p, a: .12, q: 2 }); },
  shriek: p => { const t = AU.ctx.currentTime; tone({ f: 1250, f2: 380, d: .5, g: .16, type: 'sawtooth', lp: 3200, pan: p }); tone({ f: 1330, f2: 420, d: .46, g: .13, type: 'square', lp: 2600, pan: p }); noise({ f: 2600, f2: 700, d: .45, g: .30, pan: p, q: 1.6 }); for (let i = 0; i < 5; i++) tone({ f: 1700 + Math.random() * 1800, d: .12, g: .05, type: 'triangle', t: t + .04 + i * .03, pan: p }); },
});
