'use strict';

/* Home page, English.

   MISMA ESTRUCTURA QUE EL ESPAÑOL. Los `slug`, las clases y los nombres de las
   fotos son idénticos a `content/inicio.js` a propósito: así el conmutador de
   idioma lleva a la misma página, los estilos valen para las dos y una foto que
   se cambie en una versión se ve rara en la otra —y se nota enseguida—.

   NO ES TRADUCCIÓN LITERAL. Se traduce lo que la frase quiere decir. El español
   de este sitio es directo y algo coloquial; el inglés tiene que sonar igual de
   directo, no a manual traducido. */

module.exports = {
  slug: 'index.html',
  title: 'Information systems consulting',
  description: 'Cerevelo is an information systems consulting firm based in Puerto Rico: custom software development, artificial intelligence, infrastructure, cybersecurity, process analysis and help desk, for government and private business.',
  antetitulo: 'Technology with a purpose',
  h1: 'Systems people <span class="destaca">actually</span> use',
  entradilla: 'Information systems consulting. We specialize in custom software development, and we cover everything around it that the software needs in order to work on Monday morning.',
  retrato: ['equipo', 'A team working with laptops around a table', 'nosotros'],
  acciones: [
    { href: 'servicios.html', texto: 'What we do' },
    { href: 'proyectos.html', texto: 'See our work' },
  ],
  cierre: {
    titulo: 'Have a project, or a problem?',
    texto: 'Write to us. The first conversation is to understand what you need: if we can help, we will say so — and if we cannot, we will say that too.',
    boton: 'Write to us',
  },

  cuerpo: ({ icono }) => `
<section class="marquesina" aria-hidden="true">
  <div class="marquesina-pista">
    <span>Software development</span><span>Artificial intelligence</span><span>Infrastructure and cloud</span><span>Cybersecurity</span><span>Help desk</span><span>Data and reporting</span><span>Process analysis</span><span>Logistics and transport</span>
    <span>Software development</span><span>Artificial intelligence</span><span>Infrastructure and cloud</span><span>Cybersecurity</span><span>Help desk</span><span>Data and reporting</span><span>Process analysis</span><span>Logistics and transport</span>
  </div>
</section>



<section class="seccion seccion--alt">
  <div class="wrap">
    <div class="cabeza-seccion">
      <span class="antetitulo">Services</span>
      <h2>The whole IT field, with one clear specialty</h2>
      <p>Software development is what we do best. But a system does not live on its
      own: it needs somewhere to run, someone to protect it, processes that make
      sense, and someone who answers when something breaks. That is why you do not
      have to coordinate four vendors for one problem.</p>
    </div>

    <ul class="lista-numerada">
      <li><a class="fila" href="desarrollo-de-software.html">
        <span class="num">01</span>
        <span class="titulo">Software development</span>
        <span class="detalle">Custom systems, for when off-the-shelf software does not match the real work.</span>
        <span class="flecha" aria-hidden="true">→</span>
        <img class="vista" src="assets/img/desarrollo-800.jpg" alt="" loading="lazy">
      </a></li>
      <li><a class="fila" href="inteligencia-artificial.html">
        <span class="num">02</span>
        <span class="titulo">Artificial intelligence</span>
        <span class="detalle">Assistants inside your own system, document reading and assisted automation.</span>
        <span class="flecha" aria-hidden="true">→</span>
        <img class="vista" src="assets/img/robot-800.jpg" alt="" loading="lazy">
      </a></li>
      <li><a class="fila" href="analisis-de-procesos.html">
        <span class="num">03</span>
        <span class="titulo">Process analysis</span>
        <span class="detalle">Understanding how the work is done today before automating anything.</span>
        <span class="flecha" aria-hidden="true">→</span>
        <img class="vista" src="assets/img/procesos-800.jpg" alt="" loading="lazy">
      </a></li>
      <li><a class="fila" href="infraestructura.html">
        <span class="num">04</span>
        <span class="titulo">Infrastructure and cloud</span>
        <span class="detalle">Servers, networks, backup and continuity. That it starts, holds up and comes back.</span>
        <span class="flecha" aria-hidden="true">→</span>
        <img class="vista" src="assets/img/infraestructura-800.jpg" alt="" loading="lazy">
      </a></li>
      <li><a class="fila" href="ciberseguridad.html">
        <span class="num">05</span>
        <span class="titulo">Cybersecurity</span>
        <span class="detalle">Protection, access control and the evidence an audit will ask for.</span>
        <span class="flecha" aria-hidden="true">→</span>
        <img class="vista" src="assets/img/seguridad-800.jpg" alt="" loading="lazy">
      </a></li>
      <li><a class="fila" href="mesa-de-ayuda.html">
        <span class="num">06</span>
        <span class="titulo">Help desk</span>
        <span class="detalle">Support with agreed response times, and a record that helps fix the cause.</span>
        <span class="flecha" aria-hidden="true">→</span>
        <img class="vista" src="assets/img/mesa-ayuda-800.jpg" alt="" loading="lazy">
      </a></li>
      <li><a class="fila" href="datos-e-informes.html">
        <span class="num">07</span>
        <span class="titulo">Data and reporting</span>
        <span class="detalle">Integration, migration and dashboards that answer specific questions.</span>
        <span class="flecha" aria-hidden="true">→</span>
        <img class="vista" src="assets/img/datos-800.jpg" alt="" loading="lazy">
      </a></li>
    </ul>
  </div>
</section>

<section class="mosaico" aria-hidden="true">
  <img src="assets/img/codigo-800.jpg" alt="" loading="lazy">
  <img src="assets/img/redes-800.jpg" alt="" loading="lazy">
  <img src="assets/img/oficina-800.jpg" alt="" loading="lazy">
  <img src="assets/img/nodos-800.jpg" alt="" loading="lazy">
</section>

<section class="seccion seccion--oscura">
  <div class="wrap">
    <div class="dos-columnas">
      <div>
        <span class="antetitulo">Artificial intelligence</span>
        <h2>We use it in three places, not on the sign</h2>
        <p>AI is in what we deliver, in how we build it and in how we support it. With
        two rules we do not negotiate: the final decision belongs to a person, and
        confidential information does not go wandering.</p>
        <ul class="lista-marca">
          <li><strong>In the products.</strong> Assistants that answer from the
          client's own manual and rules, document reading and classification, and
          meaning-based search across regulations and case files.</li>
          <li><strong>In the programming.</strong> We build with AI assistants and
          automated code review: delivery is faster and carries fewer defects, and
          that saving shows up in the budget.</li>
          <li><strong>In the service.</strong> Case classification, draft replies and
          summaries that a person reviews before anything goes out.</li>
        </ul>
        <p style="margin-top:1.4em"><a href="inteligencia-artificial.html">How we apply it →</a></p>
      </div>
      <figure class="figura">
        <img src="assets/img/ia-mano-800.jpg" alt="A robotic hand against a turquoise background" width="800" height="1000" loading="lazy">
      </figure>
    </div>
  </div>
</section>

<section class="seccion">
  <div class="wrap">
    <div class="cabeza-seccion">
      <span class="antetitulo">Sectors</span>
      <h2>Two worlds with different rules</h2>
      <p>You do not talk the same way to an agency running federal funds as to a
      company that needs to invoice tomorrow. We have worked in both.</p>
    </div>
    <div class="par">
      <div class="par-foto">
        <img src="assets/img/gobierno-800.jpg" alt="A government building with classical columns" width="800" height="600" loading="lazy">
      </div>
      <div class="par-texto">
        ${icono('edificio')}
        <h3>State and federal government</h3>
        <p>Federally funded programs, HUD and other agency requirements, audits and
        accountability. We know a miscalculated field is not a screen glitch: it is a
        finding.</p>
        <ul class="etiquetas">
          <li><span class="etiqueta">Federal compliance</span></li>
          <li><span class="etiqueta">Audit and traceability</span></li>
          <li><span class="etiqueta">Transmission to federal systems</span></li>
        </ul>
      </div>
    </div>
    <div class="par">
      <div class="par-foto">
        <img src="assets/img/logistica-800.jpg" alt="A network of glowing routes on a dark background" width="800" height="600" loading="lazy">
      </div>
      <div class="par-texto">
        ${icono('maletin')}
        <h3>Private business, logistics first</h3>
        <p>Our strongest ground in the private sector is <strong>logistics and
        transport</strong>: dispatch, routes, delivery tracking, proof of delivery and
        driver settlement. A world where the system has to survive the street — and
        keep working with no signal.</p>
        <ul class="etiquetas">
          <li><span class="etiqueta">Logistics and transport</span></li>
          <li><span class="etiqueta">Offline applications</span></li>
          <li><span class="etiqueta">Integration and automation</span></li>
        </ul>
        <p style="margin-top:1.2em"><a href="sectores.html">How we work with each →</a></p>
      </div>
    </div>
  </div>
</section>

<section class="banda">
  <img src="assets/img/sephas-1600.jpg" alt="A row of residential houses" width="1600" height="1067" loading="lazy">
  <div class="wrap">
    <span class="antetitulo">Projects</span>
    <h2>Three platforms of our own, in production</h2>
    <p>They show how we work better than any list of services: large systems, with
    genuinely complicated rules and users who cannot afford for them to fail.</p>
  </div>
</section>

<section class="seccion">
  <div class="wrap">
    <div class="rejilla rejilla--3">
      <a class="tarjeta tarjeta--enlace tarjeta--foto" href="proyecto-sephas.html">
        <img src="assets/img/vivienda-800.jpg" alt="An apartment building with balconies" width="800" height="500" loading="lazy">
        <div class="cuerpo">
          <h3>SEPHAS</h3>
          <p>A complete platform for public housing agencies: admissions, waiting
          list, HUD-50058 certification, inspections, contracts, accounting and
          portals for residents and landlords.</p>
          <ul class="etiquetas" style="margin-top:16px">
            <li><span class="etiqueta">.NET 8</span></li>
            <li><span class="etiqueta">React Native</span></li>
            <li><span class="etiqueta">HUD</span></li>
          </ul>
          <span class="mas">See the project</span>
        </div>
      </a>
      <a class="tarjeta tarjeta--enlace tarjeta--foto" href="proyecto-comparables.html">
        <img src="assets/img/comparables-800.jpg" alt="A toy house next to a magnifying glass" width="800" height="500" loading="lazy">
        <div class="cuerpo">
          <h3>ComparablesPR</h3>
          <p>Rental comparables for Puerto Rico, a market that was not digitized. For
          appraisers, planners and brokers: it geolocates the property, searches within
          a radius and returns results on a map and a table without exposing full
          addresses.</p>
          <ul class="etiquetas" style="margin-top:16px">
            <li><span class="etiqueta">Geolocation</span></li>
            <li><span class="etiqueta">Multi-client</span></li>
            <li><span class="etiqueta">Audit</span></li>
          </ul>
          <span class="mas">See the project</span>
        </div>
      </a>
      <a class="tarjeta tarjeta--enlace tarjeta--foto" href="proyecto-teikem.html">
        <img src="assets/img/carga-maritima-800.jpg" alt="A container ship seen from the air" width="800" height="500" loading="lazy">
        <div class="cuerpo">
          <h3>Teikem</h3>
          <p>A complete logistics operation: orders, routes, fleet, warehouse, cross-docking, a driver app that works with no signal, proof of delivery, cash on delivery and settlement.</p>
          <ul class="etiquetas" style="margin-top:16px">
            <li><span class="etiqueta">Offline</span></li>
            <li><span class="etiqueta">Web and mobile</span></li>
            <li><span class="etiqueta">13 modules</span></li>
          </ul>
          <span class="mas">See the project</span>
        </div>
      </a>

    </div>
  </div>
</section>

<section class="seccion seccion--alt">
  <div class="wrap">
    <div class="dos-columnas">
      <div>
        <span class="antetitulo">How we work</span>
        <h2>The problem first, the technology after</h2>
        <p>Most of the projects we inherit did not fail because of the technology:
        they failed because nobody sat down with the people who do the work.</p>
        <blockquote class="cita" style="margin-top:1.6em">
          A new firm with people who are not: Cerevelo was founded in 2024, and its
          principals have spent twenty-five years building systems in Puerto Rico.
          <cite>What defines us</cite>
        </blockquote>
        <p style="margin-top:1.6em"><a href="nosotros.html">Meet the firm →</a></p>
      </div>
      <div class="pasos">
        <div class="paso">
          <h3>Understand</h3>
          <p>Interviews with the people who do the work, not only with the people who
          manage it. The output is a document with the real process and its exceptions.</p>
        </div>
        <div class="paso">
          <h3>Propose</h3>
          <p>Scope, alternatives with their cost, and what we are NOT going to do. In
          writing, and before starting.</p>
        </div>
        <div class="paso">
          <h3>Build</h3>
          <p>Short, verifiable deliveries. What gets delivered works: it is tested end
          to end before anyone calls it done.</p>
        </div>
        <div class="paso">
          <h3>Sustain</h3>
          <p>Training, documentation and support. A system nobody knows how to run is
          a system that does not exist.</p>
        </div>
      </div>
    </div>
  </div>
</section>
`,
};
