import type { L } from '../i18n/types';

export interface ExperienceRole {
  title: L;
  /** shown only when an employer has several roles */
  period?: L;
  bullets: L[];
}

export interface ExperienceEntry {
  id: string;
  kind: 'work' | 'education';
  org: string;
  place: L;
  period: L;
  summary?: L;
  /** one or two sentences for the site's list; the CV keeps the full bullets */
  highlight: L;
  roles: ExperienceRole[];
}

/** Work history. Employers are named; the clients behind the projects are not. */
export const experience: ExperienceEntry[] = [
  {
    id: 'evogroup',
    kind: 'work',
    org: 'EvoGroup.ai',
    place: { ru: 'Бишкек', en: 'Bishkek' },
    period: { ru: '06.2025 — н.\u00a0в.', en: '06.2025 — present' },
    highlight: {
      ru: 'Claude AI Architect с 05.2026, до этого Full-Stack Engineer. 85% из 9\u00a0600+ моих коммитов сделаны с агентами; ревью-гейты, которые я предложил, обязательны для всей команды.',
      en: 'Claude AI Architect since 05.2026, Full-Stack Engineer before. 85% of my 9,600+ commits were made with agents; the review gates I proposed are mandatory for the whole team.',
    },
    summary: {
      ru: 'Продуктовая IT-компания: финтех, госинтеграции и автоматизация бизнеса.',
      en: 'Product IT company: fintech, government integrations and business automation.',
    },
    roles: [
      {
        title: { ru: 'Claude AI Architect', en: 'Claude AI Architect' },
        period: { ru: '05.2026 — н.\u00a0в.', en: '05.2026 — present' },
        bullets: [
          {
            ru: 'Разрабатываю с агентами Claude Code: 85% из 9\u00a0600+ моих коммитов сделаны с агентами. Каждая задача идёт в своём worktree и до пуша проходит автотесты и независимое AI-ревью кода и безопасности. Мерж только после зелёного вердикта.',
            en: 'I develop with Claude Code agents: 85% of my 9,600+ commits were made with agents. Each task runs in its own worktree and passes automated tests and an independent AI review of code and security before the push. Merge happens only on a green verdict.',
          },
          {
            ru: 'Предложил обязательные ревью-гейты: аудит плана до начала работ и ревью диффа до пуша и слияния для миграций, авторизации, платежей и межсервисных контрактов. Гейты стали обязательными во всех проектах команды.',
            en: 'I proposed the mandatory review gates: a plan audit before work starts and a diff review before push and merge for migrations, authorization, payments and cross-service contracts. The gates are now required in every team project.',
          },
          {
            ru: 'Пишу для агентов правила и скиллы предметной области: 25 правил для системы техподдержки сети АЗС (авторизация, эскалации, миграции, SSO), скиллы для промышленного модуля ввода-вывода и UI-кита.',
            en: 'I write domain rules and skills for the agents: 25 rules for a fuel-retail support system (authorization, escalations, migrations, SSO), plus skills for an industrial I/O module and a UI kit.',
          },
          {
            ru: 'Провёл с агентами релиз выравнивания версий 15 сервисов финансовой организации.',
            en: 'Ran a version-alignment release of 15 services for a financial institution together with the agents.',
          },
        ],
      },
      {
        title: { ru: 'Full-Stack Engineer', en: 'Full-Stack Engineer' },
        period: { ru: '06.2025 — 05.2026', en: '06.2025 — 05.2026' },
        bullets: [
          {
            ru: 'Платформа учёта для малого бизнеса в финансовой организации: вёл около 14 микросервисов на Java/Spring. Налоговая отчётность и платежи, электронные счета-фактуры и накладные через национальную шину межведомственного обмена, ЭДО и ЭЦП, API-gateway.',
            en: 'An accounting platform for small businesses at a financial institution: I led about 14 Java/Spring microservices. Tax reporting and payments, e-invoices and waybills over the national interoperability bus, e-document flow and e-signatures, API gateway.',
          },
          {
            ru: 'Сам выводил сервисы в прод: ручной координированный релиз до 8 сервисов в одно окно, сборка JAR, миграции Flyway, бэкап БД и план отката.',
            en: 'I took services to production myself: a manual coordinated release of up to 8 services in one window, JAR builds, Flyway migrations, a database backup and a rollback plan.',
          },
          {
            ru: 'HR и расчёт зарплаты для бизнес-клиентов: мультитенантность, RBAC, документы на 4 языках. Основной разработчик, 70% коммитов проекта; расчётная логика покрыта тестами на 100%.',
            en: 'HR and payroll for business clients: multi-tenancy, RBAC, documents in 4 languages. Main developer with 70% of the project commits; the calculation logic has 100% test coverage.',
          },
          {
            ru: 'Закрыл замечания внешнего аудита ИБ, внедрил сканирование секретов и маскирование персональных данных, написал runbook’и. В 13 репозиториях довёл покрытие до 90% и выше, проверка обязательна в CI.',
            en: 'Closed the findings of an external security audit, added secret scanning and personal-data masking, wrote operations runbooks. Raised coverage to 90%+ in 13 repositories, enforced in CI.',
          },
        ],
      },
    ],
  },
  {
    id: 'codenest',
    kind: 'work',
    org: 'CodeNest Freelance Team',
    place: { ru: 'удалённо', en: 'remote' },
    period: { ru: '08.2023 — 01.2025', en: '08.2023 — 01.2025' },
    highlight: {
      ru: 'Frontend и full-stack: образовательная платформа, сайты для e-\u2060commerce и маркетинга на React, Next.js и Vue 3.',
      en: 'Frontend and full-stack: an education platform and e-\u2060commerce and marketing sites on React, Next.js and Vue 3.',
    },
    summary: {
      ru: 'Распределённая команда, заказная разработка для образования, e-commerce и маркетинга.',
      en: 'A distributed team doing custom development for education, e-commerce and marketing.',
    },
    roles: [
      {
        title: { ru: 'Frontend / Full-Stack Developer', en: 'Frontend / Full-Stack Developer' },
        bullets: [
          {
            ru: 'Образовательная платформа: SPA и админ-панель на React/Next.js, интеграция с API и бизнес-логика.',
            en: 'An education platform: SPA and admin panel on React/Next.js, API integration and business logic.',
          },
          {
            ru: 'SPA, админ-панели и лендинги для e-commerce и маркетинга на React/Next.js и Vue 3. Участвовал в проектировании архитектуры фронтенда.',
            en: 'SPAs, admin panels and landing pages for e-commerce and marketing on React/Next.js and Vue 3. Took part in designing the frontend architecture.',
          },
        ],
      },
    ],
  },
  {
    id: 'odigital',
    kind: 'work',
    org: 'Odigital',
    place: { ru: 'Бишкек', en: 'Bishkek' },
    period: { ru: '02.2023 — 09.2023', en: '02.2023 — 09.2023' },
    highlight: {
      ru: 'Запустил с нуля 3 продукта, ещё 3 проекта доработал и ускорил. Менторил стажёров.',
      en: 'Launched 3 products from scratch and improved and sped up 3 more. Mentored interns.',
    },
    roles: [
      {
        title: { ru: 'Frontend Developer', en: 'Frontend Developer' },
        bullets: [
          {
            ru: 'Запустил с нуля 3 продукта: сервис обмена криптовалют и два автомобильных сайта. Ещё 3 проекта доработал и ускорил.',
            en: 'Launched 3 products from scratch: a crypto exchange service and two car-dealer sites. Improved and sped up 3 more projects.',
          },
          {
            ru: 'Менторил стажёров.',
            en: 'Mentored interns.',
          },
        ],
      },
    ],
  },
  {
    id: 'freelance',
    kind: 'work',
    org: 'Upwork, Kwork',
    place: { ru: 'удалённо', en: 'remote' },
    period: { ru: '11.2021 — 01.2023', en: '11.2021 — 01.2023' },
    highlight: {
      ru: '10+ коммерческих проектов: Node.js, Express и MongoDB на сервере, React и Vue на клиенте.',
      en: '10+ commercial projects: Node.js, Express and MongoDB on the server, React and Vue on the client.',
    },
    summary: {
      ru: 'Заказная разработка параллельно с учёбой в Attractor School.',
      en: 'Custom development alongside my studies at Attractor School.',
    },
    roles: [
      {
        title: { ru: 'Full-Stack JavaScript Developer', en: 'Full-Stack JavaScript Developer' },
        bullets: [
          {
            ru: '10+ коммерческих проектов: серверная часть на Node.js, Express и MongoDB, интерфейсы на React и Vue.',
            en: '10+ commercial projects: Node.js, Express and MongoDB on the server, React and Vue on the client.',
          },
        ],
      },
    ],
  },
  {
    id: 'attractor',
    kind: 'education',
    org: 'Attractor School',
    place: { ru: 'Бишкек', en: 'Bishkek' },
    period: { ru: '11.2021 — 01.2023', en: '11.2021 — 01.2023' },
    highlight: {
      ru: 'Full-Stack JavaScript Developer. Средний балл 98/100.',
      en: 'Full-Stack JavaScript Developer. Average grade 98/100.',
    },
    roles: [
      {
        title: { ru: 'Full-Stack JavaScript Developer', en: 'Full-Stack JavaScript Developer' },
        bullets: [{ ru: 'Средний балл 98/100.', en: 'Average grade 98/100.' }],
      },
    ],
  },
];
