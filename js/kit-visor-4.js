/*
 * Visor de material de laboratorio · porcelana, madera, cronómetro y gafas
 * (auditoría de dibujos, 2026-12-21). Mismo lenguaje que el resto: 2 px = 1 mm,
 * vista frontal con las bocas algo vistas desde arriba, luz arriba a la izquierda.
 * Necesita kit.js (K.lcd), kit-visor.js, kit-visor-2.js y kit-visor-3.js.
 *
 *  K.defsVisor4(svg)
 *  K.capsula(p, {residuo})        cápsula de porcelana de Ø 75 mm con pico
 *  K.crisol(p, {tapaGiro})        crisol de 40 mL con tapa
 *  K.mortero(p, {})               mortero de Ø 100 mm con su mano
 *  K.tuboEnsayo(p, {liquido, color})   Ø 16 × 150 mm; origen: el fondo
 *  K.pinzaMadera(p, {abierta})    origen: la boca, a la izquierda
 *  K.gradilla(p, {tubos})         gradilla de haya para 6 tubos
 *  K.cronometro(p, {t})           cronómetro digital de mano
 *  K.gafasSeguridad(p, {})        gafas panorámicas con cinta elástica
 */
(function () {
  'use strict';
  var K = window.KIT, el = K.el, g = K.g, txt = K.txt;
  var LIN = '#7c8892', n = 0;

  K.defsVisor4 = function (svg) {
    var d = el('defs', {}, svg);
    function grad(id, horiz, stops, extra) {
      var gr = el('linearGradient', Object.assign(horiz ? { id: id, x1: 0, y1: 0, x2: 1, y2: 0 } : { id: id, x1: 0, y1: 0, x2: 0, y2: 1 }, extra || {}), d);
      stops.forEach(function (s) { el('stop', { offset: s[0], 'stop-color': s[1], 'stop-opacity': s[2] == null ? 1 : s[2] }, gr); });
    }
    function rad(id, a, stops) { var gr = el('radialGradient', Object.assign({ id: id }, a), d); stops.forEach(function (s) { el('stop', { offset: s[0], 'stop-color': s[1], 'stop-opacity': s[2] == null ? 1 : s[2] }, gr); }); }
    // interior de un cuenco de porcelana: la pared de la derecha recibe la luz
    rad('pDentro', { cx: .66, cy: .62, r: .8 }, [[0, '#ffffff'], [.35, '#f3f6f8'], [.7, '#d5dce2'], [1, '#aab5be']]);
    rad('pDentroMate', { cx: .66, cy: .62, r: .8 }, [[0, '#f1ece0'], [.4, '#ded7c8'], [.75, '#bdb5a4'], [1, '#9b9382']]);
    grad('pBajo', false, [[0, '#4d5a65', 0], [.55, '#4d5a65', .04], [1, '#4d5a65', .32]]);
    grad('pCanto', true, [[0, '#b4bec6'], [.2, '#ffffff'], [.6, '#f2f5f7'], [1, '#aab4bd']]);
    // madera de haya: canto y cara
    grad('mCara', false, [[0, '#f6dcae'], [.12, '#e9c68d'], [.6, '#d2a162'], [1, '#a97436']]);
    grad('mTapa', false, [[0, '#f8e3bb'], [1, '#e2bb7f']]);
    grad('mTesta', true, [[0, '#9a6a34'], [.35, '#c99855'], [1, '#8a5a28']]);
    grad('mAgujero', false, [[0, '#1d1206'], [.6, '#4a2f14'], [1, '#8a5f30']]);
    // cronómetro y gafas
    grad('cCuerpo', true, [[0, '#101820'], [.14, '#33414d'], [.3, '#566673'], [.55, '#2b3742'], [.86, '#1a242d'], [1, '#090e12']]);
    grad('cBoton', false, [[0, '#ffd45e'], [.5, '#f0a91a'], [1, '#a96c05']]);
    grad('cBotonR', false, [[0, '#ff8d7a'], [.5, '#d83b2a'], [1, '#8c1b10']]);
    grad('cLCD', false, [[0, '#b5c0a6'], [1, '#cdd6bf']]);
    grad('gLente', true, [[0, '#9fc3dc', .5], [.12, '#e8f3fa', .3], [.5, '#f5fafd', .16], [.88, '#dcebf4', .3], [1, '#8fb4cf', .55]]);
    grad('gMontura', false, [[0, '#e9f3f9', .95], [.5, '#b9d2e2', .8], [1, '#7fa3ba', .9]]);
    grad('gCinta', false, [[0, '#3b4650'], [.5, '#1b2228'], [1, '#0b0f12']]);
    d.insertAdjacentHTML('beforeend',
      '<filter id="pB" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="2.6"/></filter>' +
      '<filter id="pB6" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="6"/></filter>' +
      '<filter id="mVeta" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".008 .5" numOctaves="3" seed="21"/><feColorMatrix values="0 0 0 0 .42  0 0 0 0 .24  0 0 0 0 .08  0 0 0 .7 -.08"/><feComposite in2="SourceGraphic" operator="in"/></filter>' +
      '<pattern id="gTejido" width="4" height="4" patternUnits="userSpaceOnUse"><path d="M0 4 L4 0 M0 0 L4 4" stroke="#fff" stroke-opacity=".09" stroke-width=".7"/></pattern>');
    return d;
  };

  function sombraMesa(p, w, op) {
    el('ellipse', { cx: 8, cy: 3, rx: w / 2 + 12, ry: 7, fill: '#1f2e3a', opacity: op == null ? .24 : op, filter: 'url(#hB5)' }, p);
    el('ellipse', { cx: 0, cy: 0, rx: w / 2, ry: 2.2, fill: '#10181f', opacity: .4, filter: 'url(#zB1)' }, p);
  }
  function arco(R, ry, y, delante, f0, f1) {
    var a0 = f0 * Math.PI / 180, a1 = f1 * Math.PI / 180, s = delante ? 1 : -1;
    return 'M' + (R * Math.cos(a0)).toFixed(1) + ' ' + (y + s * ry * Math.sin(a0)).toFixed(1) + ' A' + R + ' ' + ry + ' 0 0 ' + (delante ? 1 : 0) + ' ' + (R * Math.cos(a1)).toFixed(1) + ' ' + (y + s * ry * Math.sin(a1)).toFixed(1);
  }
  function clip(p, hacer) { var id = 'pClip' + (++n), cp = el('clipPath', { id: id }, el('defs', {}, p)); hacer(cp); return 'url(#' + id + ')'; }

  /* Cuenco de porcelana: cuerpo, canto de la boca e interior con su sombra.
     perfil: path del cuerpo (de la boca izquierda a la derecha, por abajo). */
  function cuenco(gg, perfil, R, ry, yT, e, mate) {
    var cuerpo = perfil + ' A' + R + ' ' + ry + ' 0 0 0 ' + (-R) + ' ' + yT + ' Z';
    el('path', { d: cuerpo, fill: 'url(#hPorc)', stroke: LIN, 'stroke-width': .9, 'stroke-linejoin': 'round' }, gg);
    el('path', { d: cuerpo, fill: 'url(#pBajo)' }, gg);
    // boca: canto esmaltado e interior
    el('ellipse', { cx: 0, cy: yT, rx: R, ry: ry, fill: 'url(#pCanto)', stroke: LIN, 'stroke-width': .9 }, gg);
    var ri = R - e, ryi = ry - e * .55, ci = clip(gg, function (c) { el('ellipse', { cx: 0, cy: yT + .6, rx: ri, ry: ryi }, c); }), dn = g(gg, { 'clip-path': ci });
    el('rect', { x: -R, y: yT - ry, width: 2 * R, height: 2 * ry + 2, fill: mate ? 'url(#pDentroMate)' : 'url(#pDentro)' }, dn);
    if (mate) el('rect', { x: -R, y: yT - ry, width: 2 * R, height: 2 * ry + 2, fill: '#000', filter: 'url(#yRugoso)', opacity: .8 }, dn);
    // la pared de la izquierda queda en sombra; el fondo, algo más oscuro
    el('ellipse', { cx: -ri * .62, cy: yT - ryi * .2, rx: ri * .5, ry: ryi * 1.1, fill: '#3f4c57', opacity: mate ? .34 : .3, filter: 'url(#pB)' }, dn);
    el('ellipse', { cx: ri * .05, cy: yT + ryi * .42, rx: ri * .5, ry: ryi * .36, fill: '#56636e', opacity: .16, filter: 'url(#pB)' }, dn);
    if (!mate) el('ellipse', { cx: ri * .5, cy: yT + ryi * .1, rx: ri * .2, ry: ryi * .3, fill: '#fff', opacity: .9, filter: 'url(#pB)' }, dn);
    el('ellipse', { cx: 0, cy: yT + .6, rx: ri, ry: ryi, fill: 'none', stroke: LIN, 'stroke-width': .7, opacity: .8 }, gg);
    el('path', { d: arco(R - e / 2, ry - e * .3, yT, true, 100, 160), fill: 'none', stroke: '#fff', 'stroke-width': Math.max(1.2, e * .4), opacity: .95, 'stroke-linecap': 'round' }, gg);
    return dn;
  }
  // brillo del esmalte: mancha suave y trazo nítido
  function esmalte(gg, d, w) {
    el('path', { d: d, fill: 'none', stroke: '#fff', 'stroke-width': w * 2.4, opacity: .55, 'stroke-linecap': 'round', filter: 'url(#pB)' }, gg);
    el('path', { d: d, fill: 'none', stroke: '#fff', 'stroke-width': w, opacity: .95, 'stroke-linecap': 'round' }, gg);
  }

  /* ── Cápsula de porcelana ────────────────────────────────────────
     Ø 75 mm, 30 mm de alto, fondo redondo con base plana sin esmaltar y pico. */
  K.capsula = function (p, o) {
    o = o || {}; var gg = g(p), R = 75, h = 62, ry = 15, rb = 30, yT = -h;
    sombraMesa(gg, 74);
    // pico a la izquierda (detrás del canto)
    el('path', { d: 'M' + (-R + 6) + ' ' + (yT - 8) + ' Q' + (-R - 13) + ' ' + (yT - 7) + ' ' + (-R - 17) + ' ' + (yT - 1) + ' Q' + (-R - 12) + ' ' + (yT + 8) + ' ' + (-R + 3) + ' ' + (yT + 13) + ' Z', fill: 'url(#pCanto)', stroke: LIN, 'stroke-width': .9, 'stroke-linejoin': 'round' }, gg);
    var perfil = 'M' + (-R) + ' ' + yT + ' C' + (-R + 3) + ' ' + (yT + 34) + ' ' + (-rb - 16) + ' -3 ' + (-rb) + ' -1 Q0 3 ' + rb + ' -1 C' + (rb + 16) + ' -3 ' + (R - 3) + ' ' + (yT + 34) + ' ' + R + ' ' + yT;
    var dn = cuenco(gg, perfil, R, ry, yT, 4.5);
    el('path', { d: 'M' + (-rb) + ' -1 Q0 3 ' + rb + ' -1 Q0 -6 ' + (-rb) + ' -1 Z', fill: 'url(#zBizcocho)', opacity: .9 }, gg);
    if (o.residuo) {   // costra de sal en el fondo
      el('ellipse', { cx: 2, cy: yT + 5.5, rx: 30, ry: 5, fill: '#fff', stroke: '#b9c6cf', 'stroke-width': .6 }, dn);
      el('ellipse', { cx: 2, cy: yT + 5.5, rx: 30, ry: 5, fill: '#7d8b96', filter: 'url(#yRugoso)', opacity: .8 }, dn);
    }
    el('path', { d: 'M' + (-R - 11) + ' ' + (yT - 2) + ' Q' + (-R - 4) + ' ' + (yT - 5) + ' ' + (-R + 5) + ' ' + (yT - 5), fill: 'none', stroke: '#fff', 'stroke-width': 1.4, opacity: .95, 'stroke-linecap': 'round' }, gg);
    esmalte(gg, 'M' + (-R + 13) + ' ' + (yT + 20) + ' C' + (-R + 16) + ' ' + (yT + 38) + ' ' + (-rb - 14) + ' -14 ' + (-rb - 2) + ' -10', 2.6);
    el('path', { d: 'M' + (R - 16) + ' ' + (yT + 22) + ' C' + (R - 18) + ' ' + (yT + 38) + ' ' + (rb + 16) + ' -13 ' + (rb + 6) + ' -9', fill: 'none', stroke: '#fff', 'stroke-width': 4, opacity: .4, 'stroke-linecap': 'round', filter: 'url(#pB)' }, gg);
    return gg;
  };

  /* ── Crisol con tapa ─────────────────────────────────────────────
     Forma alta de 40 mL: Ø 46 mm de boca y 40 mm de alto, con su tapa ladeada. */
  K.crisol = function (p, o) {
    o = o || {}; var gg = g(p), rt = 46, rb = 24, h = 82, ry = 9, yT = -h;
    sombraMesa(gg, 52);
    var perfil = 'M' + (-rt) + ' ' + yT + ' C' + (-rt + 2) + ' ' + (yT + 40) + ' ' + (-rb - 4) + ' -16 ' + (-rb) + ' -3 Q0 3 ' + rb + ' -3 C' + (rb + 4) + ' -16 ' + (rt - 2) + ' ' + (yT + 40) + ' ' + rt + ' ' + yT;
    cuenco(gg, perfil, rt, ry, yT, 4);
    // franja sin esmaltar junto a la base
    var cb = clip(gg, function (c) { el('path', { d: perfil + ' Z' }, c); });
    el('rect', { x: -rt, y: -13, width: 2 * rt, height: 16, fill: 'url(#zBizcocho)', opacity: .95, 'clip-path': cb }, gg);
    el('rect', { x: -rt, y: -13, width: 2 * rt, height: 16, fill: '#000', filter: 'url(#yRugoso)', opacity: .5, 'clip-path': cb }, gg);
    esmalte(gg, 'M' + (-rt + 10) + ' ' + (yT + 16) + ' C' + (-rt + 11) + ' ' + (yT + 40) + ' ' + (-rb - 1) + ' -30 ' + (-rb + 5) + ' -19', 2.4);
    el('path', { d: 'M' + (rt - 12) + ' ' + (yT + 18) + ' C' + (rt - 13) + ' ' + (yT + 40) + ' ' + (rb + 2) + ' -30 ' + (rb - 4) + ' -19', fill: 'none', stroke: '#fff', 'stroke-width': 3.6, opacity: .4, 'stroke-linecap': 'round', filter: 'url(#pB)' }, gg);
    // tapa: disco abombado con reborde y asa de botón, apoyada y algo ladeada
    var t = g(gg, { transform: 'translate(3,' + (yT - 3) + ') rotate(' + (o.tapaGiro == null ? -7 : o.tapaGiro) + ')' }), Rt = rt + 6;
    el('ellipse', { cx: 3, cy: 5, rx: Rt - 2, ry: ry + 1, fill: '#27333d', opacity: .3, filter: 'url(#pB)' }, t);
    el('path', { d: 'M' + (-Rt) + ' 0 A' + Rt + ' ' + (ry + 1) + ' 0 0 0 ' + Rt + ' 0 L' + Rt + ' -4 A' + Rt + ' ' + (ry + 1) + ' 0 0 1 ' + (-Rt) + ' -4 Z', fill: 'url(#hPorc)', stroke: LIN, 'stroke-width': .9 }, t);
    el('ellipse', { cx: 0, cy: -4, rx: Rt, ry: ry + 1, fill: 'url(#pDentro)', stroke: LIN, 'stroke-width': .9 }, t);
    el('path', { d: 'M' + (-Rt + 8) + ' -5 Q0 -24 ' + (Rt - 8) + ' -5 A' + (Rt - 8) + ' ' + (ry - 2) + ' 0 0 1 ' + (-Rt + 8) + ' -5 Z', fill: 'url(#hPorc)', stroke: LIN, 'stroke-width': .6, 'stroke-opacity': .6 }, t);
    el('path', { d: 'M-7 -17 Q-13 -24 -11 -30 Q-8 -37 0 -37 Q8 -37 11 -30 Q13 -24 7 -17 Z', fill: 'url(#hPorc)', stroke: LIN, 'stroke-width': .9 }, t);
    el('ellipse', { cx: -3.5, cy: -30.5, rx: 3, ry: 2, fill: '#fff' }, t);
    esmalte(t, 'M' + (-Rt + 16) + ' -9 Q' + (-Rt * .45) + ' -17 -16 -19', 1.8);
    el('path', { d: arco(Rt - 2, ry - .4, -4, true, 100, 160), fill: 'none', stroke: '#fff', 'stroke-width': 1.4, opacity: .95, 'stroke-linecap': 'round' }, t);
    return gg;
  };

  /* ── Mortero con su mano ─────────────────────────────────────────
     Ø 100 mm, pared gruesa esmaltada por fuera y mate por dentro, con pico. */
  K.mortero = function (p, o) {
    o = o || {}; var gg = g(p), R = 100, h = 112, ry = 19, rb = 50, yT = -h;
    sombraMesa(gg, 110);
    el('path', { d: 'M' + (R - 7) + ' ' + (yT - 10) + ' Q' + (R + 15) + ' ' + (yT - 9) + ' ' + (R + 20) + ' ' + (yT - 2) + ' Q' + (R + 14) + ' ' + (yT + 8) + ' ' + (R - 3) + ' ' + (yT + 14) + ' Z', fill: 'url(#pCanto)', stroke: LIN, 'stroke-width': .9, 'stroke-linejoin': 'round' }, gg);
    var perfil = 'M' + (-R) + ' ' + yT + ' C' + (-R + 1) + ' ' + (yT + 58) + ' ' + (-rb - 22) + ' -22 ' + (-rb - 2) + ' -16 L' + (-rb) + ' -3 Q0 4 ' + rb + ' -3 L' + (rb + 2) + ' -16 C' + (rb + 22) + ' -22 ' + (R - 1) + ' ' + (yT + 58) + ' ' + R + ' ' + yT;
    var dn = cuenco(gg, perfil, R, ry, yT, 9, true);
    el('path', { d: 'M' + (-rb - 2) + ' -16 Q0 -9 ' + (rb + 2) + ' -16', fill: 'none', stroke: '#5d6a74', 'stroke-width': 1, opacity: .45 }, gg);
    esmalte(gg, 'M' + (-R + 14) + ' ' + (yT + 26) + ' C' + (-R + 16) + ' ' + (yT + 62) + ' ' + (-rb - 20) + ' -32 ' + (-rb - 4) + ' -24', 3.2);
    el('path', { d: 'M' + (R - 18) + ' ' + (yT + 28) + ' C' + (R - 20) + ' ' + (yT + 62) + ' ' + (rb + 22) + ' -32 ' + (rb + 8) + ' -24', fill: 'none', stroke: '#fff', 'stroke-width': 5, opacity: .4, 'stroke-linecap': 'round', filter: 'url(#pB)' }, gg);
    // mano apoyada dentro, inclinada: mango esmaltado y cabeza mate
    var m = g(gg, { transform: 'translate(-18,' + (yT + 10) + ') rotate(30)' });
    el('ellipse', { cx: -16, cy: 4, rx: 26, ry: 6, fill: '#27333d', opacity: .35, filter: 'url(#pB)', 'clip-path': 'none' }, m);
    var mano = 'M-9 -196 Q-12 -212 0 -214 Q12 -212 9 -196 L13 -52 Q25 -30 22 -8 Q14 12 0 12 Q-14 12 -22 -8 Q-25 -30 -13 -52 Z';
    el('path', { d: mano, fill: 'url(#hPorc)', stroke: LIN, 'stroke-width': .9, 'stroke-linejoin': 'round' }, m);
    var cm = clip(m, function (c) { el('path', { d: mano }, c); });
    el('rect', { x: -30, y: -34, width: 60, height: 50, fill: 'url(#zBizcocho)', 'clip-path': cm }, m);
    el('rect', { x: -30, y: -34, width: 60, height: 50, fill: '#000', filter: 'url(#yRugoso)', opacity: .7, 'clip-path': cm }, m);
    el('path', { d: 'M-22 -34 Q0 -28 22 -34', fill: 'none', stroke: '#8d8576', 'stroke-width': .7, 'clip-path': cm }, m);
    esmalte(m, 'M-4.5 -200 L-7.5 -58', 2.2);
    el('path', { d: 'M6 -196 L9 -58', stroke: '#5d6a74', 'stroke-width': 3, opacity: .22, filter: 'url(#zB1)' }, m);
    // el canto de delante tapa la mano
    var cd = clip(gg, function (c) { el('rect', { x: -R - 2, y: yT, width: 2 * R + 4, height: ry + 4 }, c); });
    var bd = g(gg, { 'clip-path': cd });
    el('path', { d: 'M' + (-R) + ' ' + yT + ' A' + R + ' ' + ry + ' 0 0 0 ' + R + ' ' + yT + ' L' + (R - 9) + ' ' + (yT + .6) + ' A' + (R - 9) + ' ' + (ry - 5) + ' 0 0 1 ' + (-R + 9) + ' ' + (yT + .6) + ' Z', fill: 'url(#pCanto)', stroke: LIN, 'stroke-width': .9 }, bd);
    el('path', { d: arco(R - 4.5, ry - 2.7, yT, true, 100, 160), fill: 'none', stroke: '#fff', 'stroke-width': 3, opacity: .95, 'stroke-linecap': 'round' }, bd);
    return gg;
  };

  /* ── Tubo de ensayo ───────────────────────────────────────────────
     Ø 16 × 150 mm, fondo redondo y boca con reborde. o.liquido: mL (≈ 0-20),
     o.color: color del líquido. (0, 0): punto más bajo del fondo. */
  K.tuboEnsayo = function (p, o) {
    o = o || {}; var gg = g(p), r = 16, L = 300, top = -L, B = '#2c4a61';
    var perfil = 'M' + (-r) + ' ' + (top + 4) + ' L' + (-r) + ' ' + (-r) + ' A' + r + ' ' + r + ' 0 0 0 ' + r + ' ' + (-r) + ' L' + r + ' ' + (top + 4);
    el('path', { d: perfil + ' Z', fill: '#eaf3f7', opacity: .36 }, gg);
    var hL = (o.liquido || 0) * 11.5;                 // 1 mL ≈ 5,75 mm en un tubo de Ø 14,5 interior
    if (hL > 0) {
      var ri = r - 2, yl = -hL, col = o.color || '#7fb6e6';
      el('path', { d: 'M' + (-ri) + ' ' + yl + ' L' + (-ri) + ' ' + (-r) + ' A' + ri + ' ' + ri + ' 0 0 0 ' + ri + ' ' + (-r) + ' L' + ri + ' ' + yl + ' Z', fill: col, opacity: .8 }, gg);
      el('path', { d: 'M' + (-ri) + ' ' + yl + ' L' + (-ri) + ' ' + (-r) + ' A' + ri + ' ' + ri + ' 0 0 0 ' + ri + ' ' + (-r) + ' L' + ri + ' ' + yl + ' Z', fill: 'url(#hPared)', opacity: .7 }, gg);
      el('ellipse', { cx: 0, cy: yl, rx: ri, ry: 3.4, fill: '#fff', opacity: .45, stroke: '#27455e', 'stroke-width': .7, 'stroke-opacity': .6 }, gg);
      el('path', { d: 'M' + (-ri) + ' ' + (yl - 2.5) + ' Q' + (-ri + 1) + ' ' + yl + ' ' + (-ri + 4) + ' ' + (yl + 1.6) + ' M' + ri + ' ' + (yl - 2.5) + ' Q' + (ri - 1) + ' ' + yl + ' ' + (ri - 4) + ' ' + (yl + 1.6), fill: 'none', stroke: '#27455e', 'stroke-width': .8, opacity: .6 }, gg);
    }
    el('path', { d: perfil + ' Z', fill: 'url(#hPared)' }, gg);
    el('path', { d: perfil, fill: 'none', stroke: B, 'stroke-width': 1.1 }, gg);
    el('path', { d: 'M' + (-r + 2.2) + ' ' + (top + 8) + ' L' + (-r + 2.2) + ' ' + (-r) + ' A' + (r - 2.2) + ' ' + (r - 2.2) + ' 0 0 0 ' + (r - 2.2) + ' ' + (-r) + ' L' + (r - 2.2) + ' ' + (top + 8), fill: 'none', stroke: B, 'stroke-width': .6, opacity: .3 }, gg);
    // boca con reborde
    el('path', { d: 'M' + (-r - 2.6) + ' ' + top + ' L' + (-r - 2.6) + ' ' + (top + 3) + ' Q' + (-r - 2.6) + ' ' + (top + 7) + ' ' + (-r) + ' ' + (top + 8) + ' Q0 ' + (top + 13) + ' ' + r + ' ' + (top + 8) + ' Q' + (r + 2.6) + ' ' + (top + 7) + ' ' + (r + 2.6) + ' ' + (top + 3) + ' L' + (r + 2.6) + ' ' + top, fill: 'url(#hPared)', stroke: B, 'stroke-width': 1 }, gg);
    el('ellipse', { cx: 0, cy: top, rx: r + 2.6, ry: 4.2, fill: 'url(#hCanto)', stroke: B, 'stroke-width': 1 }, gg);
    el('ellipse', { cx: 0, cy: top, rx: r - 1, ry: 2.6, fill: '#f4fafc', stroke: B, 'stroke-width': .6, 'stroke-opacity': .6 }, gg);
    el('path', { d: arco(r + .8, 3.4, top, true, 100, 160), fill: 'none', stroke: '#fff', 'stroke-width': 1.3, opacity: .95, 'stroke-linecap': 'round' }, gg);
    // reflejos
    el('path', { d: 'M' + (-r + 4) + ' ' + (top + 18) + ' L' + (-r + 8.5) + ' ' + (top + 17) + ' L' + (-r + 8.5) + ' ' + (-r - 4) + ' L' + (-r + 4) + ' ' + (-r - 8) + ' Z', fill: 'url(#hReflejo)', opacity: .9, filter: 'url(#hB)' }, gg);
    el('rect', { x: r - 6.5, y: top + 22, width: 2, height: L - 60, fill: '#fff', opacity: .4 }, gg);
    el('path', { d: 'M' + (-r + 6) + ' ' + (-r + 3) + ' A' + (r - 6) + ' ' + (r - 6) + ' 0 0 0 -2 -4.5', fill: 'none', stroke: '#fff', 'stroke-width': 2, opacity: .75, 'stroke-linecap': 'round' }, gg);
    gg._top = top; return gg;
  };

  // Listón de haya con su veta, canto iluminado arriba y sombra abajo
  function madera(gg, d, veta) {
    el('path', { d: d, fill: 'url(#mCara)', stroke: '#6b431a', 'stroke-width': .9, 'stroke-linejoin': 'round' }, gg);
    el('path', { d: d, fill: '#000', filter: 'url(#mVeta)', opacity: veta == null ? .85 : veta }, gg);
  }

  /* ── Pinza de madera para tubos ───────────────────────────────────
     Dos listones de haya de 180 mm con muelle de alambre. Dibujada en
     horizontal con la boca (mordaza) a la izquierda en (0, 0).
     o.abierta: mm de apertura de la boca (0-16). Para inclinarla, rotar el <g>. */
  K.pinzaMadera = function (p, o) {
    o = o || {}; var gg = g(p), L = 360, e = 11, ab = (o.abierta || 0) * 2, xm = 236;
    el('ellipse', { cx: L / 2 + 6, cy: 2 * e + 8, rx: L / 2, ry: 5, fill: '#1f2e3a', opacity: .2, filter: 'url(#hB5)' }, gg);
    var liston = function (q, y, sup) {
      // estrecha en la boca, con la muesca redonda del tubo y el rebaje del muelle
      var s = sup ? 1 : -1, yi = y + s * e, ye = y - s * e;
      var d = 'M4 ' + ye + ' Q0 ' + ye + ' 0 ' + (ye + s * 4) + ' L0 ' + (yi - s * 2) + ' Q0 ' + yi + ' 3 ' + yi + ' L10 ' + yi + ' Q26 ' + (yi - s * 13) + ' 42 ' + yi + ' L' + (L - 8) + ' ' + yi + ' Q' + L + ' ' + yi + ' ' + L + ' ' + (yi - s * 6) + ' L' + L + ' ' + (ye + s * 5) + ' Q' + L + ' ' + ye + ' ' + (L - 8) + ' ' + ye + ' L' + (xm + 16) + ' ' + ye + ' Q' + xm + ' ' + (ye + s * 5) + ' ' + (xm - 16) + ' ' + ye + ' Z';
      madera(q, d);
      el('path', { d: 'M5 ' + (y - e + 1.6) + ' L' + (xm - 18) + ' ' + (y - e + 1.6) + ' M' + (xm + 18) + ' ' + (y - e + 1.6) + ' L' + (L - 8) + ' ' + (y - e + 1.6), stroke: '#fff0d0', 'stroke-width': 1.5, opacity: sup ? .85 : .5, 'stroke-linecap': 'round' }, q);
      el('path', { d: 'M5 ' + (y + e - 1.4) + ' L' + (L - 8) + ' ' + (y + e - 1.4), stroke: '#5e3a14', 'stroke-width': 1.6, opacity: sup ? .25 : .5, 'stroke-linecap': 'round' }, q);
      el('path', { d: 'M10 ' + yi + ' Q26 ' + (yi - s * 13) + ' 42 ' + yi, fill: 'none', stroke: '#5a3814', 'stroke-width': 1.6, opacity: .55 }, q);
    };
    liston(gg, e + 1, false);
    var arriba = g(gg, { transform: 'rotate(' + (-ab / 6) + ' ' + xm + ' 0)' });
    liston(arriba, -e - 1, true);
    // muelle: alambre de acero con tres espiras y dos patas que abrazan los listones
    var m = g(gg, { transform: 'translate(' + xm + ',0)' }), al = function (d, w) {
      el('path', { d: d, fill: 'none', stroke: '#252c32', 'stroke-width': w + 1.4, 'stroke-linecap': 'round' }, m);
      el('path', { d: d, fill: 'none', stroke: 'url(#yAlambre)', 'stroke-width': w, 'stroke-linecap': 'round' }, m);
      el('path', { d: d, fill: 'none', stroke: '#fff', 'stroke-width': w * .28, opacity: .8, 'stroke-linecap': 'round', transform: 'translate(-.6,-.6)' }, m);
    };
    al('M-4 ' + (-2 * e - 5) + ' L-96 ' + (-2 * e - 2) + ' L-96 ' + (-2 * e + 5), 3.2);
    al('M4 ' + (2 * e + 5) + ' L-88 ' + (2 * e + 2), 3.2);
    [-7, 0, 7].forEach(function (x) { al('M' + x + ' ' + (-2 * e - 5) + ' Q' + (x + 6) + ' 0 ' + x + ' ' + (2 * e + 5), 3.4); });
    return gg;
  };

  /* ── Gradilla de madera para 6 tubos ──────────────────────────────
     Dos tableros de haya entre dos costados; el de arriba, con los agujeros
     de Ø 18 mm, se ve algo desde arriba. o.tubos: color del líquido de cada
     hueco ('' = tubo vacío, null = sin tubo). */
  K.gradilla = function (p, o) {
    o = o || {}; var gg = g(p), W = 240, H = 220, nT = 6, yA = -H + 34, pr = 22, paso = (2 * W - 44) / nT, x0 = -W + 22 + paso / 2, tubos = o.tubos || [];
    sombraMesa(gg, 2 * W, .22);
    var hay = function (i) { return !(tubos[i] === undefined || tubos[i] === null); };
    var tubo = function (q, i) { K.tuboEnsayo(g(q, { transform: 'translate(' + (x0 + i * paso) + ',-30)' }), { liquido: tubos[i] ? 4 + (i % 3) * 1.5 : 0, color: tubos[i] || undefined }); };
    // costado de atrás del tablero de abajo y tablero de abajo con sus rebajes
    madera(gg, 'M' + (-W + 20) + ' -26 L' + (W - 20) + ' -26 L' + (W - 20) + ' ' + (-26 - pr * .6) + ' L' + (-W + 20) + ' ' + (-26 - pr * .6) + ' Z', .5);
    el('rect', { x: -W + 20, y: -26 - pr * .6, width: 2 * W - 40, height: pr * .6, fill: 'url(#mTapa)', opacity: .9 }, gg);
    for (var i = 0; i < nT; i++) el('ellipse', { cx: x0 + i * paso, cy: -33, rx: 17, ry: 4.6, fill: 'url(#mAgujero)', opacity: .8 }, gg);
    // tubos, detrás del tablero de arriba
    for (i = 0; i < nT; i++) if (hay(i)) tubo(gg, i);
    madera(gg, 'M' + (-W + 16) + ' 0 L' + (W - 16) + ' 0 L' + (W - 16) + ' -26 L' + (-W + 16) + ' -26 Z');
    el('line', { x1: -W + 20, y1: -24.4, x2: W - 20, y2: -24.4, stroke: '#fff0d0', 'stroke-width': 1.5, opacity: .85 }, gg);
    // costados, con la testa redondeada
    [-1, 1].forEach(function (s) {
      var x = s < 0 ? -W : W - 24, d = 'M' + x + ' 0 L' + x + ' ' + (-H + 8) + ' Q' + x + ' ' + (-H) + ' ' + (x + 8) + ' ' + (-H) + ' L' + (x + 16) + ' ' + (-H) + ' Q' + (x + 24) + ' ' + (-H) + ' ' + (x + 24) + ' ' + (-H + 8) + ' L' + (x + 24) + ' 0 Z';
      el('path', { d: d, fill: 'url(#mTesta)', stroke: '#6b431a', 'stroke-width': .9 }, gg);
      el('path', { d: d, fill: '#000', filter: 'url(#zGrano)', opacity: .5 }, gg);
      el('line', { x1: x + 3, y1: -H + 8, x2: x + 3, y2: -4, stroke: '#fff0d0', 'stroke-width': 1.5, opacity: .7 }, gg);
    });
    // tablero de arriba: cara (vista algo desde arriba) con los agujeros, y canto
    el('rect', { x: -W + 24, y: yA - pr, width: 2 * W - 48, height: pr, fill: 'url(#mTapa)', stroke: '#6b431a', 'stroke-width': .7 }, gg);
    el('rect', { x: -W + 24, y: yA - pr, width: 2 * W - 48, height: pr, fill: '#000', filter: 'url(#mVeta)', opacity: .45 }, gg);
    for (i = 0; i < nT; i++) {
      var x = x0 + i * paso, cy = yA - pr / 2;
      el('ellipse', { cx: x, cy: cy, rx: 21, ry: 7, fill: 'url(#mAgujero)', stroke: '#6b431a', 'stroke-width': .6 }, gg);
      el('path', { d: 'M' + (x - 21) + ' ' + cy + ' A21 7 0 0 0 ' + (x + 21) + ' ' + cy + ' A21 4.6 0 0 1 ' + (x - 21) + ' ' + cy + ' Z', fill: '#c99855', opacity: .75 }, gg);
      el('path', { d: 'M' + (x - 19) + ' ' + (cy - 2.6) + ' A21 7 0 0 1 ' + (x + 6) + ' ' + (cy - 6.9), fill: 'none', stroke: '#fff0d0', 'stroke-width': 1, opacity: .7 }, gg);
    }
    madera(gg, 'M' + (-W + 20) + ' ' + yA + ' L' + (W - 20) + ' ' + yA + ' L' + (W - 20) + ' ' + (yA + 24) + ' L' + (-W + 20) + ' ' + (yA + 24) + ' Z');
    el('line', { x1: -W + 24, y1: yA + 1.6, x2: W - 24, y2: yA + 1.6, stroke: '#fff0d0', 'stroke-width': 1.5, opacity: .85 }, gg);
    el('rect', { x: -W + 24, y: yA + 24, width: 2 * W - 48, height: 7, fill: '#3d2710', opacity: .22, filter: 'url(#zB1)' }, gg);
    // los tubos asoman por encima del tablero de arriba
    for (i = 0; i < nT; i++) {
      if (!hay(i)) continue;
      var cl = clip(gg, (function (x) { return function (c) { el('path', { d: 'M' + (x - 30) + ' -400 L' + (x + 30) + ' -400 L' + (x + 30) + ' ' + (yA - pr / 2) + ' A21 7 0 0 1 ' + (x - 21) + ' ' + (yA - pr / 2) + ' L' + (x - 30) + ' ' + (yA - pr / 2) + ' Z' }, c); }; })(x0 + i * paso));
      tubo(g(gg, { 'clip-path': cl }), i);
    }
    return gg;
  };

  /* ── Cronómetro digital de mano ───────────────────────────────────
     Caja de plástico de 65 × 80 mm con pantalla, tres pulsadores y cordón.
     o.t: texto de la pantalla (p. ej. '12.47'). */
  K.cronometro = function (p, o) {
    o = o || {}; var gg = g(p), w = 66, yB = 0, yT = -168;
    el('ellipse', { cx: 8, cy: 2, rx: 60, ry: 7, fill: '#1f2e3a', opacity: .28, filter: 'url(#hB5)' }, gg);
    // cordón
    el('path', { d: 'M-8 ' + (yT - 6) + ' C-70 ' + (yT - 110) + ' -150 ' + (yT - 40) + ' -120 ' + (yT + 60) + ' C-104 ' + (yT + 120) + ' -150 ' + (yT + 150) + ' -118 -4', fill: 'none', stroke: '#0d1216', 'stroke-width': 6.5, 'stroke-linecap': 'round' }, gg);
    el('path', { d: 'M-8 ' + (yT - 6) + ' C-70 ' + (yT - 110) + ' -150 ' + (yT - 40) + ' -120 ' + (yT + 60) + ' C-104 ' + (yT + 120) + ' -150 ' + (yT + 150) + ' -118 -4', fill: 'none', stroke: '#39454f', 'stroke-width': 4, 'stroke-linecap': 'round', 'stroke-dasharray': '3 2.4' }, gg);
    // pulsadores: inicio/paro (derecha), vuelta (izquierda) y modo (centro)
    var bot = function (x, y, r, gr, giro) {
      var b = g(gg, { transform: 'translate(' + x + ',' + y + ') rotate(' + giro + ')' });
      el('rect', { x: -r, y: -16, width: 2 * r, height: 22, rx: 4, fill: 'url(#' + gr + ')', stroke: '#3a2a05', 'stroke-width': .8 }, b);
      el('rect', { x: -r + 2.5, y: -14, width: 2 * r - 5, height: 3, rx: 1.5, fill: '#fff', opacity: .6 }, b);
    };
    bot(-44, yT + 14, 13, 'cBoton', -32); bot(44, yT + 14, 13, 'cBotonR', 32);
    el('rect', { x: -9, y: yT - 14, width: 18, height: 16, rx: 3, fill: 'url(#cCuerpo)', stroke: '#06090c', 'stroke-width': .8 }, gg);
    el('circle', { cx: 0, cy: yT - 6, r: 4, fill: '#cfd8de', stroke: '#06090c', 'stroke-width': .8 }, gg);
    // caja
    var caja = 'M' + (-w + 16) + ' ' + yT + ' L' + (w - 16) + ' ' + yT + ' Q' + (w + 2) + ' ' + (yT + 4) + ' ' + (w + 2) + ' ' + (yT + 30) + ' L' + w + ' ' + (yB - 44) + ' Q' + (w - 4) + ' ' + yB + ' 0 ' + yB + ' Q' + (-w + 4) + ' ' + yB + ' ' + (-w) + ' ' + (yB - 44) + ' L' + (-w - 2) + ' ' + (yT + 30) + ' Q' + (-w - 2) + ' ' + (yT + 4) + ' ' + (-w + 16) + ' ' + yT + ' Z';
    el('path', { d: caja, fill: 'url(#cCuerpo)', stroke: '#06090c', 'stroke-width': 1.1, 'stroke-linejoin': 'round' }, gg);
    el('path', { d: caja, fill: '#000', filter: 'url(#zGrano)', opacity: .6 }, gg);
    el('path', { d: 'M' + (-w + 18) + ' ' + (yT + 3.5) + ' L' + (w - 18) + ' ' + (yT + 3.5), stroke: '#aebbc6', 'stroke-width': 1.6, opacity: .7, 'stroke-linecap': 'round' }, gg);
    el('path', { d: 'M' + (-w + 5) + ' ' + (yT + 26) + ' L' + (-w + 7) + ' ' + (yB - 50), stroke: '#aebbc6', 'stroke-width': 2.4, opacity: .4, 'stroke-linecap': 'round', filter: 'url(#hB)' }, gg);
    // marco y pantalla
    el('rect', { x: -w + 9, y: yT + 26, width: 2 * w - 18, height: 76, rx: 9, fill: '#080c0f', stroke: '#4b5964', 'stroke-width': .9 }, gg);
    el('rect', { x: -w + 15, y: yT + 32, width: 2 * w - 30, height: 64, rx: 4, fill: 'url(#cLCD)' }, gg);
    el('rect', { x: -w + 15, y: yT + 32, width: 2 * w - 30, height: 5, rx: 2, fill: '#000', opacity: .16 }, gg);
    K.lcd(gg, w - 20, yT + 54, o.t || '12,47', 30);
    txt(gg, -w + 20, yT + 44, 'CRONO', { 'font-size': 7.5, 'font-weight': 700, fill: '#27311f', 'letter-spacing': .8 });
    txt(gg, w - 19, yT + 44, 's', { 'font-size': 8, 'font-weight': 700, fill: '#27311f', 'text-anchor': 'end' });
    el('path', { d: 'M' + (-w + 15) + ' ' + (yT + 96) + ' L' + (-w + 15) + ' ' + (yT + 36) + ' Q' + (-w + 15) + ' ' + (yT + 32) + ' ' + (-w + 19) + ' ' + (yT + 32) + ' L' + (-w + 62) + ' ' + (yT + 32) + ' Z', fill: '#fff', opacity: .13 }, gg);
    // rótulos de los pulsadores
    txt(gg, -w + 14, yT + 20, 'VUELTA', { 'font-size': 6.2, 'font-weight': 700, fill: '#ffd45e', 'letter-spacing': .5 });
    txt(gg, w - 14, yT + 20, 'INICIO / PARO', { 'font-size': 6.2, 'font-weight': 700, fill: '#ff9d8c', 'text-anchor': 'end', 'letter-spacing': .5 });
    txt(gg, 0, yB - 40, '1/100 s', { 'font-size': 10, 'font-weight': 700, fill: '#c9d3da', 'text-anchor': 'middle', 'letter-spacing': 1 });
    txt(gg, 0, yB - 26, 'resistente al agua', { 'font-size': 6.6, fill: '#8e9aa4', 'text-anchor': 'middle' });
    return gg;
  };

  /* ── Gafas de seguridad panorámicas ───────────────────────────────
     Montura blanda de PVC transparente, lente de policarbonato de una pieza,
     cuatro ventilaciones y cinta elástica. Apoyadas en la mesa, de frente. */
  K.gafasSeguridad = function (p, o) {
    o = o || {}; var gg = g(p), W = 170, H = 150, yT = -H;
    el('ellipse', { cx: 10, cy: 2, rx: W + 6, ry: 8, fill: '#1f2e3a', opacity: .22, filter: 'url(#hB5)' }, gg);
    el('ellipse', { cx: W * .2, cy: 5, rx: W * .5, ry: 4, fill: 'url(#hLuz)', opacity: .6 }, gg);
    // cinta elástica: pasa por detrás y vuelve
    var cinta = 'M' + (-W - 6) + ' ' + (yT + 62) + ' C' + (-W - 60) + ' ' + (yT + 10) + ' ' + (-W * .5) + ' ' + (yT - 46) + ' 0 ' + (yT - 46) + ' C' + (W * .5) + ' ' + (yT - 46) + ' ' + (W + 60) + ' ' + (yT + 10) + ' ' + (W + 6) + ' ' + (yT + 62);
    el('path', { d: cinta, fill: 'none', stroke: '#06090c', 'stroke-width': 30, 'stroke-linecap': 'butt' }, gg);
    el('path', { d: cinta, fill: 'none', stroke: '#1f272e', 'stroke-width': 27.5 }, gg);
    el('path', { d: cinta, fill: 'none', stroke: 'url(#gTejido)', 'stroke-width': 27.5 }, gg);
    el('path', { d: cinta, fill: 'none', stroke: '#6b7882', 'stroke-width': 1.2, 'stroke-dasharray': '5 3', opacity: .7, transform: 'translate(0,-9)' }, gg);
    el('path', { d: cinta, fill: 'none', stroke: '#6b7882', 'stroke-width': 1.2, 'stroke-dasharray': '5 3', opacity: .5, transform: 'translate(0,9)' }, gg);
    // montura: perfil exterior con el hueco de la nariz
    var mont = function (W, yT, yB, rn, hn) {
      return 'M' + (-W + 26) + ' ' + yT + ' L' + (W - 26) + ' ' + yT + ' Q' + W + ' ' + yT + ' ' + W + ' ' + (yT + 30) + ' L' + (W - 6) + ' ' + (yB - 36) + ' Q' + (W - 12) + ' ' + yB + ' ' + (W - 46) + ' ' + yB + ' L' + (rn + 34) + ' ' + yB + ' Q' + (rn + 12) + ' ' + yB + ' ' + (rn + 4) + ' ' + (yB - 22) + ' Q' + (rn * .5) + ' ' + (yB - hn) + ' 0 ' + (yB - hn) + ' Q' + (-rn * .5) + ' ' + (yB - hn) + ' ' + (-rn - 4) + ' ' + (yB - 22) + ' Q' + (-rn - 12) + ' ' + yB + ' ' + (-rn - 34) + ' ' + yB + ' L' + (-W + 46) + ' ' + yB + ' Q' + (-W + 12) + ' ' + yB + ' ' + (-W + 6) + ' ' + (yB - 36) + ' L' + (-W) + ' ' + (yT + 30) + ' Q' + (-W) + ' ' + yT + ' ' + (-W + 26) + ' ' + yT + ' Z';
    };
    var ext = mont(W, yT, 0, 26, 78), lente = mont(W - 15, yT + 15, -15, 30, 66);
    el('path', { d: ext, fill: '#eaf3f8', opacity: .5 }, gg);
    el('path', { d: ext + ' ' + lente, 'fill-rule': 'evenodd', fill: 'url(#gMontura)', stroke: '#587d95', 'stroke-width': 1.1, 'stroke-linejoin': 'round' }, gg);
    // lente: reflejos de ventana en diagonal
    var cl = clip(gg, function (c) { el('path', { d: lente }, c); }), le = g(gg, { 'clip-path': cl });
    el('path', { d: lente, fill: 'url(#gLente)' }, le);
    el('path', { d: 'M' + (-W + 40) + ' ' + (yT + 10) + ' L' + (-W + 92) + ' ' + (yT + 10) + ' L' + (-W + 44) + ' -10 L' + (-W - 8) + ' -10 Z', fill: '#fff', opacity: .5, filter: 'url(#hB2)' }, le);
    el('path', { d: 'M' + (-W + 104) + ' ' + (yT + 10) + ' L' + (-W + 118) + ' ' + (yT + 10) + ' L' + (-W + 70) + ' -10 L' + (-W + 56) + ' -10 Z', fill: '#fff', opacity: .38, filter: 'url(#hB)' }, le);
    el('path', { d: 'M' + (W - 96) + ' ' + (yT + 10) + ' L' + (W - 62) + ' ' + (yT + 10) + ' L' + (W - 110) + ' -10 L' + (W - 144) + ' -10 Z', fill: '#fff', opacity: .3, filter: 'url(#hB2)' }, le);
    el('path', { d: lente, fill: 'none', stroke: '#3d6079', 'stroke-width': 1.6, opacity: .7 }, gg);
    // brillo del canto de la montura y junta blanda de dentro
    el('path', { d: 'M' + (-W + 28) + ' ' + (yT + 4.5) + ' L' + (W - 60) + ' ' + (yT + 4.5), stroke: '#fff', 'stroke-width': 2.6, opacity: .95, 'stroke-linecap': 'round' }, gg);
    el('path', { d: 'M' + (-W + 5) + ' ' + (yT + 34) + ' L' + (-W + 10) + ' -40', stroke: '#fff', 'stroke-width': 2, opacity: .8, 'stroke-linecap': 'round' }, gg);
    // ventilaciones (cuatro botones con ranuras) arriba
    [-112, -56, 56, 112].forEach(function (x) {
      el('circle', { cx: x, cy: yT + 7.5, r: 5.6, fill: '#dfeaf1', stroke: '#587d95', 'stroke-width': .8 }, gg);
      el('path', { d: 'M' + (x - 3) + ' ' + (yT + 6) + ' l6 0 M' + (x - 3) + ' ' + (yT + 9) + ' l6 0', stroke: '#3d6079', 'stroke-width': 1, 'stroke-linecap': 'round' }, gg);
    });
    // hebillas de la cinta a los lados
    [-1, 1].forEach(function (s) {
      var b = g(gg, { transform: 'translate(' + (s * (W + 1)) + ',' + (yT + 66) + ') scale(' + s + ',1)' });
      el('rect', { x: -9, y: -20, width: 18, height: 40, rx: 4, fill: 'url(#gCinta)', stroke: '#06090c', 'stroke-width': .9 }, b);
      el('rect', { x: -5, y: -14, width: 4, height: 28, rx: 2, fill: '#06090c' }, b);
      el('rect', { x: -7, y: -18, width: 2, height: 36, rx: 1, fill: '#7d8a94', opacity: .7 }, b);
    });
    return gg;
  };
})();
