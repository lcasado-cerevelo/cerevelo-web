'use strict';

/* Proyectos. Dos fichas de verdad valen más que veinte logotipos de clientes:
   se puede leer qué problema había, qué se construyó y qué cambió. */

const resumen = {
  slug: 'proyectos.html',
  title: 'Proyectos',
  description: 'Proyectos de Cerevelo: SEPHAS para agencias de vivienda pública bajo requisitos de HUD, Teikem para operación logística, y ComparablesPR, la base de comparables de renta de Puerto Rico para tasadores y planificadores.',
  miga: 'Proyectos',
  foto: 'vivienda',
  antetitulo: 'Proyectos',
  h1: 'Lo que hemos construido',
  entradilla: 'Tres plataformas propias que enseñan mejor que cualquier catálogo cómo trabajamos: sistemas grandes, con reglas complicadas de verdad y usuarios que no pueden permitirse que fallen.',

  cuerpo: () => `
<section class="seccion">
  <div class="wrap">
    <div class="rejilla rejilla--3">
      <a class="tarjeta tarjeta--enlace tarjeta--foto" href="proyecto-sephas.html">
        <img src="assets/img/sephas-800.jpg" alt="Hilera de casas residenciales" width="800" height="533" loading="lazy">
        <div class="cuerpo">
          <h3>SEPHAS</h3>
          <p>Plataforma completa de administración para agencias de vivienda pública
          bajo programas federales de HUD: desde que la familia solicita hasta que
          se le paga al arrendador, con la certificación federal y su transmisión en
          el medio.</p>
          <ul class="etiquetas">
            <li><span class="etiqueta">Gobierno federal</span></li>
            <li><span class="etiqueta">.NET 8</span></li>
            <li><span class="etiqueta">React Native</span></li>
            <li><span class="etiqueta">SQL Server</span></li>
          </ul>
          <span class="mas">Ver el proyecto</span>
        </div>
      </a>
      <a class="tarjeta tarjeta--enlace tarjeta--foto" href="proyecto-comparables.html">
        <img src="assets/img/comparables-800.jpg" alt="Casa de juguete junto a una lupa" width="800" height="533" loading="lazy">
        <div class="cuerpo">
          <h3>ComparablesPR</h3>
          <p>Comparables de <strong>renta</strong> de Puerto Rico, un mercado que no
          estaba digitalizado. Para tasadores, planificadores y corredores: geolocaliza,
          busca por radio y devuelve el resultado en mapa y tabla, sin exponer
          direcciones completas.</p>
          <ul class="etiquetas">
            <li><span class="etiqueta">Empresa privada</span></li>
            <li><span class="etiqueta">Geolocalización</span></li>
            <li><span class="etiqueta">Multi-cliente</span></li>
            <li><span class="etiqueta">Auditoría</span></li>
          </ul>
          <span class="mas">Ver el proyecto</span>
        </div>
      </a>
      <a class="tarjeta tarjeta--enlace tarjeta--foto" href="proyecto-teikem.html">
        <img src="assets/img/carga-maritima-800.jpg" alt="Buque portacontenedores visto desde el aire" width="800" height="533" loading="lazy">
        <div class="cuerpo">
          <h3>Teikem</h3>
          <p>Operación logística completa en una sola plataforma: órdenes, rutas, flota,
          almacén, cross-docking, app del conductor que funciona sin señal, prueba de
          entrega, cobro en la puerta y liquidación.</p>
          <ul class="etiquetas">
            <li><span class="etiqueta">Empresa privada</span></li>
            <li><span class="etiqueta">Sin conexión</span></li>
            <li><span class="etiqueta">13 módulos</span></li>
            <li><span class="etiqueta">Web y móvil</span></li>
          </ul>
          <span class="mas">Ver el proyecto</span>
        </div>
      </a>
    </div>
  </div>
</section>

<section class="franja" style="--foto:url('assets/img/redes-1600.jpg')">
  <div class="wrap">
    <div class="cabeza-seccion">
      <span class="antetitulo">Además</span>
      <h2>Otros trabajos</h2>
      <p>No todo lo que hacemos es una plataforma con nombre propio. Buena parte del
      trabajo es menos vistoso y igual de necesario.</p>
    </div>
    <div class="rejilla rejilla--3">
      <div class="tarjeta">
        <h3>Automatización e inteligencia artificial</h3>
        <p>Lectura de documentos, clasificación de casos y borradores que un humano
        revisa antes de que salgan. Dentro del sistema que ya usan, no en una
        herramienta aparte.</p>
      </div>
      <div class="tarjeta">
        <h3>Integraciones y migraciones</h3>
        <p>Conectar sistemas que no se hablaban y mudar años de historial de un
        sistema viejo a uno nuevo, cuadrando los totales de las dos puntas.</p>
      </div>
      <div class="tarjeta">
        <h3>Soporte e infraestructura</h3>
        <p>Administración de servidores y nube, respaldo, seguridad y mesa de ayuda
        para organizaciones que no tienen —ni quieren tener— un departamento de
        sistemas propio.</p>
      </div>
    </div>
  </div>
</section>
`,
};

const sephas = {
  slug: 'proyecto-sephas.html',
  title: 'SEPHAS',
  description: 'SEPHAS: plataforma de administración para agencias de vivienda pública bajo programas de HUD. Admisiones, HUD-50058, inspecciones, contratos HAP, contabilidad y portales.',
  miga: '<a href="proyectos.html">Proyectos</a><span>/</span>SEPHAS',
  foto: 'sephas',
  antetitulo: 'Proyecto',
  h1: 'SEPHAS, la vivienda pública de punta a punta',
  entradilla: 'Una plataforma para que una agencia de vivienda pública administre sus programas federales completos: desde que una familia solicita hasta que se le paga al arrendador, con la certificación de HUD y su transmisión en el medio.',

  cuerpo: () => `
<section class="seccion">
  <div class="wrap">
    <dl class="ficha">
      <div><dt>Sector</dt><dd>Gobierno · fondos federales (HUD)</dd></div>
      <div><dt>Alcance</dt><dd>Plataforma completa, web y móvil</dd></div>
      <div><dt>Estado</dt><dd>En producción y en evolución</dd></div>
      <div><dt>Sitio</dt><dd><a href="https://sephas.net" rel="noopener">sephas.net</a></dd></div>
    </dl>
  </div>
</section>

<section class="seccion">
  <div class="wrap">
    <div class="dos-columnas">
      <div>
        <h2>El problema</h2>
        <p>Una agencia de vivienda pública administra dinero federal con reglas que
        no admiten interpretación libre: quién es elegible, cómo se calcula la renta
        de cada familia, cada cuánto hay que reexaminar el caso, qué se transmite al
        sistema federal y en qué formato. Equivocarse en un campo no es un error de
        pantalla: es un hallazgo de auditoría, y a veces dinero que hay que
        devolver.</p>
        <p>La mayoría de esas agencias trabaja con sistemas viejos que cubren una
        parte del proceso, y el resto se sostiene con hojas de cálculo, expedientes
        de papel y la memoria de quien lleva veinte años ahí.</p>

        <h2 style="margin-top:1.6em">Lo que construimos</h2>
        <p>Un sistema que cubre el ciclo entero y que sabe las reglas, en vez de
        confiar en que el técnico se las sepa:</p>
        <ul class="lista-marca">
          <li><strong>Admisiones y lista de espera.</strong> Solicitud en línea,
          preferencias, sorteos y citas.</li>
          <li><strong>Certificación HUD-50058.</strong> El formulario federal
          completo, con sus cálculos, sus reglas de validación y la generación del
          archivo de transmisión.</li>
          <li><strong>Inspecciones.</strong> Con aplicación móvil que funciona sin
          señal: el inspector captura en el sitio y se sincroniza al volver.</li>
          <li><strong>Contratos y pagos.</strong> Contrato de asistencia con el
          arrendador, registro de pagos y la contabilidad que exige el programa.</li>
          <li><strong>Portales.</strong> El ciudadano solicita, sube documentos y ve
          su caso; el arrendador ve sus unidades y sus pagos.</li>
          <li><strong>Documentos y comunicaciones.</strong> Expediente cifrado,
          cartas y notificaciones por correo, texto y notificación al móvil.</li>
        </ul>
      </div>
      <div>
        <figure class="figura">
          <img src="assets/img/vivienda-800.jpg" alt="Edificio de apartamentos con balcones" width="800" height="533" loading="lazy">
        </figure>
        <div class="tarjeta" style="margin-top:24px">
          <h3>Decisiones que marcaron el proyecto</h3>
          <ul class="lista-marca">
            <li>Los números de seguro social se guardan cifrados, y se pueden buscar
            sin descifrarlos.</li>
            <li>La inspección funciona sin conexión: en el campo no siempre hay
            señal, y esperar a tenerla no es una opción.</li>
            <li>Cada decisión de peso queda escrita con su razón, dentro del propio
            código, para quien venga detrás.</li>
            <li>Las reglas federales viven en catálogos versionados: cuando HUD
            cambia una, se actualiza el dato, no el programa.</li>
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
        <span class="antetitulo">Inteligencia artificial</span>
        <h2>Donde la IA quita trabajo de verdad</h2>
        <p>En una agencia entran cientos de documentos al mes —evidencias de
        ingreso, identificaciones, contratos— y alguien tiene que abrirlos,
        entender qué son y adjuntarlos al expediente correcto. Es exactamente el
        tipo de tarea que la IA hace bien y que a una persona le consume el día.</p>
        <ul class="lista-marca">
          <li>Lectura y clasificación de documentos que llegan por el portal.</li>
          <li>Asistente de ayuda dentro de la aplicación, que contesta con el manual
          del sistema y las reglas del programa.</li>
          <li>Señalamiento de casos que merecen una segunda mirada antes de
          transmitirse a la agencia federal.</li>
        </ul>
        <p>En todos los casos la decisión se queda donde estaba: el sistema propone
        y el técnico confirma.</p>
      </div>
      <div>
        <h3>Tecnología</h3>
        <ul class="etiquetas">
          <li><span class="etiqueta">.NET 8</span></li>
          <li><span class="etiqueta">SQL Server</span></li>
          <li><span class="etiqueta">React Native / Expo</span></li>
          <li><span class="etiqueta">Azure</span></li>
          <li><span class="etiqueta">Cifrado AES-256</span></li>
          <li><span class="etiqueta">Modo sin conexión</span></li>
          <li><span class="etiqueta">Notificaciones push</span></li>
          <li><span class="etiqueta">Generación de PDF</span></li>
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
  description: 'ComparablesPR: comparables de renta de Puerto Rico, un mercado que no estaba digitalizado. Para tasadores, planificadores y corredores, con geolocalización, búsqueda por radio y bitácora de cada consulta.',
  miga: '<a href="proyectos.html">Proyectos</a><span>/</span>ComparablesPR',
  foto: 'comparables-detalle',
  antetitulo: 'Proyecto',
  h1: 'ComparablesPR, el mercado de renta que nadie tenía documentado',
  entradilla: 'De las ventas queda rastro; de los alquileres, casi ninguno. ComparablesPR se dedica solo a comparables de renta y cubre el mercado de Puerto Rico, que hasta ahora no existía digitalizado en ninguna parte.',

  cuerpo: () => `
<section class="seccion">
  <div class="wrap">
    <dl class="ficha">
      <div><dt>Sector</dt><dd>Tasación, planificación y bienes raíces</dd></div>
      <div><dt>Alcance</dt><dd>Solo renta · API, aplicación y captura de datos</dd></div>
      <div><dt>Sitio</dt><dd><a href="https://comparablespr.net" rel="noopener">comparablespr.net</a></dd></div>
    </dl>
  </div>
</section>

<section class="seccion">
  <div class="wrap">
    <div class="dos-columnas">
      <div>
        <h2>El problema</h2>
        <p>De una venta queda rastro. De un alquiler no queda casi nada: la renta a
        la que se cerró un apartamento no se registra en ningún sitio consultable, y
        lo que circula son anuncios —lo que se pidió, no lo que se pagó—, dispersos,
        sin verificar y borrados en cuanto se alquila.</p>
        <p>Así que el comparable de renta se sustentaba con lo que cada quien tuviera
        a mano: llamadas, hojas de cálculo de años anteriores y la memoria del que
        lleva tiempo en el mercado. Para todo Puerto Rico no había una fuente
        digitalizada que cubriera el asunto.</p>
        <p>Y no le hace falta solo al corredor. Le hace falta al <strong>tasador</strong>,
        que tiene que sustentar un valor por el enfoque de ingreso y responder a quien
        revise su informe. Y le hace falta al <strong>planificador</strong>, que estudia
        asequibilidad, desplazamiento o el efecto de un proyecto sobre los alquileres
        de un sector, y que hasta ahora trabajaba con datos censales de hace años.</p>

        <h2 style="margin-top:1.6em">Lo que construimos</h2>
        <ul class="lista-marca">
          <li><strong>Una base dedicada a la renta, y solo a la renta.</strong> No es
          un buscador de ventas con un filtro añadido: lo que se captura, se verifica
          y se compara está pensado para alquiler.</li>
          <li><strong>Geolocalización de la propiedad sujeto</strong> por dirección,
          por coordenadas o marcándola en el mapa.</li>
          <li><strong>Búsqueda por radio</strong> configurable, con filtros por
          características como cantidad de cuartos.</li>
          <li><strong>Resultado en mapa y tabla</strong>, listo para el informe.</li>
          <li><strong>Sin exponer la dirección completa</strong> de los comparables:
          se muestra lo necesario para sustentar, no más.</li>
          <li><strong>Registro de cada búsqueda</strong> para auditoría: quién
          buscó, qué buscó y cuándo.</li>
          <li><strong>Varios clientes en la misma plataforma</strong>, cada uno con
          sus datos separados y sus roles de usuario.</li>
        </ul>
      </div>
      <div>
        <figure class="figura">
          <img src="assets/img/comparables-800.jpg" alt="Casa de juguete junto a una lupa sobre fondo turquesa" width="800" height="533" loading="lazy">
        </figure>
        <div class="tarjeta" style="margin-top:24px">
          <h3>Lo interesante del caso</h3>
          <p>En casi todos los proyectos el sistema ordena información que ya existe.
          Aquí buena parte del trabajo es <strong>que la información exista</strong>:
          levantar, registro a registro, un mercado del que nadie llevaba cuenta.</p>
          <p>Lo demás es lo de siempre con datos de la calle: la misma dirección
          escrita de quince maneras, la misma propiedad repetida en dos fuentes, y la
          geocodificación con caché para no pagar dos veces por la misma consulta.</p>
        </div>
      </div>
    </div>
  </div>
</section>

<!-- Cierra como las demás páginas de proyecto: un bloque de fondo con el asunto
     técnico de fondo a la izquierda y la pila a la derecha. -->
<section class="franja" style="--foto:url('assets/img/ciudad-1600.jpg')">
  <div class="wrap">
    <div class="dos-columnas">
      <div>
        <span class="antetitulo">Lo que lo hace difícil</span>
        <h2>Un comparable tiene que poder defenderse</h2>
        <p>El valor de esta base no está en tener muchos registros: está en que cada
        uno aguante si lo cuestionan. Por eso el dato carga de dónde salió y cuándo se
        recogió, y cada consulta queda en bitácora —quién buscó, qué buscó y cuándo—.
        Cuando un revisor pregunta de dónde sale ese número, la respuesta existe.</p>
        <p>Y hay una tensión que resolver: <strong>sustentar sin exponer</strong>. Se
        enseña lo justo para justificar el valor —zona, características, renta— y no
        la dirección completa de la casa de un tercero. La privacidad de quien alquila
        no es el precio de un informe.</p>
      </div>
      <div>
        <h3>Tecnología</h3>
        <ul class="etiquetas">
          <li><span class="etiqueta">.NET 8</span></li>
          <li><span class="etiqueta">SQL Server</span></li>
          <li><span class="etiqueta">React Native / Expo</span></li>
          <li><span class="etiqueta">Geocodificación con caché</span></li>
          <li><span class="etiqueta">Normalización de direcciones</span></li>
          <li><span class="etiqueta">Multi-cliente</span></li>
          <li><span class="etiqueta">Roles y permisos</span></li>
          <li><span class="etiqueta">Bitácora de auditoría</span></li>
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
  description: 'Teikem: plataforma de logística multi-empresa — transporte, flota, almacenes, cross-docking, inventario por lote, app de conductores sin conexión, prueba de entrega, COD, facturación y liquidación.',
  miga: '<a href="proyectos.html">Proyectos</a><span>/</span>Teikem',
  foto: 'flota-camiones',
  antetitulo: 'Proyecto',
  h1: 'Teikem, la operación logística completa',
  entradilla: 'Una plataforma multi-empresa para operadores de logística: trece módulos que van desde que el cliente pide una recogida hasta que se factura, se liquida al chofer y se remesa el dinero cobrado en la puerta.',

  cuerpo: () => `
<section class="seccion">
  <div class="wrap">
    <dl class="ficha">
      <div><dt>Sector</dt><dd>Empresa privada · logística y transporte</dd></div>
      <div><dt>Alcance</dt><dd>13 módulos, web y móvil, multi-empresa</dd></div>
      <div><dt>Modalidad</dt><dd>Plataforma propietaria, desarrollo a la medida</dd></div>
      <div><dt>Sitio</dt><dd><a href="https://cerevelo.com/teikem" rel="noopener">cerevelo.com/teikem</a></dd></div>
    </dl>
  </div>
</section>

<section class="seccion">
  <div class="wrap">
    <div class="dos-columnas">
      <div>
        <h2>El problema</h2>
        <p>Un operador de logística no hace una sola cosa: recoge, almacena,
        consolida, transporta, entrega, cobra en la puerta y factura. Cada pieza
        suele vivir en un programa distinto —o en ninguno— y el pegamento son
        hojas de cálculo, llamadas y la libreta del despachador.</p>
        <p>Y no hay dos operaciones iguales. Una cobra por recogido y otra por
        entrega; una hace cross-docking y otra almacena; una necesita el ciclo de
        cobro contra entrega y a otra no le hace falta. Un sistema rígido obliga a
        todas a trabajar como la primera que lo estrenó.</p>

        <h2 style="margin-top:1.6em">Lo que construimos</h2>
        <ul class="lista-marca">
          <li><strong>Órdenes, viajes y rutas.</strong> Del pedido del cliente al
          despacho, con planificación de paradas y seguimiento en vivo.</li>
          <li><strong>Flota, choferes y mantenimiento.</strong> Quién conduce qué,
          con qué vigencias y qué le toca de servicio.</li>
          <li><strong>Almacén y cross-docking.</strong> Ubicaciones, movimientos y
          consolidación de carga que solo pasa de muelle a muelle.</li>
          <li><strong>Inventario con trazabilidad por lote y serie</strong>, con la
          genealogía de qué salió de qué.</li>
          <li><strong>App del conductor que funciona sin señal.</strong> La ruta se
          descarga al teléfono y lo que ocurre en la calle se encola y se sincroniza
          al volver la cobertura, sin duplicar nada.</li>
          <li><strong>Prueba de entrega</strong> con firma, fotos y GPS; entrega
          parcial línea por línea y razón tipificada cuando falla.</li>
          <li><strong>Cobro contra entrega</strong> con su ciclo completo hasta la
          remesa del dinero.</li>
          <li><strong>Facturación y liquidación al chofer</strong>, y portal para
          que el cliente vea sus envíos y su evidencia.</li>
        </ul>
      </div>
      <div>
        <figure class="figura">
          <img src="assets/img/almacen-alto-800.jpg" alt="Pasillo de un almacén con estanterías de gran altura" width="800" height="533" loading="lazy">
        </figure>
        <div class="tarjeta" style="margin-top:24px">
          <h3>Decisiones que marcaron el proyecto</h3>
          <ul class="lista-marca">
            <li><strong>El flujo de trabajo es dato, no código.</strong> Cada
            empresa enciende las etapas que usa y define desde cuál se puede
            cancelar. Quien cobra por recogido no opera igual que quien cobra por
            entrega, y ninguna de las dos necesita una versión propia.</li>
            <li><strong>El efectivo se persigue hasta que cuadra.</strong> Lo que el
            chofer cobra en la puerta no se da por bueno al marcarlo entregado: queda
            abierto en su liquidación hasta que se remesa y el total cuadra.</li>
            <li><strong>Mapas abiertos.</strong> OpenStreetMap en vez de un servicio
            por consumo: la operación no depende de una factura que crece con cada
            parada.</li>
            <li><strong>Campos, informes e indicadores propios</strong> por empresa,
            sin tocar el programa.</li>
          </ul>
        </div>
      </div>
    </div>
  </div>
</section>

<!-- Un respiro entre dos bloques largos de texto, y de paso la escala de la
     que se habla: la operación no se acaba en el camión. -->
<section class="mosaico" aria-hidden="true">
  <img src="assets/img/patio-contenedores-800.jpg" alt="" loading="lazy">
  <img src="assets/img/carga-camion-800.jpg" alt="" loading="lazy">
  <img src="assets/img/almacen-800.jpg" alt="" loading="lazy">
  <img src="assets/img/contenedores-800.jpg" alt="" loading="lazy">
</section>

<!-- La foto de la franja se pinta al 13 % de opacidad, como textura. Por eso
     va una con líneas fuertes —el pasillo del almacén— y no una de mar
     abierto: al desvanecerla, lo que no tiene estructura desaparece. -->
<section class="franja" style="--foto:url('assets/img/almacen-pasillo-1600.jpg')">
  <div class="wrap">
    <div class="dos-columnas">
      <div>
        <span class="antetitulo">Lo que lo hace difícil</span>
        <h2>La calle no tiene internet</h2>
        <p>Esto no se usa en una oficina: se usa en un muelle de carga, en el sótano
        de un edificio y en carretera sin cobertura. Un programa que exija conexión
        para registrar una entrega acaba sustituido por una libreta, y la libreta no
        se factura sola.</p>
        <p>Así que el teléfono manda. La ruta del día se descarga entera y todo lo
        que pasa en la calle —firmas, fotos, entregas parciales, cobros— se guarda
        primero en el aparato y espera en una cola local. Cuando vuelve la señal, la
        cola se vacía en el orden en que ocurrió.</p>
        <p>Lo difícil no es guardar: es <strong>reintentar sin duplicar</strong>. Un
        reintento ingenuo cobra dos veces el mismo envío. Cada operación viaja con su
        clave de idempotencia, así que el servidor reconoce lo que ya procesó y
        contesta lo mismo que la primera vez en lugar de crear un gemelo.</p>
      </div>
      <div>
        <h3>Tecnología</h3>
        <ul class="etiquetas">
          <li><span class="etiqueta">.NET 8</span></li>
          <li><span class="etiqueta">EF Core</span></li>
          <li><span class="etiqueta">SQL Server</span></li>
          <li><span class="etiqueta">React Native / Expo</span></li>
          <li><span class="etiqueta">OpenStreetMap</span></li>
          <li><span class="etiqueta">Modo sin conexión</span></li>
          <li><span class="etiqueta">Idempotencia</span></li>
          <li><span class="etiqueta">RBAC y MFA</span></li>
        </ul>
      </div>
    </div>
  </div>
</section>
`,
};

module.exports = [resumen, sephas, teikem, comparables];
