import type * as En from "../en/work-olllo-the-honest-post-mortem";

// The Spanish text of this study. A machine translation of the English.
export const theHonestPostMortem = {
  "i-shipped-a-real-problem-and-nobody-showed-up": "Lancé un problema real y nadie apareció",
  "p-1":
    "Un post mortem de olllo, una herramienta de evaluaciones de desempeño y seguimiento de logros que construí en solitario durante cuatro meses y cerré en marzo de 2026.",
  "figure-1": {
    alt: "Gráfico de líneas de la retención de la cohorte A, que cae semana a semana.",
    description:
      "Curva de retención de la cohorte A. La semana cero empieza en 90%, cae a 50% en la semana uno (un precipicio de 40 puntos anotado en coral), luego 40% en la semana dos, 30% en la semana tres y una cola plana en 30% (tres de diez) hasta la semana cuatro.",
  },
  opening: "Apertura",
  "p-2":
    "La gente me decía que era un problema real. En cada conversación. Evaluaciones de desempeño que parecían arbitrarias. Reuniones 1:1 de las que no salía nada. El pánico de las 9 de la noche al intentar reconstruir seis meses de trabajo la víspera de entregar una autoevaluación.",
  "p-3":
    "Construí olllo para resolver eso. Funciona. La gente que lo probó dijo que funciona. Incluso sin la barrera del precio, casi nadie apareció para usarlo con constancia.",
  "p-4":
    "Esta es la parte del caso de estudio en la que se suponía que tendría una respuesta clara sobre el porqué. No la tengo. Lo que tengo es un conjunto de señales que leí bien, otro que descarté con excusas y una decisión tomada en marzo de 2026: dejar de construir y empezar a escribir sobre lo que aprendí.",
  "p-5":
    "Lo más parecido es la app de ejercicio o la de bajar de peso. La gente articula la meta con claridad. Te dirá, con toda sinceridad, que la salud es importante. Se registrará. Lo que no hará, en cantidades que den para un negocio, es aparecer para hacer el trabajo. olllo vivía en esa categoría, y las señales estaban en los datos antes de que yo me permitiera leerlas.",
  "the-bet": "La apuesta",
  "p-6":
    "La hipótesis era simple. Si no recuerdas tu trabajo, no puedes defenderlo, y tu carrera crece más despacio de lo que tu esfuerzo merece. El guion que escribí para el primer video de YouTube lo argumenta con claridad: nombra el sesgo de recencia, cita a Kahneman y plantea el problema como uno de memoria, no de motivación. Lo creía cuando lo escribí. Lo sigo creyendo.",
  "p-7":
    "La apuesta sobre el usuario era que un registro diario de baja fricción, reforzado por una reflexión semanal y resúmenes trimestrales, se iría acumulando hasta formar un expediente que haría muchísimo menos estresantes las evaluaciones, las 1:1 y las conversaciones sobre compensación.",
  "p-8":
    "La apuesta de negocio era más acotada: que suficiente gente sentía este dolor con la intensidad necesaria para pagar unos $8 al mes en un plan anual ($96 al año antes del descuento de la beta) por una herramienta que reemplazara la app de notas improvisada o el Google Doc que ya estaba gestionando mal.",
  "p-9":
    "La primera apuesta acertó en el dolor y se equivocó en el comportamiento. El registro diario solo se acumula si apareces a diario, y la retención de la cohorte A dice que, por lo general, no lo haces. La segunda apuesta dependía de la primera, y cayeron juntas.",
  "what-i-built": "Lo que construí",
  "p-10":
    "Cuatro meses de trabajo en solitario. Los detalles completos de la arquitectura están en <a1>Arquitectura en solitario</a1>; la versión corta:",
  "list-1": [
    "Una app web en Next.js 16 con onboarding, reflexiones, metas y seguimiento de logros",
    "Una app móvil en React Native con captura de voz que transcribe el audio y extrae entradas estructuradas en formato STAR",
    "Una PWA para la superficie intermedia",
    "Un flujo de reflexión multiagente que usa Claude Sonnet y Haiku en llamadas por niveles",
    "Infraestructura que la mayoría de los productos hechos en solitario se salta: límite de solicitudes, feature flags, autenticación de correo, gestión del consentimiento, ciclos de referidos, lista de espera, acceso gratis para siempre (la historia completa del stack de crecimiento está en <a2>Ingeniería de crecimiento</a2>)",
  ],
  "p-11":
    "38 ramas de funciones numeradas, todas lanzadas, cada una sujeta a un flujo de speckit que exigía una especificación, aclaraciones, un plan, tareas y una pasada de análisis antes de la implementación. La historia de la disciplina está en <a3>Cultura como código</a3>.",
  "p-12": "La cosa funcionaba. Eso no se discute.",
  "what-14-people-said-they-wanted": "Lo que 14 personas dijeron que querían",
  "p-13":
    "La lista de espera tenía 30 personas. Catorce completaron la encuesta, y el patrón en las respuestas era tan consistente que debí leer en él más de lo que leí.",
  "p-14":
    "El perfil más frecuente era un colaborador individual sénior en una gran empresa: ingenieros y diseñadores de nivel staff, más un grupo de personas en transición profesional. Dos tercios supieron de olllo por LinkedIn o por una recomendación directa; casi nadie llegó desde una búsqueda o un canal de contenido que yo no hubiera sembrado personalmente.",
  "p-15":
    "El dolor que nombraron era real y estaba bien articulado: evaluaciones de desempeño, entrevistas y actualizaciones del currículum, planificación semanal y ese momento recurrente de síndrome del impostor: «¿en qué he estado trabajando en realidad?». Seis encuestados citaron en concreto las evaluaciones. Siete citaron las entrevistas. En todos los niveles de rol, el patrón se mantenía.",
  "p-16":
    "Lo que dijeron que querían era un registro limpio de logros en el que pudieran buscar después, una historia de carrera lista para un ascenso y preguntas de reflexión semanal que sacaran patrones a la luz. El seguimiento de metas y un «registra un logro» de treinta segundos también puntuaron alto. En las cuatro puntuaciones de interés por función, ninguna dominó: los encuestados querían el conjunto completo, no una pieza.",
  "p-17":
    "Lo que dijeron que los frenaría es la sección sobre la que gira este post mortem. Los principales obstáculos, en orden: <em>registrar las cosas es demasiado esfuerzo</em>, <em>no quiero otra herramienta que mantener</em>, <em>no estoy seguro de qué escribir</em>, <em>no me acordaría de volver</em>. Preocupaciones de privacidad, aquí y allá. <strong>El precio no estaba entre los principales obstáculos. El hábito y la inercia, sí.</strong> Eso debió haberme sonado más fuerte de lo que me sonó.",
  "figure-2": {
    alt: "Gráfico de barras de los siete obstáculos que la gente nombró en la encuesta.",
    description:
      "Gráfico de barras horizontales de los siete obstáculos de la encuesta, etiquetados como HÁBITO, OTRO o PRECIO. Registrar las cosas es demasiado esfuerzo, 10 de 14 (HÁBITO). No quiero otra herramienta que mantener, 8 de 14 (HÁBITO). No estoy seguro de qué escribir, 7 de 14 (HÁBITO). No me acordaría de volver, 7 de 14 (HÁBITO). Preocupaciones de privacidad, 4 de 14 (OTRO). No sé si confiaría en la IA, 3 de 14 (OTRO). Precio, 2 de 14 (PRECIO). Tres tarjetas destacadas debajo: los obstáculos de hábito son cuatro de los cuatro primeros (ninguno sobre el costo), el precio quedó último de siete (quitar la barrera del precio no cambió la forma de la curva) y el patrón se lee como vitamina y no como analgésico: la gente articuló el dolor, pero no la disposición a hacer el trabajo.",
  },
  "p-18":
    "Las respuestas a la pregunta de la varita mágica, parafraseadas: <em>«Identificar un camino profesional y prepararme para el éxito». «Que me mantenga enganchado: demasiadas veces las cosas en las que quiero trabajar se van apagando». «Que me empuje a desarrollar el hábito». «Que me ayude a organizar mi energía hacia el mayor impacto, para mí, no para mi empresa».</em> Leídos en conjunto, esos deseos describen un producto de coaching más que uno de seguimiento. olllo era un producto de seguimiento.",
  "p-19":
    "La encuesta fue una lectura clara y útil. Las prioridades de funciones estaban a la vista. También lo estaba la señal sobre la disposición a comprometerse, y era más débil de lo que me permití ver en ese momento.",
  "the-signals-i-saw-clearly": "Las señales que vi con claridad",
  "p-20": "Los números, a marzo de 2026:",
  "figure-3": {
    alt: "Embudo de 30 registros en la lista de espera a 14 encuestas, 11 cuentas, 5 configuradas, 3 activas y ninguna de pago.",
    description:
      "Embudo de las cohortes combinadas en seis pasos. Paso uno, registros en la lista de espera: 30 de 30 (parte alta del embudo). Paso dos, encuestas completadas: 14 de 30 (queda el 47%). Paso tres, cuenta creada: 11 de 30 (queda el 37%). Paso cuatro, onboarding completado: 5 de 30 (queda el 45%). Paso cinco, activos en la semana cuatro: 3 de 30 (queda el 60%). Paso seis, conversión a pago: 0 de 30 (queda el 0%). Tres tarjetas destacadas debajo enmarcan el embudo: parte alta, de 30 a 14 (fuerte, gracias a una red personal); activación, de 11 a 5 (la mitad de las cuentas nunca llegó al valor); y hábito, de 5 a 3 (en la semana cuatro, siete de diez ya no registraban nada).",
  },
  "table-1": {
    caption: "Las señales que vi con claridad",
    header: ["Métrica", "Valor"],
    rows: [
      ["Registros en la lista de espera", "30"],
      ["Encuestas completadas", "14 (47%)"],
      [
        "Cohorte A, invitados (sin pago, n=10): cuenta creada → onboarding completado → activos a 1 mes",
        "9 / 5 / 3",
      ],
      [
        "Cohorte B, invitados (barrera de Stripe, n=20): cuenta creada → onboarding completado → activos a 1 mes",
        "2 / 0 / 0",
      ],
      ["Conversiones a pago", "0"],
    ],
  },
  "figure-4": {
    alt: "Dos embudos lado a lado: la cohorte gratuita y la cohorte a la que se le pidió una tarjeta.",
    description:
      "Embudos de las cohortes, lado a lado. Cohorte A (sin la barrera del precio, n=10), a la izquierda: invitados 10, cuenta creada 9, onboarding completado 5, activos al cabo de un mes 3, de pago 0. Cohorte B (barrera de Stripe, beta a $48 al año, n=20), a la derecha: invitados 20, cuenta creada 2, onboarding completado 0, activos al cabo de un mes 0, de pago 0. La tarjeta inferior enmarca la lectura: caída del 90% en el campo de la tarjeta de crédito en la cohorte B, caída del 70% hasta la semana cuatro en la cohorte A. El precio fue el fracaso visible. El compromiso fue el más profundo.",
  },
  "p-21":
    "La división entre cohortes fue el experimento natural, y el embudo de la cohorte B (dieciocho de veinte usuarios se fueron al llegar al campo de la tarjeta de crédito, y los dos que ingresaron una tarjeta nunca terminaron el onboarding) es la respuesta legible a «¿la gente pagará por esto?». <a4>Ingeniería de crecimiento</a4> cubre en detalle el diseño de las cohortes y la instrumentación. La versión relevante para el post mortem: incluso sin la barrera del precio, la mitad de la cohorte A completó el onboarding y tres de diez seguían haciendo registros semanales un mes después. Ese número es una señal real de encaje del producto en una muestra diminuta, y no es un número sobre el que ningún producto pueda construir un negocio.",
  "figure-5": {
    alt: "La tarjeta de precios de la beta junto a notas sobre el compromiso que le pedía a la gente.",
    description:
      "Composición a dos columnas. A la izquierda, la tarjeta de precios de la beta Starter: «Todo lo que necesitas para seguir y hacer crecer tu carrera». $96 al año tachado, $48 al año como precio de la beta. Prueba gratuita de 60 días, 50% de descuento durante 12 meses, 2 meses gratis con el plan anual. Lista de funciones: logros ilimitados, seguimiento de metas profesionales, reflexiones semanales con IA, generación de historias STAR, exportación de tus datos en cualquier momento, soporte prioritario por correo. Debajo, una etiqueta coral dice «18 / 20 se fueron aquí». CTA: Unirse a la lista de espera. A la derecha, tres paneles apilados: «Lo que costaba comprometerse» (prueba gratuita de 60 días antes de cualquier cobro, 50% de descuento sobre el precio normal garantizado por un año, dos meses más gratis en el plan anual, cancelación en cualquier momento), «La lectura», en coral (el muro no era el precio, era el compromiso), y «Barrera de Stripe · Resultado» (2 tarjetas ingresadas, 0 terminaron el onboarding, 0 pagaron).",
  },
  "figure-6": {
    alt: "Gráfico de líneas de la retención de quienes se registraron cada semana.",
    description:
      "Curva de retención por cohorte semanal de registro. Cinco líneas —Semana 1 de la beta (16 dic, 20%), Semana 2 (23 dic, 18%), Semana 3 (13 ene, 20%), Semana 4 (27 ene, 20%), Semana 5 (17 feb, 22%)— siguen el uso activo en las semanas posteriores. Las cinco líneas empiezan en 100% en la semana cero, se separan en las semanas uno y dos a medida que los cambios en el onboarding mueven el número inicial, y luego convergen en una franja sombreada de «convergencia» en la semana tres. En la semana cuatro, todas las cohortes caen en un rango estrecho alrededor de un piso del 22% en las cinco cohortes.",
  },
  "p-22":
    "Leído sin apartar la mirada, ese embudo dice: una parte alta fuerte gracias a una red personal, un muro en la barrera de la tarjeta de crédito y, cuando se quita la barrera, un uso tan escaso que, en la semana cuatro, siete de los diez de la cohorte gratuita ya no registraban nada. Cero conversiones a pago por cualquiera de los dos caminos. El precio fue el fracaso visible. El hábito fue el más profundo.",
  "p-23":
    "La señal cualitativa era consistente. La recogí en una nota para mí mismo: <em>«La gente reconoce como un dolor llevar la cuenta de sus logros y prepararse para las 1:1 y las evaluaciones, pero no parece dispuesta a invertir en ello».</em> Esa frase es todo el post mortem en miniatura. Reconocer sin invertir es la definición misma de una vitamina y no de un analgésico: el patrón de la app de ejercicio, el de la app de bajar de peso, el de la app de nutrición. La gente articula la meta, se registra para resolverla y no aparece de forma constante para hacer el trabajo. Escribí la frase y seguí construyendo.",
  "the-signals-i-explained-away": "Las señales que descarté con excusas",
  "p-24": "Esta es la sección que importa.",
  "p-25":
    "La métrica con la que seguía tranquilizándome era la propia encuesta. Catorce personas respondieron catorce preguntas con cuidado; no eran las respuestas de compromiso de gente con un interés casual. La profundidad y el detalle se sentían como una señal. El error fue tratar un dolor bien articulado como algo cercano a la disposición a aparecer. Son cosas distintas, y la encuesta ya me lo había dicho. En <em>qué te impediría usar olllo con regularidad</em>, las respuestas principales eran obstáculos de hábito, no de precio: demasiado esfuerzo, otra herramienta que mantener, no me acordaría de volver. Una herramienta que añade la exigencia de un registro diario no resuelve eso por ser gratuita; lo empeora.",
  "p-26":
    "El patrón se ve en el historial de git. Cada vez que los números flojeaban, añadía una función. Captura de voz. Reflexión multiagente. Resúmenes más inteligentes. Ciclos de referidos. Cada una era defendible por separado, y cada una era una forma de no enfrentar la tasa base que la encuesta ya había trazado: las personas que articulaban este dolor con más claridad también estaban articulando, en la misma encuesta, por qué no aparecerían a diario para resolverlo.",
  "figure-7": {
    alt: "Línea de tiempo de diciembre de 2025 a marzo de 2026 que marca cuándo se pudo haber tomado la decisión.",
    description:
      "Línea de tiempo horizontal de diciembre de 2025 a marzo de 2026, con un gráfico de barras «Funciones lanzadas por semana» sobre el eje y cinco marcadores numerados debajo. Marcador 1 (S05, PUDE HABERLO DECIDIDO, en coral): la señal de retención se puede leer por primera vez; onboarding de la cohorte A terminado, caída de la semana dos visible. Marcador 2 (S09, SEGUÍ CONSTRUYENDO): captura de voz lanzada. Marcador 3 (S12, SEGUÍ CONSTRUYENDO): reflexión multiagente. Marcador 4 (S14, SEGUÍ CONSTRUYENDO): ciclos de referidos. Marcador 5 (S17, LO DECIDÍ): cierre, marzo de 2026. Una franja con trama coral, rotulada «LA BRECHA · 12 SEMANAS», se extiende del marcador 1 al marcador 5. Tres tarjetas de resumen debajo enmarcan la Semana 5 (la señal ya se podía leer aquí), las 12 semanas (captura de voz, reflexión multiagente, ciclos de referidos, cada una defendible por separado) y la Semana 17 (desconectar un producto en el que sigo creyendo, porque el mercado no cree en él).",
  },
  "p-27":
    "Hay una versión de este producto que habría funcionado. Probablemente no incluye captura de voz. Probablemente incluye una conversación que no tuve las veces suficientes: <em>«¿Pagarías $X hoy, antes de que construya una sola pantalla?»</em>. Esa conversación no cuesta nada y me habría dicho en unas semanas lo que me llevó cuatro meses y un experimento con cohortes confirmar.",
  "what-id-do-differently": "Lo que haría distinto",
  "p-28":
    "Probar el hábito antes que la herramienta. Una cohorte de diez personas, con llamadas semanales de quince minutos, a las que se les pide registrar tres logros antes de que termine la primera semana usando solo una app de notas. Si el hábito no se forma en diez personas que aceptaron una llamada, no se formará en diez mil que nunca la aceptarán. Este es el experimento que no cuesta nada, toma dos semanas y te dice si vale la pena construir el resto.",
  "p-29":
    "Vender antes de construir. Una landing page, un checkout de Stripe, la promesa de devolver el dinero si no lanzo en 60 días. Si pagan 30 personas, hay demanda. Si pagan 3 personas, lo sé antes de escribir una línea de código. Tenía toda la infraestructura para hacer esta prueba y la hice demasiado tarde.",
  "p-30":
    "Un ICP más estrecho. No «trabajadores del conocimiento que pasan por evaluaciones de desempeño». Eso es casi todo el mundo. Algo como «ingenieros sénior en empresas con expedientes formales de ascenso, que se preparan activamente para un ciclo en los próximos 90 días». La urgencia es el filtro que separa el analgésico de la vitamina, y pasé demasiado tiempo reclutando usuarios para la beta que tenían el problema en teoría, no el problema este trimestre.",
  "p-31":
    "Importar antes que crear hábito. El hábito del registro diario es lo más grande que pide el producto y lo que más conversiones mata. Una versión que leyera las señales que ya existen en Slack, el correo y el calendario, y rellenara el expediente de antemano, eliminaría el arranque en frío. El hábito puede llegar después de que el valor sea obvio, no antes.",
  "p-32":
    "Un experimento de disposición a pagar en el primer mes, no en el cuarto. Lo más difícil de olvidar cuando construyes en solitario es el costo hundido de un producto que funciona. Haz la pregunta incómoda del precio mientras el producto todavía es barato de matar.",
  "p-33":
    "Un único evento de activación que optimizar, no un embudo. No «lo usaron en la primera semana». Algo más preciso, como «entraron a una 1:1 real con notas que generó esta herramienta». Todo lo demás es un indicador indirecto.",
  "p-34":
    "Primero medir con personas, después con instrumentación. Las llamadas de quince minutos con los primeros diez o veinte usuarios te dicen más en una semana que un sistema de secuencias de correo en tres meses. El stack de crecimiento habría sacado a la luz la debilidad de la demanda tarde o temprano; las llamadas lo habrían hecho en la segunda semana. La versión completa de esta lección está en <a5>Ingeniería de crecimiento</a5>.",
  "what-id-still-do-the-same": "Lo que volvería a hacer igual",
  "p-35":
    "El planteamiento del problema. El replanteo en torno a la memoria y el recuerdo se sostiene. Los tres guiones de video todavía se leen como pensamiento de producto afilado, y los usaría para abrir cualquier pitch futuro en el terreno del desarrollo profesional.",
  "p-36":
    "Lanzar en solitario con disciplina de equipo. Speckit, el archivo de constitución, los controles de fusión. Me mantuvieron fuera de la trampa clásica de quien construye en solitario: un alcance que crece sin fin disfrazado de progreso. Los detalles están en <a6>Cultura como código</a6>.",
  "p-37":
    "Una estrategia de modelos por niveles que elige primero por latencia. Haiku para clasificación rápida, Sonnet para razonamiento interactivo, nada de un solo martillo para todo. La UX se mantuvo ágil en treinta y ocho funciones (y la factura mensual de IA se mantuvo razonable como efecto secundario, pero no fue eso lo que decidió la elección del modelo). Los detalles están en <a7>El oficio del producto de IA</a7>.",
  "p-38":
    "Apostar por el cierre. La decisión de parar es el juicio del que estoy más seguro. Desconectar un producto en el que sigo creyendo, porque el mercado no cree en él, es la habilidad que más quiero que demuestre este portafolio.",
  "what-im-taking-with-me": "Lo que me llevo",
  "p-39":
    "Una base de código a cuyo autor contrataría. Un conjunto de decisiones de producto que puedo defender en detalle. Una lectura más afinada de la distancia entre «problema interesante» y «producto viable».",
  "p-40":
    "Si lees esto como una señal para contratar: lo que quiero que notes no es que olllo se lanzó. Es que paró.",
} satisfies typeof En.theHonestPostMortem;
