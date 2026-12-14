import type * as En from "../en/work-olllo-growth-engineering-experiments";

// Growth Engineering Experiments in Brazilian Portuguese. Machine translation of the English file.

export const growthEngineeringExperiments = {
  "growth-infrastructure-cannot-manufacture-habit": "Infraestrutura de growth não fabrica hábito",
  "p-1":
    "Um estudo de caso sobre o que aprendi tentando. Quatro meses de growth engineering entre lista de espera, pesquisas, e-mails automáticos, consentimento e acessos gratuitos para sempre. O que cada peça deveria fazer, o que cada peça fez de fato e a lição que eu levaria para o próximo produto.",
  opening: "Abertura",
  "p-2":
    "Este é o gêmeo do post-mortem. <a1>O post-mortem</a1> conta a história do comportamento: as pessoas identificaram a dor, disseram que era real e, mesmo sem a barreira do preço, não apareceram com regularidade. Este estudo de caso é a parte em que tentei consertar isso com infraestrutura e descobri que infraestrutura não é a alavanca.",
  "p-3":
    "Essa é a tese em uma frase: infraestrutura de growth não fabrica hábito. Se o hábito existe, a infraestrutura o amplifica. Se o hábito é frágil, a infraestrutura mede a fragilidade com altíssima precisão. Os experimentos de preço são a falha visível dentro desse quadro. O comportamento é a mais profunda.",
  "p-4": "Construí muita infraestrutura.",
  "the-shape-of-the-growth-stack": "O desenho da stack de growth",
  "p-5": "Cinco camadas, cada uma com uma função.",
  "list-1": [
    "<strong>Topo do funil</strong>: uma lista de espera no site de marketing, alimentada por posts no LinkedIn, com uma pesquisa curta para qualificar a intenção. Admitir usuários em ondas.",
    "<strong>Ativação</strong>: dicas automáticas, lembretes de onboarding e empurrõezinhos de progresso, enviados para trazer as pessoas de volta nos dias dois, três e sete.",
    "<strong>Viralidade</strong>: códigos de indicação com extensões para os dois lados, com a estrutura montada no fluxo de cobrança, mas nunca liberados para os usuários.",
    "<strong>Boa vontade</strong>: acessos gratuitos para sempre para os primeiros usuários que continuaram engajados apesar das arestas por aparar. Gratidão na forma de direito de acesso.",
    "<strong>Conformidade</strong>: um sistema de consentimento para e-mails de marketing, com descadastro por token e preferências por tema, pronto antes de qualquer e-mail de marketing ser enviado.",
  ],
  "p-6":
    "Por baixo: um pipeline de e-mails transacionais (fila → cron → entrega → telemetria) compartilhado pelas quatro camadas voltadas ao usuário, com as ressalvas de plataforma tratadas em <a2>Arquitetura solo</a2>.",
  "p-7":
    "É mais maquinário de growth do que a maioria dos produtos em pré-lançamento carrega. O desenho é intencional em alguns pontos e prematuro em outros. O estudo de caso é sobre qual foi qual.",
  "what-each-piece-was-actually-for": "Para que cada peça servia de fato",
  "p-8":
    "A versão honesta de por que construí cada camada. Nada disso era “growth hacking” genérico. Cada peça tinha um motivo real, que fazia sentido na época.",
  "waitlist-survey": "Lista de espera + pesquisa",
  "p-9":
    "Duas funções ao mesmo tempo: pôr o nome <em>olllo</em> na frente das pessoas com marketing no LinkedIn e controlar o ritmo com que elas entravam no beta. Eu queria admitir usuários em ondas porque, se houvesse um problema (um bug, um recurso raso, um tropeço no onboarding), preferia topar com ele em vinte usuários a topar com ele em duzentos. A lista de espera era um mecanismo de segurança tanto quanto de marketing.",
  "p-10":
    "A pesquisa na lista de espera substituiu uma configuração anterior no Typeform. Trazê-la para dentro do app fez com que as respostas caíssem no mesmo banco de dados que o resto dos dados dos usuários, e assim eu podia correlacionar “o que alguém disse na pesquisa” com “o que a pessoa fez de fato depois de admitida”.",
  "free-forever-grants": "Acessos gratuitos para sempre",
  "p-11":
    "Não foi um experimento de preço. Foi um agradecimento aos primeiros usuários, que deram feedback, ajudaram a revelar problemas técnicos desconhecidos e continuaram engajados apesar das arestas por aparar. O sistema de concessões era gratidão deliberada, codificada como um direito de acesso que persistiria mesmo depois que eu encerrasse o produto.",
  "drip-tips-onboarding-reminders": "Dicas automáticas + lembretes de onboarding",
  "p-12":
    "Celebração e continuidade. Cada dica partia do progresso que o usuário tinha feito, com um motivo para voltar e um lembrete de por que o próximo passo importava. Sem reengajamento agressivo, sem urgência fabricada. Mais perto do que eu teria escrito à mão se estivesse mandando e-mail para cada usuário beta individualmente.",
  "marketing-email-consent": "Consentimento para e-mails de marketing",
  "p-13":
    "Conformidade desde o primeiro dia. Links de descadastro com token assinados com JWT, preferências por tema, uma trilha de auditoria dos eventos de consentimento. Construí isso antes de qualquer e-mail de marketing ser enviado, porque nunca quis estar na posição de remendar a conformidade depois de uma campanha já ter saído.",
  "what-the-data-actually-showed": "O que os dados mostraram de fato",
  "p-14": "A infraestrutura funcionou. As métricas, não.",
  "p-15":
    "O topo do funil encheu como costumam encher as listas de espera movidas a LinkedIn, de um em um e de dois em dois:",
  "table-1": {
    caption: "O que os dados mostraram de fato: topo do funil",
    header: ["Topo do funil", "Quantidade"],
    rows: [
      ["Inscrições na lista de espera", "30"],
      ["Pesquisas respondidas", "14"],
    ],
  },
  "p-16":
    "Das trinta pessoas na lista de espera, dividi as admissões em duas coortes para aprender algo sobre a barreira do preço. Dez receberam contas sem nenhuma etapa de pagamento. Vinte receberam um caminho de assinatura da Stripe que exigia um cartão de crédito logo de início, em troca do plano beta: um teste grátis de 60 dias e depois US$ 48/ano (50% de desconto sobre o preço cheio de US$ 96/ano), com dois meses extras grátis no plano anual.",
  "table-2": {
    caption: "O que os dados mostraram de fato: ativação",
    header: ["Ativação", "Coorte A, sem pagamento (n=10)", "Coorte B, barreira da Stripe (n=20)"],
    rows: [
      ["Conta criada", "9", "2"],
      ["Onboarding concluído", "5", "0"],
      ["Ativos em 1 mês (4 ou mais registros semanais)", "3", "0"],
      ["Conversão paga", "n/a", "0"],
    ],
  },
  "p-17": "Duas leituras se sobrepõem.",
  "p-18":
    "A barreira do cartão de crédito foi um muro. Dezoito de vinte usuários nunca terminaram de criar a conta, e os dois que terminaram não passaram do onboarding. A oferta era generosa (teste grátis de 60 dias, US$ 48/ano com 50% de desconto sobre o preço cheio, mais dois meses grátis no anual), e não fez diferença. Pedir um cartão de crédito antes de o usuário ter feito qualquer coisa no produto é pedir que ele se comprometa antes de ter um motivo para isso.",
  "figure-1": {
    alt: "Funil da coorte B, 20 pessoas a quem se pediu um cartão: 2 criaram conta e nenhuma terminou a configuração.",
    description:
      "Funil da coorte B: 20 convidados da lista de espera, com uma assinatura da Stripe que exigia um cartão de crédito logo de início em troca do plano beta (US$ 48/ano com 50% de desconto sobre o preço cheio, teste grátis de 60 dias, mais dois meses grátis no anual). 2 de 20 criaram contas, 18 abandonaram no muro do cartão. 0 concluíram o onboarding. 0 ativos em um mês.",
  },
  "p-19":
    "A coorte gratuita revelou o sinal mais profundo. Sem o atrito do pagamento, o funil ainda se estreitou: metade desistiu no onboarding, sete de dez tinham parado de registrar na semana quatro. O hábito do registro diário não se formou na maior parte da coorte que articulou a dor com mais clareza, e esse é o mesmo desenho com que convivem os apps de exercícios e de emagrecimento: uma população que dá o nome certo à meta e não aparece com regularidade para fazer o trabalho. É o sinal em que <a3>o post-mortem</a3> se apoia.",
  "figure-2": {
    alt: "Funil da coorte A, 10 pessoas convidadas de graça: 9 contas, 5 configuradas, 3 ativas depois de um mês.",
    description:
      "Funil da coorte A: 10 convidados da lista de espera, sem exigência de cartão. 9 de 10 criaram conta, 5 de 10 concluíram o onboarding, 3 de 10 estavam ativos em um mês, com quatro semanas repetidas de registros.",
    caption:
      "Coorte A. Sem o atrito do pagamento, o funil ainda se estreitou: 9 de 10 criaram conta, 5 de 10 concluíram o onboarding, 3 de 10 ainda faziam registros toda semana na semana quatro. Mesmo de graça, o hábito não se formou na maior parte da coorte que apontou a dor com mais clareza.",
  },
  "p-20":
    "Camada por camada, o mesmo padrão aparece em todo lugar onde a infraestrutura deveria fazer o trabalho pesado:",
  "figure-3": {
    alt: "Tabela de cada camada de growth, para que servia e o que fez.",
    description:
      "Uma tabela-resumo por camada. Lista de espera: as inscrições chegaram, entraram na fila e foram admitidas em ondas, mas, dos admitidos, quase ninguém virou usuário pagante. Pesquisa: as respostas caíram no mesmo banco que os dados dos usuários, mas “o que disseram” raramente previu “o que fizeram”. Dicas automáticas: taxas de abertura na faixa normal, cliques aconteceram, mas as aberturas não viraram visitas de retorno. Indicações: códigos gerados, extensões para os dois lados creditadas, mas poucos códigos chegaram a ser enviados e menos ainda foram resgatados. Concessões: direitos de acesso gratuitos para sempre emitidos e mantidos, mas quem os recebeu não trouxe mais gente.",
    caption:
      "Todas as camadas funcionaram. Todas as camadas também falharam em produzir o resultado para o qual foram construídas.",
  },
  "p-21":
    "A instrumentação revela a conclusão com clareza, que é o que uma boa instrumentação deve fazer. A stack de growth fez o trabalho dela. O trabalho dela era medir, e a medida não foi a que eu queria.",
  "the-order-of-operations-was-wrong": "A ordem das operações estava errada",
  "p-22":
    "A cronologia do que foi lançado é a parte deste estudo de caso que eu mudaria se fosse fazer de novo.",
  "p-23":
    "Os recursos foram lançados mais ou menos nesta ordem, ao longo da segunda metade do projeto:",
  "list-2": [
    "Fim de janeiro: estrutura de indicações montada no recurso de cobrança da Stripe (nunca posta em operação)",
    "Fim de janeiro: sistema de consentimento para e-mails de marketing",
    "Início de fevereiro: sistema de dicas automáticas + e-mails de lembrete de onboarding",
    "Fim de março: migração dos acessos gratuitos para sempre",
    "Fim de março: pesquisa da lista de espera dentro do app, no lugar do Typeform anterior",
  ],
  "p-24":
    "Leia essa lista pensando no que cada peça deveria fazer, e a inversão fica visível. Construí cedo a estrutura de viralidade (indicações) e a conformidade (consentimento), depois a ativação (e-mails automáticos, lembretes), e lancei a pesquisa da lista de espera perto do fim: a peça que deveria ter vindo primeiro, para me dizer se valia a pena construir o resto, veio por último.",
  "p-25":
    "A ordem em que lancei reflete o que era fácil de construir em cada momento, não o que teria validado a demanda mais rápido. As indicações eram uma extensão natural do trabalho de cobrança com a Stripe, então vieram junto com a cobrança. A conformidade era um projeto limpo e independente. Os e-mails automáticos exigiam conteúdo e infraestrutura de agendamento, que levaram mais tempo para montar. A pesquisa da lista de espera veio tarde porque a versão no Typeform era boa o bastante para adiar a migração.",
  "p-26":
    "Uma ordem mais disciplinada teria começado pela ativação. Se os novos usuários não estavam voltando no segundo dia, nenhuma das outras camadas ia ajudar.",
  "figure-4": {
    alt: "Duas linhas do tempo: a ordem em que o trabalho de growth foi lançado e a ordem em que deveria ter sido.",
    description:
      "Duas linhas do tempo empilhadas. “O que lancei” traz fim de janeiro, viralidade (indicações, embutidas na Stripe); fim de janeiro, conformidade (consentimento de marketing, descadastro com JWT); início de fevereiro, ativação (dicas automáticas + empurrõezinhos no onboarding); fim de março, boa vontade (gratuito para sempre para os primeiros usuários); fim de março, funil (a pesquisa da lista de espera substituiu o Typeform). “O que eu lançaria da próxima vez” traz Semana 1, ativação (e-mails automáticos + lembretes); Semana 2, topo do funil (lista de espera + pesquisa); Semana 4, conformidade (antes de qualquer envio); Semana 6, viralidade (depois que a curva virar); Semana 8, boa vontade (para os primeiros usuários).",
    caption:
      "O que foi lançado e o que eu lançaria da próxima vez. A ordem da próxima vez põe a ativação em primeiro lugar; a viralidade só ganha sua vez depois que a curva vira sem ajuda.",
  },
  "what-i-would-do-differently": "O que eu faria diferente",
  "p-27":
    "Da próxima vez que eu construir um produto como este, não vou investir em infraestrutura de escala antes de verificar, de perto, que o produto atende às necessidades dos usuários e que o público inicial gera boca a boca orgânico sem a minha ajuda.",
  "p-28": "Na prática, isso significa:",
  "list-3": [
    "Conduzir os dez ou vinte primeiros usuários pelo produto manualmente, observando de perto, um a um, antes de construir qualquer sistema de e-mails automáticos",
    "Puxar a adoção semana a semana com essa atenção direta, até a curva virar sem que eu encoste nela",
    "Só então investir no maquinário de escala (e-mails automáticos, listas de espera, pesquisas e, depois que a curva virar, viralidade) que me permitiria sair de cena",
  ],
  "p-29":
    "Infraestrutura de growth é um multiplicador. Aplicada a zero demanda, produz zero crescimento; aplicada a um sinal real, rende juros compostos. Meu erro foi recorrer ao multiplicador antes de o sinal existir.",
  "p-30":
    "A versão mais limpa desta lição, a que eu daria a outro fundador que me perguntasse: <strong>meça primeiro com pessoas, depois com instrumentação.</strong> Chamadas de quinze minutos com a primeira coorte dizem mais em uma semana do que um sistema de e-mails automáticos diz em três meses. A instrumentação tem o seu lugar, mas não antes das chamadas.",
  "what-i-would-defend": "O que eu defenderia",
  "p-31": "O instinto de pôr a conformidade primeiro.",
  "p-32":
    "A maioria dos produtos constrói o sistema de marketing, roda uma campanha e só depois encaixa a gestão de consentimento, quando alguém nota a exigência legal ou quando aparece a reclamação de um usuário. Eu construí o sistema de consentimento antes do sistema de campanhas, com descadastro por token e preferências por tema prontos desde o primeiro e-mail de marketing que enviei. A trilha de auditoria dos eventos de consentimento me permitia provar, para qualquer assinante, quando ele tinha dado o consentimento e para quê.",
  "p-33":
    "Esse trabalho era invisível para os usuários (que é exatamente o que um trabalho de conformidade deve ser) e teria me poupado um problema difícil se o olllo tivesse chegado a uma escala em que começassem a surgir solicitações de titulares de dados. Também era barato de fazer no começo e caro de remendar depois. O instinto de construir a conformidade antes da necessidade é um que eu levaria para todo produto daqui em diante.",
  "figure-5": {
    alt: "Três peças de consentimento e conformidade que estavam prontas desde o primeiro dia.",
    description:
      "Três peças, prontas desde o primeiro dia. Links de descadastro assinados com JWT, com um token por destinatário e por tema na URL: um clique, uma revogação verificável, sem login nem IDs em texto puro. A Preferência de Marketing trata os temas como elementos de primeira classe, para que o usuário possa aceitar dicas de produto e recusar newsletters na mesma linha. O Evento de Consentimento de Marketing registra cada mudança como um evento imutável, somente de acréscimo, com data e hora e autoria.",
    caption:
      "As três primitivas de conformidade que estavam prontas antes do envio do primeiro e-mail de marketing. Cada uma foi barata de construir no primeiro dia e seria cara de remendar depois.",
  },
  "the-honest-takeaway": "A conclusão honesta",
  "p-34":
    "Infraestrutura de growth mede e amplifica. Ela não gera o hábito que está por baixo. A tentação de quem constrói sozinho é confundir o ato de construir maquinário de growth com o ato de crescer, porque o maquinário é concreto e visível, enquanto o hábito por baixo é abstrato e incômodo.",
  "figure-6": {
    alt: "Duas equações: crescimento é sinal vezes infraestrutura, e sinal zero dá zero.",
    description:
      "Duas equações lado a lado. À esquerda, “o que eu tinha”: sinal (nulo, 0) × infraestrutura (5) = crescimento (nulo, 0), com o rótulo “demanda fraca × cinco camadas de infraestrutura = sinal fraco, instrumentado com precisão.” À direita, “para que serve a infraestrutura”: sinal (4) × infraestrutura (5) = crescimento (20), com o rótulo “demanda real × as mesmas cinco camadas = juros compostos. Os e-mails automáticos trazem as pessoas de volta. As indicações alcançam gente nova. A boa vontade faz com que fiquem.” Abaixo: “Meça primeiro com pessoas, depois com instrumentação.”",
    caption:
      "Crescimento = sinal × infraestrutura. Multiplique cinco camadas por zero e o resultado ainda é zero, instrumentado com precisão.",
  },
  "p-35":
    "Eu senti essa tentação. Cada e-mail automático que lancei parecia progresso. Cada mecânica de indicação parecia tração. Cada resposta da pesquisa parecia sinal. Nada disso estava errado, e nada disso era o gargalo.",
  "p-36":
    "O gargalo estava mais acima. O post-mortem trata do que estava mais acima e do que isso me ensinou. Este estudo de caso é a instrumentação que revelou a conclusão. Sem a stack de growth, eu teria demorado mais para ler o sinal de demanda com precisão. Com a stack de growth, a leitura não deixou dúvida, e a decisão de parar ficou mais fácil de tomar.",
  "p-37": "Isso vale alguma coisa. Só não é o valor para o qual construí a stack.",
} satisfies typeof En.growthEngineeringExperiments;
