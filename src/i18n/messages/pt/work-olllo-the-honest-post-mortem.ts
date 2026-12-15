import type * as En from "../en/work-olllo-the-honest-post-mortem";

// The Honest Post-Mortem in Brazilian Portuguese. Machine translation of the English file.

export const theHonestPostMortem = {
  "i-shipped-a-real-problem-and-nobody-showed-up": "Lancei um problema real e ninguém apareceu",
  "p-1":
    "Um post-mortem do olllo, uma ferramenta de avaliação de desempenho e registro de conquistas que construí sozinho ao longo de quatro meses e encerrei em março de 2026.",
  "figure-1": {
    alt: "Gráfico de linha com a retenção da coorte A caindo semana a semana.",
    description:
      "Curva de retenção da coorte A. A semana zero começa em 90% e cai para 50% na semana um (um abismo de 40 pontos, anotado em coral); depois vêm 40% na semana dois, 30% na semana três e uma cauda plana em 30% (três de dez) até a semana quatro.",
  },
  opening: "Abertura",
  "p-2":
    "As pessoas me diziam que era um problema real. Em todas as conversas. Avaliações de desempenho que pareciam arbitrárias. Reuniões 1:1 que não revelavam nada. O pânico das 9 da noite de quem tenta reconstruir seis meses de trabalho na véspera de entregar a autoavaliação.",
  "p-3":
    "Construí o olllo para resolver isso. Ele funciona. Quem experimentou disse que funciona. Mesmo sem a barreira do preço, quase ninguém apareceu para usá-lo com constância.",
  "p-4":
    "Esta é a parte do estudo de caso em que eu deveria ter uma resposta limpa para o porquê. Não tenho. O que tenho é um conjunto de sinais que li corretamente, um conjunto que relativizei e uma decisão, tomada em março de 2026, de parar de construir e começar a escrever sobre o que aprendi.",
  "p-5":
    "O paralelo mais próximo é o app de exercícios ou de emagrecimento. As pessoas articulam a meta com clareza. Vão dizer a você, com toda a seriedade, que saúde é importante. Vão se cadastrar. Não vão, em números que sustentem um negócio, aparecer para fazer o trabalho. O olllo vivia nessa categoria, e os sinais estavam lá nos dados antes de eu me permitir lê-los.",
  "the-bet": "A aposta",
  "p-6":
    "A hipótese era simples. Se você não consegue se lembrar do seu trabalho, não consegue defendê-lo, e sua carreira rende mais devagar do que seu esforço merece. O roteiro que escrevi para o primeiro vídeo do YouTube defende isso com clareza: dá nome ao viés de recência, cita Kahneman e enquadra o problema como memória, não como motivação. Eu acreditava nisso quando escrevi. Ainda acredito.",
  "p-7":
    "A aposta sobre o usuário era que um registro diário com pouco atrito, reforçado por uma reflexão semanal e por resumos trimestrais, se acumularia em um dossiê que tornaria avaliações, reuniões 1:1 e conversas sobre remuneração muito menos estressantes.",
  "p-8":
    "A aposta de negócio era mais estreita: que gente suficiente sentisse essa dor com força suficiente para pagar cerca de US$ 8/mês em um plano anual (US$ 96/ano antes do desconto do beta) por uma ferramenta que substituísse o app de notas ou o Google Doc improvisado que já administravam mal.",
  "p-9":
    "A primeira aposta acertou na dor e errou no comportamento. O registro diário só rende se você aparece todo dia, e a retenção da coorte A diz que, quase sempre, você não aparece. A segunda aposta se apoiava na primeira, e as duas caíram juntas.",
  "what-i-built": "O que construí",
  "p-10":
    "Quatro meses de trabalho solo. Os detalhes completos da arquitetura estão em <a1>Arquitetura solo</a1>; a versão curta:",
  "list-1": [
    "Um app web em Next.js 16 com onboarding, reflexões, metas e registro de conquistas",
    "Um app mobile em React Native com captura por voz, que transcreve o áudio e extrai entradas estruturadas no formato STAR",
    "Um PWA para a superfície entre os dois",
    "Um fluxo de reflexão multiagente que usa Claude Sonnet e Haiku em chamadas divididas por níveis",
    "A infraestrutura que a maioria dos produtos solo pula: limite de requisições, feature flags, autenticação de e-mail, gestão de consentimento, loops de indicação, lista de espera, acessos gratuitos para sempre (a história completa da stack de growth está em <a2>Growth engineering</a2>)",
  ],
  "p-11":
    "Foram 38 branches de recursos numeradas e lançadas, cada uma obrigada a passar por um fluxo do speckit que exigia especificação, esclarecimentos, plano, tarefas e uma rodada de análise antes da implementação. A história da disciplina está em <a3>Cultura como código</a3>.",
  "p-12": "A coisa funcionou. Isso não está em discussão.",
  "what-14-people-said-they-wanted": "O que 14 pessoas disseram querer",
  "p-13":
    "A lista de espera tinha 30 pessoas. Quatorze responderam à pesquisa, e o padrão das respostas era consistente o bastante para que eu devesse ter tirado dele mais significado do que tirei.",
  "p-14":
    "O respondente mais comum era um contribuidor individual sênior em uma grande empresa: engenheiros e designers de nível staff, mais uma faixa de pessoas em transição de carreira. Dois terços souberam do olllo pelo LinkedIn ou por indicação direta; quase ninguém chegou por uma busca ou por um canal de conteúdo que eu não tivesse semeado pessoalmente.",
  "p-15":
    "A dor que apontaram era real e foi articulada com clareza: avaliações de desempenho, entrevistas e atualizações de currículo, planejamento semanal e aquele momento recorrente de síndrome do impostor, “no que é que eu andei trabalhando, afinal?”. Seis respondentes citaram especificamente as avaliações. Sete citaram entrevistas. Em todos os níveis de cargo, o padrão se manteve.",
  "p-16":
    "O que disseram que queriam ver construído era um registro limpo de conquistas que pudessem consultar depois, uma história de carreira pronta para uma promoção e perguntas de reflexão semanal que revelassem padrões. O acompanhamento de metas e um “registrar uma conquista” de trinta segundos tiveram notas altas. Nas quatro notas de interesse por recurso, nenhum recurso dominou sozinho: os respondentes queriam o conjunto inteiro, não um pedaço dele.",
  "p-17":
    "A resposta deles sobre o que os impediria é a seção em torno da qual este post-mortem gira. Os principais obstáculos, em ordem: <em>esforço demais para registrar as coisas</em>, <em>não quero mais uma ferramenta para manter</em>, <em>não sei bem o que escrever</em>, <em>eu não me lembraria de voltar</em>. Preocupações com privacidade, espalhadas pelo meio. <strong>O preço não estava entre os principais obstáculos. O hábito e a inércia estavam.</strong> Isso deveria ter soado mais alto para mim do que soou.",
  "figure-2": {
    alt: "Gráfico de barras com os sete obstáculos que as pessoas citaram na pesquisa.",
    description:
      "Gráfico de barras horizontais com os sete obstáculos da pesquisa, marcados como HÁBITO, OUTRO ou PREÇO. Esforço demais para registrar as coisas, 10 de 14 (HÁBITO). Não quero mais uma ferramenta para manter, 8 de 14 (HÁBITO). Não sei bem o que escrever, 7 de 14 (HÁBITO). Eu não me lembraria de voltar, 7 de 14 (HÁBITO). Preocupações com privacidade, 4 de 14 (OUTRO). Não sei se confiaria na IA, 3 de 14 (OUTRO). Preço, 2 de 14 (PREÇO). Abaixo, três cartões de destaque: os obstáculos de hábito ocupam as quatro primeiras posições (nenhum sobre custo), o preço ficou em último de sete (retirar a barreira do preço não mudou a forma da curva) e o padrão se lê como vitamina, não como analgésico: as pessoas articularam a dor, mas não a disposição de fazer o trabalho.",
  },
  "p-18":
    "As respostas à pergunta da varinha mágica, parafraseadas: <em>“Identificar um caminho de carreira e me preparar para o sucesso.” “Me manter engajado com a própria ferramenta; muitas vezes as coisas em que quero trabalhar vão morrendo aos poucos.” “Me empurrar para criar o hábito.” “Me ajudar a organizar minha energia para o maior impacto, para mim, não para a minha empresa.”</em> Lidos em conjunto, esses desejos descrevem mais um produto de coaching do que um produto de registro. O olllo era um produto de registro.",
  "p-19":
    "A pesquisa foi uma leitura clara e útil. As prioridades de recursos estavam visíveis. O sinal de disposição para se engajar também, e era mais fraco do que eu me permiti ver na época.",
  "the-signals-i-saw-clearly": "Os sinais que vi com clareza",
  "p-20": "Os números, em março de 2026:",
  "figure-3": {
    alt: "Funil: 30 inscrições na lista de espera, 14 pesquisas, 11 contas, 5 configuradas, 3 ativas e nenhuma paga.",
    description:
      "Funil das duas coortes somadas, em seis etapas. Etapa um, inscrições na lista de espera: 30 de 30 (topo do funil). Etapa dois, pesquisas respondidas: 14 de 30 (47% mantidos). Etapa três, conta criada: 11 de 30 (37% mantidos). Etapa quatro, onboarding concluído: 5 de 30 (45% mantidos). Etapa cinco, ativos na semana quatro: 3 de 30 (60% mantidos). Etapa seis, conversão paga: 0 de 30 (0% mantidos). Abaixo, três cartões de destaque enquadram o funil como topo do funil, de 30 para 14 (forte, vindo de uma rede pessoal), ativação, de 11 para 5 (metade das contas nunca chegou ao valor), e hábito, de 5 para 3 (sete de dez tinham parado de registrar na semana quatro).",
  },
  "table-1": {
    caption: "Os sinais que vi com clareza",
    header: ["Métrica", "Valor"],
    rows: [
      ["Inscrições na lista de espera", "30"],
      ["Pesquisas respondidas", "14 (47%)"],
      [
        "Coorte A, convidada (sem pagamento, n=10): conta criada → onboarding concluído → ativa em 1 mês",
        "9 / 5 / 3",
      ],
      [
        "Coorte B, convidada (barreira da Stripe, n=20): conta criada → onboarding concluído → ativa em 1 mês",
        "2 / 0 / 0",
      ],
      ["Conversões pagas", "0"],
    ],
  },
  "figure-4": {
    alt: "Dois funis lado a lado: a coorte gratuita e a coorte a quem se pediu um cartão.",
    description:
      "Funis das coortes lado a lado. À esquerda, a coorte A (sem a barreira do preço, n=10): convidados 10, conta criada 9, onboarding concluído 5, ativos em um mês 3, pagantes 0. À direita, a coorte B (barreira da Stripe, beta a US$ 48/ano, n=20): convidados 20, conta criada 2, onboarding concluído 0, ativos em um mês 0, pagantes 0. O cartão do rodapé enquadra a leitura: queda de 90% no campo do cartão de crédito na coorte B, queda de 70% até a semana quatro na coorte A. O preço foi a falha visível. O compromisso foi a mais profunda.",
  },
  "p-21":
    "A divisão entre as coortes foi o experimento natural, e o funil da coorte B (dezoito de vinte usuários desistindo no campo do cartão de crédito, e os dois que informaram um cartão sem nunca terminar o onboarding) é a resposta legível para “as pessoas vão pagar por isso?”. <a4>Growth engineering</a4> cobre em detalhe o desenho das coortes e a instrumentação. A versão que importa para o post-mortem: mesmo sem a barreira do preço, metade da coorte A concluiu o onboarding e três de dez ainda faziam registros toda semana um mês depois. Esse número é um sinal real de product-market fit em uma amostra minúscula, e não um número sobre o qual algum produto consiga construir um negócio.",
  "figure-5": {
    alt: "O cartão de preço do beta ao lado de notas sobre o compromisso que ele pedia às pessoas.",
    description:
      "Composição em duas colunas. À esquerda, o cartão de preço do beta Starter: “Tudo de que você precisa para acompanhar sua carreira e fazê-la crescer.” US$ 96/ano riscado, US$ 48/ano como preço do beta. Teste grátis de 60 dias, 50% de desconto por 12 meses, 2 meses grátis no plano anual. Lista de recursos: conquistas ilimitadas, acompanhamento de metas de carreira, reflexões semanais com IA, geração de histórias STAR, exportação dos seus dados a qualquer momento, suporte prioritário por e-mail. Abaixo, uma etiqueta coral diz “18 / 20 desistiram aqui”. CTA: Entrar na lista de espera. À direita, três painéis empilhados: “O que era preciso para se comprometer” (teste grátis de 60 dias antes de qualquer cobrança, 50% de desconto sobre o preço cheio garantido por um ano, dois meses extras grátis no anual, cancelamento a qualquer momento), “A leitura”, em coral (o muro não era o preço, era o compromisso), e “Barreira da Stripe · Resultado” (2 cartões informados, 0 onboardings concluídos, 0 pagantes).",
  },
  "figure-6": {
    alt: "Gráfico de linhas com a retenção dos cadastros de cada semana.",
    description:
      "Curva de retenção por coorte semanal de cadastro. Cinco linhas, Semana 1 do beta (16 de dezembro, 20%), Semana 2 (23 de dezembro, 18%), Semana 3 (13 de janeiro, 20%), Semana 4 (27 de janeiro, 20%) e Semana 5 (17 de fevereiro, 22%), acompanham o uso ativo nas semanas seguintes. As cinco linhas começam em 100% na semana zero, se separam nas semanas um e dois conforme as mudanças no onboarding alteram o número inicial e depois convergem em uma faixa sombreada de “convergência” na semana três. Na semana quatro, todas as coortes caem em um intervalo estreito em torno de um piso de 22% nas cinco coortes.",
  },
  "p-22":
    "Lido sem desviar os olhos, esse funil diz: um topo de funil forte, vindo de uma rede pessoal; um muro na barreira do cartão de crédito; e, quando a barreira é retirada, um engajamento tão ralo que sete das dez pessoas da coorte gratuita tinham parado de registrar na semana quatro. Zero conversões pagas nos dois caminhos. O preço foi a falha visível. O hábito foi a mais profunda.",
  "p-23":
    "O sinal qualitativo foi consistente. Eu o anotei em um recado para mim mesmo: <em>“As pessoas reconhecem que acompanhar as conquistas e se preparar para reuniões 1:1 e avaliações é uma dor, mas não parecem dispostas a investir nisso.”</em> Essa frase é o post-mortem inteiro em miniatura. Reconhecimento sem investimento é a própria definição de vitamina, não de analgésico: é o padrão do app de treino, o padrão do app de emagrecimento, o padrão do app de controle de alimentação. As pessoas articulam a meta, se cadastram para alcançá-la e não aparecem com regularidade para fazer o trabalho. Escrevi a frase e continuei construindo.",
  "the-signals-i-explained-away": "Os sinais que relativizei",
  "p-24": "Esta é a seção que importa.",
  "p-25":
    "A métrica com que eu ficava me tranquilizando era a própria pesquisa. Quatorze pessoas responderam a quatorze perguntas com cuidado; não eram respostas descartáveis de gente com um interesse casual. A profundidade e a especificidade pareciam sinal. O erro foi tratar uma dor bem articulada como vizinha da disposição de aparecer. São coisas diferentes, e a pesquisa já tinha me dito isso. Em <em>o que impediria você de usar o olllo regularmente</em>, as principais respostas eram obstáculos de hábito, não de preço: esforço demais, mais uma ferramenta para manter, não se lembrariam de voltar. Uma ferramenta que acrescenta um pedido de registro diário não resolve nada disso por ser gratuita; ela piora.",
  "p-26":
    "O padrão está visível no histórico do git. Toda vez que os números vinham fracos, eu acrescentava um recurso. Captura por voz. Reflexão multiagente. Resumos mais inteligentes. Loops de indicação. Cada um era defensável isoladamente, e cada um era um jeito de não encarar a taxa de base que a pesquisa já tinha traçado: as pessoas que articulavam essa dor com mais clareza também estavam articulando, na mesma pesquisa, por que não apareceriam todo dia para resolvê-la.",
  "figure-7": {
    alt: "Linha do tempo de dezembro de 2025 a março de 2026 com os momentos em que dava para ter decidido.",
    description:
      "Linha do tempo horizontal de dezembro de 2025 a março de 2026, com um gráfico de barras “Recursos lançados por semana” acima do eixo e cinco marcadores numerados abaixo. Marcador 1 (S05, DAVA PARA TER DECIDIDO, em coral): primeiro momento em que o sinal de retenção ficou legível, com o onboarding da coorte A concluído e a queda da semana dois visível. Marcador 2 (S09, CONTINUEI CONSTRUINDO): captura por voz lançada. Marcador 3 (S12, CONTINUEI CONSTRUINDO): reflexão multiagente. Marcador 4 (S14, CONTINUEI CONSTRUINDO): loops de indicação. Marcador 5 (S17, DECIDI DE FATO): encerramento, março de 2026. Uma faixa hachurada em coral com o rótulo “O INTERVALO · 12 SEMANAS” vai do marcador 1 ao marcador 5. Abaixo, três cartões de resumo enquadram a Semana 5 (o sinal já era legível aqui), as 12 semanas (captura por voz, reflexão multiagente, loops de indicação, cada um defensável isoladamente) e a Semana 17 (tirar da tomada um produto em que ainda acredito, porque o mercado não acredita).",
  },
  "p-27":
    "Existe uma versão deste produto que teria funcionado. Ela provavelmente não inclui captura por voz. Provavelmente inclui uma conversa que não tive vezes suficientes: <em>“Você pagaria US$ X hoje, antes de eu construir uma única tela?”</em> Essa conversa não custa nada e teria me dito em poucas semanas o que precisei de quatro meses e de um experimento com coortes para confirmar.",
  "what-id-do-differently": "O que eu faria diferente",
  "p-28":
    "Testar o hábito antes da ferramenta. Uma coorte de dez pessoas, com chamadas semanais de quinze minutos e o pedido de registrar três conquistas até o fim da primeira semana usando só um app de notas. Se o hábito não se forma em dez pessoas que toparam uma chamada, não vai se formar em dez mil que nunca vão topar. Esse é o experimento que não custa nada, leva duas semanas e diz a você se vale a pena construir o resto.",
  "p-29":
    "Vender antes de construir. Uma landing page, um checkout da Stripe, a promessa de devolver o dinheiro se eu não lançar em 60 dias. Se 30 pessoas pagam, existe demanda. Se 3 pessoas pagam, fico sabendo antes de escrever uma linha de código. Eu tinha toda a infraestrutura para rodar esse teste e o rodei tarde demais.",
  "p-30":
    "Um ICP mais estreito. Não “profissionais do conhecimento que passam por avaliação de desempenho”. Isso é quase todo mundo. Algo como “engenheiros seniores em empresas com dossiê formal de promoção, se preparando ativamente para um ciclo nos próximos 90 dias”. A urgência é o filtro que separa analgésico de vitamina, e passei tempo demais recrutando usuários beta que tinham o problema em tese, e não o problema neste trimestre.",
  "p-31":
    "Importar em vez de pedir hábito. O hábito do registro diário é o maior pedido do produto e o que mais mata a conversão. Uma versão que lê os sinais que já existem no Slack, no e-mail e no calendário e já entrega o dossiê preenchido eliminaria a partida a frio. O hábito pode vir depois que o valor estiver óbvio, não antes.",
  "p-32":
    "Um experimento de disposição de pagar no primeiro mês, não no quarto. O mais difícil de esquecer quando se constrói sozinho é o custo afundado de um produto que funciona. Faça a pergunta incômoda sobre preço enquanto o produto ainda é barato de matar.",
  "p-33":
    "Um único evento de ativação para otimizar, não um funil. Não “usaram na primeira semana”. Algo mais preciso, como “entraram em uma reunião 1:1 de verdade com anotações que esta ferramenta gerou”. Todo o resto é proxy.",
  "p-34":
    "Medir primeiro com pessoas, depois com instrumentação. Chamadas de quinze minutos com os dez ou vinte primeiros usuários dizem mais em uma semana do que um sistema de e-mails automáticos diz em três meses. A stack de growth acabaria revelando a fraqueza da demanda; as chamadas a teriam revelado na segunda semana. A versão completa desta lição está em <a5>Growth engineering</a5>.",
  "what-id-still-do-the-same": "O que eu faria igual",
  "p-35":
    "O enquadramento do problema. Reformulá-lo em torno da memória e da lembrança ainda se sustenta. Os três roteiros de vídeo continuam soando como raciocínio de produto afiado, e eu os usaria para abrir qualquer pitch futuro na área de desenvolvimento de carreira.",
  "p-36":
    "Lançar sozinho com disciplina de equipe. O Speckit, o arquivo de constituição, as verificações de merge. Eles me mantiveram longe da armadilha clássica de quem trabalha sozinho: um escopo que não para de crescer, disfarçado de progresso. Detalhes em <a6>Cultura como código</a6>.",
  "p-37":
    "Estratégia de modelos em níveis, escolhidos primeiro pela latência. Haiku para classificação rápida, Sonnet para raciocínio interativo, nada de um único nível como martelo para todo prego. A UX continuou ágil nos trinta e oito recursos (e a conta mensal de IA ficou dentro do razoável como efeito colateral, mas não foi isso que escolheu o modelo). Detalhes em <a7>O ofício do produto de IA</a7>.",
  "p-38":
    "Apostar no encerramento. A decisão de parar é o julgamento em que mais confio. Tirar da tomada um produto em que ainda acredito, porque o mercado não acredita, é a habilidade que mais quero que este portfólio demonstre.",
  "what-im-taking-with-me": "O que levo comigo",
  "p-39":
    "Uma base de código cujo autor eu contrataria. Um conjunto de decisões de produto que consigo defender em detalhe. Uma leitura mais afiada da distância entre “problema interessante” e “produto viável”.",
  "p-40":
    "Se você está lendo isto como um sinal para contratação: o que quero que você note não é que o olllo foi lançado. É que ele parou.",
} satisfies typeof En.theHonestPostMortem;
