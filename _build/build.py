# -*- coding: utf-8 -*-
"""
Generador de páginas de BIM WORK.
Arma cada página (index.html, servicios.html, ...) uniendo el menú, el pie y las
secciones de la carpeta _build/partes. Para regenerar:  python _build/build.py
"""
import io, os

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PARTES = os.path.join(RAIZ, '_build', 'partes')
VERSION = '16'  # subir cuando cambian styles.css o main.js (evita la caché del navegador)
DOMINIO = 'https://bimworkservices.com/'

def parte(nombre):
    return io.open(os.path.join(PARTES, nombre + '.html'), encoding='utf-8').read()

MENU = [('index.html', 'Inicio'), ('servicios.html', 'Servicios'), ('proyectos.html', 'Proyectos'),
        ('nosotros.html', 'Nosotros'), ('blog.html', 'Blog')]

BOTON = {'servicios': ('Ver servicios', '#servicios'), 'proyectos': ('Ver proyectos', '#proyectos'),
         'nosotros': ('Conocé el estudio', '#nosotros'), 'blog': ('Leer las notas', '#blog'),
         'contacto': ('Escribinos', '#contacto')}

def portada(eyebrow, titulo, bajada, imagen, nombre):
    """Encabezado de las páginas interiores: pantalla completa, como el de Inicio."""
    txt, href = BOTON[nombre]
    return f'''<!-- ============ PORTADA ============ -->
<header class="page-hero">
  <div class="page-hero-img"><img src="img/{imagen}.jpg" alt=""></div>
  <div class="grid-lines"></div>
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
    titulo='BIM WORK — BIM Services',
    desc='Implementación, modelado, coordinación, consultoría y capacitación BIM para arquitectura, estructuras, instalaciones y construcción. Rosario, Argentina.',
    imagen='hero-iglesia',
    cuerpo=['hero', 'marquee', 'intro', 'inicio-servicios', 'inicio-proyectos', 'clientes', 'cta'],
    extras=['lightbox']),
  'servicios': dict(
    titulo='Servicios — BIM WORK',
    desc='Implementación BIM, modelado ARQ, EST y MEP, coordinación, consultoría, capacitación, acompañamiento y automatización.',
    imagen='em-lineas',
    portada=('Servicios', 'Todo lo que tu equipo <em>necesita</em> para trabajar en BIM.',
             'Desde el primer diagnóstico hasta el último plano de obra. Podemos sumarnos a una etapa puntual o acompañar todo el proceso.'),
    cuerpo=['servicios', 'disciplinas', 'proceso', 'cta'],
    extras=['svc-modal']),
  'proyectos': dict(
    titulo='Proyectos — BIM WORK',
    desc='Proyectos modelados en BIM para estudios, desarrolladoras y constructoras: arquitectura, estructuras e instalaciones.',
    imagen='techaarg-3d',
    portada=('Proyectos', 'Obras que ya <em>existen</em> en el modelo.',
             'Una selección de trabajos para estudios, desarrolladoras y constructoras. Hacé clic en cada uno para ver más imágenes.'),
    cuerpo=['proyectos', 'clientes', 'cta'],
    extras=['lightbox']),
  'nosotros': dict(
    titulo='Nosotros — BIM WORK',
    desc='BIM WORK es un equipo de arquitectura y tecnología que traduce la metodología BIM a resultados concretos.',
    imagen='hero-torre',
    portada=('Nosotros', 'Arquitectos que <em>hablan</em> BIM.',
             'Tecnología al servicio de la forma en que trabaja la gente, en el tablero y en la obra.'),
    cuerpo=['nosotros', 'clientes', 'cta']),
  'blog': dict(
    titulo='Blog — BIM WORK',
    desc='Ideas, guías y experiencias de proyecto para equipos que están dando el salto a BIM.',
    imagen='necochea',
    portada=('Blog', 'Notas sobre <em>BIM</em>, obra y tecnología.',
             'Ideas, guías y experiencias de proyecto para equipos que están dando el salto a BIM.'),
    cuerpo=['blog', 'cta'],
    extras=['articulo']),
  'contacto': dict(
    titulo='Contacto — BIM WORK',
    desc='Contanos en qué etapa está tu equipo y armamos juntos una propuesta a medida. Rosario, Santa Fe, Argentina.',
    imagen='forrajeria',
    portada=('Contacto', 'Hablemos de <em>tu</em> proyecto.',
             'Contanos en qué etapa está tu equipo y armamos juntos una propuesta a medida.'),
    cuerpo=['contacto']),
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
      <img src="img/logo-bw-blanco.png" alt="">
      <div><span>BIM WORK</span><small>BIM SERVICES</small></div>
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
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;1,300;1,400&family=Manrope:wght@400;500;600;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="styles.css?v={VERSION}">
</head>
<body class="pg-{nombre}">

{nav(nombre)}
{cuerpo}
{parte('footer')}
{extras}
<script src="main.js?v={VERSION}"></script>
</body>
</html>
'''

for nombre, p in PAGINAS.items():
    io.open(os.path.join(RAIZ, nombre + '.html'), 'w', encoding='utf-8', newline='\n').write(pagina(nombre, p))
    print('ok', nombre + '.html')
