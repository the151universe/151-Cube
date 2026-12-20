// La prova di ogni caso, usata dal generatore e dai test: un algoritmo vale solo se il modello lo dimostra.
'use strict';
const path = require('path');
const C = require(path.join(__dirname, '..', 'app/src/main/assets/web/cube.js'));
const S = C.solved();

// le rotazioni del cubo all'inizio non cambiano il caso: si tolgono (il cubo si mostra già girato)
function strip(alg) { return alg.trim().replace(/^([xyz][2']?\s+)+/, '').trim(); }
const setupState = C.setupState;
const U = (k) => C.AUF[k];
// i casi con la faccia di sopra già fatta (si muovono solo gli strati): un nome solo per generatore e prova
const SOLVED_TOP = 'Solved top';

// il tipo di faccia di sopra: la firma più piccola fra i 4 giri di U
function ollKind(state) {
  let best = null;
  for (let k = 0; k < 4; k++) {
    const s = C.topTwists(k ? C.apply(state, U(k)) : state, 'U').join('');
    if (best === null || s < best) best = s;
  }
  return best;
}
// la firma di un caso, uguale per tutti i giri di U prima e dopo
function caseKey(alg) {
  let best = null;
  for (let j = 0; j < 4; j++) for (let k = 0; k < 4; k++) {
    const s = C.apply(S, U(j) + ' ' + C.invert(alg) + ' ' + U(k)).join('');
    if (best === null || s < best) best = s;
  }
  return best;
}
const OLL_OF = {};
function ollNames() {
  if (Object.keys(OLL_OF).length) return OLL_OF;
  const o = require(path.join(__dirname, 'fonti', 'ortega.json')).oll;
  o.forEach((c) => { OLL_OF[ollKind(setupState(c.alg))] = c.nome; });
  return OLL_OF;
}

function check(set, c) {
  let st;
  try { st = setupState(c.alg); } catch (e) { return { ok: false, why: e.message }; }
  // la prima faccia va sotto col suo colore, la faccia di sopra col suo
  const up = C.faceSolid(st, 'U') && C.faceColors(st, 'U')[0] === 'U';
  const down = C.faceSolid(st, 'D') && C.faceColors(st, 'D')[0] === 'D';
  if (set === 'oll') {
    if (!down) return { ok: false, why: 'the first face is not kept' };
    if (up) return { ok: false, why: 'top already done' };
    if (ollNames()[ollKind(st)] !== c.name) return { ok: false, why: 'top shape is ' + ollNames()[ollKind(st)] };
    return { ok: true };
  }
  if (set === 'pbl') {
    if (!up || !down) return { ok: false, why: 'faces not both done' };
    const t = C.layerKind(st, 'U'), b = C.layerKind(st, 'D');
    if (t !== c.top || b !== c.bottom) return { ok: false, why: `layers are ${t}/${b}` };
    return { ok: true };
  }
  if (!down) return { ok: false, why: 'bottom face not done' };
  const bottom = C.layerKind(st, 'D');
  if (set === 'cll' && !C.bottomIntact(st)) return { ok: false, why: 'bottom layer broken' };
  if (set === 'eg1' && bottom !== 'adj') return { ok: false, why: 'bottom is ' + bottom };
  if (set === 'eg2' && bottom !== 'diag') return { ok: false, why: 'bottom is ' + bottom };
  if (c.group === SOLVED_TOP) return up ? { ok: true } : { ok: false, why: 'top not done' };
  if (up) return { ok: false, why: 'top already done' };
  if (ollNames()[ollKind(st)] !== c.group) return { ok: false, why: `top shape is ${ollNames()[ollKind(st)]}, not ${c.group}` };
  return { ok: true };
}

// come mettere il caso sul cubo vero partendo da risolto: l'inverso di un altro algoritmo dello stesso caso
// (così la preparazione non suggerisce la soluzione), altrimenti dell'algoritmo stesso
function setupFor(set, c) {
  const key = caseKey(c.alg);
  for (const a of c.alt || []) {
    if (/[xyz]/.test(a)) continue;
    try { if (check(set, Object.assign({}, c, { alg: a })).ok && caseKey(a) === key) return C.invert(a); } catch (e) { /* alg illeggibile: si salta */ }
  }
  return C.invert(c.alg);
}

module.exports = { strip, check, caseKey, setupFor, SOLVED_TOP };
