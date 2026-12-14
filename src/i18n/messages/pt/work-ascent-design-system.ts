import type * as En from "../en/work-ascent-design-system";

// The Ascent Design System in Brazilian Portuguese. Machine translation of the English file.

export const ascentDesignSystem = {
  "the-problem": "O problema",
  "p-1":
    "Em 2021, o produto rodava sobre dois frameworks de front-end, sem ambiente de QA e sem versionamento. O antigo kit do Figma não batia com os componentes em React, então os engenheiros sobrescreviam componentes para reproduzir os designs. Outras 93 páginas legadas ainda precisavam ser reconstruídas em React.",
  "p-2":
    "O código era o problema menor. As equipes de produto temiam que mudanças no sistema de design mexessem nas métricas delas, então não queriam que suas áreas fossem modernizadas. Fiz uma rodada de conversas só para ouvir, voltei com 84 constatações e levei o diagnóstico e a estratégia ao CEO. O trabalho pela frente era mudar a forma como uma organização constrói, e a biblioteca de componentes era uma parte disso.",
  "what-i-decided": "O que decidi",
  "p-3":
    "<strong>Primeiro os elementos de formulário.</strong> Botões, campos de texto e menus de seleção eram inconsistentes tanto no design quanto na engenharia. Começar por ali significava demorar mais para ter uma vitória visível.",
  "p-4":
    "<strong>Terminar a conversão antes do redesign.</strong> Minha equipe assumiu 54 das cerca de 90 páginas legadas, em áreas do produto que não eram de nenhuma equipe de design. Adiei as sprints de design que modernizariam a aparência do produto, porque a conversão inacabada travava o rebranding.",
  "p-5":
    "<strong>Não a um site de documentação sob medida.</strong> Até agosto de 2022, só entre 1% e 8% da equipe de design já tinha aberto as diretrizes na nossa wiki. Foi proposto um site feito sob medida, e eu tinha definido de antemão os critérios para ele: viável, escalável e alinhado à estratégia. Em janeiro de 2023, ele tinha uma de seis aprovações, então cancelei o projeto. No lugar dele, construí o site no Zeroheight, com uma primeira versão em uma semana e o site completo em duas. Abrimos mão de um site sob medida. O substituto continuava em uso depois da minha saída.",
  "how-i-counted": "Como contei",
  "p-6":
    "A adoção é fácil de ter como meta e difícil de contar. Em dois anos, eu a contei de várias formas, e todas as contagens foram parciais.",
  "table-1": {
    caption: "Como contei",
    header: ["Contagem", "Quando", "O que cobria", "O que mostrou"],
    rows: [
      [
        "Auditoria de prontidão",
        "Fevereiro de 2023",
        "Componentes em 90 páginas",
        "20% vinham do sistema",
      ],
      [
        "Componentes de formulário",
        "Julho de 2023",
        "Cerca de 2.700 componentes de formulário legados",
        "2.203 substituídos, ou 81%",
      ],
      [
        "Quadro de auditoria",
        "Dezembro de 2023",
        "Todas as telas auditadas em nove áreas do produto",
        "Onde os componentes antigos ainda estavam",
      ],
    ],
  },
  "p-7":
    "Estas linhas não podem ser lidas como uma tendência. Elas cobrem coisas diferentes e contam de formas diferentes. É por isso que os 81% sempre andam junto com o denominador: são uma parcela dos componentes de formulário e não dizem nada sobre o resto do produto. Nenhuma contagem cobriu o produto inteiro, e nenhuma chegou a 90%.",
  "the-result": "O resultado",
  "p-8":
    "Em abril de 2024, o sistema já tinha mais de 50 componentes novos. Em julho de 2023, já eram 379 páginas de diretrizes. Em 2024, construí eu mesmo uma biblioteca de cerca de 1.000 tokens de design. As equipes por trás do sistema chegaram a 17 contratações enquanto a organização de design passava de 12 para 80 pessoas.",
  "p-9":
    "As ferramentas pegaram. Nosso plugin do Figma passou a ser obrigatório para os mockups finais em 2023. Em uma pesquisa de janeiro de 2024, das 20 pessoas que o usavam, 14 o usavam todos os dias.",
  "p-10":
    "Outras coisas ficaram aquém. As tabelas de dados legadas continuaram em uso por quase dois anos depois que as descontinuamos, o que travou uma atualização do React. Quando saí, em janeiro de 2025, os modos claro e escuro só tinham chegado ao produto atrás de uma flag interna.",
  "p-11":
    "Você pode ver a mesma ideia em ação neste site. Ligue Inspecionar em Configurar, e um componente diz o próprio nome e os tokens que usa. Troque o tema, e esses tokens mudam juntos.",
  "what-i-would-do-next-time": "O que eu faria da próxima vez",
  "p-12":
    "Definir adoção uma única vez, antes de fixar uma meta, e medi-la do mesmo jeito no produto inteiro, com periodicidade definida. E começar pelo medo. As equipes temiam que um componente alterado ou uma tela levemente refeita mexesse nas métricas delas. Eu pediria às lideranças de design e de produto que ajudassem suas equipes a superar isso desde o primeiro dia. Esse medo atrasou o sistema muito mais do que a biblioteca de componentes.",
} satisfies typeof En.ascentDesignSystem;
