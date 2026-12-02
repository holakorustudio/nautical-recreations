/* Nautical Recreations · Maqueta · Koru Studio */
(function () {
  'use strict';
  const WA = '573017214929';
  const wa = (t) => `https://wa.me/${WA}?text=${encodeURIComponent(t)}`;
  const $ = (s) => document.querySelector(s);
  const IC = {
    ola: '<path d="M2 15c2.5 0 2.5-2 5-2s2.5 2 5 2 2.5-2 5-2 2.5 2 5 2M2 19c2.5 0 2.5-2 5-2s2.5 2 5 2 2.5-2 5-2 2.5 2 5 2"/><path d="M7 11l5-7 5 7"/>',
    sol: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    plato: '<path d="M3 13h18a9 9 0 01-18 0zM12 4v3M8 5l1 2M16 5l-1 2"/>',
    musica: '<path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/>',
    escudo: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',
    flecha: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    reloj: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    lugar: '<path d="M12 21s-7-6.2-7-11.5a7 7 0 0114 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
    estrella: '<path d="M12 3l2.6 5.6 6.1.7-4.5 4.2 1.2 6L12 16.6 6.6 19.5l1.2-6L3.3 9.3l6.1-.7z"/>',
    chat: '<path d="M21 11.5a8.4 8.4 0 01-12.4 7.4L3 21l2.1-5.4A8.4 8.4 0 1121 11.5z"/>',
    moto: '<path d="M3 16h13l3-4h2M6 16l2-5h6l2 5"/><path d="M2 20c2 0 2-1.5 4-1.5S8 20 10 20s2-1.5 4-1.5 2 1.5 4 1.5 2-1.5 4-1.5"/>',
  };
  const ic = (n) => `<svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC[n]}</svg>`;

  /* ---------- Datos (del folleto y el Instagram) ---------- */
  const NAUTICA = [
    { nombre: 'Banana (gusano)', img: 'img/banana.jpg', txt: 'Risas aseguradas: te subes con tu grupo a la banana inflable y una lancha los lleva a toda velocidad por el mar.' },
    { nombre: 'Paseo en lancha', img: 'img/lancha.jpg', txt: 'Recorre la costa de Riohacha en lancha, con capitán y chalecos para todos.' },
    { nombre: 'Kayak', img: 'img/kayak.jpg', txt: 'Rema a tu ritmo, solo o en pareja, en aguas tranquilas frente a la playa.' },
    { nombre: 'Motos de agua', img: '', txt: 'Adrenalina pura sobre el mar Caribe, con acompañamiento de nuestro equipo.' },
  ];
  const PASADIAS = [
    { nombre: 'Pasadía en Riohacha', img: 'img/riohacha2.jpg', txt: 'Un día de carpa a orillas del mar, con todo para descansar y disfrutar.', incluye: ['Carpa a orillas del mar', 'Almuerzo', 'Bebida', 'Recreación náutica (opcional)'], extra: 'También puedes tomar la carpa por hora o por el día completo.' },
    { nombre: 'Pasadía en Mayapo', img: 'img/mayapo.jpg', txt: 'Salimos desde Riohacha en tour náutico hacia las playas de Mayapo y regresamos en lancha.', incluye: ['Salida desde Riohacha en tour náutico', 'Un día en las playas de Mayapo', 'Regreso en lancha'] },
    { nombre: 'SFFF Camarones + Mayapo', img: 'img/flamenco.jpg', txt: 'Conoce el Santuario de Fauna y Flora Los Flamencos y las playas de Mayapo en un mismo día.', incluye: ['Salida a las playas de Camarones', 'Visita al santuario de flamencos', 'Playas de Mayapo', 'Regreso en lancha', 'Almuerzo en Riohacha'] },
  ];
  const CARTA = [
    { cat: 'Platos', nombre: 'Camarones al ajillo', txt: 'Con patacones crocantes, al mejor estilo del Caribe.', img: 'img/camarones.jpg' },
    { cat: 'Platos', nombre: 'Carne con patacones y ensalada', txt: 'Carne jugosa con patacones y ensalada fresca.', img: 'img/carne.jpg' },
    { cat: 'Cevichería', nombre: 'Ceviches de la casa', txt: 'Mariscos frescos preparados al momento. Pronto toda la carta aquí.', img: '' },
    { cat: 'Bar', nombre: 'Mojito', txt: 'Hierbabuena, limón y hielo, para brindar frente al mar.', img: 'img/mojito.jpg' },
    { cat: 'Bar', nombre: 'Michelada', txt: 'Bien fría, con limón y sal.', img: 'img/michelada.jpg' },
    { cat: 'Bar', nombre: 'Piña colada', txt: 'Cremosa, dulce y tropical.', img: 'img/pina.jpg' },
  ];
  const TERTULIA = [
    { titulo: 'Voces Líricas', sub: 'Edición especial de música lírica' },
    { titulo: 'De Riohacha a Macondo', sub: 'Música, memoria y literatura · Dirige Moisés Carreño' },
    { titulo: 'Riohacha y sus conexiones musicales con las islas del Caribe', sub: 'Edición de vacaciones · Dirigida por Álvaro Escorcia' },
  ];

  const foto = (src, alt, cls = '') => src ? `<img class="${cls}" src="${src}" alt="${alt}" loading="lazy">` : `<div class="${cls} foto-vacia">${ic('moto')}<span>Foto próximamente</span></div>`;
  const cabecera = (eti, titulo, txt) => `<section class="cabecera"><div class="contenedor"><p class="eti">${eti}</p><h1>${titulo}</h1><p>${txt}</p></div>${olas()}</section>`;
  const olas = () => '<svg class="olas" viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true"><path d="M0 40c120 30 240 30 360 10s240-40 360-20 240 50 360 30 240-40 360-30v60H0z" fill="#fbf7f0"/></svg>';

  /* ---------- Páginas ---------- */
  function inicio() {
    return `
    <section class="hero">
      <div class="hero__cielo" aria-hidden="true"><span class="sol"></span><span class="nube n1"></span><span class="nube n2"></span></div>
      <div class="contenedor hero__in">
        <div class="hero__txt">
          <p class="eti eti--claro">Riohacha · La Guajira</p>
          <h1>No vendemos paseos,<br><span class="script">creamos recuerdos</span></h1>
          <p class="hero__lema">Servicios náuticos, pasadías, mariscos y bebidas frente al mar Caribe.</p>
          <div class="hero__botones"><a class="boton boton--rojo" href="${wa('Hola, quiero hacer una reserva')}" target="_blank" rel="noopener">${ic('chat')} Reservar por WhatsApp</a><a class="boton boton--blanco" href="#restaurante">Ver la carta</a></div>
        </div>
        <div class="hero__fotos" aria-hidden="true">
          <img class="hf hf1" src="img/banana.jpg" alt="">
          <img class="hf hf2" src="img/lancha.jpg" alt="">
          <img class="hf hf3" src="img/pina.jpg" alt="">
        </div>
      </div>
      <svg class="olas olas--hero" viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true"><path d="M0 60c120 40 240 40 360 15s240-55 360-30 240 65 360 40 240-50 360-40v75H0z" fill="#fbf7f0"/><path d="M0 85c160 25 320 10 480-5s320-20 480 5 320 25 480 5v30H0z" fill="#fbf7f0" opacity=".6"/></svg>
    </section>

    <section class="seccion"><div class="contenedor">
      <div class="titulo"><p class="eti">Todo en un solo lugar</p><h2>¿Qué quieres vivir hoy?</h2></div>
      <div class="resumen">
        ${[['nautica', 'Servicios náuticos', 'Banana, lancha, kayak y motos de agua.', 'img/lancha.jpg', 'ola'], ['pasadias', 'Pasadías', 'Riohacha, Mayapo y el santuario de flamencos.', 'img/riohacha1.jpg', 'sol'], ['restaurante', 'Restaurante y bar', 'Sabor del Caribe frente al mar.', 'img/camarones.jpg', 'plato'], ['tertulia', 'La Tertulia', 'Noches de música, memoria y literatura.', '', 'musica']].map(([r, t, d, img, i]) => `
        <a class="tarjeta" href="#${r}">${img ? `<img src="${img}" alt="" loading="lazy">` : '<div class="tarjeta__arte">' + ic('musica') + '</div>'}<div class="tarjeta__txt"><span class="tarjeta__ic">${ic(i)}</span><h3>${t}</h3><p>${d}</p><span class="tarjeta__ver">Ver más ${ic('flecha')}</span></div></a>`).join('')}
      </div>
    </div></section>

    <section class="confianza"><div class="contenedor confianza__in">
      <span class="confianza__ic">${ic('escudo')}</span>
      <div><h2>Cumplimos estándares marítimos</h2><p>Chalecos para todos, capitanes con experiencia y embarcaciones al día, para que disfrutes con tranquilidad.</p></div>
    </div></section>

    <section class="seccion"><div class="contenedor dos">
      <div class="dos__fotos"><img src="img/riohacha2.jpg" alt="Carpa frente al mar en Riohacha" loading="lazy"><img src="img/lancha.jpg" alt="Paseo en lancha frente a Riohacha" loading="lazy"></div>
      <div>
        <p class="eti">Más que mar</p><h2>Sol, mar y playa: así se vive La Guajira</h2>
        <p class="txt">Pasa el día bajo la carpa, prueba nuestros mariscos, refréscate en el bar y, si te animas, súbete a la aventura en el mar. Nosotros nos encargamos de todo.</p>
        <a class="boton boton--azul" href="#pasadias">Ver pasadías ${ic('flecha')}</a>
      </div>
    </div></section>

    <section class="seccion seccion--azul"><div class="contenedor opiniones">
      <div><p class="eti eti--claro">Lo que dicen nuestros visitantes</p><h2>Mira nuestras opiniones en TripAdvisor</h2><p>Conoce la experiencia de quienes ya vivieron un día con nosotros.</p></div>
      <a class="boton boton--blanco" href="https://www.tripadvisor.co/Search?q=Nautical%20Recreations%20Riohacha" target="_blank" rel="noopener">${ic('estrella')} Ver opiniones</a>
    </div></section>

    <section class="seccion"><div class="contenedor">${bloqueUbicacion()}</div></section>`;
  }

  function nautica() {
    return cabecera('Servicios náuticos', 'Aventura en el mar Caribe', 'Escoge tu plan y resérvalo por WhatsApp. Todas nuestras actividades incluyen chaleco y acompañamiento.') + `
    <section class="seccion"><div class="contenedor"><div class="grilla">
      ${NAUTICA.map((n) => `<article class="item">${foto(n.img, n.nombre, 'item__img')}<div class="item__txt"><h3>${n.nombre}</h3><p>${n.txt}</p><div class="item__pie"><span class="precio">Consultar precio</span><a class="boton boton--rojo boton--chico" href="${wa('Hola, quiero reservar: ' + n.nombre)}" target="_blank" rel="noopener">Reservar</a></div></div></article>`).join('')}
    </div>
    <p class="nota">${ic('escudo')} Cumplimos estándares marítimos para que disfrutes con tranquilidad.</p></div></section>`;
  }

  function pasadias() {
    return cabecera('Pasadías', 'Un día completo frente al mar', 'Salimos desde Riohacha. Escoge la pasadía que más te guste y te ayudamos a reservar.') + `
    <section class="seccion"><div class="contenedor pasadias">
      ${PASADIAS.map((p, i) => `<article class="pasadia ${i % 2 ? 'pasadia--inv' : ''}">
        <div class="pasadia__img">${foto(p.img, p.nombre)}</div>
        <div class="pasadia__txt"><p class="eti">Pasadía ${i + 1}</p><h2>${p.nombre}</h2><p class="txt">${p.txt}</p>
          <h3>Incluye</h3><ul class="incluye">${p.incluye.map((x) => `<li>${ic('check')}${x}</li>`).join('')}</ul>
          ${p.extra ? `<p class="extra">${ic('reloj')} ${p.extra}</p>` : ''}
          <div class="item__pie"><span class="precio">Consultar precio</span><a class="boton boton--rojo" href="${wa('Hola, quiero reservar la ' + p.nombre)}" target="_blank" rel="noopener">${ic('chat')} Reservar esta pasadía</a></div>
        </div></article>`).join('')}
    </div></section>`;
  }

  let filtro = 'Todo';
  function restaurante() {
    const cats = ['Todo', 'Platos', 'Cevichería', 'Bar'];
    const lista = CARTA.filter((c) => filtro === 'Todo' || c.cat === filtro);
    return cabecera('Restaurante y bar', 'Sabor del Caribe frente al mar', 'Nuestra carta de platos, cevichería y bebidas bien frías para brindar frente al mar.') + `
    <section class="seccion"><div class="contenedor">
      <div class="filtros" role="group" aria-label="Filtrar la carta">${cats.map((c) => `<button class="filtro ${filtro === c ? 'activo' : ''}" data-f="${c}" aria-pressed="${filtro === c}">${c}</button>`).join('')}</div>
      <div class="carta">${lista.map((c) => `<article class="plato">${c.img ? `<img src="${c.img}" alt="${c.nombre}" loading="lazy">` : `<div class="foto-vacia">${ic('plato')}<span>Foto próximamente</span></div>`}<div><span class="plato__cat">${c.cat}</span><h3>${c.nombre}</h3><p>${c.txt}</p><span class="precio">Consultar precio</span></div></article>`).join('')}</div>
      <p class="nota">${ic('plato')} En la página final va la carta completa con todos los platos, fotos y precios.</p>
    </div></section>`;
  }

  function tertulia() {
    return cabecera('La Tertulia · Espacio cultural independiente', 'Noches de música, memoria y literatura', 'Los viernes en la tarde-noche, frente al mar, con artistas y gestores culturales de la región.') + `
    <section class="seccion"><div class="contenedor">
      <div class="titulo"><p class="eti">Algunas ediciones</p><h2>Así se vive La Tertulia</h2></div>
      <div class="eventos">${TERTULIA.map((e) => `<article class="evento"><span class="evento__ic">${ic('musica')}</span><div><span class="evento__dia">Viernes · Tarde-noche</span><h3>${e.titulo}</h3><p>${e.sub}</p></div></article>`).join('')}</div>
      <p class="nota">${ic('musica')} En la página final aquí se publican los próximos eventos con su afiche, fecha y hora.</p>
    </div></section>`;
  }

  function contacto() {
    return cabecera('Contacto', 'Te esperamos frente al mar', 'Escríbenos para reservar o resolver tus dudas.') + `<section class="seccion"><div class="contenedor">${bloqueUbicacion(true)}</div></section>`;
  }

  function bloqueUbicacion(completo) {
    return `<div class="ubicacion">
      <div class="ubicacion__txt"><p class="eti">Visítanos</p><h2>${completo ? 'Dónde estamos' : 'Te esperamos en Riohacha'}</h2>
        <ul class="datos"><li>${ic('lugar')}<span>Calle 1 # 1E-373<br>Riohacha · Mayapo, La Guajira</span></li><li>${ic('chat')}<span><a href="https://wa.me/573017214929" target="_blank" rel="noopener">301 721 4929</a> · <a href="https://wa.me/573223773728" target="_blank" rel="noopener">322 377 3728</a></span></li><li>${ic('reloj')}<span>Horario: [por confirmar]</span></li></ul>
        <a class="boton boton--rojo" href="${wa('Hola, quiero más información')}" target="_blank" rel="noopener">${ic('chat')} Escríbenos</a>
      </div>
      <iframe class="mapa" title="Mapa de Riohacha" loading="lazy" src="https://www.openstreetmap.org/export/embed.html?bbox=-72.925%2C11.535%2C-72.895%2C11.555&amp;layer=mapnik"></iframe>
    </div>`;
  }

  const RUTAS = { inicio, nautica, pasadias, restaurante, tertulia, contacto };
  function render(irArriba = true) {
    const r = (location.hash.slice(1) || 'inicio');
    const ruta = RUTAS[r] ? r : 'inicio';
    $('#app').innerHTML = RUTAS[ruta]();
    document.querySelectorAll('.menu a').forEach((a) => a.classList.toggle('activo', a.dataset.r === ruta));
    $('#menu').classList.remove('abierto'); $('#hamburguesa').setAttribute('aria-expanded', 'false');
    if (irArriba) window.scrollTo(0, 0);
  }
  window.addEventListener('hashchange', () => render());
  document.addEventListener('click', (e) => {
    const f = e.target.closest('[data-f]'); if (f) { filtro = f.dataset.f; render(false); }
    if (e.target.closest('#hamburguesa')) { const m = $('#menu'); m.classList.toggle('abierto'); $('#hamburguesa').setAttribute('aria-expanded', String(m.classList.contains('abierto'))); }
  });
  window.addEventListener('scroll', () => $('#barra').classList.toggle('barra--sombra', window.scrollY > 8), { passive: true });
  render();
})();
