import type * as En from "../en/studies";

// Walkthrough captions and narration are prose and are translated. The recreated product
// screens, concept demos and figures inside the studies stay in English.
export const studies = {
  internationalization: {
    title: "Internacionalización en Klaviyo",
    description:
      "Cómo una iniciativa de sistema de diseño detectó a tiempo un producto que habría salido roto en alemán, y los ajustes, formatos y flujo de traducción que surgieron de ahí.",
    role: "Estrategia de diseño, líder de diseño, diseño práctico, líder de personas, responsable de iniciativa de la empresa (uno de tres)",
    timelineLabel: "Diciembre de 2022 a octubre de 2024",
    milestones: [
      "Arranque oficial y habilitación de i18n en el sistema de diseño",
      "Selección de proveedores, frameworks, herramientas y contratación",
      "Apoyo transversal de ingeniería para el lanzamiento en francés",
      "Cinco idiomas más: alemán, portugués, coreano, español e italiano",
      "Clientes que localizan para sus propios clientes",
    ],
    blocks: {
      overview: {
        heading: "Resumen",
        body: [
          "El trabajo fue de una primera auditoría, en diciembre de 2022, a siete idiomas activos en octubre de 2024.",
          [
            "Esto fue una expectativa informal de ",
            { term: "i18n" },
            " dentro de la empresa antes de convertirse en una iniciativa oficial en el cuarto trimestre de 2023. Anticipándose, el equipo de sistemas de diseño ya había empezado a orientar el trabajo de componentes hacia la ",
            { term: "globalization" },
            ", de modo que, cuando la iniciativa fuera oficial, el producto no partiera de cero.",
          ],
          "Una vez que la iniciativa fue oficial, me encargué de definir qué significaría la internacionalización para el equipo de diseño en concreto: qué patrones tenían que cambiar, qué guías aún no existían y cómo se evaluaría el trabajo de diseño a partir de entonces.",
        ],
      },
      "pre-ipo-audit": {
        heading: "Auditoría previa a la salida a bolsa",
        body: [
          "Antes de la salida a bolsa, la dirección quería una línea base clara de cuánto había avanzado el producto. La auditoría se amplió a todas las superficies públicas, en cuatro frentes: rendimiento (puntuaciones de Lighthouse), adopción del sistema de diseño, internacionalización y accesibilidad.",
          "Cubrió 175 páginas de la aplicación. Los sitios de marketing y de soporte se puntuaron solo en accesibilidad. La tabla de abajo tiene la misma forma que la real, con páginas y valores inventados.",
          "Publiqué los resultados en un panel. La internacionalización era uno de los cuatro frentes, y la auditoría mostró cuánto del producto seguía dando por hecho un solo idioma y una sola configuración regional.",
          [
            "El resto de este estudio recorre lo que salió de ahí: las guías que adoptó el equipo (basadas en reglas reales y publicadas; prueba las demos de abajo), y los ajustes y el flujo de ",
            { term: "translation" },
            " que el producto necesitaba para actuar de verdad según una ",
            { term: "locale" },
            " elegida.",
          ],
        ],
        midFigure:
          "Una tabla de auditoría recreada con diez páginas inventadas. Cada fila muestra la proporción de componentes del sistema de diseño, la cantidad de problemas de espaciado de derecha a izquierda, si se cortaba texto en alemán, la cantidad de problemas de accesibilidad y una puntuación de rendimiento.",
      },
      kickoff: {
        heading: "La primera auditoría",
        body: [
          "Empecé solo con el producto. Cambié la interfaz al alemán con traducción automática y probé la experiencia de primera mano para identificar dónde empezaba a romperse.",
          "La auditoría sacó problemas de inmediato. Botones truncados a mitad de palabra. Desplegables incrustados en frases que quedaban sueltos cuando la frase se reordenaba. Números que conservaban el formato de EE. UU. sin importar la configuración regional.",
        ],
      },
      "text-expansion-demo": {
        intro: [
          "La mayor fuente de errores nuevos. Solo el alemán puede ser más de un 80% más largo que el texto original en inglés. Una traducción truncada no solo se ve mal; puede decir algo distinto sin que nadie lo note.",
        ],
        staticCaption:
          "El par de textos en inglés y alemán se muestra a ancho completo y sin truncar, junto a la tabla de niveles de expansión del W3C.",
      },
      "word-order-demo": {
        intro: [
          "Incrustar un control activo dentro de una frase supone que el orden de las palabras nunca cambia. Cambia, y constantemente, de un idioma a otro.",
        ],
        staticCaption:
          "La frase en inglés con su control incrustado se muestra bien; debajo aparece el patrón corregido.",
      },
      "formatting-demo": {
        intro: [
          [
            "Los números, porcentajes y monedas no solo se traducen; se reformatean según la ",
            { term: "locale" },
            ". Esta tabla es en vivo: llama a la propia API de formato de tu navegador, la misma que usa el producto.",
          ],
        ],
        staticCaption:
          "La tabla muestra cifras en inglés (en-US) ya formateadas para número, porcentaje, moneda y moneda compacta.",
      },
      "flags-demo": {
        intro: [
          "Una bandera representa un país. Nunca ha representado con fiabilidad un idioma, y tratar ambas cosas como intercambiables causa problemas reales.",
        ],
        staticCaption:
          "El ejemplo con banderas de países y la lista de idiomas corregida, solo con texto, se muestran de forma estática.",
      },
      "design-work-intro": {
        heading: "Diseños de la fase 1",
        navLabel: "Diseños de la fase 1",
        body: [
          [
            "Las guías detectan problemas dentro de cada componente. La primera construcción estructural fue el propio modelo de ",
            { term: "locale" },
            ": dónde vive el ajuste de idioma y a quién se aplica. Dos niveles, un valor por defecto de la organización y una preferencia personal, cada uno con una vista previa en vivo antes de guardar nada.",
          ],
        ],
      },
      "org-settings-segment": {
        title: "Ajustes de la organización",
        steps: [
          {
            caption:
              "El idioma de la empresa fija el valor por defecto de cada nuevo compañero que se une a esta cuenta.",
            narrationText:
              "El idioma de la empresa fija el valor por defecto de cada nuevo compañero que se une a esta cuenta.",
          },
          {
            caption:
              "Cambiarlo a francés modifica lo que ve por defecto cada nuevo registro, no solo este usuario.",
            narrationText:
              "Cambiarlo a francés modifica lo que ve por defecto cada nuevo registro, no solo este usuario.",
          },
          {
            caption:
              "El formato de la empresa es independiente; controla cómo cada informe muestra números, fechas y monedas.",
            narrationText:
              "El formato de la empresa es independiente; controla cómo cada informe muestra números, fechas y monedas.",
          },
          {
            caption:
              "Con Francia seleccionada, todos los informes de la cuenta pasan a las convenciones de formato francesas.",
            narrationText:
              "Con Francia seleccionada, todos los informes de la cuenta pasan a las convenciones de formato francesas.",
          },
          {
            caption:
              "La vista previa se actualiza al instante, antes de que nadie confirme el cambio.",
            narrationText:
              "La vista previa se actualiza al instante, antes de que nadie confirme el cambio.",
          },
          {
            caption: "De nuevo aparte: ¿a qué idiomas se puede traducir realmente el contenido?",
            narrationText:
              "De nuevo aparte: ¿a qué idiomas se puede traducir realmente el contenido?",
          },
          {
            caption:
              "Aquí están seleccionados el francés y el alemán; son los únicos idiomas que ofrecerá más adelante el flujo de correo de este estudio.",
            narrationText:
              "Aquí están seleccionados el francés y el alemán; son los únicos idiomas que ofrecerá más adelante el flujo de correo de este estudio.",
          },
          {
            caption: "Guardar aplica todos los cambios a toda la organización.",
            narrationText: "Guardar aplica todos los cambios a toda la organización.",
          },
          {
            caption:
              "Guardado. La organización ahora usa francés por defecto, con el formato de Francia.",
            narrationText:
              "Guardado. La organización ahora usa francés por defecto, con el formato de Francia.",
          },
        ],
      },
      "personal-settings-segment": {
        title: "Ajustes personales",
        steps: [
          {
            caption:
              "Los ajustes personales sustituyen el valor por defecto de la empresa, pero solo para esta cuenta.",
            narrationText:
              "Los ajustes personales sustituyen el valor por defecto de la empresa, pero solo para esta cuenta.",
          },
          {
            caption: "Este compañero prefiere el alemán. Nadie más del equipo se ve afectado.",
            narrationText:
              "Este compañero prefiere el alemán. Nadie más del equipo se ve afectado.",
          },
          {
            caption:
              "Su formato personal sigue la misma preferencia: convenciones alemanas de fecha, número y moneda.",
            narrationText:
              "Su formato personal sigue la misma preferencia: convenciones alemanas de fecha, número y moneda.",
          },
          {
            caption:
              "La vista previa refleja su elección personal, independiente del valor por defecto de la organización fijado hace un momento.",
            narrationText:
              "La vista previa refleja su elección personal, independiente del valor por defecto de la organización fijado hace un momento.",
          },
          {
            caption:
              "Guardado. Esta cuenta ahora lee en alemán mientras el resto de la organización usa francés por defecto.",
            narrationText:
              "Guardado. Esta cuenta ahora lee en alemán mientras el resto de la organización usa francés por defecto.",
          },
        ],
      },
      "phase-1-impact": {
        heading: "Impacto de la fase 1",
        navLabel: "Impacto de la fase 1",
        body: [
          [
            "El francés salió primero, por sí solo, en el segundo trimestre de 2024, el primer idioma distinto del inglés que ofrecía la plataforma. Funcionó directamente sobre el modelo anterior: un valor por defecto de la organización, preferencias personales y un formato que seguía la ",
            { term: "locale" },
            " en lugar del texto original.",
          ],
          "La respuesta fue inmediata. En su presentación de resultados del segundo trimestre de 2024, Klaviyo señaló a Francia como su país de más rápido crecimiento en nuevos negocios ese trimestre y vinculó la tendencia con el lanzamiento en francés. Ese mismo trimestre, los SMS llegaron a más países.",
        ],
        calloutFigure: "65%",
        calloutText:
          "de crecimiento trimestral en nuevos negocios desde Francia en el trimestre en que salió el producto en francés.",
        calloutSource: "Presentación de resultados de Klaviyo, 2.º trimestre de 2024",
      },
      "phase-2-designs": {
        heading: "Diseños de la fase 2",
        navLabel: "Diseños de la fase 2",
        body: [
          "Con el francés probado, el trabajo se amplió en dos frentes. Cinco idiomas más (alemán, portugués, coreano, español e italiano) salieron juntos y se llegó a siete en octubre de 2024.",
          [
            "El problema de diseño más grande era el segundo frente: permitir que los clientes localicen su propio contenido para sus propias audiencias, y no solo la interfaz de la aplicación con la que trabajaban. El caso más claro es el correo, donde un profesional de marketing escribe una campaña para una lista multilingüe y necesita que cada ",
            { term: "translation" },
            " se mantenga sincronizada con el original cuando este cambia. El flujo de abajo lo recorre, desde elegir idiomas hasta detectar una traducción desactualizada.",
          ],
        ],
      },
      "email-flow": {
        heading: "Flujo de traducción de correos",
      },
      impact: {
        heading: "Impacto general",
        navLabel: "Impacto general",
        body: [
          "La internacionalización salió como una base, no como una función, y los resultados se fueron acumulando.",
          [
            "Los ingresos fuera del continente americano pasaron de cerca del 31% del total de Klaviyo antes de su salida a bolsa al 35% en 2025. En noviembre de 2024, ",
            {
              href: "https://www.fool.com/earnings/call-transcripts/2024/11/07/klaviyo-kvyo-q3-2024-earnings-call-transcript/",
              text: "la directora financiera llamó a los idiomas locales",
            },
            " «una llave importante para traer más empresas a nuestra plataforma».",
          ],
          [
            "Francia, Alemania y España crecieron en nuevos negocios más de un 100% interanual en el ",
            {
              href: "https://finance.yahoo.com/news/klaviyo-inc-kvyo-q1-2025-072159084.html",
              text: "primer trimestre de 2025",
            },
            ". Esos resultados llegaron después de mi salida y son de toda la empresa.",
          ],
          "Siete idiomas estaban activos en octubre de 2024. Los equipos también eran nuevos: Sistemas de Diseño, Diseño de Contenido e Internacionalización se construyeron desde cero en ese periodo, junto con el sistema de diseño Ascent en el que viven las guías anteriores.",
        ],
        calloutFigure: "~42%",
        calloutText:
          "de crecimiento interanual de los ingresos internacionales en 2025, por encima del conjunto del negocio.",
        calloutSource: "Presentación de resultados de Klaviyo, 4.º trimestre de 2025",
      },
    },
  },
  "app-shell": {
    title: "Evolución del App Shell en Hi Marley",
    description:
      "Cómo una plataforma de seguros atada a un acordeón se ganó un nuevo shell de aplicación, con un riel de navegación plegable y una barra de detalles rehecha, sin romper la memoria muscular de los usuarios empresariales.",
    role: "Líder de diseño",
    timelineLabel: "3.er trimestre de 2026",
    milestones: [
      "Marco de ajustes y estandarización de la biblioteca de componentes",
      "Páginas de lista",
      "Diseño de hilos",
      "Shell de aplicación",
    ],
    blocks: {
      overview: {
        heading: "Resumen",
        body: [
          "El panel junto a cada siniestro era un acordeón, y cada capacidad nueva le quitaba espacio a los detalles del propio siniestro. Rediseñé el shell de aplicación para que una sola plataforma pudiera asumir agentes de IA, flujos de trabajo y socios.",
          "El motivo del cambio no era visual. El shell anterior limitaba cuánto podía crecer el producto.",
          "Diseñé y especifiqué el shell, construí un prototipo en código de todo el conjunto y planifiqué su despliegue y su medición. Lo construyeron equipos de ingeniería aparte.",
        ],
      },
      "context-strip": {
        staticDescription:
          "Una secuencia de cuatro pasos del cuarto trimestre de 2025 al tercero de 2026: ajustes y estandarización de la biblioteca de componentes (dos bibliotecas heredadas retiradas en favor de un solo sistema de diseño), luego páginas de lista, luego diseño de hilos y por último el shell de aplicación, ordenados a propósito de las áreas menos usadas de la aplicación hacia las más críticas, de modo que el enfoque se probó donde el riesgo era menor antes de llegar al núcleo.",
      },
      "state-early-2025": {
        heading: "El estado de Hi Marley a principios de 2025",
        navLabel: "Principios de 2025",
        body: [
          "A principios de 2025, el producto era una plataforma de mensajería de siniestros con la que los peritos usaban SMS para conversar con los asegurados, desviar llamadas y mejorar la experiencia del asegurado con respuestas más rápidas.",
        ],
      },
      "shell-before": {
        caption:
          "El shell a principios de 2025, con pantallas reales de una cuenta de demostración interna.",
        staticDescription:
          "Cinco pantallas reales del shell de aplicación de Hi Marley a principios de 2025, recorridas con controles Atrás/Siguiente: la bandeja de entrada y la pestaña Details; la pestaña Details en modo de edición; la pestaña Manage, con participantes y visibilidad del caso; la sección Media, con un único mensaje de voz y su transcripción con IA; y el modal Create Case, que se abre como un diálogo sobre todo el shell. En las cinco, el panel derecho ofrece solo dos pestañas, Details y Manage, y todo el resto de la información compite por el mismo espacio.",
      },
      problem: {
        heading: "El problema: la limitación del acordeón",
        body: [
          [
            "El panel derecho de la bandeja de entrada usaba un acordeón. Cada nueva capacidad que la plataforma quería ",
            {
              em: "(asistentes de IA, integraciones con socios, flujos de trabajo, funciones empresariales)",
            },
            " exigía otra sección de acordeón, y cada adición le quitaba espacio vertical a los datos. En pantallas pequeñas los encabezados podían llenar el panel y no dejar nada para los datos, sin ninguna alternativa.",
          ],
          "El acordeón era la necesidad principal, pero el shell también había acumulado deuda. El espacio reservado arriba y a la izquierda de cada página estaba en gran parte sin usar.",
        ],
        list: [
          "Alrededor del 10% de la página se dedica a la navegación a 1800 × 1169, y esa proporción aumenta en pantallas más pequeñas.",
          "La mayoría de los usuarios solo tiene 2 o 3 opciones de navegación, así que sobra mucho espacio.",
          "Las llamadas a la acción (CTA) globales estaban junto a las específicas de cada caso.",
          "El logotipo parecía un enlace, pero no hacía nada.",
          "Los iconos se habían desajustado entre sí por toda la aplicación.",
          "Las etiquetas no sobrevivirían a la traducción a medida que el producto avanzaba hacia Canadá.",
        ],
        subheading: "Problema secundario",
        midFigure:
          "Un rectángulo esquemático de página con la barra superior y el riel izquierdo sombreados, que muestra que la navegación ocupaba cerca del 10% de la página, medido a 1800×1169.",
        sideFigure:
          "Una ilustración etiquetada del panel derecho antes del cambio: Details y Manage como las dos pestañas del shell, filas de sección reales (FNOL, Media, Notes) apiladas debajo y una franja sombreada que muestra el espacio realmente disponible al abrir una categoría: 62%, con 5 categorías. Un control segmentado (requiere JavaScript) permite al visitante subir el número de categorías a 7, 8 o 9, y el espacio disponible baja con cada una: 40%, 30%, 19%.",
      },
      "options-explored": {
        heading: "Opciones exploradas",
        navLabel: "Opciones exploradas",
        body: [],
      },
      "options-explored-figure": {
        staticDescription:
          "Tres opciones exploradas, cada una con una descripción, una lista de ventajas, una de inconvenientes, una lista de verificación frente a cinco criterios de éxito y un diagrama esquemático. Acordeón con desplazamiento: ventajas, es conocido, requiere un cambio mínimo de ingeniería y todas las categorías son visibles; inconvenientes, expandir y contraer desplaza el contenido y las acciones se mezclan con el contenido; cumple solo «todas las categorías visibles». Botones de navegación verticales: ventajas, altura completa del panel, sin desplazamiento del diseño y etiquetas claras; inconvenientes, las etiquetas de texto compiten con el contenido al crecer las categorías y no hay un lugar aparte para las acciones; cumple «sin desplazamiento del diseño», «todas las categorías visibles» y «altura completa del panel». Desplegable en el título: ventajas, interfaz mínima, escala a cualquier cantidad y un solo control que aprender; inconvenientes, oculta la lista completa de categorías y las insignias no se ven hasta abrirlo; cumple «sin desplazamiento del diseño», «acciones separadas», «escala más allá de 20 categorías» y «altura completa del panel». Ninguna de las tres cumplió todos los criterios.",
      },
      "design-handoff": {
        heading: "Entrega de diseño",
        navLabel: "Entrega de diseño",
        body: [
          "Fue una entrega de diseño completa: equipos de ingeniería distintos construyeron la mayor parte del shell a partir de una especificación escrita. Lo que sigue es esa especificación: estructura, estados y los tokens exactos con los que construyó ingeniería. Como la accesibilidad es una carencia de la aplicación, se añadieron descripciones adicionales para guiar el código y asegurar que cumpla WCAG.",
        ],
      },
      "design-handoff-figure": {
        staticDescription:
          "Siete exportaciones reales de la especificación del sistema de diseño del shell, recorridas con controles Atrás/Siguiente. Estructura del panel de detalles: la estructura de puntos de referencia ARIA del panel, región etiquetada, título de región dinámica y lista de pestañas vertical conectada a paneles ocultos y visibles. Elementos del panel de detalles: cada medida del encabezado del panel y de la lista de pestañas ligada a un token de diseño, además de los estados base, hover y activo de un elemento de la lista de pestañas. Navegación antes y después: la antigua columna de navegación izquierda junto a la nueva barra lateral plegable, con llamadas numeradas equivalentes hasta el menú de perfil y la superposición del Resource Center. Contenedores de navegación: los anchos plegado y expandido de la barra lateral, sus tres zonas verticales (superior, central e inferior) y el nombre de clase del contenedor que corresponde a cada una. Zona superior: el logotipo, el botón de crear, el elemento de navegación y el grupo de navegación, cada uno en estados plegado, expandido, hover y activo, con notas de marcado y ARIA. Zona central: los seis estados del activador de plegar y expandir, además del marcado del botón. Zona inferior: el interruptor de sonido, el activador de ayuda y el activador del perfil de usuario, cada uno en estado plegado y expandido con hover, además del marcado de la navegación secundaria.",
      },
      solution: {
        heading: "La solución",
        body: [],
      },
      "shell-after": {
        caption:
          "El nuevo shell, en una pantalla real de una cuenta de demostración interna. Se despliega a todas las aseguradoras en enero de 2027.",
        staticDescription:
          "Una pantalla real del nuevo shell de Hi Marley: el riel de navegación de la aplicación a la izquierda, plegado a iconos; una bandeja de entrada y un hilo de caso en el centro; y a la derecha una tira vertical de iconos de secciones junto a un único panel Details de altura completa (Customer Information, Case Details e Incident Details), con aire de sobra y un área de acciones comunes al final.",
      },
      risk: {
        heading: "Gestionar el riesgo",
        body: [
          "Lo difícil de cambiar un shell no es el diseño; es llevarlo a usuarios empresariales que se han aprendido de memoria dónde está todo. Por eso se clasificó el cambio según cuánto altera la memoria posicional: el costo cognitivo de mover algo que la mano del usuario ya conoce.",
          "Los movimientos de mayor riesgo son reubicar Create Case y las acciones del caso, porque la gente recurre a ambos sin mirar.",
          "Para vigilar de cerca esos movimientos de mayor riesgo, se configuraron informes de Pendo y Datadog antes del lanzamiento, comparando las analíticas previas al cambio con lo esperado después, para que una regresión saliera a la luz de inmediato y no cuando se hubieran quejado suficientes aseguradoras.",
        ],
      },
      "risk-tiers": {
        staticDescription:
          "Tres niveles de riesgo, ordenados por cuánto alteran la memoria posicional. Alto: reubicaciones que los usuarios tienen en la memoria muscular (Create Case y las acciones del caso), tratadas con cuidado y absorbidas con un lanzamiento solo interno. Medio: consolidaciones que combinan áreas sin mover sus activadores. Bajo: cambios de componentes que mantienen la misma ubicación y el mismo flujo.",
      },
      outcome: {
        heading: "Resultado",
        body: [
          "La navegación pasa de ocupar cerca del 10% de la página al 2,5% cuando está plegada. El nuevo shell se despliega a todas las aseguradoras en enero de 2027, con un interruptor que los administradores de cada aseguradora pueden volver a desactivar.",
          "El shell nunca fue un fin en sí mismo; era lo que se interponía entre la plataforma y la expansión: agentes de IA, flujos de trabajo, socios de la red. Ninguno cabía dentro de un acordeón.",
          "El listón del despliegue es deliberadamente defensivo: ninguna caída en la velocidad ni en el éxito de las tareas de los usuarios existentes durante la transición.",
          "Ese listón es una meta, todavía no un resultado. Los datos de antes y después saldrán del propio despliegue.",
          "El primer paso ya tiene resultados. Un año después del lanzamiento de la nueva configuración, otros ingenieros habían construido dos tercios de las páginas de configuración sobre el mismo framework. Pasar la bandeja de entrada a la nueva biblioteca de componentes redujo la descarga inicial de la aplicación de 449 KB a 335 KB, comprimidos.",
          "Eliminar las bibliotecas antiguas y el código antiguo de configuración quitó unos 250 KB de código comprimido, más de una décima parte del código de la aplicación. Fue parte de una mejora de velocidad más amplia: la descarga inicial bajó de 4,0 MB a 0,6 MB entre mayo de 2025 y diciembre de 2026. Los cambios en fuentes y bibliotecas de componentes supusieron cerca de 1,6 MB de esa bajada, y el trabajo de ingeniería sobre el tiempo de carga, la mayor parte del resto.",
          "En la prueba de Lighthouse del equipo de julio de 2025, el contenido principal de la bandeja de entrada cargó en 1,9 segundos, frente a 5,4. Eso salió del proyecto de ingeniería sobre el tiempo de carga, que incluía aligerar la antigua biblioteca de componentes.",
        ],
      },
    },
  },
} satisfies typeof En.studies;

export const glossary = {
  i18n: {
    label: "internacionalización (i18n)",
    definition:
      "Diseñar y construir un producto para que PUEDA adaptarse a distintos idiomas y regiones sin más trabajo de ingeniería. La base, no la traducción en sí.",
  },
  l10n: {
    label: "localización (l10n)",
    definition:
      "Adaptar un producto internacionalizado a una configuración regional concreta: traducir el texto, ajustar los formatos y encajar las convenciones culturales de ese mercado.",
  },
  globalization: {
    label: "globalización",
    definition:
      "La capacidad más amplia de operar a la vez en varios idiomas, monedas y regiones. La internacionalización y la localización son las dos mitades que llevan hasta ahí.",
  },
  translation: {
    label: "traducción",
    definition: "Convertir un texto escrito de un idioma a otro con la mayor precisión posible.",
  },
  locale: {
    label: "configuración regional (locale)",
    definition:
      "Una combinación concreta de idioma y región (p. ej., fr-CA es el francés tal como se usa en Canadá). Los idiomas y los países no se corresponden uno a uno.",
  },
} satisfies typeof En.glossary;

export const study = {
  caseStudy: "Caso de estudio",
  company: "Empresa",
  role: "Rol",
  timeline: "Cronología",
  timelineLabel: "Cronología del proyecto",
  timelineRange: "{from} a {to}",
  seeItBreak: "Míralo romperse",
  textExpansion: "Expansión del texto",
  wordOrder: "Orden de las palabras",
  formatting: "Formato",
  culturalElements: "Elementos culturales",
  needsScripting: "(la versión interactiva requiere JavaScript.)",
  screensNote: "Las pantallas del producto en este estudio se muestran en inglés.",
  player: {
    prev: "◁ Anterior",
    next: "Siguiente ▷",
    pause: "❚❚ Pausar",
    play: "▷ Ver el recorrido",
    restart: "↻ Reiniciar",
    stop: "◻ Detener",
    transcript: "Transcripción",
    stepThrough: "Paso a paso",
    playing: "Reproduciendo",
    paused: "En pausa",
    complete: "Completo",
    interactive: "Interactivo",
    live: "{status} (paso {n} de {total}): {caption}",
  },
} satisfies typeof En.study;
