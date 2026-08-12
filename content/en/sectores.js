'use strict';

/* Sectors, English. Mismas fotos y misma estructura que `content/empresa.js`. */

module.exports = {
  slug: 'sectores.html',
  title: 'Sectors',
  description: 'Cerevelo works with state and federal government —federally funded programs, audit and compliance— and with private business, with deep experience in logistics and transport.',
  miga: 'Sectors',
  foto: 'gobierno',
  antetitulo: 'Sectors',
  h1: 'Two worlds with different rules',
  entradilla: 'You do not talk to an agency running federal funds the way you talk to a company that needs to dispatch tomorrow, and you do not deliver to them the same way either. We have worked in both, and we know what changes.',

  cuerpo: ({ icono }) => `
<section class="seccion">
  <div class="wrap">
    <div class="dos-columnas">
      <div>
        ${icono('edificio')}
        <h2>State and federal government</h2>
        <p>In a federally funded program the system is not just a work tool: it is the
        evidence. What is not recorded did not happen, and what is miscalculated turns
        into a finding with a repayment of funds behind it.</p>
        <ul class="lista-marca">
          <li><strong>Compliance as a requirement, not an extra.</strong> The program
          rules live inside the system and are validated before saving, not in a
          review afterwards.</li>
          <li><strong>Full traceability.</strong> Who did what, when, and with which
          previous values. It is the first thing an auditor asks for.</li>
          <li><strong>Transmission to federal systems</strong> in the format they
          require, validated beforehand so you do not find the error from the other
          side.</li>
          <li><strong>Retention and confidentiality.</strong> Encrypted case files,
          role-based access and a log of who looked at sensitive data.</li>
          <li><strong>Procurement.</strong> We know how to prepare the technical
          documentation a public bid or a formal proposal demands.</li>
        </ul>
        <p><a href="proyecto-sephas.html">See SEPHAS, our public housing platform →</a></p>
      </div>
      <div>
        <figure class="figura">
          <img src="assets/img/parlamento-800.jpg" alt="A legislative chamber with empty seats" width="800" height="533" loading="lazy">
        </figure>
      </div>
    </div>
  </div>
</section>

<section class="seccion seccion--alt">
  <div class="wrap">
    <div class="dos-columnas dos-columnas--invertido">
      <figure class="figura">
        <img src="assets/img/privada-800.jpg" alt="Office towers seen from below" width="800" height="533" loading="lazy">
      </figure>
      <div>
        ${icono('maletin')}
        <h2>Private business</h2>
        <p>Here the yardstick is different: what gets measured is whether the
        operation moves faster, costs less, or stops leaking money along the way.
        Projects are shorter and decisions get made in the same meeting.</p>
        <ul class="lista-marca">
          <li><strong>Systems that hold up the daily operation</strong>, not pretty
          reports for the end of the month.</li>
          <li><strong>Integration with what you already have.</strong> Nobody is
          throwing out their accounting system because we showed up.</li>
          <li><strong>Automation of the repetitive part</strong>, which is usually
          where the big saving is and where fewest people look.</li>
          <li><strong>Ongoing support</strong> for anyone who does not want to build
          an IT department.</li>
        </ul>
      </div>
    </div>
  </div>
</section>

<section class="seccion">
  <div class="wrap">
    <div class="dos-columnas">
      <div>
        <span class="antetitulo">Integrations</span>
        <h2>Accounting that ties out without typing it twice</h2>
        <p>We have a lot of practice connecting the system that generates the work
        —deliveries, contracts, cases, invoicing— to the accounting system. It is one
        of the most requested integrations and one of the worst-executed when it is
        done carelessly: here success is not «the data went through», it is that
        <strong>the totals tie out</strong> against what was already recorded.</p>
        <ul class="lista-marca">
          <li><strong>Both directions.</strong> Invoices, collections and journal
          entries going out; chart of accounts, customers and suppliers coming in.</li>
          <li><strong>With reconciliation.</strong> Every batch is squared against what
          the other side answered, and what does not tie out is reported, not rounded.</li>
          <li><strong>With a log.</strong> What was sent, when, and what the receiving
          system replied. A comptroller does not accept «an entry got lost».</li>
          <li><strong>No double typing.</strong> Whoever invoices stops copying by
          hand what somebody else already wrote.</li>
        </ul>
        <p><a href="datos-e-informes.html">See the data and integration service →</a></p>
      </div>
      <figure class="figura">
        <img src="assets/img/contabilidad-800.jpg" alt="Accounting forms, a calculator and notes on a desk" width="800" height="533" loading="lazy">
      </figure>
    </div>
  </div>
</section>

<section class="franja" style="--foto:url('assets/img/dinero-1600.jpg')">
  <div class="wrap">
    <div class="cabeza-seccion">
      <span class="antetitulo">Specialty</span>
      <h2>Logistics and transport</h2>
      <p>It is where we have built the most in the private sector, and where the
      difference shows most clearly between a system built by someone who knows the
      operation and one built from hearsay.</p>
    </div>
    <div class="rejilla rejilla--3">
      <div class="tarjeta">
        <h3>Dispatch and routes</h3>
        <p>Assigning work to drivers, sequencing stops and seeing what is moving right
        now. With the exceptions of a real day: the customer who was not there, the
        address that does not exist, the delivery that gets rescheduled.</p>
      </div>
      <div class="tarjeta">
        <h3>The driver app</h3>
        <p>A mobile app that <strong>works with no signal</strong>: signature, photo
        and proof of delivery captured on the spot, and syncing when coverage comes
        back. On the street you cannot wait to have internet.</p>
      </div>
      <div class="tarjeta">
        <h3>Settlement and evidence</h3>
        <p>Close-out by driver and by route, proof of delivery filed and available
        when the customer disputes it, and integration with invoicing so nobody types
        the same thing again.</p>
      </div>
    </div>
    <p style="margin-top:28px"><a href="contacto.html" class="boton">Let's talk about your operation</a></p>
  </div>
</section>
`,
};
