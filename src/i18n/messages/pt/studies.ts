import type * as En from "../en/studies";

// The study prose, translated. Same shape as the English extraction. Walkthrough captions
// and narration are prose and are translated; the recreated product screens stay in English.
export const studies = {
  internationalization: {
    title: "Internacionalização na Klaviyo",
    description:
      "Como uma iniciativa de sistema de design flagrou um produto antes de ele ser lançado quebrado em alemão, e as configurações, os formatos e o fluxo de tradução que surgiram dela.",
    role: "Estratégia de Design, Líder de Design, Design na prática, Líder de Pessoas, Responsável pela Iniciativa da Empresa (um de três)",
    timelineLabel: "Dezembro de 2022 a outubro de 2024",
    milestones: [
      "Início oficial e preparação do sistema de design para i18n",
      "Escolha de fornecedor, frameworks, ferramentas e contratações",
      "Apoio entre engenharias para o lançamento do francês",
      "Mais cinco idiomas: alemão, português, coreano, espanhol, italiano",
      "Clientes localizando para os seus próprios clientes",
    ],
    blocks: {
      overview: {
        heading: "Visão geral",
        body: [
          "O trabalho foi de uma primeira auditoria, em dezembro de 2022, a sete idiomas no ar em outubro de 2024.",
          [
            "Isso foi uma expectativa informal de ",
            { term: "i18n" },
            " dentro da empresa, até virar uma iniciativa oficial no quarto trimestre de 2023. Antecipando-se, a equipe de sistemas de design já tinha começado a alinhar o trabalho nos componentes à ",
            { term: "globalization" },
            ", para que, quando a iniciativa fosse oficializada, o produto não partisse do zero.",
          ],
          "Quando a iniciativa se tornou oficial, assumi a tarefa de definir o que internacionalização significaria para a equipe de design em particular: quais padrões precisavam mudar, quais diretrizes ainda não existiam e como o trabalho de design seria avaliado nesse aspecto daí em diante.",
        ],
      },
      "pre-ipo-audit": {
        heading: "Auditoria pré-IPO",
        body: [
          "Antes do IPO, a liderança queria uma linha de base clara de em que pé o produto estava. A auditoria foi ampliada para todas as superfícies públicas, em quatro frentes: desempenho (notas do Lighthouse), adoção do sistema de design, internacionalização e acessibilidade.",
          "Ela cobriu 175 páginas do app. Os sites de marketing e de suporte foram avaliados apenas em acessibilidade. A tabela abaixo tem o mesmo formato da original, com páginas e valores inventados.",
          "Publiquei os resultados em um painel. A internacionalização era uma das quatro frentes, e a auditoria mostrou o quanto do produto ainda supunha um só idioma e uma só localidade.",
          [
            "O restante deste estudo percorre o que saiu dela: as diretrizes que a equipe adotou (baseadas em regras reais e publicadas; experimente as demos abaixo), e as configurações e o fluxo de ",
            { term: "translation" },
            " de que o produto precisava para realmente agir sobre uma ",
            { term: "locale" },
            " escolhida.",
          ],
        ],
        midFigure:
          "Uma tabela de auditoria recriada com dez páginas inventadas. Cada linha mostra a proporção de componentes do sistema de design, o número de problemas de espaçamento da direita para a esquerda, se o texto em alemão era cortado, o número de problemas de acessibilidade e uma nota de desempenho.",
      },
      kickoff: {
        heading: "A primeira auditoria",
        body: [
          "Comecei só pelo produto. Troquei a interface para alemão com tradução automática e testei a experiência em primeira mão para identificar onde ela começava a quebrar.",
          "A auditoria revelou problemas de imediato. Botões cortados no meio da palavra. Menus suspensos embutidos em frases que ficavam perdidos quando a frase mudava de ordem. Números que mantinham a formatação dos EUA em qualquer localidade.",
        ],
      },
      "text-expansion-demo": {
        intro: [
          "A maior fonte isolada de bugs novos. Só o alemão pode ficar mais de 80% mais longo que o texto em inglês. Uma tradução cortada não só fica feia; ela pode dizer, em silêncio, outra coisa.",
        ],
        staticCaption:
          "O par de textos em inglês e alemão aparece em largura total, sem cortes, ao lado da tabela de faixas de expansão do W3C.",
      },
      "word-order-demo": {
        intro: [
          "Embutir um controle ativo dentro de uma frase pressupõe que a ordem das palavras nunca muda. Ela muda, o tempo todo, de um idioma para outro.",
        ],
        staticCaption:
          "A frase em inglês com o controle embutido aparece corretamente; o padrão corrigido é mostrado abaixo dela.",
      },
      "formatting-demo": {
        intro: [
          [
            "Números, percentuais e moedas não só se traduzem; eles se reformatam por ",
            { term: "locale" },
            ". Esta tabela é ao vivo: ela chama a API de formatação do seu próprio navegador, a mesma que o produto usa.",
          ],
        ],
        staticCaption:
          "A tabela mostra valores já formatados em inglês (en-US) para número, percentual, moeda e moeda compacta.",
      },
      "flags-demo": {
        intro: [
          "Uma bandeira representa um país. Nunca representou um idioma de forma confiável, e tratar os dois como intercambiáveis causa problemas reais.",
        ],
        staticCaption:
          "O exemplo com bandeiras de países e a lista de idiomas corrigida, só com texto, aparecem de forma estática.",
      },
      "design-work-intro": {
        heading: "Designs da fase 1",
        navLabel: "Designs da fase 1",
        body: [
          [
            "As diretrizes pegam problemas dentro de componentes individuais. A primeira construção estrutural foi o próprio modelo de ",
            { term: "locale" },
            ": onde fica a configuração de idioma e a quem ela se aplica. Dois níveis, um padrão da organização e uma exceção pessoal, cada um com uma prévia ao vivo antes de qualquer coisa ser salva.",
          ],
        ],
      },
      "org-settings-segment": {
        title: "Configurações da organização",
        steps: [
          {
            caption:
              "O idioma da empresa define o padrão para cada novo colega que entrar nesta conta.",
            narrationText:
              "O idioma da empresa define o padrão para cada novo colega que entrar nesta conta.",
          },
          {
            caption:
              "Mudá-lo para francês altera o que todo novo cadastro vê por padrão, não só este usuário.",
            narrationText:
              "Mudá-lo para francês altera o que todo novo cadastro vê por padrão, não só este usuário.",
          },
          {
            caption:
              "O formato da empresa é separado; ele controla como cada relatório exibe números, datas e moedas.",
            narrationText:
              "O formato da empresa é separado; ele controla como cada relatório exibe números, datas e moedas.",
          },
          {
            caption:
              "Definido como França, todos os relatórios da conta passam para as convenções de formatação do francês.",
            narrationText:
              "Definido como França, todos os relatórios da conta passam para as convenções de formatação do francês.",
          },
          {
            caption: "A prévia é atualizada na hora, antes de alguém confirmar a mudança.",
            narrationText: "A prévia é atualizada na hora, antes de alguém confirmar a mudança.",
          },
          {
            caption: "De novo, algo separado: para quais idiomas o conteúdo pode ser traduzido?",
            narrationText:
              "De novo, algo separado: para quais idiomas o conteúdo pode ser traduzido?",
          },
          {
            caption:
              "Francês e alemão estão selecionados aqui; são os únicos idiomas que o fluxo de e-mail vai oferecer mais adiante neste estudo.",
            narrationText:
              "Francês e alemão estão selecionados aqui; são os únicos idiomas que o fluxo de e-mail vai oferecer mais adiante neste estudo.",
          },
          {
            caption: "Salvar aplica todas as mudanças em toda a organização.",
            narrationText: "Salvar aplica todas as mudanças em toda a organização.",
          },
          {
            caption: "Salvo. A organização agora usa francês por padrão, formatado para a França.",
            narrationText:
              "Salvo. A organização agora usa francês por padrão, formatado para a França.",
          },
        ],
      },
      "personal-settings-segment": {
        title: "Configurações pessoais",
        steps: [
          {
            caption:
              "As configurações pessoais substituem o padrão da empresa, mas só para esta conta.",
            narrationText:
              "As configurações pessoais substituem o padrão da empresa, mas só para esta conta.",
          },
          {
            caption: "Este colega prefere alemão. Ninguém mais na equipe é afetado.",
            narrationText: "Este colega prefere alemão. Ninguém mais na equipe é afetado.",
          },
          {
            caption:
              "O formato pessoal segue a mesma exceção: convenções alemãs de data, número e moeda.",
            narrationText:
              "O formato pessoal segue a mesma exceção: convenções alemãs de data, número e moeda.",
          },
          {
            caption:
              "A prévia reflete a escolha pessoal, independente do padrão da organização definido há pouco.",
            narrationText:
              "A prévia reflete a escolha pessoal, independente do padrão da organização definido há pouco.",
          },
          {
            caption:
              "Salvo. Esta conta agora lê em alemão enquanto o resto da organização usa francês por padrão.",
            narrationText:
              "Salvo. Esta conta agora lê em alemão enquanto o resto da organização usa francês por padrão.",
          },
        ],
      },
      "phase-1-impact": {
        heading: "Impacto da fase 1",
        navLabel: "Impacto da fase 1",
        body: [
          [
            "O francês foi lançado primeiro, sozinho, no segundo trimestre de 2024, o primeiro idioma além do inglês que a plataforma já oferecera. Ele rodou direto sobre o modelo acima: um padrão da organização, exceções pessoais e uma formatação que seguia a ",
            { term: "locale" },
            " em vez do texto de origem.",
          ],
          "A resposta foi imediata. Na teleconferência de resultados do segundo trimestre de 2024, a Klaviyo apontou a França como o país de maior crescimento em novos negócios naquele trimestre e ligou a tendência ao lançamento em francês. No mesmo trimestre, o SMS chegou a mais países.",
        ],
        calloutFigure: "65%",
        calloutText:
          "de crescimento trimestre a trimestre em novos negócios da França no trimestre em que o produto em francês foi lançado.",
        calloutSource: "Teleconferência de resultados da Klaviyo, 2º tri de 2024",
      },
      "phase-2-designs": {
        heading: "Designs da fase 2",
        navLabel: "Designs da fase 2",
        body: [
          "Com o francês provado, o trabalho se expandiu em duas frentes. Mais cinco idiomas, alemão, português, coreano, espanhol e italiano, foram lançados juntos para chegar a sete em outubro de 2024.",
          [
            "O problema de design maior era a segunda frente: permitir que os clientes localizem o próprio conteúdo para os próprios públicos, e não só a interface do app em que trabalham. O caso mais claro é o e-mail, em que um profissional de marketing escreve uma campanha para uma lista multilíngue e precisa que cada ",
            { term: "translation" },
            " fique em sincronia com o original conforme ele muda. O fluxo abaixo percorre isso, da escolha dos idiomas até pegar uma tradução desatualizada.",
          ],
        ],
      },
      "email-flow": {
        heading: "Fluxo de tradução de e-mail",
      },
      impact: {
        heading: "Impacto geral",
        navLabel: "Impacto geral",
        body: [
          "A internacionalização foi lançada como uma base, não como um recurso, e os resultados se acumularam a partir daí.",
          [
            "A receita fora das Américas passou de cerca de 31% do total da Klaviyo antes do IPO para 35% em 2025. Em novembro de 2024, ",
            {
              href: "https://www.fool.com/earnings/call-transcripts/2024/11/07/klaviyo-kvyo-q3-2024-earnings-call-transcript/",
              text: "a CFO chamou os idiomas locais",
            },
            " de “uma chave importante para trazer mais empresas para a nossa plataforma”.",
          ],
          [
            "França, Alemanha e Espanha cresceram mais de 100% em novos negócios, na comparação anual, no ",
            {
              href: "https://finance.yahoo.com/news/klaviyo-inc-kvyo-q1-2025-072159084.html",
              text: "primeiro trimestre de 2025",
            },
            ". Esses resultados vieram depois da minha saída e são da empresa inteira.",
          ],
          "Sete idiomas estavam no ar em outubro de 2024. As equipes também eram novas: Sistemas de Design, Content Design e Internacionalização foram todas construídas do zero nesse período, junto com o sistema de design Ascent, onde moram as diretrizes acima.",
        ],
        calloutFigure: "~42%",
        calloutText:
          "de crescimento anual da receita internacional em 2025, acima do crescimento do negócio como um todo.",
        calloutSource: "Teleconferência de resultados da Klaviyo, 4º tri de 2025",
      },
    },
  },
  "app-shell": {
    title: "App Shell Evolution na Hi Marley",
    description:
      "Como uma plataforma de seguros presa a um acordeão conquistou um novo shell de aplicação, com uma barra de navegação recolhível e uma barra de detalhes reconstruída, sem quebrar a memória muscular de usuários corporativos.",
    role: "Líder de Design",
    timelineLabel: "3º tri de 2026",
    milestones: [
      "Framework de configurações e padronização da biblioteca de componentes",
      "Páginas de lista",
      "Design de threads",
      "Shell da aplicação",
    ],
    blocks: {
      overview: {
        heading: "Visão geral",
        body: [
          "O painel ao lado de cada sinistro era um acordeão, e cada nova capacidade tirava espaço dos próprios detalhes do sinistro. Redesenhei o shell da aplicação para que uma só plataforma pudesse receber agentes de IA, fluxos de trabalho e parceiros.",
          "O motivo da mudança não era visual. O shell antigo limitava até onde o produto podia crescer.",
          "Desenhei e especifiquei o shell, construí um protótipo em código de tudo e planejei o lançamento e a medição. Equipes de engenharia separadas o construíram.",
        ],
      },
      "context-strip": {
        staticDescription:
          "Uma sequência de quatro etapas, do 4º tri de 2025 ao 3º tri de 2026: configurações e padronização da biblioteca de componentes (duas bibliotecas legadas desativadas em favor de um único sistema de design), depois páginas de lista, depois design de threads e, por fim, o shell da aplicação, em uma ordem deliberada das áreas menos acessadas do app para as mais críticas, de modo que a abordagem fosse provada onde o risco era menor antes de chegar ao núcleo.",
      },
      "state-early-2025": {
        heading: "O estado da Hi Marley no início de 2025",
        navLabel: "Início de 2025",
        body: [
          "No início de 2025, o produto era uma plataforma de mensagens de sinistros em que peritos usavam SMS para conversar com os segurados, para reduzir ligações e melhorar a experiência do segurado com respostas mais rápidas.",
        ],
      },
      "shell-before": {
        caption: "O shell no início de 2025, telas reais de uma conta de demonstração interna.",
        staticDescription:
          "Cinco telas reais do shell da aplicação da Hi Marley como era no início de 2025, percorridas com os controles Voltar/Avançar: a caixa de entrada e a aba Detalhes; a aba Detalhes em modo de edição; a aba Gerenciar, com participantes e visibilidade do caso; a seção Mídia, com um único recado de voz e sua transcrição por IA; e o modal Criar caso, abrindo como diálogo sobre todo o shell. Nas cinco, o painel direito oferece só duas abas, Detalhes e Gerenciar, com todos os outros tipos de informação disputando o mesmo espaço.",
      },
      problem: {
        heading: "O problema: a limitação do acordeão",
        body: [
          [
            "O painel direito da caixa de entrada usava um acordeão. Cada nova capacidade que a plataforma queria ",
            {
              em: "(assistentes de IA, integrações com parceiros, fluxos de trabalho, recursos corporativos)",
            },
            " exigiria mais uma seção de acordeão, e cada acréscimo tirava espaço vertical dos dados. Em telas menores, os cabeçalhos podiam ocupar o painel inteiro e não deixar nada para os dados, sem alternativa.",
          ],
          "O acordeão era a necessidade principal, mas o shell também tinha acumulado dívida. O espaço reservado no topo e à esquerda de cada página era em grande parte ocioso.",
        ],
        list: [
          "Cerca de 10% da página é dedicada à navegação em 1800 × 1169, e essa proporção aumenta em telas menores.",
          "A maioria dos usuários tem só 2 ou 3 opções de navegação, o que deixa muito espaço sem uso.",
          "Chamadas para ação (CTAs) globais ficavam ao lado das específicas de cada caso.",
          "O logotipo parecia clicável, mas não fazia nada.",
          "Os ícones tinham saído de sincronia pelo app.",
          "Os rótulos não sobreviveriam à tradução conforme o produto avançava rumo ao Canadá.",
        ],
        subheading: "Problema secundário",
        midFigure:
          "Um retângulo esquemático da página com a barra superior e a barra lateral esquerda sombreadas, mostrando que a navegação consumia cerca de 10% da página, medida em 1800×1169.",
        sideFigure:
          "Uma ilustração com rótulos do painel direito antes: Detalhes e Gerenciar como as duas abas do shell, linhas reais de seção (FNOL, Mídia, Notas) empilhadas abaixo e uma faixa sombreada mostrando o espaço realmente disponível quando uma categoria é aberta: 62%, para 5 categorias. Um controle segmentado (exige JavaScript) permite aumentar o número de categorias para 7, 8 ou 9, e a parcela disponível cai a cada uma: 40%, 30%, 19%.",
      },
      "options-explored": {
        heading: "Opções exploradas",
        navLabel: "Opções exploradas",
        body: [],
      },
      "options-explored-figure": {
        staticDescription:
          "Três opções exploradas, cada uma com descrição, lista de prós, lista de contras, uma checagem contra cinco critérios de sucesso e um diagrama esquemático. Acordeão com rolagem: prós são familiar, mudança mínima de engenharia, todas as categorias visíveis; contras são expandir/recolher desloca o conteúdo, ações misturadas ao conteúdo; atende apenas a 'todas as categorias visíveis'. Botões de navegação vertical: prós são altura total do painel, sem deslocamento de layout, rótulos claros; contras são rótulos de texto competem com o conteúdo conforme as categorias crescem, sem lugar separado para ações; atende a 'sem deslocamento de layout', 'todas as categorias visíveis' e 'altura total do painel'. Menu suspenso no título: prós são interface mínima, escala para qualquer quantidade, um só controle para aprender; contras são esconde a lista completa de categorias, selos invisíveis até abrir; atende a 'sem deslocamento de layout', 'ações separadas', 'escala além de 20 categorias' e 'altura total do painel'. Nenhuma das três atendeu a todos os critérios.",
      },
      "design-handoff": {
        heading: "Handoff de design",
        navLabel: "Handoff de design",
        body: [
          "Foi um handoff de design completo: equipes de engenharia separadas construíram a maior parte do shell a partir de uma especificação escrita. O que segue é essa especificação: estrutura, estados e os tokens exatos com que a engenharia construiu. Como a acessibilidade é uma deficiência do app, foram incluídas descrições adicionais para orientar o código e garantir conformidade com a WCAG.",
        ],
      },
      "design-handoff-figure": {
        staticDescription:
          "Sete exportações reais da especificação do shell no sistema de design, percorridas com os controles Voltar/Avançar. Estrutura do painel de detalhes: a estrutura de marcos ARIA do painel, região com rótulo, título em região ativa, lista de abas vertical ligada a painéis ocultos/visíveis. Elementos do painel de detalhes: cada medida do cabeçalho e da lista de abas do painel vinculada a um token de design, além dos estados base/hover/ativo de um item da lista de abas. Navegação antes e depois: a antiga coluna de navegação à esquerda ao lado da nova barra lateral recolhível, com chamadas numeradas correspondentes até o menu de perfil e a sobreposição da Central de Recursos. Contêineres de navegação: as larguras recolhida e expandida da barra lateral, suas três zonas verticais (topo, centro e base) e o nome de classe de contêiner de cada uma. Zona superior: o logotipo, o botão de criar, o item de navegação e o grupo de navegação, cada um nos estados recolhido, expandido, hover e ativo, com marcação e notas de ARIA. Zona central: os seis estados do gatilho de recolher/expandir, além da marcação do botão por trás dele. Zona inferior: o alternador de som, o gatilho de ajuda e o gatilho do perfil de usuário, cada um nos estados recolhido e expandido com hover, além da marcação da navegação secundária.",
      },
      solution: {
        heading: "A solução",
        body: [],
      },
      "shell-after": {
        caption:
          "O novo shell, em uma tela real de uma conta de demonstração interna. O lançamento para todas as seguradoras é em janeiro de 2027.",
        staticDescription:
          "Uma tela real do novo shell da Hi Marley: a barra de navegação da aplicação à esquerda recolhida em ícones, uma caixa de entrada e uma thread de caso no centro e, à direita, uma faixa vertical de ícones das seções ao lado de um único painel Detalhes de altura total (Informações do cliente, Detalhes do caso e Detalhes do incidente), com espaço para respirar e uma área comum de ações na base.",
      },
      risk: {
        heading: "Gerenciando o risco",
        body: [
          "O difícil em uma mudança de shell não é o design; é entregá-la a usuários corporativos que decoraram onde fica cada coisa. Por isso, as mudanças foram classificadas pela ruptura da memória posicional: o custo cognitivo de mover algo que a mão do usuário já conhece.",
          "As mudanças de maior risco são realocar Criar caso e as ações do caso, porque as pessoas recorrem aos dois sem olhar.",
          "Para acompanhar de perto essas mudanças de maior risco, a medição no Pendo e no Datadog foi configurada antes do lançamento, comparando a análise anterior à mudança com as expectativas posteriores, de modo que uma regressão aparecesse na hora, e não depois que bastantes seguradoras tivessem reclamado.",
        ],
      },
      "risk-tiers": {
        staticDescription:
          "Três níveis de risco, classificados pela ruptura da memória posicional. Alto: realocações para as quais os usuários têm memória muscular (Criar caso e ações do caso), tratadas com cuidado e absorvidas por um lançamento apenas interno. Médio: consolidações que juntam áreas sem mover seus gatilhos. Baixo: trocas de componentes que mantêm o mesmo lugar e fluxo.",
      },
      outcome: {
        heading: "Resultado",
        body: [
          "A navegação passa de cerca de 10% da página para 2,5% quando recolhida. O novo shell será lançado para todas as seguradoras em janeiro de 2027, com uma chave que os administradores de cada seguradora podem desligar para voltar ao shell anterior.",
          "O shell nunca foi o objetivo em si; era o que estava entre a plataforma e a expansão: agentes de IA, fluxos de trabalho, parceiros da rede. Nada disso cabia dentro de um acordeão.",
          "A meta do lançamento é deliberadamente defensiva: nenhuma queda na velocidade nem no sucesso das tarefas dos usuários atuais durante a transição.",
          "Essa meta é um alvo, ainda não um resultado. Os dados de antes e depois virão do próprio lançamento.",
          "O primeiro passo já tem resultados. Um ano depois do lançamento das novas configurações, outros engenheiros tinham construído dois terços das páginas de configurações sobre o mesmo framework. Passar a caixa de entrada para a nova biblioteca de componentes reduziu o download inicial da aplicação de 449 KB para 335 KB, comprimidos.",
          "Apagar as bibliotecas antigas e o código antigo das configurações removeu cerca de 250 KB de código comprimido, mais de um décimo do código da aplicação. Isso fez parte de um ganho de velocidade maior: o download inicial caiu de 4,0 MB para 0,6 MB entre maio de 2025 e dezembro de 2026. As mudanças em fontes e bibliotecas de componentes responderam por cerca de 1,6 MB dessa queda, e o trabalho da engenharia no tempo de carregamento, pela maior parte do restante.",
          "No teste de Lighthouse da equipe em julho de 2025, o conteúdo principal da caixa de entrada carregou em 1,9 segundo, contra 5,4 antes. Isso veio do projeto da engenharia sobre o tempo de carregamento, que incluía enxugar a antiga biblioteca de componentes.",
        ],
      },
    },
  },
} satisfies typeof En.studies;

export const glossary = {
  i18n: {
    label: "internacionalização (i18n)",
    definition:
      "Projetar e construir um produto para que ele POSSA ser adaptado a diferentes idiomas e regiões sem mais trabalho de engenharia. A base, não a tradução em si.",
  },
  l10n: {
    label: "localização (l10n)",
    definition:
      "Adaptar um produto internacionalizado a uma localidade específica: traduzir textos, ajustar formatos e respeitar as convenções culturais daquele mercado.",
  },
  globalization: {
    label: "globalização",
    definition:
      "A capacidade mais ampla de operar em vários idiomas, moedas e regiões ao mesmo tempo. Internacionalização e localização são as duas metades que levam até ela.",
  },
  translation: {
    label: "tradução",
    definition:
      "Converter um texto escrito de um idioma para outro, com a maior precisão possível.",
  },
  locale: {
    label: "locale (localidade)",
    definition:
      "Uma combinação específica de idioma e região (por exemplo, fr-CA é o francês usado no Canadá). Idiomas e países não têm correspondência de um para um.",
  },
} satisfies typeof En.glossary;

export const study = {
  caseStudy: "Estudo de caso",
  company: "Empresa",
  role: "Função",
  timeline: "Linha do tempo",
  timelineLabel: "Linha do tempo do projeto",
  timelineRange: "{from} a {to}",
  seeItBreak: "Veja quebrar",
  textExpansion: "Expansão de texto",
  wordOrder: "Ordem das palavras",
  formatting: "Formatação",
  culturalElements: "Elementos culturais",
  needsScripting: "(a versão interativa exige JavaScript.)",
  screensNote: "As telas de produto neste estudo são mostradas em inglês.",
  player: {
    prev: "◁ Anterior",
    next: "Próximo ▷",
    pause: "❚❚ Pausar",
    play: "▷ Reproduzir passo a passo",
    restart: "↻ Reiniciar",
    stop: "◻ Parar",
    transcript: "Transcrição",
    stepThrough: "Passo a passo",
    playing: "Reproduzindo",
    paused: "Pausado",
    complete: "Concluído",
    interactive: "Interativo",
    live: "{status} (passo {n} de {total}): {caption}",
  },
} satisfies typeof En.study;
