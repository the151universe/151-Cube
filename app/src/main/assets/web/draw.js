/* The 151 Cube — i colori del cubo e le figure piatte dei casi (SVG).
 * Lo stato parla per lettere (U, D, F…: la faccia di casa di ogni adesivo); qui diventano i colori standard del cubo. */
(function (root) {
  'use strict';
  var C = root.Cube;
  // il cubo risolto nell'orientamento standard (schema occidentale): bianco sopra, verde davanti, rosso a destra
  var BASE = { U: 'white', D: 'yellow', F: 'green', R: 'red', B: 'blue', L: 'orange' };
  var NAMES = { white: 'white', yellow: 'yellow', green: 'green', blue: 'blue', red: 'red', orange: 'orange' };
  function css(v) { return getComputedStyle(document.documentElement).getPropertyValue('--' + v).trim(); }

  // lettera -> nome del colore, con la prima faccia (sotto) scelta nelle impostazioni
  function scheme(bottom) {
    for (var i = 0; i < C.ROTATIONS.length; i++) {
      var r = C.ROTATIONS[i], s = r ? C.apply(C.solved(), r) : C.solved(), m = {};
      C.FACE_NAMES.forEach(function (f) { m[f] = BASE[C.faceColors(s, f)[0]]; });
      if (m.D === bottom) return m;
    }
    return BASE;
  }

  var SVGNS = 'http://www.w3.org/2000/svg';
  function el(tag, attrs) {
    var e = document.createElementNS(SVGNS, tag);
    Object.keys(attrs).forEach(function (k) { e.setAttribute(k, attrs[k]); });
    return e;
  }

  /* Uno strato visto da sopra: la faccia 2x2 in mezzo e i bordi dei lati intorno (dietro in alto, davanti in basso).
   * layer 'U' = lo strato di sopra; 'D' = quello di sotto visto attraverso il cubo.
   * mode 'oll' = solo il colore di sopra acceso, il resto grigio. */
  function layer(state, colors, which, mode) {
    var y = which === 'U' ? 1 : -1, faceN = [0, y, 0];
    var svg = el('svg', { viewBox: '0 0 120 120', role: 'img' });
    var hi = colors[which === 'U' ? 'U' : 'D'];
    function fill(letter) {
      var name = colors[letter];
      if (mode === 'oll') return name === hi ? css('c-' + name) : css('grey');
      return css('c-' + name);
    }
    function rect(x, yy, w, h, letter) {
      svg.appendChild(el('rect', { x: x, y: yy, width: w, height: h, rx: 4, fill: fill(letter), stroke: css('bg'), 'stroke-width': 2 }));
    }
    [-1, 1].forEach(function (x) { [-1, 1].forEach(function (z) {
      var c = C.color(state, [x, y, z], faceN);
      rect(x < 0 ? 20 : 60, z < 0 ? 20 : 60, 40, 40, c);
      // i bordi: dietro (z -1) sopra, davanti sotto, sinistra, destra
      if (z < 0) rect(x < 0 ? 22 : 62, 4, 36, 14, C.color(state, [x, y, z], [0, 0, -1]));
      if (z > 0) rect(x < 0 ? 22 : 62, 102, 36, 14, C.color(state, [x, y, z], [0, 0, 1]));
      if (x < 0) rect(4, z < 0 ? 22 : 62, 14, 36, C.color(state, [x, y, z], [-1, 0, 0]));
      if (x > 0) rect(102, z < 0 ? 22 : 62, 14, 36, C.color(state, [x, y, z], [1, 0, 0]));
    }); });
    return svg;
  }

  root.Draw = { NAMES: NAMES, scheme: scheme, layer: layer, css: css };
})(this);
