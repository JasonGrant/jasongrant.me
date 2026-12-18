import type * as En from "../en/work";

// The Spanish text of the Work section. A machine translation of the English.
export const workSection = {
  entries: {
    "hi-marley": {
      title: "Hi Marley",
      result:
        "Reconstruir por etapas una plataforma de gestión de siniestros: explorar en Figma, decidir en un prototipo programado y terminar en código de producción los patrones ya probados.",
    },
    klaviyo: {
      title: "Klaviyo",
      result:
        "Cuatro años liderando el diseño mientras la organización pasaba de 12 a 80 personas: los sistemas, las revisiones y las prácticas de equipo que sostuvieron la calidad, y los experimentos y los idiomas que impulsaron el negocio.",
    },
    hypoth: {
      title: "Hypoth",
      result:
        "Mi estudio de productos de IA. Llevé dos a beta, cerré ambos y publiqué lo que me enseñó el primero.",
    },
    olllo: {
      title: "olllo",
      result:
        "Una reflexión profesional semanal. Treinta personas se unieron a la lista de espera, tres seguían usándolo un mes después y nadie pagó.",
    },
    wren: {
      title: "Wren",
      result: "Artículos guardados, convertidos en un episodio narrado, cada semana o a demanda.",
    },
    wayshell: {
      title: "Wayshell",
      result:
        "Una app nativa para Mac que hacía Claude Code comprensible para product managers y diseñadores. La construí hasta un prototipo funcional y no la publiqué.",
    },
    "olllo/the-honest-post-mortem": {
      title: "El post mortem honesto",
      result:
        "Lancé un producto que la gente validó como solución a un dolor real. Incluso sin la barrera del precio, casi nadie apareció para usarlo. Esto es lo que se me escapó sobre la distancia entre querer algo y hacerlo.",
    },
    "olllo/culture-as-code": {
      title: "Cultura como código · Speckit + cumplimiento",
      result:
        "Construí las salvaguardas que necesitaría un equipo de 10, para un equipo de 1, porque es al lanzar en solitario cuando la disciplina se acumula más rápido.",
    },
    "olllo/ai-product-craft": {
      title: "El oficio del producto de IA",
      result:
        "Las funciones de IA solo se sienten bien cuando el modelo, la latencia, la fiabilidad y la UX se diseñan juntos, no por capas.",
    },
    "olllo/architecture-and-technology": {
      title: "Arquitectura y tecnología",
      result:
        "Un Turborepo construido en solitario, con 38 funciones lanzadas en web, móvil nativo y PWA, se sostiene en un puñado de decisiones estructurales.",
    },
    "olllo/growth-engineering-experiments": {
      title: "Experimentos de ingeniería de crecimiento",
      result:
        "Construí el stack de crecimiento (lista de espera, encuestas, secuencias de correo, acceso gratis para siempre) y ni siquiera la cohorte gratuita apareció. Esta es la historia de la instrumentación.",
    },
    "olllo/design-system-across-web-and-native": {
      title: "Sistema de diseño para web y nativo",
      result:
        "Mantener la consistencia visual entre una PWA, una app web en Next.js y una app nativa en Expo sin un equipo de diseño es un problema de sistemas, no de componentes.",
    },
    internationalization: {
      title: "Internacionalización en Klaviyo",
      result:
        "Klaviyo pasó de solo inglés a siete idiomas en octubre de 2024. El francés salió primero, en el segundo trimestre de 2024. Ese trimestre, Francia fue el país de más rápido crecimiento en nuevos negocios, con un alza de más del 65% frente al trimestre anterior, y el director financiero vinculó la tendencia con el lanzamiento en francés.",
      why: "Klaviyo salió a bolsa en septiembre de 2023 con un producto solo en inglés, cuando cerca del 31% de sus ingresos era internacional.",
      part: "Lideré la estrategia de diseño como uno de los tres responsables de la iniciativa. Hice la auditoría de preparación, llevé las reglas de idioma al sistema de diseño, diseñé los ajustes de idioma y supervisé el diseño del flujo de traducción de correos. También especifiqué el formato de números que construyó ingeniería.",
    },
    "ascent-design-system": {
      title: "El sistema de diseño Ascent",
      result:
        "En julio de 2023, a los dos años de empezar, Ascent había sustituido el 81% de unos 2700 componentes de formulario heredados en Klaviyo. No cumplió su meta mayor: que el 90% de todo el trabajo se construyera con el sistema para finales de 2022.",
      why: "Años de crecimiento habían dejado deuda en tecnología, usabilidad y consistencia. Se notaba quién había diseñado cada parte de la app.",
      part: "Fui su PM fundador, diseñador y arquitecto. Contraté desde cero a los dos equipos que lo sostenían y construí yo mismo el sitio de documentación.",
    },
    "design-quality-at-scale": {
      title: "Calidad de diseño a escala",
      result:
        "En la segunda mitad de 2024 tomé la decisión final en más de 160 revisiones de diseño en Klaviyo. Producto, diseño e ingeniería me dijeron que se sentían mejor respaldados. Nadie midió si el producto mejoró.",
      why: "La organización de diseño pasó de 12 personas a 80. Los diseños habían empezado a reflejar el organigrama, lo que dejó la app con patrones inconsistentes.",
      part: "Fui responsable de la calidad de diseño y reconstruí el proceso de revisión tres veces. Una persona del equipo, lead de diseño, revisaba conmigo, y la decisión final era mía.",
    },
    "free-to-paid-experiments": {
      title: "Experimentos de gratuito a de pago",
      result:
        "Un experimento subió un 14% la conversión a 7 días de gratuito a de pago en las cuentas nuevas, del 3,95% al 4,50%. Terminé el otro después de unas dos semanas, porque estaba bajando la activación.",
      why: "Subir la conversión de gratuito a de pago era una de las principales prioridades del equipo de Performance Marketing de Klaviyo en 2024, y los experimentos anteriores no la habían movido.",
      part: "Fui el PM y el diseñador. Escribí los PRD, diseñé cada experimento y dirigí el trabajo con una persona en prácticas de ingeniería, en el nuevo equipo Web Experience, cuya creación yo había ayudado a justificar.",
    },
    "people-systems": {
      title: "Sistemas de gestión de personas para una organización de diseño en crecimiento",
      result:
        "La puntuación de compromiso de mi organización en Klaviyo pasó del 83% en septiembre de 2023 al 92% en el otoño de 2024, 22 puntos por encima del promedio de la empresa. Cinco o seis personas respondieron cada pregunta, así que la leo como una señal y nada más.",
      why: "La encuesta de septiembre de 2023 había señalado un problema de equidad en las evaluaciones de desempeño, y la escalera de carrera tenía zonas grises con las que diseñadores y managers se topaban una y otra vez.",
      part: "Escribí la escalera de carrera, las herramientas de seguimiento que la acompañaban y la guía de promoción que el equipo directivo de diseño usaba para calibrar.",
    },
    "fidelity-by-intent": {
      title: "Fidelidad según la intención",
      result:
        "Una nueva configuración, construida sobre la estructura de un prototipo en código, llegó a todos los clientes de Hi Marley en noviembre de 2025. Un año después, otros ingenieros habían construido dos tercios de las páginas de configuración sobre el mismo framework. La forma de trabajar que hay detrás todavía no tiene un resultado medido.",
      why: "Con entregas estáticas en Figma, los ingenieros traducían imágenes y los stakeholders reaccionaban a capturas de pantalla. Nada podía mostrar un flujo real con datos y estados.",
      part: "Definí el modelo, construí el prototipo y escribí yo mismo una parte importante del front-end de la configuración.",
    },
    "call-voicemail-cards": {
      title: "De la dispersión a una sola tarjeta de voz compartida",
      result:
        "La tarjeta de llamadas que diseñé y construí se lanzó en Hi Marley en noviembre de 2026, y un segundo equipo ha empezado a usar el componente. La primera aseguradora tiene previsto activarla en diciembre. Nadie ha medido todavía su efecto.",
      why: "Los ajustadores necesitaban abrir una llamada en un caso y ver su resumen, su transcripción y su grabación. La conversación ya mostraba el contenido de voz de cuatro maneras distintas.",
      part: "Diseñé la familia de tarjetas y construí el componente yo mismo. La función de llamadas, sus datos y la integración telefónica son de otros equipos.",
    },
    "app-shell": {
      title: "Evolución del App Shell en Hi Marley",
      result:
        "Un shell de aplicación rediseñado, con espacio para lo que la plataforma hará después.",
    },
  },

  groups: {
    "hi-marley": "Hi Marley",
    klaviyo: "Klaviyo",
    vertex: "Vertex",
    hypoth: "Estudio",
  },

  labels: {
    breadcrumb: "Ruta de navegación",
    figureDescription: "Descripción de la figura",
    viewFullSize: "Ver a tamaño completo",
    transcript: "Transcripción",
    firstPublished: "Publicado originalmente en {place}, {date}.",
    table: "Tabla: {caption}",
    code: "Ejemplo de código",
    recreated: "Recreado para este caso de estudio.",
    startHere: "Empieza aquí",
    period: "{from} a {to}",
    screensNote: "Las imágenes de esta página contienen texto en inglés.",
    allStudies: "Los {count} casos de estudio de {company}",
    moreFrom: "Más casos de {company}",
  },

  studio: {
    headline: "Un estudio para las preguntas que no podía sacarme de la cabeza.",
    intro: [
      "Hypoth fue mi estudio de productos de IA, de junio de 2025 a diciembre de 2026. Cada producto ponía a prueba una pregunta escrita. Diseñé y desarrollé dos de ellos hasta la beta, cerré ambos y publiqué lo que me enseñó el primero.",
      "Los productos de IA interesantes no saldrán de gente que adivina para qué es buena la IA. Saldrán de gente que hace preguntas concretas y está dispuesta a equivocarse en público.",
    ],
    experimentsHeading: "Experimentos",
    experiments: {
      olllo: {
        code: "H-01",
        name: "olllo",
        question:
          "¿Puede una reflexión semanal hacer más por una carrera que una evaluación anual?",
        status: "Cerrado",
        note: "",
      },
      wren: {
        code: "H-02",
        name: "Wren",
        question:
          "¿Puede esa lista de lecturas pendientes a la que nunca llegas convertirse en el podcast que sí terminas?",
        status: "Cerrado",
        note: "Lo cerré porque los números no cuadraban. Nadie había pagado, cada usuario gratuito costaba dinero todos los meses y no creía que la gente fuera a pagar un precio que lo cubriera.",
      },
      wayshell: {
        code: "H-03",
        name: "Wayshell",
        question: "¿Puede la app que más asusta de tu Mac convertirse en la más útil?",
        status: "Prototipo, sin publicar",
        note: "Mientras la construía, Claude Code se estaba convirtiendo en la superficie única para los cambios, el uso y la terminal que Wayshell aspiraba a ser. La idea dejó de ser distinta, así que paré.",
      },
    },
    principlesHeading: "Principios",
    principles: [
      {
        title: "Primero escribí la pregunta.",
        body: "Cada experimento empezó como una frase escrita, lo bastante comprometida como para ponerla a prueba frente a un umbral definido. Si no podía escribirla, no lo construía.",
      },
      {
        title: "Lancé en pequeño.",
        body: "Una hipótesis por producto. Opiniones firmes sobre para quién era y cómo se veía el éxito. Nada de plataformas, nada de suites.",
      },
      {
        title: "Publiqué el resultado.",
        body: "Se cumpliera o no la hipótesis, escribí lo que pasó. El post mortem honesto era parte del trabajo, no una nota al pie.",
      },
    ],
    modelHeading: "Cómo funcionaba",
    model: [
      {
        title: "Primero la hipótesis, después el código.",
        body: "La frase estaba al principio del repositorio, por encima de cualquier código.",
      },
      {
        title: "Pequeño, con la disciplina de diez.",
        body: "Controles de especificación. Controles de documentación. Controles de pruebas. Un archivo de constitución que se hacía cumplir en cada cambio.",
      },
      {
        title: "Un experimento con plazo y un umbral fijado de antemano.",
        body: "Cada experimento tenía un plazo definido y un umbral de éxito definido antes de que se escribiera una línea de código. Cuando el plazo terminaba, la pregunta se respondía: seguir o cerrar.",
      },
      {
        title: "Post mortem públicos, no historias de pivotes.",
        body: "Si la hipótesis no se cumplía, la página lo decía, en detalle y con números.",
      },
    ],
  },

  olllo: {
    headline: "¿Puede una reflexión semanal hacer más por una carrera que una evaluación anual?",
    intro: [
      "No como un producto al que la gente volviera. Treinta personas se unieron a la lista de espera. De las veinte a las que se les pidió una tarjeta, dos crearon una cuenta y ninguna terminó la configuración. De las diez invitadas sin pago, nueve crearon una cuenta, cinco terminaron la configuración y tres seguían usándolo un mes después. Nadie pagó.",
      "Decidí parar en marzo de 2026, cerré olllo a los usuarios ese mayo y publiqué seis casos de estudio sobre lo que me enseñó construirlo.",
    ],
    didHeading: "Qué hacía olllo",
    did: [
      {
        title: "Registraba el trabajo cuando aún estaba fresco.",
        body: "La gente anotaba logros, aprendizajes y apuntes sueltos en el momento en que ocurrían. No había ninguna racha diaria que romper.",
      },
      {
        title: "Pedía cinco minutos el viernes.",
        body: "Tres preguntas breves y la semana quedaba registrada. El ritual era lo bastante corto como para mantenerlo.",
      },
      {
        title: "Mostraba el recorrido largo.",
        body: "Las vistas trimestrales y anuales se armaban solas a partir de lo que la gente escribía.",
      },
      {
        title: "Era privado por defecto.",
        body: "Nada salía de olllo a menos que la persona decidiera enviarlo.",
      },
    ],
    videoHeading: "olllo en uso",
    videoTitle: "Un recorrido por olllo",
    studiesHeading: "Seis casos de estudio",
    studiesIntro:
      "Seis miradas a la misma construcción. Cada una se entiende por separado. ¿Tienes poco tiempo? Lee primero El post mortem honesto.",
    screensHeading: "Dentro de la app",
    screens: {
      "weekly-reflection":
        "Una reflexión semanal terminada en olllo, con logros que corresponden a una meta, otros logros y desafíos.",
      "star-accomplishment":
        "olllo convierte una charla breve sobre un error de inicio de sesión ya corregido en una historia de situación, tarea, acción y resultado.",
      "career-goals":
        "olllo redacta una meta profesional a seis meses, con señales de progreso y criterios de éxito.",
    },
    slidesHeading: "La campaña",
    slidesIntro:
      "Una muestra de las diapositivas que publiqué en LinkedIn mientras la lista de espera estaba abierta, no en su orden original.",
    slides: {
      mission:
        "Nuestra misión: ayudar a cada profesional a crecer con claridad, confianza y apoyo.",
      "big-growth": "El gran crecimiento nace de momentos pequeños.",
      "42-percent":
        "Las personas que ponen sus metas por escrito reportan un 42% más de metas cumplidas.",
      "your-work":
        "Tu trabajo. Tu historia. Tus datos. olllo está diseñado para los empleados, no para sus jefes.",
      "quarter-ends": "¿Te quedas en blanco cuando llega la evaluación? olllo es para ti.",
      "pop-quiz": "La evaluación no debería sentirse como un examen sorpresa.",
      "tip-reflect-weekly":
        "Consejo: reflexiona cada semana, no cada año. Dedica cinco minutos cada viernes a reflexionar.",
      "good-manager":
        "Un buen jefe te ayuda a seguir tu progreso. Un gran sistema también lo hace.",
      "employee-first-1": "Tus datos. Tu historia.",
      "employee-first-2":
        "olllo pone primero al empleado, así que tu crecimiento viaja contigo durante toda tu carrera.",
      "founder-1": "Por qué estoy construyendo olllo, con una foto de Jason Grant.",
      "founder-2":
        "Seguía viendo cómo los logros de mis colegas se dispersaban entre herramientas, las semanas se confundían y la temporada de evaluaciones se volvía una carrera contrarreloj.",
      "founder-3":
        "Quería crear algo que se sintiera como un jefe que te apoya, en forma de hábito semanal.",
      "olllo-map-1": "olllo es un mapa sencillo.",
      "olllo-map-2": "Origen: dónde empezaste.",
      "olllo-map-3": "Escuchar, aprender, impulsar: cómo creces, semana a semana.",
      "olllo-map-4": "Resultado: hacia dónde vas.",
      "olllo-map-5": "Porque el progreso no es un gran momento, son las semanas que hay en medio.",
      "visible-goals-1": "Haz visibles tus metas.",
      "visible-goals-2":
        "Con olllo puedes registrar la meta en segundos, anotar el progreso a medida que ocurre y revisarlo cada semana.",
      "visible-goals-3":
        "Porque las metas no fracasan por falta de ambición. Fracasan cuando son invisibles.",
      fades: "olllo te ayuda a registrar tu impacto, antes de que se desvanezca.",
    },
  },

  wayshell: {
    headline: "¿Puede la app que más asusta de tu Mac convertirse en la más útil?",
    intro: [
      "Nunca lo supe. Construí Wayshell hasta un prototipo funcional en junio de 2026, y su plan de validación nunca se llevó a cabo.",
      "Era una app nativa para Mac que hacía Claude Code comprensible para product managers y diseñadores: una terminal de verdad por debajo y, por encima, un producto que se podía leer. Ejecutaba el propio Claude Code, con tu propia cuenta de Claude.",
      "Mientras la construía, Claude Code se estaba convirtiendo en la superficie única para los cambios, el uso y la terminal que Wayshell aspiraba a ser. La idea dejó de ser distinta, así que paré.",
    ],
    didHeading: "Qué hacía",
    did: [
      {
        title: "Lista en minutos.",
        body: "Una app de Mac firmada para descargar. Conectabas tu propia cuenta de Claude y llegabas a un primer resultado útil en un proyecto de ejemplo, sin nada más que instalar.",
      },
      {
        title: "Siempre orientado y seguro.",
        body: "Siempre mostraba en qué carpeta y rama estabas, detenía un comando destructivo antes de que se ejecutara, ofrecía una salida que siempre funcionaba y mantenía tu trabajo a salvo cuando algo fallaba.",
      },
      {
        title: "Se explicaba sola.",
        body: "Un panel de ayuda describía los comandos con palabras sencillas. Los errores decían qué había pasado y qué hacer después. Podías escribirle a Claude como a una persona y volver a conversaciones anteriores.",
      },
      {
        title: "Mostraba lo que hacía Claude.",
        body: "En qué estaba trabajando en ese momento, una forma segura de detenerlo, un antes y después de cada archivo que cambiaba, si una acción pendiente era segura y cuánto uso te quedaba.",
      },
    ],
    screensHeading: "La app",
    screens: {
      workspace:
        "Wayshell abierto en su propio repositorio: el árbol de archivos, un antes y después de CLAUDE.md desde el inicio de la conversación y el panel de ayuda que describe comandos como ls y cd con palabras sencillas.",
    },
  },

  wren: {
    headline:
      "¿Puede esa lista de lecturas pendientes a la que nunca llegas convertirse en el podcast que sí terminas?",
    intro: [
      "Para quienes lo probaron, sí. Wren funcionó como beta privada desde abril de 2026, con 22 testers y al menos 98 episodios, y lo cerré ese diciembre.",
      "Convertía los artículos que una persona había guardado en un episodio narrado, cada semana o a demanda. Los testers decían que les daba la sensación de haber despejado los pendientes.",
      "Lo cerré porque los números no cuadraban. Nadie había pagado, cada usuario gratuito costaba dinero todos los meses y no creía que la gente fuera a pagar un precio que lo cubriera.",
    ],
    didHeading: "Cómo funcionaba",
    did: [
      {
        title: "Guardar.",
        body: "La gente guardaba cualquier cosa que valiera la pena leer, de ensayos a boletines, desde el menú Compartir del iPhone, por correo o con una extensión de Chrome.",
      },
      {
        title: "Esperar.",
        body: "Wren convertía la lista en un guion armado en torno a lo que habían guardado y luego lo narraba.",
      },
      {
        title: "Escuchar.",
        body: "El episodio estaba listo para una caminata o para el trayecto al trabajo.",
      },
    ],
    tonesHeading: "Cuatro tonos, nueve voces",
    tones: [
      { title: "Default", body: "Equilibrado y conversacional." },
      {
        title: "Casual & Witty",
        body: "Un amigo con media sonrisa. Comentarios secos, irreverencia ligera.",
      },
      { title: "Direct & Sharp", body: "Palabras llanas. Frases cortas. Primero lo importante." },
      { title: "Energetic", body: "Verbos vivos y ritmo rápido. Nunca atropellado." },
    ],
    voices:
      "El tono cambiaba cómo se escribía el guion. La voz cambiaba quién lo leía: Alloy, Ash, Coral, Echo, Fable, Nova, Onyx, Sage o Shimmer. Los temas delicados mantenían un registro sobrio, sin importar el tono elegido.",
    pipelineHeading: "Cómo se hacía un episodio",
    pipeline: [
      { title: "Clasificar", body: "Cada artículo iba a un tema." },
      {
        title: "Planificar",
        body: "Los artículos se convertían en capítulos, cada uno con un presupuesto de palabras.",
      },
      { title: "Escribir", body: "Un capítulo a la vez, a partir de sus propios artículos." },
      {
        title: "Ensamblar",
        body: "Se editaban las uniones y se cortaban los datos repetidos.",
      },
      {
        title: "Abrir",
        body: "La introducción se escribía al final, para que pudiera decir lo que el episodio contenía de verdad.",
      },
      {
        title: "Revisar",
        body: "Se examinaba el guion en busca de frases hechas de IA y de abreviaturas que la voz leería mal.",
      },
      { title: "Narrar", body: "Un modelo de voz leía el guion terminado." },
    ],
    screensHeading: "La app",
    screens: {
      "queue-empty":
        "La cola vacía de Wren, con tres formas de guardar: correo, el menú Compartir y Chrome.",
      player:
        "El reproductor de Wren, con dos episodios en los colores de su tema. Los títulos están tapados.",
      tone: "El ajuste de tono, con Casual & Witty elegido.",
      voice: "El ajuste de voz, con Nova elegida entre nueve voces.",
      "format-time":
        "El ajuste de formato: un episodio con la duración elegida, o uno por cada tema.",
    },
    dataHeading: "Qué pasó con los datos",
    data: "Los servicios de Wren están apagados. Se borraron todas las cuentas, todos los artículos guardados y todos los episodios. Nada en esta página recopila nada.",
  },
} satisfies typeof En.workSection;
