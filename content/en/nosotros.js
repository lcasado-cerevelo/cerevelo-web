'use strict';

/* About us, English. Misma estructura y mismas fotos que `content/empresa.js`.

   OJO CON «EN NÚMEROS»: el 2 de «plataformas propias» ya está desfasado desde
   que Teikem entró en el sitio. Aquí va corregido a 3, y hay que corregirlo
   también en el español — está anotado para no perderlo de vista. */

module.exports = {
  slug: 'nosotros.html',
  title: 'About us',
  description: 'Cerevelo was founded in Puerto Rico in 2024; its principals have 25 years building systems for government and private business.',
  miga: 'About us',
  foto: 'equipo',
  antetitulo: 'The firm',
  h1: 'New in name, not in trade',
  entradilla: 'Cerevelo was founded in 2024. Its principals have spent twenty-five years building, sustaining and rescuing systems in Puerto Rico. The firm is young on purpose; the experience behind it is not.',

  cuerpo: () => `
<section class="seccion">
  <div class="wrap">
    <div class="dos-columnas">
      <div>
        <h2>Why we exist</h2>
        <p>After twenty-five years in this industry you learn where projects get
        lost: in the distance between whoever decides and whoever builds, in the
        requirements nobody checked with the person doing the work, and in the vendor
        who delivers and disappears.</p>
        <p>Cerevelo was founded to work without that distance. Small teams, direct
        contact, and one firm responsible end to end: from the analysis to the server
        it runs on to the phone call when something breaks.</p>

        <h2 style="margin-top:1.6em">How we like to work</h2>
        <ul class="lista-marca">
          <li><strong>We say no.</strong> If what you are asking for will not solve
          your problem, we tell you before we charge for it. A project born crooked
          costs both sides more.</li>
          <li><strong>We deliver in pieces.</strong> Every few weeks there is
          something you can open and use. No six months of silence.</li>
          <li><strong>We write down the why.</strong> Every decision that matters is
          documented with its reasoning. That is what lets someone else — or us, two
          years later — understand without guessing.</li>
          <li><strong>We do not hold anyone hostage.</strong> The code, the data and
          the documentation belong to the client. If one day you want to leave, you
          can.</li>
          <li><strong>We test before calling it done.</strong> «It works on my
          machine» is not a delivery.</li>
        </ul>
      </div>
      <div>
        <figure class="figura">
          <img src="assets/img/nosotros-800.jpg" alt="A desk with a computer and plants" width="800" height="533" loading="lazy">
        </figure>
        <div class="tarjeta" style="margin-top:24px">
          <h3>In numbers</h3>
          <div class="cifras" style="grid-template-columns:1fr 1fr; text-align:left">
            <div class="cifra"><b style="color:var(--navy-700)">25</b><span style="color:var(--muted)">years of experience among its principals</span></div>
            <div class="cifra"><b style="color:var(--navy-700)">2024</b><span style="color:var(--muted)">year founded</span></div>
            <div class="cifra"><b style="color:var(--navy-700)">3</b><span style="color:var(--muted)">platforms of our own in production</span></div>
            <div class="cifra"><b style="color:var(--navy-700)">7</b><span style="color:var(--muted)">services under one point of contact</span></div>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

<section class="franja" style="--foto:url('assets/img/codigo-1600.jpg')">
  <div class="wrap">
    <div class="cabeza-seccion">
      <span class="antetitulo">How we build</span>
      <h2>With artificial intelligence inside the workshop</h2>
      <p>We do not only sell it: we use it every day to build. Our team develops with
      AI assistants and automated code review, and that shows up in two places a
      client cares about.</p>
    </div>
    <div class="rejilla rejilla--3">
      <div class="tarjeta">
        <h3>Faster</h3>
        <p>The repetitive part — tests, documentation, the fifth screen that looks
        like the other four — stops eating weeks. The time goes where thinking is
        actually needed.</p>
      </div>
      <div class="tarjeta">
        <h3>With fewer defects</h3>
        <p>Every change goes through automated review looking for errors, security
        holes and cases nobody considered, before a person even sees it.</p>
      </div>
      <div class="tarjeta">
        <h3>And it shows in the price</h3>
        <p>A small team that delivers like a big one costs what a small team costs.
        We do not keep all of that saving.</p>
      </div>
    </div>
  </div>
</section>

<section class="seccion">
  <div class="wrap">
    <div class="cabeza-seccion">
      <span class="antetitulo">Where we come from</span>
      <h2>Twenty-five years, several sectors</h2>
      <p>The experience of Cerevelo's principals covers systems in production in
      fields that demand different things, and that mix is exactly what lets you
      recognize a familiar problem wearing new clothes.</p>
    </div>
    <div class="rejilla rejilla--4">
      <div class="tarjeta">
        <h3>Government</h3>
        <p>State and federally funded programs, compliance and audit.</p>
      </div>
      <div class="tarjeta">
        <h3>Logistics</h3>
        <p>Dispatch, transport, deliveries and settlement in daily operation.</p>
      </div>
      <div class="tarjeta">
        <h3>Real estate</h3>
        <p>Appraisal, comparables and property management.</p>
      </div>
      <div class="tarjeta">
        <h3>Services and retail</h3>
        <p>Operations that grew faster than their systems did.</p>
      </div>
    </div>
  </div>
</section>
`,
};
