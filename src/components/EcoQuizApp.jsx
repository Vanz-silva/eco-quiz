'use client';

import { useEffect } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { questions } from '@/data/questions';
import { useQuiz } from '@/hooks/useQuiz';
import Header from './Header';
import HeroSection from './HeroSection';
import LearnSection from './LearnSection';
import QuizContainer from './QuizContainer';
import ResultScreen from './ResultScreen';
import Footer from './Footer';

const questionsPerCategory = questions.reduce((acc, q) => {
  acc[q.category] = (acc[q.category] ?? 0) + 1;
  return acc;
}, {});

const page = {
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
  exit: { opacity: 0, y: -16, transition: { duration: 0.32, ease: [0.4, 0, 1, 1] } },
};

const SCREENS = { idle: 'home', playing: 'quiz', finished: 'result' };

export default function EcoQuizApp() {
  const quiz = useQuiz();
  const screen = SCREENS[quiz.status];

  // Cada nova tela começa do topo.
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [screen]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="app-shell">
        <div className="app-backdrop" aria-hidden="true" />
        <Header showHome={screen !== 'home'} onHome={quiz.reset} />

        <main id="conteudo">
          <AnimatePresence mode="wait" initial={false}>
            {screen === 'home' && (
              <motion.div key="home" variants={page} initial="initial" animate="animate" exit="exit">
                <HeroSection onStart={quiz.start} totalQuestions={questions.length} />
                <LearnSection questionsPerCategory={questionsPerCategory} />
              </motion.div>
            )}

            {screen === 'quiz' && (
              <motion.div key="quiz" variants={page} initial="initial" animate="animate" exit="exit">
                <QuizContainer quiz={quiz} />
              </motion.div>
            )}

            {screen === 'result' && quiz.result && (
              <motion.div key="result" variants={page} initial="initial" animate="animate" exit="exit">
                <ResultScreen result={quiz.result} onRestart={quiz.start} onHome={quiz.reset} />
              </motion.div>
            )}
          </AnimatePresence>
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}
