import { Recycle, ShoppingBag, Utensils, Wallet, Zap } from 'lucide-react';

/**
 * As cinco categorias do EcoQuiz.
 * A chave (`id`) é usada pelas perguntas em `questions.js`.
 */
export const categories = {
  domestica: {
    id: 'domestica',
    label: 'Economia doméstica',
    shortLabel: 'Economia doméstica',
    description: 'Orçamento, compras e escolhas que aliviam o bolso todo mês.',
    icon: Wallet,
  },
  consumo: {
    id: 'consumo',
    label: 'Consumo consciente',
    shortLabel: 'Consumo consciente',
    description: 'Comprar melhor, fazer durar mais e desperdiçar menos.',
    icon: ShoppingBag,
  },
  'agua-energia': {
    id: 'agua-energia',
    label: 'Economia de água e energia',
    shortLabel: 'Água e energia',
    description: 'Hábitos simples que reduzem as contas de luz e de água.',
    icon: Zap,
  },
  alimentos: {
    id: 'alimentos',
    label: 'Desperdício de alimentos',
    shortLabel: 'Alimentos',
    description: 'Planejar, conservar e aproveitar os alimentos por inteiro.',
    icon: Utensils,
  },
  reciclagem: {
    id: 'reciclagem',
    label: 'Reciclagem e reutilização',
    shortLabel: 'Reciclagem',
    description: 'Descarte correto e uma nova vida para os materiais.',
    icon: Recycle,
  },
};

export const categoryList = Object.values(categories);

export function getCategory(id) {
  return categories[id] ?? categories.consumo;
}
