'use strict';

/* Todas las páginas del sitio, en el orden en que se generan.
   El orden no afecta a la navegación —esa vive en build.js— pero sí a la salida
   de la consola, y ayuda a leerla. */

module.exports = [
  require('./inicio'),
  ...require('./servicios'),
  ...require('./proyectos'),
  ...require('./empresa'),
  ...require('./legal'),
];
