'use strict';

/* Sectores, Nosotros y Contacto. */

const sectores = {
  slug: 'sectores.html',
  title: 'Sectores',
  description: 'Cerevelo trabaja con gobierno estatal y federal —programas con fondos federales, auditoría y cumplimiento— y con empresa privada, con fuerte experiencia en logística y transporte.',
  miga: 'Sectores',
  foto: 'gobierno',
  antetitulo: 'Sectores',
  h1: 'Dos mundos con reglas distintas',
  entradilla: 'A una agencia con fondos federales y a una empresa que necesita despachar mañana no se les habla igual, ni se les entrega igual. Hemos trabajado en los dos y sabemos qué cambia.',

  cuerpo: ({ icono }) => `
<section class="seccion">
  <div class="wrap">
    <div class="dos-columnas">
      <div>
        ${icono('edificio')}
        <h2>Gobierno estatal y federal</h2>
        <p>En un programa con fondos federales, el sistema no es solo una
        herramienta de trabajo: es la evidencia. Lo que no está registrado no
        ocurrió, y lo que está mal calculado se convierte en un hallazgo con
        devolución de fondos detrás.</p>
        <ul class="lista-marca">
          <li><strong>Cumplimiento como requisito, no como extra.</strong> Las
          reglas del programa viven dentro del sistema y se validan antes de
          guardar, no en una revisión posterior.</li>
          <li><strong>Trazabilidad completa.</strong> Quién hizo qué, cuándo y con
          qué valores anteriores. Es lo primero que pide un auditor.</li>
          <li><strong>Transmisión a sistemas federales</strong> en el formato que
          exigen, con validación previa para no descubrir el error del otro lado.</li>
          <li><strong>Retención y confidencialidad.</strong> Expedientes cifrados,
          acceso por rol y bitácora de consulta de datos sensibles.</li>
          <li><strong>Procesos de compra.</strong> Sabemos preparar la
          documentación técnica que exige una subasta o una propuesta formal.</li>
        </ul>
        <p><a href="proyecto-sephas.html">Vea SEPHAS, nuestra plataforma para vivienda pública →</a></p>
      </div>
      <div>
        <figure class="figura">
          <img src="assets/img/parlamento-800.jpg" alt="Hemiciclo con escaños vacíos" width="800" height="533" loading="lazy">
        </figure>
      </div>
    </div>
  </div>
</section>

<section class="seccion seccion--alt">
  <div class="wrap">
    <div class="dos-columnas dos-columnas--invertido">
      <figure class="figura">
        <img src="assets/img/privada-800.jpg" alt="Torres de oficinas vistas desde abajo" width="800" height="533" loading="lazy">
      </figure>
      <div>
        ${icono('maletin')}
        <h2>Empresa privada</h2>
        <p>Aquí la vara es otra: lo que se mide es si la operación va más rápido,
        si cuesta menos o si deja de perderse dinero por el camino. Los proyectos
        son más cortos y las decisiones se toman en la misma reunión.</p>
        <ul class="lista-marca">
          <li><strong>Sistemas que sostienen la operación diaria</strong>, no
          informes bonitos para el final del mes.</li>
          <li><strong>Integración con lo que ya tiene.</strong> Nadie va a botar su
          sistema de contabilidad porque llegamos nosotros.</li>
          <li><strong>Automatización de lo repetitivo</strong>, que suele ser donde
          está el ahorro grande y menos gente mira.</li>
          <li><strong>Soporte continuo</strong> para quien no quiere montar un
          departamento de sistemas.</li>
        </ul>
      </div>
    </div>
  </div>
</section>

<section class="seccion">
  <div class="wrap">
    <div class="dos-columnas">
      <div>
        <span class="antetitulo">Integraciones</span>
        <h2>Que la contabilidad cuadre sin teclearla dos veces</h2>
        <p>Tenemos mucha práctica conectando el sistema que genera el trabajo
        —entregas, contratos, casos, facturación— con el sistema de contabilidad.
        Es de las integraciones que más se piden y de las que peor salen cuando se
        hacen a la ligera: aquí el éxito no es «los datos pasaron», es que
        <strong>los totales cuadran</strong> con lo que ya estaba registrado.</p>
        <ul class="lista-marca">
          <li><strong>En las dos direcciones.</strong> Facturas, cobros y asientos
          que salen; catálogo de cuentas, clientes y suplidores que entran.</li>
          <li><strong>Con conciliación.</strong> Cada envío se cuadra contra lo que
          contestó el otro lado, y lo que no cuadra se reporta, no se redondea.</li>
          <li><strong>Con bitácora.</strong> Qué se mandó, cuándo y qué contestó el
          sistema receptor. Un contralor no acepta «se perdió un asiento».</li>
          <li><strong>Sin doble teclado.</strong> El que factura deja de copiar a
          mano lo que ya escribió otro.</li>
        </ul>
        <p><a href="datos-e-informes.html">Ver el servicio de datos e integración →</a></p>
      </div>
      <figure class="figura">
        <img src="assets/img/contabilidad-800.jpg" alt="Formularios de contabilidad, calculadora y notas sobre un escritorio" width="800" height="533" loading="lazy">
      </figure>
    </div>
  </div>
</section>

<section class="franja" style="--foto:url('assets/img/dinero-1600.jpg')">
  <div class="wrap">
    <div class="cabeza-seccion">
      <span class="antetitulo">Especialidad</span>
      <h2>Logística y transporte</h2>
      <p>Es donde más hemos construido en el sector privado, y donde mejor se nota
      la diferencia entre un sistema hecho por quien conoce la operación y uno
      hecho de oídas.</p>
    </div>
    <div class="rejilla rejilla--3">
      <div class="tarjeta">
        <h3>Despacho y rutas</h3>
        <p>Asignación de trabajo a conductores, ordenamiento de paradas y visibilidad
        de qué se está moviendo ahora mismo. Con las excepciones del día real: el
        cliente que no estaba, la dirección que no existe, la entrega que se
        reprograma.</p>
      </div>
      <div class="tarjeta">
        <h3>La app del conductor</h3>
        <p>Aplicación móvil que <strong>funciona sin señal</strong>: captura de
        firma, foto y prueba de entrega en el sitio, y sincronización cuando vuelve
        la cobertura. En la calle no se puede esperar a tener internet.</p>
      </div>
      <div class="tarjeta">
        <h3>Liquidación y evidencia</h3>
        <p>Cierre por conductor y por ruta, prueba de entrega archivada y disponible
        cuando el cliente reclama, e integración con facturación para que nadie
        vuelva a teclear lo mismo.</p>
      </div>
    </div>
    <p style="margin-top:28px"><a href="contacto.html" class="boton">Hablemos de su operación</a></p>
  </div>
</section>
`,
};

const nosotros = {
  slug: 'nosotros.html',
  title: 'Nosotros',
  description: 'Cerevelo se fundó en 2024 en Puerto Rico; sus directivos llevan 25 años construyendo sistemas para gobierno y empresa privada.',
  miga: 'Nosotros',
  foto: 'equipo',
  antetitulo: 'La firma',
  h1: 'Nuevos de nombre, no de oficio',
  entradilla: 'Cerevelo se fundó en 2024. Sus directivos llevan veinticinco años construyendo, sosteniendo y rescatando sistemas en Puerto Rico. La firma es joven a propósito; la experiencia detrás, no.',

  cuerpo: () => `
<section class="seccion">
  <div class="wrap">
    <div class="dos-columnas">
      <div>
        <h2>Por qué existimos</h2>
        <p>Después de veinticinco años en la industria uno aprende dónde se pierden
        los proyectos: en la distancia entre quien decide y quien construye, en los
        requisitos que nadie validó con el que hace el trabajo, y en el proveedor que
        entrega y desaparece.</p>
        <p>Cerevelo se fundó para trabajar sin esa distancia. Equipos pequeños,
        contacto directo, y una sola firma responsable de punta a punta: del análisis
        al servidor donde corre y a la llamada cuando algo falla.</p>

        <h2 style="margin-top:1.6em">Cómo nos gusta trabajar</h2>
        <ul class="lista-marca">
          <li><strong>Decimos que no.</strong> Si lo que pide no le va a resolver el
          problema, se lo decimos antes de cobrarlo. Un proyecto que nace torcido
          cuesta más caro a los dos.</li>
          <li><strong>Entregamos por partes.</strong> Cada pocas semanas hay algo que
          se puede abrir y usar. Nada de seis meses de silencio.</li>
          <li><strong>Escribimos por qué.</strong> Cada decisión de peso queda
          documentada con su razón. Es lo que permite que otro —o nosotros mismos dos
          años después— entienda sin adivinar.</li>
          <li><strong>No secuestramos a nadie.</strong> El código, los datos y la
          documentación son del cliente. Si un día quiere irse, puede.</li>
          <li><strong>Probamos antes de decir que está.</strong> «Funciona en mi
          máquina» no es una entrega.</li>
        </ul>
      </div>
      <div>
        <figure class="figura">
          <img src="assets/img/nosotros-800.jpg" alt="Escritorio de trabajo con computadora y plantas" width="800" height="533" loading="lazy">
        </figure>
        <div class="tarjeta" style="margin-top:24px">
          <h3>En números</h3>
          <div class="cifras" style="grid-template-columns:1fr 1fr; text-align:left">
            <div class="cifra"><b style="color:var(--navy-700)">25</b><span style="color:var(--muted)">años de experiencia de sus directivos</span></div>
            <div class="cifra"><b style="color:var(--navy-700)">2024</b><span style="color:var(--muted)">año de fundación</span></div>
            <div class="cifra"><b style="color:var(--navy-700)">3</b><span style="color:var(--muted)">plataformas propias en producción</span></div>
            <div class="cifra"><b style="color:var(--navy-700)">7</b><span style="color:var(--muted)">servicios bajo un solo responsable</span></div>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

<section class="franja" style="--foto:url('assets/img/codigo-1600.jpg')">
  <div class="wrap">
    <div class="cabeza-seccion">
      <span class="antetitulo">Cómo construimos</span>
      <h2>Con inteligencia artificial dentro del taller</h2>
      <p>No solo la vendemos: la usamos todos los días para construir. Nuestro
      equipo desarrolla con asistentes de IA y revisión automatizada de código, y
      eso se nota en dos sitios que al cliente le importan.</p>
    </div>
    <div class="rejilla rejilla--3">
      <div class="tarjeta">
        <h3>Más rápido</h3>
        <p>Lo repetitivo —pruebas, documentación, la quinta pantalla parecida a las
        otras cuatro— deja de consumir semanas. El tiempo se va donde hace falta
        pensar.</p>
      </div>
      <div class="tarjeta">
        <h3>Con menos defectos</h3>
        <p>Cada cambio pasa por revisión automatizada que busca errores, huecos de
        seguridad y casos no considerados, antes de que lo vea una persona.</p>
      </div>
      <div class="tarjeta">
        <h3>Y se nota en el precio</h3>
        <p>Un equipo pequeño que entrega como uno grande cuesta lo que cuesta un
        equipo pequeño. Ese ahorro no se lo quedamos entero.</p>
      </div>
    </div>
  </div>
</section>

<section class="seccion">
  <div class="wrap">
    <div class="cabeza-seccion">
      <span class="antetitulo">De dónde venimos</span>
      <h2>Veinticinco años, varios sectores</h2>
      <p>La experiencia de los directivos de Cerevelo abarca sistemas en producción
      en ámbitos que exigen cosas distintas, y esa mezcla es justo lo que permite
      reconocer un problema conocido con ropa nueva.</p>
    </div>
    <div class="rejilla rejilla--4">
      <div class="tarjeta">
        <h3>Gobierno</h3>
        <p>Programas estatales y con fondos federales, cumplimiento y auditoría.</p>
      </div>
      <div class="tarjeta">
        <h3>Logística</h3>
        <p>Despacho, transporte, entregas y liquidación en operación diaria.</p>
      </div>
      <div class="tarjeta">
        <h3>Bienes raíces</h3>
        <p>Tasación, comparables y manejo de propiedades.</p>
      </div>
      <div class="tarjeta">
        <h3>Servicios y comercio</h3>
        <p>Operaciones que crecieron más rápido que sus sistemas.</p>
      </div>
    </div>
  </div>
</section>
`,
};

const contacto = {
  slug: 'contacto.html',
  title: 'Contacto',
  description: 'Hable con Cerevelo: consultoría en sistemas de información, desarrollo de software, infraestructura, seguridad y soporte desde Puerto Rico.',
  miga: 'Contacto',
  foto: 'contacto',
  antetitulo: 'Contacto',
  h1: 'Cuéntenos qué tiene entre manos',
  entradilla: 'La primera conversación es para entender el problema, no para venderle nada. Si podemos ayudar, se lo decimos con un alcance y un estimado. Si no, también.',
  cierre: false,

  cuerpo: ({ icono }) => `
<section class="seccion">
  <div class="wrap">
    <div class="dos-columnas">
      <div>
        <h2>Escríbanos</h2>
        <p>Mientras más concreto sea, más útil será la respuesta: qué hace hoy, qué
        le duele y para cuándo lo necesita.</p>

        <!-- EL ENVÍO REAL LO HACE contacto.php, EN EL MISMO HOSTING.
             «data-endpoint» le dice al guion a dónde mandar el POST; el guion
             enseña en pantalla si llegó o si falló. El atributo «action» con
             mailto: se queda como red de seguridad: si el visitante navega sin
             JavaScript, el botón al menos le abre su programa de correo con el
             mensaje escrito en vez de no hacer nada.

             Si algún día el sitio se muda a un hosting sin PHP, basta con
             cambiar esta dirección por la del servicio que lo sustituya. -->
        <form class="formulario" id="formulario-contacto"
              action="mailto:info@cerevelo.com" method="post" enctype="text/plain"
              data-endpoint="contacto.php">
          <!-- Trampa para robots: un campo que ninguna persona ve ni puede
               enfocar. El robot lo llena porque llena todo lo que encuentra, y
               ahí es donde se delata. Vale más que un captcha y no le pide nada
               al visitante de verdad. -->
          <div class="trampa" aria-hidden="true">
            <label for="apellido2">No llene este campo</label>
            <input id="apellido2" name="Apellido2" type="text" tabindex="-1" autocomplete="off">
          </div>
          <div class="campo--doble">
            <div class="campo">
              <label for="nombre">Nombre</label>
              <input id="nombre" name="Nombre" type="text" autocomplete="name" required>
            </div>
            <div class="campo">
              <label for="organizacion">Organización</label>
              <input id="organizacion" name="Organizacion" type="text" autocomplete="organization">
            </div>
          </div>
          <div class="campo--doble">
            <div class="campo">
              <label for="correo">Correo electrónico</label>
              <input id="correo" name="Correo" type="email" autocomplete="email" required>
            </div>
            <div class="campo">
              <label for="telefono">Teléfono</label>
              <input id="telefono" name="Telefono" type="tel" autocomplete="tel">
            </div>
          </div>
          <div class="campo">
            <label for="tema">¿De qué se trata?</label>
            <select id="tema" name="Tema">
              <option>Desarrollo de software</option>
              <option>Inteligencia artificial</option>
              <option>Análisis de procesos</option>
              <option>Infraestructura y nube</option>
              <option>Ciberseguridad</option>
              <option>Mesa de ayuda</option>
              <option>Datos e informes</option>
              <option>Logística y transporte</option>
              <option>Todavía no lo tengo claro</option>
            </select>
          </div>
          <div class="campo">
            <label for="mensaje">Cuéntenos</label>
            <textarea id="mensaje" name="Mensaje" required placeholder="Qué necesita, qué usa hoy y para cuándo."></textarea>
            <span class="ayuda">Si prefiere, escríbanos directamente a
            <a href="mailto:info@cerevelo.com">info@cerevelo.com</a>.</span>
          </div>
          <div>
            <button class="boton" type="submit">Enviar mensaje</button>
          </div>
        </form>
      </div>

      <div>
        <div class="tarjeta">
          <h3>Datos de contacto</h3>
          <ul class="datos-contacto">
            <li>
              ${icono('correo')}
              <span>
                <b>Correo</b>
                <span><a href="mailto:info@cerevelo.com">info@cerevelo.com</a></span>
              </span>
            </li>
            <li>
              ${icono('mapa')}
              <span>
                <b>Dónde estamos</b>
                <span>HS-21 Av. Gregorio Ledesma<br>Toa Baja, Puerto Rico</span>
              </span>
            </li>
            <li>
              ${icono('reloj')}
              <span>
                <b>Horario</b>
                <span>Lunes a viernes, 8:00 a. m. – 5:00 p. m. (AST)</span>
              </span>
            </li>
          </ul>
        </div>

        <div class="tarjeta" style="margin-top:24px">
          <h3>Qué pasa después</h3>
          <div class="pasos" style="gap:18px">
            <div class="paso">
              <h3 style="font-size:1.02rem">Contestamos</h3>
              <p>En un día laborable, con preguntas si hacen falta.</p>
            </div>
            <div class="paso">
              <h3 style="font-size:1.02rem">Conversamos</h3>
              <p>Una reunión corta para entender el problema de verdad.</p>
            </div>
            <div class="paso">
              <h3 style="font-size:1.02rem">Le proponemos</h3>
              <p>Alcance, alternativas y estimado por escrito. Sin compromiso.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>
`,
};

module.exports = [sectores, nosotros, contacto];
