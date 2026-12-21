/*
 * Visor de material de laboratorio · las 11 piezas que faltaban (2026-12-21).
 * Mismo lenguaje que kit-visor.js y la biblioteca: 2 px = 1 mm, vista frontal con
 * las bocas algo vistas desde arriba (elipses), luz arriba a la izquierda.
 * Origen (0, 0): centro de la base, apoyada en la mesa (y hacia arriba es negativo),
 * salvo que se diga otra cosa en cada pieza.
 * Necesita kit.js, kit-valoracion.js (vTubo, vPTFE) y kit-visor.js (K.defsVisor).
 *
 *  K.defsVisor2(svg)
 *  K.matrazRedondo(p, {liquido, color, aro})        250 mL, Ø 85 mm, en su aro de corcho
 *  K.embudoDecantacion(p, {fases:[{h, color}], abierta})   250 mL; origen: punta del vástago
 *  K.buchnerKitasato(p, {filtrado, solido})          kitasato de 500 mL con Büchner de Ø 70 mm
 *  K.refrigerante(p, {agua})                         Liebig de 250 mm; origen: extremo de abajo
 *  K.cristalizador(p, {liquido, cristales})          Ø 90 × 50 mm
 *  K.aro(p, {})                                      aro de Ø 100 mm con su nuez; origen: eje de la varilla
 *  K.gradilla(p, {tubos:[color|null, …]})            gradilla de haya para 6 tubos
 *  K.mortero(p, {})                                  mortero de porcelana de Ø 100 mm con su mano
 *  K.escobillon(p, {})                               escobillón de 250 mm; origen: punta del mango
 *  K.guantes(p, {})                                  par de guantes de nitrilo
 *  K.bata(p, {})                                     bata de algodón colgada de su percha
 */
(function () {
  'use strict';
  var K = window.KIT, el = K.el, g = K.g, txt = K.txt;
  var AZUL = '#1a3a7c', BORDE = '#33506a';

  K.defsVisor2 = function (svg) {
    var d = el('defs', {}, svg);
    function grad(id, horiz, stops, extra) {
      var gr = el('linearGradient', Object.assign(horiz ? { id: id, x1: 0, y1: 0, x2: 1, y2: 0 } : { id: id, x1: 0, y1: 0, x2: 0, y2: 1 }, extra || {}), d);
      stops.forEach(function (s) { el('stop', { offset: s[0], 'stop-color': s[1], 'stop-opacity': s[2] == null ? 1 : s[2] }, gr); });
    }
    function rad(id, a, stops) { var gr = el('radialGradient', Object.assign({ id: id }, a), d); stops.forEach(function (s) { el('stop', { offset: s[0], 'stop-color': s[1], 'stop-opacity': s[2] == null ? 1 : s[2] }, gr); }); }
    // vidrio de borosilicato visto de frente: bordes oscuros, brillo a la izquierda
    grad('yVidrio', true, [[0, '#3f5b70', .7], [.05, '#8fa9ba', .4], [.13, '#ffffff', .8], [.2, '#ffffff', .12], [.7, '#e6eff5', .05], [.86, '#ffffff', .35], [.94, '#90a8b8', .42], [1, '#3d596e', .75]]);
    rad('yBola', { cx: .38, cy: .36, r: .66 }, [[0, '#ffffff', .55], [.25, '#f2f7fa', .14], [.75, '#dbe7ee', .1], [.92, '#8fa9ba', .38], [1, '#3d596e', .75]]);
    // líquidos
    grad('yAgua', true, [[0, '#6fa8d6', .85], [.2, '#a9d0ee', .7], [.6, '#8fbfe6', .62], [1, '#5f98c8', .85]]);
    grad('yAceite', true, [[0, '#c99a1c', .85], [.25, '#f5d46a', .72], [.6, '#e8bf46', .68], [1, '#b48612', .88]]);
    grad('yCobre', true, [[0, '#1f6fb8', .85], [.25, '#5aa7e6', .7], [.6, '#3d8fd6', .66], [1, '#1b5f9e', .88]]);
    // corcho, goma negra, porcelana mate (bizcocho) y algodón
    grad('yCorcho', false, [[0, '#d8a874'], [.5, '#b78049'], [1, '#7e5226']]);
    grad('yGomaN', true, [[0, '#0d0f11'], [.25, '#3b4045'], [.4, '#5a6066'], [.6, '#24282c'], [1, '#08090a']]);
    grad('yNitrilo', true, [[0, '#1d4fa6'], [.22, '#4f86e0'], [.42, '#7aa6ef'], [.7, '#3b72cf'], [1, '#173f88']]);
    grad('yNitriloV', false, [[0, '#86b0f2'], [.5, '#4d82dc'], [1, '#2a5bb4']]);
    grad('yAlgodon', true, [[0, '#c9d1d8'], [.18, '#eef2f5'], [.4, '#ffffff'], [.75, '#f1f4f6'], [1, '#c3ccd3']]);
    grad('yAlgodonV', false, [[0, '#ffffff'], [.7, '#eef2f5'], [1, '#d3dae0']]);
    grad('yAlambre', true, [[0, '#4a5259'], [.4, '#dfe5e9'], [.6, '#9aa5ad'], [1, '#3a4248']]);
    grad('yCerda', false, [[0, '#f2ead8'], [1, '#c9bda4']]);
    grad('yPercha', true, [[0, '#6e4519'], [.3, '#c9944f'], [.55, '#e8bf86'], [1, '#7d4f22']]);
    d.insertAdjacentHTML('beforeend',
      '<pattern id="yTela" width="6" height="6" patternUnits="userSpaceOnUse"><path d="M0 6 L6 0" stroke="#000" stroke-opacity=".035" stroke-width="1"/></pattern>' +
      '<pattern id="yPoros" width="7" height="7" patternUnits="userSpaceOnUse"><circle cx="3.5" cy="3.5" r="1.25" fill="#3f4a52"/></pattern>' +
      '<filter id="yRugoso" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="1.3" numOctaves="2" seed="3"/><feColorMatrix values="0 0 0 0 .3  0 0 0 0 .28  0 0 0 0 .25  0 0 0 .32 0"/><feComposite in2="SourceGraphic" operator="in"/></filter>');
    return d;
  };

  function sombraMesa(p, w, op) {
    el('ellipse', { cx: 4, cy: 2, rx: w / 2 + 8, ry: 6, fill: '#1f2e3a', opacity: op == null ? .22 : op, filter: 'url(#zB3)' }, p);
    el('ellipse', { cx: 0, cy: 0, rx: w / 2, ry: 2, fill: '#10181f', opacity: .35, filter: 'url(#zB1)' }, p);
  }
  function brillo(p, d, w, op) { el('path', { d: d, fill: 'none', stroke: '#fff', 'stroke-width': w || 3, opacity: op == null ? .85 : op, 'stroke-linecap': 'round' }, p); }
  // Boca de vidrio con reborde, vista algo desde arriba
  function boca(p, cx, y, r) {
    el('ellipse', { cx: cx, cy: y, rx: r + 2.5, ry: Math.max(3, r * .22), fill: '#f6fafc', 'fill-opacity': .35, stroke: BORDE, 'stroke-width': 1.3 }, p);
    el('path', { d: 'M' + (cx - r - 2.5) + ' ' + y + ' l0 5 Q' + cx + ' ' + (y + 5 + r * .3) + ' ' + (cx + r + 2.5) + ' ' + (y + 5) + ' l0 -5', fill: 'none', stroke: BORDE, 'stroke-width': 1 }, p);
  }

  /* ── Matraz de fondo redondo de 250 mL ─────────────────────────────
     Bola de Ø 85 mm y cuello de Ø 30 × 60 mm, apoyado en su aro de corcho.
     Origen: centro de la base del aro (o del punto de apoyo, sin aro). */
  K.matrazRedondo = function (p, o) {
    o = o || {}; var gg = g(p), R = 85, rc = 15, hc = 120, aro = o.aro !== false, yA = aro ? -22 : 0;
    var cy = yA - R, yTop = cy - R - hc + 14, a = Math.asin(rc / R), yJ = cy - R * Math.cos(a);
    sombraMesa(gg, aro ? 120 : 60);
    if (aro) {   // aro de corcho Ø 80 mm, 22 mm de alto: mitad de atrás
      el('ellipse', { cx: 0, cy: -16, rx: 62, ry: 12, fill: '#7e5226' }, gg);
    }
    var perfil = 'M' + (-rc) + ' ' + yTop + ' L' + (-rc) + ' ' + yJ + ' A' + R + ' ' + R + ' 0 1 0 ' + rc + ' ' + yJ + ' L' + rc + ' ' + yTop;
    el('path', { d: perfil + ' Z', fill: '#f6fafc', opacity: .4 }, gg);
    if (o.liquido) {   // fracción de la bola llena (0-1)
      var h = 2 * R * Math.min(.92, o.liquido), yl = cy + R - h, xl = Math.sqrt(Math.max(0, R * R - (yl - cy) * (yl - cy))) - 2;
      var cp = el('clipPath', { id: 'yClipBola' + (++K._nV2 || (K._nV2 = 1)) }, el('defs', {}, gg));
      el('circle', { cx: 0, cy: cy, r: R - 2 }, cp);
      el('rect', { x: -R, y: yl, width: 2 * R, height: h, fill: 'url(#' + (o.color || 'yAgua') + ')', 'clip-path': 'url(#' + cp.id + ')' }, gg);
      el('ellipse', { cx: 0, cy: yl, rx: xl, ry: xl * .16, fill: '#d9ecfa', opacity: .7, stroke: '#4a7ea8', 'stroke-width': .8 }, gg);
    }
    el('path', { d: perfil, fill: 'none', stroke: BORDE, 'stroke-width': 1.2 }, gg);
    el('circle', { cx: 0, cy: cy, r: R, fill: 'url(#yBola)' }, gg);
    el('rect', { x: -rc, y: yTop, width: 2 * rc, height: yJ - yTop, fill: 'url(#yVidrio)' }, gg);
    boca(gg, 0, yTop, rc);
    brillo(gg, 'M' + (-R * .62) + ' ' + (cy - R * .45) + ' A' + R * .8 + ' ' + R * .8 + ' 0 0 1 ' + (-R * .1) + ' ' + (cy - R * .78), 4.5, .8);
    brillo(gg, 'M' + (R * .7) + ' ' + (cy + R * .3) + ' A' + R * .78 + ' ' + R * .78 + ' 0 0 1 ' + (R * .3) + ' ' + (cy + R * .7), 2, .45);
    el('rect', { x: -rc + 4, y: yTop + 10, width: 3, height: yJ - yTop - 14, rx: 1.5, fill: '#fff', opacity: .8 }, gg);
    // marca blanca esmaltada con la capacidad
    txt(gg, 0, cy + 10, '250 mL', { 'font-size': 13, 'font-weight': 700, fill: AZUL, 'text-anchor': 'middle', opacity: .85 });
    txt(gg, 0, cy + 26, 'NS 29/32', { 'font-size': 9, 'font-weight': 600, fill: AZUL, 'text-anchor': 'middle', opacity: .7 });
    if (aro) {   // mitad delantera del aro de corcho
      el('path', { d: 'M-62 -16 A62 12 0 0 0 62 -16 L62 -6 A62 12 0 0 1 -62 -6 Z', fill: 'url(#yCorcho)', stroke: '#6a431c', 'stroke-width': .8 }, gg);
      el('path', { d: 'M-62 -16 A62 12 0 0 0 62 -16 L62 -6 A62 12 0 0 1 -62 -6 Z', fill: '#000', filter: 'url(#zGrano)', opacity: .7 }, gg);
      el('path', { d: 'M-56 -12 A58 10 0 0 0 -10 -4', fill: 'none', stroke: '#f0c896', 'stroke-width': 1.6, opacity: .7 }, gg);
    }
    gg._cuello = { y: yTop, r: rc }; gg._cy = cy; return gg;
  };

  /* ── Embudo de decantación de 250 mL ───────────────────────────────
     Cuerpo de pera de 90 × 150 mm, tapón de vidrio, llave de PTFE y vástago
     de 80 mm. Origen: punta del vástago. o.fases: de abajo arriba, alturas en px. */
  K.embudoDecantacion = function (p, o) {
    o = o || {}; var gg = g(p), yV = -160, yLl = yV - 34, yB = yLl - 26, yT = yB - 300, rT = 14, W = 90;
    // pera: cuello estrecho arriba, ancho a un tercio, cono hasta el fondo
    var ext = 'M' + (-rT) + ' ' + (yT + 40) + ' C' + (-rT) + ' ' + (yT + 70) + ' ' + (-W) + ' ' + (yT + 90) + ' ' + (-W) + ' ' + (yT + 150) +
      ' C' + (-W) + ' ' + (yT + 210) + ' -14 ' + (yB - 20) + ' -7 ' + yB + ' L7 ' + yB + ' C14 ' + (yB - 20) + ' ' + W + ' ' + (yT + 210) + ' ' + W + ' ' + (yT + 150) +
      ' C' + W + ' ' + (yT + 90) + ' ' + rT + ' ' + (yT + 70) + ' ' + rT + ' ' + (yT + 40) + ' L' + rT + ' ' + yT + ' L' + (-rT) + ' ' + yT + ' Z';
    var id = 'yClipPera' + (K._nV2 = (K._nV2 || 0) + 1);
    var cp = el('clipPath', { id: id }, el('defs', {}, gg)); el('path', { d: ext }, cp);
    el('path', { d: ext, fill: '#f6fafc', opacity: .4 }, gg);
    var fases = o.fases || [];
    var y = yB, lg = g(gg, { 'clip-path': 'url(#' + id + ')' });
    fases.forEach(function (f) {
      el('rect', { x: -W, y: y - f.h, width: 2 * W, height: f.h, fill: 'url(#' + f.color + ')' }, lg);
      y -= f.h;
    });
    if (fases.length) {   // superficies (interfaces) con su menisco
      y = yB;
      fases.forEach(function (f) {
        y -= f.h;
        el('line', { x1: -W, y1: y, x2: W, y2: y, stroke: f.color === 'yAceite' ? '#8a6408' : '#2b5a85', 'stroke-width': 1.4, opacity: .7 }, lg);
      });
    }
    el('path', { d: ext, fill: 'none', stroke: BORDE, 'stroke-width': 1.2 }, gg);
    el('path', { d: ext, fill: 'url(#yVidrio)' }, gg);
    brillo(gg, 'M' + (-W + 14) + ' ' + (yT + 128) + ' C' + (-W + 12) + ' ' + (yT + 180) + ' -50 ' + (yT + 230) + ' -30 ' + (yT + 260), 4, .8);
    // vástago bajo la llave, con la punta biselada
    el('path', { d: 'M-5 ' + yLl + ' L-5 -6 L-2 0 L5 -4 L5 ' + yLl + ' Z', fill: 'url(#yVidrio)', stroke: BORDE, 'stroke-width': .9 }, gg);
    el('path', { d: 'M-5 ' + yB + ' L-5 ' + yLl + ' M5 ' + yB + ' L5 ' + yLl, stroke: BORDE, 'stroke-width': .9 }, gg);
    // llave de PTFE: cuerpo de vidrio, macho blanco y mando azul
    el('rect', { x: -16, y: yLl - 24, width: 32, height: 28, rx: 6, fill: 'url(#yVidrio)', stroke: BORDE, 'stroke-width': 1 }, gg);
    el('rect', { x: -26, y: yLl - 17, width: 52, height: 14, rx: 3, fill: '#f4f5f2', stroke: '#9aa29c', 'stroke-width': .8 }, gg);
    var ab = o.abierta;
    el('rect', { x: 24, y: yLl - 22, width: 12, height: 24, rx: 3, fill: '#2f5fb0', stroke: '#173a78', 'stroke-width': .8 }, gg);
    el('path', { d: ab ? 'M38 ' + (yLl - 12) + ' l30 0' : 'M38 ' + (yLl - 26) + ' l0 30', stroke: '#2f5fb0', 'stroke-width': 9, 'stroke-linecap': 'round' }, gg);
    el('path', { d: ab ? 'M40 ' + (yLl - 14) + ' l26 0' : 'M36 ' + (yLl - 24) + ' l0 26', stroke: '#6f9be0', 'stroke-width': 2, 'stroke-linecap': 'round' }, gg);
    el('rect', { x: -26, y: yLl - 15, width: 50, height: 3, rx: 1.5, fill: '#fff' }, gg);
    // tapón esmerilado de vidrio (cabeza octogonal)
    el('path', { d: 'M' + (-rT + 2) + ' ' + yT + ' L' + (-rT + 3) + ' ' + (yT - 16) + ' L' + (rT - 3) + ' ' + (yT - 16) + ' L' + (rT - 2) + ' ' + yT + ' Z', fill: '#e8eef2', stroke: BORDE, 'stroke-width': .9 }, gg);
    el('path', { d: 'M-20 ' + (yT - 16) + ' L-16 ' + (yT - 30) + ' L16 ' + (yT - 30) + ' L20 ' + (yT - 16) + ' Z', fill: 'url(#yVidrio)', stroke: BORDE, 'stroke-width': 1 }, gg);
    el('rect', { x: -16, y: yT - 33, width: 32, height: 5, rx: 2, fill: '#f6fafc', stroke: BORDE, 'stroke-width': .9 }, gg);
    el('rect', { x: -rT + 3, y: yT + 4, width: 2.6, height: 30, rx: 1.3, fill: '#fff', opacity: .8 }, gg);
    txt(gg, 30, yT + 150, '250 mL', { 'font-size': 12, 'font-weight': 700, fill: AZUL, 'text-anchor': 'middle', opacity: .8 });
    gg._yB = yB; gg._yT = yT; gg._W = W; return gg;
  };

  /* ── Embudo Büchner sobre kitasato ──────────────────────────────────
     Kitasato de 500 mL (vidrio grueso, Ø 105 × 175 mm, oliva lateral con goma de
     vacío) y Büchner de porcelana de Ø 70 mm con su placa perforada y papel. */
  K.buchnerKitasato = function (p, o) {
    o = o || {}; var gg = g(p), R = 105, H = 350, rn = 24, yC = -H + 70, yTop = -H;
    sombraMesa(gg, 2 * R);
    var ext = 'M' + (-R) + ' -6 Q' + (-R) + ' 0 ' + (-R + 8) + ' 0 L' + (R - 8) + ' 0 Q' + R + ' 0 ' + R + ' -6 L' + (rn + 2) + ' ' + yC + ' L' + rn + ' ' + yTop + ' L' + (-rn) + ' ' + yTop + ' L' + (-rn - 2) + ' ' + yC + ' Z';
    el('path', { d: ext, fill: '#f6fafc', opacity: .42 }, gg);
    if (o.filtrado) {   // líquido filtrado en el fondo, transparente
      var hf = 46, xf = R - (R - rn) * hf / (H - 70);
      el('path', { d: 'M' + (-R + 4) + ' -6 L' + (-xf + 4) + ' ' + (-hf) + ' L' + (xf - 4) + ' ' + (-hf) + ' L' + (R - 4) + ' -6 Q' + (R - 4) + ' -3 ' + (R - 10) + ' -3 L' + (-R + 10) + ' -3 Z', fill: 'url(#yAgua)', opacity: .8 }, gg);
      el('ellipse', { cx: 0, cy: -hf, rx: xf - 4, ry: 6, fill: '#d9ecfa', opacity: .6, stroke: '#4a7ea8', 'stroke-width': .7 }, gg);
    }
    el('path', { d: ext, fill: 'url(#yVidrio)', stroke: BORDE, 'stroke-width': 2.2 }, gg);   // pared gruesa
    el('path', { d: 'M' + (-R + 7) + ' -5 L' + (-rn + 3) + ' ' + (yC + 4), stroke: '#fff', 'stroke-width': 3.5, opacity: .8, 'stroke-linecap': 'round' }, gg);
    // marcas aproximadas del kitasato
    [[100, '500'], [180, '400'], [250, '300']].forEach(function (m) {
      var y = -m[0] * .6, x = R - (R - rn) * (-y) / (H - 70);
      el('line', { x1: x - 32, y1: y, x2: x - 14, y2: y, stroke: AZUL, 'stroke-width': 1.4, opacity: .7 }, gg);
    });
    txt(gg, 0, -40, '500 mL', { 'font-size': 10, 'font-weight': 700, fill: AZUL, 'text-anchor': 'middle', opacity: .8, 'letter-spacing': .6 });
    // oliva lateral y goma de vacío
    var yO = yTop + 34;
    el('path', { d: 'M' + rn + ' ' + (yO - 8) + ' L' + (rn + 54) + ' ' + (yO - 2) + ' L' + (rn + 54) + ' ' + (yO + 8) + ' L' + rn + ' ' + (yO + 8) + ' Z', fill: 'url(#yVidrio)', stroke: BORDE, 'stroke-width': 1 }, gg);
    el('path', { d: 'M' + (rn + 44) + ' ' + (yO + 3) + ' C' + (rn + 110) + ' ' + (yO + 3) + ' ' + (rn + 120) + ' ' + (yO + 60) + ' ' + (rn + 122) + ' ' + (yO + 140), fill: 'none', stroke: '#08090a', 'stroke-width': 22, 'stroke-linecap': 'round' }, gg);
    el('path', { d: 'M' + (rn + 44) + ' ' + (yO + 3) + ' C' + (rn + 110) + ' ' + (yO + 3) + ' ' + (rn + 120) + ' ' + (yO + 60) + ' ' + (rn + 122) + ' ' + (yO + 140), fill: 'none', stroke: '#2a2f34', 'stroke-width': 18, 'stroke-linecap': 'round' }, gg);
    el('path', { d: 'M' + (rn + 46) + ' ' + (yO - 3) + ' C' + (rn + 104) + ' ' + (yO - 3) + ' ' + (rn + 114) + ' ' + (yO + 50) + ' ' + (rn + 116) + ' ' + (yO + 130), fill: 'none', stroke: '#8a939b', 'stroke-width': 2, opacity: .7, 'stroke-linecap': 'round' }, gg);
    // cono de goma (junta) en la boca
    var yJ = yTop - 2;
    el('path', { d: 'M' + (-rn - 6) + ' ' + (yJ - 30) + ' L' + (rn + 6) + ' ' + (yJ - 30) + ' L' + (rn - 2) + ' ' + (yJ + 12) + ' L' + (-rn + 2) + ' ' + (yJ + 12) + ' Z', fill: 'url(#yGomaN)', stroke: '#050607', 'stroke-width': .8 }, gg);
    el('path', { d: 'M' + (-rn - 2) + ' ' + (yJ - 27) + ' L' + (-rn + 4) + ' ' + (yJ + 8), stroke: '#8a939b', 'stroke-width': 1.6, opacity: .6 }, gg);
    // vástago del Büchner dentro del kitasato
    el('rect', { x: -7, y: yJ + 10, width: 14, height: 58, fill: 'url(#zPorcelana)', stroke: '#8f9ba4', 'stroke-width': .8 }, gg);
    // Büchner: cono corto y cilindro de Ø 70 mm
    var yb = yJ - 30, Rb = 74, hb = 90, ytb = yb - 26 - hb;
    el('path', { d: 'M-9 ' + yb + ' L-9 ' + (yb - 6) + ' Q' + (-Rb) + ' ' + (yb - 10) + ' ' + (-Rb) + ' ' + (yb - 26) + ' L' + (-Rb) + ' ' + ytb + ' L' + Rb + ' ' + ytb + ' L' + Rb + ' ' + (yb - 26) + ' Q' + Rb + ' ' + (yb - 10) + ' 9 ' + (yb - 6) + ' L9 ' + yb + ' Z', fill: 'url(#zPorcelana)', stroke: '#8f9ba4', 'stroke-width': .9 }, gg);
    el('ellipse', { cx: 0, cy: ytb, rx: Rb, ry: 14, fill: 'url(#zPorcelanaIn)', stroke: '#a8b3bb', 'stroke-width': 1 }, gg);
    // placa perforada (se ve por la boca) con el papel de filtro y el sólido
    var cpid = 'yClipBu' + (K._nV2 = (K._nV2 || 0) + 1), cp = el('clipPath', { id: cpid }, el('defs', {}, gg));
    el('ellipse', { cx: 0, cy: ytb + 3, rx: Rb - 6, ry: 10 }, cp);
    el('rect', { x: -Rb, y: ytb - 10, width: 2 * Rb, height: 30, fill: o.solido ? '#fbfbf8' : 'url(#yPoros)', opacity: o.solido ? 1 : .45, 'clip-path': 'url(#' + cpid + ')' }, gg);
    if (o.solido) el('ellipse', { cx: 2, cy: ytb + 4, rx: Rb - 14, ry: 7, fill: '#9cc9ee', stroke: '#4f86b8', 'stroke-width': .6 }, gg);
    el('path', { d: 'M' + (-Rb + 8) + ' ' + (ytb + 10) + ' L' + (-Rb + 8) + ' ' + (yb - 28), stroke: '#fff', 'stroke-width': 4, opacity: .9, 'stroke-linecap': 'round' }, gg);
    el('path', { d: 'M' + (Rb - 14) + ' ' + (ytb + 14) + ' L' + (Rb - 14) + ' ' + (yb - 30), stroke: '#8f9ba4', 'stroke-width': 2, opacity: .5, 'stroke-linecap': 'round' }, gg);
    gg._ytb = ytb; return gg;
  };

  /* ── Refrigerante de Liebig ────────────────────────────────────────
     Camisa de Ø 30 × 250 mm con dos olivas para el agua y tubo interior de Ø 10 mm.
     Dibujado en vertical; origen: extremo de abajo del tubo interior. Para
     montarlo inclinado, rotar el <g>. o.agua: la camisa llena de agua. */
  K.refrigerante = function (p, o) {
    o = o || {}; var gg = g(p), L = 500, ri = 10, rj = 30, yB = -60, yT = yB - L, top = yT - 70;
    // tubo interior (sobresale por los dos lados)
    el('rect', { x: -ri, y: top, width: 2 * ri, height: -top, fill: 'url(#yVidrio)', stroke: BORDE, 'stroke-width': 1 }, gg);
    // camisa con los hombros redondeados
    var cam = 'M' + (-ri) + ' ' + (yT - 12) + ' Q' + (-rj) + ' ' + (yT - 8) + ' ' + (-rj) + ' ' + (yT + 16) + ' L' + (-rj) + ' ' + (yB - 16) + ' Q' + (-rj) + ' ' + (yB + 8) + ' ' + (-ri) + ' ' + (yB + 12) +
      ' L' + ri + ' ' + (yB + 12) + ' Q' + rj + ' ' + (yB + 8) + ' ' + rj + ' ' + (yB - 16) + ' L' + rj + ' ' + (yT + 16) + ' Q' + rj + ' ' + (yT - 8) + ' ' + ri + ' ' + (yT - 12) + ' Z';
    el('path', { d: cam, fill: '#f6fafc', opacity: .35 }, gg);
    if (o.agua) el('path', { d: cam, fill: 'url(#yAgua)', opacity: .55 }, gg);
    el('rect', { x: -ri, y: yT - 10, width: 2 * ri, height: L + 20, fill: '#f4f9fc', opacity: o.agua ? .7 : .2, stroke: BORDE, 'stroke-width': .8 }, gg);
    el('path', { d: cam, fill: 'url(#yVidrio)', stroke: BORDE, 'stroke-width': 1.2 }, gg);
    // olivas de entrada (abajo) y salida (arriba), a la derecha
    [[yB - 26, 'Entra el agua'], [yT + 26, 'Sale el agua']].forEach(function (q) {
      var y = q[0];
      el('path', { d: 'M' + (rj - 1) + ' ' + (y - 7) + ' L' + (rj + 40) + ' ' + (y - 6) + ' l2 -2 l6 0 l0 16 l-6 0 l-2 -2 L' + (rj - 1) + ' ' + (y + 7) + ' Z', fill: 'url(#yVidrio)', stroke: BORDE, 'stroke-width': 1 }, gg);
      el('line', { x1: rj + 14, y1: y - 6.5, x2: rj + 14, y2: y + 6.5, stroke: BORDE, 'stroke-width': .8 }, gg);
      el('line', { x1: rj + 26, y1: y - 6.5, x2: rj + 26, y2: y + 6.5, stroke: BORDE, 'stroke-width': .8 }, gg);
    });
    // esmerilados de las juntas (bandas blanquecinas)
    el('rect', { x: -ri - 1, y: top, width: 2 * ri + 2, height: 34, fill: '#e9eef1', opacity: .75 }, gg);
    el('rect', { x: -ri - 1, y: -34, width: 2 * ri + 2, height: 34, fill: '#e9eef1', opacity: .75 }, gg);
    el('rect', { x: -rj + 6, y: yT + 20, width: 4, height: L - 40, rx: 2, fill: '#fff', opacity: .85 }, gg);
    el('rect', { x: -ri + 3, y: top + 40, width: 2.4, height: 40, rx: 1.2, fill: '#fff', opacity: .7 }, gg);
    gg._yEnt = yB - 26; gg._ySal = yT + 26; gg._top = top; return gg;
  };

  /* ── Cristalizador ─────────────────────────────────────────────────
     Ø 90 × 50 mm, fondo plano y pared recta. o.liquido (px de altura),
     o.cristales: true para cristales de sulfato de cobre en el fondo. */
  K.cristalizador = function (p, o) {
    o = o || {}; var gg = g(p), R = 90, H = 100, ry = 16;
    sombraMesa(gg, 2 * R);
    el('ellipse', { cx: 0, cy: -H, rx: R, ry: ry, fill: '#f6fafc', opacity: .3 }, gg);
    var ext = 'M' + (-R) + ' ' + (-H) + ' L' + (-R) + ' -6 Q' + (-R) + ' 0 ' + (-R + 8) + ' 0 L' + (R - 8) + ' 0 Q' + R + ' 0 ' + R + ' -6 L' + R + ' ' + (-H) + ' A' + R + ' ' + ry + ' 0 0 1 ' + (-R) + ' ' + (-H) + ' Z';
    el('path', { d: ext, fill: '#f6fafc', opacity: .4 }, gg);
    // fondo visto por la boca
    el('ellipse', { cx: 0, cy: -8, rx: R - 4, ry: ry - 3, fill: '#e9f1f6', opacity: .55, stroke: '#9fb3c2', 'stroke-width': .6 }, gg);
    if (o.liquido) {
      var yl = -o.liquido;
      el('path', { d: 'M' + (-R + 2) + ' ' + yl + ' L' + (-R + 2) + ' -6 Q' + (-R + 2) + ' -2 ' + (-R + 9) + ' -2 L' + (R - 9) + ' -2 Q' + (R - 2) + ' -2 ' + (R - 2) + ' -6 L' + (R - 2) + ' ' + yl + ' Z', fill: 'url(#' + (o.color || 'yCobre') + ')', opacity: .6 }, gg);
      el('ellipse', { cx: 0, cy: yl, rx: R - 2, ry: ry - 2, fill: o.color === 'yAgua' ? '#cfe6f7' : '#8fc3ee', opacity: .55, stroke: '#2d6fa8', 'stroke-width': .8 }, gg);
    }
    if (o.cristales) {   // prismas azules de CuSO4·5H2O en el fondo
      var cr = g(gg), sem = 7;
      var rnd = function () { sem = (sem * 9301 + 49297) % 233280; return sem / 233280; };
      for (var i = 0; i < 16; i++) {
        var x = -66 + rnd() * 132, y = -10 + (rnd() - .5) * 14, s = 6 + rnd() * 9, a = (rnd() - .5) * 50;
        var c = g(cr, { transform: 'translate(' + x.toFixed(1) + ',' + y.toFixed(1) + ') rotate(' + a.toFixed(0) + ')' });
        el('path', { d: 'M' + (-s) + ' 0 L' + (-s * .6) + ' ' + (-s * .9) + ' L' + (s * .7) + ' ' + (-s * .8) + ' L' + s + ' 0 Z', fill: '#1f6fd0', stroke: '#0d3f86', 'stroke-width': .7 }, c);
        el('path', { d: 'M' + (-s * .6) + ' ' + (-s * .9) + ' L' + (s * .7) + ' ' + (-s * .8) + ' L' + (s * .1) + ' ' + (-s * .3) + ' Z', fill: '#7fc0ff', opacity: .9 }, c);
      }
    }
    el('path', { d: ext, fill: 'url(#yVidrio)', stroke: BORDE, 'stroke-width': 1.2 }, gg);
    el('ellipse', { cx: 0, cy: -H, rx: R, ry: ry, fill: 'none', stroke: BORDE, 'stroke-width': 1.3 }, gg);
    el('ellipse', { cx: 0, cy: -H, rx: R - 3, ry: ry - 2.4, fill: 'none', stroke: '#fff', 'stroke-width': 1, opacity: .7 }, gg);
    el('rect', { x: -R + 8, y: -H + 14, width: 4, height: H - 26, rx: 2, fill: '#fff', opacity: .85 }, gg);
    el('rect', { x: R - 16, y: -H + 18, width: 2.2, height: H - 34, rx: 1.1, fill: '#fff', opacity: .45 }, gg);
    return gg;
  };

  /* ── Aro con nuez ──────────────────────────────────────────────────
     Aro de hierro de Ø 100 mm unido por un vástago a una nuez con tornillo.
     Origen: eje de la varilla del soporte, a la altura del aro. El aro va a +x. */
  K.aro = function (p, o) {
    o = o || {}; var gg = g(p), r = o.r || 100, ry = r * .18, cx = 70 + r;
    var aroP = function (atras) {
      var d = 'M' + (cx - r) + ' 0 A' + r + ' ' + ry + ' 0 0 ' + (atras ? 1 : 0) + ' ' + (cx + r) + ' 0';
      el('path', { d: d, fill: 'none', stroke: '#07090b', 'stroke-width': 11 }, gg);
      el('path', { d: d, fill: 'none', stroke: atras ? '#3a434a' : 'url(#zAceroNegroV)', 'stroke-width': 8 }, gg);
      if (!atras) el('path', { d: 'M' + (cx - r + 6) + ' 3 A' + (r - 6) + ' ' + (ry - 3) + ' 0 0 0 ' + (cx + r * .2) + ' ' + (ry - 1), fill: 'none', stroke: '#a7b3bc', 'stroke-width': 1.8, opacity: .65 }, gg);
    };
    if (o.parte !== 'delante') aroP(true);
    if (o.parte === 'atras') return gg;
    // vástago
    el('rect', { x: 18, y: -5, width: cx - r - 14, height: 10, fill: 'url(#zAceroNegroV)', stroke: '#07090b', 'stroke-width': .8 }, gg);
    el('line', { x1: 20, y1: -3, x2: cx - r, y2: -3, stroke: '#9aa6b0', 'stroke-width': 1.4, opacity: .6 }, gg);
    // nuez de fundición con el hueco de la varilla y el tornillo de mariposa
    el('rect', { x: -18, y: -22, width: 40, height: 44, rx: 6, fill: 'url(#zFundido)', stroke: '#0f151a', 'stroke-width': .9 }, gg);
    el('rect', { x: -18, y: -22, width: 40, height: 44, rx: 6, fill: '#000', filter: 'url(#zGrano)', opacity: .5 }, gg);
    el('circle', { cx: 0, cy: 0, r: 8, fill: 'url(#zAgujero)' }, gg);
    el('rect', { x: -12, y: -19, width: 28, height: 3, rx: 1.5, fill: '#a9bac8', opacity: .5 }, gg);
    el('rect', { x: -4, y: -42, width: 8, height: 22, fill: 'url(#kCromo)', stroke: '#4d5963', 'stroke-width': .6 }, gg);
    el('path', { d: 'M-17 -48 q17 -10 34 0 q-8 9 -17 8 q-9 1 -17 -8 z', fill: 'url(#zLaton)', stroke: '#5a420e', 'stroke-width': .7 }, gg);
    if (o.parte !== 'atras') aroP(false);
    gg._cx = cx; gg._r = r; return gg;
  };

  /* ── Gradilla de madera para 6 tubos ───────────────────────────────
     240 × 75 mm de planta y 110 mm de alto: tablero de agujeros de Ø 20 mm,
     tablero de apoyo y laterales. o.tubos: hasta 6 colores (null = vacío). */
  K.gradilla = function (p, o) {
    o = o || {}; var gg = g(p), W = 240, H = 220, n = 6, yA = -H + 30, paso = 2 * W / (n + .4), x0 = -W + paso * .7;
    sombraMesa(gg, 2 * W, .2);
    var listón = function (y, h, op) {
      el('rect', { x: -W, y: y, width: 2 * W, height: h, rx: 3, fill: 'url(#zHaya)', stroke: '#6e4519', 'stroke-width': .9 }, gg);
      el('rect', { x: -W, y: y, width: 2 * W, height: h, rx: 3, fill: '#000', filter: 'url(#zVeta)', opacity: op || .8 }, gg);
      el('line', { x1: -W + 4, y1: y + 1.6, x2: W - 4, y2: y + 1.6, stroke: '#ffe8c2', 'stroke-width': 1.4, opacity: .75 }, gg);
    };
    // laterales
    [-W, W - 22].forEach(function (x) {
      el('rect', { x: x, y: -H, width: 22, height: H, rx: 3, fill: 'url(#zHayaH)', stroke: '#6e4519', 'stroke-width': .9 }, gg);
      el('rect', { x: x, y: -H, width: 22, height: H, rx: 3, fill: '#000', filter: 'url(#zVeta)', opacity: .7 }, gg);
    });
    // tablero de abajo (con la huella de los tubos)
    listón(-24, 24);
    // tubos (detrás del tablero de arriba)
    var tubos = o.tubos || [];
    for (var i = 0; i < n; i++) {
      var x = x0 + i * paso, c = tubos[i];
      if (c === undefined || c === null) continue;
      var t = g(gg, { transform: 'translate(' + x + ',-26)' });
      K.tuboEnsayo(t, { liquido: c ? 4 + (i % 3) * 1.5 : 0, color: c || undefined });
    }
    // tablero de arriba con los agujeros (vistos algo desde arriba)
    el('rect', { x: -W + 4, y: yA - 18, width: 2 * W - 8, height: 18, fill: '#c9944f' }, gg);
    el('rect', { x: -W + 4, y: yA - 18, width: 2 * W - 8, height: 18, fill: '#000', filter: 'url(#zVeta)', opacity: .5 }, gg);
    for (i = 0; i < n; i++) {
      x = x0 + i * paso; c = tubos[i];
      el('ellipse', { cx: x, cy: yA - 9, rx: 21, ry: 6, fill: c === undefined || c === null ? '#3a2410' : '#5a3814' }, gg);
    }
    listón(yA, 26);
    // los tubos asoman por delante del tablero de arriba
    for (i = 0; i < n; i++) {
      x = x0 + i * paso; c = tubos[i];
      if (c === undefined || c === null) continue;
      var vis = g(gg);
      var cpid = 'yClipGr' + (K._nV2 = (K._nV2 || 0) + 1), cp = el('clipPath', { id: cpid }, el('defs', {}, gg));
      el('rect', { x: x - 30, y: -400, width: 60, height: 400 + yA - 9 }, cp);
      var t2 = g(vis, { 'clip-path': 'url(#' + cpid + ')' });
      K.tuboEnsayo(g(t2, { transform: 'translate(' + x + ',-26)' }), { liquido: c ? 4 + (i % 3) * 1.5 : 0, color: c || undefined });
    }
    return gg;
  };

  /* ── Mortero de porcelana con su mano ──────────────────────────────
     Ø 100 mm, 55 mm de alto, con pico; esmaltado por fuera y áspero por dentro. */
  K.mortero = function (p, o) {
    o = o || {}; var gg = g(p), R = 100, h = 110, ry = 17, rb = 48;
    sombraMesa(gg, 120);
    el('path', { d: 'M' + (-rb) + ' 0 L' + (-rb + 3) + ' -10 L' + (rb - 3) + ' -10 L' + rb + ' 0 Z', fill: 'url(#zPorcelana)', stroke: '#8f9ba4', 'stroke-width': .8 }, gg);
    var ext = 'M' + (-R) + ' ' + (-h) + ' C' + (-R + 2) + ' -40 ' + (-rb - 14) + ' -10 ' + (-rb + 4) + ' -10 L' + (rb - 4) + ' -10 C' + (rb + 14) + ' -10 ' + (R - 2) + ' -40 ' + R + ' ' + (-h) + ' Z';
    el('path', { d: ext, fill: 'url(#zPorcelana)', stroke: '#8f9ba4', 'stroke-width': .9 }, gg);
    // interior áspero (sin esmaltar)
    el('ellipse', { cx: 0, cy: -h, rx: R, ry: ry, fill: 'url(#zBizcocho)', stroke: '#a8b3bb', 'stroke-width': 1 }, gg);
    el('ellipse', { cx: 0, cy: -h, rx: R, ry: ry, fill: '#000', filter: 'url(#yRugoso)', opacity: .8 }, gg);
    el('ellipse', { cx: 6, cy: -h + 4, rx: R - 22, ry: ry - 6, fill: '#8f8676', opacity: .35 }, gg);
    el('ellipse', { cx: 0, cy: -h, rx: R - 1, ry: ry - .6, fill: 'none', stroke: '#fbfcfd', 'stroke-width': 3 }, gg);
    // pico
    el('path', { d: 'M' + (R - 4) + ' ' + (-h - 4) + ' Q' + (R + 14) + ' ' + (-h - 4) + ' ' + (R + 16) + ' ' + (-h + 1) + ' Q' + (R + 8) + ' ' + (-h + 6) + ' ' + (R - 4) + ' ' + (-h + 7), fill: '#f4f6f7', stroke: '#8f9ba4', 'stroke-width': .8 }, gg);
    brillo(gg, 'M' + (-R + 10) + ' ' + (-h + 14) + ' C' + (-R + 12) + ' -44 ' + (-rb - 8) + ' -18 ' + (-rb + 6) + ' -15', 3.4, .9);
    // mano (pistilo) apoyada dentro, inclinada
    var m = g(gg, { transform: 'translate(-12,' + (-h + 4) + ') rotate(28)' });
    el('path', { d: 'M-10 -200 Q-12 -208 0 -210 Q12 -208 10 -200 L14 -40 Q24 -18 20 -2 Q10 10 0 10 Q-10 10 -20 -2 Q-24 -18 -14 -40 Z', fill: 'url(#zPorcelana)', stroke: '#8f9ba4', 'stroke-width': .9 }, m);
    el('path', { d: 'M-18 -8 Q-10 6 0 7 Q10 6 18 -8', fill: 'url(#zBizcocho)', opacity: .9 }, m);
    brillo(m, 'M-6 -196 L-8 -46', 2.6, .9);
    // la mano tapa el borde de delante: repinta el borde delantero
    el('path', { d: 'M' + (-R) + ' ' + (-h) + ' A' + R + ' ' + ry + ' 0 0 0 ' + R + ' ' + (-h), fill: 'none', stroke: '#fbfcfd', 'stroke-width': 3.4 }, gg);
    el('path', { d: 'M' + (-R) + ' ' + (-h) + ' A' + R + ' ' + ry + ' 0 0 0 ' + R + ' ' + (-h), fill: 'none', stroke: '#8f9ba4', 'stroke-width': .9, transform: 'translate(0,1.6)' }, gg);
    return gg;
  };

  /* ── Escobillón ────────────────────────────────────────────────────
     Mango de alambre trenzado de 170 mm con anilla y cepillo de 80 mm con
     punta de penacho. Vertical; origen: punta del mango (abajo). */
  K.escobillon = function (p, o) {
    o = o || {}; var gg = g(p), Lm = 340, Lc = 160, yC = -Lm, rC = 22;
    // anilla del extremo
    el('ellipse', { cx: 0, cy: 12, rx: 10, ry: 14, fill: 'none', stroke: '#4a5259', 'stroke-width': 3.4 }, gg);
    el('ellipse', { cx: 0, cy: 12, rx: 10, ry: 14, fill: 'none', stroke: '#dfe5e9', 'stroke-width': 1.4 }, gg);
    // alambre trenzado
    el('rect', { x: -3.2, y: yC - Lc - 6, width: 6.4, height: Lm + Lc + 6, fill: 'url(#yAlambre)' }, gg);
    for (var y = 0; y > yC - Lc; y -= 9) el('line', { x1: -3.2, y1: y, x2: 3.2, y2: y - 5, stroke: '#3a4248', 'stroke-width': .8, opacity: .7 }, gg);
    // cerdas: mechones a los dos lados, más cortos en la punta
    var c = g(gg);
    for (y = yC; y > yC - Lc; y -= 4) {
      var t = (yC - y) / Lc, r = rC * (t > .85 ? 1 - (t - .85) * 3 : 1) * (.92 + .08 * Math.sin(y));
      el('line', { x1: -r, y1: y + 1.5, x2: r, y2: y - 1.5, stroke: 'url(#yCerda)', 'stroke-width': 3.2, 'stroke-linecap': 'round' }, c);
      el('line', { x1: -r * .9, y1: y + .6, x2: -r * .2, y2: y, stroke: '#fffaf0', 'stroke-width': 1, opacity: .8 }, c);
    }
    el('rect', { x: -1.6, y: yC - Lc, width: 3.2, height: Lc, fill: '#7a8288', opacity: .55 }, gg);
    // penacho de la punta
    for (var k = -4; k <= 4; k++) el('line', { x1: 0, y1: yC - Lc + 2, x2: k * 3, y2: yC - Lc - 16 + Math.abs(k) * 1.4, stroke: '#d8ccb2', 'stroke-width': 2.2, 'stroke-linecap': 'round' }, gg);
    return gg;
  };

  /* ── Par de guantes de nitrilo ─────────────────────────────────────
     Talla M, 240 mm de largo. Dibujados de pie, uno algo detrás del otro. */
  function guante(p, flip, osc) {
    var q = g(p, { transform: flip ? 'scale(-1,1)' : '' });
    var d = 'M-62 0 L-60 -150 C-62 -176 -80 -200 -100 -232 C-110 -248 -96 -262 -82 -250 L-48 -214 L-52 -360 C-53 -378 -30 -380 -28 -362 L-22 -262 L-20 -396 C-20 -416 4 -416 4 -396 L8 -262 L18 -384 C20 -404 44 -402 42 -382 L36 -258 L52 -340 C56 -358 78 -354 74 -336 L62 -220 C60 -180 62 -150 62 -120 L64 0 Z';
    el('path', { d: d, fill: 'url(#yNitrilo)', stroke: '#123577', 'stroke-width': 1.2, 'stroke-linejoin': 'round' }, q);
    if (osc) el('path', { d: d, fill: '#0d2350', opacity: .22 }, q);
    el('path', { d: d, fill: 'url(#yTela)' }, q);
    // puño enrollado
    el('path', { d: 'M-64 -4 Q0 -14 66 -4 L66 6 Q0 -4 -64 6 Z', fill: 'url(#yNitriloV)', stroke: '#123577', 'stroke-width': 1 }, q);
    // pliegues y brillos de goma
    [['M-12 -250 L-10 -380', 2.4], ['M26 -258 L32 -370', 2], ['M-40 -220 L-44 -346', 2], ['M58 -240 L66 -326', 1.6], ['M-50 -40 C-50 -100 -48 -150 -54 -160', 3]].forEach(function (b) {
      el('path', { d: b[0], fill: 'none', stroke: '#c9dcfb', 'stroke-width': b[1], opacity: .6, 'stroke-linecap': 'round' }, q);
    });
    el('path', { d: 'M-46 -206 C-20 -196 20 -200 40 -214', fill: 'none', stroke: '#173f88', 'stroke-width': 1.2, opacity: .6 }, q);
    el('path', { d: 'M-30 -120 C0 -110 30 -112 50 -128', fill: 'none', stroke: '#173f88', 'stroke-width': 1, opacity: .4 }, q);
    return q;
  }
  K.guantes = function (p, o) {
    o = o || {}; var gg = g(p);
    sombraMesa(gg, 240, .18);
    guante(g(gg, { transform: 'translate(54,-8) rotate(5)' }), true, true);
    guante(g(gg, { transform: 'translate(-36,0) rotate(-4)' }), false, false);
    return gg;
  };

  /* ── Bata de laboratorio ───────────────────────────────────────────
     Bata de algodón blanca de manga larga, abotonada, colgada de una percha
     de madera. Origen: gancho de la percha (arriba). */
  K.bata = function (p, o) {
    o = o || {}; var gg = g(p), y0 = 70;
    // gancho y percha
    el('path', { d: 'M0 50 L0 22 Q0 0 -16 0 Q-30 0 -30 14', fill: 'none', stroke: '#4a5259', 'stroke-width': 5, 'stroke-linecap': 'round' }, gg);
    el('path', { d: 'M0 50 L0 22 Q0 0 -16 0 Q-30 0 -30 14', fill: 'none', stroke: '#dfe5e9', 'stroke-width': 2, 'stroke-linecap': 'round' }, gg);
    el('path', { d: 'M-170 98 Q-90 52 0 50 Q90 52 170 98 L164 108 Q88 66 0 64 Q-88 66 -164 108 Z', fill: 'url(#yPercha)', stroke: '#5a3814', 'stroke-width': .9 }, gg);
    // mangas (detrás del cuerpo)
    var manga = 'M-150 110 C-196 160 -204 330 -200 470 L-150 478 C-150 360 -140 240 -116 170 Z';
    [1, -1].forEach(function (s) {
      var q = g(gg, { transform: s < 0 ? 'scale(-1,1)' : '' });
      el('path', { d: manga, fill: 'url(#yAlgodon)', stroke: '#8e9aa4', 'stroke-width': 1.1, 'stroke-linejoin': 'round' }, q);
      el('path', { d: 'M-202 448 L-150 456 L-150 478 L-200 470 Z', fill: '#e3e8ec', stroke: '#8e9aa4', 'stroke-width': 1 }, q);
      el('path', { d: 'M-176 200 C-182 280 -184 360 -180 440', fill: 'none', stroke: '#c3ccd3', 'stroke-width': 3, opacity: .8 }, q);
    });
    // cuerpo
    var cuerpo = 'M-150 108 Q-90 70 -40 68 L40 68 Q90 70 150 108 C156 220 150 420 160 620 L-160 620 C-150 420 -156 220 -150 108 Z';
    el('path', { d: cuerpo, fill: 'url(#yAlgodon)', stroke: '#8e9aa4', 'stroke-width': 1.2, 'stroke-linejoin': 'round' }, gg);
    el('path', { d: cuerpo, fill: 'url(#yTela)' }, gg);
    // cuello y solapas
    el('path', { d: 'M-40 68 Q0 92 40 68 L46 82 Q0 110 -46 82 Z', fill: '#dfe5ea', stroke: '#8e9aa4', 'stroke-width': 1 }, gg);
    el('path', { d: 'M-46 82 L-10 210 L-70 140 L-60 92 Z', fill: 'url(#yAlgodonV)', stroke: '#8e9aa4', 'stroke-width': 1.1, 'stroke-linejoin': 'round' }, gg);
    el('path', { d: 'M46 82 L10 210 L70 140 L60 92 Z', fill: 'url(#yAlgodonV)', stroke: '#8e9aa4', 'stroke-width': 1.1, 'stroke-linejoin': 'round' }, gg);
    el('path', { d: 'M-8 110 L8 110 L4 210 L-4 210 Z', fill: '#cdd5db', opacity: .8 }, gg);
    // cierre cruzado, botones y costuras
    el('line', { x1: 6, y1: 210, x2: 8, y2: 620, stroke: '#9aa6af', 'stroke-width': 1.4 }, gg);
    [250, 330, 410, 490].forEach(function (y) {
      el('circle', { cx: -10, cy: y, r: 7, fill: '#f4f6f8', stroke: '#8e9aa4', 'stroke-width': 1 }, gg);
      el('circle', { cx: -12, cy: y - 2, r: 1.2, fill: '#8e9aa4' }, gg); el('circle', { cx: -8, cy: y + 2, r: 1.2, fill: '#8e9aa4' }, gg);
    });
    // bolsillos: de pecho y dos bajos, con un bolígrafo
    el('path', { d: 'M54 200 L120 200 L118 262 L56 262 Z', fill: 'none', stroke: '#9aa6af', 'stroke-width': 1.2, 'stroke-dasharray': '4 2' }, gg);
    el('rect', { x: 66, y: 172, width: 7, height: 40, rx: 3, fill: '#1f5fb0' }, gg); el('rect', { x: 66, y: 172, width: 7, height: 10, rx: 3, fill: '#c9d3da' }, gg);
    [[-130, 420], [40, 420]].forEach(function (b) {
      el('path', { d: 'M' + b[0] + ' ' + b[1] + ' l90 0 l-2 86 l-86 0 Z', fill: 'none', stroke: '#9aa6af', 'stroke-width': 1.2, 'stroke-dasharray': '4 2' }, gg);
      el('path', { d: 'M' + b[0] + ' ' + (b[1] + 1) + ' l90 0', stroke: '#c3ccd3', 'stroke-width': 3 }, gg);
    });
    // pliegues y bajo
    el('path', { d: 'M-110 180 C-116 320 -112 470 -118 612', fill: 'none', stroke: '#c9d1d8', 'stroke-width': 4, opacity: .8 }, gg);
    el('path', { d: 'M100 270 C106 400 108 500 112 612', fill: 'none', stroke: '#d3dae0', 'stroke-width': 3, opacity: .7 }, gg);
    el('path', { d: 'M-160 612 L160 612', stroke: '#b5c0c8', 'stroke-width': 2 }, gg);
    gg._alto = 620; return gg;
  };
  /* ── Papel de filtro doblado en cono, dentro del embudo ──────────────
     Origen: vértice de abajo del cono. Ocupa el embudo de LAB.embudoDisolucion. */
  K.papelFiltro = function (p, o) {
    o = o || {}; var gg = g(p), w = o.w || 62, h = o.h || 60;
    el('path', { d: 'M0 0 L' + (-w) + ' ' + (-h) + ' Q0 ' + (-h - 8) + ' ' + w + ' ' + (-h) + ' Z', fill: '#fbfbf6', opacity: .92, stroke: '#c9cbbf', 'stroke-width': .8 }, gg);
    el('path', { d: 'M0 0 L' + (-w * .25) + ' ' + (-h - 4) + ' M0 0 L' + (w * .45) + ' ' + (-h - 3), stroke: '#dcdcd0', 'stroke-width': 1.2 }, gg);
    el('path', { d: 'M' + (-w) + ' ' + (-h) + ' Q0 ' + (-h + 9) + ' ' + w + ' ' + (-h), fill: 'none', stroke: '#c9cbbf', 'stroke-width': .9 }, gg);
    return gg;
  };

  /* ── Flecha del agua de un refrigerante montado (q: su <g> rotado) ── */
  K.flechaAgua = function (p, q, cual) {
    var y = cual === 'ent' ? -86 : -534, ptq = { x: 30 + 60, y: y };
    var m = q.getAttribute('transform') || '', a = /rotate\(([-\d.]+)/.exec(m), ang = a ? +a[1] * Math.PI / 180 : 0;
    var X = ptq.x * Math.cos(ang) - ptq.y * Math.sin(ang), Y = ptq.x * Math.sin(ang) + ptq.y * Math.cos(ang);
    var gg = g(p), dx = cual === 'ent' ? -1 : 1;
    var x0 = X + (cual === 'ent' ? 70 : 6), x1 = X + (cual === 'ent' ? 6 : 70);
    el('path', { d: 'M' + x0 + ' ' + Y + ' L' + x1 + ' ' + Y, stroke: '#1f6fb2', 'stroke-width': 7, 'stroke-linecap': 'round' }, gg);
    el('path', { d: 'M' + x1 + ' ' + (Y - 12) + ' L' + (x1 - 16 * dx * -1) + ' ' + Y + ' L' + x1 + ' ' + (Y + 12) + ' Z', fill: '#1f6fb2', transform: 'translate(' + (cual === 'ent' ? -10 : 10) + ',0)' }, gg);
    txt(gg, (x0 + x1) / 2 + (cual === 'ent' ? 26 : 26), Y - 16, cual === 'ent' ? 'entra' : 'sale', { 'font-size': 26, 'font-weight': 700, fill: '#1f6fb2', 'text-anchor': 'middle' });
    return gg;
  };

  /* ── Librito de papel indicador universal con su escala de colores ── */
  K.papelIndicador = function (p, o) {
    var gg = g(p), cols = ['#d3263a', '#e8582c', '#f08a2a', '#f5b52e', '#e9d63a', '#b9d33c', '#7cc24a', '#3fa35a', '#2e9a8a', '#2b7fb5', '#2d5aa8', '#3d3f98', '#56358c', '#4a2a6e'];
    el('rect', { x: -96, y: -64, width: 192, height: 64, rx: 4, fill: '#f6f2e6', stroke: '#9c9686', 'stroke-width': .9 }, gg);
    el('rect', { x: -96, y: -64, width: 192, height: 14, rx: 4, fill: '#2b4a7a' }, gg);
    txt(gg, 0, -53, 'pH 1-14', { 'font-size': 10, 'font-weight': 700, fill: '#fff', 'text-anchor': 'middle' });
    cols.forEach(function (c, i) {
      el('rect', { x: -91 + i * 13, y: -44, width: 12, height: 14, fill: c }, gg);
      txt(gg, -85 + i * 13, -20, String(i + 1), { 'font-size': 8, 'font-weight': 600, fill: '#2a2a2a', 'text-anchor': 'middle' });
    });
    // tira suelta delante
    el('rect', { x: 40, y: -10, width: 110, height: 9, rx: 1, fill: '#f0c64a', stroke: '#b38b1c', 'stroke-width': .6, transform: 'rotate(-6 40 -10)' }, gg);
    el('rect', { x: 120, y: -10, width: 30, height: 9, rx: 1, fill: '#7cc24a', transform: 'rotate(-6 40 -10)' }, gg);
    return gg;
  };

  /* ── Cuatro pictogramas de peligro (inflamable, corrosivo, tóxico, irritante) ── */
  function rombo(p, cx, cy, r) {
    el('path', { d: 'M' + cx + ' ' + (cy - r) + ' L' + (cx + r) + ' ' + cy + ' L' + cx + ' ' + (cy + r) + ' L' + (cx - r) + ' ' + cy + ' Z', fill: '#fff', stroke: '#d0202a', 'stroke-width': r * .12, 'stroke-linejoin': 'round' }, p);
  }
  K.pictogramas = function (p, o) {
    var gg = g(p), r = 64, s = 150, y = -r - 4;
    // GHS02 inflamable
    K.ghs(gg, -1.5 * s, y, r, 'llama');
    // GHS05 corrosivo: dos tubos que gotean sobre una mano y una superficie
    var cx = -.5 * s; rombo(gg, cx, y, r);
    el('path', { d: 'M' + (cx - 30) + ' ' + (y - 34) + ' l14 -6 l6 14 l-14 6 Z M' + (cx + 6) + ' ' + (y - 36) + ' l14 -6 l6 14 l-14 6 Z', fill: '#111' }, gg);
    el('path', { d: 'M' + (cx - 20) + ' ' + (y - 20) + ' l0 10 M' + (cx + 16) + ' ' + (y - 22) + ' l0 12', stroke: '#111', 'stroke-width': 3, 'stroke-dasharray': '3 3' }, gg);
    el('path', { d: 'M' + (cx - 34) + ' ' + (y + 8) + ' l20 0 l0 6 l-20 0 Z M' + (cx - 12) + ' ' + (y + 6) + ' q4 -6 8 0', fill: '#111', stroke: '#111', 'stroke-width': 1.5 }, gg);
    el('path', { d: 'M' + (cx + 4) + ' ' + (y + 6) + ' l30 0 l0 8 l-30 0 Z', fill: '#111' }, gg);
    el('path', { d: 'M' + (cx - 40) + ' ' + (y + 22) + ' l80 0', stroke: '#111', 'stroke-width': 3 }, gg);
    // GHS06 toxicidad aguda: calavera y tibias
    cx = .5 * s; rombo(gg, cx, y, r);
    el('path', { d: 'M' + (cx - 24) + ' ' + (y + 20) + ' L' + (cx + 24) + ' ' + (y + 34) + ' M' + (cx + 24) + ' ' + (y + 20) + ' L' + (cx - 24) + ' ' + (y + 34), stroke: '#111', 'stroke-width': 6, 'stroke-linecap': 'round' }, gg);
    el('path', { d: 'M' + (cx - 17) + ' ' + (y - 4) + ' a17 17 0 1 1 34 0 l0 8 l-6 4 l0 6 l-22 0 l0 -6 l-6 -4 Z', fill: '#111' }, gg);
    el('circle', { cx: cx - 7, cy: y - 6, r: 5, fill: '#fff' }, gg); el('circle', { cx: cx + 7, cy: y - 6, r: 5, fill: '#fff' }, gg);
    el('path', { d: 'M' + cx + ' ' + (y + 1) + ' l-3 5 l6 0 Z', fill: '#fff' }, gg);
    // GHS07 irritante: signo de exclamación
    cx = 1.5 * s; rombo(gg, cx, y, r);
    el('rect', { x: cx - 5.5, y: y - 34, width: 11, height: 42, rx: 4, fill: '#111' }, gg);
    el('circle', { cx: cx, cy: y + 22, r: 6.5, fill: '#111' }, gg);
    [['Inflamable', -1.5], ['Corrosivo', -.5], ['Tóxico', .5], ['Irritante', 1.5]].forEach(function (q) {
      txt(gg, q[1] * s, 22, q[0], { 'font-size': 18, 'font-weight': 700, fill: '#1e2b36', 'text-anchor': 'middle' });
    });
    return gg;
  };
  /* ── Pinza de tres dedos ───────────────────────────────────────────
     Varilla de Ø 10 × 140 mm y cabeza con dos mordazas curvas (dos dedos arriba,
     uno abajo) forradas de corcho y tornillo de mariposa. Origen: extremo de la
     varilla; la boca (centro del objeto) queda en (o.boca || 330, 0). o.ro: radio
     del objeto sujeto (px; 0 = sin objeto, mordazas casi cerradas). */
  K.pinzaTresDedos = function (p, o) {
    o = o || {}; var gg = g(p), xb = o.boca || 330, ro = Math.max(o.ro || 0, 8), xa = xb - ro - 70;
    // varilla
    el('rect', { x: 0, y: -6, width: xa + 10, height: 12, rx: 3, fill: 'url(#kCromoV)', stroke: '#4d5963', 'stroke-width': .8 }, gg);
    el('line', { x1: 4, y1: -3.4, x2: xa, y2: -3.4, stroke: '#fff', 'stroke-width': 1.4, opacity: .8 }, gg);
    var mordaza = function (sgn, trasera) {
      var y0 = sgn * 8, yR = sgn * (ro + 12), d = 'M' + xa + ' ' + y0 + ' C' + (xa + 30) + ' ' + (y0 + sgn * 6) + ' ' + (xb - ro - 20) + ' ' + yR + ' ' + xb + ' ' + yR +
        ' C' + (xb + ro * .7 + 10) + ' ' + yR + ' ' + (xb + ro + 18) + ' ' + (sgn * ro * .6) + ' ' + (xb + ro + 14) + ' ' + (sgn * 4) +
        ' L' + (xb + ro + 6) + ' ' + (sgn * 5) + ' C' + (xb + ro + 8) + ' ' + (sgn * ro * .5) + ' ' + (xb + ro * .6) + ' ' + (yR - sgn * 9) + ' ' + xb + ' ' + (yR - sgn * 9) +
        ' C' + (xb - ro - 14) + ' ' + (yR - sgn * 9) + ' ' + (xa + 30) + ' ' + (y0 - sgn * 2) + ' ' + xa + ' ' + (y0 - sgn * 4) + ' Z';
      var q = g(gg, trasera ? { transform: 'translate(8,' + (-sgn * 3) + ')', opacity: .75 } : {});
      el('path', { d: d, fill: 'url(#zAceroNegroV)', stroke: '#0b0f12', 'stroke-width': .9 }, q);
      el('path', { d: 'M' + (xa + 10) + ' ' + (y0 + sgn * 1) + ' C' + (xa + 34) + ' ' + (y0 + sgn * 6) + ' ' + (xb - ro - 20) + ' ' + (yR - sgn * 2) + ' ' + (xb - 6) + ' ' + (yR - sgn * 2), fill: 'none', stroke: '#9aa6b0', 'stroke-width': 1.4, opacity: .6 }, q);
      // forro de corcho por dentro de la punta
      el('path', { d: 'M' + (xb - ro * .5) + ' ' + (yR - sgn * 9) + ' C' + (xb + ro * .5) + ' ' + (yR - sgn * 9) + ' ' + (xb + ro + 4) + ' ' + (sgn * ro * .5) + ' ' + (xb + ro + 5) + ' ' + (sgn * 5), fill: 'none', stroke: '#c48a4f', 'stroke-width': 6, 'stroke-linecap': 'round' }, q);
    };
    mordaza(-1, true);    // segundo dedo de arriba, algo detrás
    mordaza(1, false);
    mordaza(-1, false);
    // articulación y tornillo de mariposa que cierra las mordazas
    el('rect', { x: xa - 14, y: -16, width: 28, height: 32, rx: 5, fill: 'url(#kAlu)', stroke: '#55616b', 'stroke-width': .8 }, gg);
    el('circle', { cx: xa, cy: 0, r: 4, fill: 'url(#kCromo)', stroke: '#4d5963', 'stroke-width': .6 }, gg);
    var xt = xa + 46;
    el('rect', { x: xt - 3, y: -ro - 46, width: 6, height: 2 * ro + 64, fill: 'url(#kCromo)', stroke: '#4d5963', 'stroke-width': .6 }, gg);
    el('path', { d: 'M' + (xt - 16) + ' ' + (-ro - 52) + ' q16 -11 32 0 q-7 9 -16 8 q-9 1 -16 -8 z', fill: 'url(#zLaton)', stroke: '#5a420e', 'stroke-width': .7 }, gg);
    el('rect', { x: xt - 7, y: ro + 14, width: 14, height: 8, rx: 2, fill: 'url(#kAlu)', stroke: '#55616b', 'stroke-width': .6 }, gg);
    return gg;
  };
})();
