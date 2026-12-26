/* The 151 Cube — il modello del cubo (una sola fonte di verità per figure, animazione e prove), per il 2x2 e il 3x3.
 * Coordinate a destra mano: x = destra (R), y = su (U), z = davanti (F). Pezzi a -1/+1 (2x2) o -1/0/+1 (3x3):
 * gli angoli hanno le stesse coordinate nei due cubi. Un adesivo = posizione del pezzo + normale della faccia;
 * lo stato = colore di ogni adesivo. Cube = il 2x2; Cube.of(3) = il 3x3, con le stesse funzioni.
 * Funziona nel browser (window.Cube) e in node (require) per le prove. */
(function (root) {
  'use strict';
  var FACES = { U: [0, 1, 0], D: [0, -1, 0], R: [1, 0, 0], L: [-1, 0, 0], F: [0, 0, 1], B: [0, 0, -1] };
  var FACE_NAMES = ['U', 'D', 'R', 'L', 'F', 'B'];
  // giro orario di una faccia = -90° attorno alla sua normale esterna.
  // from: lo strato più basso che gira, visto dal lato della mossa (1 = solo la faccia, 0 = anche il mezzo);
  // mid = solo lo strato di mezzo (M gira come L, E come D, S come F); all = tutto il cubo.
  var MOVES = {
    R: { axis: 0, sign: 1, q: -1, from: 1 }, L: { axis: 0, sign: -1, q: 1, from: 1 },
    U: { axis: 1, sign: 1, q: -1, from: 1 }, D: { axis: 1, sign: -1, q: 1, from: 1 },
    F: { axis: 2, sign: 1, q: -1, from: 1 }, B: { axis: 2, sign: -1, q: 1, from: 1 },
    r: { axis: 0, sign: 1, q: -1, from: 0 }, l: { axis: 0, sign: -1, q: 1, from: 0 },
    u: { axis: 1, sign: 1, q: -1, from: 0 }, d: { axis: 1, sign: -1, q: 1, from: 0 },
    f: { axis: 2, sign: 1, q: -1, from: 0 }, b: { axis: 2, sign: -1, q: 1, from: 0 },
    M: { axis: 0, q: 1, mid: true }, E: { axis: 1, q: 1, mid: true }, S: { axis: 2, q: -1, mid: true },
    x: { axis: 0, q: -1, all: true }, y: { axis: 1, q: -1, all: true }, z: { axis: 2, q: -1, all: true }
  };
  // le mosse che non sono una faccia sola, scritte come «faccia/e + giro di tutto il cubo»: così si tolgono i giri (flat)
  var AS_FACES = { r: ['L', 'x'], l: ['R', "x'"], u: ['D', 'y'], d: ['U', "y'"], f: ['B', 'z'], b: ['F', "z'"],
    M: ["R L'", "x'"], E: ["U D'", "y'"], S: ["F' B", 'z'] };

  function key(p, n) { return p.join(',') + '|' + n.join(','); }

  // il pezzo in posizione p gira con la mossa mv?
  function inLayer(p, mv) { return mv.all || (mv.mid ? p[mv.axis] === 0 : p[mv.axis] * mv.sign >= mv.from); }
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

  // R, R2, R', anche come le scrivono le fonti: Rw = r, R2' = R2, R3 = R'
  function parse(alg) {
    var out = [];
    String(alg).replace(/[()[\]]/g, ' ').trim().split(/\s+/).forEach(function (t) {
      if (!t) return;
      var m = /^([RLUDFBrludfbMESxyz])(w?)(2'|2’|2|3|'|’)?$/.exec(t);
      if (!m || (m[2] && !/[RLUDFB]/.test(m[1]))) throw new Error('mossa sconosciuta: ' + t);
      var suf = m[3] || '';
      out.push({ base: m[2] ? m[1].toLowerCase() : m[1], turns: suf === '' ? 1 : suf.charAt(0) === '2' ? 2 : 3 });
    });
    return out;
  }

  function invert(alg) {
    return parse(alg).reverse().map(function (mv) {
      return fmt({ base: mv.base, turns: 4 - mv.turns });
    }).join(' ');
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

  function build(n) {
    var COORDS = n === 2 ? [-1, 1] : [-1, 0, 1];
    // gli adesivi, sempre nello stesso ordine
    var STICKERS = [];
    COORDS.forEach(function (x) { COORDS.forEach(function (y) { COORDS.forEach(function (z) {
      var p = [x, y, z];
      FACE_NAMES.forEach(function (f) {
        var nn = FACES[f];
        if (nn[0] * x + nn[1] * y + nn[2] * z > 0) STICKERS.push({ p: p, n: nn, face: f });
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

    function color(state, p, nn) { return state[INDEX[key(p, nn)]]; }

    // una faccia (U, D…) letta come griglia vista da fuori; per le prove e le figure
    function faceColors(state, f) {
      return STICKERS.map(function (s, i) { return s.face === f ? state[i] : null; }).filter(function (c) { return c !== null; });
    }
    function faceSolid(state, f) {
      var c = faceColors(state, f);
      return c.every(function (x) { return x === c[0]; });
    }
    function isSolved(state) { return FACE_NAMES.every(function (f) { return faceSolid(state, f); }); }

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

    // la stessa lista di mosse senza giri del cubo, mosse doppie o di mezzo: solo facce, viste da come si teneva
    // il cubo all'inizio (moves), più il giro in cui il cubo resta in mano alla fine (rot).
    // at[f] = quale faccia dell'inizio sta adesso dove si dice f
    function flat(alg) {
      var at = {}, out = [];
      FACE_NAMES.forEach(function (f) { at[f] = f; });
      function turnCube(base) {
        // dopo il giro, nel posto f c'è ciò che prima stava dove il giro lo ha preso: lo dice il modello
        var s = apply(solved(), [{ base: base, turns: 1 }]), next = {};
        FACE_NAMES.forEach(function (f) { next[f] = at[faceColors(s, f)[0]]; });
        at = next;
      }
      function walk(moves) {
        moves.forEach(function (mv) {
          for (var k = 0; k < mv.turns; k++) {
            if (MOVES[mv.base].all) turnCube(mv.base);
            else if (AS_FACES[mv.base]) AS_FACES[mv.base].forEach(function (part) { walk(parse(part)); });
            else out.push(at[mv.base]);
          }
        });
      }
      walk(parse(alg));
      var rotation = '';
      for (var i = 0; i < ROTATIONS.length; i++) {
        var s = ROTATIONS[i] ? apply(solved(), ROTATIONS[i]) : solved();
        if (FACE_NAMES.every(function (f) { return faceColors(s, f)[0] === at[f]; })) rotation = ROTATIONS[i];
      }
      return { moves: simplify(out.join(' ')), rot: rotation };
    }

    // il caso sul cubo: da risolto, la lista al contrario. Sul 3x3 i centri dicono come si tiene il cubo: i giri del cubo
    // si tolgono, così il caso si vede coi colori di casa (la lista scritta, giri compresi, lo risolve lo stesso).
    // Il 2x2 non ha centri: la lista vale com'è scritta, e la prova chiede i colori di casa sopra e sotto.
    function setupState(alg) { return apply(solved(), invert(n === 2 ? alg : flat(alg).moves)); }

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

    // quante «barre» (gli angoli di un lato dello stesso colore) ha uno strato: 4 = a posto, 1 = due vicini scambiati, 0 = in diagonale
    function bars(state, layer) {
      var y = layer === 'U' ? 1 : -1, nb = 0;
      ['F', 'R', 'B', 'L'].forEach(function (f) {
        var c = [];
        STICKERS.forEach(function (s, i) { if (s.face === f && s.p[1] === y && s.p[0] * s.p[2] !== 0) c.push(state[i]); });
        if (c[0] === c[1]) nb++;
      });
      return nb;
    }
    function layerKind(state, layer) { var b = bars(state, layer); return b === 4 ? 'solved' : b === 1 ? 'adj' : b === 0 ? 'diag' : '?'; }

    // l'orientamento degli angoli di sopra: per ognuno, dove guarda il colore che va sopra (0 = su)
    function topTwists(state, upColor) {
      return [[-1, 1, -1], [1, 1, -1], [1, 1, 1], [-1, 1, 1]].map(function (p) {
        if (state[INDEX[key(p, [0, 1, 0])]] === upColor) return 0;
        var side = [[p[0], 0, 0], [0, 0, p[2]]];
        // giro orario visto da sopra: dal lato x al lato z o viceversa
        var first = (p[0] * p[2] > 0) ? side[0] : side[1];
        return state[INDEX[key(p, first)]] === upColor ? 1 : 2;
      });
    }

    // da uno stato, la soluzione con quell'algoritmo: un giro di sopra prima (se serve), l'algoritmo, un giro dopo (se serve)
    function solveWith(state, alg) {
      for (var j = 0; j < 4; j++) for (var m = 0; m < 4; m++) {
        var a = simplify(AUF[j] + ' ' + alg + ' ' + AUF[m]);
        if (isSolved(apply(state, a))) return a;
      }
      return null;
    }

    // una mescolata: len mosse a caso, mai due di fila sulla stessa faccia né tre sullo stesso asse
    // (sul 2x2 bastano R U F: il resto è lo stesso cubo girato)
    var SCRAMBLE_FACES = n === 2 ? ['R', 'U', 'F'] : FACE_NAMES;
    function scramble(len, rnd) {
      rnd = rnd || Math.random;
      var out;
      do {
        out = [];
        while (out.length < len) {
          var f = SCRAMBLE_FACES[Math.floor(rnd() * SCRAMBLE_FACES.length)];
          var a = out[out.length - 1], b = out[out.length - 2];
          if (a && a.base === f) continue;
          if (a && b && MOVES[a.base].axis === MOVES[f].axis && MOVES[b.base].axis === MOVES[f].axis) continue;
          out.push({ base: f, turns: 1 + Math.floor(rnd() * 3) });
        }
      } while (isSolved(apply(solved(), out)));
      return out.map(fmt).join(' ');
    }

    return {
      size: n, COORDS: COORDS, FACE_NAMES: FACE_NAMES, MOVES: MOVES, STICKERS: STICKERS, AUF: AUF, ROTATIONS: ROTATIONS,
      parse: parse, fmt: fmt, invert: invert, simplify: simplify, inLayer: inLayer,
      solved: solved, apply: apply, color: color, index: function (p, nn) { return INDEX[key(p, nn)]; }, flat: flat, setupState: setupState,
      faceColors: faceColors, faceSolid: faceSolid, isSolved: isSolved,
      bottomIntact: bottomIntact, layerKind: layerKind, topTwists: topTwists,
      solveWith: solveWith, scramble: scramble, of: of
    };
  }

  var built = {};
  function of(n) { return built[n] || (built[n] = build(n)); }

  var api = of(2);
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.Cube = api;
})(this);
