/**
 * Conteúdo da página /dev, a página para recrutadores.
 *
 * Fonte: a "ficha da verdade" do Vitor (mesmos cargos, datas, números e nível
 * de inglês do LinkedIn e do CV). Mudou lá, muda aqui. Esta página não vende
 * serviço: sem preço, sem orçamento, sem WhatsApp comercial.
 *
 * Números só entram se dá pra provar (contados no repositório). Nada de
 * porcentagem de conversão ou de tráfego sem medição.
 */

export const DEV_PROFILE = {
  name: "Vitor de Souza Barreto",
  title: "Engenheiro de Software · Frontend e Mobile",
  stackLine: "React, Next.js, React Native e TypeScript",
  location: "Cotia, SP · remoto ou híbrido",
  summary:
    "Engenheiro de Software com 3 anos construindo produtos web e mobile em produção. Hoje sou o único engenheiro da plataforma de uma mesa proprietária de trading, onde reescrevi o sistema do zero, criei um design system que atende duas marcas com um único código e desliguei o legado. Também desenvolvo o app mobile da ArqDoor, publicado na Google Play.",
  links: {
    linkedin: "https://www.linkedin.com/in/vitordsb",
    github: "https://github.com/vitordsb",
    email: "vitordsb2019@gmail.com",
    cv: "/dev/cv-vitor-barreto.pdf",
  },
  languages: "Português nativo · Inglês básico",
} as const;

export type DevCase = {
  id: string;
  kicker: string;
  title: string;
  context: string;
  decisions: string[];
  result: string[];
  stack: string;
  image?: { src: string; alt: string; width: number; height: number; tall?: boolean };
  links?: { label: string; href: string }[];
  /** Código de cliente: explica por que não há link para o repositório. */
  privateNote?: string;
};

export const DEV_CASES: DevCase[] = [
  {
    id: "design-system",
    kicker: "Open source",
    title: "Design system multimarca",
    context:
      "Reconstrução aberta, com marcas fictícias, da abordagem que uso em produção: um código de componentes servindo várias marcas, em tema claro e escuro, sem expor código de cliente.",
    decisions: [
      "Componentes só conhecem tokens semânticos (primary, onPrimary, surface). Marca nova é um objeto de tokens, nenhum componente muda.",
      "Marca e modo entram por atributo no DOM, não por prop nem por contexto: duas marcas convivem na mesma tela e o SSR sai sem piscar.",
      "Contraste WCAG garantido por teste em cada combinação de marca e modo, não por revisão no olho.",
    ],
    result: [
      "66 testes (Vitest, Testing Library e axe-core) rodando no CI a cada push",
      "Storybook publicado, com troca de marca e de modo na barra",
      "3 ADRs registrando as decisões",
    ],
    stack: "React 19 · TypeScript · Vite · Storybook · Vitest · axe-core · GitHub Actions",
    image: {
      src: "/dev/design-system.png",
      alt: "A mesma tela de assinatura nas marcas Aurora e Terra, nos modos claro e escuro",
      width: 1400,
      height: 530,
    },
    links: [
      { label: "Ver o Storybook", href: "https://vitordsb.github.io/multibrand-design-system/" },
      { label: "Código no GitHub", href: "https://github.com/vitordsb/multibrand-design-system" },
    ],
  },
  {
    id: "mtc",
    kicker: "MTC Prop e MTC Global · jun/2026 até hoje",
    title: "Reescrita da plataforma de uma mesa proprietária de trading",
    context:
      "Assumi como único engenheiro três aplicações em produção (Next.js, NestJS, Prisma e Supabase) com integrações de pagamento e com a plataforma de trading. A empresa opera duas marcas e o sistema não acompanhava.",
    decisions: [
      "Stack simplificada: Fastify, Zod, Prisma e BullMQ no servidor, SPAs em React e Vite, Postgres puro.",
      "Um código, duas marcas: a diferença entre elas é ambiente e configuração, nunca um if no código.",
      "Design system próprio em Storybook, padrão Material 3, claro e escuro, com tema por marca.",
      "Regra de negócio só no backend; os fronts apenas chamam a API.",
    ],
    result: [
      "Legado desligado em outubro de 2026, com a migração concluída",
      "Mais de 1.000 casos de teste automatizados e E2E com Playwright",
      "11 decisões de arquitetura registradas (ADRs) e 113 specs",
    ],
    stack: "React · TypeScript · Vite · Storybook · Fastify · Prisma · PostgreSQL · BullMQ · Sentry",
    privateNote: "Código de cliente, em repositório privado. Detalhes técnicos em entrevista.",
  },
  {
    id: "arqdoor",
    kicker: "ArqDoor · abr/2025 até hoje",
    title: "App mobile e web de um SaaS para arquitetos",
    context:
      "Plataforma que formaliza a relação entre arquitetos e clientes: propostas, contratos, mensagens e pagamentos.",
    decisions: [
      "App em React Native com Expo (Expo Router, NativeWind, notificações push, login com Google).",
      "Frontend web refeito do zero em React, TypeScript e Vite para tirar o projeto de um estado difícil de manter.",
      "Fluxo de propostas por etapas, com contrato em PDF e link compartilhável para o cliente.",
    ],
    result: [
      "App publicado na Google Play",
      "Cerca de 3.200 testes automatizados entre web, mobile e backend",
    ],
    stack: "React Native · Expo · React · TypeScript · Vite · Node.js · Express · MySQL",
    image: {
      src: "/projects/arqdoor-app.jpg",
      alt: "Arte de divulgação do app ArqDoor",
      width: 1080,
      height: 1920,
      tall: true,
    },
    links: [
      { label: "App na Google Play", href: "https://play.google.com/store/apps/details?id=com.arqdoor.app&hl=pt_BR" },
    ],
  },
];

export type DevJob = {
  company: string;
  role: string;
  period: string;
  description: string;
};

export const DEV_JOBS: DevJob[] = [
  {
    company: "MTC Prop e MTC Global",
    role: "Engenheiro de Software · PJ",
    period: "jun/2026 até hoje",
    description: "Único engenheiro. Reescrita da plataforma, design system multimarca, testes e CI.",
  },
  {
    company: "ArqDoor",
    role: "Engenheiro de Software · PJ",
    period: "abr/2025 até hoje",
    description: "App mobile em React Native e Expo, frontend web em React e Vite, APIs em Node.js.",
  },
  {
    company: "EGP Ind. e Com. de Equipamentos Eletrônicos",
    role: "Engenheiro de Software · PJ",
    period: "ago/2023 até hoje",
    description:
      "Novo app de controle dos equipamentos em React Native com Bluetooth Low Energy; sistemas internos em React e Node.js; site em Next.js.",
  },
  {
    company: "Zuptos",
    role: "Desenvolvedor Frontend · PJ",
    period: "nov/2025 a out/2026",
    description: "Vitrine e checkout em Next.js, React e Tailwind; migração da interface para design system.",
  },
];

export const DEV_SKILLS: { group: string; items: string }[] = [
  { group: "Frontend", items: "React, Next.js, TypeScript, Vite, Tailwind CSS, TanStack Query, Zustand" },
  { group: "Mobile", items: "React Native, Expo, Expo Router, NativeWind, Bluetooth Low Energy" },
  { group: "Design System", items: "Storybook, design tokens, Material 3, temas claro e escuro, WCAG" },
  { group: "Qualidade", items: "Vitest, Jest, React Testing Library, Playwright, Sentry, CI/CD" },
  { group: "Backend", items: "Node.js, Fastify, Express, Prisma, PostgreSQL, MySQL, Docker" },
  { group: "Processo", items: "Specs, ADRs, revisão de PR, agentes de IA (Claude Code e Codex)" },
];

export const DEV_EDUCATION: string[] = [
  "Bacharelado em Gestão da Tecnologia da Informação · UniFECAF · previsão dez/2027",
  "Bacharelado em Sistemas de Informação · Faculdades Integradas Rio Branco · 2024 a 2025 (trancado)",
];
