'use client';

import { useEffect, useMemo, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Coins, Keyboard } from 'lucide-react';
import { computePoints } from '@/lib/scoring';
import AnimatedNumber from './ui/AnimatedNumber';
import ProgressBar from './ProgressBar';
import QuestionCard from './QuestionCard';
import FeedbackCard from './FeedbackCard';
import styles from './QuizContainer.module.css';

const LETTER_KEYS = ['a', 'b', 'c', 'd'];
const NUMBER_KEYS = ['1', '2', '3', '4'];

const slide = {
  initial: { opacity: 0, x: 40 },
  animate: { opacity: 1, x: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
  exit: { opacity: 0, x: -40, transition: { duration: 0.28, ease: [0.4, 0, 1, 1] } },
};

export default function QuizContainer({ quiz }) {
  const { questions, answers, index, current, currentAnswer, points, isLast, answer, next } = quiz;
  const nextButtonRef = useRef(null);
  const feedbackRef = useRef(null);

  const correctOption = current?.options.find((o) => o.id === current.correctId);

  const gained = useMemo(() => {
    if (!currentAnswer) return 0;
    const before = computePoints(questions.slice(0, index), answers).points;
    const after = computePoints(questions.slice(0, index + 1), answers).points;
    return after - before;
  }, [questions, answers, index, currentAnswer]);

  // Após responder: mostra o feedback e leva o foco ao botão de avançar.
  useEffect(() => {
    if (!currentAnswer) return;
    nextButtonRef.current?.focus({ preventScroll: true });
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    feedbackRef.current?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'nearest' });
  }, [currentAnswer]);

  // Atalhos de teclado: A–D ou 1–4 para responder.
  useEffect(() => {
    function onKeyDown(event) {
      if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.altKey) return;
      if (!current || currentAnswer) return;
      const key = event.key.toLowerCase();
      let i = LETTER_KEYS.indexOf(key);
      if (i === -1) i = NUMBER_KEYS.indexOf(key);
      if (i >= 0 && current.options[i]) {
        event.preventDefault();
        answer(current.options[i].id);
      }
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [current, currentAnswer, answer]);

  if (!current) return null;

  const announcement = currentAnswer
    ? currentAnswer.correct
      ? `Resposta correta! ${current.explanation}`
      : `Resposta incorreta. A alternativa correta é: ${correctOption?.text}. ${current.explanation}`
    : '';

  return (
    <section className={styles.quiz} aria-label="Quiz EcoQuiz">
      <div className="container">
        <div className={styles.inner}>
          <div className={styles.top}>
            <ProgressBar questions={questions} answers={answers} index={index}>
              <span className={styles.points}>
                <Coins size={15} aria-hidden="true" />
                <AnimatedNumber value={points} duration={0.8} />
                <span className={styles.pointsLabel}>pts</span>
              </span>
            </ProgressBar>
          </div>

          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={current.id} variants={slide} initial="initial" animate="animate" exit="exit">
              <QuestionCard question={current} answer={currentAnswer} onSelect={answer} />

              <div ref={feedbackRef}>
                <AnimatePresence>
                  {currentAnswer && (
                    <FeedbackCard
                      ref={nextButtonRef}
                      isCorrect={currentAnswer.correct}
                      question={current}
                      correctText={correctOption?.text}
                      gained={gained}
                      isLast={isLast}
                      onNext={next}
                      variantIndex={index}
                    />
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          </AnimatePresence>

          {!currentAnswer && (
            <p className={styles.hint}>
              <Keyboard size={15} aria-hidden="true" />
              Dica: use as teclas A, B, C e D para responder.
            </p>
          )}

          <p className="sr-only" role="status" aria-live="polite">
            {announcement}
          </p>
        </div>
      </div>
    </section>
  );
}
