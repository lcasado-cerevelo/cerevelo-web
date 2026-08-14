/* ============================================================================
   Generador del sitio de Cerevelo.

   El sitio es HTML estático puro —se sirve desde cualquier hosting, sin build
   step ni servidor de aplicaciones— pero el encabezado, la navegación y el pie
   se repiten en 13 páginas. Mantener eso a mano es la garantía de que un día el
   menú diga una cosa en una página y otra en el resto.

   Este script arma cada página desde el contenido de `content/` y el armazón de
   aquí. Correr:  node build.js

   La salida son archivos .html normales: se pueden abrir con doble clic o subir
   a cualquier hosting estático (Netlify, Azure Static Web Apps, IIS, S3…).
   ========================================================================== */
'use strict';

const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const OUT = __dirname;
const SITIO = {
  nombre: 'Cerevelo',
  lema: 'Tecnología con propósito',
  correo: 'info@cerevelo.com',
  dominio: 'cerevelo.com',
};

const paginas = require('./content');
const creditos = require('./content/creditos');
const { IDIOMAS, PREDETERMINADO, pre, carpeta, T, SERVICIOS, PROYECTOS } = require('./content/idiomas');

/* Las traducciones viven en content/en/. Lo que no esté ahí sale en español con
   un aviso: mejor eso que un menú que lleva a una página que no existe. */
let TRADUCCIONES = {};
try {
  for (const p of require('./content/en')) TRADUCCIONES[p.slug] = p;
} catch { /* todavía no hay carpeta de inglés */ }

// ── Navegación ──────────────────────────────────────────────────────────────
// Los servicios son seis: no caben en la barra, así que van en un desplegable
// con su descripción. La página `servicios.html` sigue existiendo y el rótulo
// del menú enlaza a ella — quien no abra el desplegable llega igual.
const navegacion = (lang) => [
  { href: 'index.html', texto: T[lang].inicio },
  { href: 'servicios.html', texto: T[lang].servicios, sub: SERVICIOS[lang] },
  { href: 'proyectos.html', texto: T[lang].proyectos, sub: PROYECTOS[lang] },
  { href: 'sectores.html', texto: T[lang].sectores },
  { href: 'nosotros.html', texto: T[lang].nosotros },
];

// ── Versión de los recursos ─────────────────────────────────────────────────
// El sufijo cambia cuando cambia el archivo, para que el navegador no siga
// sirviendo la hoja de estilo vieja después de una actualización.
const versiones = {};
function version(rel) {
  if (versiones[rel] === undefined) {
    try {
      const buf = fs.readFileSync(path.join(OUT, rel));
      versiones[rel] = '?v=' + crypto.createHash('sha256').update(buf).digest('hex').slice(0, 8);
    } catch { versiones[rel] = ''; }
  }
  return versiones[rel];
}

// ── Iconos ──────────────────────────────────────────────────────────────────
// SVG en línea y no una fuente de iconos: son ocho trazos, no vale la pena una
// descarga aparte que además tarda en pintar.
const ICONOS = {
  codigo:   '<path d="M8 6 2 12l6 6"/><path d="m16 6 6 6-6 6"/><path d="M13 4 11 20"/>',
  procesos: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/><path d="M10 6.5h4a3 3 0 0 1 3 3V14"/><path d="m14 11-3 3 3 3" transform="translate(-4 0)"/>',
  nube:     '<path d="M17.5 19a4.5 4.5 0 0 0 .5-8.97 6 6 0 0 0-11.64-1.5A4 4 0 0 0 6.5 19Z"/><path d="M12 12v5"/><path d="m9.5 14.5 2.5-2.5 2.5 2.5"/>',
  escudo:   '<path d="M12 3 5 6v6c0 4.4 3 8.2 7 9 4-.8 7-4.6 7-9V6Z"/><path d="m9.2 12 2 2 3.6-3.8"/>',
  ayuda:    '<path d="M4 15v-3a8 8 0 0 1 16 0v3"/><rect x="2" y="14" width="4" height="6" rx="1.5"/><rect x="18" y="14" width="4" height="6" rx="1.5"/><path d="M20 20v.5a2.5 2.5 0 0 1-2.5 2.5H13" transform="translate(0 -2)"/>',
  datos:    '<ellipse cx="12" cy="5.5" rx="7" ry="3"/><path d="M5 5.5v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6"/><path d="M5 11.5v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6"/>',
  edificio: '<path d="M3 21h18"/><path d="M5 21V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v16"/><path d="M15 21V11h3a2 2 0 0 1 2 2v8"/><path d="M9 7h2M9 11h2M9 15h2"/>',
  maletin:  '<rect x="2.5" y="7" width="19" height="13" rx="2"/><path d="M9 7V5.5A1.5 1.5 0 0 1 10.5 4h3A1.5 1.5 0 0 1 15 5.5V7"/><path d="M2.5 12h19"/>',
  reloj:    '<circle cx="12" cy="12" r="9"/><path d="M12 7.5V12l3 2"/>',
  correo:   '<rect x="2.5" y="5" width="19" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
  mapa:     '<path d="M12 21s7-5.6 7-11a7 7 0 1 0-14 0c0 5.4 7 11 7 11Z"/><circle cx="12" cy="10" r="2.6"/>',
  chispa:   '<path d="M12 3v4M12 17v4M3 12h4M17 12h4"/><path d="m6 6 2.8 2.8M15.2 15.2 18 18M18 6l-2.8 2.8M8.8 15.2 6 18"/>',
};
const icono = (nombre) => `<span class="icono" aria-hidden="true"><svg viewBox="0 0 24 24">${ICONOS[nombre] || ICONOS.chispa}</svg></span>`;

// ── Armazón ─────────────────────────────────────────────────────────────────

function nav(slugActual, lang) {
  const activo = (href) => (href === slugActual ? ' aria-current="page"' : '');
  const t = T[lang];
  const otro = lang === 'es' ? 'en' : 'es';
  const destino = otro === PREDETERMINADO ? `../${slugActual}` : `en/${slugActual}`;

  const items = navegacion(lang).map((item) => {
    if (!item.sub) {
      return `      <li><a href="${item.href}"${activo(item.href)}>${item.texto}</a></li>`;
    }
    /* Dos controles a propósito: el rótulo ES un enlace a la página del grupo y
       el chevron es un botón que abre la lista. Un desplegable que solo abre
       deja sin destino a quien navega con teclado y sin JavaScript. */
    const opciones = item.sub.map(([href, titulo, resumen]) =>
      `        <li><a href="${href}"${activo(href)}>${titulo}<small>${resumen}</small></a></li>`).join('\n');
    return `      <li class="desplegable" data-abierto="no">
        <a href="${item.href}"${activo(item.href)}>${item.texto}</a>
        <button type="button" aria-expanded="false" aria-label="${item.sub === SERVICIOS[lang] ? t.verServicios : t.verProyectos}"></button>
        <ul class="submenu">
${opciones}
        </ul>
      </li>`;
  }).join('\n');

  return `<header class="cabecera">
  <div class="wrap">
    <!-- EL LOGOTIPO ENTERO, CON EL LEMA RECOLOREADO.
         Antes se le quitaba el lema al SVG y se componía aparte en HTML: se leía
         bien, pero «CEREVELO» quedaba descentrado respecto al símbolo —la
         palabra vive en la mitad superior del lockup justamente porque debajo
         va el lema—. La alineación es del diseñador y no hay que rehacerla.
         Se conserva el lockup completo y lo único que se altera es el color del
         lema, que en el original es un turquesa demasiado claro para papel
         blanco. Vectorial: se escala sin perder filo. -->
    <a class="marca" href="index.html" aria-label="${SITIO.nombre} — inicio">
      <img src="assets/img/logo-cabecera.svg" alt="${SITIO.nombre}. ${SITIO.lema}." width="336" height="65">
    </a>
    <button class="nav-alterna" type="button" aria-expanded="false" aria-controls="menu">
      <span></span> ${t.menu}
    </button>
    <nav class="menu" id="menu" data-abierto="no" aria-label="${t.menuAria}">
      <ul>
${items}
        <li class="idioma"><a href="${destino}" hreflang="${otro}" title="${t.cambiarA}">${t.otroIdioma}</a></li>
        <li><a class="boton" href="contacto.html">${t.hablemos}</a></li>
      </ul>
    </nav>
  </div>
</header>`;
}

function pie(lang) {
  const t = T[lang];
  const enlaces = (lista) => lista.map(([href, titulo]) => `        <li><a href="${href}">${titulo}</a></li>`).join('\n');

  return `<footer class="pie">
  <div class="wrap">
    <div class="pie-rejilla">
      <div class="pie-marca">
        <!-- Versión con las letras en blanco: el logotipo original las trae en
             azul marino y aquí el fondo es tinta oscura. -->
        <img src="assets/img/logo-claro.svg" alt="${SITIO.nombre}. ${SITIO.lema}." width="320" height="62">
        <p>${t.pieResumen}</p>
      </div>
      <div>
        <h4>${t.pieServicios}</h4>
        <ul>
${enlaces(SERVICIOS[lang])}
        </ul>
      </div>
      <div>
        <h4>${t.pieCompania}</h4>
        <ul>
          <li><a href="nosotros.html">${t.pieNosotros}</a></li>
          <li><a href="sectores.html">${t.pieSectores}</a></li>
          <li><a href="proyectos.html">${t.pieProyectos}</a></li>
          <li><a href="contacto.html">${t.piePagina}</a></li>
        </ul>
      </div>
      <div>
        <h4>${t.pieContacto}</h4>
        <ul>
          <li><a href="mailto:${SITIO.correo}">${SITIO.correo}</a></li>
          <li>HS-21 Av. Gregorio Ledesma<br>Toa Baja, Puerto Rico</li>
        </ul>
      </div>
    </div>
    <!-- Los nombres los rellena el bucle de escritura, cuando ya sabe qué fotos
         usa el sitio de verdad. Ponerlos a mano sería una lista que se queda
         vieja a la primera foto que se cambie. -->
    <p class="creditos">${t.creditos} <!--CREDITOS-->.</p>
    <div class="pie-legal">
      <span>© <span data-anio>2026</span> ${SITIO.nombre}. ${t.derechos}</span>
      <!-- La privacidad va en esta línea y no en la columna «Compañía»: esa
           columna es de navegación y aquí es donde el visitante busca lo legal
           por costumbre. El aviso del portal de SEPHAS NO se enlaza desde aquí
           —vive en sephas.net y cubre a la agencia como responsable, no a
           Cerevelo—; se llega a él desde la propia política. -->
      <span><a href="privacidad.html">${t.piePrivacidad}</a></span>
      <span>${t.hecho}</span>
    </div>
  </div>
</footer>`;
}

function portada(p, lang) {
  const migas = p.slug === 'index.html' ? '' : `      <p class="migas"><a href="index.html">${T[lang].inicio}</a><span>/</span>${p.miga || p.h1}</p>\n`;
  const acciones = (p.acciones || []).map((a, i) =>
    `<a class="${i === 0 ? 'boton' : 'boton-linea'}" href="${a.href}">${a.texto}</a>`).join('\n        ');

  /* La foto entra por variable CSS y no por una etiqueta <img>: es decoración
     detrás del texto, no contenido. Un lector de pantalla no tiene por qué
     anunciarla, y así tampoco hay que describir lo que no aporta nada. */
  const foto = p.foto ? ` portada--foto" style="--foto:url('assets/img/${p.foto}-1600.jpg')` : '';

  /* Portada partida: el titular a la izquierda y una fotografía grande a la
     derecha. La usa la página de inicio; las de dentro llevan la foto como
     textura tenue detrás, que a esa escala es suficiente. */
  if (p.retrato) {
    return `<section class="portada portada--partida">
  ${espiral}
  <div class="wrap">
    <div class="reparto">
      <div>
${p.antetitulo ? `        <span class="antetitulo">${p.antetitulo}</span>\n` : ''}        <h1>${p.h1}</h1>
        <p class="entradilla">${p.entradilla}</p>
${acciones ? `        <div class="acciones">\n          ${acciones}\n        </div>\n` : ''}      </div>
      <div class="retrato">
        <img src="assets/img/${p.retrato[0]}-800.jpg" alt="${p.retrato[1]}" width="800" height="960" fetchpriority="high">
${p.retrato[2] ? `        <img class="encima" src="assets/img/${p.retrato[2]}-800.jpg" alt="" width="800" height="600" loading="lazy">\n` : ''}      </div>
    </div>
  </div>
</section>`;
  }

  /* PÁGINA INTERIOR: titular a la izquierda y la foto de la página a la derecha.
     Antes la foto iba de textura al 10 % detrás del texto y el resultado era
     media pantalla en blanco debajo del titular —parecía una página a medio
     cargar—. Puesta al lado, el mismo espacio queda ocupado y de paso el sitio
     enseña una foto más, que es de lo que va una página informativa. */
  if (p.foto) {
    return `<section class="portada portada--interior portada--partida">
  ${espiral}
  <div class="wrap">
    <div class="reparto">
      <div>
${migas}${p.antetitulo ? `        <span class="antetitulo">${p.antetitulo}</span>\n` : ''}        <h1>${p.h1}</h1>
        <p class="entradilla">${p.entradilla}</p>
${acciones ? `        <div class="acciones">\n          ${acciones}\n        </div>\n` : ''}      </div>
      <div class="retrato retrato--ancho">
        <img src="assets/img/${p.foto}-800.jpg" alt="" width="800" height="600" fetchpriority="high">
      </div>
    </div>
  </div>
</section>`;
  }

  return `<section class="portada${p.slug === 'index.html' ? '' : ' portada--interior'}${foto}">
  ${espiral}
  <div class="wrap">
${migas}${p.antetitulo ? `      <span class="antetitulo">${p.antetitulo}</span>\n` : ''}      <h1>${p.h1}</h1>
      <p class="entradilla">${p.entradilla}</p>
${acciones ? `      <div class="acciones">\n        ${acciones}\n      </div>\n` : ''}  </div>
</section>`;
}

function cierre(p, lang) {
  const c = p.cierre;
  if (c === false) return '';
  const t = c || {};
  return `<section class="cierre">
  ${espiral}
  <div class="wrap">
    <h2>${t.titulo || (lang === 'en' ? 'Shall we talk about what you need?' : '¿Hablamos de lo que necesita?')}</h2>
    <p>${t.texto || (lang === 'en'
      ? 'Tell us what you have on your hands. The first conversation is to understand the problem, not to sell you anything.'
      : 'Cuéntenos qué tiene entre manos. La primera conversación es para entender el problema, no para venderle nada.')}</p>
    <div class="acciones">
      <a class="boton" href="contacto.html">${t.boton || (lang === 'en' ? 'Write to us' : 'Escríbanos')}</a>
      <a class="boton-linea" href="servicios.html">${T[lang].verServicios}</a>
    </div>
  </div>
</section>`;
}

/* La espiral del logotipo, gigante y girando muy despacio: es el motivo de la
   casa. Va en la portada, en el cierre y en el pie, y en ningún sitio más. */
const espiral = '<span class="espiral" aria-hidden="true"></span>';

/* Sube un nivel las rutas relativas a assets/ cuando la página vive en /en/.
   Se aplica al bloque entero de una vez: prefijar plantilla por plantilla es
   como se olvida una y la página inglesa sale sin una foto. */
function sube(html, lang) {
  if (lang === PREDETERMINADO) return html;
  return html.replaceAll('"assets/', '"../assets/').replaceAll("url('assets/", "url('../assets/");
}

function shell(p, lang, traducida) {
  const r = pre(lang);
  const otro = lang === 'es' ? 'en' : 'es';
  const destino = otro === PREDETERMINADO ? `../${p.slug}` : `en/${p.slug}`;
  return `<!doctype html>
<html lang="${traducida ? lang : PREDETERMINADO}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${p.title} · ${SITIO.nombre}</title>
<meta name="description" content="${p.description}">
<meta name="theme-color" content="#12296E">
<link rel="icon" type="image/png" href="${r}assets/img/icono.png">
<link rel="alternate" hreflang="${otro}" href="${destino}">
<meta property="og:type" content="website">
<meta property="og:locale" content="${lang === 'en' ? 'en_US' : 'es_PR'}">
<meta property="og:site_name" content="${SITIO.nombre}">
<meta property="og:title" content="${p.title} · ${SITIO.nombre}">
<meta property="og:description" content="${p.description}">
<meta property="og:image" content="${r}assets/img/logo-vertical.png">
<link rel="stylesheet" href="${r}assets/css/site.css${version('assets/css/site.css')}">
</head>
<body>
${sube(`<a class="saltar" href="#main">${T[lang].saltar}</a>
${nav(p.slug, lang)}
${traducida ? '' : `<p class="aviso-idioma">${T[lang].avisoSinTraducir}</p>\n`}<main id="main">
${portada(p, lang)}
${p.cuerpo({ icono })}
${cierre(p, lang)}
</main>
${pie(lang)}`, lang)}
<script src="${r}assets/js/nav.js${version('assets/js/nav.js')}" defer></script>${p.slug === 'contacto.html' ? `
<script src="${r}assets/js/contacto.js${version('assets/js/contacto.js')}" defer></script>` : ''}
</body>
</html>
`;
}

// ── Escritura ───────────────────────────────────────────────────────────────

const slugs = new Set(paginas.map((p) => p.slug));
let escritas = 0;
const avisos = [];

/* Dos pasadas: primero se arman todas las páginas y se apunta qué fotos usan,
   y solo entonces se puede escribir la línea de créditos —que es la misma en
   las 16— sin listar a nadie que ya no salga en el sitio. */
const armadas = [];
const fotosUsadas = new Set();

/* Las 16 páginas se generan en LOS DOS idiomas siempre. La que no tenga
   traducción sale con el texto en español y el aviso arriba: así el menú en
   inglés nunca lleva a un 404 y se puede ir traduciendo de una en una. */
for (const lang of IDIOMAS) {
for (const original of paginas) {
  const traducida = lang === PREDETERMINADO || Boolean(TRADUCCIONES[original.slug]);
  const p = traducida && lang !== PREDETERMINADO ? TRADUCCIONES[original.slug] : original;
  const html = shell(p, lang, traducida);

  // Enlaces rotos: se detectan aquí y no cuando alguien los pulse.
  for (const m of html.matchAll(/href="([^"#:?]+\.html)"/g)) {
    // El conmutador de idioma apunta a `en/algo.html` o a `../algo.html`: los
    // dos son destinos buenos y no hay que marcarlos como rotos.
    const limpio = m[1].replace(/^(en|\.\.)\//, '');
    if (!slugs.has(limpio)) avisos.push(`${lang}/${p.slug}: enlace a ${m[1]}, que no existe`);
  }

  /* FOTO REPETIDA EN LA MISMA PÁGINA.
     Desde que la portada de las interiores enseña la foto de la página, es
     facilísimo que el cuerpo vuelva a poner la misma y acabe dos veces en la
     misma pantalla. Se avisa al construir, que es cuando se arregla sin que lo
     vea nadie. Se compara por nombre base, así `foto-800` y `foto-1600` cuentan
     como la misma imagen. */
  const vistas = new Map();
  for (const m of html.matchAll(/assets\/img\/([a-z0-9-]+)-(?:800|1600)\.jpg/g)) {
    vistas.set(m[1], (vistas.get(m[1]) ?? 0) + 1);
  }
  for (const [nombre, veces] of vistas) {
    if (veces > 1) avisos.push(`${lang}/${p.slug}: la foto «${nombre}» sale ${veces} veces`);
  }
  for (const nombre of vistas.keys()) fotosUsadas.add(nombre);

  armadas.push([path.join(carpeta(lang), p.slug), html]);
}
}

/* NADIE SIN CRÉDITO.
   Si una foto entra al sitio y no está en la tabla, el build lo dice. Es la
   única forma de que la lista no se quede a medias con el tiempo. */
const nombres = new Set();
for (const foto of [...fotosUsadas].sort()) {
  if (creditos[foto]) nombres.add(creditos[foto]);
  else avisos.push(`la foto «${foto}» no tiene fotógrafo en content/creditos.js`);
}
const linea = [...nombres].sort((a, b) => a.localeCompare(b, 'es')).join(', ');

for (const [rel, html] of armadas) {
  const destino = path.join(OUT, rel);
  fs.mkdirSync(path.dirname(destino), { recursive: true });
  fs.writeFileSync(destino, html.replace('<!--CREDITOS-->', linea), 'utf8');
  escritas++;
}

console.log(`${escritas} páginas escritas en ${OUT} · ${nombres.size} fotógrafos acreditados`);
if (avisos.length) {
  console.log('\nAvisos:');
  for (const a of [...new Set(avisos)]) console.log('  · ' + a);
  process.exitCode = 1;
} else {
  console.log('Sin enlaces rotos.');
}
