/**
 * Banco de perguntas do EcoQuiz.
 *
 * Para adicionar ou editar perguntas, siga o mesmo formato:
 * - id: identificador único (string)
 * - category: uma das chaves de `categories.js`
 * - question: enunciado
 * - options: quatro alternativas { id, text }
 * - correctId: id da alternativa correta
 * - explanation: explicação curta exibida após a resposta
 * - tip: dica prática relacionada ao tema
 *
 * As alternativas são embaralhadas a cada nova partida.
 */
export const questions = [
  {
    id: 'energia-aparelhos',
    category: 'agua-energia',
    question: 'Qual atitude ajuda a reduzir o consumo de energia elétrica em casa?',
    options: [
      { id: 'a', text: 'Deixar as luzes acesas durante o dia.' },
      { id: 'b', text: 'Desligar aparelhos que não estão sendo utilizados.' },
      { id: 'c', text: 'Manter a televisão ligada mesmo sem ninguém assistindo.' },
      { id: 'd', text: 'Deixar o carregador conectado permanentemente.' },
    ],
    correctId: 'b',
    explanation:
      'Desligar aparelhos que não estão sendo utilizados ajuda a evitar o consumo desnecessário de energia. Mesmo em modo de espera (stand-by), TVs, micro-ondas e carregadores continuam gastando eletricidade.',
    tip: 'Use filtros de linha com interruptor para desligar vários aparelhos de uma vez e, ao comprar eletrodomésticos, prefira os que têm o selo Procel.',
  },
  {
    id: 'consumo-garrafa',
    category: 'consumo',
    question: 'Qual escolha pode gerar economia a longo prazo?',
    options: [
      { id: 'a', text: 'Comprar garrafas descartáveis todos os dias.' },
      { id: 'b', text: 'Utilizar uma garrafa reutilizável.' },
      { id: 'c', text: 'Comprar produtos sem verificar a necessidade.' },
      { id: 'd', text: 'Trocar objetos que ainda estão funcionando.' },
    ],
    correctId: 'b',
    explanation:
      'Uma garrafa reutilizável substitui centenas de garrafas descartáveis ao longo do ano. Você economiza dinheiro e evita que o plástico de uso único vá parar em aterros, rios e oceanos.',
    tip: 'Deixe uma garrafa, uma caneca ou uma marmita sempre na bolsa ou na mochila. Muitos lugares oferecem água filtrada para reabastecer.',
  },
  {
    id: 'alimentos-validade',
    category: 'alimentos',
    question: 'O que podemos fazer para evitar o desperdício de alimentos?',
    options: [
      { id: 'a', text: 'Comprar mais alimentos do que precisamos.' },
      { id: 'b', text: 'Organizar os alimentos e consumir primeiro os que vencem antes.' },
      { id: 'c', text: 'Jogar fora alimentos próximos da validade sem verificar suas condições.' },
      { id: 'd', text: 'Preparar sempre quantidades maiores do que o necessário.' },
    ],
    correctId: 'b',
    explanation:
      'Organizar a geladeira e a despensa pela data de validade, deixando à frente o que vence antes, evita que alimentos estraguem esquecidos no fundo do armário.',
    tip: 'Adote a regra “primeiro que vence, primeiro que sai” e planeje as refeições da semana antes de ir às compras.',
  },
  {
    id: 'domestica-mercado',
    category: 'domestica',
    question: 'Na hora de fazer as compras do mês, qual atitude ajuda mais a economizar?',
    options: [
      { id: 'a', text: 'Ir ao mercado com fome e sem lista, decidindo tudo na hora.' },
      { id: 'b', text: 'Fazer uma lista com o que falta em casa e comparar o preço por quilo ou por litro.' },
      { id: 'c', text: 'Levar sempre a embalagem maior, porque ela sempre sai mais barata.' },
      { id: 'd', text: 'Comprar tudo o que estiver em promoção, mesmo sem precisar.' },
    ],
    correctId: 'b',
    explanation:
      'A lista evita compras por impulso, e comparar o preço por unidade de medida mostra qual opção é realmente mais barata. Nem sempre a embalagem maior ou a promoção compensam.',
    tip: 'Muitos mercados informam na etiqueta da prateleira o preço por kg ou por litro. Use essa informação para comparar marcas e tamanhos e evite fazer compras com fome.',
  },
  {
    id: 'reciclagem-embalagens',
    category: 'reciclagem',
    question: 'Qual é a forma correta de separar embalagens para a reciclagem?',
    options: [
      { id: 'a', text: 'Misturar tudo no mesmo saco, junto com restos de comida.' },
      { id: 'b', text: 'Retirar o excesso de resíduos, deixar secar e separar do lixo orgânico.' },
      { id: 'c', text: 'Queimar as embalagens no quintal para diminuir o volume.' },
      { id: 'd', text: 'Deixar as embalagens em terrenos baldios ou bueiros.' },
    ],
    correctId: 'b',
    explanation:
      'Embalagens sujas ou misturadas a restos de alimento contaminam outros materiais e dificultam o trabalho das cooperativas de catadores. Uma enxaguada rápida, com a água que sobrou da louça, já resolve.',
    tip: 'Separe pelo menos em dois grupos: recicláveis secos (papel, plástico, metal e vidro) e lixo orgânico. Confira os dias da coleta seletiva no seu bairro.',
  },
  {
    id: 'agua-torneira',
    category: 'agua-energia',
    question: 'Qual hábito ajuda a economizar água no dia a dia?',
    options: [
      { id: 'a', text: 'Lavar a calçada com mangueira toda semana.' },
      { id: 'b', text: 'Deixar a torneira aberta enquanto escova os dentes.' },
      { id: 'c', text: 'Fechar a torneira ao escovar os dentes e tomar banhos mais curtos.' },
      { id: 'd', text: 'Descongelar alimentos debaixo da água corrente.' },
    ],
    correctId: 'c',
    explanation:
      'Uma torneira aberta pode gastar cerca de 12 litros de água em 5 minutos. Fechá-la durante a escovação e encurtar o banho reduz o consumo de água e, com chuveiro elétrico, também a conta de luz.',
    tip: 'Tente banhos de até 5 minutos e use balde e vassoura em vez de mangueira para limpar quintais e calçadas.',
  },
  {
    id: 'consumo-necessidade',
    category: 'consumo',
    question: 'Antes de comprar algo novo, qual é a atitude mais consciente?',
    options: [
      { id: 'a', text: 'Comprar logo, porque a promoção pode acabar.' },
      { id: 'b', text: 'Avaliar se realmente precisa e se dá para consertar, pegar emprestado ou comprar usado.' },
      { id: 'c', text: 'Escolher sempre o produto mais barato, mesmo que dure pouco.' },
      { id: 'd', text: 'Seguir o que está na moda para não ficar desatualizado.' },
    ],
    correctId: 'b',
    explanation:
      'Refletir antes de comprar evita gastos por impulso e reduz o descarte de objetos. Consertar, compartilhar e comprar usado prolonga a vida útil dos produtos e poupa recursos naturais.',
    tip: 'Experimente a regra das 24 horas: espere um dia antes de comprar algo que não estava planejado. Muitas vezes, a vontade passa.',
  },
  {
    id: 'domestica-orcamento',
    category: 'domestica',
    question: 'Qual é uma boa prática para organizar o orçamento da casa?',
    options: [
      { id: 'a', text: 'Pagar apenas o valor mínimo da fatura do cartão de crédito.' },
      { id: 'b', text: 'Anotar as receitas e despesas do mês e definir limites para cada tipo de gasto.' },
      { id: 'c', text: 'Conferir as contas só quando o dinheiro acabar.' },
      { id: 'd', text: 'Parcelar todas as compras, mesmo as pequenas.' },
    ],
    correctId: 'b',
    explanation:
      'Registrar o que entra e o que sai mostra para onde o dinheiro está indo e ajuda a cortar gastos desnecessários. Já pagar só o mínimo do cartão leva ao crédito rotativo, que tem um dos juros mais altos do mercado.',
    tip: 'Use uma planilha, um caderno ou um aplicativo de finanças e tente guardar uma parte da renda, mesmo pequena, para formar uma reserva de emergência.',
  },
  {
    id: 'alimentos-aproveitamento',
    category: 'alimentos',
    question: 'O que fazer com cascas, talos e folhas de legumes e verduras, como brócolis, cenoura e beterraba?',
    options: [
      { id: 'a', text: 'Jogar fora, pois não têm valor nutritivo.' },
      { id: 'b', text: 'Aproveitar em receitas como sopas, refogados, farofas e bolos.' },
      { id: 'c', text: 'Descartar na pia, já que se decompõem rapidamente.' },
      { id: 'd', text: 'Colocar junto com os recicláveis secos.' },
    ],
    correctId: 'b',
    explanation:
      'Muitas partes que costumam ir para o lixo são comestíveis e ricas em fibras, vitaminas e minerais. O aproveitamento integral dos alimentos rende mais refeições com o mesmo dinheiro.',
    tip: 'Lave bem as cascas antes de usar. Talos de brócolis e couve ficam ótimos refogados, e o que sobrar pode virar adubo em uma composteira doméstica.',
  },
  {
    id: 'reciclagem-oleo',
    category: 'reciclagem',
    question: 'Qual é o destino correto para o óleo de cozinha usado?',
    options: [
      { id: 'a', text: 'Despejar na pia ou no vaso sanitário.' },
      { id: 'b', text: 'Jogar na terra do quintal ou do jardim.' },
      { id: 'c', text: 'Guardar em uma garrafa PET bem fechada e levar a um ponto de coleta.' },
      { id: 'd', text: 'Misturar com o lixo comum dentro de uma sacola.' },
    ],
    correctId: 'c',
    explanation:
      'Jogado na pia, o óleo entope encanamentos, encarece o tratamento de esgoto e pode contaminar milhares de litros de água. Reciclado, ele vira matéria-prima para sabão, biodiesel e outros produtos.',
    tip: 'Espere o óleo esfriar, use um funil para passá-lo para a garrafa e procure pontos de coleta em supermercados, escolas ou ecopontos da sua cidade.',
  },
];

export const TOTAL_QUESTIONS = questions.length;
