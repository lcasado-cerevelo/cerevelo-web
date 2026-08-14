'use strict';

/* Política de privacidad.

   Es el MISMO documento que se publica en sephas.net/privacidad.html: cubre a
   Cerevelo como responsable de los datos que recoge por sus sitios y en su
   correspondencia comercial. Si se edita uno hay que editar el otro; no se
   comparte código entre los dos repositorios.

   Lo que este documento NO cubre son los datos de las familias participantes
   dentro de SEPHAS. Ahí el responsable es la agencia de vivienda y Cerevelo es
   solo el encargado del tratamiento, y eso vive en un aviso aparte
   (sephas.net/privacidad-portal.html). Fundir los dos textos afirmaría que
   Cerevelo es dueño de datos federales que no le pertenecen.

   Sin foto de portada a propósito: es un documento legal, no una página de
   producto, y una fotografía de archivo aquí abarata el tono. */

const privacidad = {
  slug: 'privacidad.html',
  title: 'Política de privacidad',
  description: 'Cómo Cerevelo LLC recoge, usa y protege la información personal a través de sus sitios web y sus comunicaciones comerciales.',
  miga: 'Privacidad',
  antetitulo: 'Legal',
  h1: 'Política de privacidad',
  entradilla: 'Cómo tratamos la información que recogemos a través de este sitio y de nuestras comunicaciones comerciales. Última actualización: 14 de agosto de 2026.',

  cuerpo: () => `
<section class="seccion">
  <div class="wrap">
    <h2>Quiénes somos</h2>
    <p>Cerevelo LLC («Cerevelo», «nosotros») es una empresa de consultoría en sistemas de
    información con sede en Puerto Rico. Desarrollamos software a la medida y operamos
    plataformas propias, entre ellas SEPHAS, un sistema de gestión para agencias de vivienda
    pública.</p>
    <p>Esta política explica cómo tratamos la información que recogemos a través de
    <strong>cerevelo.com</strong> y <strong>sephas.net</strong>, y en nuestras comunicaciones
    comerciales.</p>
    <div class="tarjeta">
      <h3>Importante</h3>
      <p>Esta política <strong>no cubre la información de las familias participantes</strong>
      que se administra dentro de la aplicación SEPHAS. Esos datos pertenecen a la agencia de
      vivienda correspondiente. Si usted es solicitante o participante de un programa de
      vivienda, lo que aplica es el
      <a href="https://sephas.net/privacidad-portal.html">aviso de privacidad del portal</a>.</p>
    </div>
  </div>
</section>

<section class="seccion seccion--alt">
  <div class="wrap">
    <h2>Qué información recogemos</h2>
    <ul class="lista-marca">
      <li><strong>La que usted nos da.</strong> Al llenar un formulario de contacto o pedirnos
      una propuesta: nombre, correo electrónico, teléfono, organización, cargo y el contenido
      del mensaje.</li>
      <li><strong>La que se genera al navegar.</strong> Dirección IP, tipo de navegador y
      dispositivo, páginas visitadas, fecha y hora, y la dirección desde la que llegó. Se
      recoge en los registros del servidor.</li>
      <li><strong>Correspondencia.</strong> Los mensajes que intercambia con nosotros por correo
      electrónico y los datos de contacto asociados.</li>
    </ul>
    <p>No recogemos categorías especiales de datos a través del sitio. No pedimos números de
    seguro social, datos financieros ni información de salud en nuestros formularios, y le
    pedimos que no los incluya en el cuerpo de un mensaje.</p>

    <h2>Cookies y tecnologías similares</h2>
    <p>El sitio usa cookies estrictamente necesarias para funcionar y, cuando corresponde,
    cookies de medición para entender qué páginas resultan útiles. <strong>No usamos cookies de
    publicidad</strong> ni compartimos datos de navegación con redes publicitarias. Puede
    bloquearlas desde su navegador; el sitio seguirá funcionando.</p>
  </div>
</section>

<section class="seccion">
  <div class="wrap">
    <h2>Para qué usamos la información</h2>
    <ul class="lista-marca">
      <li>Responder a sus consultas y preparar propuestas.</li>
      <li>Dar seguimiento comercial a organizaciones interesadas en nuestros servicios.</li>
      <li>Prestar y facturar nuestros servicios.</li>
      <li>Mantener la seguridad de nuestros sistemas, detectar abuso y diagnosticar fallos.</li>
      <li>Cumplir con obligaciones legales y contractuales.</li>
    </ul>
    <p><strong>No vendemos su información. No la alquilamos. No la cedemos a terceros para su
    mercadeo propio.</strong></p>

    <h2>Con quién la compartimos</h2>
    <ul class="lista-marca">
      <li><strong>Proveedores de servicio</strong> que actúan bajo nuestras instrucciones y con
      obligación de confidencialidad: alojamiento, correo corporativo y herramientas de soporte.
      Cada uno recibe solo lo necesario para prestar su servicio.</li>
      <li><strong>Autoridades</strong>, cuando una ley, orden judicial o requerimiento válido nos
      obligue. Cuando la ley lo permita, se lo notificaremos.</li>
      <li><strong>En una transacción corporativa</strong>, si Cerevelo fuese objeto de una fusión
      o venta de activos, con las mismas protecciones descritas aquí.</li>
    </ul>
  </div>
</section>

<section class="seccion seccion--alt">
  <div class="wrap">
    <h2>Información administrada por cuenta de nuestros clientes</h2>
    <p>Cuando operamos un sistema para un cliente, ese cliente carga en él información de sus
    propios usuarios. En el caso de SEPHAS, las agencias de vivienda cargan información de
    solicitantes y participantes: identidad, ingresos, composición familiar, documentos y
    números de seguro social.</p>
    <p>Respecto de esa información, <strong>el cliente es el responsable y Cerevelo actúa
    únicamente como encargado del tratamiento</strong>, siguiendo sus instrucciones y los
    términos del contrato de servicio. Cerevelo no usa esos datos para fines propios, no los
    vende y no los cede a terceros.</p>
    <div class="tarjeta">
      <h3>Si usted es participante de un programa de vivienda</h3>
      <p>Para ejercer derechos sobre su información debe dirigirse a <strong>la agencia de
      vivienda que administra su caso</strong>, no a Cerevelo. No podemos atender esas
      solicitudes directamente porque no somos los dueños de los datos.</p>
    </div>
  </div>
</section>

<section class="seccion">
  <div class="wrap">
    <h2>Cuánto tiempo la conservamos</h2>
    <p>Las consultas comerciales se conservan mientras exista una relación o interés legítimo de
    seguimiento, y hasta tres años después del último contacto. Los registros del servidor se
    conservan doce meses. La información asociada a contratos se conserva durante la vigencia y
    por el plazo que exijan las obligaciones legales, fiscales y contractuales aplicables.</p>

    <h2>Cómo la protegemos</h2>
    <p>Aplicamos controles administrativos y técnicos proporcionados al riesgo: cifrado en
    tránsito, control de acceso por rol, verificación en dos pasos para las cuentas del personal,
    registro de actividad y revisión periódica de accesos.</p>
    <p>Ningún sistema es infalible. Si ocurriera un incidente que afecte su información, se lo
    notificaremos conforme a la ley aplicable y a nuestros compromisos contractuales.</p>

    <h2>Sus derechos</h2>
    <p>Puede solicitarnos:</p>
    <ul class="lista-marca">
      <li>Acceso a la información que tengamos sobre usted.</li>
      <li>Corrección de datos inexactos.</li>
      <li>Eliminación, cuando no exista obligación legal o contractual de conservarlos.</li>
      <li>Dejar de recibir comunicaciones comerciales, en cualquier momento.</li>
    </ul>
    <p>Escriba a <a href="mailto:support@sephas.net">support@sephas.net</a>. Responderemos dentro
    de treinta días. Podemos pedirle que confirme su identidad antes de actuar.</p>
  </div>
</section>

<section class="seccion seccion--alt">
  <div class="wrap">
    <h2>Menores</h2>
    <p>Este sitio no está dirigido a menores de edad y no recogemos conscientemente su
    información a través de él.</p>

    <h2>Enlaces a otros sitios</h2>
    <p>El sitio puede enlazar a páginas de terceros. No controlamos sus prácticas de privacidad
    y le recomendamos leer sus propias políticas.</p>

    <h2>Cambios a esta política</h2>
    <p>Podemos actualizarla. Publicaremos la versión vigente en esta dirección con la fecha de
    última actualización. Si el cambio es sustancial y tenemos su correo, se lo comunicaremos.</p>

    <h2>Cómo contactarnos</h2>
    <p>Cerevelo LLC<br>
    HS-21 Av. Gregorio Ledesma<br>
    Toa Baja, Puerto Rico<br>
    <a href="mailto:support@sephas.net">support@sephas.net</a><br>
    <a href="tel:+17876628986">787-662-8986</a></p>
    <p>Para reportar una vulnerabilidad de seguridad:
    <a href="mailto:support@sephas.net">support@sephas.net</a></p>
  </div>
</section>`,
};

module.exports = [privacidad];
