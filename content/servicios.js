'use strict';

/* Servicios: la página que los resume y las seis de detalle.
   Cada una contesta lo mismo en el mismo orden —qué es, qué incluye, cómo lo
   hacemos, cuándo llamarnos— porque quien compara proveedores no quiere leer
   seis estructuras distintas. */

const resumen = {
  slug: 'servicios.html',
  title: 'Servicios',
  description: 'Desarrollo de software a la medida, inteligencia artificial, análisis de procesos, infraestructura y nube, ciberseguridad, mesa de ayuda y datos e informes. Consultoría en sistemas de información desde Puerto Rico.',
  miga: 'Servicios',
  foto: 'codigo',
  antetitulo: 'Servicios',
  h1: 'Lo que hacemos, y cómo se conecta',
  entradilla: 'Siete servicios que se venden por separado y casi nunca se necesitan por separado. Un sistema nuevo trae consigo dónde alojarlo, cómo protegerlo, quién lo soporta y qué procesos cambia. Cubrimos las siete puntas para que usted no tenga que coordinar a cuatro proveedores que se echan la culpa entre sí.',

  cuerpo: ({ icono }) => `
<section class="seccion">
  <div class="wrap">
    <div class="rejilla rejilla--2">
      <a class="tarjeta tarjeta--enlace" href="desarrollo-de-software.html">
        ${icono('codigo')}
        <h3>Desarrollo de software</h3>
        <p>Sistemas a la medida cuando el programa de caja no cuadra con el trabajo
        real: aplicaciones web y móviles, integraciones, modernización de sistemas
        viejos y mantenimiento de lo que ya tiene.</p>
        <span class="mas">Ver el servicio</span>
      </a>
      <a class="tarjeta tarjeta--enlace" href="inteligencia-artificial.html">
        ${icono('chispa')}
        <h3>Inteligencia artificial</h3>
        <p>Asistentes dentro de su propio sistema, lectura y clasificación de
        documentos, búsqueda por significado y automatización asistida. Con la
        decisión final siempre en manos de una persona.</p>
        <span class="mas">Ver el servicio</span>
      </a>
      <a class="tarjeta tarjeta--enlace" href="analisis-de-procesos.html">
        ${icono('procesos')}
        <h3>Análisis de procesos</h3>
        <p>Levantamiento de requisitos, documentación del proceso real —el que se
        hace, no el del manual—, rediseño y medición. Antes de comprar o construir
        nada.</p>
        <span class="mas">Ver el servicio</span>
      </a>
      <a class="tarjeta tarjeta--enlace" href="infraestructura.html">
        ${icono('nube')}
        <h3>Infraestructura y nube</h3>
        <p>Servidores, redes, correo, respaldo y recuperación. Migración a la nube
        cuando conviene, y cuando no conviene también se lo decimos.</p>
        <span class="mas">Ver el servicio</span>
      </a>
      <a class="tarjeta tarjeta--enlace" href="ciberseguridad.html">
        ${icono('escudo')}
        <h3>Ciberseguridad</h3>
        <p>Evaluación de riesgos, endurecimiento, control de acceso, cifrado,
        respaldo probado y respuesta a incidentes. Con evidencia para auditoría.</p>
        <span class="mas">Ver el servicio</span>
      </a>
      <a class="tarjeta tarjeta--enlace" href="mesa-de-ayuda.html">
        ${icono('ayuda')}
        <h3>Mesa de ayuda</h3>
        <p>Soporte al usuario final y a los sistemas, con tiempos de respuesta
        acordados y un registro que sirve para arreglar la causa, no el síntoma.</p>
        <span class="mas">Ver el servicio</span>
      </a>
      <a class="tarjeta tarjeta--enlace" href="datos-e-informes.html">
        ${icono('datos')}
        <h3>Datos e informes</h3>
        <p>Integración entre sistemas, migración de datos históricos, limpieza,
        tableros e informes que contestan preguntas de negocio.</p>
        <span class="mas">Ver el servicio</span>
      </a>
    </div>
  </div>
</section>

<section class="seccion seccion--alt">
  <div class="wrap">
    <div class="dos-columnas">
      <div>
        <span class="antetitulo">Cómo contratamos</span>
        <h2>Tres formas, según lo que necesite</h2>
        <p>No todo proyecto se cotiza igual. Lo decimos por adelantado para que
        nadie firme creyendo una cosa distinta.</p>
      </div>
      <div>
        <div class="pasos">
          <div class="paso">
            <h3>Proyecto con alcance cerrado</h3>
            <p>Alcance, entregables y precio definidos. Sirve cuando el problema
            está claro y se puede describir por escrito.</p>
          </div>
          <div class="paso">
            <h3>Servicio continuo</h3>
            <p>Mensualidad por soporte, mantenimiento o administración, con tiempos
            de respuesta acordados y un informe de lo hecho.</p>
          </div>
          <div class="paso">
            <h3>Consultoría por horas</h3>
            <p>Para lo que no se puede cerrar de antemano: una evaluación, una
            segunda opinión, acompañar a su equipo mientras aprende.</p>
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
    miga: `<a href="servicios.html">Servicios</a><span>/</span>${title}`,
    foto,
    antetitulo: 'Servicio',
    h1,
    entradilla,

    cuerpo: () => `
<section class="seccion">
  <div class="wrap">
    <div class="dos-columnas">
      <div>
        ${intro}
        <h3 style="margin-top:1.4em">Cuándo tiene sentido llamarnos</h3>
        <ul class="lista-marca">
${cuandoLlamar.map((x) => `          <li>${x}</li>`).join('\n')}
        </ul>
      </div>
      <div>
        <div class="tarjeta">
          <h3>Qué incluye</h3>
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
      <span class="antetitulo">Cómo lo hacemos</span>
      <h2>El orden importa</h2>
    </div>
    <div class="pasos">
${comoLista.map(([t, d]) => `      <div class="paso">
        <h3>${t}</h3>
        <p>${d}</p>
      </div>`).join('\n')}
    </div>
    ${etiquetas ? `<div style="margin-top:38px">
      <h3>Con qué trabajamos</h3>
      <ul class="etiquetas">
${etiquetas.map((e) => `        <li><span class="etiqueta">${e}</span></li>`).join('\n')}
      </ul>
    </div>` : ''}
  </div>
</section>

<section class="seccion">
  <div class="wrap">
    <div class="cabeza-seccion">
      <h2>También le puede interesar</h2>
    </div>
    <div class="rejilla rejilla--3">
${relacionados.map(([href, t, d]) => `      <a class="tarjeta tarjeta--enlace" href="${href}">
        <h3>${t}</h3>
        <p>${d}</p>
        <span class="mas">Ver</span>
      </a>`).join('\n')}
    </div>
  </div>
</section>
`,
  };
}

const desarrollo = servicio({
  slug: 'desarrollo-de-software.html',
  title: 'Desarrollo de software',
  description: 'Desarrollo de software a la medida desde Puerto Rico: aplicaciones web y móviles, integraciones, modernización de sistemas heredados y mantenimiento.',
  foto: 'desarrollo',
  h1: 'Software hecho para el trabajo que usted hace',
  entradilla: 'Es nuestra especialidad. Construimos sistemas cuando lo que se vende en caja obliga a la organización a trabajar al revés de como funciona.',
  intro: `<p>Un programa comprado resuelve el problema promedio de un mercado promedio. A
      veces con eso basta y se lo diremos. Pero cuando el proceso es el que
      distingue a la organización —o cuando lo impone una regulación que el
      producto de caja no sigue— adaptarlo sale más caro que construirlo.</p>
      <p>Trabajamos con entregas cortas: cada pocas semanas hay algo que se puede
      abrir y usar. Es la única manera honesta de descubrir a tiempo que un
      requisito estaba mal entendido, en vez de descubrirlo al final.</p>`,
  incluye: [
    'Aplicaciones web y móviles (iOS y Android)',
    'API e integraciones entre sistemas que hoy no se hablan',
    'Modernización de sistemas heredados, sin perder el historial',
    'Automatización de tareas manuales y reportes recurrentes',
    'Pruebas, puesta en producción y documentación',
    'Mantenimiento y evolución después de entregado',
  ],
  comoLista: [
    ['Levantamiento', 'Nos sentamos con quien hace el trabajo. Sale un documento con el proceso real, sus excepciones y lo que hoy se resuelve a mano.'],
    ['Diseño y prototipo', 'Pantallas navegables antes de escribir el sistema. Cambiar un prototipo cuesta una tarde; cambiar un sistema cuesta semanas.'],
    ['Construcción por entregas', 'Ciclos cortos con algo funcional al final de cada uno. Usted ve el avance, no un informe del avance.'],
    ['Puesta en producción', 'Migración de datos, capacitación, y acompañamiento las primeras semanas, que es cuando de verdad aparecen los casos raros.'],
    ['Mantenimiento', 'Correcciones, mejoras y cambios de regulación. El sistema sigue vivo porque el trabajo también.'],
  ],
  cuandoLlamar: [
    'El proceso vive en hojas de cálculo que ya nadie controla.',
    'Tiene tres sistemas y los datos se pasan de uno a otro copiando y pegando.',
    'El programa que compró le obliga a llevar un registro paralelo por fuera.',
    'Una regulación cambió y su sistema no da para cumplirla.',
    'Nadie sabe mantener lo que dejó el proveedor anterior.',
  ],
  etiquetas: ['.NET / C#', 'SQL Server', 'React', 'React Native', 'TypeScript', 'Node.js', 'Azure', 'API REST', 'Power BI'],
  relacionados: [
    ['analisis-de-procesos.html', 'Análisis de procesos', 'Antes de construir, entender qué se hace y por qué.'],
    ['datos-e-informes.html', 'Datos e informes', 'Integrar, migrar y sacarle respuestas a lo que ya tiene.'],
    ['proyectos.html', 'Proyectos', 'Dos plataformas nuestras en producción.'],
  ],
});

const procesos = servicio({
  slug: 'analisis-de-procesos.html',
  title: 'Análisis de procesos',
  description: 'Levantamiento y rediseño de procesos: documentar cómo se trabaja de verdad, encontrar dónde se pierde el tiempo y decidir qué automatizar.',
  foto: 'procesos',
  h1: 'Entender el trabajo antes de automatizarlo',
  entradilla: 'Automatizar un proceso malo lo único que consigue es equivocarse más rápido y con más testigos. Primero se entiende, después se decide qué merece un sistema.',
  intro: `<p>Casi siempre hay dos procesos: el del manual y el que la gente hace para
      sacar el trabajo. El segundo es el que importa, y el que nadie ha escrito.
      Nuestro trabajo es escribirlo —con sus excepciones, sus atajos y las razones
      de cada uno— y a partir de ahí decidir qué cambiar.</p>
      <p>A veces la conclusión es que no hace falta un sistema, sino quitar dos
      aprobaciones. Ese resultado también lo entregamos, aunque nos deje sin
      proyecto de desarrollo.</p>`,
  incluye: [
    'Entrevistas y observación con quien ejecuta el proceso',
    'Diagrama del proceso actual, con tiempos y puntos de espera',
    'Inventario de sistemas, hojas y registros paralelos',
    'Propuesta de proceso rediseñado y qué se gana con él',
    'Requisitos funcionales listos para cotizar o construir',
    'Indicadores para saber si el cambio funcionó',
  ],
  comoLista: [
    ['Escuchar', 'Entrevistas con quien hace el trabajo y con quien recibe el resultado. Los dos extremos cuentan cosas distintas.'],
    ['Dibujar', 'El proceso tal como es hoy, con sus vueltas atrás. Verlo dibujado suele bastar para que el problema salte a la vista.'],
    ['Medir', 'Cuántas veces al mes, cuánto tiempo, cuántos errores. Sin números, la mejora es una opinión.'],
    ['Rediseñar', 'Qué se elimina, qué se simplifica y solo entonces qué se automatiza, con su costo estimado.'],
  ],
  cuandoLlamar: [
    'Va a comprar o construir un sistema y quiere saber qué pedirle.',
    'El mismo dato se teclea en tres sitios distintos.',
    'Un trámite tarda semanas y nadie sabe explicar en qué se va el tiempo.',
    'Cada empleado hace la misma tarea de una manera diferente.',
    'Un auditor le señaló un proceso sin controles.',
  ],
  etiquetas: ['Entrevistas', 'Mapeo de procesos', 'BPMN', 'Requisitos funcionales', 'Indicadores', 'Control interno'],
  relacionados: [
    ['desarrollo-de-software.html', 'Desarrollo de software', 'Construir lo que el análisis demostró que hace falta.'],
    ['datos-e-informes.html', 'Datos e informes', 'Medir el proceso con datos, no con impresiones.'],
    ['sectores.html', 'Sectores', 'Cómo cambia esto en gobierno y en empresa privada.'],
  ],
});

const infraestructura = servicio({
  slug: 'infraestructura.html',
  title: 'Infraestructura y nube',
  description: 'Servidores, redes, correo, respaldo y continuidad. Migración a la nube, administración y monitoreo para gobierno y empresa privada, desde Puerto Rico.',
  foto: 'infraestructura',
  h1: 'Que encienda, que aguante y que vuelva',
  entradilla: 'La infraestructura solo se nota cuando falla. Nuestro trabajo es que no se note: que arranque, que soporte la carga real y que se pueda recuperar cuando pase algo.',
  intro: `<p>En Puerto Rico la continuidad no es un capítulo teórico del plan: es un
      huracán, un apagón de tres días y una planta eléctrica que se queda sin
      diésel. Diseñamos pensando en eso —respaldo fuera del edificio, recuperación
      probada y no supuesta, y un plan que quepa en una hoja para cuando no haya
      internet ni para leerlo—.</p>
      <p>La nube no es la respuesta a todo. Para algunas cargas sale más cara y no
      añade nada; para otras es la diferencia entre seguir operando o no. Le damos
      los números de las dos opciones antes de mover nada.</p>`,
  incluye: [
    'Diseño e instalación de servidores, redes y almacenamiento',
    'Migración a la nube (Microsoft 365, Azure) o modelo híbrido',
    'Correo corporativo, directorio y control de identidades',
    'Respaldo automatizado y pruebas de restauración reales',
    'Plan de continuidad y recuperación ante desastres',
    'Monitoreo, parchado y administración continua',
  ],
  comoLista: [
    ['Inventario', 'Qué hay, qué versión, qué está fuera de soporte y qué depende de qué. Casi siempre aparece algo que nadie recordaba.'],
    ['Diagnóstico', 'Riesgos ordenados por lo que costaría que ocurrieran, no por lo llamativos que suenan.'],
    ['Plan', 'Qué se arregla ya, qué se planifica y qué se reemplaza, con costo y fecha.'],
    ['Ejecución', 'Cambios en ventanas acordadas, con marcha atrás preparada por si algo sale distinto.'],
    ['Operación', 'Monitoreo, respaldos verificados e informe mensual de lo que pasó.'],
  ],
  cuandoLlamar: [
    'Tiene respaldos, pero nadie ha probado nunca restaurarlos.',
    'Un servidor crítico corre en una versión que ya no recibe parches.',
    'Le cotizaron una migración a la nube y no sabe si le conviene.',
    'Cada apagón le cuesta un día de trabajo perdido.',
    'La red se cae y nadie sabe por dónde empezar a mirar.',
  ],
  etiquetas: ['Windows Server', 'Microsoft 365', 'Azure', 'Redes', 'Virtualización', 'Respaldo', 'Continuidad', 'Monitoreo'],
  relacionados: [
    ['ciberseguridad.html', 'Ciberseguridad', 'La infraestructura sin protección es media infraestructura.'],
    ['mesa-de-ayuda.html', 'Mesa de ayuda', 'Alguien que conteste cuando algo se cae.'],
    ['sectores.html', 'Sectores', 'Requisitos distintos según de dónde vienen los fondos.'],
  ],
});

const seguridad = servicio({
  slug: 'ciberseguridad.html',
  title: 'Ciberseguridad',
  description: 'Evaluación de riesgos, endurecimiento, control de acceso, cifrado, respaldo y respuesta a incidentes, con la evidencia que pide una auditoría.',
  foto: 'seguridad',
  h1: 'Proteger lo que de verdad haría daño perder',
  entradilla: 'La seguridad no es un producto que se instala: es un conjunto de decisiones sobre quién entra, a qué, con qué prueba y qué pasa cuando algo sale mal.',
  intro: `<p>Empezamos por lo que casi nadie tiene escrito: qué información maneja la
      organización, cuál de ella haría daño si se filtrara y quién tiene acceso hoy.
      Con eso se arma un plan que se puede defender ante un auditor, en vez de una
      lista de compras de equipos.</p>
      <p>Trabajamos con datos que no se pueden perder: expedientes de familias,
      números de seguro social, información financiera. Sabemos lo que exige
      manejarlos —cifrado en reposo, control de acceso por rol, bitácora de quién
      vio qué— porque lo hemos implementado.</p>`,
  incluye: [
    'Evaluación de riesgos y postura de seguridad actual',
    'Control de acceso por rol y autenticación de dos factores',
    'Cifrado de datos sensibles en reposo y en tránsito',
    'Endurecimiento de servidores, estaciones y red',
    'Bitácora de auditoría: quién hizo qué y cuándo',
    'Plan de respuesta a incidentes y capacitación al personal',
  ],
  comoLista: [
    ['Inventario de lo que importa', 'Qué datos hay, dónde viven y quién los toca. No se protege lo que no se sabe que existe.'],
    ['Evaluación', 'Configuración, accesos, parches, respaldos y hábitos del personal. Con hallazgos ordenados por riesgo real.'],
    ['Corrección', 'Se cierra primero lo que abre la puerta más grande, no lo más fácil de arreglar.'],
    ['Evidencia', 'Documentación y bitácoras que sirven cuando llega la auditoría o el requisito federal.'],
    ['Práctica', 'Simulacros de restauración e incidente. Un plan que nunca se ensayó no es un plan.'],
  ],
  cuandoLlamar: [
    'Maneja datos personales, de salud o financieros de terceros.',
    'Un requisito federal o contractual le exige controles y evidencia.',
    'Los empleados comparten contraseñas o siguen las de fábrica.',
    'Hubo un incidente y quiere saber qué pasó y qué falta cerrar.',
    'Va a poner un sistema en internet y quiere revisarlo antes.',
  ],
  etiquetas: ['Evaluación de riesgos', 'MFA', 'Cifrado', 'Control de acceso', 'Bitácora de auditoría', 'Respaldo', 'Respuesta a incidentes'],
  relacionados: [
    ['infraestructura.html', 'Infraestructura y nube', 'Dónde corre todo lo que hay que proteger.'],
    ['desarrollo-de-software.html', 'Desarrollo de software', 'Seguridad desde el diseño, no como parche final.'],
    ['sectores.html', 'Sectores', 'Lo que exige el gobierno federal en la práctica.'],
  ],
});

const ayuda = servicio({
  slug: 'mesa-de-ayuda.html',
  title: 'Mesa de ayuda',
  description: 'Soporte técnico al usuario final y a los sistemas, con tiempos de respuesta acordados, registro de casos y análisis de causas.',
  foto: 'mesa-ayuda',
  h1: 'Alguien que conteste, y que además arregle la causa',
  entradilla: 'Soporte al usuario con tiempos de respuesta por escrito y un registro de casos que sirve para algo más que cerrar boletos: para saber qué se rompe siempre.',
  intro: `<p>Una mesa de ayuda que solo apaga fuegos es cara. La misma llamada, cada
      semana, es un síntoma: falta una capacitación, sobra un paso o hay un equipo
      que hay que reemplazar. Por eso registramos los casos con su causa y le
      llevamos el resumen: qué pasó, qué lo provocó y qué conviene cambiar para que
      deje de pasar.</p>
      <p>Atendemos al usuario que no sabe de tecnología —y no tiene por qué saber—
      en el idioma en que pregunta.</p>`,
  incluye: [
    'Atención a usuarios por teléfono, correo o portal de casos',
    'Tiempos de respuesta y resolución acordados por escrito',
    'Soporte a estaciones, impresoras, correo y aplicaciones',
    'Administración de cuentas, accesos y equipos nuevos',
    'Registro de casos con causa y solución aplicada',
    'Informe periódico con lo recurrente y qué proponemos',
  ],
  comoLista: [
    ['Acuerdo de servicio', 'Qué se atiende, en qué horario y en cuánto tiempo. Por escrito, antes de empezar.'],
    ['Registro', 'Todo caso queda anotado. Sin registro no hay historial, y sin historial cada llamada empieza de cero.'],
    ['Resolución', 'Se resuelve lo del usuario primero; después se anota la causa para no volver a verla.'],
    ['Revisión', 'Reunión periódica con los números: qué falla más, qué usuarios necesitan capacitación, qué equipo toca reemplazar.'],
  ],
  cuandoLlamar: [
    'Su gente llama al que tenga a mano y nadie lleva registro.',
    'No tiene departamento de sistemas, o tiene una persona sola desbordada.',
    'Necesita cobertura cuando su técnico está de vacaciones.',
    'Quiere saber cuánto tiempo pierde de verdad la operación en problemas técnicos.',
  ],
  etiquetas: ['Boletos y casos', 'Acuerdos de nivel de servicio', 'Soporte remoto', 'Inventario de equipos', 'Capacitación'],
  relacionados: [
    ['infraestructura.html', 'Infraestructura y nube', 'La otra mitad: que la base aguante.'],
    ['ciberseguridad.html', 'Ciberseguridad', 'Accesos, contraseñas y equipos bajo control.'],
    ['contacto.html', 'Contacto', 'Cuéntenos cuántos usuarios tiene y le cotizamos.'],
  ],
});

const datos = servicio({
  slug: 'datos-e-informes.html',
  title: 'Datos e informes',
  description: 'Integración entre sistemas, migración de datos históricos, limpieza y tableros e informes que contestan preguntas de negocio.',
  foto: 'datos',
  h1: 'Los datos ya los tiene. Falta poder usarlos',
  entradilla: 'Integración entre sistemas que no se hablan, migración de historiales viejos sin perderlos por el camino, y tableros que contestan preguntas concretas.',
  intro: `<p>La mayoría de las organizaciones no tiene un problema de falta de datos:
      tiene los datos repartidos en sistemas que no se hablan y en hojas que solo
      una persona sabe leer. La pregunta «cuántos casos cerramos el mes pasado»
      tarda tres días en contestarse y cada quien trae un número distinto.</p>
      <p>Un tablero bonito con datos malos es peor que no tener tablero: da
      confianza donde no la hay. Por eso empezamos por la calidad del dato y por
      acordar qué significa exactamente cada cifra.</p>
      <h3 style="margin-top:1.5em">Integración con contabilidad, nuestra especialidad</h3>
      <p>Es donde más integraciones hemos hecho, y donde más caro sale
      equivocarse: aquí no se trata de «pasar datos», se trata de que <strong>los
      totales cuadren</strong> con lo que ya está registrado y de que nadie tenga
      que teclear dos veces la misma factura.</p>
      <p>Conectamos el sistema operativo —el que genera el trabajo: entregas,
      contratos, casos— con el de contabilidad, en las dos direcciones: facturas
      y cobros que salen, catálogos de cuentas y clientes que entran. Con
      conciliación, control de reintentos y una bitácora de qué se envió y qué
      contestó el otro lado, porque «se perdió un asiento» no es una respuesta
      aceptable para un contralor.</p>`,
  incluye: [
    '<strong>Integración con sistemas de contabilidad</strong> (QuickBooks, ERP y los de la casa)',
    'Integración entre sistemas propios y de terceros',
    'Migración de datos históricos con validación y conciliación',
    'Limpieza, deduplicación y reglas de calidad',
    'Tableros e informes por rol, con datos que cuadran',
    'Informes regulatorios y transmisión a sistemas externos',
    'Automatización de reportes recurrentes',
  ],
  comoLista: [
    ['Inventario y perfilado', 'Qué datos hay, en qué estado y cuántos huecos. Antes de mover nada.'],
    ['Definiciones', 'Qué cuenta como «caso activo». Sin ponerse de acuerdo en eso, dos informes correctos dan números distintos.'],
    ['Integración o migración', 'Con validación en las dos puntas y conciliación de totales. Lo que no cuadra se reporta, no se redondea.'],
    ['Explotación', 'Tableros e informes para quien toma la decisión, no para quien administra la base de datos.'],
  ],
  cuandoLlamar: [
    'Su gente teclea en el sistema operativo y otra vez en el de contabilidad.',
    'Va a reemplazar un sistema y hay veinte años de historial que no se pueden perder.',
    'Dos sistemas manejan el mismo cliente con datos distintos.',
    'La junta pide un informe y toma tres días armarlo a mano.',
    'Tiene que rendir informes a una agencia con un formato estricto.',
  ],
  etiquetas: ['QuickBooks', 'ERP', 'SQL Server', 'ETL', 'Migración de datos', 'Power BI', 'API', 'Conciliación', 'Informes regulatorios'],
  relacionados: [
    ['desarrollo-de-software.html', 'Desarrollo de software', 'Cuando hace falta construir el sistema que genera el dato.'],
    ['proyecto-comparables.html', 'ComparablesPR', 'Un caso de datos geolocalizados de varias fuentes.'],
    ['analisis-de-procesos.html', 'Análisis de procesos', 'Qué medir, y por qué ese indicador y no otro.'],
  ],
});

const ia = servicio({
  slug: 'inteligencia-artificial.html',
  title: 'Inteligencia artificial',
  description: 'Inteligencia artificial aplicada: asistentes dentro de sus sistemas, lectura y clasificación de documentos, y IA en nuestro propio proceso de desarrollo para entregar más rápido.',
  foto: 'red',
  h1: 'Inteligencia artificial donde de verdad ahorra trabajo',
  entradilla: 'La usamos en tres sitios: dentro de los productos que construimos, dentro de nuestro proceso de desarrollo, y en el servicio del día a día. En los tres el criterio es el mismo: si no le quita trabajo a alguien, no va.',
  intro: `<p>«Inteligencia artificial» se ha vuelto una etiqueta que se le pega a
      cualquier cosa. Nosotros la aplicamos donde hay una tarea repetitiva que hoy
      consume horas de una persona capacitada: leer documentos, buscar en un
      reglamento de trescientas páginas, redactar el borrador de una carta,
      clasificar lo que entra por correo.</p>
      <p>Y la aplicamos con dos reglas que no negociamos. La primera: <strong>la
      decisión sigue siendo de una persona</strong>. La IA prepara, propone y
      resume; quien firma es quien responde. La segunda: <strong>los datos
      sensibles no salen a pasear</strong>. Si el expediente tiene números de
      seguro social, se trabaja con lo mínimo necesario y se documenta qué se envía
      a dónde.</p>`,
  incluye: [
    'Asistentes de ayuda dentro de su propio sistema, que contestan con SU manual y SUS reglas',
    'Lectura y clasificación automática de documentos (OCR, extracción de campos)',
    'Búsqueda por significado sobre reglamentos, contratos y expedientes',
    'Borradores de cartas, resúmenes y respuestas que una persona revisa y aprueba',
    'Detección de inconsistencias y casos que merecen una segunda mirada',
    'Integración con los modelos que convengan, en la nube o dentro de su casa',
  ],
  comoLista: [
    ['Buscar la tarea, no la tecnología', 'Se empieza por dónde se va el tiempo. Si la respuesta es «revisar doscientos documentos al mes», ahí hay caso; si no, se dice que no.'],
    ['Probar antes de prometer', 'Prueba con documentos y casos reales suyos, midiendo aciertos y errores. Una demostración con datos de juguete no prueba nada.'],
    ['Dejar la decisión donde estaba', 'El sistema propone y muestra en qué se basó. La persona confirma, corrige o descarta, y eso queda registrado.'],
    ['Medir y ajustar', 'Cuánto tiempo se ahorró de verdad y cuántas veces hubo que corregir. Si los números no dan, se apaga sin drama.'],
  ],
  cuandoLlamar: [
    'Su gente dedica horas a leer, clasificar o transcribir documentos.',
    'La misma pregunta sobre el reglamento se contesta veinte veces al mes.',
    'Quiere un asistente dentro de su sistema, no un chat genérico por fuera.',
    'Le ofrecieron «IA» y quiere una segunda opinión sobre si eso resuelve algo.',
    'Necesita usar IA sin que la información confidencial acabe donde no debe.',
  ],
  etiquetas: ['Asistentes en la aplicación', 'OCR y extracción', 'Búsqueda semántica', 'Clasificación de documentos', 'Automatización asistida', 'Datos sensibles bajo control'],
  relacionados: [
    ['desarrollo-de-software.html', 'Desarrollo de software', 'Dónde se integra la IA: dentro del sistema que usa su gente.'],
    ['datos-e-informes.html', 'Datos e informes', 'Sin datos ordenados, no hay IA que valga.'],
    ['proyectos.html', 'Proyectos', 'Cómo se ve esto en un producto real.'],
  ],
});

module.exports = [resumen, desarrollo, ia, procesos, infraestructura, seguridad, ayuda, datos];
