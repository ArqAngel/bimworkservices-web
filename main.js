/* =====================================================
   BIM WORK — contenido editable
   Cambiá estos datos y la página se actualiza sola.
   ===================================================== */
/* Detalle de cada servicio (ventana que se abre con el "+" en la página Servicios).
   Texto provisorio: revisalo y ajustalo a tu forma de trabajar. */
const SERVICIOS = [
  { t:'Implementación BIM',
    intro:'Instalamos la metodología BIM en tu estudio, constructora o desarrolladora de forma ordenada y gradual, sin frenar la producción. No se trata solo de cambiar de software: definimos cómo se organiza la información, quién hace qué y cómo se comparte, para que el equipo trabaje con un estándar propio y sostenible en el tiempo.',
    incluye:[
      'Diagnóstico inicial: equipo, proyectos, herramientas y nivel de madurez BIM actual.',
      'Definición de objetivos y usos BIM según el tipo de proyectos de la empresa.',
      'Plan de Ejecución BIM (BEP) y estándares de nomenclatura, codificación y estructura de archivos, tomando como referencia la norma ISO 19650.',
      'Plantilla de proyecto y biblioteca de familias con la identidad gráfica del estudio.',
      'Definición de roles y responsabilidades (BIM manager, coordinador, modeladores).',
      'Organización del entorno común de datos (CDE) y de los flujos de intercambio, incluido IFC.',
      'Proyecto piloto acompañado y capacitación del equipo.'],
    entregables:['Informe de diagnóstico', 'Plan de implementación por etapas', 'BEP y manual de estándares', 'Plantilla y biblioteca de familias'],
    ideal:'Equipos que pasan de CAD a BIM, o que ya usan Revit pero sin un estándar común.' },

  { t:'Modelado BIM',
    intro:'Desarrollamos modelos de arquitectura, estructura e instalaciones con el nivel de desarrollo (LOD) que cada etapa necesita: desde volúmenes de anteproyecto hasta modelos de detalle para obra. El modelo es la fuente única de la documentación: planos, cortes, planillas y cómputos salen de él y se mantienen coherentes entre sí.',
    incluye:[
      'Modelado de arquitectura: muros, losas, carpinterías, cerramientos, terminaciones y equipamiento.',
      'Modelado de estructura: fundaciones, columnas, vigas, losas y escaleras.',
      'Modelado de instalaciones (MEP): sanitarias, pluviales, gas, electricidad y termomecánica.',
      'Modelado a partir de planos CAD, PDF o relevamiento, y modelos conforme a obra (as-built).',
      'Documentación generada desde el modelo: plantas, cortes, vistas, detalles y planillas.',
      'Tablas de cantidades y cómputos métricos.',
      'Niveles de desarrollo de LOD 100 a LOD 400, según el alcance acordado.'],
    entregables:['Modelos nativos de Revit (RVT)', 'Archivos IFC para intercambio', 'Planos en PDF y DWG', 'Planillas y cómputos en Excel'],
    ideal:'Estudios que necesitan sumar capacidad de producción, y desarrolladoras o constructoras que quieren un modelo confiable del edificio.' },

  { t:'Coordinación',
    intro:'Unimos los modelos de cada disciplina en un modelo federado y detectamos las interferencias antes de que lleguen a la obra: una viga que cruza un conducto, una cañería que atraviesa una columna, una bajada que no tiene lugar. Cada conflicto se documenta, se asigna a un responsable y se sigue hasta resolverlo.',
    incluye:[
      'Federación de los modelos de arquitectura, estructura e instalaciones.',
      'Detección de interferencias (clash detection) por sistemas y por niveles.',
      'Filtrado y priorización de conflictos para concentrarse en los que importan.',
      'Informes de interferencias con capturas, ubicación y responsable.',
      'Reuniones periódicas de coordinación con los equipos de cada disciplina.',
      'Registro de incidencias y seguimiento hasta su resolución, en formato BCF cuando aplica.'],
    entregables:['Modelo federado', 'Informes de interferencias', 'Registro de incidencias resueltas y pendientes'],
    ideal:'Proyectos con varias disciplinas y equipos distintos, sobre todo edificios en altura y obras con instalaciones complejas.' },

  { t:'Consultoría y asesoramiento',
    intro:'Te ayudamos a tomar decisiones con información: revisamos tus modelos y procesos, detectamos qué está frenando al equipo y proponemos mejoras concretas y priorizadas. También resolvemos problemas puntuales cuando un proyecto lo necesita.',
    incluye:[
      'Auditoría de modelos: organización, estándares, advertencias, rendimiento y calidad de la información.',
      'Revisión de procesos de trabajo y de intercambio entre disciplinas.',
      'Asesoramiento en software, hardware y licencias según el tamaño y el tipo de equipo.',
      'Estrategia de adopción BIM a mediano plazo.',
      'Apoyo para responder requisitos BIM de clientes o licitaciones (requisitos de información, BEP).',
      'Resolución de problemas puntuales en proyectos en curso.'],
    entregables:['Informe de auditoría', 'Recomendaciones priorizadas', 'Hoja de ruta de mejoras'],
    ideal:'Empresas que ya trabajan en BIM y quieren mejorar resultados, o que deben cumplir requisitos BIM de un cliente.' },

  { t:'Capacitación',
    intro:'Cursos de Revit y metodología BIM pensados para que el equipo aprenda haciendo. Siempre que se puede, trabajamos sobre un proyecto real de la empresa: cada duda es relevante y lo aprendido se aplica al día siguiente.',
    incluye:[
      'Revit Arquitectura, Estructura e Instalaciones (MEP), de nivel inicial a avanzado.',
      'Modelado, familias, vistas, documentación, tablas y cómputos.',
      'Trabajo colaborativo (worksharing) y coordinación entre disciplinas.',
      'Fundamentos de metodología BIM: roles, estándares, BEP e intercambio IFC.',
      'Modalidad in-company o individual, presencial o a distancia.',
      'Programa armado según el nivel y los objetivos del equipo.'],
    entregables:['Programa de capacitación a medida', 'Ejercicios y material de apoyo', 'Seguimiento posterior para consolidar lo aprendido'],
    ideal:'Equipos que empiezan con Revit, o que lo usan y quieren dar el salto a flujos más avanzados.' },

  { t:'Acompañamiento y colaboración',
    intro:'Nos sumamos a tu equipo como un socio técnico, durante el proyecto o la obra. Podés contar con nosotros para resolver dudas, revisar modelos, absorber picos de trabajo o modelar en conjunto, con la continuidad de alguien que ya conoce tus proyectos y tus estándares.',
    incluye:[
      'Soporte técnico mensual por horas: consultas, revisiones y resolución de problemas.',
      'Equipo extendido: modelado y documentación en conjunto en momentos de mayor carga.',
      'Revisiones periódicas de los modelos para mantener la calidad.',
      'Seguimiento de obra apoyado en el modelo: consultas, cambios y actualizaciones.',
      'Mejora continua de plantillas, familias y estándares.'],
    entregables:['Plan de horas o de acompañamiento mensual', 'Revisiones y reportes periódicos'],
    ideal:'Equipos que ya implementaron BIM y quieren sostenerlo, o que necesitan apoyo flexible sin sumar personal fijo.' },

  { t:'Datos y automatización',
    intro:'Un modelo BIM es una base de datos del edificio. Te ayudamos a aprovecharla: extraer información útil, ordenarla y automatizar las tareas repetitivas que hoy consumen horas del equipo.',
    incluye:[
      'Rutinas en Dynamo para automatizar tareas de modelado y documentación.',
      'Herramientas a medida con la API de Revit (C#).',
      'Parámetros compartidos y organización de la información del modelo.',
      'Extracción de datos a Excel, bases de datos o tableros (por ejemplo, Power BI).',
      'Cómputos y planillas automáticas.',
      'Controles de calidad automáticos del modelo.'],
    entregables:['Scripts y herramientas listas para usar', 'Planillas y tableros de datos', 'Documentación de uso'],
    ideal:'Equipos que repiten tareas manuales en cada proyecto, o que necesitan sacar información del modelo para presupuestos, compras o gestión.' },
];


const CONTACTO = {
  email: 'bimworkservices@gmail.com',
  whatsapp: 'https://wa.link/m8e1me',
  linkedin: 'https://www.linkedin.com/in/arqangelperez-bim/',
  behance: 'https://www.behance.net/arq_angelperez',
  instagram: 'https://www.instagram.com/bimwork_ap/',
  linktree: 'https://linktr.ee/arqangelperezbim',
  ciudad: 'Rosario, Santa Fe · Argentina'
};

/* Proyectos. tags: ARQ, EST, MEP, CAP. size: '' | 'wide' | 'half' | 'tall'
   dest:true = aparece en "Proyectos destacados" de la página de inicio */
const PROYECTOS = [
  { dest:true, t:'Torre residencial', c:'Desarrollo privado', tags:['ARQ','EST','MEP'], size:'wide',
    d:'Modelo integral de una torre de viviendas: arquitectura, estructura e instalaciones coordinadas en un único modelo federado, con documentación ejecutiva y detalles constructivos generados desde el modelo.',
    alcance:'Modelado · Coordinación · Documentación',
    imgs:['torre-a-balcon','torre-a','torre-a-corte','torre-a-est','torre-a-mep','detalle-losa'] },
  { dest:true, t:'Iglesia Pueblo Esther', c:'Proyecto propio', tags:['ARQ'], size:'tall',
    d:'Relevamiento y modelado arquitectónico de la iglesia y su sacristía, con vistas axonométricas y documentación de planta.',
    alcance:'Modelado · Documentación',
    imgs:['iglesia-3d','hero-iglesia'] },
  { dest:true, t:'Apolo 25', c:'Edificio de viviendas', tags:['ARQ','EST','MEP'], size:'half',
    d:'Edificio residencial entre medianeras. Modelo de arquitectura, estructura e instalaciones sanitarias con verticales y recorridos coordinados.',
    alcance:'Modelado ARQ · EST · MEP',
    imgs:['apolo','apolo-est','apolo-mep'] },
  { dest:true, t:'Oficinas Techaarg', c:'DOTT + BIM WORK', tags:['ARQ','MEP'], size:'half',
    d:'Proyecto de oficinas desarrollado en colaboración con DOTT: modelo de arquitectura, implantación y documentación de instalaciones.',
    alcance:'Colaboración · Modelado · Documentación',
    imgs:['techaarg','techaarg-3d'] },
  { t:'Vivienda unifamiliar', c:'Cliente privado', tags:['ARQ','EST','MEP'], size:'wide',
    d:'Vivienda de dos plantas modelada en todas sus disciplinas: estructura metálica y de hormigón, instalaciones sanitarias y cortes que muestran la integración del proyecto.',
    alcance:'Modelado integral · Coordinación',
    imgs:['casa','casa-corte','casa-est','casa-mep'] },
  { t:'Edificio Necochea', c:'Urbanic', tags:['ARQ','EST'], size:'tall',
    d:'Torre de viviendas con modelo estructural completo de fundaciones, columnas, vigas y losas, coordinado con la arquitectura.',
    alcance:'Modelado ARQ + EST',
    imgs:['necochea','necochea-axo'] },
  { t:'Edificio de oficinas', c:'Desarrollo corporativo', tags:['EST'], size:'',
    d:'Modelo estructural de un edificio de oficinas en altura, con vistas interiores para revisión de la estructura de hormigón.',
    alcance:'Modelado estructural',
    imgs:['em-3d','em-lineas','em-interior'] },
  { t:'Torre Entre Ríos', c:'M2', tags:['ARQ','EST'], size:'',
    d:'Edificio residencial en altura. Modelo de arquitectura y estructura con visualización realista para presentación.',
    alcance:'Modelado · Visualización',
    imgs:['entrerios-3d','entrerios'] },
  { t:'Edificio Ituzaingó', c:'PR', tags:['ARQ'], size:'',
    d:'Modelo arquitectónico de edificio de viviendas con documentación de detalles de cubierta.',
    alcance:'Modelado · Documentación',
    imgs:['hero-torre'] },
  { t:'Forrajería', c:'ARqTEc', tags:['ARQ'], size:'half',
    d:'Local comercial y vivienda con modelo arquitectónico completo e implantación en el terreno.',
    alcance:'Modelado arquitectónico',
    imgs:['forrajeria-axo','forrajeria'] },
  { t:'Departamentos Calera', c:'Proyecto propio', tags:['ARQ'], size:'half',
    d:'Conjunto de departamentos modulares: estudio de tipologías y modelo arquitectónico.',
    alcance:'Proyecto · Modelado',
    imgs:['eze-axo','eze'] },
  { t:'Camping Juan', c:'Proyecto propio', tags:['ARQ'], size:'',
    d:'Modelo de implantación y equipamiento de un predio recreativo con pileta y áreas comunes.',
    alcance:'Modelado · Implantación',
    imgs:['camping'] },
  { t:'Capacitación Revit', c:'M2', tags:['CAP'], size:'',
    d:'Capacitación in-company en Revit para el equipo técnico, trabajada sobre un proyecto real del estudio.',
    alcance:'Capacitación in-company',
    imgs:['capacitacion','sanitarias'] },
  { t:'Instalaciones en obra', c:'Coordinación MEP', tags:['MEP'], size:'',
    d:'Modelo de instalaciones sanitarias y pluviales con recorridos en subsuelo, tanques y verticales, preparado para la coordinación en obra.',
    alcance:'Modelado MEP · Coordinación',
    imgs:['mep-interior'] },
];

/* Blog: artículos de ejemplo. Reemplazalos por los tuyos. */
const POSTS = [
  { cat:'Guía', fecha:'Diciembre 2026', min:6, img:'datos',
    t:'Cómo empezar a implementar BIM en un estudio chico',
    r:'Cinco pasos concretos para pasar del CAD al modelo sin frenar la producción del equipo.',
    body:`<p>Implementar BIM no empieza instalando un software. Empieza entendiendo cómo trabaja hoy el equipo, qué entrega y dónde pierde tiempo.</p>
<h2>1. Diagnóstico antes que licencias</h2><p>Relevá los proyectos en curso, las herramientas que usan y los entregables que exigen tus clientes. Con eso, definí qué querés lograr en los próximos seis meses.</p>
<h2>2. Un proyecto piloto</h2><p>Elegí un proyecto real, de escala media, y desarrollalo completo en BIM. Es la mejor capacitación posible: aprenden resolviendo problemas propios.</p>
<blockquote>La plantilla es el corazón de la implementación: ahí vive el estándar del estudio.</blockquote>
<h2>3. Plantilla y familias</h2><p>Armá una plantilla con tus rótulos, estilos de línea, vistas y tablas. Cada hora invertida acá se recupera en cada proyecto.</p>
<h2>4. Roles claros</h2><p>Definí quién modela, quién coordina y quién controla la calidad del modelo.</p>
<h2>5. Medir y ajustar</h2><p>Compará tiempos y errores contra proyectos anteriores. La implementación es un proceso, no un evento.</p>` },
  { cat:'Coordinación', fecha:'Noviembre 2026', min:5, img:'torre-a-mep',
    t:'Interferencias: el costo oculto que el modelo hace visible',
    r:'Por qué detectar un cruce entre una viga y una cañería en el modelo vale mucho más que hacerlo en obra.',
    body:`<p>Cada interferencia que se resuelve en obra implica demoliciones, desvíos, horas de mano de obra y, muchas veces, discusiones entre gremios.</p>
<h2>El modelo federado</h2><p>Cuando arquitectura, estructura e instalaciones conviven en un mismo entorno, los cruces aparecen solos. La coordinación deja de depender de superponer planos a ojo.</p>
<blockquote>Resolver un conflicto en el modelo cuesta minutos. En obra, días.</blockquote>
<h2>Cómo lo hacemos</h2><ul><li>Federamos los modelos de cada disciplina.</li><li>Corremos la detección de interferencias por sistemas.</li><li>Priorizamos y asignamos cada conflicto a un responsable.</li><li>Revisamos en reuniones cortas y periódicas.</li></ul>` },
  { cat:'Capacitación', fecha:'Octubre 2026', min:4, img:'capacitacion',
    t:'Aprender Revit sobre tu propio proyecto',
    r:'Por qué las capacitaciones in-company sobre proyectos reales funcionan mejor que los cursos genéricos.',
    body:`<p>Los cursos genéricos enseñan comandos. Las capacitaciones sobre proyectos reales enseñan a resolver.</p>
<h2>Contexto real, problemas reales</h2><p>Cuando el equipo aprende modelando su propio edificio, cada duda es relevante y cada respuesta se aplica al día siguiente.</p>
<blockquote>El objetivo no es saber Revit: es entregar mejores proyectos con Revit.</blockquote>
<h2>Formato</h2><p>Trabajamos en módulos cortos, con práctica guiada y seguimiento posterior para consolidar lo aprendido.</p>` },
];

/* =====================================================
   Lógica de las páginas (no hace falta tocar)
   ===================================================== */
const $ = (s, el=document) => el.querySelector(s);
const $$ = (s, el=document) => [...el.querySelectorAll(s)];
const img = n => `img/${n}.jpg`;

// año
$$('#year').forEach(e => e.textContent = new Date().getFullYear());

// contacto
(function(){
  const links = {
    email: CONTACTO.email && 'mailto:' + CONTACTO.email,
    whatsapp: CONTACTO.whatsapp,
    linkedin: CONTACTO.linkedin, behance: CONTACTO.behance, instagram: CONTACTO.instagram, linktree: CONTACTO.linktree,
  };
  $$('[data-contact]').forEach(a => { const u = links[a.dataset.contact]; if (u) a.href = u; else a.removeAttribute('target'); });
  if (CONTACTO.email) $$('[data-fill="email"]').forEach(e => e.textContent = CONTACTO.email);
  else $$('.c-list [data-contact="email"]').forEach(e => e.style.display = 'none');
  $$('[data-fill="ciudad"]').forEach(e => e.textContent = CONTACTO.ciudad);
})();

// menú
const nav = $('#nav');
const onScroll = () => nav.classList.toggle('scrolled', scrollY > 40);
addEventListener('scroll', onScroll, {passive:true}); onScroll();
$('#burger').onclick = () => nav.classList.toggle('open');
$$('#menu a').forEach(a => a.addEventListener('click', () => nav.classList.remove('open')));

// cinta de texto: duplicar para loop continuo
const mq = $('#marquee'); if (mq) mq.innerHTML += mq.innerHTML;

// aparición al hacer scroll
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), {threshold:.12});
const observeReveal = root => $$('.rv', root).forEach(el => io.observe(el));
observeReveal(document);

// contadores
const co = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return; co.unobserve(e.target);
  const end = +e.target.dataset.count, t0 = performance.now(), dur = 1600;
  const tick = now => { const p = Math.min(1, (now - t0) / dur); e.target.textContent = Math.round(end * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(tick); };
  requestAnimationFrame(tick);
}), {threshold:.6});
$$('[data-count]').forEach(el => co.observe(el));

// servicios: ventana con el detalle
const svcM = $('#svcModal');
function closeSvc() { if (!svcM) return; svcM.classList.remove('open'); svcM.setAttribute('aria-hidden','true'); document.body.style.overflow = ''; }
if (svcM) {
  $$('.svc .plus').forEach(b => b.addEventListener('click', () => {
    const s = SERVICIOS[+b.dataset.svc], n = String(+b.dataset.svc + 1).padStart(2, '0');
    $('#svcMBody').innerHTML = `
      <span class="eyebrow">Servicio ${n}</span>
      <h2 id="svcMTitle">${s.t}</h2>
      <p class="svc-intro">${s.intro}</p>
      <h4>Qué incluye</h4>
      <ul class="svc-inc">${s.incluye.map(x => `<li>${x}</li>`).join('')}</ul>
      <div class="svc-cols">
        <div><h4>Entregables</h4><ul class="svc-ent">${s.entregables.map(x => `<li>${x}</li>`).join('')}</ul></div>
        <div><h4>Ideal para</h4><p>${s.ideal}</p></div>
      </div>
      <a class="btn" href="contacto.html">Consultar por este servicio <span>→</span></a>`;
    $('.svc-box', svcM).scrollTop = 0;
    svcM.classList.add('open'); svcM.setAttribute('aria-hidden','false'); document.body.style.overflow = 'hidden';
    $('#svcClose').focus();
  }));
  $('#svcClose').onclick = closeSvc;
  svcM.addEventListener('click', e => { if (e.target === svcM) closeSvc(); });
}

// proyectos
const grid = $('#projects');
if (grid) {
  const lista = PROYECTOS.map((p, i) => ({p, i})).filter(x => grid.dataset.only !== 'destacados' || x.p.dest);
  grid.innerHTML = lista.map(({p, i}) => `
    <article class="pj rv ${p.size}" data-i="${i}" data-tags="${p.tags.join(' ')}">
      <div class="ph"><img src="${img(p.imgs[0])}" alt="${p.t}" loading="lazy">
        ${p.imgs.length > 1 ? `<span class="count">${p.imgs.length} imágenes</span>` : ''}
        <span class="view">VER</span></div>
      <div class="meta"><div><h3>${p.t}</h3><small>${p.c}</small></div>
        <div class="tags">${p.tags.map(t => `<span>${t}</span>`).join('')}</div></div>
    </article>`).join('');
  observeReveal(grid);
  $$('#filters button').forEach(b => b.onclick = () => {
    $$('#filters button').forEach(x => x.classList.toggle('on', x === b));
    const f = b.dataset.f;
    $$('.pj').forEach(p => p.classList.toggle('hide', f !== 'all' && !p.dataset.tags.split(' ').includes(f)));
  });
}

// galería de proyectos (lightbox)
const lb = $('#lb'); let cur = null, idx = 0;
const tagName = {ARQ:'Arquitectura', EST:'Estructuras', MEP:'Instalaciones', CAP:'Capacitación'};
function showImg(){
  const im = $('#lbImg'); im.style.opacity = 0;
  setTimeout(() => { im.src = img(cur.imgs[idx]); im.alt = cur.t; im.onload = () => im.style.opacity = 1; }, 150);
  $$('#lbThumbs button').forEach((b, j) => b.classList.toggle('on', j === idx));
  $('#lbPrev').style.display = $('#lbNext').style.display = cur.imgs.length > 1 ? '' : 'none';
}
function openLb(i){
  cur = PROYECTOS[i]; idx = 0;
  $('#lbInfo').innerHTML = `<small>${cur.c}</small><h3>${cur.t}</h3><p>${cur.d}</p>
    <dl><div><dt>Disciplinas</dt><dd>${cur.tags.map(t => tagName[t]).join(' · ')}</dd></div>
    <div><dt>Alcance</dt><dd>${cur.alcance}</dd></div>
    <div><dt>Imágenes</dt><dd>${cur.imgs.length}</dd></div></dl>
    <a href="contacto.html" class="btn btn-light" style="margin-top:34px">Quiero algo así <span class="arr">→</span></a>`;
  $('#lbThumbs').innerHTML = cur.imgs.length > 1 ? cur.imgs.map((n, j) => `<button data-j="${j}"><img src="${img(n)}" alt=""></button>`).join('') : '';
  $$('#lbThumbs button').forEach(b => b.onclick = () => { idx = +b.dataset.j; showImg(); });
  showImg(); lb.classList.add('open'); lb.setAttribute('aria-hidden','false'); document.body.style.overflow = 'hidden';
}
function closeLb(){ if (!lb) return; lb.classList.remove('open'); lb.setAttribute('aria-hidden','true'); document.body.style.overflow = ''; }
const step = d => { idx = (idx + d + cur.imgs.length) % cur.imgs.length; showImg(); };
if (lb && grid) {
  grid.addEventListener('click', e => { const p = e.target.closest('.pj'); if (p) openLb(+p.dataset.i); });
  $('#lbClose').onclick = closeLb; $('#lbPrev').onclick = () => step(-1); $('#lbNext').onclick = () => step(1);
}

// blog
const art = $('#article'), postsEl = $('#posts');
function closeArt(){ if (!art) return; art.classList.remove('open'); art.setAttribute('aria-hidden','true'); document.body.style.overflow = ''; }
if (postsEl) {
  postsEl.innerHTML = POSTS.map((p, i) => `
    <article class="post rv ${i ? 'd' + i : ''}" data-i="${i}">
      <div class="ph"><img src="${img(p.img)}" alt="" loading="lazy"></div>
      <div class="pm"><b>${p.cat}</b><span>${p.fecha}</span><span>${p.min} min de lectura</span></div>
      <h3>${p.t}</h3><p>${p.r}</p><span class="more">Leer nota</span>
    </article>`).join('');
  observeReveal(postsEl);
  postsEl.addEventListener('click', e => {
    const el = e.target.closest('.post'); if (!el || !art) return; const p = POSTS[+el.dataset.i];
    $('#artBody').innerHTML = `<header><div class="eyebrow">${p.cat} · ${p.fecha} · ${p.min} min</div><h1>${p.t}</h1><p class="lead">${p.r}</p></header>
      <div class="hero-ph"><img src="${img(p.img)}" alt=""></div><div class="body">${p.body}
      <p style="margin-top:2.5em"><a href="contacto.html" class="btn btn-dark">¿Lo hablamos? <span class="arr">→</span></a></p></div>`;
    art.scrollTop = 0; art.classList.add('open'); art.setAttribute('aria-hidden','false'); document.body.style.overflow = 'hidden';
  });
  $('#artClose').onclick = closeArt;
}

// teclado
addEventListener('keydown', e => {
  if (e.key === 'Escape') { closeLb(); closeArt(); closeSvc(); }
  if (lb && lb.classList.contains('open')) { if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1); }
});

// formulario → se envía por el servidor (contacto.php en Hostinger).
// Si el servidor no responde (por ejemplo, viendo la página en tu PC), abre el correo con el mensaje armado.
const form = $('#form');
if (form) form.addEventListener('submit', async e => {
  e.preventDefault();
  const btn = $('button[type=submit]', form), note = $('.form-note', form);
  const f = new FormData(form);
  const intereses = f.getAll('interes').join(', ') || '—';
  const body = `Nombre: ${f.get('nombre')}\nEmpresa: ${f.get('empresa') || '—'}\nEmail: ${f.get('email')}\nMe interesa: ${intereses}\n\n${f.get('mensaje')}`;
  btn.disabled = true; btn.style.opacity = .5;
  try {
    const r = await fetch('contacto.php', { method:'POST', body:f, headers:{'Accept':'application/json'} });
    const j = await r.json();
    if (!j.ok) throw new Error(j.error || 'error');
    form.reset();
    note.textContent = '¡Gracias! Recibimos tu mensaje y te respondemos dentro de las 48 h hábiles.';
    note.style.color = 'var(--ink)';
  } catch (err) {
    location.href = `mailto:${CONTACTO.email}?subject=${encodeURIComponent('Consulta web — ' + f.get('nombre'))}&body=${encodeURIComponent(body)}`;
  } finally { btn.disabled = false; btn.style.opacity = ''; }
});

// enlaces viejos de una sola página (ej: bimworkservices.com/#proyectos) → página nueva
(function(){
  const map = {'#servicios':'servicios.html','#proyectos':'proyectos.html','#nosotros':'nosotros.html','#blog':'blog.html','#contacto':'contacto.html'};
  if (document.body.classList.contains('pg-index') && map[location.hash]) location.replace(map[location.hash]);
})();
