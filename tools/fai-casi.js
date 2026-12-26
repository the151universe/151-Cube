// Genera app/src/main/assets/web/cases.js dalle fonti (tools/fonti/*.json), tenendo per ogni caso
// il primo algoritmo che il modello del cubo prova giusto. Uso: node tools/fai-casi.js
'use strict';
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..');
const V = require('./verifica.js');
const F = (n) => JSON.parse(fs.readFileSync(path.join(__dirname, 'fonti', n + '.json'), 'utf8'));

const GROUP = { AS: 'Antisune', S: 'Sune', Sune: 'Sune', Pi: 'Pi', H: 'H', U: 'U', T: 'T', L: 'L' };
const ORDER = ['Sune', 'Antisune', 'Pi', 'H', 'U', 'T', 'L'];

function pick(set, raw) {
  const out = [];
  for (const c of raw.casi) {
    const group = GROUP[c.gruppo];
    if (!group) throw new Error('gruppo sconosciuto ' + c.gruppo);
    const good = c.algoritmi.map((a) => V.strip(a.alg)).filter((alg) => V.check(set, { alg, group }).ok);
    if (!good.length) throw new Error(`${c.caso}: nessun algoritmo passa la prova (${c.algoritmi.map((a) => a.alg).join(' | ')})`);
    const num = c.caso.split(' ').pop();
    out.push({ id: `${set}-${group}-${num}`, name: `${group} ${num}`, group, alg: good[0], alt: good.slice(1) });
  }
  out.sort((a, b) => ORDER.indexOf(a.group) - ORDER.indexOf(b.group) || a.name.localeCompare(b.name, 'en', { numeric: true }));
  return { url: raw.url, taken: raw.preso, cases: out };
}

const ort = F('ortega');
const sets = [];
sets.push({ id: 'oll', size: 2, pic: 'oll', short: 'OLL', showBottom: false, name: 'Top face (OLL)', source: ort.fonte,
  cases: ort.oll.map((c) => ({ id: 'oll-' + c.n, n: c.n, name: c.nome, alg: c.alg, alt: c.altri })) });
sets.push({ id: 'pbl', size: 2, pic: 'top', short: 'PBL', showBottom: true, name: 'Both layers (PBL)', source: ort.fonte,
  cases: ort.pbl.map((c) => ({ id: 'pbl-' + c.n, n: c.n, name: c.nome, top: c.sopra, bottom: c.sotto, alg: c.alg, alt: c.altri })) });
// short = l'etichetta corta (pratica); showBottom = la figura mostra anche lo strato di sotto
for (const [id, short, showBottom, name] of [['cll', 'CLL', false, 'CLL'], ['eg1', 'EG-1', true, 'EG-1 (bar on the bottom)'], ['eg2', 'EG-2', true, 'EG-2 (no bar on the bottom)']]) {
  const p = pick(id, F(id.toUpperCase()));
  sets.push({ id, size: 2, pic: 'top', short, showBottom, name, source: p.url + ' (top-voted, taken ' + p.taken + ')', cases: p.cases });
}
// CLL completo = 40 casi + i 2 con la faccia di sopra già fatta (gli stessi della PBL: sotto intatto)
const cll = sets.find((s) => s.id === 'cll');
const pbl = sets.find((s) => s.id === 'pbl');
const pblN = (n) => { const c = pbl.cases.find((x) => x.n === n); if (!c) throw new Error('manca la PBL ' + n); return c; };
cll.cases.push({ id: 'cll-O-1', name: 'Swap 1', group: V.SOLVED_TOP, alg: pblN(5).alg, alt: [], note: 'Top already done, two neighbours swapped: same as Ortega PBL 5.' });
cll.cases.push({ id: 'cll-O-2', name: 'Swap 2', group: V.SOLVED_TOP, alg: pblN(4).alg, alt: [], note: 'Top already done, opposite corners swapped: same as Ortega PBL 4.' });

// EG = 128: oltre ai 40 di ciascun lato, i casi con la faccia di sopra già fatta (le PBL con quel sotto)
for (const id of ['eg1', 'eg2']) {
  ort.pbl_eg[id].forEach((x, i) => sets.find((s) => s.id === id).cases.push({ id: `${id}-O-${i + 1}`, name: x.nome, group: V.SOLVED_TOP, alg: x.alg, alt: [], note: 'Top face already done: only the layers move (' + ort.pbl_eg.fonte.split(' ')[0] + ').' }));
}

/* ---------- il 3x3 ---------- */
const C3 = V.C3, S3 = C3.solved();
const slug = (t) => t.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
// le liste dell'ultimo strato si mostrano già girate dal verso giusto: il giro y davanti si toglie (come sul 2x2)
const LAST_LAYER = ['pll', 'oll3', 'cmll'];
function pick3(set, file, name) {
  const raw = F(file), out = [], keys = new Set();
  for (const c of raw.casi) {
    const good = c.algoritmi.map((a) => a.alg.trim()).filter((alg) => V.check3(set, { alg, group: c.gruppo }).ok);
    if (!good.length) throw new Error(`${c.caso}: nessun algoritmo passa la prova (${c.algoritmi.map((a) => a.alg).join(' | ')})`);
    const alg = LAST_LAYER.includes(set) ? good[0].replace(/^(y[2']?\s+)+/, '') : good[0];
    const key = V.caseKey3(set, alg);
    if (keys.has(key)) throw new Error(`${c.caso}: stesso caso di un altro`);
    keys.add(key);
    // le altre liste dello stesso caso, scritte dal verso della figura
    const alt = good.slice(1).filter((a) => V.caseKey3(set, a) === key).map((a) => V.fromHere(set, alg, a)).filter(Boolean);
    out.push(Object.assign({ id: set + '-' + slug(c.caso), name: c.caso, group: c.gruppo, alg, alt }, name ? name(c, alg) : {}));
  }
  return { source: raw.url + ' (top-voted, taken ' + raw.preso + ')', cases: out };
}
// pic: la figura (top = lo strato di sopra, oll = solo il colore di sopra acceso, iso = il cubo di tre quarti);
// mask: quali pezzi restano colorati; titles: i nomi dei gruppi come si leggono
const base = F('3x3-base');
const baseSet = (groups) => base.casi.filter((c) => groups.includes(c.gruppo)).map((c) => Object.assign({ id: 'lbl-' + c.id, name: c.nome, group: c.gruppo, cls: c.classe, alg: c.alg, alt: [] }, c.gruppo === 'corner' ? { mask: 'first' } : {}));
sets.push({ id: 'lbl', size: 3, pic: 'iso', mask: 'f2l', short: 'Layers', name: 'First two layers, piece by piece', source: base.fonte,
  titles: { corner: 'First layer corners', edge: 'Middle layer edges' }, cases: baseSet(['corner', 'edge']) });
sets.push({ id: 'cross', size: 3, pic: 'oll', short: 'Cross', name: 'Cross on top', source: base.fonte, cases: baseSet(['cross']) });
sets.push(Object.assign({ id: 'f2l', size: 3, pic: 'iso', mask: 'f2l', short: 'F2L', name: 'First two layers (F2L)' }, pick3('f2l', '3x3-F2L')));
// i 7 casi con la croce fatta hanno il nome della forma (Sune, Pi…), lo stesso del 2x2: lo dice il modello
sets.push(Object.assign({ id: 'oll3', size: 3, pic: 'oll', short: 'OLL', name: 'Top face (OLL)', titles: { OCLL: 'Cross done (OCLL)' } },
  pick3('oll3', '3x3-OLL', (c, alg) => (c.gruppo === 'OCLL' ? { kind: V.cornerKind(C3.setupState(alg)), name: V.cornerKind(C3.setupState(alg)) + ' (' + c.caso + ')' } : {}))));
sets.push(Object.assign({ id: 'pll', size: 3, pic: 'top', short: 'PLL', name: 'Last layer (PLL)',
  titles: { EPLL: 'Edges only', 'Adj Swap': 'Two neighbour corners swap', 'Opp Swap': 'Two opposite corners swap' } }, pick3('pll', '3x3-PLL')));
sets.push(Object.assign({ id: 'cmll', size: 3, pic: 'top', mask: 'roux', short: 'CMLL', name: 'Top corners (CMLL)', titles: { Solved: 'Top already done' } }, pick3('cmll', '3x3-CMLL')));

for (const s of sets) for (const c of s.cases) {
  if (s.size === 3) {
    const r = V.check3(s.id, c);
    if (!r.ok) throw new Error(`${s.id} ${c.name}: ${r.why}`);
    // la preparazione: al contrario un'altra lista che porta allo stesso identico cubo, se c'è; se no la lista stessa
    const other = c.alt.map(V.lower).find((pre) => C3.solveWith(C3.apply(S3, pre), c.alg) !== null);
    c.setup = other || V.lower(c.alg);
    continue;
  }
  const r = V.check(s.id, c);
  if (!r.ok) throw new Error(`${s.id} ${c.name}: ${r.why}`);
  // anche ogni «Also works» è provato: uno sbagliato ferma il generatore (#2eg7)
  for (const a of c.alt || []) {
    const ra = V.check(s.id, Object.assign({}, c, { alg: V.strip(a) }));
    if (!ra.ok) throw new Error(`${s.id} ${c.name}: «Also works» ${a}: ${ra.why}`);
  }
  c.setup = V.setupFor(s.id, c);
}
const body = '/* GENERATO da tools/fai-casi.js — non si modifica a mano. Ogni algoritmo è provato dal modello (tests/run.mjs). */\n' +
  '(function (root) {\n  var CASES = ' + JSON.stringify(sets, null, 1) + ';\n' +
  "  if (typeof module !== 'undefined' && module.exports) module.exports = CASES; else root.CASES = CASES;\n})(this);\n";
const dest = path.join(ROOT, 'app/src/main/assets/web/cases.js');
const tmp = dest + '.' + process.pid + '.tmp';
fs.writeFileSync(tmp, body);
fs.renameSync(tmp, dest);
console.log(sets.map((s) => s.id + ' ' + s.cases.length).join(' · '));
