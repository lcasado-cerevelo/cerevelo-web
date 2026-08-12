/* ============================================================================
   Navegación — lo mínimo para que el menú funcione con teclado y en móvil.

   En pantalla ancha los desplegables se abren al pasar el ratón (CSS puro), y
   este archivo solo añade lo que el CSS no puede: abrirlos con el teclado, la
   tecla Escape, y el botón de hamburguesa. Si el JavaScript no carga, el menú
   sigue navegable: cada desplegable tiene su página propia y el botón enlaza a
   ella, así que nadie se queda sin poder llegar a ningún sitio.
   ========================================================================== */
(function () {
  'use strict';

  var menu = document.querySelector('.menu');
  var alterna = document.querySelector('.nav-alterna');

  if (alterna && menu) {
    alterna.addEventListener('click', function () {
      var abierto = menu.getAttribute('data-abierto') === 'si';
      menu.setAttribute('data-abierto', abierto ? 'no' : 'si');
      alterna.setAttribute('aria-expanded', abierto ? 'false' : 'true');
    });
  }

  var desplegables = Array.prototype.slice.call(document.querySelectorAll('.desplegable'));

  desplegables.forEach(function (d) {
    var boton = d.querySelector('button');
    if (!boton) return;

    boton.addEventListener('click', function (e) {
      e.preventDefault();
      var abierto = d.getAttribute('data-abierto') === 'si';
      cerrarTodos();
      d.setAttribute('data-abierto', abierto ? 'no' : 'si');
      boton.setAttribute('aria-expanded', abierto ? 'false' : 'true');
    });
  });

  function cerrarTodos() {
    desplegables.forEach(function (d) {
      d.setAttribute('data-abierto', 'no');
      var b = d.querySelector('button');
      if (b) b.setAttribute('aria-expanded', 'false');
    });
  }

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') cerrarTodos();
  });

  document.addEventListener('click', function (e) {
    if (!e.target.closest('.desplegable')) cerrarTodos();
  });

  /* El año del pie se escribe solo: un sitio estático con el año pasado en el
     aviso de derechos es la señal más barata de que nadie lo mantiene. */
  var anio = document.querySelector('[data-anio]');
  if (anio) anio.textContent = String(new Date().getFullYear());
})();
