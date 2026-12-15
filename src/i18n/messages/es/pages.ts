import type { Formatter } from "../../format";
import type * as En from "../en/pages";

export const site = {
  jobTitle: "Director de Diseño de Producto y Operaciones",
  bio: "Jason Grant es un líder de ingeniería de diseño: un líder sénior de diseño de producto que envía código a producción. Dirige el diseño de producto en Hi Marley y fundó Hypoth, un estudio donde construyó dos productos de IA. Antes lideró equipos de diseño en Klaviyo y Vertex Pharmaceuticals, donde construyó equipos de diseño desde cero.",
  siteTitle: "jasongrant.me",
  expertise: [
    "Ingeniería de diseño",
    "Liderazgo de diseño",
    "Diseño de producto nativo de IA",
    "Sistemas de diseño",
    "Diseño de producto",
    "Ingeniería de prompts",
    "Prototipado",
    "Formación de equipos de diseño",
    "Diseño post-Figma",
  ],
} satisfies typeof En.site;

export const meta = {
  home: {
    title: "Jason Grant — líder de diseño que envía código a producción",
    description: site.bio,
    ogDescription:
      "Director de Diseño de Producto y Operaciones en Hi Marley. Fundador de Hypoth, un estudio donde construyó dos productos de IA. Escribe Designing Forward en Substack.",
    twitterDescription:
      "Director de Diseño de Producto y Operaciones en Hi Marley. Fundador de Hypoth, un estudio donde construyó dos productos de IA.",
  },
  experience: {
    title: "Experiencia",
    description:
      "Trayectoria de Jason Grant en orden cronológico: Hi Marley, Hypoth, Klaviyo y Vertex Pharmaceuticals. Resultados cuantificados y práctica de ingeniería de diseño.",
    ogTitle: "Experiencia — jasongrant.me",
    ogDescription: "Trayectoria profesional cronológica con resultados cuantificados.",
  },
  writing: {
    title: "Escritura",
    description:
      "Notas sobre liderazgo de diseño, producto nativo de IA y el oficio post-Figma. Artículos destacados y archivados de Designing Forward en Substack.",
    ogTitle: "Escritura — jasongrant.me",
    ogDescription: "Artículos destacados y archivados de Designing Forward en Substack.",
  },
  colophon: {
    title: "Colofón",
    description:
      "Tipografías, framework, alojamiento y tokens de diseño de jasongrant.me. Diseñado por Jason Grant y construido con Claude Code, con Next.js 15, React 19 y CSS plano.",
    ogTitle: "Colofón — jasongrant.me",
    ogDescription: "Tipografías, framework, alojamiento y tokens de diseño.",
  },
} satisfies typeof En.meta;

export const home = {
  headline: [
    "Soy un líder de diseño que <em>envía código a producción</em><dot>.</dot>",
    "Lidero el diseño en Hi Marley y fundé <em>Hypoth</em><dot>,</dot> donde construí dos productos de IA.",
    "He formado equipos de diseño en tres empresas, y sigo haciendo el trabajo.",
  ],
  context: [
    "Marco la dirección, lidero al equipo y construyo el producto junto con ingeniería.",
    "En <marley>Hi Marley</marley> estoy reconstruyendo por etapas una plataforma de siniestros de seguros y diseñando cómo trabajan los ajustadores con agentes de IA. Antes lideré equipos de diseño en <klaviyo>Klaviyo</klaviyo>, donde la organización de diseño pasó de 12 a 80 personas, y en <vertex>Vertex</vertex>, donde fui la primera contratación de UX.",
    "Dirijo a diseñadores desde 2015, con hasta 15 personas a mi cargo directo. De 2025 a 2026 dirigí <hypoth>Hypoth</hypoth>, donde primero escribía la pregunta y lanzaba en pequeño. Llevé dos productos de IA a beta, cerré ambos y publiqué lo que me enseñó el primero.",
  ],
  now: [
    "liderando el diseño en <hi-marley>Hi Marley</hi-marley>",
    "escribiendo <substack>Designing Forward</substack> en Substack",
    "cerré <hypoth>Hypoth</hypoth>; los casos de estudio de <olllo>Olllo</olllo> ahora están aquí",
    "preparando un nuevo app shell para todas las aseguradoras en enero de 2027",
  ],
  updated: (f: Formatter) => `Actualizado ${f.monthYear(2026, 12)}`,
  workHeading: "Trabajo destacado",
  writingHeading: "Escritura destacada",
  allWriting: "Toda la escritura en Substack",
  currentExperiments: "Experimentos",
} satisfies typeof En.home;

export const work = {
  entries: {
    "hi-marley": {
      role: "Director de Diseño de Producto y Operaciones",
      stage: "Insurtech · Serie B",
      skim: "Dirijo el diseño de producto y las operaciones, reportando al CPO, y sigo siendo el diseñador más sénior que trabaja directamente en el producto.",
      read: (f: Formatter) =>
        `La plataforma la usan 13 de las 30 principales aseguradoras de propiedad y responsabilidad civil y unos ${f.number(30000)} ajustadores y otro personal de las aseguradoras. Fijé la agenda de diseño a partir de una auditoría del primer mes y luego reconstruí el producto por etapas, de los ajustes al shell de aplicación.`,
      results: [
        (f: Formatter) =>
          `Rediseñé el shell de aplicación para que una sola plataforma pueda asumir agentes de IA, flujos de trabajo y socios. La navegación pasa del ${f.percent(0.1)} de la página al ${f.percent(0.025, 1)} cuando está plegada. Se despliega a todas las aseguradoras en enero de 2027, con un interruptor que cada aseguradora puede volver a desactivar.`,
        "Diseñé cómo trabajan los ajustadores con agentes de IA, en una primera ronda de diseños: iniciar un agente desde el hilo del caso, un botón Interrumpir que lo detiene y avisos para los casos que necesitan a una persona.",
        "Dirigí el retiro de dos bibliotecas de componentes heredadas en favor de un solo sistema de diseño, y escribí buena parte del código. Migrar la bandeja de entrada redujo en una cuarta parte lo que la aplicación descarga al arrancar.",
        "Rehíce los ajustes con enlaces profundos, búsqueda y componentes de página reutilizables, y construí yo mismo una parte importante. Llegaron a todos los clientes en noviembre de 2025. Un año después, otros ingenieros habían construido dos tercios de sus páginas sobre el mismo framework.",
        "Pasé el diseño de maquetas estáticas a un prototipo en código: explorar en Figma, decidir en el prototipo y terminar los patrones probados en código de producción.",
        "Construí el prototipo de visión para el foro de clientes de 2025, reutilizado en más de 12 presentaciones de ventas y que contribuyó a tres clientes nuevos.",
        "Soy responsable de uno de los OKR de producto de la empresa: qué tan bien pueden hacer su trabajo en el producto los supervisores de siniestros.",
        "Hice crecer el equipo de diseño de dos personas a tres, con una escala de cinco niveles para design technologists.",
      ],
    },
    hypoth: {
      role: "Fundador",
      stage: "",
      skim: "Un estudio de productos de IA, de 2025 a 2026.",
      read: "Cada uno empezó con una pregunta que no podía sacarme de la cabeza, escrita antes de cualquier código, y luego salió en pequeño para ponerla a prueba.",
      results: [
        "Cada producto se especificó primero, luego se construyó con IA y se comprobó contra la especificación.",
        "Los guiones de Wren salían de una cadena de agentes de IA, y un banco de pruebas que construí los puntuaba por tono, fidelidad y frases hechas.",
        "Decidí parar Olllo en marzo de 2026, lo cerré ese mayo y publiqué por qué: la gente describía el problema con claridad y no aparecía para hacer el trabajo.",
        "Cerré Wren en diciembre de 2026 porque los números no cuadraban, apagué sus servicios y borré sus datos.",
        "Construí un tercero, una app de Mac sobre la terminal, hasta el prototipo, y paré cuando Claude Code lo volvió redundante.",
      ],
    },
    klaviyo: {
      role: "Senior Manager → Director de Diseño de Producto",
      stage: "Martech · de Serie D a salida a bolsa",
      skim: (f: Formatter) =>
        `Construí tres equipos de diseño desde cero y luego tuve la autoridad de calidad de diseño de una organización de ${f.number(80)} personas.`,
      read: (f: Formatter) =>
        `Contraté a ${f.number(16)} diseñadores y ${f.number(2)} managers para Design Systems, Content Design e Internacionalización mientras la organización crecía de ${f.number(12)} a ${f.number(80)} personas. Tomé la decisión final en más de ${f.number(160)} revisiones de diseño en la segunda mitad de ${f.number(2024, { useGrouping: false })}.`,
      results: [
        (f: Formatter) =>
          `PM fundador, diseñador y arquitecto del sistema de diseño Ascent: unos ${f.number(1000)} tokens, más de ${f.number(50)} componentes nuevos y el ${f.percent(0.81)} de unos ${f.number(2700)} componentes de formulario heredados sustituido.`,
        (f: Formatter) =>
          `Lideré la estrategia de diseño de la internacionalización como uno de tres responsables. El francés salió en el ${f.quarter(2, 2024)}, y Francia se convirtió en el país de mayor crecimiento en nuevos negocios, con un alza de más del ${f.percent(0.65)} en un trimestre. Cinco idiomas más siguieron en ${f.monthYear(2024, 10, "long")}.`,
        (f: Formatter) =>
          `Como PM y diseñador de los experimentos de gratuito a de pago, subí un ${f.percent(0.14)} la conversión a ${f.number(7)} días de las cuentas nuevas con una variante, y retiré otra a las dos semanas cuando cayó la activación.`,
        (f: Formatter) =>
          `La puntuación de compromiso de mi organización subió del ${f.percent(0.83)} en ${f.number(2023, { useGrouping: false })} al ${f.percent(0.92)} en el otoño de ${f.number(2024, { useGrouping: false })}, ${f.number(22)} puntos por encima del promedio de la empresa. Cinco o seis personas respondieron cada pregunta.`,
        (f: Formatter) =>
          `Reescribí la escalera de carrera, con ${f.number(22)} habilidades en cinco niveles, y la guía de promoción que el equipo directivo de diseño usaba para calibrar.`,
        "Construí yo mismo el sitio de documentación de Ascent: una primera versión en una semana y el sitio completo en dos.",
      ],
    },
    vertex: {
      role: "Director asociado, UI/UX",
      stage: "Farmacéutica · Cotizada",
      skim: "Primera contratación de UX. Construí el equipo de Experience Design desde cero.",
      read: "Fundé VIA, un sistema de diseño construido sobre web components, para que una sola fuente sirviera a las apps de Angular y de Vue. Trabajé con la dirección de TI y de investigación para consolidar herramientas de biología, química y clínica.",
      results: [
        (f: Formatter) =>
          `Dirigí el diseño como un servicio interno: ${f.number(38)} servicios en seis categorías, un estándar de pruebas de usabilidad y más de ${f.number(100)} proyectos a principios de 2021.`,
        "Lideré la investigación detrás de una nueva plataforma de cribado de alto rendimiento, incluida una semana acompañando a científicos en su laboratorio, y luego diseñé la app.",
        "Dirigí un foro de diseño centrado en las personas abierto a todos los empleados.",
      ],
    },
  },
  present: "actualidad",
  experiments: {
    wren: {
      stage: "cerrado",
      description: "Convertía los artículos guardados en episodios narrados.",
    },
    olllo: {
      stage: "cerrado",
      description: "Una reflexión profesional semanal. El post mortem es público.",
    },
  },
} satisfies typeof En.work;

export const writing = {
  blurbs: {
    "everyone-got-faster-nothing-shipped":
      "La IA multiplicó lo que produce cada rol. Sin contexto compartido, nada de eso llega antes a los clientes.",
    "scrappy-is-no-longer-faster-its-just":
      "La IA quitó la excusa para hacer las cosas a medias. No aporta la disciplina.",
    "i-shipped-a-real-problem-and-nobody":
      "Lo que me enseñó la beta de Olllo: la gente puede describir un problema con claridad y aun así no aparecer para resolverlo.",
    "your-org-chart-decides-your-speed":
      "La estructura vence a la fuerza de voluntad. Cómo la topología del equipo marca el techo de la velocidad con la que puede entregar el diseño.",
    "execution-collapsed-direction-didnt":
      "La IA está absorbiendo la capa de producción del trabajo de diseño. Qué queda y por qué importa más que nunca.",
    "experience-strategy":
      "La IA hace fáciles de copiar las funciones. La experiencia que las rodea es lo que los competidores no pueden copiar.",
    "we-dont-manage-people-we-enable-them":
      "Habilitar a las personas, gestionar el proceso, diseñar sistemas. Y los argumentos en contra.",
    "taming-complexity-in-your-app":
      "Por qué arreglar los cimientos de una app antes de añadirle más, y por dónde empezar.",
    "post-figma-design-real-ui-real-data":
      "Qué significa que la herramienta de diseño deje de ser un lugar aparte del propio producto.",
    "design-isnt-dead-it-just-needs-to":
      "El argumento para dividir el diseño en dos roles integrados, uno en producto y otro en ingeniería.",
    "breaking-free-from-micromanagement":
      "El microgestionar suele ser falta de confianza. Cómo pueden ganársela los diseñadores comunicando hacia arriba.",
    "case-study-contrast-checker":
      "Construir una herramienta que comprueba el contraste de color con WCAG y con el método APCA, más reciente.",
    "why-every-company-needs-a-ux-engineer":
      "El rol híbrido que resuelve el problema de las entregas: qué es, qué no es y a quién contratar.",
    "innovating-beyond-user-data-and-feedback":
      "Cuándo seguir lo que piden los usuarios y cuándo confiar en una visión de hacia dónde debe ir el producto.",
    "mastering-the-art-of-balancing-paradoxes":
      "Seis pares de fuerzas opuestas que los líderes tienen que sostener a la vez en el hipercrecimiento.",
    "clarity-of-thought-and-clarity-of":
      "Saber por qué y qué, y luego saber cómo y cuándo. Una buena estrategia necesita ambos.",
    "building-future-proof-component-libraries":
      "¿Web components o los del propio framework? Las ventajas y desventajas de cada uno, y cuál elegiría yo.",
    "unlocking-the-secret-to-becoming":
      "Por qué aprender la habilidad contigua a la tuya, como el código de front-end para un diseñador, acelera tu carrera.",
    "the-silent-saboteur-how-avoiding":
      "Qué le pasa a un equipo cuando los managers de diseño delegan el feedback crítico que les corresponde dar.",
    "your-velocity-is-droppingheres-why":
      "Cómo la deuda de diseño y técnica frena a una startup, y cómo saldarla sin parar.",
  } as Record<string, string>,
} satisfies typeof En.writing;

export const experience = {
  title: "Experiencia",
  lede: "Liderazgo en ingeniería de diseño a lo largo de una carrera como operador y fundador. Los resultados están cuantificados cuando se puede.",
  currentExperiments: "Experimentos:",
  forRecruiters: "Para reclutadores",
  resume: "↓ Currículum (PDF)",
} satisfies typeof En.experience;

export const writingPage = {
  title: "Escritura",
  lede: "Notas sobre liderazgo de diseño, producto nativo de IA y el oficio post-Figma. Publicadas en <substack>Designing Forward</substack>.",
  selected: "Destacados",
  allPosts: "Todos los artículos",
  subscribeVia: "Suscríbete por",
  rss: "RSS →",
} satisfies typeof En.writingPage;

export const colophon = {
  title: "Colofón",
  p1: "Diseñé este sitio y lo construyo con Claude Code. Funciona con Next.js 15 (App Router) y React 19, con módulos CSS planos y propiedades personalizadas de CSS. Sin biblioteca de sistema de diseño, sin CSS-in-JS y sin más paso de compilación que el del propio Next.js. Alojado en <vercel>Vercel</vercel>.",
  p2: "Tres tipografías, servidas con <code>next/font/local</code> solo con el subconjunto latino. <petrona>Petrona</petrona> lleva la cursiva de titulares; el cuerpo y la interfaz usan <funnel>Funnel Sans</funnel>; los metadatos y las etiquetas pequeñas usan <dmmono>DM Mono</dmmono>.",
  p3: "Código en <github>GitHub</github>. Mira el código fuente de cualquier página para ver el comentario de créditos al inicio de <codehead>head</codehead>.",
  framework: "Framework",
  frameworkValue: "Next.js 15 · React 19 · TypeScript 5.8",
  hosting: "Alojamiento",
  hostingValue: "Vercel · Analytics + Speed Insights (sin bloqueo)",
  styling: "Estilos",
  stylingValue: "CSS Modules · tokens como propiedades personalizadas · sin preprocesador",
  type: "Tipografía",
  typeValue: "Petrona · Funnel Sans · DM Mono",
  colors: "Colores",
  gates: "Controles de calidad",
  lighthouseDesktop: "lighthouse · escritorio",
  lighthouseMobile: "lighthouse · móvil",
  wcag: "wcag 2.1 aa",
  perf: "perf",
  a11y: "a11y",
  bp: "bp",
  seo: "seo",
  zeroViolations: "0 infracciones de axe-core",
  gateNote:
    "Última verificación: 2026-05-12. Una categoría por debajo de 95 o cualquier infracción grave de axe bloquea la fusión — ver <workflow>.github/workflows/quality.yml</workflow>.",
  reveal: "Aparición",
  revealValue:
    "IntersectionObserver, activado solo con JS (sin JS el contenido se ve de inmediato)",
  domain: "Dominio y TLS",
  domainValue:
    "jasongrant.me · DNS con <cloudflare>Cloudflare</cloudflare> · TLS con <vercel>Vercel</vercel> (Let’s Encrypt)",
  newsletter: "Boletín",
  newsletterValue: "<substack>Designing Forward</substack> en Substack",
  p4: "Las páginas en coreano añaden <petrona2>Noto Serif KR</petrona2> y <funnel2>Noto Sans KR</funnel2>, cargadas solo ahí.",
  bar: "Barra de configuración",
  barValue:
    "Detalle, tema, idioma, accesibilidad, inspección, controles y Ask Jason, en cada página",
  themes: "Temas",
  themesValue: "Oscuro, claro y alto contraste, cada uno comprobado con WCAG 2.1 AA",
  languages: "Idiomas",
  languagesValue:
    "Inglés, francés, alemán, español, portugués, italiano y coreano. Todos salvo el inglés son traducciones automáticas y se indican como tales.",
  repo: "Repositorio",
} satisfies typeof En.colophon;
