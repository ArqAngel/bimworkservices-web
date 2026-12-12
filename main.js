/* =====================================================
   BIM WORK — contenido editable
   Cambiá estos datos y la página se actualiza sola.
   ===================================================== */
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

// servicios: imagen que sigue al cursor
const sImg = $('#svcImg');
if (sImg) {
  const sImgEl = $('img', sImg);
  $$('.svc').forEach(s => {
    s.addEventListener('mouseenter', () => { sImgEl.src = s.dataset.img; sImg.classList.add('show'); });
    s.addEventListener('mouseleave', () => sImg.classList.remove('show'));
    s.addEventListener('mousemove', e => { sImg.style.left = (e.clientX + 190) + 'px'; sImg.style.top = e.clientY + 'px'; });
  });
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
  if (e.key === 'Escape') { closeLb(); closeArt(); }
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
