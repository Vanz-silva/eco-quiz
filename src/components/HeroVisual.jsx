'use client';

import { motion } from 'framer-motion';
import { Check, Droplets, Leaf, Lightbulb, Zap } from 'lucide-react';
import styles from './HeroVisual.module.css';

const float = (delay = 0, distance = 8) => ({
  animate: { y: [0, -distance, 0] },
  transition: { duration: 6, repeat: Infinity, ease: 'easeInOut', delay },
});

/** Ilustração decorativa do hero: prévia do quiz + elementos de natureza e economia. */
export default function HeroVisual() {
  return (
    <motion.div
      className={styles.visual}
      aria-hidden="true"
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
    >
      <div className={styles.orb} />
      <svg className={styles.rings} viewBox="0 0 400 400">
        <circle cx="200" cy="200" r="196" />
        <circle cx="200" cy="200" r="150" className={styles.dashed} />
        <circle cx="200" cy="200" r="104" />
      </svg>

      {/* folhas decorativas */}
      <svg className={`${styles.leaf} ${styles.leafA}`} viewBox="0 0 40 40">
        <path d="M34 6C18 6 7 15 7 29c0 2 .3 3.5.8 5C11 21 20 14 31 11 21 16 14 24 10.6 35 26 35 34 23 34 6Z" />
      </svg>
      <svg className={`${styles.leaf} ${styles.leafB}`} viewBox="0 0 40 40">
        <path d="M34 6C18 6 7 15 7 29c0 2 .3 3.5.8 5C11 21 20 14 31 11 21 16 14 24 10.6 35 26 35 34 23 34 6Z" />
      </svg>

      <motion.div className={styles.card} {...float(0, 6)}>
        <div className={styles.cardTop}>
          <span className={styles.chip}>
            <Zap size={13} /> Água e energia
          </span>
          <span className={styles.step}>01 / 10</span>
        </div>
        <div className={styles.bar}>
          <span />
        </div>
        <p className={styles.question}>Qual atitude reduz o consumo de energia em casa?</p>
        <div className={styles.options}>
          <div className={styles.option}>
            <span className={styles.letter}>A</span>
            Deixar as luzes acesas de dia
          </div>
          <div className={`${styles.option} ${styles.optionCorrect}`}>
            <span className={styles.letter}>
              <Check size={13} strokeWidth={3} />
            </span>
            Desligar aparelhos sem uso
          </div>
          <div className={styles.option}>
            <span className={styles.letter}>C</span>
            Deixar o carregador na tomada
          </div>
        </div>
        <div className={styles.tip}>
          <Lightbulb size={15} />
          Aparelhos em stand-by também gastam energia.
        </div>
      </motion.div>

      <motion.div className={`${styles.badge} ${styles.badgeMoney}`} {...float(0.8, 10)}>
        <span className={styles.coin}>R$</span>
        <span>
          <strong>Economia</strong>
          <small>no seu bolso</small>
        </span>
      </motion.div>

      <motion.div className={`${styles.badge} ${styles.badgeLeaf}`} {...float(1.6, 9)}>
        <span className={styles.badgeIcon}>
          <Leaf size={17} />
        </span>
        <span>
          <strong>Menos desperdício</strong>
          <small>mais futuro</small>
        </span>
      </motion.div>

      <motion.div className={styles.bubble} {...float(2.2, 12)}>
        <Droplets size={20} />
      </motion.div>
    </motion.div>
  );
}
