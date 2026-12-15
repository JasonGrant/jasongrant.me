import type * as En from "../en/work-fidelity-by-intent";

// Fidelity by Intent in Portuguese. Machine translation of the English file of the same name.
export const fidelityByIntent = {
  "the-problem": "O problema",
  "p-1":
    "O trabalho com sinistros é uma cadeia de etapas. Cada uma depende dos dados e do que aconteceu antes. Um mockup estático mostra um único momento dessa cadeia, então as revisões viravam suposições sobre o resto.",
  "p-2":
    "Em abril de 2025, a equipe de design eram duas pessoas, um designer e eu. Não havia nenhuma equipe de engenharia designada para um protótipo. O que substituísse os mockups tinha de ser algo que eu conseguisse construir e manter no ar sozinho.",
  "what-i-decided": "O que decidi",
  "p-3":
    "<strong>Escolher a menor fidelidade que responde à pergunta por completo.</strong> Essa é a regra inteira. Há três níveis, e a pergunta decide qual usar.",
  "table-1": {
    caption: "O que decidi",
    header: ["Nível", "Onde vive", "Para que serve"],
    rows: [
      ["Esboço", "Figma ou um quadro branco", "Primeiras ideias e especificações anotadas"],
      [
        "Protótipo",
        "Um site em código que imita o produto",
        "Dados reais, estados ou uma visão à qual as pessoas precisam reagir",
      ],
      ["App em produção", "Código de produção", "Um padrão que já foi comprovado"],
    ],
  },
  "p-4":
    "<strong>Iterar fora da produção.</strong> Explorar rápido onde é barato. Depois, aplicar no app em produção o que funciona.",
  "p-5":
    "<strong>Manter o Figma, e mantê-lo pequeno.</strong> Nenhum dos meus arquivos do Figma tem edição datada entre 5 de junho e 26 de setembro de 2025. Foram 113 dias. O Figma de alta fidelidade dá muito trabalho e não deixa nada para reaproveitar, então, quando voltou, voltou para esboços e especificações anotadas. A equipe tem orientações sobre qual ferramenta usar, e nenhuma regra rígida.",
  "the-prototype": "O protótipo",
  "p-6":
    "Eu o criei em 14 de fevereiro de 2025, e em 25 de março ele já rodava na web. Ele tem a aparência e o comportamento do produto, com dados inventados. Pessoas de fora do design podem deixar comentários direto nele.",
  "p-7":
    "Ele provou seu valor duas vezes. Para o fórum de clientes de 2025, escrevi o roteiro e construí nele a demo da visão, entre julho e agosto. Essa demo foi reaproveitada em mais de 12 apresentações de vendas e contribuiu para três novos clientes.",
  "p-8":
    "A segunda foi nas configurações. O protótipo de julho de 2025 tinha uma página inicial de cartões com busca, e páginas em que se entrava com uma trilha de navegação. A versão construída em outubro manteve essa estrutura. Escrevi o plano, que gerou a base da construção, e passei quase todas as configurações existentes para novos componentes e um novo layout.",
  "who-can-do-this-work": "Quem consegue fazer este trabalho",
  "p-9":
    "Uma forma de trabalhar precisa de gente que saiba praticá-la. Escrevi o modelo de contratação em torno de dois tipos de designer. Um passa cerca de 70% do tempo em design e protótipos em código. O outro pende para o lado oposto e consegue levar até a produção. A revisão de portfólio pede que cada candidato construa uma página simples em código e a compartilhe.",
  "the-result": "O resultado",
  "p-10":
    "As novas configurações chegaram a todos os clientes em 18 de novembro de 2025. No plano da equipe para o segundo trimestre de 2026, 8 de 15 trabalhos de design eram protótipos. Esse é o plano, e ele não conta o que foi entregue.",
  "p-11":
    "Outras equipes agora constroem sobre essas configurações. Um ano depois do lançamento, outros engenheiros tinham construído dois terços das páginas de configurações sobre o mesmo framework, e as notas de versão tinham anunciado 35 novas configurações de seis equipes. Uma equipe construiu nele os controles de recursos: 63 chaves, 20 das quais os administradores das seguradoras podem mudar por conta própria.",
  "p-12":
    "Configurações mais fáceis de encontrar precisam de menos ajuda. Os tickets de mudança de configuração enviados ao suporte caíram cerca de um terço, de 24 por mês nos três meses antes do lançamento para 17 por mês no ano seguinte. A partir de abril de 2026, o suporte recebeu 2 pedidos para mudar as configurações que tinham passado para a aplicação, contra 34 nos oito meses anteriores.",
  "p-13":
    "Não tenho um número de antes e depois para a prática em si. Ela também tem um limite: os protótipos ainda não são exigidos antes de a empresa decidir investir, então pesam menos no roadmap do que poderiam.",
  "what-i-would-do-next": "O que eu faria a seguir",
  "p-14":
    "Acrescentar uma etapa de design à decisão de investimento. Um protótipo verificaria se uma solução é viável antes de o dinheiro ser aprovado. Quando o design faz algo que as pessoas podem tocar, a empresa se alinha atrás dele.",
} satisfies typeof En.fidelityByIntent;
