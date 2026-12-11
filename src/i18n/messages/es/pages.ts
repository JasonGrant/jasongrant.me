import type { Formatter } from "../../format";
import type * as En from "../en/pages";

export const site = {
  jobTitle: "Director de Diseño de Producto",
  bio: "Jason Grant es un líder de ingeniería de diseño: un líder sénior de diseño de producto que envía código a producción. Dirige el diseño de producto en Hi Marley y fundó Hypoth, un estudio de productos de IA. Antes lideró equipos de diseño en Klaviyo y Vertex Pharmaceuticals, donde construyó organizaciones de diseño desde cero.",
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
      "Director de Diseño de Producto en Hi Marley. Fundador de Hypoth, un estudio de productos de IA. Escribe Designing Forward en Substack.",
    twitterDescription:
      "Director de Diseño de Producto en Hi Marley. Fundador de Hypoth, un estudio de productos de IA.",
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
      "Tipografías, framework, alojamiento y tokens de diseño de jasongrant.me. Hecho a mano con Next.js 15 + React 19 y CSS plano.",
    ogTitle: "Colofón — jasongrant.me",
    ogDescription: "Tipografías, framework, alojamiento y tokens de diseño.",
  },
} satisfies typeof En.meta;

export const home = {
  headline:
    "Soy un líder de diseño que <em>envía código a producción</em><dot>.</dot> Dirijo el diseño en Hi Marley y fundé <em>Hypoth</em><dot>,</dot> un estudio de productos de IA.",
  context:
    "Dirijo el diseño de producto en <marley>Hi Marley</marley>, donde estoy consolidando el front-end en un solo sistema de diseño, diseñando experiencias nativas de IA de principio a fin y enviando código a producción junto con ingeniería. Antes de Hi Marley lideré equipos de diseño en <klaviyo>Klaviyo</klaviyo> y <vertex>Vertex</vertex>, y en ambos construí la organización de diseño desde cero. Fundé <hypoth>Hypoth</hypoth>, un estudio pequeño de productos de IA, donde escribimos primero la pregunta y lanzamos en pequeño.",
  now: [
    "dirigiendo el diseño en <hi-marley>Hi Marley</hi-marley>",
    "construyendo <wren>Wren</wren> y <olllo>Olllo</olllo> en Hypoth",
    "escribiendo <substack>Designing Forward</substack> en Substack",
  ],
  updated: (f: Formatter) => `actualizado ${f.monthYear(2026, 5).toLowerCase()}`,
  workHeading: "Trabajo destacado",
  writingHeading: "Escritura destacada",
  allWriting: "Toda la escritura en Substack",
  currentExperiments: "Experimentos actuales",
} satisfies typeof En.home;

export const work = {
  entries: {
    "hi-marley": {
      role: "Director de Diseño de Producto",
      stage: "Insurtech · Serie B",
      sentences: [
        "Dirijo el diseño de todas las superficies del producto, reportando al CPO.",
        "Establecí un modelo de fidelidad de diseño en tres niveles — código de producción, capas en Figma y un sitio de prototipos interactivos en Vercel — que se elige por intención y no por costumbre.",
        "Consolidé cuatro bibliotecas de componentes heredadas en un solo sistema de diseño en producción.",
      ],
      bullets: [
        "Establecí un modelo de fidelidad de diseño en tres niveles (código de producción, capas en Figma y un sitio de prototipos interactivos en Vercel) que se elige por intención y no por costumbre. Sustituí las entregas de una sola fidelidad por un sistema donde cada nivel se gana su uso.",
        "Consolidé cuatro bibliotecas de componentes heredadas en un solo sistema de diseño en producción que usan todas las superficies del producto.",
        "Integré el diseño en el flujo de trabajo de ingeniería enviando código a producción junto con el equipo, en lugar de hacer entregas.",
      ],
    },
    hypoth: {
      role: "Fundador",
      stage: "",
      sentences: [
        "Un estudio de productos de IA.",
        "Empezamos cada uno con una pregunta que no podemos sacarnos de la cabeza y luego construimos un experimento para ponerla a prueba.",
      ],
      bullets: [
        "Fundé un estudio planteado como una secuencia de experimentos guiados por hipótesis. El patrón: escribir primero la pregunta, lanzar en pequeño y publicar una nota de continuidad o un análisis posterior, salga como salga.",
        "Actualmente tengo dos experimentos en marcha, en beta (Wren) y en ideación (Olllo); pospuse un tercero (interfaz conversacional con IA, H-04) hasta cerrar la v1 de las propiedades públicas del estudio.",
      ],
    },
    klaviyo: {
      role: "Senior Manager → Director de Diseño de Producto",
      stage: "Martech · de Serie D a salida a bolsa",
      sentences: [
        "Tuve la única autoridad de calidad de diseño en una organización de 80 personas tras la salida del VP de Diseño, y fui una de las firmas principales de diseño en los PRD.",
        "Construí tres equipos de diseño desde cero (Sistemas de Diseño, Diseño de Contenido e Internacionalización) mientras la organización crecía de 12 a 80 personas, incluido el sistema de diseño Ascent.",
        (f: Formatter) =>
          `Dirigí experimentos de crecimiento, entre ellos una prueba de conversión de gratuito a de pago que subió la conversión a 28 días ${f.signedPercent(0.007)} en términos absolutos y pasó a disponibilidad general.`,
      ],
      bullets: [
        (f: Formatter) =>
          `Tras la salida del VP de Diseño, tuve la única autoridad de calidad de diseño en una organización de ${f.number(80)} personas: el único aprobador de más de ${f.number(160)} revisiones de diseño en todas las áreas de producto, incluidos los proyectos nuevos y la IA.`,
        (f: Formatter) =>
          `Construí tres equipos de diseño desde cero (Sistemas de Diseño, Diseño de Contenido e Internacionalización) y llevé el grupo a ${f.number(16)} colaboradores individuales y ${f.number(2)} managers, mientras la organización de diseño pasaba de ${f.number(12)} a ${f.number(80)} personas.`,
        (f: Formatter) =>
          `PM fundador, diseñador y arquitecto de sistemas del sistema de diseño Ascent: unos ${f.number(1000)} tokens de diseño, más de ${f.number(50)} componentes nuevos y ${f.number(2203)} de unos ${f.number(2700)} componentes de formulario heredados sustituidos.`,
        (f: Formatter) =>
          `Dirigí la estrategia de diseño de la iniciativa de internacionalización de toda la empresa: el francés salió en ${f.quarter(2, 2024)} como el primer idioma distinto del inglés de la plataforma, seguido de otros cinco idiomas en ${f.quarter(3, 2024)}.`,
        (f: Formatter) =>
          `Dirigí experimentos de crecimiento, entre ellos una prueba de conversión de gratuito a de pago que subió la conversión a 28 días ${f.signedPercent(0.007)} en términos absolutos y pasó a disponibilidad general.`,
      ],
    },
    vertex: {
      role: "Head of Design",
      stage: "Farmacéutica · Cotizada",
      sentences: [
        "Construí y dirigí el equipo de Experience Design desde cero.",
        "Creé el sistema de diseño.",
        "Trabajé con la alta dirección en la consolidación de plataformas de biología, química, clínica y gestión del conocimiento ejecutivo.",
      ],
      bullets: [
        "Construí y dirigí el equipo de Experience Design desde cero dentro de una biotecnológica de Fortune 500.",
        "Creé el primer sistema de diseño de la empresa, que consolidó las herramientas de biología, química, clínica y gestión del conocimiento ejecutivo.",
        "Reporté a la alta dirección y trabajé con ella en la estrategia de consolidación de plataformas.",
      ],
    },
  },
  present: "actualidad",
  links: { ascent: "Sistema de diseño Ascent" },
  experiments: {
    wren: {
      stage: "en beta",
      description:
        "Los artículos que guardas se convierten en un pódcast breve y privado que puedes escuchar donde sea.",
    },
    olllo: {
      stage: "",
      description: "Un seguimiento del crecimiento profesional para quienes hacen el trabajo.",
    },
  },
} satisfies typeof En.work;

export const writing = {
  blurbs: {
    "your-org-chart-decides-your-speed":
      "La estructura vence a la fuerza de voluntad. Cómo la topología del equipo marca el techo de la velocidad con la que puede entregar el diseño.",
    "execution-collapsed-direction-didnt":
      "La IA está absorbiendo la capa de producción del trabajo de diseño. Qué queda y por qué importa más que nunca.",
    "post-figma-design-real-ui-real-data":
      "Qué significa que la herramienta de diseño deje de ser un lugar aparte del propio producto.",
    "design-isnt-dead-it-just-needs-to":
      "El argumento para dividir el diseño de producto en una vía de oficio y otra de liderazgo, y por qué ambas deben ser sénior.",
    "why-every-company-needs-a-ux-engineer":
      "El rol híbrido que resuelve el problema de las entregas: qué es, qué no es y a quién contratar.",
  } as Record<string, string>,
} satisfies typeof En.writing;

export const experience = {
  title: "Experiencia",
  lede: "Liderazgo en ingeniería de diseño a lo largo de una carrera como operador y fundador. Los resultados están cuantificados cuando se puede.",
  currentExperiments: "Experimentos actuales:",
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
  p1: "Este sitio está hecho a mano con Next.js 15 (App Router) y React 19, con módulos CSS planos y propiedades personalizadas de CSS. Sin biblioteca de sistema de diseño, sin CSS-in-JS y sin más paso de compilación que el del propio Next.js. Alojado en <vercel>Vercel</vercel>.",
  p2: "Tres tipografías, servidas con <code>next/font/google</code> solo con el subconjunto latino. <petrona>Petrona</petrona> lleva la cursiva de titulares; el cuerpo y la interfaz usan <funnel>Funnel Sans</funnel>; los metadatos y las etiquetas pequeñas usan <dmmono>DM Mono</dmmono>.",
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
