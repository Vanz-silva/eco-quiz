'use client';

import { useCallback, useMemo, useReducer } from 'react';
import { questions as questionBank } from '@/data/questions';
import { computePoints, computeResult } from '@/lib/scoring';
import { shuffle } from '@/lib/shuffle';

/**
 * status: 'idle' (tela inicial) → 'playing' (quiz) → 'finished' (resultado)
 * answers: { [questionId]: { optionId, correct } }
 */
const initialState = { status: 'idle', questions: [], index: 0, answers: {} };

function quizReducer(state, action) {
  switch (action.type) {
    case 'start':
      return { status: 'playing', questions: action.questions, index: 0, answers: {} };

    case 'answer': {
      if (state.status !== 'playing') return state;
      const question = state.questions[state.index];
      // Impede mais de uma resposta para a mesma pergunta.
      if (!question || state.answers[question.id]) return state;
      const option = question.options.find((o) => o.id === action.optionId);
      if (!option) return state;
      return {
        ...state,
        answers: {
          ...state.answers,
          [question.id]: { optionId: option.id, correct: option.id === question.correctId },
        },
      };
    }

    case 'next': {
      if (state.status !== 'playing') return state;
      const question = state.questions[state.index];
      if (!question || !state.answers[question.id]) return state;
      if (state.index >= state.questions.length - 1) return { ...state, status: 'finished' };
      return { ...state, index: state.index + 1 };
    }

    case 'reset':
      return initialState;

    default:
      return state;
  }
}

function prepareQuestions(bank) {
  return bank.map((q) => ({ ...q, options: shuffle(q.options) }));
}

export function useQuiz(bank = questionBank) {
  const [state, dispatch] = useReducer(quizReducer, initialState);

  const start = useCallback(
    () => dispatch({ type: 'start', questions: prepareQuestions(bank) }),
    [bank],
  );
  const answer = useCallback((optionId) => dispatch({ type: 'answer', optionId }), []);
  const next = useCallback(() => dispatch({ type: 'next' }), []);
  const reset = useCallback(() => dispatch({ type: 'reset' }), []);

  const derived = useMemo(() => {
    const total = state.questions.length || bank.length;
    const current = state.questions[state.index] ?? null;
    const currentAnswer = current ? state.answers[current.id] ?? null : null;
    const answeredCount = Object.keys(state.answers).length;
    const { points } = computePoints(state.questions, state.answers);
    const result = state.status === 'finished' ? computeResult(state.questions, state.answers) : null;

    return {
      total,
      current,
      currentAnswer,
      answeredCount,
      points,
      isLast: state.index === total - 1,
      result,
    };
  }, [state, bank.length]);

  return { ...state, ...derived, start, answer, next, reset };
}
