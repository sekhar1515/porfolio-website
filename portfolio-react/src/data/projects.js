export const arth = {
  name: 'Arth',
  devanagari: 'अर्थ',
  tagline: 'Personal finance, built for how India actually pays.',
  description:
    'Arth collects transactions from bank SMS / e-mail alerts and statements, asks you what each payment was for, learns from your answers, and shows where your money goes — alongside a live net worth across mutual funds, stocks, EPF/PPF/NPS, gold and more.',
  repo: 'https://github.com/sekhar1515/arth',
  architecture: 'https://github.com/sekhar1515/arth/blob/main/ARCHITECTURE.md',
  features: [
    { icon: 'Inbox', title: 'Auto-collect', text: 'UPI, card and bank spends from SMS / e-mail alerts and Excel or CSV statements.' },
    { icon: 'Sparkles', title: 'Learns your categories', text: 'Write “sabzi” or “rent nov” once — Arth files the next one for you.' },
    { icon: 'TrendingUp', title: 'Live net worth', text: 'Mutual fund NAVs from AMFI and stock/ETF/SGB closes from NSE & BSE refresh automatically.' },
    { icon: 'PieChart', title: 'Budgets that fit India', text: 'Weekly, monthly or April–March budgets with rollover and 50/75/90/100% alerts.' },
    { icon: 'Repeat', title: 'Subscriptions & bills', text: 'Detects recurring payments, price changes and due dates nightly.' },
    { icon: 'MessageSquare', title: 'Ask Arth', text: 'An on-server assistant: “how much did I spend on food last month?” — with its working shown.' },
  ],
  stats: [
    { value: 157, suffix: '', label: 'automated tests passing' },
    { value: 14461, suffix: '', label: 'mutual fund schemes priced' },
    { value: 6, suffix: '×', label: 'faster CSV import after tuning' },
  ],
  stack: ['Java 21', 'Spring Boot 3.5', 'Spring Security', 'PostgreSQL', 'Flyway', 'Next.js 15', 'React 19', 'TypeScript', 'Tailwind', 'Docker', 'Testcontainers'],
};

export const otherProjects = [
  {
    name: 'High Level Design',
    text: 'My running notes on system design — computer architecture fundamentals, application architecture and observability.',
    tags: ['System Design', 'Architecture', 'Observability'],
    href: 'https://github.com/sekhar1515/HighLevelDesign',
    accent: '#8B5CF6',
  },
  {
    name: 'This portfolio',
    text: 'Designed and built from scratch — velocity marquees, scroll-drawn timelines and a live-animated Arth preview.',
    tags: ['React 19', 'Vite', 'Tailwind', 'Framer Motion'],
    href: 'https://github.com/sekhar1515/porfolio-website',
    accent: '#2DD4BF',
  },
];
