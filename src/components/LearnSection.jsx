'use client';

import { motion } from 'framer-motion';
import { BookOpen, MousePointerClick, Sprout } from 'lucide-react';
import { categoryList } from '@/data/categories';
import styles from './LearnSection.module.css';

const steps = [
  { icon: MousePointerClick, title: 'Responda', text: 'Uma pergunta por vez, com situações reais do dia a dia.' },
  { icon: BookOpen, title: 'Aprenda', text: 'Cada resposta traz uma explicação curta e uma dica prática.' },
  { icon: Sprout, title: 'Pratique', text: 'Leve os novos hábitos para casa e veja a economia crescer.' },
];

const reveal = {
  hidden: { opacity: 0, y: 20 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.07, ease: [0.22, 1, 0.36, 1] },
  }),
};

export default function LearnSection({ questionsPerCategory = {} }) {
  return (
    <section className={styles.section} aria-labelledby="learn-title">
      <div className="container">
        <div className={styles.head}>
          <p className="eyebrow">O que você vai aprender</p>
          <h2 id="learn-title" className={styles.title}>
            Cinco temas para transformar sua rotina
          </h2>
        </div>

        <ul className={styles.grid}>
          {categoryList.map((category, i) => {
            const Icon = category.icon;
            const count = questionsPerCategory[category.id] ?? 0;
            return (
              <motion.li
                key={category.id}
                className={styles.card}
                variants={reveal}
                custom={i}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: '-60px' }}
              >
                <span className={styles.icon}>
                  <Icon size={22} aria-hidden="true" />
                </span>
                <h3 className={styles.cardTitle}>{category.label}</h3>
                <p className={styles.cardText}>{category.description}</p>
                {count > 0 && (
                  <span className={styles.count}>
                    {count} {count === 1 ? 'pergunta' : 'perguntas'}
                  </span>
                )}
              </motion.li>
            );
          })}
        </ul>

        <ol className={styles.steps} aria-label="Como funciona">
          {steps.map((step, i) => {
            const Icon = step.icon;
            return (
              <motion.li
                key={step.title}
                className={styles.step}
                variants={reveal}
                custom={i}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: '-60px' }}
              >
                <span className={styles.stepNumber} aria-hidden="true">
                  0{i + 1}
                </span>
                <span className={styles.stepIcon}>
                  <Icon size={20} aria-hidden="true" />
                </span>
                <div>
                  <h3 className={styles.stepTitle}>{step.title}</h3>
                  <p className={styles.stepText}>{step.text}</p>
                </div>
              </motion.li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
