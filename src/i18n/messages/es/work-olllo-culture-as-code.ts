import type * as En from "../en/work-olllo-culture-as-code";

// The Spanish text of this study. A machine translation of the English.
export const cultureAsCode = {
  "culture-as-code-speckit-and-enforcement": "Cultura como código: Speckit y cumplimiento",
  "p-1":
    "Cómo construí las salvaguardas que necesitaría un equipo de diez, para un equipo de uno, y por qué resultó ser la decisión que más tracción dio en cuatro meses de lanzar en solitario.",
  "figure-1": {
    alt: "Diagrama de dos paneles con las reglas que se declaran y las comprobaciones que las hacen cumplir.",
    description:
      "Diagrama de dos paneles. Panel superior, rotulado .specify/memory/constitution.md (v1.7.0): «La constitución: siete principios no negociables», como una cuadrícula de siete tarjetas numeradas del 01 al 07: Estrategia de pruebas (1.0.0), Internacionalización (1.1.0), Organización de componentes (1.2.0), Planificación de pruebas (1.3.0), Migraciones de base de datos (1.4.0), Portabilidad y eliminación de datos (1.5.0, con acento coral), Mantenimiento del changelog (1.6.0). Panel inferior, rotulado speckit · flujo de seis etapas: «El flujo de trabajo: seis etapas, en orden», como una cuadrícula de 2×3 tarjetas de etapa: specify (función → spec.md), clarify (3–5 preguntas → spec.md), plan (→ plan.md), tasks (→ tasks.md), analyze (comprobación de consistencia), implement (→ código · pruebas en local).",
  },
  opening: "Apertura",
  "p-2":
    "El manual de las startups es más viejo que el software. Muévete rápido al principio. Lanza algo improvisado. Arréglalo después. La IA no ha cambiado ese consejo; lo que ha cambiado es que lo improvisado ya no es el precio de la rapidez.",
  "p-3":
    "Ahora puedes lanzar una base de código de la que estaría orgulloso un arquitecto de sistemas sénior más o menos en el tiempo que antes tomaba lanzar el MVP pegado con cinta adhesiva. El problema es que la IA no te da la disciplina para hacerlo. Solo quita la excusa para no hacerlo. Todavía tienes que saber cómo se ve lo excelente, y tienes que negarte a saltarte las partes que aún no puedes ver.",
  "p-4":
    "Este es el caso de estudio de cómo se ve esa negativa en la práctica. Cuatro meses de lanzar en solitario, 38 funciones numeradas, una constitución que creció como crece todo documento de políticas honesto: cada principio se añadió el día después de que aprendí por qué debía haber existido.",
  "the-problem": "El problema",
  "p-5":
    "Lanzar en solitario falla de formas predecibles, y programar con ayuda de la IA las multiplica todas.",
  "p-6":
    "Las decisiones pasadas quedan sin documentar, así que mi yo del futuro no puede saber por qué el código es como es. Las funciones se desvían: una especificación empieza siendo una cosa y se convierte en otra sin rastro del traspaso. Cada arreglo corre el riesgo de romper algo que el autor original ya había decidido, y el autor original también soy yo. Los asistentes de IA reescriben alegremente un módulo en un estilo que contradice a otros tres con los que se relaciona y, sin reglas de circulación, el asistente tiene razón en que las reglas no existen.",
  "p-7":
    "Debajo de todo esto está el problema de la revisión vacía. La revisión de código es donde la mayoría de las culturas de ingeniería hacen valer el criterio. En solitario, no hay quien revise.",
  "p-8":
    "La respuesta de un equipo de diez es el proceso: especificaciones, ADR, estándares de código, controles de pruebas, requisitos de documentación, plantillas de PR. La apuesta que hice hace cuatro meses fue que esos artefactos valen más para quien desarrolla en solitario que para un equipo, porque quien desarrolla en solitario es quien más necesita confiar en su propio yo del pasado.",
  "the-workflow": "El flujo de trabajo",
  "p-9":
    "El flujo de trabajo se construye sobre <a1>Speckit</a1>, una capa de plantillas de código abierto para especificar funciones con ayuda de la IA. Speckit te da las seis etapas y las plantillas; la disciplina está en pasar cada función por cada etapa, todas las veces.",
  "p-10":
    "Cada función de olllo, sin excepción, pasa por estas seis etapas antes de que se escriba una sola línea de código de implementación.",
  "p-11": "Las seis etapas:",
  "list-1": [
    "<code>specify</code> genera un <code>spec.md</code> a partir de una descripción de la función en lenguaje llano",
    "<code>clarify</code> plantea 3–5 preguntas puntuales sobre requisitos ambiguos y vuelve a codificar las respuestas en la especificación",
    "<code>plan</code> produce el diseño técnico: modelo de datos, puntos de integración, dependencias",
    "<code>tasks</code> produce una lista de implementación ordenada por dependencias, cada tarea con criterios de aceptación y requisitos de cobertura de pruebas",
    "<code>analyze</code> comprueba la consistencia entre especificación, plan y tareas, y detecta contradicciones antes del código",
    "<code>implement</code> genera código tarea por tarea, con verificación local de las pruebas en cada paso",
  ],
  "figure-2": {
    alt: "Seis tarjetas de las etapas de Speckit, cada una con su entrada, su salida y cuánta atención exige.",
    description:
      "Seis tarjetas de etapa en una cuadrícula de 2×3, cada una rotulada con entrada/salida y una etiqueta de carga. Etapa 01, specify, CARGA BAJA, descripción en lenguaje llano → spec.md. Etapa 02, clarify, CARGA ALTA (coral), 3–5 preguntas sobre ambigüedades → spec.md + P/R. Etapa 03, plan, CARGA ALTA (coral), modelo de datos · integraciones → plan.md. Etapa 04, tasks, CARGA MEDIA, lista ordenada por dependencias → tasks.md. Etapa 05, analyze, CARGA MEDIA, barrido de consistencia → registro entre artefactos. Etapa 06, implement, CARGA BAJA, ejecución tarea por tarea → código · pruebas. Debajo, un gráfico de líneas «Carga de criterio · dónde se toman las decisiones», inverso a la cantidad de tecleo: la carga sube en clarify y plan, y baja a lo largo de implement.",
  },
  "p-12":
    "Un ejemplo real. La función <code>036-knowledge-user-context</code> reemplazó tres tarjetas de onboarding existentes (contexto laboral, preferencias, notificaciones) por un solo flujo conversacional de IA. El <code>spec.md</code> tiene una sección que se llama literalmente «Clarifications», con cinco pares de preguntas y respuestas de la etapa clarify. Cada uno es una decisión que, sin el proceso, se habría lanzado como una suposición no declarada:",
  "quote-1": [
    "<strong>P:</strong> ¿Debe Knowledge registrar la estructura jerárquica (número de reportes directos, relación con el manager, cadencia de las 1:1)?",
    "<strong>R:</strong> Sí, completa: número de reportes directos, rol/cargo del manager (no el nombre), cadencia de las 1:1. Los nombres de personas se guardan en Contactos con realName cifrado, accesibles mediante una @-mención. Se informa al usuario del cifrado y de la creación del contacto.",
  ],
  "p-13":
    "Esa sola aclaración desencadenó una decisión de cifrado, una integración con Contactos y un nuevo texto de cara al usuario. Sin el paso clarify, al menos una de esas tres cosas se habría pasado por alto o se habría decidido en silencio durante la implementación.",
  "figure-3": {
    alt: "La sección de aclaraciones de la especificación de una función, en forma de preguntas y respuestas.",
    description:
      "Una vista renderizada de specs/036-knowledge-user-context/spec.md § Clarifications. Título: «Cinco ambigüedades detectadas y resueltas, antes de que existiera un archivo de tareas». Cinco bloques de pregunta y respuesta. P01: ¿debe Knowledge registrar la estructura jerárquica (número de reportes directos, relación con el manager, cadencia de las 1:1)? Sí, completa; debajo, las etiquetas: decisión de cifrado, integración con Contactos y un nuevo texto de cara al usuario. P02: ¿el flujo conversacional debe poder saltarse o ser obligatorio para completar el onboarding? Se puede saltar, con tres avisos antes de descartarlo; etiquetas: modelo de estado del onboarding y punto de entrada en los ajustes. P03: ¿qué hace Knowledge con las tres tarjetas de onboarding que se reemplazan? Eliminarlas por completo, migrar los valores, evento de telemetría; etiquetas: script de migración y telemetría. P04, configuración regional: ¿cómo debe manejar Knowledge los nombres de contacto no ingleses con diacríticos? Guardarlos normalizados en NFC, búsqueda que ignora los acentos, la visualización conserva los diacríticos; etiqueta: especificación del índice de búsqueda. P05: ¿cuál es la política de retención de las transcripciones en bruto de Knowledge frente a la de los campos estructurados? Las transcripciones se purgan a los 30 días, los campos estructurados se conservan; etiquetas: hook de portabilidad de datos y texto de privacidad.",
  },
  "p-14":
    "Cuando empieza la implementación, el presupuesto de ambigüedad ya está gastado y la implementación es ejecución, no exploración.",
  "p-15":
    "La etapa implement es la más ruidosa de cualquier flujo de trabajo con ayuda de la IA. Es donde el asistente hace la mayor parte del tecleo visible. Pero en todas las funciones de olllo dediqué mi tiempo a las etapas anteriores: leer la investigación, refinar la especificación, elegir el camino más difícil a largo plazo en lugar del más fácil a corto plazo que sugería la investigación. Las etapas clarify y plan existen para hacer visibles esas decisiones de criterio. La etapa implement existe para asegurar que las decisiones visibles lleguen al código. La IA hizo la mayor parte del tecleo. Ninguna de las decisiones.",
  "p-16": "El directorio de especificación de <code>036</code> termina con nueve artefactos:",
  "figure-4": {
    alt: "Árbol de archivos anotado con los nueve archivos de especificación de una función.",
    description:
      "Árbol de archivos anotado de specs/036-knowledge-user-context/. Cuatro espacios etiquetados SIEMPRE, en coral: spec.md (qué construimos y por qué), plan.md (cómo lo construimos), tasks.md (pasos ordenados por dependencias), quickstart.md (cómo ejecutar la función en local). Dos espacios etiquetados A MENUDO: research.md (referencias externas consultadas), decisions.md (decisiones no obvias). Tres espacios etiquetados SEGÚN HAGA FALTA: data-model.md (cambios de esquema), contracts/ (contratos de API), checklists/ (verificación específica de la función).",
  },
  "p-17":
    "Cada función recibe los mismos nueve espacios. No todos están siempre llenos; algunos son una sola frase. Pero la forma es la misma, y eso es lo que hace legibles las funciones de hace dos meses.",
  "the-constitution": "La constitución",
  "p-18":
    "La constitución es un solo archivo, versionado como código: <code>.specify/memory/constitution.md</code>, actualmente en la versión 1.7.0, con última enmienda el 2026-03-23. Declara siete principios no negociables.",
  "p-19":
    "Cada principio se declara, se convierte en regla y se justifica. El Principio 5 existe porque una vez perdí datos. El Principio 6 existe porque existe el artículo 17 del GDPR. El Principio 7 existe porque publicaba entradas del changelog de forma inconsistente hasta que lo hice obligatorio.",
  "figure-5": {
    alt: "Siete tarjetas, una por principio de la constitución, cada una con el incidente que la originó.",
    description:
      "Lista numerada de siete principios no negociables de la constitución; cada tarjeta muestra la regla, la versión, la fecha y la cicatriz de la que salió. 01 Estrategia de pruebas (1.0.0 · 2025-11-09): enfoque híbrido de consultas, consultas semánticas para la UI estable y data-testid para el contenido dinámico o sensible a i18n; cicatriz: selectores que funcionaban en en-US y se rompieron con el texto en español. 02 Internacionalización (1.1.0 · 2025-11-17): ningún texto de cara al usuario escrito directamente en el código; todo pasa por next-intl; cicatriz: el texto de un toast que se coló como literal durante un hotfix. 03 Organización de componentes (1.2.0 · 2025-12-09): jerarquía de cuatro capas, primitivas → compartidos → shell → _components de ruta de función; cicatriz: dos copias de la misma composición se fueron separando durante tres semanas. 04 Planificación de pruebas (1.3.0 · 2025-12-13): las tareas de pruebas se generan junto con las de implementación; las pruebas pasan en local antes del PR; cicatriz: la cobertura se fue perdiendo cuando las pruebas siempre eran «el próximo ticket». 05 Migraciones de base de datos (1.4.0 · 2026-01-13): solo comandos envueltos con dotenv; las suposiciones exclusivas de producción son explícitas; cicatriz: una migración ejecutada contra el entorno equivocado. 06 Portabilidad y eliminación de datos (1.5.0 · 2026-01-13, resaltado en coral sobre verde azulado oscuro): cada nuevo modelo de datos de usuario actualiza los servicios de exportación + eliminación con registro de auditoría; cicatriz: existe el artículo 17 del GDPR; los modelos de evaluación trimestral casi se quedan fuera. 07 Mantenimiento del changelog (1.6.0 · 2026-02-05): los cambios de cara al usuario requieren una entrada, los internos no, la ambigüedad se resuelve en clarify; cicatriz: tres funciones lanzadas sin entrada en el changelog, sin nadie que lo señalara.",
  },
  "p-20":
    "El archivo lleva un seguimiento de enmiendas con versionado semántico. Cada enmienda es una cicatriz.",
  "figure-6": {
    alt: "Línea de tiempo de las enmiendas a la constitución, con lo que provocó cada una.",
    description:
      "Línea de tiempo vertical de las enmiendas a la constitución; cada entrada muestra la versión, la enmienda y la fecha, con una nota en cursiva de una línea sobre lo que la provocó. 1.0.0 (2025-11-09) Constitución inicial: principio fundacional. 1.1.0 (2025-11-17) Se añadió Internacionalización: aparecieron textos escritos directamente en el código. 1.2.0 (2025-12-09) Se añadió Organización de componentes: deriva entre componentes casi duplicados. 1.3.0 (2025-12-13) Se añadió Planificación de pruebas: las pruebas se lanzaban después, la cobertura se fue perdiendo. 1.3.1 (2026-01-02) Se añadió la regla de Revisión de soluciones provisionales: dos soluciones provisionales sobrevivieron a su motivo. 1.4.0 (2026-01-13) Se añadió Migraciones de base de datos: se sintió su ausencia en un paso a producción. 1.5.0 (2026-01-13, con acento ámbar) Se añadió Portabilidad y eliminación de datos: el trabajo de GDPR/CCPA sacó a la luz el hueco. 1.6.0 (2026-02-05) Se añadió Mantenimiento del changelog: se lanzaba sin entradas, lo hice obligatorio. 1.7.0 (2026-03-23, con acento coral) Se añadió Verificación local de pruebas: un fallo de CI que habría tomado 15 s detectar en local.",
  },
  "the-gates": "Los controles",
  "p-21":
    "Los principios no son nada si no se hacen cumplir. Los controles son donde la disciplina se acumula.",
  "figure-7": {
    alt: "El camino del cambio de código a producción, con sus seis controles.",
    description:
      "Un recorrido «cambio de código → producción» con seis marcas en la parte superior y, debajo, una cuadrícula de 2×3 tarjetas de control. Control 01, Antes de la fusión · CI (.github/workflows/ci.yml): pruebas unitarias contra el paquete de base de datos, la app y los paquetes compartidos; cualquier prueba que falle, sin excepción de «lo corrí en local». Control 02, Antes del PR · flujo de trabajo (speckit · etapa implement): las pruebas afectadas deben ejecutarse y pasar en local antes de crear un PR; lo hacen cumplir la plantilla y la memoria muscular. Control 03, Documentación · artefactos (specs/NNN-*/): spec.md, plan.md y tasks.md existen; las tareas citan los principios por número; las entradas de changelog que faltan aparecen en la etapa analyze. Control 04, Seguridad · cuatro workflows (sast / dast / secrets / dep-audit): SAST, DAST, detección de secretos y auditoría de dependencias en cada push; una clave de API escrita en el código no entraría aunque se me escapara en la autorrevisión. Control 05, Comportamiento de la IA · evaluaciones (.github/workflows/ai-eval.yml): pruebas de la salida del modelo en CI, cambios de prompt sujetos a un comportamiento medible; detecta cambios de prompt que desvían la salida posterior. Control 06, Contexto vivo · CLAUDE.md (raíz del repositorio): el asistente lo lee en cada sesión, las convenciones se actualizan en el mismo PR; las sugerencias se mantienen alineadas en lugar de derivar hacia los valores por defecto de los datos de entrenamiento.",
  },
  "pre-merge-via-ci": "Antes de la fusión, con CI",
  "p-22":
    "Cada PR ejecuta pruebas unitarias contra el paquete de base de datos, contra la app y contra los paquetes compartidos, mediante <code>.github/workflows/ci.yml</code>. La compilación falla si falla cualquier prueba. Sin excepción de «lo corrí en local».",
  "pre-pr-via-the-workflow-itself": "Antes del PR, con el propio flujo",
  "p-23":
    "El paso <code>implement</code> de speckit se niega a crear un PR si las pruebas afectadas no se han ejecutado y no han pasado en local. Esa regla vive en la constitución (Principio 4) y en las plantillas de speckit, así que se hace cumplir tanto en el comportamiento del asistente como en mi propia memoria muscular.",
  "documentation-via-required-artifacts": "Documentación, con artefactos obligatorios",
  "p-24":
    "Una función no está completa hasta que existen <code>spec.md</code>, <code>plan.md</code> y <code>tasks.md</code>. Las tareas de implementación citan los principios de la constitución por número. Cuando una función nueva de cara al usuario se lanza sin una entrada en el changelog, la etapa <code>analyze</code> lo señala.",
  "security-via-four-dedicated-workflows": "Seguridad, con cuatro workflows dedicados",
  "p-25":
    "SAST, DAST, detección de secretos y auditoría de dependencias se ejecutan en cada push. La sola existencia de <code>security-secrets.yml</code> significa que una clave de API escrita en el código no entrará aunque se me escape en la autorrevisión.",
  "ai-behavior-via-evals": "Comportamiento de la IA, con evaluaciones",
  "p-26":
    "<code>ai-eval.yml</code> ejecuta pruebas de la salida del modelo en CI. Sin este control, sería facilísimo cambiar un prompt por accidente sin verificar la salida posterior; con él, los cambios de prompt están sujetos a un comportamiento medible.",
  "living-context-via-claude-md": "Contexto vivo, con CLAUDE.md",
  "p-27":
    "El asistente lee <code>CLAUDE.md</code> en cada sesión. Cuando las convenciones evolucionan, el archivo se actualiza en el mismo PR que el cambio de convención. Las sugerencias del asistente se mantienen alineadas con los estándares actuales en lugar de derivar hacia los valores por defecto de los datos de entrenamiento.",
  "what-the-gates-didnt-catch": "Lo que los controles no detectaron",
  "p-28":
    "La mayoría de los casos de estudio sobre procesos de ingeniería cuentan la historia de la vez que el control detectó un error. Este cuenta otra historia: la vez que el control no lo detectó, y lo que salió de ahí.",
  "p-29":
    "El 13 de enero de 2026 añadí el Principio 6 a la constitución: cada nuevo modelo de datos de usuario debe actualizar los servicios de exportación y eliminación. El principio se añadió durante el trabajo de GDPR/CCPA, cuando acababa de construir los servicios y descubrí que «cada modelo» era una lista más larga de lo que había supuesto.",
  "p-30":
    "Dieciocho días después, el 31 de enero de 2026, hice push de <code>ea14b27</code> directamente a master: <code>fix(database): add quarterly review models to user data services</code>. Una función que había lanzado entre esas dos fechas había añadido nuevos modelos de datos de usuario sin actualizar los servicios. El principio existía. Quien lo hacía cumplir seguía siendo yo. Se me pasó durante la función, lo detecté después en la autorrevisión y lo corregí con un push directo.",
  "p-31":
    "Eso estuvo cerca, y es el tipo de susto que el resto de la constitución existe para hacer menos frecuente. Vuelve a leer el historial de versiones con esto en mente:",
  "list-2": [
    "1.6.0 (2026-02-05) añadió Mantenimiento del changelog después de que lancé funciones sin entradas en el changelog",
    "1.4.0 y 1.5.0 (2026-01-13) añadieron Migraciones de base de datos y Portabilidad de datos el día que sentí la ausencia de ambas",
    "1.3.0 (2025-12-13) añadió Planificación de pruebas después de que lancé las pruebas como trabajo posterior y vi cómo se perdía la cobertura",
    "1.7.0 (2026-03-23) añadió Verificación local de pruebas durante la función 038, después de un fallo de CI que habría tomado quince segundos detectar en local",
  ],
  "p-32":
    "Cada enmienda es un post mortem codificado como regla. Leído de arriba abajo, el historial de versiones es un plan de estudios: cada lección que querría enseñarle a la próxima persona el primer día, en el orden en que la aprendí por las malas.",
  "figure-8": {
    alt: "Dos paneles que muestran un error que los controles no detectaron.",
    description:
      "Dos paneles apilados que muestran un problema evitado por poco. Arriba a la izquierda («El principio»): Principio 06 · 2026-01-13, cada nuevo modelo de datos de usuario debe actualizar los servicios de exportación y eliminación. Arriba a la derecha («El parche», verde azulado oscuro): ea14b27 → master · 2026-01-31, fix(database): add quarterly review models to user data services. Debajo, una línea de tiempo «18 días · el principio existía · quien lo hacía cumplir seguía siendo yo»: Constitución v1.5.0 (2026-01-13), se añadió el Principio 6; Función lanzada (2026-01-18), se añadieron modelos de evaluación trimestral, servicios sin actualizar; Fusiones posteriores (2026-01-25), el código sigue creciendo encima del hueco; ea14b27 → master (2026-01-31, con acento coral), push directo, fix(database): add quarterly review models to user data services.",
  },
  "the-outcome": "El resultado",
  "p-33":
    "38 ramas de funciones numeradas, lanzadas entre diciembre de 2025 y marzo de 2026. Ramas de la <code>001</code> a la <code>040</code>, con dos huecos donde se consolidaron funciones. Todas siguieron el mismo flujo de trabajo de seis etapas. Todas produjeron los mismos nueve artefactos en su directorio de especificación. Todas tuvieron que pasar los controles de pruebas y documentación antes de la fusión.",
  "p-34":
    "La consistencia que se puede medir: una función de hace dos meses se lee en minutos, no en horas. La especificación me dice qué decidimos, las aclaraciones me dicen por qué, las tareas me dicen qué se construyó, la constitución me dice qué reglas aplicaban. No hay arqueología. Solo hay lectura.",
  "p-35":
    "El intercambio nunca fue cuestión de velocidad; fue cuestión de deuda. Todas las startups que he visto escalar chocaron con el mismo muro: las cosas empiezan a romperse en el segundo año porque la observabilidad inicial era escasa, las pruebas iniciales eran insuficientes, las decisiones iniciales no estaban escritas. Añadir esas cosas después, a escala, cuesta más de lo que habría costado construirlas en el primer mes. Speckit y la constitución fueron la apuesta de que podía pagar ese costo por adelantado, en cada función, y lanzar una base de código sin un acantilado de deuda que escalar más adelante.",
  "what-id-port-to-a-team": "Lo que llevaría a un equipo",
  "p-36": "Universal, desde el primer día:",
  "list-3": [
    "La constitución como código, versionada con enmiendas",
    "La etapa <code>clarify</code> de speckit como paso obligatorio para la especificación de cualquier función",
    "Las tareas de pruebas en el mismo archivo de tareas que las de implementación, no en uno posterior",
    "Que CI haga cumplir cada regla no negociable, no la convención",
  ],
  "p-37": "Solo para trabajar en solitario, probablemente lo quitaría en un equipo:",
  "list-4": [
    "El directorio de especificación completo, con sus nueve artefactos. Una versión para equipos lo consolidaría en tres: <code>spec.md</code>, <code>plan-plus-tasks.md</code>, <code>decisions.md</code>.",
    "El requisito de la etapa <code>implement</code> de que el asistente ejecute las pruebas en local. En un equipo, CI es el control.",
    "El paso clarify de «en caso de duda, pregunta» del Principio 7 para las entradas del changelog. Un equipo codificaría esto en la plantilla de PR y se saltaría la ida y vuelta de clarify.",
  ],
  "p-38":
    "La mayor limitación, y la parte que replantearía antes de llevar este enfoque a un equipo, es que Speckit se construyó para un solo autor. Los artefactos que produce (<code>spec.md</code>, <code>plan.md</code>, <code>tasks.md</code>, <code>decisions.md</code>) son excelentes para la comunicación entre mi yo de hoy y mi yo del futuro. Son difíciles de compartir para recibir feedback sobre algo en curso. No hay una buena forma de que un compañero comente un plan que todavía se está escribiendo, ni de que un diseñador opine sobre una aclaración antes de que se resuelva, ni de bifurcar un plan en alternativas y elegir entre ellas. Una versión de este enfoque para equipos necesita una capa colaborativa: un espacio compartido para las especificaciones en curso, hilos de comentarios asíncronos sobre las aclaraciones, ramas y revisión de planes. Eso es lo siguiente que construiría si llevara esto a un equipo.",
  "p-39":
    "Una carencia secundaria: un flujo ligero de ADR fuera de las funciones. Las decisiones transversales («pasar de la búsqueda de texto completo de Postgres a pgvector») viven hoy en la especificación de la función que casualmente las toca, que no es su lugar. El directorio <code>specs/adr/</code> existe, pero se usa poco.",
  "figure-9": {
    alt: "Dos listas: prácticas para llevar a cualquier equipo y prácticas que solo le sirven a quien construye en solitario.",
    description:
      "Dos paneles apilados que dividen las prácticas en «Universal · desde el primer día» (4 prácticas, acento verde azulado oscuro) y «Solo en solitario · quitar en un equipo» (3 prácticas, acento coral). Universal: 01 La constitución como código: versionada con enmiendas, todos los equipos la necesitan; 02 Clarify como paso obligatorio: la especificación de cualquier función pasa por 3–5 preguntas sobre ambigüedades; 03 Tareas de pruebas junto a las de implementación: el mismo archivo de tareas, no un ticket posterior; 04 CI hace cumplir cada regla: lo no negociable vive en CI, no en la convención. Solo en solitario: directorio de especificación de nueve artefactos (→ 3 archivos): la versión para equipos se consolida en spec.md, plan-plus-tasks.md, decisions.md; pruebas locales de la etapa implement (→ solo CI): en un equipo, CI es el control, la comprobación local antes del PR es una muleta de quien trabaja en solitario; clarify para el changelog (→ plantilla de PR): en un equipo, se codifica en la plantilla de PR y se salta la ida y vuelta de clarify. Tarjeta al pie: «El primer hueco que cerrar»: speckit se construyó para un solo autor; un equipo necesita una capa colaborativa: especificaciones en curso compartidas, comentarios sobre las aclaraciones, ramas de planes.",
  },
  "why-the-discipline-compounds": "Por qué la disciplina se acumula",
  "p-40":
    "La disciplina de proceso parece una carga hasta el momento en que deja de serlo, y ese momento suele llegar seis semanas después de una decisión que tomaste y que ahora te persigue. Quienes desarrollan en solitario no tienen a un ingeniero sénior al final del pasillo a quien preguntarle. Tienen a su yo del pasado, que habrá dejado notas o no.",
} satisfies typeof En.cultureAsCode;
