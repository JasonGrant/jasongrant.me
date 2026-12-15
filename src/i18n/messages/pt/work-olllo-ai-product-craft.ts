import type * as En from "../en/work-olllo-ai-product-craft";

// AI Product Craft in Brazilian Portuguese. Machine translation of the English file.

export const aiProductCraft = {
  "ai-product-craft-when-the-user-is-in-the-moment":
    "O ofício do produto de IA: quando o usuário está imerso no momento",
  "p-1":
    "Como os modelos foram casados com as tarefas, como os agentes ganharam escopo por resultado e como a estrutura venceu o prompt em cada etapa. Um passeio pela configuração de modelos em quatro níveis, por uma especificação multiagente que substituiu outra que não funcionava e por um harness de avaliação que roda toda noite.",
  opening: "Abertura",
  "p-2":
    "O usuário está imerso no momento. Está digitando uma frase sobre uma reunião que acabou de terminar, dando nota à semana que acabou de ter ou pedindo ao assistente ajuda para se preparar para uma reunião 1:1 dali a quinze minutos. Toda chamada de IA tinha que caber dentro desse momento.",
  "p-3":
    "Três coisas escolheram o modelo que cuidava disso: velocidade, acerto na tarefa e custo. As duas primeiras são o motivo de este estudo de caso começar por orçamentos de latência e pelo encaixe entre nível e tarefa. A terceira foi um fator real em todas as decisões, nunca o principal. O custo é o motivo de o sistema não rodar o Opus em tudo; não é o motivo de nenhum modelo específico ter sido escolhido.",
  "p-4":
    "Escolha o nível errado e o usuário sente a demora. Escolha a fronteira errada para o agente e o assistente fala sem ouvir o usuário. Escolha o escopo errado e o assistente fala de si mesmo, e não do usuário. Este é o estudo de caso de como escolhi, descendo por três decisões: o nível, o agente e a linha entre o que o modelo pode decidir e o que o código faz.",
  "the-constraint-that-picked-the-model": "A restrição que escolheu o modelo",
  "p-5":
    "A configuração dos níveis de modelo fica em <code>packages/ai/lib/config/model-tiers.ts</code>. São quatro níveis, cada um com um modelo principal, um fallback, um timeout, um número de novas tentativas, uma temperatura, um teto de tokens e um teto de orçamento.",
  "p-6":
    "Leia da esquerda para a direita e a intenção do design fica clara. Cada nível se organiza em torno de um orçamento de latência (3, 5, 15 e 30 segundos, do primeiro ao quarto), porque é isso que o usuário sente primeiro. A temperatura sobe conforme a tarefa fica mais generativa. Os tetos de tokens crescem com o tamanho natural da tarefa. O custo cresce com o tamanho do modelo e com o modelo principal escolhido; os tetos de orçamento por requisição existem para que um loop descontrolado não leve o sistema à falência, não como a alavanca que decide qual modelo roda.",
  "p-7":
    "A detecção de dados pessoais roda no nível micro porque o usuário está no meio da frase e o modelo não pode se dar ao luxo de pensar por dois segundos. O chat de refinamento fica no nível equilibrado porque o assistente está em diálogo, o usuário lê as palavras conforme elas chegam por streaming, e meio segundo até o primeiro trecho já é bom o bastante. A conversa de reflexão roda no nível avançado porque é o uso mais profundo e mais generativo do sistema, e, quando ela começa, o usuário já se entregou ao momento.",
  "p-8":
    "Todo nível tem um modelo de fallback de outro provedor. Toda requisição passa pelo Vercel AI Gateway, que está com <code>enabled: true</code> em todo lugar, sem opção de desligar. O gateway oferece logs unificados, acompanhamento de custo por requisição e limite de requisições. Essa é a camada de observabilidade que torna possível todo o resto deste estudo de caso. Se você não consegue ver o que a sua IA está fazendo, não consegue melhorá-la.",
  "figure-1": {
    alt: "Gráfico dos quatro níveis de modelo, do micro ao avançado, comparados a quanto tempo uma pessoa espera.",
    description:
      "No topo, uma linha do tempo do orçamento de latência vai de 0s (o momento) a 30s (comprometido), com marcas em 3s, 5s, 15s e 30s. Abaixo dela, quatro níveis empilhados. Nível 01, micro (orçamento de 3s): Gemini 2.0 Flash Lite como principal, Claude Haiku 3.5 como fallback, t=0,1, 512 tokens, orçamento de US$ 0,005, 2 novas tentativas; cuida da detecção de dados pessoais enquanto o usuário está no meio da frase. Nível 02, rápido (5s): Claude Haiku 3.5 como principal, Gemini Flash Lite como fallback, t=0,2, 1.024 tokens, US$ 0,010, 3 novas tentativas; cuida dos auxílios em linha (etiquetar, classificar, encaminhar). Nível 03, equilibrado (15s): Claude Sonnet 4.5 como principal, Gemini 2.0 Flash como fallback, t=0,5, 4.096 tokens, US$ 0,100, 3 novas tentativas; cuida do chat de refinamento (diálogo em streaming). Nível 04, avançado (30s): Claude Sonnet 4.5 como principal, Claude Opus 4.5 como fallback, t=0,7, 8.192 tokens, US$ 0,500, 3 novas tentativas; cuida da conversa de reflexão (a mais profunda, a mais generativa). Na base, três colunas: Velocidade (o orçamento de latência vem na frente), Acerto (a temperatura sobe conforme a tarefa fica mais generativa; os tetos de tokens crescem com o tamanho natural), Custo (tetos de orçamento por requisição para que um loop descontrolado não leve o sistema à falência; nunca a alavanca que escolhe o modelo).",
  },
  "where-single-agent-got-stuck": "Onde o agente único travou",
  "p-9":
    "Na primeira versão da reflexão semanal, construí o que todo produto de IA constrói: um agente único com uma mensagem de sistema longa e bem escrita, uma lista de temas a cobrir e um teto rígido no total de perguntas. O prompt dizia ao agente como avançar pelos temas, o que cada um deveria cobrir, quando resumir, quando encerrar. Não funcionou.",
  "p-10":
    "O diagnóstico está em <code>specs/012-reflection-multi-agent/spec.md</code>. Os dados de produção registrados ali:",
  "quote-1": [
    "O tema Metas recebeu 14 perguntas (alvo: 2)",
    "Bem-estar recebeu 4 perguntas (alvo: 2)",
    "Engajamento recebeu 3 perguntas (alvo: 2)",
    "O agente às vezes declarava a conversa concluída enquanto ainda havia temas mal cobertos",
  ],
  "p-11":
    "A causa raiz, escrita com as minhas próprias palavras nessa mesma especificação, é a lição inteira desta seção:",
  "quote-2": [
    "Um único LLM não consegue acompanhar de forma confiável o estado de vários temas e impor limites rígidos só com prompt. O agente “esquece” as restrições conforme a conversa avança.",
  ],
  "p-12":
    "Prompts são desejos. Quanto mais longa a conversa, mais o desejo perde força. Uma reflexão que deveria ter feito doze perguntas sobre seis temas em três minutos estava fazendo vinte e uma, quatorze delas sobre metas, e largando os usuários no meio do caminho.",
  "figure-2": {
    alt: "Gráfico de barras de uma reflexão: o tema Metas ficou com 14 perguntas e três temas não receberam nenhuma.",
    description:
      "Contagem de perguntas tema a tema em uma única reflexão: Metas recebeu 14 perguntas contra um alvo de 2 (PASSOU DIRETO), Bem-estar recebeu 4 (ULTRAPASSOU), Engajamento recebeu 3 (ULTRAPASSOU), Carreira, Desempenho e Conquistas receberam 0 cada (PULADOS). Abaixo, três caixas de resumo: ALVO, 12 perguntas (2 para cada um dos seis temas); REAL, 21 perguntas (só três temas); TETO RÍGIDO, 15 no total (o agente ignorou). Causa raiz segundo a especificação 012: “Um único LLM não consegue acompanhar de forma confiável o estado de vários temas e impor limites rígidos só com prompt. O agente esquece as restrições conforme a conversa avança.”",
  },
  "p-13":
    "O erro que mais vejo no trabalho com produtos de IA é responder a esse tipo de falha com prompts melhores. Prompts mais longos. Prompts mais espertos. O erro também é meu; as primeiras iterações do prompt de reflexão ainda estão no histórico do git, cada uma mais longa que a anterior, tentando codificar as restrições com mais ênfase. Nenhuma delas mexeu o ponteiro além de certo ponto, porque o modelo nunca foi o lugar certo para codificar restrições rígidas.",
  "the-orchestrator-specialist-pattern": "O padrão orquestrador-especialista",
  "p-14":
    "A correção foi estrutural, não de prompt. A nova arquitetura, lançada como o recurso 012, substitui o agente monolítico por três camadas:",
  "list-1": [
    "Um agente de orquestração que controla o fluxo e impõe os limites com verificações rígidas de estado no código, não nos prompts",
    "Agentes por tema (Engajamento, Bem-estar, Carreira, Desempenho, Conquistas), cada um focado em um único domínio por 2 a 4 perguntas",
    "Uma heurística de tamanho da resposta que decide se continua ou faz a transição: continua se a resposta do usuário tiver menos de 20 palavras; caso contrário, faz a transição depois de 2 perguntas",
  ],
  "p-15":
    "O trabalho do orquestrador é a parte que o modelo não conseguia fazer de forma confiável: acompanhar o estado. Engajamento chegou ao mínimo? Algum tema passou do máximo? O total de perguntas está chegando perto do teto de 15? Agora isso são verificações programáticas, não pedidos no prompt. O orquestrador passa a conversa para o agente do próximo tema quando as verificações mandam.",
  "p-16":
    "Cada agente de tema é o que um gerente de engenharia chamaria de especialista: com escopo em um resultado focado, perito em chegar até ele, cego para todo o resto. Engajamento não sabe que Carreira existe. Carreira não sabe que Bem-estar existe. O orquestrador é a única peça que conhece o todo. Foi essa separação que manteve a conversa andando.",
  "figure-3": {
    alt: "Diagrama de um agente de orquestração que encaminha perguntas a um agente especialista por tema.",
    description:
      "No topo, um bloco Agente de Orquestração com o título “Máquina de estados, não um prompt” e quatro verificações de estado: se o mínimo do tema atual foi atingido, se o máximo de algum tema foi ultrapassado, se o total está chegando perto do teto de 15 perguntas, se a resposta do usuário tem > 20 palavras. O orquestrador passa a conversa aos agentes de tema e recebe sinais de conclusão. Abaixo, cinco agentes de tema em fila: Engajamento (equipe e empresa, mín. 2 / máx. 4), Bem-estar (os sentimentos moram aqui, mín. 2 / máx. 4, ESCOPO DOS SENTIMENTOS), Carreira (progresso nas metas, mín. 2 / máx. 4), Desempenho (resultados, mín. 2 / máx. 4), Conquistas (o que foi entregue, mín. 2 / máx. 4). Na base, dois cartões comparam as abordagens: V0 monolito (um agente, prompt longo, teto rígido em palavras; estado, escopo e fluxo, tudo codificado como desejos que o modelo esquece) e V1 orquestrador-especialista (cada agente perito em um tema, cego para o resto; o orquestrador é a única peça que conhece o todo).",
  },
  "p-17":
    "O mesmo padrão reapareceu na definição de metas, no refinamento de conquistas, em qualquer lugar onde a tentação original era “um prompt gigante que faz tudo”.",
  "what-the-model-wanted-to-talk-about": "Sobre o que o modelo queria falar",
  "p-18":
    "A coisa mais útil que aprendi sobre o ofício do produto de IA é que o modelo tem vieses que o prompt sozinho não consegue conter.",
  "p-19":
    "Na reflexão com agente único, mesmo com prompts explícitos que mandavam o agente gastar a maior parte das perguntas no trabalho e no impacto reais do usuário, a conversa sempre escorregava para os sentimentos. <em>Como você se sente em relação à sua semana? Como aquela reunião fez você se sentir? Como você se sente em relação a isso?</em> Não era o que os usuários queriam, não era o que o prompt pedia, e o sistema continuava fazendo mesmo assim.",
  "p-20": "Dizer ao modelo para parar não funcionou. Eu tentei. Várias vezes.",
  "p-21":
    "A correção não foi um prompt mais afiado. A correção foi o escopo. O agente de Bem-estar fala de sentimentos; é o trabalho dele. Os outros quatro agentes não podem. Desempenho pergunta sobre resultados. Carreira pergunta sobre o progresso nas metas declaradas. Engajamento pergunta sobre a conexão com a equipe e a empresa. Conquistas pergunta sobre o que foi entregue. Nenhum deles tem permissão para perguntar “como você se sente em relação a isso”, porque essa pergunta mora no escopo de outro agente, e o orquestrador passa a conversa adiante quando chega a hora.",
  "p-22":
    "A lição que se generaliza: quando o modelo quer fazer algo que o produto não quer, dê ao comportamento indesejado um escopo próprio e controle o acesso a ele. Dizer ao modelo “não faça X” é um desejo. Construir o sistema de modo que X seja estruturalmente indisponível fora do agente que cuida de X é lei.",
  "figure-4": {
    alt: "Comparação entre pedir que um agente se contenha e retirar as perguntas que ele não deve fazer.",
    description:
      "Duas abordagens lado a lado. Abordagem A · Mandar: um agente, instruído a parar, com quatro instruções riscadas (“não pergunte sobre sentimentos”, “foque no trabalho e no impacto”, “nada de ‘como você se sente’”, “fique nos resultados, não na emoção”); resultado: “Como você se sente em relação a isso?” perguntado mesmo assim, em todos os temas. Abordagem B · Dar escopo: cinco agentes, só Bem-estar é dono dos sentimentos (Como foi sentir isso?), os outros perguntam sobre equipe, metas, resultados, o que foi entregue; resultado: sentimentos só quando Bem-estar está em cena, estruturalmente indisponíveis no resto. Abaixo, o cartão da lição: DESEJO, dizer ao modelo “não faça X” → LEI, construir o sistema de modo que X não esteja disponível fora do agente que cuida de X.",
  },
  "the-reliability-layer": "A camada de confiabilidade",
  "p-23":
    "O harness de avaliação fica em <code>.github/workflows/ai-eval.yml</code>. Ele roda toda noite às 2h UTC e em todo PR que mexe em <code>packages/ai/**</code>, nos serviços de IA do pacote de banco de dados ou no próprio workflow de avaliação. O harness usa um golden set versionado, roda as avaliações com <code>pnpm --filter @repo/ai test:evals</code> e procura na saída, com grep, a string literal <code>REGRESSION DETECTED</code>. Qualquer regressão derruba o workflow e publica um comentário no PR. Uma falha noturna me chama pelo Slack.",
  "p-24":
    "Uma regressão específica que o harness tenha pegado, em três meses de operação: nenhuma. Vale a pena ser honesto sobre isso.",
  "p-25":
    "Não sei dizer se isso é porque minhas mudanças de prompt nunca foram ruins o bastante para disparar uma, porque o golden set não é amplo o bastante para pegar o desvio sutil que teria aparecido em escala, ou porque a disciplina de ter o harness moldou, desde o início, o meu jeito de pensar nas mudanças de prompt. As três são plausíveis.",
  "p-26":
    "O que o harness fez foi me deixar lançar mudanças de prompt com mais confiança, porque havia uma checagem executável entre mim e a produção. Valeu a pena construir essa confiança, mesmo que nada nunca tenha sido sinalizado. Em escala suficiente, uma regressão vai chegar. Quando chegar, a distância entre já ter um sistema de avaliação rodando e precisar construir um é a diferença entre uma correção de cinco minutos e uma de três semanas.",
  "p-27":
    "As outras peças de confiabilidade são menores, mas vale listá-las. Vercel AI Gateway na frente de toda requisição, para logs unificados, observabilidade e um ponto único para o limite de requisições. Upstash Redis para limitar também na camada de requisição, além do que o gateway resolve. Políticas de novas tentativas declaradas por nível, de duas a três tentativas, dependendo do nível. Timeouts de streaming que distinguem o tempo total da requisição, o tempo até o primeiro trecho e as travadas entre um trecho e outro. Nada disso é novidade; tudo isso é a infraestrutura sem graça que transforma uma demo em um produto.",
  "figure-5": {
    alt: "Diagrama do harness de avaliação noturno, dos dois gatilhos aos resultados.",
    description:
      "Dois gatilhos alimentam o harness de avaliação: um cron às 2:00 UTC toda noite (agendado, branch main) e um gatilho de pull request (no push, com paths-filter em packages/ai/** e ai-eval.yml). Os dois disparam o executor, pnpm --filter @repo/ai test:evals (versionado), que faz uma checagem de regressão com o golden set em três passos: (1) as entradas são prompts congelados e formatos esperados, (2) a execução faz chamadas reais ao modelo e grava logs do gateway, (3) o diff procura “REGRESSION DETECTED” no stdout com grep; o executor sai com código 1 se houver qualquer ocorrência. Dois cartões de resultado: PASSOU · 99% das execuções são silêncio (workflow verde, sem comentário, sem alerta; lançamento com confiança, com uma checagem executável antes da produção); REGRESSION DETECTED dispara dois canais (comentário automático no PR, alerta @here no Slack). Nota de rodapé: 0 regressões pegas em três meses; ou as mudanças não eram ruins o bastante, ou o golden set não é amplo o bastante, ou a disciplina de ter o harness moldou o meu jeito de fazer mudanças. As três são plausíveis.",
  },
  "what-id-take-into-another-product": "O que eu levaria para outro produto",
  "p-28":
    "A abstração dos níveis. Escolher um modelo por tarefa é a unidade de decisão errada; escolher um nível e atribuir tarefas a ele é a certa. O nível reúne o orçamento de latência, a filosofia de temperatura, a política de novas tentativas e os tetos de segurança em um único objeto, que o código mais adiante referencia pelo nome. Novo recurso de IA, nova atribuição de nível, zero decisões novas sobre timeouts ou fallbacks.",
  "p-29":
    "A divisão orquestrador-especialista para qualquer conversa que precise passar por fases estruturadas. Reflexão, definição de metas, preparação para avaliação de desempenho, qualquer coisa que tenha fases. O modelo não é bom em manter estado em contextos longos. O código é. Deixe cada um fazer aquilo em que é bom.",
  "p-30":
    "O harness de avaliação como item inegociável. Construir recursos de IA sem um harness de avaliação é lançar um produto cuja qualidade você não consegue medir. Até um golden set pequeno, com detecção de regressão no PR, basta para começar; a disciplina de rodá-lo faz o conjunto crescer com o tempo.",
  "p-31":
    "A observabilidade sem graça. AI Gateway, logs de requisições, acompanhamento de custo, limite de requisições. Nada disso parece ofício de produto de IA em um portfólio. Tudo isso é o que faz o produto de IA se comportar como produto, e não como demo.",
  "the-meta-point": "A questão de fundo",
  "p-32":
    "O trabalho com produtos de IA tem três camadas que costumam ser confundidas. Há a camada do modelo, em que a escolha é qual modelo, qual temperatura, qual orçamento. Há a camada de orquestração, em que a escolha é o que o modelo decide e o que o código decide. Há a camada de escopo, em que a escolha é sobre o que cada agente pode falar.",
  "p-33":
    "O erro que cometi no começo, e que vejo com frequência por aí, é tratar as três com prompts. Prompts melhores, prompts mais longos, prompts mais espertos. Nada disso funciona além de certo ponto, porque o modelo nunca foi o lugar certo para codificar restrições rígidas, definir máquinas de estados ou delimitar domínios.",
  "p-34":
    "A divisão certa do trabalho: o modelo decide a linguagem, o código decide o fluxo, o escopo decide o domínio. Quando essas três camadas estão separadas, os vieses do modelo deixam de ser problemas e passam a ser características que você leva em conta no projeto.",
  "figure-6": {
    alt: "Diagrama que divide a confiabilidade da IA em três camadas, cada uma com a sua ferramenta.",
    description:
      "Um cabeçalho contrasta O ERRO (tratar as três com prompts: melhores, mais longos, mais espertos) com A DIVISÃO CERTA (três camadas, três lugares, três ferramentas diferentes). Abaixo, três camadas empilhadas. Camada 01, camada do modelo (decide a Linguagem): qual modelo? qual temperatura? qual orçamento? Errado: escolher no palpite, trocar quando chegam reclamações de latência. Certo: o nível é dono do orçamento + temperatura + novas tentativas; a tarefa se encaixa no nível pela latência. Camada 02, camada de orquestração (decide o Fluxo): o que o modelo decide e o que o código decide? Errado: codificar o fluxo em um prompt longo e torcer para o agente lembrar. Certo: verificações de estado no código, passagens de bastão entre agentes focados. Camada 03, camada de escopo (decide o Domínio): sobre o que cada agente pode falar? Errado: dizer ao modelo o que não fazer, repetidamente. Certo: tornar o comportamento indesejado estruturalmente indisponível fora do seu escopo. Abaixo, uma faixa de resumo: o MODELO decide a Linguagem · o CÓDIGO decide o Fluxo · o ESCOPO decide o Domínio.",
  },
} satisfies typeof En.aiProductCraft;
