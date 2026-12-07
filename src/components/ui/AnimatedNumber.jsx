'use client';

import { useEffect, useRef } from 'react';
import { animate, useReducedMotion } from 'framer-motion';

const formatter = new Intl.NumberFormat('pt-BR');

function format(value, suffix) {
  return `${formatter.format(Math.round(value))}${suffix}`;
}

/** Número que "conta" até o valor final. Leitores de tela recebem o valor direto. */
export default function AnimatedNumber({ value, from = 0, duration = 1.2, delay = 0, suffix = '', className }) {
  const ref = useRef(null);
  const lastValue = useRef(from);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;

    if (reduceMotion) {
      node.textContent = format(value, suffix);
      lastValue.current = value;
      return undefined;
    }

    const controls = animate(lastValue.current, value, {
      duration,
      delay,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => {
        node.textContent = format(latest, suffix);
      },
    });
    lastValue.current = value;
    return () => controls.stop();
  }, [value, duration, delay, suffix, reduceMotion]);

  return (
    <span className={className}>
      <span ref={ref} aria-hidden="true">
        {format(from, suffix)}
      </span>
      <span className="sr-only">{format(value, suffix)}</span>
    </span>
  );
}
