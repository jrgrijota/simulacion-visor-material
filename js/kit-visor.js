/*
 * Visor de material de laboratorio · piezas nuevas (boceto, 2026-12-21).
 * Mismo lenguaje que la biblioteca: 2 px = 1 mm, vista frontal con las bocas
 * algo vistas desde arriba (elipses), luz arriba a la izquierda.
 * Origen (0, 0): centro de la base, apoyada en la mesa; y hacia arriba es negativo.
 * Necesita kit.js (K.el, K.g, K.defs) y kit-valoracion.js (K.defsVal).
 */
(function () {
  'use strict';
  var K = window.KIT, el = K.el, g = K.g, txt = K.txt;
  var AZUL = '#1a3a7c';

  K.defsVisor = function (svg) {
    var d = el('defs', {}, svg);
    function grad(id, horiz, stops, extra) {
      var gr = el('linearGradient', Object.assign(horiz ? { id: id, x1: 0, y1: 0, x2: 1, y2: 0 } : { id: id, x1: 0, y1: 0, x2: 0, y2: 1 }, extra || {}), d);
      stops.forEach(function (s) { el('stop', { offset: s[0], 'stop-color': s[1], 'stop-opacity': s[2] == null ? 1 : s[2] }, gr); });
    }
    function rad(id, a, stops) { var gr = el('radialGradient', Object.assign({ id: id }, a), d); stops.forEach(function (s) { el('stop', { offset: s[0], 'stop-color': s[1], 'stop-opacity': s[2] == null ? 1 : s[2] }, gr); }); }
    // hierro fundido pintado (martelé gris azulado)
    grad('zFundido', true, [[0, '#1b252e'], [.1, '#3c4b58'], [.24, '#6c7e8d'], [.34, '#55687a'], [.6, '#334250'], [.85, '#25313b'], [1, '#121a20']]);
    grad('zFundidoV', false, [[0, '#7d8f9e'], [.25, '#4d5f6e'], [1, '#1d2730']]);
    // tubo de cromo del mechero
    grad('zTuboCromo', true, [[0, '#4c5862'], [.08, '#9aa6b0'], [.2, '#f4f7f9'], [.3, '#ffffff'], [.42, '#bcc6ce'], [.58, '#7c8994'], [.75, '#aeb8c1'], [.9, '#dfe5ea'], [1, '#66727c']]);
    grad('zLaton', true, [[0, '#5e4510'], [.14, '#a98426'], [.3, '#f1db8c'], [.42, '#d3ae46'], [.62, '#9a741c'], [.82, '#c9a33d'], [1, '#5a420e']]);
    grad('zLatonV', false, [[0, '#f1db8c'], [.4, '#c9a33d'], [1, '#6a4f12']]);
    // goma de látex ámbar del tubo de gas
    grad('zGoma', false, [[0, '#f4b25e'], [.35, '#d9782a'], [.75, '#9c4814'], [1, '#6a2c08']]);
    // porcelana esmaltada y bizcocho (sin esmaltar)
    grad('zPorcelana', true, [[0, '#9aa5ad'], [.1, '#d9dfe3'], [.26, '#ffffff'], [.5, '#f6f8f9'], [.78, '#dfe4e8'], [.92, '#bcc5cc'], [1, '#8f9ba4']]);
    grad('zPorcelanaIn', true, [[0, '#ffffff'], [.35, '#eef2f4'], [.7, '#d6dde2'], [1, '#b7c1c8']]);
    grad('zBizcocho', true, [[0, '#a59c8c'], [.25, '#e3dccd'], [.6, '#d2c9b8'], [1, '#8f8676']]);
    // acero del trípode (pintado en negro mate con brillos)
    grad('zAceroNegro', true, [[0, '#0b0f12'], [.22, '#3b454d'], [.34, '#6a757e'], [.48, '#2b3339'], [1, '#090c0e']]);
    grad('zAceroNegroV', false, [[0, '#5d6872'], [.4, '#2a3238'], [1, '#0d1114']]);
    // tela metálica y disco cerámico
    grad('zCeramica', false, [[0, '#f5f2ea'], [.6, '#e4dfd2'], [1, '#c9c2b2']]);
    // madera de haya barnizada
    grad('zHaya', false, [[0, '#f3d3a0'], [.25, '#dcae6f'], [.7, '#bf8a4b'], [1, '#8c5b2a']]);
    grad('zHayaH', true, [[0, '#8c5b2a'], [.2, '#d9a865'], [.5, '#ecc68c'], [.8, '#c9944f'], [1, '#7d4f22']]);
    // llama
    grad('zLlamaAmarilla', false, [[0, '#fff3c4', 0], [.06, '#ffe08a', .55], [.3, '#ffc13d', .92], [.62, '#ff9b23', .9], [.86, '#ff7a1a', .75], [1, '#ff6a12', .55]], { x1: 0, y1: 1, x2: 0, y2: 0 });
    grad('zLlamaExt', false, [[0, '#4a68ff', .8], [.35, '#7a78ff', .55], [.75, '#a890ff', .3], [1, '#d8c4ff', .05]], { x1: 0, y1: 1, x2: 0, y2: 0 });
    grad('zLlamaInt', false, [[0, '#1d3cff', .95], [.55, '#4f7dff', .9], [1, '#bcd2ff', .95]], { x1: 0, y1: 1, x2: 0, y2: 0 });
    rad('zHalo', { cx: .5, cy: .5, r: .5 }, [[0, '#fff2c8', .75], [.5, '#ffd27a', .25], [1, '#ffd27a', 0]]);
    rad('zHaloAzul', { cx: .5, cy: .5, r: .5 }, [[0, '#cfdcff', .55], [.5, '#8eaaff', .18], [1, '#8eaaff', 0]]);
    rad('zAgujero', { cx: .5, cy: .5, r: .6 }, [[0, '#000'], [.7, '#14181b'], [1, '#2f363c']]);
    d.insertAdjacentHTML('beforeend',
      '<filter id="zB1" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="1.1"/></filter>' +
      '<filter id="zB3" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3"/></filter>' +
      '<filter id="zB8" x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation="8"/></filter>' +
      '<filter id="zGrano" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="4"/><feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 .22 0"/><feComposite in2="SourceGraphic" operator="in"/></filter>' +
      '<filter id="zVeta" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".012 .35" numOctaves="3" seed="9"/><feColorMatrix values="0 0 0 0 .35  0 0 0 0 .2  0 0 0 0 .08  0 0 0 .55 0"/><feComposite in2="SourceGraphic" operator="in"/></filter>');
    return d;
  };

  function sombraMesa(p, w, op) {
    el('ellipse', { cx: 4, cy: 2, rx: w / 2 + 8, ry: 6, fill: '#1f2e3a', opacity: op == null ? .22 : op, filter: 'url(#zB3)' }, p);
    el('ellipse', { cx: 0, cy: 0, rx: w / 2, ry: 2, fill: '#10181f', opacity: .35, filter: 'url(#zB1)' }, p);
  }

  /* ── Mechero Bunsen ───────────────────────────────────────────
     Base de fundición, tubo cromado de Ø 13 mm, anillo regulador de aire con
     su ventana, boquilla de latón con el tubo de goma, y la llama.
     o.aire: 0 (cerrada: llama amarilla y luminosa) a 1 (abierta: azul con cono).
     o.llama: false para apagado. Alto: 132 mm de mechero (264 px) + llama.       */
  K.mechero = function (p, o) {
    o = o || {}; var gg = g(p), aire = o.aire == null ? 1 : o.aire, top = -264;
    sombraMesa(gg, 190);
    // tubo de goma (sale hacia la derecha y baja a la mesa)
    if (o.goma !== false) {
      el('path', { d: 'M118 -30 C170 -30 186 -18 196 -2 L232 0', fill: 'none', stroke: '#6a2c08', 'stroke-width': 21, 'stroke-linecap': 'round' }, gg);
      el('path', { d: 'M118 -30 C170 -30 186 -18 196 -2 L232 0', fill: 'none', stroke: '#d9782a', 'stroke-width': 17, 'stroke-linecap': 'round' }, gg);
      el('path', { d: 'M118 -35 C166 -35 183 -25 193 -10', fill: 'none', stroke: '#ffd29a', 'stroke-width': 3, opacity: .7, 'stroke-linecap': 'round' }, gg);
    }
    // boquilla de latón con estrías (oliva)
    var bq = g(gg);
    el('rect', { x: 52, y: -40, width: 74, height: 20, rx: 4, fill: 'url(#zLatonV)', stroke: '#5a420e', 'stroke-width': .8 }, bq);
    for (var k = 0; k < 4; k++) el('path', { d: 'M' + (92 + k * 9) + ' -42 L' + (99 + k * 9) + ' -30 L' + (92 + k * 9) + ' -18', fill: 'none', stroke: '#5a420e', 'stroke-width': 1.2, opacity: .7 }, bq);
    el('rect', { x: 54, y: -37, width: 70, height: 3, rx: 1.5, fill: '#fff6d0', opacity: .7 }, bq);
    // base de fundición (cono bajo con reborde)
    var base = 'M-94 0 L-94 -7 Q-93 -13 -80 -17 Q-50 -26 -30 -42 Q-24 -48 -16 -50 L16 -50 Q24 -48 30 -42 Q50 -26 80 -17 Q93 -13 94 -7 L94 0 Z';
    el('path', { d: base, fill: 'url(#zFundido)', stroke: '#0f151a', 'stroke-width': 1 }, gg);
    el('path', { d: base, fill: '#000', filter: 'url(#zGrano)', opacity: .6 }, gg);
    el('path', { d: 'M-86 -14 Q-56 -24 -34 -40', fill: 'none', stroke: '#a9bac8', 'stroke-width': 2.4, opacity: .55, 'stroke-linecap': 'round' }, gg);
    el('path', { d: 'M-94 -7 L94 -7', stroke: '#0c1216', 'stroke-width': 1.2, opacity: .5 }, gg);
    el('rect', { x: -94, y: -7, width: 188, height: 7, fill: 'url(#zFundidoV)', opacity: .35 }, gg);
    // tubo cromado
    el('rect', { x: -13, y: top, width: 26, height: -top - 48, fill: 'url(#zTuboCromo)', stroke: '#3c4650', 'stroke-width': .8 }, gg);
    // boca del tubo, algo vista desde arriba
    el('ellipse', { cx: 0, cy: top, rx: 13, ry: 3.4, fill: '#2a3036', stroke: '#8d99a3', 'stroke-width': 1.2 }, gg);
    // anillo regulador de aire con su ventana (abierta según «aire»)
    var yA = -112, hA = 40;
    el('rect', { x: -16, y: yA, width: 32, height: hA, rx: 2, fill: 'url(#zTuboCromo)', stroke: '#3c4650', 'stroke-width': .9 }, gg);
    for (k = 0; k < 9; k++) el('line', { x1: -16, y1: yA + 3 + k * 4.2, x2: -12, y2: yA + 3 + k * 4.2, stroke: '#46525c', 'stroke-width': .8, opacity: .55 }, gg);
    var wv = 13, hv = 22, xv = -wv / 2, yv = yA + 9, abierto = Math.max(0, Math.min(1, aire));
    el('rect', { x: xv, y: yv, width: wv, height: hv, rx: 5, fill: '#5b666f' }, gg);
    if (abierto > .02) el('rect', { x: xv, y: yv, width: wv * abierto, height: hv, rx: Math.min(5, wv * abierto / 2), fill: 'url(#zAgujero)' }, gg);
    el('rect', { x: xv, y: yv, width: wv, height: hv, rx: 5, fill: 'none', stroke: '#2b3238', 'stroke-width': 1 }, gg);
    el('line', { x1: -15, y1: yA + 1, x2: 15, y2: yA + 1, stroke: '#fff', 'stroke-width': 1, opacity: .7 }, gg);
    // brillo vertical del tubo
    el('rect', { x: -6.5, y: top + 6, width: 2.6, height: -top - 60, fill: '#fff', opacity: .75 }, gg);
    if (o.llama === false) return gg;
    // llama
    var L = g(gg, { transform: 'translate(0,' + (top - 1) + ')' });
    if (abierto < .5) {
      var h = 150;
      el('ellipse', { cx: 0, cy: -h * .45, rx: 70, ry: h * .62, fill: 'url(#zHalo)' }, L);
      el('path', { d: 'M-12 0 C-26 -30 -24 -70 -10 -' + h * .78 + ' C-4 -' + h * .9 + ' -6 -' + h + ' 2 -' + (h + 8) + ' C8 -' + h * .9 + ' 12 -' + h * .8 + ' 14 -' + h * .7 + ' C26 -60 24 -28 12 0 Z', fill: 'url(#zLlamaAmarilla)', filter: 'url(#zB1)' }, L);
      el('path', { d: 'M-7 -2 C-14 -26 -12 -56 -2 -' + h * .62 + ' C5 -60 9 -30 7 -2 Z', fill: '#fff6d2', opacity: .75, filter: 'url(#zB3)' }, L);
      el('path', { d: 'M-11 -1 Q0 -16 11 -1', fill: '#3f63ff', opacity: .55, filter: 'url(#zB1)' }, L);
      // hollín en la punta: luminosa porque hay carbono sin quemar
      el('path', { d: 'M-3 -' + (h - 4) + ' Q2 -' + (h + 14) + ' 6 -' + (h - 2), fill: 'none', stroke: '#6b3a12', 'stroke-width': 2.5, opacity: .35, filter: 'url(#zB1)' }, L);
    } else {
      var he = 120, hi = 44;
      el('ellipse', { cx: 0, cy: -he * .45, rx: 50, ry: he * .6, fill: 'url(#zHaloAzul)' }, L);
      el('path', { d: 'M-13 0 C-20 -30 -16 -' + he * .7 + ' 0 -' + he + ' C16 -' + he * .7 + ' 20 -30 13 0 Z', fill: 'url(#zLlamaExt)', filter: 'url(#zB1)' }, L);
      el('path', { d: 'M-10 0 C-12 -16 -6 -' + hi * .8 + ' 0 -' + hi + ' C6 -' + hi * .8 + ' 12 -16 10 0 Z', fill: 'url(#zLlamaInt)', filter: 'url(#zB1)' }, L);
      el('path', { d: 'M-5 -2 C-6 -14 -3 -' + hi * .7 + ' 0 -' + hi * .82 + ' C3 -' + hi * .7 + ' 6 -14 5 -2 Z', fill: '#e8f0ff', opacity: .55, filter: 'url(#zB1)' }, L);
    }
    gg._top = top; return gg;
  };

  /* ── Trípode de hierro ─────────────────────────────────────────
     Aro de Ø 110 mm a 200 mm de altura y tres patas de Ø 8 mm.            */
  K.tripode = function (p, o) {
    o = o || {}; var gg = g(p), H = o.alto || 400, rx = 110, ry = 19, yR = -H;
    if (o.parte !== 'delante') sombraMesa(gg, 330, .16);
    var pata = function (ang, delante) {
      var a = ang * Math.PI / 180, x0 = rx * Math.cos(a), y0 = yR + ry * Math.sin(a), x1 = x0 * 1.42, y1 = 7 * Math.sin(a) - (delante ? 0 : 8);
      el('line', { x1: x0, y1: y0, x2: x1, y2: y1, stroke: '#07090b', 'stroke-width': 17, 'stroke-linecap': 'round' }, gg);
      el('line', { x1: x0, y1: y0, x2: x1, y2: y1, stroke: 'url(#zAceroNegroV)', 'stroke-width': 14, 'stroke-linecap': 'round' }, gg);
      el('line', { x1: x0 - 3, y1: y0 + 4, x2: x1 - 3.6, y2: y1 - 6, stroke: '#9aa6b0', 'stroke-width': 2.2, opacity: delante ? .7 : .35, 'stroke-linecap': 'round' }, gg);
      el('ellipse', { cx: x1, cy: y1 + 1, rx: 11, ry: 3, fill: '#05070a', opacity: .6, filter: 'url(#zB1)' }, gg);
    };
    var parte = o.parte || 'todo';
    if (parte !== 'delante') pata(-90, false);
    if (parte === 'atras') return gg;
    if (parte === 'delante') gg.innerHTML = '';
    // mitad trasera del aro
    el('path', { d: 'M' + (-rx) + ' ' + yR + ' A' + rx + ' ' + ry + ' 0 0 1 ' + rx + ' ' + yR, fill: 'none', stroke: '#07090b', 'stroke-width': 14 }, gg);
    el('path', { d: 'M' + (-rx) + ' ' + yR + ' A' + rx + ' ' + ry + ' 0 0 1 ' + rx + ' ' + yR, fill: 'none', stroke: '#3a434a', 'stroke-width': 9 }, gg);
    pata(30, true); pata(150, true);
    // mitad delantera del aro, con brillo
    el('path', { d: 'M' + (-rx) + ' ' + yR + ' A' + rx + ' ' + ry + ' 0 0 0 ' + rx + ' ' + yR, fill: 'none', stroke: '#07090b', 'stroke-width': 15 }, gg);
    el('path', { d: 'M' + (-rx) + ' ' + yR + ' A' + rx + ' ' + ry + ' 0 0 0 ' + rx + ' ' + yR, fill: 'none', stroke: '#2d353b', 'stroke-width': 11 }, gg);
    el('path', { d: 'M' + (-rx + 6) + ' ' + (yR - 3) + ' A' + (rx - 6) + ' ' + (ry - 2) + ' 0 0 0 ' + (rx * .4) + ' ' + (yR + ry - 4), fill: 'none', stroke: '#a7b3bc', 'stroke-width': 2.2, opacity: .65 }, gg);
    gg._yAro = yR; return gg;
  };

  /* ── Rejilla (tela metálica con disco cerámico) ─────────────────
     125 × 125 mm, tumbada, vista algo desde arriba (fondo = 0,2).          */
  K.rejilla = function (p, o) {
    o = o || {}; var gg = g(p), W = 125, D = 125 * .2 * 2, x0 = -W, x1 = W, yF = 0, yB = -D;
    el('path', { d: 'M' + x0 + ' ' + (yF + 4) + ' L' + x1 + ' ' + (yF + 4) + ' L' + x1 + ' ' + yF + ' L' + x0 + ' ' + yF + ' Z', fill: '#262d33' }, gg);
    el('path', { d: 'M' + (x0 + 6) + ' ' + yB + ' L' + (x1 - 6) + ' ' + yB + ' L' + x1 + ' ' + yF + ' L' + x0 + ' ' + yF + ' Z', fill: '#9aa4ab', opacity: .45 }, gg);
    var malla = g(gg, { stroke: '#4e5860', 'stroke-width': .8, opacity: .9 });
    for (var i = 1; i < 26; i++) { var t = i / 26; el('line', { x1: x0 + 6 * (1 - 0) + (x1 - x0 - 12) * t, y1: yB, x2: x0 + (x1 - x0) * t, y2: yF, }, malla); }
    for (i = 1; i < 10; i++) { t = i / 10; var xa = x0 + 6 * (1 - t), xb = x1 - 6 * (1 - t); el('line', { x1: xa, y1: yB + (yF - yB) * t, x2: xb, y2: yB + (yF - yB) * t }, malla); }
    // disco cerámico en el centro
    el('ellipse', { cx: 0, cy: (yF + yB) / 2, rx: 82, ry: 17, fill: 'url(#zCeramica)', stroke: '#b6ad9a', 'stroke-width': .8 }, gg);
    el('ellipse', { cx: 0, cy: (yF + yB) / 2, rx: 82, ry: 17, fill: '#000', filter: 'url(#zGrano)', opacity: .5 }, gg);
    // borde plegado
    el('path', { d: 'M' + (x0 + 6) + ' ' + yB + ' L' + (x1 - 6) + ' ' + yB + ' L' + x1 + ' ' + yF + ' L' + x0 + ' ' + yF + ' Z', fill: 'none', stroke: '#2f373d', 'stroke-width': 2.4, 'stroke-linejoin': 'round' }, gg);
    el('line', { x1: x0 + 2, y1: yF - 1, x2: x1 - 2, y2: yF - 1, stroke: '#c7d0d6', 'stroke-width': 1, opacity: .7 }, gg);
    gg._alto = D; return gg;
  };

  /* ── Cápsula de porcelana ────────────────────────────────────────
     Ø 75 mm, 30 mm de alto, esmaltada por dentro y con pico.               */
  K.capsula = function (p, o) {
    o = o || {}; var gg = g(p), R = 75, h = 60, ry = 13, rb = 34;
    sombraMesa(gg, 90);
    // pie sin esmaltar
    el('path', { d: 'M' + (-rb) + ' 0 L' + (-rb + 2) + ' -6 L' + (rb - 2) + ' -6 L' + rb + ' 0 Z', fill: 'url(#zBizcocho)' }, gg);
    // cuerpo exterior
    var ext = 'M' + (-R) + ' ' + (-h) + ' C' + (-R + 4) + ' -18 ' + (-rb - 8) + ' -6 ' + (-rb + 2) + ' -6 L' + (rb - 2) + ' -6 C' + (rb + 8) + ' -6 ' + (R - 4) + ' -18 ' + R + ' ' + (-h) + ' Z';
    el('path', { d: ext, fill: 'url(#zPorcelana)', stroke: '#8f9ba4', 'stroke-width': .8 }, gg);
    // interior visto por la boca
    el('ellipse', { cx: 0, cy: -h, rx: R, ry: ry, fill: 'url(#zPorcelanaIn)', stroke: '#a8b3bb', 'stroke-width': 1 }, gg);
    el('ellipse', { cx: 4, cy: -h + 3, rx: R - 16, ry: ry - 5, fill: '#c9d1d7', opacity: .55 }, gg);
    if (o.residuo) el('ellipse', { cx: 4, cy: -h + 4, rx: 26, ry: 5, fill: '#e9f3fb', stroke: '#9fb6c8', 'stroke-width': .6 }, gg);
    // pico a la izquierda
    el('path', { d: 'M' + (-R + 2) + ' ' + (-h - 4) + ' Q' + (-R - 12) + ' ' + (-h - 3) + ' ' + (-R - 14) + ' ' + (-h + 1) + ' Q' + (-R - 8) + ' ' + (-h + 5) + ' ' + (-R + 4) + ' ' + (-h + 6), fill: '#f4f6f7', stroke: '#8f9ba4', 'stroke-width': .8 }, gg);
    el('path', { d: 'M' + (-R + 10) + ' ' + (-h + 10) + ' C' + (-R + 12) + ' -24 ' + (-rb - 6) + ' -12 ' + (-rb + 4) + ' -10', fill: 'none', stroke: '#fff', 'stroke-width': 3, opacity: .9, 'stroke-linecap': 'round' }, gg);
    return gg;
  };

  /* ── Crisol con tapa ───────────────────────────────────────────── */
  K.crisol = function (p, o) {
    o = o || {}; var gg = g(p), rt = 34, rb = 21, h = 80, ry = 6;
    sombraMesa(gg, 52);
    el('path', { d: 'M' + (-rt) + ' ' + (-h) + ' L' + (-rb) + ' -2 Q' + (-rb) + ' 0 ' + (-rb + 3) + ' 0 L' + (rb - 3) + ' 0 Q' + rb + ' 0 ' + rb + ' -2 L' + rt + ' ' + (-h) + ' Z', fill: 'url(#zPorcelana)', stroke: '#8f9ba4', 'stroke-width': .8 }, gg);
    el('path', { d: 'M' + (-rb + 1) + ' -12 L' + (rb - 1) + ' -12 L' + rb + ' -2 Q' + rb + ' 0 ' + (rb - 3) + ' 0 L' + (-rb + 3) + ' 0 Q' + (-rb) + ' 0 ' + (-rb) + ' -2 Z', fill: 'url(#zBizcocho)', opacity: .9 }, gg);
    el('line', { x1: -rt + 8, y1: -h + 6, x2: -rb + 6, y2: -16, stroke: '#fff', 'stroke-width': 3, opacity: .85, 'stroke-linecap': 'round' }, gg);
    // tapa algo ladeada
    var t = g(gg, { transform: 'translate(0,' + (-h) + ') rotate(' + (o.tapaGiro == null ? -6 : o.tapaGiro) + ')' });
    el('ellipse', { cx: 0, cy: 0, rx: rt + 5, ry: ry, fill: '#cfd6db', stroke: '#8f9ba4', 'stroke-width': .8 }, t);
    el('path', { d: 'M' + (-rt - 4) + ' -1 Q0 -13 ' + (rt + 4) + ' -1 Q0 6 ' + (-rt - 4) + ' -1 Z', fill: 'url(#zPorcelana)', stroke: '#8f9ba4', 'stroke-width': .8 }, t);
    el('path', { d: 'M-8 -6 Q-8 -16 0 -16 Q8 -16 8 -6 Z', fill: 'url(#zPorcelana)', stroke: '#8f9ba4', 'stroke-width': .8 }, t);
    el('path', { d: 'M' + (-rt + 2) + ' -3 Q-14 -9 -2 -10', fill: 'none', stroke: '#fff', 'stroke-width': 2.4, opacity: .9, 'stroke-linecap': 'round' }, t);
    return gg;
  };

  /* ── Tubo de ensayo ───────────────────────────────────────────────
     Ø 16 × 150 mm, fondo redondo y boca con reborde. o.liquido: mL (≈ 0-20),
     o.color: color del líquido. (0, 0): punto más bajo del fondo.             */
  K.tuboEnsayo = function (p, o) {
    o = o || {}; var gg = g(p), r = 16, L = 300, top = -L;
    var perfil = 'M' + (-r) + ' ' + top + ' L' + (-r) + ' ' + (-r) + ' A' + r + ' ' + r + ' 0 0 0 ' + r + ' ' + (-r) + ' L' + r + ' ' + top;
    el('path', { d: perfil + ' Z', fill: '#f6fafc', opacity: .45 }, gg);
    var hL = (o.liquido || 0) * 11.5;                 // 1 mL ≈ 5,75 mm en un tubo de Ø 14,5 interior
    if (hL > 0) {
      var ri = r - 1.6, yl = -hL;
      el('path', { d: 'M' + (-ri) + ' ' + yl + ' L' + (-ri) + ' ' + (-r) + ' A' + ri + ' ' + ri + ' 0 0 0 ' + ri + ' ' + (-r) + ' L' + ri + ' ' + yl + ' Q0 ' + (yl + 7) + ' ' + (-ri) + ' ' + yl + ' Z', fill: o.color || '#7fb6e6', opacity: .78 }, gg);
      el('path', { d: 'M' + (-ri) + ' ' + yl + ' Q0 ' + (yl + 7) + ' ' + ri + ' ' + yl, fill: 'none', stroke: '#2b5a85', 'stroke-width': 1, opacity: .6 }, gg);
      el('rect', { x: -ri, y: yl, width: ri * 2, height: hL - r, fill: 'url(#wLiq)', opacity: .5 }, gg);
    }
    el('path', { d: perfil, fill: 'none', stroke: '#33506a', 'stroke-width': 1.1 }, gg);
    el('path', { d: perfil + ' Z', fill: 'url(#vTubo)', opacity: .9 }, gg);
    // boca con reborde
    el('ellipse', { cx: 0, cy: top, rx: r + 2.5, ry: 4, fill: '#f6fafc', 'fill-opacity': .35, stroke: '#33506a', 'stroke-width': 1.3 }, gg);
    el('path', { d: 'M' + (-r - 2.5) + ' ' + top + ' L' + (-r - 2.5) + ' ' + (top + 5) + ' Q0 ' + (top + 11) + ' ' + (r + 2.5) + ' ' + (top + 5) + ' L' + (r + 2.5) + ' ' + top, fill: 'none', stroke: '#33506a', 'stroke-width': 1 }, gg);
    el('rect', { x: -r + 4, y: top + 14, width: 3.4, height: L - 40, rx: 1.7, fill: '#fff', opacity: .85 }, gg);
    el('path', { d: 'M' + (-r + 6) + ' ' + (-r + 2) + ' A' + (r - 6) + ' ' + (r - 6) + ' 0 0 0 ' + (-2) + ' ' + (-4), fill: 'none', stroke: '#fff', 'stroke-width': 2, opacity: .7 }, gg);
    gg._top = top; return gg;
  };

  /* ── Pinza de madera para tubos ───────────────────────────────────
     Dos listones de haya de 180 mm con muelle de alambre. Dibujada en
     horizontal con la boca (mordaza) a la izquierda en (0, 0).
     o.abierta: mm de apertura de la boca (0-16; 0). Para inclinarla, rotar el <g>. */
  K.pinzaMadera = function (p, o) {
    o = o || {}; var gg = g(p), L = 360, e = 11, ab = (o.abierta || 0) * 2;
    // listón de arriba
    var arriba = g(gg, { transform: 'rotate(' + (-ab / 6) + ' 250 0)' });
    var listón = function (q, y, sup) {
      el('path', { d: 'M0 ' + (y - e) + ' L' + L + ' ' + (y - e + 2) + ' Q' + (L + 6) + ' ' + (y) + ' ' + L + ' ' + (y + e - 2) + ' L0 ' + (y + e) + ' Z', fill: 'url(#zHaya)', stroke: '#6e4519', 'stroke-width': .9 }, q);
      el('path', { d: 'M0 ' + (y - e) + ' L' + L + ' ' + (y - e + 2) + ' Q' + (L + 6) + ' ' + (y) + ' ' + L + ' ' + (y + e - 2) + ' L0 ' + (y + e) + ' Z', fill: '#000', filter: 'url(#zVeta)', opacity: .9 }, q);
      el('line', { x1: 4, y1: y - e + 2, x2: L - 6, y2: y - e + 3.6, stroke: '#ffe8c2', 'stroke-width': 1.6, opacity: .75 }, q);
      // muesca de la mordaza
      el('path', { d: sup ? 'M8 ' + (y + e) + ' Q26 ' + (y + 1) + ' 44 ' + (y + e) : 'M8 ' + (y - e) + ' Q26 ' + (y - 1) + ' 44 ' + (y - e), fill: '#5a3814', opacity: .55 }, q);
    };
    listón(arriba, -e - 1, true);
    listón(gg, e + 1, false);
    // muelle de alambre de acero
    var m = g(gg, { transform: 'translate(250,0)' });
    el('ellipse', { cx: 0, cy: 0, rx: 9, ry: e * 2 + 6, fill: 'none', stroke: '#3d464d', 'stroke-width': 3.4 }, m);
    el('ellipse', { cx: 0, cy: 0, rx: 9, ry: e * 2 + 6, fill: 'none', stroke: '#c4ccd2', 'stroke-width': 1.6 }, m);
    el('path', { d: 'M8 ' + (-e * 2 - 2) + ' L80 ' + (-e * 2 + 1), stroke: '#3d464d', 'stroke-width': 3, fill: 'none' }, m);
    el('path', { d: 'M8 ' + (e * 2 + 2) + ' L80 ' + (e * 2 - 1), stroke: '#3d464d', 'stroke-width': 3, fill: 'none' }, m);
    el('path', { d: 'M8 ' + (-e * 2 - 3) + ' L80 ' + (-e * 2), stroke: '#c4ccd2', 'stroke-width': 1.2, fill: 'none' }, m);
    return gg;
  };

  /* ── Pipeta graduada de 10 mL (división 0,1 mL) ───────────────────
     Tubo recto de Ø 8 mm y 330 mm con punta cónica. (0, 0): la punta.        */
  K.pipetaGraduada = function (p, o) {
    o = o || {}; var gg = g(p), r = 8, top = -660, y0 = -600, y10 = -150, tip = -60;
    var perfil = 'M' + (-r) + ' ' + top + ' L' + (-r) + ' ' + tip + ' L-2.2 -2 L2.2 -2 L' + r + ' ' + tip + ' L' + r + ' ' + top + ' Z';
    el('path', { d: perfil, fill: '#f6fafc', opacity: .4 }, gg);
    if (o.nivel != null) {
      var yl = y0 + (y10 - y0) * o.nivel / 10;
      el('path', { d: 'M' + (-r + 1.4) + ' ' + yl + ' L' + (-r + 1.4) + ' ' + tip + ' L-1.2 -3 L1.2 -3 L' + (r - 1.4) + ' ' + tip + ' L' + (r - 1.4) + ' ' + yl + ' Z', fill: 'url(#wLiq)' }, gg);
      el('path', { d: 'M' + (-r + 1.4) + ' ' + (yl - .6) + ' Q0 ' + (yl + 2.4) + ' ' + (r - 1.4) + ' ' + (yl - .6), fill: 'none', stroke: '#27455e', 'stroke-width': .8 }, gg);
    }
    el('path', { d: perfil, fill: 'url(#vTubo)', stroke: '#33506a', 'stroke-width': .9 }, gg);
    var gr = g(gg);
    for (var k = 0; k <= 100; k++) {
      var y = y0 + (y10 - y0) * k / 100, ent = k % 10 === 0, med = k % 5 === 0;
      el('line', { x1: -r + .5, y1: y, x2: -r + (ent ? 13 : med ? 9 : 5.5), y2: y, stroke: AZUL, 'stroke-width': ent ? .9 : .55 }, gr);
      if (ent) txt(gr, r - 1, y + 2.4, String(k / 10), { 'font-size': 6.6, 'font-weight': 700, fill: AZUL, 'text-anchor': 'end' });
    }
    txt(g(gg, { transform: 'rotate(-90 0 ' + (top + 30) + ')' }), 0, top + 32, '10 mL : 0,1   B   Ex 20 °C', { 'font-size': 6, 'font-weight': 700, fill: AZUL, 'text-anchor': 'middle' });
    el('rect', { x: -r + 2, y: top + 8, width: 2, height: -top - 80, fill: '#fff', opacity: .8 }, gg);
    return gg;
  };
})();
