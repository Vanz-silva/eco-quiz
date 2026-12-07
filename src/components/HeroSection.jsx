'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Sprout } from 'lucide-react';
import Button from './ui/Button';
import HeroVisual from './HeroVisual';
import styles from './HeroSection.module.css';

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.1 } },
};

const item = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};

const highlights = ['10 perguntas', 'Aprendizado rápido', '100% gratuito'];

export default function HeroSection({ onStart, totalQuestions = 10 }) {
  const items = [`${totalQuestions} perguntas`, ...highlights.slice(1)];

  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <div className={`container ${styles.grid}`}>
        <motion.div className={styles.copy} variants={container} initial="hidden" animate="show">
          <motion.p className={styles.pill} variants={item}>
            <Sprout size={16} aria-hidden="true" />
            Educação para um consumo mais inteligente
          </motion.p>

          <motion.h1 id="hero-title" className={styles.title} variants={item}>
            Pequenas escolhas.
            <span className={styles.titleAccent}>Grandes economias.</span>
          </motion.h1>

          <motion.p className={styles.subtitle} variants={item}>
            Descubra como atitudes sustentáveis podem transformar seu dia a dia e ajudar você a economizar.
          </motion.p>

          <motion.div className={styles.actions} variants={item}>
            <Button size="lg" icon={ArrowRight} onClick={onStart}>
              Começar quiz
            </Button>
            <ul className={styles.meta} aria-label="Sobre o quiz">
              {items.map((text, i) => (
                <li key={text}>
                  {i > 0 && (
                    <span className={styles.sep} aria-hidden="true">
                      •
                    </span>
                  )}
                  {text}
                </li>
              ))}
            </ul>
          </motion.div>
        </motion.div>

        <HeroVisual />
      </div>
    </section>
  );
}
