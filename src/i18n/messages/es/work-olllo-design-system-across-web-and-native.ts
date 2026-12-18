import type * as En from "../en/work-olllo-design-system-across-web-and-native";

// The Spanish text of this study. A machine translation of the English.
export const designSystemAcrossWebAndNative = {
  "cross-platform-consistency-is-a-systems-problem-until-its-a-platform-problem":
    "La consistencia entre plataformas es un problema de sistemas hasta que es un problema de plataforma",
  "p-1":
    "Lo que aprendí al intentar mantener consistentes tres superficies sin un equipo de diseño. Por qué las bibliotecas de componentes ya no bastan en la era de la IA. Y el argumento a favor de lo que construiría en su lugar la próxima vez que alguien me entregue un monorepo en blanco y una clave de API de Claude.",
  opening: "Apertura",
  "p-2":
    "La consistencia entre plataformas es un problema de sistemas hasta que es un problema de plataforma. Esa es la versión corta de lo que aprendí al intentar mantener la coherencia visual de tres superficies de olllo.",
  "p-3":
    "La versión larga tiene dos capas, y el caso de estudio tiene que recorrer ambas. La primera capa es el trabajo en sí: shadcn/ui como base de primitivas, NativeWind para llevar la sintaxis de Tailwind a la app móvil en Expo, una jerarquía de componentes en cuatro capas que la constitución del proyecto hace cumplir, un manifest de Next.js que permite instalar la web como PWA. La segunda capa es darme cuenta de que lo que tenía no era un sistema de diseño. Era una biblioteca de componentes con las palabras «sistema de diseño» puestas en el paquete.",
  "p-4":
    "Esa distinción fue incómoda de una manera útil. Había construido cuatro sistemas de diseño antes de olllo (uno en Angular, uno de web components, uno en React y uno sobre Chakra UI), y en todos la lección había sido la misma. Los componentes no son el sistema. Los patrones sí. Las instrucciones sobre cómo interactúan un botón, un encabezado y una sección cuando aparecen juntos, también. Los tokens de color, espaciado, escala tipográfica y movimiento, también. El contrato de accesibilidad, también. La capa de visualización que permite que alguien que no es ingeniero vea lo que produce el sistema, también. Una biblioteca de componentes es un ingrediente. Un sistema de diseño es la receta.",
  "p-5":
    "Lo sabía desde el principio. Construí una biblioteca de componentes de todos modos, la llamé sistema de diseño y seguí adelante. Luego la IA empezó a componer mis componentes, y la distancia entre lo que tenía y lo que necesitaba empezó a hacer ruido.",
  "what-i-actually-built": "Lo que construí en realidad",
  "p-6":
    "<code>packages/design-system</code> parece un sistema de diseño desde fuera. Por dentro es una biblioteca de componentes bien organizada:",
  "p-7":
    "Por debajo: shadcn/ui en el estilo New York, color base neutro, variables CSS para los temas, lucide para los iconos y una familia de componentes kibo-ui incorporada específicamente para las superficies de chat e IA. La app móvil usa el mismo vocabulario de clases de Tailwind mediante NativeWind, con un <code>tailwind.config.ts</code> aparte que replica la configuración web donde puede. La PWA es la app de Next.js con un manifest declarado en <code>apps/app/app/manifest.ts</code>, así que «tres superficies» es honesto, pero la tercera superficie es la segunda con un envoltorio.",
  "p-8":
    "La ubicación de los componentes se rige por la jerarquía de cuatro capas de la constitución del proyecto: primitivas del sistema de diseño, componentes compartidos en la app, componentes del shell de layout y componentes de ruta de función. Esa jerarquía era lo más parecido a una documentación de patrones real que había en el proyecto, y está documentada y se hace cumplir mediante speckit (<a1>Cultura como código</a1> lo cubre).",
  "figure-1": {
    alt: "Diagrama de las cuatro capas de componentes, de las primitivas del sistema de diseño a los componentes de función.",
    description:
      "Cuatro capas apiladas de la jerarquía de componentes: Capa 01, primitivas del sistema de diseño en packages/design-system/components/ui/; Capa 02, primitivas compuestas compartidas en la app; Capa 03, marco de la página del shell de layout; Capa 04, componentes de ruta de función acotados a una sola ruta.",
    caption:
      "La jerarquía de cuatro capas de la constitución del proyecto. La frontera que hace cumplir cada capa es la única documentación formal de patrones que tiene el sistema.",
  },
  "p-9":
    "Lo que falta en esta imagen, vista frente a cualquiera de los cuatro sistemas de diseño en los que había trabajado antes, es todo lo que convierte una biblioteca de componentes en un sistema de diseño: patrones de composición documentados (cuándo usar un Card, un Item o un Field, y qué deben contener), tokens de movimiento y guías de movimiento, un contrato de accesibilidad con criterio propio más allá de lo que trae shadcn, una capa de visualización que muestre patrones y no componentes sueltos, y un lugar donde alguien que no es ingeniero pueda revisar lo que produce el sistema sin leer código.",
  "p-10":
    "No construí nada de eso. Lancé con lo que era suficiente para un ingeniero que componía componentes a mano o con prompts, y el caso de estudio que sigue es lo que costó esa decisión.",
  "figure-2": {
    alt: "Una caja de componentes con flechas hacia preguntas abiertas sobre tokens, patrones y accesibilidad.",
    description:
      "Una biblioteca de componentes bien organizada: más de 50 primitivas de shadcn/ui dentro de una caja, con flechas discontinuas que apuntan hacia fuera, a preguntas sin respuesta sobre los tokens, los patrones y el contrato de accesibilidad.",
  },
  "figure-3": {
    alt: "Diagrama de componentes rodeados por las capas que los restringen; solo los componentes se lanzaron.",
    description:
      "Los componentes más las capas que los restringen: tokens, patrones, accesibilidad y visualización, conectados alrededor de un nodo central de componentes, con ese nodo marcado como la única pieza que de verdad se lanzó.",
  },
  "what-shadcn-ui-gave-me-and-what-it-didnt": "Lo que shadcn/ui me dio y lo que no",
  "p-11":
    "shadcn/ui era la capa de primitivas correcta para olllo en el momento en que se construyó olllo. La flexibilidad es real (cada componente vive en tu código, personalizable hasta el archivo), la amplitud es considerable (más de 50 primitivas de UI, más los componentes de chat e IA de kibo-ui, que me ahorraron semanas en las superficies del asistente en particular), y la integración con Tailwind y con las herramientas de IA de su entorno no tenía rival a principios de 2026.",
  "p-12":
    "Pero no es un sistema de diseño. Nada en shadcn/ui te dice cuándo usar un <code>Card</code>, un <code>Item</code> o un <code>Field</code> para una lista de logros. Nada ahí restringe el tamaño de un botón para que coincida con el patrón de encabezado de página. Nada ahí documenta la composición. La biblioteca te entrega componentes y se hace a un lado, que es justo lo que la hace útil y justo lo que la hace insuficiente como único artefacto en el lugar del sistema de diseño.",
  "p-13":
    "¿Volvería a elegir shadcn/ui? No. El cálculo ha cambiado en dos aspectos desde que empezó olllo, y ambos empujan hacia construir algo a medida.",
  "p-14":
    "El primer cambio está en lo que valoro. La estabilidad a largo plazo me importa más ahora que entonces. shadcn pone en tu código componentes que son tuyos, lo cual es bueno, pero las convenciones que los rodean no dejan de moverse. Tailwind tiene su propio ciclo de versiones con cambios incompatibles. La combinación de NativeWind y Tailwind en el lado móvil añade otra pieza en movimiento. Un sistema a medida tiene una sola superficie de estabilidad, el código que escribí yo, sin desajustes de versiones entre capas y sin convenciones ajenas que evolucionen bajo mis pies.",
  "p-15":
    "El segundo cambio es la capacidad de la IA. La razón por la que «construir desde cero» era prohibitivamente lento al inicio de olllo es que los sistemas de diseño a medida son meses de trabajo repetitivo de andamiaje. La ayuda de la IA ha mejorado lo suficiente como para que ese mismo trabajo avance ahora bastante más rápido. El camino de construir a medida, que era inviable junto al trabajo de producto, hoy es viable, y me dejaría en un mejor lugar a largo plazo que recurrir a shadcn.",
  "p-16":
    "En resumen: shadcn era lo correcto para donde yo estaba. La balanza ha cambiado. El próximo sistema que construya será uno que sea mío de principio a fin, con la ayuda de la IA acelerando la construcción y no con una biblioteca de terceros acelerando mi dependencia.",
  "the-ai-composition-problem": "El problema de la composición con IA",
  "p-17":
    "El momento más claro que tengo para este caso de estudio es pequeño, concreto y recurrente.",
  "p-18":
    "El patrón estándar de encabezado de página en un SaaS es un título a la izquierda, una ruta de navegación opcional encima y un botón de llamada a la acción principal en el extremo derecho. En toda la superficie autenticada de olllo, ese patrón aparece en todas las vistas de lista y en la mayoría de las vistas de detalle: Logros, Metas, Reflexiones, Ajustes, todas. El botón del extremo derecho es la acción principal de la página: <em>Nuevo logro</em>, <em>Añadir meta</em>, <em>Empezar reflexión</em>. Hay un solo tratamiento visual canónico para ese botón, y nunca debería haber variación.",
  "p-19":
    'En treinta y ocho funciones numeradas, la IA a veces renderizaba ese botón como <code>size="default"</code> y a veces como <code>size="sm"</code>. No porque el prompt pidiera variación. No porque yo quisiera variación. El modelo elegía un tamaño, a menudo el correcto, a veces uno más pequeño, sin una forma fiable de predecir cuál.',
  "p-20":
    "Añadí contrapesos. Convenciones de componentes en CLAUDE.md. Ejemplos en el archivo de especificación más cercano. Una nota en la constitución. Restricciones a nivel de tipos donde pude bajarlas. La variación siguió ocurriendo.",
  "figure-4": {
    alt: "Dos encabezados de página de olllo con botones de distinto tamaño.",
    description:
      "Captura lado a lado de dos encabezados de página de la app de olllo: Logros con size=default (36 px) a la izquierda, Metas con size=sm (28 px) a la derecha, ambos renderizados a partir del mismo patrón canónico.",
    caption:
      "La variación que los usuarios sienten sin ponerle nombre. La biblioteca de componentes la permite; el sistema de diseño que debió impedirla no existe.",
  },
  "p-21": "El diagnóstico tiene dos partes.",
  "p-22":
    "La primera parte es un fallo de la biblioteca de componentes. El componente <code>Button</code> de shadcn recibe una prop <code>size</code> con los valores <code>default</code>, <code>sm</code>, <code>lg</code> e <code>icon</code>, y <em>el componente no codifica el patrón de encabezado de página</em>. No hay una variante de <code>Button</code> llamada <code>pageHeaderPrimary</code> que esté fijada al tamaño canónico. La biblioteca de componentes es correctamente genérica e incorrectamente muda sobre el patrón.",
  "p-23":
    'La segunda parte es la parte de la IA, y es la parte nueva. Alguien que desarrolla en solitario y compone componentes a mano, con una biblioteca de componentes y sin sistema de diseño, será razonablemente consistente con el tiempo porque sus manos tienen una memoria que el sistema de archivos no tiene. Alguien que desarrolla en solitario y compone componentes con un asistente de IA no tiene nada de esa ventaja de la memoria de las manos. El asistente tiene una opinión sobre el tamaño del botón cada vez que genera un encabezado de página, y la opinión va cambiando. El prompt de hoy produce <code>size="default"</code>. El prompt de la próxima semana, sin ningún cambio relevante en el contexto, produce <code>size="sm"</code>. El modelo no se equivoca; el modelo infiere correctamente a partir de una biblioteca que no restringe la elección.',
  "p-24":
    "Este no es un problema de shadcn. Es un problema de categoría. Las bibliotecas de componentes daban por hecho que quien desarrolla era la restricción que mantenía la consistencia. Con la IA de por medio, es el asistente quien toma las decisiones de composición, y una biblioteca que no codifica patrones se compondrá de forma inconsistente.",
  "p-25":
    "La era de la IA mueve el requisito de un sistema de diseño de <em>útil</em> a <em>necesario</em>. Sin uno, cada prompt es una pequeña apuesta sobre si el modelo recuerda cómo se ve la consistencia en tu proyecto. Algunas de esas apuestas salen bien. Las que salen mal bastan para que un lector atento sienta la inconsistencia aunque no pueda nombrarla.",
  "p-26":
    "Esa sensación es a lo que se refieren los usuarios cuando dicen que un producto se siente raro sin poder señalar nada concreto. Es la textura de un sistema inconsistente, y las bibliotecas de componentes no pueden evitarla por sí solas.",
  "why-flexibility-is-the-cost": "Por qué la flexibilidad es el costo",
  "p-27":
    "La lectura más profunda de esto se aplica a cualquier biblioteca de componentes flexible que se use como base de un producto consistente, no solo a shadcn o a Tailwind.",
  "p-28":
    "Cuanto más flexible es la biblioteca, más variaciones tiene un asistente de IA entre las que elegir en un prompt cualquiera. Cada prop, cada variante, cada tamaño, cada clase de espaciado es un grado de libertad para el modelo. Una biblioteca con cinco tamaños de botón genera más variación visual que una con dos. Una biblioteca donde los Cards pueden contener cualquier cosa genera más variación que una con un patrón de slots estricto. Una biblioteca donde el margen puede ser cualquiera de veinte clases de Tailwind genera más variación que una con tres tokens de espaciado predefinidos.",
  "figure-5": {
    alt: "Gráfico de líneas: cuanta más libertad da una biblioteca, más inconsistente se siente el producto.",
    description:
      "Un gráfico de líneas que compara la inconsistencia percibida con los grados de libertad de la biblioteca. La línea de la composición humana sube con suavidad de baja a media; la línea de la composición con IA la sigue de cerca en un sistema muy restringido, pero sube con fuerza al atravesar el territorio de shadcn/Tailwind y llega a «alta» en lo totalmente flexible.",
    caption:
      "La composición con IA convierte la flexibilidad en inconsistencia mucho más rápido que una persona que compone. El cruce ocurre alrededor de los grados de libertad de shadcn/Tailwind.",
  },
  "p-29":
    "Esta es exactamente la razón por la que a la gente le encantan shadcn y Tailwind. La flexibilidad es la gracia. Antes de la IA, esa flexibilidad permitía a quienes desarrollan en solitario lanzar rápido y ajustarlo todo a su medida. En la era de las herramientas de IA, esa misma flexibilidad es lo que hace que v0, Lovable, Bolt y generadores similares funcionen siquiera: el modelo puede satisfacer casi cualquier prompt porque las primitivas de debajo se pueden ensamblar en casi cualquier resultado.",
  "p-30":
    "La misma propiedad que hace buena a una biblioteca para las herramientas de IA que construyen es la que la hace mala para las herramientas de IA que componen dentro de un producto existente. Cuando la meta es una UI con criterio propio que dé una sensación consistente en más de cuarenta superficies, la flexibilidad es el enemigo. Los mejores sistemas de diseño son los que tienen más restricciones: una sola forma correcta de renderizar un encabezado de página, una sola forma correcta de organizar una tarjeta, una sola forma correcta de espaciar un formulario. Las restricciones son la manera en que el sistema sigue siendo el sistema a lo largo de cientos de composiciones.",
  "figure-6": {
    alt: "Dos tarjetas que comparan lo que el modo construir y el modo componer necesitan de una biblioteca.",
    description:
      "Dos tarjetas rotuladas MODO CONSTRUIR (v0, Lovable, Bolt: la flexibilidad permite que el modelo satisfaga cualquier prompt) y MODO COMPONER (dentro de un producto con criterio propio: la flexibilidad es la fuente de la deriva), bajo el titular «la misma propiedad que hace buena a una biblioteca para las herramientas que construyen es la que la hace mala para las herramientas que componen dentro de un producto existente».",
    caption:
      "El modo construir y el modo componer quieren propiedades opuestas de las mismas primitivas.",
  },
  "p-31":
    "shadcn y Tailwind están exactamente en el extremo equivocado de ese espectro para la meta de la consistencia. Eso no es una crítica a las bibliotecas; es reconocer que las mismas primitivas usadas en dos modos (construir algo rápido, o componer de forma consistente dentro de algo que ya existe) requieren propiedades opuestas.",
  "the-platform-problem-reveals-itself": "Aparece el problema de plataforma",
  "p-32":
    "Incluso si cada componente hubiera sido perfectamente consistente en todo el código, la consistencia entre plataformas habría seguido siendo, en algunos lugares, la meta equivocada.",
  "p-33":
    "NativeWind me permitió llevar la sintaxis de clases de Tailwind a la app móvil en Expo, y eso hizo barato escribir estilos. Lo que no llevó fueron las convenciones de plataforma. Los usuarios de iOS esperan que un panel suba desde abajo con una curva de animación concreta, se cierre con un gesto concreto y use las convenciones de desenfoque y profundidad del sistema. Los usuarios de Android esperan otros comportamientos por defecto. Un usuario web no espera ninguna de las dos cosas. Las clases de Tailwind no traducen nada de esto; traducen propiedades visuales.",
  "p-34":
    "El resultado fue una app móvil que <em>se veía</em> consistente con la app web a nivel de píxel y que <em>se sentía</em> un poco rara en la mano. No rota. No inservible. Pero con ese desajuste sutil que los desarrolladores nativos detectan en un segundo y que las apps con capa de traducción nunca terminan de quitarse de encima.",
  "p-35":
    "<a2>Arquitectura en solitario</a2> cubre en detalle la reconsideración más amplia de Expo. El ángulo del sistema de diseño es concreto: la meta de la consistencia entre plataformas era, en retrospectiva, el objetivo equivocado para la mitad de la superficie. A los usuarios nativos de iOS no les aporta nada un botón que se ve idéntico a su equivalente web. Les aporta un botón que usa el comportamiento de pulsación nativo de iOS, la respuesta háptica y el peso visual típico de la plataforma. La consistencia entre plataformas que yo protegía no protegía a nadie.",
  "p-36":
    "El planteamiento correcto, en retrospectiva: hay superficies donde la consistencia entre plataformas es una ventaja (marca, textos, color de identidad) y superficies donde es un impuesto (patrones de interacción, transiciones, vocabulario de gestos). Un sistema de diseño que no distinga entre esas superficies se equivocará en ambas.",
  "the-storybook-gap": "El hueco de Storybook",
  "p-37":
    "Las bibliotecas de componentes necesitan una capa de visualización. Storybook es la respuesta por defecto en la comunidad de React, y Storybook trae su propia fricción.",
  "p-38":
    "La compatibilidad entre versiones es la peor parte. Las actualizaciones de versión mayor rompen las stories, a veces en silencio. El ecosistema de add-ons va por detrás del calendario de versiones del núcleo. De CSF 2 a CSF 3 la migración no fue gratis. Un monorepo que ejecuta Storybook contra una app de Next.js 16 y un sistema de diseño aparte basado en Vite tiene al menos tres lugares donde las versiones pueden no coincidir, y a veces no coinciden.",
  "p-39":
    "Lancé Storybook en <code>apps/storybook</code> porque la alternativa era no tener ninguna capa de visualización. No lo mantuve tan activamente como el resto del monorepo. Las stories se fueron alejando de sus componentes. Algunas se reescribieron en cada actualización de Storybook. Al final del proyecto, Storybook era un cementerio de documentación verdadera a medias, que es peor que no tener documentación en un sentido concreto: quien lee confía en un Storybook verdadero a medias igual que confía en uno completo, y acaba engañado.",
  "p-40":
    "La lección no es que Storybook sea malo. Storybook resuelve un problema real y no hay una respuesta claramente mejor a principios de 2026. La lección es que tener la capa de visualización como una pieza de infraestructura aparte, con su propio ciclo de actualización, su catálogo de add-ons y su configuración, es un error estructural que la industria todavía no ha corregido.",
  "p-41":
    "Un sistema de diseño digno de ese nombre no debería exigir que su capa de visualización sea un framework aparte con sus propias roturas. Los componentes, los patrones, los tokens, las pruebas de accesibilidad y la documentación visual deberían vivir en un solo sistema que se actualice en conjunto.",
  "what-id-take-into-another-product": "Lo que me llevaría a otro producto",
  "p-42":
    "Construir yo mismo la capa de primitivas, con ayuda de la IA, en lugar de recurrir a shadcn/ui. El camino de construir a medida es viable hoy de una forma en que no lo era cuando empezó olllo. La estabilidad a largo plazo (ser dueño de cada componente, cada token y cada patrón, sin desajustes de versiones entre capas) vale más para mí ahora que la aceleración del primer día que daba shadcn.",
  "p-43":
    "Tratar la biblioteca de componentes como un ingrediente, no como el sistema completo. Documentar los patrones de composición de forma explícita, en un lugar que los asistentes de IA lean en cada sesión. CLAUDE.md es uno de esos lugares; una versión más rica sería un <code>patterns.md</code> por paquete, con ejemplos concretos de cómo se ve una buena composición y qué evitar.",
  "p-44":
    "Distinguir la consistencia entre plataformas de la traducción entre plataformas. La marca y la identidad deben ser consistentes en todas las superficies. Los patrones de interacción deben seguir la convención de cada plataforma. Lleva la sintaxis de Tailwind a todas las superficies si ayuda, pero deja de fingir que el resultado es el mismo producto en todas partes.",
  "p-45":
    "Saltarse Storybook a menos que cambie algo fundamental en la forma de mantenerlo, y hasta que eso pase. Usar una solución más pequeña y acotada (una sola ruta de documentación en el paquete del sistema de diseño, generada a partir del código real, actualizada al compilar) hasta que la industria produzca una capa de visualización unificada que no se rompa sola.",
  "p-46":
    "Lo que no me llevaría de ninguna manera es la creencia tácita de que una biblioteca de componentes más unos tokens equivale a un sistema de diseño. No equivale, y el próximo producto que construya será honesto al respecto desde el primer día.",
  "the-future-id-build-toward": "El futuro hacia el que apuntaría",
  "p-47":
    "El futuro de los sistemas de diseño en la era de la IA es un solo sistema integrado, no un conjunto de piezas separadas.",
  "p-48":
    "Hoy, la configuración responsable de quien trabaja en solitario pega varias piezas: una biblioteca de primitivas, una capa de tokens, pruebas de accesibilidad aparte, documentación de patrones en CLAUDE.md o algo similar, Storybook para la revisión visual, una biblioteca de movimiento y la memoria de las manos del desarrollador para sostenerlo todo. Cada pieza tiene su propio ciclo de actualización y su propia forma de quedar desactualizada. Las grietas entre ellas son donde la IA compone de forma inconsistente.",
  "figure-7": {
    alt: "Lista de las siete piezas separadas que hoy forman un sistema de diseño.",
    description:
      "Una lista a dos columnas de las siete piezas que hoy se pegan para aproximarse a un sistema de diseño: biblioteca de primitivas (shadcn/ui), capa de tokens (configuración de Tailwind), pruebas de accesibilidad (aparte), documentación de patrones (CLAUDE.md), visualización (Storybook), biblioteca de movimiento (aparte), memoria de las manos (el desarrollador). Al pie: 7 ciclos de actualización · 7 formas de quedar desactualizado.",
    caption:
      "Siete piezas, siete ciclos de actualización. Las grietas entre ellas son donde la IA compone de forma inconsistente.",
  },
  "p-49":
    "El sistema que yo construiría unificaría todo esto en una sola fuente de verdad que tanto las personas como los asistentes de IA puedan leer y respetar:",
  "list-1": [
    "Componentes, tokens y patrones en un solo paquete, versionados juntos",
    "Patrones de composición expresados como tipos, para que la IA vea la restricción y la persona vea la demostración",
    "Contratos de accesibilidad codificados en los tipos de los componentes, no probados a posteriori",
    "Una capa de visualización integrada, generada desde la misma fuente que los componentes, sin un Storybook aparte que se desvíe",
    "Una capa que haga cumplir los patrones y detecte «tamaño equivocado para este contexto» igual que TypeScript detecta «tipo equivocado para este argumento»",
  ],
  "p-50":
    "Las piezas existen hoy en fragmentos. Coserlas es lo que está pidiendo la era de la IA. Alguien lo construirá, porque el costo de no tenerlo se acumula con cada prompt que añade una pequeña inconsistencia a un producto que debería sentirse coherente.",
  "figure-8": {
    alt: "Anillos concéntricos, de los tokens a la visualización, que se lanzan juntos con una sola versión.",
    description:
      "Anillos concéntricos rotulados, del centro hacia fuera: Tokens (una sola fuente), Componentes, Movimiento, Accesibilidad, Patrones, Visualización, todos encerrados por un arco discontinuo que dice «una versión · se lanzan juntos» y un único número de versión debajo.",
    caption:
      "El sistema que necesita la era de la IA. Una sola fuente de verdad, una sola versión, un solo lugar al que van tanto las personas como los asistentes para aprender cómo se ve la consistencia en este producto.",
  },
  "where-this-leaves-us": "Dónde nos deja esto",
  "p-51":
    "En la era de la IA, un sistema de diseño ya no es infraestructura opcional para los productos que quieren sentirse coherentes. Las decisiones de composición ocurren, las codifique el sistema o no; la pregunta es si ocurren con restricciones o con deriva.",
  "p-52":
    "Las bibliotecas de componentes resolvieron un problema real en la era en que componía el desarrollador. Esa era ha cambiado bajo nuestros pies, y las bibliotecas no se han puesto al día. La disciplina provisional (patrones de composición explícitos en lugares que la IA vaya a leer, tratar la consistencia como un contrato y no como una esperanza, distinguir las superficies donde la consistencia ayuda de aquellas donde perjudica) es el trabajo de tender un puente hasta que la industria produzca un sistema que cierre la brecha.",
  "p-53":
    "Lo que construí para olllo fue lo mejor que pude lanzar en solitario en el tiempo que tenía. Lo que aprendí al construirlo es la mitad más interesante de este caso de estudio, y la parte que llevaría a cualquier cosa que construya después.",
} satisfies typeof En.designSystemAcrossWebAndNative;
