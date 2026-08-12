'use strict';

/* Contact page, English.

   EL FORMULARIO ES EL MISMO. Mismos `name` en los campos, mismo `id` y mismo
   `data-endpoint`: `contacto.php` recibe los dos idiomas sin saber de cuál
   viene, y `assets/js/contacto.js` decide el idioma de los avisos mirando el
   `lang` del documento. Cambiar aquí el nombre de un campo rompería el correo
   sin que se note en pantalla. */

module.exports = {
  slug: 'contacto.html',
  title: 'Contact',
  description: 'Talk to Cerevelo: information systems consulting, software development, infrastructure, security and support from Puerto Rico.',
  miga: 'Contact',
  foto: 'contacto',
  antetitulo: 'Contact',
  h1: 'Tell us what you have on your hands',
  entradilla: 'The first conversation is to understand the problem, not to sell you anything. If we can help, we will tell you with a scope and an estimate. If we cannot, we will tell you that too.',
  cierre: false,

  cuerpo: ({ icono }) => `
<section class="seccion">
  <div class="wrap">
    <div class="dos-columnas">
      <div>
        <h2>Write to us</h2>
        <p>The more specific you are, the more useful the answer: what you do today,
        what hurts, and when you need it by.</p>

        <!-- Mismo endpoint y mismos nombres de campo que la versión española. -->
        <form class="formulario" id="formulario-contacto"
              action="mailto:info@cerevelo.com" method="post" enctype="text/plain"
              data-endpoint="../contacto.php">
          <div class="trampa" aria-hidden="true">
            <label for="apellido2">Leave this field empty</label>
            <input id="apellido2" name="Apellido2" type="text" tabindex="-1" autocomplete="off">
          </div>
          <div class="campo--doble">
            <div class="campo">
              <label for="nombre">Name</label>
              <input id="nombre" name="Nombre" type="text" autocomplete="name" required>
            </div>
            <div class="campo">
              <label for="organizacion">Organization</label>
              <input id="organizacion" name="Organizacion" type="text" autocomplete="organization">
            </div>
          </div>
          <div class="campo--doble">
            <div class="campo">
              <label for="correo">Email</label>
              <input id="correo" name="Correo" type="email" autocomplete="email" required>
            </div>
            <div class="campo">
              <label for="telefono">Phone</label>
              <input id="telefono" name="Telefono" type="tel" autocomplete="tel">
            </div>
          </div>
          <div class="campo">
            <label for="tema">What is it about?</label>
            <select id="tema" name="Tema">
              <option>Software development</option>
              <option>Artificial intelligence</option>
              <option>Process analysis</option>
              <option>Infrastructure and cloud</option>
              <option>Cybersecurity</option>
              <option>Help desk</option>
              <option>Data and reporting</option>
              <option>Logistics and transport</option>
              <option>Not sure yet</option>
            </select>
          </div>
          <div class="campo">
            <label for="mensaje">Tell us</label>
            <textarea id="mensaje" name="Mensaje" required placeholder="What you need, what you use today and when you need it."></textarea>
            <span class="ayuda">If you prefer, write to us directly at
            <a href="mailto:info@cerevelo.com">info@cerevelo.com</a>.</span>
          </div>
          <div>
            <button class="boton" type="submit">Send message</button>
          </div>
        </form>
      </div>

      <div>
        <div class="tarjeta">
          <h3>Contact details</h3>
          <ul class="datos-contacto">
            <li>
              ${icono('correo')}
              <span>
                <b>Email</b>
                <span><a href="mailto:info@cerevelo.com">info@cerevelo.com</a></span>
              </span>
            </li>
            <li>
              ${icono('mapa')}
              <span>
                <b>Where we are</b>
                <span>HS-21 Av. Gregorio Ledesma<br>Toa Baja, Puerto Rico</span>
              </span>
            </li>
            <li>
              ${icono('reloj')}
              <span>
                <b>Hours</b>
                <span>Monday to Friday, 8:00 a.m. – 5:00 p.m. (AST)</span>
              </span>
            </li>
          </ul>
        </div>

        <div class="tarjeta" style="margin-top:24px">
          <h3>What happens next</h3>
          <div class="pasos" style="gap:18px">
            <div class="paso">
              <h3 style="font-size:1.02rem">We answer</h3>
              <p>Within one business day, with questions if we have them.</p>
            </div>
            <div class="paso">
              <h3 style="font-size:1.02rem">We talk</h3>
              <p>A short meeting to understand the problem properly.</p>
            </div>
            <div class="paso">
              <h3 style="font-size:1.02rem">We propose</h3>
              <p>Scope, alternatives and an estimate in writing. No commitment.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>
`,
};
