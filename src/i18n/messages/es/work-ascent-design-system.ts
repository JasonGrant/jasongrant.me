import type * as En from "../en/work-ascent-design-system";

// The Spanish text of this study. A machine translation of the English.
export const ascentDesignSystem = {
  "the-problem": "El problema",
  "p-1":
    "En 2021 el producto funcionaba con dos frameworks de front-end, sin entorno de QA y sin versionado. El viejo kit de Figma no coincidía con los componentes de React, así que los ingenieros sobrescribían componentes para que se ajustaran a los diseños. Otras 93 páginas heredadas seguían pendientes de reconstruirse en React.",
  "p-2":
    "El código era el problema menor. Los equipos de producto temían que los cambios del sistema de diseño movieran sus métricas, así que no querían que se modernizaran sus áreas. Hice una ronda de escucha, volví con 84 hallazgos y le llevé el diagnóstico y la estrategia al CEO. El trabajo por delante era cambiar la forma en que una organización construye, con una biblioteca de componentes dentro de ese cambio.",
  "what-i-decided": "Lo que decidí",
  "p-3":
    "<strong>Primero los elementos de formulario.</strong> Los botones, los campos y los selectores eran inconsistentes tanto en diseño como en ingeniería. Empezar por ahí significaba tardar más en lograr un avance visible.",
  "p-4":
    "<strong>Terminar la conversión antes del rediseño.</strong> Mi equipo asumió 54 de las aproximadamente 90 páginas heredadas, en áreas del producto que no tenían un equipo de diseño responsable. Retrasé los sprints de diseño pensados para modernizar la apariencia del producto, porque la conversión sin terminar bloqueaba el cambio de marca.",
  "p-5":
    "<strong>No a un sitio de documentación a medida.</strong> Hasta agosto de 2022, solo entre el 1% y el 8% del equipo de diseño había visto alguna vez las guías en nuestra wiki. Se propuso un sitio construido a medida, y yo había fijado de antemano los criterios: viable, escalable y alineado con la estrategia. En enero de 2023 tenía una de las seis aprobaciones, así que lo cancelé. En su lugar construí el sitio en Zeroheight, con una primera versión en una semana y el sitio completo en dos. Renunciamos a un sitio a medida. El que ocupó su lugar seguía en uso después de mi salida.",
  "how-i-counted": "Cómo hice el conteo",
  "p-6":
    "La adopción es fácil de fijar como meta y difícil de contar. La conté de varias maneras en dos años, y todos los conteos fueron parciales.",
  "table-1": {
    caption: "Cómo hice el conteo",
    header: ["Conteo", "Cuándo", "Qué abarcó", "Qué mostró"],
    rows: [
      [
        "Auditoría de preparación",
        "Febrero de 2023",
        "Componentes de 90 páginas",
        "El 20% venía del sistema",
      ],
      [
        "Componentes de formulario",
        "Julio de 2023",
        "Unos 2700 componentes de formulario heredados",
        "2203 sustituidos, el 81%",
      ],
      [
        "Tablero de auditoría",
        "Diciembre de 2023",
        "Todas las pantallas auditadas en nueve áreas del producto",
        "Dónde seguían los componentes viejos",
      ],
    ],
  },
  "p-7":
    "Estas filas no se pueden leer como una tendencia. Abarcan cosas distintas y cuentan de maneras distintas. Por eso el 81% siempre va acompañado de su denominador: es una proporción de los componentes de formulario y no dice nada del resto del producto. Ningún conteo abarcó todo el producto, y ninguno llegó al 90%.",
  "the-result": "El resultado",
  "p-8":
    "En abril de 2024 el sistema ya tenía más de 50 componentes nuevos. En julio de 2023 ya tenía 379 páginas de guías. En 2024 construí yo mismo una biblioteca de unos 1000 tokens de diseño. Los equipos detrás del sistema llegaron a 17 contrataciones mientras la organización de diseño pasaba de 12 personas a 80.",
  "p-9":
    "Las herramientas echaron raíces. Nuestro plugin de Figma pasó a ser obligatorio para las maquetas finales en 2023. En una encuesta de enero de 2024, 14 de las 20 personas que lo usaban lo hacían todos los días.",
  "p-10":
    "Otras cosas se quedaron cortas. Las tablas de datos heredadas siguieron en uso durante casi dos años después de que las declaramos obsoletas, lo que bloqueó una actualización de React. Cuando me fui, en enero de 2025, los modos claro y oscuro solo habían llegado al producto detrás de un feature flag interno.",
  "p-11":
    "Puedes ver la misma idea en acción en este sitio. Activa Inspeccionar en Configurar, y un componente te dice su nombre y los tokens que usa. Cambia el tema, y esos tokens cambian juntos.",
  "what-i-would-do-next-time": "Lo que haría la próxima vez",
  "p-12":
    "Definir la adopción una sola vez, antes de fijar una meta, y medirla de la misma manera en todo el producto, con una periodicidad fija. Y empezar por el miedo. A los equipos les preocupaba que un componente modificado o una pantalla apenas retocada moviera sus métricas. Les pediría a los líderes de diseño y de producto que ayudaran a su gente a superar eso desde el primer día. Eso frenó al sistema mucho más que la biblioteca de componentes.",
} satisfies typeof En.ascentDesignSystem;
