import type * as En from "../en/work-design-quality-at-scale";

// The Spanish text of this study. A machine translation of the English.
export const designQualityAtScale = {
  "the-problem": "El problema",
  "p-1":
    "Antes de 2023, un manager decidía si un diseño se revisaba o no. Las revisiones se hacían frente a un público numeroso de líderes de diseño, y el feedback se quedaba en la superficie.",
  "p-2":
    "Con una docena de personas, la calidad puede vivir en los hábitos de cada diseñador. Con 80 no puede. Alguien tiene que construirla como un sistema, y el sistema tiene que sostener un estándar sin convertirse en un cuello de botella ni perder la confianza de los diseñadores.",
  "what-i-decided": "Lo que decidí",
  "p-3": "Traté la revisión como un producto y lancé tres versiones en unos 18 meses.",
  "table-1": {
    caption: "Lo que decidí",
    header: ["Versión", "Cómo funcionaba", "Qué aprendimos"],
    rows: [
      [
        "Revisión asíncrona, primera mitad de 2023",
        "Todo el trabajo de diseño se comprobaba contra las guías antes de llegar a ingeniería",
        "Los diseñadores no podían hacerle preguntas a quien revisaba, y el feedback solía llegar demasiado tarde para aplicarlo",
      ],
      [
        "Verificación de preparación para la entrega, 2024",
        "Los diseñadores y sus managers eran responsables de la calidad. Los ingenieros revisaban cada entrega en busca de problemas de implementación y deuda técnica",
        "Los diseñadores interpretaron el formulario como falta de confianza. Les dio más trabajo a los managers",
      ],
      [
        "Dos revisiones, septiembre de 2024",
        "Una revisión temprana para todos los proyectos y luego una revisión en vivo obligatoria antes de la entrega",
        "Era más fácil acudir a una sola persona que decidía, y a los diseñadores el feedback les pareció más consistente y más profundo",
      ],
    ],
  },
  "p-4":
    "<strong>Retirar mi propio proceso.</strong> La revisión asíncrona era mía. Iba más a fondo que lo anterior y resolvió las primeras tensiones con ingeniería. La reemplacé de todos modos, y eso implicó pedirle a la organización que cambiara sus hábitos dos veces en un año.",
  "p-5":
    "<strong>Mantener el estándar y cambiar cómo se aplica.</strong> Yo había escrito una lista de verificación de diseño de 81 puntos en 17 secciones. Fijaba una meta: que al menos el 90% de un diseño se construyera con el sistema de diseño. Los diseñadores decían que la lista y el proceso se hacían largos. Pasó a ser una guía para usar durante todo el trabajo, cuando antes era un control al final.",
  "p-6":
    "<strong>Mantener un solo responsable.</strong> Con ese tamaño podría haber delegado la revisión. Me quedé con la decisión final, porque un estándar sin un responsable único se va a la deriva. Ayudó con el tiempo y la disponibilidad, porque había una sola persona a quien acudir. Los diseñadores sentían que el feedback era más consistente y más profundo. Yo podía decir qué puntos no eran negociables y cuáles le tocaba resolver al equipo.",
  "what-a-good-handoff-looked-like": "Cómo era una buena entrega",
  "p-7":
    "Las reglas son más fáciles de seguir cuando puedes ver un ejemplo que las sigue. Entre el 25 de mayo y el 3 de junio de 2024 construí una plantilla de entrega en Figma que mostraba cómo era un trabajo excelente, con la localización incorporada en cada entrega.",
  "p-8":
    "También escribí las reglas para los anuncios dentro del producto: qué patrón usar, con qué frecuencia puede aparecer y quién lo aprueba. Se adoptaron tal como las escribí.",
  "the-result": "El resultado",
  "p-9":
    "La tercera versión hizo obligatoria la revisión al inicio y al final de cada proyecto. Revisé y aprobé más de 160 diseños en la segunda mitad de 2024. La lista de verificación siguió en uso después de dejar de ser un control.",
  "p-10":
    "Los equipos recibían su respuesta en la propia revisión. Si un diseño necesitaba más trabajo, solían volver en unos días, o en cerca de una semana si el trabajo era complejo, para una comprobación informal. Entonces podían avanzar con confianza.",
  "p-11":
    "La evidencia de que ayudó es, sobre todo, lo que me dijo la gente. Producto, diseño e ingeniería se sentían más respaldados y tenían un camino claro hacia el éxito. Los managers tenían más claro cómo orientar a los diseñadores cuando revisaban trabajo en curso en sus 1:1.",
  "p-12":
    "Esto es lo que no demuestra. No hay una medición de la calidad de diseño antes y después, y un conteo de revisiones no dice nada sobre si el producto mejoró.",
  "what-i-would-do-next-time": "Lo que haría la próxima vez",
  "p-13":
    "Medir la calidad antes de cambiar el proceso, para tener después con qué comparar. La resistencia también me enseñó a separar un estándar de la forma en que se aplica. La gente se oponía a un formulario. El estándar sobrevivió.",
} satisfies typeof En.designQualityAtScale;
