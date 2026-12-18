import type * as En from "../en/work-olllo-design-system-across-web-and-native";

// Design System Across Web + Native in Brazilian Portuguese. Machine translation of the English file.

export const designSystemAcrossWebAndNative = {
  "cross-platform-consistency-is-a-systems-problem-until-its-a-platform-problem":
    "A consistência multiplataforma é um problema de sistema até virar um problema de plataforma",
  "p-1":
    "O que aprendi tentando manter três superfícies consistentes sem uma equipe de design. Por que bibliotecas de componentes já não bastam na era da IA. E a defesa do que eu construiria no lugar, da próxima vez que alguém me entregar um monorepo em branco e uma chave de API do Claude.",
  opening: "Abertura",
  "p-2":
    "A consistência multiplataforma é um problema de sistema até virar um problema de plataforma. Essa é a versão curta do que aprendi tentando manter três superfícies do olllo visualmente coerentes.",
  "p-3":
    "A versão mais longa tem duas camadas, e o estudo de caso precisa percorrer as duas. A primeira camada é o trabalho em si: shadcn/ui como base de primitivas, NativeWind para levar a sintaxe do Tailwind ao app mobile em Expo, uma hierarquia de componentes em quatro camadas garantida pela constituição do projeto, um manifest do Next.js que torna o app web instalável como PWA. A segunda camada é a percepção de que o que eu tinha não era um sistema de design. Era uma biblioteca de componentes com as palavras “sistema de design” estampadas no pacote.",
  "p-4":
    "Essa distinção foi incômoda de um jeito útil. Eu tinha construído quatro sistemas de design antes do olllo (um em Angular, um em web components, um em React e um sobre o Chakra UI), e em todos a lição tinha sido a mesma. Os componentes não são o sistema. Os padrões são. As instruções de como um botão, um cabeçalho e uma seção interagem quando aparecem juntos são. Os tokens de cor, espaçamento, escala tipográfica e movimento são. O contrato de acessibilidade é. A camada de visualização que permite a quem não é engenheiro ver o que o sistema produz é. Uma biblioteca de componentes é um ingrediente. Um sistema de design é a receita.",
  "p-5":
    "Eu sabia disso desde o começo. Construí uma biblioteca de componentes mesmo assim, chamei de sistema de design e segui em frente. Aí a IA começou a compor os meus componentes, e a distância entre o que eu tinha e o que eu precisava começou a gritar.",
  "what-i-actually-built": "O que construí de fato",
  "p-6":
    "<code>packages/design-system</code> parece um sistema de design visto de fora. Por dentro, é uma biblioteca de componentes bem organizada:",
  "p-7":
    "Por baixo dela: shadcn/ui no estilo New York, cor base neutra, variáveis CSS para os temas, lucide para os ícones e uma família de componentes do kibo-ui trazida especificamente para as superfícies de chat e IA. O app mobile usa o mesmo vocabulário de classes do Tailwind por meio do NativeWind, com um <code>tailwind.config.ts</code> separado que espelha a configuração da web onde dá. O PWA é o app Next.js com um manifest declarado em <code>apps/app/app/manifest.ts</code>, então “três superfícies” é honesto, mas a terceira superfície é a segunda embrulhada.",
  "p-8":
    "O lugar de cada componente é regido pela hierarquia de quatro camadas da constituição do projeto: primitivas do sistema de design, componentes compartilhados do app, componentes do shell de layout e componentes da rota de um recurso. Essa hierarquia era o que o projeto tinha de mais próximo de uma documentação de padrões de verdade, e está documentada e garantida pelo speckit (<a1>Cultura como código</a1> trata disso).",
  "figure-1": {
    alt: "Diagrama das quatro camadas de componentes, das primitivas do sistema de design aos componentes de recurso.",
    description:
      "Quatro camadas empilhadas da hierarquia de componentes: Camada 01, primitivas do sistema de design em packages/design-system/components/ui/; Camada 02, primitivas compostas compartilhadas do app; Camada 03, moldura da página no shell de layout; Camada 04, componentes da rota de um recurso, com escopo em uma única rota.",
    caption:
      "A hierarquia de quatro camadas da constituição do projeto. A fronteira que cada camada faz valer é a única documentação formal de padrões que o sistema tem.",
  },
  "p-9":
    "O que falta nesse quadro, comparado a qualquer um dos quatro sistemas de design em que eu tinha trabalhado antes, é tudo o que transforma uma biblioteca de componentes em um sistema de design: padrões de composição documentados (quando usar um Card, um Item ou um Field, e o que cada um deve conter), tokens de movimento e diretrizes de movimento, um contrato de acessibilidade com opinião própria que vá além do que o shadcn entrega, uma camada de visualização que demonstre padrões em vez de componentes individuais e um lugar onde alguém que não é engenheiro pudesse revisar o que o sistema produz sem ler código.",
  "p-10":
    "Não construí nada disso. Lancei com o que era bom o bastante para um engenheiro compondo componentes à mão ou por prompt, e o estudo de caso abaixo é o que essa decisão custou.",
  "figure-2": {
    alt: "Uma caixa de componentes com setas para perguntas em aberto sobre tokens, padrões e acessibilidade.",
    description:
      "Uma biblioteca de componentes bem organizada: mais de 50 primitivas do shadcn/ui encaixotadas, com setas tracejadas que apontam para fora, rumo a perguntas sem resposta sobre tokens, padrões e o contrato de acessibilidade.",
  },
  "figure-3": {
    alt: "Diagrama de componentes cercados pelas camadas que os restringem, em que só os componentes foram lançados.",
    description:
      "Componentes mais as camadas que os restringem: tokens, padrões, acessibilidade e visualização ligados em torno de um nó central de componentes, com o nó de componentes marcado como a única peça de fato lançada.",
  },
  "what-shadcn-ui-gave-me-and-what-it-didnt": "O que o shadcn/ui me deu, e o que não deu",
  "p-11":
    "O shadcn/ui era a camada de primitivas certa para o olllo no momento em que o olllo foi construído. A flexibilidade é real (cada componente vive na sua base de código, personalizável arquivo por arquivo), a abrangência é considerável (mais de 50 primitivas de interface, somadas aos componentes de chat e IA do kibo-ui, me pouparam semanas só nas superfícies do assistente), e a integração com o Tailwind e com as ferramentas de IA em volta dele não tinha igual no início de 2026.",
  "p-12":
    "Também não é um sistema de design. Nada no shadcn/ui diz a você quando usar um <code>Card</code>, um <code>Item</code> ou um <code>Field</code> para uma lista de conquistas. Nada nele restringe o tamanho de um botão para combinar com o padrão do cabeçalho de página. Nada nele documenta a composição. A biblioteca entrega os componentes e sai do caminho, que é exatamente o que a torna útil e exatamente o que a torna insuficiente como único artefato na posição de sistema de design.",
  "p-13":
    "Eu escolheria o shadcn/ui de novo? Não. A conta mudou de duas formas desde que o olllo começou, e as duas empurram para construir algo sob medida.",
  "p-14":
    "A primeira mudança está no que eu valorizo. A estabilidade de longo prazo importa mais para mim agora do que importava na época. O shadcn coloca na sua base de código componentes que são seus, o que é bom, mas as convenções em volta deles não param de mudar. O Tailwind tem o seu próprio ciclo de versões que quebram compatibilidade. A combinação de NativeWind e Tailwind no lado mobile acrescenta mais uma peça móvel. Um sistema sob medida tem uma única superfície de estabilidade, o código que escrevi, sem incompatibilidades de versão entre camadas e sem convenções de terceiros evoluindo debaixo dos meus pés.",
  "p-15":
    "A segunda mudança é a capacidade da IA. O motivo de “construir do zero” ser proibitivamente lento no começo do olllo era que sistemas de design sob medida são meses de trabalho repetitivo de estrutura. A ajuda da IA melhorou o bastante para que o mesmo trabalho ande hoje bem mais rápido. O caminho de construir sob medida, que era inviável ao lado do trabalho de produto, é viável hoje e me deixaria em um lugar melhor no longo prazo do que recorrer ao shadcn.",
  "p-16":
    "No fim das contas: o shadcn era o certo para o ponto em que eu estava. O trade-off mudou. O próximo sistema que eu construir será meu de ponta a ponta, com a ajuda da IA acelerando a construção, e não uma biblioteca de terceiros acelerando a minha dependência.",
  "the-ai-composition-problem": "O problema da composição por IA",
  "p-17":
    "O momento mais claro que tenho para este estudo de caso é pequeno, específico e recorrente.",
  "p-18":
    "O padrão comum de cabeçalho de página em SaaS é um título à esquerda, uma trilha de navegação opcional acima dele e um botão de ação principal na extrema direita. Em toda a superfície autenticada do olllo, esse padrão aparece em todas as telas de lista e na maioria das telas de detalhe: Conquistas, Metas, Reflexões, Configurações, todas elas. O botão na extrema direita é a ação principal da página: <em>Nova conquista</em>, <em>Adicionar meta</em>, <em>Iniciar reflexão</em>. Existe um único tratamento visual canônico para esse botão, e nunca deveria haver variação.",
  "p-19":
    'Ao longo de trinta e oito recursos numerados, a IA às vezes renderizava esse botão com <code>size="default"</code> e às vezes com <code>size="sm"</code>. Não porque o prompt pedisse variação. Não porque eu quisesse variação. O modelo escolhia um tamanho, muitas vezes o certo, às vezes um menor, sem nenhum jeito confiável de prever qual.',
  "p-20":
    "Acrescentei freios e contrapesos. Convenções de componentes no CLAUDE.md. Exemplos no arquivo de especificação mais próximo. Uma nota na constituição. Restrições no nível dos tipos onde eu conseguia descer até lá. A variação continuou acontecendo.",
  "figure-4": {
    alt: "Dois cabeçalhos de página do olllo com botões de tamanhos diferentes.",
    description:
      "Captura lado a lado de dois cabeçalhos de página do app olllo: Conquistas com size=default (36px) à esquerda, Metas com size=sm (28px) à direita, os dois renderizados a partir do mesmo padrão canônico.",
    caption:
      "A variação que os usuários sentem sem saber nomear. A biblioteca de componentes a permite; o sistema de design que deveria tê-la impedido não existe.",
  },
  "p-21": "O diagnóstico tem duas partes.",
  "p-22":
    "A primeira parte é uma falha da biblioteca de componentes. O componente <code>Button</code> do shadcn recebe uma prop <code>size</code> com os valores <code>default</code>, <code>sm</code>, <code>lg</code> e <code>icon</code>, e <em>o componente não codifica o padrão do cabeçalho de página</em>. Não existe uma variante de <code>Button</code> chamada <code>pageHeaderPrimary</code> travada no tamanho canônico. A biblioteca de componentes é corretamente genérica e incorretamente silenciosa quanto ao padrão.",
  "p-23":
    'A segunda parte é a parte da IA, e é a parte nova. Um desenvolvedor solo que compõe componentes à mão, com uma biblioteca de componentes e sem sistema de design, será razoavelmente consistente ao longo do tempo, porque as mãos dele têm uma memória que o sistema de arquivos não tem. Um desenvolvedor solo que compõe componentes com um assistente de IA não tem nada dessa vantagem da memória das mãos. O assistente tem uma opinião sobre o tamanho do botão toda vez que gera um cabeçalho de página, e a opinião se desvia. O prompt de hoje produz <code>size="default"</code>. O prompt da semana que vem, sem nenhuma mudança relevante no contexto, produz <code>size="sm"</code>. O modelo não está errado; o modelo está inferindo corretamente a partir de uma biblioteca que não restringe a escolha.',
  "p-24":
    "Isso não é um problema do shadcn. É um problema da categoria. As bibliotecas de componentes pressupunham que o desenvolvedor era a garantia da consistência. Com a IA no circuito, quem toma as decisões de composição é o assistente, e uma biblioteca que não codifica padrões será composta de forma inconsistente.",
  "p-25":
    "A era da IA leva a exigência de um sistema de design de <em>útil</em> para <em>necessária</em>. Sem um, cada prompt é uma pequena aposta em que o modelo lembre como é a consistência no seu projeto. Algumas dessas apostas dão certo. Uma parte suficiente delas dá errado a ponto de um leitor atento sentir a inconsistência, mesmo sem conseguir nomeá-la.",
  "p-26":
    "É essa sensação que os usuários descrevem quando dizem que um produto parece estranho sem conseguir apontar nada específico. É a textura de um sistema inconsistente, e bibliotecas de componentes não conseguem impedi-la sozinhas.",
  "why-flexibility-is-the-cost": "Por que a flexibilidade é o custo",
  "p-27":
    "A leitura mais profunda disso vale para qualquer biblioteca de componentes flexível usada como base de um produto consistente, não só para o shadcn ou o Tailwind em particular.",
  "p-28":
    "Quanto mais flexível a biblioteca, mais variações um assistente de IA tem para escolher em qualquer prompt. Cada prop, cada variante, cada tamanho, cada classe de espaçamento é um grau de liberdade para o modelo. Uma biblioteca com cinco tamanhos de botão gera mais variação visual do que uma com dois. Uma biblioteca em que os Cards podem conter qualquer coisa gera mais variação do que uma com um padrão rígido de slots. Uma biblioteca em que a margem pode ser qualquer uma de vinte classes do Tailwind gera mais variação do que uma com três tokens de espaçamento predefinidos.",
  "figure-5": {
    alt: "Gráfico de linhas: quanto mais liberdade uma biblioteca dá, mais inconsistente o produto parece.",
    description:
      "Um gráfico de linhas que compara a inconsistência percebida com os graus de liberdade da biblioteca. A linha composta por humanos sobe suavemente de baixo a médio; a linha composta por IA a acompanha em um sistema bem restrito, mas sobe com força pelo território do shadcn/Tailwind e entra no “alto” quando tudo é flexível.",
    caption:
      "A composição por IA transforma flexibilidade em inconsistência muito mais rápido do que um humano compondo. O cruzamento acontece perto dos graus de liberdade do shadcn/Tailwind.",
  },
  "p-29":
    "É exatamente por isso que as pessoas amam o shadcn e o Tailwind. A flexibilidade é a graça da coisa. Antes da IA, essa flexibilidade permitia que desenvolvedores solo lançassem rápido e ajustassem tudo. Na era das ferramentas de IA, a mesma flexibilidade é o que faz o v0, o Lovable, o Bolt e geradores parecidos funcionarem: o modelo consegue atender a quase qualquer prompt porque as primitivas por baixo podem ser montadas em quase qualquer resultado.",
  "p-30":
    "A mesma propriedade que torna uma biblioteca boa para ferramentas de IA que constroem é o que a torna ruim para ferramentas de IA que compõem dentro de um produto existente. Quando o objetivo é uma interface com opinião própria que transmita uma sensação consistente em mais de quarenta superfícies, a flexibilidade é a inimiga. Os melhores sistemas de design são os que têm mais restrições: um jeito certo de renderizar um cabeçalho de página, um jeito certo de diagramar um card, um jeito certo de espaçar um formulário. As restrições são o que faz o sistema continuar sendo o sistema ao longo de centenas de composições.",
  "figure-6": {
    alt: "Dois cartões que comparam o que o modo construir e o modo compor precisam de uma biblioteca de componentes.",
    description:
      "Dois cartões com os rótulos MODO CONSTRUIR (v0, Lovable, Bolt: a flexibilidade permite que o modelo atenda a qualquer prompt) e MODO COMPOR (dentro de um produto com opinião própria: a flexibilidade é a fonte do desvio), sob o título “a mesma propriedade que torna uma biblioteca boa para ferramentas que constroem é o que a torna ruim para ferramentas que compõem dentro de um produto existente.”",
    caption: "O modo construir e o modo compor querem propriedades opostas das mesmas primitivas.",
  },
  "p-31":
    "O shadcn e o Tailwind ficam exatamente na ponta errada desse espectro para o objetivo da consistência. Isso não é uma crítica às bibliotecas; é reconhecer que as mesmas primitivas usadas em dois modos (construir algo rápido, ou compor com consistência dentro de algo que já existe) exigem propriedades opostas.",
  "the-platform-problem-reveals-itself": "O problema de plataforma aparece",
  "p-32":
    "Mesmo que cada componente tivesse sido perfeitamente consistente em toda a base de código, a consistência multiplataforma ainda teria sido o objetivo errado em alguns lugares.",
  "p-33":
    "O NativeWind me permitiu levar a sintaxe de classes do Tailwind para o app mobile em Expo, o que tornou barato escrever os estilos. O que ele não levou foram as convenções da plataforma. Usuários de iOS esperam que um painel deslize de baixo para cima com uma curva de easing específica, feche com um gesto específico e use as convenções de desfoque e profundidade do sistema. Usuários de Android esperam outros padrões. Um usuário da web não espera nem uma coisa nem outra. As classes do Tailwind não traduzem nada disso; elas traduzem propriedades visuais.",
  "p-34":
    "O resultado foi um app mobile que <em>parecia</em> consistente com o app web no nível do pixel e que, na mão, <em>dava a sensação</em> de algo levemente fora do lugar. Não quebrado. Não inutilizável. Mas aquele tipo de erro sutil que desenvolvedores nativos percebem em um segundo e do qual os apps com camada de tradução nunca se livram por completo.",
  "p-35":
    "<a2>Arquitetura solo</a2> trata em detalhe da reconsideração mais ampla do Expo. O ângulo do sistema de design é específico: o objetivo da consistência multiplataforma era, olhando para trás, o alvo errado para metade da superfície. Usuários nativos de iOS não ganham nada com um botão idêntico ao seu equivalente na web. Ganham com um botão que usa o comportamento de toque nativo do iOS, o feedback tátil e o peso visual típico da plataforma. A consistência multiplataforma que eu estava protegendo não protegia ninguém.",
  "p-36":
    "O enquadramento certo, olhando para trás: há superfícies em que a consistência multiplataforma é uma vantagem (marca, textos, cor de identidade) e superfícies em que ela é um imposto (padrões de interação, transições, vocabulário de gestos). Um sistema de design que não distingue umas das outras vai errar nas duas.",
  "the-storybook-gap": "A lacuna do Storybook",
  "p-37":
    "Bibliotecas de componentes precisam de uma camada de visualização. O Storybook é a resposta padrão na comunidade React, e o Storybook é um atrito por si só.",
  "p-38":
    "A compatibilidade entre versões é a pior parte. Atualizações de versão principal quebram stories, às vezes em silêncio. Os ecossistemas de add-ons ficam atrás do calendário de lançamentos do núcleo. Ir do CSF 2 para o CSF 3 não foi uma migração sem custo. Um monorepo que roda o Storybook com um app Next.js 16 e um sistema de design separado, baseado em Vite, tem pelo menos três lugares em que as versões podem discordar, e às vezes discordam.",
  "p-39":
    "Lancei o Storybook em <code>apps/storybook</code> porque a alternativa era não ter camada de visualização nenhuma. Não o mantive com o mesmo cuidado que o resto do monorepo. As stories se distanciaram dos componentes. Algumas foram reescritas a cada atualização do Storybook. No fim do projeto, o Storybook era um cemitério de documentação meio verdadeira, o que é pior do que não ter documentação em um ponto específico: o leitor confia em um Storybook meio verdadeiro do mesmo jeito que confia em um completo, e é induzido ao erro.",
  "p-40":
    "A lição não é que o Storybook seja ruim. O Storybook resolve um problema real, e não há uma resposta obviamente melhor no início de 2026. A lição é que ter a camada de visualização como uma peça separada de infraestrutura, com o próprio ciclo de atualização, o próprio catálogo de add-ons e a própria configuração, é um erro estrutural que o setor ainda não corrigiu.",
  "p-41":
    "Um sistema de design digno do nome não deveria exigir que a sua camada de visualização fosse um framework à parte, com quebras à parte. Componentes, padrões, tokens, testes de acessibilidade e documentação visual deveriam viver em um só sistema, atualizado em conjunto.",
  "what-id-take-into-another-product": "O que eu levaria para outro produto",
  "p-42":
    "Construir eu mesmo a camada de primitivas, com a ajuda da IA, em vez de recorrer ao shadcn/ui. O caminho de construir sob medida é viável hoje de um jeito que não era quando o olllo começou. A estabilidade de longo prazo (ser dono de cada componente, cada token, cada padrão, sem incompatibilidades de versão entre camadas) vale mais para mim agora do que a aceleração do primeiro dia que o shadcn oferecia.",
  "p-43":
    "Tratar a biblioteca de componentes como um ingrediente, não como o sistema inteiro. Documentar os padrões de composição de forma explícita, em um lugar que os assistentes de IA leiam em toda sessão. O CLAUDE.md é um desses lugares; uma versão mais rica seria um <code>patterns.md</code> por pacote, com exemplos concretos de como é uma boa composição e do que evitar.",
  "p-44":
    "Distinguir consistência multiplataforma de tradução multiplataforma. Marca e identidade devem ser consistentes entre as superfícies. Padrões de interação devem seguir a convenção da plataforma. Leve a sintaxe do Tailwind de uma superfície para outra se isso ajudar, mas pare de fingir que o resultado é o mesmo produto em todo lugar.",
  "p-45":
    "Pular o Storybook enquanto algo fundamental não mudar no jeito como ele é mantido. Usar uma solução de escopo menor (uma única rota de documentação no pacote design-system, gerada a partir do código real, atualizada no build) até que o setor produza uma camada de visualização unificada que não quebre sozinha.",
  "p-46":
    "O que eu não levaria adiante de jeito nenhum é a crença não dita de que uma biblioteca de componentes mais tokens é igual a um sistema de design. Não é, e o próximo produto que eu construir vai ser honesto quanto a isso desde o primeiro dia.",
  "the-future-id-build-toward": "O futuro que eu construiria",
  "p-47":
    "O futuro dos sistemas de design na era da IA é um único sistema integrado, não uma colcha de retalhos de sistemas separados.",
  "p-48":
    "Hoje, a configuração solo responsável cola várias peças umas às outras: uma biblioteca de primitivas, uma camada de tokens, testes de acessibilidade à parte, documentação de padrões no CLAUDE.md ou algo parecido, Storybook para revisão visual, uma biblioteca de movimento e a memória das mãos do desenvolvedor segurando tudo. Cada peça tem o próprio ciclo de atualização e o próprio jeito de ficar desatualizada. As frestas entre elas são onde a IA compõe de forma inconsistente.",
  "figure-7": {
    alt: "Lista das sete peças separadas que formam um sistema de design hoje.",
    description:
      "Uma lista em duas colunas com as sete peças que, coladas, se aproximam de um sistema de design hoje: biblioteca de primitivas (shadcn/ui), camada de tokens (configuração do Tailwind), testes de acessibilidade (à parte), documentação de padrões (CLAUDE.md), visualização (Storybook), biblioteca de movimento (à parte), memória das mãos (o desenvolvedor). Rodapé: 7 ciclos de atualização · 7 jeitos de ficar desatualizado.",
    caption:
      "Sete peças, sete ciclos de atualização. As frestas entre elas são onde a IA compõe de forma inconsistente.",
  },
  "p-49":
    "O sistema que eu construiria unificaria tudo isso em uma única fonte de verdade que tanto humanos quanto assistentes de IA conseguem ler e respeitar:",
  "list-1": [
    "Componentes, tokens e padrões em um só pacote, versionados juntos",
    "Padrões de composição expressos como tipos, para que a IA veja a restrição e o humano veja a demonstração",
    "Contratos de acessibilidade codificados nos tipos dos componentes, não testados a posteriori",
    "Uma camada de visualização embutida, gerada da mesma fonte que os componentes, sem um Storybook à parte para se distanciar",
    "Uma camada que fiscaliza os padrões e pega “tamanho errado para este contexto” do mesmo jeito que o TypeScript pega “tipo errado para este argumento”",
  ],
  "p-50":
    "As peças existem hoje em fragmentos. Costurá-las é o que a era da IA está pedindo. Alguém vai construir isso, porque o custo de não ter se acumula a cada prompt que acrescenta uma pequena inconsistência a um produto que deveria parecer coerente.",
  "figure-8": {
    alt: "Anéis concêntricos dos tokens à visualização, lançados juntos sob uma única versão.",
    description:
      "Anéis concêntricos com rótulos, do centro para fora: Tokens (uma só fonte), Componentes, Movimento, Acessibilidade, Padrões, Visualização, todos envolvidos por um arco tracejado que diz “uma só versão · lançados juntos” e um único número de versão abaixo.",
    caption:
      "O sistema de que a era da IA precisa. Uma fonte de verdade, uma versão, um lugar aonde humanos e assistentes vão para aprender como é a consistência neste produto.",
  },
  "where-this-leaves-us": "Onde isso nos deixa",
  "p-51":
    "Um sistema de design na era da IA deixou de ser infraestrutura opcional para produtos que querem parecer coerentes. As decisões de composição estão acontecendo, quer o sistema as codifique ou não; a questão é se acontecem com restrições ou com desvio.",
  "p-52":
    "As bibliotecas de componentes resolveram um problema real na era em que quem compunha era o desenvolvedor. Essa era mudou debaixo dos nossos pés, e as bibliotecas não acompanharam. A disciplina provisória (padrões de composição explícitos em lugares que a IA vai ler, tratar a consistência como um contrato e não como uma esperança, distinguir as superfícies em que a consistência ajuda daquelas em que atrapalha) é o trabalho de fazer a ponte até que o setor produza um sistema que feche a lacuna.",
  "p-53":
    "O que construí para o olllo foi o melhor que eu podia lançar sozinho no tempo que tinha. O que aprendi construindo é a metade mais interessante deste estudo de caso, e a parte que eu levaria para qualquer coisa que construir a seguir.",
} satisfies typeof En.designSystemAcrossWebAndNative;
