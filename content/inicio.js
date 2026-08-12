'use strict';

/* Portada. Es la única página que la mayoría va a leer entera, así que dice las
   cuatro cosas que importan —qué hacemos, para quién, con quién y con qué
   resultado— y deja el detalle a las páginas de dentro.

   Va cargada de fotografía a propósito: es la página informativa de una
   empresa de servicios, y lo que la gente quiere ver es gente trabajando, no
   iconos vectoriales. */

module.exports = {
  slug: 'index.html',
  title: 'Consultoría en sistemas de información',
  description: 'Cerevelo es una firma de consultoría, desde Puerto Rico, en sistemas de información: desarrollo de software a la medida, inteligencia artificial, infraestructura, ciberseguridad, análisis de procesos y mesa de ayuda, para gobierno y empresa privada.',
  antetitulo: 'Tecnología con propósito',
  h1: 'Sistemas que la gente <span class="destaca">de verdad</span> usa',
  entradilla: 'Consultoría en sistemas de información. Nos especializamos en desarrollo de software a la medida y cubrimos todo lo que hace falta alrededor para que ese software funcione el lunes por la mañana.',
  retrato: ['equipo', 'Equipo de trabajo con computadoras portátiles alrededor de una mesa', 'nosotros'],
  acciones: [
    { href: 'servicios.html', texto: 'Qué hacemos' },
    { href: 'proyectos.html', texto: 'Ver proyectos' },
  ],
  cierre: {
    titulo: '¿Tiene un proyecto o un problema?',
    texto: 'Escríbanos. La primera conversación es para entender qué necesita: si podemos ayudar, se lo decimos; si no, también.',
  },

  cuerpo: ({ icono }) => `
<section class="marquesina" aria-hidden="true">
  <div class="marquesina-pista">
    <span>Desarrollo de software</span><span>Inteligencia artificial</span><span>Infraestructura y nube</span><span>Ciberseguridad</span><span>Mesa de ayuda</span><span>Datos e informes</span><span>Análisis de procesos</span><span>Logística y transporte</span>
    <span>Desarrollo de software</span><span>Inteligencia artificial</span><span>Infraestructura y nube</span><span>Ciberseguridad</span><span>Mesa de ayuda</span><span>Datos e informes</span><span>Análisis de procesos</span><span>Logística y transporte</span>
  </div>
</section>



<section class="seccion seccion--alt">
  <div class="wrap">
    <div class="cabeza-seccion">
      <span class="antetitulo">Servicios</span>
      <h2>Todo el campo de la informática, con una especialidad clara</h2>
      <p>El desarrollo de software es lo que mejor hacemos. Pero un sistema no vive
      solo: necesita dónde correr, quién lo proteja, procesos que tengan sentido y
      alguien que conteste cuando algo falla. Por eso no hay que coordinar cuatro
      proveedores para un solo problema.</p>
    </div>

    <ul class="lista-numerada">
      <li><a class="fila" href="desarrollo-de-software.html">
        <span class="num">01</span>
        <span class="titulo">Desarrollo de software</span>
        <span class="detalle">Sistemas a la medida cuando el programa de caja no cuadra con el trabajo real.</span>
        <span class="flecha" aria-hidden="true">→</span>
        <img class="vista" src="assets/img/desarrollo-800.jpg" alt="" loading="lazy">
      </a></li>
      <li><a class="fila" href="inteligencia-artificial.html">
        <span class="num">02</span>
        <span class="titulo">Inteligencia artificial</span>
        <span class="detalle">Asistentes dentro de su sistema, lectura de documentos y automatización asistida.</span>
        <span class="flecha" aria-hidden="true">→</span>
        <img class="vista" src="assets/img/robot-800.jpg" alt="" loading="lazy">
      </a></li>
      <li><a class="fila" href="analisis-de-procesos.html">
        <span class="num">03</span>
        <span class="titulo">Análisis de procesos</span>
        <span class="detalle">Entender cómo se trabaja hoy antes de automatizar nada.</span>
        <span class="flecha" aria-hidden="true">→</span>
        <img class="vista" src="assets/img/procesos-800.jpg" alt="" loading="lazy">
      </a></li>
      <li><a class="fila" href="infraestructura.html">
        <span class="num">04</span>
        <span class="titulo">Infraestructura y nube</span>
        <span class="detalle">Servidores, redes, respaldo y continuidad. Que encienda, aguante y vuelva.</span>
        <span class="flecha" aria-hidden="true">→</span>
        <img class="vista" src="assets/img/infraestructura-800.jpg" alt="" loading="lazy">
      </a></li>
      <li><a class="fila" href="ciberseguridad.html">
        <span class="num">05</span>
        <span class="titulo">Ciberseguridad</span>
        <span class="detalle">Protección, control de acceso y evidencia para auditoría.</span>
        <span class="flecha" aria-hidden="true">→</span>
        <img class="vista" src="assets/img/seguridad-800.jpg" alt="" loading="lazy">
      </a></li>
      <li><a class="fila" href="mesa-de-ayuda.html">
        <span class="num">06</span>
        <span class="titulo">Mesa de ayuda</span>
        <span class="detalle">Soporte con tiempos acordados y registro que sirve para arreglar la causa.</span>
        <span class="flecha" aria-hidden="true">→</span>
        <img class="vista" src="assets/img/mesa-ayuda-800.jpg" alt="" loading="lazy">
      </a></li>
      <li><a class="fila" href="datos-e-informes.html">
        <span class="num">07</span>
        <span class="titulo">Datos e informes</span>
        <span class="detalle">Integración, migración y tableros que contestan preguntas concretas.</span>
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
        <span class="antetitulo">Inteligencia artificial</span>
        <h2>La usamos en tres sitios, no en el rótulo</h2>
        <p>La IA está en lo que entregamos, en cómo lo construimos y en cómo damos
        servicio. Con dos reglas que no negociamos: la decisión final es de una
        persona, y la información confidencial no sale a pasear.</p>
        <ul class="lista-marca">
          <li><strong>En los productos.</strong> Asistentes que contestan con el
          manual y las reglas del propio cliente, lectura y clasificación de
          documentos, búsqueda por significado sobre reglamentos y expedientes.</li>
          <li><strong>En la programación.</strong> Desarrollamos con asistentes de
          IA y revisión automatizada de código: se entrega más rápido y con menos
          defectos, y ese ahorro se ve en el presupuesto.</li>
          <li><strong>En el servicio.</strong> Clasificación de casos, borradores de
          respuesta y resúmenes que una persona revisa antes de que salgan.</li>
        </ul>
        <p style="margin-top:1.4em"><a href="inteligencia-artificial.html">Cómo la aplicamos →</a></p>
      </div>
      <figure class="figura">
        <img src="assets/img/ia-mano-800.jpg" alt="Mano robótica sobre fondo turquesa" width="800" height="1000" loading="lazy">
      </figure>
    </div>
  </div>
</section>

<section class="seccion">
  <div class="wrap">
    <div class="cabeza-seccion">
      <span class="antetitulo">Sectores</span>
      <h2>Dos mundos con reglas distintas</h2>
      <p>No se le habla igual a una agencia con fondos federales que a una empresa
      que necesita facturar mañana. Hemos trabajado en los dos.</p>
    </div>
    <div class="par">
      <div class="par-foto">
        <img src="assets/img/gobierno-800.jpg" alt="Edificio gubernamental de columnas clásicas" width="800" height="600" loading="lazy">
      </div>
      <div class="par-texto">
        ${icono('edificio')}
        <h3>Gobierno estatal y federal</h3>
        <p>Programas con fondos federales, requisitos de HUD y otras agencias,
        auditorías y rendición de cuentas. Sabemos que un campo mal calculado no es
        un error de pantalla: es un hallazgo.</p>
        <ul class="etiquetas">
          <li><span class="etiqueta">Cumplimiento federal</span></li>
          <li><span class="etiqueta">Auditoría y trazabilidad</span></li>
          <li><span class="etiqueta">Transmisión a sistemas federales</span></li>
        </ul>
      </div>
    </div>
    <div class="par">
      <div class="par-foto">
        <img src="assets/img/logistica-800.jpg" alt="Red de rutas luminosas sobre fondo oscuro" width="800" height="600" loading="lazy">
      </div>
      <div class="par-texto">
        ${icono('maletin')}
        <h3>Empresa privada, con la logística por delante</h3>
        <p>Nuestro terreno más fuerte en el sector privado es la <strong>logística y
        el transporte</strong>: despacho, rutas, seguimiento de entregas, prueba de
        entrega y liquidación al conductor. Un mundo donde el sistema tiene que
        aguantar la calle —y funcionar sin señal—.</p>
        <ul class="etiquetas">
          <li><span class="etiqueta">Logística y transporte</span></li>
          <li><span class="etiqueta">Aplicaciones sin conexión</span></li>
          <li><span class="etiqueta">Integración y automatización</span></li>
        </ul>
        <p style="margin-top:1.2em"><a href="sectores.html">Cómo trabajamos con cada uno →</a></p>
      </div>
    </div>
  </div>
</section>

<section class="banda">
  <img src="assets/img/sephas-1600.jpg" alt="Hilera de casas residenciales" width="1600" height="1067" loading="lazy">
  <div class="wrap">
    <span class="antetitulo">Proyectos</span>
    <h2>Tres plataformas nuestras, en producción</h2>
    <p>Enseñan mejor que un catálogo de servicios cómo trabajamos: sistemas grandes,
    con reglas complicadas de verdad y usuarios que no pueden permitirse que fallen.</p>
  </div>
</section>

<section class="seccion">
  <div class="wrap">
    <div class="rejilla rejilla--3">
      <a class="tarjeta tarjeta--enlace tarjeta--foto" href="proyecto-sephas.html">
        <img src="assets/img/vivienda-800.jpg" alt="Edificio de apartamentos con balcones" width="800" height="500" loading="lazy">
        <div class="cuerpo">
          <h3>SEPHAS</h3>
          <p>Plataforma completa para agencias de vivienda pública: admisiones, lista
          de espera, certificación HUD-50058, inspecciones, contratos, contabilidad y
          portales para el ciudadano y el arrendador.</p>
          <ul class="etiquetas" style="margin-top:16px">
            <li><span class="etiqueta">.NET 8</span></li>
            <li><span class="etiqueta">React Native</span></li>
            <li><span class="etiqueta">HUD</span></li>
          </ul>
          <span class="mas">Ver el proyecto</span>
        </div>
      </a>
      <a class="tarjeta tarjeta--enlace tarjeta--foto" href="proyecto-comparables.html">
        <img src="assets/img/comparables-800.jpg" alt="Casa de juguete junto a una lupa" width="800" height="500" loading="lazy">
        <div class="cuerpo">
          <h3>ComparablesPR</h3>
          <p>Búsqueda de comparables de venta y renta para tasación: geolocaliza la
          propiedad, busca en un radio, filtra y devuelve los comparables en mapa y
          tabla sin exponer direcciones completas.</p>
          <ul class="etiquetas" style="margin-top:16px">
            <li><span class="etiqueta">Geolocalización</span></li>
            <li><span class="etiqueta">Multi-cliente</span></li>
            <li><span class="etiqueta">Auditoría</span></li>
          </ul>
          <span class="mas">Ver el proyecto</span>
        </div>
      </a>
      <a class="tarjeta tarjeta--enlace tarjeta--foto" href="proyecto-teikem.html">
        <img src="assets/img/carga-maritima-800.jpg" alt="Buque portacontenedores visto desde el aire" width="800" height="500" loading="lazy">
        <div class="cuerpo">
          <h3>Teikem</h3>
          <p>Operación logística completa: órdenes, rutas, flota, almacén, cross-docking, app del conductor que funciona sin señal, prueba de entrega, cobro en la puerta y liquidación.</p>
          <ul class="etiquetas" style="margin-top:16px">
            <li><span class="etiqueta">Sin conexión</span></li>
            <li><span class="etiqueta">Web y móvil</span></li>
            <li><span class="etiqueta">13 módulos</span></li>
          </ul>
          <span class="mas">Ver el proyecto</span>
        </div>
      </a>

    </div>
  </div>
</section>

<section class="seccion seccion--alt">
  <div class="wrap">
    <div class="dos-columnas">
      <div>
        <span class="antetitulo">Cómo trabajamos</span>
        <h2>Primero el problema, después la tecnología</h2>
        <p>La mayoría de los proyectos que heredamos no fracasaron por la
        tecnología: fracasaron porque nadie se sentó con quien hace el trabajo.</p>
        <blockquote class="cita" style="margin-top:1.6em">
          Una firma nueva con gente que no lo es: Cerevelo se fundó en 2024 y sus
          directivos llevan veinticinco años construyendo sistemas en Puerto Rico.
          <cite>Lo que nos define</cite>
        </blockquote>
        <p style="margin-top:1.6em"><a href="nosotros.html">Conozca a la firma →</a></p>
      </div>
      <div class="pasos">
        <div class="paso">
          <h3>Entender</h3>
          <p>Entrevistas con quien hace el trabajo, no solo con quien lo dirige. Sale
          un documento con el proceso real y sus excepciones.</p>
        </div>
        <div class="paso">
          <h3>Proponer</h3>
          <p>Alcance, alternativas con su costo y lo que NO vamos a hacer. Por
          escrito y antes de empezar.</p>
        </div>
        <div class="paso">
          <h3>Construir</h3>
          <p>Entregas cortas y verificables. Lo que se entrega, funciona: se prueba
          de punta a punta antes de decir que está.</p>
        </div>
        <div class="paso">
          <h3>Sostener</h3>
          <p>Capacitación, documentación y soporte. Un sistema que nadie sabe operar
          es un sistema que no existe.</p>
        </div>
      </div>
    </div>
  </div>
</section>
`,
};
