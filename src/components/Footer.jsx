import { Leaf } from 'lucide-react';
import Logo from './ui/Logo';
import styles from './Footer.module.css';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.brand}>
          <Logo size={30} idSuffix="footer" />
          <div>
            <p className={styles.name}>EcoQuiz</p>
            <p className={styles.tagline}>Pequenas escolhas. Grandes economias.</p>
          </div>
        </div>
        <p className={styles.note}>
          <Leaf size={15} aria-hidden="true" />
          Projeto de extensão universitária · Eixo Economia Sustentável · {year}
        </p>
      </div>
    </footer>
  );
}
