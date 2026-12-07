import { Fraunces, Manrope } from 'next/font/google';
import './globals.css';

const display = Fraunces({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
  axes: ['opsz', 'SOFT'],
});

const sans = Manrope({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

export const metadata = {
  title: 'EcoQuiz — Pequenas escolhas. Grandes economias.',
  description:
    'Quiz interativo sobre economia sustentável, consumo consciente e economia de recursos. Descubra como atitudes sustentáveis ajudam o planeta e o seu bolso.',
  applicationName: 'EcoQuiz',
  keywords: ['economia sustentável', 'consumo consciente', 'quiz', 'reciclagem', 'economia de energia'],
  openGraph: {
    title: 'EcoQuiz — Pequenas escolhas. Grandes economias.',
    description: 'Descubra como atitudes sustentáveis podem transformar seu dia a dia e ajudar você a economizar.',
    locale: 'pt_BR',
    type: 'website',
  },
};

export const viewport = {
  themeColor: '#123D2A',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR" className={`${display.variable} ${sans.variable}`}>
      <body>
        <a href="#conteudo" className="skip-link">
          Pular para o conteúdo
        </a>
        {children}
      </body>
    </html>
  );
}
