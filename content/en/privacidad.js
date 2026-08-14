'use strict';

/* Privacy policy, English. Mismo documento que `content/legal.js`.

   OJO CON LOS TÉRMINOS. «Responsable» y «encargado» son "controller" y
   "processor": tienen significado legal preciso y no se sustituyen por "owner"
   ni "handler" aunque suenen más naturales. La distinción entre quién decide
   sobre los datos y quién solo los procesa es justamente lo que este documento
   existe para dejar claro frente a las agencias. */

module.exports = {
  slug: 'privacidad.html',
  title: 'Privacy policy',
  description: 'How Cerevelo LLC collects, uses and protects personal information through its websites and commercial communications.',
  miga: 'Privacy',
  antetitulo: 'Legal',
  h1: 'Privacy policy',
  entradilla: 'How we handle the information we collect through this site and our commercial communications. Last updated: August 14, 2026.',

  cuerpo: () => `
<section class="seccion">
  <div class="wrap">
    <h2>Who we are</h2>
    <p>Cerevelo LLC ("Cerevelo", "we") is an information systems consulting firm based in Puerto
    Rico. We build custom software and operate our own platforms, among them SEPHAS, a
    management system for public housing agencies.</p>
    <p>This policy explains how we handle the information we collect through
    <strong>cerevelo.com</strong> and <strong>sephas.net</strong>, and in our commercial
    communications.</p>
    <div class="tarjeta">
      <h3>Important</h3>
      <p>This policy <strong>does not cover the information about participant families</strong>
      managed inside the SEPHAS application. That data belongs to the corresponding housing
      agency. If you are an applicant or a participant in a housing program, what applies to you
      is the <a href="https://sephas.net/en/privacidad-portal.html">portal privacy notice</a>.</p>
    </div>
  </div>
</section>

<section class="seccion seccion--alt">
  <div class="wrap">
    <h2>What information we collect</h2>
    <ul class="lista-marca">
      <li><strong>What you give us.</strong> When you fill out a contact form or ask us for a
      proposal: name, email address, phone number, organization, job title and the content of
      your message.</li>
      <li><strong>What browsing generates.</strong> IP address, browser and device type, pages
      visited, date and time, and the address you arrived from. This is captured in server
      logs.</li>
      <li><strong>Correspondence.</strong> The messages you exchange with us by email and the
      associated contact details.</li>
    </ul>
    <p>We do not collect special categories of data through this site. We do not ask for Social
    Security numbers, financial data or health information in our forms, and we ask that you not
    include them in the body of a message.</p>

    <h2>Cookies and similar technologies</h2>
    <p>This site uses cookies that are strictly necessary to operate and, where applicable,
    measurement cookies to understand which pages are useful. <strong>We do not use advertising
    cookies</strong> and we do not share browsing data with ad networks. You can block them from
    your browser; the site will keep working.</p>
  </div>
</section>

<section class="seccion">
  <div class="wrap">
    <h2>How we use the information</h2>
    <ul class="lista-marca">
      <li>Answer your inquiries and prepare proposals.</li>
      <li>Follow up with organizations interested in our services.</li>
      <li>Provide and bill for our services.</li>
      <li>Keep our systems secure, detect abuse and diagnose failures.</li>
      <li>Comply with legal and contractual obligations.</li>
    </ul>
    <p><strong>We do not sell your information. We do not rent it. We do not pass it to third
    parties for their own marketing.</strong></p>

    <h2>Who we share it with</h2>
    <ul class="lista-marca">
      <li><strong>Service providers</strong> acting on our instructions and under a duty of
      confidentiality: hosting, corporate email and support tools. Each receives only what it
      needs to deliver its service.</li>
      <li><strong>Authorities</strong>, when a law, court order or valid request compels us.
      Where the law allows, we will notify you.</li>
      <li><strong>In a corporate transaction</strong>, if Cerevelo were subject to a merger or
      sale of assets, with the same protections described here.</li>
    </ul>
  </div>
</section>

<section class="seccion seccion--alt">
  <div class="wrap">
    <h2>Information managed on behalf of our clients</h2>
    <p>When we operate a system for a client, that client loads information about its own users
    into it. In the case of SEPHAS, housing agencies load information about applicants and
    participants: identity, income, household composition, documents and Social Security
    numbers.</p>
    <p>With respect to that information, <strong>the client is the controller and Cerevelo acts
    solely as the processor</strong>, following its instructions and the terms of the service
    agreement. Cerevelo does not use that data for its own purposes, does not sell it and does
    not pass it to third parties.</p>
    <div class="tarjeta">
      <h3>If you are a housing program participant</h3>
      <p>To exercise rights over your information you must contact <strong>the housing agency
      that manages your case</strong>, not Cerevelo. We cannot act on those requests directly
      because we are not the owner of the data.</p>
    </div>
  </div>
</section>

<section class="seccion">
  <div class="wrap">
    <h2>How long we keep it</h2>
    <p>Commercial inquiries are kept while a relationship or a legitimate follow-up interest
    exists, and for up to three years after the last contact. Server logs are kept for twelve
    months. Contract-related information is kept for the term of the agreement and for as long as
    applicable legal, tax and contractual obligations require.</p>

    <h2>How we protect it</h2>
    <p>We apply administrative and technical controls proportionate to the risk: encryption in
    transit, role-based access control, two-step verification for staff accounts, activity
    logging and periodic access reviews.</p>
    <p>No system is infallible. If an incident affecting your information were to occur, we will
    notify you in accordance with applicable law and our contractual commitments.</p>

    <h2>Your rights</h2>
    <p>You may ask us for:</p>
    <ul class="lista-marca">
      <li>Access to the information we hold about you.</li>
      <li>Correction of inaccurate data.</li>
      <li>Deletion, where no legal or contractual obligation to retain it exists.</li>
      <li>To stop receiving commercial communications, at any time.</li>
    </ul>
    <p>Write to <a href="mailto:support@sephas.net">support@sephas.net</a>. We will respond within
    thirty days. We may ask you to confirm your identity before acting.</p>
  </div>
</section>

<section class="seccion seccion--alt">
  <div class="wrap">
    <h2>Minors</h2>
    <p>This site is not directed to minors and we do not knowingly collect their information
    through it.</p>

    <h2>Links to other sites</h2>
    <p>This site may link to third-party pages. We do not control their privacy practices and we
    recommend reading their own policies.</p>

    <h2>Changes to this policy</h2>
    <p>We may update it. We will publish the current version at this address with the date it was
    last updated. If the change is substantial and we have your email address, we will let you
    know.</p>

    <h2>How to reach us</h2>
    <p>Cerevelo LLC<br>
    HS-21 Av. Gregorio Ledesma<br>
    Toa Baja, Puerto Rico<br>
    <a href="mailto:support@sephas.net">support@sephas.net</a><br>
    <a href="tel:+17876628986">787-662-8986</a></p>
    <p>To report a security vulnerability:
    <a href="mailto:support@sephas.net">support@sephas.net</a></p>
  </div>
</section>`,
};
