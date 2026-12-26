/* The 151 Cube — i colori con cui nasce il cubo e le figure piatte dei casi (SVG).
 * Lo stato parla per lettere (U, D, F…: la faccia di casa di ogni adesivo); qui diventano i colori del cubo vero. */
(function (root) {
  'use strict';
  var C = root.Cube;
  // i sei posti dei colori: le facce del cubo risolto di riferimento. La serie è una, per tutti i cubi, e sta nella
  // memoria (app.js): ogni posto ha un colore e un nome. Nasce classica: bianco opposto giallo, verde opposto blu,
  // rosso opposto arancio; i valori si leggono da style.css, la loro unica casa
  var SLOTS = ['U', 'D', 'F', 'B', 'R', 'L'];
  var CLASSIC = { U: 'yellow', D: 'white', F: 'green', B: 'blue', R: 'orange', L: 'red' };
  function css(v) { return getComputedStyle(document.body).getPropertyValue('--' + v).trim(); }
  function classic() {
    var o = {};
    SLOTS.forEach(function (f) { o[f] = { hex: css('c-' + CLASSIC[f]), name: CLASSIC[f] }; });
    return o;
  }

  // il cubo girato con la prima faccia scelta sotto: faccia (come lo si tiene) -> posto del colore che ci sta
  function turned(bottom) {
    var m = {};
    for (var i = 0; i < C.ROTATIONS.length; i++) {
      var r = C.ROTATIONS[i], s = r ? C.apply(C.solved(), r) : C.solved();
      m = {};
      for (var j = 0; j < C.FACE_NAMES.length; j++) m[C.FACE_NAMES[j]] = C.faceColors(s, C.FACE_NAMES[j])[0];
      if (m.D === bottom) return m;
    }
    SLOTS.forEach(function (f) { m[f] = f; });
    return m;
  }

  var SVGNS = 'http://www.w3.org/2000/svg';
  function el(tag, attrs) {
    var e = document.createElementNS(SVGNS, tag);
    Object.keys(attrs).forEach(function (k) { e.setAttribute(k, attrs[k]); });
    return e;
  }
  function zeros(p) { return (p[0] === 0) + (p[1] === 0) + (p[2] === 0); }

  /* Quali adesivi restano colorati in una figura (gli altri grigi): si decide per pezzo, dai suoi colori.
   * 'f2l' = i pezzi dei primi due strati (nessun colore di sopra); 'first' = solo il primo strato (col colore di sotto);
   * 'roux' = angoli e i due blocchi laterali (gli spigoli col colore di un lato e senza quello di sopra). I centri restano sempre. */
  function shown(K, state, mask) {
    if (!mask) return function () { return true; };
    var piece = {};
    K.STICKERS.forEach(function (s, i) { (piece[s.p.join()] = piece[s.p.join()] || []).push(state[i]); });
    return function (i) {
      var p = K.STICKERS[i].p, z = zeros(p), cols = piece[p.join()];
      if (z !== 1) return z === 2 || mask === 'roux' || (mask === 'first' ? cols.indexOf('D') >= 0 : cols.indexOf('U') < 0);
      if (mask === 'roux') return cols.indexOf('U') < 0 && (cols.indexOf('L') >= 0 || cols.indexOf('R') >= 0);
      return mask === 'first' ? cols.indexOf('D') >= 0 : cols.indexOf('U') < 0;
    };
  }
  // il colore di un adesivo in una figura (colors: faccia -> esadecimale). mode 'oll' = solo il colore di sopra acceso
  function painter(K, state, colors, mode, mask) {
    var show = shown(K, state, mask);
    return function (p, n) {
      var i = K.index(p, n);
      if (!show(i) || (mode === 'oll' && state[i] !== 'U')) return css('grey');
      return colors[state[i]];
    };
  }

  /* Uno strato visto da sopra: la faccia in mezzo e i bordi dei lati intorno (dietro in alto, davanti in basso).
   * which 'U' = lo strato di sopra; 'D' = quello di sotto visto attraverso il cubo. */
  function layer(K, state, colors, which, mode, mask) {
    var y = which === 'U' ? 1 : -1, cell = 80 / K.size, lo = K.COORDS[0], hi = K.COORDS[K.size - 1];
    var svg = el('svg', { viewBox: '0 0 120 120', role: 'img' });
    var paint = painter(K, state, colors, which === 'U' ? mode : 'full', mask);
    function rect(x, yy, w, h, fill) {
      svg.appendChild(el('rect', { x: x, y: yy, width: w, height: h, rx: 4, fill: fill, stroke: css('bg'), 'stroke-width': 2 }));
    }
    K.COORDS.forEach(function (x, i) { K.COORDS.forEach(function (z, j) {
      var p = [x, y, z], a = 20 + i * cell, b = 20 + j * cell;
      rect(a, b, cell, cell, paint(p, [0, y, 0]));
      if (z === lo) rect(a + 2, 4, cell - 4, 14, paint(p, [0, 0, -1]));
      if (z === hi) rect(a + 2, 102, cell - 4, 14, paint(p, [0, 0, 1]));
      if (x === lo) rect(4, b + 2, 14, cell - 4, paint(p, [-1, 0, 0]));
      if (x === hi) rect(102, b + 2, 14, cell - 4, paint(p, [1, 0, 0]));
    }); });
    return svg;
  }

  /* Il cubo di tre quarti: sopra, davanti (a sinistra) e destra, per i casi dove conta dove sta un pezzo. */
  function iso(K, state, colors, mask) {
    var svg = el('svg', { viewBox: '0 0 120 120', role: 'img' });
    var paint = painter(K, state, colors, 'full', mask);
    var k = K.size === 2 ? 0.5 : 2 / 3, half = 0.92 / K.size;
    function pt(v) { return (60 + 27 * (v[0] - v[2]) * 0.866).toFixed(1) + ',' + (62 + 27 * ((v[0] + v[2]) * 0.5 - v[1])).toFixed(1); }
    K.STICKERS.forEach(function (s) {
      var axis = s.n[0] ? 0 : s.n[1] ? 1 : 2;
      if (s.n[axis] < 0) return; // si vedono solo sopra, davanti, destra
      var a = (axis + 1) % 3, b = (axis + 2) % 3, pts = [];
      [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(function (d) {
        var v = [0, 0, 0];
        v[axis] = 1; v[a] = s.p[a] * k + d[0] * half; v[b] = s.p[b] * k + d[1] * half;
        pts.push(pt(v));
      });
      svg.appendChild(el('polygon', { points: pts.join(' '), fill: paint(s.p, s.n), stroke: css('bg'), 'stroke-width': 2, 'stroke-linejoin': 'round' }));
    });
    return svg;
  }

  root.Draw = { SLOTS: SLOTS, classic: classic, turned: turned, shown: shown, layer: layer, iso: iso, css: css };
})(this);
