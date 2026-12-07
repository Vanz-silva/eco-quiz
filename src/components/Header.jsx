'use client';

import { House } from 'lucide-react';
import Logo from './ui/Logo';
import Button from './ui/Button';
import styles from './Header.module.css';

export default function Header({ showHome = false, onHome }) {
  return (
    <header className={styles.header}>
      <div className={`container ${styles.inner}`}>
        <button type="button" className={styles.brand} onClick={onHome} aria-label="EcoQuiz — voltar ao início">
          <Logo size={38} idSuffix="header" />
          <span className={styles.brandName}>
            Eco<span>Quiz</span>
          </span>
        </button>

        <div className={styles.actions}>
          <span className={styles.badge}>
            <span className={styles.dot} aria-hidden="true" />
            Eixo Economia Sustentável
          </span>
          {showHome && (
            <Button variant="ghost" icon={House} iconPosition="start" onClick={onHome}>
              Início
            </Button>
          )}
        </div>
      </div>
    </header>
  );
}
