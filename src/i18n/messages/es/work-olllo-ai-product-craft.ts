import type * as En from "../en/work-olllo-ai-product-craft";

// The Spanish text of this study. A machine translation of the English.
export const aiProductCraft = {
  "ai-product-craft-when-the-user-is-in-the-moment":
    "El oficio del producto de IA: cuando el usuario está en medio del momento",
  "p-1":
    "Cómo los modelos se asignaron a las tareas, los agentes se acotaron a resultados y la estructura le ganó al prompting en cada paso. Un recorrido por la configuración de modelos en cuatro niveles, una especificación multiagente que reemplazó a una que no funcionaba y un banco de evaluaciones que se ejecuta cada noche.",
  opening: "Apertura",
  "p-2":
    "El usuario está en medio del momento. Está escribiendo una frase sobre una reunión que acaba de terminar, puntuando la semana que acaba de tener o pidiéndole al asistente que lo ayude a prepararse para una 1:1 que empieza en quince minutos. Cada llamada a la IA tenía que caber dentro de ese momento.",
  "p-3":
    "Tres cosas elegían el modelo que se encargaba: la velocidad, el acierto en la tarea y el costo. Las dos primeras son la razón por la que este caso de estudio empieza por los presupuestos de latencia y el ajuste entre nivel y tarea. La tercera fue un factor real en cada decisión, nunca el principal. El costo es la razón por la que el sistema no usa Opus para todo; no es la razón por la que se eligió ningún modelo en concreto.",
  "p-4":
    "Elige mal el nivel y el usuario siente el retraso. Elige mal la frontera del agente y el asistente habla sin escucharlo. Elige mal el alcance y el asistente habla de sí mismo en lugar de hablar del usuario. Este es el caso de estudio de cómo elegí, en tres decisiones encadenadas: el nivel, el agente y la línea entre lo que decide el modelo y lo que hace el código.",
  "the-constraint-that-picked-the-model": "La restricción que eligió el modelo",
  "p-5":
    "La configuración de los niveles de modelo vive en <code>packages/ai/lib/config/model-tiers.ts</code>. Cuatro niveles, cada uno con un modelo principal, uno de respaldo, un tiempo límite, un número de reintentos, una temperatura, un tope de tokens y un tope de presupuesto.",
  "p-6":
    "Léela de izquierda a derecha y la intención de diseño queda clara. Cada nivel se organiza en torno a un presupuesto de latencia (3, 5, 15 y 30 segundos en los cuatro) porque eso es lo primero que siente el usuario. La temperatura sube a medida que la tarea se vuelve más generativa. Los topes de tokens crecen con la extensión natural de la tarea. El costo crece con el tamaño del modelo y con el modelo principal elegido; los topes de presupuesto por solicitud existen para que un bucle descontrolado no pueda llevar el sistema a la quiebra, no como la palanca que decide qué modelo se ejecuta.",
  "p-7":
    "La detección de datos personales se ejecuta en el nivel micro porque el usuario está a mitad de una frase y el modelo no puede darse el lujo de pensar dos segundos. El chat de refinamiento está en el nivel equilibrado porque el asistente está en diálogo, el usuario lee las palabras a medida que llegan y medio segundo hasta el primer fragmento es suficiente. La conversación de reflexión se ejecuta en el nivel avanzado porque es el uso más profundo y más generativo del sistema, y, cuando empieza, el usuario ya se ha comprometido con el momento.",
  "p-8":
    "Cada nivel tiene un modelo de respaldo de otro proveedor. Cada solicitud pasa por Vercel AI Gateway, que está en <code>enabled: true</code> en todas partes, sin forma de excluirse. El gateway da registros unificados, seguimiento del costo por solicitud y límite de solicitudes. Esa es la capa de observabilidad que hace posible todo lo demás en este caso de estudio. Si no puedes ver lo que hace tu IA, no puedes mejorarla.",
  "figure-1": {
    alt: "Gráfico de los cuatro niveles de modelo, de micro a avanzado, frente al tiempo que una persona está dispuesta a esperar.",
    description:
      "Una línea de tiempo del presupuesto de latencia, en la parte superior, va de 0 s (el momento) a 30 s (comprometido), con marcas en 3 s, 5 s, 15 s y 30 s. Debajo, cuatro niveles apilados. Nivel 01, micro (presupuesto de 3 s): Gemini 2.0 Flash Lite como principal, Claude Haiku 3.5 de respaldo, t=0,1, 512 tokens, presupuesto de $0,005, 2 reintentos, se encarga de detectar datos personales mientras el usuario está a mitad de una frase. Nivel 02, rápido (5 s): Claude Haiku 3.5 como principal, Gemini Flash Lite de respaldo, t=0,2, 1.024 tokens, $0,010, 3 reintentos, se encarga de las ayudas en línea (etiquetar, clasificar, dirigir). Nivel 03, equilibrado (15 s): Claude Sonnet 4.5 como principal, Gemini 2.0 Flash de respaldo, t=0,5, 4.096 tokens, $0,100, 3 reintentos, se encarga del chat de refinamiento (diálogo en streaming). Nivel 04, avanzado (30 s): Claude Sonnet 4.5 como principal, Claude Opus 4.5 de respaldo, t=0,7, 8.192 tokens, $0,500, 3 reintentos, se encarga de la conversación de reflexión (la más profunda y generativa). Tres columnas al final: Velocidad (el presupuesto de latencia va primero), Acierto (la temperatura sube a medida que la tarea se vuelve más generativa; los topes de tokens crecen con la extensión natural), Costo (topes de presupuesto por solicitud para que un bucle descontrolado no pueda llevar el sistema a la quiebra; nunca la palanca que elige el modelo).",
  },
  "where-single-agent-got-stuck": "Dónde se atascó el agente único",
  "p-9":
    "Para la primera versión de la reflexión semanal construí lo que construye todo producto de IA: un solo agente con un mensaje de sistema largo y bien escrito, una lista de temas que cubrir y un tope estricto de preguntas en total. El prompt le decía al agente cómo moverse por los temas, qué debía cubrir cada uno, cuándo resumir, cuándo cerrar. No funcionó.",
  "p-10":
    "El diagnóstico está en <code>specs/012-reflection-multi-agent/spec.md</code>. Los datos de producción recogidos ahí:",
  "quote-1": [
    "El tema Metas recibió 14 preguntas (objetivo: 2)",
    "Bienestar recibió 4 preguntas (objetivo: 2)",
    "Compromiso recibió 3 preguntas (objetivo: 2)",
    "A veces el agente daba la conversación por terminada con temas todavía poco cubiertos",
  ],
  "p-11":
    "La causa raíz, escrita con mis propias palabras en esa misma especificación, es la lección entera de esta sección:",
  "quote-2": [
    "Un solo LLM no puede seguir de forma fiable el estado de varios temas ni hacer cumplir límites estrictos solo con prompting. El agente «olvida» las restricciones a medida que avanza la conversación.",
  ],
  "p-12":
    "Los prompts son deseos. Cuanto más larga es la conversación, más se desvanece el deseo. Una reflexión que debía hacer doce preguntas sobre seis temas en tres minutos estaba haciendo veintiuna, catorce de ellas sobre metas, y abandonaba a los usuarios a mitad de camino.",
  "figure-2": {
    alt: "Gráfico de barras de una reflexión: el tema Metas se llevó 14 preguntas y tres temas no recibieron ninguna.",
    description:
      "Número de preguntas por tema en una sola reflexión: Metas recibió 14 preguntas frente a un objetivo de 2 (SE PASÓ DE LARGO), Bienestar recibió 4 (EXCEDIDO), Compromiso recibió 3 (EXCEDIDO), y Carrera, Desempeño y Logros recibieron 0 cada uno (OMITIDO). Tres cuadros de resumen debajo: OBJETIVO, 12 preguntas (2 por cada uno de los seis temas); REAL, 21 preguntas (solo tres temas); TOPE ESTRICTO, 15 en total (el agente lo ignoró). Causa raíz de la especificación 012: «Un solo LLM no puede seguir de forma fiable el estado de varios temas ni hacer cumplir límites estrictos solo con prompting. El agente olvida las restricciones a medida que avanza la conversación».",
  },
  "p-13":
    "El error que veo con más frecuencia en el trabajo de producto con IA es responder a este tipo de fallo con mejores prompts. Prompts más largos. Prompts más ingeniosos. El error también es mío; las primeras iteraciones del prompt de reflexión siguen en el historial de git, cada una más larga que la anterior, intentando codificar las restricciones con más énfasis. Ninguna movió la aguja más allá de cierto punto, porque el modelo nunca fue el lugar correcto para codificar restricciones estrictas.",
  "the-orchestrator-specialist-pattern": "El patrón orquestador-especialista",
  "p-14":
    "La solución fue estructural, no de prompts. La nueva arquitectura, lanzada como la función 012, reemplaza el agente monolítico por tres capas:",
  "list-1": [
    "Un agente de orquestación que controla el flujo y hace cumplir los límites con comprobaciones de estado estrictas en el código, no en los prompts",
    "Agentes específicos por tema (Compromiso, Bienestar, Carrera, Desempeño, Logros), cada uno centrado en un solo dominio durante 2 a 4 preguntas",
    "Una heurística de longitud de respuesta que decide si continuar o cambiar de tema: continuar si la respuesta del usuario tiene menos de 20 palabras; si no, cambiar después de 2 preguntas",
  ],
  "p-15":
    "El trabajo del orquestador es la parte que el modelo no podía hacer de forma fiable: seguir el estado. ¿Compromiso ya alcanzó su mínimo? ¿Algún tema superó su máximo? ¿El total de preguntas se acerca al tope de 15? Ahora son comprobaciones programáticas, no peticiones en un prompt. El orquestador pasa la conversación al siguiente agente temático cuando sus comprobaciones lo indican.",
  "p-16":
    "Cada agente temático es lo que un manager de ingeniería llamaría un experto: acotado a un resultado concreto, experto en alcanzarlo, ciego a todo lo demás. Compromiso no sabe nada de Carrera. Carrera no sabe nada de Bienestar. El orquestador es la única pieza que conoce el conjunto. Esa separación es lo que mantuvo la conversación en marcha.",
  "figure-3": {
    alt: "Diagrama de un agente de orquestación que dirige las preguntas a un agente especialista por tema.",
    description:
      "Arriba: un bloque Agente de orquestación titulado «Máquina de estados, no un prompt», con cuatro comprobaciones de estado: si el tema actual alcanzó el mínimo, si algún tema superó el máximo, si el total se acerca al tope de 15 preguntas, si la respuesta del usuario > 20 palabras. El orquestador pasa la conversación a los agentes temáticos y recibe señales de finalización. Debajo, cinco agentes temáticos en fila: Compromiso (equipo y empresa, mín. 2 / máx. 4), Bienestar (los sentimientos viven aquí, mín. 2 / máx. 4, ALCANCE DE SENTIMIENTOS), Carrera (progreso en las metas, mín. 2 / máx. 4), Desempeño (resultados, mín. 2 / máx. 4), Logros (lo que se lanzó, mín. 2 / máx. 4). Al final, dos tarjetas que comparan los enfoques: V0, monolito (un agente, un prompt largo, un tope estricto escrito en palabras; estado, alcance y flujo codificados como deseos que el modelo olvida), frente a V1, orquestador-especialista (cada agente experto en un tema, ciego al resto; el orquestador es la única pieza que conoce el conjunto).",
  },
  "p-17":
    "El mismo patrón reapareció en la definición de metas, en el refinamiento de logros y en cualquier lugar donde la tentación original era «un gran prompt que lo haga todo».",
  "what-the-model-wanted-to-talk-about": "De qué quería hablar el modelo",
  "p-18":
    "Lo más útil que aprendí sobre el oficio del producto de IA es que el modelo tiene sesgos que el prompting por sí solo no puede suprimir.",
  "p-19":
    "En la reflexión con un solo agente, incluso con prompts explícitos que le decían que dedicara la mayoría de sus preguntas al trabajo real del usuario y a su impacto, la conversación siempre se iba hacia los sentimientos. <em>¿Cómo te sientes con tu semana? ¿Cómo te hizo sentir esa reunión? ¿Cómo te sientes al respecto?</em> No era lo que querían los usuarios, no era lo que pedía el prompt, y el sistema seguía haciéndolo de todos modos.",
  "p-20": "Decirle al modelo que parara no funcionó. Lo intenté. Varias veces.",
  "p-21":
    "La solución no fue un prompt más afilado. La solución fue el alcance. El agente de Bienestar habla de sentimientos; ese es su trabajo. Los otros cuatro agentes no tienen permitido hacerlo. Desempeño pregunta por los resultados. Carrera pregunta por el progreso hacia las metas declaradas. Compromiso pregunta por el vínculo con el equipo y la empresa. Logros pregunta por lo que se lanzó. Ninguno tiene permiso para preguntar «¿cómo te sientes al respecto?», porque esa pregunta vive en el alcance de otro agente y el orquestador le pasa la conversación cuando llega el momento.",
  "p-22":
    "La lección que se puede generalizar: cuando el modelo quiere hacer algo que el producto no quiere, dale a ese comportamiento no deseado su propio alcance y ponle un control. Decirle al modelo «no hagas X» es un deseo. Construir el sistema de modo que X sea estructuralmente imposible fuera del agente que maneja X es ley.",
  "figure-4": {
    alt: "Comparación entre pedirle a un agente que se contenga y quitarle las preguntas que no debe hacer.",
    description:
      "Dos enfoques lado a lado. Enfoque A · Decir: un agente, con un prompt que le pide parar y cuatro instrucciones tachadas («no preguntes por sentimientos», «céntrate en el trabajo y el impacto», «nada de “cómo te sientes”», «quédate en los resultados, no en la emoción»); resultado: «¿Cómo te sientes al respecto?» se pregunta de todos modos, en todos los temas. Enfoque B · Acotar: cinco agentes, solo Bienestar es dueño de los sentimientos (¿Cómo se sintió eso?), los demás preguntan por el equipo, las metas, los resultados, lo que se lanzó; resultado: sentimientos solo cuando Bienestar está en escena, estructuralmente imposibles en cualquier otro lugar. La tarjeta con la lección, debajo: DESEO, decirle al modelo «no hagas X» → LEY, construir el sistema de modo que X no esté disponible fuera del agente que maneja X.",
  },
  "the-reliability-layer": "La capa de fiabilidad",
  "p-23":
    "El banco de evaluaciones vive en <code>.github/workflows/ai-eval.yml</code>. Se ejecuta cada noche a las 2 de la madrugada UTC y en cada PR que toca <code>packages/ai/**</code>, los servicios de IA del paquete de base de datos o el propio workflow de evaluación. El banco usa un conjunto de referencia versionado, ejecuta las evaluaciones con <code>pnpm --filter @repo/ai test:evals</code> y busca con grep en la salida la cadena literal <code>REGRESSION DETECTED</code>. Cualquier regresión hace fallar el workflow y publica un comentario en el PR. Si falla la ejecución nocturna, me llega una alerta por Slack.",
  "p-24":
    "Una regresión concreta que el banco haya detectado, en tres meses de operación: ninguna. Vale la pena ser honesto al respecto.",
  "p-25":
    "No puedo decirte si es porque mis cambios de prompt nunca fueron tan malos como para provocar una, porque el conjunto de referencia no es lo bastante amplio para detectar la deriva sutil que habría aparecido a escala, o porque la disciplina de tener el banco moldeó desde el principio cómo pensaba los cambios de prompt. Las tres son plausibles.",
  "p-26":
    "Lo que hizo el banco fue permitirme lanzar cambios de prompt con más confianza, porque había una comprobación ejecutable entre producción y yo. Valió la pena construir esa confianza aunque nunca se marcara nada. A una escala suficiente, una regresión va a llegar. Cuando llegue, la distancia entre tener ya un sistema de evaluación en marcha y tener que construirlo es la diferencia entre un arreglo de cinco minutos y uno de tres semanas.",
  "p-27":
    "Las otras piezas de fiabilidad son más pequeñas, pero vale la pena enumerarlas. Vercel AI Gateway delante de cada solicitud, para registros unificados, observabilidad y un único punto de paso donde limitar solicitudes. Upstash Redis para limitar solicitudes en la capa de petición más allá de lo que maneja el gateway. Políticas de reintento declaradas por nivel, de dos a tres intentos según el nivel. Tiempos límite de streaming que distinguen entre el tiempo total de la solicitud, el tiempo hasta el primer fragmento y las pausas entre fragmentos. Nada de esto es novedoso; todo es la infraestructura aburrida que convierte una demo en un producto.",
  "figure-5": {
    alt: "Diagrama del banco de evaluaciones nocturno, de sus dos disparadores a sus resultados.",
    description:
      "Dos disparadores alimentan el banco de evaluaciones: un cron a las 2:00 UTC cada noche (programado, rama main) y un disparador por pull request (al hacer push, con filtro de rutas sobre packages/ai/** y ai-eval.yml). Ambos activan el runner, pnpm --filter @repo/ai test:evals (versionado), que ejecuta una comprobación de regresiones contra el conjunto de referencia en tres pasos: (1) las entradas son prompts congelados y formas esperadas, (2) la ejecución hace llamadas reales al modelo y deja registros en el gateway, (3) el diff busca con grep «REGRESSION DETECTED» en stdout; el runner termina con código 1 ante cualquier coincidencia. Dos tarjetas de resultado: PASA · el 99% de las ejecuciones es silencio (workflow en verde, sin comentario, sin alerta; se lanza con confianza, con una comprobación ejecutable antes de producción); REGRESSION DETECTED activa dos canales (comentario automático en el PR, alerta @here en Slack). Nota al pie: 0 regresiones detectadas en tres meses; o los cambios no eran lo bastante malos, o el conjunto de referencia no es lo bastante amplio, o la disciplina de tener el banco moldeó cómo hacía los cambios. Las tres son plausibles.",
  },
  "what-id-take-into-another-product": "Lo que me llevaría a otro producto",
  "p-28":
    "La abstracción por niveles. Elegir un modelo por tarea es la unidad de decisión equivocada; elegir un nivel y asignarle tareas es la correcta. El nivel recoge el presupuesto de latencia, la filosofía de temperatura, la política de reintentos y los topes de seguridad en un solo objeto al que el resto del código se refiere por su nombre. Nueva función de IA, nueva asignación de nivel, cero decisiones nuevas sobre tiempos límite o respaldos.",
  "p-29":
    "La división orquestador-especialista para cualquier conversación que tenga que avanzar por fases estructuradas. Reflexión, definición de metas, preparación de evaluaciones, cualquier cosa que tenga fases. El modelo no es bueno con el estado en contextos largos. El código sí. Deja que cada uno haga aquello en lo que es bueno.",
  "p-30":
    "El banco de evaluaciones como algo no negociable. Construir funciones de IA sin un banco de evaluaciones es lanzar un producto cuya calidad no puedes medir. Incluso un conjunto de referencia pequeño con detección de regresiones en cada PR basta para empezar; la disciplina de ejecutarlo hace crecer el conjunto con el tiempo.",
  "p-31":
    "La observabilidad aburrida. AI Gateway, registros de solicitudes, seguimiento de costos, límite de solicitudes. Nada de esto parece oficio del producto de IA en un portafolio. Todo esto es lo que hace que el producto de IA se comporte como un producto y no como una demo.",
  "the-meta-point": "La idea de fondo",
  "p-32":
    "El trabajo de producto con IA tiene tres capas que se suelen confundir. Está la capa del modelo, donde se elige qué modelo, qué temperatura, qué presupuesto. Está la capa de orquestación, donde se elige qué decide el modelo y qué decide el código. Está la capa de alcance, donde se elige de qué puede hablar cada agente.",
  "p-33":
    "El error que cometí al principio, y que veo a menudo en otros lugares, es manejar las tres con prompting. Mejores prompts, prompts más largos, prompts más ingeniosos. Nada de eso funciona más allá de cierto punto, porque el modelo nunca fue el lugar correcto para codificar restricciones estrictas, definir máquinas de estados o acotar dominios.",
  "p-34":
    "La división del trabajo correcta: el modelo decide el lenguaje, el código decide el flujo, el alcance decide el dominio. Una vez separadas esas tres capas, los sesgos del modelo dejan de ser problemas y empiezan a ser características en torno a las que diseñas.",
  "figure-6": {
    alt: "Diagrama que divide la fiabilidad de la IA en tres capas, cada una con su propia herramienta.",
    description:
      "Un encabezado contrapone EL ERROR (manejar las tres con prompting: mejor, más largo, más ingenioso) a LA DIVISIÓN CORRECTA (tres capas, tres lugares, tres herramientas distintas). Debajo, tres capas apiladas. Capa 01, capa del modelo (decide el Lenguaje): ¿qué modelo?, ¿qué temperatura?, ¿qué presupuesto? Mal: elegir por intuición, cambiar cuando llegan quejas de latencia. Bien: el nivel es dueño del presupuesto + la temperatura + los reintentos; la tarea encaja en un nivel según la latencia. Capa 02, capa de orquestación (decide el Flujo): ¿qué decide el modelo y qué decide el código? Mal: codificar el flujo en un prompt largo, esperar que el agente se acuerde. Bien: comprobaciones de estado en el código, traspasos entre agentes enfocados. Capa 03, capa de alcance (decide el Dominio): ¿de qué puede hablar cada agente? Mal: decirle al modelo lo que no debe hacer, una y otra vez. Bien: hacer que el comportamiento no deseado sea estructuralmente imposible fuera de su alcance. Una franja de resumen debajo: el MODELO decide el Lenguaje · el CÓDIGO decide el Flujo · el ALCANCE decide el Dominio.",
  },
} satisfies typeof En.aiProductCraft;
