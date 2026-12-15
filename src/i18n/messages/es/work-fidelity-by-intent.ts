import type * as En from "../en/work-fidelity-by-intent";

// Fidelity by Intent in Spanish. Machine translation of the English file of the same name.
export const fidelityByIntent = {
  "the-problem": "El problema",
  "p-1":
    "La gestión de un siniestro es una cadena de pasos. Cada uno depende de los datos y de lo que pasó antes. Una maqueta estática muestra un solo momento de esa cadena, así que las revisiones se convertían en suposiciones sobre el resto.",
  "p-2":
    "En abril de 2025 el equipo de diseño éramos dos personas, un diseñador y yo. No había ningún equipo de ingeniería asignado a un prototipo. Lo que sustituyera a las maquetas tenía que ser algo que yo pudiera construir y mantener en marcha por mi cuenta.",
  "what-i-decided": "Lo que decidí",
  "p-3":
    "<strong>Elegir la fidelidad más baja que responda del todo a la pregunta.</strong> Esa es toda la regla. Hay tres niveles, y la pregunta decide cuál usar.",
  "table-1": {
    caption: "Lo que decidí",
    header: ["Nivel", "Dónde vive", "Para qué sirve"],
    rows: [
      ["Boceto", "Figma o una pizarra", "Primeras ideas y especificaciones anotadas"],
      [
        "Prototipo",
        "Un sitio en código que imita el producto",
        "Datos reales, estados o una visión a la que la gente tiene que reaccionar",
      ],
      ["Aplicación en producción", "Código de producción", "Un patrón que ya está probado"],
    ],
  },
  "p-4":
    "<strong>Iterar fuera de producción.</strong> Explorar rápido donde sale barato. Después, aplicar lo que funciona en la aplicación en producción.",
  "p-5":
    "<strong>Conservar Figma, y conservarlo pequeño.</strong> Ninguno de mis archivos de Figma tiene una edición fechada entre el 5 de junio y el 26 de septiembre de 2025. Fueron 113 días. El Figma de alta fidelidad exige mucho esfuerzo y no deja nada que reutilizar, así que cuando volvió, volvió para bocetos y especificaciones anotadas. El equipo tiene pautas sobre qué herramienta usar, y ninguna regla estricta.",
  "the-prototype": "El prototipo",
  "p-6":
    "Lo creé el 14 de febrero de 2025 y el 25 de marzo ya funcionaba en la web. Se ve y se comporta como el producto, con datos inventados. La gente de fuera de diseño puede dejar comentarios directamente en él.",
  "p-7":
    "Demostró su valor dos veces. Para el foro de clientes de 2025 escribí el guion y construí en él la demo de la visión, entre julio y agosto. Esa demo se reutilizó en más de 12 presentaciones de ventas y contribuyó a conseguir tres clientes nuevos.",
  "p-8":
    "La segunda fue la configuración. El prototipo de julio de 2025 tenía una página de inicio con tarjetas y búsqueda, y páginas en las que se entraba con una ruta de navegación. La versión que se construyó en octubre conservó esa estructura. Escribí el plan, del que salió la base, y pasé casi todos los ajustes existentes a componentes nuevos y a un diseño de página nuevo.",
  "who-can-do-this-work": "Quién puede hacer este trabajo",
  "p-9":
    "Una forma de trabajar necesita gente que sepa practicarla. Escribí el marco de contratación en torno a dos tipos de perfil de diseño. Uno dedica cerca del 70% de su tiempo a diseño y prototipos en código. El otro se inclina hacia el lado contrario y puede llegar hasta producción. En la revisión de portafolio se pide a cada candidato que construya una página sencilla en código y la comparta.",
  "the-result": "El resultado",
  "p-10":
    "La nueva configuración llegó a todos los clientes el 18 de noviembre de 2025. En el plan del equipo para el segundo trimestre de 2026, 8 de 15 trabajos de diseño eran prototipos. Ese es el plan, y no cuenta lo que se entregó.",
  "p-11":
    "Otros equipos construyen ahora sobre esa configuración. Un año después del lanzamiento, otros ingenieros habían construido dos tercios de las páginas de configuración sobre el mismo framework, y las notas de versión habían anunciado 35 ajustes nuevos de seis equipos. Un equipo construyó sobre ella los controles de funciones: 63 interruptores, 20 de los cuales pueden cambiar los propios administradores de las aseguradoras.",
  "p-12":
    "Una configuración más fácil de encontrar necesita menos ayuda. Los tickets de cambios de configuración que recibe soporte bajaron cerca de un tercio, de 24 al mes en los tres meses anteriores al lanzamiento a 17 al mes en el año siguiente. Desde abril de 2026, soporte recibió 2 solicitudes para cambiar los ajustes que habían pasado a la aplicación, frente a 34 en los ocho meses anteriores.",
  "p-13":
    "No tengo una cifra de antes y después para la práctica en sí. También tiene un límite: todavía no se exige un prototipo antes de que la empresa decida invertir, así que pesan menos en la hoja de ruta de lo que podrían.",
  "what-i-would-do-next": "Lo que haría a continuación",
  "p-14":
    "Añadir una etapa de diseño a la decisión de inversión. Un prototipo comprobaría que una solución es viable antes de aprobar el dinero. Cuando diseño hace algo que la gente puede tocar, la empresa se alinea detrás.",
} satisfies typeof En.fidelityByIntent;
