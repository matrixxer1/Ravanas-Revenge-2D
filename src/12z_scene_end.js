// ---- what the thread sees
const LIVE = { st: null, kit: null, S: null, key: '', T: 0, dead: 0, keep: new Map() }, IN = { mx: 0, my: 0, hit: 0, calm: 0, bolt: null }, MAKES = { title: sceneStandoff, A1: sceneLanding, A2: sceneChain, A3: sceneReeds, A4: sceneLoft, A5: sceneOx, B1: sceneGarden, B2: sceneSplit, B3: sceneMirror, B4: scenePaws, B5: sceneKite, C1: sceneRoad, C2: sceneWell, C3: sceneLoom, C4: sceneForge, C5: sceneBell, king: sceneMaw };
// the moment each still picture shows, in seconds. 4 if it is not named here
const POSE = { 'C3+': 7.4 }, REST = { A5: 420, B2: 420, C3: 420 }; // and how long cloth and hanging signs need to come to rest
return {
  async boot(mesh, back) { try { await openPack(mesh); } catch (e) { LIVE.dead = 1; console.warn('menu scenes are off:', e.message); return false; } const c = mkCv(480, 270); const go = () => { LIVE.st = new Stage(c); LIVE.kit = new Kit(LIVE.st); LIVE.st.skyP(SKYD); LIVE.st.skyP(SKYN); LIVE.keep.clear(); LIVE.S = null; LIVE.key = ''; }; try { go(); } catch (e) { LIVE.dead = 1; console.warn('menu scenes are off:', e.message); return false; }
    c.addEventListener('webglcontextlost', e => { e.preventDefault(); LIVE.dead = 1; LIVE.S = null; if (back) back(false); }); c.addEventListener('webglcontextrestored', () => { try { go(); LIVE.dead = 0; if (back) back(true); } catch (e) {} }); return true; },
  // the finest models come later, in a file of their own. Scenes that were made without them are made again
  async models(q) { try { await openHD(q); } catch (e) { console.warn('fine models are off:', e.message); return false; } for (const [k, S] of LIVE.keep) if (/^(A5|B3|B5|king)/.test(k)) { LIVE.st.free(S); LIVE.keep.delete(k); if (LIVE.S === S) { LIVE.S = null; LIVE.key = ''; } } return true; },
  get ok() { return !LIVE.dead && !!LIVE.st; }, get canvas() { return LIVE.st.cv; }, get T() { return LIVE.T; }, set T(v) { LIVE.T = v; }, get S() { return LIVE.S; }, live: LIVE,
  // open a scene. The last two stay ready, so going back and forth between two areas builds nothing
  open(name, words, opt = {}) { if (!this.ok) return false; const key = name + '|' + words.join('|') + '|' + JSON.stringify(opt), K = LIVE.keep; if (LIVE.key === key && LIVE.S) return true; let S = K.get(key); if (S) K.delete(key); else { while (K.size > 1) { const [k, o] = K.entries().next().value; K.delete(k); LIVE.st.free(o); } LIVE.st.log = []; ROUND = 1; try { S = MAKES[name](LIVE.st, LIVE.kit, words, opt); S.own = LIVE.st.log; } catch (e) { console.warn(e); LIVE.st.log = null; LIVE.dead = 1; return false; } LIVE.st.log = null; S.at = name + (opt.boss ? '+' : ''); } K.set(key, S); LIVE.S = S; LIVE.key = key; LIVE.T = opt.from || 0; return true; },
  tick(mx, my, calm, bolt) { const S = LIVE.S; if (!S) return; LIVE.T += 1 / 60; IN.calm = calm; IN.bolt = bolt; IN.mx += (clamp(mx, -1, 1) - IN.mx) * .06; IN.my += (clamp(my, -1, 1) - IN.my) * .06; S.tick(LIVE.T, IN); IN.hit = 0; S.rest = 0; },
  // for a still picture: go on to a good moment, then let the chosen word come to rest while time stands still. No looking around, no lightning
  still() { const S = LIVE.S; if (!S) return; IN.mx = IN.my = 0; while (LIVE.T < (POSE[S.at] || 4)) this.tick(0, 0, 1, null); const I = { mx: 0, my: 0, hit: 0, calm: 1, bolt: null }; for (let i = S.rest ? 60 : REST[S.at.slice(0, 2)] || 60; i > 0; i--) S.tick(LIVE.T, I); S.rest = 1; IN.hit = 0; },
  // one pixel of the scene is one pixel of the game: the size of the main menu, for every scene
  draw(W, H) { LIVE.st.SS = 2; LIVE.st.size(W, H); LIVE.st.draw(LIVE.S, LIVE.T); }, sel(i) { if (LIVE.S && LIVE.S.sel !== i) { LIVE.S.sel = i; IN.hit = .35; } }, pulse() { IN.hit = 1; },
  // where the words are on the screen now
  info() { const S = LIVE.S, st = LIVE.st; if (!S || !st.VP) return null; const pr = p => { const q = st.proj(p); return q && [q[0], q[1]]; }; return { mid: S.words.map(w => pr(w.mid())), poly: S.words.map(w => { const p = w.poly().map(pr); return p.every(Boolean) ? p : null; }), grid: S.grid || null }; }
};
};
