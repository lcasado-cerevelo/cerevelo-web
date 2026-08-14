'use strict';

/* ============================================================================
   El sitio en dos idiomas.

   ESTRUCTURA. El español se queda en la raíz (`/servicios.html`) y el inglés
   cuelga de `/en/` (`/en/servicios.html`). Se elige así y no al revés porque
   las direcciones que ya circulan son las de la raíz: cambiarlas rompería lo
   que alguien tenga guardado o enlazado.

   TRADUCCIÓN PARCIAL, SITIO ENTERO. Las 16 páginas se generan SIEMPRE en los
   dos idiomas. Si una todavía no tiene traducción, la versión inglesa sale con
   el texto en español y un aviso arriba explicándolo. Es preferible a que el
   menú lleve a un 404, y permite ir traduciendo de una en una sin dejar el
   sitio a medias en ningún momento.

   PROFUNDIDAD. Las páginas en inglés viven un nivel más abajo, así que todo
   enlace o recurso relativo necesita `../` delante. Lo resuelve `pre()`; si se
   olvida en un sitio, la página en inglés carga sin hoja de estilo.
   ========================================================================== */

const IDIOMAS = ['es', 'en'];
const PREDETERMINADO = 'es';

/** Prefijo para subir a la raíz del sitio desde una página de este idioma. */
const pre = (lang) => (lang === PREDETERMINADO ? '' : '../');

/** Carpeta de salida de cada idioma. */
const carpeta = (lang) => (lang === PREDETERMINADO ? '.' : lang);

// ── Cadenas del armazón ─────────────────────────────────────────────────────
// Todo lo que no vive en el contenido de las páginas: menú, pie, avisos.
const T = {
  es: {
    saltar: 'Saltar al contenido',
    menu: 'Menú',
    menuAria: 'Principal',
    inicio: 'Inicio',
    servicios: 'Servicios',
    proyectos: 'Proyectos',
    sectores: 'Sectores',
    nosotros: 'Nosotros',
    hablemos: 'Hablemos',
    verServicios: 'Ver servicios',
    verProyectos: 'Ver proyectos',
    otroIdioma: 'English',
    cambiarA: 'View this page in English',
    pieResumen: `Consultoría en sistemas de información para el gobierno y la empresa
      privada, desde Puerto Rico. Desarrollo de software a la medida y todo lo que
      hace falta alrededor para que funcione.`,
    pieServicios: 'Servicios',
    pieCompania: 'Compañía',
    pieContacto: 'Contacto',
    pieNosotros: 'Nosotros',
    pieSectores: 'Sectores',
    pieProyectos: 'Proyectos',
    piePagina: 'Contacto',
    derechos: 'Todos los derechos reservados.',
    hecho: 'Hecho en Puerto Rico.',
    piePrivacidad: 'Privacidad',
    creditos: 'Fotografías de Unsplash:',
    sinTraducir: 'Esta página todavía no está traducida.',
    avisoSinTraducir: 'This page has not been translated yet and is shown in Spanish.',
  },
  en: {
    saltar: 'Skip to content',
    menu: 'Menu',
    menuAria: 'Main',
    inicio: 'Home',
    servicios: 'Services',
    proyectos: 'Projects',
    sectores: 'Sectors',
    nosotros: 'About us',
    hablemos: "Let's talk",
    verServicios: 'View services',
    verProyectos: 'View projects',
    otroIdioma: 'Español',
    cambiarA: 'Ver esta página en español',
    pieResumen: `Information systems consulting for government and private business,
      from Puerto Rico. Custom software development and everything around it that
      makes it work.`,
    pieServicios: 'Services',
    pieCompania: 'Company',
    pieContacto: 'Contact',
    pieNosotros: 'About us',
    pieSectores: 'Sectors',
    pieProyectos: 'Projects',
    piePagina: 'Contact',
    derechos: 'All rights reserved.',
    hecho: 'Made in Puerto Rico.',
    piePrivacidad: 'Privacy',
    creditos: 'Photography from Unsplash:',
    sinTraducir: 'This page is not translated yet.',
    avisoSinTraducir: 'This page has not been translated yet and is shown in Spanish.',
  },
};

// ── Menú de servicios y proyectos, por idioma ───────────────────────────────
const SERVICIOS = {
  es: [
    ['desarrollo-de-software.html', 'Desarrollo de software',   'Sistemas a la medida, del análisis a la operación'],
    ['inteligencia-artificial.html', 'Inteligencia artificial', 'Asistentes, lectura de documentos y automatización'],
    ['analisis-de-procesos.html',   'Análisis de procesos',     'Entender el trabajo antes de automatizarlo'],
    ['infraestructura.html',        'Infraestructura y nube',   'Servidores, redes, respaldo y continuidad'],
    ['ciberseguridad.html',         'Ciberseguridad',           'Protección, cumplimiento y respuesta'],
    ['mesa-de-ayuda.html',          'Mesa de ayuda',            'Soporte al usuario con tiempos acordados'],
    ['datos-e-informes.html',       'Datos e informes',         'Integración, migración y tableros'],
  ],
  en: [
    ['desarrollo-de-software.html', 'Software development',     'Custom systems, from analysis to daily operation'],
    ['inteligencia-artificial.html', 'Artificial intelligence', 'Assistants, document reading and automation'],
    ['analisis-de-procesos.html',   'Process analysis',         'Understanding the work before automating it'],
    ['infraestructura.html',        'Infrastructure and cloud', 'Servers, networks, backup and continuity'],
    ['ciberseguridad.html',         'Cybersecurity',            'Protection, compliance and response'],
    ['mesa-de-ayuda.html',          'Help desk',                'User support with agreed response times'],
    ['datos-e-informes.html',       'Data and reporting',       'Integration, migration and dashboards'],
  ],
};

const PROYECTOS = {
  es: [
    ['proyecto-sephas.html',      'SEPHAS',        'Plataforma de vivienda pública HUD'],
    ['proyecto-teikem.html',      'Teikem',        'Plataforma de logística multi-empresa'],
    ['proyecto-comparables.html', 'ComparablesPR', 'Tasación y comparables de propiedades'],
  ],
  en: [
    ['proyecto-sephas.html',      'SEPHAS',        'HUD public housing platform'],
    ['proyecto-teikem.html',      'Teikem',        'Multi-company logistics platform'],
    ['proyecto-comparables.html', 'ComparablesPR', 'Rental comparables for appraisal'],
  ],
};

module.exports = { IDIOMAS, PREDETERMINADO, pre, carpeta, T, SERVICIOS, PROYECTOS };
