/*
 * Visor de material de laboratorio (2026-12-21).
 * Estantes por uso (raíl), ficha de cada pieza con «Pieza» y «En uso», comparación de
 * la precisión de los instrumentos de volumen y «Ponte a prueba» (sin puntos).
 * Enlace para clase: ?cat=sep · ?pieza=bureta · ?prueba=1
 */
(function () {
  'use strict';
  var K = window.KIT, NS = 'http://www.w3.org/2000/svg', el = K.el, g = K.g;
  var V = window.VISOR, P = V.P, CATS = V.CATS, CAT = {};
  CATS.forEach(function (c) { CAT[c.id] = c; c.piezas = [].concat.apply([], V.ESTANTES[c.id]); });
  var IDS = [].concat.apply([], CATS.map(function (c) { return c.piezas; }));
  var MOVIL = 760;

  // Degradados comunes (un solo <defs> para todos los SVG de la página)
  var D = document.createElementNS(NS, 'svg'); D.setAttribute('style', 'position:absolute;width:0;height:0'); D.setAttribute('aria-hidden', 'true');
  document.body.appendChild(D); K.defs(D); K.defsVal(D); K.defsVisor(D); K.defsCalor(D); K.defsVisor2(D); K.defsVisor3(D); K.defsVisor4(D); LAB.ohmDefs(D);
  if (LAB.ohmDefs) LAB.ohmDefs(D);

  var est = { cat: 'calor', sel: null, vista: 'pieza', modo: 'estante' };
  var q = new URLSearchParams(location.search);
  if (P[q.get('pieza')]) { est.sel = q.get('pieza'); est.cat = P[est.sel].cat; }
  else if (CAT[q.get('cat')]) est.cat = q.get('cat');
  if (q.get('prueba') === '1') est.modo = 'prueba';
  if (!est.sel && !esMovil()) est.sel = CAT[est.cat].piezas[0];

  // En el móvil el contenido ancho puede agrandar la ventana de diseño: cuenta también el ancho de la pantalla
  function ancho() { return Math.min(window.innerWidth, (window.screen && screen.width) || 1e4); }
  function esMovil() { return ancho() < MOVIL; }
  function anunciar(t) { var a = document.getElementById('anuncio'); a.textContent = ''; setTimeout(function () { a.textContent = t; }, 30); }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;'); }
  function art(id) { var n = P[id].nom; return (/^(Mechero|Trípode|Crisol|Embudo|Refrigerante|Cristalizador|Soporte|Aro|Mortero|Escobillón|Cuentagotas|Frasco|Termómetro|Cronómetro|Dinamómetro|pH|Polímetro|Matraz|Vaso|Vidrio|Tubo|Erlenmeyer|Guantes|Pictogramas)/.test(n) ? (/^(Guantes|Pictogramas)/.test(n) ? 'los ' : 'el ') : 'la ') + n.charAt(0).toLowerCase() + n.slice(1); }
  function minus(n) { return /^pH/.test(n) ? n : n.charAt(0).toLowerCase() + n.slice(1); }

  /* ── Dibujo ─────────────────────────────────────────────────── */
  function svgDe(padre, w, h) { var s = document.createElementNS(NS, 'svg'); s.setAttribute('width', w); s.setAttribute('height', h); s.setAttribute('viewBox', '0 0 ' + w + ' ' + h); s.setAttribute('aria-hidden', 'true'); padre.appendChild(s); return s; }
  // Las piezas del banco llevan sombra sobre la pared: fuera del banco se quita
  function limpiar(q) {
    [].slice.call(q.querySelectorAll('[filter]')).forEach(function (e) { if (/Muro|fMuro/.test(e.getAttribute('filter'))) e.removeAttribute('filter'); });
    [].slice.call(q.querySelectorAll('.foco')).forEach(function (e) { e.remove(); });
    // sombras de contacto del banco (van a la altura de la encimera, no a la de la pieza)
    [].slice.call(q.querySelectorAll('ellipse[filter="url(#kS)"], ellipse[filter="url(#kS2)"]')).forEach(function (e) { e.remove(); });
  }
  // Dibuja una pieza ajustada a una caja (cx centro, yb apoyo) sin pasar de w por h
  function colocar(padre, dibujo, cx, yb, w, h, maxEsc) {
    var cont = g(padre), q = g(cont);
    dibujo(q); limpiar(q);
    var bb = q.getBBox(), s = Math.min(h / bb.height, w / bb.width, maxEsc || 9);
    q.setAttribute('transform', 'translate(' + (cx - (bb.x + bb.width / 2) * s) + ',' + (yb - (bb.y + bb.height) * s) + ') scale(' + s + ')');
    cont._bb = { x: cx - bb.width * s / 2, y: yb - bb.height * s, w: bb.width * s, h: bb.height * s, s: s, bx: bb.x, by: bb.y };
    cont._q = q;
    return cont;
  }

  /* ── Raíl ───────────────────────────────────────────────────── */
  var ICO = {
    vol: '<path d="M11 3h8M12 3v22a3 3 0 0 0 6 0V3" /><path d="M12 15h3M12 19h3M12 11h3"/><path d="M9 27h12"/>',
    cont: '<path d="M7 5h16M8 5v19a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V5"/><path d="M8 15c3 1.5 11 1.5 14 0"/>',
    calor: '<path d="M15 27c-5 0-7-3.5-7-7 0-5 4-6.5 4-11 3 2 5 4.5 5 7 1-1 1.6-2.4 1.6-4 2.6 2 4.4 5 4.4 8 0 4-3 7-8 7Z"/><path d="M15 27c-2 0-3-1.4-3-3 0-2 2-3.4 3-5.5 1 2.1 3 3.5 3 5.5 0 1.6-1 3-3 3Z"/>',
    sep: '<path d="M5 5h20l-8 10v8l-4 3V15Z"/>',
    suj: '<path d="M9 27V3"/><path d="M4 27h14"/><path d="M9 10h13"/><rect x="20" y="7" width="5" height="6" rx="1"/>',
    tras: '<path d="M4 24 19 9"/><ellipse cx="22.5" cy="6.5" rx="4" ry="2.6" transform="rotate(-45 22.5 6.5)"/><path d="M24 26c0-2.4 2-3 2-5" />',
    med: '<path d="M4 22h22v4H4z"/><path d="M8 22v-3h14v3"/><path d="M15 19V8"/><circle cx="15" cy="6" r="2.5"/>',
    seg: '<path d="M3 13c0-3 2-5 5-5h14c3 0 5 2 5 5 0 4-2 7-6 7-2.5 0-3.5-2-6-2s-3.5 2-6 2c-4 0-6-3-6-7Z"/>'
  };
  var rail = document.getElementById('rail');
  rail.innerHTML = '<h2>Por su uso</h2>' + CATS.map(function (c) {
    return '<button type="button" class="cat" data-cat="' + c.id + '" aria-current="false"><svg viewBox="0 0 30 30" fill="none" stroke="' + c.col + '" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + ICO[c.id] + '</svg><span>' + c.nom + '</span><span class="n">' + c.piezas.length + '</span></button>';
  }).join('') + '<div class="pie">' + IDS.length + ' piezas de 2.º ESO a Bachillerato</div>';
  rail.addEventListener('click', function (e) {
    var b = e.target.closest('.cat'); if (!b) return;
    irA(b.dataset.cat, esMovil() ? null : CAT[b.dataset.cat].piezas[0]);
  });
  function pintarRail() {
    [].forEach.call(rail.querySelectorAll('.cat'), function (b) {
      var on = est.modo !== 'prueba' && b.dataset.cat === est.cat;
      b.setAttribute('aria-current', on ? 'true' : 'false');
      if (on && esMovil()) b.scrollIntoView({ block: 'nearest', inline: 'center' });
    });
  }
  function irA(cat, sel, sinFoco) {
    est.modo = 'estante'; est.cat = cat; est.sel = sel; est.vista = 'pieza';
    pintarTodo();
    if (!sinFoco) anunciar('Estante ' + CAT[cat].nom + (sel ? ': ' + P[sel].nom : ''));
  }

  /* ── Estante ────────────────────────────────────────────────── */
  var zona = document.getElementById('zona');
  // Peso visual de cada pieza en el estante (fracción de la altura de la balda)
  var PESO = { pera: .42, nuez: .26, reloj: .26, rejilla: .34, capsula: .5, crisol: .62, pinzaMadera: .3, crono: .5, espatula: .2, varilla: .1, cuentagotas: .62,
    tubo: .82, mortero: .78, gradilla: .7, aro: .42, pinza: .32, cristalizador: .44, buchner: 1, balanza: .62, polimetro: .62, phmetro: .7, gafas: .55, pictogramas: .5, guantes: .9, termometro: 1, dinamometro: 1, placa: .62, vaso: .8, erlen: .9, mechero: .8, tripode: .88 };
  var ANCHO = { reloj: .5, varilla: .75, espatula: .62, rejilla: .8, pinzaMadera: .85 };
  function pared(s, W, H) {
    el('rect', { width: W, height: H, fill: '#eef2f4' }, s);
    var t = g(s, { opacity: .9 });
    for (var x = -20; x < W; x += 106) el('line', { x1: x, y1: 0, x2: x, y2: H, stroke: '#c9d3da', 'stroke-width': 1.4 }, t), el('line', { x1: x + 1.4, y1: 0, x2: x + 1.4, y2: H, stroke: '#fff', 'stroke-width': 1 }, t);
    for (var y = 26; y < H; y += 106) el('line', { x1: 0, y1: y, x2: W, y2: y, stroke: '#c9d3da', 'stroke-width': 1.4 }, t), el('line', { x1: 0, y1: y + 1.4, x2: W, y2: y + 1.4, stroke: '#fff', 'stroke-width': 1 }, t);
    el('rect', { width: W, height: H, fill: 'url(#zLuzPared)' }, s);
  }
  function balda(s, y, W) {
    el('rect', { x: 0, y: y + 18, width: W, height: 22, fill: '#1f2e3a', opacity: .14, filter: 'url(#zB8)' }, s);
    [40, W - 40].forEach(function (x) {
      el('path', { d: 'M' + (x - 5) + ' ' + (y + 16) + ' L' + (x - 5) + ' ' + (y + 70) + ' L' + (x + 5) + ' ' + (y + 70) + ' L' + (x + 5) + ' ' + (y + 30) + ' Z', fill: '#9aa6af' }, s);
      el('line', { x1: x - 4, y1: y + 18, x2: x - 4, y2: y + 68, stroke: '#e5eaee', 'stroke-width': 1.4 }, s);
    });
    el('rect', { x: 0, y: y - 9, width: W, height: 10, fill: '#dde3e7' }, s);
    el('rect', { x: 0, y: y + 1, width: W, height: 15, fill: 'url(#zCanto)' }, s);
    el('line', { x1: 0, y1: y + 1.5, x2: W, y2: y + 1.5, stroke: '#fff', 'stroke-width': 1.4 }, s);
  }
  function placaNombre(s, cx, y, texto, sel, wMax) {
    var q = g(s), t = K.txt(q, cx, y + 18.5, texto, { 'font-size': 15, 'font-weight': 650, fill: sel ? '#fff' : '#14202b', 'text-anchor': 'middle' });
    var w = Math.min(wMax, t.getComputedTextLength() + 22);
    if (t.getComputedTextLength() + 22 > wMax) { t.setAttribute('textLength', wMax - 18); t.setAttribute('lengthAdjust', 'spacingAndGlyphs'); }
    var r1 = el('rect', { x: cx - w / 2 + 1.5, y: y + 2, width: w, height: 26, rx: 5, fill: '#14202b', opacity: .15 }, q);
    var r2 = el('rect', { x: cx - w / 2, y: y, width: w, height: 26, rx: 5, fill: sel ? '#005a80' : '#fbfcfd', stroke: sel ? '#004563' : '#b9c4cc', 'stroke-width': 1 }, q);
    q.insertBefore(r1, t); q.insertBefore(r2, t);
    return q;
  }
  function defsZona(s) {
    el('defs', {}, s).innerHTML = '<linearGradient id="zLuzPared" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".6" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#9fb0bd" stop-opacity=".18"/></linearGradient>' +
      '<linearGradient id="zCanto" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f3f6f8"/><stop offset=".25" stop-color="#cfd7dd"/><stop offset=".8" stop-color="#a8b4bd"/><stop offset="1" stop-color="#7f8b95"/></linearGradient>' +
      '<linearGradient id="zSel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d7ecf6" stop-opacity="0"/><stop offset=".55" stop-color="#d7ecf6" stop-opacity=".55"/><stop offset="1" stop-color="#bfe0f0" stop-opacity=".9"/></linearGradient>';
  }
  function estante() {
    zona.innerHTML = '';
    var c = CAT[est.cat], movil = esMovil(), filas;
    if (movil) {   // en el móvil, dos piezas por balda
      filas = []; for (var i = 0; i < c.piezas.length; i += 2) filas.push(c.piezas.slice(i, i + 2));
    } else filas = V.ESTANTES[est.cat];
    if (zona.clientWidth < 60) return;   // oculto (en el móvil, mientras se ve una ficha)
    var W = zona.clientWidth, top = movil ? 64 : 56, hf = movil ? 190 : 0, H;
    if (movil) H = top + filas.length * (hf + 70) + 6;
    else { H = zona.clientHeight; hf = (H - top - 2 * 64) / 2 - 22; }
    var s = svgDe(zona, W, H); s.removeAttribute('aria-hidden'); s.setAttribute('role', 'group'); s.setAttribute('aria-label', 'Piezas de ' + c.nom);
    defsZona(s); pared(s, W, H);
    filas.forEach(function (fila, k) {
      var y = top + (k + 1) * (hf + 22) + k * 42 + (movil ? 0 : 0);
      if (!movil) y = top + 22 + hf + k * (hf + 86);
      balda(s, y, W);
      var n = fila.length, paso = (W - 30) / n;
      fila.forEach(function (id, j) {
        var cx = 15 + paso * (j + .5), esSel = id === est.sel, pz = P[id];
        var gp = g(s, { class: 'pieza' + (esSel ? ' sel' : ''), tabindex: 0, role: 'button', 'aria-label': pz.nom, 'aria-pressed': esSel ? 'true' : 'false', 'data-id': id });
        var halo = g(gp, { class: 'halo' });
        el('rect', { x: cx - paso / 2 + 8, y: y - hf - 22, width: paso - 16, height: hf + 22, rx: 14, fill: 'url(#zSel)' }, halo);
        el('ellipse', { cx: cx, cy: y - 5, rx: paso / 2 - 20, ry: 6, fill: '#5fb4dc', opacity: .35, filter: 'url(#zB3)' }, halo);
        el('rect', { x: cx - paso / 2 + 4, y: y - hf - 22, width: paso - 8, height: hf + 70, fill: 'transparent' }, gp);
        var f = PESO[id] || 1;
        colocar(gp, pz.dibujo, cx, y - 8, (paso - (movil ? 22 : 34)) * (ANCHO[id] || 1), hf * f);
        placaNombre(gp, cx, y + 26, pz.corto, esSel, paso - 10);
      });
    });
    var t = document.createElement('div'); t.className = 'tit';
    t.innerHTML = '<b>' + c.nom + '</b><span>' + c.piezas.length + ' piezas · ' + (movil ? 'toca una' : 'toca una para ver su ficha') + '</span>';
    zona.appendChild(t);
  }
  zona.addEventListener('click', function (e) {
    var p = e.target.closest('.pieza'); if (!p) return;
    elegir(p.dataset.id);
  });
  zona.addEventListener('keydown', function (e) {
    var p = e.target.closest && e.target.closest('.pieza');
    if (p && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); elegir(p.dataset.id, true); }
  });
  function elegir(id, teclado) {
    est.sel = id; est.vista = 'pieza'; est.cat = P[id].cat;
    if (est.modo !== 'estante') est.modo = 'estante';
    pintarTodo();
    anunciar(P[id].nom + '. ' + P[id].sirve);
    if (esMovil()) { window.scrollTo(0, 0); var h = document.querySelector('.f-cab h2'); if (h) h.focus(); }
    else if (teclado) { var n = zona.querySelector('.pieza[data-id="' + id + '"]'); if (n) n.focus(); }
  }

  /* ── Ficha ──────────────────────────────────────────────────── */
  var ficha = document.getElementById('ficha');
  function chip(id, boton) {
    var c = CAT[id];
    return (boton ? '<button type="button" class="chip" data-cat="' + id + '">' : '<span class="chip">') + '<i style="background:' + c.col + '"></i>' + c.nom + (boton ? '</button>' : '</span>');
  }
  function pintarFicha() {
    var id = est.sel;
    if (!id) { ficha.innerHTML = ''; return; }
    var d = P[id], c = CAT[d.cat], movil = esMovil();
    ficha.innerHTML = '<div class="f-cab"><div>' + (movil ? '<button type="button" class="volver" id="volver">‹ ' + c.nom + '</button>' : '') +
      '<h2 tabindex="-1">' + d.nom + '</h2><div class="sub">' + d.sub + '</div></div>' + (movil ? '' : chip(d.cat)) + '</div>' +
      '<div class="f-vista" id="vista"></div>' +
      '<div class="f-cuerpo">' +
      '<div><h3>Para qué sirve</h3><p>' + d.sirve + '</p></div>' +
      '<div><h3>Cómo se usa</h3><ol>' + d.uso.map(function (u) { return '<li>' + u + '</li>'; }).join('') + '</ol></div>' +
      '<div class="cuidado"><svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5 22.5 21h-21Z" fill="#e8a33a" stroke="#7a3b00" stroke-width="1.4" stroke-linejoin="round"/><path d="M12 9v5.5" stroke="#3a1c00" stroke-width="2.2" stroke-linecap="round"/><circle cx="12" cy="17.6" r="1.3" fill="#3a1c00"/></svg><div><b>Cuidado.</b> ' + d.cuidado + '</div></div>' +
      '<div class="datos">' + d.datos.map(function (x) { return '<div class="dato"><small>' + x[0] + '</small><b>' + x[1] + '</b></div>'; }).join('') + '</div>' +
      (d.tambien ? '<div class="tambien"><span>También sirve para</span>' + d.tambien.map(function (k) { return chip(k, true); }).join('') + '</div>' : '') +
      (d.comparar ? '<button type="button" class="bot bot-comp" id="btn-comparar" aria-pressed="' + (est.modo === 'comparar') + '">▤ Comparar la precisión de los instrumentos</button>' : '') +
      '</div>';
    pintarVista();
  }
  ficha.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    if (b.id === 'volver') { est.sel = null; est.modo = 'estante'; pintarTodo(); var z = zona.querySelector('.pieza'); if (z) z.focus(); return; }
    if (b.dataset.cat) { irA(b.dataset.cat, esMovil() ? null : CAT[b.dataset.cat].piezas[0]); return; }
    if (b.id === 'btn-comparar') { est.modo = est.modo === 'comparar' ? 'estante' : 'comparar'; pintarTodo(); if (esMovil() && est.modo === 'comparar') zona.scrollIntoView(); return; }
    if (b.dataset.vista) { est.vista = b.dataset.vista; pintarVista(); }
  });

  function mesa(s, W, H, y) {
    el('rect', { x: 0, y: y, width: W, height: H - y, fill: '#cfd7dd' }, s);
    el('rect', { x: 0, y: y, width: W, height: 3, fill: '#eef2f4' }, s);
  }
  // Regla con el tamaño real: entre 40 y 120 px de pantalla
  function regla(s, esc, x, y) {
    var pxcm = 20 * esc, L = [1, 2, 5, 10, 20, 50].filter(function (l) { return l * pxcm >= 40; })[0] || 50;
    if (L * pxcm > 140) return;
    var w = L * pxcm, q = g(s, { class: 'regla' });
    el('rect', { x: x - 6, y: y - 22, width: w + 12, height: 30, rx: 5, fill: '#fff', opacity: .85 }, q);
    el('path', { d: 'M' + x + ' ' + (y - 6) + ' L' + x + ' ' + y + ' L' + (x + w) + ' ' + y + ' L' + (x + w) + ' ' + (y - 6), fill: 'none', stroke: '#14202b', 'stroke-width': 2 }, q);
    if (L <= 10) for (var i = 1; i < L; i++) el('line', { x1: x + i * pxcm, y1: y, x2: x + i * pxcm, y2: y - 3, stroke: '#14202b', 'stroke-width': 1 }, q);
    K.txt(q, x + w / 2, y - 7, L + ' cm', { 'font-size': 15, 'font-weight': 700, 'text-anchor': 'middle', fill: '#14202b' });
  }
  function pintarVista() {
    var v = document.getElementById('vista'); if (!v) return;
    v.innerHTML = '';
    var d = P[est.sel], W = v.clientWidth, H = v.clientHeight, s = svgDe(v, W, H), yM = H - 18;
    if (est.vista === 'uso' && !d.enUso) est.vista = 'pieza';
    mesa(s, W, H, yM);
    var nota = null;
    if (est.vista === 'uso') {
      var cu = colocar(s, d.enUso, W / 2, yM + 2, W - 40, H - 34);
      // un montaje ancho y bajo no debe meterse debajo de las pestañas Pieza | En uso
      if (cu._bb.y < 48 && cu._bb.x < 150) { cu.remove(); colocar(s, d.enUso, W / 2, yM + 2, W - 40, H - 68); }
      nota = d.notaUso;
    } else if (d.llamas) {
      s.innerHTML = ''; mesa(s, W, H, H - 54);
      colocar(s, function (p) { K.mechero(p, { aire: 1, goma: false }); }, W * .26, H - 52, W * .44, H - 62);
      colocar(s, function (p) { K.mechero(p, { aire: 0, goma: false }); }, W * .74, H - 52, W * .44, H - 62);
      var ley = document.createElement('div'); ley.className = 'f-llamas';
      ley.innerHTML = '<span><b style="color:#1d3cff">Aire abierto</b> azul · hasta 1500 °C</span><span><b style="color:#a8480a">Aire cerrado</b> amarilla · unos 1000 °C</span>';
      v.appendChild(ley);
    } else if (d.lupa) {
      var pr = colocar(s, d.vista || d.dibujo, W * .26, yM + 2, W * .4, H - 30, 1.6), bb = pr._bb;
      var px = bb.x + bb.w * (d.lupa.x == null ? .5 : d.lupa.x), py = bb.y + bb.h * (d.lupa.u || .5);
      var obj = d.lupa.sel && pr.querySelector(d.lupa.sel);
      if (obj) {   // centra la lupa en un detalle concreto (el aforo del matraz)
        var ob = obj.getBBox(), pt = s.createSVGPoint(); pt.x = ob.x + ob.width / 2; pt.y = ob.y + ob.height / 2;
        pt = pt.matrixTransform(obj.getCTM()); px = pt.x; py = pt.y;
      }
      var LR = Math.min(H * .3, W * .19), LX = W - LR - 34, LY = 30 + LR, Z = d.lupa.z || 4;
      var cid = 'clipLupa' + (++colocar.n || (colocar.n = 1));
      var clip = el('clipPath', { id: cid }, el('defs', {}, s)); el('circle', { cx: LX, cy: LY, r: LR }, clip);
      el('line', { x1: px + 14, y1: py, x2: LX - LR + 4, y2: LY, stroke: '#7f8c96', 'stroke-width': 1.2, 'stroke-dasharray': '4 3' }, s);
      el('circle', { cx: px, cy: py, r: LR / Z, fill: 'none', stroke: '#7f8c96', 'stroke-width': 1.4 }, s);
      var lz = g(s, { 'clip-path': 'url(#' + cid + ')' });
      el('rect', { x: LX - LR, y: LY - LR, width: 2 * LR, height: 2 * LR, fill: '#e8eef2' }, lz);
      g(lz, { transform: 'translate(' + (LX - px * Z) + ',' + (LY - py * Z) + ') scale(' + Z + ')' }).appendChild(pr.cloneNode(true));
      el('circle', { cx: LX, cy: LY, r: LR, fill: 'none', stroke: '#9aa6af', 'stroke-width': 7 }, s);
      el('circle', { cx: LX, cy: LY, r: LR + 3.5, fill: 'none', stroke: '#e9eef1', 'stroke-width': 1.5 }, s);
      el('path', { d: 'M' + (LX - LR * .72) + ' ' + (LY - LR * .38) + ' A' + LR * .8 + ' ' + LR * .8 + ' 0 0 1 ' + (LX - LR * .18) + ' ' + (LY - LR * .78), fill: 'none', stroke: '#fff', 'stroke-width': 4, opacity: .7, 'stroke-linecap': 'round' }, s);
      K.txt(s, LX, 20, 'VISTA AMPLIADA ' + Z + 'x', { 'font-size': 15, 'font-weight': 700, 'letter-spacing': 1.2, 'text-anchor': 'middle', fill: '#3a4855' });
      nota = d.lupa.nota;
      if (d.regla !== false) regla(s, bb.s, 14, H - 26);
    } else {
      var r = colocar(s, d.dibujo, W / 2 + 40, yM + 2, (W - 150) * (d.anchoFicha || 1), H - 40, 1.6);
      if (d.regla !== false) regla(s, r._bb.s, 14, H - 26);
    }
    if (d.enUso || d.lupa || d.llamas) {
      var pe = document.createElement('div'); pe.className = 'f-pest';
      pe.innerHTML = d.enUso ? '<div class="seg" role="group" aria-label="Qué se ve"><button type="button" data-vista="pieza" aria-pressed="' + (est.vista === 'pieza') + '">Pieza</button><button type="button" data-vista="uso" aria-pressed="' + (est.vista === 'uso') + '">En uso</button></div>' : '';
      if (pe.innerHTML) v.appendChild(pe);
    }
    var pie = document.getElementById('pie-vista');
    if (pie) pie.remove();
    if (nota && est.vista === 'uso') {   // la nota del montaje va debajo, para no tapar el dibujo
      pie = document.createElement('p'); pie.id = 'pie-vista'; pie.className = 'f-pie-vista'; pie.innerHTML = nota;
      v.parentNode.insertBefore(pie, v.nextSibling);
    } else if (nota) {
      var n = document.createElement('div'); n.className = 'f-nota lupa';
      n.innerHTML = nota; v.appendChild(n);
    }
  }

  /* ── Comparar la precisión ──────────────────────────────────── */
  var FIL = [
    { id: 'vaso', nom: 'Vaso de precipitados', cap: '100 mL · marcas cada 20 mL', lect: '40 mL', tol: '± 2 mL', pct: 5, txt: '5 %', grupo: 'a' },
    { id: 'probeta', nom: 'Probeta', cap: '50 mL · cada 1 mL', lect: '40 mL', tol: '± 0,5 mL', pct: 1.25, txt: '1,3 %', grupo: 'b' },
    { id: 'pgrad', nom: 'Pipeta graduada', cap: '10 mL · cada 0,1 mL', lect: '10 mL', tol: '± 0,1 mL', pct: 1, txt: '1 %', grupo: 'b' },
    { id: 'paforada', nom: 'Pipeta aforada', cap: '10 mL · una sola marca', lect: '10 mL', tol: '± 0,02 mL', pct: .2, txt: '0,2 %', grupo: 'c' },
    { id: 'bureta', nom: 'Bureta', cap: '25 mL · cada 0,05 mL', lect: '20 mL', tol: '± 0,03 mL', pct: .15, txt: '0,15 %', grupo: 'c' },
    { id: 'matraz', nom: 'Matraz aforado', cap: '100 mL · una sola marca', lect: '100 mL', tol: '± 0,10 mL', pct: .1, txt: '0,1 %', grupo: 'c' }
  ];
  var GR = { a: ['Marcas orientativas: no sirve para medir', '#b3261e'], b: ['Medida aproximada', '#8a6410'], c: ['Medida precisa', '#17663f'] };
  function comparar() {
    zona.innerHTML = '';
    var c = document.createElement('div'); c.className = 'comp';
    var html = '<div class="comp-cab"><div><b>¿Con cuál se mide mejor?</b><p>Error máximo de cada instrumento bien usado, según lo que lleva grabado en el vidrio.</p></div><button type="button" class="bot" id="comp-volver">‹ Volver al estante</button></div>';
    var g0 = null;
    FIL.forEach(function (r) {
      if (r.grupo !== g0) { g0 = r.grupo; html += '<div class="grupo" style="color:' + GR[g0][1] + '">' + GR[g0][0] + '</div>'; }
      var w = (r.pct / 5 * 100).toFixed(1) + '%';
      html += '<button type="button" class="comp-fila' + (r.id === est.sel ? ' activa' : '') + '" data-id="' + r.id + '" aria-label="' + r.nom + ': ' + r.lect + ' ' + r.tol + ', error ' + r.txt + '"><span class="mini"></span><span class="nom"><b>' + r.nom + '</b><span>' + r.cap + '</span></span>' +
        '<span class="barra" style="--w:' + w + '"><i style="width:' + w + ';background:' + GR[r.grupo][1] + '"></i><em' + (r.pct > 3 ? ' class="dentro"' : '') + '>' + r.lect + ' ' + r.tol + '</em></span><span class="pct">' + r.txt + '</span></button>';
    });
    html += '<div class="escala" aria-hidden="true"><span></span><span></span><div><span>0 %</span><span>1 %</span><span>2 %</span><span>3 %</span><span>4 %</span><span>5 %</span></div><span></span></div>';
    html += '<div class="comp-pie"><svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="#005a80"/><path d="M12 10.5v7" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/><circle cx="12" cy="6.8" r="1.5" fill="#fff"/></svg><span>Los más precisos son los que <b>tienen una sola marca</b> (aforados) o un tubo estrecho con muchas divisiones.</span></div>';
    c.innerHTML = html; zona.appendChild(c);
    [].forEach.call(c.querySelectorAll('.comp-fila'), function (fila) {
      var m = fila.querySelector('.mini'), s = svgDe(m, 110, 72), id = fila.dataset.id, tumbada = /pgrad|paforada|bureta/.test(id);
      var dib = P[id].vista || P[id].dibujo;
      if (tumbada) colocar(s, function (p) { dib(g(p, { transform: 'rotate(-90)' })); }, 55, 50, 108, 26);
      else colocar(s, dib, 55, 70, 108, 66);
    });
  }
  zona.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    if (b.id === 'comp-volver') { est.modo = 'estante'; pintarTodo(); return; }
    if (b.classList.contains('comp-fila')) { est.sel = b.dataset.id; est.cat = P[est.sel].cat; pintarFicha(); [].forEach.call(zona.querySelectorAll('.comp-fila'), function (f) { f.classList.toggle('activa', f === b); }); pintarRail(); if (esMovil()) ficha.scrollIntoView(); }
  });

  /* ── Ponte a prueba (sin puntos) ────────────────────────────── */
  var mazo = [], preg = null;
  function barajar(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), x = a[i]; a[i] = a[j]; a[j] = x; } return a; }
  function nuevaPregunta() {
    if (!mazo.length) mazo = barajar(IDS);
    var id = mazo.pop(), pz = P[id];
    // distractores: dos del mismo estante si los hay, y el resto de otros
    var mismos = barajar(CAT[pz.cat].piezas.filter(function (x) { return x !== id; })).slice(0, 2);
    var otros = barajar(IDS.filter(function (x) { return x !== id && mismos.indexOf(x) < 0; })).slice(0, 3 - mismos.length);
    preg = { id: id, tipo: Math.random() < .55 ? 'nombre' : 'uso', ops: barajar([id].concat(mismos, otros)), resp: null };
  }
  function prueba() {
    if (!preg) nuevaPregunta();
    zona.innerHTML = '';
    var pz = P[preg.id], c = document.createElement('div'); c.className = 'prueba prueba-' + preg.tipo;
    var cab = '<div class="pr-cab"><div><span class="pr-etq">Ponte a prueba</span><b>' + (preg.tipo === 'nombre' ? '¿Qué pieza es esta?' : '¿Cuál usarías para esto?') + '</b></div><button type="button" class="bot" id="pr-salir">‹ Volver al estante</button></div>';
    if (preg.tipo === 'nombre') {
      c.innerHTML = cab + '<div class="pr-dibujo" id="pr-dibujo"></div><div class="pr-ops">' + preg.ops.map(function (id) {
        return '<button type="button" class="opcion-pr" data-id="' + id + '">' + P[id].nom + '</button>';
      }).join('') + '</div><div class="pr-pie" id="pr-pie" aria-live="polite"></div>';
    } else {
      c.innerHTML = cab + '<p class="pr-frase">«' + pz.sirve + '»</p><div class="pr-ops pr-dibujos">' + preg.ops.map(function (id, i) {
        return '<button type="button" class="opcion-pr" data-id="' + id + '" aria-label="Opción ' + (i + 1) + (preg.resp ? ': ' + P[id].nom : '') + '"><span class="pr-mini"></span><span class="pr-nom">' + (preg.resp ? P[id].corto : '') + '</span></button>';
      }).join('') + '</div><div class="pr-pie" id="pr-pie" aria-live="polite"></div>';
    }
    zona.appendChild(c);
    if (preg.tipo === 'nombre') {
      var dd = document.getElementById('pr-dibujo'), s = svgDe(dd, dd.clientWidth, dd.clientHeight);
      defsZona(s); mesa(s, dd.clientWidth, dd.clientHeight, dd.clientHeight - 22);
      colocar(s, pz.dibujo, dd.clientWidth / 2, dd.clientHeight - 20, dd.clientWidth - 60, dd.clientHeight - 40, 2.2);
    } else {
      [].forEach.call(c.querySelectorAll('.pr-mini'), function (m) {
        var id = m.parentNode.dataset.id, w = m.clientWidth, h = m.clientHeight, s = svgDe(m, w, h);
        colocar(s, P[id].dibujo, w / 2, h - 6, w - 16, h - 14, 2);
      });
    }
    if (preg.resp) marcar();
  }
  function marcar() {
    var ok = preg.resp === preg.id, pz = P[preg.id];
    [].forEach.call(zona.querySelectorAll('.opcion-pr'), function (b) {
      b.disabled = true;
      if (b.dataset.id === preg.id) b.classList.add('bien');
      else if (b.dataset.id === preg.resp) b.classList.add('mal');
    });
    var pie = document.getElementById('pr-pie');
    pie.innerHTML = '<div class="pr-res ' + (ok ? 'si' : 'no') + '">' + (ok ? '<b>Sí.</b> Es ' + art(preg.id) + '.' : '<b>No.</b> Es ' + art(preg.id) + (preg.tipo === 'nombre' ? '' : '; lo que has elegido es ' + art(preg.resp)) + '.') +
      ' <span>Su ficha está a la derecha.</span></div><button type="button" class="bot bot-lleno" id="pr-sig">Siguiente ›</button>';
    est.sel = preg.id; est.vista = 'pieza'; pintarFicha();
    if (esMovil()) { var f = ficha.querySelector('.f-cab'); if (f) f.classList.add('tras-prueba'); pie.querySelector('span').textContent = 'Su ficha está debajo.'; }
  }
  zona.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b || est.modo !== 'prueba') return;
    if (b.id === 'pr-salir') { est.modo = 'estante'; est.sel = esMovil() ? null : est.sel; pintarTodo(); return; }
    if (b.id === 'pr-sig') { nuevaPregunta(); est.sel = null; pintarTodo(); var o = zona.querySelector('.opcion-pr'); if (o) o.focus(); return; }
    if (b.classList.contains('opcion-pr') && !preg.resp) {
      preg.resp = b.dataset.id;
      if (preg.tipo === 'uso') prueba(); else marcar();
      anunciar(preg.resp === preg.id ? 'Correcto: ' + P[preg.id].nom : 'No. Es ' + art(preg.id));
      var sig = document.getElementById('pr-sig'); if (sig) sig.focus();
    }
  });
  function fichaPrueba() {
    ficha.innerHTML = '<div class="f-prueba"><svg width="64" height="64" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="#005a80" stroke-width="1.6" stroke-linecap="round"><circle cx="12" cy="12" r="9.5"/><path d="M9.2 9.3a2.9 2.9 0 1 1 3.9 2.7c-.7.3-1.1.9-1.1 1.6v.6"/><circle cx="12" cy="17.2" r=".6" fill="#005a80"/></svg>' +
      '<h2>Repasa el material</h2><p>Te sale una pieza sin su nombre o lo que hace una pieza, y eliges.</p><p>No hay puntos ni tiempo: al contestar aparece aquí su ficha para que repases para qué sirve y qué cuidado hay que tener.</p></div>';
  }
  var btnPrueba = document.getElementById('btn-prueba');
  btnPrueba.addEventListener('click', function () {
    if (est.modo === 'prueba') { est.modo = 'estante'; }
    else { est.modo = 'prueba'; preg = null; est.sel = null; }
    pintarTodo();
    var o = zona.querySelector('.opcion-pr'); if (o) o.focus();
  });

  /* ── Buscar ─────────────────────────────────────────────────── */
  var campo = document.getElementById('campo-buscar'), lista = document.getElementById('resultados'), activo = -1;
  var SIN = { mechero: 'bunsen', paforada: 'volumetrica', pgrad: 'mohr', cuentagotas: 'pasteur gotero', refrigerante: 'liebig condensador destilacion', buchner: 'vacio kitasato', guantes: 'nitrilo', gafas: 'proteccion ojos', reactivo: 'bote botella', lavador: 'frasco pisseta piseta', matraz: 'volumetrico', erlen: 'matraz', redondo: 'balon', capsula: 'evaporar', termometro: 'temperatura', balanza: 'masa pesar', crono: 'tiempo reloj', dinamometro: 'fuerza peso newton', polimetro: 'multimetro voltimetro amperimetro', phmetro: 'acido base', pictogramas: 'peligro ghs simbolos', soporte: 'pie', nuez: 'doble' };
  function norm(s) { return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''); }
  function buscar() {
    var t = norm(campo.value.trim()); activo = -1;
    if (!t) { lista.hidden = true; campo.setAttribute('aria-expanded', 'false'); return; }
    var r = IDS.filter(function (id) { return norm(P[id].nom + ' ' + P[id].corto + ' ' + (SIN[id] || '')).indexOf(t) >= 0; });
    lista.innerHTML = r.length ? r.slice(0, 8).map(function (id, i) { return '<li role="option" id="res-' + i + '" data-id="' + id + '"><b>' + P[id].nom + '</b><span>' + CAT[P[id].cat].nom + '</span></li>'; }).join('') : '<li class="nada">No hay ninguna pieza con ese nombre</li>';
    lista.hidden = false; campo.setAttribute('aria-expanded', 'true');
  }
  function abrirRes(id) { campo.value = ''; lista.hidden = true; campo.setAttribute('aria-expanded', 'false'); est.modo = 'estante'; elegir(id); }
  campo.addEventListener('input', buscar);
  campo.addEventListener('keydown', function (e) {
    var items = lista.querySelectorAll('li[data-id]');
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault(); if (!items.length) return;
      activo = (activo + (e.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length;
      [].forEach.call(items, function (li, i) { li.setAttribute('aria-selected', i === activo ? 'true' : 'false'); });
      campo.setAttribute('aria-activedescendant', 'res-' + activo);
    } else if (e.key === 'Enter') { if (items.length) abrirRes(items[Math.max(0, activo)].dataset.id); }
    else if (e.key === 'Escape') { campo.value = ''; buscar(); }
  });
  lista.addEventListener('mousedown', function (e) { var li = e.target.closest('li[data-id]'); if (li) { e.preventDefault(); abrirRes(li.dataset.id); } });
  campo.addEventListener('blur', function () { setTimeout(function () { lista.hidden = true; campo.setAttribute('aria-expanded', 'false'); }, 150); });

  /* ── Ajustes, enlace y pantalla completa ────────────────────── */
  var btnAj = document.getElementById('btn-ajustes'), menu = document.getElementById('menu-ajustes');
  btnAj.addEventListener('click', function (e) { e.stopPropagation(); menu.hidden = !menu.hidden; btnAj.setAttribute('aria-expanded', String(!menu.hidden)); });
  document.addEventListener('click', function (e) { if (!menu.hidden && !menu.contains(e.target)) { menu.hidden = true; btnAj.setAttribute('aria-expanded', 'false'); } });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !menu.hidden) { menu.hidden = true; btnAj.setAttribute('aria-expanded', 'false'); btnAj.focus(); } });
  var TEMA = 'visor-material-tema';
  function ponerTema(t) {
    document.body.dataset.tema = t;
    [].forEach.call(menu.querySelectorAll('[data-tema]'), function (b) { b.setAttribute('aria-pressed', String(b.dataset.tema === t)); });
    try { localStorage.setItem(TEMA, t); } catch (e) {}
  }
  try { var t0 = localStorage.getItem(TEMA); if (t0) ponerTema(t0); } catch (e) {}
  menu.addEventListener('click', function (e) { var b = e.target.closest('[data-tema]'); if (b) ponerTema(b.dataset.tema); });
  document.getElementById('btn-enlace').addEventListener('click', function () {
    var u = new URL(location.href); u.search = '';
    if (q.get('lang')) u.searchParams.set('lang', q.get('lang'));
    if (est.modo === 'prueba') u.searchParams.set('prueba', '1');
    else if (est.sel) u.searchParams.set('pieza', est.sel);
    else u.searchParams.set('cat', est.cat);
    var url = u.toString(), nota = document.getElementById('nota-enlace');
    var hecho = function () { nota.textContent = 'Enlace copiado.'; anunciar('Enlace copiado.'); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(url).then(hecho, function () { nota.textContent = url; });
    else nota.textContent = url;
  });
  document.getElementById('btn-pantalla').addEventListener('click', function () {
    if (document.fullscreenElement) document.exitFullscreen();
    else if (document.documentElement.requestFullscreen) document.documentElement.requestFullscreen().catch(function () {});
  });

  /* ── Pintar y encajar ───────────────────────────────────────── */
  function pintarTodo() {
    var movil = esMovil();
    document.body.classList.toggle('movil', movil);
    document.body.classList.toggle('con-ficha', !!est.sel);
    document.body.dataset.modo = est.modo;
    btnPrueba.setAttribute('aria-pressed', String(est.modo === 'prueba'));
    zona.setAttribute('aria-label', est.modo === 'prueba' ? 'Ponte a prueba' : est.modo === 'comparar' ? 'Comparar la precisión' : 'Estante');
    pintarRail();
    if (est.modo === 'prueba') prueba();
    else if (est.modo === 'comparar') comparar();
    else estante();
    if (est.sel) pintarFicha(); else if (est.modo === 'prueba') fichaPrueba(); else ficha.innerHTML = '';
  }
  var app = document.getElementById('app'), anchoPrevio = null;
  function ajustar() {
    var movil = esMovil();
    if (movil) { app.style.transform = ''; document.body.classList.remove('escritorio'); }
    else {
      document.body.classList.add('escritorio');
      var s = Math.min(window.innerWidth / 1366, window.innerHeight / 768);
      app.style.transform = 'scale(' + s + ')';
      app.style.left = Math.max(0, (window.innerWidth - 1366 * s) / 2) + 'px';
    }
    if (anchoPrevio === null || (anchoPrevio < MOVIL) !== movil || movil && anchoPrevio !== ancho()) { anchoPrevio = ancho(); pintarTodo(); }
  }
  window.addEventListener('resize', ajustar);
  var sello = document.getElementById('sello');
  if (window.i18n && i18n.lang !== 'es') sello.href = 'https://simulaciencia.es/' + i18n.lang + '/';
  ajustar();
})();
