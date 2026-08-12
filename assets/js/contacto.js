/* ============================================================================
   Formulario de contacto.

   El sitio es estático: no hay servidor propio que reciba un POST. Hay dos
   caminos y este guion cubre los dos:

   1. Si el formulario trae `data-endpoint` con una dirección, el mensaje se
      manda ahí por fetch (Formspree, Web3Forms, una Azure Function, el API de
      Cerevelo…). Eso SÍ es un envío de verdad.

   2. Si no hay endpoint, se abre el programa de correo del visitante con el
      mensaje ya escrito. El detalle importante: mucha gente usa webmail y no
      tiene cliente configurado, así que el navegador no abre nada y el mensaje
      se pierde sin que nadie se entere. Por eso, al segundo de intentarlo, la
      pantalla muestra el texto completo y un botón para copiarlo junto con la
      dirección. Prefiero una pantalla que confiese a un botón que mienta.
   ========================================================================== */
'use strict';

(function () {
  const form = document.getElementById('formulario-contacto');
  if (!form) return;

  const destino = 'info@cerevelo.com';

  /* Los avisos siguen al idioma de la página. Desde que existe /en/, el mismo
     guion sirve a las dos versiones: sin esto, quien escribe en inglés recibía
     la confirmación en español y parecía que algo había ido mal. */
  const ingles = document.documentElement.lang === 'en';
  const T = ingles ? {
    enviando: 'Sending…',
    bien: '<strong>Message sent.</strong> We answer within the next business day.',
    mal: '<strong>We could not send the message.</strong> Please write to',
    ojo: '<strong>We opened your email program with the message ready.</strong> If nothing opened — which happens with webmail — copy the message and send it to',
    copiar: 'Copy the message', copiado: 'Copied', sinCopiar: 'Your browser will not allow copying',
    asunto: 'Enquiry from cerevelo.com',
  } : {
    enviando: 'Enviando…',
    bien: '<strong>Mensaje enviado.</strong> Le respondemos dentro del próximo día laborable.',
    mal: '<strong>No pudimos enviar el mensaje.</strong> Escríbanos directamente a',
    ojo: '<strong>Abrimos su programa de correo con el mensaje listo.</strong> Si no se abrió nada —pasa cuando se usa webmail—, copie el mensaje y mándelo a',
    copiar: 'Copiar el mensaje', copiado: 'Copiado', sinCopiar: 'Su navegador no deja copiar',
    asunto: 'Consulta desde cerevelo.com',
  };
  const endpoint = (form.dataset.endpoint || '').trim();
  const boton = form.querySelector('button[type="submit"]');

  // Zona de avisos: se crea aquí y no en el HTML para que quien lea la página
  // sin JavaScript no vea un hueco vacío.
  const aviso = document.createElement('div');
  aviso.className = 'aviso-envio';
  aviso.hidden = true;
  aviso.setAttribute('role', 'status');
  form.appendChild(aviso);

  const texto = () => {
    const d = new FormData(form);
    const linea = (r) => `${r}: ${d.get(r) || '—'}`;
    return [
      linea('Nombre'), linea('Organizacion'), linea('Correo'),
      linea('Telefono'), linea('Tema'), '', String(d.get('Mensaje') || ''),
    ].join('\n');
  };

  function mostrar(html, tono) {
    aviso.className = 'aviso-envio aviso-envio--' + tono;
    aviso.innerHTML = html;
    aviso.hidden = false;
  }

  // ── Camino 1: hay a dónde mandarlo ────────────────────────────────────────
  async function enviar(ev) {
    ev.preventDefault();
    boton.disabled = true;
    const textoOriginal = boton.textContent;
    boton.textContent = T.enviando;
    try {
      const r = await fetch(endpoint, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: new FormData(form),
      });
      // El servidor explica por qué falló (faltan datos, demasiados envíos
      // seguidos…). Se prefiere su texto al genérico: es más útil.
      let dice = null;
      try { dice = await r.json(); } catch { /* contestó algo que no es JSON */ }
      if (!r.ok) throw new Error((dice && dice.mensaje) || 'respuesta ' + r.status);
      form.reset();
      mostrar(T.bien, 'bien');
      boton.textContent = textoOriginal;
    } catch (e) {
      const motivo = e && e.message && !/^respuesta /.test(e.message)
        ? `<br>${e.message}` : '';
      mostrar(`${T.mal} <a href="mailto:${destino}">${destino}</a>.${motivo}`, 'mal');
      boton.textContent = textoOriginal;
    } finally {
      boton.disabled = false;
    }
  }

  // ── Camino 2: solo podemos abrir el correo del visitante ──────────────────
  function abrirCorreo(ev) {
    ev.preventDefault();
    const d = new FormData(form);
    const asunto = `${T.asunto} — ${d.get('Tema') || 'General'}`;
    const cuerpo = texto();

    // Un enlace de verdad y no `location.href`: si el navegador no sabe abrir
    // mailto:, un enlace simplemente no hace nada en vez de dejar la página
    // en un estado raro.
    const a = document.createElement('a');
    a.href = `mailto:${destino}?subject=${encodeURIComponent(asunto)}&body=${encodeURIComponent(cuerpo)}`;
    a.click();

    mostrar(`${T.ojo} <a href="mailto:${destino}">${destino}</a>.
      <button type="button" class="boton boton--claro" data-copiar>${T.copiar}</button>`, 'ojo');

    const copiar = aviso.querySelector('[data-copiar]');
    copiar.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(`Para: ${destino}\nAsunto: ${asunto}\n\n${cuerpo}`);
        copiar.textContent = T.copiado;
      } catch {
        copiar.textContent = T.sinCopiar;
      }
    });
  }

  form.addEventListener('submit', endpoint ? enviar : abrirCorreo);
})();
