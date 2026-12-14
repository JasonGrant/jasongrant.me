import type { Formatter } from "../../format";
import type * as En from "../en/pages";

// Prose for the four listed pages and the shared work and writing data.
// Essay titles and product names are not here: they stay in src/content and render with
// lang="en". Strings with <tag>…</tag> markers are rendered by src/i18n/rich.tsx.

export const site = {
  jobTitle: "Diretor de Design de Produto e Operações",
  bio: "Jason Grant é um líder de engenharia de design: um líder sênior de design de produto que coloca código em produção. Ele lidera o design de produto na Hi Marley e fundou a Hypoth, um estúdio onde construiu dois produtos de IA. Antes, liderou equipes de design na Klaviyo e na Vertex Pharmaceuticals, onde montou equipes de design do zero.",
  siteTitle: "jasongrant.me",
  expertise: [
    "Design engineering",
    "Liderança de design",
    "Design de produto nativo de IA",
    "Sistemas de design",
    "Design de produto",
    "Engenharia de prompts",
    "Prototipagem",
    "Formação de equipes de design",
    "Design pós-Figma",
  ],
} satisfies typeof En.site;

export const meta = {
  home: {
    title: "Jason Grant — líder de design que entrega código em produção",
    description: site.bio,
    ogDescription:
      "Diretor de Design de Produto e Operações na Hi Marley. Fundador da Hypoth, um estúdio onde construiu dois produtos de IA. Escreve Designing Forward no Substack.",
    twitterDescription:
      "Diretor de Design de Produto e Operações na Hi Marley. Fundador da Hypoth, um estúdio onde construiu dois produtos de IA.",
  },
  experience: {
    title: "Experiência",
    description:
      "Trajetória profissional de Jason Grant: Hi Marley, Hypoth, Klaviyo, Vertex Pharmaceuticals. Resultados quantificados e prática de design engineering como operador e fundador.",
    ogTitle: "Experiência — jasongrant.me",
    ogDescription: "Trajetória profissional em ordem cronológica, com resultados quantificados.",
  },
  writing: {
    title: "Textos",
    description:
      "Notas sobre liderança de design, produto nativo de IA e o ofício pós-Figma. Posts selecionados e arquivados da Designing Forward, no Substack.",
    ogTitle: "Textos — jasongrant.me",
    ogDescription: "Posts selecionados e arquivados da Designing Forward, no Substack.",
  },
  colophon: {
    title: "Colofão",
    description:
      "Fontes, framework, hospedagem e tokens de design do jasongrant.me. Projetado por Jason Grant e feito com o Claude Code, em Next.js 15 e React 19, com CSS puro.",
    ogTitle: "Colofão — jasongrant.me",
    ogDescription: "Fontes, framework, hospedagem e tokens de design.",
  },
} satisfies typeof En.meta;

export const home = {
  // [Skim, + Read, + Everything]
  headline: [
    "Sou um líder de design que <em>entrega código em produção</em><dot>.</dot>",
    "Lidero o design na Hi Marley e fundei a <em>Hypoth</em><dot>,</dot> onde construí dois produtos de IA.",
    "Formei equipes de design em três empresas e ainda faço o trabalho.",
  ],
  context: [
    "Defino a direção, lidero a equipe e construo o produto junto com a engenharia.",
    "Na <marley>Hi Marley</marley>, estou reconstruindo em etapas uma plataforma de sinistros de seguros e desenhando como os peritos trabalham com agentes de IA. Antes, liderei equipes de design na <klaviyo>Klaviyo</klaviyo>, onde a organização de design cresceu de 12 para 80 pessoas, e na <vertex>Vertex</vertex>, onde fui a primeira contratação de UX.",
    "Gerencio designers desde 2015, com até 15 pessoas sob minha gestão direta. De 2025 a 2026 dirigi a <hypoth>Hypoth</hypoth>, onde eu escrevia a pergunta primeiro e lançava pequeno. Levei dois produtos de IA à fase beta, encerrei os dois e publiquei o que o primeiro me ensinou.",
  ],
  now: [
    "liderando o design na <hi-marley>Hi Marley</hi-marley>",
    "escrevendo <substack>Designing Forward</substack> no Substack",
    "encerrei a <hypoth>Hypoth</hypoth>; os estudos de caso do <olllo>Olllo</olllo> agora estão aqui",
    "preparando um novo app shell para todas as seguradoras em janeiro de 2027",
  ],
  updated: (f: Formatter) => `Atualizado em ${f.monthYear(2026, 12)}`,
  workHeading: "Trabalhos selecionados",
  writingHeading: "Textos selecionados",
  allWriting: "Todos os textos no Substack",
  currentExperiments: "Experimentos",
} satisfies typeof En.home;

export const work = {
  entries: {
    "hi-marley": {
      role: "Diretor de Design de Produto e Operações",
      stage: "Insurtech · Série B",
      skim: "Lidero o design de produto e as operações, reportando ao CPO, e sigo como o designer mais sênior a pôr a mão na massa no produto.",
      read: (f: Formatter) =>
        `A plataforma é usada por 13 das 30 maiores seguradoras de danos patrimoniais e responsabilidade civil e por cerca de ${f.number(30000)} peritos e outros funcionários das seguradoras. Defini a agenda de design a partir de uma auditoria no primeiro mês e depois reconstruí o produto em etapas, das configurações ao shell da aplicação.`,
      results: [
        (f: Formatter) =>
          `Redesenhei o shell da aplicação para que uma só plataforma possa receber agentes de IA, fluxos de trabalho e parceiros. A navegação passa de ${f.percent(0.1)} da página para ${f.percent(0.025, 1)} quando recolhida. O lançamento para todas as seguradoras é em janeiro de 2027, com uma chave que cada seguradora pode desligar para voltar ao shell anterior.`,
        "Desenhei como os reguladores de sinistros trabalham com agentes de IA, em uma primeira rodada de designs: iniciar um agente na conversa do sinistro, um botão Interromper que o para e alertas para os casos que precisam de uma pessoa.",
        "Liderei a desativação de duas bibliotecas de componentes legadas em favor de um único sistema de design, e escrevi boa parte do código. Migrar a caixa de entrada reduziu em um quarto o que a aplicação baixa ao iniciar.",
        "Refiz as configurações com links diretos, busca e componentes de página reutilizáveis, e construí eu mesmo uma parte significativa. Elas chegaram a todos os clientes em novembro de 2025. Um ano depois, outros engenheiros tinham construído dois terços das páginas delas sobre o mesmo framework.",
        "Levei o design de mockups estáticos para um protótipo em código: explorar no Figma, decidir no protótipo, finalizar em código de produção os padrões já comprovados.",
        "Construí o protótipo de visão para o fórum de clientes de 2025, reutilizado em mais de 12 apresentações de vendas e que contribuiu para três novos clientes.",
        "Sou responsável por um dos OKRs de produto da empresa: o quanto os supervisores de sinistros conseguem fazer bem o seu trabalho no produto.",
        "Ampliei a equipe de design de duas pessoas para três, com uma trilha de cinco níveis para design technologists.",
      ],
    },
    hypoth: {
      role: "Fundador",
      stage: "",
      skim: "Um estúdio de produtos de IA, de 2025 a 2026.",
      read: "Cada um começou com uma pergunta que eu não conseguia parar de fazer, escrita antes de qualquer código, e depois foi lançado pequeno para testá-la.",
      results: [
        "Cada produto foi especificado primeiro, depois construído com IA e conferido com a especificação.",
        "Os roteiros do Wren vinham de uma sequência de agentes de IA, e um benchmark que construí os avaliava por tom, fidelidade e frases prontas.",
        "Decidi parar o Olllo em março de 2026, encerrei-o em maio e publiquei o porquê: as pessoas descreviam o problema com clareza e não apareciam para fazer o trabalho.",
        "Encerrei o Wren em dezembro de 2026 porque a conta não fechava, desliguei os serviços e apaguei os dados.",
        "Construí um terceiro, um app de Mac sobre o terminal, até o protótipo, e parei quando o Claude Code o tornou redundante.",
      ],
    },
    klaviyo: {
      role: "Gerente Sênior → Diretor de Design de Produto",
      stage: "Martech · Série D até o IPO",
      skim: (f: Formatter) =>
        `Construí três equipes de design do zero e depois fui a autoridade de qualidade de design de uma organização de ${f.number(80)} pessoas.`,
      read: (f: Formatter) =>
        `Contratei ${f.number(16)} designers e ${f.number(2)} gerentes para Design Systems, Content Design e Internacionalização enquanto a organização crescia de ${f.number(12)} para ${f.number(80)} pessoas. Dei a palavra final em mais de ${f.number(160)} revisões de design no segundo semestre de ${f.number(2024, { useGrouping: false })}.`,
      results: [
        (f: Formatter) =>
          `PM fundador, designer e arquiteto do sistema de design Ascent: cerca de ${f.number(1000)} tokens, mais de ${f.number(50)} componentes novos e ${f.percent(0.81)} de cerca de ${f.number(2700)} componentes de formulário legados substituídos.`,
        (f: Formatter) =>
          `Liderei a estratégia de design da internacionalização como um de três responsáveis. O francês foi lançado no ${f.quarter(2, 2024)}, e a França se tornou o país de maior crescimento em novos negócios, com alta de mais de ${f.percent(0.65)} em um trimestre. Outros cinco idiomas vieram em ${f.monthYear(2024, 10, "long")}.`,
        (f: Formatter) =>
          `Como PM e designer dos experimentos do plano gratuito para o pago, aumentei em ${f.percent(0.14)} a conversão em ${f.number(7)} dias de contas novas com uma variante, e retirei outra após duas semanas, quando a ativação caiu.`,
        (f: Formatter) =>
          `O índice de engajamento da minha organização subiu de ${f.percent(0.83)} em ${f.number(2023, { useGrouping: false })} para ${f.percent(0.92)} no outono de ${f.number(2024, { useGrouping: false })} (hemisfério norte), ${f.number(22)} pontos acima da média da empresa. Cinco ou seis pessoas responderam a cada pergunta.`,
        (f: Formatter) =>
          `Reescrevi a escada de carreira, ${f.number(22)} habilidades em cinco níveis, e as orientações de promoção que a liderança de design usava para calibrar.`,
        "Construí eu mesmo o site de documentação do Ascent: uma primeira versão em uma semana, o site completo em duas.",
      ],
    },
    vertex: {
      role: "Diretor associado, UI/UX",
      stage: "Farmacêutica · Capital aberto",
      skim: "Primeira contratação de UX. Construí a equipe de Experience Design do zero.",
      read: "Fundei o VIA, um sistema de design baseado em web components, para que uma única fonte atendesse aos apps em Angular e em Vue. Trabalhei com a liderança de TI e de pesquisa para consolidar ferramentas de biologia, química e área clínica.",
      results: [
        (f: Formatter) =>
          `Conduzi o design como um serviço interno: ${f.number(38)} serviços em seis categorias, um padrão de testes de usabilidade e mais de ${f.number(100)} projetos até o início de 2021.`,
        "Liderei a pesquisa por trás de uma nova plataforma de triagem de alto rendimento, incluindo uma semana acompanhando cientistas no laboratório, e depois desenhei o app.",
        "Conduzi um fórum de design centrado no ser humano, aberto a todos os funcionários.",
      ],
    },
  },
  present: "presente",
  experiments: {
    wren: {
      stage: "encerrado",
      description: "Transformava os artigos salvos em episódios narrados.",
    },
    olllo: {
      stage: "encerrado",
      description: "Uma reflexão semanal sobre carreira. O post-mortem é público.",
    },
  },
} satisfies typeof En.work;

export const writing = {
  // One line per post, by the slug at the end of its address.
  blurbs: {
    "everyone-got-faster-nothing-shipped":
      "A IA multiplicou o que cada função produz. Sem contexto compartilhado, nada disso chega mais cedo aos clientes.",
    "scrappy-is-no-longer-faster-its-just":
      "A IA tirou a desculpa para cortar caminho. Ela não traz a disciplina.",
    "i-shipped-a-real-problem-and-nobody":
      "O que o beta de Olllo me ensinou: as pessoas podem descrever um problema com clareza e mesmo assim não aparecer para resolvê-lo.",
    "your-org-chart-decides-your-speed":
      "Estrutura vence força de vontade. Como a topologia das equipes define o teto da velocidade com que o design entrega.",
    "execution-collapsed-direction-didnt":
      "A IA está absorvendo a camada de produção do trabalho de design. O que sobra, e por que importa mais do que nunca.",
    "experience-strategy":
      "A IA torna fácil copiar recursos. A experiência em torno deles é o que os concorrentes não conseguem copiar.",
    "we-dont-manage-people-we-enable-them":
      "Capacitar pessoas, gerenciar processos, projetar sistemas. E os argumentos contra isso.",
    "taming-complexity-in-your-app":
      "Por que corrigir as bases de um app antes de acrescentar mais coisas a ele, e por onde começar.",
    "post-figma-design-real-ui-real-data":
      "O que muda quando a ferramenta de design deixa de ser um lugar separado do próprio produto.",
    "design-isnt-dead-it-just-needs-to":
      "O argumento para dividir o design em dois papéis incorporados, um em produto e outro em engenharia.",
    "breaking-free-from-micromanagement":
      "Micromanagement muitas vezes é falta de confiança. Como os designers podem conquistá-la comunicando para cima.",
    "case-study-contrast-checker":
      "Construindo uma ferramenta que verifica o contraste de cor tanto pela WCAG quanto pelo método APCA, mais novo.",
    "why-every-company-needs-a-ux-engineer":
      "O papel híbrido que resolve o problema do handoff: o que é, o que não é e quem contratar.",
    "innovating-beyond-user-data-and-feedback":
      "Quando seguir o que os usuários pedem e quando confiar em uma visão de para onde o produto deve ir.",
    "mastering-the-art-of-balancing-paradoxes":
      "Seis pares de forças opostas que os líderes precisam sustentar ao mesmo tempo no hipercrescimento.",
    "clarity-of-thought-and-clarity-of":
      "Saber por quê e o quê, depois saber como e quando. Uma boa estratégia precisa dos dois.",
    "building-future-proof-component-libraries":
      "Web components ou os do seu framework? Os prós e contras de cada um, e qual eu escolheria.",
    "unlocking-the-secret-to-becoming":
      "Por que aprender a habilidade ao lado da sua, como código front-end para um designer, faz a carreira andar mais rápido.",
    "the-silent-saboteur-how-avoiding":
      "O que acontece com uma equipe quando gerentes de design repassam o feedback crítico que deveriam dar.",
    "your-velocity-is-droppingheres-why":
      "Como a dívida de design e a dívida técnica atrasam uma startup, e como pagá-las sem parar.",
  } as Record<string, string>,
} satisfies typeof En.writing;

export const experience = {
  title: "Experiência",
  lede: "Liderança de design engineering em uma carreira como operador e fundador. Os resultados são quantificados sempre que possível.",
  currentExperiments: "Experimentos:",
  forRecruiters: "Para recrutadores",
  resume: "↓ Currículo (PDF)",
} satisfies typeof En.experience;

export const writingPage = {
  title: "Textos",
  lede: "Notas sobre liderança de design, produto nativo de IA e o ofício pós-Figma. Publicadas na <substack>Designing Forward</substack>.",
  selected: "Selecionados",
  allPosts: "Todos os posts",
  subscribeVia: "Assinar por",
  rss: "RSS →",
} satisfies typeof En.writingPage;

export const colophon = {
  title: "Colofão",
  p1: "Projetei este site e o construo com o Claude Code. Ele roda em Next.js 15 (App Router) e React 19, com módulos CSS puros e propriedades personalizadas de CSS. Sem biblioteca de sistema de design, sem CSS-in-JS, sem etapa de build além do próprio Next.js. Hospedado na <vercel>Vercel</vercel>.",
  p2: "Três fontes, servidas por <code>next/font/local</code> apenas com o subconjunto latino. A <petrona>Petrona</petrona> faz os itálicos de destaque; o corpo e a interface usam a <funnel>Funnel Sans</funnel>; metadados e rótulos pequenos usam a <dmmono>DM Mono</dmmono>.",
  p3: "Código-fonte no <github>GitHub</github>. Veja o código-fonte de qualquer página para o comentário de crédito da build no topo do <codehead>head</codehead>.",
  framework: "Framework",
  frameworkValue: "Next.js 15 · React 19 · TypeScript 5.8",
  hosting: "Hospedagem",
  hostingValue: "Vercel · Analytics + Speed Insights (sem bloqueio)",
  styling: "Estilos",
  stylingValue: "CSS Modules · tokens em propriedades personalizadas · sem pré-processador",
  type: "Tipografia",
  typeValue: "Petrona · Funnel Sans · DM Mono",
  colors: "Cores",
  gates: "Verificações de qualidade",
  lighthouseDesktop: "lighthouse · desktop",
  lighthouseMobile: "lighthouse · mobile",
  wcag: "wcag 2.1 aa",
  perf: "perf",
  a11y: "a11y",
  bp: "bp",
  seo: "seo",
  zeroViolations: "0 violações do axe-core",
  gateNote:
    "Última verificação em 12/05/2026. Categorias abaixo de 95 ou qualquer violação grave do axe bloqueiam o merge — veja <workflow>.github/workflows/quality.yml</workflow>.",
  reveal: "Revelação",
  revealValue: "IntersectionObserver, ativado por JS (quem não usa JS vê o conteúdo imediatamente)",
  domain: "Domínio e TLS",
  domainValue:
    "jasongrant.me · DNS pela <cloudflare>Cloudflare</cloudflare> · TLS pela <vercel>Vercel</vercel> (Let’s Encrypt)",
  newsletter: "Newsletter",
  newsletterValue: "<substack>Designing Forward</substack> no Substack",
  p4: "As páginas em coreano acrescentam <petrona2>Noto Serif KR</petrona2> e <funnel2>Noto Sans KR</funnel2>, carregadas só nelas.",
  bar: "Barra de configuração",
  barValue:
    "Detalhe, tema, idioma, acessibilidade, inspeção, verificações e Ask Jason, em cada página",
  themes: "Temas",
  themesValue: "Escuro, claro e alto contraste, cada um verificado com a WCAG 2.1 AA",
  languages: "Idiomas",
  languagesValue:
    "Inglês, francês, alemão, espanhol, português, italiano e coreano. Todos, menos o inglês, são traduzidos por máquina e indicados como tal.",
  repo: "Repositório",
} satisfies typeof En.colophon;
