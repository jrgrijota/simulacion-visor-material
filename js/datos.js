/*
 * Visor de material de laboratorio · datos (2026-12-21).
 * Ocho estantes por USO (decisión de la mesa) y 45 piezas para secundaria.
 * Cada pieza: nom (con capacidad), corto (nombre en el estante), sub, sirve,
 * uso (3 pasos), cuidado (error típico), datos (3), tambien (otras categorías),
 * dibujo(p) a 2 px/mm, y si tiene sentido enUso(p) con su nota.
 */
(function () {
  'use strict';
  var K = window.KIT, g = K.g, el = K.el;

  var CATS = [
    { id: 'vol', nom: 'Medir volúmenes', col: '#1f6fb2' },
    { id: 'cont', nom: 'Contener y mezclar', col: '#2e8b7a' },
    { id: 'calor', nom: 'Calentar', col: '#c4531c' },
    { id: 'sep', nom: 'Separar mezclas', col: '#7a55b0' },
    { id: 'suj', nom: 'Sujetar y montar', col: '#5a6b78' },
    { id: 'tras', nom: 'Trasvasar y manipular', col: '#a0791c' },
    { id: 'med', nom: 'Medir otras magnitudes', col: '#2b7a3d' },
    { id: 'seg', nom: 'Seguridad', col: '#b3261e' }
  ];

  // Pequeñas ayudas para componer montajes
  function t(p, x, y, r, s) { return g(p, { transform: 'translate(' + x + ',' + y + ')' + (r ? ' rotate(' + r + ')' : '') + (s ? ' scale(' + s + ')' : '') }); }
  function placa(p) {
    var r = K.placa(p, { x: 0, y: .001, calor: 0, agita: 0, caliente: false }), q = r && r.g ? r.g : r;
    // la placa se dibujó para el banco: su sombra va a la altura de la encimera (y = 552)
    [].slice.call(q.querySelectorAll('ellipse')).slice(0, 2).forEach(function (e) { e.remove(); });
    return q;
  }
  function vaso(p, o) { return LAB.vasoDisolucion(p, Object.assign({ x: 0, y: 0, agua: 40, varilla: false }, o || {})); }
  // altura (px de pieza) del aro del trípode y de la boca del mechero
  var H_TRIP = 400;

  var P = {
    /* ───────────── Medir volúmenes ───────────── */
    probeta: {
      cat: 'vol', nom: 'Probeta de 50 mL', corto: 'Probeta', sub: 'Graduada cada 1 mL · con pie',
      sirve: 'Medir volúmenes de líquido cuando basta con una precisión media.',
      uso: ['Apóyala en la mesa y añade el líquido.', 'Acaba gota a gota con el frasco lavador o el cuentagotas.', 'Lee a la altura de los ojos, por la parte de abajo del menisco.'],
      cuidado: 'No la calientes: deja de medir bien y el pie se puede romper.',
      datos: [['Error máximo', '± 0,5 mL'], ['¿Se calienta?', 'Nunca'], ['Material', 'Vidrio o plástico']],
      dibujo: function (p) { return LAB.probetaDensidad(p, { x: 0, y: 0, cap: 50, volumen: 0 }); },
      vista: function (p) { return LAB.probetaDensidad(p, { x: 0, y: 0, cap: 50, volumen: 40 }); },
      lupa: { u: .37, nota: 'Se lee por abajo del menisco: <b>40 mL</b>' },
      enUso: function (p) {
        LAB.probetaDensidad(p, { x: 0, y: 0, cap: 50, volumen: 38 });
        LAB.frascoLavadorDisolucion(t(p, 150, -330, -42), { agua: 300 });
      },
      notaUso: 'Se enrasa gota a gota con el frasco lavador',
      comparar: true
    },
    pgrad: {
      cat: 'vol', nom: 'Pipeta graduada de 10 mL', corto: 'Pipeta graduada', sub: 'Graduada cada 0,1 mL · 33 cm de largo',
      sirve: 'Medir y verter volúmenes pequeños, del valor que quieras, con bastante precisión.',
      uso: ['Coloca la pera y llénala hasta un poco por encima del 0.', 'Deja bajar el líquido hasta enrasar el 0.', 'Vierte hasta la marca del volumen que necesitas.'],
      cuidado: 'Nunca la llenes con la boca: usa siempre la pera de succión.',
      datos: [['Error máximo', '± 0,1 mL'], ['¿Se calienta?', 'Nunca'], ['Material', 'Vidrio']],
      dibujo: function (p) { return K.pipetaGraduada(p); },
      vista: function (p) { return K.pipetaGraduada(p, { nivel: 0 }); },
      lupa: { u: .1, z: 8, nota: 'El 0 está arriba: se lee lo que <b>sale</b>' },
      enUso: function (p) {
        K.pipetaGraduada(p, { nivel: 0 });
        K.pera(t(p, 0, -660, -90, 1));
        vaso(t(p, 0, 70), { agua: 50 });
      },
      notaUso: 'Se llena con la pera, nunca con la boca',
      comparar: true
    },
    paforada: {
      cat: 'vol', nom: 'Pipeta aforada de 10 mL', corto: 'Pipeta aforada', sub: 'Una sola marca (aforo) · 35 cm de largo',
      sirve: 'Medir un volumen fijo, siempre el mismo, con mucha precisión.',
      uso: ['Con la pera, llénala hasta un poco por encima del aforo.', 'Deja bajar el líquido hasta que el menisco toque el aforo.', 'Vacíala con la punta apoyada en la pared; la última gota se queda dentro.'],
      cuidado: 'No soples la gota que queda en la punta: la pipeta ya está calibrada contando con ella.',
      datos: [['Error máximo', '± 0,02 mL'], ['¿Se calienta?', 'Nunca'], ['Material', 'Vidrio']],
      dibujo: function (p) { return K.pipetaV(p, { nivel: 0 }); },
      vista: function (p) { return K.pipetaV(p, { nivel: 560 }); },
      lupa: { u: .2, z: 10, nota: 'Una sola raya: <b>solo mide 10 mL</b>' },
      enUso: function (p) {
        K.pipetaV(p, { nivel: 560 });
        K.pera(t(p, 0, -860, -90, 1));
        K.erlen(t(p, 0, 120), { V: 0 });
      },
      notaUso: 'Se vacía con la punta apoyada en la pared del matraz',
      comparar: true
    },
    pera: {
      cat: 'vol', nom: 'Pera de succión', corto: 'Pera', sub: 'De goma · tres válvulas: A, S y E',
      sirve: 'Llenar las pipetas sin usar la boca.',
      uso: ['Aprieta la válvula A y la pera a la vez para sacarle el aire.', 'Coloca la pipeta y aprieta S: el líquido sube.', 'Aprieta E para dejarlo bajar hasta la marca que quieras.'],
      cuidado: 'Que el líquido no llegue a la pera: se estropea y ensucia la siguiente medida.',
      datos: [['Material', 'Goma'], ['¿Se calienta?', 'No'], ['Válvulas', 'A (aire), S (succión), E (vaciar)']],
      dibujo: function (p) { return K.pera(p); },
      enUso: function (p) {
        K.pipetaGraduada(p, { nivel: 2 });
        K.pera(t(p, 0, -660, -90, 1));
      },
      notaUso: 'Encajada en la boca de la pipeta'
    },
    bureta: {
      cat: 'vol', nom: 'Bureta de 25 mL', corto: 'Bureta', sub: 'Graduada cada 0,05 mL · con llave',
      sirve: 'Añadir un líquido poco a poco y saber exactamente cuánto has añadido, por ejemplo en una valoración.',
      uso: ['Sujétala vertical en el soporte con la pinza.', 'Llénala con un embudo, quítalo y enrasa el 0, sin burbujas en la punta.', 'Abre la llave poco a poco y lee el volumen al terminar.'],
      cuidado: 'Quita el embudo antes de enrasar: las gotas que caen de él cambian la lectura.',
      datos: [['Error máximo', '± 0,03 mL'], ['¿Se calienta?', 'Nunca'], ['Material', 'Vidrio y llave de PTFE']],
      dibujo: function (p) { return K.bureta(p, { V: null }); },
      vista: function (p) { return K.bureta(p, { V: 0 }); },
      lupa: { u: .155, z: 8, nota: 'El 0 arriba: se lee lo que <b>ha salido</b>' },
      enUso: function (p) {
        K.soporteBureta(t(p, -150, 330), { alto: 1500 });
        K.bureta(t(p, 0, 0), { V: 6.4 });
        K.pinzaBureta(t(p, -150, -900), { dx: 150 });
        K.erlen(t(p, 0, 290), { V: 30, pH: 4 });
      },
      notaUso: 'Sujeta al soporte, sobre el Erlenmeyer',
      comparar: true
    },
    matraz: {
      cat: 'vol', nom: 'Matraz aforado de 100 mL', corto: 'Matraz aforado', sub: 'Una sola marca en el cuello · con tapón',
      sirve: 'Preparar disoluciones con una concentración exacta.',
      uso: ['Disuelve el sólido en un vaso con poca agua y pásalo al matraz con un embudo.', 'Añade agua hasta cerca del aforo y acaba gota a gota hasta enrasar.', 'Tápalo y dale la vuelta varias veces para mezclar.'],
      cuidado: 'No lo calientes ni eches agua caliente: el volumen deja de ser exacto.',
      datos: [['Error máximo', '± 0,10 mL'], ['¿Se calienta?', 'Nunca'], ['Material', 'Vidrio']],
      dibujo: function (p) { return LAB.matrazAforadoDisolucion(p, { x: 0, y: 0, volumenNominal: 100 }); },
      vista: function (p) { return LAB.matrazAforadoDisolucion(p, { x: 0, y: 0, volumenNominal: 100, agua: 100, soluto: 2.5, mezcla: 1, tapon: false }); },
      lupa: { sel: 'path[stroke="#14305c"][stroke-width="1.5"]', nota: 'El menisco toca el aforo: <b>100 mL</b>' },
      enUso: function (p) {
        LAB.matrazAforadoDisolucion(p, { x: 0, y: 0, volumenNominal: 100, agua: 90, soluto: 2.5, mezcla: .4, tapon: false });
        LAB.frascoLavadorDisolucion(t(p, 140, -420, -42), { agua: 300 });
      },
      notaUso: 'Se enrasa gota a gota hasta la raya del cuello',
      comparar: true
    },

    /* ───────────── Contener y mezclar ───────────── */
    vaso: {
      cat: 'cont', nom: 'Vaso de precipitados de 100 mL', corto: 'Vaso de precipitados', sub: 'Con pico · marcas cada 20 mL',
      sirve: 'Contener, mezclar, disolver y calentar líquidos.',
      uso: ['Úsalo para disolver un sólido removiendo con la varilla.', 'Para calentarlo, ponlo sobre la rejilla o sobre la placa.', 'Vierte por el pico, guiando el líquido con la varilla.'],
      cuidado: 'Sus marcas son orientativas (± 5 %): no sirve para medir volúmenes.',
      datos: [['Material', 'Vidrio borosilicato'], ['¿Se calienta?', 'Sí, con rejilla o placa'], ['Capacidad', '100 mL']],
      tambien: ['calor'],
      dibujo: function (p) { return vaso(p, { agua: 0 }); },
      vista: function (p) { return vaso(p, { agua: 40 }); },
      lupa: { u: .64, x: .56, nota: 'Marcas cada 20 mL: <b>unos 40 mL</b>' },
      enUso: function (p) { vaso(p, { agua: 60, soluto: 2.5, disuelto: .6, varilla: true }); },
      notaUso: 'Para disolver, se remueve con la varilla',
      comparar: true
    },
    erlen: {
      cat: 'cont', nom: 'Matraz Erlenmeyer de 100 mL', corto: 'Erlenmeyer', sub: 'Cuello estrecho y base ancha',
      sirve: 'Contener y agitar líquidos sin que salpiquen. En las valoraciones recoge lo que cae de la bureta.',
      uso: ['Agítalo con giros suaves de muñeca: por su forma, no se derrama.', 'En una valoración, ponlo bajo la bureta sobre un papel blanco.', 'Se puede calentar y tapar con un tapón.'],
      cuidado: 'Igual que el vaso, sus marcas son aproximadas: no lo uses para medir.',
      datos: [['Material', 'Vidrio borosilicato'], ['¿Se calienta?', 'Sí, con rejilla o placa'], ['Capacidad', '100 mL']],
      tambien: ['calor'],
      dibujo: function (p) { return K.erlen(p, { V: 0 }); },
      enUso: function (p) { K.erlen(t(p, 0, 0, -10), { V: 40, pH: 9.5 }); },
      notaUso: 'Se agita girando la muñeca, sin salpicar'
    },
    tubo: {
      cat: 'cont', nom: 'Tubo de ensayo', corto: 'Tubo de ensayo', sub: '15 cm · Ø 16 mm',
      sirve: 'Hacer pruebas y reacciones con poca cantidad de sustancia, y calentarla.',
      uso: ['Llénalo como mucho hasta un tercio.', 'Para calentarlo, sujétalo con la pinza de madera, inclinado.', 'Muévelo en la llama con la boca hacia donde no haya nadie.'],
      cuidado: 'Si lo calientas quieto por el fondo, el líquido puede saltar de golpe.',
      datos: [['Material', 'Vidrio'], ['¿Se calienta?', 'Sí'], ['Capacidad', 'unos 20 mL']],
      tambien: ['calor'],
      dibujo: function (p) { return K.tuboEnsayo(p, { liquido: 5, color: '#8fc0ea' }); },
      enUso: function (p) {
        K.mechero(p, { aire: 1 });
        var q = t(p, -8, -318, 38);
        K.tuboEnsayo(q, { liquido: 5, color: '#8fc0ea' });
        K.pinzaMadera(t(q, -24, -212));
      },
      notaUso: 'Inclinado y con la boca hacia fuera'
    },
    redondo: {
      cat: 'cont', nom: 'Matraz de fondo redondo de 250 mL', corto: 'Matraz de fondo redondo', sub: 'Bola de 8,5 cm · boca esmerilada',
      sirve: 'Calentar líquidos de forma uniforme, sobre todo en destilaciones.',
      uso: ['Apóyalo siempre en su aro de corcho: solo, no se sostiene.', 'Para calentarlo, sujétalo por el cuello con una pinza al soporte.', 'Llénalo como mucho hasta la mitad y echa unos trocitos de porcelana para que hierva sin saltos.'],
      cuidado: 'Sin el aro de corcho rueda por la mesa y se rompe.',
      datos: [['Material', 'Vidrio borosilicato'], ['¿Se calienta?', 'Sí, y de forma uniforme'], ['Capacidad', '250 mL']],
      tambien: ['calor', 'sep'],
      dibujo: function (p) { return K.matrazRedondo(p, { liquido: 0 }); },
      enUso: function (p) {
        K.mechero(p, { aire: 1 });
        K.tripode(p, { alto: H_TRIP });
        K.rejilla(t(p, 0, -H_TRIP));
        K.matrazRedondo(t(p, 0, -H_TRIP - 6), { liquido: .42, aro: false });
      },
      notaUso: 'Calentado sobre la rejilla, lleno hasta la mitad'
    },
    reloj: {
      cat: 'cont', nom: 'Vidrio de reloj', corto: 'Vidrio de reloj', sub: 'Ø 8 cm · cóncavo',
      sirve: 'Pesar sólidos, tapar un vaso o dejar evaporar una gota de disolución.',
      uso: ['Ponlo en la balanza y pulsa Tara antes de añadir el sólido.', 'Añade el sólido con la espátula.', 'Boca abajo, sirve de tapa para un vaso.'],
      cuidado: 'Es muy fino: no lo pongas directamente sobre la llama.',
      datos: [['Material', 'Vidrio'], ['¿Se calienta?', 'Con cuidado, nunca a la llama'], ['Diámetro', '8 cm']],
      tambien: ['med'],
      anchoFicha: .55,
      dibujo: function (p) { return LAB.vidrioRelojDisolucion(p, { x: 0, y: 0 }); },
      enUso: function (p) {
        LAB.balanzaDisolucion(p, { x: 0, y: 0, lectura: 2.5 });
        LAB.vidrioRelojDisolucion(p, { x: 0, y: -133, soluto: 2.5 });
      },
      notaUso: 'Sobre la balanza, después de pulsar Tara'
    },

    /* ───────────── Calentar ───────────── */
    mechero: {
      cat: 'calor', nom: 'Mechero Bunsen', corto: 'Mechero Bunsen', sub: 'De gas · 13 cm de alto',
      sirve: 'Calentar con una llama de gas. Es la fuente de calor más intensa del laboratorio escolar.',
      uso: ['Con el aire cerrado, acerca el encendedor y abre el gas.', 'Abre el aire poco a poco hasta que la llama sea azul.', 'Calienta justo encima del cono azul: es la zona más caliente.'],
      cuidado: 'Recógete el pelo y no lo dejes solo. La llama azul casi no se ve: aunque no la veas, puede estar encendido.',
      datos: [['Material', 'Hierro y latón'], ['¿Se calienta?', 'Da el calor'], ['Gas', 'Butano o natural']],
      dibujo: function (p) { return K.mechero(p, { llama: false }); },
      llamas: true,
      enUso: function (p) {
        K.mechero(p, { aire: 1 });
        K.tripode(p, { alto: H_TRIP });
        K.rejilla(t(p, 0, -H_TRIP));
        vaso(t(p, 0, -H_TRIP - 6), { agua: 50 });
      },
      notaUso: 'La punta del cono azul, justo bajo la rejilla'
    },
    placa: {
      cat: 'calor', nom: 'Placa calefactora con agitador', corto: 'Placa calefactora', sub: 'Superficie cerámica · 18 cm',
      sirve: 'Calentar recipientes sin llama y, con un imán dentro, agitarlos a la vez.',
      uso: ['Pon el vaso encima, con el imán agitador dentro si quieres remover.', 'Gira el mando de calor y, si hace falta, el de agitación.', 'Al terminar, apágala: sigue caliente un buen rato.'],
      cuidado: 'Quema aunque no se vea roja. Como no tiene llama, es la más segura con líquidos que arden.',
      datos: [['Material', 'Cerámica y acero'], ['¿Se calienta?', 'Da el calor'], ['Temperatura', 'hasta unos 300 °C']],
      dibujo: function (p) { return placa(p); },
      enUso: function (p) {
        placa(p);
        vaso(t(p, 0, -140), { agua: 60 });
      },
      notaUso: 'El vaso, en el centro de la placa'
    },
    tripode: {
      cat: 'calor', nom: 'Trípode', corto: 'Trípode', sub: 'Hierro · 20 cm de alto',
      sirve: 'Sostener la rejilla y el recipiente encima del mechero.',
      uso: ['Coloca el mechero debajo, centrado.', 'Pon encima la rejilla y, sobre ella, el recipiente.', 'Regula la llama para que su zona más caliente quede justo bajo la rejilla.'],
      cuidado: 'Después de calentar quema mucho y no lo parece: no lo toques con la mano.',
      datos: [['Material', 'Hierro'], ['¿Se calienta?', 'Sí, mucho'], ['Altura', '20 cm']],
      tambien: ['suj'],
      dibujo: function (p) { return K.tripode(p); },
      enUso: function (p) {
        K.mechero(p, { aire: 1 });
        K.tripode(p, { alto: H_TRIP });
        K.rejilla(t(p, 0, -H_TRIP));
      },
      notaUso: 'El mechero, centrado debajo'
    },
    rejilla: {
      cat: 'calor', nom: 'Rejilla', corto: 'Rejilla', sub: 'Tela metálica con centro cerámico · 12,5 cm',
      sirve: 'Repartir el calor de la llama para que el vidrio no se rompa.',
      uso: ['Ponla sobre el trípode o sobre el aro.', 'Coloca encima el vaso o el matraz.', 'Calienta por debajo con el mechero.'],
      cuidado: 'Nunca pongas vidrio directamente en la llama: sin rejilla se calienta por un punto y se rompe.',
      datos: [['Material', 'Acero y cerámica'], ['¿Se calienta?', 'Sí'], ['Lado', '12,5 cm']],
      dibujo: function (p) { return K.rejilla(p); },
      enUso: function (p) {
        K.mechero(p, { aire: 1 });
        K.tripode(p, { alto: H_TRIP });
        K.rejilla(t(p, 0, -H_TRIP));
        K.erlen(t(p, 0, -H_TRIP - 6), { V: 60 });
      },
      notaUso: 'Reparte el calor bajo el vidrio'
    },
    capsula: {
      cat: 'calor', nom: 'Cápsula de porcelana', corto: 'Cápsula', sub: 'Ø 7,5 cm · con pico',
      sirve: 'Evaporar un líquido para recuperar el sólido que lleva disuelto, como la sal del agua salada.',
      uso: ['Echa la disolución sin llenarla del todo.', 'Caliéntala sobre la rejilla y remueve con la varilla.', 'Apaga antes de que se seque del todo: el calor que queda termina el trabajo.'],
      cuidado: 'Al final el sólido puede saltar: usa las gafas y no te asomes.',
      datos: [['Material', 'Porcelana'], ['¿Se calienta?', 'Sí, incluso a la llama'], ['Diámetro', '7,5 cm']],
      tambien: ['sep'],
      dibujo: function (p) { return K.capsula(p); },
      enUso: function (p) {
        K.mechero(p, { aire: 1 });
        K.tripode(p, { alto: H_TRIP });
        K.rejilla(t(p, 0, -H_TRIP));
        K.capsula(t(p, 0, -H_TRIP - 6), { residuo: true });
      },
      notaUso: 'Queda la sal cuando se evapora el agua'
    },
    crisol: {
      cat: 'calor', nom: 'Crisol con tapa', corto: 'Crisol', sub: 'Porcelana · unos 40 mL',
      sirve: 'Calentar sólidos a temperaturas muy altas, por ejemplo para quemarlos del todo (calcinar).',
      uso: ['Pon el sólido dentro y tápalo, algo entreabierto.', 'Caliéntalo sobre un triángulo de arcilla, a fuego fuerte.', 'Cógelo siempre con pinzas para crisoles y déjalo enfriar en un sitio seguro.'],
      cuidado: 'No lo enfríes con agua: el cambio brusco de temperatura lo rompe.',
      datos: [['Material', 'Porcelana'], ['¿Se calienta?', 'Sí, más de 1000 °C'], ['Capacidad', 'unos 40 mL']],
      dibujo: function (p) { return K.crisol(p); }
    },
    pinzaMadera: {
      cat: 'calor', nom: 'Pinza de madera', corto: 'Pinza de madera', sub: '18 cm · con muelle',
      sirve: 'Sujetar un tubo de ensayo para calentarlo sin quemarte.',
      uso: ['Aprieta el extremo para abrirla y sujeta el tubo cerca de la boca.', 'Inclina el tubo y acércalo a la llama.', 'Muévelo suavemente para que se caliente por igual.'],
      cuidado: 'Es de madera: que la pinza no toque la llama.',
      datos: [['Material', 'Madera y acero'], ['¿Se calienta?', 'No, se queda fuera de la llama'], ['Largo', '18 cm']],
      tambien: ['suj'],
      dibujo: function (p) { return K.pinzaMadera(g(p, { transform: 'rotate(-12)' })); },
      enUso: function (p) { P.tubo.enUso(p); },
      notaUso: 'Sujeta el tubo cerca de la boca'
    },

    /* ───────────── Separar mezclas ───────────── */
    embudo: {
      cat: 'sep', nom: 'Embudo con papel de filtro', corto: 'Embudo y papel de filtro', sub: 'Vidrio · Ø 7,5 cm',
      sirve: 'Separar un sólido que no se disuelve de un líquido (filtrar).',
      uso: ['Dobla el papel en cuatro, ábrelo en cono y mójalo para que se pegue al embudo.', 'Pon el embudo en el aro, con la punta tocando la pared del vaso de abajo.', 'Vierte despacio, guiando con la varilla, sin pasar del borde del papel.'],
      cuidado: 'Si llenas el papel hasta arriba, el líquido se escapa por el borde sin filtrar.',
      datos: [['Material', 'Vidrio o plástico'], ['¿Se calienta?', 'No'], ['Diámetro', '7,5 cm']],
      tambien: ['tras'],
      dibujo: function (p) { LAB.embudoDisolucion(p, { x: 0, y: 0 }); K.papelFiltro(t(p, 0, -6), { w: 47, h: 48 }); },
      enUso: function (p) {
        K.soporteBureta(t(p, -150, 0), { alto: 640 });
        K.aro(t(p, -150, -320), { parte: 'atras', r: 40 });
        LAB.embudoDisolucion(p, { x: -40, y: -280 });
        K.papelFiltro(t(p, -40, -286), { w: 47, h: 48 });
        K.aro(t(p, -150, -320), { parte: 'delante', r: 40 });
        K.erlen(t(p, -26, 0), { V: 30 });
      },
      notaUso: 'La punta del embudo toca la pared del matraz'
    },
    decantacion: {
      cat: 'sep', nom: 'Embudo de decantación de 250 mL', corto: 'Embudo de decantación', sub: 'Con tapón y llave',
      sirve: 'Separar dos líquidos que no se mezclan, como el agua y el aceite.',
      uso: ['Con la llave cerrada, echa la mezcla y espera a que se separen las dos capas.', 'Quita el tapón para que pueda entrar aire.', 'Abre la llave, deja salir el líquido de abajo y ciérrala justo al llegar a la separación.'],
      cuidado: 'Si no quitas el tapón, el líquido deja de caer o sale a golpes.',
      datos: [['Material', 'Vidrio, llave de PTFE'], ['¿Se calienta?', 'Nunca'], ['Capacidad', '250 mL']],
      dibujo: function (p) { return K.embudoDecantacion(p, {}); },
      enUso: function (p) {
        K.soporteBureta(t(p, -160, 0), { alto: 760 });
        K.aro(t(p, -160, -560), { parte: 'atras', r: 72 });
        K.embudoDecantacion(t(p, -18, -240), { fases: [{ h: 70, color: 'yAgua' }, { h: 60, color: 'yAceite' }], abierta: true });
        K.aro(t(p, -160, -560), { parte: 'delante', r: 72 });
        vaso(t(p, -18, 0), { agua: 30 });
      },
      notaUso: 'El agua, más densa, queda abajo y sale primero'
    },
    buchner: {
      cat: 'sep', nom: 'Embudo Büchner y kitasato', corto: 'Büchner y kitasato', sub: 'Filtración a vacío · 500 mL',
      sirve: 'Filtrar mucho más deprisa, aspirando el aire con una trompa de agua o una bomba de vacío.',
      uso: ['Pon un papel de filtro redondo que tape todos los agujeros y mójalo.', 'Conecta la oliva del kitasato a la trompa de vacío con la goma gruesa.', 'Abre el vacío y vierte la mezcla.'],
      cuidado: 'Desconecta la goma antes de cerrar el grifo: si no, el agua de la trompa se mete en el kitasato.',
      datos: [['Material', 'Porcelana y vidrio grueso'], ['¿Se calienta?', 'Nunca'], ['Diámetro', 'Büchner de 7 cm']],
      dibujo: function (p) { return K.buchnerKitasato(p, {}); },
      enUso: function (p) { K.buchnerKitasato(p, { filtrado: true, solido: true }); },
      notaUso: 'El sólido queda arriba; el líquido cae al kitasato'
    },
    refrigerante: {
      cat: 'sep', nom: 'Refrigerante de Liebig', corto: 'Refrigerante', sub: 'Camisa de 25 cm',
      sirve: 'Enfriar el vapor para que vuelva a ser líquido en una destilación.',
      uso: ['Sujétalo inclinado al soporte con una pinza.', 'Conecta las gomas: el agua entra por abajo y sale por arriba.', 'Abre el agua antes de empezar a calentar.'],
      cuidado: 'Si el agua entra por arriba, la camisa no se llena y apenas enfría.',
      datos: [['Material', 'Vidrio'], ['¿Se calienta?', 'Nunca'], ['Largo', '25 cm de camisa']],
      dibujo: function (p) { return K.refrigerante(p, {}); },
      enUso: function (p) {
        var q = t(p, 0, 0, 60);
        K.refrigerante(q, { agua: true });
        // flechas del agua: entra por la oliva de abajo, sale por la de arriba
        K.flechaAgua(p, q, 'ent'); K.flechaAgua(p, q, 'sal');
      },
      notaUso: 'El agua entra por abajo y sale por arriba'
    },
    cristalizador: {
      cat: 'sep', nom: 'Cristalizador', corto: 'Cristalizador', sub: 'Ø 9 cm · 5 cm de alto',
      sirve: 'Dejar que una disolución se evapore despacio para que se formen cristales grandes.',
      uso: ['Echa la disolución caliente y concentrada.', 'Tápalo con un papel de filtro para que no entre polvo.', 'Déjalo en reposo unos días, sin moverlo.'],
      cuidado: 'Si lo calientas para ir más rápido, salen cristales pequeños: aquí el truco es esperar.',
      datos: [['Material', 'Vidrio'], ['¿Se calienta?', 'Mejor no'], ['Diámetro', '9 cm']],
      tambien: ['cont'],
      anchoFicha: .6,
      dibujo: function (p) { return K.cristalizador(p, {}); },
      enUso: function (p) { K.cristalizador(p, { liquido: 26, cristales: true }); },
      notaUso: 'Cristales de sulfato de cobre después de unos días'
    },

    /* ───────────── Sujetar y montar ───────────── */
    soporte: {
      cat: 'suj', nom: 'Soporte universal', corto: 'Soporte', sub: 'Base de hierro · varilla de 75 cm',
      sirve: 'Base para montar aparatos en vertical: buretas, embudos, refrigerantes…',
      uso: ['Ponlo con la base hacia el lado donde va el montaje.', 'Fija las nueces en la varilla a la altura que necesites.', 'Coloca en ellas pinzas o aros.'],
      cuidado: 'El peso tiene que quedar encima de la base: si cuelga fuera, el soporte vuelca.',
      datos: [['Material', 'Hierro y acero'], ['¿Se calienta?', 'No'], ['Altura', '75 cm']],
      dibujo: function (p) { return K.soporteBureta(p, { alto: 1500 }); },
      enUso: function (p) { P.bureta.enUso(p); },
      notaUso: 'Con una pinza que sujeta la bureta'
    },
    nuez: {
      cat: 'suj', nom: 'Nuez doble', corto: 'Nuez', sub: 'Con dos tornillos',
      sirve: 'Unir una pinza o un aro a la varilla del soporte.',
      uso: ['Mete la varilla del soporte por un hueco y aprieta su tornillo.', 'Mete la varilla de la pinza o del aro por el otro hueco.', 'Aprieta el segundo tornillo con el objeto ya colocado.'],
      cuidado: 'Antes de soltar, comprueba que no resbala por la varilla.',
      datos: [['Material', 'Aluminio o zamak'], ['¿Se calienta?', 'No'], ['Huecos', 'para varillas de hasta 16 mm']],
      dibujo: function (p) { return LAB.nuezHooke(p, { x: 0, y: 0 }); }
    },
    pinza: {
      cat: 'suj', nom: 'Pinza de tres dedos', corto: 'Pinza', sub: 'Mordaza forrada · con varilla',
      sirve: 'Sujetar al soporte tubos, matraces, refrigerantes o buretas.',
      uso: ['Une su varilla a la del soporte con una nuez.', 'Abre la mordaza con el tornillo y coloca el objeto.', 'Aprieta lo justo para que no se caiga.'],
      cuidado: 'Si aprietas demasiado, el vidrio se rompe.',
      datos: [['Material', 'Acero, forro de vinilo'], ['¿Se calienta?', 'No'], ['Abre hasta', 'unos 6 cm']],
      dibujo: function (p) { return K.pinzaTresDedos(p, { ro: 14 }); },
      enUso: function (p) {
        K.soporteBureta(t(p, -170, 0), { alto: 560 });
        K.matrazRedondo(t(p, 0, -120), { liquido: .4, aro: false });
        K.pinzaTresDedos(t(p, -170, -350), { boca: 170, ro: 16 });
        LAB.nuezHooke(p, { x: -170, y: -350 });
      },
      notaUso: 'Sujeta el matraz por el cuello'
    },
    aro: {
      cat: 'suj', nom: 'Aro con nuez', corto: 'Aro', sub: 'Ø 10 cm · con tornillo',
      sirve: 'Sostener un embudo o, con una rejilla encima, un recipiente para calentarlo.',
      uso: ['Fíjalo a la varilla del soporte con su tornillo.', 'Para filtrar, pon el embudo dentro del aro.', 'Para calentar, pon encima la rejilla y el vaso.'],
      cuidado: 'Colócalo encima de la base del soporte y bien apretado antes de cargarlo.',
      datos: [['Material', 'Hierro'], ['¿Se calienta?', 'Sí'], ['Diámetro', '10 cm']],
      tambien: ['sep', 'calor'],
      dibujo: function (p) { return K.aro(p); },
      enUso: function (p) { P.embudo.enUso(p); },
      notaUso: 'Sostiene el embudo para filtrar'
    },
    gradilla: {
      cat: 'suj', nom: 'Gradilla', corto: 'Gradilla', sub: 'Madera · para 6 tubos',
      sirve: 'Mantener los tubos de ensayo de pie y ordenados.',
      uso: ['Coloca cada tubo en un agujero.', 'Numera los tubos o ponles una etiqueta para no confundirlos.', 'Deja en ella los tubos calientes hasta que se enfríen.'],
      cuidado: 'No la dejes al borde de la mesa: si se cae, caen todos los tubos.',
      datos: [['Material', 'Madera, plástico o metal'], ['¿Se calienta?', 'No'], ['Agujeros', '6, para tubos de Ø 16 mm']],
      tambien: ['cont'],
      dibujo: function (p) { return K.gradilla(p, { tubos: [] }); },
      enUso: function (p) { K.gradilla(p, { tubos: ['#8fc0ea', '#f2b6c6', null, '#b8e0a8', '#f5d46a', ''] }); },
      notaUso: 'Cada prueba en su tubo, en orden'
    },

    /* ───────────── Trasvasar y manipular ───────────── */
    varilla: {
      cat: 'tras', nom: 'Varilla de vidrio', corto: 'Varilla', sub: '25 cm · Ø 6 mm',
      sirve: 'Remover para disolver y guiar un líquido al verterlo.',
      uso: ['Remueve en círculos, sin golpear el fondo.', 'Para verter, apoya la varilla en el pico: el líquido baja por ella.', 'Lávala antes de usarla con otra sustancia.'],
      cuidado: 'No la uses para machacar sólidos: se rompe y corta.',
      datos: [['Material', 'Vidrio'], ['¿Se calienta?', 'Sí'], ['Largo', '25 cm']],
      dibujo: function (p) { return LAB.varillaDisolucion(p, { xa: 0, ya: -6, xb: 470, yb: -150 }); },
      enUso: function (p) { P.vaso.enUso(p); },
      notaUso: 'Remueve sin golpear el fondo'
    },
    espatula: {
      cat: 'tras', nom: 'Espátula', corto: 'Espátula', sub: 'Acero inoxidable · 15 cm',
      sirve: 'Coger pequeñas cantidades de un sólido.',
      uso: ['Saca el sólido del frasco con la cuchara, sin meter los dedos.', 'Déjalo caer en el vidrio de reloj dando golpecitos.', 'Límpiala antes de meterla en otro frasco.'],
      cuidado: 'Una espátula sucia contamina el reactivo de todo el frasco.',
      datos: [['Material', 'Acero inoxidable'], ['¿Se calienta?', 'Sí'], ['Largo', '15 cm']],
      dibujo: function (p) { return LAB.espatulaDisolucion(p, { x: 0, y: 0 }); },
      enUso: function (p) {
        LAB.balanzaDisolucion(p, { x: 0, y: 0, lectura: 1.84 });
        LAB.vidrioRelojDisolucion(p, { x: 0, y: -133, soluto: 1.8 });
        LAB.espatulaDisolucion(p, { x: -40, y: -190, giro: -14, carga: 10 });
      },
      notaUso: 'Se añade el sólido dando golpecitos'
    },
    cuentagotas: {
      cat: 'tras', nom: 'Cuentagotas', corto: 'Cuentagotas', sub: 'Pipeta Pasteur con tetina',
      sirve: 'Añadir un líquido gota a gota.',
      uso: ['Aprieta la tetina antes de meter la punta en el líquido.', 'Suelta poco a poco para que suba.', 'Aprieta despacio para dejar caer las gotas.'],
      cuidado: 'No lo pongas boca arriba con líquido dentro: se mete en la tetina y la ensucia.',
      datos: [['Material', 'Vidrio y goma'], ['¿Se calienta?', 'No'], ['Una gota', 'unos 0,05 mL']],
      dibujo: function (p) { return LAB.goteroDisolucion(p, { x: 0, y: 0 }); },
      enUso: function (p) {
        K.tuboEnsayo(p, { liquido: 4, color: '#f5d46a' });
        LAB.goteroDisolucion(p, { x: 0, y: -420, conGota: true });
      },
      notaUso: 'Gota a gota, sin tocar el tubo'
    },
    lavador: {
      cat: 'tras', nom: 'Frasco lavador', corto: 'Frasco lavador', sub: 'Polietileno · 500 mL',
      sirve: 'Echar agua destilada a chorro fino para enjuagar el material y enrasar.',
      uso: ['Apriétalo para que salga un chorro fino.', 'Úsalo para arrastrar los restos al recipiente y para enjuagar.', 'Para enrasar, échala gota a gota.'],
      cuidado: 'Llénalo solo con agua destilada y no le quites la etiqueta.',
      datos: [['Material', 'Plástico'], ['¿Se calienta?', 'Nunca'], ['Capacidad', '500 mL']],
      dibujo: function (p) { return LAB.frascoLavadorDisolucion(p, { x: 0, y: 0, agua: 330 }); },
      enUso: function (p) { P.probeta.enUso(p); },
      notaUso: 'Para enrasar, gota a gota'
    },
    reactivo: {
      cat: 'tras', nom: 'Frasco de reactivo', corto: 'Frasco de reactivo', sub: 'Vidrio topacio · con etiqueta',
      sirve: 'Guardar las sustancias químicas protegidas de la luz y con su información de peligro.',
      uso: ['Lee la etiqueta y los pictogramas antes de abrirlo.', 'Deja el tapón boca arriba sobre la mesa.', 'Ciérralo enseguida y devuélvelo a su sitio.'],
      cuidado: 'Nunca devuelvas al frasco lo que te ha sobrado: contaminarías todo el reactivo.',
      datos: [['Material', 'Vidrio topacio'], ['¿Se calienta?', 'No'], ['Etiqueta', 'Nombre, fórmula y peligros']],
      tambien: ['seg'],
      dibujo: function (p) { return LAB.frascoReactivoDisolucion(p, { x: 0, y: 0 }); },
      enUso: function (p) { LAB.frascoReactivoDisolucion(p, { x: 0, y: 0, abierto: true }); },
      notaUso: 'El tapón, boca arriba sobre la mesa'
    },
    mortero: {
      cat: 'tras', nom: 'Mortero con mano', corto: 'Mortero', sub: 'Porcelana · Ø 10 cm',
      sirve: 'Triturar sólidos hasta hacerlos polvo, para que se disuelvan o reaccionen antes.',
      uso: ['Echa poca cantidad de sólido.', 'Aplástalo con la mano del mortero en círculos, sin golpear.', 'Pasa el polvo al recipiente con la espátula.'],
      cuidado: 'Si golpeas, puede romperse y saltar trozos: muele, no machaques.',
      datos: [['Material', 'Porcelana'], ['¿Se calienta?', 'No hace falta'], ['Diámetro', '10 cm']],
      dibujo: function (p) { return K.mortero(p); }
    },
    escobillon: {
      cat: 'tras', nom: 'Escobillón', corto: 'Escobillón', sub: 'Cerdas naturales · 25 cm',
      sirve: 'Limpiar por dentro tubos de ensayo y otros recipientes estrechos.',
      uso: ['Moja el tubo con agua y un poco de jabón.', 'Mete el escobillón girándolo, sin empujar contra el fondo.', 'Enjuaga con agua del grifo y al final con agua destilada.'],
      cuidado: 'Si empujas con fuerza, el alambre puede romper el fondo del tubo.',
      datos: [['Material', 'Alambre y cerdas'], ['¿Se calienta?', 'No'], ['Largo', '25 cm']],
      dibujo: function (p) { return K.escobillon(p); },
      enUso: function (p) {
        var q = t(p, 0, 0, 20);
        K.tuboEnsayo(q, { liquido: 0 });
        K.escobillon(g(q, { transform: 'translate(0,-560) scale(.62,-1)' }));
      },
      notaUso: 'Se mete girando, sin golpear el fondo'
    },

    /* ───────────── Medir otras magnitudes ───────────── */
    balanza: {
      cat: 'med', nom: 'Balanza electrónica', corto: 'Balanza', sub: 'Precisión 0,01 g · máximo 200 g',
      sirve: 'Medir la masa de una sustancia.',
      uso: ['Pon el vidrio de reloj vacío y pulsa Tara: marcará 0,00 g.', 'Añade el sólido con la espátula hasta la masa que necesitas.', 'Espera a que el número se quede quieto y anótalo.'],
      cuidado: 'No pongas el sólido directamente en el plato ni nada caliente encima.',
      datos: [['Mide', 'Masa (g)'], ['Precisión', '0,01 g'], ['Máximo', '200 g']],
      dibujo: function (p) { return LAB.balanzaDisolucion(p, { x: 0, y: 0, lectura: 0 }); },
      enUso: function (p) { P.reloj.enUso(p); },
      notaUso: 'Se pesa sobre un vidrio de reloj, después de la tara'
    },
    termometro: {
      cat: 'med', nom: 'Termómetro de líquido', corto: 'Termómetro', sub: 'De −10 a 110 °C · división 1 °C',
      sirve: 'Medir la temperatura de un líquido.',
      uso: ['Mete el bulbo en el líquido sin tocar el fondo ni las paredes.', 'Espera a que la columna deje de moverse.', 'Lee con los ojos a la altura del final de la columna.'],
      cuidado: 'No lo uses para remover: el bulbo es muy fino y se rompe.',
      datos: [['Mide', 'Temperatura (°C)'], ['Precisión', '1 °C'], ['Por dentro', 'Alcohol teñido de rojo']],
      dibujo: function (p) { return K.termometro(p, { x: 0, yb: 0, T: 20 }); },
      enUso: function (p) {
        vaso(p, { agua: 60 });
        K.termometro(p, { x: 6, yb: -30, T: 46 });
      },
      notaUso: 'El bulbo dentro del agua, sin tocar el fondo'
    },
    crono: {
      cat: 'med', nom: 'Cronómetro', corto: 'Cronómetro', sub: 'Digital · muestra centésimas',
      sirve: 'Medir tiempos: lo que tarda algo en caer, en oscilar o en reaccionar.',
      uso: ['Pulsa el botón de puesta a cero.', 'Ponlo en marcha al empezar y páralo al terminar.', 'Para tiempos cortos, mide varias veces (o 10 oscilaciones) y divide.'],
      cuidado: 'Tus reflejos tardan unas décimas de segundo: el error real es mucho mayor que 0,01 s.',
      datos: [['Mide', 'Tiempo (s)'], ['Muestra', '0,01 s'], ['Error real', 'unos 0,2 s (tus reflejos)']],
      dibujo: function (p) {
        var q = K.crono(p, { x: 0, y: .001, t: '12.47', rotulo: 'TIEMPO' });
        [].forEach.call(q.querySelectorAll('text'), function (e) { if (e.textContent === 'min : s') e.textContent = 'segundos'; });
        return q;
      }
    },
    dinamometro: {
      cat: 'med', nom: 'Dinamómetro de 1 N', corto: 'Dinamómetro', sub: 'De tubo, con muelle',
      sirve: 'Medir fuerzas, como el peso de un objeto.',
      uso: ['Ponlo a cero colgado en vertical y sin nada.', 'Cuelga el objeto del gancho.', 'Espera a que deje de oscilar y lee la escala.'],
      cuidado: 'No cuelgues más de lo que indica: el muelle se deforma para siempre.',
      datos: [['Mide', 'Fuerza (N)'], ['Máximo', '1 N'], ['Por dentro', 'Un muelle']],
      dibujo: function (p) { return LAB.dinamometroArquimedes(p, { x: 0, y: 0, fuerza: 0 }); },
      enUso: function (p) { LAB.dinamometroArquimedes(p, { x: 0, y: 0, fuerza: .62, cilindro: { mat: 'al', h: 80, etiqueta: 'A' } }); },
      notaUso: 'Un cilindro de aluminio pesa 0,62 N'
    },
    phmetro: {
      cat: 'med', nom: 'pH-metro y papel indicador', corto: 'pH-metro y papel', sub: 'pH-metro digital con electrodo',
      sirve: 'Medir si una disolución es ácida, neutra o básica, y cuánto.',
      uso: ['Enjuaga el electrodo con agua destilada.', 'Mételo en la disolución y espera a que el número se quede quieto.', 'Para una idea rápida, moja una tira de papel indicador y compara su color con la escala.'],
      cuidado: 'El bulbo del electrodo es muy delicado: no lo golpees ni lo dejes secar.',
      datos: [['Mide', 'pH (de 0 a 14)'], ['pH-metro', '0,01'], ['Papel indicador', 'de 1 en 1']],
      dibujo: function (p) { K.phmetro(p, {}); K.electrodo(t(p, 260, -16), {}); K.papelIndicador(t(p, -120, 70)); },
      enUso: function (p) {
        K.phmetro(t(p, -170, 0), {});
        vaso(t(p, 170, 0), { agua: 60 });
        K.electrodo(t(p, 170, -40), {});
      },
      notaUso: 'El electrodo dentro de la disolución'
    },
    polimetro: {
      cat: 'med', nom: 'Polímetro', corto: 'Polímetro', sub: 'Digital · voltios, amperios y ohmios',
      sirve: 'Medir la tensión, la intensidad de corriente y la resistencia de un circuito.',
      uso: ['Elige la magnitud y la escala con la rueda, empezando por la más alta.', 'Voltios: conéctalo en paralelo. Amperios: en serie, en la borna mA.', 'Lee la pantalla y baja de escala si hace falta.'],
      cuidado: 'Nunca midas amperios conectándolo en paralelo: se funde el fusible.',
      datos: [['Mide', 'V, A y Ω'], ['Bornas', 'COM, VΩ, mA y 10 A'], ['Precisión', 'Según la escala']],
      dibujo: function (p) {
        var q = LAB.polimetroOhm(p, { x: 0, y: 0, modo: 'V20', lectura: '4.52' });
        // su sombra de contacto se dibujó a la altura de la encimera del banco
        [].forEach.call(q.querySelectorAll('ellipse'), function (e) { if (+e.getAttribute('cy') > 500) e.remove(); });
        return q;
      }
    },

    /* ───────────── Seguridad ───────────── */
    gafas: {
      cat: 'seg', nom: 'Gafas de seguridad', corto: 'Gafas', sub: 'Policarbonato · con ventilación',
      sirve: 'Proteger los ojos de salpicaduras y de trozos de vidrio.',
      uso: ['Póntelas antes de empezar y no te las quites hasta recoger.', 'Ajusta la cinta para que no se muevan.', 'Si llevas gafas graduadas, ponte las de seguridad encima.'],
      cuidado: 'En la frente no protegen. Si te entra algo en un ojo, lávalo con agua durante 15 minutos.',
      datos: [['Material', 'Policarbonato'], ['Protege', 'Los ojos'], ['Cuándo', 'Siempre en el laboratorio']],
      dibujo: function (p) { return K.gafas(p, 0, 0, {}); }
    },
    guantes: {
      cat: 'seg', nom: 'Guantes de nitrilo', corto: 'Guantes', sub: 'Desechables',
      sirve: 'Proteger las manos de sustancias corrosivas, irritantes o tóxicas.',
      uso: ['Elige tu talla y quítate los anillos.', 'Póntelos para manejar reactivos peligrosos.', 'Quítatelos tirando desde el puño, dándoles la vuelta, sin tocar la parte de fuera.'],
      cuidado: 'Con los guantes puestos no te toques la cara ni toques el móvil o los pomos. No los acerques a la llama.',
      datos: [['Material', 'Nitrilo'], ['Protege', 'Las manos'], ['Se usan', 'Una sola vez']],
      dibujo: function (p) { return K.guantes(p); }
    },
    bata: {
      cat: 'seg', nom: 'Bata de laboratorio', corto: 'Bata', sub: 'Algodón · manga larga',
      sirve: 'Proteger la ropa y la piel de salpicaduras.',
      uso: ['Póntela abrochada y con las mangas bajadas.', 'Recógete el pelo y quítate pañuelos y colgantes.', 'Quítatela al salir del laboratorio.'],
      cuidado: 'Mejor de algodón: las de tejido sintético arden y se pegan a la piel.',
      datos: [['Material', 'Algodón'], ['Protege', 'La ropa y la piel'], ['Cuándo', 'Siempre en el laboratorio']],
      regla: false,
      dibujo: function (p) { return K.bata(p); }
    },
    pictogramas: {
      cat: 'seg', nom: 'Pictogramas de peligro', corto: 'Pictogramas', sub: 'Rombos rojos de las etiquetas',
      sirve: 'Avisar de un vistazo de los peligros de un producto químico.',
      uso: ['Búscalos en la etiqueta del frasco antes de usarlo.', 'Cada rombo es un peligro: inflamable, corrosivo, tóxico…', 'Lee también las frases de peligro y de prudencia de la etiqueta.'],
      cuidado: 'Aunque un producto no lleve pictogramas, en el laboratorio nada se toca, se huele ni se prueba directamente.',
      datos: [['Cuántos hay', '9'], ['Forma', 'Rombo de borde rojo'], ['Dónde', 'En la etiqueta']],
      tambien: ['tras'],
      regla: false,
      dibujo: function (p) { return K.pictogramas(p); },
      enUso: function (p) { LAB.frascoReactivoDisolucion(p, { x: 0, y: 0 }); },
      notaUso: 'En la etiqueta de cada frasco'
    }
  };

  // Orden de cada estante: primera fila, segunda fila
  var ESTANTES = {
    vol: [['probeta', 'pgrad', 'paforada'], ['bureta', 'matraz', 'pera']],
    cont: [['vaso', 'erlen', 'redondo'], ['tubo', 'reloj']],
    calor: [['mechero', 'tripode', 'placa'], ['rejilla', 'capsula', 'crisol', 'pinzaMadera']],
    sep: [['embudo', 'decantacion', 'buchner'], ['refrigerante', 'cristalizador']],
    suj: [['soporte', 'pinza', 'aro'], ['nuez', 'gradilla']],
    tras: [['lavador', 'reactivo', 'mortero'], ['varilla', 'espatula', 'cuentagotas', 'escobillon']],
    med: [['balanza', 'termometro', 'dinamometro'], ['phmetro', 'polimetro', 'crono']],
    seg: [['bata', 'guantes'], ['gafas', 'pictogramas']]
  };

  Object.keys(P).forEach(function (id) { P[id].id = id; });
  window.VISOR = { CATS: CATS, P: P, ESTANTES: ESTANTES };
})();
