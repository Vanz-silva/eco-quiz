'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Check, Copy, Flame, House, PartyPopper, RotateCcw, Share2 } from 'lucide-react';
import { shareMessage, sustainableTips } from '@/data/results';
import AnimatedNumber from './ui/AnimatedNumber';
import Button from './ui/Button';
import Celebration from './Celebration';
import styles from './ResultScreen.module.css';

const RADIUS = 86;

const rise = {
  hidden: { opacity: 0, y: 22 },
  show: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.6, delay: 0.1 + i * 0.08, ease: [0.22, 1, 0.36, 1] } }),
};

function ScoreRing({ percent, correct, total }) {
  const reduceMotion = useReducedMotion();
  const progress = percent / 100;

  return (
    <div className={styles.ring} aria-hidden="true">
      <svg viewBox="0 0 200 200">
        <defs>
          <linearGradient id="result-ring" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#2FBF71" />
            <stop offset="1" stopColor="#146C43" />
          </linearGradient>
        </defs>
        <circle cx="100" cy="100" r={RADIUS} className={styles.ringTrack} />
        {progress > 0 && (
          <motion.circle
            cx="100"
            cy="100"
            r={RADIUS}
            className={styles.ringValue}
            stroke="url(#result-ring)"
            initial={{ pathLength: reduceMotion ? progress : 0 }}
            animate={{ pathLength: progress }}
            transition={{ duration: 1.4, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          />
        )}
      </svg>
      <div className={styles.ringCenter}>
        <span className={styles.ringNumber}>
          <AnimatedNumber value={correct} duration={1.2} delay={0.3} />
          <small>/{total}</small>
        </span>
        <span className={styles.ringLabel}>acertos</span>
      </div>
    </div>
  );
}

export default function ResultScreen({ result, onRestart, onHome }) {
  const { correct, total, percent, points, bestStreak, byCategory, tier } = result;
  const titleRef = useRef(null);
  const [shareStatus, setShareStatus] = useState('');

  useEffect(() => {
    titleRef.current?.focus({ preventScroll: true });
  }, []);

  useEffect(() => {
    if (!shareStatus) return undefined;
    const timer = setTimeout(() => setShareStatus(''), 3000);
    return () => clearTimeout(timer);
  }, [shareStatus]);

  async function handleShare() {
    const url = `${window.location.origin}${window.location.pathname}`;
    const text = `Acertei ${correct} de ${total} perguntas no EcoQuiz e aprendi como pequenas escolhas geram grandes economias. Faça você também!`;

    if (navigator.share) {
      try {
        await navigator.share({ title: 'EcoQuiz', text, url });
      } catch {
        // Compartilhamento cancelado pela pessoa: nada a fazer.
      }
      return;
    }

    try {
      await navigator.clipboard.writeText(`${text} ${url}`);
      setShareStatus('Link copiado! Agora é só colar e compartilhar.');
    } catch {
      setShareStatus('Não foi possível copiar automaticamente. Copie o endereço da página no navegador.');
    }
  }

  return (
    <section className={styles.result} aria-labelledby="result-title">
      <div className="container">
        <motion.div className={styles.hero} variants={rise} initial="hidden" animate="show">
          <div className={styles.visual}>
            <div className={styles.glow} aria-hidden="true" />
            <Celebration />
            <ScoreRing percent={percent} correct={correct} total={total} />
          </div>

          <div className={styles.summary}>
            <p className={styles.kicker}>
              <PartyPopper size={16} aria-hidden="true" />
              Quiz concluído
            </p>
            <h1 id="result-title" ref={titleRef} tabIndex={-1} className={styles.title}>
              {tier.title}
            </h1>
            <p className={styles.message}>{tier.message}</p>

            <dl className={styles.stats}>
              <div className={styles.stat}>
                <dt>Pontuação final</dt>
                <dd>
                  <AnimatedNumber value={points} duration={1.4} delay={0.4} />
                  <small>pts</small>
                </dd>
              </div>
              <div className={styles.stat}>
                <dt>Respostas corretas</dt>
                <dd>
                  <AnimatedNumber value={correct} delay={0.4} />
                  <small>de {total}</small>
                </dd>
              </div>
              <div className={styles.stat}>
                <dt>Aproveitamento</dt>
                <dd>
                  <AnimatedNumber value={percent} suffix="%" delay={0.4} />
                </dd>
              </div>
              <div className={styles.stat}>
                <dt>Melhor sequência</dt>
                <dd>
                  <Flame size={20} className={styles.flame} aria-hidden="true" />
                  {bestStreak}
                  <small>{bestStreak === 1 ? 'acerto' : 'acertos'}</small>
                </dd>
              </div>
            </dl>

            <div className={styles.actions}>
              <Button icon={RotateCcw} iconPosition="start" onClick={onRestart}>
                Refazer quiz
              </Button>
              <Button variant="secondary" icon={House} iconPosition="start" onClick={onHome}>
                Voltar ao início
              </Button>
            </div>
          </div>
        </motion.div>

        <div className={styles.columns}>
          <motion.section
            className={styles.panel}
            aria-labelledby="by-category"
            variants={rise}
            custom={1}
            initial="hidden"
            animate="show"
          >
            <h2 id="by-category" className={styles.panelTitle}>
              Seu desempenho por tema
            </h2>
            <ul className={styles.categories}>
              {byCategory.map((category, i) => {
                const Icon = category.icon;
                const ratio = category.total ? category.correct / category.total : 0;
                return (
                  <li key={category.id} className={styles.categoryRow}>
                    <span className={styles.categoryIcon}>
                      <Icon size={18} aria-hidden="true" />
                    </span>
                    <div className={styles.categoryBody}>
                      <div className={styles.categoryHead}>
                        <span className={styles.categoryName}>{category.label}</span>
                        <span className={styles.categoryScore}>
                          {category.correct}/{category.total}
                          <span className="sr-only"> acertos</span>
                        </span>
                      </div>
                      <div className={styles.categoryTrack} aria-hidden="true">
                        <motion.span
                          className={styles.categoryFill}
                          initial={{ scaleX: 0 }}
                          animate={{ scaleX: ratio }}
                          transition={{ duration: 0.9, delay: 0.5 + i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                        />
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          </motion.section>

          <motion.section
            className={styles.share}
            aria-labelledby="share-title"
            variants={rise}
            custom={2}
            initial="hidden"
            animate="show"
          >
            <span className={styles.shareIcon}>
              <Share2 size={22} aria-hidden="true" />
            </span>
            <h2 id="share-title" className={styles.shareTitle}>
              Espalhe essa ideia
            </h2>
            <p className={styles.shareText}>{shareMessage}</p>
            <button type="button" className={styles.shareButton} onClick={handleShare}>
              {shareStatus.startsWith('Link') ? (
                <Check size={18} aria-hidden="true" />
              ) : (
                <Copy size={18} aria-hidden="true" />
              )}
              Compartilhar o EcoQuiz
            </button>
            <p className={styles.shareStatus} role="status" aria-live="polite">
              {shareStatus}
            </p>
          </motion.section>
        </div>

        <motion.section
          className={styles.tips}
          aria-labelledby="tips-title"
          variants={rise}
          custom={3}
          initial="hidden"
          animate="show"
        >
          <div className={styles.tipsHead}>
            <p className="eyebrow">Para colocar em prática</p>
            <h2 id="tips-title" className={styles.tipsTitle}>
              Dicas de economia sustentável
            </h2>
          </div>
          <ul className={styles.tipsGrid}>
            {sustainableTips.map((tip) => {
              const Icon = tip.icon;
              return (
                <li key={tip.title} className={styles.tip}>
                  <span className={styles.tipIcon}>
                    <Icon size={20} aria-hidden="true" />
                  </span>
                  <h3 className={styles.tipTitle}>{tip.title}</h3>
                  <p className={styles.tipText}>{tip.text}</p>
                </li>
              );
            })}
          </ul>
        </motion.section>
      </div>
    </section>
  );
}
