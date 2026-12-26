// The 151 Cube — le funzioni della lista, provate DENTRO l'app vera su un telefono collegato (adb).
// Una riga = una funzione di «Stato finale» (riga 1 della pagella #66q5). Non-zero se una fallisce.
// Uso: node tests/telefono.mjs [seriale adb]      (serve un WebView ispezionabile: build di debug o telefono di prova)
// La memoria dell'app (localStorage `cube151`) è copiata prima e rimessa dopo: il telefono resta com'era.
import { execFileSync } from 'node:child_process';
import os from 'node:os';
import path from 'node:path';

const PKG = 'com.the151universe.cube';
const ADB = process.env.ADB || path.join(process.env.ANDROID_HOME || path.join(os.homedir(), 'Android/Sdk'), 'platform-tools/adb');
const serial = process.argv[2] || '';
const adb = (...a) => execFileSync(ADB, [...(serial ? ['-s', serial] : []), ...a], { encoding: 'utf8', timeout: 30000 }).trim();
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// l'app davanti, e la porta del suo WebView
adb('shell', 'input', 'keyevent', 'KEYCODE_WAKEUP');
adb('shell', 'am', 'start', '-n', `${PKG}/.MainActivity`);
await sleep(1500);
const pid = adb('shell', 'pidof', PKG);
if (!pid) { console.log('ROSSO: l\'app non parte'); process.exit(2); }
const port = adb('forward', 'tcp:0', `localabstract:webview_devtools_remote_${pid}`);
let ws;
try {
  const pages = await (await fetch(`http://127.0.0.1:${port}/json`)).json();
  const pg = pages.find((p) => /appassets|index\.html/.test(p.url));
  if (!pg) throw new Error('pagina dell\'app non trovata nel WebView');
  ws = new WebSocket(pg.webSocketDebuggerUrl);
  await new Promise((ok, no) => { ws.onopen = ok; ws.onerror = () => no(new Error('WebView non ispezionabile')); });
} catch (e) { console.log('ROSSO: ' + e.message); adb('forward', '--remove', `tcp:${port}`); process.exit(2); }
let seq = 0;
const evaluate = (expression) => new Promise((ok, no) => {
  const id = ++seq;
  const on = (m) => {
    const r = JSON.parse(m.data); if (r.id !== id) return;
    ws.removeEventListener('message', on);
    if (r.result.exceptionDetails) no(new Error(JSON.stringify(r.result.exceptionDetails).slice(0, 600))); else ok(r.result.result.value);
  };
  ws.addEventListener('message', on);
  ws.send(JSON.stringify({ id, method: 'Runtime.evaluate', params: { expression, awaitPromise: true, returnByValue: true } }));
});

// gira nel WebView: ogni funzione col gesto di chi la usa (click sui bottoni veri), e quanto ci mette lo schermo a rispondere
const inApp = async () => {
  const out = [], ms = [];
  const zz = (t) => new Promise((r) => setTimeout(r, t));
  const frame = () => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
  const q = (s) => document.querySelector(s), all = (s) => Array.from(document.querySelectorAll(s));
  const btn = (t) => all('button').find((b) => b.textContent.includes(t));
  const title = () => q('#title').textContent;
  const mem = () => JSON.parse(localStorage.getItem('cube151') || '{}');
  // un tocco: dal click allo schermo ridisegnato
  const tap = async (el, name) => { if (!el) throw new Error('manca: ' + name); const t0 = performance.now(); el.click(); await frame(); ms.push([name, Math.round(performance.now() - t0)]); await zz(60); };
  const home = async () => { while (window.cubeBack()) { /* fino alla casa */ } await zz(60); };
  const row = async (name, fn) => { try { const d = await fn(); out.push([name, true, d || '']); } catch (e) { out.push([name, false, String(e.message || e)]); } await home(); };
  const must = (c, why) => { if (!c) throw new Error(why); };
  // il cronometro sente il dito che si posa (pointerdown), non il click
  const press = (el) => el.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, pointerType: 'touch', isPrimary: true }));

  await home();
  await row('scegli il cubo e il metodo', async () => {
    await tap(all('button[data-cube]')[1], '3x3');
    const m3 = all('.card.method').length; must(m3 >= 4, '3x3: metodi ' + m3);
    await tap(all('button[data-cube]')[0], '2x2');
    const m2 = all('.card.method').length; must(m2 >= 3, '2x2: metodi ' + m2);
    await tap(all('.card.method')[0], 'metodo');
    must(all('.stagecard').length >= 3, 'tappe del metodo: ' + all('.stagecard').length);
    return `2x2 ${m2} metodi, 3x3 ${m3}, aperto «${title()}»`;
  });
  await row('impara un metodo a tappe', async () => {
    await tap(all('.card.method')[0], 'metodo'); await tap(all('.stagecard')[1], 'tappa');
    const n = all('.tile').length; must(n >= 5, 'liste nella tappa: ' + n);
    return `tappa «${title()}»: ${n} liste di mosse`;
  });
  await row('un caso: figura e cubo 3D che fa le mosse', async () => {
    await tap(all('.card.method')[0], 'metodo'); await tap(all('.stagecard')[1], 'tappa'); await tap(all('.tile')[1], 'caso');
    must(all('.sticker').length === 24, 'adesivi del cubo 3D: ' + all('.sticker').length);
    must(all('#view svg').length >= 1, 'figura del caso assente');
    const moves = all('.mv').length; const t0 = performance.now();
    btn('Play').click();
    while (all('.mv.done').length < moves && performance.now() - t0 < 20000) await zz(100);
    must(all('.mv.done').length === moves, 'mosse eseguite ' + all('.mv.done').length + ' su ' + moves);
    must(new Set(all('.sticker').map((d) => d.style.background)).size === 6, 'dopo le mosse il cubo non è risolto');
    return `«${title()}»: ${moves} mosse in ${((performance.now() - t0) / 1000).toFixed(1)} s, cubo risolto`;
  });
  await row('risoluzione intera cronometrata', async () => {
    await tap(all('.card.method')[0], 'metodo');
    const before = JSON.stringify(mem().solves || {});
    await tap(btn('Timed solve'), 'Timed solve');
    press(q('.timer')); await zz(700);
    must(q('.timer.run.full'), 'il cronometro non parte a tutto schermo');
    press(q('.timer')); await zz(200);
    must(!q('.timer.run'), 'il cronometro non si ferma');
    const after = JSON.stringify(mem().solves || {}); must(after !== before, 'il tempo non è stato salvato');
    must(all('.recs b').length >= 4, 'tabellone (best, medie di 5 e 12, numero) assente');
    return `tempo salvato, tabellone: ${all('.recs b').map((b) => b.textContent).join(' · ')}`;
  });
  await row('allena i casi', async () => {
    await tap(all('.card.method')[0], 'metodo'); await tap(btn('Train the cases'), 'Train the cases');
    const seen = () => Object.values(mem().stats || {}).reduce((a, s) => a + (s.seen || 0), 0), s0 = seen();
    press(q('.timer')); await zz(500); must(q('.timer.run'), 'il cronometro non parte'); press(q('.timer')); await zz(150);
    must(parseFloat(q('.timer').textContent) >= 0.3, 'il cronometro non ha contato');
    await tap(btn('Show the answer'), 'Show the answer');
    await tap(btn('Knew it'), 'Knew it');
    must(seen() === s0 + 1, 'il voto non è stato salvato');
    must(q('.timer').textContent === '0.00', 'dopo il voto non arriva un caso nuovo');
    return 'caso, cronometro, risposta, voto salvato, caso nuovo';
  });
  await row('confronta i metodi', async () => {
    await tap(btn('Which method is fastest?'), 'Which method is fastest?');
    const r = all('table.cmp tr').length; must(r >= 3, 'righe del confronto: ' + r);
    return `tabella di ${r} righe`;
  });
  await row('impostazioni', async () => {
    await tap(q('#gear'), 'Settings');
    const was = mem().speed, other = was === 'fast' ? 'slow' : 'fast';
    await tap(all('button').find((b) => b.textContent === other), 'velocità');
    must(mem().speed === other, 'la velocità scelta non è stata salvata');
    await tap(all('button').find((b) => b.textContent === was), 'velocità');
    must(all('.sw').length >= 6, 'colori della prima faccia: ' + all('.sw').length);
    return `velocità ${was} → ${other} → ${was}, ${all('.sw').length} colori da scegliere`;
  });
  return { out, ms };
};

let fail = 0;
const say = (ok, name, detail) => { if (!ok) fail++; console.log(`${ok ? 'ok   ' : 'ROSSO'} ${name}${detail ? ' — ' + detail : ''}`); };
const saved = await evaluate('localStorage.getItem("cube151")');
try {
  const { out, ms } = await evaluate(`(${inApp.toString()})()`);
  out.forEach(([name, ok, detail]) => say(ok, name, detail));
  // i progressi restano: ciò che l'app ha scritto sopravvive a una chiusura vera dell'app
  const mark = await evaluate('(function(){var s=JSON.parse(localStorage.getItem("cube151"));s.prova151=String(Date.now());localStorage.setItem("cube151",JSON.stringify(s));return s.prova151})()');
  ws.close(); adb('forward', '--remove', `tcp:${port}`);
  await sleep(2500); // il WebView scrive localStorage su disco con un attimo di ritardo
  adb('shell', 'am', 'force-stop', PKG); adb('shell', 'am', 'start', '-n', `${PKG}/.MainActivity`); await sleep(1500);
  const port2 = adb('forward', 'tcp:0', `localabstract:webview_devtools_remote_${adb('shell', 'pidof', PKG)}`);
  const pg2 = (await (await fetch(`http://127.0.0.1:${port2}/json`)).json()).find((p) => /appassets|index\.html/.test(p.url));
  ws = new WebSocket(pg2.webSocketDebuggerUrl); await new Promise((ok) => { ws.onopen = ok; });
  const back = await evaluate('JSON.parse(localStorage.getItem("cube151")||"{}").prova151||""');
  say(back === mark, 'i progressi restano sul telefono', back === mark ? 'scritti, app chiusa e riaperta: ancora lì' : 'dopo la riapertura la memoria è cambiata');
  // la memoria torna com'era prima della prova
  await evaluate(`(function(){var v=${JSON.stringify(saved)};if(v===null)localStorage.removeItem("cube151");else localStorage.setItem("cube151",v);location.reload()})()`);
  await sleep(2500); // come sopra: prima di chiudere, il tempo che il WebView scriva su disco la memoria rimessa
  ws.close(); adb('forward', '--remove', `tcp:${port2}`);
  const slow = ms.filter(([, t]) => t > 100), worst = ms.reduce((a, b) => (b[1] > a[1] ? b : a), ['', 0]);
  say(slow.length === 0, 'tocco → schermo ridisegnato entro 100 ms', `${ms.length} tocchi, peggiore ${worst[1]} ms (${worst[0]})` + (slow.length ? ' · lenti: ' + slow.map((x) => x.join(' ')).join(', ') : ''));
} catch (e) { say(false, 'la prova sul telefono', e.message); }
console.log(fail ? `telefono: ${fail} ROSSE` : 'telefono: tutte verdi');
process.exit(fail ? 1 : 0);
