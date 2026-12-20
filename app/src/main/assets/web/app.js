/* The 151 Cube — le schermate. Tutto sul telefono (localStorage), niente rete. */
(function () {
  'use strict';
  var C = window.Cube, D = window.Draw, SETS = window.CASES;
  var view = document.getElementById('view');
  var KEY = 'cube151';

  /* ---------- memoria ---------- */
  var store = load();
  function load() {
    var s = null;
    try { s = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { s = null; }
    s = s || {};
    s.bottom = s.bottom || 'yellow';
    s.speed = s.speed || 'normal';
    s.stats = s.stats || {};
    s.practice = s.practice || ['oll', 'pbl'];
    return s;
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(store)); } catch (e) { toast('Could not save on this phone.'); } }
  function stat(id) { return store.stats[id] || (store.stats[id] = { seen: 0, knew: 0, streak: 0, best: 0 }); }
  var LEARNED = 3; // di fila giusti = imparato
  function learned(id) { var s = store.stats[id]; return !!s && s.streak >= LEARNED; }

  var colors = function () { return D.scheme(store.bottom); };
  var MS = { slow: 650, normal: 380, fast: 200 };

  /* ---------- piccoli attrezzi ---------- */
  function h(tag, attrs, kids) {
    var e = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) {
      if (k === 'on') Object.keys(attrs.on).forEach(function (ev) { e.addEventListener(ev, attrs.on[ev]); });
      else if (k === 'text') e.textContent = attrs[k];
      else if (k === 'html') e.innerHTML = attrs[k];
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
  function colorName(letter) { return D.NAMES[colors()[letter]]; }
  function holdLine() { return 'Hold it with ' + colorName('D') + ' at the bottom and ' + colorName('F') + ' facing you.'; }
  function uk(k) { return C.AUF[((k % 4) + 4) % 4]; }
  // la figura dell'OLL: solo il colore di sopra acceso
  function picMode(setId) { return setId === 'oll' ? 'oll' : 'full'; }
  // quanti casi in un livello (dai casi veri, mai scritto a mano)
  function levelCount(lv) { return lv.sets.reduce(function (n, sid) { return n + setById(sid).cases.length; }, 0); }

  // le figure del caso: lo strato di sopra, e quello di sotto quando conta
  function pictures(state, setId) {
    var mode = picMode(setId);
    var wrap = h('div', { class: 'pics' });
    wrap.appendChild(h('figure', {}, [D.layer(state, colors(), 'U', mode), h('figcaption', { text: 'top, seen from above' })]));
    if (setById(setId).showBottom) {
      wrap.appendChild(h('figure', {}, [D.layer(state, colors(), 'D', 'full'), h('figcaption', { text: 'bottom, seen through the cube' })]));
    }
    return wrap;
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
  function player(parent, start, alg) {
    var stage = h('div', { class: 'stage' });
    parent.appendChild(stage);
    var cube = new window.Cube3D(stage, colors);
    var moves = alg ? C.parse(alg) : [];
    var at = 0, playing = false;
    var chips = h('div', { class: 'moves' });
    moves.forEach(function (mv, i) {
      chips.appendChild(h('span', { class: 'mv', 'data-i': i, text: C.fmt(mv) }));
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
      cube.set(C.apply(start, moves.slice(0, at)));
      cube.state = C.apply(cube.state, [m]);
      cube.paint();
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
  var LEVELS = [
    { id: 'ortega', name: 'Ortega', sets: ['oll', 'pbl'], line: 'The beginner way. One face, then 2 looks: ' },
    { id: 'cll', name: 'CLL', sets: ['cll'], line: 'Next level. Build a full layer, then finish in ONE look: ' },
    { id: 'eg', name: 'EG', sets: ['cll', 'eg1', 'eg2'], line: 'The world-class way. Any first face, finish in ONE look: ' }
  ];

  var SCREENS = {
    home: function () {
      title('The 151 Cube');
      view.appendChild(h('button', { class: 'card big', on: { click: function () { go('practice'); } } }, [
        h('b', { text: '▶ Practice' }), h('span', { class: 'dim', text: 'A random case, your cube, the timer.' })
      ]));
      LEVELS.forEach(function (lv, n) {
        var all = [], done = 0;
        lv.sets.forEach(function (sid) { setById(sid).cases.forEach(function (c) { all.push(c.id); if (learned(c.id)) done++; }); });
        view.appendChild(h('button', { class: 'card', on: { click: function () { go('level', lv.id); } } }, [
          h('b', { text: (n + 1) + ' · ' + lv.name }),
          h('span', { class: 'dim', text: lv.line + levelCount(lv) + ' cases.' }),
          h('div', { class: 'meter' }, [h('i', { style: 'width:' + Math.round(100 * done / all.length) + '%' })]),
          h('span', { class: 'dim', text: done + ' of ' + all.length + ' learned' })
        ]));
      });
      view.appendChild(h('button', { class: 'card', on: { click: function () { go('compare'); } } }, [
        h('b', { text: 'Which method is fastest?' }), h('span', { class: 'dim', text: 'The three levels in plain words.' })
      ]));
      view.appendChild(h('p', { class: 'dim', text: 'Moves: U = top, D bottom, R right, L left, F front, B back. Alone = clockwise, \' = the other way, 2 = twice.' }));
    },

    level: function (id) {
      var lv = LEVELS.filter(function (l) { return l.id === id; })[0];
      title(lv.name);
      if (id === 'ortega') {
        view.appendChild(h('h2', { text: 'Step 1 · One face' }));
        view.appendChild(h('div', { class: 'note', html: 'Make the ' + colorName('D') + ' face, no move lists needed. ' +
          'Find two ' + colorName('D') + ' corners and put them side by side, then bring in the other two one by one. ' +
          'Only the face counts here, the sides can be mixed. Then turn it to the bottom.' }));
      }
      if (id === 'cll') {
        view.appendChild(h('div', { class: 'note', text: 'Step 1 here is a full first layer: the ' + colorName('D') + ' face AND its sides matching. Then one of these finishes the cube.' }));
      }
      if (id === 'eg') {
        view.appendChild(h('div', { class: 'note', text: 'Just the face, like Ortega. Look at the bottom: sides matching = CLL; one matching side (keep it at the back) = EG-1; none = EG-2.' }));
      }
      lv.sets.forEach(function (sid) {
        var set = setById(sid);
        view.appendChild(h('h2', { text: id === 'eg' && sid === 'cll' ? 'CLL (bottom layer done)' : set.name }));
        var grid = h('div', { class: 'grid' });
        set.cases.forEach(function (c) {
          var st = C.setupState(c.alg);
          var tile = h('button', { class: 'tile', on: { click: function () { go('case', c.id); } } }, [
            h('span', { class: 'dot' + (learned(c.id) ? ' on' : '') }),
            D.layer(st, colors(), 'U', picMode(sid)),
            h('div', { class: 'nm', text: (c.n ? c.n + ' · ' : '') + c.name }),
            h('div', { class: 'alg', text: c.alg })
          ]);
          grid.appendChild(tile);
        });
        view.appendChild(grid);
        view.appendChild(h('p', { class: 'dim', text: 'Source: ' + set.source }));
      });
    },

    case: function (id) {
      var found = caseById(id), c = found.c, set = found.set;
      title((c.n ? c.n + ' · ' : '') + c.name);
      var start = C.setupState(c.alg);
      view.appendChild(pictures(start, set.id));
      var p = player(view, start, c.alg);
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

    practice: function () {
      title('Practice');
      var pick = h('div', { class: 'row tight' });
      SETS.map(function (st) { return [st.id, st.short]; }).forEach(function (o) {
        pick.appendChild(h('button', { class: 'btn' + (store.practice.indexOf(o[0]) >= 0 ? ' on' : ''), text: o[1], on: { click: function () {
          var i = store.practice.indexOf(o[0]);
          if (i >= 0 && store.practice.length > 1) store.practice.splice(i, 1); else if (i < 0) store.practice.push(o[0]);
          save(); go('practice', null, true);
        } } }));
      });
      view.appendChild(pick);
      var box = h('div', {});
      view.appendChild(box);
      var last = null;
      next();

      function choose() {
        var pool = [];
        store.practice.forEach(function (sid) { setById(sid).cases.forEach(function (c) { pool.push({ set: sid, c: c }); }); });
        var tot = 0;
        var w = pool.map(function (x) {
          var s = store.stats[x.c.id];
          var v = x.c.id === last ? 0 : !s || !s.seen ? 3 : 4 / (1 + s.streak);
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
        var setup = C.simplify(c.setup + ' ' + uk(pre));
        var state = C.apply(C.solved(), setup);
        var sol = C.solveWith(state, c.alg);
        box.appendChild(pictures(state, x.set));
        box.appendChild(h('div', { class: 'note', html: '<b>Set it up:</b> from solved, ' + holdLine().toLowerCase() + '<br><span style="font-size:20px;font-weight:700">' + setup + '</span>' }));
        var t0 = 0, tick = null, time = 0;
        function stopTimer() {
          clearInterval(tick); tick = null; time = (Date.now() - t0) / 1000;
          timer.className = 'timer';
          timer.textContent = time.toFixed(2);
        }
        var timer = h('button', { class: 'timer', text: '0.00', on: { click: function () {
          if (!tick) {
            t0 = Date.now();
            timer.className = 'timer run';
            tick = setInterval(function () { timer.textContent = ((Date.now() - t0) / 1000).toFixed(2); }, 37);
          } else stopTimer();
        } } });
        box.appendChild(timer);
        box.appendChild(h('p', { class: 'dim', text: 'Tap to start, solve it on your cube, tap to stop.' }));
        var reveal = h('div', {});
        box.appendChild(h('div', { class: 'row' }, [h('button', { class: 'btn main', text: 'Show the answer', on: { click: show } })]));
        box.appendChild(reveal);
        cleanup = function () { if (tick) clearInterval(tick); };

        function show() {
          if (tick) stopTimer();
          reveal.innerHTML = '';
          reveal.appendChild(h('h2', { text: setById(x.set).name + ' · ' + (c.n ? c.n + ' · ' : '') + c.name }));
          var p = player(reveal, state, sol);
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
          if (ok) { s.knew++; s.streak++; if (time && (!s.best || time < s.best)) s.best = Math.round(time * 100) / 100; } else s.streak = 0;
          save();
          if (ok && s.streak === LEARNED) toast(c.name + ' learned ✓');
          next();
          window.scrollTo(0, 0);
        }
      }
    },

    compare: function () {
      title('Which is fastest?');
      view.appendChild(h('p', { text: 'All three start the same way: make one face. They differ in how much you finish in one go.' }));
      var rows = [
        ['', 'Ortega', 'CLL', 'EG'],
        ['First step', 'one face', 'one full layer', 'one face'],
        ['Then', '2 looks', '1 look', '1 look'],
        ['Move lists'].concat(LEVELS.map(function (lv) { return String(levelCount(lv)); })),
        ['Moves per solve', 'about 20', 'in between', 'about 12'],
        ['Good for', 'now: easy, already fast', 'the next step up', 'what the fastest people use']
      ];
      var t = h('table', { class: 'cmp' });
      rows.forEach(function (r, i) { t.appendChild(h('tr', {}, r.map(function (x) { return h(i ? 'td' : 'th', { text: x }); }))); });
      view.appendChild(t);
      view.appendChild(h('div', { class: 'note', text: 'The plan: learn Ortega by heart until each case comes without thinking. Then CLL. EG last: a third of it is CLL, so nothing is wasted.' }));
      view.appendChild(h('p', { class: 'dim', text: 'Numbers: speedsolving.com wiki (Ortega ~20 moves, 12 move lists; EG 128 lists, ~12.35 moves).' }));
    },

    settings: function () {
      title('Settings');
      view.appendChild(h('h2', { text: 'My first face (goes at the bottom)' }));
      var sw = h('div', { class: 'swatches' });
      Object.keys(D.NAMES).forEach(function (name) {
        sw.appendChild(h('button', { class: 'sw' + (store.bottom === name ? ' on' : ''), 'aria-label': D.NAMES[name], style: 'background:var(--c-' + name + ')', on: { click: function () {
          store.bottom = name; save(); go('settings', null, true);
        } } }));
      });
      view.appendChild(sw);
      view.appendChild(h('p', { class: 'dim', text: 'Now: ' + D.NAMES[store.bottom] + ' at the bottom, ' + colorName('U') + ' on top.' }));
      view.appendChild(h('h2', { text: 'Cube speed' }));
      var sp = h('div', { class: 'row' });
      ['slow', 'normal', 'fast'].forEach(function (s) {
        sp.appendChild(h('button', { class: 'btn' + (store.speed === s ? ' on' : ''), text: s, on: { click: function () { store.speed = s; save(); go('settings', null, true); } } }));
      });
      view.appendChild(sp);
      view.appendChild(h('h2', { text: 'Progress' }));
      var armed = false;
      var rb = h('button', { class: 'btn', text: 'Start over (forget what I learned)', on: { click: function () {
        if (!armed) { armed = true; rb.textContent = 'Tap again to forget everything'; rb.className = 'btn bad'; return; }
        store.stats = {}; save(); toast('Progress cleared.'); go('settings', null, true);
      } } });
      view.appendChild(h('div', { class: 'row' }, [rb]));
    }
  };

  go('home');
})();
