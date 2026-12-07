'use client';

import { motion, useReducedMotion } from 'framer-motion';
import styles from './Celebration.module.css';

const COUNT = 18;

// Posições determinísticas para um "estouro" de folhas e moedas.
const particles = Array.from({ length: COUNT }, (_, i) => {
  const angle = (i / COUNT) * Math.PI * 2 + (i % 2 ? 0.12 : -0.08);
  const distance = 118 + (i % 3) * 26;
  return {
    id: i,
    kind: i % 3 === 0 ? 'coin' : 'leaf',
    x: Math.cos(angle) * distance,
    y: Math.sin(angle) * distance,
    rotate: (i * 47) % 360,
    delay: 0.35 + (i % 4) * 0.05,
    tone: i % 2 ? 'var(--green-500)' : 'var(--green-600)',
  };
});

/** Animação de conclusão. Não é exibida quando o sistema pede menos movimento. */
export default function Celebration() {
  const reduceMotion = useReducedMotion();
  if (reduceMotion) return null;

  return (
    <div className={styles.burst} aria-hidden="true">
      {particles.map((p) => (
        <motion.span
          key={p.id}
          className={styles.particle}
          initial={{ x: 0, y: 0, scale: 0, opacity: 0, rotate: 0 }}
          animate={{
            x: p.x,
            y: p.y,
            scale: [0, 1, 1, 0.6],
            opacity: [0, 1, 1, 0],
            rotate: p.rotate,
          }}
          transition={{ duration: 1.8, delay: p.delay, ease: [0.16, 1, 0.3, 1], times: [0, 0.2, 0.7, 1] }}
        >
          {p.kind === 'coin' ? (
            <span className={styles.coin}>$</span>
          ) : (
            <svg viewBox="0 0 40 40" width="18" height="18" style={{ fill: p.tone }}>
              <path d="M34 6C18 6 7 15 7 29c0 2 .3 3.5.8 5C11 21 20 14 31 11 21 16 14 24 10.6 35 26 35 34 23 34 6Z" />
            </svg>
          )}
        </motion.span>
      ))}
    </div>
  );
}
