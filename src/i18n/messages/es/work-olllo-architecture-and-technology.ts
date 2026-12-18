import type * as En from "../en/work-olllo-architecture-and-technology";

// The Spanish text of this study. A machine translation of the English.
export const architectureAndTechnology = {
  "solo-architecture-nine-apps-twenty-packages":
    "Arquitectura en solitario: nueve apps, veinte paquetes",
  "p-1":
    "Un recorrido por el monorepo de olllo: qué se construyó, qué aguantó y qué reconsideraría con cuatro meses de perspectiva.",
  "figure-1": {
    alt: "Mapa del monorepo de olllo: nueve apps sobre paquetes compartidos en cuatro familias.",
    description:
      "El monorepo de olllo de un vistazo: nueve superficies desplegadas (app, api, web, mobile, email, workflows, docs, storybook, studio) sobre veinte paquetes compartidos, agrupados en cuatro familias: base (typescript-config, next-config, database, design-system), dominios de producto (ai, chatbot, email, payments, notifications), transversales (auth, feature-flags, internationalization, rate-limit, security, storage, webhooks, observability) y operativos (analytics, seo, workflow-utils).",
  },
  opening: "Apertura",
  "p-2":
    "La arquitectura para uno es un problema distinto de la arquitectura para muchos. La respuesta de un equipo de diez es diseñar para los traspasos, el paralelismo y la carga de revisión. La respuesta de un equipo de uno tiene que diseñar para otra persona: tu yo del futuro, que heredará cada decisión dentro de tres meses y no recordará por qué se tomó.",
  "p-3":
    "El monorepo de olllo es la versión de eso que lancé. Nueve apps, veinte paquetes, treinta y ocho funciones numeradas en cuatro meses. La mayor parte la volvería a construir igual. Otra parte, no. Este caso de estudio es la versión honesta de ambas.",
  "the-shape": "La forma",
  "p-4":
    "El repositorio es un workspace de Turborepo sobre pnpm. La división entre apps y paquetes es la columna vertebral: las apps son superficies desplegadas, los paquetes son bibliotecas que comparten dos o más apps.",
  "p-5": "Las apps:",
  "list-1": [
    "<code>app</code>: el producto autenticado donde viven los usuarios, Next.js 16 con App Router, 112 rutas de API",
    "<code>api</code>: la superficie de webhooks + cron + administración, desplegada aparte de <code>app</code> (más sobre esto abajo)",
    "<code>web</code>: el sitio de marketing",
    "<code>mobile</code>: el cliente para iOS/Android (Expo SDK 54)",
    "<code>email</code>: la app de vista previa de React Email",
    "<code>docs</code>, <code>storybook</code>, <code>studio</code>: herramientas internas",
    "<code>workflows</code>: tareas en segundo plano desplegadas como un servicio aparte",
  ],
  "p-6": "Los paquetes, agrupados por lo que hacen:",
  "list-2": [
    "Base: <code>typescript-config</code>, <code>next-config</code>, <code>database</code> (Prisma), <code>design-system</code> (basado en shadcn/ui, con las salvedades de <a1>Consistencia entre plataformas</a1>)",
    "Dominios de producto: <code>ai</code>, <code>chatbot</code>, <code>email</code>, <code>payments</code>, <code>notifications</code>",
    "Transversales: <code>auth</code> (Clerk), <code>feature-flags</code>, <code>internationalization</code>, <code>rate-limit</code>, <code>security</code>, <code>storage</code>, <code>webhooks</code> (salientes, basados en Svix), <code>observability</code> (Sentry + Logtail)",
    "Operativos: <code>analytics</code>, <code>seo</code>, <code>workflow-utils</code>",
  ],
  "p-7":
    "Son más superficies de las que tiene un producto típico hecho en solitario. La forma es intencional: cada app es un despliegue separado con responsabilidades separadas, cada paquete es una frontera que sabía que querría reemplazar o escalar de forma independiente.",
  "figure-2": {
    alt: "Cuadrícula que muestra qué paquetes compartidos usa cada una de las nueve apps.",
    description:
      "Una cuadrícula de dependencias: cada fila es un paquete (typescript-config, next-config, design-system, database, auth, feature-flags, internationalization, ai, chatbot, email, payments, notifications, rate-limit, security, storage, webhooks, observability, analytics, seo, workflow-utils), cada columna es una app (app, api, web, mobile, email, workflows, docs, story, studio). Las celdas rellenas muestran qué app usa qué paquete. Las barras al pie muestran los paquetes usados por app: app usa 18, api usa 14, web usa 8, mobile usa 9, email usa 4, workflows usa 7, docs usa 3, story usa 2, studio usa 1.",
  },
  "decisions-that-held-up": "Decisiones que aguantaron",
  "p-8": "Cuatro decisiones de arquitectura que defendería en una entrevista hostil.",
  "splitting-apps-api-from-apps-app": "Separar <code>apps/api</code> de <code>apps/app</code>",
  "p-9":
    "<code>apps/api</code> es su propio despliegue de Next.js en su propio puerto (3002 en desarrollo). Solo atiende webhooks entrantes (autenticación de Clerk, pagos de Stripe, correo de Resend), endpoints de cron (keep-alive, secuencias de correo) y una API de administración mínima. Las rutas de cara al usuario viven en <code>apps/app</code>, que tiene 112 rutas de API para funciones del producto.",
  "p-10":
    "Las razones son prácticas. Los webhooks necesitan verificación de firma y ninguna sesión de Clerk; las rutas del producto necesitan justo lo contrario. La protección BotID vive en <code>api</code>, no en <code>app</code>. Un handler de Stripe inestable no debería poder tumbar la app de cara al usuario. La carga de los webhooks es externa y llega en ráfagas; la del producto es constante y autenticada. Ninguna de esas razones es decisiva por sí sola; la combinación es lo que hizo que valiera la pena mantener la separación.",
  "p-11":
    "El costo es una app de Next.js más que desplegar y un desarrollo local un poco más complejo (la CLI de Stripe reenvía al puerto 3002, la app corre en el puerto 3000). El beneficio es que nunca tuve que pensar «¿este middleware debería ejecutarse en el webhook?» ni «¿y si este cron deja sin recursos al producto?».",
  "figure-3": {
    alt: "Dos paneles que comparan la app de la API con la app principal y por qué se separaron.",
    description:
      "Dos paneles apilados. Arriba: apps/api en el puerto 3002, sin sesión de Clerk, con protección BotID y verificación de firma; las rutas entrantes son webhooks (Stripe, Clerk, Resend, Knock, todos con firma verificada), crons (keep-alive cada 5 min, secuencias de correo cada hora) y una superficie de administración mínima. Abajo: apps/app en el puerto 3000, sesión de Clerk obligatoria, superficie de producto autenticada; las rutas entrantes son (authenticated)/dashboard, /reflections, /accomplishments, más /api/* (×112), todas protegidas por Clerk + RLS. Debajo de ambas, los paquetes compartidos: @repo/database, @repo/auth, @repo/observability, @repo/email, @repo/payments, @repo/notifications, más Vercel Postgres. Cuatro puntos destacados: (01) Postura de autenticación: las firmas de los webhooks y las sesiones de Clerk son exactos opuestos. (02) Radio de impacto: un handler de Stripe inestable no puede tumbar el producto. (03) Forma de la carga: la de los webhooks es externa + en ráfagas; la del producto es constante + autenticada. (04) BotID: vive en api, no en app. Un solo lugar donde aplicarlo.",
    caption:
      "Las cuatro razones por las que vale la pena mantener la separación, lado a lado. La postura de autenticación y la forma de la carga se dividen con claridad a ambos lados de la frontera; el radio de impacto y la aplicación de BotID solo funcionan porque la frontera existe.",
  },
  "vercel-ai-gateway-as-a-universal-chokepoint": "Vercel AI Gateway como punto de paso universal",
  "p-12":
    "Cada solicitud de IA del sistema pasa por Vercel AI Gateway. La configuración en <code>packages/ai/lib/config/model-tiers.ts</code> declara <code>enabled: true</code> y no hay forma de excluirse. <a2>El oficio del producto de IA</a2> cubre el diseño de la IA en detalle; en términos de arquitectura, el gateway es la decisión con más consecuencias de toda la superficie de IA.",
  "p-13":
    "Una sola superficie de observabilidad. Una sola frontera para el límite de solicitudes. Una sola capa de seguimiento de costos. Un solo lugar donde cambiar de proveedor por debajo. Cuando Anthropic lanza un modelo más rápido, el cambio es de configuración. Cuando quiero saber cuánto gastó ayer el sistema en IA, la respuesta es una pantalla. Cuando añado una función de IA, no hay que rehacer nada del trabajo de observabilidad.",
  "figure-4": {
    alt: "Diagrama de seis orígenes que pasan por un solo gateway de IA hacia los proveedores de modelos.",
    description:
      "Seis orígenes pasan por un solo gateway: reflexión multiagente (apps/app, autenticada), refinamiento de logros (apps/app, chat), voz → extracción STAR (apps/app, pipeline), chatbot de onboarding (apps/app, @repo/chatbot), resúmenes en segundo plano (apps/workflows), personalización de secuencias de correo (apps/api, cron), todos hacia el Vercel AI Gateway de @repo/ai, que aporta observabilidad (un panel), límite de solicitudes (una frontera), seguimiento de costos (una capa) y cambio de proveedor (cambio de configuración). Detrás, tres proveedores: Claude Haiku 3.5 (rápido/barato), Claude Sonnet 4.5 (nivel por defecto), Claude Opus 4.5 (razonamiento profundo).",
  },
  "single-postgres-single-prisma-schema": "Un solo Postgres + un solo esquema de Prisma",
  "p-14":
    "La capa de datos es una instancia de Vercel Postgres con un solo esquema de Prisma que lo cubre todo: datos de usuario, consentimiento de marketing, suscripciones, logros, reflexiones, metas, contactos, eventos de notificación. Ninguna base de datos aparte para marketing, ninguna para autenticación, ninguna para analítica.",
  "p-15":
    "La tentación de dividir siempre estuvo ahí. Cada dominio parece merecer su propio esquema. La razón por la que no dividí es que los datos necesitan unirse. El consentimiento de marketing se correlaciona con el estado de facturación. Haber completado el onboarding se correlaciona con la cadencia de las reflexiones. Que alguien pueda recibir una notificación se correlaciona con el estado de los feature flags. Dividir la base de datos habría producido trabajo de sincronización sin ninguna ganancia real de aislamiento: la misma lógica de JOIN, solo que repartida entre servicios y probablemente implementada como un bus de eventos a medida que nadie pidió.",
  "p-16":
    "A un equipo, con el tiempo, esta opción por defecto le quedaría chica. Un producto hecho en solitario nunca alcanzó el tamaño en el que se notaran los límites.",
  "the-four-layer-component-hierarchy": "La jerarquía de componentes en cuatro capas",
  "p-17": "Los componentes viven en uno de cuatro lugares, codificados en la constitución:",
  "list-3": [
    "<code>packages/design-system/components/</code>: primitivas de UI, sin lógica de negocio (base de shadcn/ui + wrappers de formulario)",
    "<code>apps/app/components/{domain}/</code>: usados en dos o más funciones",
    "<code>apps/app/app/(authenticated)/_components/</code>: el shell de layout (barra lateral, encabezado, navegación)",
    "<code>apps/app/app/(authenticated)/{feature}/_components/</code>: componentes de la ruta de una función",
  ],
  "p-18":
    "El árbol de decisión cabe en una página de la constitución. Componente nuevo, una sola pregunta: ¿dónde vive esto? La respuesta está determinada, no se negocia. Hay un camino de ascenso para cuando un componente pasa de la ruta de una función a compartido en la app y de ahí al sistema de diseño.",
  "p-19":
    "La razón por la que esto aguantó: en solitario, la tentación es tratar cada componente como digno de ascender al sistema de diseño porque ya lo viste dos veces. La jerarquía te obliga a esperar al tercer uso, que es cuando la abstracción es segura de verdad. La mayoría de los componentes se queda en carpetas <code>_components</code>, que es justo donde debe estar.",
  "figure-5": {
    alt: "Diagrama de las cuatro capas de componentes, de las primitivas del sistema de diseño a los componentes de función.",
    description:
      "Cuatro capas apiladas de la jerarquía de componentes: Capa 04, componentes de ruta de función (composiciones de un solo uso acotadas a una ruta, en apps/app/app/(features)/.../components/); Capa 03, componentes del shell de layout (marco de la página, navegación, andamiaje de rutas, en apps/app/components/layout/); Capa 02, componentes compartidos en la app (primitivas compuestas que se reutilizan entre funciones, en apps/app/components/shared/); y Capa 01, primitivas del sistema de diseño (shadcn/ui, más de 50 componentes propios dentro del repositorio, en packages/design-system/components/ui/).",
    caption:
      "Cuatro capas, un árbol de decisión. ¿Componente nuevo? Una sola pregunta: ¿dónde vive esto? La respuesta está determinada, no se negocia.",
  },
  "decisions-id-reconsider": "Decisiones que reconsideraría",
  "expo-for-mobile": "Expo para móvil",
  "p-20": "La app móvil está hecha con Expo SDK 54. No usaría Expo si empezara hoy.",
  "p-21":
    "El razonamiento viene de la experiencia directa. Desde que cerré olllo he dedicado tiempo al desarrollo nativo puro para iOS, y la experiencia de controlar la compilación, depurar entre el simulador y un dispositivo físico y publicar cambios es notablemente mejor sin la capa de traducción. La promesa de Expo es «escribe JavaScript, publica en dos plataformas». La promesa es real. El costo también es real: cuando algo se rompe, la superficie de «¿es un error de JS, del SDK de Expo, del bundler Metro, de la configuración de iOS en Expo o un error nativo de verdad?» es amplia. Con nativo, la superficie es más estrecha, las herramientas son más precisas y el depurador no te miente sobre lo que hay en el dispositivo.",
  "p-22":
    "Para un producto hecho en solitario que de verdad apunta a iOS y Android desde el primer día, Expo sigue siendo defendible. Para un producto hecho en solitario donde iOS es la superficie principal (que es en lo que terminó la app móvil de olllo cuando los datos de uso mostraron dónde estaban realmente los usuarios), escribiría Swift.",
  "the-half-built-analytics-abstraction": "La abstracción de analítica a medio construir",
  "p-23":
    "<code>packages/analytics</code> tiene nombre de pieza intercambiable. Los lugares que la llaman importan <code>analytics</code> desde <code>@repo/analytics</code> y no desde <code>posthog-js</code>, que es justo lo que querrías si alguna vez necesitaras cambiar de proveedor. La frontera está en la ruta de importación.",
  "p-24":
    "Los métodos de debajo no están abstraídos. <code>analytics.capture()</code>, <code>analytics.identify()</code>, <code>analytics.flush()</code> son nombres de métodos de PostHog. El paquete reexporta posthog-js directamente con un identificador renombrado. La variante del lado del servidor instancia <code>new PostHog(...)</code> y el shim vacío de desarrollo imita la interfaz de PostHog.",
  "p-25":
    "Ahora que estoy dejando PostHog (la interfaz es más difícil de usar de lo que esperaba, la integración con Slack es superficial, las vistas que quiero son más fáciles de construir yo mismo), lo incompleto salta a la vista. Dos caminos posibles:",
  "list-4": [
    "Construir la capa de analítica propia para que coincida con la API de métodos de PostHog. El cambio de paquete se queda en un archivo.",
    "Actualizar todos los lugares que la llaman a una API nueva. La forma del paquete también cambia.",
  ],
  "p-26":
    "Cualquiera de los dos funciona. La lección es que una media abstracción es peor que ninguna abstracción en un sentido concreto: te hace creer que el cambio es más barato de lo que es. Una frontera de paquete con nombre de pieza intercambiable parece una interfaz; no lo es hasta que los métodos de debajo también están envueltos.",
  "p-27":
    "Si lo hiciera de nuevo, iría hasta el final (una interfaz genérica capture/identify, con PostHog envuelto por dentro) o no abstraería nada (los lugares que la llaman importan <code>posthog-js</code> directamente, con un costo único de migración cuando por fin llegara el cambio). El camino intermedio es el caro.",
  "bought-vs-built": "Comprado frente a construido",
  "p-28": "Lo que compré:",
  "list-5": [
    "Clerk (autenticación, sesiones, inicio de sesión social, gestión de organizaciones, webhooks)",
    "Stripe (suscripciones, facturación, portal del cliente)",
    "Resend (correo transaccional + de marketing)",
    "Knock (enrutamiento de notificaciones multicanal, preferencias de usuario)",
    "Vercel (alojamiento, edge runtime, AI Gateway)",
    "Anthropic a través del gateway (modelos Claude)",
    "Sentry (seguimiento de errores)",
    "Logtail (registros estructurados)",
    "Upstash Redis (límite de solicitudes)",
    "Sanity (CMS para los textos de marketing)",
  ],
  "p-29": "Lo que construí:",
  "list-6": [
    "El flujo multiagente de reflexión (ver <a3>El oficio del producto de IA</a3>)",
    "El chat de refinamiento de logros",
    "El sistema de lista de espera + invitación + acceso gratis para siempre (ver <a4>Ingeniería de crecimiento</a4>)",
    "El consentimiento para correos de marketing + la baja con token (ver <a5>Ingeniería de crecimiento</a5>)",
    "El pipeline de captura de voz (audio capturado, transcrito y luego extraído en una entrada en formato STAR)",
  ],
  "p-30":
    "La división es, más o menos: compré todo lo que es commodity, construí todas las superficies del producto. El instinto fue acertado en casi todos los casos. La autenticación, los pagos y la entrega de correo son commodities. La conversación de reflexión es el producto, y construirla a medida era la única forma en que podía funcionar.",
  "p-31":
    "Dos decisiones de proveedor se ven distintas en retrospectiva de lo que pensé cuando las tomé.",
  "p-32":
    "Cambiar PostHog por una capa de analítica propia. El producto fue más difícil de usar y de integrar de lo que esperaba, sobre todo en la personalización de gráficos y las alertas de Slack. Empecé a construir una analítica ligera dentro de la app, hecha a la medida de las métricas que olllo necesitaba de verdad, y ha sido sorprendentemente barato. Puede haber complejidad que no estoy viendo y que PostHog resuelve gratis: herramientas de embudo, cálculo de cohortes de retención, reproducción de sesiones. Si la versión propia seguirá siendo simple a medida que añada casos de uso es la pregunta abierta.",
  "p-33":
    "Knock resultó ser más estrecho que aquello para lo que lo compré. Elegí Knock para enrutar notificaciones multicanal por correo, dentro de la app y push, con preferencias de usuario y una API de historial de envíos. En la práctica lo usé solo para gestionar los horarios de envío. Mantener consistente el estilo de los correos en todo olllo implicaba renderizar las plantillas dentro de mi propio paquete <code>@repo/email</code> y enviarlas con Resend, así que el flujo real es: Knock dispara un webhook programado, <code>apps/api</code> escucha, el paquete de correo renderiza, Resend entrega. La promesa de Knock como emisor multicanal no sobrevivió a la necesidad práctica de un diseño de correo consistente. En retrospectiva, consideraría reemplazar la dependencia de Knock por un cron y mi propia planificación de envíos, porque el valor que le saqué fue el calendario, no el envío multicanal.",
  "p-34":
    "El resto del stack comprado valió la pena sin complicaciones. Clerk, Stripe, Resend, Vercel + AI Gateway, Sentry, Logtail, Upstash y Sanity se comportaron como prometían y ahorraron un tiempo de construcción considerable el primer día.",
  "figure-6": {
    alt: "Tabla de lo que se compró, lo que se construyó y por qué.",
    description:
      "Tres secciones. COMPRADO · COMMODITY (cada pieza en la que no necesitaba ser artesano): Clerk (autenticación, sesiones, organizaciones), Stripe (suscripciones, facturación), Resend (entrega de correo), Vercel (alojamiento, edge, gateway), Anthropic (Claude a través del gateway), Sentry (seguimiento de errores), Logtail (registros estructurados), Upstash (Redis, límite de solicitudes), Sanity (CMS de marketing), todas marcadas «como prometían». COMPRADO · LO RECONSIDERARÍA (las dos que no sobrevivieron al contacto con el diseño): PostHog (analítica; la usabilidad, la experiencia y el esfuerzo no fueron ideales), Knock (notificaciones multicanal; se usó un alcance más estrecho, solo los horarios de envío, que podría haber construido yo). CONSTRUIDO · PRODUCTO (las cinco superficies en las que construir a medida era la única forma): flujo multiagente de reflexión (el núcleo conversacional), chat de refinamiento de logros (la superficie de edición), sistema de lista de espera + invitación + accesos (despliegue controlado), consentimiento de marketing + baja con token (cumplimiento, primer día), pipeline de voz → extracción STAR (de la captura de audio a la entrada).",
  },
  "why-solo": "Por qué en solitario",
  "p-35": "La respuesta honesta a «¿por qué en solitario?» no es «prefiero trabajar solo».",
  "p-36":
    "Empecé olllo con otra persona que lo construía conmigo y que, después de más o menos un mes, dejó de estar disponible. En ese punto tenía dos opciones: pausar y buscar a alguien más con quien construir, o asumir el segundo puesto y seguir. Las decisiones de arquitectura documentadas arriba son, en su mayoría, consecuencia de haber elegido seguir.",
  "p-37":
    "Una versión de olllo construida entre dos probablemente se vería distinta. Parte de la disciplina estructural que me impuse (la constitución, los controles de especificación, la jerarquía de cuatro capas) existe porque el equipo de uno no puede contar con la revisión para hacer valer el criterio, así que hay que codificarlo. Con un segundo ingeniero, más de esa disciplina podría haber sido informal. Con un tercero o un cuarto, más de las fronteras entre paquetes habrían respondido a quién es dueño de qué y no al acoplamiento.",
  "p-38":
    "La arquitectura es como es, en parte, por quien la construyó. Vale la pena decirlo en voz alta en lugar de fingir que la estructura siempre fue el plan.",
  "what-id-take-into-another-product": "Lo que me llevaría a otro producto",
  "p-39":
    "La división en apps + paquetes, con Turborepo como columna vertebral y un workspace de pnpm. La opción por defecto universal para cualquier producto más complejo que una sola app de Next.js.",
  "p-40":
    "El aislamiento del despliegue de webhooks y cron. Todo lo que corre con el horario de otro (Stripe, Clerk, Resend, cron) va en su propio despliegue con su propia postura de autenticación. No parecerá necesario el primer día. Al tercer mes parecerá obvio.",
  "p-41":
    "La jerarquía de componentes en cuatro capas, codificada en una constitución. Barata de hacer cumplir, cara de añadir después, escala a un equipo sin modificaciones.",
  "p-42":
    "El patrón de AI Gateway. Elijas el proveedor que elijas, haz pasar todo por un único punto, obtén la observabilidad gratis y trata los cambios de modelo como configuración y no como refactorizaciones.",
  "p-43":
    "La base de datos única como opción por defecto. Divide cuando tengas una razón. No dividas porque los dominios se sienten distintos.",
  "p-44":
    "Lo que no me llevaría: Expo, la capa de analítica a medio abstraer y la forma en que integré Knock sin comprobar que la promesa del envío multicanal sobreviviría a mis propias restricciones de diseño.",
  "the-meta-point": "La idea de fondo",
  "p-45":
    "El sentido de la arquitectura en un proyecto hecho en solitario + IA no es parecer un ingeniero sénior. Es tomar decisiones que se acumulen a tu favor, trazar fronteras que tu yo del futuro reconozca y saltarse las abstracciones que halagan el primer día y salen caras el día noventa.",
  "p-46":
    "La mayor parte de lo que construí tenía la forma correcta. Las piezas que cambiaría son aquellas en las que tracé una línea y luego no terminé de hacerla cumplir. Un paquete llamado <code>@repo/analytics</code> que expone la superficie de métodos de PostHog es deshonesto de una forma pequeña pero con consecuencias. Tu yo del futuro creerá en el nombre del paquete y descubrirá el costo en el momento exacto en que se suponía que el cambio sería barato.",
  "p-47":
    "El criterio de arquitectura que quiero conservar no es sentimental con eso. O la frontera es la interfaz, o la frontera es solo una carpeta. Las dos cosas están bien. Lo que hay que evitar es la frontera que finge ser una interfaz y no lo es.",
} satisfies typeof En.architectureAndTechnology;
