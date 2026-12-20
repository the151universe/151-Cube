// The 151 Cube — l'unico runner: modello del cubo, ogni algoritmo provato, poi l'app vera in Chromium (telefono 412×915).
// Esce non-zero se una prova fallisce o se la console dell'app stampa un errore. Uso: node tests/run.mjs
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
function ok(cond, msg) { if (cond) passes++; else { fails++; console.log('  ✗ ' + msg); } }

/* ---------- 1. il modello ---------- */
console.log('1. modello del cubo');
const C = require(path.join(WEB, 'cube.js'));
const S = C.solved();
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

/* ---------- 2. ogni caso ---------- */
console.log('2. i casi');
const V = require(path.join(ROOT, 'tools/verifica.js'));
const SETS = require(path.join(WEB, 'cases.js'));
const want = { oll: 7, pbl: 5, cll: 42, eg1: 43, eg2: 43 };
for (const s of SETS) {
  ok(s.cases.length === want[s.id], `${s.id}: ${s.cases.length} casi (attesi ${want[s.id]})`);
  const keys = new Set();
  for (const c of s.cases) {
    const r = V.check(s.id, c);
    ok(r.ok, `${s.id} ${c.name}: ${r.why || ''}`);
    keys.add(V.caseKey(c.alg));
    // la pratica: dalla preparazione (con ogni giro di sopra) l'algoritmo risolve
    for (let k = 0; k < 4; k++) {
      const st = C.apply(S, C.simplify(c.setup + ' ' + C.AUF[k]));
      ok(C.solveWith(st, c.alg) !== null, `${s.id} ${c.name}: preparazione +${k} si risolve con l'algoritmo`);
    }
  }
  ok(keys.size === s.cases.length, `${s.id}: casi tutti diversi`);
}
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

/* ---------- 2b. una casa per regola: ogni regola scritta in un posto solo ---------- */
console.log('2b. una casa per regola');
const SRC = ['app/src/main/assets/web/app.js', 'app/src/main/assets/web/cube.js', 'app/src/main/assets/web/cube3d.js',
  'app/src/main/assets/web/draw.js', 'tools/verifica.js', 'tools/fai-casi.js', 'tests/run.mjs'];
const read = (f) => fs.readFileSync(path.join(ROOT, f), 'utf8');
// [cosa, regola come si riconosce, l'unico file dove può stare, quante volte al massimo lì]
const HOMES = [
  ['giri di sopra (C.AUF)', /\[\s*''\s*,\s*'U'\s*,\s*'U2'/g, 'app/src/main/assets/web/cube.js', 1],
  ['mossa scritta (C.fmt)', /turns\s*===\s*1\s*\?/g, 'app/src/main/assets/web/cube.js', 1],
  ['strato che gira (C.inLayer)', /sign\s*===\s*0\s*\|\|/g, 'app/src/main/assets/web/cube.js', 1],
  ['caso sul cubo (C.setupState)', /apply\(\s*(C\.solved\(\)|S|solved\(\))\s*,\s*(C\.)?invert\(/g, 'app/src/main/assets/web/cube.js', 1],
  ['soglia imparato (LEARNED)', /streak\s*(>=|===)\s*\d|Math\.max\(\s*\d+\s*,\s*s\.streak/g, 'app/src/main/assets/web/app.js', 0],
  ["'Solved top' (V.SOLVED_TOP)", /'Solved top'/g, 'tools/verifica.js', 1],
  ['PBL presa per posizione', /pbl\.cases\[/g, null, 0],
  ['conteggi scritti nei testi', /\d+ cases\b|'12', '42', '128'/g, null, 0],
  ['etichette corte dei set (short)', /\['eg1', 'EG-1'/g, 'tools/fai-casi.js', 1],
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

/* ---------- 3. l'app vera ---------- */
console.log('3. app in Chromium');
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

ok((await page.locator('.card').count()) === 5, 'casa: pratica + 3 livelli + confronto');
await shot('1-casa');
await page.getByText('1 · Ortega').click();
ok((await page.locator('.tile').count()) === 12, 'Ortega: 12 casi');
ok((await page.locator('.tile.warn').count()) === 0, 'Ortega: nessun caso segnato');
await shot('2-ortega');
// un caso: il cubo esegue l'algoritmo e finisce risolto
await page.locator('.tile').nth(1).click(); // Sune
ok((await page.locator('.sticker').count()) === 24, 'cubo 3D: 24 adesivi');
await page.locator('.btn', { hasText: 'Play' }).click();
await page.waitForTimeout(300);
await shot('3-caso-a-meta');
await page.waitForFunction(() => document.querySelectorAll('.mv.done').length === document.querySelectorAll('.mv').length, null, { timeout: 15000 });
const stickers = await page.evaluate(() => Array.from(document.querySelectorAll('.sticker')).map((d) => d.style.background));
ok(new Set(stickers).size === 6, 'dopo l\'algoritmo: 6 colori');
await shot('4-caso-risolto');
await page.getByText('Mark as learned').click();
ok(await page.getByText('Learned ✓').count() === 1, 'segnato come imparato');
// PBL 5: il caso mostra l'algoritmo provato e basta
await page.locator('#back').click();
await page.locator('.tile').nth(11).click();
ok(await page.locator('.note.warn').count() === 0, 'PBL 5: nessun avviso');
ok(await page.locator('.mv').count() === 11, 'PBL 5: le 11 mosse dell\'algoritmo provato');
await shot('5-pbl5');
// pratica
await page.locator('#back').click();
await page.locator('#back').click();
await page.getByText('▶ Practice').click();
await page.locator('.timer').click();
await page.waitForTimeout(250);
await page.locator('.timer').click();
ok(parseFloat(await page.locator('.timer').textContent()) > 0.1, 'cronometro conta');
await page.getByText('Show the answer').click();
await shot('6-pratica');
await page.getByText('Knew it').click();
ok(await page.locator('.timer').textContent() === '0.00', 'caso nuovo dopo il voto');
const saved = await page.evaluate(() => JSON.parse(localStorage.getItem('cube151')));
ok(Object.values(saved.stats).some((s) => s.seen === 1 && s.knew === 1), 'voto salvato sul telefono');
// livelli, confronto, impostazioni
for (const lv of ['2 · CLL', '3 · EG']) {
  await page.locator('#back').click();
  await page.getByText(lv).click();
  ok((await page.locator('.tile').count()) === (lv.includes('CLL') ? 42 : 128), lv + ': casi');
  await shot('7-' + lv.slice(4));
}
await page.locator('#back').click();
await page.getByText('Which method is fastest?').click();
await shot('8-confronto');
await page.locator('#gear').click();
ok(await page.getByText('yellow at the bottom, white on top').count() === 1, 'di partenza: giallo sotto, bianco sopra');
await page.locator('.sw[aria-label="white"]').click();
ok(await page.getByText('white at the bottom, yellow on top').count() === 1, 'prima faccia bianca: giallo sopra');
await shot('9-impostazioni');
// Android: indietro fino alla casa, poi «false» = esci
let backs = 0;
while (await page.evaluate(() => window.cubeBack())) backs++;
ok(backs >= 1 && (await page.locator('.card').count()) === 5, 'indietro torna alla casa');

ok(errors.length === 0, 'console pulita: ' + errors.join(' | '));
await browser.close();
server.close();
console.log(`${passes} passate, ${fails} fallite`);
process.exit(fails ? 1 : 0);
