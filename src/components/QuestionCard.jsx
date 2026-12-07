'use client';

import { useEffect, useRef } from 'react';
import { getCategory } from '@/data/categories';
import AnswerOption from './AnswerOption';
import styles from './QuestionCard.module.css';

const LETTERS = ['A', 'B', 'C', 'D', 'E', 'F'];

function statusFor(option, question, answer) {
  if (!answer) return 'idle';
  if (option.id === question.correctId) return 'correct';
  if (option.id === answer.optionId) return 'incorrect';
  return 'dimmed';
}

export default function QuestionCard({ question, answer, onSelect, autoFocus = true }) {
  const headingRef = useRef(null);
  const category = getCategory(question.category);
  const Icon = category.icon;

  // Leva o foco ao enunciado quando uma nova pergunta aparece.
  useEffect(() => {
    if (autoFocus) headingRef.current?.focus({ preventScroll: true });
  }, [autoFocus]);

  return (
    <article className={styles.card} aria-labelledby={`q-${question.id}`}>
      <div className={styles.category}>
        <span className={styles.categoryIcon}>
          <Icon size={16} aria-hidden="true" />
        </span>
        <span>
          <span className="sr-only">Categoria: </span>
          {category.label}
        </span>
      </div>

      <h2 id={`q-${question.id}`} ref={headingRef} tabIndex={-1} className={styles.question}>
        {question.question}
      </h2>

      <ul className={styles.options} aria-label="Alternativas">
        {question.options.map((option, i) => (
          <AnswerOption
            key={option.id}
            index={i}
            option={option}
            letter={LETTERS[i]}
            status={statusFor(option, question, answer)}
            isSelected={answer?.optionId === option.id}
            locked={Boolean(answer)}
            onSelect={onSelect}
          />
        ))}
      </ul>
    </article>
  );
}
