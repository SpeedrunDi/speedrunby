import type { L } from '../i18n/types';

export interface Project {
  id: string;
  name: string;
  category: L;
  years: string;
  flagship?: true;
  status: 'production' | 'in-dev';
  description: L;
  tags: string[];
  links?: { github?: string; live?: string };
  /** hard-suppresses link rendering for company work */
  confidential?: true;
}

export const projects: Project[] = [
  {
    id: 'sme-accounting',
    name: 'Small-Business Accounting Platform',
    category: { ru: 'Финтех', en: 'Fintech' },
    years: '2025 — 2026',
    flagship: true,
    status: 'production',
    confidential: true,
    description: {
      ru: 'Задача: дать малому бизнесу учёт, налоговую отчётность и электронные документы внутри финансовой организации. Стек: Java, Spring Cloud, PostgreSQL, Flyway, API-gateway, интеграция с национальной шиной межведомственного обмена. Результат: микросервисный контур в проде, релизы по плану с бэкапом БД и откатом.',
      en: 'Task: give small businesses accounting, tax reporting and e-documents inside a financial institution. Stack: Java, Spring Cloud, PostgreSQL, Flyway, an API gateway, integration with the national interoperability bus. Result: a microservice estate in production, released by plan with a database backup and a rollback path.',
    },
    tags: ['Java', 'Spring Cloud', 'PostgreSQL', 'Microservices', 'Govtech'],
  },
  {
    id: 'park-operations',
    name: 'Amusement Park Operations Platform',
    category: { ru: 'Платформа', en: 'Platform' },
    years: '2026',
    flagship: true,
    status: 'in-dev',
    confidential: true,
    description: {
      ru: 'Задача: собрать платформу эксплуатации парка развлечений от ТЗ до рабочего стенда. Стек: Java 21, Spring Boot, PostgreSQL, React, агенты Claude Code с ревью-гейтами. Результат: MVP на тестовом стенде за 3 недели, 7 100+ автотестов, покрытие backend 98,9% по строкам.',
      en: 'Task: build an amusement-park operations platform from requirements to a working test stand. Stack: Java 21, Spring Boot, PostgreSQL, React, Claude Code agents behind review gates. Result: an MVP on a test stand in 3 weeks, 7,100+ automated tests, 98.9% backend line coverage.',
    },
    tags: ['Java 21', 'Spring Boot', 'PostgreSQL', 'React', 'Claude Code'],
  },
  {
    id: 'fuel-support-desk',
    name: 'Fuel-Retail Support Desk',
    category: { ru: 'Платформа', en: 'Platform' },
    years: '2025 — 2026',
    flagship: true,
    status: 'production',
    confidential: true,
    description: {
      ru: 'Задача: заменить разрозненные обращения от станций единой системой техподдержки. Стек: Java, Spring Boot, React, SSO, мобильное приложение техника. Результат: 200+ станций и около 350 пользователей, заявки по QR, диспетчерская, эскалации и SLA-отчёты.',
      en: 'Task: replace scattered requests from stations with one support system. Stack: Java, Spring Boot, React, SSO, a technician mobile app. Result: 200+ stations and about 350 users, QR-based tickets, a dispatcher console, escalations and SLA reports.',
    },
    tags: ['Java', 'Spring Boot', 'React', 'SSO', 'SLA'],
  },
  {
    id: 'erp-offline-pos',
    name: 'ERP with Offline Point of Sale',
    category: { ru: 'ERP', en: 'ERP' },
    years: '2025 — н.в.',
    flagship: true,
    status: 'in-dev',
    confidential: true,
    description: {
      ru: 'Задача: товароучёт и касса, которая работает без интернета. Стек: Rust и Tauri 2 на десктопе, бэкенд на Java 21 и Spring Boot, фискализация и оплата по QR. Результат: до релиза нашёл и закрыл уязвимость в изоляции данных между клиентами.',
      en: 'Task: inventory and a point of sale that keeps working offline. Stack: Rust and Tauri 2 on the desktop, a Java 21 and Spring Boot backend, fiscalization and QR payments. Result: found and closed a tenant-isolation vulnerability before the release.',
    },
    tags: ['Rust', 'Tauri 2', 'Java 21', 'Spring Boot', 'Multi-tenancy'],
  },
  {
    id: 'hr-payroll',
    name: 'HR & Payroll Module',
    category: { ru: 'Финтех', en: 'Fintech' },
    years: '2025 — 2026',
    status: 'production',
    confidential: true,
    description: {
      ru: 'HR-учёт и расчёт зарплаты для бизнес-клиентов: мультитенантность, RBAC, расчёт по налоговому кодексу, кадровые документы на 4 языках.',
      en: 'HR records and payroll for business clients: multi-tenancy, RBAC, tax-code-based calculation, HR documents in 4 languages.',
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
    description: {
      ru: 'Архитектура на Rust-ядре на двух Raspberry Pi 5 с отказоустойчивым контуром и интеграцией оборудования по Modbus. Автоматы прачечной запускаются по оплате через модуль ввода-вывода ADAM. Оборудование подбирал и испытывал сам, знания о нём оформил как правила для AI-агентов.',
      en: 'An architecture on a Rust core across two Raspberry Pi 5 boards with a fault-tolerant loop and Modbus equipment integration. Laundry machines start on payment through an ADAM I/O module. I selected and tested the hardware myself and wrote what I learned up as rules for AI agents.',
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
    description: {
      ru: 'Единый вход для партнёрской платформы обучения через собственный OIDC-провайдер.',
      en: 'Single sign-on for a partner learning platform through a custom OIDC provider.',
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
    description: {
      ru: 'Центральный мониторинг сервисов финансовой организации на Prometheus: проверки, алерты и отчётность по доступности.',
      en: "Central monitoring of a financial institution's services on Prometheus: health checks, alerting and availability reporting.",
    },
    tags: ['Prometheus', 'Grafana', 'Docker', 'DevOps'],
  },
  {
    id: 'dev-analytics',
    name: 'Engineering Analytics & AI Code Review',
    category: { ru: 'AI', en: 'AI' },
    years: '2026',
    status: 'production',
    confidential: true,
    description: {
      ru: 'Внутренняя аналитика продуктивности разработки по метрикам DORA: собирает активность в GitHub, строит дашборды для менеджеров и делает AI-ревью коммитов на базе Claude с оценкой 0–100.',
      en: 'Internal development-productivity analytics built on DORA metrics: ingests GitHub activity, gives managers dashboards, and runs Claude-based AI review of commits with a 0–100 score.',
    },
    tags: ['Next.js', 'React', 'Prisma', 'Claude API', 'DORA'],
  },
  {
    id: 'crm-agent-bot',
    name: 'Claude-Powered CRM Bot',
    category: { ru: 'AI', en: 'AI' },
    years: '2025',
    status: 'production',
    confidential: true,
    description: {
      ru: 'Telegram-бот на базе Claude для работы с данными CRM в диалоговом режиме: агентный tool-use цикл поверх Playwright-скрапера с circuit-breaker и таймаут-защитой.',
      en: 'A Claude-powered Telegram bot that lets internal teams query and manage CRM project data conversationally, running an agentic tool-use loop backed by a Playwright scraper with circuit-breaker and timeout resilience.',
    },
    tags: ['Python', 'Claude Haiku', 'Agentic Tool-Use', 'aiogram', 'Playwright'],
  },
  {
    id: 'ifarmer',
    name: 'iFarmer — Agriculture Platform',
    category: { ru: 'AgriTech', en: 'AgriTech' },
    years: '2023',
    status: 'production',
    description: {
      ru: 'Двуязычная (KG/RU) аграрная платформа: каталог фермерской продукции с карточками товаров, раздел агроновостей, страница «О нас» и форма обратной связи — SPA на React/MUI с анимированными переходами страниц и галереями.',
      en: 'A bilingual (KG/RU) agriculture platform: a catalog of farm products with detail pages, an agri-news section, an about page and a feedback form — a React/MUI SPA with animated page transitions and image galleries.',
    },
    tags: ['React', 'MUI', 'React Router', 'AgriTech'],
  },
  {
    id: 'akkuu-landing',
    name: 'Ak-Kuu — Corporate Landing Site',
    category: { ru: 'Веб', en: 'Web' },
    years: '2026',
    status: 'production',
    description: {
      ru: 'Премиальный корпоративный лендинг на Astro (SSG) с React-островами, 3D-визуализацией продукта (Three.js / R3F), GSAP-анимациями, пайплайном оптимизации изображений и защищённым PHP-эндпоинтом формы.',
      en: 'A premium corporate marketing site built as an Astro static site with React islands, 3D WebGL product visuals (Three.js / R3F), GSAP scroll animation, an image-optimization pipeline, and a hardened contact endpoint.',
    },
    tags: ['Astro', 'React', 'Three.js', 'GSAP', 'Tailwind CSS'],
    links: { github: 'https://github.com/SpeedrunDi/akkuu-landing' },
  },
  {
    id: 'eduspace',
    name: 'EduSpace — Online Learning Platform',
    category: { ru: 'Fullstack', en: 'Fullstack' },
    years: '2022 — 2023',
    status: 'production',
    description: {
      ru: 'Полноценная платформа онлайн-обучения под ключ: каталог курсов, модули и уроки с rich-text и видео, тесты, сертификаты и отзывы, админ-панель — SPA на React/Redux-saga поверх Node/Express + MongoDB с OAuth-входом.',
      en: 'A complete e-learning platform owned end-to-end: course catalog, modules and lessons with rich-text and video, tests, certificates and reviews, plus an admin panel — a React/Redux-saga SPA on a Node/Express + MongoDB backend with social OAuth login.',
    },
    tags: ['React', 'Redux-Saga', 'Node.js', 'Express', 'MongoDB'],
  },
  {
    id: 'meeting-app',
    name: 'Meeting App — Video Conferencing',
    category: { ru: 'Fullstack', en: 'Fullstack' },
    years: '2024',
    status: 'production',
    description: {
      ru: 'Веб-приложение для видеоконференций в стиле Zoom: запланированные и мгновенные встречи, личные комнаты, записи и авторизация на Next.js App Router с Stream video SDK и Clerk.',
      en: 'A Zoom-style video-conferencing web app with scheduled and instant meetings, personal rooms, recordings and authentication, built on the Next.js App Router with the Stream video SDK and Clerk auth.',
    },
    tags: ['Next.js', 'React', 'TypeScript', 'Stream SDK', 'Clerk'],
    links: { github: 'https://github.com/SpeedrunDi/meeting-app' },
  },
  {
    id: 'autocanada',
    name: 'AutoCanada — Car Import & Auction Platform',
    category: { ru: 'Fullstack', en: 'Fullstack' },
    years: '2023',
    status: 'production',
    description: {
      ru: 'Платформа импорта и растаможки авто с торгами в реальном времени: подбор автомобилей, живые аукционы и таможенное оформление в интерактивном full-stack приложении.',
      en: 'A car-import and customs platform with real-time bidding — users track vehicle sourcing, live auctions and customs clearance through an interactive full-stack web application.',
    },
    tags: ['React', 'Node.js', 'Real-Time Bidding', 'WebSocket'],
  },
  {
    id: 'erudit',
    name: 'Erudit — School Online Journal',
    category: { ru: 'Fullstack', en: 'Fullstack' },
    years: '2023 — 2024',
    status: 'production',
    description: {
      ru: 'Электронный школьный журнал для частной школы — веб-приложение для управления классами, учениками, оценками и расписанием.',
      en: 'An electronic school journal (online grade book) for a private school — a web application for managing classes, students, grades and schedules.',
    },
    tags: ['React', 'Node.js', 'Education'],
  },
  {
    id: 'job-search',
    name: 'Job Search Service — Elasticsearch',
    category: { ru: 'Бэкенд', en: 'Backend' },
    years: '2024',
    status: 'production',
    description: {
      ru: 'Бэкенд-сервис поиска вакансий на Java/Spring Boot с Elasticsearch и гексагональной архитектурой.',
      en: 'A job-search backend service on Java/Spring Boot with Elasticsearch and a hexagonal architecture.',
    },
    tags: ['Java', 'Spring Boot', 'Elasticsearch', 'Hexagonal'],
    links: { github: 'https://github.com/Amanfiscale/Search-Service-Elasticsearch' },
  },
  {
    id: 'vtb-group',
    name: 'VTB Group — Construction Company Landing',
    category: { ru: 'Веб', en: 'Web' },
    years: '2026',
    status: 'production',
    description: {
      ru: 'Одностраничный сайт-визитка строительной компании с GSAP-анимациями и формой заявки, отправляющей лиды в Telegram через защищённый serverless Cloudflare Worker (rate limiting, CORS-lock, CSP/HSTS).',
      en: 'A single-page marketing site for a construction company with GSAP scroll animations and a contact form relaying leads to Telegram through a hardened serverless Cloudflare Worker (rate limiting, CORS lock, CSP/HSTS).',
    },
    tags: ['JavaScript', 'GSAP', 'Cloudflare Workers', 'Serverless'],
    links: { github: 'https://github.com/SpeedrunDi/vtb-group' },
  },
];
