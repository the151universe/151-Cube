/* The 151 Cube — il cubo 3D che fa le mosse (CSS 3D, niente librerie), 2x2 o 3x3 secondo il modello che riceve.
 * Coordinate del modello (x destra, y su, z verso di te); il contenitore ribalta la y per lo schermo. */
(function (root) {
  'use strict';
  var ORIENT = { '0,0,1': '', '0,0,-1': 'rotateY(180deg)', '1,0,0': 'rotateY(90deg)', '-1,0,0': 'rotateY(-90deg)', '0,1,0': 'rotateX(-90deg)', '0,-1,0': 'rotateX(90deg)' };
  var AXIS = ['1,0,0', '0,1,0', '0,0,1'];

  // mask: i pezzi che non contano restano grigi, come nelle figure (Draw.shown)
  function Cube3D(stage, colorsFn, model, mask) {
    var K = this.K = model, self = this;
    this.mask = mask;
    this.stage = stage;
    this.colorsFn = colorsFn;
    this.rx = 28; this.ry = -38;
    this.state = K.solved();
    this.cam = document.createElement('div');
    this.cam.className = 'cam';
    stage.appendChild(this.cam);
    // il perno: i pezzi di una mossa ci entrano, gira lui solo, poi tornano al loro posto
    this.pivot = document.createElement('div');
    this.cam.appendChild(this.pivot);
    // il lato del cubo intero: girato come si vuole resta dentro il palco (la diagonale è 1,73 lati)
    var side = Math.min(stage.clientWidth || 300, stage.clientHeight || 300) * 0.54;
    this.size = side / K.size;               // il lato di un pezzo
    this.gap = this.size * (K.size - 1) / 2; // quanto dista dal centro un pezzo di coordinata 1
    this.parts = [];
    this.moving = null;
    var u = this.size;
    // per ogni pezzo: un corpo scuro (6 facce) e i suoi adesivi; il pezzo al centro del 3x3 non si vede mai
    K.COORDS.forEach(function (x) { K.COORDS.forEach(function (y) { K.COORDS.forEach(function (z) {
      if (!x && !y && !z) return;
      Object.keys(ORIENT).forEach(function (n) { self.addPart([x, y, z], n.split(',').map(Number), 'body', u, u / 2); });
    }); }); });
    K.STICKERS.forEach(function (s, i) { self.addPart(s.p, s.n, 'sticker', u * 0.86, u / 2 + 0.6, i); });
    this.paint();
    this.view();
    this.drag();
  }

  Cube3D.prototype.addPart = function (p, n, cls, w, out, idx) {
    var d = document.createElement('div'), g = this.gap;
    d.className = cls;
    d.style.width = d.style.height = w + 'px';
    d.style.marginLeft = d.style.marginTop = (-w / 2) + 'px';
    d.style.transform = 'translate3d(' + p[0] * g + 'px,' + p[1] * g + 'px,' + p[2] * g + 'px) ' + ORIENT[n.join(',')] + ' translateZ(' + out + 'px)';
    this.cam.appendChild(d);
    this.parts.push({ el: d, p: p, idx: idx });
  };

  Cube3D.prototype.view = function () {
    this.cam.style.transform = 'scale3d(1,-1,1) rotateX(' + this.rx + 'deg) rotateY(' + this.ry + 'deg)';
  };

  Cube3D.prototype.paint = function () {
    var colors = this.colorsFn(), st = this.state, show = root.Draw.shown(this.K, st, this.mask);
    this.parts.forEach(function (q) {
      if (q.idx !== undefined) q.el.style.background = show(q.idx) ? colors[st[q.idx]] : root.Draw.css('grey');
    });
  };

  Cube3D.prototype.set = function (state) { this.stop(); this.state = state.slice(); this.paint(); };

  Cube3D.prototype.drag = function () {
    var self = this, last = null;
    this.stage.addEventListener('pointerdown', function (e) { last = [e.clientX, e.clientY]; self.stage.setPointerCapture(e.pointerId); });
    this.stage.addEventListener('pointermove', function (e) {
      if (!last) return;
      self.ry += (e.clientX - last[0]) * 0.5;
      self.rx = Math.max(-80, Math.min(80, self.rx + (e.clientY - last[1]) * 0.5));
      last = [e.clientX, e.clientY];
      self.view();
    });
    ['pointerup', 'pointercancel'].forEach(function (t) { self.stage.addEventListener(t, function () { last = null; }); });
  };

  // i pezzi della mossa tornano dal perno al loro posto
  Cube3D.prototype.settle = function () {
    var cam = this.cam;
    (this.moving || []).forEach(function (q) { cam.appendChild(q.el); });
    this.moving = null;
    this.pivot.style.transform = '';
  };

  // una mossa animata; done() alla fine. turns 1 = orario, 2 = doppio, 3 = antiorario
  Cube3D.prototype.turn = function (mv, ms, done) {
    var self = this, K = this.K, info = K.MOVES[mv.base], pivot = this.pivot;
    var deg = info.q * 90 * (mv.turns === 3 ? -1 : mv.turns);
    var dur = ms * (mv.turns === 2 ? 1.5 : 1), t0 = null;
    this.settle();
    this.moving = this.parts.filter(function (q) { return K.inLayer(q.p, info); });
    this.moving.forEach(function (q) { pivot.appendChild(q.el); });
    function frame(t) {
      if (t0 === null) t0 = t;
      var k = Math.min(1, (t - t0) / dur), e = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
      pivot.style.transform = 'rotate3d(' + AXIS[info.axis] + ',' + (deg * e) + 'deg)';
      if (k < 1) { self.raf = requestAnimationFrame(frame); return; }
      self.raf = null;
      self.settle();
      self.state = K.apply(self.state, [mv]);
      self.paint();
      if (done) done();
    }
    this.raf = requestAnimationFrame(frame);
  };

  Cube3D.prototype.stop = function () {
    if (this.raf) cancelAnimationFrame(this.raf);
    this.raf = null;
    this.settle();
  };

  root.Cube3D = Cube3D;
})(this);
