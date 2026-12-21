# Material de laboratorio · Visor

Visor del material de laboratorio de **Física y Química para secundaria** (de 2.º de ESO a Bachillerato).
Forma parte de [simulaciencia.es](https://simulaciencia.es). Por ahora solo está en español.

## Qué tiene

- **45 piezas en ocho estantes, ordenadas por su uso**: medir volúmenes, contener y mezclar, calentar,
  separar mezclas, sujetar y montar, trasvasar y manipular, medir otras magnitudes y seguridad.
- **Ficha de cada pieza**: para qué sirve, cómo se usa en tres pasos, el **error típico** que hay que evitar,
  el material, si se puede calentar y su tamaño real (con una regla), y en qué otros estantes también sirve.
- **Pieza / En uso**: la pieza sola o montada como se usa de verdad (la bureta en su soporte sobre el
  Erlenmeyer, el tubo en la pinza de madera sobre la llama, el embudo de decantación con agua y aceite…).
- **Vista ampliada** en los instrumentos de volumen: se ve la escala grabada, el aforo y el menisco.
- **¿Con cuál se mide mejor?**: compara el error de vaso, probeta, pipetas, bureta y matraz aforado
  midiendo lo mismo. Trabaja la idea errónea de que «todo lo que tiene rayas mide igual de bien».
- **Mechero Bunsen** con la llama azul (aire abierto) y la amarilla (aire cerrado), una junto a otra.
- **Ponte a prueba**, sin puntos ni tiempo: «¿Qué pieza es esta?» o «¿Cuál usarías para esto?»;
  al contestar aparece la ficha de la pieza para repasarla.
- Buscador, tres temas (claro, oscuro y alto contraste), pantalla completa y móvil.

## Enlace para clase

- `?cat=sep` abre un estante (`vol`, `cont`, `calor`, `sep`, `suj`, `tras`, `med`, `seg`).
- `?pieza=bureta` abre la ficha de una pieza (los nombres están en `js/datos.js`).
- `?prueba=1` abre «Ponte a prueba».

## Archivos

- `js/datos.js`: estantes y fichas de las 45 piezas.
- `js/visor.js`: el visor (estantes, ficha, comparación, prueba, buscador).
- `js/kit-visor.js` y `js/kit-visor-2.js`: piezas dibujadas para el visor (mechero, trípode, rejilla, pipeta
  graduada, aro, escobillón, guantes, bata, pinza de tres dedos, papel indicador y pictogramas).
- `js/kit-visor-3.js`: vidrio con pared gruesa, canto y reflejos (cristalizador, vidrio de reloj, embudo,
  matraz de fondo redondo, embudo de decantación, Büchner y kitasato, refrigerante).
- `js/kit-visor-4.js`: porcelana, madera y aparatos (cápsula, crisol, mortero, tubo de ensayo, pinza de
  madera, gradilla, cronómetro de mano y gafas de seguridad).
- `js/kit*.js` y `js/lab/`: piezas de la biblioteca de material de SimulaCiencia, las mismas de las prácticas
  (2 px = 1 mm, vista frontal, luz arriba a la izquierda).
- El motor de idiomas y las estadísticas se cargan del almacén común `https://simulaciencia.es/simulacion-comun/v1/`.

## Licencia

Código: MIT (ver `LICENSE`). Contenidos: ver `LICENSE-CONTENT.md`.
