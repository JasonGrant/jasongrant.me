import type * as En from "../en/work-olllo-architecture-and-technology";

// Architecture & Technology in Brazilian Portuguese. Machine translation of the English file.

export const architectureAndTechnology = {
  "solo-architecture-nine-apps-twenty-packages": "Arquitetura solo: nove apps, vinte pacotes",
  "p-1":
    "Um passeio pelo monorepo do olllo: o que foi construído, o que resistiu e o que eu reconsideraria, quatro meses depois, olhando para trás.",
  "figure-1": {
    alt: "Mapa do monorepo do Olllo: nove apps sobre pacotes compartilhados em quatro famílias.",
    description:
      "O monorepo do olllo em um relance: nove superfícies publicadas (app, api, web, mobile, email, workflows, docs, storybook, studio) sobre vinte pacotes compartilhados, agrupados em quatro famílias: fundação (typescript-config, next-config, database, design-system), domínios de produto (ai, chatbot, email, payments, notifications), transversais (auth, feature-flags, internationalization, rate-limit, security, storage, webhooks, observability) e operacionais (analytics, seo, workflow-utils).",
  },
  opening: "Abertura",
  "p-2":
    "Arquitetura para um é um problema diferente de arquitetura para muitos. A resposta da equipe de dez é projetar para passagens de bastão, paralelismo e carga de revisão. A resposta da equipe de um precisa projetar para outra pessoa: o você do futuro, que vai herdar cada decisão daqui a três meses e não vai lembrar o porquê.",
  "p-3":
    "O monorepo do olllo é a versão disso que eu lancei. Nove apps, vinte pacotes, trinta e oito recursos numerados ao longo de quatro meses. A maior parte eu construiria do mesmo jeito. Uma parte, não. Este estudo de caso é a versão honesta das duas.",
  "the-shape": "O desenho",
  "p-4":
    "O repositório é um workspace do Turborepo sobre pnpm. A divisão entre apps e pacotes é a espinha dorsal: apps são superfícies publicadas, pacotes são bibliotecas que dois ou mais apps compartilham.",
  "p-5": "Os apps:",
  "list-1": [
    "<code>app</code>: o produto autenticado onde os usuários vivem, Next.js 16 no App Router, 112 rotas de API",
    "<code>api</code>: a superfície de webhooks + cron + administração, publicada separadamente do <code>app</code> (mais sobre isso abaixo)",
    "<code>web</code>: o site de marketing",
    "<code>mobile</code>: o cliente iOS/Android (Expo SDK 54)",
    "<code>email</code>: o app de prévia do React Email",
    "<code>docs</code>, <code>storybook</code>, <code>studio</code>: ferramentas internas",
    "<code>workflows</code>: tarefas em segundo plano publicadas como um serviço separado",
  ],
  "p-6": "Os pacotes, agrupados pelo que fazem:",
  "list-2": [
    "Fundação: <code>typescript-config</code>, <code>next-config</code>, <code>database</code> (Prisma), <code>design-system</code> (baseado em shadcn/ui, com as ressalvas de <a1>Consistência multiplataforma</a1>)",
    "Domínios de produto: <code>ai</code>, <code>chatbot</code>, <code>email</code>, <code>payments</code>, <code>notifications</code>",
    "Transversais: <code>auth</code> (Clerk), <code>feature-flags</code>, <code>internationalization</code>, <code>rate-limit</code>, <code>security</code>, <code>storage</code>, <code>webhooks</code> (de saída, baseados em Svix), <code>observability</code> (Sentry + Logtail)",
    "Operacionais: <code>analytics</code>, <code>seo</code>, <code>workflow-utils</code>",
  ],
  "p-7":
    "São mais superfícies do que um produto solo típico tem. O desenho é intencional: cada app é um deploy separado com responsabilidades separadas, cada pacote é uma fronteira que eu sabia que ia querer trocar ou escalar de forma independente.",
  "figure-2": {
    alt: "Grade que mostra quais pacotes compartilhados cada um dos nove apps usa.",
    description:
      "Uma grade de dependências: cada linha é um pacote (typescript-config, next-config, design-system, database, auth, feature-flags, internationalization, ai, chatbot, email, payments, notifications, rate-limit, security, storage, webhooks, observability, analytics, seo, workflow-utils), cada coluna é um app (app, api, web, mobile, email, workflows, docs, story, studio). As células preenchidas mostram qual app usa qual pacote. As barras do rodapé mostram os pacotes usados por app: app usa 18, api usa 14, web usa 8, mobile usa 9, email usa 4, workflows usa 7, docs usa 3, story usa 2, studio usa 1.",
  },
  "decisions-that-held-up": "Decisões que resistiram",
  "p-8": "Quatro escolhas de arquitetura que eu defenderia em uma entrevista hostil.",
  "splitting-apps-api-from-apps-app": "Separar <code>apps/api</code> de <code>apps/app</code>",
  "p-9":
    "<code>apps/api</code> é um deploy próprio de Next.js, em uma porta própria (3002 em dev). Ele atende apenas webhooks de entrada (autenticação do Clerk, pagamentos da Stripe, e-mail do Resend), endpoints de cron (keep-alive, e-mails automáticos) e uma API enxuta de administração. As rotas voltadas ao usuário ficam em <code>apps/app</code>, que tem 112 rotas de API para os recursos do produto.",
  "p-10":
    "Os motivos são práticos. Webhooks precisam de verificação de assinatura e de nenhuma sessão do Clerk; rotas de produto precisam exatamente do contrário. A proteção do BotID fica em <code>api</code>, não em <code>app</code>. Um handler instável da Stripe não deveria ser capaz de derrubar o app que o usuário usa. A carga dos webhooks vem em rajadas e de fora; a carga do produto é regular e autenticada. Nenhuma dessas questões é decisiva sozinha; é a combinação que fez valer a pena manter a separação.",
  "p-11":
    "O custo é um app Next.js a mais para publicar e um desenvolvimento local um pouco mais complicado (a CLI da Stripe encaminha para a porta 3002, o app roda na porta 3000). O benefício é que nunca precisei pensar em “esse middleware deveria rodar no webhook?” ou “e se esse cron deixar o produto sem recursos?”.",
  "figure-3": {
    alt: "Dois painéis comparando o app da API com o app principal e por que foram separados.",
    description:
      "Dois painéis empilhados. Em cima: apps/api na porta 3002, sem sessão do Clerk, com proteção do BotID e verificação de assinatura; as rotas de entrada são webhooks (Stripe, Clerk, Resend, Knock, todos com assinatura verificada), crons (keep-alive a cada 5 min, e-mails automáticos de hora em hora) e uma superfície enxuta de administração. Embaixo: apps/app na porta 3000, sessão do Clerk obrigatória, superfície autenticada do produto; as rotas de entrada são (authenticated)/dashboard, /reflections, /accomplishments, mais /api/* (×112), todas protegidas por Clerk + RLS. Sob as duas: pacotes compartilhados (@repo/database, @repo/auth, @repo/observability, @repo/email, @repo/payments, @repo/notifications), mais o Vercel Postgres. Quatro pontos em destaque: (01) Postura de autenticação: assinaturas de webhook e sessões do Clerk são opostos exatos. (02) Raio de impacto: um handler instável da Stripe não consegue derrubar o produto. (03) Formato da carga: webhooks vêm em rajadas + de fora; o produto é regular + autenticado. (04) BotID: fica em api, não em app. Um só lugar para aplicá-lo.",
    caption:
      "Os quatro motivos para manter a separação, lado a lado. A postura de autenticação e o formato da carga divergem com clareza dos dois lados da fronteira; o raio de impacto e a aplicação do BotID só funcionam porque a fronteira existe.",
  },
  "vercel-ai-gateway-as-a-universal-chokepoint": "Vercel AI Gateway como passagem obrigatória",
  "p-12":
    "Toda requisição de IA no sistema passa pelo Vercel AI Gateway. A configuração em <code>packages/ai/lib/config/model-tiers.ts</code> declara <code>enabled: true</code>, e não há opção de desligar. <a2>O ofício do produto de IA</a2> cobre em detalhe o design da IA; na arquitetura, o gateway é a decisão isolada de maior consequência na superfície de IA.",
  "p-13":
    "Uma superfície de observabilidade. Uma fronteira para o limite de requisições. Uma camada de acompanhamento de custo. Um lugar para trocar de provedor por baixo. Quando a Anthropic lança um modelo mais rápido, a troca é uma mudança de configuração. Quando quero saber quanto o sistema gastou com IA ontem, a resposta está em uma tela. Quando acrescento um novo recurso de IA, nada do trabalho de observabilidade precisa ser refeito.",
  "figure-4": {
    alt: "Diagrama de seis chamadores que passam por um único gateway de IA até os provedores de modelos.",
    description:
      "Seis chamadores passam por um único gateway: reflexão multiagente (apps/app, autenticado), refinamento de conquistas (apps/app, chat), extração de voz → STAR (apps/app, pipeline), chatbot de onboarding (apps/app, @repo/chatbot), resumos em segundo plano (apps/workflows) e personalização dos e-mails automáticos (apps/api, cron), todos rumo ao Vercel AI Gateway de @repo/ai, que oferece observabilidade (um painel), limite de requisições (uma fronteira), acompanhamento de custo (uma camada) e troca de provedor (mudança de configuração). Atrás dele, três provedores: Claude Haiku 3.5 (rápido/barato), Claude Sonnet 4.5 (nível padrão), Claude Opus 4.5 (raciocínio profundo).",
  },
  "single-postgres-single-prisma-schema": "Um só Postgres + um só schema do Prisma",
  "p-14":
    "A camada de dados é uma única instância do Vercel Postgres com um único schema do Prisma que cobre tudo: dados dos usuários, consentimento de marketing, assinaturas, conquistas, reflexões, metas, contatos, eventos de notificação. Nenhum banco separado para marketing, nenhum banco separado para autenticação, nenhum banco separado para analytics.",
  "p-15":
    "A tentação de dividir sempre esteve lá. Cada domínio parece merecer um schema próprio. O motivo de eu não ter dividido é que os dados precisam fazer join. O consentimento de marketing se relaciona com a situação da cobrança. A conclusão do onboarding se relaciona com a cadência das reflexões. A elegibilidade para notificações se relaciona com o estado das feature flags. Dividir o banco teria gerado trabalho de sincronização sem nenhum ganho real de isolamento: a mesma lógica de JOIN, só que espalhada por vários serviços e provavelmente implementada como um barramento de eventos feito sob medida que ninguém pediu.",
  "p-16":
    "Uma equipe acabaria superando esse padrão. Um produto solo nunca chegou ao tamanho em que os limites aparecem.",
  "the-four-layer-component-hierarchy": "A hierarquia de componentes em quatro camadas",
  "p-17": "Os componentes moram em um de quatro lugares, definidos na constituição:",
  "list-3": [
    "<code>packages/design-system/components/</code>: primitivas de interface, sem lógica de negócio (base shadcn/ui + wrappers de formulário)",
    "<code>apps/app/components/{domain}/</code>: usados em dois ou mais recursos",
    "<code>apps/app/app/(authenticated)/_components/</code>: shell de layout (barra lateral, cabeçalho, navegação)",
    "<code>apps/app/app/(authenticated)/{feature}/_components/</code>: componentes da rota de um recurso",
  ],
  "p-18":
    "A árvore de decisão cabe em uma página da constituição. Componente novo, uma única pergunta: onde isto mora? A resposta é determinada, não negociada. Há um caminho de promoção para quando um componente passa da rota de um recurso para o compartilhado do app e daí para o sistema de design.",
  "p-19":
    "O motivo de isso ter resistido: sozinho, a tentação é tratar todo componente como digno de promoção ao sistema de design porque você já o viu duas vezes. A hierarquia faz você esperar até o terceiro uso, que é quando a abstração é realmente segura. A maioria dos componentes fica em pastas <code>_components</code>, que é exatamente onde deveria estar.",
  "figure-5": {
    alt: "Diagrama das quatro camadas de componentes, das primitivas do sistema de design aos componentes de recurso.",
    description:
      "Quatro camadas empilhadas da hierarquia de componentes: Camada 04, componentes da rota de um recurso (compostos únicos, com escopo em uma rota, em apps/app/app/(features)/.../components/); Camada 03, componentes do shell de layout (moldura da página, navegação, estrutura das rotas, em apps/app/components/layout/); Camada 02, componentes compartilhados do app (primitivas compostas, reutilizadas entre recursos, em apps/app/components/shared/); e Camada 01, primitivas do sistema de design (shadcn/ui, mais de 50 componentes mantidos no próprio repositório, em packages/design-system/components/ui/).",
    caption:
      "Quatro camadas, uma árvore de decisão. Componente novo? Uma única pergunta: onde isto mora? A resposta é determinada, não negociada.",
  },
  "decisions-id-reconsider": "Decisões que eu reconsideraria",
  "expo-for-mobile": "Expo para o mobile",
  "p-20": "O app mobile é Expo SDK 54. Eu não usaria Expo se começasse hoje.",
  "p-21":
    "O raciocínio vem de experiência direta. Desde que encerrei o olllo, passei um tempo em desenvolvimento iOS puramente nativo, e a experiência de controlar o build, depurar entre o simulador e um aparelho físico e lançar mudanças é visivelmente melhor sem a camada de tradução. A promessa do Expo é “escreva JavaScript, lance em duas plataformas”. A promessa é real. O custo também é real: quando algo quebra, a área a investigar em “isto é um bug de JS, um bug do Expo SDK, um bug do bundler Metro, um problema de configuração entre iOS e Expo ou um bug nativo de verdade?” é ampla. No nativo, a área é menor, as ferramentas são mais afiadas e o depurador não mente para você sobre o que está no aparelho.",
  "p-22":
    "Para um produto solo que realmente mira iOS e Android desde o primeiro dia, o Expo ainda é defensável. Para um produto solo em que o iOS é a superfície principal (que foi o que o mobile do olllo acabou sendo quando os dados de uso mostraram onde os usuários realmente estavam), eu escreveria em Swift.",
  "the-half-built-analytics-abstraction": "A abstração de analytics pela metade",
  "p-23":
    "<code>packages/analytics</code> tem esse nome pensando na troca de provedor. Os pontos de chamada importam <code>analytics</code> de <code>@repo/analytics</code>, e não de <code>posthog-js</code>, que é exatamente o que você ia querer se um dia precisasse trocar de provedor. A fronteira está no caminho do import.",
  "p-24":
    "Os métodos por baixo não estão abstraídos. <code>analytics.capture()</code>, <code>analytics.identify()</code>, <code>analytics.flush()</code> são nomes de métodos do PostHog. O pacote reexporta o posthog-js diretamente, com um identificador renomeado. A variante do lado do servidor instancia <code>new PostHog(...)</code>, e o shim noop de desenvolvimento imita a interface do PostHog.",
  "p-25":
    "Agora que estou saindo do PostHog (a interface é mais difícil de usar do que eu esperava, a integração com o Slack é rasa, as visualizações que quero são mais fáceis de construir eu mesmo), a incompletude fica visível. Há dois caminhos:",
  "list-4": [
    "Construir a camada de analytics caseira de acordo com a API de métodos do PostHog. A troca do pacote fica em um arquivo.",
    "Atualizar todos os pontos de chamada para uma API nova. O formato do pacote também muda.",
  ],
  "p-26":
    "Qualquer um funciona. A lição é que meia abstração é pior do que nenhuma em um ponto específico: ela faz você achar que a troca é mais barata do que é. Uma fronteira de pacote batizada pensando na troca parece uma interface; não é, até que os métodos por baixo também estejam encapsulados.",
  "p-27":
    "Se eu fosse fazer de novo, ou iria até o fim (uma interface genérica de capture/identify, com o PostHog encapsulado dentro dela) ou nem começaria (os pontos de chamada importam <code>posthog-js</code> diretamente, com um custo único de migração quando a troca enfim viesse). O caminho do meio é o caro.",
  "bought-vs-built": "Comprado ou construído",
  "p-28": "O que comprei:",
  "list-5": [
    "Clerk (autenticação, sessões, login social, gestão de organizações, webhooks)",
    "Stripe (assinaturas, cobrança, portal do cliente)",
    "Resend (e-mail transacional + de marketing)",
    "Knock (roteamento de notificações multicanal, preferências do usuário)",
    "Vercel (hospedagem, edge runtime, AI Gateway)",
    "Anthropic pelo gateway (modelos Claude)",
    "Sentry (rastreamento de erros)",
    "Logtail (logs estruturados)",
    "Upstash Redis (limite de requisições)",
    "Sanity (CMS para os textos de marketing)",
  ],
  "p-29": "O que construí:",
  "list-6": [
    "O fluxo multiagente de reflexão (veja <a3>O ofício do produto de IA</a3>)",
    "O chat de refinamento de conquistas",
    "O sistema de lista de espera + convites + acessos gratuitos para sempre (veja <a4>Growth engineering</a4>)",
    "O consentimento para e-mails de marketing + descadastro por token (veja <a5>Growth engineering</a5>)",
    "O pipeline de captura por voz (áudio capturado, transcrito e depois extraído em uma entrada no formato STAR)",
  ],
  "p-30":
    "A divisão é, em linhas gerais: comprei tudo o que era commodity, construí toda a superfície de produto. O instinto estava certo em quase todos os casos. Autenticação, pagamentos e entrega de e-mail são commodities. A conversa de reflexão é o produto, e construir sob medida era o único jeito de ela funcionar.",
  "p-31":
    "Duas escolhas de fornecedor parecem, olhando para trás, diferentes do que eu imaginava quando as fiz.",
  "p-32":
    "Trocar o PostHog por uma camada de analytics caseira. O produto foi mais difícil de usar e de integrar do que eu esperava, principalmente na personalização de gráficos e nos alertas no Slack. Comecei a construir um analytics leve dentro do app, sob medida para as métricas de que o olllo realmente precisava, e tem saído surpreendentemente barato. Pode haver uma complexidade que não estou vendo e que o PostHog resolve de graça: ferramentas de funil, cálculo de coortes de retenção, replay de sessão. Se a versão caseira vai continuar simples conforme eu acrescentar casos de uso é a questão em aberto.",
  "p-33":
    "O Knock acabou tendo um papel mais estreito do que aquele que me fez comprá-lo. Escolhi o Knock para rotear notificações multicanal entre e-mail, app e push, com preferências do usuário e uma API de histórico de envios. Na prática, usei só a gestão de agendamento. Manter o estilo dos e-mails consistente em todo o olllo exigia renderizar os templates dentro do meu próprio pacote <code>@repo/email</code> e enviá-los pelo Resend, então o fluxo real é: o Knock dispara um webhook agendado, <code>apps/api</code> escuta, o pacote de e-mail renderiza, o Resend entrega. A promessa do Knock como remetente multicanal não sobreviveu à necessidade prática de um design de e-mail consistente. Olhando para trás, eu consideraria trocar a dependência do Knock por um cron e um agendamento próprio, já que o valor que extraí foi o agendamento, não o envio multicanal.",
  "p-34":
    "O resto do que comprei compensou sem ressalvas. Clerk, Stripe, Resend, Vercel + AI Gateway, Sentry, Logtail, Upstash e Sanity se comportaram como prometido e pouparam um tempo considerável de construção no primeiro dia.",
  "figure-6": {
    alt: "Tabela do que foi comprado, do que foi construído e por quê.",
    description:
      "Três seções. COMPRADO · COMMODITY (todas as peças em que eu não precisava ser artesão): Clerk (autenticação, sessões, organizações), Stripe (assinaturas, cobrança), Resend (entrega de e-mail), Vercel (hospedagem, edge, gateway), Anthropic (Claude pelo gateway), Sentry (rastreamento de erros), Logtail (logs estruturados), Upstash (Redis, limite de requisições), Sanity (CMS de marketing), todos marcados como “conforme prometido”. COMPRADO · EU RECONSIDERARIA (os dois que não sobreviveram ao contato com o design): PostHog (analytics: usabilidade, experiência e esforço não foram ideais), Knock (notificações multicanal: escopo usado mais estreito, só agendamento, que eu poderia ter construído). CONSTRUÍDO · PRODUTO (as cinco superfícies em que construir sob medida era o único jeito): fluxo multiagente de reflexão (o núcleo da conversa), chat de refinamento de conquistas (a superfície de edição), sistema de lista de espera + convites + concessões (liberação controlada), consentimento de marketing + descadastro por token (conformidade, primeiro dia), pipeline de extração de voz → STAR (da captura do áudio à entrada).",
  },
  "why-solo": "Por que solo",
  "p-35": "A resposta honesta para “por que solo” não é “prefiro trabalhar sozinho”.",
  "p-36":
    "Comecei o olllo com outra pessoa construindo comigo, e depois de mais ou menos um mês ela deixou de ter disponibilidade. Eu tinha duas opções naquele momento: parar e procurar outro parceiro de construção, ou assumir a segunda cadeira e seguir em frente. As decisões de arquitetura documentadas acima são, em grande parte, consequência de ter escolhido seguir em frente.",
  "p-37":
    "Uma versão do olllo construída a dois provavelmente seria diferente. Parte da disciplina estrutural que impus a mim mesmo (a constituição, as verificações de especificação, a hierarquia de quatro camadas) existe porque a equipe de um não pode contar com a revisão para garantir o bom gosto, então ele precisa estar codificado. Com um segundo engenheiro, mais dessa disciplina poderia ter sido informal. Com um terceiro ou quarto, mais fronteiras entre pacotes teriam sido definidas por responsabilidade do que por acoplamento.",
  "p-38":
    "A arquitetura é o que é, em parte, por causa de quem a construiu. Vale dizer isso em voz alta em vez de fingir que a estrutura sempre foi o plano.",
  "what-id-take-into-another-product": "O que eu levaria para outro produto",
  "p-39":
    "A divisão em apps + pacotes, com o Turborepo como espinha dorsal e um workspace do pnpm. Padrão universal para qualquer produto mais complexo do que um único app Next.js.",
  "p-40":
    "O isolamento do deploy de webhooks/cron. Tudo o que roda no horário de outra pessoa (Stripe, Clerk, Resend, cron) merece o próprio deploy, com a própria postura de autenticação. No primeiro dia, isso não vai parecer necessário. No terceiro mês, vai parecer óbvio.",
  "p-41":
    "A hierarquia de componentes em quatro camadas, codificada em uma constituição. Barata de fazer cumprir, cara de remendar depois, serve para uma equipe sem modificação.",
  "p-42":
    "O padrão do AI Gateway. Qualquer que seja o provedor escolhido, passe tudo por um único ponto, ganhe observabilidade de graça e trate trocas de modelo como configuração, não como refatoração.",
  "p-43":
    "Um banco de dados único por padrão. Divida quando tiver um motivo. Não divida porque os domínios parecem diferentes.",
  "p-44":
    "O que eu não levaria adiante: o Expo, a camada de analytics abstraída pela metade e o jeito como integrei o Knock sem checar se a promessa de envio multicanal sobreviveria às minhas próprias restrições de design.",
  "the-meta-point": "A questão de fundo",
  "p-45":
    "O objetivo da arquitetura em uma construção solo + IA não é parecer um engenheiro sênior. É tomar decisões que rendem com o tempo, traçar fronteiras que o você do futuro vai reconhecer e pular as abstrações que envaidecem no primeiro dia e saem caras no nonagésimo.",
  "p-46":
    "A maior parte do que construí tinha o desenho certo. As peças que eu trocaria são aquelas em que tracei uma linha e depois não terminei de fazê-la valer. Um pacote chamado <code>@repo/analytics</code> que expõe os métodos do PostHog é desonesto de um jeito pequeno, mas com consequências. O você do futuro vai acreditar no nome do pacote e descobrir o custo no exato momento em que a troca deveria ser barata.",
  "p-47":
    "O gosto por arquitetura que quero levar adiante não tem sentimentalismo quanto a isso. Ou a fronteira é a interface, ou a fronteira é só uma pasta. As duas coisas são aceitáveis. O que se deve evitar é a fronteira que finge ser uma interface e não é.",
} satisfies typeof En.architectureAndTechnology;
