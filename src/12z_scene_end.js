// ---- what the game sees
const LIVE = { st: null, kit: null, S: null, key: '', T: 0, dead: 0 }, IN = { mx: 0, my: 0, hit: 0, calm: 0, bolt: null }, MAKES = { title: sceneStandoff };
const inPoly = (p, x, y) => { let c = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) if ((p[i][1] > y) !== (p[j][1] > y) && x < (p[j][0] - p[i][0]) * (y - p[i][1]) / (p[j][1] - p[i][1]) + p[i][0]) c = !c; return c; };
return {
  boot(mesh) { MESH = mesh; const c = document.createElement('canvas'); try { LIVE.st = new Stage(c); LIVE.kit = new Kit(LIVE.st); } catch (e) { LIVE.dead = 1; console.warn('menu scenes are off:', e.message); return false; } c.addEventListener('webglcontextlost', e => { e.preventDefault(); LIVE.dead = 1; LIVE.S = null; }); c.addEventListener('webglcontextrestored', () => { try { LIVE.st = new Stage(c); LIVE.kit = new Kit(LIVE.st); LIVE.dead = 0; LIVE.key = ''; } catch (e) {} }); return true; },
  get ok() { return !LIVE.dead && !!LIVE.st; }, get canvas() { return LIVE.st.cv; }, get T() { return LIVE.T; }, get S() { return LIVE.S; }, live: LIVE,
  // open a scene. The same one with the same words is kept as it is
  open(name, words, opt = {}) { if (!this.ok) return false; const key = name + '|' + words.join('|') + '|' + JSON.stringify(opt); if (LIVE.key === key && LIVE.S) return true; try { LIVE.S = MAKES[name](LIVE.st, LIVE.kit, words, opt); } catch (e) { console.warn(e); LIVE.dead = 1; return false; } LIVE.key = key; LIVE.T = opt.from || 0; return true; },
  tick(mx, my, calm, bolt) { const S = LIVE.S; if (!S) return; LIVE.T += 1 / 60; IN.calm = calm; IN.bolt = bolt; IN.mx += (clamp(mx, -1, 1) - IN.mx) * .06; IN.my += (clamp(my, -1, 1) - IN.my) * .06; S.tick(LIVE.T, IN); IN.hit = 0; },
  draw(W, H) { LIVE.st.size(W, H); LIVE.st.draw(LIVE.S, LIVE.T); }, sel(i) { if (LIVE.S && LIVE.S.sel !== i) { LIVE.S.sel = i; IN.hit = .35; } }, pulse() { IN.hit = 1; },
  hit(x, y) { const S = LIVE.S; if (!S || !LIVE.st.VP) return -1; return S.words.findIndex(w => { const p = w.poly().map(q => LIVE.st.proj(q)); return p.every(Boolean) && inPoly(p, x, y); }); }
};
})();
