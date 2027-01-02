# -*- coding: utf-8 -*-
"""
Generador de páginas de BIM WORK.
Arma cada página (index.html, servicios.html, ...) uniendo el menú, el pie y las
secciones de la carpeta _build/partes. Para regenerar:  python _build/build.py
"""
import io, os

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PARTES = os.path.join(RAIZ, '_build', 'partes')
VERSION = '87'  # subir cuando cambian styles.css o main.js (evita la caché del navegador)
DOMINIO = 'https://bimworkservices.com/'

def parte(nombre):
    return io.open(os.path.join(PARTES, nombre + '.html'), encoding='utf-8').read()

MENU = [('index.html', 'Inicio'), ('servicios.html', 'Servicios'), ('proyectos.html', 'Proyectos'),
        ('nosotros.html', 'Nosotros'), ('blog.html', 'Blog')]

BOTON = {'servicios': ('Ver servicios', '#servicios'), 'proyectos': ('Ver proyectos', '#proyectos'),
         'nosotros': ('Conocé el estudio', '#nosotros'), 'blog': ('Leer las notas', '#blog'),
         'contacto': ('Escribinos', '#contacto')}

def img_portada(imagen):
    """Si existe img/<imagen>-movil.jpg, el celular usa esa versión (más alejada)."""
    img = f'<img src="img/{imagen}.jpg?v=2" alt="">'
    if os.path.exists(os.path.join(RAIZ, 'img', imagen + '-movil.jpg')):
        return f'<picture><source media="(max-width:680px)" srcset="img/{imagen}-movil.jpg?v=1">{img}</picture>'
    return img

def portada(eyebrow, titulo, bajada, imagen, nombre):
    """Encabezado de las páginas interiores: pantalla completa, como el de Inicio."""
    txt, href = BOTON[nombre]
    return f'''<!-- ============ PORTADA ============ -->
<header class="page-hero">
  <div class="page-hero-img">{img_portada(imagen)}</div>
  <div class="scroll-cue">SCROLL</div>
  <div class="wrap">
    <div class="eyebrow">{eyebrow}</div>
    <h1>{titulo}</h1>
    <div class="hero-foot">
      <p>{bajada}</p>
      <a href="{href}" class="btn btn-light">{txt} <span class="arr">↓</span></a>
    </div>
  </div>
</header>
'''

PAGINAS = {
  'index': dict(
    titulo='Servicios BIM en Rosario, Argentina: modelado y coordinación | BIM WORK',
    desc='Detectamos los errores de tu obra antes de construirla. Modelado, coordinación, implementación y capacitación BIM. Primera reunión sin cargo.',
    imagen='hero-iglesia',
    cuerpo=['hero', 'marquee', 'intro', 'inicio-servicios', 'inicio-proyectos', 'clientes', 'cta'],
    extras=['lightbox']),
  'servicios': dict(
    titulo='Modelado, coordinación e implementación BIM en Revit | BIM WORK',
    desc='Implementación BIM, modelado ARQ, EST y MEP, coordinación, consultoría, capacitación, acompañamiento y automatización.',
    imagen='servicios-apolo',
    portada=('Servicios', 'Del primer modelo <em>al último plano de obra.</em>',
             'Modelado y documentación, coordinación de proyecto, cómputos y presupuestos, y BIM para tu equipo. Podés contratar sólo lo que necesitás o el proceso completo.'),
    cuerpo=['servicios', 'disciplinas', 'proceso', 'faq', 'clientes', 'cta'],
    extras=['svc-modal']),
  'proyectos': dict(
    titulo='Proyectos BIM: edificios, viviendas e instalaciones | BIM WORK',
    desc='Proyectos modelados en BIM para estudios, desarrolladoras y constructoras: arquitectura, estructuras e instalaciones.',
    imagen='proyectos-echesortu-bn',
    portada=('Proyectos', 'Obras que ya <em>existen</em> en el modelo.',
             'Una selección de trabajos para estudios, desarrolladoras y constructoras. Hacé clic en cada uno para ver más imágenes.'),
    cuerpo=['proyectos', 'clientes', 'cta'],
    extras=['lightbox']),
  'nosotros': dict(
    titulo='Estudio de arquitectura y BIM en Rosario | BIM WORK',
    desc='Diez años de BIM, una maestría y muchas horas de obra. Conocé a Angel Pérez, arquitecto y fundador de BIM WORK, en Rosario.',
    imagen='nosotros-terraza-bn',
    portada=('Nosotros', 'Pensamos en el tablero. Pisamos la <em>obra</em>.',
             'Dos lugares que suelen hablar idiomas distintos. Trabajamos en los dos desde hace años.'),
    cuerpo=['nosotros', 'clientes', 'cta']),
  'blog': dict(
    titulo='Blog sobre BIM, Revit y coordinación de obra | BIM WORK',
    desc='Ideas, guías y experiencias de proyecto para equipos que están dando el salto a BIM.',
    imagen='iglesia-3d',
    portada=('Blog', 'Notas sobre <em>BIM</em>, obra y tecnología.',
             'Ideas, guías y experiencias de proyecto para equipos que están dando el salto a BIM.'),
    cuerpo=['blog', 'clientes', 'cta'],
    extras=['articulo']),
  'contacto': dict(
    titulo='Contacto: primera reunión BIM sin cargo | BIM WORK',
    desc='Contanos sobre tu proyecto y coordinamos una primera reunión sin cargo y sin compromiso. Rosario, Santa Fe, Argentina.',
    imagen='contacto-echesortu-bn',
    portada=('Contacto', 'Hablemos de <em>tu</em> proyecto.',
             'Contanos en qué etapa está tu equipo. La primera reunión es sin cargo y sin compromiso.'),
    cuerpo=['contacto', 'faq']),
}

def nav(actual):
    items = '\n'.join(
        f'      <a href="{href}"{" class=\"active\" aria-current=\"page\"" if href == actual + ".html" else ""}>{txt}</a>'
        for href, txt in MENU)
    hablemos_activo = ' active' if actual == 'contacto' else ''
    return f'''<!-- ============ NAV ============ -->
<nav class="nav" id="nav">
  <div class="wrap">
    <a href="index.html" class="brand" aria-label="BIM WORK, inicio">
      <img src="img/logo-bw-blanco.svg" alt="">
      <div><span>BIMWORK</span><small>BIM SERVICES</small></div>
    </a>
    <div class="menu" id="menu">
{items}
      <a href="contacto.html" class="btn btn-ghost{hablemos_activo}">Hablemos <span class="arr">→</span></a>
    </div>
    <button class="burger" id="burger" aria-label="Abrir menú"><i></i><i></i></button>
  </div>
</nav>
'''

def pagina(nombre, p):
    url = DOMINIO + ('' if nombre == 'index' else nombre + '.html')
    cuerpo = ''
    if 'portada' in p:
        cuerpo += portada(*p['portada'], p['imagen'], nombre)
    cuerpo += '\n'.join(parte(x) for x in p['cuerpo'])
    extras = '\n'.join(parte(x) for x in p.get('extras', []))
    return f'''<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{p['titulo']}</title>
<meta name="description" content="{p['desc']}">
<link rel="icon" href="img/logo-bw-negro.png">
<link rel="canonical" href="{url}">
<!-- vista previa al compartir el link (WhatsApp, LinkedIn, etc.) -->
<meta property="og:type" content="website">
<meta property="og:url" content="{url}">
<meta property="og:title" content="{p['titulo']}">
<meta property="og:description" content="{p['desc']}">
<meta property="og:image" content="{DOMINIO}img/{p['imagen']}.jpg">
<meta property="og:locale" content="es_AR">
<meta name="twitter:card" content="summary_large_image">
<link rel="stylesheet" href="styles.css?v={VERSION}">
</head>
<body class="pg-{nombre}">

{nav(nombre)}
{cuerpo}
{parte('footer')}
<a class="talk-float" href="contacto.html">Hablemos <span class="arr">→</span></a>
<a class="wa-float" href="https://wa.me/5493417406148?text=Hola%20BIM%20WORK%2C%20quisiera%20hacer%20una%20consulta." target="_blank" rel="noopener" aria-label="Escribinos por WhatsApp"><svg viewBox="0 0 32 32" aria-hidden="true"><path fill="currentColor" d="M16 3C9 3 3.3 8.6 3.3 15.6c0 2.3.6 4.4 1.7 6.3L3.2 28.8l7.1-1.8c1.8 1 3.8 1.5 5.9 1.5h.1c7 0 12.7-5.7 12.7-12.6C28.9 8.7 23 3 16 3zm0 23.2h-.1c-1.9 0-3.7-.5-5.3-1.4l-.4-.2-4.2 1.1 1.1-4.1-.3-.4c-1-1.6-1.6-3.5-1.6-5.5C5.3 9.8 10.1 5.1 16 5.1c5.8 0 10.6 4.7 10.6 10.5 0 5.9-4.8 10.6-10.6 10.6zm5.8-7.9c-.3-.2-1.9-.9-2.2-1-.3-.1-.5-.2-.7.2-.2.3-.8 1-1 1.2-.2.2-.4.2-.7.1-.3-.2-1.4-.5-2.6-1.6-1-.9-1.6-1.9-1.8-2.2-.2-.3 0-.5.1-.7l.5-.6c.2-.2.2-.3.3-.5.1-.2 0-.4 0-.6l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.2 1.1-1.2 2.8s1.2 3.2 1.4 3.5c.2.2 2.4 3.6 5.7 5 .8.3 1.4.5 1.9.7.8.3 1.5.2 2.1.1.6-.1 1.9-.8 2.2-1.5.3-.7.3-1.4.2-1.5-.1-.2-.3-.3-.6-.4z"/></svg></a>
{extras}
<script src="main.js?v={VERSION}"></script>
</body>
</html>
'''

for nombre, p in PAGINAS.items():
    io.open(os.path.join(RAIZ, nombre + '.html'), 'w', encoding='utf-8', newline='\n').write(pagina(nombre, p))
    print('ok', nombre + '.html')

# mapa del sitio y robots.txt para los buscadores (privacidad.html no va: tiene noindex)
urls = ''.join(f'  <url><loc>{DOMINIO}{"" if n == "index" else n + ".html"}</loc></url>\n' for n in PAGINAS)
io.open(os.path.join(RAIZ, 'sitemap.xml'), 'w', encoding='utf-8', newline='\n').write(
    '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + urls + '</urlset>\n')
io.open(os.path.join(RAIZ, 'robots.txt'), 'w', encoding='utf-8', newline='\n').write(
    f'User-agent: *\nAllow: /\n\nSitemap: {DOMINIO}sitemap.xml\n')
print('ok sitemap.xml y robots.txt')
