'use strict';

/* Projects, English. Misma estructura, mismas fotos y mismos slugs que
   «content/proyectos.js». */

const resumen = {
  slug: 'proyectos.html',
  title: 'Projects',
  description: 'Cerevelo projects: SEPHAS for public housing agencies under HUD requirements, Teikem for logistics operations, and ComparablesPR, the rental comparables database of Puerto Rico for appraisers and planners.',
  miga: 'Projects',
  foto: 'vivienda',
  antetitulo: 'Projects',
  h1: 'What we have built',
  entradilla: 'Three platforms of our own that show how we work better than any catalogue of services: large systems, with genuinely complicated rules and users who cannot afford for them to fail.',

  cuerpo: () => `
<section class="seccion">
  <div class="wrap">
    <div class="rejilla rejilla--3">
      <a class="tarjeta tarjeta--enlace tarjeta--foto" href="proyecto-sephas.html">
        <img src="assets/img/sephas-800.jpg" alt="A row of residential houses" width="800" height="533" loading="lazy">
        <div class="cuerpo">
          <h3>SEPHAS</h3>
          <p>A complete administration platform for public housing agencies under
          federal HUD programs: from the family application to paying the landlord,
          with the federal certification and its transmission in between.</p>
          <ul class="etiquetas">
            <li><span class="etiqueta">Federal government</span></li>
            <li><span class="etiqueta">.NET 8</span></li>
            <li><span class="etiqueta">React Native</span></li>
            <li><span class="etiqueta">SQL Server</span></li>
          </ul>
          <span class="mas">See the project</span>
        </div>
      </a>
      <a class="tarjeta tarjeta--enlace tarjeta--foto" href="proyecto-comparables.html">
        <img src="assets/img/comparables-800.jpg" alt="A toy house next to a magnifying glass" width="800" height="533" loading="lazy">
        <div class="cuerpo">
          <h3>ComparablesPR</h3>
          <p><strong>Rental</strong> comparables for Puerto Rico, a market that was
          not digitized. For appraisers, planners and brokers: it geolocates, searches
          within a radius and returns the result on a map and a table, without
          exposing full addresses.</p>
          <ul class="etiquetas">
            <li><span class="etiqueta">Private business</span></li>
            <li><span class="etiqueta">Geolocation</span></li>
            <li><span class="etiqueta">Multi-client</span></li>
            <li><span class="etiqueta">Audit</span></li>
          </ul>
          <span class="mas">See the project</span>
        </div>
      </a>
      <a class="tarjeta tarjeta--enlace tarjeta--foto" href="proyecto-teikem.html">
        <img src="assets/img/carga-maritima-800.jpg" alt="A container ship seen from the air" width="800" height="533" loading="lazy">
        <div class="cuerpo">
          <h3>Teikem</h3>
          <p>A complete logistics operation on one platform: orders, routes, fleet,
          warehouse, cross-docking, a driver app that works with no signal, proof of
          delivery, cash on delivery and settlement.</p>
          <ul class="etiquetas">
            <li><span class="etiqueta">Private business</span></li>
            <li><span class="etiqueta">Offline</span></li>
            <li><span class="etiqueta">13 modules</span></li>
            <li><span class="etiqueta">Web and mobile</span></li>
          </ul>
          <span class="mas">See the project</span>
        </div>
      </a>
    </div>
  </div>
</section>

<section class="franja" style="--foto:url('assets/img/redes-1600.jpg')">
  <div class="wrap">
    <div class="cabeza-seccion">
      <span class="antetitulo">Also</span>
      <h2>Other work</h2>
      <p>Not everything we do is a platform with a name of its own. A good part of the
      work is less showy and just as necessary.</p>
    </div>
    <div class="rejilla rejilla--3">
      <div class="tarjeta">
        <h3>Automation and artificial intelligence</h3>
        <p>Document reading, case classification and drafts a human reviews before
        they go out. Inside the system they already use, not in a separate tool.</p>
      </div>
      <div class="tarjeta">
        <h3>Integrations and migrations</h3>
        <p>Connecting systems that did not talk to each other, and moving years of
        history from an old system to a new one, with the totals tying out at both
        ends.</p>
      </div>
      <div class="tarjeta">
        <h3>Support and infrastructure</h3>
        <p>Server and cloud administration, backup, security and a help desk for
        organizations that do not have — and do not want — an IT department of their
        own.</p>
      </div>
    </div>
  </div>
</section>
`,
};

const sephas = {
  slug: 'proyecto-sephas.html',
  title: 'SEPHAS',
  description: 'SEPHAS: an administration platform for public housing agencies under HUD programs. Admissions, HUD-50058, inspections, HAP contracts, accounting and portals.',
  miga: '<a href="proyectos.html">Projects</a><span>/</span>SEPHAS',
  foto: 'sephas',
  antetitulo: 'Project',
  h1: 'SEPHAS, public housing end to end',
  entradilla: 'A platform for a public housing agency to run its full federal programs: from the moment a family applies to the moment the landlord gets paid, with the HUD certification and its transmission in between.',

  cuerpo: () => `
<section class="seccion">
  <div class="wrap">
    <dl class="ficha">
      <div><dt>Sector</dt><dd>Government · federal funds (HUD)</dd></div>
      <div><dt>Scope</dt><dd>Complete platform, web and mobile</dd></div>
      <div><dt>Status</dt><dd>In production and evolving</dd></div>
      <div><dt>Site</dt><dd><a href="https://sephas.net" rel="noopener">sephas.net</a></dd></div>
    </dl>
  </div>
</section>

<section class="seccion">
  <div class="wrap">
    <div class="dos-columnas">
      <div>
        <h2>The problem</h2>
        <p>A public housing agency administers federal money under rules that do not
        allow free interpretation: who is eligible, how each family's rent is
        calculated, how often the case has to be reexamined, what gets transmitted to
        the federal system and in what format. Getting a field wrong is not a screen
        error: it is an audit finding, and sometimes money that has to be paid back.</p>
        <p>Most of those agencies work with old systems that cover part of the
        process, and the rest is held together with spreadsheets, paper files and the
        memory of whoever has been there twenty years.</p>

        <h2 style="margin-top:1.6em">What we built</h2>
        <p>A system that covers the whole cycle and that knows the rules, instead of
        trusting that the caseworker knows them:</p>
        <ul class="lista-marca">
          <li><strong>Admissions and waiting list.</strong> Online application,
          preferences, lotteries and appointments.</li>
          <li><strong>HUD-50058 certification.</strong> The complete federal form,
          with its calculations, its validation rules and the generation of the
          transmission file.</li>
          <li><strong>Inspections.</strong> With a mobile app that works with no
          signal: the inspector captures on site and syncs on the way back.</li>
          <li><strong>Contracts and payments.</strong> The assistance contract with
          the landlord, payment records and the accounting the program demands.</li>
          <li><strong>Portals.</strong> Residents apply, upload documents and follow
          their case; landlords see their units and their payments.</li>
          <li><strong>Documents and communications.</strong> Encrypted case file,
          letters and notifications by email, text and push to the phone.</li>
        </ul>
      </div>
      <div>
        <figure class="figura">
          <img src="assets/img/vivienda-800.jpg" alt="An apartment building with balconies" width="800" height="533" loading="lazy">
        </figure>
        <div class="tarjeta" style="margin-top:24px">
          <h3>Decisions that shaped the project</h3>
          <ul class="lista-marca">
            <li>Social security numbers are stored encrypted, and can be searched
            without decrypting them.</li>
            <li>Inspections work offline: in the field there is not always a signal,
            and waiting for one is not an option.</li>
            <li>Every decision that matters is written down with its reasoning, inside
            the code itself, for whoever comes next.</li>
            <li>Federal rules live in versioned catalogs: when HUD changes one, you
            update the data, not the software.</li>
          </ul>
        </div>
      </div>
    </div>
  </div>
</section>

<section class="franja" style="--foto:url('assets/img/red-1600.jpg')">
  <div class="wrap">
    <div class="dos-columnas">
      <div>
        <span class="antetitulo">Artificial intelligence</span>
        <h2>Where AI genuinely takes work away</h2>
        <p>Hundreds of documents arrive at an agency every month —proof of income,
        identification, contracts— and somebody has to open them, work out what they
        are and attach them to the right case file. That is exactly the kind of task
        AI does well and that eats a person's day.</p>
        <ul class="lista-marca">
          <li>Reading and classifying documents that arrive through the portal.</li>
          <li>A help assistant inside the application, answering from the system
          manual and the program rules.</li>
          <li>Flagging cases that deserve a second look before being transmitted to
          the federal agency.</li>
        </ul>
        <p>In every case the decision stays where it was: the system proposes and the
        caseworker confirms.</p>
      </div>
      <div>
        <h3>Technology</h3>
        <ul class="etiquetas">
          <li><span class="etiqueta">.NET 8</span></li>
          <li><span class="etiqueta">SQL Server</span></li>
          <li><span class="etiqueta">React Native / Expo</span></li>
          <li><span class="etiqueta">Azure</span></li>
          <li><span class="etiqueta">AES-256 encryption</span></li>
          <li><span class="etiqueta">Offline mode</span></li>
          <li><span class="etiqueta">Push notifications</span></li>
          <li><span class="etiqueta">PDF generation</span></li>
        </ul>
      </div>
    </div>
  </div>
</section>
`,
};

const comparables = {
  slug: 'proyecto-comparables.html',
  title: 'ComparablesPR',
  description: 'ComparablesPR: rental comparables for Puerto Rico, a market that was not digitized. For appraisers, planners and brokers, with geolocation, radius search and a log of every query.',
  miga: '<a href="proyectos.html">Projects</a><span>/</span>ComparablesPR',
  foto: 'comparables-detalle',
  antetitulo: 'Project',
  h1: 'ComparablesPR, the rental market nobody had documented',
  entradilla: 'Sales leave a trail; rentals leave almost none. ComparablesPR deals only with rental comparables and covers the Puerto Rico market, which until now did not exist in digitized form anywhere.',

  cuerpo: () => `
<section class="seccion">
  <div class="wrap">
    <dl class="ficha">
      <div><dt>Sector</dt><dd>Appraisal, planning and real estate</dd></div>
      <div><dt>Scope</dt><dd>Rentals only · API, application and data capture</dd></div>
      <div><dt>Site</dt><dd><a href="https://comparablespr.net" rel="noopener">comparablespr.net</a></dd></div>
    </dl>
  </div>
</section>

<section class="seccion">
  <div class="wrap">
    <div class="dos-columnas">
      <div>
        <h2>The problem</h2>
        <p>A sale leaves a trail. A rental leaves almost nothing: the rent an
        apartment was closed at is not recorded anywhere you can look up, and what
        circulates are listings —what was asked, not what was paid— scattered,
        unverified and deleted the moment the unit is rented.</p>
        <p>So a rental comparable was supported with whatever each person had at
        hand: phone calls, spreadsheets from previous years and the memory of whoever
        has been in the market a long time. For all of Puerto Rico there was no
        digitized source covering it.</p>
        <p>And it is not only the broker who needs it. The <strong>appraiser</strong>
        needs it, to support a value through the income approach and answer whoever
        reviews the report. And the <strong>planner</strong> needs it, studying
        affordability, displacement or the effect of a project on rents in an area,
        working until now with census data that is years old.</p>

        <h2 style="margin-top:1.6em">What we built</h2>
        <ul class="lista-marca">
          <li><strong>A database dedicated to rentals, and only rentals.</strong> Not
          a sales search with a filter bolted on: what gets captured, verified and
          compared is designed for rent.</li>
          <li><strong>Geolocation of the subject property</strong> by address, by
          coordinates or by dropping a pin on the map.</li>
          <li><strong>Radius search</strong>, configurable, with filters on
          characteristics such as bedroom count.</li>
          <li><strong>Results on a map and a table</strong>, ready for the report.</li>
          <li><strong>Without exposing the full address</strong> of the comparables:
          it shows what is needed to support the value, no more.</li>
          <li><strong>A log of every search</strong> for audit: who searched, what
          they searched and when.</li>
          <li><strong>Several clients on the same platform</strong>, each with their
          data separated and their own user roles.</li>
        </ul>
      </div>
      <div>
        <figure class="figura">
          <img src="assets/img/comparables-800.jpg" alt="A toy house next to a magnifying glass on a turquoise background" width="800" height="533" loading="lazy">
        </figure>
        <div class="tarjeta" style="margin-top:24px">
          <h3>What makes this case interesting</h3>
          <p>In almost every project the system organizes information that already
          exists. Here a good part of the work is <strong>making the information
          exist</strong>: building, record by record, a market nobody was keeping
          count of.</p>
          <p>The rest is the usual with street data: the same address written fifteen
          ways, the same property duplicated across two sources, and geocoding that
          has to be cached so you do not pay twice for the same lookup.</p>
        </div>
      </div>
    </div>
  </div>
</section>

<section class="franja" style="--foto:url('assets/img/ciudad-1600.jpg')">
  <div class="wrap">
    <div class="dos-columnas">
      <div>
        <span class="antetitulo">What makes it difficult</span>
        <h2>A comparable has to be defensible</h2>
        <p>The value of this database is not in having many records: it is in each one
        holding up if it is questioned. So the data carries where it came from and
        when it was collected, and every query is logged —who searched, what they
        searched and when—. When a reviewer asks where that number comes from, the
        answer exists.</p>
        <p>And there is a tension to resolve: <strong>supporting without
        exposing</strong>. It shows just enough to justify the value —area,
        characteristics, rent— and not the full address of somebody else's home. The
        privacy of the person renting is not the price of a report.</p>
      </div>
      <div>
        <h3>Technology</h3>
        <ul class="etiquetas">
          <li><span class="etiqueta">.NET 8</span></li>
          <li><span class="etiqueta">SQL Server</span></li>
          <li><span class="etiqueta">React Native / Expo</span></li>
          <li><span class="etiqueta">Cached geocoding</span></li>
          <li><span class="etiqueta">Address normalization</span></li>
          <li><span class="etiqueta">Multi-client</span></li>
          <li><span class="etiqueta">Roles and permissions</span></li>
          <li><span class="etiqueta">Audit log</span></li>
        </ul>
      </div>
    </div>
  </div>
</section>
`,
};

const teikem = {
  slug: 'proyecto-teikem.html',
  title: 'Teikem',
  description: 'Teikem: a multi-company logistics platform — transport, fleet, warehouses, cross-docking, lot-level inventory, an offline driver app, proof of delivery, COD, invoicing and settlement.',
  miga: '<a href="proyectos.html">Projects</a><span>/</span>Teikem',
  foto: 'flota-camiones',
  antetitulo: 'Project',
  h1: 'Teikem, the whole logistics operation',
  entradilla: 'A multi-company platform for logistics operators: thirteen modules that run from the moment a customer requests a pickup to the invoice, the driver settlement and the remittance of the cash collected at the door.',

  cuerpo: () => `
<section class="seccion">
  <div class="wrap">
    <dl class="ficha">
      <div><dt>Sector</dt><dd>Private business · logistics and transport</dd></div>
      <div><dt>Scope</dt><dd>13 modules, web and mobile, multi-company</dd></div>
      <div><dt>Model</dt><dd>Proprietary platform, custom development</dd></div>
      <div><dt>Site</dt><dd><a href="https://cerevelo.com/teikem" rel="noopener">cerevelo.com/teikem</a></dd></div>
    </dl>
  </div>
</section>

<section class="seccion">
  <div class="wrap">
    <div class="dos-columnas">
      <div>
        <h2>The problem</h2>
        <p>A logistics operator does not do one thing: it picks up, stores,
        consolidates, hauls, delivers, collects at the door and invoices. Each piece
        usually lives in a different program —or in none— and the glue is
        spreadsheets, phone calls and the dispatcher's notebook.</p>
        <p>And no two operations are alike. One charges per pickup and another per
        delivery; one cross-docks and another stores; one needs the cash-on-delivery
        cycle and another does not. A rigid system forces them all to work like the
        first one that used it.</p>

        <h2 style="margin-top:1.6em">What we built</h2>
        <ul class="lista-marca">
          <li><strong>Orders, trips and routes.</strong> From the customer request to
          dispatch, with stop planning and live tracking.</li>
          <li><strong>Fleet, drivers and maintenance.</strong> Who drives what, with
          which documents current and what service is due.</li>
          <li><strong>Warehouse and cross-docking.</strong> Locations, movements and
          consolidation of freight that only goes from dock to dock.</li>
          <li><strong>Inventory with lot and serial traceability</strong>, with the
          genealogy of what came out of what.</li>
          <li><strong>A driver app that works with no signal.</strong> The route
          downloads to the phone and what happens on the street is queued and synced
          when coverage returns, without duplicating anything.</li>
          <li><strong>Proof of delivery</strong> with signature, photos and GPS;
          partial delivery line by line and a coded reason when it fails.</li>
          <li><strong>Cash on delivery</strong> with its full cycle through to the
          remittance of the money.</li>
          <li><strong>Invoicing and driver settlement</strong>, and a portal so the
          customer can see their shipments and their evidence.</li>
        </ul>
      </div>
      <div>
        <figure class="figura">
          <img src="assets/img/almacen-alto-800.jpg" alt="A warehouse aisle with tall racking" width="800" height="533" loading="lazy">
        </figure>
        <div class="tarjeta" style="margin-top:24px">
          <h3>Decisions that shaped the project</h3>
          <ul class="lista-marca">
            <li><strong>The workflow is data, not code.</strong> Each company turns on
            the stages it uses and defines from which one a cancellation is allowed.
            Whoever charges per pickup does not operate like whoever charges per
            delivery, and neither needs a version of their own.</li>
            <li><strong>The cash is chased until it ties out.</strong> What the driver
            collects at the door is not taken as good when it is marked delivered: it
            stays open on their settlement until it is remitted and the total ties
            out.</li>
            <li><strong>Open maps.</strong> OpenStreetMap instead of a metered
            service: the operation does not depend on a bill that grows with every
            stop.</li>
            <li><strong>Custom fields, reports and indicators</strong> per company,
            without touching the software.</li>
          </ul>
        </div>
      </div>
    </div>
  </div>
</section>

<section class="tira" aria-hidden="true">
  <img src="assets/img/patio-contenedores-800.jpg" alt="" loading="lazy">
  <img src="assets/img/carga-camion-800.jpg" alt="" loading="lazy">
  <img src="assets/img/almacen-800.jpg" alt="" loading="lazy">
  <img src="assets/img/contenedores-800.jpg" alt="" loading="lazy">
</section>

<section class="franja" style="--foto:url('assets/img/almacen-pasillo-1600.jpg')">
  <div class="wrap">
    <div class="dos-columnas">
      <div>
        <span class="antetitulo">What makes it difficult</span>
        <h2>The street has no internet</h2>
        <p>This is not used in an office: it is used on a loading dock, in the
        basement of a building and on a road with no coverage. A program that demands
        a connection to record a delivery ends up replaced by a notebook, and a
        notebook does not invoice itself.</p>
        <p>So the phone is in charge. The day's route downloads whole and everything
        that happens on the street —signatures, photos, partial deliveries,
        collections— is stored on the device first and waits in a local queue. When
        the signal returns, the queue drains in the order things happened.</p>
        <p>The hard part is not storing: it is <strong>retrying without
        duplicating</strong>. A naive retry charges the same shipment twice. Every
        operation carries its idempotency key, so the server recognizes what it has
        already processed and replies the same as the first time instead of creating a
        twin.</p>
      </div>
      <div>
        <h3>Technology</h3>
        <ul class="etiquetas">
          <li><span class="etiqueta">.NET 8</span></li>
          <li><span class="etiqueta">EF Core</span></li>
          <li><span class="etiqueta">SQL Server</span></li>
          <li><span class="etiqueta">React Native / Expo</span></li>
          <li><span class="etiqueta">OpenStreetMap</span></li>
          <li><span class="etiqueta">Offline mode</span></li>
          <li><span class="etiqueta">Idempotency</span></li>
          <li><span class="etiqueta">RBAC and MFA</span></li>
        </ul>
      </div>
    </div>
  </div>
</section>
`,
};

module.exports = [resumen, sephas, comparables, teikem];
