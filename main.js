/* =====================================================
   BIM WORK — contenido editable
   Cambiá estos datos y la página se actualiza sola.
   ===================================================== */
/* Detalle de cada servicio (ventana que se abre con el "+" en la página Servicios).
   Los servicios con "desc" muestran la descripción larga (desc, difer, incluye, pasos, ideal, integra).
   El resto usa el formato corto (intro, incluye, entregables, ideal), con texto provisorio.
   El orden tiene que coincidir con _build/partes/servicios.html. */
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
    intro:'Convertimos CAD, PDFs, papel o modelos parciales en un modelo BIM preciso, coordinado entre disciplinas y preparado para generar la información que tu proyecto necesita.',
    desc:[
      'Cuando la documentación de un proyecto está repartida entre planos CAD, PDFs, papel y archivos de distintos equipos, mantener una visión coherente del proyecto se vuelve cada vez más difícil. Cada modificación obliga a revisar varios documentos a la vez, y el riesgo de trabajar con información desactualizada crece con cada intercambio de archivos.',
      'Este servicio consiste en desarrollar el modelo BIM del proyecto —arquitectura, estructura e instalaciones, según el alcance definido— a partir de la documentación disponible, sea CAD, PDF, papel o un modelo ya iniciado. El modelo se construye en función del uso que va a tener: no se trata de agregar detalle por agregar detalle, sino de generar un modelo útil, preciso y confiable, que sirva como base real para diseñar, coordinar, documentar y presupuestar.',
      'El resultado no es un modelo “bonito” para mostrar, sino una fuente de información ordenada que tu equipo puede usar con confianza en cada etapa siguiente.'],
    difer:[
      ['Modelo con propósito definido', 'cada elemento se modela con el nivel de información que ese proyecto necesita, ni de más ni de menos, evitando trabajo innecesario y archivos pesados sin sentido práctico.'],
      ['Una sola fuente confiable', 'en lugar de conciliar planos de distintas disciplinas a mano, el equipo trabaja sobre un modelo único y actualizado.'],
      ['Base para todo lo que sigue', 'un modelo bien construido habilita coordinación, documentación, cómputos y presupuesto sin tener que rehacer trabajo en cada etapa.'],
      ['Menos ambigüedad en obra', 'la información geométrica y de datos queda definida antes de construir, no se resuelve sobre la marcha.']],
    incluye:[
      'Modelado arquitectónico, estructural y de instalaciones, según el alcance acordado.',
      'Desarrollo a partir de CAD/DWG, PDF, documentación escaneada o proyectos parcialmente modelados.',
      'Continuación o completado de modelos BIM existentes.',
      'Definición de nivel de desarrollo (LOD/LOI) según el uso previsto del modelo.',
      'Coordinación básica entre disciplinas dentro del propio proceso de modelado.',
      'Organización del modelo por disciplinas, fases o zonas según el proyecto.',
      'Exportación en formatos estándar, incluido IFC.'],
    pasos:[
      ['Relevamiento', 'Recibimos y analizamos la documentación disponible: CAD, PDFs, papel o modelos existentes, para entender el estado real del proyecto.'],
      ['Definición del alcance', 'Definimos junto con el cliente qué disciplinas se modelan, con qué nivel de información y para qué usos se va a utilizar el modelo (documentación, coordinación, cómputos, etc.).'],
      ['Desarrollo', 'Se modela el proyecto siguiendo el alcance definido, con revisiones parciales durante el proceso para detectar desvíos a tiempo.'],
      ['Revisión y control', 'Se verifica la calidad geométrica y de datos del modelo antes de la entrega, incluyendo consistencia entre disciplinas.'],
      ['Entrega', 'Entrega del modelo en el formato acordado (Revit, IFC u otros), junto con un resumen del alcance modelado y sus limitaciones.']],
    ideal:'Ideal para estudios de arquitectura y desarrolladoras que todavía trabajan con documentación en CAD y quieren pasar a un flujo BIM, para empresas que necesitan externalizar el modelado de un proyecto puntual, y para quienes tienen modelos incompletos o desactualizados que necesitan ponerse al día.',
    integra:'El modelo desarrollado en este servicio es la base para la documentación y legajos de obra, la coordinación BIM, los cómputos y presupuestos, y cualquier automatización posterior con Dynamo. Es, en la mayoría de los casos, el punto de partida del resto del proceso.' },

  { t:'Documentación y legajos de obra',
    intro:'Generamos planos, planillas y legajo de obra directamente desde el modelo BIM, para que la documentación y el modelo nunca dejen de coincidir.',
    desc:[
      'Un problema habitual en los proyectos es que los planos, las planillas y el modelo terminan desincronizados: se corrige algo en un plano y esa corrección no llega al resto de la documentación, o el legajo de obra queda armado con información que ya cambió. Esto genera dudas en obra, consultas innecesarias y, en el peor de los casos, errores de ejecución.',
      'Este servicio consiste en generar la documentación del proyecto —planos, vistas, láminas, detalles, planillas y legajo de obra— directamente a partir del modelo BIM, manteniendo una relación directa entre lo que se modela y lo que se documenta. Cuando el modelo se actualiza, la documentación puede actualizarse con el mismo criterio, sin reconstruir cada lámina desde cero.',
      'El resultado es un legajo técnico coherente, trazable y alineado con el modelo, listo para entregar a obra o a terceros.'],
    difer:[
      ['Coherencia entre modelo y documentación', 'los planos y planillas se generan desde la misma fuente de información, reduciendo el riesgo de versiones contradictorias.'],
      ['Actualización más simple', 'un cambio en el modelo se refleja en la documentación con un proceso ordenado, no rehaciendo cada lámina manualmente.'],
      ['Legajo completo y ordenado', 'la documentación queda organizada según el uso que va a tener en obra, no como un conjunto de archivos sueltos.'],
      ['Menos consultas en obra', 'una documentación clara y consistente reduce las dudas y los tiempos de respuesta durante la ejecución.']],
    incluye:[
      'Generación de plantas, cortes, vistas y detalles a partir del modelo.',
      'Armado de láminas y carátulas según el estándar gráfico del proyecto o del cliente.',
      'Planillas de locales, aberturas, terminaciones y otros elementos según se requiera.',
      'Cuadros de superficies y datos generales del proyecto.',
      'Armado de legajo de obra completo, ordenado por disciplina y etapa.',
      'Actualización de documentación ante modificaciones del modelo.'],
    pasos:[
      ['Relevamiento', 'Analizamos el modelo disponible y los requisitos de documentación del proyecto: qué piezas necesita el cliente y en qué formato.'],
      ['Definición del alcance', 'Acordamos el listado de planos, planillas y piezas del legajo, junto con el estándar gráfico a utilizar.'],
      ['Desarrollo', 'Se generan las vistas, láminas y planillas a partir del modelo, siguiendo el estándar definido.'],
      ['Revisión y control', 'Se verifica que la documentación sea consistente con el modelo y entre las distintas piezas del legajo.'],
      ['Entrega', 'Entrega del legajo completo en PDF, DWG u otros formatos requeridos, organizado según las necesidades de obra.']],
    ideal:'Ideal para estudios de arquitectura que necesitan un legajo de obra completo y ordenado, para desarrolladoras que gestionan múltiples proyectos y quieren un estándar documental consistente, y para constructoras que reciben modelos de terceros y necesitan documentación confiable para ejecutar.',
    integra:'Este servicio se apoya directamente en el modelado BIM y se beneficia de contar con plantillas y estándares BIM definidos previamente, lo que agiliza el armado de láminas y planillas. También puede alimentarse de las revisiones de coordinación, incorporando ajustes ya resueltos antes de emitir la documentación final.' },

  { t:'Coordinación',
    intro:'Coordinamos arquitectura, estructura e instalaciones antes de que las inconsistencias lleguen a obra, con un proceso de revisión, asignación y seguimiento hasta el cierre de cada incidencia.',
    desc:[
      'Cuando cada disciplina trabaja con su propio modelo o documentación, las incompatibilidades entre arquitectura, estructura e instalaciones suelen aparecer recién en obra, cuando corregirlas ya implica demoliciones, reprocesos o negociaciones de último momento entre proyectistas.',
      'Este servicio consiste en coordinar los modelos de las distintas disciplinas y de los distintos proyectistas involucrados, con criterios claros de revisión, prioridad y resolución. No se trata solamente de detectar cruces geométricos: cada hallazgo se clasifica, se asigna a un responsable, se discute con el equipo correspondiente y se hace seguimiento hasta que queda efectivamente resuelto.',
      'El objetivo es que las decisiones de coordinación se tomen sobre un modelo integrado, con el cliente, los proyectistas y la dirección de obra alineados sobre el mismo criterio, en lugar de descubrir los problemas durante la construcción.'],
    difer:[
      ['Detección temprana', 'los conflictos entre disciplinas se identifican cuando todavía tienen bajo costo de corrección, no una vez iniciada la obra.'],
      ['Criterio, no solo detección', 'cada incidencia se prioriza y se resuelve según su impacto real en el proyecto, sin generar listas interminables de hallazgos menores.'],
      ['Responsables claros', 'cada problema se asigna a quien debe resolverlo, con plazos y seguimiento, evitando que quede sin dueño.'],
      ['Trazabilidad del proceso', 'queda registro de qué se detectó, quién lo resolvió y cómo, lo que ordena la comunicación entre todas las partes.']],
    incluye:[
      'Coordinación entre arquitectura, estructura e instalaciones.',
      'Integración de modelos de distintos proyectistas y equipos de modelado.',
      'Definición de criterios de revisión y prioridad de incidencias.',
      'Detección de interferencias geométricas y de incompatibilidades funcionales.',
      'Asignación de incidencias a los responsables correspondientes.',
      'Seguimiento del estado de cada hallazgo hasta su resolución.',
      'Reportes de coordinación para cliente, proyectistas y dirección de obra.',
      'Cierre formal de incidencias antes de avanzar a documentación final.'],
    pasos:[
      ['Relevamiento', 'Reunimos los modelos de las disciplinas y proyectistas involucrados y verificamos que estén en condiciones de coordinarse.'],
      ['Definición del alcance', 'Establecemos los criterios de revisión, la periodicidad de las coordinaciones y los niveles de prioridad de las incidencias.'],
      ['Desarrollo', 'Se ejecutan las revisiones de coordinación, se identifican los hallazgos y se asignan a los responsables.'],
      ['Revisión y control', 'Se hace seguimiento del estado de cada incidencia y se verifica que las resoluciones aplicadas sean consistentes entre disciplinas.'],
      ['Seguimiento', 'Se mantiene un proceso continuo de coordinación durante el desarrollo del proyecto, actualizando el estado de las incidencias en cada instancia.']],
    ideal:'Ideal para constructoras y desarrolladoras que ya reciben modelos de distintas disciplinas pero necesitan centralizar la coordinación, para estudios de arquitectura que trabajan con múltiples proyectistas externos, y para proyectos con instalaciones complejas donde el margen de error en obra es bajo.',
    integra:'La coordinación BIM se apoya en el modelado multidisciplinar como insumo y se ejecuta habitualmente con Navisworks como herramienta de revisión. Sus resultados impactan directamente en la documentación final y en la planificación de obra, ya que los ajustes resueltos en coordinación deben reflejarse en los planos y en la secuencia constructiva.' },

  { t:'Revisión y coordinación',
    intro:'Federamos los modelos del proyecto para revisar disciplinas, detectar interferencias y convertir cada hallazgo en una decisión con seguimiento hasta su cierre.',
    desc:[
      'Revisar un proyecto disciplina por disciplina, en archivos separados, hace que muchos problemas queden invisibles hasta que es tarde para resolverlos sin costo. Además, cuando las reuniones de coordinación no tienen un soporte técnico claro, terminan siendo instancias de discusión sin un registro concreto de lo que se decidió.',
      'Este servicio permite federar los modelos de todas las disciplinas en un único entorno de revisión, generar viewpoints, documentar incidencias y sostener reuniones de coordinación con cliente, arquitectos, proyectistas y dirección de obra sobre una base visual común. También permite revisar avances de obra y, cuando corresponde, comparar versiones del modelo a lo largo del tiempo.',
      'El valor de este servicio no está solamente en detectar una interferencia: está en convertir ese hallazgo en una decisión concreta, comunicarla con claridad a quien debe resolverla y hacer seguimiento hasta que el problema quede efectivamente cerrado.'],
    difer:[
      ['Un entorno común de revisión', 'todas las disciplinas se visualizan juntas, en lugar de compararse mentalmente entre archivos separados.'],
      ['Reuniones con soporte técnico', 'las reuniones de coordinación se apoyan en viewpoints e incidencias documentadas, no en apreciaciones verbales.'],
      ['De hallazgo a decisión', 'cada interferencia queda registrada, asignada y con seguimiento hasta su cierre, no solo detectada y anotada.'],
      ['Comunicación más simple entre partes', 'cliente, arquitectos, BIM manager y BIM coordinator comparten el mismo material de revisión.']],
    incluye:[
      'Federación de modelos de todas las disciplinas.',
      'Revisión sistemática por disciplina y por zonas del proyecto.',
      'Detección de interferencias y generación de reportes de clash.',
      'Creación de viewpoints para documentar hallazgos e incidencias.',
      'Organización y facilitación de reuniones de coordinación.',
      'Revisión de avances de obra sobre el modelo federado.',
      'Comparación de versiones del modelo cuando el proyecto lo requiere.',
      'Seguimiento del estado de cada incidencia hasta su resolución.'],
    pasos:[
      ['Relevamiento', 'Reunimos los modelos de todas las disciplinas y verificamos que estén listos para federarse.'],
      ['Definición del alcance', 'Definimos la frecuencia de las revisiones, los participantes de las reuniones de coordinación y los criterios para clasificar incidencias.'],
      ['Desarrollo', 'Se federan los modelos, se ejecutan las revisiones y se documentan los hallazgos mediante viewpoints.'],
      ['Revisión y control', 'Se hace seguimiento del estado de cada incidencia y se valida que las resoluciones se apliquen en los modelos de origen.'],
      ['Entrega', 'Entrega de reportes de coordinación, viewpoints documentados y actas de las reuniones realizadas.'],
      ['Seguimiento', 'Se sostiene el proceso de revisión a lo largo del proyecto, incorporando nuevas versiones de los modelos a medida que avanzan.']],
    ideal:'Ideal para proyectos con múltiples proyectistas y disciplinas que necesitan reuniones de coordinación periódicas, para clientes que quieren visibilidad directa sobre el estado de coordinación de su obra, y para equipos de dirección de obra que necesitan revisar avances contra el modelo federado.',
    integra:'Este servicio es, en la práctica, la herramienta con la que se ejecuta la coordinación BIM descrita en el servicio anterior. Los hallazgos y decisiones registrados retroalimentan tanto el modelo como la documentación final, y pueden vincularse con el seguimiento de obra cuando el proyecto ya está en ejecución.' },

  { t:'Cómputos, mediciones y presupuestos BIM',
    intro:'Extraemos cantidades directamente del modelo y las organizamos en un presupuesto adaptado al sistema constructivo y a la metodología de tu empresa.',
    desc:[
      'Cuando los cómputos se hacen manualmente sobre planos, cada modificación del proyecto obliga a recalcular partidas a mano, con el riesgo de arrastrar errores de una revisión a la siguiente. Esto hace que el presupuesto quede desactualizado apenas el proyecto cambia, justo cuando más se necesita que sea confiable.',
      'Este servicio consiste en extraer las cantidades directamente del modelo BIM, organizarlas en partidas y vincularlas con un presupuesto, siguiendo la estructura y la metodología de trabajo de cada empresa. La cadena de valor es clara: modelo, medición, presupuesto y control económico quedan conectados, en lugar de ser procesos separados que hay que reconciliar manualmente.',
      'Cuando el proyecto cambia, las cantidades pueden actualizarse desde el modelo y trasladarse al presupuesto con un proceso ordenado, en lugar de rehacer el cómputo de punta a punta.'],
    difer:[
      ['Cantidades trazables', 'cada partida del presupuesto puede vincularse con los elementos del modelo que la originan, lo que facilita auditar y actualizar.'],
      ['Presupuesto adaptado a tu empresa', 'la codificación y estructura de partidas se ajusta al sistema constructivo y a la metodología que ya usa tu equipo, no a un formato genérico.'],
      ['Actualización más rápida ante cambios', 'una modificación del proyecto se traduce en una actualización de cantidades y presupuesto, no en un recómputo completo.'],
      ['Mejor control económico', 'contar con mediciones confiables facilita certificaciones y seguimiento del avance económico de la obra.']],
    incluye:[
      'Extracción de cantidades y mediciones desde el modelo BIM.',
      'Organización y codificación de partidas según el sistema constructivo del proyecto.',
      'Vinculación de partidas con elementos y parámetros del modelo.',
      'Desarrollo de presupuestos personalizados.',
      'Mediciones para certificación de obra.',
      'Actualización de cómputos y presupuesto ante cambios del proyecto.',
      'Seguimiento económico del avance de obra.'],
    pasos:[
      ['Relevamiento', 'Analizamos el modelo disponible y la metodología de presupuestación que ya utiliza la empresa.'],
      ['Definición del alcance', 'Definimos la estructura de partidas, la codificación y el nivel de detalle de las mediciones a extraer.'],
      ['Desarrollo', 'Se extraen las cantidades del modelo, se organizan en partidas y se construye el presupuesto.'],
      ['Revisión y control', 'Se verifica la consistencia entre las mediciones extraídas y el modelo, y se valida el presupuesto con el cliente.'],
      ['Entrega', 'Entrega del presupuesto, junto con las mediciones que lo respaldan.'],
      ['Seguimiento', 'Actualización de cómputos y presupuesto a medida que el proyecto avanza o se modifica, y soporte para certificaciones periódicas.']],
    ideal:'Ideal para desarrolladoras y constructoras que necesitan presupuestos confiables y actualizables a lo largo del proyecto, para empresas que ya tienen su metodología de presupuestación pero quieren vincular sus mediciones directamente al modelo BIM, y para equipos de oficina técnica que necesitan reducir el tiempo dedicado a recomputar ante cada cambio.',
    integra:'Este servicio depende directamente de contar con un modelo BIM coordinado y confiable, por lo que se integra naturalmente con el modelado multidisciplinar y la coordinación BIM. También puede beneficiarse de familias y componentes con parámetros pensados específicamente para facilitar el cómputo.' },

  { t:'Familias, componentes y bibliotecas BIM',
    intro:'Desarrollamos familias paramétricas a medida de tus productos y sistemas constructivos, para dejar de reconstruir los mismos elementos en cada proyecto.',
    desc:[
      'Es habitual que cada proyecto nuevo empiece con la tarea de rearmar familias que, en el fondo, ya se hicieron antes: una carpintería parecida, un sistema constructivo similar, un componente con la misma lógica pero modelado de cero otra vez. Esa repetición consume tiempo y, además, abre la puerta a inconsistencias entre proyectos.',
      'Este servicio consiste en desarrollar familias y componentes BIM personalizados según los productos, sistemas constructivos y necesidades gráficas y de información de tu empresa, incluyendo los parámetros necesarios para que esos elementos sirvan también para cómputos y presupuestos. El trabajo no termina en el componente aislado: se piensa como parte de una biblioteca BIM organizada, pensada para reutilizarse proyecto tras proyecto.',
      'Una biblioteca bien construida es, en la práctica, un activo de la empresa: estandariza cómo se representan los elementos y evita que cada equipo resuelva lo mismo de una manera distinta.'],
    difer:[
      ['Menos trabajo repetido', 'los componentes se construyen una vez, con buen nivel de parametrización, y se reutilizan en todos los proyectos que los necesiten.'],
      ['Consistencia entre proyectos', 'los mismos productos y sistemas constructivos se representan siempre de la misma manera, sin depender de quién modeló cada archivo.'],
      ['Familias preparadas para más que dibujar', 'los parámetros se definen pensando también en cómputos, presupuestos y planillas, no solo en la representación gráfica.'],
      ['Biblioteca como activo de la empresa', 'el conjunto de familias queda organizado y disponible para todo el equipo, no disperso en carpetas personales.']],
    incluye:[
      'Desarrollo de familias paramétricas de arquitectura, estructura e instalaciones.',
      'Modelado de componentes según productos y sistemas constructivos específicos.',
      'Definición de parámetros para información gráfica, de cómputo y de presupuesto.',
      'Organización de bibliotecas de familias por categoría y uso.',
      'Ajuste de familias existentes a nuevos requerimientos.',
      'Documentación del uso correcto de cada familia dentro del equipo.'],
    pasos:[
      ['Relevamiento', 'Identificamos los productos, sistemas constructivos y elementos que se repiten entre proyectos y que conviene estandarizar.'],
      ['Definición del alcance', 'Definimos qué familias se desarrollan, qué parámetros necesitan y para qué usos (gráficos, cómputo, presupuesto) se van a emplear.'],
      ['Desarrollo', 'Se modelan y parametrizan las familias, validando su comportamiento en distintos contextos de uso.'],
      ['Revisión y control', 'Se prueban las familias dentro de un modelo real para verificar que funcionen correctamente en planos, cómputos y planillas.'],
      ['Entrega', 'Entrega de la biblioteca organizada, junto con una guía breve de uso para el equipo.']],
    ideal:'Ideal para empresas que trabajan con productos o sistemas constructivos propios y necesitan representarlos de forma estandarizada, para estudios que arman proyectos con frecuencia y quieren dejar de rehacer los mismos componentes, y para desarrolladoras con tipologías repetidas entre distintos emprendimientos.',
    integra:'Las familias desarrolladas aquí se utilizan directamente en el modelado BIM y facilitan los cómputos y presupuestos, al traer los parámetros necesarios ya definidos. También son la base sobre la que se apoyan las plantillas y estándares BIM de la empresa.' },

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
   dest: destacado en Inicio; el número es su posición (1 a 4).
   size (solo en Inicio): '' | 'wide' | 'half' | 'tall'. Las imágenes 'bh/...' vienen de Behance. */
const PROYECTOS = [
  { dest:1, t:'Torre del Río', c:'Edificio de viviendas', tags:['ARQ','EST','MEP','EDI'], size:'wide',
    d:'Modelo integral de una torre de viviendas: arquitectura, estructura e instalaciones coordinadas en un único modelo federado, con plantas, cortes y detalles generados desde el modelo.',
    alcance:'Modelado · Coordinación · Documentación',
    imgs:['bh/rio-alto-03','bh/rio-alto-01','bh/rio-alto-02','bh/rio-alto-04','bh/rio-alto-05','bh/rio-alto-06','bh/rio-alto-07','bh/rio-alto-08','bh/rio-alto-09','bh/rio-alto-10','bh/rio-alto-11','bh/rio-alto-12'] },
  { t:'Campanario Pueblo Esther', c:'Iglesia · Pueblo Esther, Santa Fe', tags:['ARQ'], size:'',
    d:'Diseño del campanario de la iglesia de Pueblo Esther: relevamiento del edificio existente, modelo arquitectónico y documentación del proyecto.',
    alcance:'Relevamiento · Proyecto · Documentación',
    imgs:['bh/campanario-02','bh/campanario-01','bh/campanario-10','bh/campanario-06','bh/campanario-07','bh/campanario-08','bh/campanario-09','bh/campanario-03','bh/campanario-04','bh/campanario-05','bh/campanario-11','bh/campanario-12','bh/campanario-13','bh/campanario-14'] },
  { dest:2, t:'Apolo 25', c:'Edificio de viviendas', tags:['ARQ','EST','MEP','EDI'], size:'half',
    d:'Edificio residencial entre medianeras. Modelo de arquitectura, estructura e instalaciones, con detalles constructivos y documentación ejecutiva.',
    alcance:'Modelado multidisciplinar · Detalles',
    imgs:['bh/a25-01','bh/a25-02','bh/a25-03','bh/a25-04','bh/a25-05','bh/a25-06','bh/a25-07','bh/a25-08','bh/a25-09','bh/a25-10','bh/a25-11','bh/a25-12','bh/a25-13','bh/a25-14'] },
  { t:'Hangar Oficinas', c:'Nave industrial y oficinas · DOTT + BIM WORK', tags:['ARQ','MEP'], size:'half',
    d:'Nave industrial con oficinas, desarrollada en colaboración con DOTT: modelo de arquitectura, implantación y documentación de instalaciones.',
    alcance:'Colaboración · Modelado · Documentación',
    imgs:['bh/techaarg-nave-01','bh/techaarg-nave-02'] },
  { dest:4, t:'Edificio Verona', c:'Edificio de viviendas', tags:['ARQ','EST','MEP','EDI'], size:'half',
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
    imgs:['bh/libertad-12','bh/libertad-04','bh/libertad-01','bh/libertad-02','bh/libertad-03','bh/libertad-05','bh/libertad-06','bh/libertad-07','bh/libertad-08','bh/libertad-09','bh/libertad-10','bh/libertad-11'] },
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
  { dest:3, t:'Casa Gómez', c:'Vivienda unifamiliar', tags:['ARQ','EST','MEP','VIV'], size:'',
    d:'Vivienda de dos plantas modelada en todas sus disciplinas: arquitectura, estructura metálica y de hormigón e instalaciones sanitarias, con documentación completa de plantas, cortes y vistas.',
    alcance:'Modelado integral · Coordinación · Documentación',
    imgs:['bh/casa-gomez-01','bh/casa-gomez-02','bh/casa-gomez-04','bh/casa-gomez-05','bh/casa-gomez-06','bh/casa-gomez-07','bh/casa-gomez-08','bh/casa-gomez-09','bh/casa-gomez-10','bh/casa-gomez-11','bh/casa-gomez-12','bh/casa-gomez-13','bh/casa-gomez-14','bh/casa-gomez-03','casa'] },
  { t:'Punta Chacra', c:'Vivienda unifamiliar', tags:['ARQ','MEP','VIV'], size:'',
    d:'Vivienda en un solo nivel con documentación ejecutiva completa: plantas, cortes, detalles e instalaciones. Trabajo realizado en colaboración con el arquitecto Juan Palumbo.',
    alcance:'Modelado · Documentación ejecutiva',
    imgs:['bh/punta-chacra-01','bh/punta-chacra-02','bh/punta-chacra-03','bh/punta-chacra-04','bh/punta-chacra-05','bh/punta-chacra-06','bh/punta-chacra-07','bh/punta-chacra-08','bh/punta-chacra-09','bh/punta-chacra-10','bh/punta-chacra-11','bh/punta-chacra-12','bh/punta-chacra-13','bh/punta-chacra-14'] },
  { t:'Casa Echesortu', c:'Vivienda unifamiliar', tags:['ARQ','VIV'], size:'',
    d:'Vivienda entre medianeras: modelo arquitectónico, despiece axonométrico y documentación de plantas y cortes.',
    alcance:'Modelado · Documentación',
    imgs:['bh/casa-echesortu-01','bh/casa-echesortu-02','bh/casa-echesortu-03','bh/casa-echesortu-04','bh/casa-echesortu-05','bh/casa-echesortu-06','bh/casa-echesortu-07','bh/casa-echesortu-08','bh/casa-echesortu-09','bh/casa-echesortu-10'] },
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
  { t:'Hangar Depósito', c:'Depósito logístico', tags:['ARQ'], size:'',
    d:'Depósito de gran superficie con dársenas de carga, oficinas y playa de maniobras: modelo de arquitectura e implantación en el terreno, con render exterior.',
    alcance:'Modelado · Implantación · Render',
    imgs:['bh/deposito-1-01','bh/deposito-1-02'] },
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
<p><a class="art-link" href="servicios.html#s4">Conocé el servicio de coordinación →</a></p>` },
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
const svcCorto = s => `
      <h4>Qué incluye</h4>
      <ul class="svc-inc">${s.incluye.map(x => `<li>${x}</li>`).join('')}</ul>
      <div class="svc-cols">
        <div><h4>Entregables</h4><ul class="svc-ent">${s.entregables.map(x => `<li>${x}</li>`).join('')}</ul></div>
        <div><h4>Ideal para</h4><p>${s.ideal}</p></div>
      </div>`;
const svcLargo = s => `
      <div class="svc-desc">${s.desc.map(x => `<p>${x}</p>`).join('')}</div>
      <h4>¿Qué diferencia marca?</h4>
      <ul class="svc-inc">${s.difer.map(([a, b]) => `<li><strong>${a}:</strong> ${b}</li>`).join('')}</ul>
      <h4>¿Qué incluye?</h4>
      <ul class="svc-inc">${s.incluye.map(x => `<li>${x}</li>`).join('')}</ul>
      <h4>¿Cómo trabajamos?</h4>
      <ol class="svc-pasos">${s.pasos.map(([a, b], i) => `<li><span>${String(i + 1).padStart(2, '0')}</span><div><strong>${a}</strong><p>${b}</p></div></li>`).join('')}</ol>
      <div class="svc-cols">
        <div><h4>¿Para quién es?</h4><p>${s.ideal}</p></div>
        <div><h4>¿Cómo se integra con otros servicios?</h4><p>${s.integra}</p></div>
      </div>`;
if (svcM) {
  $$('.svc .plus').forEach(b => b.addEventListener('click', () => {
    const s = SERVICIOS[+b.dataset.svc], n = String(+b.dataset.svc + 1).padStart(2, '0');
    $('#svcMBody').innerHTML = `
      <span class="eyebrow">Servicio ${n}</span>
      <h2 id="svcMTitle">${s.t}</h2>
      <p class="svc-intro">${s.intro}</p>
      ${s.desc ? svcLargo(s) : svcCorto(s)}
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
  if (grid.dataset.only === 'destacados') lista.sort((a, b) => a.p.dest - b.p.dest);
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

// foto a pantalla completa: se pasa con el dedo (o con las flechas en PC)
const fs = $('#fs'), fsT = $('#fsTrack');
const fsOpen = () => !!fs && fs.classList.contains('open');
// zoom de la foto: z = escala, zx/zy = desplazamiento en píxeles desde el centro
const Z_MAX = 6; let z = 1, zx = 0, zy = 0;
const zImg = () => $$('img', fsT)[idx];
function zLim(){ // cuánto se puede correr la foto sin dejar bordes vacíos
  const im = zImg(), W = fsT.clientWidth, H = fsT.clientHeight, nw = im.naturalWidth || W, nh = im.naturalHeight || H, k = Math.min(W / nw, H / nh) * z;
  return [Math.max(0, (nw * k - W) / 2), Math.max(0, (nh * k - H) / 2)];
}
function zSet(s, x, y, suave){
  z = Math.max(1, Math.min(Z_MAX, s)); if (z < 1.02) z = 1;
  const [lx, ly] = zLim(), im = zImg();
  zx = Math.max(-lx, Math.min(lx, x)); zy = Math.max(-ly, Math.min(ly, y));
  im.style.transition = suave ? 'transform .25s' : 'none';
  im.style.transform = z === 1 ? '' : `translate(${zx}px,${zy}px) scale(${z})`;
  fs.classList.toggle('zoom', z > 1);
}
// ampliar dejando quieto el punto (cx,cy) de la pantalla
function zAt(s, cx, cy, suave){
  s = Math.max(1, Math.min(Z_MAX, s)); const x = cx - fsT.clientWidth / 2, y = cy - fsT.clientHeight / 2;
  zSet(s, x - (x - zx) * s / z, y - (y - zy) * s / z, suave);
}
function zReset(){ if (z > 1) zSet(1, 0, 0); }
function fsMark(){ // número de foto y carga de la actual y las vecinas
  $('#fsN').textContent = `${idx + 1} / ${cur.imgs.length}`;
  [idx, idx + 1, idx - 1].forEach(j => { const im = $$('img', fsT)[j]; if (im && !im.src) im.src = img(cur.imgs[j]); });
}
// corre la tira de fotos hasta la actual; dx = lo que la va arrastrando el dedo
function fsPos(dx, suave){
  fsT.style.transition = suave ? 'transform .3s ease-out' : 'none';
  fsT.style.transform = `translateX(calc(${-100 * idx}% + ${dx}px))`;
}
function fsGo(j, suave){
  zReset(); idx = (j + cur.imgs.length) % cur.imgs.length; fsMark();
  fsPos(0, suave);
}
function openFs(){
  fsT.innerHTML = cur.imgs.map(() => `<div class="fs-s"><img alt="${cur.t}" draggable="false"></div>`).join('');
  $('#fsN').style.display = $('#fsPrev').style.display = $('#fsNext').style.display = cur.imgs.length > 1 ? '' : 'none';
  fs.classList.add('open'); fs.setAttribute('aria-hidden','false');
  fsGo(idx); $('#fsClose').focus({preventScroll:true});
  // en iPhone no existe la pantalla completa para fotos: queda ocupando toda la ventana
  if (fs.requestFullscreen) fs.requestFullscreen({navigationUI:'hide'}).catch(() => {});
}
function closeFs(){
  if (!fsOpen()) return;
  zReset(); fs.classList.remove('open'); fs.setAttribute('aria-hidden','true');
  if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
  showImg(); // la ventana del proyecto queda en la última foto vista
}
if (fs) {
  $('#lbImg').onclick = openFs; $('#fsClose').onclick = closeFs;
  $('#fsPrev').onclick = () => fsGo(idx - 1, true); $('#fsNext').onclick = () => fsGo(idx + 1, true);
  // zoom con la rueda del mouse (o pellizco en el touchpad) y doble clic
  let costado = 0; // última vez que se pasó de foto deslizando en el touchpad
  fsT.addEventListener('wheel', e => {
    e.preventDefault();
    if (z === 1 && !e.ctrlKey && Math.abs(e.deltaX) > Math.abs(e.deltaY)) { // deslizar de costado en el touchpad pasa la foto
      const quieto = Date.now() - costado > 200; costado = Date.now(); // un solo paso por deslizada
      const j = idx + Math.sign(e.deltaX); if (quieto && j >= 0 && j < cur.imgs.length) fsGo(j, true);
      return;
    }
    const d = Math.max(-100, Math.min(100, e.deltaY * (e.deltaMode ? 33 : 1)));
    zAt(z * Math.exp(-d * (e.ctrlKey ? .01 : .0025)), e.clientX, e.clientY);
  }, {passive:false});
  fsT.addEventListener('dblclick', e => zAt(z > 1 ? 1 : 2.5, e.clientX, e.clientY, true));
  let arr = null; // arrastrar con el mouse
  fsT.addEventListener('mousedown', e => { if (z > 1 && e.button === 0) { arr = [e.clientX - zx, e.clientY - zy]; e.preventDefault(); } });
  addEventListener('mousemove', e => { if (arr) zSet(z, e.clientX - arr[0], e.clientY - arr[1]); });
  addEventListener('mouseup', () => arr = null);
  // con los dedos: dos para ampliar, uno para pasar de foto (o recorrerla si está ampliada), doble toque para ampliar o volver
  let g = null, tap = null;
  const gIni = (e, pellizco) => { // se rehace cada vez que apoya o levanta un dedo
    const [a, b] = e.touches, [lx] = zLim();
    g = b ? {d: Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY), mx: (a.clientX + b.clientX) / 2, my: (a.clientY + b.clientY) / 2, z, zx, zy, pellizco: true}
          : {x: a.clientX, y: a.clientY, zx, zy, izq: zx >= lx - 1, der: zx <= -lx + 1, pellizco, t: Date.now(), dx: 0, dy: 0};
  };
  fsT.addEventListener('touchstart', e => {
    if (e.touches.length > 1) { if (e.cancelable) e.preventDefault(); fsPos(0); }
    gIni(e, e.touches.length > 1);
  }, {passive:false});
  fsT.addEventListener('touchmove', e => {
    if (!g) return; const [a, b] = e.touches; if (e.cancelable) e.preventDefault();
    if (b && g.d) {
      const s = Math.max(1, Math.min(Z_MAX, g.z * Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY) / g.d));
      const W = fsT.clientWidth / 2, H = fsT.clientHeight / 2;
      zSet(s, (a.clientX + b.clientX) / 2 - W - (g.mx - W - g.zx) * s / g.z, (a.clientY + b.clientY) / 2 - H - (g.my - H - g.zy) * s / g.z);
    } else if (!b && !g.d) {
      g.dx = a.clientX - g.x; g.dy = a.clientY - g.y;
      if (z > 1) zSet(z, g.zx + g.dx, g.zy + g.dy);
      else if (!g.pellizco) fsPos(idx + (g.dx < 0 ? 1 : -1) in cur.imgs ? g.dx : g.dx * .25); // en la primera y la última, frena
    }
  }, {passive:false});
  fsT.addEventListener('touchend', e => {
    if (e.touches.length) { gIni(e, true); return; }
    const f = g, c = e.changedTouches[0]; g = null; if (!f || f.pellizco) { tap = null; return; }
    if (Math.hypot(f.dx, f.dy) < 10 && Date.now() - f.t < 300) {
      if (tap && Date.now() - tap.t < 320 && Math.hypot(c.clientX - tap.x, c.clientY - tap.y) < 40) {
        e.preventDefault(); tap = null; fsPos(0); zAt(z > 1 ? 1 : 2.5, c.clientX, c.clientY, true);
      } else tap = {t: Date.now(), x: c.clientX, y: c.clientY};
      if (z === 1) fsPos(0, true);
      return;
    }
    tap = null;
    if (z === 1) { // pasa si se arrastró bastante o si fue un movimiento corto y rápido
      const n = Math.abs(f.dx), pasa = n > Math.abs(f.dy) && (n > fsT.clientWidth * .18 || (n > 25 && n / (Date.now() - f.t) > .35)), j = idx - Math.sign(f.dx);
      if (pasa && j >= 0 && j < cur.imgs.length) fsGo(j, true); else fsPos(0, true);
      return;
    }
    // ampliada y ya en el borde: si sigue arrastrando, pasa a la otra foto
    if (Math.abs(f.dx) > 70 && Math.abs(f.dx) > Math.abs(f.dy) * 1.5) {
      if (f.dx < 0 && f.der && idx < cur.imgs.length - 1) fsGo(idx + 1, true);
      else if (f.dx > 0 && f.izq && idx > 0) fsGo(idx - 1, true);
    }
  }, {passive:false});
  fsT.addEventListener('touchcancel', () => { g = tap = null; fsPos(0); });
  fs.addEventListener('gesturestart', e => e.preventDefault()); // iPhone: que no amplíe la página entera
  // al girar el celular, la misma foto vuelve a verse entera
  let ancho = innerWidth; // solo si cambia el ancho: las barras del navegador al aparecer no quitan el zoom
  addEventListener('resize', () => { if (innerWidth === ancho) return; ancho = innerWidth; if (fsOpen()) { g = null; fsGo(idx); } });
  // el botón "atrás" de Android o Esc salen de la pantalla completa: cerrar también la foto
  document.addEventListener('fullscreenchange', () => { if (!document.fullscreenElement) closeFs(); });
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
  if (fsOpen()) { if (e.key === 'Escape') closeFs(); if (e.key === 'ArrowRight') fsGo(idx + 1, true); if (e.key === 'ArrowLeft') fsGo(idx - 1, true); return; }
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
    note.textContent = '¡Gracias! Recibimos tu mensaje y te respondemos dentro de las 48 h hábiles para coordinar la primera reunión, sin cargo.';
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
