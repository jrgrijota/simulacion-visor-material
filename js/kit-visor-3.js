/*
 * Visor de material de laboratorio · vidrio (auditoría de dibujos, 2026-12-21).
 * Piezas de vidrio redibujadas con pared gruesa, canto de la boca, fondo con
 * su espesor, reflejos de ventana y luz que atraviesa la pieza hasta la mesa.
 * Mismo lenguaje que el resto: 2 px = 1 mm, vista frontal con las bocas algo
 * vistas desde arriba (elipses), luz arriba a la izquierda.
 * Necesita kit.js, kit-valoracion.js, kit-visor.js y kit-visor-2.js.
 *
 *  K.defsVisor3(svg)
 *  K.cristalizador(p, {liquido, cristales, color})   Ø 90 × 48 mm, con pico
 *  K.vidrioReloj(p, {soluto, color})                 Ø 80 mm
 *  K.embudo(p, {papel, vastago})                     Ø 75 mm, 60°; origen: vértice del cono
 *  K.matrazRedondo(p, {liquido, color, aro})
 *  K.embudoDecantacion(p, {fases, abierta})          origen: punta del vástago
 *  K.buchnerKitasato(p, {filtrado, solido})
 *  K.refrigerante(p, {agua})                         origen: extremo de abajo
 */
(function () {
  'use strict';
  var K = window.KIT, el = K.el, g = K.g, txt = K.txt;
  var AZUL = '#1a3a7c', BORDE = '#2c4a61', n = 0;

  K.defsVisor3 = function (svg) {
    var d = el('defs', {}, svg);
    function grad(id, horiz, stops, extra) {
      var gr = el('linearGradient', Object.assign(horiz ? { id: id, x1: 0, y1: 0, x2: 1, y2: 0 } : { id: id, x1: 0, y1: 0, x2: 0, y2: 1 }, extra || {}), d);
      stops.forEach(function (s) { el('stop', { offset: s[0], 'stop-color': s[1], 'stop-opacity': s[2] == null ? 1 : s[2] }, gr); });
    }
    function rad(id, a, stops) { var gr = el('radialGradient', Object.assign({ id: id }, a), d); stops.forEach(function (s) { el('stop', { offset: s[0], 'stop-color': s[1], 'stop-opacity': s[2] == null ? 1 : s[2] }, gr); }); }
    // pared de vidrio vista de frente: el borde se oscurece por la refracción
    grad('hPared', true, [[0, '#1f3648', .85], [.025, '#4f6f86', .6], [.07, '#b9d0dd', .3], [.14, '#ffffff', .05], [.5, '#ffffff', 0], [.86, '#e3edf3', .06], [.93, '#86a3b6', .34], [.975, '#44627a', .6], [1, '#1c3243', .85]]);
    // canto del vidrio (verde agua, como se ve el borosilicato de canto)
    grad('hCanto', true, [[0, '#6f9a9c', .75], [.12, '#d6eeec', .7], [.3, '#9cc4c4', .55], [.55, '#e8f6f4', .6], [.8, '#8fb9bb', .6], [1, '#5c888c', .8]]);
    grad('hReflejo', false, [[0, '#fff', .95], [.5, '#fff', .6], [1, '#fff', .12]]);
    grad('hReflejoS', false, [[0, '#fff', .5], [1, '#fff', .05]]);
    grad('hEsmeril', true, [[0, '#9fb1bd', .8], [.2, '#eef3f5', .85], [.5, '#dfe7ec', .8], [.85, '#f4f7f9', .85], [1, '#93a6b3', .8]]);
    grad('hPapel', true, [[0, '#fffefb'], [.45, '#f6f3ea'], [.75, '#e7e2d4'], [1, '#d6d0bf']]);
    grad('hPapelIn', true, [[0, '#d9d3c2'], [.4, '#ece8dc'], [1, '#faf8f1']]);
    grad('hPTFE', false, [[0, '#ffffff'], [.5, '#eef0ee'], [1, '#c2c8c4']]);
    grad('hMando', true, [[0, '#173a78'], [.3, '#3f73c8'], [.5, '#6d9be6'], [.75, '#2f5fb0'], [1, '#122f63']]);
    grad('hGoma', true, [[0, '#050607'], [.2, '#2e3338'], [.36, '#5c636a'], [.5, '#2a2e33'], [1, '#040505']]);
    grad('hPorc', true, [[0, '#8b97a1'], [.07, '#c9d1d7'], [.2, '#ffffff'], [.42, '#f7f9fa'], [.7, '#e3e8ec'], [.9, '#b9c3cb'], [1, '#85919b']]);
    rad('hBola', { cx: .36, cy: .32, r: .72 }, [[0, '#ffffff', .4], [.3, '#f4f8fb', .08], [.78, '#dbe7ee', .08], [.93, '#86a3b6', .36], [1, '#243d50', .8]]);
    rad('hLuz', { cx: .5, cy: .5, r: .5 }, [[0, '#ffffff', .95], [.5, '#ffffff', .5], [1, '#ffffff', 0]]);
    rad('hFondo', { cx: .4, cy: .4, r: .7 }, [[0, '#ffffff', .5], [.6, '#dcebf2', .3], [1, '#8fb0c2', .5]]);
    d.insertAdjacentHTML('beforeend',
      '<filter id="hB" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation=".7"/></filter>' +
      '<filter id="hB2" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="2"/></filter>' +
      '<filter id="hB5" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="5"/></filter>' +
      '<filter id="hMate" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="1.6" numOctaves="2" seed="11"/><feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 .5 0"/><feComposite in2="SourceGraphic" operator="in"/></filter>');
    return d;
  };

  /* Sombra de una pieza de vidrio: tenue, con la mancha de luz que la atraviesa */
  function sombraVidrio(p, w, ry) {
    ry = ry || 8;
    el('ellipse', { cx: 10, cy: 3, rx: w / 2 + 10, ry: ry, fill: '#1f2e3a', opacity: .17, filter: 'url(#hB5)' }, p);
    el('ellipse', { cx: 0, cy: 1, rx: w / 2 - 2, ry: 2.2, fill: '#10181f', opacity: .3, filter: 'url(#zB1)' }, p);
    el('ellipse', { cx: w * .22, cy: 5, rx: w * .26, ry: ry * .45, fill: 'url(#hLuz)', opacity: .7 }, p);
  }
  function sombraMesa(p, w, op) {
    el('ellipse', { cx: 4, cy: 2, rx: w / 2 + 8, ry: 6, fill: '#1f2e3a', opacity: op == null ? .22 : op, filter: 'url(#zB3)' }, p);
    el('ellipse', { cx: 0, cy: 0, rx: w / 2, ry: 2, fill: '#10181f', opacity: .35, filter: 'url(#zB1)' }, p);
  }
  // franja de cilindro entre dos alturas (borde de arriba y de abajo: arcos delanteros)
  function banda(R, ry, y1, y2) { return 'M' + (-R) + ' ' + y1 + ' L' + (-R) + ' ' + y2 + ' A' + R + ' ' + ry + ' 0 0 0 ' + R + ' ' + y2 + ' L' + R + ' ' + y1 + ' A' + R + ' ' + ry + ' 0 0 1 ' + (-R) + ' ' + y1 + ' Z'; }
  function arco(R, ry, y, delante, f0, f1) {   // arco de elipse entre dos ángulos (0 = derecha, en grados, delante = y mayor)
    var a0 = f0 * Math.PI / 180, a1 = f1 * Math.PI / 180, s = delante ? 1 : -1;
    return 'M' + (R * Math.cos(a0)).toFixed(1) + ' ' + (y + s * ry * Math.sin(a0)).toFixed(1) + ' A' + R + ' ' + ry + ' 0 0 ' + (delante ? 1 : 0) + ' ' + (R * Math.cos(a1)).toFixed(1) + ' ' + (y + s * ry * Math.sin(a1)).toFixed(1);
  }
  // Boca de vidrio con su canto: anillo entre dos elipses, con brillo delante
  function canto(p, cx, y, R, ry, e) {
    var c = g(p, { transform: 'translate(' + cx + ',' + y + ')' }), ri = R - e, ryi = ry - e * ry / R * 1.5;
    el('path', { d: 'M' + (-R) + ' 0 A' + R + ' ' + ry + ' 0 1 0 ' + R + ' 0 A' + R + ' ' + ry + ' 0 1 0 ' + (-R) + ' 0 Z M' + (-ri) + ' 0 A' + ri + ' ' + ryi + ' 0 1 1 ' + ri + ' 0 A' + ri + ' ' + ryi + ' 0 1 1 ' + (-ri) + ' 0 Z', fill: 'url(#hCanto)', 'fill-rule': 'evenodd', stroke: BORDE, 'stroke-width': .9 }, c);
    el('path', { d: arco(R - e / 2, ry - e * ry / R * .75, 0, true, 105, 165), fill: 'none', stroke: '#fff', 'stroke-width': Math.max(1, e * .45), opacity: .95, 'stroke-linecap': 'round' }, c);
    el('path', { d: arco(R - e / 2, ry - e * ry / R * .75, 0, false, 20, 70), fill: 'none', stroke: '#fff', 'stroke-width': Math.max(.8, e * .3), opacity: .7, 'stroke-linecap': 'round' }, c);
    return c;
  }
  // Reflejo de ventana sobre un cilindro: franja vertical ancha y otra fina
  function reflejoCil(p, R, ry, y1, y2, op) {
    var a = function (x, y) { return x.toFixed(1) + ' ' + (y + ry * Math.sqrt(Math.max(0, 1 - x * x / (R * R)))).toFixed(1); };
    var x1 = -R * .86, x2 = -R * .68, x3 = -R * .62, x4 = -R * .58;
    el('path', { d: 'M' + a(x1, y1) + ' L' + a(x2, y1) + ' L' + a(x2, y2) + ' L' + a(x1, y2) + ' Z', fill: 'url(#hReflejo)', opacity: op || .9, filter: 'url(#hB)' }, p);
    el('path', { d: 'M' + a(x3, y1) + ' L' + a(x4, y1) + ' L' + a(x4, y2) + ' L' + a(x3, y2) + ' Z', fill: 'url(#hReflejo)', opacity: (op || .9) * .6 }, p);
    el('path', { d: 'M' + a(R * .7, y1) + ' L' + a(R * .8, y1) + ' L' + a(R * .8, y2) + ' L' + a(R * .7, y2) + ' Z', fill: 'url(#hReflejoS)', opacity: .7, filter: 'url(#hB)' }, p);
  }
  function clip(p, hacer) { var id = 'hClip' + (++n), cp = el('clipPath', { id: id }, el('defs', {}, p)); hacer(cp); return 'url(#' + id + ')'; }

  /* ── Cristalizador ─────────────────────────────────────────────────
     Ø 90 × 48 mm, pared recta gruesa, fondo plano y pico. o.liquido: px de
     altura; o.cristales: cristales de sulfato de cobre en el fondo. */
  K.cristalizador = function (p, o) {
    o = o || {}; var gg = g(p), R = 90, ry = 17, e = 5, yT = -96, yB = -ry, yS = yB - 7, Ri = R - e, ryi = ry - 1.4;
    sombraVidrio(gg, 2 * R, 10);
    // pared de atrás y fondo, vistos a través del vidrio
    el('path', { d: 'M' + (-R) + ' ' + yT + ' L' + (-R) + ' ' + yB + ' A' + R + ' ' + ry + ' 0 0 0 ' + R + ' ' + yB + ' L' + R + ' ' + yT + ' A' + R + ' ' + ry + ' 0 0 0 ' + (-R) + ' ' + yT + ' Z', fill: '#e9f2f6', opacity: .3 }, gg);
    el('ellipse', { cx: 0, cy: yB, rx: R - 1, ry: ry - .5, fill: 'url(#hFondo)', opacity: .55 }, gg);
    el('ellipse', { cx: 0, cy: yS, rx: Ri, ry: ryi, fill: '#f4fafc', opacity: .45, stroke: '#7f9db0', 'stroke-width': .7, 'stroke-opacity': .7 }, gg);
    el('path', { d: arco(Ri, ryi, yT + 4, false, 8, 172), fill: 'none', stroke: BORDE, 'stroke-width': .6, opacity: .35 }, gg);
    // contenido
    if (o.cristales) {   // prismas azules de CuSO4·5H2O, repartidos por el fondo (de atrás adelante)
      var sem = 7, rnd = function () { sem = (sem * 9301 + 49297) % 233280; return sem / 233280; }, cs = [];
      for (var i = 0; i < 26; i++) { var an = rnd() * 6.283, rr = Math.sqrt(rnd()) * .86; cs.push({ x: Math.cos(an) * rr * Ri, y: yS + Math.sin(an) * rr * ryi, s: 5 + rnd() * 8, a: (rnd() - .5) * 70, k: rnd() }); }
      cs.sort(function (a, b) { return a.y - b.y; });
      var cr = g(gg);
      cs.forEach(function (c) {
        var s = c.s, q = g(cr, { transform: 'translate(' + c.x.toFixed(1) + ',' + c.y.toFixed(1) + ') rotate(' + c.a.toFixed(0) + ') skewX(' + (c.k * 24 - 12).toFixed(0) + ')' });
        el('ellipse', { cx: 1, cy: 1, rx: s * 1.1, ry: 2, fill: '#0c2f66', opacity: .3 }, q);
        el('path', { d: 'M' + (-s) + ' 0 L' + (-s) + ' ' + (-s * .55) + ' L' + (-s * .35) + ' ' + (-s * .95) + ' L' + s + ' ' + (-s * .95) + ' L' + s + ' ' + (-s * .4) + ' L' + (s * .35) + ' 0 Z', fill: '#1556b8', stroke: '#0a316f', 'stroke-width': .6, 'stroke-linejoin': 'round' }, q);
        el('path', { d: 'M' + (-s) + ' ' + (-s * .55) + ' L' + (-s * .35) + ' ' + (-s * .95) + ' L' + s + ' ' + (-s * .95) + ' L' + (s * .35) + ' ' + (-s * .55) + ' Z', fill: '#5fb0ff' }, q);
        el('path', { d: 'M' + (-s) + ' ' + (-s * .55) + ' L' + (s * .35) + ' ' + (-s * .55) + ' L' + (s * .35) + ' 0 L' + (-s) + ' 0 Z', fill: '#2a7be0' }, q);
        el('path', { d: 'M' + (-s * .8) + ' ' + (-s * .62) + ' L' + (-s * .3) + ' ' + (-s * .88) + ' L' + (s * .2) + ' ' + (-s * .88), fill: 'none', stroke: '#d9efff', 'stroke-width': .9, opacity: .9 }, q);
      });
    }
    if (o.liquido) {
      var yl = yS - o.liquido, col = o.color || 'yCobre', agua = col === 'yAgua';
      el('path', { d: banda(Ri, ryi, yl, yS), fill: 'url(#' + col + ')', opacity: .62 }, gg);
      el('ellipse', { cx: 0, cy: yl, rx: Ri, ry: ryi, fill: agua ? '#d6eaf8' : '#7dbcf0', opacity: .5, stroke: agua ? '#4a7ea8' : '#1f5f9e', 'stroke-width': .8 }, gg);
      el('path', { d: arco(Ri - 3, ryi - 2, yl, true, 100, 160), fill: 'none', stroke: '#fff', 'stroke-width': 1.4, opacity: .7 }, gg);
      el('ellipse', { cx: -Ri * .3, cy: yl - 2, rx: Ri * .32, ry: ryi * .3, fill: '#fff', opacity: .3, filter: 'url(#hB2)' }, gg);
    }
    // fondo grueso: el canto del fondo recoge la luz
    el('path', { d: banda(R - .6, ry, yS, yB), fill: 'url(#hCanto)', opacity: .5 }, gg);
    el('path', { d: arco(R - 2, ry - 1, yB - 1.5, true, 30, 80), fill: 'none', stroke: '#fff', 'stroke-width': 1.8, opacity: .85, 'stroke-linecap': 'round' }, gg);
    el('path', { d: arco(R - 2, ry - 1, yB - 1.5, true, 110, 150), fill: 'none', stroke: '#fff', 'stroke-width': 1.1, opacity: .6, 'stroke-linecap': 'round' }, gg);
    el('path', { d: arco(Ri, ryi, yS, true, 4, 176), fill: 'none', stroke: BORDE, 'stroke-width': .7, opacity: .45 }, gg);
    // pared de delante
    var pared = banda(R, ry, yT, yB);
    el('path', { d: pared, fill: 'url(#hPared)', stroke: BORDE, 'stroke-width': 1.1, 'stroke-linejoin': 'round' }, gg);
    el('path', { d: 'M' + (-Ri) + ' ' + (yT + 6) + ' L' + (-Ri) + ' ' + (yS - 2) + ' M' + Ri + ' ' + (yT + 6) + ' L' + Ri + ' ' + (yS - 2), stroke: BORDE, 'stroke-width': .7, opacity: .3 }, gg);
    reflejoCil(gg, R, ry, yT + 10, yS - 12);
    // pico, a la izquierda
    el('path', { d: 'M' + (-R + 3) + ' ' + (yT - 6) + ' Q' + (-R - 14) + ' ' + (yT - 5) + ' ' + (-R - 17) + ' ' + (yT + 1) + ' Q' + (-R - 12) + ' ' + (yT + 7) + ' ' + (-R + 1) + ' ' + (yT + 10) + ' Z', fill: 'url(#hCanto)', opacity: .9, stroke: BORDE, 'stroke-width': .9, 'stroke-linejoin': 'round' }, gg);
    el('path', { d: 'M' + (-R - 12) + ' ' + (yT - 1) + ' Q' + (-R - 6) + ' ' + (yT - 3) + ' ' + (-R + 2) + ' ' + (yT - 3), fill: 'none', stroke: '#fff', 'stroke-width': 1.3, opacity: .9, 'stroke-linecap': 'round' }, gg);
    canto(gg, 0, yT, R, ry, e);
    return gg;
  };

  /* ── Vidrio de reloj ───────────────────────────────────────────────
     Casquete de vidrio de Ø 80 mm y 9 mm de flecha. o.soluto: g de sólido. */
  K.vidrioReloj = function (p, o) {
    o = o || {}; var gg = g(p), R = 80, ry = 14, f = 18, yT = -f - 2;
    el('ellipse', { cx: 8, cy: 2, rx: R * .55, ry: 5, fill: '#1f2e3a', opacity: .2, filter: 'url(#zB3)' }, gg);
    el('ellipse', { cx: 0, cy: 0, rx: 16, ry: 2, fill: '#10181f', opacity: .35, filter: 'url(#zB1)' }, gg);
    el('ellipse', { cx: R * .2, cy: 4, rx: R * .4, ry: 3.4, fill: 'url(#hLuz)', opacity: .8 }, gg);
    var cuenco = 'M' + (-R) + ' ' + yT + ' C' + (-R * .72) + ' ' + (yT + f * 1.25) + ' ' + (R * .72) + ' ' + (yT + f * 1.25) + ' ' + R + ' ' + yT;
    // interior (cara de arriba) y casquete
    el('ellipse', { cx: 0, cy: yT, rx: R, ry: ry, fill: 'url(#hFondo)', opacity: .55 }, gg);
    el('path', { d: cuenco + ' A' + R + ' ' + ry + ' 0 0 1 ' + (-R) + ' ' + yT + ' Z', fill: 'url(#hCanto)', opacity: .45 }, gg);
    el('path', { d: cuenco, fill: 'none', stroke: BORDE, 'stroke-width': 1.2, 'stroke-linecap': 'round' }, gg);
    if (o.soluto) {   // montoncito de sólido azul en el centro
      var w = 18 + o.soluto * 5, m = g(gg, { transform: 'translate(0,' + (yT + ry * .55) + ')' });
      el('ellipse', { cx: 2, cy: 2, rx: w + 3, ry: 5, fill: '#0c2f66', opacity: .25, filter: 'url(#hB)' }, m);
      el('path', { d: 'M' + (-w) + ' 2 Q' + (-w * .6) + ' ' + (-w * .5) + ' ' + (-w * .1) + ' ' + (-w * .58) + ' Q' + (w * .55) + ' ' + (-w * .52) + ' ' + w + ' 2 Q0 9 ' + (-w) + ' 2 Z', fill: o.color || '#2a7be0', stroke: '#0f418c', 'stroke-width': .6 }, m);
      el('path', { d: 'M' + (-w) + ' 2 Q' + (-w * .6) + ' ' + (-w * .5) + ' ' + (-w * .1) + ' ' + (-w * .58) + ' Q' + (w * .55) + ' ' + (-w * .52) + ' ' + w + ' 2 Q0 9 ' + (-w) + ' 2 Z', fill: '#fff', filter: 'url(#hMate)', opacity: .55 }, m);
      el('path', { d: 'M' + (-w * .6) + ' ' + (-w * .1) + ' Q' + (-w * .4) + ' ' + (-w * .42) + ' ' + (-w * .05) + ' ' + (-w * .48), fill: 'none', stroke: '#9fd0ff', 'stroke-width': 2, opacity: .8, 'stroke-linecap': 'round' }, m);
    }
    // canto y brillos
    canto(gg, 0, yT, R, ry, 3);
    el('path', { d: arco(R * .78, ry * .62, yT + 1, true, 108, 160), fill: 'none', stroke: '#fff', 'stroke-width': 3.4, opacity: .8, 'stroke-linecap': 'round', filter: 'url(#hB)' }, gg);
    el('path', { d: arco(R * .6, ry * .4, yT + 2, false, 30, 80), fill: 'none', stroke: '#fff', 'stroke-width': 1.6, opacity: .55, 'stroke-linecap': 'round' }, gg);
    el('path', { d: 'M' + (-R * .7) + ' ' + (yT + f * .62) + ' Q' + (-R * .35) + ' ' + (yT + f * .9) + ' ' + (-R * .05) + ' ' + (yT + f * .93), fill: 'none', stroke: '#fff', 'stroke-width': 1.4, opacity: .8, 'stroke-linecap': 'round' }, gg);
    gg._yT = yT; return gg;
  };

  /* ── Embudo de vidrio con vástago ──────────────────────────────────
     Cono de 60° y Ø 75 mm de boca, con vástago de 75 mm. Origen: el
     vértice del cono (el vástago baja hacia y positivo). o.papel: con el papel
     de filtro plegado dentro. */
  K.embudo = function (p, o) {
    o = o || {}; var gg = g(p), R = 75, hc = 128, ry = 14, rs = 6.5, L = o.vastago || 150, yT = -hc, e = 3.6;
    var lado = 'M' + (-R) + ' ' + yT + ' L' + (-rs) + ' -2 L' + (-rs) + ' ' + (L - 11) + ' L' + rs + ' ' + L + ' L' + rs + ' -2 L' + R + ' ' + yT;
    el('path', { d: lado + ' A' + R + ' ' + ry + ' 0 0 0 ' + (-R) + ' ' + yT + ' Z', fill: '#e9f2f6', opacity: .32 }, gg);
    el('path', { d: arco(R - e, ry - 1, yT + 3, false, 6, 174), fill: 'none', stroke: BORDE, 'stroke-width': .6, opacity: .35 }, gg);
    if (o.papel) {   // cono de papel: tres capas a un lado, una al otro
      var rp = R - 9, yp = yT + 12, ryp = ry - 2.4;
      el('path', { d: 'M' + (-rp) + ' ' + yp + ' L-2 -8 L2 -8 L' + rp + ' ' + yp + ' A' + rp + ' ' + ryp + ' 0 0 0 ' + (-rp) + ' ' + yp + ' Z', fill: 'url(#hPapelIn)' }, gg);
      el('path', { d: 'M' + (-rp) + ' ' + yp + ' L-2 -8 L2 -8 L' + rp + ' ' + yp + ' A' + rp + ' ' + ryp + ' 0 0 1 ' + (-rp) + ' ' + yp + ' Z', fill: 'url(#hPapel)', stroke: '#b9b29d', 'stroke-width': .7, 'stroke-linejoin': 'round' }, gg);
      el('path', { d: 'M' + (rp * .28) + ' ' + (yp + ryp * .96) + ' L1 -8 M' + (rp * .36) + ' ' + (yp + ryp * .93) + ' L1.6 -8', fill: 'none', stroke: '#a59e88', 'stroke-width': .7, opacity: .8 }, gg);
      el('path', { d: 'M' + (rp * .28) + ' ' + (yp + ryp * .96) + ' L1 -8 L2 -8 L' + rp + ' ' + yp + ' A' + rp + ' ' + ryp + ' 0 0 1 ' + (rp * .28) + ' ' + (yp + ryp * .96) + ' Z', fill: '#8d8672', opacity: .16 }, gg);
      el('path', { d: 'M' + (-rp) + ' ' + yp + ' L-2 -8 L2 -8 L' + rp + ' ' + yp + ' A' + rp + ' ' + ryp + ' 0 0 1 ' + (-rp) + ' ' + yp + ' Z', fill: '#fff', filter: 'url(#hMate)', opacity: .5 }, gg);
    }
    // vidrio de delante
    el('path', { d: lado + ' A' + R + ' ' + ry + ' 0 0 1 ' + (-R) + ' ' + yT + ' Z', fill: 'url(#hPared)', stroke: BORDE, 'stroke-width': 1.1, 'stroke-linejoin': 'round' }, gg);
    el('path', { d: 'M' + (-R + 4.5) + ' ' + (yT + 5) + ' L' + (-rs + 2.2) + ' -1 L' + (-rs + 2.2) + ' ' + (L - 10) + ' M' + (R - 4.5) + ' ' + (yT + 5) + ' L' + (rs - 2.2) + ' -1 L' + (rs - 2.2) + ' ' + (L - 4), fill: 'none', stroke: BORDE, 'stroke-width': .6, opacity: .4 }, gg);
    // reflejos a lo largo del cono y del vástago
    el('path', { d: 'M' + (-R + 12) + ' ' + (yT + 16) + ' L' + (-R + 28) + ' ' + (yT + 17) + ' L' + (-rs + 6) + ' -12 L' + (-rs + 1.5) + ' -12 Z', fill: 'url(#hReflejo)', opacity: .85, filter: 'url(#hB)' }, gg);
    el('path', { d: 'M' + (R - 22) + ' ' + (yT + 17) + ' L' + (R - 15) + ' ' + (yT + 16) + ' L' + (rs - 1) + ' -12 L' + (rs - 2.4) + ' -12 Z', fill: '#fff', opacity: .4 }, gg);
    el('rect', { x: -rs + 1.6, y: 2, width: 1.7, height: L - 18, rx: .8, fill: '#fff', opacity: .9 }, gg);
    canto(gg, 0, yT, R, ry, e);
    gg._R = R; gg._yT = yT; gg._L = L; return gg;
  };

  /* ── Matraz de fondo redondo de 250 mL ─────────────────────────────
     Bola de Ø 85 mm y cuello esmerilado, apoyado en su aro de corcho.
     Origen: centro de la base del aro (o del punto de apoyo, sin aro). */
  K.matrazRedondo = function (p, o) {
    o = o || {}; var gg = g(p), R = 85, rc = 15, hc = 120, aro = o.aro !== false, yA = aro ? -22 : 0;
    var cy = yA - R, yTop = cy - R - hc + 14, a = Math.asin(rc / R), yJ = cy - R * Math.cos(a);
    if (aro) {
      sombraMesa(gg, 126);
      el('ellipse', { cx: 0, cy: -16, rx: 62, ry: 12, fill: '#6f4720' }, gg);
      el('ellipse', { cx: 0, cy: -15, rx: 44, ry: 8, fill: '#3d2710', opacity: .8 }, gg);
    } else sombraVidrio(gg, 60, 6);
    var perfil = 'M' + (-rc) + ' ' + yTop + ' L' + (-rc) + ' ' + (yJ - 6) + ' Q' + (-rc) + ' ' + yJ + ' ' + (-rc - 5) + ' ' + (yJ + 3) + ' A' + R + ' ' + R + ' 0 1 0 ' + (rc + 5) + ' ' + (yJ + 3) + ' Q' + rc + ' ' + yJ + ' ' + rc + ' ' + (yJ - 6) + ' L' + rc + ' ' + yTop;
    el('path', { d: perfil + ' Z', fill: '#eaf3f7', opacity: .34 }, gg);
    var cb = clip(gg, function (cp) { el('circle', { cx: 0, cy: cy, r: R - 2.5 }, cp); });
    if (o.liquido) {   // fracción de la bola llena (0-1)
      var h = 2 * R * Math.min(.92, o.liquido), yl = cy + R - h, xl = Math.sqrt(Math.max(0, R * R - (yl - cy) * (yl - cy))) - 3;
      el('rect', { x: -R, y: yl, width: 2 * R, height: h, fill: 'url(#' + (o.color || 'yAgua') + ')', 'clip-path': cb }, gg);
      el('ellipse', { cx: 0, cy: yl, rx: xl, ry: xl * .17, fill: '#dbeefb', opacity: .75, stroke: '#4a7ea8', 'stroke-width': .8 }, gg);
      el('path', { d: arco(xl - 3, xl * .17 - 2, yl, true, 100, 160), fill: 'none', stroke: '#fff', 'stroke-width': 1.3, opacity: .8 }, gg);
    }
    // la mesa y el corcho se reflejan en la parte baja de la bola
    el('ellipse', { cx: 0, cy: cy + R * .86, rx: R * .7, ry: R * .22, fill: aro ? '#b78049' : '#9fb0bd', opacity: aro ? .13 : .2, filter: 'url(#hB5)', 'clip-path': cb }, gg);
    el('circle', { cx: 0, cy: cy, r: R, fill: 'url(#hBola)' }, gg);
    el('rect', { x: -rc, y: yTop, width: 2 * rc, height: yJ - yTop - 3, fill: 'url(#hPared)' }, gg);
    el('path', { d: perfil, fill: 'none', stroke: BORDE, 'stroke-width': 1.2, 'stroke-linejoin': 'round' }, gg);
    el('circle', { cx: 0, cy: cy, r: R - 3.5, fill: 'none', stroke: BORDE, 'stroke-width': .6, opacity: .22 }, gg);
    // esmerilado del cuello (junta normalizada)
    el('rect', { x: -rc + .6, y: yTop + 4, width: 2 * rc - 1.2, height: 46, fill: 'url(#hEsmeril)', opacity: .8 }, gg);
    el('rect', { x: -rc + .6, y: yTop + 4, width: 2 * rc - 1.2, height: 46, fill: '#fff', filter: 'url(#hMate)', opacity: .7 }, gg);
    canto(gg, 0, yTop, rc + 2.5, 4.6, 3);
    el('path', { d: 'M' + (-rc - 2.5) + ' ' + yTop + ' l0 5 Q0 ' + (yTop + 11) + ' ' + (rc + 2.5) + ' ' + (yTop + 5) + ' l0 -5', fill: 'none', stroke: BORDE, 'stroke-width': .9 }, gg);
    // reflejo de la ventana (con su travesaño) y luz de contra
    var rv = g(gg, { filter: 'url(#hB)' });
    el('path', { d: 'M' + (-R * .7) + ' ' + (cy - R * .3) + ' Q' + (-R * .62) + ' ' + (cy - R * .66) + ' ' + (-R * .2) + ' ' + (cy - R * .84) + ' L' + (-R * .13) + ' ' + (cy - R * .6) + ' Q' + (-R * .44) + ' ' + (cy - R * .5) + ' ' + (-R * .5) + ' ' + (cy - R * .2) + ' Z', fill: '#fff', opacity: .82 }, rv);
    el('path', { d: 'M' + (-R * .62) + ' ' + (cy - R * .54) + ' L' + (-R * .36) + ' ' + (cy - R * .44), stroke: '#c9dbe6', 'stroke-width': 2.2, opacity: .9 }, rv);
    el('path', { d: 'M' + (R * .74) + ' ' + (cy + R * .26) + ' A' + R * .8 + ' ' + R * .8 + ' 0 0 1 ' + (R * .3) + ' ' + (cy + R * .73), fill: 'none', stroke: '#fff', 'stroke-width': 3, opacity: .5, 'stroke-linecap': 'round', filter: 'url(#hB)' }, gg);
    el('rect', { x: -rc + 4, y: yTop + 54, width: 3, height: yJ - yTop - 62, rx: 1.5, fill: '#fff', opacity: .85 }, gg);
    // marca esmaltada
    el('rect', { x: -30, y: cy - 6, width: 60, height: 40, rx: 4, fill: '#fff', opacity: .0 }, gg);
    txt(gg, 0, cy + 12, '250 mL', { 'font-size': 13, 'font-weight': 700, fill: AZUL, 'text-anchor': 'middle', opacity: .85 });
    txt(gg, 0, cy + 27, 'NS 29/32', { 'font-size': 8.5, 'font-weight': 600, fill: AZUL, 'text-anchor': 'middle', opacity: .7 });
    if (aro) {   // mitad delantera del aro de corcho
      var d = 'M-62 -16 A62 12 0 0 0 62 -16 L62 -5 A62 12 0 0 1 -62 -5 Z';
      el('path', { d: d, fill: 'url(#yCorcho)', stroke: '#5f3c18', 'stroke-width': .8 }, gg);
      el('path', { d: d, fill: '#000', filter: 'url(#zGrano)', opacity: .8 }, gg);
      el('path', { d: d, fill: '#3d2710', filter: 'url(#yRugoso)', opacity: .7 }, gg);
      el('path', { d: 'M-57 -13 A60 11 0 0 0 -8 -4.6', fill: 'none', stroke: '#f3d2a6', 'stroke-width': 1.5, opacity: .75 }, gg);
    }
    gg._cuello = { y: yTop, r: rc }; gg._cy = cy; return gg;
  };

  /* ── Embudo de decantación de 250 mL ───────────────────────────────
     Cuerpo de pera, tapón de vidrio esmerilado, llave de PTFE y vástago.
     Origen: punta del vástago. o.fases: de abajo arriba, alturas en px. */
  K.embudoDecantacion = function (p, o) {
    o = o || {}; var gg = g(p), yV = -160, yLl = yV - 34, yB = yLl - 26, yT = yB - 300, rT = 14, W = 90;
    var ext = 'M' + (-rT) + ' ' + (yT + 40) + ' C' + (-rT) + ' ' + (yT + 70) + ' ' + (-W) + ' ' + (yT + 90) + ' ' + (-W) + ' ' + (yT + 150) +
      ' C' + (-W) + ' ' + (yT + 210) + ' -14 ' + (yB - 20) + ' -7 ' + yB + ' L7 ' + yB + ' C14 ' + (yB - 20) + ' ' + W + ' ' + (yT + 210) + ' ' + W + ' ' + (yT + 150) +
      ' C' + W + ' ' + (yT + 90) + ' ' + rT + ' ' + (yT + 70) + ' ' + rT + ' ' + (yT + 40) + ' L' + rT + ' ' + yT + ' L' + (-rT) + ' ' + yT + ' Z';
    var cp = clip(gg, function (c) { el('path', { d: ext }, c); });
    el('path', { d: ext, fill: '#eaf3f7', opacity: .34 }, gg);
    // ancho interior de la pera a una altura (para las superficies de los líquidos)
    var ancho = function (y) { var t = (yB - y) / (yB - (yT + 150)); return t >= 1 ? W - 3 : Math.max(6, (W - 3) * Math.pow(t, .78)); };
    var fases = o.fases || [], y = yB, lg = g(gg, { 'clip-path': cp });
    fases.forEach(function (f) { el('rect', { x: -W, y: y - f.h, width: 2 * W, height: f.h + 1, fill: 'url(#' + f.color + ')' }, lg); y -= f.h; });
    y = yB;
    fases.forEach(function (f, i) {
      y -= f.h; var w = ancho(y), ac = f.color === 'yAceite', ult = i === fases.length - 1;
      el('ellipse', { cx: 0, cy: y, rx: w, ry: w * .13, fill: ult ? (ac ? '#fbe9a4' : '#dbeefb') : '#cfe6f7', opacity: ult ? .75 : .5, stroke: ac ? '#8a6408' : '#2b5a85', 'stroke-width': .9 }, lg);
      el('path', { d: arco(w - 3, w * .13 - 1.4, y, true, 100, 160), fill: 'none', stroke: '#fff', 'stroke-width': 1.3, opacity: .75 }, lg);
    });
    el('path', { d: ext, fill: 'url(#hPared)' }, gg);
    el('ellipse', { cx: 0, cy: yT + 160, rx: W, ry: 130, fill: 'url(#hBola)', opacity: .75, 'clip-path': cp }, gg);
    el('path', { d: ext, fill: 'none', stroke: BORDE, 'stroke-width': 1.2, 'stroke-linejoin': 'round' }, gg);
    // reflejo de ventana en el hombro y brillo largo del cono
    var rv = g(gg, { filter: 'url(#hB)' });
    el('path', { d: 'M' + (-W + 13) + ' ' + (yT + 150) + ' Q' + (-W + 12) + ' ' + (yT + 104) + ' ' + (-W + 44) + ' ' + (yT + 84) + ' L' + (-W + 52) + ' ' + (yT + 100) + ' Q' + (-W + 31) + ' ' + (yT + 116) + ' ' + (-W + 31) + ' ' + (yT + 150) + ' Z', fill: '#fff', opacity: .82 }, rv);
    el('path', { d: 'M' + (-W + 16) + ' ' + (yT + 124) + ' L' + (-W + 36) + ' ' + (yT + 130), stroke: '#c9dbe6', 'stroke-width': 2, opacity: .9 }, rv);
    el('path', { d: 'M' + (-W + 15) + ' ' + (yT + 166) + ' C' + (-W + 16) + ' ' + (yT + 206) + ' -48 ' + (yT + 236) + ' -24 ' + (yT + 272), fill: 'none', stroke: '#fff', 'stroke-width': 3.4, opacity: .7, 'stroke-linecap': 'round' }, rv);
    el('path', { d: 'M' + (W - 14) + ' ' + (yT + 130) + ' C' + (W - 12) + ' ' + (yT + 196) + ' 46 ' + (yT + 232) + ' 22 ' + (yT + 270), fill: 'none', stroke: '#fff', 'stroke-width': 2, opacity: .4, 'stroke-linecap': 'round' }, rv);
    // vástago, con la punta biselada
    el('path', { d: 'M-5 ' + (yLl + 2) + ' L-5 -9 L5 0 L5 ' + (yLl + 2) + ' Z', fill: 'url(#hPared)', stroke: BORDE, 'stroke-width': .9, 'stroke-linejoin': 'round' }, gg);
    el('rect', { x: -3.2, y: yLl + 8, width: 1.5, height: -yLl - 22, fill: '#fff', opacity: .9 }, gg);
    // llave: casquillo de vidrio, macho de PTFE con su tuerca y mando azul
    var ll = g(gg, { transform: 'translate(0,' + (yLl - 10) + ')' });
    el('path', { d: 'M-7 -18 L-7 -13 Q-19 -12 -19 -6 L-19 6 Q-19 12 -7 13 L-7 14 L7 14 L7 13 Q19 12 19 6 L19 -6 Q19 -12 7 -13 L7 -18 Z', fill: 'url(#hPared)', stroke: BORDE, 'stroke-width': 1 }, ll);
    el('path', { d: 'M-34 -6 L26 -8 L26 8 L-34 6 Z', fill: 'url(#hPTFE)', stroke: '#8d958f', 'stroke-width': .8, 'stroke-linejoin': 'round' }, ll);
    el('rect', { x: -44, y: -9, width: 11, height: 18, rx: 2, fill: 'url(#hPTFE)', stroke: '#8d958f', 'stroke-width': .8 }, ll);
    for (var k = 0; k < 4; k++) el('line', { x1: -42 + k * 2.6, y1: -8, x2: -42 + k * 2.6, y2: 8, stroke: '#9aa29c', 'stroke-width': .6 }, ll);
    el('path', { d: 'M-32 -3.6 L24 -5', stroke: '#fff', 'stroke-width': 1.6, opacity: .95 }, ll);
    el('circle', { cx: 0, cy: 0, r: 3, fill: o.abierta ? '#9cc6e8' : '#dfe3e0', stroke: '#8d958f', 'stroke-width': .6 }, ll);
    el('rect', { x: 26, y: -11, width: 9, height: 22, rx: 2, fill: 'url(#hMando)', stroke: '#122f63', 'stroke-width': .7 }, ll);
    if (o.abierta) el('rect', { x: 35, y: -6.5, width: 34, height: 13, rx: 6.5, fill: '#2f5fb0', stroke: '#122f63', 'stroke-width': .7 }, ll);
    else el('rect', { x: 35, y: -22, width: 11, height: 44, rx: 5.5, fill: 'url(#hMando)', stroke: '#122f63', 'stroke-width': .7 }, ll);
    el('path', { d: o.abierta ? 'M40 -3 L64 -3' : 'M38.4 -17 L38.4 16', stroke: '#a9c6f2', 'stroke-width': 1.8, 'stroke-linecap': 'round', opacity: .9 }, ll);
    // cuello esmerilado y tapón de vidrio hueco
    el('rect', { x: -rT + .6, y: yT + 2, width: 2 * rT - 1.2, height: 34, fill: 'url(#hEsmeril)', opacity: .85 }, gg);
    el('rect', { x: -rT + .6, y: yT + 2, width: 2 * rT - 1.2, height: 34, fill: '#fff', filter: 'url(#hMate)', opacity: .7 }, gg);
    el('path', { d: 'M' + (-rT - 3) + ' ' + (yT + 3) + ' L' + (-rT - 3) + ' ' + (yT - 2) + ' L' + (rT + 3) + ' ' + (yT - 2) + ' L' + (rT + 3) + ' ' + (yT + 3) + ' Z', fill: 'url(#hCanto)', stroke: BORDE, 'stroke-width': .9 }, gg);
    el('path', { d: 'M' + (-rT + 2) + ' ' + (yT - 2) + ' L' + (-rT + 3) + ' ' + (yT - 14) + ' Q-24 ' + (yT - 16) + ' -24 ' + (yT - 24) + ' Q-24 ' + (yT - 34) + ' -14 ' + (yT - 36) + ' L14 ' + (yT - 36) + ' Q24 ' + (yT - 34) + ' 24 ' + (yT - 24) + ' Q24 ' + (yT - 16) + ' ' + (rT - 3) + ' ' + (yT - 14) + ' L' + (rT - 2) + ' ' + (yT - 2) + ' Z', fill: 'url(#hPared)', stroke: BORDE, 'stroke-width': 1, 'stroke-linejoin': 'round' }, gg);
    el('path', { d: 'M-18 ' + (yT - 30) + ' Q-10 ' + (yT - 33) + ' 4 ' + (yT - 33), fill: 'none', stroke: '#fff', 'stroke-width': 2.2, opacity: .9, 'stroke-linecap': 'round' }, gg);
    el('ellipse', { cx: 0, cy: yT - 25, rx: 15, ry: 5, fill: '#fff', opacity: .25 }, gg);
    txt(gg, 34, yT + 152, '250 mL', { 'font-size': 12, 'font-weight': 700, fill: AZUL, 'text-anchor': 'middle', opacity: .8 });
    gg._yB = yB; gg._yT = yT; gg._W = W; return gg;
  };

  /* ── Embudo Büchner sobre kitasato ──────────────────────────────────
     Kitasato de 500 mL (vidrio grueso, oliva lateral con goma de vacío) y
     Büchner de porcelana de Ø 70 mm con su placa perforada y papel. */
  K.buchnerKitasato = function (p, o) {
    o = o || {}; var gg = g(p), R = 105, H = 350, rn = 24, yC = -H + 76, yTop = -H, e = 6;
    sombraVidrio(gg, 2 * R, 10);
    var cuerpo = function (R, rn, y0, yC, yTop, q) { return 'M' + (-R) + ' ' + (y0 - 12) + ' Q' + (-R) + ' ' + y0 + ' ' + (-R + 12) + ' ' + y0 + ' L' + (R - 12) + ' ' + y0 + ' Q' + R + ' ' + y0 + ' ' + R + ' ' + (y0 - 12) + ' Q' + R + ' ' + (y0 - 22) + ' ' + (R - 5) + ' ' + (y0 - 32) + ' L' + (rn + q) + ' ' + yC + ' L' + rn + ' ' + yTop + ' L' + (-rn) + ' ' + yTop + ' L' + (-rn - q) + ' ' + yC + ' L' + (-R + 5) + ' ' + (y0 - 32) + ' Q' + (-R) + ' ' + (y0 - 22) + ' ' + (-R) + ' ' + (y0 - 12) + ' Z'; };
    var ext = cuerpo(R, rn, 0, yC, yTop, 3), inte = cuerpo(R - e, rn - 4, -9, yC + 4, yTop, 2);
    el('path', { d: ext, fill: '#e9f2f6', opacity: .36 }, gg);
    if (o.filtrado) {   // líquido filtrado en el fondo
      var hf = 50, xf = (R - e) - (R - e - rn) * (hf - 22) / (H - 76 - 32) - 6, cl = clip(gg, function (c) { el('path', { d: inte }, c); });
      el('rect', { x: -R, y: -9 - hf, width: 2 * R, height: hf + 2, fill: 'url(#yAgua)', opacity: .85, 'clip-path': cl }, gg);
      el('ellipse', { cx: 0, cy: -9 - hf, rx: xf, ry: 7, fill: '#dbeefb', opacity: .7, stroke: '#4a7ea8', 'stroke-width': .8 }, gg);
      el('path', { d: arco(xf - 3, 5.5, -9 - hf, true, 100, 160), fill: 'none', stroke: '#fff', 'stroke-width': 1.3, opacity: .8 }, gg);
      // gotas que caen del vástago
      el('path', { d: 'M0 ' + (yTop + 86) + ' q-3 7 0 10 q3 -3 0 -10 Z M0 ' + (yTop + 150) + ' q-3 7 0 10 q3 -3 0 -10 Z', fill: '#8fbfe6', stroke: '#4a7ea8', 'stroke-width': .5 }, gg);
    }
    // pared gruesa: canto verde entre el perfil de fuera y el de dentro
    el('path', { d: ext + ' ' + inte, 'fill-rule': 'evenodd', fill: 'url(#hCanto)', opacity: .5 }, gg);
    el('path', { d: ext, fill: 'url(#hPared)', stroke: BORDE, 'stroke-width': 1.3, 'stroke-linejoin': 'round' }, gg);
    el('path', { d: inte, fill: 'none', stroke: BORDE, 'stroke-width': .7, opacity: .4 }, gg);
    el('path', { d: 'M' + (-R + 16) + ' -4.5 L' + (R - 30) + ' -4.5', stroke: '#fff', 'stroke-width': 2, opacity: .85, 'stroke-linecap': 'round' }, gg);
    // reflejos a lo largo del cono
    var px = function (y, d) { return -(R - 5) + (R - 5 - rn - 3) * (-32 - y) / (-32 - yC) + d; };
    el('path', { d: 'M' + px(-40, 12) + ' -40 L' + px(-40, 28) + ' -40 L' + px(yC + 10, 11) + ' ' + (yC + 10) + ' L' + px(yC + 10, 5) + ' ' + (yC + 10) + ' Z', fill: 'url(#hReflejo)', opacity: .85, filter: 'url(#hB)', transform: 'scale(1,1)' }, gg);
    el('path', { d: 'M' + px(-40, 33) + ' -40 L' + px(-40, 37) + ' -40 L' + px(yC + 10, 14) + ' ' + (yC + 10) + ' L' + px(yC + 10, 13) + ' ' + (yC + 10) + ' Z', fill: '#fff', opacity: .5 }, gg);
    el('path', { d: 'M' + (-px(-40, 14)) + ' -40 L' + (-px(-40, 22)) + ' -40 L' + (-px(yC + 10, 8)) + ' ' + (yC + 10) + ' L' + (-px(yC + 10, 5)) + ' ' + (yC + 10) + ' Z', fill: '#fff', opacity: .3, filter: 'url(#hB)' }, gg);
    // marcas esmaltadas
    [[60, '100'], [108, '200'], [150, '300']].forEach(function (m) {
      var y = -m[0], x = -px(y, 0);
      el('line', { x1: x - 34, y1: y, x2: x - 12, y2: y, stroke: AZUL, 'stroke-width': 1.3, opacity: .7 }, gg);
      txt(gg, x - 38, y + 3.2, m[1], { 'font-size': 9, 'font-weight': 700, fill: AZUL, 'text-anchor': 'end', opacity: .75 });
    });
    txt(gg, -18, -34, '500 mL', { 'font-size': 10, 'font-weight': 700, fill: AZUL, 'text-anchor': 'middle', opacity: .75, 'letter-spacing': .6 });
    // oliva lateral estriada y goma de vacío
    var yO = yTop + 38, x0 = rn + 1;
    el('path', { d: 'M' + x0 + ' ' + (yO - 9) + ' L' + (x0 + 14) + ' ' + (yO - 8) + ' l6 -3 l5 3 l6 -3 l5 3 l6 -3 l5 3 l4 0 l0 14 l-4 0 l-5 3 l-6 -3 l-5 3 l-6 -3 l-5 3 l-6 -3 L' + x0 + ' ' + (yO + 9) + ' Z', fill: 'url(#hPared)', stroke: BORDE, 'stroke-width': 1, 'stroke-linejoin': 'round' }, gg);
    el('path', { d: 'M' + (x0 + 2) + ' ' + (yO - 5) + ' L' + (x0 + 50) + ' ' + (yO - 4), stroke: '#fff', 'stroke-width': 1.4, opacity: .8 }, gg);
    var goma = 'M' + (x0 + 30) + ' ' + yO + ' C' + (x0 + 104) + ' ' + yO + ' ' + (x0 + 118) + ' ' + (yO + 60) + ' ' + (x0 + 120) + ' ' + (yO + 150);
    el('path', { d: goma, fill: 'none', stroke: '#050607', 'stroke-width': 25, 'stroke-linecap': 'round' }, gg);
    el('path', { d: goma, fill: 'none', stroke: '#24282c', 'stroke-width': 22, 'stroke-linecap': 'round' }, gg);
    el('path', { d: 'M' + (x0 + 32) + ' ' + (yO - 6) + ' C' + (x0 + 98) + ' ' + (yO - 6) + ' ' + (x0 + 112) + ' ' + (yO + 52) + ' ' + (x0 + 114) + ' ' + (yO + 140), fill: 'none', stroke: '#7c858d', 'stroke-width': 3.2, opacity: .75, 'stroke-linecap': 'round', filter: 'url(#hB)' }, gg);
    el('path', { d: 'M' + (x0 + 40) + ' ' + (yO + 8) + ' C' + (x0 + 92) + ' ' + (yO + 10) + ' ' + (x0 + 106) + ' ' + (yO + 60) + ' ' + (x0 + 108) + ' ' + (yO + 146), fill: 'none', stroke: '#000', 'stroke-width': 3, opacity: .45, 'stroke-linecap': 'round', filter: 'url(#hB)' }, gg);
    el('ellipse', { cx: x0 + 30, cy: yO, rx: 3.5, ry: 12.5, fill: '#33383d', stroke: '#050607', 'stroke-width': .8 }, gg);
    // vástago del Büchner dentro del kitasato (punta biselada)
    var yJ = yTop - 2;
    el('path', { d: 'M-7 ' + (yJ + 6) + ' L-7 ' + (yJ + 74) + ' L7 ' + (yJ + 64) + ' L7 ' + (yJ + 6) + ' Z', fill: 'url(#hPorc)', stroke: '#8f9ba4', 'stroke-width': .8, opacity: .92 }, gg);
    canto(gg, 0, yTop, rn + 3, 5.5, 5);
    // cono de goma (junta)
    el('path', { d: 'M' + (-rn - 7) + ' ' + (yJ - 30) + ' L' + (rn + 7) + ' ' + (yJ - 30) + ' L' + (rn - 4) + ' ' + (yJ + 14) + ' Q0 ' + (yJ + 19) + ' ' + (-rn + 4) + ' ' + (yJ + 14) + ' Z', fill: 'url(#hGoma)', stroke: '#050607', 'stroke-width': .8 }, gg);
    el('ellipse', { cx: 0, cy: yJ - 30, rx: rn + 7, ry: 5, fill: '#33383d', stroke: '#050607', 'stroke-width': .8 }, gg);
    el('path', { d: arco(rn + 5, 3.6, yJ - 30, true, 100, 160), fill: 'none', stroke: '#9aa3ab', 'stroke-width': 1.2, opacity: .8 }, gg);
    // Büchner de porcelana: vástago, cono corto y cilindro de Ø 70 mm
    var yb = yJ - 30, Rb = 74, hb = 86, ytb = yb - 30 - hb, ryb = 14;
    var bu = 'M-9 ' + (yb + 2) + ' L-9 ' + (yb - 8) + ' Q' + (-Rb + 2) + ' ' + (yb - 10) + ' ' + (-Rb) + ' ' + (yb - 34) + ' L' + (-Rb) + ' ' + ytb + ' A' + Rb + ' ' + ryb + ' 0 0 0 ' + Rb + ' ' + ytb + ' L' + Rb + ' ' + (yb - 34) + ' Q' + (Rb - 2) + ' ' + (yb - 10) + ' 9 ' + (yb - 8) + ' L9 ' + (yb + 2) + ' Z';
    el('path', { d: bu, fill: 'url(#hPorc)', stroke: '#7f8b95', 'stroke-width': .9, 'stroke-linejoin': 'round' }, gg);
    el('path', { d: 'M' + (-Rb) + ' ' + (yb - 34) + ' Q' + (-Rb + 2) + ' ' + (yb - 10) + ' -9 ' + (yb - 8) + ' L9 ' + (yb - 8) + ' Q' + (Rb - 2) + ' ' + (yb - 10) + ' ' + Rb + ' ' + (yb - 34) + ' Q0 ' + (yb - 14) + ' ' + (-Rb) + ' ' + (yb - 34) + ' Z', fill: '#5c6973', opacity: .22 }, gg);
    // interior: pared de dentro, placa perforada, papel y sólido
    el('ellipse', { cx: 0, cy: ytb, rx: Rb, ry: ryb, fill: '#f8fafb', stroke: '#7f8b95', 'stroke-width': .9 }, gg);
    var ci = clip(gg, function (c) { el('ellipse', { cx: 0, cy: ytb, rx: Rb - 5, ry: ryb - 2.4 }, c); }), dentro = g(gg, { 'clip-path': ci });
    el('rect', { x: -Rb, y: ytb - ryb, width: 2 * Rb, height: 2 * ryb, fill: '#c3ccd3' }, dentro);
    el('ellipse', { cx: 0, cy: ytb + 9, rx: Rb - 7, ry: ryb - 3, fill: '#eef1f3', stroke: '#9aa5ad', 'stroke-width': .7 }, dentro);
    if (o.solido) {
      el('ellipse', { cx: 0, cy: ytb + 9, rx: Rb - 9, ry: ryb - 4, fill: '#fdfcf7', stroke: '#c9c3b2', 'stroke-width': .6 }, dentro);
      el('ellipse', { cx: 2, cy: ytb + 10, rx: Rb - 20, ry: ryb - 6.5, fill: '#3d8fe0', stroke: '#1b5f9e', 'stroke-width': .6 }, dentro);
      el('ellipse', { cx: 2, cy: ytb + 10, rx: Rb - 20, ry: ryb - 6.5, fill: '#fff', filter: 'url(#hMate)', opacity: .7 }, dentro);
    } else {
      var ag = g(dentro, { fill: '#39434b' });
      for (var j = -2; j <= 2; j++) for (var i = -8; i <= 8; i++) { var hx = i * 7.4 + (j % 2 ? 3.7 : 0), hy = j * 3.2; if (hx * hx / ((Rb - 13) * (Rb - 13)) + hy * hy / ((ryb - 5.5) * (ryb - 5.5)) < 1) el('ellipse', { cx: hx, cy: ytb + 9 + hy, rx: 1.7, ry: .8 }, ag); }
    }
    el('path', { d: arco(Rb - 5, ryb - 2.4, ytb, false, 0, 180) + ' L' + (-Rb + 5) + ' ' + (ytb + 5) + ' Q0 ' + (ytb - ryb + 10) + ' ' + (Rb - 5) + ' ' + (ytb + 5) + ' Z', fill: '#6e7a84', opacity: .28 }, dentro);
    el('path', { d: arco(Rb - 2.4, ryb - 1.2, ytb, true, 100, 165), fill: 'none', stroke: '#fff', 'stroke-width': 2.4, opacity: .95, 'stroke-linecap': 'round' }, gg);
    // brillos del esmalte
    el('path', { d: 'M' + (-Rb + 9) + ' ' + (ytb + 18) + ' L' + (-Rb + 20) + ' ' + (ytb + 20) + ' L' + (-Rb + 20) + ' ' + (yb - 44) + ' L' + (-Rb + 9) + ' ' + (yb - 42) + ' Z', fill: 'url(#hReflejo)', filter: 'url(#hB)' }, gg);
    el('rect', { x: -Rb + 25, y: ytb + 22, width: 3, height: hb - 30, fill: '#fff', opacity: .8 }, gg);
    el('path', { d: 'M' + (Rb - 20) + ' ' + (ytb + 20) + ' L' + (Rb - 20) + ' ' + (yb - 40), stroke: '#fff', 'stroke-width': 5, opacity: .35, 'stroke-linecap': 'round', filter: 'url(#hB2)' }, gg);
    gg._ytb = ytb; return gg;
  };

  /* ── Refrigerante de Liebig ────────────────────────────────────────
     Camisa de Ø 30 × 250 mm con dos olivas estriadas y tubo interior de Ø 10 mm
     con sus juntas esmeriladas. Dibujado en vertical; origen: extremo de abajo.
     Para montarlo inclinado, rotar el <g>. o.agua: la camisa llena de agua. */
  K.refrigerante = function (p, o) {
    o = o || {}; var gg = g(p), L = 500, ri = 10, rj = 30, yB = -60, yT = yB - L, top = yT - 70;
    var cam = 'M' + (-ri - 1) + ' ' + (yT - 14) + ' Q' + (-rj) + ' ' + (yT - 10) + ' ' + (-rj) + ' ' + (yT + 18) + ' L' + (-rj) + ' ' + (yB - 18) + ' Q' + (-rj) + ' ' + (yB + 10) + ' ' + (-ri - 1) + ' ' + (yB + 14) +
      ' L' + (ri + 1) + ' ' + (yB + 14) + ' Q' + rj + ' ' + (yB + 10) + ' ' + rj + ' ' + (yB - 18) + ' L' + rj + ' ' + (yT + 18) + ' Q' + rj + ' ' + (yT - 10) + ' ' + (ri + 1) + ' ' + (yT - 14) + ' Z';
    el('path', { d: cam, fill: '#e9f2f6', opacity: .32 }, gg);
    if (o.agua) {
      el('path', { d: cam, fill: 'url(#yAgua)', opacity: .5 }, gg);
      var sem = 5, rnd = function () { sem = (sem * 9301 + 49297) % 233280; return sem / 233280; };
      for (var i = 0; i < 9; i++) { var bx = (rnd() < .5 ? -1 : 1) * (ri + 5 + rnd() * 10), by = yB - 30 - rnd() * (L - 60); el('circle', { cx: bx, cy: by, r: 1.4 + rnd() * 1.6, fill: '#fff', opacity: .5, stroke: '#4a7ea8', 'stroke-width': .4 }, gg); }
    }
    // olivas estriadas de entrada (abajo) y salida (arriba), a la derecha
    [yB - 28, yT + 28].forEach(function (y) {
      el('path', { d: 'M' + (rj - 2) + ' ' + (y - 9) + ' Q' + (rj + 6) + ' ' + (y - 7) + ' ' + (rj + 12) + ' ' + (y - 7) + ' l5 -2.5 l5 2.5 l5 -2.5 l5 2.5 l5 -2.5 l5 2.5 l4 0 l0 14 l-4 0 l-5 2.5 l-5 -2.5 l-5 2.5 l-5 -2.5 l-5 2.5 l-5 -2.5 Q' + (rj + 6) + ' ' + (y + 7) + ' ' + (rj - 2) + ' ' + (y + 9) + ' Z', fill: 'url(#hPared)', stroke: BORDE, 'stroke-width': 1, 'stroke-linejoin': 'round' }, gg);
      if (o.agua) el('rect', { x: rj, y: y - 4.5, width: 44, height: 9, fill: '#8fbfe6', opacity: .45 }, gg);
      el('path', { d: 'M' + (rj + 2) + ' ' + (y - 4) + ' L' + (rj + 44) + ' ' + (y - 4), stroke: '#fff', 'stroke-width': 1.3, opacity: .85 }, gg);
      el('ellipse', { cx: rj + 46, cy: y, rx: 1.8, ry: 7, fill: '#dfeaf0', stroke: BORDE, 'stroke-width': .7 }, gg);
    });
    // tubo interior, de punta a punta
    el('rect', { x: -ri, y: top + 44, width: 2 * ri, height: -top - 44 - 40, fill: '#f6fbfd', opacity: o.agua ? .75 : .3 }, gg);
    el('rect', { x: -ri, y: top + 44, width: 2 * ri, height: -top - 44 - 40, fill: 'url(#hPared)', stroke: BORDE, 'stroke-width': .9 }, gg);
    el('rect', { x: -ri + 2.6, y: yT + 4, width: 1.8, height: L - 8, fill: '#fff', opacity: .9 }, gg);
    // camisa
    el('path', { d: cam, fill: 'url(#hPared)', stroke: BORDE, 'stroke-width': 1.2, 'stroke-linejoin': 'round' }, gg);
    el('path', { d: 'M' + (-rj + 5) + ' ' + (yT + 26) + ' L' + (-rj + 10.5) + ' ' + (yT + 22) + ' L' + (-rj + 10.5) + ' ' + (yB - 22) + ' L' + (-rj + 5) + ' ' + (yB - 26) + ' Z', fill: 'url(#hReflejo)', opacity: .9, filter: 'url(#hB)' }, gg);
    el('rect', { x: rj - 9, y: yT + 30, width: 3, height: L - 60, fill: '#fff', opacity: .35, filter: 'url(#hB)' }, gg);
    el('path', { d: 'M' + (-rj + 6) + ' ' + (yT + 12) + ' Q' + (-rj + 7) + ' ' + (yT - 2) + ' ' + (-ri - 3) + ' ' + (yT - 8), fill: 'none', stroke: '#fff', 'stroke-width': 2, opacity: .8, 'stroke-linecap': 'round' }, gg);
    // junta hembra de arriba (boca ensanchada y esmerilada)
    var h = 'M-15 ' + top + ' L-15 ' + (top + 34) + ' Q-15 ' + (top + 42) + ' ' + (-ri) + ' ' + (top + 46) + ' L' + ri + ' ' + (top + 46) + ' Q15 ' + (top + 42) + ' 15 ' + (top + 34) + ' L15 ' + top + ' Z';
    el('path', { d: h, fill: 'url(#hEsmeril)', opacity: .85, stroke: BORDE, 'stroke-width': 1 }, gg);
    el('path', { d: h, fill: '#fff', filter: 'url(#hMate)', opacity: .7 }, gg);
    canto(gg, 0, top, 17, 4.4, 3);
    // junta macho de abajo (cono esmerilado) y punta de goteo
    var m = 'M' + (-ri) + ' -42 L-13 -40 L-10 -8 L' + (-ri + 4) + ' -6 L6 0 L' + (ri - 3) + ' -8 L10 -8 L13 -40 L' + ri + ' -42 Z';
    el('path', { d: m, fill: 'url(#hEsmeril)', opacity: .85, stroke: BORDE, 'stroke-width': 1, 'stroke-linejoin': 'round' }, gg);
    el('path', { d: m, fill: '#fff', filter: 'url(#hMate)', opacity: .7 }, gg);
    gg._yEnt = yB - 28; gg._ySal = yT + 28; gg._top = top; return gg;
  };
})();
