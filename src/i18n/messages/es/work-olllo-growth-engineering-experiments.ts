import type * as En from "../en/work-olllo-growth-engineering-experiments";

// The Spanish text of this study. A machine translation of the English.
export const growthEngineeringExperiments = {
  "growth-infrastructure-cannot-manufacture-habit":
    "La infraestructura de crecimiento no puede fabricar el hábito",
  "p-1":
    "Un caso de estudio sobre lo que aprendí al intentarlo. Cuatro meses de ingeniería de crecimiento entre lista de espera, encuestas, secuencias de correo, consentimiento y acceso gratis para siempre. Qué se suponía que hacía cada pieza, qué hizo en realidad y la lección que me llevaría al próximo producto.",
  opening: "Apertura",
  "p-2":
    "Este es el gemelo del post mortem. <a1>El post mortem</a1> cuenta la historia del comportamiento: la gente identificó el dolor, dijo que era real y, aun sin la barrera del precio, no apareció de forma constante. Este caso de estudio es la parte en la que intenté arreglar eso con infraestructura y descubrí que la infraestructura no es la palanca.",
  "p-3":
    "Esa es la tesis en una frase: la infraestructura de crecimiento no puede fabricar el hábito. Si el hábito está, la infraestructura lo amplifica. Si el hábito es débil, la infraestructura mide esa debilidad con muchísima precisión. Los experimentos de precios son el fracaso visible dentro de ese marco. El comportamiento es el más profundo.",
  "p-4": "Construí mucha infraestructura.",
  "the-shape-of-the-growth-stack": "La forma del stack de crecimiento",
  "p-5": "Cinco capas, cada una con una función.",
  "list-1": [
    "<strong>Parte alta del embudo</strong>: una lista de espera en el sitio de marketing, alimentada por publicaciones en LinkedIn, con una encuesta corta para calificar la intención. Admitir usuarios por oleadas.",
    "<strong>Activación</strong>: consejos por correo, recordatorios de onboarding y avisos de progreso, enviados para que la gente volviera en los días dos, tres y siete.",
    "<strong>Viralidad</strong>: códigos de referido con extensiones para ambas partes, con el andamiaje puesto en el flujo de facturación pero nunca desplegados para los usuarios.",
    "<strong>Buena voluntad</strong>: acceso gratis para siempre a los primeros usuarios que siguieron activos a pesar de las asperezas. La gratitud convertida en derecho de acceso.",
    "<strong>Cumplimiento</strong>: un sistema de consentimiento para correos de marketing con baja mediante token y preferencias por tema, listo antes de que se enviara ningún correo de marketing.",
  ],
  "p-6":
    "Por debajo: un pipeline de correo transaccional (cola → cron → entrega → telemetría) compartido por las cuatro capas de cara al usuario, con las salvedades de la plataforma que se cubren en <a2>Arquitectura en solitario</a2>.",
  "p-7":
    "Es más maquinaria de crecimiento de la que lleva la mayoría de los productos antes del lanzamiento. La forma es intencional en algunos lugares y prematura en otros. El caso de estudio trata de cuál era cuál.",
  "what-each-piece-was-actually-for": "Para qué servía en realidad cada pieza",
  "p-8":
    "La versión honesta de por qué construí cada capa. Nada de esto era «growth hacking» genérico. Cada pieza tenía una razón real que en su momento tenía sentido.",
  "waitlist-survey": "Lista de espera + encuesta",
  "p-9":
    "Dos trabajos a la vez: poner el nombre <em>olllo</em> frente a la gente mediante marketing en LinkedIn y controlar el ritmo al que entraban en la beta. Quería admitir usuarios por oleadas porque, si había un problema (un error, una función floja, una aspereza en el onboarding), prefería encontrármelo con veinte usuarios y no con doscientos. La lista de espera era un mecanismo de seguridad tanto como uno de marketing.",
  "p-10":
    "La encuesta de la lista de espera reemplazó una configuración anterior en Typeform. Traerla a la app significaba que las respuestas llegaban a la misma base de datos que el resto de los datos de usuario, así que podía correlacionar «lo que alguien dijo en la encuesta» con «lo que hizo de verdad una vez admitido».",
  "free-forever-grants": "Acceso gratis para siempre",
  "p-11":
    "No fue un experimento de precios. Fue un agradecimiento a los primeros usuarios que dieron feedback, ayudaron a sacar a la luz problemas técnicos desconocidos y siguieron activos a pesar de las asperezas. El sistema de accesos era gratitud deliberada, codificada como un derecho de acceso que se mantendría incluso después de que yo cerrara el producto.",
  "drip-tips-onboarding-reminders": "Consejos por correo + recordatorios de onboarding",
  "p-12":
    "Celebración y continuidad. Cada consejo giraba en torno al progreso que el usuario había hecho, con una razón para volver y un recordatorio de por qué importaba el siguiente paso. Nada de reactivación agresiva, nada de urgencia fabricada. Algo más cercano a lo que habría escrito a mano si le hubiera mandado un correo a cada usuario de la beta, uno por uno.",
  "marketing-email-consent": "Consentimiento para correos de marketing",
  "p-13":
    "Cumplimiento desde el primer día. Enlaces de baja con token firmados con JWT, preferencias por tema, un registro de auditoría de los eventos de consentimiento. Lo construí antes de que se enviara ningún correo de marketing, porque nunca quise verme en la situación de tener que añadir el cumplimiento después de que una campaña ya hubiera salido.",
  "what-the-data-actually-showed": "Lo que los datos mostraron en realidad",
  "p-14": "La infraestructura funcionó. Las métricas, no.",
  "p-15":
    "La parte alta del embudo se llenó como suelen llenarse las listas de espera que vienen de LinkedIn, de uno en uno y de dos en dos:",
  "table-1": {
    caption: "Lo que los datos mostraron en realidad: parte alta del embudo",
    header: ["Parte alta del embudo", "Cantidad"],
    rows: [
      ["Registros en la lista de espera", "30"],
      ["Encuestas completadas", "14"],
    ],
  },
  "p-16":
    "De las treinta personas en la lista de espera, dividí las admisiones en dos cohortes para aprender algo sobre la barrera del precio. Diez recibieron cuentas sin paso de pago. A veinte les di un camino de suscripción en Stripe que exigía una tarjeta de crédito por adelantado a cambio del plan beta: una prueba gratuita de 60 días y luego $48 al año (50% de descuento sobre el precio normal de $96 al año), con dos meses más gratis en el plan anual.",
  "table-2": {
    caption: "Lo que los datos mostraron en realidad: activación",
    header: ["Activación", "Cohorte A, sin pago (n=10)", "Cohorte B, barrera de Stripe (n=20)"],
    rows: [
      ["Cuenta creada", "9", "2"],
      ["Onboarding completado", "5", "0"],
      ["Activos a 1 mes (4+ registros semanales)", "3", "0"],
      ["Conversión a pago", "n/a", "0"],
    ],
  },
  "p-17": "Hay dos lecturas, una encima de la otra.",
  "p-18":
    "La barrera de la tarjeta de crédito fue un muro. Dieciocho de veinte usuarios nunca terminaron de configurar su cuenta, y los dos que sí lo hicieron no completaron el onboarding. La oferta era generosa (prueba gratuita de 60 días, $48 al año con un 50% de descuento sobre el precio normal, dos meses más gratis en el plan anual), y no importó. Pedir una tarjeta de crédito antes de que un usuario haya hecho nada en el producto es pedirle que se comprometa antes de tener una razón para hacerlo.",
  "figure-1": {
    alt: "Embudo de la cohorte B, 20 personas a las que se les pidió tarjeta: 2 crearon una cuenta y ninguna terminó la configuración.",
    description:
      "Embudo de la cohorte B: 20 invitados de la lista de espera, con una suscripción de Stripe que exigía una tarjeta de crédito por adelantado a cambio del plan beta ($48 al año con un 50% de descuento sobre el precio normal, prueba gratuita de 60 días, dos meses más gratis en el plan anual). 2 de 20 crearon cuentas, 18 abandonaron en el muro de la tarjeta. 0 completaron el onboarding. 0 activos al cabo de un mes.",
  },
  "p-19":
    "La cohorte gratuita sacó a la luz la señal más profunda. Sin la fricción del pago, el embudo igual se estrechó: la mitad se quedó en el onboarding y, en la semana cuatro, siete de diez ya no registraban nada. El hábito del registro diario no se formó en la mayoría de la cohorte que articulaba el dolor con más claridad, y esa es la misma forma con la que conviven las apps de ejercicio y las de bajar de peso: una población que nombra bien la meta y no aparece de forma constante para hacer el trabajo. Es la señal en la que se apoya <a3>el post mortem</a3>.",
  "figure-2": {
    alt: "Embudo de la cohorte A, 10 personas invitadas gratis: 9 cuentas, 5 configuradas, 3 activas después de un mes.",
    description:
      "Embudo de la cohorte A: 10 invitados de la lista de espera sin necesidad de tarjeta. 9 de 10 crearon una cuenta, 5 de 10 completaron el onboarding, 3 de 10 estaban activos al cabo de un mes, con cuatro semanas repetidas de registros.",
    caption:
      "Cohorte A. Sin la fricción del pago, el embudo igual se estrechó: 9 de 10 crearon cuentas, 5 de 10 completaron el onboarding, 3 de 10 seguían haciendo registros semanales en la semana cuatro. Aun gratis, el hábito no se formó en la mayoría de la cohorte que nombró el dolor con más claridad.",
  },
  "p-20":
    "Capa por capa, el mismo patrón aparece en todos los lugares donde se suponía que la infraestructura haría el trabajo pesado:",
  "figure-3": {
    alt: "Tabla de cada capa de crecimiento, para qué servía y qué hizo.",
    description:
      "Una tabla resumen por capa. Lista de espera: los registros llegaron, hicieron cola y se admitieron por oleadas, pero de los admitidos casi ninguno se convirtió en usuario de pago. Encuesta: las respuestas llegaron a la misma base de datos que los datos de usuario, pero «lo que dijeron» rara vez predijo «lo que hicieron». Consejos por correo: tasas de apertura dentro del rango normal, hubo clics, pero las aperturas no se convirtieron en visitas de regreso. Referidos: códigos generados, extensiones acreditadas a ambas partes, pero se enviaron pocos códigos y se canjearon menos. Accesos: derechos de acceso gratis para siempre emitidos y conservados, pero quienes los recibieron no trajeron a más gente.",
    caption:
      "Cada capa funcionó. Cada capa también falló en producir el resultado para el que se construyó.",
  },
  "p-21":
    "La instrumentación saca la conclusión a la luz con claridad, que es lo que se supone que hace una buena instrumentación. El stack de crecimiento hizo su trabajo. Su trabajo era medir, y la medición no fue la que yo quería.",
  "the-order-of-operations-was-wrong": "El orden de las operaciones estaba mal",
  "p-22":
    "La cronología de lo que se lanzó es la parte de este caso de estudio que cambiaría si lo hiciera de nuevo.",
  "p-23":
    "Las funciones se lanzaron más o menos en este orden durante la segunda mitad del proyecto:",
  "list-2": [
    "Finales de enero: andamiaje de referidos dentro de la función de facturación con Stripe (nunca puesto en operación)",
    "Finales de enero: sistema de consentimiento para correos de marketing",
    "Principios de febrero: sistema de consejos por correo + correos de recordatorio de onboarding",
    "Finales de marzo: migración del acceso gratis para siempre",
    "Finales de marzo: encuesta de la lista de espera dentro de la app, en reemplazo del Typeform anterior",
  ],
  "p-24":
    "Lee esa lista frente a lo que se supone que hace cada pieza y la inversión salta a la vista. Construí el andamiaje de viralidad (referidos) y el cumplimiento (consentimiento) al principio, luego la activación (secuencias de correo, recordatorios), y lancé la encuesta de la lista de espera casi al final: la pieza que debió llegar primero para decirme si construir el resto fue la última en llegar.",
  "p-25":
    "El orden en que lancé refleja lo que era fácil de construir en cada momento, no lo que habría validado la demanda más rápido. Los referidos eran una extensión natural del trabajo de facturación con Stripe, así que llegaron cuando llegó la facturación. El cumplimiento era un proyecto limpio y autónomo. Las secuencias de correo requerían contenido e infraestructura de programación de envíos, que llevó más tiempo montar. La encuesta de la lista de espera llegó tarde porque la versión en Typeform había sido lo bastante buena como para retrasar la migración.",
  "p-26":
    "Un orden más disciplinado habría empezado por la activación. Si los usuarios nuevos no volvían el día dos, ninguna de las otras capas iba a ayudar.",
  "figure-4": {
    alt: "Dos líneas de tiempo: el orden en que se lanzó el trabajo de crecimiento y el orden en que debió lanzarse.",
    description:
      "Dos líneas de tiempo apiladas. «Lo que lancé»: finales de ene, viralidad (referidos, integrados en Stripe); finales de ene, cumplimiento (consentimiento de marketing, baja con JWT); principios de feb, activación (consejos por correo + avisos de onboarding); finales de mar, buena voluntad (gratis para siempre para los primeros usuarios); finales de mar, embudo (la encuesta de la lista de espera reemplazó a Typeform). «Lo que lanzaría la próxima vez»: Semana 1, activación (secuencias de correo + recordatorios); Semana 2, parte alta del embudo (lista de espera + encuesta); Semana 4, cumplimiento (antes de cualquier envío); Semana 6, viralidad (cuando la curva despegue); Semana 8, buena voluntad (para los primeros usuarios).",
    caption:
      "Lo que se lanzó frente a lo que lanzaría la próxima vez. El orden de la próxima vez pone primero la activación; la viralidad solo se gana su lugar cuando la curva despega sin ayuda.",
  },
  "what-i-would-do-differently": "Lo que haría distinto",
  "p-27":
    "La próxima vez que construya un producto así, no invertiría en infraestructura de escala hasta haber verificado, de primera mano, que el producto cubría las necesidades de los usuarios y que el primer público generaba un boca a boca orgánico sin mi ayuda.",
  "p-28": "En concreto, eso significa:",
  "list-3": [
    "Llevar a los primeros diez o veinte usuarios por el producto a mano, observándolos de cerca uno a uno, antes de construir cualquier sistema de secuencias de correo",
    "Impulsar la adopción semana a semana con esa atención directa hasta que la curva despegue sin que yo la toque",
    "Solo entonces invertir en la maquinaria de escala (secuencias de correo, listas de espera, encuestas y viralidad cuando la curva despegue) que me permitiría dar un paso atrás",
  ],
  "p-29":
    "La infraestructura de crecimiento es un multiplicador. Aplicada a una demanda nula, produce un crecimiento nulo; aplicada a una señal real, el efecto se acumula. El error que cometí fue echar mano del multiplicador antes de que la señal estuviera ahí.",
  "p-30":
    "La versión más limpia de esta lección, la que le daría a otro fundador que me preguntara: <strong>primero mide con personas, después con instrumentación.</strong> Las llamadas de quince minutos con la primera cohorte te dicen más en una semana que un sistema de secuencias de correo en tres meses. La instrumentación tiene su lugar, pero no antes de las llamadas.",
  "what-i-would-defend": "Lo que defendería",
  "p-31": "El instinto de poner primero el cumplimiento.",
  "p-32":
    "La mayoría de los productos construye el sistema de marketing, lanza una campaña y después le atornilla la gestión del consentimiento, cuando alguien nota el requisito legal o cuando aparece la queja de un usuario. Yo construí el sistema de consentimiento antes que el de campañas, con baja mediante token y preferencias por tema desde el primer correo de marketing que envié. El registro de auditoría de los eventos de consentimiento significaba que podía demostrar, para cualquier suscriptor, cuándo había dado su consentimiento y a qué.",
  "p-33":
    "Ese trabajo era invisible para los usuarios (que es justo lo que debe ser el trabajo de cumplimiento) y me habría ahorrado un problema difícil si olllo hubiera crecido alguna vez hasta el punto de empezar a recibir solicitudes de los titulares de los datos. También era barato de hacer al principio y caro de añadir después. El instinto de construir el cumplimiento antes de necesitarlo es uno que llevaría a todos los productos de aquí en adelante.",
  "figure-5": {
    alt: "Tres piezas de consentimiento y cumplimiento que estaban listas desde el primer día.",
    description:
      "Tres piezas, listas desde el primer día. Los enlaces de baja firmados con JWT llevan en la URL un token por destinatario y por tema: un clic, una revocación verificable, sin inicio de sesión ni identificadores en texto plano. Marketing Preference convierte los temas en elementos de primera clase, de modo que un usuario puede aceptar los consejos de producto y rechazar los boletines en la misma fila. Marketing Consent Event registra cada cambio como un evento inmutable, de solo adición, con fecha, hora y autor.",
    caption:
      "Las tres primitivas de cumplimiento que estaban listas antes de que se enviara el primer correo de marketing. Cada una era barata de construir el primer día y cara de añadir después.",
  },
  "the-honest-takeaway": "La conclusión honesta",
  "p-34":
    "La infraestructura de crecimiento mide y amplifica. No genera el hábito de fondo. La tentación de quien construye en solitario es confundir el acto de construir maquinaria de crecimiento con el acto de crecer, porque la maquinaria es concreta y visible, mientras que el hábito de fondo es abstracto e incómodo.",
  "figure-6": {
    alt: "Dos ecuaciones: el crecimiento es señal por infraestructura, y una señal de cero da cero.",
    description:
      "Dos ecuaciones lado a lado. A la izquierda, «lo que tenía»: señal (nula, 0) × infraestructura (5) = crecimiento (nulo, 0), con el texto «demanda débil × cinco capas de infraestructura = señal débil, instrumentada con precisión». A la derecha, «para qué sirve la infraestructura»: señal (4) × infraestructura (5) = crecimiento (20), con el texto «demanda real × las mismas cinco capas = efecto acumulado. Las secuencias de correo hacen volver a la gente. Los referidos llegan a gente nueva. La buena voluntad la retiene». Debajo: «Primero mide con personas, después con instrumentación».",
    caption:
      "Crecimiento = señal × infraestructura. Multiplica cinco capas por cero y sigues teniendo cero, instrumentado con precisión.",
  },
  "p-35":
    "Sentí esa tentación. Cada correo en secuencia que lanzaba se sentía como progreso. Cada mecánica de referidos se sentía como tracción. Cada respuesta a la encuesta se sentía como una señal. Nada de eso estaba mal, y nada de eso era el cuello de botella.",
  "p-36":
    "El cuello de botella estaba más arriba. El post mortem cubre qué había ahí arriba y qué me enseñó. Este caso de estudio es la instrumentación que sacó la conclusión a la luz. Sin el stack de crecimiento, habría tardado más en leer bien la señal de la demanda. Con el stack de crecimiento, la lectura fue inequívoca, y la decisión de parar fue más fácil de tomar.",
  "p-37": "Eso vale algo. Solo que no es el valor para el que construí el stack.",
} satisfies typeof En.growthEngineeringExperiments;
