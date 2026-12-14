import type * as En from "../en/work-call-voicemail-cards";

// From Sprawl to One Shared Voice Card in Spanish. Machine translation of the English file of the same name.
export const callVoicemailCards = {
  "the-problem": "El problema",
  "p-1":
    "La petición era pequeña: mostrar una llamada telefónica en un caso. El lugar donde tenía que ir no lo era. Cuatro componentes, sobre tres sistemas de estilos, ya mostraban registros de voz en la conversación. El componente de mensajes de voz se había copiado varias veces, cada vez que no encajaba con lo que un equipo necesitaba.",
  "p-2":
    "Había presión por los dos lados. Todavía se estaban diseñando dos maneras de guardar los datos de las llamadas, y un equipo estaba bloqueado a la espera de la tarjeta.",
  "what-i-decided": "Lo que decidí",
  "p-3":
    "<strong>Una familia en lugar de un quinto caso.</strong> Ampliar el componente de mensajes de voz era el trabajo más pequeño. Recomendé reemplazarlo por una sola familia para todos los registros de voz: partes compartidas para el encabezado, el resumen, el reproductor, la transcripción, la traducción y las acciones, y configuraciones predefinidas para una llamada, un mensaje de voz y una historia de voz. El costo fue asumir también el trabajo de los mensajes de voz, con una fecha límite encima.",
  "p-4":
    "<strong>Preguntar primero.</strong> El 26 de octubre de 2026 publiqué una propuesta. Planteaba diez decisiones para quienes la revisaran y terminaba con 25 preguntas abiertas, cada una con un responsable y el motivo por el que le importaba a la interfaz.",
  "p-5":
    "<strong>Acordar las palabras.</strong> Las tarjetas dicen «Transcription» para la voz convertida en texto, porque «Transcript» ya significaba el registro de la conversación del caso. Dicen «Representative» para una persona de un centro de llamadas, porque «Agent» ya significaba un agente de seguros.",
  "p-6":
    "<strong>Señalar la IA una sola vez.</strong> Un primer borrador tenía un icono y una segunda etiqueta, «AI-generated». Acordamos que un icono y un color ya lo dicen, así que las palabras no tienen que hacerlo.",
  "the-card": "La tarjeta",
  "p-7":
    "Una tarjeta compacta. El resumen va primero, porque la mayoría de las veces basta. La reproducción va en segundo lugar y la transcripción en tercero. La línea que se está diciendo aparece resaltada, y al seleccionar una línea se salta a ella. Las transcripciones más largas se abren en un panel que sigue la reproducción.",
  "p-8":
    "También tiene que funcionar cuando falta algo. Hay estados para una llamada que aún se está procesando, una llamada sin transcripción y una llamada sin grabación.",
  "p-9": "Construí el componente yo mismo la semana en que publiqué la propuesta.",
  "the-result": "El resultado",
  "p-10":
    "La tarjeta de llamadas se lanzó en noviembre de 2026. Un segundo equipo, además del que la pidió, ha empezado a usar el componente. La primera aseguradora tiene previsto activarla en diciembre. Todavía no tengo cifras de uso ni de tareas.",
  "what-i-would-do-next-time": "Lo que haría la próxima vez",
  "p-11":
    "Publicar primero la regla compartida. Acordamos cómo señalar la IA mientras se construía la tarjeta, así que un segundo equipo podría haber construido sobre algo que aún se movía. Que un segundo equipo elija el componente es lo que quiero de una pieza compartida. Para entonces, las reglas de las que depende deberían estar resueltas.",
} satisfies typeof En.callVoicemailCards;
