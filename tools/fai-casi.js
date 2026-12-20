// Genera app/src/main/assets/web/cases.js dalle fonti (tools/fonti/*.json), tenendo per ogni caso
// il primo algoritmo che il modello del cubo prova giusto. Uso: node tools/fai-casi.js
'use strict';
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..');
const C = require(path.join(ROOT, 'app/src/main/assets/web/cube.js'));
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
sets.push({ id: 'oll', short: 'OLL', showBottom: false, name: 'Step 2 · Top face (OLL)', source: ort.fonte,
  cases: ort.oll.map((c) => ({ id: 'oll-' + c.n, n: c.n, name: c.nome, alg: c.alg, alt: c.altri})) });
sets.push({ id: 'pbl', short: 'PBL', showBottom: true, name: 'Step 3 · Both layers (PBL)', source: ort.fonte,
  cases: ort.pbl.map((c) => ({ id: 'pbl-' + c.n, n: c.n, name: c.nome, top: c.sopra, bottom: c.sotto, alg: c.alg, alt: c.altri})) });
// short = l'etichetta corta (pratica); showBottom = la figura mostra anche lo strato di sotto
for (const [id, short, showBottom, name] of [['cll', 'CLL', false, 'CLL'], ['eg1', 'EG-1', true, 'EG-1 (bar on the bottom)'], ['eg2', 'EG-2', true, 'EG-2 (no bar on the bottom)']]) {
  const p = pick(id, F(id.toUpperCase()));
  sets.push({ id, short, showBottom, name, source: p.url + ' (top-voted, taken ' + p.taken + ')', cases: p.cases });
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

for (const s of sets) for (const c of s.cases) {
  const r = V.check(s.id, c);
  if (!r.ok) throw new Error(`${s.id} ${c.name}: ${r.why}`);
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
