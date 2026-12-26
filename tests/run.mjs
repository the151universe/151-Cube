// The 151 Cube — il solo runner: modello del cubo, ogni algoritmo provato, poi l'app vera in Chromium (telefono 412×915).
// Esce non-zero se una prova fallisce o se la console dell'app stampa un errore. Uso: node tests/run.mjs
// Sezioni (#fj9h): `--elenco` le nomina, `--solo modello,casi` fa girare solo quelle (le sceglie dai file toccati
// `node ~/Scripts/prove/prove.js --lancia`, mappa in tests/sezioni.json); senza niente, TUTTE: è il giro della notte.
// Screenshot in tests/out/, da guardare.
import { createRequire } from 'node:module';
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const WEB = path.join(ROOT, 'app/src/main/assets/web');
const OUT = path.join(ROOT, 'tests/out');
fs.mkdirSync(OUT, { recursive: true });
const require = createRequire(import.meta.url);

let fails = 0, passes = 0;
const SEZIONI = ['modello', 'casi', 'case', 'app'];
const ARG = process.argv.slice(2);
if (ARG.includes('--elenco')) { console.log(SEZIONI.join('\n')); process.exit(0); }
const SOLO = ARG.includes('--solo') ? (ARG[ARG.indexOf('--solo') + 1] || '').split(',').filter(Boolean) : SEZIONI;
if (!SOLO.length || SOLO.some((x) => !SEZIONI.includes(x))) { console.log(`ROSSO: --solo vuole sezioni fra ${SEZIONI.join(', ')} (avuto: ${SOLO.join(',') || 'niente'})`); process.exit(2); }
const ROSSE = new Set();
let adesso = null;
// apre una sezione: false = non è fra quelle chieste, si salta
function sezione(id, titolo) { adesso = id; if (!SOLO.includes(id)) return false; console.log(titolo); return true; }
function ok(cond, msg) { if (cond) passes++; else { fails++; ROSSE.add(adesso); console.log('  ✗ ' + msg); } }
// una prova che si ferma a metà (un bottone che non c'è più, un errore nel modello) è rossa col suo nome, mai muta
process.on('uncaughtException', (e) => {
  console.log(`  ✗ la sezione «${adesso}» si è fermata: ${String(e && e.message || e).split('\n')[0]}`);
  for (const id of ROSSE.add(adesso)) console.log('PROVA-ROSSA ' + id);
  process.exit(1);
});
// ciò che più sezioni usano: il modello, i casi, i metodi, la prova dei casi
const C = require(path.join(WEB, 'cube.js'));
const S = C.solved();
const C3 = C.of(3), S3 = C3.solved();
const V = require(path.join(ROOT, 'tools/verifica.js'));
const SETS = require(path.join(WEB, 'cases.js'));
const METHODS = require(path.join(WEB, 'methods.js'));

/* ---------- 1. il modello ---------- */
if (sezione('modello', '1. modello del cubo')) {
for (const m of ['R', 'U', 'F', 'L', 'D', 'B', 'x', 'y', 'z']) {
  ok(!C.isSolved(C.apply(S, m)) || 'xyz'.includes(m), `${m} cambia il cubo`);
  ok(C.isSolved(C.apply(S, `${m} ${m} ${m} ${m}`)), `${m} quattro volte = risolto`);
  ok(C.isSolved(C.apply(S, `${m} ${m}'`)), `${m} poi ${m}' = risolto`);
}
ok(C.isSolved(C.apply(S, "R U R' U' ".repeat(6))), '(R U R\' U\') x6 = risolto');
ok(!C.isSolved(C.apply(S, "R U R' U' ".repeat(3))), '(R U R\' U\') x3 non risolve');
let t = C.apply(S, 'R');
ok(C.faceColors(t, 'U').filter((c) => c === 'F').length === 2, 'R porta il davanti sopra (verso orario)');
t = C.apply(S, 'U');
ok(C.color(t, [1, 1, 1], [0, 0, 1]) === 'R', 'U porta il lato destro davanti');
ok(C.simplify("U U U2 R R'") === '', 'mosse che si annullano spariscono');
ok(C.simplify("U U") === 'U2' && C.simplify("U' U'") === 'U2' && C.simplify("U U U") === "U'", 'mosse sommate');
ok(C.invert("R U2 F'") === "F U2 R'", 'inverso');
ok(C.ROTATIONS.length === 24, '24 maniere di tenere il cubo');
// il 3x3: lo stesso modello, con i pezzi di mezzo
ok(C.STICKERS.length === 24 && C3.STICKERS.length === 54, 'adesivi: 24 sul 2x2, 54 sul 3x3');
for (const m of Object.keys(C3.MOVES)) {
  ok(!C3.isSolved(C3.apply(S3, m)) || 'xyz'.includes(m), `3x3 ${m} cambia il cubo`);
  ok(C3.isSolved(C3.apply(S3, `${m} ${m} ${m} ${m}`)), `3x3 ${m} quattro volte = risolto`);
  ok(C3.isSolved(C3.apply(S3, `${m}2 ${m}2`)) && C3.isSolved(C3.apply(S3, `${m} ${m}'`)), `3x3 ${m}2 ${m}2 e ${m} ${m}' = risolto`);
}
const same3 = (a, b) => C3.apply(S3, a).join('') === C3.apply(S3, b).join('');
ok(same3('r', "L x") && same3('l', "R x'") && same3('u', 'D y') && same3('d', "U y'") && same3('f', 'B z') && same3('b', "F z'"), '3x3: mosse doppie = faccia opposta + giro del cubo');
ok(same3('M', "x' R L'") && same3('E', "y' U D'") && same3('S', "z F' B"), '3x3: M come L, E come D, S come F');
ok(same3('Rw', 'r') && same3("R2'", 'R2') && same3('R3', "R'") && same3("Uw'", "u'"), '3x3: Rw, R2\', R3 letti');
ok(C3.isSolved(C3.apply(S3, "R U R' U' ".repeat(6))) && C3.isSolved(C3.apply(S3, "M2 U M2 U2 M2 U M2")) === false, '3x3: (R U R\' U\') x6 = risolto, H-perm no');
ok(C3.isSolved(C3.apply(S3, "M2 U M2 U2 M2 U M2 ".repeat(2))), '3x3: H-perm due volte = risolto');
ok(C3.isSolved(C3.apply(S3, "R U R' U' R' F R2 U' R' U' R U R' F' ".repeat(2))), '3x3: T-perm due volte = risolto');
ok(C3.color(C3.apply(S3, 'M'), [0, 0, 1], [0, 0, 1]) === 'U', '3x3: M porta il centro di sopra davanti (come L)');
// flat: la lista senza giri del cubo fa lo stesso cubo, a meno del giro in cui resta in mano
{ let a = 11; const rnd = () => { a = (a * 16807) % 2147483647; return a / 2147483647; };
  const all = Object.keys(C3.MOVES);
  for (let i = 0; i < 300; i++) {
    const alg = Array.from({ length: 12 }, () => all[Math.floor(rnd() * all.length)] + ['', '2', "'"][Math.floor(rnd() * 3)]).join(' ');
    const f = C3.flat(alg);
    ok(!/[^RLUDFB2' ]/.test(f.moves) && C3.apply(S3, alg).join('') === C3.apply(S3, f.moves + ' ' + f.rot).join(''), `flat ${alg} → ${f.moves} + ${f.rot}`);
    ok(C3.isSolved(C3.apply(C3.setupState(alg), alg)), `il caso di ${alg} si risolve con la lista`);
  }
  for (let i = 0; i < 100; i++) {
    const s = C3.scramble(20, rnd), m = C3.parse(s);
    ok(m.length === 20 && m.every((x, j) => !j || x.base !== m[j - 1].base) && !C3.isSolved(C3.apply(S3, s)), `mescolata 3x3 ${s}`);
    ok(m.every((x, j) => j < 2 || !(C3.MOVES[x.base].axis === C3.MOVES[m[j - 1].base].axis && C3.MOVES[x.base].axis === C3.MOVES[m[j - 2].base].axis)), `mescolata 3x3 senza tre mosse sullo stesso asse: ${s}`);
  }
}
ok(C3.setupState("x R' U R' D2 R U' R' D2 R2 x'").join('') === C3.setupState("R' F R' B2 R F' R' B2 R2").join(''), '3x3: la A-perm con e senza giri del cubo è lo stesso caso');
ok(C3.faceColors(C3.setupState("y R U R' U'"), 'F')[4] === 'F', '3x3: il caso si mostra coi centri di casa anche se la lista gira il cubo');
{ // la mescolata: mosse vere, mai due di fila sulla stessa faccia, mai un cubo risolto
  let a = 7; const rnd = () => { a = (a * 16807) % 2147483647; return a / 2147483647; };
  for (let i = 0; i < 200; i++) {
    const s = C.scramble(9, rnd), m = C.parse(s);
    ok(m.length === 9 && m.every((x, j) => !j || x.base !== m[j - 1].base) && !C.isSolved(C.apply(S, s)), `mescolata ${s}`);
  }
}
}

/* ---------- 2. ogni caso ---------- */
if (sezione('casi', '2. i casi')) {
const want = { oll: 7, pbl: 5, cll: 42, eg1: 43, eg2: 43, lbl: 5, cross: 3, f2l: 41, oll3: 57, pll: 21, cmll: 42 };
ok(SETS.map((s) => s.id).sort().join() === Object.keys(want).sort().join(), 'i set: ' + SETS.map((s) => s.id).join(' '));
for (const s of SETS) {
  const K = C.of(s.size), S0 = K.solved(), three = s.size === 3;
  ok(s.cases.length === want[s.id], `${s.id}: ${s.cases.length} casi (attesi ${want[s.id]})`);
  const keys = new Set();
  for (const c of s.cases) {
    const r = three ? V.check3(s.id, c) : V.check(s.id, c);
    ok(r.ok, `${s.id} ${c.name}: ${r.why || ''}`);
    keys.add(!three ? V.caseKey(c.alg) : want[s.id] > 5 ? V.caseKey3(s.id, c.alg) : K.setupState(c.alg).join(''));
    // ogni «Also works» è provato come il principale (#2eg7); sul 3x3 dal verso della figura
    for (const a of c.alt || []) {
      if (three) ok(V.fromHere(s.id, c.alg, a) === a, `${s.id} ${c.name}: «Also works» ${a} non risolve il caso della figura`);
      else { const ra = V.check(s.id, { ...c, alg: V.strip(a) }); ok(ra.ok, `${s.id} ${c.name}: «Also works» ${a}: ${ra.why || ''}`); }
    }
    // la lista scritta, giri del cubo compresi, risolve il caso mostrato
    ok(K.isSolved(K.apply(K.setupState(c.alg), c.alg)), `${s.id} ${c.name}: la lista risolve il caso della figura`);
    ok(!/[^RLUDFB2' ]/.test(c.setup), `${s.id} ${c.name}: preparazione a sole facce (${c.setup})`);
    // la pratica: dalla preparazione (con ogni giro di sopra) l'algoritmo risolve
    for (let k = 0; k < 4; k++) {
      const st = K.apply(S0, K.simplify(c.setup + ' ' + K.AUF[k]));
      ok(K.solveWith(st, c.alg) !== null, `${s.id} ${c.name}: preparazione +${k} si risolve con l'algoritmo`);
    }
  }
  ok(keys.size === s.cases.length, `${s.id}: casi tutti diversi`);
}
// i metodi: ogni lista prende casi veri, e i conti sono quelli attesi
const listCases = (l) => SETS.find((s) => s.id === l.set).cases.filter((c) => !l.where || Object.keys(l.where).every((k) => l.where[k].includes(c[k])));
const nCases = (m) => new Set(m.stages.flatMap((st) => st.lists || []).flatMap((l) => listCases(l).map((c) => c.id))).size;
for (const cb of METHODS) for (const m of cb.methods) for (const st of m.stages) for (const l of st.lists || []) {
  ok(SETS.find((s) => s.id === l.set).size === cb.size, `${m.id} «${st.name}»: il set ${l.set} è di un altro cubo`);
  const n = listCases(l).length, asked = l.where ? Math.max(...Object.values(l.where).map((v) => v.length)) : 1;
  ok(n >= asked, `${m.id} «${st.name}»: la lista ${l.set} ${JSON.stringify(l.where || '')} trova ${n} casi`);
}
ok(JSON.stringify(METHODS.map((cb) => cb.methods.map(nCases))) === '[[12,42,128],[13,20,119,42]]', 'liste di mosse per metodo: ' + JSON.stringify(METHODS.map((cb) => cb.methods.map(nCases))));
// le fonti di Ortega: ogni algoritmo principale è giusto per il modello
const ort = JSON.parse(fs.readFileSync(path.join(ROOT, 'tools/fonti/ortega.json'), 'utf8'));
for (const [set, x] of [...ort.oll.map((x) => ['oll', x]), ...ort.pbl.map((x) => ['pbl', x])]) {
  const r = V.check(set, { alg: x.alg, name: x.nome, top: x.sopra, bottom: x.sotto });
  ok(r.ok, `fonte ${set} ${x.n} (${x.alg}): ${r.why || ''}`);
}
// le copie dei casi in cases.js sono fresche: rigenerate, uguali
const before = fs.readFileSync(path.join(WEB, 'cases.js'), 'utf8');
execFileSync('node', [path.join(ROOT, 'tools/fai-casi.js')], { stdio: 'ignore' });
ok(fs.readFileSync(path.join(WEB, 'cases.js'), 'utf8') === before, 'cases.js è quello che il generatore fa dalle fonti');
}

/* ---------- 2b. una casa per regola: ogni regola scritta in un posto solo ---------- */
if (sezione('case', '2b. una casa per regola')) {
const SRC = ['app/src/main/assets/web/app.js', 'app/src/main/assets/web/methods.js', 'app/src/main/assets/web/cube.js', 'app/src/main/assets/web/cube3d.js',
  'app/src/main/assets/web/draw.js', 'tools/verifica.js', 'tools/fai-casi.js', 'tests/run.mjs'];
const read = (f) => fs.readFileSync(path.join(ROOT, f), 'utf8');
// [cosa, regola come si riconosce, il solo file dove può stare, quante volte al massimo lì]
const HOMES = [
  ['giri di sopra (C.AUF)', /\[\s*''\s*,\s*'U'\s*,\s*'U2'/g, 'app/src/main/assets/web/cube.js', 1],
  ['mossa scritta (C.fmt)', /turns\s*===\s*1\s*\?/g, 'app/src/main/assets/web/cube.js', 1],
  ['strato che gira (C.inLayer)', /\.all\s*\|\|/g, 'app/src/main/assets/web/cube.js', 1],
  ['caso sul cubo (C.setupState)', /apply\(\s*(C\.solved\(\)|S|solved\(\))\s*,\s*(C\.)?invert\(/g, 'app/src/main/assets/web/cube.js', 1],
  ['soglia imparato (LEARNED)', /streak\s*(>=|===)\s*\d|Math\.max\(\s*\d+\s*,\s*s\.streak/g, 'app/src/main/assets/web/app.js', 0],
  ["'Solved top' (V.SOLVED_TOP)", /'Solved top'/g, 'tools/verifica.js', 1],
  ['PBL presa per posizione', /pbl\.cases\[/g, null, 0],
  ['conteggi scritti nei testi', /\d+ cases\b|'12', '42', '128'/g, null, 0],
  ['etichette corte dei set (short)', /\['eg1', 'EG-1'/g, 'tools/fai-casi.js', 1],
  ['cronometro (un solo setInterval: stopwatch)', /setInterval\(/g, 'app/src/main/assets/web/app.js', 1],
  ['stile scritto nelle schermate', /style: '(?!width:)|style=|font-size:/g, null, 0],
  // i sei colori con cui nasce il cubo stanno in style.css; nel codice solo la serie candy di chi c'era prima (la migrazione in load())
  ['colori scritti nel codice (solo i sei candy della migrazione)', /#[0-9a-fA-F]{6}\b/g, 'app/src/main/assets/web/app.js', 6],
];
for (const [what, re, home, max] of HOMES) {
  const n = (f) => (read(f).match(re) || []).length;
  const where = SRC.filter((f) => f !== 'tests/run.mjs' && n(f) > (f === home ? max : 0));
  ok(where.length === 0, `${what}: scritto anche in ${where.join(', ')} (casa: ${home ? home + ', al massimo ' + max + ' volta' : 'nessuna, si calcola'})`);
}

// i colori: la casa è style.css; themes.xml (entrambi), MainActivity e l'icona devono dire lo stesso
const CSSV = {};
for (const m of read('app/src/main/assets/web/style.css').matchAll(/--([\w-]+):\s*(#[0-9a-fA-F]{6})/g)) CSSV[m[1]] = m[2].toLowerCase();
const XMLC = (f) => Object.fromEntries([...read(f).matchAll(/<color name="(\w+)">(#[0-9a-fA-F]{6})<\/color>/g)].map((m) => [m[1], m[2].toLowerCase()]));
const THEMES = ['app/src/main/res/values/themes.xml', 'app/src/main/res/values-v31/themes.xml'];
const COL = Object.assign({}, ...THEMES.map(XMLC));
for (const [res, v] of [['cube_bg', 'bg'], ['cube_icon_bg', 'panel'], ['cube_accent', 'accent']]) {
  ok(COL[res] && COL[res] === CSSV[v], `themes.xml ${res} = ${COL[res]}, style.css --${v} = ${CSSV[v]}`);
}
const HEX = /#[0-9a-fA-F]{6}\b|0x[0-9a-fA-F]{2}\s*,\s*0x/;
for (const f of THEMES) {
  const loose = read(f).replace(/<color name="\w+">#[0-9a-fA-F]{6}<\/color>/g, '');
  ok(!HEX.test(loose), `${f}: un colore scritto a mano fuori da <color> (usa @color/…)`);
}
ok(!HEX.test(read('app/src/main/java/com/the151universe/cube/MainActivity.kt')), 'MainActivity.kt: colore scritto a mano (usa R.color.cube_bg)');
// (il bianco dell'icona monocroma non è un colore del cubo: Android la ricolora)
ok(!/#(?![fF]{6}\b)[0-9a-fA-F]{6}\b/.test(read('tools/icon/fai-icona.py')), 'fai-icona.py: colore scritto a mano (si legge da style.css)');
// le icone sono quelle che il generatore fa adesso (byte per byte)
const ICO = fs.mkdtempSync(path.join(os.tmpdir(), 'cube-icone-'));
execFileSync('python3', [path.join(ROOT, 'tools/icon/fai-icona.py'), ICO], { stdio: 'ignore' });
for (const n of ['ic_launcher_foreground.xml', 'ic_launcher_monochrome.xml']) {
  ok(fs.readFileSync(path.join(ICO, n), 'utf8') === read('app/src/main/res/drawable/' + n), `icona ${n}: uguale a quella che fa tools/icon/fai-icona.py`);
}
fs.rmSync(ICO, { recursive: true, force: true });
// codice pulito (#66q5 riga 7): il linter non trova errori, e nessun file scritto a mano passa le 1.500 righe
{
  const eslint = path.join(ROOT, 'node_modules/.bin/eslint');
  let lint = 'ESLint mancante (npm install)';
  if (fs.existsSync(eslint)) { try { execFileSync(eslint, ['.'], { cwd: ROOT, stdio: 'pipe' }); lint = ''; } catch (e) { lint = String(e.stdout || e.message).trim().split('\n').slice(-12).join('\n'); } }
  ok(!lint, 'linter: zero errori\n' + lint);
  const GENERATI = ['app/src/main/assets/web/cases.js']; // dati generati da tools/fai-casi.js: non si scrivono a mano
  const sorgenti = execFileSync('git', ['-C', ROOT, 'ls-files', '--cached', '--others', '--exclude-standard'], { encoding: 'utf8' }).split('\n')
    .filter((f) => /\.(js|mjs|kt|kts|css|html|py)$/.test(f) && !GENERATI.includes(f) && fs.existsSync(path.join(ROOT, f)));
  const lunghi = sorgenti.map((f) => [f, read(f).split('\n').length]).filter(([, n]) => n > 1500);
  ok(sorgenti.length > 10 && !lunghi.length, 'nessun file sorgente sopra 1.500 righe: ' + lunghi.map((x) => x.join(' ')).join(', '));
}
}

/* ---------- 3. l'app vera ---------- */
if (sezione('app', '3. app in Chromium')) {
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css' };
const server = http.createServer((req, res) => {
  const f = path.join(WEB, decodeURIComponent(req.url.split('?')[0]).replace(/^\/$/, '/index.html'));
  if (!f.startsWith(WEB) || !fs.existsSync(f)) { res.writeHead(404); res.end(); return; }
  res.writeHead(200, { 'content-type': TYPES[path.extname(f)] || 'application/octet-stream' });
  res.end(fs.readFileSync(f));
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const URL0 = `http://127.0.0.1:${server.address().port}/`;
// Playwright: `npm install` in questa cartella (o NODE_PATH verso un node_modules che lo abbia)
let chromium;
for (const m of ['playwright', '@playwright/test']) { try { ({ chromium } = require(m)); break; } catch (e) { /* il prossimo */ } }
if (!chromium) { console.log('ROSSO: Playwright mancante (npm install)'); process.exit(2); }
// il Chromium già scaricato più nuovo, se c'è; altrimenti quello di Playwright
const PW = path.join(os.homedir(), '.cache/ms-playwright');
const shells = fs.existsSync(PW) ? fs.readdirSync(PW).filter((d) => d.startsWith('chromium_headless_shell-')).sort() : [];
const exe = shells.length ? path.join(PW, shells.at(-1), 'chrome-headless-shell-linux64/chrome-headless-shell') : null;
const browser = await chromium.launch(exe && fs.existsSync(exe) ? { executablePath: exe } : {});
const ctx = await browser.newContext({ viewport: { width: 412, height: 915 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
const page = await ctx.newPage();
const errors = [];
page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
page.on('pageerror', (e) => errors.push(String(e)));
// la pratica sceglie a caso: nelle prove il caso è sempre lo stesso (Math.random con seme fisso), la foto 6 non cambia
await page.addInitScript(() => {
  let a = 151;
  Math.random = () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
});
await page.goto(URL0);
const shot = (n) => page.screenshot({ path: path.join(OUT, n + '.png'), fullPage: true });

// il cubo 3D sta dentro il suo palco: quanti px esce (0 = dentro)
const cubeOverflow = (pg) => pg.evaluate(() => {
  const st = document.querySelector('.stage').getBoundingClientRect(); let out = 0;
  document.querySelectorAll('.sticker').forEach((d) => { const r = d.getBoundingClientRect(); out = Math.max(out, st.top - r.top, r.bottom - st.bottom, st.left - r.left, r.right - st.right); });
  return Math.round(out);
});
const cube2 = METHODS[0], cube3 = METHODS[1];
// la serie dei sei colori nella memoria: come nasce (classica) e quella di chi aveva il 2x2 candy
const CLASSIC = '{"U":{"hex":"#ffd93b","name":"yellow"},"D":{"hex":"#f3f1fa","name":"white"},"F":{"hex":"#22c55e","name":"green"},"B":{"hex":"#2f6bff","name":"blue"},"R":{"hex":"#ff7a2f","name":"orange"},"L":{"hex":"#ef3b4d","name":"red"}}';
const CANDY = '{"U":{"hex":"#ffd93b","name":"yellow"},"D":{"hex":"#8b5cf6","name":"purple"},"F":{"hex":"#ff7a2f","name":"orange"},"B":{"hex":"#ff4fa3","name":"pink"},"R":{"hex":"#14b8a6","name":"green"},"L":{"hex":"#2f6bff","name":"blue"}}';
const RGB = (json) => Object.values(JSON.parse(json)).map((c) => 'rgb(' + [1, 3, 5].map((i) => parseInt(c.hex.slice(i, i + 2), 16)).join(', ') + ')').sort().join('|');
// i colori (senza doppioni) di ciò che il selettore trova: adesivi del cubo 3D, quadretti delle Impostazioni
const seenColors = (pg, sel) => pg.evaluate((q) => [...new Set(Array.from(document.querySelectorAll(q)).map((d) => d.style.background))].sort().join('|'), sel);
// casa: scegli il tuo metodo
ok((await page.locator('.card.method').count()) === cube2.methods.length, 'casa: una carta per metodo');
ok((await page.locator('.card.method.mine').count()) === 0, 'casa: nessun metodo scelto la prima volta');
await shot('1-casa');
await page.locator('[data-method=ortega]').click();
ok((await page.locator('.stagecard').count()) === 3, 'Ortega: 3 tappe');
await shot('2-metodo');
// tappa a parole
await page.locator('.stagecard').nth(0).click();
ok(await page.getByText('Make the white face').count() === 1, 'memoria nuova: il 2x2 nasce coi colori classici (tappa 1 a parole, faccia bianca)');
await page.locator('#back').click();
await page.locator('.stagecard').nth(1).click();
ok((await page.locator('.tile').count()) === 7, 'Ortega tappa 2: 7 casi');
await shot('2-ortega');
// un caso: il cubo esegue l'algoritmo e finisce risolto
await page.locator('.tile').nth(1).click(); // Sune
ok((await page.locator('.sticker').count()) === 24, 'cubo 3D: 24 adesivi');
{ const px = await cubeOverflow(page); ok(px <= 0, `caso: il cubo 3D esce dal palco di ${px} px`); }
await page.locator('.btn', { hasText: 'Play' }).click();
await page.waitForTimeout(300);
await shot('3-caso-a-meta');
await page.waitForFunction(() => document.querySelectorAll('.mv.done').length === document.querySelectorAll('.mv').length, null, { timeout: 15000 });
const stickers = await page.evaluate(() => Array.from(document.querySelectorAll('.sticker')).map((d) => d.style.background));
ok(new Set(stickers).size === 6, 'dopo l\'algoritmo: 6 colori');
{ // memoria nuova → 2x2 classico: gli adesivi sono bianco, giallo, verde, blu, rosso, arancio (nessuno dello schema candy)
  const want = await page.evaluate(() => { const cs = getComputedStyle(document.body), d = document.createElement('i'); return ['white', 'yellow', 'green', 'blue', 'red', 'orange'].map((n) => { d.style.background = cs.getPropertyValue('--c-' + n).trim(); return d.style.background; }).sort().join('|'); });
  ok([...new Set(stickers)].sort().join('|') === want, 'memoria nuova: il 2x2 ha i sei colori classici: ' + [...new Set(stickers)].join(' '));
  const mem = await page.evaluate(() => JSON.parse(localStorage.getItem('cube151')));
  ok(JSON.stringify(mem.look) === '{"2x2":{"bottom":"D"},"3x3":{"bottom":"D"}}', 'memoria nuova: 2x2 e 3x3 con la faccia di sotto (bianca) sotto: ' + JSON.stringify(mem.look));
  ok(JSON.stringify(mem.colors) === CLASSIC, 'memoria nuova: salvata una serie sola, i sei classici coi loro nomi: ' + JSON.stringify(mem.colors));
}
await shot('4-caso-risolto');
await page.getByText('Mark as learned').click();
ok(await page.getByText('Learned ✓').count() === 1, 'segnato come imparato');
// la PBL 5: una tessera come le altre, il suo algoritmo, nessuna nota
await page.locator('#back').click();
await page.locator('#back').click();
await page.locator('.stagecard').nth(2).click();
ok((await page.locator('.tile').count()) === 5, 'Ortega tappa 3: 5 casi');
ok(await page.locator('.tile.warn').count() === 0, 'nessuna tessera segnata «warn»');
await page.locator('.tile').nth(4).click();
ok(await page.locator('.mv').count() === 11 && (await page.locator('.mv').allTextContents()).join(' ') === "R U2 R' U' R U2 L' U R' U' L", 'PBL 5: mostra il suo algoritmo');
ok(await page.locator('.note').count() === 0, 'PBL 5: nessuna nota');
await shot('5-pbl5');
// allenamento sui casi del metodo
await page.locator('#back').click();
await page.locator('#back').click();
await page.getByText('Train the cases').click();
ok(await page.locator('.row.tight .btn.on').count() === 2, 'allenamento: le due tappe con liste di Ortega, accese');
await page.locator('.timer').click();
await page.waitForTimeout(450);
await page.locator('.timer').click();
ok(parseFloat(await page.locator('.timer').textContent()) > 0.3, 'cronometro conta');
await page.getByText('Show the answer').click();
await shot('6-pratica');
await page.getByText('Knew it').click();
ok(await page.locator('.timer').textContent() === '0.00', 'caso nuovo dopo il voto');
let saved = await page.evaluate(() => JSON.parse(localStorage.getItem('cube151')));
ok(Object.values(saved.stats).some((s) => s.seen === 1 && s.knew === 1 && s.best > 0.3), 'voto e tempo salvati sul telefono');
// risoluzione intera cronometrata
await page.locator('#back').click();
await page.getByText('⏱ Timed solve').click();
const scr = await page.locator('.scramble').textContent();
ok(C.parse(scr).length === cube2.scramble, 'risoluzione: mescolata di ' + cube2.scramble + ' mosse');
const shown = await page.evaluate(() => Array.from(document.querySelectorAll('.sticker')).map((d) => d.style.background).join('|'));
{ const px = await cubeOverflow(page); ok(px <= 0, `risoluzione: il cubo 3D esce dal palco di ${px} px`); }
await shot('6b-risoluzione');
await page.locator('.timer').click();
ok(await page.locator('.timer.run.full').count() === 1, 'risoluzione: cronometro a tutto schermo mentre corre');
const box = await page.locator('.timer').boundingBox();
ok(box.width >= 412 && box.height >= 915, `cronometro in corsa: ${box.width}×${box.height} px (tutto lo schermo 412×915)`);
await page.mouse.click(30, 880); // un tocco ovunque lo ferma
await page.waitForTimeout(100);
ok(await page.locator('.timer.run').count() === 1, 'un secondo tocco entro 300 ms non ferma (stesso dito)');
await page.waitForTimeout(400);
await page.mouse.click(30, 880);
ok(await page.locator('.timer.run').count() === 0 && await page.locator('.newbest').count() === 1, 'fermato: primo tempo sul tabellone');
saved = await page.evaluate(() => JSON.parse(localStorage.getItem('cube151')));
ok(saved.solves.ortega.length === 1 && saved.solves.ortega[0][0] >= 0.4, 'tempo della risoluzione salvato sul telefono');
await shot('6c-tempo');
await page.getByText('Next scramble').click();
ok(await page.locator('.scramble').textContent() !== scr, 'mescolata nuova');
ok(await page.locator('.recs').count() === 1 && await page.locator('.chips span').count() === 1, 'tabellone: migliore e ultimo tempo');
// un tempo da buttare
await page.locator('.timer').click();
await page.waitForTimeout(350);
await page.locator('.timer').click();
await page.getByText('delete').click();
saved = await page.evaluate(() => JSON.parse(localStorage.getItem('cube151')));
ok(saved.solves.ortega.length === 1, 'tempo sbagliato cancellato');
// il cubo mostrato è quello della mescolata (colori di casa: 6, e non risolto)
ok(new Set(shown.split('|')).size === 6, 'cubo della mescolata: 6 colori');
// gli altri metodi, confronto, impostazioni
await page.locator('#back').click();
await page.locator('#back').click();

/* --- il 3x3 --- */
const nine = () => page.evaluate(() => { const n = {}; document.querySelectorAll('.sticker').forEach((d) => { n[d.style.background] = (n[d.style.background] || 0) + 1; }); return Object.values(n).sort().join(); });
const playToEnd = async () => {
  await page.locator('.btn', { hasText: 'Play' }).click();
  await page.waitForFunction(() => document.querySelectorAll('.mv.done').length === document.querySelectorAll('.mv').length, null, { timeout: 30000 });
};
await page.locator('[data-cube="3x3"]').click();
ok((await page.locator('.card.method').count()) === cube3.methods.length, '3x3: una carta per metodo');
ok(await page.getByText('M, E, S = only a middle layer').count() === 1, '3x3: la legenda delle mosse del 3x3');
await shot('10-casa-3x3');
await page.locator('[data-method=lbl]').click();
ok((await page.locator('.stagecard').count()) === 7, 'Layer by layer: 7 tappe');
await shot('11-metodo-3x3');
await page.locator('.stagecard').nth(1).click();
ok((await page.locator('.tile').count()) === 3 && (await page.locator('.tile polygon').count()) === 3 * 27, 'angoli del primo strato: 3 casi, cubo di tre quarti (27 adesivi visibili)');
ok(await page.locator('h2').count() === 0 && await page.getByText('Metodo').count() === 0, 'tappa con una lista scelta: niente titolo del set, fonte in inglese');
ok(await page.getByText('Corner: white looks right').count() === 1, 'i nomi dei casi coi colori del cubo');
await shot('12-tappa-angoli');
await page.locator('.tile').nth(2).click();
ok((await page.locator('.sticker').count()) === 54, 'cubo 3D del 3x3: 54 adesivi');
{ const px = await cubeOverflow(page); ok(px <= 0, `caso 3x3: il cubo 3D esce dal palco di ${px} px`); }
await page.locator('.btn', { hasText: 'Play' }).click();
await page.waitForTimeout(350);
await shot('13-caso-3x3-a-meta');
await page.waitForFunction(() => document.querySelectorAll('.mv.done').length === document.querySelectorAll('.mv').length, null, { timeout: 30000 });
{ // qui contano solo i pezzi del primo strato: restano colorati quelli (9 bianchi sotto, 12 sui lati) e i centri
  const seen = await page.evaluate(() => { const g = getComputedStyle(document.documentElement).getPropertyValue('--grey').trim(), w = getComputedStyle(document.documentElement).getPropertyValue('--c-white').trim(); const probe = document.createElement('i'); const rgb = (c) => { probe.style.background = c; return probe.style.background; }; const all = Array.from(document.querySelectorAll('.sticker')).map((d) => d.style.background); return [all.filter((c) => c !== rgb(g)).length, all.filter((c) => c === rgb(w)).length]; });
  ok(seen[0] === 26 && seen[1] === 9, `3x3: dopo la lista il primo strato è fatto: ${seen[0]} adesivi colorati (26), ${seen[1]} bianchi (9)`);
}
ok(await page.evaluate(() => document.querySelector('.cam').children[0].children.length) === 0, '3x3: a mossa finita il perno è vuoto');
await shot('14-caso-3x3-risolto');
await page.locator('#back').click();
await page.locator('#back').click();
await page.locator('#back').click();
// una lista con mosse doppie e giri del cubo: il lettore le fa e il cubo finisce risolto
await page.locator('[data-method=cfop]').click();
for (const [stage, re, what] of [[2, /\br\b/, 'mossa doppia r'], [3, /^x /, 'giro del cubo x'], [3, /M2/, 'strato di mezzo M']]) {
  await page.locator('.stagecard').nth(stage).click();
  const t = page.locator('.tile').filter({ has: page.locator('.alg', { hasText: re }) }).first();
  ok(await t.count() === 1, `3x3: c'è un caso con ${what}`);
  await t.click();
  await page.evaluate(() => { const s = JSON.parse(localStorage.getItem('cube151')); s.speed = 'fast'; localStorage.setItem('cube151', JSON.stringify(s)); });
  await playToEnd();
  ok(await nine() === '9,9,9,9,9,9', `3x3: lista con ${what} → risolto`);
  await page.locator('#back').click();
  await page.locator('#back').click();
}
await page.locator('.stagecard').nth(2).click();
ok((await page.locator('.tile').count()) === 57 && (await page.locator('h3').count()) >= 10, 'OLL: 57 casi, a gruppi');
await shot('15-oll');
await page.locator('#back').click();
await page.locator('.stagecard').nth(1).click();
ok((await page.locator('.tile').count()) === 41, 'F2L: 41 casi');
await shot('16-f2l');
await page.locator('#back').click();
// risoluzione cronometrata del 3x3
await page.getByText('⏱ Timed solve').click();
ok(C3.parse(await page.locator('.scramble').textContent()).length === cube3.scramble, '3x3: mescolata di ' + cube3.scramble + ' mosse');
ok(await page.getByText('white at the bottom and green facing you').count() === 1, '3x3: come si tiene, coi colori classici');
ok(await page.locator('.sticker').count() === 54 && await seenColors(page, '.sticker') === RGB(CLASSIC), 'memoria nuova: anche il 3x3 ha i sei colori classici: ' + await seenColors(page, '.sticker'));
{ const px = await cubeOverflow(page); ok(px <= 0, `risoluzione 3x3: il cubo 3D esce dal palco di ${px} px`); }
await shot('17-risoluzione-3x3');
await page.locator('.timer').click();
await page.waitForTimeout(400);
await page.mouse.click(200, 800);
saved = await page.evaluate(() => JSON.parse(localStorage.getItem('cube151')));
ok(saved.solves.cfop.length === 1 && saved.solves.ortega.length === 1 && saved.mine['3x3'] === 'cfop' && saved.mine['2x2'] === 'ortega', '3x3: tempo e metodo salvati accanto a quelli del 2x2');
await page.locator('#back').click();
// allenamento sul 3x3
await page.getByText('Train the cases').click();
ok(await page.locator('.row.tight .btn').count() === 3, 'allenamento Full CFOP: tre tappe con liste');
await page.getByText('Show the answer').click();
ok((await page.locator('.sticker').count()) === 54, 'allenamento 3x3: la risposta sul cubo 3x3');
await shot('18-pratica-3x3');
await page.getByText('Knew it').click();
await page.locator('#back').click();
await page.locator('#back').click();
for (const [id, stage, n] of [['cfop2', 3, 6], ['roux', 2, 42]]) {
  await page.locator(`[data-method=${id}]`).click();
  await page.locator('.stagecard').nth(stage).click();
  ok((await page.locator('.tile').count()) === n, `${id}: ${n} casi nella tappa ${stage + 1}`);
  await shot('19-' + id);
  await page.locator('#back').click();
  await page.locator('#back').click();
}
await page.getByText('Which method is fastest?').click();
ok(await page.locator('table.cmp tr').nth(3).textContent() === 'Move lists132011942', 'confronto 3x3: i conti dai casi veri');
await shot('20-confronto-3x3');
await page.locator('#back').click();
// i colori: una serie sola di sei, la stessa per 2x2 e 3x3
await page.locator('#gear').click();
ok(await page.getByText('white at the bottom, yellow on top').count() === 2, 'impostazioni: 2x2 e 3x3 partono coi colori classici');
ok(await page.getByText('Classic colours', { exact: true }).count() === 0 && await page.getByText('Candy colours').count() === 0, 'impostazioni: nessuna scelta fra serie fisse');
ok(await page.locator('.swatches.six .sw').count() === 6 && await page.locator('.swatches:not(.six)').count() === 2 && await page.locator('.swatches:not(.six) .sw').count() === 12, 'impostazioni: i sei colori una volta sola, e la prima faccia per ogni cubo');
for (const q of ['.swatches.six .sw', '.swatches:not(.six) >> nth=0 >> .sw', '.swatches:not(.six) >> nth=1 >> .sw']) {
  const got = (await page.locator(q).evaluateAll((l) => l.map((d) => d.style.background))).sort().join('|');
  ok(got === RGB(CLASSIC), `impostazioni: «${q}» mostra i sei classici: ${got}`);
}
await page.locator('.sw[aria-label="3x3 green"]').click();
ok(await page.getByText('green at the bottom, blue on top').count() === 1, 'impostazioni: prima faccia del 3x3 verde, blu sopra');
await page.locator('.sw[aria-label="3x3 white"]').click();
await page.locator('#back').click();
await page.locator('[data-cube="2x2"]').click();
ok((await page.locator('.card.method.mine[data-method=ortega]').count()) === 1, 'casa: Ortega è «Your method»');
ok(await page.locator('[data-method=ortega]').getByText('best').count() === 1, 'casa: il record sulla carta del metodo');
await shot('1b-casa-scelto');
for (const [id, n] of [['cll', 42], ['eg', 128]]) {
  await page.locator(`[data-method=${id}]`).click();
  await page.locator('.stagecard').nth(1).click();
  ok((await page.locator('.tile').count()) === n, id + ': casi');
  await shot('7-' + id);
  await page.locator('#back').click();
  await page.locator('#back').click();
}
await page.getByText('Which method is fastest?').click();
ok(await page.locator('table.cmp tr').nth(3).textContent() === 'Move lists1242128', 'confronto: i conti dai casi veri');
await shot('8-confronto');
await page.locator('#gear').click();
await page.locator('.sw[aria-label="2x2 yellow"]').click();
ok(await page.getByText('yellow at the bottom, white on top').count() === 1, 'prima faccia gialla: bianco sopra');
await shot('9-impostazioni');
// Android: indietro fino alla casa, poi «false» = esci
let backs = 0;
while (await page.evaluate(() => window.cubeBack())) backs++;
ok(backs >= 1 && (await page.locator('.card.method').count()) === cube2.methods.length, 'indietro torna alla casa');

// i progressi della 0.1.1 restano: memoria vecchia (senza metodi né tempi) caricata intatta
const OLD = { bottom: 'yellow', speed: 'fast', stats: { 'oll-2': { seen: 4, knew: 4, streak: 3, best: 2.1 }, 'cll-Sune-1': { seen: 2, knew: 1, streak: 0, best: 0 } }, practice: ['oll'] };
const ctx2 = await browser.newContext({ viewport: { width: 412, height: 915 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
await ctx2.addInitScript((old) => { if (!localStorage.getItem('cube151')) localStorage.setItem('cube151', JSON.stringify(old)); }, OLD);
const page2 = await ctx2.newPage();
page2.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
page2.on('pageerror', (e) => errors.push(String(e)));
await page2.goto(URL0);
ok(await page2.locator('[data-method=ortega]').getByText('1 of 12 move lists learned').count() === 1, 'memoria 0.1.1: il caso imparato resta imparato');
await page2.locator('[data-method=ortega]').click(); // salva
const kept = await page2.evaluate(() => JSON.parse(localStorage.getItem('cube151')));
ok(JSON.stringify(kept.stats) === JSON.stringify(OLD.stats) && kept.speed === 'fast' && JSON.stringify(kept.practice) === '["oll"]', 'memoria 0.1.1: statistiche e velocità intatte dopo un salvataggio');
// chi c'era prima della scelta dei colori del 2x2 lo ritrova uguale: schema candy, la sua prima faccia (valori presi dalla 0.3.3)
ok(JSON.stringify(kept.colors) === CANDY && JSON.stringify(kept.look) === '{"2x2":{"bottom":"U"},"3x3":{"bottom":"D"}}' && !('bottom' in kept), 'memoria vecchia: la serie è la candy di prima, il 2x2 con la prima faccia gialla, il 3x3 con quella di sotto: ' + JSON.stringify([kept.colors, kept.look]));
await page2.locator('.stagecard').nth(0).click();
ok(await page2.getByText('Make the yellow face').count() === 1, 'memoria 0.1.1: la faccia scelta vale nei testi');
await page2.locator('#back').click();
await page2.locator('.stagecard').nth(1).click();
ok(await page2.evaluate(() => Array.from(document.querySelectorAll('.tile svg')[1].querySelectorAll('[fill]')).map((e) => e.getAttribute('fill')).join(',')) === '#3b3458,#8b5cf6,#3b3458,#8b5cf6,#3b3458,#3b3458,#3b3458,#3b3458,#8b5cf6,#3b3458,#8b5cf6,#3b3458', 'memoria vecchia: la figura del Sune ha i colori di prima (viola sopra)');
await page2.locator('.tile').nth(1).click();
{ const Y = 'rgb(255, 217, 59)', B = 'rgb(47, 107, 255)', O = 'rgb(255, 122, 47)', K = 'rgb(255, 79, 163)', T = 'rgb(20, 184, 166)', P = 'rgb(139, 92, 246)';
  const was = [Y, B, O, Y, B, K, T, K, P, P, T, O, Y, T, O, Y, T, K, K, P, B, B, O, P];
  const now = await page2.evaluate(() => Array.from(document.querySelectorAll('.sticker')).map((d) => d.style.background));
  ok(JSON.stringify(now) === JSON.stringify(was), 'memoria vecchia: i 24 adesivi del Sune hanno i colori di prima: ' + [...new Set(now)].join(' ')); }
await page2.locator('#gear').click();
ok(await page2.getByText('yellow at the bottom, purple on top').count() === 1 && await page2.locator('.sw.on[aria-label="2x2 yellow"]').count() === 1 && await page2.getByText('purple at the bottom, yellow on top').count() === 1, 'memoria vecchia: impostazioni, 2x2 con il giallo sotto, 3x3 con il viola sotto');
ok(await seenColors(page2, '.swatches.six .sw') === RGB(CANDY), 'memoria vecchia: impostazioni, i sei colori sono quelli candy: ' + await seenColors(page2, '.swatches.six .sw'));
// il 3x3 di chi c'era ha ora gli stessi sei colori del suo 2x2
while (await page2.evaluate(() => window.cubeBack())) { /* fino alla casa */ }
await page2.locator('[data-cube="3x3"]').click();
await page2.locator('[data-method=lbl]').click();
await page2.getByText('⏱ Timed solve').click();
ok(await page2.locator('.sticker').count() === 54 && await seenColors(page2, '.sticker') === RGB(CANDY), 'memoria vecchia: il 3x3 ha gli stessi sei colori (candy) del 2x2: ' + await seenColors(page2, '.sticker'));
ok(await page2.getByText('purple at the bottom and orange facing you').count() === 1, 'memoria vecchia: il 3x3 si tiene coi nomi della stessa serie');
{ // una memoria con lo schema salvato col nome di prima: diventa candy, stessa prima faccia
  const ctxN = await browser.newContext({ viewport: { width: 412, height: 915 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  await ctxN.addInitScript(() => { if (!localStorage.getItem('cube151')) localStorage.setItem('cube151', JSON.stringify({ bottom: 'pink', stats: {}, look: { '3x3': { scheme: ['n', 'ico'].join(''), bottom: 'blue' } } })); });
  const pN = await ctxN.newPage();
  pN.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  pN.on('pageerror', (e) => errors.push(String(e)));
  await pN.goto(URL0);
  await pN.locator('[data-method=ortega]').click(); // salva
  const k = await pN.evaluate(() => JSON.parse(localStorage.getItem('cube151')));
  ok(JSON.stringify(k.look) === '{"3x3":{"bottom":"L"},"2x2":{"bottom":"B"}}' && JSON.stringify(k.colors) === CANDY, 'memoria vecchia (2x2 senza schema, 3x3 con lo schema dal nome di prima): serie candy, le prime facce restano: ' + JSON.stringify(k.look));
  await pN.locator('#gear').click();
  ok(await pN.getByText('pink at the bottom, orange on top').count() === 1 && await pN.getByText('blue at the bottom, green on top').count() === 1, 'memoria vecchia: 2x2 rosa sotto, 3x3 blu sotto, come prima');
  await ctxN.close();
}
// le memorie della 0.4.0 in prova (uno schema per cubo): decide il 2x2; la prima faccia resta se il suo colore è nella serie
for (const [what, look, series, want] of [
  ['2x2 classico, 3x3 candy col viola sotto', { '2x2': { scheme: 'standard', bottom: 'green' }, '3x3': { scheme: 'candy', bottom: 'purple' } }, CLASSIC, '{"2x2":{"bottom":"F"},"3x3":{"bottom":"D"}}'],
  ['2x2 candy col verde acqua sotto, 3x3 classico col verde sotto', { '2x2': { scheme: 'candy', bottom: 'teal' }, '3x3': { scheme: 'standard', bottom: 'green' } }, CANDY, '{"2x2":{"bottom":"R"},"3x3":{"bottom":"D"}}'],
  ['2x2 candy, 3x3 classico con l\'arancio sotto', { '2x2': { scheme: 'candy', bottom: 'purple' }, '3x3': { scheme: 'standard', bottom: 'orange' } }, CANDY, '{"2x2":{"bottom":"D"},"3x3":{"bottom":"F"}}'],
]) {
  const c = await browser.newContext({ viewport: { width: 412, height: 915 } });
  await c.addInitScript((l) => { if (!localStorage.getItem('cube151')) localStorage.setItem('cube151', JSON.stringify({ stats: {}, look: l })); }, look);
  const p = await c.newPage();
  p.on('pageerror', (e) => errors.push(String(e)));
  await p.goto(URL0);
  await p.locator('[data-method=ortega]').click(); // salva
  const k = await p.evaluate(() => JSON.parse(localStorage.getItem('cube151')));
  ok(JSON.stringify(k.colors) === series && JSON.stringify(k.look) === want, `memoria 0.4.0 in prova, ${what}: ${JSON.stringify(k.look)} ${k.colors.D.name}`);
  await c.close();
}
{ // cambiare un colore e il suo nome: vale negli adesivi, nelle figure, nei testi, su tutti e due i cubi, e resta
  const c = await browser.newContext({ viewport: { width: 412, height: 915 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  const p = await c.newPage();
  p.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  p.on('pageerror', (e) => errors.push(String(e)));
  await p.goto(URL0);
  await p.locator('#gear').click();
  ok(await p.locator('.edit').count() === 0, 'colori: niente da cambiare finché non se ne tocca uno');
  await p.locator('.sw[aria-label="colour white"]').click();
  ok(await p.locator('.swatches.six .sw.on').count() === 1 && await p.locator('.edit input').count() === 2, 'colori: toccato il bianco, si aprono il suo colore e il suo nome');
  ok(await p.locator('.edit input[type=color]').inputValue() === '#f3f1fa' && await p.locator('.edit input[type=text]').inputValue() === 'white' && await p.locator('.edit input[type=text]').getAttribute('maxlength') === '12', 'colori: il campo parte dal colore e dal nome di adesso, nome di 12 lettere al massimo');
  {
    const m = await p.evaluate(() => { const W = document.documentElement.clientWidth; return Array.from(document.querySelectorAll('.swatches.six .sw, .edit input, .btn')).map((e) => { const r = e.getBoundingClientRect(); return [Math.round(r.width), Math.round(r.height), Math.round(r.top), r.left >= 0 && r.right <= W]; }); });
    ok(m.every((x) => x[0] >= 48 && x[1] >= 48 && x[3]), 'colori: bersagli da dito (≥ 48 px) e dentro lo schermo: ' + JSON.stringify(m));
    ok(new Set(m.slice(0, 6).map((x) => x[2])).size === 1, 'colori: i sei in una fila sola');
  }
  await p.screenshot({ path: path.join(OUT, '9b-impostazioni-colore.png'), fullPage: true });
  await p.locator('.edit input[type=color]').fill('#112233');
  await p.locator('.edit input[type=text]').fill('snow');
  await p.locator('.edit input[type=text]').press('Enter');
  const mem1 = await p.evaluate(() => JSON.parse(localStorage.getItem('cube151')).colors);
  ok(JSON.stringify(mem1.D) === '{"hex":"#112233","name":"snow"}' && JSON.stringify(mem1) === CLASSIC.replace('#f3f1fa', '#112233').replace('white', 'snow'), 'colori: salvati il colore e il nome nuovi, gli altri cinque intatti: ' + JSON.stringify(mem1.D));
  ok(await p.getByText('snow at the bottom, yellow on top').count() === 2 && await p.locator('.sw[aria-label="2x2 snow"]').count() === 1 && await p.locator('.sw[aria-label="3x3 snow"]').count() === 1, 'colori: il nome nuovo vale per il 2x2 e per il 3x3');
  await p.locator('#back').click();
  const NEW = 'rgb(17, 34, 51)', OLDW = 'rgb(243, 241, 250)';
  const count = (l, v) => l.filter((x) => x === v).length;
  const look2 = async (when) => { // il 2x2: il testo della tappa, gli adesivi del Sune
    await p.locator('[data-cube="2x2"]').click();
    await p.locator('[data-method=ortega]').click();
    await p.locator('.stagecard').nth(0).click();
    ok(await p.getByText('Make the snow face').count() === 1 && await p.getByText('white').count() === 0, `colori ${when}: il testo dice «Make the snow face»`);
    await p.locator('#back').click();
    await p.locator('.stagecard').nth(1).click();
    await p.locator('.tile').nth(1).click();
    const st = await p.evaluate(() => Array.from(document.querySelectorAll('.sticker')).map((d) => d.style.background));
    ok(count(st, NEW) === 4 && count(st, OLDW) === 0 && new Set(st).size === 6, `colori ${when}: gli adesivi del 2x2 hanno il colore nuovo (4) e non più il bianco: ${[...new Set(st)].join(' ')}`);
    while (await p.evaluate(() => window.cubeBack())) { /* fino alla casa */ }
  };
  const look3 = async (when) => { // il 3x3: il nome del caso, la figura di tre quarti, gli adesivi
    await p.locator('[data-cube="3x3"]').click();
    await p.locator('[data-method=lbl]').click();
    await p.locator('.stagecard').nth(1).click();
    ok(await p.getByText('Corner: snow looks right').count() === 1, `colori ${when}: il nome del caso del 3x3 dice «snow»`);
    const fills = await p.evaluate(() => Array.from(document.querySelectorAll('.tile polygon')).map((e) => e.getAttribute('fill')));
    ok(count(fills, '#112233') >= 3 && count(fills, '#f3f1fa') === 0, `colori ${when}: le figure del 3x3 hanno il colore nuovo: ${count(fills, '#112233')} adesivi`);
    await p.locator('.tile').nth(2).click();
    const st = await p.evaluate(() => Array.from(document.querySelectorAll('.sticker')).map((d) => d.style.background));
    ok(count(st, NEW) >= 1 && count(st, OLDW) === 0, `colori ${when}: gli adesivi del 3x3 hanno il colore nuovo: ${count(st, NEW)}`);
    while (await p.evaluate(() => window.cubeBack())) { /* fino alla casa */ }
  };
  await look2('cambiati'); await look3('cambiati');
  await p.reload();
  await look2('dopo un ricarico'); await look3('dopo un ricarico');
  // un nome vuoto su un colore cambiato: nome e colore restano (un viola non diventa «white»)
  await p.locator('#gear').click();
  await p.locator('.sw[aria-label="colour snow"]').click();
  await p.locator('.edit input[type=text]').fill('');
  await p.locator('.edit input[type=text]').press('Enter');
  ok(await p.getByText('snow at the bottom, yellow on top').count() === 2 && await p.evaluate(() => JSON.stringify(JSON.parse(localStorage.getItem('cube151')).colors.D)) === '{"hex":"#112233","name":"snow"}', 'colori: nome vuoto su un colore cambiato = il nome resta «snow», il colore pure');
  // a 360 px i sei stanno ancora in una fila, da dito, e niente esce di lato
  await p.setViewportSize({ width: 360, height: 800 });
  {
    const m = await p.evaluate(() => { const W = document.documentElement.clientWidth; return [document.documentElement.scrollWidth - W].concat(Array.from(document.querySelectorAll('.swatches.six .sw, .edit input, .btn')).map((e) => { const r = e.getBoundingClientRect(); return [Math.round(r.width), Math.round(r.height), Math.round(r.top), r.left >= 0 && r.right <= W, e.scrollWidth <= e.clientWidth + 1]; })); });
    ok(m[0] <= 0 && m.slice(1).every((x) => x[0] >= 48 && x[1] >= 48 && x[3] && x[4]) && new Set(m.slice(1, 7).map((x) => x[2])).size === 1, 'colori a 360 px: sei in una fila, bersagli ≥ 48 px, niente esce né si taglia: ' + JSON.stringify(m));
  }
  await p.setViewportSize({ width: 412, height: 915 });
  // «Back to the classic colours»: i sei con cui nasce, colori e nomi; le prime facce restano
  await p.locator('.sw[aria-label="3x3 green"]').click();
  await p.getByText('Back to the classic colours').click();
  const mem2 = await p.evaluate(() => JSON.parse(localStorage.getItem('cube151')));
  ok(JSON.stringify(mem2.colors) === CLASSIC && JSON.stringify(mem2.look) === '{"2x2":{"bottom":"D"},"3x3":{"bottom":"F"}}', '«Back to the classic colours»: i sei classici nella memoria, le prime facce com\'erano: ' + JSON.stringify(mem2.colors.D));
  ok(await seenColors(p, '.swatches.six .sw') === RGB(CLASSIC) && await p.getByText('white at the bottom, yellow on top').count() === 1 && await p.getByText('green at the bottom, blue on top').count() === 1, '«Back to the classic colours»: i sei classici sullo schermo');
  await c.close();
}

/* --- l'aspetto è uno, Memory Card (24/12/2026): niente scelta, chi ne aveva scelto un altro lo trova senza perdere niente, le misure tengono --- */
{
  const ctx3 = await browser.newContext({ viewport: { width: 412, height: 915 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  await ctx3.addInitScript(() => {
    let a = 151;
    Math.random = () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  });
  const p3 = await ctx3.newPage();
  p3.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  p3.on('pageerror', (e) => errors.push(String(e)));
  await p3.goto(URL0);
  // una memoria già vissuta: un metodo scelto, qualche caso imparato, un tempo da battere
  const seed = () => p3.evaluate(() => {
    const stats = {};
    const ids = (set, n) => window.CASES.filter((x) => x.id === set)[0].cases.slice(0, n).map((c) => c.id);
    ids('oll', 5).concat(ids('pbl', 2), ids('cll', 9), ids('lbl', 2), ids('pll', 6), ids('oll3', 14)).forEach((id) => { stats[id] = { seen: 3, knew: 3, streak: 3, best: 2.4 }; });
    const now = Math.floor(Date.now() / 1000);
    localStorage.setItem('cube151', JSON.stringify({ bottom: 'purple', speed: 'normal', cube: '2x2', stats, mine: { '2x2': 'ortega', '3x3': 'cfop2' }, look: { '3x3': { scheme: 'standard', bottom: 'white' } }, train: {}, skin: 'manual',
      solves: { ortega: [[7.31, now], [6.02, now], [8.44, now], [5.87, now], [6.5, now], [9.99, now]], cfop2: [[58.2, now], [51.07, now]] } }));
  });
  const lum = (hex) => { const v = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4)); return 0.2126 * v[0] + 0.7152 * v[1] + 0.0722 * v[2]; };
  const contrast = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
  const dist = (a, b) => Math.hypot(...[1, 3, 5].map((i) => parseInt(a.slice(i, i + 2), 16) - parseInt(b.slice(i, i + 2), 16)));
  // ogni schermata fotografata: niente che esce di lato, niente testo che esce dal suo pezzo, bottoni da dito (52 px)
  const audit = (pg) => pg.evaluate(() => {
    const bad = [], W = document.documentElement.clientWidth;
    if (document.documentElement.scrollWidth > W) bad.push('pagina larga ' + document.documentElement.scrollWidth + ' px');
    document.querySelectorAll('button, h1, h2, .tag, .nm, .alg, .scramble, .recs div, .chips span, .newbest, .note, .mv').forEach((e) => {
      const r = e.getBoundingClientRect(), name = e.tagName.toLowerCase() + '.' + e.className + ' «' + (e.textContent || '').slice(0, 24) + '»';
      if (!r.width || e.hidden) return;
      if (r.left < -0.5 || r.right > W + 0.5) bad.push(name + ' esce di lato (' + Math.round(r.left) + '…' + Math.round(r.right) + ')');
      if (e.scrollWidth > e.clientWidth + 1) bad.push(name + ' testo più largo del pezzo (' + e.scrollWidth + ' > ' + e.clientWidth + ')');
      if (e.tagName === 'BUTTON' && (r.height < 52 || r.width < 52)) bad.push(name + ' bersaglio ' + Math.round(r.width) + '×' + Math.round(r.height) + ' px');
    });
    return bad;
  });
  {
    const id = 'aspetto', dir = path.join(OUT, 'aspetto');
    fs.rmSync(dir, { recursive: true, force: true });
    fs.mkdirSync(dir, { recursive: true });
    const pic = async (n) => { const bad = await audit(p3); ok(bad.length === 0, `${id} · ${n}: ${bad.join(' | ')}`); await p3.screenshot({ path: path.join(dir, n + '.png'), fullPage: true }); };
    // una memoria della 0.3.1 con un altro aspetto scelto («Manual»): si apre in Memory Card, tempi, metodi e progressi intatti
    await seed();
    const before = await p3.evaluate((candy) => { const s = JSON.parse(localStorage.getItem('cube151')); delete s.skin; s.look = { '3x3': { bottom: 'D' }, '2x2': { bottom: 'D' } }; delete s.bottom; s.colors = JSON.parse(candy); return JSON.stringify(s); }, CANDY);
    await p3.reload();
    ok(await p3.evaluate(() => document.body.attributes.length) === 0, 'un solo aspetto: nessun attributo sul body');
    ok(await p3.locator('.card.method.mine[data-method=ortega]').getByText('best 5.87').count() === 1, 'memoria 0.3.1 con «Manual»: il metodo scelto e il suo tempo migliore restano');
    ok(await p3.evaluate(() => getComputedStyle(document.querySelector('.card.method b')).fontFamily).then((f) => /Mono/.test(f)) && await p3.evaluate(() => getComputedStyle(document.querySelector('.card')).borderRadius) === '0px', 'un solo aspetto: Memory Card (monospazio, spigoli vivi)');
    await p3.locator('#gear').click();
    ok(await p3.locator('[data-skin]').count() === 0 && await p3.getByText('Look', { exact: true }).count() === 0, 'impostazioni: nessuna scelta «Look»');
    // un salvataggio qualunque: la chiave vecchia se ne va, i colori diventano la serie candy (il viola sotto per tutti e due i cubi), tutto il resto è com'era
    await p3.locator('.sw.on').first().click();
    const after = await p3.evaluate(() => { const s = JSON.parse(localStorage.getItem('cube151')); return ['skin' in s, JSON.stringify(s)]; });
    ok(after[0] === false && after[1] === before, 'memoria 0.3.1 con «Manual»: dopo un salvataggio via la chiave skin, i colori nella serie candy, il resto intatto');
    { const bad = await audit(p3); ok(bad.length === 0, `${id} · impostazioni: ${bad.join(' | ')}`); }
    await p3.screenshot({ path: path.join(dir, '00-settings.png'), fullPage: true });
    await p3.reload();
    // i colori dell'aspetto: testo leggibile (≥ 4.5), grigio lontano da ogni colore del cubo, colori del cubo intatti
    const v = await p3.evaluate(() => { const cs = getComputedStyle(document.body), o = {}; ['bg', 'panel', 'panel2', 'text', 'dim', 'accent', 'on-accent', 'good', 'on-good', 'bad', 'on-bad', 'grey', 'c-yellow', 'c-orange', 'c-teal', 'c-blue', 'c-white', 'c-green', 'c-red', 'c-body'].forEach((k) => { o[k] = cs.getPropertyValue('--' + k).trim(); }); return o; });
    for (const [fg, bg] of [['text', 'bg'], ['text', 'panel'], ['text', 'panel2'], ['dim', 'bg'], ['dim', 'panel'], ['dim', 'panel2'], ['accent', 'bg'], ['on-accent', 'accent'], ['on-good', 'good'], ['on-bad', 'bad'], ['good', 'bg']]) {
      const c = contrast(v[fg], v[bg]);
      ok(c >= 4.5, `${id}: contrasto ${fg} su ${bg} = ${c.toFixed(2)} (≥ 4.5)`);
    }
    const CUBE = { 'c-yellow': '#ffd93b', 'c-orange': '#ff7a2f', 'c-teal': '#14b8a6', 'c-blue': '#2f6bff', 'c-white': '#f3f1fa', 'c-green': '#22c55e', 'c-red': '#ef3b4d', 'c-body': '#0b0818' };
    for (const k of Object.keys(CUBE)) {
      ok(v[k] === CUBE[k], `${id}: --${k} è il colore del cubo (${v[k]})`);
      ok(dist(v.grey, CUBE[k]) >= 45, `${id}: --grey ${v.grey} troppo vicino a --${k} (${Math.round(dist(v.grey, CUBE[k]))})`);
    }
    // le sette schermate
    await pic('01-home-2x2');
    await p3.locator('[data-cube="3x3"]').click();
    await pic('02-home-3x3');
    await p3.locator('[data-cube="2x2"]').click();
    await p3.locator('[data-method=ortega]').click();
    await pic('03-method');
    await p3.locator('#back').click();
    await p3.locator('[data-cube="3x3"]').click();
    await p3.locator('[data-method=cfop2]').click();
    await p3.locator('.stagecard').nth(3).click();
    await pic('04-stage-cases');
    await p3.locator('.tile').nth(1).click();
    ok((await p3.locator('.sticker').count()) === 54, `${id}: cubo 3D, 54 adesivi`);
    { const px = await cubeOverflow(p3); ok(px <= 0, `${id} · caso: il cubo 3D esce dal palco di ${px} px`); }
    await p3.locator('.btn', { hasText: 'Play' }).click();
    await p3.waitForTimeout(300);
    await pic('05-case-cube');
    await p3.locator('#back').click();
    await p3.locator('#back').click();
    // un caso coi pezzi che non contano: il grigio dell'aspetto arriva sul cubo e sulle figure
    await p3.locator('.stagecard').nth(1).click();
    await p3.locator('.tile').nth(0).click();
    { const g = await p3.evaluate((grey) => { const probe = document.createElement('i'); probe.style.background = grey; return [Array.from(document.querySelectorAll('.sticker')).filter((d) => d.style.background === probe.style.background).length, document.querySelectorAll('.pics [fill="' + grey + '"]').length]; }, v.grey);
      ok(g[0] > 0 && g[1] > 0, `${id}: i pezzi che non contano hanno il grigio dell'aspetto (cubo ${g[0]}, figura ${g[1]})`); }
    await p3.screenshot({ path: path.join(dir, '05b-case-grey.png'), fullPage: true });
    while (await p3.evaluate(() => window.cubeBack()));
    await p3.locator('[data-cube="2x2"]').click();
    await p3.locator('[data-method=ortega]').click();
    await p3.getByText('⏱ Timed solve').click();
    { const px = await cubeOverflow(p3); ok(px <= 0, `${id} · risoluzione: il cubo 3D esce dal palco di ${px} px`); }
    await pic('06-solve-ready');
    await p3.locator('.timer').click();
    ok(await p3.locator('.timer.run.full').count() === 1, `${id}: cronometro a tutto schermo mentre corre`);
    const b3 = await p3.locator('.timer').boundingBox();
    ok(b3.x <= 0 && b3.y <= 0 && b3.width >= 412 && b3.height >= 915, `${id}: cronometro in corsa ${b3.width}×${b3.height} px da ${b3.x},${b3.y} (tutto lo schermo 412×915)`);
    { const wide = await p3.evaluate(() => { const t = document.querySelector('.timer'); return t.scrollWidth > t.clientWidth; }); ok(!wide, `${id}: le cifre del cronometro in corsa stanno nello schermo`); }
    await p3.screenshot({ path: path.join(dir, '06b-timer-running.png') });
    await p3.waitForTimeout(450);
    await p3.mouse.click(30, 880);
    ok(await p3.locator('.timer.run').count() === 0 && await p3.getByText('New best!').count() === 1, `${id}: fermato sotto il record → «New best!»`);
    await p3.waitForTimeout(260);
    await pic('07-time-new-best');
    while (await p3.evaluate(() => window.cubeBack()));
  }
  // un bottone = una riga, anche sul telefono piccolo (360×640): niente etichette spezzate né bottoni schiacciati (#8eq5, visto sull'A52s)
  {
    const ctx4 = await browser.newContext({ viewport: { width: 360, height: 640 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
    const p4 = await ctx4.newPage();
    p4.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
    p4.on('pageerror', (e) => errors.push(String(e)));
    await p4.goto(URL0);
    const broken = () => p4.evaluate(() => Array.from(document.querySelectorAll('.btn')).filter((b) => {
      const r = document.createRange(); r.selectNodeContents(b);
      const rs = Array.from(r.getClientRects()).filter((x) => x.width > 0).sort((x, y) => x.top - y.top);
      let rows = 0, bottom = -1e9;
      rs.forEach((x) => { if (x.top > bottom - 3) rows++; bottom = Math.max(bottom, x.bottom); });
      return rows > 1;
    }).map((b) => '«' + b.textContent + '»'));
    const one = async (n) => { const w = await broken(); ok(w.length === 0, `${n}: bottoni su più righe ${w.join(' ')}`); const bad = await audit(p4); ok(bad.length === 0, `${n}: ${bad.join(' | ')}`); };
    {
      const n = '360 px';
      await p4.locator('#gear').click();
      await one(n + ' · impostazioni');
      while (await p4.evaluate(() => window.cubeBack()));
      for (const cb of METHODS) {
        await p4.locator(`[data-cube="${cb.id}"]`).click();
        await one(n + ' · casa ' + cb.id);
        for (const m of cb.methods) {
          await p4.locator(`[data-method=${m.id}]`).click();
          await one(n + ' · ' + m.id);
          await p4.getByText('Train the cases').click();
          await one(n + ' · allenamento ' + m.id);
          await p4.locator('.btn', { hasText: 'Show the answer' }).click();
          await one(n + ' · risposta ' + m.id);
          await p4.locator('#back').click();
          await p4.getByText('⏱ Timed solve').click();
          await one(n + ' · risoluzione ' + m.id);
          while (await p4.evaluate(() => window.cubeBack()));
        }
      }
    }
    await ctx4.close();
  }
  await ctx3.close();
}

// standard delle animazioni (04/10): con «movimento ridotto» le stesse animazioni, nessuna versione a parte
ok(!/prefers-reduced-motion/.test(fs.readFileSync(path.join(WEB, 'style.css'), 'utf8') + fs.readFileSync(path.join(WEB, 'app.js'), 'utf8')), 'una sola modalità di movimento: nessun prefers-reduced-motion');
ok(errors.length === 0, 'console pulita: ' + errors.join(' | '));
await browser.close();
server.close();
}
for (const id of ROSSE) console.log('PROVA-ROSSA ' + id);
console.log(`${passes} passate, ${fails} fallite` + (SOLO.length < SEZIONI.length ? ` · solo ${SOLO.join(', ')}` : ''));
process.exit(fails ? 1 : 0);
