'use client';

import { motion } from 'framer-motion';
import styles from './ProgressBar.module.css';

/**
 * Barra de progresso segmentada: cada segmento é uma pergunta.
 * A cor é complementar — o estado também é descrito em texto (aria-valuetext).
 */
export default function ProgressBar({ questions, answers, index, children }) {
  const total = questions.length;
  const answered = questions.filter((q) => answers[q.id]).length;
  const percent = total ? Math.round((answered / total) * 100) : 0;

  return (
    <div className={styles.wrapper}>
      <div className={styles.labels}>
        <p className={styles.step}>
          Pergunta <strong>{String(index + 1).padStart(2, '0')}</strong>
          <span className={styles.of}> de {String(total).padStart(2, '0')}</span>
        </p>
        <div className={styles.aside}>
          <span className={styles.percent} aria-hidden="true">
            {percent}%
          </span>
          {children}
        </div>
      </div>

      <div
        className={styles.track}
        role="progressbar"
        aria-label="Progresso do quiz"
        aria-valuemin={0}
        aria-valuemax={total}
        aria-valuenow={answered}
        aria-valuetext={`${answered} de ${total} perguntas respondidas`}
      >
        {questions.map((q, i) => {
          const answer = answers[q.id];
          const state = answer ? (answer.correct ? 'correct' : 'incorrect') : i === index ? 'current' : 'pending';
          return (
            <span key={q.id} className={`${styles.segment} ${styles[state]}`}>
              <motion.span
                className={styles.fill}
                initial={false}
                animate={{ scaleX: answer ? 1 : 0 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              />
            </span>
          );
        })}
      </div>
    </div>
  );
}
