'use strict';

/* Services, English: the overview page and the seven detail pages.

   MISMA PLANTILLA QUE EL ESPAÑOL. Las siete páginas de detalle contestan lo
   mismo en el mismo orden —qué es, qué incluye, cómo lo hacemos, cuándo
   llamarnos— porque quien compara proveedores no quiere leer siete estructuras
   distintas. Aquí se repite la plantilla en vez de importar la española para
   que los rótulos fijos («Qué incluye», «El orden importa») también estén en
   inglés. */

const resumen = {
  slug: 'servicios.html',
  title: 'Services',
  description: 'Custom software development, artificial intelligence, process analysis, infrastructure and cloud, cybersecurity, help desk, and data and reporting. Information systems consulting from Puerto Rico.',
  miga: 'Services',
  foto: 'codigo',
  antetitulo: 'Services',
  h1: 'What we do, and how it connects',
  entradilla: 'Seven services that are sold separately and are almost never needed separately. A new system brings with it where to host it, how to protect it, who supports it and which processes it changes. We cover all seven ends so you do not have to coordinate four vendors who blame each other.',

  cuerpo: ({ icono }) => `
<section class="seccion">
  <div class="wrap">
    <div class="rejilla rejilla--2">
      <a class="tarjeta tarjeta--enlace" href="desarrollo-de-software.html">
        ${icono('codigo')}
        <h3>Software development</h3>
        <p>Custom systems for when off-the-shelf software forces the organization to
        work backwards: web and mobile applications, integrations, modernization of
        legacy systems and maintenance of what you already have.</p>
        <span class="mas">See the service</span>
      </a>
      <a class="tarjeta tarjeta--enlace" href="inteligencia-artificial.html">
        ${icono('chispa')}
        <h3>Artificial intelligence</h3>
        <p>Assistants inside your own system, document reading and classification,
        meaning-based search and assisted automation. With the final decision always
        in a person's hands.</p>
        <span class="mas">See the service</span>
      </a>
      <a class="tarjeta tarjeta--enlace" href="analisis-de-procesos.html">
        ${icono('procesos')}
        <h3>Process analysis</h3>
        <p>Requirements gathering, documentation of the real process —the one that
        gets done, not the one in the manual—, redesign and measurement. Before
        buying or building anything.</p>
        <span class="mas">See the service</span>
      </a>
      <a class="tarjeta tarjeta--enlace" href="infraestructura.html">
        ${icono('nube')}
        <h3>Infrastructure and cloud</h3>
        <p>Servers, networks, email, backup and recovery. Migration to the cloud when
        it makes sense — and when it does not, we say that too.</p>
        <span class="mas">See the service</span>
      </a>
      <a class="tarjeta tarjeta--enlace" href="ciberseguridad.html">
        ${icono('escudo')}
        <h3>Cybersecurity</h3>
        <p>Risk assessment, hardening, access control, encryption, tested backups and
        incident response. With the evidence an audit will ask for.</p>
        <span class="mas">See the service</span>
      </a>
      <a class="tarjeta tarjeta--enlace" href="mesa-de-ayuda.html">
        ${icono('ayuda')}
        <h3>Help desk</h3>
        <p>Support for end users and for the systems, with agreed response times and
        a record that helps fix the cause, not the symptom.</p>
        <span class="mas">See the service</span>
      </a>
      <a class="tarjeta tarjeta--enlace" href="datos-e-informes.html">
        ${icono('datos')}
        <h3>Data and reporting</h3>
        <p>Integration between systems, migration of historical data, cleanup,
        dashboards and reports that answer business questions.</p>
        <span class="mas">See the service</span>
      </a>
    </div>
  </div>
</section>

<section class="seccion seccion--alt">
  <div class="wrap">
    <div class="dos-columnas">
      <div>
        <span class="antetitulo">How we contract</span>
        <h2>Three ways, depending on what you need</h2>
        <p>Not every project is quoted the same way. We say so up front so nobody
        signs believing something different.</p>
      </div>
      <div>
        <div class="pasos">
          <div class="paso">
            <h3>Fixed-scope project</h3>
            <p>Scope, deliverables and price defined. It works when the problem is
            clear and can be described in writing.</p>
          </div>
          <div class="paso">
            <h3>Ongoing service</h3>
            <p>A monthly fee for support, maintenance or administration, with agreed
            response times and a report of what was done.</p>
          </div>
          <div class="paso">
            <h3>Consulting by the hour</h3>
            <p>For what cannot be closed in advance: an assessment, a second opinion,
            or working alongside your team while it learns.</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>
`,
};

// ── Plantilla de las páginas de servicio ────────────────────────────────────

function servicio({ slug, title, description, foto, h1, entradilla, intro, incluye, comoLista, cuandoLlamar, etiquetas, relacionados }) {
  return {
    slug,
    title,
    description,
    miga: `<a href="servicios.html">Services</a><span>/</span>${title}`,
    foto,
    antetitulo: 'Service',
    h1,
    entradilla,

    cuerpo: () => `
<section class="seccion">
  <div class="wrap">
    <div class="dos-columnas">
      <div>
        ${intro}
        <h3 style="margin-top:1.4em">When it makes sense to call us</h3>
        <ul class="lista-marca">
${cuandoLlamar.map((x) => `          <li>${x}</li>`).join('\n')}
        </ul>
      </div>
      <div>
        <div class="tarjeta">
          <h3>What it includes</h3>
          <ul class="lista-marca">
${incluye.map((x) => `            <li>${x}</li>`).join('\n')}
          </ul>
        </div>
      </div>
    </div>
  </div>
</section>

<section class="seccion seccion--alt">
  <div class="wrap">
    <div class="cabeza-seccion">
      <span class="antetitulo">How we do it</span>
      <h2>The order matters</h2>
    </div>
    <div class="pasos">
${comoLista.map(([t, d]) => `      <div class="paso">
        <h3>${t}</h3>
        <p>${d}</p>
      </div>`).join('\n')}
    </div>
    ${etiquetas ? `<div style="margin-top:38px">
      <h3>What we work with</h3>
      <ul class="etiquetas">
${etiquetas.map((e) => `        <li><span class="etiqueta">${e}</span></li>`).join('\n')}
      </ul>
    </div>` : ''}
  </div>
</section>

<section class="seccion">
  <div class="wrap">
    <div class="cabeza-seccion">
      <h2>You may also be interested in</h2>
    </div>
    <div class="rejilla rejilla--3">
${relacionados.map(([href, t, d]) => `      <a class="tarjeta tarjeta--enlace" href="${href}">
        <h3>${t}</h3>
        <p>${d}</p>
        <span class="mas">See</span>
      </a>`).join('\n')}
    </div>
  </div>
</section>
`,
  };
}

const desarrollo = servicio({
  slug: 'desarrollo-de-software.html',
  title: 'Software development',
  description: 'Custom software development from Puerto Rico: web and mobile applications, integrations, modernization of legacy systems and maintenance.',
  foto: 'desarrollo',
  h1: 'Software built for the work you actually do',
  entradilla: 'This is our specialty. We build systems when what is sold off the shelf forces the organization to work backwards from how it actually operates.',
  intro: `<p>Off-the-shelf software solves the average problem of an average market.
      Sometimes that is enough, and we will tell you so. But when the process is what
      sets the organization apart — or when a regulation the packaged product does not
      follow imposes it — adapting it costs more than building it.</p>
      <p>We work in short deliveries: every few weeks there is something you can open
      and use. It is the only honest way to find out in time that a requirement was
      misunderstood, instead of finding out at the end.</p>`,
  incluye: [
    'Web and mobile applications (iOS and Android)',
    'APIs and integrations between systems that do not talk to each other today',
    'Modernization of legacy systems, without losing the history',
    'Automation of manual tasks and recurring reports',
    'Testing, go-live and documentation',
    'Maintenance and evolution after delivery',
  ],
  comoLista: [
    ['Discovery', 'We sit down with the people who do the work. The output is a document with the real process, its exceptions and what is handled by hand today.'],
    ['Design and prototype', 'Clickable screens before the system is written. Changing a prototype costs an afternoon; changing a system costs weeks.'],
    ['Build in deliveries', 'Short cycles with something working at the end of each one. You see progress, not a progress report.'],
    ['Go-live', 'Data migration, training, and support through the first weeks, which is when the odd cases really show up.'],
    ['Maintenance', 'Fixes, improvements and regulatory changes. The system stays alive because the work does too.'],
  ],
  cuandoLlamar: [
    'The process lives in spreadsheets nobody controls any more.',
    'You have three systems and the data moves between them by copy and paste.',
    'The software you bought forces you to keep a parallel record on the side.',
    'A regulation changed and your system cannot comply with it.',
    'Nobody knows how to maintain what the previous vendor left behind.',
  ],
  etiquetas: ['.NET / C#', 'SQL Server', 'React', 'React Native', 'TypeScript', 'Node.js', 'Azure', 'REST API', 'Power BI'],
  relacionados: [
    ['analisis-de-procesos.html', 'Process analysis', 'Before building, understanding what is done and why.'],
    ['datos-e-informes.html', 'Data and reporting', 'Integrating, migrating and getting answers out of what you have.'],
    ['proyectos.html', 'Projects', 'Three platforms of our own in production.'],
  ],
});

const procesos = servicio({
  slug: 'analisis-de-procesos.html',
  title: 'Process analysis',
  description: 'Process discovery and redesign: documenting how the work is really done, finding where the time is lost and deciding what is worth automating.',
  foto: 'procesos',
  h1: 'Understanding the work before automating it',
  entradilla: 'Automating a bad process only achieves getting it wrong faster and with more witnesses. First you understand it, then you decide what deserves a system.',
  intro: `<p>There are almost always two processes: the one in the manual and the one
      people actually follow to get the work out. The second is the one that matters,
      and the one nobody has written down. Our job is to write it — with its
      exceptions, its shortcuts and the reason for each one — and decide from there
      what to change.</p>
      <p>Sometimes the conclusion is that you do not need a system, you need to remove
      two approvals. We deliver that answer too, even when it leaves us without a
      development project.</p>`,
  incluye: [
    'Interviews and observation with the people who run the process',
    'A diagram of the current process, with times and waiting points',
    'An inventory of systems, spreadsheets and parallel records',
    'A redesigned process proposal and what it gains you',
    'Functional requirements ready to quote or to build',
    'Indicators to know whether the change worked',
  ],
  comoLista: [
    ['Listen', 'Interviews with the people who do the work and with the people who receive the result. The two ends tell different stories.'],
    ['Draw', 'The process exactly as it is today, loop-backs included. Seeing it drawn is usually enough for the problem to jump out.'],
    ['Measure', 'How many times a month, how long, how many errors. Without numbers, improvement is an opinion.'],
    ['Redesign', 'What gets eliminated, what gets simplified, and only then what gets automated, with an estimated cost.'],
  ],
  cuandoLlamar: [
    'You are about to buy or build a system and want to know what to ask of it.',
    'The same piece of data gets typed into three different places.',
    'A procedure takes weeks and nobody can explain where the time goes.',
    'Every employee does the same task a different way.',
    'An auditor flagged a process with no controls.',
  ],
  etiquetas: ['Interviews', 'Process mapping', 'BPMN', 'Functional requirements', 'Indicators', 'Internal control'],
  relacionados: [
    ['desarrollo-de-software.html', 'Software development', 'Building what the analysis proved was needed.'],
    ['datos-e-informes.html', 'Data and reporting', 'Measuring the process with data, not impressions.'],
    ['sectores.html', 'Sectors', 'How this changes in government and in private business.'],
  ],
});

const infraestructura = servicio({
  slug: 'infraestructura.html',
  title: 'Infrastructure and cloud',
  description: 'Servers, networks, email, backup and continuity. Cloud migration, administration and monitoring for government and private business, from Puerto Rico.',
  foto: 'infraestructura',
  h1: 'That it starts, holds up and comes back',
  entradilla: 'Infrastructure is only noticed when it fails. Our job is that it is never noticed: that it starts, that it carries the real load, and that it can be recovered when something happens.',
  intro: `<p>In Puerto Rico continuity is not a theoretical chapter of the plan: it is a
      hurricane, a three-day blackout and a generator that runs out of diesel. We
      design with that in mind — backups outside the building, recovery that is tested
      rather than assumed, and a plan that fits on one page for when there is no
      internet even to read it.</p>
      <p>The cloud is not the answer to everything. For some workloads it costs more
      and adds nothing; for others it is the difference between staying in operation
      or not. We give you the numbers for both options before moving anything.</p>`,
  incluye: [
    'Design and installation of servers, networks and storage',
    'Migration to the cloud (Microsoft 365, Azure) or a hybrid model',
    'Corporate email, directory and identity control',
    'Automated backup and real restore testing',
    'Continuity and disaster recovery plan',
    'Monitoring, patching and ongoing administration',
  ],
  comoLista: [
    ['Inventory', 'What exists, which version, what is out of support and what depends on what. Something nobody remembered almost always turns up.'],
    ['Assessment', 'Risks ordered by what it would cost if they happened, not by how dramatic they sound.'],
    ['Plan', 'What gets fixed now, what gets scheduled and what gets replaced, with cost and date.'],
    ['Execution', 'Changes in agreed windows, with a rollback ready in case something goes differently.'],
    ['Operation', 'Monitoring, verified backups and a monthly report of what happened.'],
  ],
  cuandoLlamar: [
    'You have backups, but nobody has ever tested restoring them.',
    'A critical server runs a version that no longer receives patches.',
    'You were quoted a cloud migration and do not know whether it suits you.',
    'Every blackout costs you a lost day of work.',
    'The network goes down and nobody knows where to start looking.',
  ],
  etiquetas: ['Windows Server', 'Microsoft 365', 'Azure', 'Networking', 'Virtualization', 'Backup', 'Continuity', 'Monitoring'],
  relacionados: [
    ['ciberseguridad.html', 'Cybersecurity', 'Infrastructure without protection is half an infrastructure.'],
    ['mesa-de-ayuda.html', 'Help desk', 'Someone who answers when something goes down.'],
    ['sectores.html', 'Sectors', 'Different requirements depending on where the funds come from.'],
  ],
});


const seguridad = servicio({
  slug: 'ciberseguridad.html',
  title: 'Cybersecurity',
  description: 'Risk assessment, hardening, access control, encryption, backup and incident response, with the evidence an audit will ask for.',
  foto: 'seguridad',
  h1: 'Protecting what would really hurt to lose',
  entradilla: 'Security is not a product you install: it is a set of decisions about who gets in, to what, with what proof, and what happens when something goes wrong.',
  intro: `<p>We start with what almost nobody has written down: what information the
      organization handles, which of it would cause harm if it leaked, and who has
      access today. That produces a plan you can defend in front of an auditor,
      instead of a shopping list of appliances.</p>
      <p>We work with data that cannot be lost: family case files, social security
      numbers, financial information. We know what handling it demands — encryption
      at rest, role-based access control, a log of who saw what — because we have
      implemented it.</p>`,
  incluye: [
    'Risk assessment and current security posture',
    'Role-based access control and two-factor authentication',
    'Encryption of sensitive data at rest and in transit',
    'Hardening of servers, workstations and network',
    'Audit log: who did what and when',
    'Incident response plan and staff training',
  ],
  comoLista: [
    ['Inventory what matters', 'What data exists, where it lives and who touches it. You cannot protect what you do not know exists.'],
    ['Assessment', 'Configuration, access, patching, backups and staff habits. With findings ordered by real risk.'],
    ['Remediation', 'What opens the biggest door gets closed first, not what is easiest to fix.'],
    ['Evidence', 'Documentation and logs that hold up when the audit or the federal requirement arrives.'],
    ['Practice', 'Restore and incident drills. A plan that was never rehearsed is not a plan.'],
  ],
  cuandoLlamar: [
    'You handle personal, health or financial data belonging to other people.',
    'A federal or contractual requirement demands controls and evidence.',
    'Employees share passwords, or are still using the factory ones.',
    'There was an incident and you want to know what happened and what is still open.',
    'You are about to put a system on the internet and want it reviewed first.',
  ],
  etiquetas: ['Risk assessment', 'MFA', 'Encryption', 'Access control', 'Audit log', 'Backup', 'Incident response'],
  relacionados: [
    ['infraestructura.html', 'Infrastructure and cloud', 'Where everything that needs protecting runs.'],
    ['desarrollo-de-software.html', 'Software development', 'Security from the design, not as a final patch.'],
    ['sectores.html', 'Sectors', 'What the federal government demands in practice.'],
  ],
});

const ayuda = servicio({
  slug: 'mesa-de-ayuda.html',
  title: 'Help desk',
  description: 'Technical support for end users and for the systems, with agreed response times, case tracking and root-cause analysis.',
  foto: 'mesa-ayuda',
  h1: 'Someone who answers — and who fixes the cause too',
  entradilla: 'User support with response times in writing, and a case record that is good for more than closing tickets: for knowing what keeps breaking.',
  intro: `<p>A help desk that only puts out fires is expensive. The same call, every
      week, is a symptom: training is missing, a step is redundant, or there is a
      machine that needs replacing. So we log cases with their cause and bring you
      the summary: what happened, what caused it, and what is worth changing so it
      stops happening.</p>
      <p>We serve the user who does not know about technology — and has no reason to —
      in the language they ask in.</p>`,
  incluye: [
    'User support by phone, email or a case portal',
    'Response and resolution times agreed in writing',
    'Support for workstations, printers, email and applications',
    'Administration of accounts, access and new equipment',
    'Case log with the cause and the solution applied',
    'A periodic report of what recurs and what we propose',
  ],
  comoLista: [
    ['Service agreement', 'What is covered, during which hours and within how long. In writing, before starting.'],
    ['Logging', 'Every case gets written down. Without a record there is no history, and without history every call starts from zero.'],
    ['Resolution', 'The user problem gets solved first; then the cause gets noted so it does not come back.'],
    ['Review', 'A periodic meeting with the numbers: what fails most, which users need training, which equipment is due for replacement.'],
  ],
  cuandoLlamar: [
    'Your people call whoever is nearby and nobody keeps a record.',
    'You have no IT department, or one person on their own who is overwhelmed.',
    'You need cover while your technician is on holiday.',
    'You want to know how much time the operation really loses to technical problems.',
  ],
  etiquetas: ['Tickets and cases', 'Service level agreements', 'Remote support', 'Equipment inventory', 'Training'],
  relacionados: [
    ['infraestructura.html', 'Infrastructure and cloud', 'The other half: that the foundation holds.'],
    ['ciberseguridad.html', 'Cybersecurity', 'Access, passwords and equipment under control.'],
    ['contacto.html', 'Contact', 'Tell us how many users you have and we will quote it.'],
  ],
});


const ia = servicio({
  slug: 'inteligencia-artificial.html',
  title: 'Artificial intelligence',
  description: 'Applied artificial intelligence: assistants inside your systems, document reading and classification, and AI in our own development process so we deliver faster.',
  foto: 'red',
  h1: 'Artificial intelligence where it genuinely saves work',
  entradilla: 'We use it in three places: inside the products we build, inside our development process, and in day-to-day support. In all three the test is the same: if it does not take work off someone, it does not go in.',
  intro: `<p>«Artificial intelligence» has become a label people stick on anything. We
      apply it where there is a repetitive task that today eats hours of a trained
      person: reading documents, searching a three-hundred-page regulation, drafting
      a letter, sorting what comes in by email.</p>
      <p>And we apply it with two rules we do not negotiate. First: <strong>the
      decision still belongs to a person</strong>. AI prepares, proposes and
      summarizes; whoever signs is whoever answers for it. Second: <strong>sensitive
      data does not go wandering</strong>. If the file has social security numbers,
      we work with the minimum necessary and document what gets sent where.</p>`,
  incluye: [
    'Help assistants inside your own system, answering from YOUR manual and YOUR rules',
    'Automatic document reading and classification (OCR, field extraction)',
    'Meaning-based search across regulations, contracts and case files',
    'Draft letters, summaries and replies that a person reviews and approves',
    'Detection of inconsistencies and cases that deserve a second look',
    'Integration with whichever models suit, in the cloud or inside your own house',
  ],
  comoLista: [
    ['Find the task, not the technology', 'You start from where the time goes. If the answer is «reviewing two hundred documents a month», there is a case; if not, we say no.'],
    ['Test before promising', 'A trial with your real documents and cases, measuring hits and misses. A demo on toy data proves nothing.'],
    ['Leave the decision where it was', 'The system proposes and shows what it based that on. The person confirms, corrects or discards, and that is recorded.'],
    ['Measure and adjust', 'How much time was really saved and how often it had to be corrected. If the numbers do not add up, it gets switched off without drama.'],
  ],
  cuandoLlamar: [
    'Your people spend hours reading, sorting or transcribing documents.',
    'The same question about the regulation gets answered twenty times a month.',
    'You want an assistant inside your system, not a generic chat outside it.',
    'You were offered «AI» and want a second opinion on whether it solves anything.',
    'You need to use AI without confidential information ending up where it should not.',
  ],
  etiquetas: ['In-app assistants', 'OCR and extraction', 'Semantic search', 'Document classification', 'Assisted automation', 'Sensitive data under control'],
  relacionados: [
    ['desarrollo-de-software.html', 'Software development', 'Where AI gets integrated: inside the system your people already use.'],
    ['datos-e-informes.html', 'Data and reporting', 'Without orderly data, no AI is worth anything.'],
    ['proyectos.html', 'Projects', 'What this looks like in a real product.'],
  ],
});

const datos = servicio({
  slug: 'datos-e-informes.html',
  title: 'Data and reporting',
  description: 'Integration between systems, migration of historical data, cleanup, and dashboards and reports that answer business questions.',
  foto: 'datos',
  h1: 'You already have the data. What is missing is being able to use it',
  entradilla: 'Integration between systems that do not talk to each other, migration of old histories without losing them along the way, and dashboards that answer specific questions.',
  intro: `<p>Most organizations do not have a shortage of data: they have the data
      spread across systems that do not talk to each other and in spreadsheets only
      one person knows how to read. The question «how many cases did we close last
      month» takes three days to answer and everyone brings back a different number.</p>
      <p>A pretty dashboard on bad data is worse than no dashboard: it gives
      confidence where there is none. So we start with data quality and with agreeing
      what exactly each figure means.</p>
      <h3 style="margin-top:1.5em">Accounting integration, our specialty</h3>
      <p>It is where we have done the most integrations, and where getting it wrong
      costs the most: this is not about «moving data», it is about the
      <strong>totals tying out</strong> against what is already recorded, and about
      nobody having to type the same invoice twice.</p>
      <p>We connect the operational system —the one that generates the work:
      deliveries, contracts, cases— with the accounting system, in both directions:
      invoices and collections going out, charts of accounts and customers coming in.
      With reconciliation, retry control and a log of what was sent and what the other
      side replied, because «an entry got lost» is not an acceptable answer for a
      comptroller.</p>`,
  incluye: [
    '<strong>Integration with accounting systems</strong> (QuickBooks, ERPs and in-house ones)',
    'Integration between your own systems and third-party ones',
    'Migration of historical data with validation and reconciliation',
    'Cleanup, deduplication and data quality rules',
    'Dashboards and reports by role, with figures that tie out',
    'Regulatory reporting and transmission to external systems',
    'Automation of recurring reports',
  ],
  comoLista: [
    ['Inventory and profiling', 'What data exists, in what condition and with how many gaps. Before moving anything.'],
    ['Definitions', 'What counts as an «active case». Without agreeing on that, two correct reports produce different numbers.'],
    ['Integration or migration', 'With validation at both ends and reconciliation of totals. What does not tie out is reported, not rounded.'],
    ['Use', 'Dashboards and reports for whoever makes the decision, not for whoever administers the database.'],
  ],
  cuandoLlamar: [
    'Your people type into the operational system and then again into accounting.',
    'You are replacing a system and there are twenty years of history that cannot be lost.',
    'Two systems hold the same customer with different data.',
    'The board asks for a report and it takes three days to assemble by hand.',
    'You have to report to an agency in a strict format.',
  ],
  etiquetas: ['QuickBooks', 'ERP', 'SQL Server', 'ETL', 'Data migration', 'Power BI', 'API', 'Reconciliation', 'Regulatory reporting'],
  relacionados: [
    ['desarrollo-de-software.html', 'Software development', 'When the system that generates the data has to be built.'],
    ['proyecto-comparables.html', 'ComparablesPR', 'A case of geolocated data from several sources.'],
    ['analisis-de-procesos.html', 'Process analysis', 'What to measure, and why that indicator and not another.'],
  ],
});

/* Las siete páginas de servicio están traducidas. */
module.exports = [resumen, desarrollo, procesos, infraestructura, seguridad, ayuda, ia, datos];
