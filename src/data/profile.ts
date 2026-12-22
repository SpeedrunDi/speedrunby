import type { L, Locale } from '../i18n/types';
import { featuredCredential } from './credentials.ts';
import { EMAIL } from './email.ts';

/** Public path of the generated CV PDF (built by scripts/build-cv.mjs). */
export const cvPath = (locale: Locale) => `/cv/Kydyraliev_CV_${locale}.pdf`;

export const profile = {
  name: 'Amankeldi Kydyraliev',
  nameShort: 'AK',
  role: {
    ru: 'Claude Certified Architect – Professional · AI-архитектор',
    en: 'Claude Certified Architect – Professional · AI Architect',
  } satisfies L,
  lede: {
    ru: 'Проектирую системы вокруг Claude и пишу код вместе с агентами Claude Code. За 5+ лет вывел в прод финтех- и госинтеграционные сервисы на Java, Spring Boot, React и Next.js. Ревью-гейты, которые я предложил, стали обязательными для всей команды.',
    en: 'I design systems around Claude and write code together with Claude Code agents. Over 5+ years I have shipped fintech and government-integration services on Java, Spring Boot, React and Next.js. The review gates I proposed are now mandatory for my whole team.',
  } satisfies L,
  languages: {
    ru: 'Кыргызский — родной · Русский — свободно · Английский — B1',
    en: 'Kyrgyz — native · Russian — fluent · English — B1',
  } satisfies L,
  location: { ru: 'Бишкек, Кыргызстан', en: 'Bishkek, Kyrgyzstan' } satisfies L,
  company: {
    ru: 'EvoGroup.ai · Claude AI Architect',
    en: 'EvoGroup.ai · Claude AI Architect',
  } satisfies L,
  availability: {
    ru: 'Открыт к работе и проектам · удалённо или гибрид',
    en: 'Open to roles and projects · remote or hybrid',
  } satisfies L,
  email: EMAIL,
  socials: {
    github: 'https://github.com/SpeedrunDi',
    linkedin: 'https://www.linkedin.com/in/speedrunbyit/',
    telegram: 'https://t.me/speedrunby',
    credly: featuredCredential.verifyUrl!,
  },
  repo: 'https://github.com/SpeedrunDi/speedrunby',
  stats: [
    {
      value: 13,
      suffix: '',
      label: {
        ru: 'репозиториев с покрытием ≥90%',
        en: 'repositories at 90%+ coverage',
      },
    },
    {
      value: 1800,
      suffix: '+',
      label: { ru: 'PR смержено за 16 мес.', en: 'PRs merged in 16 months' },
    },
    {
      value: 85,
      suffix: '%',
      label: { ru: 'коммитов сделано с агентами', en: 'of commits made with agents' },
    },
    {
      value: 14,
      prefix: '~',
      suffix: '',
      label: { ru: 'микросервисов в проде', en: 'microservices in production' },
    },
  ] as { value: number; prefix?: string; suffix: string; label: L }[],
  about: [
    {
      ru: 'Я AI-архитектор и full-stack-инженер, в разработке 5+ лет. Начинал с Node.js и React, сейчас в EvoGroup.ai проектирую и строю финтех- и госинтеграционные системы на Java/Spring и React/Next.js. Веду проекты от ТЗ и архитектуры до релиза и эксплуатации.',
      en: "I'm an AI architect and full-stack engineer with 5+ years in development. I started with Node.js and React; at EvoGroup.ai I now design and build fintech and government-integration systems on Java/Spring and React/Next.js. I take projects from requirements and architecture through release and operations.",
    },
    {
      ru: 'Почти весь код пишу с агентами Claude Code. Каждое изменение проходит автотесты и независимое AI-ревью кода и безопасности, мерж только после зелёного вердикта. В ноябре 2026 получил сертификат Claude Certified Architect – Professional.',
      en: 'I write almost all my code with Claude Code agents. Every change goes through automated tests and an independent AI review of code and security, and merges only on a green verdict. In November 2026 I earned the Claude Certified Architect – Professional credential.',
    },
  ] as L[],
};
