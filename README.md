# EcoQuiz 🌱

**Pequenas escolhas. Grandes economias.**

O EcoQuiz é uma plataforma interativa de perguntas e respostas sobre **economia sustentável**, **consumo consciente** e **economia de recursos**. Ele foi feito para uma atividade de extensão universitária do eixo *Economia Sustentável*, com um objetivo simples: mostrar, de forma leve, que pequenas mudanças de hábito ajudam o meio ambiente e também deixam um dinheiro a mais no bolso.

## O que ele faz

- **Tela inicial** com a apresentação do projeto, os cinco temas do quiz e um passo a passo de como funciona.
- **Quiz com 10 perguntas** de múltipla escolha, uma por vez, divididas em cinco categorias:
  1. Economia doméstica
  2. Consumo consciente
  3. Economia de água e energia
  4. Desperdício de alimentos
  5. Reciclagem e reutilização
- **Feedback na hora:** depois de responder, a pessoa vê se acertou ou errou, lê uma explicação curta e recebe uma **dica prática**. Só dá para responder uma vez por pergunta.
- **Pontuação:** 100 pontos por acerto, mais um bônus de 10 pontos para cada acerto seguido a partir do segundo.
- **Tela de resultado** com pontuação final, número de acertos, aproveitamento (%), melhor sequência, desempenho por tema, uma mensagem que muda conforme o resultado, dicas de economia sustentável e um botão para compartilhar.
- As alternativas são **embaralhadas** a cada partida.

### Acessibilidade

- HTML semântico, navegação completa por teclado e foco visível.
- Atalhos: **A, B, C, D** (ou **1–4**) para responder e **Enter** para avançar.
- Acertos e erros são indicados por **ícone e texto**, e não apenas por cor.
- O resultado de cada resposta é anunciado para leitores de tela.
- Respeita a configuração **"reduzir movimento"** do sistema operacional.
- O contraste do texto segue o nível AA. O cinza `#718078` da paleta é usado só em elementos grandes ou decorativos; o texto pequeno usa um tom um pouco mais escuro (`#56655D`).

## Tecnologias

| Ferramenta | Uso |
| --- | --- |
| [Next.js 16](https://nextjs.org/) (App Router) | Estrutura da aplicação e geração estática |
| [React 19](https://react.dev/) | Interface (JavaScript/JSX, sem TypeScript) |
| CSS Modules + CSS global | Estilos e identidade visual (sem Tailwind) |
| [Framer Motion](https://motion.dev/) | Animações e transições |
| [Lucide React](https://lucide.dev/) | Ícones |
| `next/font` | Fontes Fraunces e Manrope, hospedadas junto com o site |

O projeto não tem backend, banco de dados, autenticação nem chamadas a APIs externas: tudo roda no navegador. O Bootstrap não foi necessário, porque o layout responsivo usa CSS Grid e Flexbox, e deixá-lo de fora evita uma dependência a mais.

## Como instalar

Pré-requisitos: **Node.js 20.9 ou superior** e **npm**.

```bash
# 1. Clone o repositório
git clone <url-do-repositorio>
cd eco-quiz

# 2. Instale as dependências
npm install
```

## Como rodar

```bash
# Ambiente de desenvolvimento (http://localhost:3000)
npm run dev

# Verificação de código (ESLint)
npm run lint

# Build de produção
npm run build

# Servir o build de produção localmente
npm start
```

## Estrutura de pastas

```
eco-quiz/
├── public/                    # Arquivos estáticos
├── src/
│   ├── app/
│   │   ├── layout.jsx         # Layout raiz: fontes, metadados, idioma pt-BR
│   │   ├── page.jsx           # Página inicial (renderiza o EcoQuizApp)
│   │   ├── globals.css        # Tokens de design (cores, sombras, raios) e estilos globais
│   │   └── icon.svg           # Favicon (símbolo do EcoQuiz)
│   ├── components/
│   │   ├── EcoQuizApp.jsx     # Orquestra as telas: início → quiz → resultado
│   │   ├── Header.jsx         # Cabeçalho fixo com logo e botão "Início"
│   │   ├── HeroSection.jsx    # Seção principal da tela inicial
│   │   ├── HeroVisual.jsx     # Ilustração do hero (prévia do quiz, folhas, moeda)
│   │   ├── LearnSection.jsx   # Os cinco temas e o "como funciona"
│   │   ├── QuizContainer.jsx  # Tela do quiz: progresso, pergunta, feedback, atalhos
│   │   ├── ProgressBar.jsx    # Barra de progresso segmentada e animada
│   │   ├── QuestionCard.jsx   # Card da pergunta com categoria e alternativas
│   │   ├── AnswerOption.jsx   # Alternativa clicável com estados de acerto/erro
│   │   ├── FeedbackCard.jsx   # Explicação, dica prática e botão "Próxima pergunta"
│   │   ├── ResultScreen.jsx   # Tela de resultado, estatísticas e compartilhamento
│   │   ├── Celebration.jsx    # Animação de conclusão (folhas e moedas)
│   │   ├── Footer.jsx         # Rodapé
│   │   ├── *.module.css       # Estilos de cada componente
│   │   └── ui/
│   │       ├── Button.jsx         # Botão reutilizável (primário, secundário, ghost)
│   │       ├── AnimatedNumber.jsx # Número com contagem animada
│   │       └── Logo.jsx           # Símbolo do EcoQuiz em SVG (folha + cifrão)
│   ├── data/
│   │   ├── questions.js       # Banco de perguntas (edite aqui!)
│   │   ├── categories.js      # As cinco categorias, com ícones e descrições
│   │   └── results.js         # Mensagens por desempenho, dicas e frase de compartilhamento
│   ├── hooks/
│   │   └── useQuiz.js         # Estado e navegação do quiz (useReducer)
│   └── lib/
│       ├── scoring.js         # Cálculo de pontos, aproveitamento e faixa de desempenho
│       └── shuffle.js         # Embaralhamento das alternativas
├── eslint.config.mjs
├── jsconfig.json              # Atalho de importação "@/..." para src/
├── next.config.mjs
└── package.json
```

## Como editar as perguntas

As perguntas ficam em `src/data/questions.js`. Cada uma segue este formato:

```js
{
  id: 'energia-aparelhos',          // identificador único
  category: 'agua-energia',         // domestica | consumo | agua-energia | alimentos | reciclagem
  question: 'Qual atitude ajuda a reduzir o consumo de energia elétrica em casa?',
  options: [
    { id: 'a', text: '...' },
    { id: 'b', text: '...' },
    { id: 'c', text: '...' },
    { id: 'd', text: '...' },
  ],
  correctId: 'b',                   // id da alternativa correta
  explanation: 'Texto curto exibido após a resposta.',
  tip: 'Dica prática relacionada ao tema.',
}
```

Você pode adicionar ou remover perguntas à vontade: o total, a barra de progresso, a pontuação e as faixas de resultado se ajustam sozinhos. As mensagens de desempenho ficam em `src/data/results.js`.

## Deploy na Vercel

O projeto já está pronto para a Vercel, sem nenhuma configuração extra:

1. Envie o código para um repositório no GitHub.
2. Na [Vercel](https://vercel.com/new), importe o repositório. O framework **Next.js** é detectado automaticamente.
3. Mantenha os padrões (`npm run build`) e clique em **Deploy**.

Também é possível publicar pelo terminal, com a [Vercel CLI](https://vercel.com/docs/cli): `vercel` para gerar uma prévia e `vercel --prod` para publicar em produção.

---

Projeto de extensão universitária · Eixo Economia Sustentável.
