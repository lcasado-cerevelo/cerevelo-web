'use strict';

/* Páginas traducidas al inglés: las dieciséis.

   Si algún día se añade una página nueva al sitio, hay que añadirla también
   aquí. Mientras no esté, saldrá en español con el aviso arriba —el sitio no se
   rompe, pero se nota— y el build no puede avisarlo porque no sabe qué páginas
   deberían existir en cada idioma. */

module.exports = [
  require('./inicio'),
  require('./contacto'),
  require('./nosotros'),
  require('./sectores'),
  ...require('./servicios'),
  ...require('./proyectos'),
  require('./privacidad'),
];
