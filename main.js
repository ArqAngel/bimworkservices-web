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

/* Proyectos (importados de Behance, diciembre 2026). tags: ARQ, EST, MEP, CAP, VIV (viviendas), EDI (edificios).
   size (solo en Inicio): '' | 'wide' | 'half' | 'tall'. Las imágenes 'bh/...' vienen de Behance. */
const PROYECTOS = [
  { dest:true, t:'Torre Río Alto', c:'Edificio de viviendas', tags:['ARQ','EST','MEP','EDI'], size:'wide',
    d:'Modelo integral de una torre de viviendas: arquitectura, estructura e instalaciones coordinadas en un único modelo federado, con plantas, cortes y detalles generados desde el modelo.',
    alcance:'Modelado · Coordinación · Documentación',
    imgs:['bh/rio-alto-03','bh/rio-alto-01','bh/rio-alto-02','bh/rio-alto-04','bh/rio-alto-05','bh/rio-alto-06','bh/rio-alto-07','bh/rio-alto-08','bh/rio-alto-09','bh/rio-alto-10','bh/rio-alto-11','bh/rio-alto-12'] },
  { dest:true, t:'Campanario Pueblo Esther', c:'Iglesia · Pueblo Esther, Santa Fe', tags:['ARQ'], size:'tall',
    d:'Diseño del campanario de la iglesia de Pueblo Esther: relevamiento del edificio existente, modelo arquitectónico y documentación del proyecto.',
    alcance:'Relevamiento · Proyecto · Documentación',
    imgs:['bh/campanario-02','bh/campanario-01','bh/campanario-10','bh/campanario-06','bh/campanario-07','bh/campanario-08','bh/campanario-09','bh/campanario-03','bh/campanario-04','bh/campanario-05','bh/campanario-11','bh/campanario-12','bh/campanario-13','bh/campanario-14'] },
  { dest:true, t:'Apolo 25', c:'Edificio de viviendas', tags:['ARQ','EST','MEP','EDI'], size:'half',
    d:'Edificio residencial entre medianeras. Modelo de arquitectura, estructura e instalaciones, con detalles constructivos y documentación ejecutiva.',
    alcance:'Modelado multidisciplinar · Detalles',
    imgs:['bh/a25-01','bh/a25-02','bh/a25-03','bh/a25-04','bh/a25-05','bh/a25-06','bh/a25-07','bh/a25-08','bh/a25-09','bh/a25-10','bh/a25-11','bh/a25-12','bh/a25-13','bh/a25-14'] },
  { dest:true, t:'Techaarg', c:'Nave industrial y oficinas · DOTT + BIM WORK', tags:['ARQ','MEP'], size:'half',
    d:'Nave industrial con oficinas, desarrollada en colaboración con DOTT: modelo de arquitectura, implantación y documentación de instalaciones.',
    alcance:'Colaboración · Modelado · Documentación',
    imgs:['bh/techaarg-nave-01','bh/techaarg-nave-02'] },
  { t:'Edificio Verona', c:'Edificio de viviendas', tags:['ARQ','EST','MEP','EDI'], size:'',
    d:'Torre de viviendas modelada en todas sus disciplinas: arquitectura, estructura e instalaciones sanitarias con planos de recorridos y verticales.',
    alcance:'Modelado multidisciplinar · Documentación MEP',
    imgs:['bh/verona-01','bh/verona-02','bh/verona-03','bh/verona-04','bh/verona-05','bh/verona-06','bh/verona-07','bh/verona-08','bh/verona-09','bh/verona-10','bh/verona-11','bh/verona-12','bh/verona-13','bh/verona-14'] },
  { t:'Edificio Miró', c:'Edificio de oficinas', tags:['ARQ','EST','EDI'], size:'',
    d:'Edificio de oficinas en altura: modelo de arquitectura y estructura de hormigón, con vistas interiores para revisión y documentación de plantas.',
    alcance:'Modelado ARQ + EST',
    imgs:['bh/miro-01','bh/miro-02','bh/miro-03','bh/miro-04','bh/miro-05','bh/miro-06'] },
  { t:'Edificio Noruega', c:'Edificio de viviendas', tags:['ARQ','EST','MEP','EDI'], size:'',
    d:'Edificio residencial con modelo de arquitectura, estructura e instalaciones, coordinado en Navisworks para detectar interferencias.',
    alcance:'Modelado · Coordinación',
    imgs:['bh/noruega-01','bh/noruega-02','bh/noruega-03','bh/noruega-04','bh/noruega-05','bh/noruega-06','bh/noruega-07'] },
  { t:'Edificio Libertad', c:'Conducción técnica de arquitectura', tags:['ARQ','EDI'], size:'',
    d:'Conducción técnica de arquitectura en un edificio con la estructura terminada: desarrollo completo de la arquitectura, definición de detalles y documentación, con seguimiento en obra.',
    alcance:'Proyecto · Documentación · Obra',
    imgs:['bh/libertad-04','bh/libertad-01','bh/libertad-02','bh/libertad-03','bh/libertad-05','bh/libertad-06','bh/libertad-07','bh/libertad-08','bh/libertad-09','bh/libertad-10','bh/libertad-11','bh/libertad-12'] },
  { t:'Edificio Necochea', c:'Urbanic', tags:['EST','EDI'], size:'',
    d:'Torre de viviendas con modelo estructural completo de fundaciones, columnas, vigas y losas, coordinado con la arquitectura.',
    alcance:'Modelado estructural',
    imgs:['bh/necochea-bh-01'] },
  { t:'Torre Entre Ríos', c:'M2', tags:['EST','EDI'], size:'',
    d:'Edificio residencial en altura: modelo estructural completo para coordinación y documentación.',
    alcance:'Modelado estructural',
    imgs:['bh/entre-rios-01'] },
  { t:'Glaaz', c:'Edificio en altura', tags:['EST','EDI'], size:'',
    d:'Modelo estructural de un edificio en altura, con fundaciones profundas, columnas, vigas y losas.',
    alcance:'Modelado estructural',
    imgs:['bh/glaaz-01'] },
  { t:'Edificio pequeño', c:'Edificio de viviendas', tags:['ARQ','EST','MEP','EDI'], size:'',
    d:'Edificio de pocas plantas documentado desde el modelo: plantas, cortes, planillas e instalaciones.',
    alcance:'Modelado · Documentación',
    imgs:['bh/edificio-pequeno-06','bh/edificio-pequeno-10','bh/edificio-pequeno-01','bh/edificio-pequeno-02','bh/edificio-pequeno-03','bh/edificio-pequeno-04','bh/edificio-pequeno-05','bh/edificio-pequeno-07','bh/edificio-pequeno-08','bh/edificio-pequeno-09','bh/edificio-pequeno-11','bh/edificio-pequeno-12'] },
  { t:'Casa Gómez', c:'Vivienda unifamiliar', tags:['ARQ','MEP','VIV'], size:'',
    d:'Vivienda de dos plantas: modelo arquitectónico, instalaciones sanitarias y documentación completa de plantas, cortes y vistas.',
    alcance:'Modelado · Documentación',
    imgs:['bh/casa-gomez-01','bh/casa-gomez-02','bh/casa-gomez-03','bh/casa-gomez-04','bh/casa-gomez-05','bh/casa-gomez-06','bh/casa-gomez-07','bh/casa-gomez-08','bh/casa-gomez-09','bh/casa-gomez-10','bh/casa-gomez-11','bh/casa-gomez-12','bh/casa-gomez-13','bh/casa-gomez-14'] },
  { t:'Punta Chacra', c:'Vivienda unifamiliar', tags:['ARQ','MEP','VIV'], size:'',
    d:'Vivienda en un solo nivel con documentación ejecutiva completa: plantas, cortes, detalles e instalaciones.',
    alcance:'Modelado · Documentación ejecutiva',
    imgs:['bh/punta-chacra-01','bh/punta-chacra-02','bh/punta-chacra-03','bh/punta-chacra-04','bh/punta-chacra-05','bh/punta-chacra-06','bh/punta-chacra-07','bh/punta-chacra-08','bh/punta-chacra-09','bh/punta-chacra-10','bh/punta-chacra-11','bh/punta-chacra-12','bh/punta-chacra-13','bh/punta-chacra-14'] },
  { t:'Casa Echesortu', c:'Vivienda unifamiliar', tags:['ARQ','VIV'], size:'',
    d:'Vivienda entre medianeras: modelo arquitectónico, despiece axonométrico y documentación de plantas y cortes.',
    alcance:'Modelado · Documentación',
    imgs:['bh/casa-echesortu-01','bh/casa-echesortu-02','bh/casa-echesortu-03','bh/casa-echesortu-04','bh/casa-echesortu-05','bh/casa-echesortu-06','bh/casa-echesortu-07'] },
  { t:'Casa Martínez', c:'Vivienda unifamiliar', tags:['ARQ','MEP','VIV'], size:'',
    d:'Documentación de arquitectura e instalaciones sanitarias de una vivienda: plantas, recorridos y esquemas.',
    alcance:'Documentación ARQ + MEP',
    imgs:['bh/casa-martinez-01','bh/casa-martinez-02','bh/casa-martinez-03','bh/casa-martinez-04','bh/casa-martinez-05','bh/casa-martinez-06','bh/casa-martinez-07','bh/casa-martinez-08'] },
  { t:'Casa Roldán', c:'Vivienda unifamiliar', tags:['ARQ','VIV'], size:'',
    d:'Vivienda de una planta: modelo arquitectónico con interiores, equipamiento y estudios de volumen.',
    alcance:'Modelado · Interiores',
    imgs:['bh/casa-roldan-01','bh/casa-roldan-02','bh/casa-roldan-03','bh/casa-roldan-04','bh/casa-roldan-05','bh/casa-roldan-06','bh/casa-roldan-07'] },
  { t:'Casa estructura', c:'Vivienda unifamiliar', tags:['EST','VIV'], size:'',
    d:'Modelo estructural de una vivienda: fundaciones, columnas, vigas y losas de hormigón modeladas en Revit.',
    alcance:'Modelado estructural',
    imgs:['bh/casa-anonima-01','bh/casa-anonima-02','bh/casa-anonima-03','bh/casa-anonima-04','bh/casa-anonima-05','bh/casa-anonima-06','bh/casa-anonima-07','bh/casa-anonima-08'] },
  { t:'Casa Ibarlucea', c:'Vivienda unifamiliar', tags:['ARQ','VIV'], size:'',
    d:'Vivienda de dos plantas con piscina: modelo arquitectónico y vistas de conjunto.',
    alcance:'Modelado arquitectónico',
    imgs:['bh/casa-ibarlucea-01','bh/casa-ibarlucea-02','bh/casa-ibarlucea-03','bh/casa-ibarlucea-04','bh/casa-ibarlucea-05','bh/casa-ibarlucea-planta-baja','bh/casa-ibarlucea-planta-alta','bh/casa-ibarlucea-axonometria'] },
  { t:'Panadería Gula', c:'Local comercial', tags:['ARQ'], size:'',
    d:'Local gastronómico con producción a la vista: modelo arquitectónico, cortes fugados y plantas de equipamiento.',
    alcance:'Modelado · Documentación',
    imgs:['bh/panaderia-gula-01','bh/panaderia-gula-02','bh/panaderia-gula-03','bh/panaderia-gula-04','bh/panaderia-gula-05','bh/panaderia-gula-06'] },
  { t:'Casa Lorena', c:'Vivienda unifamiliar', tags:['ARQ','VIV'], size:'',
    d:'Vivienda con piscina: modelo arquitectónico e implantación en el terreno.',
    alcance:'Modelado arquitectónico',
    imgs:['bh/casa-lorena-01','bh/casa-lorena-02'] },
  { t:'Casa Álvarez', c:'Vivienda unifamiliar', tags:['ARQ','VIV'], size:'',
    d:'Vivienda en planta baja: modelo arquitectónico y documentación.',
    alcance:'Modelado · Documentación',
    imgs:['bh/casa-alvarez-01','bh/casa-alvarez-02'] },
  { t:'Casa del Tren', c:'Vivienda unifamiliar', tags:['ARQ','VIV'], size:'',
    d:'Vivienda de dos plantas: modelo arquitectónico con cortes fugados del interior.',
    alcance:'Modelado arquitectónico',
    imgs:['bh/casa-del-tren-01','bh/casa-del-tren-02'] },
  { t:'Casa Roldán II', c:'Vivienda unifamiliar', tags:['ARQ','VIV'], size:'',
    d:'Vivienda con piscina y galería: modelo arquitectónico e implantación.',
    alcance:'Modelado arquitectónico',
    imgs:['bh/casa-roldan-2-01'] },
  { t:'Casa Javier', c:'Vivienda unifamiliar', tags:['ARQ','VIV'], size:'',
    d:'Vivienda en terreno alargado: modelo arquitectónico e implantación.',
    alcance:'Modelado arquitectónico',
    imgs:['bh/casa-javier-01'] },
  { t:'Departamentos Calera', c:'Proyecto propio', tags:['ARQ','VIV'], size:'',
    d:'Conjunto de departamentos modulares: estudio de tipologías y modelo arquitectónico.',
    alcance:'Proyecto · Modelado',
    imgs:['bh/dpto-eze-01'] },
  { t:'Forrajería', c:'ARqTEc', tags:['ARQ'], size:'',
    d:'Local comercial y vivienda con modelo arquitectónico completo e implantación en el terreno.',
    alcance:'Modelado arquitectónico',
    imgs:['bh/forrajeria-bh-01'] },
  { t:'Consultorio Sergio', c:'Consultorio', tags:['ARQ'], size:'',
    d:'Remodelación de un consultorio: modelo arquitectónico y planta de equipamiento.',
    alcance:'Modelado · Documentación',
    imgs:['bh/consultorio-sergio-01','bh/consultorio-sergio-02'] },
  { t:'Camping Juan', c:'Proyecto propio', tags:['ARQ'], size:'',
    d:'Modelo de implantación y equipamiento de un predio recreativo con pileta y áreas comunes.',
    alcance:'Modelado · Implantación',
    imgs:['bh/camping-juan-01'] },
  { t:'Edificio Ituzaingó', c:'PR', tags:['ARQ','EDI'], size:'',
    d:'Modelo arquitectónico de edificio de viviendas con documentación de detalles de cubierta.',
    alcance:'Modelado · Documentación',
    imgs:['hero-torre'] },
  { t:'Vivienda unifamiliar', c:'Cliente privado', tags:['ARQ','EST','MEP','VIV'], size:'',
    d:'Vivienda de dos plantas modelada en todas sus disciplinas: estructura metálica y de hormigón, instalaciones sanitarias y cortes que muestran la integración del proyecto.',
    alcance:'Modelado integral · Coordinación',
    imgs:['casa','casa-corte','casa-est','casa-mep'] },
  { t:'Instalaciones en obra', c:'Coordinación MEP', tags:['MEP'], size:'',
    d:'Modelo de instalaciones sanitarias y pluviales con recorridos en subsuelo, tanques y verticales, preparado para la coordinación en obra.',
    alcance:'Modelado MEP · Coordinación',
    imgs:['mep-interior'] },
  { t:'Capacitación Revit', c:'M2', tags:['CAP'], size:'',
    d:'Capacitación in-company en Revit para el equipo técnico, trabajada sobre un proyecto real del estudio.',
    alcance:'Capacitación in-company',
    imgs:['capacitacion','sanitarias'] },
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
  { cat:'Coordinación', fecha:'Noviembre 2026', min:8, img:'blog-clash-detective',
    t:'Interferencias: el costo oculto que el modelo hace visible',
    r:'¿Cuánto puede costarte descubrir en obra un conflicto que ya estaba oculto en tus modelos? Así coordinamos proyectos con Navisworks antes de construirlos.',
    body:`<p>Una cañería que atraviesa una viga, un conducto que no entra en el cielorraso, un tablero sin espacio para abrir la puerta. Cada uno de esos conflictos ya estaba en los planos; la diferencia es si lo descubrís en el modelo o con la obra en marcha.</p>
<p>La coordinación BIM con Navisworks permite revisar el proyecto antes de construirlo: se integran arquitectura, estructura e instalaciones para detectar errores, analizar recorridos y evaluar la constructibilidad. El resultado es menos retrabajo, menos cambios tardíos y menos decisiones bajo presión en obra.</p>
<blockquote>Resolver un conflicto en el modelo cuesta minutos. En obra, días.</blockquote>
<h2>Claves principales</h2>
<ul><li>Coordinar antes de construir permite anticipar conflictos.</li><li>El modelo federado da una lectura global del proyecto.</li><li>La detección de interferencias reduce retrabajos costosos.</li><li>Navisworks no reemplaza el criterio del equipo: lo potencia.</li></ul>

<h2>Qué es la coordinación BIM y por qué importa</h2>
<p>Es revisar, antes de la obra, cómo interactúan las disciplinas: arquitectura, estructura, eléctrica, sanitaria, termomecánica y contra incendios. Una solución pensada para una disciplina puede afectar a otra, y un modelo coordinado lo muestra a tiempo.</p>
<p>Requiere responsables definidos, criterios compartidos y una gestión de información ordenada, con cada archivo en una ubicación y una nomenclatura conocidas. La calidad del resultado depende de la precisión y la actualización de los modelos: un modelo incompleto da resultados erróneos aunque el análisis sea correcto.</p>

<h2>Navisworks dentro del flujo BIM</h2>
<p>Navisworks es una herramienta de Autodesk que une modelos de Revit, AutoCAD, Civil 3D, IFC y otros formatos en una sola escena. No reemplaza al software de diseño: cada disciplina sigue trabajando en su archivo original, y el coordinador BIM reúne todo en un modelo federado.</p>
<figure><img src="img/blog-flujo-navisworks.jpg" alt="Flujo de archivos entre Revit, NWC, NWF y NWD"><figcaption>Del modelo nativo de cada disciplina al modelo federado y a la publicación para el equipo.</figcaption></figure>
<p><strong>Ediciones</strong></p>
<ul><li><strong>Manage:</strong> coordinación avanzada y detección de interferencias.</li><li><strong>Simulate:</strong> revisión del modelo y simulación de etapas, sin la detección completa de interferencias.</li><li><strong>Freedom:</strong> versión gratuita; solo visualiza archivos publicados.</li></ul>
<p><strong>Formatos</strong></p>
<ul><li><strong>NWC:</strong> caché del modelo exportado desde cada programa.</li><li><strong>NWF:</strong> guarda la composición y los vínculos; permite actualizar sin reconstruir la escena.</li><li><strong>NWD:</strong> publicación compacta con toda la información integrada, ideal para compartir una revisión cerrada.</li></ul>

<h2>Detección de interferencias</h2>
<p>Navisworks compara las geometrías de los modelos federados. Los casos típicos son conductos que cruzan vigas o columnas, cañerías sanitarias sobre bandejas eléctricas, equipos sin espacio de mantenimiento, puertas y tableros bloqueados o elementos fuera de nivel.</p>
<ul><li><strong>Duras:</strong> dos elementos ocupan el mismo espacio físico.</li><li><strong>Blandas:</strong> un elemento invade espacios de seguridad, mantenimiento o circulación.</li><li><strong>Tolerancias:</strong> una distancia válida para una etapa puede ser insuficiente para montar o mantener.</li></ul>
<p>No todo aviso automático es un problema real. Por eso cada hallazgo necesita revisión técnica.</p>
<figure><img src="img/blog-clash-revision.jpg" alt="Revisión de una interferencia con nota en el modelo"><figcaption>Cada hallazgo se revisa en el modelo y se documenta con una nota clara para el responsable.</figcaption></figure>

<h2>Cómo priorizar</h2>
<p>Según el impacto económico, el riesgo de seguridad, la dificultad de resolución y el avance de obra:</p>
<ul><li><strong>Alta:</strong> afecta la estructura, la evacuación o sistemas críticos, o está vinculada a tareas próximas.</li><li><strong>Media:</strong> requiere coordinación entre varias especialidades.</li><li><strong>Baja:</strong> sin impacto constructivo o con tolerancia aceptada.</li></ul>

<h2>Clash Detective: configuración y seguimiento</h2>
<ul><li>Elegí qué comparar (disciplinas, categorías o conjuntos de selección) y excluí vínculos o geometría auxiliar.</li><li>Definí la tolerancia según el tipo de elemento y la etapa del proyecto.</li><li>Nombrá cada prueba con claridad, por ejemplo "Estructura vs. HVAC – Nivel 02", y mantené esa lógica entre versiones.</li></ul>
<table><thead><tr><th>Estado</th><th>Significado</th><th>Acción requerida</th></tr></thead><tbody>
<tr><td>Nuevo</td><td>Conflicto recién detectado</td><td>Revisar y asignar responsable</td></tr>
<tr><td>Activo</td><td>Incidencia confirmada</td><td>Proponer solución y fecha</td></tr>
<tr><td>Revisado</td><td>Solución analizada por el equipo</td><td>Validar el impacto en otras disciplinas</td></tr>
<tr><td>Aprobado</td><td>Respuesta aceptada</td><td>Aplicar el cambio en el modelo</td></tr>
<tr><td>Resuelto</td><td>Conflicto corregido y comprobado</td><td>Registrar la versión verificada</td></tr>
</tbody></table>
<p>Cada reporte debe incluir un identificador único, la ubicación (nivel, eje o zona), una captura con marcas, los elementos y disciplinas involucrados, el responsable, la solución propuesta con fecha, el estado y la versión del modelo usada. Después de cada ajuste, volvé a correr la prueba y confirmá que el conflicto desapareció sin generar otro.</p>

<h2>Modelo federado y revisión</h2>
<p>Antes de federar, acordá unidades, coordenadas, origen, niveles, orientación y versión.</p>
<ol><li>Creá un archivo nuevo en Navisworks Manage y anexá los modelos.</li><li>Verificá la posición de cada uno: un error de origen desplaza todo el proyecto.</li><li>Organizá la selección por disciplina, nivel y zona.</li><li>Guardá el archivo con una versión identificable.</li></ol>
<p>Para revisar, usá puntos de vista guardados, planos de corte, secciones y mediciones, y acompañalos con notas y capturas. Controlá también el espacio de montaje y mantenimiento, no solo la geometría. Cada problema comunicado lleva imagen, descripción breve, prioridad, responsable y fecha: evitá frases vagas como "revisar instalación".</p>

<h2>Planificación 4D con TimeLiner</h2>
<p>TimeLiner vincula los objetos del modelo con las tareas del cronograma: fechas, duraciones y responsables. Para que funcione hace falta una buena nomenclatura y fechas alineadas con el contrato.</p>
<figure><img src="img/blog-timeliner.jpg" alt="Simulación 4D de la secuencia constructiva en TimeLiner"><figcaption>Simulación de la secuencia constructiva vinculada al cronograma.</figcaption></figure>
<p>Permite simular la secuencia constructiva, los accesos, los acopios y las áreas de izaje, y comparar alternativas según tiempo, seguridad y logística. No reemplaza al cronograma ni al análisis de producción: su aporte es mostrar relaciones visuales que una lista de tareas no muestra. Antes de cada reunión, actualizá avances, restricciones y cambios aprobados.</p>

<h2>Buenas prácticas y errores frecuentes</h2>
<ul><li>Definí un protocolo: nomenclatura (disciplina, proyecto, zona, estado, revisión), ubicación de archivos y versión vigente, adaptado a la documentación contractual y a la práctica local.</li><li>Armá una matriz de responsabilidades.</li><li>Hacé reuniones breves, con el modelo actualizado y una agenda por prioridades.</li><li>Cerrá cada caso solo después de verificarlo en el modelo federado.</li></ul>
<p><strong>Errores a evitar:</strong> federar modelos desactualizados, ignorar las coordenadas, usar tolerancias inadecuadas, revisar solo la geometría y generar incidencias sin prioridad.</p>

<h2>Cómo lo hacemos en BIM WORK</h2>
<p>En BIM WORK coordinamos proyectos de arquitectura, estructura e instalaciones con este mismo método: federamos los modelos, corremos las pruebas por sistemas y niveles, priorizamos cada conflicto, lo asignamos a un responsable y lo seguimos hasta verificarlo resuelto. Podemos sumarnos solo a la coordinación o acompañar todo el proyecto.</p>
<blockquote>Navisworks convierte datos en decisiones. La tecnología no reemplaza la responsabilidad profesional: la lleva al siguiente nivel.</blockquote>
<p><a class="art-link" href="servicios.html#s3">Conocé el servicio de coordinación →</a></p>` },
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
const thumb = (n, t = 'th') => n.startsWith('bh/') ? `img/bh/${t}/${n.slice(3)}.jpg` : img(n);
const DISC = ['ARQ','EST','MEP','CAP'];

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
/* cinta de clientes: segunda copia para que el movimiento no se corte */
const ct = $('.clients-track'); if (ct) [...ct.children].forEach(d => { const c = d.cloneNode(true); c.setAttribute('aria-hidden','true'); ct.append(c); });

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
      <div class="ph"><img src="${thumb(p.imgs[0])}" alt="${p.t}" loading="lazy"></div>
      <h3 class="pj-t">${p.t}</h3>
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
const tagName = {ARQ:'Arquitectura', EST:'Estructuras', MEP:'Instalaciones', CAP:'Capacitación', VIV:'Viviendas', EDI:'Edificios'};
function showImg(){
  const im = $('#lbImg'); im.style.opacity = 0;
  setTimeout(() => { im.src = img(cur.imgs[idx]); im.alt = cur.t; im.onload = () => im.style.opacity = 1; }, 150);
  $$('#lbThumbs button').forEach((b, j) => b.classList.toggle('on', j === idx));
  $('#lbPrev').style.display = $('#lbNext').style.display = cur.imgs.length > 1 ? '' : 'none';
}
function openLb(i){
  cur = PROYECTOS[i]; idx = 0;
  $('#lbInfo').innerHTML = `<small>${cur.c}</small><h3>${cur.t}</h3><p>${cur.d}</p>
    <dl><div><dt>Disciplinas</dt><dd>${cur.tags.filter(t => DISC.includes(t)).map(t => tagName[t]).join(' · ')}</dd></div>
    <div><dt>Alcance</dt><dd>${cur.alcance}</dd></div>
    <div><dt>Imágenes</dt><dd>${cur.imgs.length}</dd></div></dl>
    <a href="contacto.html" class="btn btn-light" style="margin-top:34px">Quiero algo así <span class="arr">→</span></a>`;
  $('#lbThumbs').innerHTML = cur.imgs.length > 1 ? cur.imgs.map((n, j) => `<button data-j="${j}"><img src="${thumb(n, 'mini')}" alt="" loading="lazy"></button>`).join('') : '';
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

/* Zoom de la portada: arranca cuando la imagen grande terminó de cargar */
document.documentElement.classList.add('js-zoom');
document.querySelectorAll('.hero-img img, .page-hero-img img').forEach(im => {
  const go = () => requestAnimationFrame(() => im.classList.add('zoom-ok'));
  if (im.complete && im.naturalWidth) go(); else { im.addEventListener('load', go); im.addEventListener('error', go); }
});
