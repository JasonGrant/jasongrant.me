import type { Formatter } from "../../format";
import type * as En from "../en/pages";

// Prose for the four listed pages and the shared work and writing data.
// Essay titles and product names are not here: they stay in src/content and render with
// lang="en". Strings with <tag>…</tag> markers are rendered by src/i18n/rich.tsx.

export const site = {
  jobTitle: "Diretor de Design de Produto",
  bio: "Jason Grant é um líder de design engineering: um líder sênior de design de produto que entrega código em produção. Ele lidera o design de produto na Hi Marley e fundou a Hypoth, um estúdio de produtos de IA. Antes, liderou equipes de design na Klaviyo e na Vertex Pharmaceuticals, onde construiu organizações de design do zero.",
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
      "Diretor de Design de Produto na Hi Marley. Fundador da Hypoth, um estúdio de produtos de IA. Escreve a Designing Forward no Substack.",
    twitterDescription:
      "Diretor de Design de Produto na Hi Marley. Fundador da Hypoth, um estúdio de produtos de IA.",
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
      "Fontes, framework, hospedagem e tokens de design do jasongrant.me. Feito à mão em Next.js 15 + React 19, com CSS puro.",
    ogTitle: "Colofão — jasongrant.me",
    ogDescription: "Fontes, framework, hospedagem e tokens de design.",
  },
} satisfies typeof En.meta;

export const home = {
  headline:
    "Sou um líder de design que <em>entrega código em produção</em><dot>.</dot> Lidero o design na Hi Marley e fundei a <em>Hypoth</em><dot>,</dot> um estúdio de produtos de IA.",
  context:
    "Lidero o design de produto na <marley>Hi Marley</marley>, onde estou consolidando o front-end em um só sistema de design, desenhando experiências nativas de IA de ponta a ponta e entregando código em produção junto com a engenharia. Antes da Hi Marley, liderei equipes de design na <klaviyo>Klaviyo</klaviyo> e na <vertex>Vertex</vertex>, e construí organizações de design do zero nas duas. Fundei a <hypoth>Hypoth</hypoth>, um pequeno estúdio de produtos de IA, onde escrevemos a pergunta primeiro e entregamos pouco, mas certo.",
  now: [
    "liderando o design @ <hi-marley>Hi Marley</hi-marley>",
    "construindo <wren>Wren</wren> e <olllo>Olllo</olllo> @ Hypoth",
    "escrevendo a <substack>Designing Forward</substack> no Substack",
  ],
  updated: (f: Formatter) => `atualizado em ${f.monthYear(2026, 5).toLowerCase()}`,
  workHeading: "Trabalhos selecionados",
  writingHeading: "Textos selecionados",
  allWriting: "Todos os textos no Substack",
  currentExperiments: "Experimentos atuais",
} satisfies typeof En.home;

export const work = {
  entries: {
    "hi-marley": {
      role: "Diretor de Design de Produto",
      stage: "Insurtech · Série B",
      sentences: [
        "Lidero o design em todas as superfícies do produto, reportando ao CPO.",
        "Estabeleci um modelo de fidelidade de design em três níveis — código de produção, camadas no Figma e um site de protótipos interativos na Vercel — escolhido pela intenção, não por padrão.",
        "Consolidei quatro bibliotecas de componentes legadas em um único sistema de design de produção.",
      ],
      bullets: [
        "Estabeleci um modelo de fidelidade de design em três níveis (código de produção, camadas no Figma e um site de protótipos interativos na Vercel) escolhido pela intenção, não por padrão. Troquei handoffs de fidelidade única por um sistema em que cada nível conquista o seu uso.",
        "Consolidei quatro bibliotecas de componentes legadas em um único sistema de design de produção, usado por todas as superfícies do produto.",
        "Integrei o design ao fluxo de trabalho da engenharia entregando código em produção junto com a equipe, em vez de handoffs.",
      ],
    },
    hypoth: {
      role: "Fundador",
      stage: "",
      sentences: [
        "Um estúdio de produtos de IA.",
        "Começamos cada um com uma pergunta em que não paramos de pensar, e então construímos um experimento para testá-la.",
      ],
      bullets: [
        "Fundei um estúdio estruturado como uma sequência de experimentos guiados por hipóteses. O padrão: escrever a pergunta primeiro, entregar pouco e publicar uma nota de continuação ou um post-mortem, de qualquer forma.",
        "Hoje conduz dois experimentos, em beta (Wren) e em ideação (Olllo); adiei um terceiro (interface conversacional de IA, H-04) até fechar a v1 das propriedades públicas do estúdio.",
      ],
    },
    klaviyo: {
      role: "Gerente Sênior → Diretor de Design de Produto",
      stage: "Martech · Série D até o IPO",
      sentences: [
        "Fui a única autoridade de qualidade de design em uma organização de 80 pessoas depois que o VP de Design saiu, e a principal aprovação de design em PRDs.",
        "Construí três equipes de design do zero (Sistemas de Design, Content Design, Internacionalização) enquanto a organização crescia de 12 para 80 pessoas, incluindo o sistema de design Ascent.",
        (f: Formatter) =>
          `Conduzi experimentos de crescimento, incluindo um teste de conversão do plano gratuito para o pago que aumentou a conversão em 28 dias em ${f.signedPercent(0.007)} absoluto e foi lançado para todos.`,
      ],
      bullets: [
        (f: Formatter) =>
          `Após a saída do VP de Design, fui a única autoridade de qualidade de design em uma organização de ${f.number(80)} pessoas: o único aprovador de mais de ${f.number(160)} revisões de design em todas as áreas de produto, incluindo ventures e IA.`,
        (f: Formatter) =>
          `Construí três equipes de design do zero (Sistemas de Design, Content Design, Internacionalização), levando o grupo a ${f.number(16)} ICs e ${f.number(2)} gerentes enquanto a organização de design passava de ${f.number(12)} para ${f.number(80)} pessoas.`,
        (f: Formatter) =>
          `PM fundador, designer e arquiteto de sistemas do sistema de design Ascent: cerca de ${f.number(1000)} tokens de design, mais de ${f.number(50)} componentes novos e ${f.number(2203)} de ~${f.number(2700)} componentes de formulário legados substituídos.`,
        (f: Formatter) =>
          `Liderei a estratégia de design da iniciativa de internacionalização da empresa: o francês foi lançado em ${f.quarter(2, 2024)} como o primeiro idioma da plataforma além do inglês, seguido de mais cinco idiomas até ${f.quarter(3, 2024)}.`,
        (f: Formatter) =>
          `Conduzi experimentos de crescimento, incluindo um teste de conversão do plano gratuito para o pago que aumentou a conversão em 28 dias em ${f.signedPercent(0.007)} absoluto e foi lançado para todos.`,
      ],
    },
    vertex: {
      role: "Head de Design",
      stage: "Farmacêutica · Capital aberto",
      sentences: [
        "Construí e liderei a equipe de Experience Design do zero.",
        "Criei o sistema de design.",
        "Atuei com o C-level na consolidação de plataformas em biologia, química, clínica e gestão do conhecimento executivo.",
      ],
      bullets: [
        "Construí e liderei a equipe de Experience Design do zero dentro de uma biotech da Fortune 500.",
        "Criei o primeiro sistema de design da empresa, consolidando ferramentas em biologia, química, clínica e gestão do conhecimento executivo.",
        "Reportei ao C-level e atuei em parceria com ele na estratégia de consolidação de plataformas.",
      ],
    },
  },
  present: "presente",
  links: { ascent: "Sistema de design Ascent" },
  experiments: {
    wren: {
      stage: "em beta",
      description:
        "Os artigos que você salva viram um podcast curto e privado, para ouvir em qualquer lugar.",
    },
    olllo: {
      stage: "",
      description: "Um acompanhamento de crescimento na carreira para quem faz o trabalho.",
    },
  },
} satisfies typeof En.work;

export const writing = {
  // Blurbs by the slug at the end of each post's address.
  blurbs: {
    "your-org-chart-decides-your-speed":
      "Estrutura vence força de vontade. Como a topologia das equipes define o teto da velocidade com que o design entrega.",
    "execution-collapsed-direction-didnt":
      "A IA está absorvendo a camada de produção do trabalho de design. O que sobra, e por que importa mais do que nunca.",
    "post-figma-design-real-ui-real-data":
      "O que muda quando a ferramenta de design deixa de ser um lugar separado do próprio produto.",
    "design-isnt-dead-it-just-needs-to":
      "O argumento para dividir o design de produto em uma trilha de ofício e uma de liderança — e por que as duas precisam ser sêniores.",
    "why-every-company-needs-a-ux-engineer":
      "O papel híbrido que resolve o problema do handoff — o que é, o que não é e quem contratar.",
  } as Record<string, string>,
} satisfies typeof En.writing;

export const experience = {
  title: "Experiência",
  lede: "Liderança de design engineering em uma carreira como operador e fundador. Os resultados são quantificados sempre que possível.",
  currentExperiments: "Experimentos atuais:",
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
  p1: "Este site é feito à mão em Next.js 15 (App Router) e React 19, com módulos CSS puros e propriedades personalizadas de CSS. Sem biblioteca de sistema de design, sem CSS-in-JS, sem etapa de build além do próprio Next.js. Hospedado na <vercel>Vercel</vercel>.",
  p2: "Três fontes, servidas por <code>next/font/google</code> apenas com o subconjunto latino. A <petrona>Petrona</petrona> faz os itálicos de destaque; o corpo e a interface usam a <funnel>Funnel Sans</funnel>; metadados e rótulos pequenos usam a <dmmono>DM Mono</dmmono>.",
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
