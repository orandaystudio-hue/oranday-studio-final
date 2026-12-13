/* Home · demo por giro y botones de WhatsApp que recuerdan el negocio elegido. Sin librerías. */
(function () {
  var WA = 'https://wa.me/528132379135?text=';
  var GENERAL = 'Hola, vengo de la página de Oranday Studio. Quiero ver cómo contestaría el WhatsApp de mi negocio.';

  var GIROS = {
    consultorio: {
      name: 'Tu consultorio', when: 'Martes 10:48 pm', hora: '10:48 pm', aparto: 'la cita',
      wa: 'Hola, vengo de la página. Tengo un consultorio y quiero ver cómo contestaría nuestro WhatsApp.',
      chat: [
        ['in', 'Hola, buenas noches. ¿Tienen lugar esta semana para una limpieza?'],
        ['out', '¡Hola, buenas noches! Sí tenemos. ¿Es tu primera visita con nosotros?'],
        ['in', 'Sí, es la primera.'],
        ['out', 'Qué gusto. Tengo jueves 10:00 am o viernes 5:30 pm. ¿Cuál te acomoda?'],
        ['in', 'El jueves a las 10.']
      ],
      status: 'Cita apartada · jueves 10:00 am · paciente nueva',
      end: 'Queda en tu agenda y en tu panel. Le llega su recordatorio un día antes.',
      line: 'Ningún paciente sin respuesta.', plural: 'consultorios',
      ready: 'pregunta si es primera visita · lo clínico te lo pasa a ti · en una urgencia indica llamar al 911 y te avisa.'
    },
    estetica: {
      name: 'Tu estética', when: 'Lunes 9:15 pm', hora: '9:15 pm', aparto: 'la cita',
      wa: 'Hola, vengo de la página. Tengo una estética o spa y quiero ver cómo contestaría nuestro WhatsApp.',
      chat: [
        ['in', 'Hola, ¿tienen lugar el sábado para manicure y pedicure?'],
        ['out', '¡Hola! Sí. ¿Los quieres en gel o tradicional?'],
        ['in', 'En gel, porfa.'],
        ['out', 'Para gel tengo el sábado a las 11:00 am o a las 4:00 pm. ¿Cuál prefieres?'],
        ['in', 'A las 11.']
      ],
      status: 'Cita apartada · sábado 11:00 am · manicure y pedicure en gel',
      end: 'Queda en tu agenda y en tu panel. Le llega su recordatorio un día antes.',
      line: 'Ninguna clienta sin respuesta.', plural: 'estéticas y spas',
      ready: 'tus servicios con su duración · recordatorio un día antes · seguimiento a quien preguntó por una promoción.'
    },
    barberia: {
      name: 'Tu barbería', when: 'Sábado 11:20 am · estás cortando', hora: '11:20 am', aparto: 'el turno',
      wa: 'Hola, vengo de la página. Tengo una barbería y quiero ver cómo contestaría nuestro WhatsApp.',
      chat: [
        ['in', '¿Tienes lugar hoy para corte y barba?'],
        ['out', '¡Qué tal! Sí hay. ¿Es para ti nada más o vienen dos?'],
        ['in', 'Nada más yo.'],
        ['out', 'Va. Hoy tengo 1:30 o 3:00 pm. ¿Cuál te late?'],
        ['in', '1:30.']
      ],
      status: 'Turno apartado · hoy 1:30 pm · corte y barba',
      end: 'Queda en tu agenda. Tú no soltaste las tijeras.',
      line: 'Ningún cliente sin respuesta.', plural: 'barberías',
      ready: 'aparta los turnos del día · le recuerda la cita al cliente · aparte: tarjetas para pedir reseñas en Google.'
    },
    trajes: {
      name: 'Tu renta de trajes', when: 'Domingo 6:40 pm · sucursales cerradas', hora: '6:40 pm', aparto: 'la cita de medidas',
      wa: 'Hola, vengo de la página. Tengo una renta de trajes y quiero ver cómo contestaría nuestro WhatsApp.',
      chat: [
        ['in', 'Hola, ¿rentan trajes para boda? Somos 6 y es en febrero.'],
        ['out', '¡Hola! Sí. Para 6 trajes hay 15 % de descuento de grupo. ¿En qué sucursal les queda mejor tomarse medidas?'],
        ['in', 'En la de San Jerónimo.'],
        ['out', 'Perfecto. Mañana lunes ahí tengo 6:00 o 7:00 pm para los 6. ¿Cuál les acomoda?'],
        ['in', 'A las 6.']
      ],
      status: 'Cita de medidas · lunes 6:00 pm · 6 trajes · 15 % de grupo',
      end: 'Queda en la agenda de esa sucursal. El descuento sale de tus reglas, no de una cuenta del asistente.',
      line: 'Ningún cliente sin respuesta.', plural: 'renta de trajes y eventos',
      ready: 'tus descuentos de grupo como regla fija · cita de medidas por sucursal · horarios de cada sucursal.'
    },
    inmobiliaria: {
      name: 'Tu inmobiliaria', when: 'Martes 11:05 pm', hora: '11:05 pm', aparto: 'la visita',
      wa: 'Hola, vengo de la página. Tengo una inmobiliaria y quiero ver cómo contestaría nuestro WhatsApp.',
      chat: [
        ['in', 'Hola, vi la casa en renta en Cumbres. ¿Sigue disponible?'],
        ['out', '¡Hola! Sí sigue. Para ver si te queda: ¿para cuándo la buscas y cuál es tu presupuesto al mes?'],
        ['in', 'Para enero, hasta 18 mil.'],
        ['out', 'Está dentro de tu rango. ¿Te la enseño el jueves a las 5:00 pm o el sábado a las 11:00?'],
        ['in', 'El sábado a las 11.']
      ],
      status: 'Visita agendada · sábado 11:00 am · hasta $18,000 al mes',
      end: 'El resumen le llega a tu asesor.',
      line: 'Ningún interesado sin respuesta.', plural: 'inmobiliarias',
      ready: 'pregunta fecha, presupuesto y zona · agenda la visita · le manda el resumen al asesor.'
    }
  };

  var $ = function (id) { return document.getElementById(id); };
  var chat = $('demo-chat');
  if (!chat) return;
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var timers = [];
  var current = 'consultorio';
  var started = false;

  function clearTimers() { timers.forEach(clearTimeout); timers = []; }
  function later(fn, ms) { timers.push(setTimeout(fn, ms)); }
  function bubble(kind, text, cls) {
    var p = document.createElement('p');
    p.className = (cls || 'msg') + (kind ? ' ' + kind : '');
    p.textContent = text;
    chat.appendChild(p);
    return p;
  }
  function setChecks(n) {
    var items = document.querySelectorAll('#demo-checks li');
    for (var i = 0; i < items.length; i++) items[i].classList.toggle('on', i < n);
  }

  function play(key) {
    var g = GIROS[key];
    clearTimers();
    $('demo-name').textContent = g.name;
    $('demo-when').textContent = g.when + ' · ejemplo';
    $('check-1').textContent = 'Contestó a las ' + g.hora;
    $('check-3').textContent = 'Apartó ' + g.aparto;
    $('demo-end').textContent = g.end;
    chat.innerHTML = '';

    if (reduce) {
      g.chat.forEach(function (m) { bubble(m[0], m[1]); });
      bubble('', g.status, 'status');
      setChecks(3);
      $('demo-end').classList.remove('wait');
      return;
    }
    chat.classList.add('anim');
    setChecks(0);
    $('demo-end').classList.add('wait');
    var t = 300;
    g.chat.forEach(function (m, i) {
      if (m[0] === 'out') {
        later(function () { bubble('out typing', 'escribiendo…'); }, t);
        t += 800;
        later(function () {
          var typing = chat.querySelector('.typing');
          if (typing) typing.remove();
          bubble('out', m[1]);
          if (i === 1) setChecks(2);
        }, t);
      } else {
        later(function () { bubble('in', m[1]); }, t);
      }
      t += 1200;
    });
    later(function () {
      bubble('', g.status, 'status');
      setChecks(3);
      $('demo-end').classList.remove('wait');
    }, t);
  }

  function choose(key, run) {
    if (!GIROS[key]) return;
    current = key;
    var g = GIROS[key];
    document.querySelectorAll('.chip[data-giro]').forEach(function (c) {
      c.setAttribute('aria-pressed', c.getAttribute('data-giro') === key ? 'true' : 'false');
    });
    document.querySelectorAll('[data-wa="general"]').forEach(function (a) {
      a.href = WA + encodeURIComponent(g.wa);
      a.setAttribute('data-giro', key);
    });
    $('giro-line').textContent = g.line;
    $('giro-title').textContent = 'Viene listo para ' + g.plural + ':';
    $('giro-ready').textContent = g.ready;
    if (run) play(key);
  }

  document.addEventListener('click', function (e) {
    var chip = e.target.closest('.chip[data-giro]');
    if (chip) choose(chip.getAttribute('data-giro'), !!chip.closest('.demo'));
  });
  $('demo-replay').addEventListener('click', function () { play(current); });

  // Giro de la liga (?giro=barberia) o consultorio por defecto. Sin giro en la liga, los botones llevan el texto general.
  var fromUrl = new URLSearchParams(location.search).get('giro');
  if (fromUrl && GIROS[fromUrl]) choose(fromUrl, false);
  else {
    current = 'consultorio';
    document.querySelectorAll('[data-wa="general"]').forEach(function (a) { a.href = WA + encodeURIComponent(GENERAL); });
  }

  // El chat corre una vez cuando la demo entra a la pantalla. No rota sola.
  function start() { if (!started) { started = true; play(current); } }
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      if (entries[0].isIntersecting) { start(); io.disconnect(); }
    }, { threshold: 0.35 });
    io.observe(chat);
  } else start();
})();
