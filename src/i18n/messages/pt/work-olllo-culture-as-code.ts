import type * as En from "../en/work-olllo-culture-as-code";

// Culture as Code in Brazilian Portuguese. Machine translation of the English file.

export const cultureAsCode = {
  "culture-as-code-speckit-and-enforcement": "Cultura como código: Speckit e fiscalização",
  "p-1":
    "Como construí as proteções de que uma equipe de dez precisaria, para uma equipe de um, e por que essa acabou sendo a decisão que mais rendeu em quatro meses lançando sozinho.",
  "figure-1": {
    alt: "Diagrama em dois painéis com as regras declaradas e as verificações que as fazem cumprir.",
    description:
      "Diagrama em dois painéis. Painel de cima, com o rótulo .specify/memory/constitution.md (v1.7.0): “A Constituição: sete princípios inegociáveis”, em uma grade de sete cartões numerados de 01 a 07: Estratégia de testes (1.0.0), Internacionalização (1.1.0), Organização de componentes (1.2.0), Planejamento de testes (1.3.0), Migrações de banco de dados (1.4.0), Portabilidade e exclusão de dados (1.5.0, com destaque em coral), Manutenção do changelog (1.6.0). Painel de baixo, com o rótulo speckit · fluxo de seis etapas: “O fluxo: seis etapas, em ordem”, em uma grade 2×3 de cartões de etapa: specify (recurso → spec.md), clarify (3–5 perguntas → spec.md), plan (→ plan.md), tasks (→ tasks.md), analyze (checagem de consistência), implement (→ código · testes locais).",
  },
  opening: "Abertura",
  "p-2":
    "O manual das startups é mais velho que o software. Ande rápido no começo. Lance no improviso. Conserte depois. A IA não mudou esse conselho; o que a IA mudou é que o improviso já não é o preço da velocidade.",
  "p-3":
    "Hoje dá para lançar a base de código de que um arquiteto de sistemas sênior teria orgulho mais ou menos no tempo que antes se levava para lançar o MVP feito na gambiarra. O porém é que a IA não dá a você a disciplina para fazer isso. Ela só tira a desculpa para não fazer. Você ainda precisa saber como é um trabalho excelente e precisa se recusar a pular as partes que ainda não consegue ver.",
  "p-4":
    "Este é o estudo de caso de como essa recusa funciona na prática. Quatro meses lançando sozinho, 38 recursos numerados, uma constituição que cresceu do jeito que todo documento de política honesto cresce: cada princípio acrescentado no dia seguinte àquele em que aprendi por que ele deveria ter existido.",
  "the-problem": "O problema",
  "p-5":
    "Lançar sozinho dá errado de formas previsíveis, e programar com ajuda de IA multiplica todas elas.",
  "p-6":
    "Decisões passadas ficam sem documentação, e o eu do futuro não consegue saber por que o código é como é. Os recursos se desviam: uma especificação começa como uma coisa e vira outra, sem rastro da passagem. Toda correção corre o risco de quebrar algo que o autor original já tinha decidido, e o autor original também sou eu. Os assistentes de IA reescrevem alegremente um módulo em um estilo que contradiz outros três em que ele encosta, e, sem regras de trânsito, o assistente tem razão: as regras não existem.",
  "p-7":
    "Por baixo de tudo isso está o problema da revisão vazia. A revisão de código é onde a maioria das culturas de engenharia faz valer o bom gosto. Sozinho, não há revisor.",
  "p-8":
    "A resposta da equipe de dez é processo: especificações, ADRs, padrões de código, verificações de testes, exigências de documentação, templates de PR. A aposta que fiz quatro meses atrás foi que esses artefatos valem mais para um dev solo do que para uma equipe, porque o dev solo é quem mais precisa confiar no próprio eu do passado.",
  "the-workflow": "O fluxo de trabalho",
  "p-9":
    "O fluxo é construído sobre o <a1>Speckit</a1>, uma camada de templates de código aberto para especificar recursos com ajuda de IA. O Speckit dá a você as seis etapas e os templates; a disciplina está em passar todo recurso por todas as etapas, todas as vezes.",
  "p-10":
    "Todo recurso do olllo, sem exceção, passa por essas seis etapas antes que uma linha de código de implementação seja escrita.",
  "p-11": "As seis etapas:",
  "list-1": [
    "<code>specify</code> gera um <code>spec.md</code> a partir da descrição do recurso em linguagem comum",
    "<code>clarify</code> levanta de 3 a 5 perguntas direcionadas sobre requisitos ambíguos e grava as respostas de volta na especificação",
    "<code>plan</code> produz o design técnico: modelo de dados, pontos de integração, dependências",
    "<code>tasks</code> produz uma lista de implementação ordenada por dependência, cada tarefa com critérios de aceitação e exigências de cobertura de testes",
    "<code>analyze</code> checa a consistência entre especificação, plano e tarefas, e pega contradições antes do código",
    "<code>implement</code> gera o código tarefa por tarefa, com verificação local de testes em cada passo",
  ],
  "figure-2": {
    alt: "Seis cartões com as etapas do Speckit, cada um com entrada, saída e quanta atenção a etapa exige.",
    description:
      "Seis cartões de etapa em uma grade 2×3, cada um com entrada/saída e uma etiqueta de carga. Etapa 01 specify, CARGA BAIXA, descrição em linguagem comum → spec.md. Etapa 02 clarify, CARGA ALTA (coral), 3–5 perguntas de ambiguidade → spec.md + perguntas e respostas. Etapa 03 plan, CARGA ALTA (coral), modelo de dados · integrações → plan.md. Etapa 04 tasks, CARGA MÉDIA, lista ordenada por dependência → tasks.md. Etapa 05 analyze, CARGA MÉDIA, varredura de consistência → registro entre artefatos. Etapa 06 implement, CARGA BAIXA, execução tarefa por tarefa → código · testes. Abaixo, um gráfico de linha “Carga de julgamento · onde as decisões acontecem”, inverso à digitação: a carga sobe em clarify e plan e cai ao longo de implement.",
  },
  "p-12":
    "Um exemplo real. O recurso <code>036-knowledge-user-context</code> substituiu três cartões de onboarding existentes (contexto de trabalho, preferências, notificações) por um único fluxo conversacional com IA. O <code>spec.md</code> tem literalmente uma seção “Clarifications” com cinco pares de pergunta e resposta da etapa clarify. Cada um é uma decisão que, sem o processo, teria sido lançada como uma suposição não declarada:",
  "quote-1": [
    "<strong>P:</strong> O Knowledge deve registrar a estrutura hierárquica (número de subordinados diretos, relação com o gestor, cadência das reuniões 1:1)?",
    "<strong>R:</strong> Sim, completa: número de subordinados diretos, função/cargo do gestor (não o nome), cadência das reuniões 1:1. Os nomes de pessoas são salvos em Contatos com realName criptografado, acessível por @menção. O usuário é informado da criptografia e da criação do contato.",
  ],
  "p-13":
    "Esse único esclarecimento disparou uma decisão de criptografia, uma integração com Contatos e um novo texto voltado ao usuário. Sem a etapa clarify, pelo menos um dos três teria passado batido ou teria sido decidido em silêncio na implementação.",
  "figure-3": {
    alt: "A seção de esclarecimentos da especificação de um recurso, em perguntas e respostas.",
    description:
      "Uma visualização renderizada de specs/036-knowledge-user-context/spec.md § Clarifications. Título: “Cinco ambiguidades levantadas e resolvidas, antes de existir um arquivo de tarefas.” Cinco blocos de pergunta e resposta. P01, o Knowledge deve registrar a estrutura hierárquica (número de subordinados diretos, relação com o gestor, cadência das reuniões 1:1)? Sim, completa; abaixo, etiquetas para decisão de criptografia, integração com contatos e um novo texto voltado ao usuário. P02, o fluxo conversacional deve ser pulável ou obrigatório para concluir o onboarding? Pulável, três perguntas antes de dispensar; etiquetas para modelo de estado do onboarding e ponto de entrada nas configurações. P03, o que o Knowledge faz com os três cartões de onboarding que está substituindo? Remover de vez, migrar os valores, evento de telemetria; etiquetas para script de migração e telemetria. P04, localidade: como o Knowledge deve tratar nomes de contatos não ingleses com diacríticos? Armazenar normalizado em NFC, busca que ignora acentos, exibição que preserva os diacríticos; etiqueta para especificação do índice de busca. P05, qual é a política de retenção para transcrições brutas do Knowledge e para campos estruturados? Transcrições apagadas depois de 30 dias, campos estruturados persistem; etiquetas para gancho de portabilidade de dados e texto de privacidade.",
  },
  "p-14":
    "Quando a implementação começa, o orçamento de ambiguidade já foi gasto, e implementar é execução, não exploração.",
  "p-15":
    "A etapa implement é a mais barulhenta de qualquer fluxo com ajuda de IA. É nela que o assistente faz a maior parte da digitação visível. Mas, em todo recurso do olllo, meu tempo foi gasto nas etapas anteriores: lendo pesquisa, refinando a especificação, escolhendo o caminho mais difícil de longo prazo em vez do mais fácil de curto prazo que a pesquisa sugeria. As etapas clarify e plan existem para tornar visíveis essas decisões de julgamento. A etapa implement existe para garantir que as decisões visíveis cheguem ao código. A IA fez a maior parte da digitação. Nenhuma das decisões.",
  "p-16": "O diretório de especificação do <code>036</code> termina com nove artefatos:",
  "figure-4": {
    alt: "Árvore de arquivos anotada com os nove arquivos de especificação de um recurso.",
    description:
      "Árvore de arquivos anotada de specs/036-knowledge-user-context/. Quatro posições com a etiqueta SEMPRE, em coral: spec.md (o que estamos construindo e por quê), plan.md (como estamos construindo), tasks.md (passos ordenados por dependência), quickstart.md (como rodar o recurso localmente). Duas posições com a etiqueta FREQUENTE: research.md (referências externas consultadas), decisions.md (escolhas não óbvias). Três posições com a etiqueta SE PRECISAR: data-model.md (mudanças de schema), contracts/ (contratos de API), checklists/ (verificação específica do recurso).",
  },
  "p-17":
    "Todo recurso ganha as mesmas nove posições. Nem todas estão sempre cheias; algumas são uma única frase. Mas o desenho é o mesmo, e é isso que torna legíveis os recursos de dois meses atrás.",
  "the-constitution": "A constituição",
  "p-18":
    "A constituição é um único arquivo, versionado como código: <code>.specify/memory/constitution.md</code>, atualmente na versão 1.7.0, com a última emenda em 23/03/2026. Ela declara sete princípios inegociáveis.",
  "p-19":
    "Cada princípio é declarado, transformado em regra e justificado. O Princípio 5 existe porque perdi dados uma vez. O Princípio 6 existe porque o Artigo 17 do GDPR existe. O Princípio 7 existe porque eu lançava entradas de changelog sem consistência até torná-las obrigatórias.",
  "figure-5": {
    alt: "Sete cartões, um por princípio da constituição, cada um com o incidente que o originou.",
    description:
      "Lista numerada dos sete princípios inegociáveis da constituição, cada cartão com a regra, a versão, a data e a cicatriz de onde veio. 01 Estratégia de testes (1.0.0 · 09/11/2025): abordagem híbrida de consultas, consultas semânticas para interface estável e data-testid para conteúdo dinâmico / sensível a i18n; cicatriz: seletores que funcionavam em en-US quebraram com o texto em espanhol. 02 Internacionalização (1.1.0 · 17/11/2025): nenhum texto voltado ao usuário fixo no código; tudo passa pelo next-intl; cicatriz: o texto de um toast contrabandeado como literal durante um hotfix. 03 Organização de componentes (1.2.0 · 09/12/2025): hierarquia de quatro camadas, primitivas → compartilhados → shell → _components da rota do recurso; cicatriz: duas cópias do mesmo composto se distanciaram por três semanas. 04 Planejamento de testes (1.3.0 · 13/12/2025): tarefas de teste geradas junto com as de implementação; os testes passam localmente antes do PR; cicatriz: a cobertura caiu quando os testes eram sempre “o próximo ticket”. 05 Migrações de banco de dados (1.4.0 · 13/01/2026): só comandos encapsulados com dotenv; suposições válidas só em produção são explícitas; cicatriz: uma migração rodada no ambiente errado. 06 Portabilidade e exclusão de dados (1.5.0 · 13/01/2026, destacado em coral sobre verde-azulado escuro): todo novo modelo com dados de usuário atualiza os serviços de exportação + exclusão, com log de auditoria; cicatriz: o Artigo 17 do GDPR existe; os modelos de avaliação trimestral quase ficaram de fora. 07 Manutenção do changelog (1.6.0 · 05/02/2026): mudanças voltadas ao usuário exigem uma entrada, mudanças internas não, a ambiguidade se resolve em clarify; cicatriz: três recursos lançados sem entrada no changelog, sem ninguém para avisar.",
  },
  "p-20": "O arquivo registra as emendas com versionamento semântico. Toda emenda é uma cicatriz.",
  "figure-6": {
    alt: "Linha do tempo das emendas à constituição, com o que motivou cada uma.",
    description:
      "Linha do tempo vertical das emendas à constituição, cada entrada com a versão, a emenda e a data, mais uma nota em itálico de uma linha sobre o gatilho. 1.0.0 (09/11/2025) Constituição inicial: princípio fundador. 1.1.0 (17/11/2025) Acrescentada Internacionalização: textos fixos no código descobertos à solta. 1.2.0 (09/12/2025) Acrescentada Organização de componentes: desvio entre componentes quase duplicados. 1.3.0 (13/12/2025) Acrescentado Planejamento de testes: testes lançados depois, a cobertura caiu. 1.3.1 (02/01/2026) Acrescentada a governança de Revisão de soluções provisórias: duas delas sobreviveram ao próprio motivo. 1.4.0 (13/01/2026) Acrescentadas Migrações de banco de dados: falta sentida em uma virada para produção. 1.5.0 (13/01/2026, com destaque em âmbar) Acrescentada Portabilidade e exclusão de dados: o trabalho de GDPR/CCPA revelou a lacuna. 1.6.0 (05/02/2026) Acrescentada Manutenção do changelog: lancei sem entradas, tornei obrigatório. 1.7.0 (23/03/2026, com destaque em coral) Acrescentada Verificação local de testes: uma falha de CI que teria levado 15s para ser pega localmente.",
  },
  "the-gates": "As verificações",
  "p-21":
    "Princípios não são nada sem fiscalização. É nas verificações que a disciplina rende juros.",
  "figure-7": {
    alt: "O caminho da mudança no código até a produção, com as suas seis verificações.",
    description:
      "Uma trilha “mudança no código → produção” com seis marcas no topo e, abaixo, uma grade 2×3 de cartões de verificação. Verificação 01 Antes do merge · CI (.github/workflows/ci.yml): testes unitários no pacote de banco de dados, no app e nos pacotes compartilhados; qualquer teste que falhe barra, sem exceção para “eu rodei localmente”. Verificação 02 Antes do PR · fluxo (speckit · etapa implement): os testes afetados precisam rodar e passar localmente antes de um PR ser criado; garantido pelo template e pela memória muscular. Verificação 03 Documentação · artefatos (specs/NNN-*/): spec.md, plan.md e tasks.md existem; as tarefas citam os princípios pelo número; entradas de changelog que faltam aparecem na etapa analyze. Verificação 04 Segurança · quatro workflows (sast / dast / secrets / dep-audit): SAST, DAST, varredura de segredos e auditoria de dependências em todo push; uma chave de API fixa no código não entraria mesmo que eu a deixasse passar na autorrevisão. Verificação 05 Comportamento da IA · avaliações (.github/workflows/ai-eval.yml): testes da saída do modelo no CI, mudanças de prompt condicionadas a comportamento mensurável; pega mudanças de prompt que desviam a saída mais adiante. Verificação 06 Contexto vivo · CLAUDE.md (raiz do repositório): o assistente lê em toda sessão, as convenções são atualizadas no mesmo PR; as sugestões continuam alinhadas em vez de escorregar para os padrões dos dados de treinamento.",
  },
  "pre-merge-via-ci": "Antes do merge, via CI",
  "p-22":
    "Todo PR roda testes unitários no pacote de banco de dados, no app e nos pacotes compartilhados, por meio de <code>.github/workflows/ci.yml</code>. O build falha se qualquer teste falhar. Sem exceção para “eu rodei localmente”.",
  "pre-pr-via-the-workflow-itself": "Antes do PR, pelo próprio fluxo",
  "p-23":
    "A etapa <code>implement</code> do speckit se recusa a criar um PR se os testes afetados não tiverem sido rodados e aprovados localmente. Essa regra mora na constituição (Princípio 4) e nos templates do speckit, então vale tanto para o comportamento do assistente quanto para a minha própria memória muscular.",
  "documentation-via-required-artifacts": "Documentação, via artefatos obrigatórios",
  "p-24":
    "Um recurso não está completo até que <code>spec.md</code>, <code>plan.md</code> e <code>tasks.md</code> existam. As tarefas de implementação citam os princípios da constituição pelo número. Quando um novo recurso voltado ao usuário sai sem entrada no changelog, a etapa <code>analyze</code> avisa.",
  "security-via-four-dedicated-workflows": "Segurança, via quatro workflows dedicados",
  "p-25":
    "SAST, DAST, varredura de segredos e auditoria de dependências rodam em todo push. Só a existência do <code>security-secrets.yml</code> já significa que uma chave de API fixa no código não entra, mesmo que eu a deixe passar na autorrevisão.",
  "ai-behavior-via-evals": "Comportamento da IA, via avaliações",
  "p-26":
    "O <code>ai-eval.yml</code> roda testes da saída do modelo no CI. Sem essa verificação, seria muito fácil mudar um prompt por acidente sem checar a saída mais adiante; com ela, as mudanças de prompt dependem de comportamento mensurável.",
  "living-context-via-claude-md": "Contexto vivo, via CLAUDE.md",
  "p-27":
    "O assistente lê o <code>CLAUDE.md</code> em toda sessão. Quando as convenções evoluem, o arquivo é atualizado no mesmo PR que muda a convenção. As sugestões do assistente continuam alinhadas com os padrões atuais, em vez de escorregar para os padrões dos dados de treinamento.",
  "what-the-gates-didnt-catch": "O que as verificações não pegaram",
  "p-28":
    "A maioria dos estudos de caso sobre processo de engenharia conta a história da vez em que a verificação pegou um bug. Este conta uma história diferente: a vez em que a verificação não pegou, e o que veio disso.",
  "p-29":
    "Em 13/01/2026, acrescentei o Princípio 6 à constituição: todo novo modelo com dados de usuário precisa atualizar os serviços de exportação e exclusão. O princípio foi acrescentado durante o trabalho de GDPR/CCPA, quando eu tinha acabado de construir os serviços e descoberto que “todo modelo” era uma lista mais longa do que eu imaginava.",
  "p-30":
    "Dezoito dias depois, em 31/01/2026, fiz push do <code>ea14b27</code> direto na master: <code>fix(database): add quarterly review models to user data services</code>. Um recurso que eu tinha lançado entre essas duas datas havia acrescentado novos modelos com dados de usuário sem atualizar os serviços. O princípio existia. A fiscalização ainda era eu. Deixei passar durante o recurso, peguei depois na autorrevisão e corrigi com um push direto.",
  "p-31":
    "Isso é um quase acidente, e é o tipo de quase acidente que o resto da constituição existe para tornar mais raro. Leia de novo o histórico de versões com isso em mente:",
  "list-2": [
    "1.6.0 (05/02/2026) acrescentou Manutenção do changelog depois que lancei recursos sem entradas no changelog",
    "1.4.0 e 1.5.0 (13/01/2026) acrescentaram Migrações de banco de dados e Portabilidade de dados no dia em que senti a falta das duas",
    "1.3.0 (13/12/2025) acrescentou Planejamento de testes depois que deixei os testes para uma etapa posterior e vi a cobertura cair",
    "1.7.0 (23/03/2026) acrescentou Verificação local de testes durante o recurso 038, depois de uma falha de CI que teria levado quinze segundos para ser pega localmente",
  ],
  "p-32":
    "Toda emenda é um post-mortem codificado como regra. Lido de cima a baixo, o histórico de versões é uma grade curricular: cada lição que eu gostaria de ensinar à próxima pessoa no primeiro dia, na ordem em que a aprendi do jeito mais difícil.",
  "figure-8": {
    alt: "Dois painéis que mostram um erro que as verificações não pegaram.",
    description:
      "Dois painéis empilhados mostram um quase acidente. No alto, à esquerda (“O Princípio”): Princípio 06 · 13/01/2026, todo novo modelo com dados de usuário precisa atualizar os serviços de exportação e exclusão. No alto, à direita (“A Correção”, em verde-azulado escuro): ea14b27 → master · 31/01/2026, fix(database): add quarterly review models to user data services. Abaixo, uma linha do tempo “18 dias · o princípio existia · a fiscalização ainda era eu”: Constituição v1.5.0 (13/01/2026), acrescentou o Princípio 6; Recurso lançado (18/01/2026), acrescentou modelos de avaliação trimestral, serviços não atualizados; Merges seguintes (25/01/2026), a base de código continua crescendo em cima da lacuna; ea14b27 → master (31/01/2026, com destaque em coral), push direto, fix(database): add quarterly review models to user data services.",
  },
  "the-outcome": "O resultado",
  "p-33":
    "Foram 38 branches de recursos numeradas, lançadas entre dezembro de 2025 e março de 2026. Branches de <code>001</code> a <code>040</code>, com duas lacunas em que recursos foram consolidados. Todas seguiram o mesmo fluxo de seis etapas. Todas produziram os mesmos nove artefatos no seu diretório de especificação. Todas precisaram passar pelos testes e pela documentação antes do merge.",
  "p-34":
    "A consistência mensurável: um recurso de dois meses atrás pode ser lido em minutos, não em horas. A especificação me diz o que decidimos, os esclarecimentos me dizem por quê, as tarefas me dizem o que foi construído, a constituição me diz que regras valiam. Não há arqueologia. Há só leitura.",
  "p-35":
    "A troca nunca teve a ver com velocidade; teve a ver com dívida. Toda startup que acompanhei em escala bateu no mesmo muro: as coisas começam a quebrar no segundo ano porque a observabilidade do começo era rala, os testes do começo eram insuficientes, as decisões do começo não foram escritas. Remendar essas coisas em escala custa mais do que teria custado construí-las no primeiro mês. O Speckit e a constituição foram a aposta de que eu podia pagar esse custo adiantado, em cada recurso, e lançar uma base de código sem um paredão de dívida para escalar depois.",
  "what-id-port-to-a-team": "O que eu levaria para uma equipe",
  "p-36": "Universal, para adotar no primeiro dia:",
  "list-3": [
    "A constituição como código, versionada com emendas",
    "A etapa <code>clarify</code> do speckit como passo obrigatório de qualquer especificação de recurso",
    "Tarefas de teste no mesmo arquivo que as tarefas de implementação, não em uma etapa posterior",
    "Fiscalização pelo CI de toda regra inegociável, não por convenção",
  ],
  "p-37": "Só para quem trabalha solo, provavelmente cortado em uma equipe:",
  "list-4": [
    "O diretório de especificação completo, com nove artefatos. Uma versão para equipes consolidaria em três: <code>spec.md</code>, <code>plan-plus-tasks.md</code>, <code>decisions.md</code>.",
    "A exigência da etapa <code>implement</code> de que o assistente rode os testes localmente. Em uma equipe, quem barra é o CI.",
    "O passo clarify do tipo “na dúvida, pergunte” do Princípio 7 para entradas de changelog. Uma equipe codificaria isso no template de PR e pularia essa ida e volta do clarify.",
  ],
  "p-38":
    "A maior restrição, e a parte que eu repensaria antes de levar esta abordagem para uma equipe, é que o Speckit foi feito para um autor só. Os artefatos que ele produz (<code>spec.md</code>, <code>plan.md</code>, <code>tasks.md</code>, <code>decisions.md</code>) são excelentes para a comunicação de mim para o eu do futuro. São difíceis de compartilhar para receber feedback no meio do caminho. Não há um bom jeito de um colega comentar um plano que ainda está sendo escrito, nem de um designer opinar sobre um esclarecimento antes que ele seja resolvido, nem de bifurcar um plano em alternativas e escolher entre elas. Uma versão desta abordagem para equipes precisa de uma camada colaborativa: um espaço compartilhado para especificações em andamento, threads de comentários assíncronos sobre os esclarecimentos, ramificação e revisão de planos. É a próxima coisa que eu construiria se levasse isto para uma equipe.",
  "p-39":
    "Lacuna secundária: um fluxo leve de ADRs fora dos recursos. Decisões transversais (“trocar a busca de texto completo do Postgres pelo pgvector”) hoje moram na especificação do recurso que por acaso encosta nelas, que é o lugar errado. O diretório <code>specs/adr/</code> existe, mas é pouco usado.",
  "figure-9": {
    alt: "Duas listas: práticas para levar a qualquer equipe e práticas que só servem a quem constrói sozinho.",
    description:
      "Dois painéis empilhados dividem as práticas em “Universal · adotar no primeiro dia” (4 práticas, destaque em verde-azulado escuro) e “Só solo · cortar em uma equipe” (3 práticas, destaque em coral). Universal: 01 Constituição como código: versionada com emendas, toda equipe precisa disto; 02 Clarify como passo obrigatório: qualquer especificação de recurso passa por 3–5 perguntas de ambiguidade; 03 Tarefas de teste junto com a implementação: mesmo arquivo de tarefas, não um ticket posterior; 04 Fiscalização de toda regra pelo CI: os itens inegociáveis moram no CI, não na convenção. Só solo: diretório de especificação com nove artefatos (→ 3 arquivos): a versão para equipes consolida em spec.md, plan-plus-tasks.md, decisions.md; testes locais na etapa implement (→ só CI): em uma equipe, quem barra é o CI, e a checagem local antes do PR é uma muleta de quem trabalha solo; clarify para o changelog (→ template de PR): em uma equipe, codificar no template de PR e pular a ida e volta do clarify. Cartão do rodapé: “A lacuna a fechar primeiro”: o speckit foi feito para um autor só; uma equipe precisa de uma camada colaborativa: especificações em andamento compartilhadas, comentários nos esclarecimentos, ramificação de planos.",
  },
  "why-the-discipline-compounds": "Por que a disciplina rende juros",
  "p-40":
    "A disciplina de processo parece burocracia até o momento em que deixa de ser, e esse momento costuma chegar seis semanas depois, quando uma decisão sua volta para assombrar você. Devs solo não têm um engenheiro sênior na sala ao lado a quem perguntar. Têm o próprio eu do passado, que ou deixou anotações ou não deixou.",
} satisfies typeof En.cultureAsCode;
