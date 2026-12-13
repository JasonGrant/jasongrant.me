import type * as En from "../en/config";

// The configuration bar, the bottom bar and their panels. Client-safe: strings only, with
// {name} placeholders filled by fill() in src/i18n/fill.ts.
export const config = {
  title: "Configurar",
  intro: "Cada controle aqui é trabalho que eu fiz. Aperte i para ver onde usei.",
  hide: "Ocultar",
  show: "Mostrar a barra de configuração",
  configure: "Configurar",
  close: "Fechar",
  off: "Desligado",
  on: "Ligado",
  rows: {
    depth: "Profundidade",
    theme: "Tema",
    language: "Idioma",
    accessibility: "Acessibilidade",
    inspect: "Inspecionar",
    gates: "Verificações",
    ask: "Pergunte ao Jason",
  },
  info: {
    label: "Onde usei isto: {row}",
    public: "público",
    unlisted: "não listado hoje",
    moves: "passa para o hypoth.ai",
    whereLabel: "Onde usei",
    moreLabel: "Saiba mais",
  },
  depth: {
    stops: ["Visão rápida", "Ler", "Tudo"],
    hints: [
      "O título e os principais resultados",
      "O suficiente para saber se devemos conversar",
      "Cada detalhe, para olhar de perto",
    ],
    readout: "{words} palavras · {time}",
  },
  theme: { dark: "Escuro", light: "Claro", contrast: "Alto contraste" },
  popovers: {
    depth: {
      heading: "Contar uma história no tamanho que o leitor tem.",
      where: "Este site. Cada página abre com o resultado e deixa você descer uma camada.",
      more: [{ kind: "unlisted", label: "Internacionalização na Klaviyo" }],
    },
    theme: {
      heading: "Arquitetura de tokens: uma única fonte de verdade, muitas superfícies.",
      where:
        "Klaviyo: Ascent, cerca de 1.000 tokens de design. Hypoth: um sistema de design para web e nativo.",
      more: [
        {
          kind: "link",
          label: "Sistema de design para web e nativo",
          href: "https://hypoth.ai/",
          moves: true,
        },
        {
          kind: "link",
          label: "Sistema de design Ascent",
          href: "https://www.ascentdesignsystem.com/",
        },
      ],
    },
    language: {
      heading: "Projetar um produto para funcionar em todos os idiomas em que é lançado.",
      where:
        "Klaviyo. Como um dos três responsáveis, liderei a estratégia de design do lançamento que levou o produto de apenas inglês a sete idiomas em menos de um ano, e criei do zero a equipe de design de Internacionalização. A lista aqui são esses sete.",
      more: [{ kind: "unlisted", label: "Internacionalização na Klaviyo" }],
    },
    accessibility: {
      heading: "Projetar para pessoas que leem, enxergam e navegam de formas diferentes.",
      where: "Este site. Um release só sai quando o axe não reporta nenhuma violação.",
      more: [
        {
          kind: "link",
          label: "Estudo de caso: Contrast Checker",
          href: "https://mrjasongrant.substack.com/p/case-study-contrast-checker",
        },
      ],
    },
    inspect: {
      heading: "Sistemas de design: componentes, tokens e as regras entre eles.",
      where:
        "Klaviyo: PM fundador, designer e arquiteto de sistemas do Ascent Design System, cerca de 1.000 tokens e mais de 50 componentes novos. Hi Marley: duas bibliotecas de componentes legadas desativadas em favor de um único sistema de design.",
      more: [
        {
          kind: "link",
          label: "Sistema de design Ascent",
          href: "https://www.ascentdesignsystem.com/",
        },
        { kind: "unlisted", label: "App Shell Evolution" },
      ],
    },
    gates: {
      heading: "Tratar a qualidade de engenharia como regra de release.",
      where:
        "Este site. Um release precisa marcar 95+ no Lighthouse em cada página principal e passar no axe sem violações.",
      more: [
        { kind: "link", label: "Colofão", href: "/colophon", local: true },
        {
          kind: "link",
          label: "Arquitetura e tecnologia",
          href: "https://hypoth.ai/",
          moves: true,
        },
      ],
    },
    ask: {
      heading: "Construir uma interface de IA e controlar o que ela vai dizer.",
      where: "Hypoth. Construí dois produtos de IA sozinho e levei os dois até o beta.",
      more: [
        {
          kind: "link",
          label: "Ofício em produtos de IA",
          href: "https://hypoth.ai/",
          moves: true,
        },
      ],
    },
  },
  dock: {
    tablist: "Abrir ferramentas",
    minimize: "Minimizar",
    expand: "Expandir",
    closeTab: "Fechar {name}",
  },
  language: {
    tab: "Idioma",
    control: "Idioma",
    columns: {
      language: "Idioma",
      number: "Número",
      percent: "Percentual",
      plural: "Plural",
      date: "Data",
      range: "Intervalo",
      list: "Lista",
      compact: "Compacto",
      currency: "Moeda",
    },
    pluralSample: "{n} itens",
    pluralOne: "{n} item",
    pluralOther: "{n} itens",
    listSample: ["Design", "código", "escrita"],
  },
  a11y: {
    tab: "Acessibilidade",
    simulation: "Simulação",
    whatIDid: "O que eu fiz",
    modes: {
      cvd: "Visão de cores",
      zoom: "Zoom de 200%",
      contrast: "Mais contraste",
      kbd: "Teclado",
      sr: "Leitor de tela",
    },
    cvd: {
      protan: "Protanopia",
      deutan: "Deuteranopia",
      tritan: "Tritanopia",
      mono: "Acromatopsia",
      label: "Tipo de visão de cores",
    },
    narration: {
      cvd: "É assim que a página aparece com as cores que você escolhe, para ver quais pistas continuam funcionando.",
      zoom: "A coluna da página no dobro do tamanho, como leria quem usa zoom.",
      contrast:
        "A página no tema de alto contraste, como a veria quem precisa de separação mais forte.",
      kbd: "A ordem em que o teclado percorre a página, numerada. Nada aqui exige mouse.",
      sr: "A página como o leitor de tela a entrega: marcos, títulos, listas e links, um ponto de cada vez.",
    },
    did: {
      cvd: "Nenhum significado depende só da cor: cada status diz em palavras o que é.",
      zoom: "O layout colapsa em uma coluna, e nada é cortado nem se sobrepõe.",
      contrast:
        "Todo par de texto fica acima de 4,5:1 nos três temas; o tema de alto contraste fica acima de 15:1.",
      kbd: "Todo controle é alcançável em uma ordem lógica, com anel de foco visível.",
      sr: "Marcos, títulos e nomes de links são elementos reais, então a página é lida em ordem.",
    },
    previous: "Anterior",
    next: "Próximo",
    stopOf: "Ponto {n} de {total}",
    caption: "Legenda",
    nextHeading: "Próximo título",
    nextLink: "Próximo link",
    speak: "Ler em voz alta",
    noStops: "Nada para ler nesta página.",
    focusStop: "Focar {n}",
    roles: {
      banner: "banner",
      navigation: "navegação",
      main: "principal",
      contentinfo: "rodapé",
      heading: "título nível {n}",
      list: "lista, {n} itens",
      link: "link",
      button: "botão",
      text: "texto",
    },
  },
  inspect: {
    tab: "Inspecionar",
    empty: "Selecione um componente na página para ver do que ele é feito.",
    file: "Arquivo",
    props: "Props",
    size: "Tamanho",
    type: "Tipografia",
    color: "Cor",
    spacing: "Espaçamento",
    grid: "Mostrar a grade",
    gridShown: "Grade visível",
    gridHidden: "Grade oculta",
    none: "nenhum",
    tagFor: "Inspecionar {name}",
  },
  gates: {
    tab: "Verificações",
    live: "Checagens nesta página",
    run: "Executar as verificações",
    running: "Checando {n} de {total}",
    idle: "Resultados ao vivo. Execute para ver cada checagem.",
    done: "{pass} de {total} passaram em {time}",
    pass: "passou",
    fail: "falhou",
    pending: "aguardando",
    checks: {
      cls: "Mudança de layout desde o carregamento",
      contrast: "Menor contraste de texto",
      size: "Menor texto",
      headings: "Títulos em ordem",
      links: "Links com nome",
      lang: "Idioma declarado",
    },
    thresholds: {
      cls: "0,000",
      contrast: "4,5:1 ou mais",
      size: "13 px ou mais",
      headings: "Um h1, nenhum pulado",
      links: "Todos os links",
      lang: "Igual ao da página",
    },
    yes: "Sim",
    no: "Não",
    outOf: "{n} de {total}",
    releaseRule:
      "Cada release precisa marcar 95 ou mais no Lighthouse (90 em desempenho nos estudos de caso) e passar no axe sem violações.",
    latestOk: "Última execução passou",
    latestFail: "Última execução não passou",
    viewRun: "Ver a execução",
  },
  ask: {
    summaryOn: "Ligado",
    summaryOff: "Desligado",
  },
  status: {
    summaryGates: "{pass} de {total} passam",
  },
} satisfies typeof En.config;
