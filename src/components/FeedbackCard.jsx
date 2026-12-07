'use client';

import { forwardRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, CircleCheck, CircleAlert, Lightbulb, Trophy } from 'lucide-react';
import Button from './ui/Button';
import styles from './FeedbackCard.module.css';

const correctTitles = ['Boa escolha!', 'Mandou bem!', 'Isso mesmo!', 'Excelente!'];
const incorrectTitles = ['Quase lá!', 'Não foi dessa vez.', 'Vale rever esta!'];

const FeedbackCard = forwardRef(function FeedbackCard(
  { isCorrect, question, correctText, gained = 0, isLast, onNext, variantIndex = 0 },
  nextRef,
) {
  const titles = isCorrect ? correctTitles : incorrectTitles;
  const title = titles[variantIndex % titles.length];
  const StatusIcon = isCorrect ? CircleCheck : CircleAlert;

  return (
    <motion.section
      className={`${styles.card} ${isCorrect ? styles.correct : styles.incorrect}`}
      aria-labelledby={`feedback-${question.id}`}
      initial={{ opacity: 0, y: 24, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 12 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className={styles.header}>
        <motion.span
          className={styles.statusIcon}
          initial={{ scale: 0.4, rotate: -30 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: 'spring', stiffness: 380, damping: 16, delay: 0.1 }}
        >
          <StatusIcon size={24} aria-hidden="true" />
        </motion.span>
        <div className={styles.headText}>
          <p className={styles.kicker}>{isCorrect ? 'Resposta correta' : 'Resposta incorreta'}</p>
          <h3 id={`feedback-${question.id}`} className={styles.title}>
            {title}
          </h3>
        </div>
        {isCorrect && gained > 0 && (
          <motion.span
            className={styles.points}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.4 }}
          >
            +{gained} pts
          </motion.span>
        )}
      </div>

      {!isCorrect && (
        <p className={styles.answer}>
          A alternativa correta é: <strong>{correctText}</strong>
        </p>
      )}

      <p className={styles.explanation}>{question.explanation}</p>

      <div className={styles.tip}>
        <span className={styles.tipIcon}>
          <Lightbulb size={18} aria-hidden="true" />
        </span>
        <div>
          <p className={styles.tipLabel}>Dica prática</p>
          <p className={styles.tipText}>{question.tip}</p>
        </div>
      </div>

      <div className={styles.footer}>
        <Button ref={nextRef} onClick={onNext} icon={isLast ? Trophy : ArrowRight}>
          {isLast ? 'Ver meu resultado' : 'Próxima pergunta'}
        </Button>
      </div>
    </motion.section>
  );
});

export default FeedbackCard;
