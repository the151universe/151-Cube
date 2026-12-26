/* The 151 Cube — le schermate. Tutto sul telefono (localStorage), niente rete. */
(function () {
  'use strict';
  var C = window.Cube, D = window.Draw, SETS = window.CASES, CUBES = window.METHODS;
  var view = document.getElementById('view');
  var KEY = 'cube151';

  /* ---------- memoria ---------- */
  var store = load();
  function load() {
    var s = null;
    try { s = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { s = null; }
    var old = !!s && typeof s === 'object' && Object.keys(s).length > 0; // c'era già una memoria
    s = old ? s : {};
    s.speed = s.speed || 'normal';
    s.stats = s.stats || {};
    s.cube = s.cube || CUBES[0].id; // il cubo scelto
    s.mine = s.mine || {};     // il metodo scelto, per cubo
    s.solves = s.solves || {}; // le risoluzioni intere cronometrate, per metodo: [[secondi, quando], …]
    s.train = s.train || {};   // le tappe da allenare, per metodo
    s.look = s.look || {};     // la prima faccia di ogni cubo: { bottom = il posto (U D F B R L) del colore che sta sotto }
    // i sei colori, una serie per tutti i cubi: { posto: { hex, name } }. Prima c'erano due serie fisse scelte per cubo
    // (classica o candy; fino alla 0.3.3 il 2x2 solo candy, con la prima faccia in s.bottom): chi aveva il 2x2 candy
    // ritrova quei sei colori coi loro nomi, gli altri i classici; la prima faccia resta se il suo colore è nella serie
    if (!s.colors || typeof s.colors !== 'object') {
      var two = s.look['2x2'] || (old ? { bottom: s.bottom || 'purple' } : { scheme: 'standard' });
      // la serie candy di allora: [colore, come si chiamava nella memoria, il nome nei testi se era un altro]
      var CANDY = { U: ['#ffd93b', 'yellow'], D: ['#8b5cf6', 'purple'], F: ['#ff7a2f', 'orange'], B: ['#ff4fa3', 'pink'], R: ['#14b8a6', 'teal', 'green'], L: ['#2f6bff', 'blue'] };
      var born = D.classic(), ids = {};
      s.colors = {};
      D.SLOTS.forEach(function (f) {
        var c = two.scheme !== 'standard' ? CANDY[f] : [born[f].hex, born[f].name];
        ids[c[1]] = f;
        s.colors[f] = { hex: c[0], name: c[2] || c[1] };
      });
      CUBES.forEach(function (cb) { s.look[cb.id] = { bottom: ids[((cb.id === '2x2' ? two : s.look[cb.id]) || {}).bottom] }; });
    }
    delete s.bottom;
    // una serie rovinata si ripara posto per posto coi classici; una prima faccia che non c'è è quella di sotto
    var std = D.classic();
    D.SLOTS.forEach(function (f) {
      var c = s.colors[f];
      if (!c || !/^#[0-9a-f]{6}$/i.test(c.hex)) c = s.colors[f] = std[f];
      if (typeof c.name !== 'string' || !c.name) c.name = std[f].name;
    });
    CUBES.forEach(function (cb) { if (!s.look[cb.id] || D.SLOTS.indexOf(s.look[cb.id].bottom) < 0) s.look[cb.id] = { bottom: 'D' }; });
    delete s.skin;             // 0.3.0-0.3.1: l'aspetto scelto fra tre; da allora è uno solo
    return s;
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(store)); } catch (e) { toast('Could not save on this phone.'); } }
  function stat(id) { return store.stats[id] || (store.stats[id] = { seen: 0, knew: 0, streak: 0, best: 0 }); }
  var LEARNED = 3; // di fila giusti = imparato
  function learned(id) { var s = store.stats[id]; return !!s && s.streak >= LEARNED; }
  var MS = { slow: 650, normal: 380, fast: 200 };
  var NAME_MAX = 12; // lettere del nome di un colore

  /* ---------- il cubo che si sta guardando: i suoi colori e il suo modello ---------- */
  var cur = CUBES[0];
  function cubeById(id) { return CUBES.filter(function (c) { return c.id === id; })[0] || CUBES[0]; }
  // la prima faccia di un cubo, scelta in Impostazioni
  function look(cube) { return store.look[cube.id] || (store.look[cube.id] = { bottom: 'D' }); }
  // il cubo come lo si tiene: faccia -> il colore della serie che ci sta (il suo esadecimale, il suo nome)
  function held(key) {
    var m = D.turned(look(cur).bottom), o = {};
    D.SLOTS.forEach(function (f) { o[f] = store.colors[m[f]][key]; });
    return o;
  }
  function colors() { return held('hex'); }
  function model() { return C.of(cur.size); }
  function colorName(letter) { return held('name')[letter]; }
  function holdLine() { return 'Hold it with ' + colorName('D') + ' at the bottom and ' + colorName('F') + ' facing you.'; }
  // i colori nei testi: {D} {U} {F}…
  function fill(text) { return text.replace(/\{([UDFBLR])\}/g, function (_, f) { return colorName(f); }); }

  /* ---------- piccoli attrezzi ---------- */
  function h(tag, attrs, kids) {
    var e = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) {
      if (k === 'on') Object.keys(attrs.on).forEach(function (ev) { e.addEventListener(ev, attrs.on[ev]); });
      else if (k === 'text') e.textContent = attrs[k];
      else e.setAttribute(k, attrs[k]);
    });
    (kids || []).forEach(function (c) { if (c) e.appendChild(typeof c === 'string' ? document.createTextNode(c) : c); });
    return e;
  }
  var toastTimer = null;
  function toast(msg) {
    var t = document.getElementById('toast');
    t.textContent = msg; t.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.hidden = true; }, 2600);
  }
  function setById(id) { return SETS.filter(function (s) { return s.id === id; })[0]; }
  function caseById(id) {
    for (var i = 0; i < SETS.length; i++) for (var j = 0; j < SETS[i].cases.length; j++) if (SETS[i].cases[j].id === id) return { set: SETS[i], c: SETS[i].cases[j] };
    return null;
  }
  function caseName(c) { return (c.n ? c.n + ' · ' : '') + fill(c.name); }
  function uk(k) { return C.AUF[((k % 4) + 4) % 4]; }

  /* ---------- i metodi ---------- */
  function methodById(id) {
    for (var i = 0; i < CUBES.length; i++) for (var j = 0; j < CUBES[i].methods.length; j++) if (CUBES[i].methods[j].id === id) return { cube: CUBES[i], m: CUBES[i].methods[j] };
    return null;
  }
  // i casi di una lista: tutti quelli del set, o solo quelli scelti (where)
  function listCases(l) {
    return setById(l.set).cases.filter(function (c) {
      return !l.where || Object.keys(l.where).every(function (k) { return l.where[k].indexOf(c[k]) >= 0; });
    });
  }
  // i casi di un metodo o di una tappa, senza doppioni (dai casi veri, mai contati a mano): [{ set, c }]
  function casesOf(stages) {
    var seen = {}, out = [];
    stages.forEach(function (st) { (st.lists || []).forEach(function (l) {
      var set = setById(l.set);
      listCases(l).forEach(function (c) { if (!seen[c.id]) { seen[c.id] = 1; out.push({ set: set, c: c }); } });
    }); });
    return out;
  }
  function mastery(stages) {
    var all = casesOf(stages);
    return { all: all.length, done: all.filter(function (x) { return learned(x.c.id); }).length };
  }
  // il grado in un metodo: dalla parte di casi imparati
  var RANKS = [[1, 'Master'], [0.5, 'Adept'], [0, 'Learner']];
  function rank(m) {
    var k = mastery(m.stages);
    if (!k.done) return 'Rookie';
    for (var i = 0; i < RANKS.length; i++) if (k.done / k.all >= RANKS[i][0]) return RANKS[i][1];
  }
  function meter(k) { return h('div', { class: 'meter' }, [h('i', { style: 'width:' + (k.all ? Math.round(100 * k.done / k.all) : 0) + '%' })]); }
  function pips(label, n) {
    var row = h('div', { class: 'pips' }, [h('span', { class: 'lbl', text: label })]);
    for (var i = 1; i <= 5; i++) row.appendChild(h('i', { class: i <= n ? 'on' : '' }));
    return row;
  }

  /* ---------- le figure ---------- */
  // la figura di un caso: lo strato di sopra, o il cubo di tre quarti (set.pic), coi pezzi che non contano in grigio
  function figure(state, set, c) {
    var mask = c.mask || set.mask;
    if (set.pic === 'iso') return D.iso(model(), state, colors(), mask);
    return D.layer(model(), state, colors(), 'U', set.pic === 'oll' ? 'oll' : 'full', mask);
  }
  // le figure in grande: quella del caso, e lo strato di sotto quando conta
  function pictures(state, set, c) {
    var wrap = h('div', { class: 'pics' });
    wrap.appendChild(h('figure', {}, [figure(state, set, c), h('figcaption', { text: set.pic === 'iso' ? 'top, front and right side' : 'top, seen from above' })]));
    if (set.showBottom) {
      wrap.appendChild(h('figure', {}, [D.layer(model(), state, colors(), 'D', 'full'), h('figcaption', { text: 'bottom, seen through the cube' })]));
    }
    return wrap;
  }

  /* ---------- i tempi ---------- */
  function clock(t) {
    if (t < 60) return t.toFixed(2);
    var s = t % 60;
    return Math.floor(t / 60) + ':' + (s < 10 ? '0' : '') + s.toFixed(2);
  }
  function times(mid) { return (store.solves[mid] || []).map(function (x) { return x[0]; }); }
  function best(ts) { return ts.length ? Math.min.apply(null, ts) : 0; }
  // la media come nelle gare: delle ultime n si tolgono la migliore e la peggiore
  function avgOf(ts, n) {
    if (ts.length < n) return 0;
    var l = ts.slice(-n).sort(function (a, b) { return a - b; }).slice(1, -1);
    return l.reduce(function (a, b) { return a + b; }, 0) / l.length;
  }
  var KEEP = 1000; // tempi tenuti per metodo
  var BOUNCE = 300; // ms: un secondo tocco così vicino è lo stesso dito, non uno stop
  // il cronometro: un tocco parte, un tocco ferma. full = a tutto schermo mentre corre (si ferma toccando ovunque)
  function stopwatch(full, onStop) {
    var t0 = 0, tick = null;
    var el = h('button', { class: 'timer', text: clock(0) });
    function stop() {
      if (!tick) return;
      clearInterval(tick); tick = null;
      var t = Math.round((Date.now() - t0) / 10) / 100;
      el.className = 'timer';
      el.textContent = clock(t);
      onStop(t);
    }
    el.addEventListener('pointerdown', function () {
      if (tick) { if (Date.now() - t0 >= BOUNCE) stop(); return; }
      t0 = Date.now();
      el.className = 'timer run' + (full ? ' full' : '');
      tick = setInterval(function () { el.textContent = clock((Date.now() - t0) / 1000); }, 37);
    });
    return { el: el, stop: stop, kill: function () { clearInterval(tick); tick = null; } };
  }
  // i record di un metodo: migliore, medie, quante; poi gli ultimi tempi
  function records(parent, mid) {
    var ts = times(mid);
    if (!ts.length) { parent.appendChild(h('p', { class: 'dim center', text: 'No times yet with this method.' })); return; }
    var b = best(ts);
    var cell = function (k, v) { return h('div', {}, [h('b', { text: v ? clock(v) : '–' }), h('span', { text: k })]); };
    parent.appendChild(h('div', { class: 'recs' }, [cell('best', b), cell('avg of 5', avgOf(ts, 5)), cell('avg of 12', avgOf(ts, 12)),
      h('div', {}, [h('b', { text: String(ts.length) }), h('span', { text: ts.length === 1 ? 'solve' : 'solves' })])]));
    var chips = h('div', { class: 'chips' });
    ts.slice(-10).reverse().forEach(function (t) { chips.appendChild(h('span', { class: t === b ? 'top' : '', text: clock(t) })); });
    parent.appendChild(chips);
  }

  /* ---------- navigazione ---------- */
  var stack = [];
  var cleanup = null;
  function go(name, arg, replace) {
    if (cleanup) { cleanup(); cleanup = null; }
    if (!replace) stack.push([name, arg]);
    else stack[stack.length - 1] = [name, arg];
    view.innerHTML = '';
    window.scrollTo(0, 0);
    document.getElementById('back').hidden = stack.length < 2;
    SCREENS[name](arg);
  }
  function back() {
    if (stack.length < 2) return false;
    stack.pop();
    var top = stack.pop();
    go(top[0], top[1]);
    return true;
  }
  window.cubeBack = back;
  document.getElementById('back').addEventListener('click', back);
  document.getElementById('gear').addEventListener('click', function () { if (stack[stack.length - 1][0] !== 'settings') go('settings'); });
  function title(t) { document.getElementById('title').textContent = t; }

  /* ---------- il lettore: il cubo 3D che esegue una lista di mosse ---------- */
  function player(parent, start, alg, mask) {
    var K = model();
    var stage = h('div', { class: 'stage' });
    parent.appendChild(stage);
    var cube = new window.Cube3D(stage, colors, K, mask);
    var moves = alg ? K.parse(alg) : [];
    var at = 0, playing = false;
    var chips = h('div', { class: 'moves' });
    moves.forEach(function (mv, i) {
      chips.appendChild(h('span', { class: 'mv', 'data-i': i, text: K.fmt(mv) }));
    });
    parent.appendChild(chips);
    var playBtn = h('button', { class: 'btn main', text: '▶ Play' });
    var row = h('div', { class: 'row' }, [
      h('button', { class: 'btn', 'aria-label': 'From the start', text: '⟲', on: { click: function () { reset(); } } }),
      h('button', { class: 'btn', 'aria-label': 'One move back', text: '◀', on: { click: stepBack } }),
      playBtn,
      h('button', { class: 'btn', 'aria-label': 'One move', text: '▶|', on: { click: function () { pause(); step(); } } })
    ]);
    if (moves.length) parent.appendChild(row);
    function mark() {
      Array.prototype.forEach.call(chips.children, function (c, i) {
        c.className = 'mv' + (i < at ? ' done' : '') + (i === at && playing ? ' now' : '');
      });
      playBtn.textContent = playing ? '❚❚ Pause' : (at >= moves.length && moves.length ? '▶ Again' : '▶ Play');
    }
    function reset() { pause(); at = 0; cube.set(start); mark(); }
    function pause() { playing = false; mark(); }
    function step(then) {
      if (at >= moves.length) { playing = false; mark(); return; }
      var mv = moves[at];
      mark();
      cube.turn(mv, MS[store.speed], function () { at++; mark(); if (then) then(); });
    }
    function loop() { if (!playing) return; if (at >= moves.length) { playing = false; mark(); return; } step(function () { setTimeout(loop, 120); }); }
    function stepBack() {
      pause();
      if (!at) return;
      at--;
      var m = moves[at];
      cube.set(K.apply(start, moves.slice(0, at + 1)));
      cube.turn({ base: m.base, turns: 4 - m.turns }, MS[store.speed], function () { mark(); });
    }
    playBtn.addEventListener('click', function () {
      if (playing) { pause(); return; }
      if (at >= moves.length) { at = 0; cube.set(start); }
      playing = true; mark(); loop();
    });
    cube.set(start);
    mark();
    return { stop: function () { playing = false; cube.stop(); } };
  }

  /* ---------- le schermate ---------- */
  var SCREENS = {
    // la casa: scegli il cubo e il tuo metodo
    home: function () {
      title('The 151 Cube');
      cur = cubeById(store.cube);
      if (CUBES.length > 1) {
        var tabs = h('div', { class: 'tabs' });
        CUBES.forEach(function (cb) {
          tabs.appendChild(h('button', { class: 'btn' + (cb === cur ? ' on' : ''), 'data-cube': cb.id, text: cb.name, on: { click: function () {
            store.cube = cb.id; save(); go('home', null, true);
          } } }));
        });
        view.appendChild(tabs);
      }
      view.appendChild(h('h2', { class: 'pick', text: 'Choose your method' }));
      cur.methods.forEach(function (m) {
        var k = mastery(m.stages), b = best(times(m.id)), mine = store.mine[cur.id] === m.id;
        view.appendChild(h('button', { class: 'card method' + (mine ? ' mine' : ''), 'data-method': m.id, on: { click: function () {
          store.mine[cur.id] = m.id; save(); go('method', m.id);
        } } }, [
          h('span', { class: 'tag', text: mine ? 'Your method' : m.tag }),
          h('b', { text: m.name }),
          h('span', { class: 'dim', text: m.pitch }),
          pips('Speed', m.speed), pips('Easy to learn', m.ease),
          meter(k),
          h('span', { class: 'dim', text: k.done + ' of ' + k.all + ' move lists learned · ' + rank(m) + (b ? ' · best ' + clock(b) : '') })
        ]));
      });
      view.appendChild(h('button', { class: 'card', on: { click: function () { go('compare', cur.id); } } }, [
        h('b', { text: 'Which method is fastest?' }), h('span', { class: 'dim', text: 'Side by side, in plain words.' })
      ]));
      view.appendChild(h('p', { class: 'dim', text: cur.help }));
    },

    // un metodo: il suo percorso a tappe, la risoluzione cronometrata, l'allenamento sui casi
    method: function (id) {
      var f = methodById(id), m = f.m;
      cur = f.cube;
      title(m.name);
      view.appendChild(h('div', { class: 'hero' }, [h('span', { class: 'tag', text: rank(m) }), h('p', { text: m.pitch })]));
      view.appendChild(h('div', { class: 'row' }, [
        h('button', { class: 'btn main', text: '⏱ Timed solve', on: { click: function () { go('solve', id); } } }),
        h('button', { class: 'btn', text: 'Train the cases', on: { click: function () { go('practice', id); } } })
      ]));
      var rec = h('div', {});
      view.appendChild(rec);
      records(rec, id);
      view.appendChild(h('h2', { text: 'The path' }));
      m.stages.forEach(function (st, i) {
        var k = mastery([st]);
        view.appendChild(h('button', { class: 'card stagecard', on: { click: function () { go('stage', [id, i]); } } }, [
          h('em', { text: String(i + 1) }),
          h('b', { text: st.name }),
          h('span', { class: 'dim', text: k.all ? k.all + (k.all === 1 ? ' move list · ' : ' move lists · ') + k.done + ' learned' : 'In plain words, no move lists.' }),
          k.all ? meter(k) : null
        ]));
      });
    },

    // una tappa: le parole e le sue liste di mosse
    stage: function (arg) {
      var f = methodById(arg[0]), st = f.m.stages[arg[1]], K;
      cur = f.cube; K = model();
      title((arg[1] + 1) + ' · ' + st.name);
      if (st.words) view.appendChild(h('div', { class: 'note', text: fill(st.words) }));
      (st.lists || []).forEach(function (l) {
        var set = setById(l.set), cases = listCases(l), titles = set.titles || {}, last = null, grid = null;
        // una lista scelta dentro un set (where) sta sotto il titolo della tappa: il nome del set non serve
        if (l.title || !l.where) view.appendChild(h('h2', { text: l.title || set.name }));
        // un set grande si legge a gruppi (le forme dell'OLL, i tipi di coppia…)
        var grouped = !l.where && cases.some(function (c) { return c.group !== cases[0].group; });
        cases.forEach(function (c) {
          if (!grid || (grouped && c.group !== last)) {
            last = c.group;
            if (grouped) view.appendChild(h('h3', { text: titles[c.group] || c.group }));
            grid = h('div', { class: 'grid' });
            view.appendChild(grid);
          }
          grid.appendChild(h('button', { class: 'tile', on: { click: function () { go('case', c.id); } } }, [
            h('span', { class: 'dot' + (learned(c.id) ? ' on' : '') }),
            figure(K.setupState(c.alg), set, c),
            h('div', { class: 'nm', text: caseName(c) }),
            h('div', { class: 'alg', text: c.alg })
          ]));
        });
        // il nome del sito, non l'indirizzo intero (lungo, a capo): gli indirizzi restano in cases.js
        view.appendChild(h('p', { class: 'dim', text: 'Source: ' + set.source.replace(/: https?:.*$/, '')
          .replace(/https?:\/\/(?:www\.)?([^/\s]+)\S*/g, '$1').replace(/\(([^)]*)$/, '($1)') }));
      });
    },

    // una risoluzione intera col cronometro
    solve: function (id) {
      var f = methodById(id), K;
      cur = f.cube; K = model();
      title(f.m.name + ' · timed solve');
      var scr = K.scramble(cur.scramble), state = K.apply(K.solved(), scr);
      view.appendChild(h('div', { class: 'note' }, [h('b', { text: 'Scramble it: ' }), 'from solved, ' + holdLine().toLowerCase(), h('div', { class: 'scramble', text: scr })]));
      var stage = h('div', { class: 'stage small' });
      view.appendChild(stage);
      var cube = new window.Cube3D(stage, colors, K);
      cube.set(state);
      view.appendChild(h('p', { class: 'dim center', text: 'Your cube should now look like this. Drag to turn it.' }));
      var sw = stopwatch(true, done);
      view.appendChild(sw.el);
      var out = h('div', {});
      view.appendChild(out);
      out.appendChild(h('p', { class: 'dim center', text: 'Tap to start, solve it, tap anywhere to stop.' }));
      records(out, id);
      cleanup = function () { sw.kill(); cube.stop(); };
      function again() { go('solve', id, true); }
      function done(t) {
        sw.el.disabled = true;
        var before = best(times(id)), list = store.solves[id] || (store.solves[id] = []);
        list.push([t, Math.floor(Date.now() / 1000)]);
        if (list.length > KEEP) list.splice(0, list.length - KEEP);
        save();
        out.innerHTML = '';
        if (!before || t < before) out.appendChild(h('div', { class: 'newbest', text: before ? 'New best!' : 'First time on the board!' }));
        out.appendChild(h('div', { class: 'row' }, [
          h('button', { class: 'btn', text: 'Delete this time', on: { click: function () { list.pop(); save(); again(); } } }),
          h('button', { class: 'btn main', text: 'Next scramble', on: { click: again } })
        ]));
        records(out, id);
      }
    },

    case: function (id) {
      var found = caseById(id), c = found.c, set = found.set;
      cur = CUBES.filter(function (cb) { return cb.size === set.size; })[0];
      title(caseName(c));
      var start = model().setupState(c.alg);
      view.appendChild(pictures(start, set, c));
      var p = player(view, start, c.alg, c.mask || set.mask);
      cleanup = p.stop;
      if (c.note) view.appendChild(h('div', { class: 'note', text: c.note }));
      if (c.alt && c.alt.length) view.appendChild(h('p', { class: 'dim', text: 'Also works: ' + c.alt.join('  ·  ') }));
      var s = stat(c.id);
      var lbl = learned(c.id) ? 'Learned ✓ (tap to unmark)' : 'Mark as learned';
      var b = h('button', { class: 'btn' + (learned(c.id) ? ' on' : ''), text: lbl, on: { click: function () {
        if (learned(c.id)) s.streak = 0; else s.streak = Math.max(LEARNED, s.streak);
        save(); go('case', id, true);
      } } });
      view.appendChild(h('div', { class: 'row' }, [b]));
    },

    // l'allenamento: un caso a caso del metodo (pesato sugli errori), da mettere sul cubo vero
    practice: function (id) {
      var f = methodById(id), m = f.m, K;
      cur = f.cube; K = model();
      title('Train · ' + m.name);
      // le tappe con liste di mosse: si sceglie quali allenare (tutte, la prima volta)
      var withLists = m.stages.map(function (st, i) { return i; }).filter(function (i) { return casesOf([m.stages[i]]).length; });
      var on = (store.train[id] || withLists).filter(function (i) { return withLists.indexOf(i) >= 0; });
      if (!on.length) on = withLists;
      if (withLists.length > 1) {
        var pick = h('div', { class: 'row tight' });
        withLists.forEach(function (i) {
          pick.appendChild(h('button', { class: 'btn' + (on.indexOf(i) >= 0 ? ' on' : ''), text: (i + 1) + ' · ' + m.stages[i].name, on: { click: function () {
            var k = on.indexOf(i);
            if (k >= 0 && on.length > 1) on.splice(k, 1); else if (k < 0) on.push(i);
            store.train[id] = on; save(); go('practice', id, true);
          } } }));
        });
        view.appendChild(pick);
      }
      var pool = casesOf(on.map(function (i) { return m.stages[i]; }));
      var box = h('div', {});
      view.appendChild(box);
      var last = null;
      next();

      function choose() {
        var tot = 0;
        var w = pool.map(function (x) {
          var s = store.stats[x.c.id];
          var v = x.c.id === last && pool.length > 1 ? 0 : !s || !s.seen ? 3 : 4 / (1 + s.streak);
          tot += v; return v;
        });
        var r = Math.random() * tot;
        for (var i = 0; i < pool.length; i++) { r -= w[i]; if (r <= 0) return pool[i]; }
        return pool[pool.length - 1];
      }

      function next() {
        if (cleanup) { cleanup(); cleanup = null; }
        box.innerHTML = '';
        var x = choose(), c = x.c;
        last = c.id;
        var pre = Math.floor(Math.random() * 4);
        var setup = K.simplify(c.setup + ' ' + uk(pre));
        var state = K.apply(K.solved(), setup);
        var sol = K.solveWith(state, c.alg);
        box.appendChild(pictures(state, x.set, c));
        box.appendChild(h('div', { class: 'note' }, [h('b', { text: 'Set it up: ' }), 'from solved, ' + holdLine().toLowerCase(), h('div', { class: 'scramble', text: setup })]));
        var time = 0;
        var sw = stopwatch(false, function (t) { time = t; }), timer = sw.el;
        box.appendChild(timer);
        box.appendChild(h('p', { class: 'dim', text: 'Tap to start, solve it on your cube, tap to stop.' }));
        var reveal = h('div', {});
        box.appendChild(h('div', { class: 'row' }, [h('button', { class: 'btn main', text: 'Show the answer', on: { click: show } })]));
        box.appendChild(reveal);
        cleanup = sw.kill;

        function show() {
          sw.stop();
          reveal.innerHTML = '';
          reveal.appendChild(h('h2', { text: caseName(c) }));
          var p = player(reveal, state, sol, c.mask || x.set.mask);
          var prev = cleanup;
          cleanup = function () { prev(); p.stop(); };
          reveal.appendChild(h('div', { class: 'row' }, [
            h('button', { class: 'btn bad', text: 'Didn\'t know', on: { click: function () { grade(false); } } }),
            h('button', { class: 'btn good', text: 'Knew it', on: { click: function () { grade(true); } } })
          ]));
          reveal.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
        function grade(ok) {
          var s = stat(c.id);
          s.seen++;
          if (ok) { s.knew++; s.streak++; if (time && (!s.best || time < s.best)) s.best = time; } else s.streak = 0;
          save();
          if (ok && s.streak === LEARNED) toast(fill(c.name) + ' learned ✓');
          next();
          window.scrollTo(0, 0);
        }
      }
    },

    compare: function (cid) {
      cur = cubeById(cid);
      var ms = cur.methods;
      title('Which is fastest?');
      var col = function (label, f) { return [label].concat(ms.map(f)); };
      var rows = [
        col('', function (m) { return m.name; }),
        col('First step', function (m) { return m.stages[0].name.toLowerCase(); }),
        col('Then', function (m) { return m.looks; }),
        col('Move lists', function (m) { return String(mastery(m.stages).all); }),
        col('Moves per solve', function (m) { return m.moves; }),
        col('Good for', function (m) { return m.good; })
      ];
      var t = h('table', { class: 'cmp' });
      rows.forEach(function (r, i) { t.appendChild(h('tr', {}, r.map(function (x) { return h(i ? 'td' : 'th', { text: x }); }))); });
      view.appendChild(t);
      view.appendChild(h('div', { class: 'note', text: cur.plan }));
      view.appendChild(h('p', { class: 'dim', text: cur.numbers }));
    },

    // sel = il colore che si sta cambiando (il suo posto), se ce n'è uno aperto
    settings: function (sel) {
      title('Settings');
      var again = function () { go('settings', sel, true); };
      // un quadretto di colore: il fondo è il colore della serie
      function swatch(f, on, label, tap) {
        var b = h('button', { class: 'sw' + (on ? ' on' : ''), 'aria-label': label, on: { click: tap } });
        b.style.background = store.colors[f].hex;
        return b;
      }
      // i sei colori, gli stessi per tutti i cubi: toccandone uno si cambiano il suo colore e il suo nome
      view.appendChild(h('h2', { text: 'Cube colours' }));
      var six = h('div', { class: 'swatches six' });
      D.SLOTS.forEach(function (f) {
        six.appendChild(swatch(f, sel === f, 'colour ' + store.colors[f].name, function () { go('settings', sel === f ? null : f, true); }));
      });
      view.appendChild(six);
      if (sel) {
        var c = store.colors[sel];
        view.appendChild(h('div', { class: 'edit' }, [
          h('input', { type: 'color', value: c.hex, 'aria-label': 'Colour', on: { change: function (e) {
            if (/^#[0-9a-f]{6}$/i.test(e.target.value)) { c.hex = e.target.value.toLowerCase(); save(); }
            again();
          } } }),
          // vuoto = torna il nome con cui nasce
          h('input', { type: 'text', value: c.name, maxlength: NAME_MAX, 'aria-label': 'Name', autocapitalize: 'off', autocomplete: 'off', spellcheck: 'false', on: { change: function (e) {
            // vuoto: torna il nome classico, se il colore è ancora quello classico; un colore cambiato tiene il nome che aveva
            c.name = e.target.value.trim().slice(0, NAME_MAX) || (c.hex.toLowerCase() === D.classic()[sel].hex.toLowerCase() ? D.classic()[sel].name : c.name);
            save(); again();
          } } })
        ]));
      }
      view.appendChild(h('p', { class: 'dim', text: sel ? 'Its colour, and the name used in the instructions.' : 'The same six on every cube. Tap one to change its colour or its name.' }));
      view.appendChild(h('div', { class: 'row' }, [h('button', { class: 'btn', text: 'Back to the classic colours', on: { click: function () {
        store.colors = D.classic(); save(); again();
      } } })]));
      CUBES.forEach(function (cb) {
        cur = cb;
        var l = look(cb);
        view.appendChild(h('h2', { text: 'My ' + cb.name + ': first face (goes at the bottom)' }));
        var sw = h('div', { class: 'swatches row' });
        D.SLOTS.forEach(function (f) {
          sw.appendChild(swatch(f, l.bottom === f, cb.name + ' ' + store.colors[f].name, function () { l.bottom = f; save(); again(); }));
        });
        view.appendChild(sw);
        view.appendChild(h('p', { class: 'dim', text: 'Now: ' + colorName('D') + ' at the bottom, ' + colorName('U') + ' on top.' }));
      });
      view.appendChild(h('h2', { text: 'Cube speed' }));
      var sp = h('div', { class: 'row' });
      ['slow', 'normal', 'fast'].forEach(function (s) {
        sp.appendChild(h('button', { class: 'btn' + (store.speed === s ? ' on' : ''), text: s, on: { click: function () { store.speed = s; save(); again(); } } }));
      });
      view.appendChild(sp);
      view.appendChild(h('h2', { text: 'Progress' }));
      // due tocchi per cancellare: il primo arma il bottone
      function wipe(label, sure, doIt, said) {
        var armed = false;
        var b = h('button', { class: 'btn', text: label, on: { click: function () {
          if (!armed) { armed = true; b.textContent = sure; b.className = 'btn bad'; return; }
          doIt(); save(); toast(said); again();
        } } });
        view.appendChild(h('div', { class: 'row' }, [b]));
      }
      wipe('Start over (forget what I learned)', 'Tap again to forget everything', function () { store.stats = {}; }, 'Progress cleared.');
      wipe('Delete my solve times', 'Tap again to delete every time', function () { store.solves = {}; }, 'Times deleted.');
    }
  };

  go('home');
})();
