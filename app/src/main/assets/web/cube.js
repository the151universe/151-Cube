/* The 151 Cube — il modello del cubo 2x2 (una sola fonte di verità per figure, animazione e prove).
 * Coordinate a destra mano: x = destra (R), y = su (U), z = davanti (F). Centri dei pezzi a ±1.
 * Un adesivo = posizione del pezzo + normale della faccia; lo stato = colore di ogni adesivo.
 * Funziona nel browser (window.Cube) e in node (require) per le prove. */
(function (root) {
  'use strict';
  var FACES = { U: [0, 1, 0], D: [0, -1, 0], R: [1, 0, 0], L: [-1, 0, 0], F: [0, 0, 1], B: [0, 0, -1] };
  var FACE_NAMES = ['U', 'D', 'R', 'L', 'F', 'B'];
  // giro orario di una faccia = -90° attorno alla sua normale esterna
  var MOVES = {
    R: { axis: 0, sign: 1, q: -1 }, L: { axis: 0, sign: -1, q: 1 },
    U: { axis: 1, sign: 1, q: -1 }, D: { axis: 1, sign: -1, q: 1 },
    F: { axis: 2, sign: 1, q: -1 }, B: { axis: 2, sign: -1, q: 1 },
    x: { axis: 0, sign: 0, q: -1 }, y: { axis: 1, sign: 0, q: -1 }, z: { axis: 2, sign: 0, q: -1 }
  };

  function key(p, n) { return p.join(',') + '|' + n.join(','); }

  // il pezzo in posizione p gira con la mossa mv? (rotazioni x y z: tutti)
  function inLayer(p, mv) { return mv.sign === 0 || p[mv.axis] * mv.sign > 0; }
  // una mossa scritta: 1 giro = R, 2 = R2, 3 = R'
  function fmt(mv) { return mv.base + (mv.turns === 1 ? '' : mv.turns === 2 ? '2' : "'"); }
  // i quattro giri dello strato di sopra (0 = nessuno)
  var AUF = ['', 'U', 'U2', "U'"];

  // rotazione di 90°·q attorno all'asse (regola della mano destra)
  function rot(v, axis, q) {
    var x = v[0], y = v[1], z = v[2], s = q > 0 ? 1 : -1;
    if (axis === 0) return [x, -s * z, s * y];
    if (axis === 1) return [s * z, y, -s * x];
    return [-s * y, s * x, z];
  }

  // gli adesivi, sempre nello stesso ordine
  var STICKERS = [];
  [-1, 1].forEach(function (x) { [-1, 1].forEach(function (y) { [-1, 1].forEach(function (z) {
    var p = [x, y, z];
    FACE_NAMES.forEach(function (f) {
      var n = FACES[f];
      if (n[0] * x + n[1] * y + n[2] * z > 0) STICKERS.push({ p: p, n: n, face: f });
    });
  }); }); });
  var INDEX = {};
  STICKERS.forEach(function (s, i) { INDEX[key(s.p, s.n)] = i; });

  // ogni mossa base = permutazione degli indici: nuovo[perm[i]] = vecchio[i]
  var PERM = {};
  Object.keys(MOVES).forEach(function (m) {
    var mv = MOVES[m], perm = [];
    STICKERS.forEach(function (s, i) {
      perm[i] = inLayer(s.p, mv) ? INDEX[key(rot(s.p, mv.axis, mv.q), rot(s.n, mv.axis, mv.q))] : i;
    });
    PERM[m] = perm;
  });

  function solved() { return STICKERS.map(function (s) { return s.face; }); }

  function parse(alg) {
    var out = [];
    String(alg).replace(/[()\[\]]/g, ' ').trim().split(/\s+/).forEach(function (t) {
      if (!t) return;
      var m = /^([RLUDFBxyz])(2|'|2'|’)?$/.exec(t);
      if (!m) throw new Error('mossa sconosciuta: ' + t);
      var suf = m[2] || '';
      out.push({ base: m[1], turns: suf === '' ? 1 : suf.charAt(0) === '2' ? 2 : 3 });
    });
    return out;
  }

  function apply1(state, base) {
    var p = PERM[base], next = new Array(state.length);
    for (var i = 0; i < state.length; i++) next[p[i]] = state[i];
    return next;
  }

  function apply(state, alg) {
    var moves = typeof alg === 'string' ? parse(alg) : alg;
    moves.forEach(function (mv) { for (var k = 0; k < mv.turns; k++) state = apply1(state, mv.base); });
    return state;
  }

  function invert(alg) {
    return parse(alg).reverse().map(function (mv) {
      return fmt({ base: mv.base, turns: 4 - mv.turns });
    }).join(' ');
  }

  // il caso sul cubo: da risolto, l'algoritmo al contrario
  function setupState(alg) { return apply(solved(), invert(alg)); }

  function color(state, p, n) { return state[INDEX[key(p, n)]]; }

  // una faccia (U, D…) letta come griglia 2x2 vista da fuori; per le prove e le figure
  function faceColors(state, f) {
    return STICKERS.map(function (s, i) { return s.face === f ? state[i] : null; }).filter(function (c) { return c !== null; });
  }
  function faceSolid(state, f) {
    var c = faceColors(state, f);
    return c.every(function (x) { return x === c[0]; });
  }
  function isSolved(state) { return FACE_NAMES.every(function (f) { return faceSolid(state, f); }); }

  var api;
  api = {
    FACE_NAMES: FACE_NAMES, MOVES: MOVES, STICKERS: STICKERS,
    solved: solved, parse: parse, apply: apply, invert: invert, color: color, setupState: setupState,
    fmt: fmt, AUF: AUF, inLayer: inLayer,
    faceColors: faceColors, faceSolid: faceSolid, isSolved: isSolved
  };
  // le 24 maniere di tenere il cubo in mano
  var ROTATIONS = (function () {
    var seen = {}, out = [];
    ['', 'x', 'x2', "x'", 'z', "z'"].forEach(function (a) {
      ['', 'y', 'y2', "y'"].forEach(function (b) {
        var r = (a + ' ' + b).trim(), k = apply(solved(), r || 'y y y y').join('');
        if (!seen[k]) { seen[k] = 1; out.push(r); }
      });
    });
    return out;
  })();

  // lo strato di sotto (quello in basso, così come si tiene il cubo) intatto: a meno di un giro di D e di un giro del cubo in mano
  function bottomIntact(t) {
    for (var k = 0; k < 4; k++) {
      var u = apply(t, k ? 'D '.repeat(k) : 'D D D D');
      for (var r = 0; r < 4; r++) {
        var v = apply(u, r ? 'y '.repeat(r) : 'y y y y');
        if (STICKERS.every(function (s, i) { return s.p[1] > 0 || v[i] === s.face; })) return true;
      }
    }
    return false;
  }

  // quante «barre» (coppie dello stesso colore su un lato) ha uno strato: 4 = a posto, 1 = due vicini scambiati, 0 = in diagonale
  function bars(state, layer) {
    var y = layer === 'U' ? 1 : -1, n = 0;
    ['F', 'R', 'B', 'L'].forEach(function (f) {
      var c = [];
      STICKERS.forEach(function (s, i) { if (s.face === f && s.p[1] === y) c.push(state[i]); });
      if (c[0] === c[1]) n++;
    });
    return n;
  }
  function layerKind(state, layer) { var b = bars(state, layer); return b === 4 ? 'solved' : b === 1 ? 'adj' : b === 0 ? 'diag' : '?'; }

  // l'orientamento dello strato di sopra: per ogni angolo, dove guarda il colore che va sopra (0 = su)
  function topTwists(state, upColor) {
    return [[-1, 1, -1], [1, 1, -1], [1, 1, 1], [-1, 1, 1]].map(function (p) {
      if (state[INDEX[key(p, [0, 1, 0])]] === upColor) return 0;
      var side = [[p[0], 0, 0], [0, 0, p[2]]];
      // giro orario visto da sopra: dal lato x al lato z o viceversa
      var first = (p[0] * p[2] > 0) ? side[0] : side[1];
      return state[INDEX[key(p, first)]] === upColor ? 1 : 2;
    });
  }

  // mosse vicine sulla stessa faccia si sommano (U U' sparisce, U U diventa U2): per scrivere la preparazione pulita
  function simplify(alg) {
    var out = [];
    parse(alg).forEach(function (mv) {
      var last = out[out.length - 1];
      if (last && last.base === mv.base) {
        last.turns = (last.turns + mv.turns) % 4;
        if (!last.turns) out.pop();
      } else out.push({ base: mv.base, turns: mv.turns });
    });
    return out.map(fmt).join(' ');
  }

  // da uno stato, la soluzione con quell'algoritmo: un giro di sopra prima (se serve), l'algoritmo, un giro dopo (se serve)
  function solveWith(state, alg) {
    for (var j = 0; j < 4; j++) for (var m = 0; m < 4; m++) {
      var a = simplify(AUF[j] + ' ' + alg + ' ' + AUF[m]);
      if (isSolved(apply(state, a))) return a;
    }
    return null;
  }

  api.solveWith = solveWith; api.simplify = simplify; api.ROTATIONS = ROTATIONS; api.bottomIntact = bottomIntact; api.layerKind = layerKind;
  api.topTwists = topTwists;
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.Cube = api;
})(this);
