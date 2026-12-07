'use client';

import { motion } from 'framer-motion';
import { Check, X } from 'lucide-react';
import styles from './AnswerOption.module.css';

const shake = { x: [0, -7, 7, -4, 4, 0], transition: { duration: 0.45 } };
const pop = { scale: [1, 1.025, 1], transition: { duration: 0.45 } };

/**
 * status: 'idle' | 'correct' | 'incorrect' | 'dimmed'
 * isSelected: a pessoa escolheu esta alternativa
 */
export default function AnswerOption({ option, letter, status = 'idle', isSelected = false, locked, onSelect, index }) {
  const isCorrect = status === 'correct';
  const isIncorrect = status === 'incorrect';

  let tag = null;
  if (isCorrect) tag = isSelected ? 'Sua resposta · Correta' : 'Resposta correta';
  if (isIncorrect) tag = 'Sua resposta';

  const handleClick = () => {
    if (!locked) onSelect(option.id);
  };

  return (
    <motion.li
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: 0.12 + index * 0.06, ease: [0.22, 1, 0.36, 1] }}
    >
      <motion.button
        type="button"
        className={`${styles.option} ${styles[status]}`}
        onClick={handleClick}
        aria-disabled={locked || undefined}
        aria-keyshortcuts={letter}
        animate={isIncorrect ? shake : isCorrect && isSelected ? pop : undefined}
        whileHover={locked ? undefined : { y: -2 }}
        whileTap={locked ? undefined : { scale: 0.985 }}
      >
        <span className={styles.letter} aria-hidden="true">
          {isCorrect ? <Check size={16} strokeWidth={3} /> : isIncorrect ? <X size={16} strokeWidth={3} /> : letter}
        </span>
        <span className={styles.text}>
          <span className="sr-only">Alternativa {letter}: </span>
          {option.text}
          {tag && <span className="sr-only"> — {isIncorrect ? 'sua resposta, incorreta' : tag.toLowerCase()}</span>}
        </span>
        {tag && (
          <span className={styles.tag} aria-hidden="true">
            {tag}
          </span>
        )}
      </motion.button>
    </motion.li>
  );
}
