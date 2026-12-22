import type { L } from '../i18n/types';

export interface Project {
  id: string;
  name: string;
  category: L;
  years: string;
  flagship?: true;
  status: 'production' | 'in-dev';
  /** what it is, one sentence */
  summary: L;
  /** what came of it, a second sentence; every flagship has one */
  outcome?: L;
  tags: string[];
  links?: { github?: string; live?: string };
  /** hard-suppresses link rendering for company work */
  confidential?: true;
}

export const projects: Project[] = [
  {
    id: 'dev-analytics',
    name: 'Engineering Analytics & AI Code Review',
    category: { ru: 'AI', en: 'AI' },
    years: '2026',
    flagship: true,
    status: 'production',
    confidential: true,
    summary: {
      ru: 'Аналитика разработки по метрикам DORA с AI-ревью коммитов на Claude.',
      en: 'Engineering analytics on DORA metrics with a Claude review of commits.',
    },
    outcome: {
      ru: 'Собирает активность в GitHub, строит дашборды для менеджеров и ставит коммитам оценку от 0 до 100.',
      en: 'It ingests GitHub activity, gives managers dashboards and scores commits from 0 to 100.',
    },
    tags: ['Claude API', 'Next.js', 'React', 'Prisma', 'DORA'],
  },
  {
    id: 'crm-agent-bot',
    name: 'Claude-Powered CRM Bot',
    category: { ru: 'AI', en: 'AI' },
    years: '2025',
    flagship: true,
    status: 'production',
    confidential: true,
    summary: {
      ru: 'Telegram-бот на Claude: сотрудники работают с данными CRM в обычном диалоге.',
      en: 'A Claude-powered Telegram bot: teams work with CRM data in plain conversation.',
    },
    outcome: {
      ru: 'Агент сам вызывает инструменты, а таймауты и circuit breaker защищают от сбоев.',
      en: 'The agent calls its own tools; timeouts and a circuit breaker guard against failures.',
    },
    tags: ['Claude Haiku', 'Python', 'Agentic Tool-Use', 'aiogram', 'Playwright'],
  },
  {
    id: 'park-operations',
    name: 'Amusement Park Operations Platform',
    category: { ru: 'Платформа', en: 'Platform' },
    years: '2026',
    flagship: true,
    status: 'in-dev',
    confidential: true,
    summary: {
      ru: 'Платформа для управления парком развлечений, собранная с агентами Claude Code.',
      en: 'An amusement-park operations platform built with Claude Code agents.',
    },
    outcome: {
      ru: 'MVP на тестовом стенде за 3 недели, 7\u00a0100+ автотестов, покрытие backend 98,9% по строкам.',
      en: 'An MVP on a test stand in 3 weeks, 7,100+ automated tests, 98.9% backend line coverage.',
    },
    tags: ['Claude Code', 'Java 21', 'Spring Boot', 'PostgreSQL', 'React'],
  },
  {
    id: 'sme-accounting',
    name: 'Small-Business Accounting Platform',
    category: { ru: 'Финтех', en: 'Fintech' },
    years: '2025 — 2026',
    flagship: true,
    status: 'production',
    confidential: true,
    summary: {
      ru: 'Учёт, налоговая отчётность и электронные документы для малого бизнеса внутри финансовой организации.',
      en: 'Accounting, tax reporting and e-documents for small businesses inside a financial institution.',
    },
    outcome: {
      ru: 'Микросервисы в продакшене, релизы с бэкапом базы и планом отката.',
      en: 'Microservices in production, releases with a database backup and a rollback plan.',
    },
    tags: ['Java', 'Spring Cloud', 'PostgreSQL', 'Microservices', 'Govtech'],
  },
  {
    id: 'erp-offline-pos',
    name: 'ERP with Offline Point of Sale',
    category: { ru: 'ERP', en: 'ERP' },
    years: '2025 — н.\u00a0в.',
    status: 'in-dev',
    confidential: true,
    summary: {
      ru: 'Товароучёт и касса, которая работает без интернета.',
      en: 'Inventory and a point of sale that keeps working offline.',
    },
    tags: ['Rust', 'Tauri 2', 'Java 21', 'Spring Boot', 'Multi-tenancy'],
  },
  {
    id: 'fuel-support-desk',
    name: 'Fuel-Retail Support Desk',
    category: { ru: 'Платформа', en: 'Platform' },
    years: '2025 — 2026',
    status: 'production',
    confidential: true,
    summary: {
      ru: 'Единая техподдержка для сети станций: заявки по QR, диспетчерская, SLA.',
      en: 'One support desk for a station network: QR tickets, dispatch, SLA.',
    },
    tags: ['Java', 'Spring Boot', 'React', 'SSO', 'SLA'],
  },
  {
    id: 'hr-payroll',
    name: 'HR & Payroll Module',
    category: { ru: 'Финтех', en: 'Fintech' },
    years: '2025 — 2026',
    status: 'production',
    confidential: true,
    summary: {
      ru: 'Кадровый учёт и расчёт зарплаты по налоговому кодексу.',
      en: 'HR records and tax-code-based payroll.',
    },
    tags: ['Java', 'Spring Boot', 'Multi-tenancy', 'RBAC', 'PostgreSQL'],
  },
  {
    id: 'hotel-automation',
    name: 'Hotel Complex Automation',
    category: { ru: 'Автоматизация', en: 'Automation' },
    years: '2026',
    status: 'in-dev',
    confidential: true,
    summary: {
      ru: 'Управление оборудованием гостиницы на Rust и двух Raspberry Pi 5.',
      en: 'Hotel equipment control on Rust and two Raspberry Pi 5 boards.',
    },
    tags: ['Rust', 'Raspberry Pi 5', 'Modbus', 'ADAM', 'Agent rules'],
  },
  {
    id: 'oidc-sso',
    name: 'SSO via a Custom OIDC Provider',
    category: { ru: 'Безопасность', en: 'Security' },
    years: '2026',
    status: 'production',
    confidential: true,
    summary: {
      ru: 'Единый вход для партнёрской платформы обучения.',
      en: 'Single sign-on for a partner learning platform.',
    },
    tags: ['OIDC', 'SSO', 'Keycloak', 'JWT'],
  },
  {
    id: 'infra-monitoring',
    name: 'Central Service Monitoring',
    category: { ru: 'Платформа', en: 'Platform' },
    years: '2025',
    status: 'production',
    confidential: true,
    summary: {
      ru: 'Проверки, алерты и отчёты о доступности сервисов финансовой организации.',
      en: 'Health checks, alerts and availability reports for a financial institution\u2019s services.',
    },
    tags: ['Prometheus', 'Grafana', 'Docker', 'DevOps'],
  },
  {
    id: 'akkuu-landing',
    name: 'Ak-Kuu — Corporate Landing Site',
    category: { ru: 'Веб', en: 'Web' },
    years: '2026',
    status: 'production',
    summary: {
      ru: 'Корпоративный сайт с 3D-\u2060показом продукта.',
      en: 'A corporate site with 3D product visuals.',
    },
    tags: ['Astro', 'React', 'Three.js', 'GSAP', 'Tailwind CSS'],
    links: { github: 'https://github.com/SpeedrunDi/akkuu-landing' },
  },
  {
    id: 'vtb-group',
    name: 'VTB Group — Construction Company Landing',
    category: { ru: 'Веб', en: 'Web' },
    years: '2026',
    status: 'production',
    summary: {
      ru: 'Сайт строительной компании, заявки приходят в Telegram.',
      en: 'A construction company site that sends leads to Telegram.',
    },
    tags: ['JavaScript', 'GSAP', 'Cloudflare Workers', 'Serverless'],
    links: { github: 'https://github.com/SpeedrunDi/vtb-group' },
  },
  {
    id: 'job-search',
    name: 'Job Search Service — Elasticsearch',
    category: { ru: 'Бэкенд', en: 'Backend' },
    years: '2024',
    status: 'production',
    summary: {
      ru: 'Пет-проект: поиск вакансий на Elasticsearch.',
      en: 'Pet project: a job-search service on Elasticsearch.',
    },
    tags: ['Java', 'Spring Boot', 'Elasticsearch', 'Hexagonal'],
    links: { github: 'https://github.com/Amanfiscale/Search-Service-Elasticsearch' },
  },
  {
    id: 'meeting-app',
    name: 'Meeting App — Video Conferencing',
    category: { ru: 'Fullstack', en: 'Fullstack' },
    years: '2024',
    status: 'production',
    summary: {
      ru: 'Пет-проект: видеовстречи с записью и личными комнатами.',
      en: 'Pet project: video meetings with recordings and personal rooms.',
    },
    tags: ['Next.js', 'React', 'TypeScript', 'Stream SDK', 'Clerk'],
    links: { github: 'https://github.com/SpeedrunDi/meeting-app' },
  },
  {
    id: 'erudit',
    name: 'Erudit — School Online Journal',
    category: { ru: 'Fullstack', en: 'Fullstack' },
    years: '2023 — 2024',
    status: 'production',
    summary: {
      ru: 'Электронный журнал для частной школы.',
      en: 'An online grade book for a private school.',
    },
    tags: ['React', 'Node.js', 'Education'],
  },
  {
    id: 'autocanada',
    name: 'AutoCanada — Car Import & Auction Platform',
    category: { ru: 'Fullstack', en: 'Fullstack' },
    years: '2023',
    status: 'production',
    summary: {
      ru: 'Импорт автомобилей с торгами в реальном времени.',
      en: 'Car import with real-time bidding.',
    },
    tags: ['React', 'Node.js', 'Real-Time Bidding', 'WebSocket'],
  },
  {
    id: 'ifarmer',
    name: 'iFarmer — Agriculture Platform',
    category: { ru: 'AgriTech', en: 'AgriTech' },
    years: '2023',
    status: 'production',
    summary: {
      ru: 'Каталог фермерской продукции на двух языках.',
      en: 'A bilingual catalog of farm products.',
    },
    tags: ['React', 'MUI', 'React Router', 'AgriTech'],
  },
  {
    id: 'eduspace',
    name: 'EduSpace — Online Learning Platform',
    category: { ru: 'Fullstack', en: 'Fullstack' },
    years: '2022 — 2023',
    status: 'production',
    summary: {
      ru: 'Онлайн-обучение: курсы, видеоуроки, тесты и сертификаты.',
      en: 'Online learning: courses, video lessons, tests and certificates.',
    },
    tags: ['React', 'Redux-Saga', 'Node.js', 'Express', 'MongoDB'],
  },
  {
    id: 'freelance',
    name: 'Freelance — 10+ Commercial Projects',
    category: { ru: 'Fullstack', en: 'Fullstack' },
    years: '2021 — 2023',
    status: 'production',
    summary: {
      ru: 'Заказы на Upwork и Kwork: Node.js, Express и MongoDB на сервере, React и Vue на клиенте.',
      en: 'Upwork and Kwork orders: Node.js, Express and MongoDB on the server, React and Vue on the client.',
    },
    tags: ['Node.js', 'React', 'Vue', 'Express', 'MongoDB'],
  },
];

/** The public repository a project links to. Company work never links, whatever its data holds. */
export const codeUrl = (p: Project): string | undefined =>
  p.confidential ? undefined : p.links?.github;
