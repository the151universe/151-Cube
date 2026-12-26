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
function ollKind(state, K = C) {
  let best = null;
  for (let k = 0; k < 4; k++) {
    const s = K.topTwists(k ? K.apply(state, U(k)) : state, 'U').join('');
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

/* ---------- il 3x3 ---------- */
const C3 = C.of(3), S3 = C3.solved(), ST = C3.STICKERS;
// dove sta un adesivo (posizione del suo pezzo)
const zeros = (s) => s.p.filter((v) => v === 0).length;
const AT = {
  centre: (s) => zeros(s) === 2,
  dEdge: (s) => s.p[1] === -1 && zeros(s) === 1,
  dCorner: (s) => s.p[1] === -1 && zeros(s) === 0,
  midEdge: (s) => s.p[1] === 0 && zeros(s) === 1,
  f2l: (s) => s.p[1] <= 0,
  top: (s) => s.p[1] === 1,
  blocks: (s) => s.p[0] !== 0 && s.p[1] <= 0, // i due blocchi 1x2x3 del Roux
};
const at = (x, y, z) => (s) => s.p[0] === x && s.p[1] === y && s.p[2] === z;
// tutti gli adesivi di quei posti hanno il colore di casa
const home = (st, where) => ST.every((s, i) => !where(s) || st[i] === s.face);
// la stessa lista applicata ai numeri degli adesivi dice dove è finito ogni pezzo: posto → adesivo di casa
const IDENT = ST.map((s, i) => i);
const lower = (alg) => C3.invert(C3.flat(alg).moves); // la lista al contrario, a sole facce
// la croce di sopra: quanti spigoli hanno il colore di sopra in su, e come stanno
function crossShape(st) {
  const up = ST.map((s, i) => (s.p[1] === 1 && zeros(s) === 1 && s.n[1] === 1 && st[i] === 'U' ? s.p : null)).filter(Boolean);
  if (up.length === 4) return 'cross';
  if (up.length === 0) return 'dot';
  if (up.length !== 2) return '?';
  return up[0][0] === -up[1][0] && up[0][2] === -up[1][2] ? 'line' : 'L';
}
const topDone = (st) => ST.every((s, i) => s.n[1] !== 1 || st[i] === 'U');
const solvedTop = (st) => C3.AUF.some((u) => C3.isSolved(u ? C3.apply(st, u) : st));
// gli angoli di sopra a posto fra loro (a meno di un giro di sopra)
const cornersPlaced = (st) => C3.AUF.some((u) => home(u ? C3.apply(st, u) : st, (s) => s.p[1] === 1 && zeros(s) === 0));
// il nome della forma degli angoli di sopra (Sune, Pi…): la stessa del 2x2, gli angoli hanno le stesse coordinate
const cornerKind = (st) => (ST.every((s, i) => !(s.p[1] === 1 && zeros(s) === 0 && s.n[1] === 1) || st[i] === 'U') ? SOLVED_TOP : ollNames()[ollKind(st, C3)]);
const CMLL_GROUP = { Solved: SOLVED_TOP, Sune: 'Sune', 'Anti Sune': 'Antisune', Pi: 'Pi', H: 'H', U: 'U', T: 'T', L: 'L' };

// la prova di un caso del 3x3: { ok, why }
function check3(set, c) {
  let st, id;
  try { st = C3.setupState(c.alg); id = C3.apply(IDENT, lower(c.alg)); } catch (e) { return { ok: false, why: e.message }; }
  const no = (why) => ({ ok: false, why });
  if (C3.isSolved(st)) return no('does nothing');
  if (set === 'pll') {
    if (!home(st, AT.f2l)) return no('first two layers not kept');
    if (!topDone(st)) return no('top face not done');
    if (solvedTop(st)) return no('already solved');
    return { ok: true };
  }
  if (set === 'oll3') {
    if (!home(st, AT.f2l)) return no('first two layers not kept');
    if (topDone(st)) return no('top face already done');
    const cross = crossShape(st), kind = cornerKind(st);
    if (c.group === 'OCLL' && cross !== 'cross') return no('edges not done: ' + cross);
    if (c.group === 'All Corners Oriented' && kind !== SOLVED_TOP) return no('corners are ' + kind);
    if (c.group === 'Dot Case' && cross !== 'dot') return no('edges are ' + cross);
    return { ok: true };
  }
  if (set === 'f2l') {
    const slot = (s) => (at(1, -1, 1)(s) || at(1, 0, 1)(s));
    if (!home(st, (s) => AT.centre(s) || AT.dEdge(s))) return no('cross not kept');
    if (!home(st, (s) => (AT.dCorner(s) || AT.midEdge(s)) && !slot(s))) return no('another pair is not kept');
    if (home(st, slot)) return no('the pair is already in');
    return { ok: true };
  }
  if (set === 'cmll') {
    if (!home(st, AT.blocks)) return no('blocks not kept');
    if (cornersPlaced(st) && cornerKind(st) === SOLVED_TOP) return no('corners already done');
    if (cornerKind(st) !== CMLL_GROUP[c.group]) return no(`corners are ${cornerKind(st)}, not ${c.group}`);
    return { ok: true };
  }
  if (set === 'lbl' || set === 'cross') {
    // dove è finito un adesivo di casa: [posizione, normale]
    const where = (hx, hy, hz, hn) => { const h = ST.findIndex((s) => at(hx, hy, hz)(s) && s.face === hn); const i = id.indexOf(h); return ST[i]; };
    if (c.group === 'corner') {
      const mine = at(1, -1, 1);
      if (!home(st, (s) => AT.centre(s) || AT.dEdge(s) || (AT.dCorner(s) && !mine(s)))) return no('first layer not kept');
      const w = where(1, -1, 1, 'D');
      if (!at(1, 1, 1)(w)) return no('corner is not above its place');
      if (w.face !== c.cls) return no('its first-face sticker looks ' + w.face);
      return { ok: true };
    }
    if (c.group === 'edge') {
      const x = c.cls === 'R' ? 1 : -1, mine = at(x, 0, 1);
      if (!home(st, (s) => AT.centre(s) || s.p[1] === -1 || (AT.midEdge(s) && !mine(s)))) return no('first layer or another edge not kept');
      const w = where(x, 0, 1, 'F');
      if (!at(0, 1, 1)(w) || w.face !== 'F') return no('edge is not at the front, matching the front centre');
      return { ok: true };
    }
    if (c.group === 'cross') {
      if (!home(st, AT.f2l)) return no('first two layers not kept');
      if (crossShape(st) !== c.cls) return no('top edges are ' + crossShape(st));
      return { ok: true };
    }
  }
  return no('unknown set ' + set);
}

// la firma di un caso del 3x3: uguale per le liste che risolvono lo stesso caso
function caseKey3(set, alg) {
  const inv = lower(alg);
  let best = null;
  const keep = (s) => { if (best === null || s < best) best = s; };
  for (let j = 0; j < 4; j++) {
    if (set === 'oll3') keep(C3.apply(S3, inv + ' ' + U(j)).map((v, i) => (AT.top(ST[i]) ? (v === 'U' ? 1 : 0) : '')).join(''));
    else if (set === 'f2l') { const id = C3.apply(IDENT, inv + ' ' + U(j)); keep(ST.map((s, i) => (at(1, -1, 1)(s) || at(1, 0, 1)(s) ? id.indexOf(i) : '')).join(',')); }
    else for (let k = 0; k < 4; k++) {
      const t = C3.apply(S3, U(j) + ' ' + inv + ' ' + U(k));
      keep(set === 'cmll' ? t.filter((v, i) => AT.top(ST[i]) && zeros(ST[i]) === 0).join('') : t.join(''));
    }
  }
  return best;
}
// dove porta una lista di quel set: ciò che dev'essere vero alla fine (il cubo rimesso come lo si teneva)
const GOAL = {
  pll: solvedTop,
  oll3: (st) => home(st, AT.f2l) && topDone(st),
  f2l: (st) => home(st, AT.f2l),
  cmll: (st) => home(st, AT.blocks) && cornersPlaced(st) && cornerKind(st) === SOLVED_TOP,
};
// un'altra lista dello stesso caso, scritta dal verso della figura: davanti il giro del cubo che serve (y), se serve
function fromHere(set, main, other) {
  const st = C3.setupState(main), bare = other.trim().replace(/^(y[2']?\s+)+/, '');
  for (const y of ['', 'y', 'y2', "y'"]) {
    const a = (y + ' ' + bare).trim(), back = C3.invert(C3.flat(a).rot || 'y y y y');
    if (GOAL[set](C3.apply(C3.apply(st, a), back))) return a;
  }
  return null;
}

// come mettere il caso sul cubo vero partendo da risolto: l'inverso di un altro algoritmo dello stesso caso
// (così la preparazione non suggerisce la soluzione), altrimenti dell'algoritmo stesso
// sul 2x2 un giro di tutto il cubo è lo stesso di due facce opposte: così una preparazione si scrive a sole facce
const TURN_AS_FACES = { x: "R L'", y: "U D'", z: "F B'" };
function facesOnly(alg) {
  const f = C.flat(alg);
  const tail = C.parse(f.rot).map((r) => C.parse(TURN_AS_FACES[r.base]).map((m) => C.fmt({ base: m.base, turns: (m.turns * r.turns) % 4 })).join(' ')).join(' ');
  const out = C.simplify(f.moves + ' ' + tail);
  if (C.apply(S, out).join('') !== C.apply(S, alg).join('')) throw new Error('preparazione a sole facce diversa: ' + alg);
  return out;
}
function setupFor(set, c) { return facesOnly(setupWith(set, c)); }
function setupWith(set, c) {
  const key = caseKey(c.alg);
  for (const a of c.alt || []) {
    if (/[^RLUDFB2' ]/.test(a)) continue; // la preparazione si scrive con le sole facce
    try { if (check(set, Object.assign({}, c, { alg: a })).ok && caseKey(a) === key) return C.invert(a); } catch (e) { /* alg illeggibile: si salta */ }
  }
  return C.invert(c.alg);
}

module.exports = { strip, check, caseKey, setupFor, SOLVED_TOP, check3, caseKey3, fromHere, cornerKind, lower, C3 };
