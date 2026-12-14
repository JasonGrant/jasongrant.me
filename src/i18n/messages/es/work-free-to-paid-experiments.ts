import type * as En from "../en/work-free-to-paid-experiments";

// The Spanish text of this study. A machine translation of the English.
export const freeToPaidExperiments = {
  "the-problem": "El problema",
  "p-1":
    "Los clientes del plan gratuito no pasaban a uno de pago, ni siquiera cuando llegaban a los límites de su plan. Probablemente no sabían lo que se estaban perdiendo. Las funciones que solo tenían los planes de pago no aparecían como exclusivas de pago ni en el producto ni en el sitio de marketing.",
  "p-2":
    "Eso me dio dos ideas para probar. Mostrarle a la gente qué tan cerca estaba de sus límites, o mostrarle lo que añade un plan de pago.",
  "the-one-i-pulled": "El experimento que retiré",
  "p-3":
    "Las barras de uso mostraban los perfiles, correos y SMS de un plan gratuito frente a sus límites. Cada barra era azul por debajo del 75% de uso, amarilla a partir del 75% y roja al 95% o más. El experimento se lanzó el 21 de agosto de 2024.",
  "p-4":
    "La primera lectura fue mala. El efecto en la conversión a 7 días apuntaba a la baja. El efecto en la activación fue negativo y estadísticamente significativo. La activación es cuántas personas completaron la configuración y enviaron un número determinado de campañas en los 7 días posteriores al registro.",
  "p-5":
    "Tomé la decisión de terminarlo antes de tiempo, junto con producto y Product Analytics. Terminó el 6 de septiembre y no se desplegó. Una lectura con la duración completa habría sido más limpia. También habría mantenido frente a los clientes un cambio que estaba bajando la activación, así que renuncié a la lectura limpia.",
  "the-one-that-worked": "El que funcionó",
  "p-6":
    "La segunda idea era una tarjeta que enumeraba lo que añade un plan de pago: límites más altos, Klaviyo AI, sin la marca de Klaviyo, y soporte por correo y chat. Debajo de la lista había un botón «Mejorar plan ahora». Se lanzó el 1 de julio de 2024, un mes antes de lo planeado.",
  "p-7":
    "En las cuentas nuevas, la conversión dentro de los 7 días posteriores al registro pasó del 3,95% al 4,50%, con datos al 7 de agosto de 2024.",
  "what-the-lift-cost": "Lo que costó el aumento",
  "p-8":
    "La tarjeta llevó más cuentas al checkout, y la proporción que lo completaba cayó un 14% en términos relativos. Por su efecto en la activación, Product Analytics recomendó no lanzarla tal como estaba. Limitamos el lanzamiento a las cuentas gratuitas con 250 perfiles o más, y salió el 21 de agosto.",
  "p-9":
    "El aumento también tiene límites. Es la conversión a 7 días de las cuentas nuevas. En una lectura posterior, con las cuentas nuevas y las existentes juntas, la diferencia a 28 días fue de 0,21 puntos porcentuales, que no era estadísticamente significativa.",
  "what-i-decided": "Lo que decidí",
  "p-10":
    "<strong>Dos pruebas pequeñas en lugar de una grande.</strong> Una sola prueba con tres grupos habría respondido más preguntas a la vez. Dos pruebas, cada una comparada con no cambiar nada, salieron antes.",
  "p-11":
    "<strong>Terminar pronto una prueba que va perdiendo.</strong> Un experimento se hace con clientes reales. Una vez claro el daño, un gráfico más pulcro no valía la pena.",
  "what-happened-next": "Qué pasó después",
  "p-12":
    "Los datos mostraron algo que no habíamos previsto. La gente hacía clic en la lista de funciones de pago de la tarjeta, aunque nada en ella era un enlace. Nuestra siguiente prueba iba a añadir una ventana que describiera esas funciones con más detalle.",
  "p-13":
    "Escribí los PRD de tres experimentos de seguimiento. A octubre de 2024, ninguno había empezado.",
  "what-i-would-do-next-time": "Lo que haría la próxima vez",
  "p-14":
    "Decidir antes del lanzamiento qué número detiene una prueba, y en qué nivel. La prueba que retiré me enseñó más que la ganadora. Lo difícil es leer un experimento con honestidad la primera vez, incluidos los números que contradicen tu propio diseño.",
} satisfies typeof En.freeToPaidExperiments;
