import { categoryList } from '@/data/categories';
import { performanceTiers } from '@/data/results';

export const POINTS_PER_CORRECT = 100;
export const STREAK_BONUS = 10;

/**
 * Pontos de uma resposta: 100 por acerto + 10 por acerto consecutivo
 * a partir do segundo da sequência.
 */
export function pointsFor(correct, streak) {
  if (!correct) return 0;
  return POINTS_PER_CORRECT + STREAK_BONUS * Math.max(0, streak - 1);
}

/** Percorre as perguntas na ordem em que foram respondidas. */
export function computePoints(questions, answers) {
  let points = 0;
  let streak = 0;
  let bestStreak = 0;

  for (const question of questions) {
    const answer = answers[question.id];
    if (!answer) break;
    streak = answer.correct ? streak + 1 : 0;
    bestStreak = Math.max(bestStreak, streak);
    points += pointsFor(answer.correct, streak);
  }

  return { points, bestStreak };
}

export function getTier(correct, total) {
  const ratio = total > 0 ? correct / total : 0;
  return performanceTiers.find((tier) => ratio >= tier.minRatio) ?? performanceTiers.at(-1);
}

export function computeResult(questions, answers) {
  const total = questions.length;
  const correct = questions.filter((q) => answers[q.id]?.correct).length;
  const percent = total > 0 ? Math.round((correct / total) * 100) : 0;
  const { points, bestStreak } = computePoints(questions, answers);

  const byCategory = categoryList
    .map((category) => {
      const inCategory = questions.filter((q) => q.category === category.id);
      return {
        ...category,
        total: inCategory.length,
        correct: inCategory.filter((q) => answers[q.id]?.correct).length,
      };
    })
    .filter((c) => c.total > 0);

  return { total, correct, percent, points, bestStreak, byCategory, tier: getTier(correct, total) };
}
