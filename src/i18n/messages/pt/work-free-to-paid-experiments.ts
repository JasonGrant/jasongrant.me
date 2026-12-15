import type * as En from "../en/work-free-to-paid-experiments";

// Free-to-Paid Experiments in Brazilian Portuguese. Machine translation of the English file.

export const freeToPaidExperiments = {
  "the-problem": "O problema",
  "p-1":
    "Os clientes do plano gratuito não faziam upgrade, nem mesmo quando chegavam aos limites do plano. Provavelmente não sabiam o que estavam perdendo. Os recursos que só os planos pagos tinham não apareciam como exclusivos desses planos nem no produto nem no site de marketing.",
  "p-2":
    "Isso me deu duas ideias para testar. Mostrar às pessoas o quanto estavam perto dos limites, ou mostrar a elas o que um plano pago acrescenta.",
  "the-one-i-pulled": "O teste que tirei do ar",
  "p-3":
    "As barras de uso mostravam os perfis, e-mails e SMS de um plano gratuito em relação aos limites dele. Cada barra ficava azul abaixo de 75% de uso, amarela a partir de 75% e vermelha com 95% ou mais. O teste foi ao ar em 21 de agosto de 2024.",
  "p-4":
    "A primeira leitura foi ruim. O efeito na conversão em 7 dias mostrava uma tendência negativa. O efeito na ativação era negativo e estatisticamente significativo. Ativação é quantas pessoas concluíram a configuração e enviaram um número definido de campanhas em até 7 dias após o cadastro.",
  "p-5":
    "Tomei a decisão de encerrá-lo antes do prazo, junto com produto e Product Analytics. Ele terminou em 6 de setembro e não foi liberado para todos. Uma leitura com a duração completa teria sido mais limpa. Também teria mantido diante dos clientes uma mudança que estava reduzindo a ativação, então abri mão da leitura limpa.",
  "the-one-that-worked": "O teste que funcionou",
  "p-6":
    "A segunda ideia era um card que listava o que um plano pago acrescenta: limites maiores, Klaviyo AI, remoção da marca da Klaviyo e suporte por e-mail e chat. Um botão “Fazer upgrade agora” ficava abaixo da lista. Foi ao ar em 1º de julho de 2024, um mês antes do planejado.",
  "p-7":
    "Nas contas novas, a conversão em até 7 dias após o cadastro passou de 3,95% para 4,50%, com dados até 7 de agosto de 2024.",
  "what-the-lift-cost": "O que o ganho custou",
  "p-8":
    "O card levou mais contas ao checkout, e a taxa de conclusão do checkout caiu 14% em termos relativos. Por causa do efeito dele na ativação, a equipe de Product Analytics recomendou não lançá-lo como estava. Restringimos o lançamento às contas gratuitas com 250 perfis ou mais, e ele saiu em 21 de agosto.",
  "p-9":
    "O ganho também tem limites. Ele vale para a conversão em 7 dias de contas novas. Em uma leitura posterior, a diferença em 28 dias, somando contas novas e existentes, foi de 0,21 ponto percentual, sem significância estatística.",
  "what-i-decided": "O que decidi",
  "p-10":
    "<strong>Dois testes pequenos em vez de um grande.</strong> Um único teste com três grupos teria respondido mais coisas de uma vez. Dois testes, cada um comparado com um grupo sem nenhuma mudança, foram ao ar mais cedo.",
  "p-11":
    "<strong>Encerrar cedo um teste que está perdendo.</strong> Um experimento roda com clientes reais. Quando o dano ficou claro, um gráfico mais arrumado não valia a pena.",
  "what-happened-next": "O que veio depois",
  "p-12":
    "Os dados mostraram algo que não tínhamos previsto. As pessoas clicavam na lista de recursos pagos do card, embora nada nela fosse um link. Nosso próximo teste ia acrescentar uma janela que descrevia esses recursos com mais detalhes.",
  "p-13":
    "Escrevi PRDs para três experimentos de continuação. Até outubro de 2024, nenhum tinha começado.",
  "what-i-would-do-next-time": "O que eu faria da próxima vez",
  "p-14":
    "Decidir antes do lançamento qual número interrompe um teste, e em que nível. O teste que tirei do ar me ensinou mais do que o que venceu. O difícil é ler um experimento com honestidade já da primeira vez, inclusive os números que depõem contra o seu próprio design.",
} satisfies typeof En.freeToPaidExperiments;
