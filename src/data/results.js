import { Droplets, Lightbulb, PiggyBank, Recycle, ShoppingBag, Utensils } from 'lucide-react';

/**
 * Faixas de desempenho. `minRatio` é a proporção mínima de acertos.
 * Com 10 perguntas: 0–3 (início), 4–7 (bom) e 8–10 (excelente).
 */
export const performanceTiers = [
  {
    id: 'excelente',
    minRatio: 0.8,
    title: 'Excelente!',
    message:
      'Excelente! Você demonstra um ótimo conhecimento sobre economia sustentável. Continue inspirando outras pessoas!',
  },
  {
    id: 'bom',
    minRatio: 0.4,
    title: 'Muito bem!',
    message:
      'Muito bem! Você já conhece várias atitudes sustentáveis. Continue aprendendo e colocando em prática.',
  },
  {
    id: 'inicio',
    minRatio: 0,
    title: 'Primeiro passo dado!',
    message:
      'Todo aprendizado começa com um primeiro passo! Agora você conhece novas formas de economizar e cuidar do planeta.',
  },
];

export const sustainableTips = [
  {
    icon: Lightbulb,
    title: 'Troque por lâmpadas LED',
    text: 'Elas gastam muito menos energia que as incandescentes e duram bem mais.',
  },
  {
    icon: Droplets,
    title: 'Reaproveite a água',
    text: 'A água do enxágue da máquina de lavar pode limpar o quintal ou ser usada na descarga.',
  },
  {
    icon: ShoppingBag,
    title: 'Leve sua sacola',
    text: 'Sacolas retornáveis evitam o plástico descartável e o custo das sacolas pagas.',
  },
  {
    icon: Utensils,
    title: 'Planeje o cardápio',
    text: 'Saber o que vai cozinhar na semana evita compras extras e comida no lixo.',
  },
  {
    icon: Recycle,
    title: 'Separe os recicláveis',
    text: 'O descarte correto gera renda para cooperativas de catadores da sua cidade.',
  },
  {
    icon: PiggyBank,
    title: 'Guarde o que economizou',
    text: 'Transforme a diferença nas contas em uma reserva e acompanhe seu progresso.',
  },
];

export const shareMessage =
  'Conhecimento cresce quando é compartilhado. Convide alguém para fazer o EcoQuiz e espalhe essa ideia!';
