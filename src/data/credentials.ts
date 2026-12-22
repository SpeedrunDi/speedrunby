import type { L } from '../i18n/types';

export interface Credential {
  id: string;
  name: string;
  issuer: string;
  year: number;
  /** Public verification URL. Credly for the featured badge; the Skilljar
   * course certificates are not on Credly (TODO: swap to Credly if issued
   * later) — they verify via accreditation ID + the LinkedIn certifications
   * section. */
  verifyUrl?: string;
  accreditationId?: string;
  kind?: L;
  description?: L;
  /** Month and year as they follow «Выдан» / «Действует до» (EN: "Issued" / "Valid to"):
   * the RU forms carry their own case, «в ноябре 2026», «ноября 2027». */
  issued?: L;
  validTo?: L;
  skills?: string[];
  featured?: true;
  /** Exam score, shown next to the badge only. Self-reported (not part of the
   * Credly record), so the UI never says Credly verifies it. */
  score?: string;
  /** Expiry as an ISO date, for structured data. */
  validUntil?: string;
}

export const LINKEDIN_CERTS_URL =
  'https://www.linkedin.com/in/speedrunbyit/details/certifications/';

export const credentials: Credential[] = [
  {
    id: 'claude-architect-pro',
    name: 'Claude Certified Architect – Professional',
    issuer: 'Anthropic',
    year: 2026,
    featured: true,
    score: '996/1000',
    verifyUrl: 'https://www.credly.com/badges/dd60585a-58e3-4f44-b569-cc3899dbed8f/public_url',
    kind: { ru: 'Сертификация · Professional', en: 'Certification · Professional' },
    description: {
      ru: 'Старший уровень сертификации Claude Certified Architect. Подтверждает умение развёртывать Claude в масштабе предприятия: проектировать интеграции, оптимизировать решения и выстраивать управление рисками и governance.',
      en: 'The senior level of the Claude Certified Architect program. It covers deploying Claude at enterprise scale: designing integrations, optimizing solutions, and setting up risk management and governance.',
    },
    issued: { ru: 'в\u00a0ноябре 2026', en: 'November 2026' },
    validTo: { ru: 'ноября 2027', en: 'November 2027' },
    validUntil: '2027-11-29',
    skills: [
      'AI Governance',
      'Context Engineering',
      'Enterprise Architecture',
      'Evaluation & Optimization',
      'Integration Architecture',
      'Risk Management',
      'Solution Design',
      'Stakeholder Management',
    ],
  },
  {
    id: 'claude-architect',
    name: 'Claude Certified Architect – Foundations',
    issuer: 'Anthropic',
    year: 2026,
    verifyUrl: 'https://www.credly.com/badges/1ff8986c-6a43-4bd9-b304-b96895b0150c/public_url',
    accreditationId: 'moqeww28pg96',
    kind: { ru: 'Сертификация · Foundational', en: 'Certification · Foundational' },
    description: {
      ru: 'Сертификат Claude Certified Architect – Foundations предназначен для solution-архитекторов. Обладатель умеет проектировать и создавать приложения на Claude с помощью Claude Code, Claude Agent SDK, Claude API и MCP.',
      en: 'The Claude Certified Architect – Foundations credential is designed for solution architects. Earners can design and build production applications with Claude using Claude Code, the Claude Agent SDK, the Claude API, and MCP.',
    },
    issued: { ru: 'в\u00a0мае 2026', en: 'May 2026' },
    validTo: { ru: 'мая 2027', en: 'May 2027' },
    validUntil: '2027-05',
    skills: [
      'AI System Design',
      'Generative AI Architecture',
      'Multi-Agent Orchestration',
      'Tool & MCP Design',
      'Claude Agent SDK',
      'Claude Code Configuration',
      'Context Management',
      'Prompt Engineering',
      'Structured Output',
      'LLMs',
      'Production Reliability',
    ],
  },
  {
    id: 'claude-api',
    name: 'Building with the Claude API',
    issuer: 'Anthropic',
    year: 2026,
    accreditationId: '753ngvfd6th9',
    verifyUrl: LINKEDIN_CERTS_URL,
  },
  {
    id: 'mcp-intro',
    name: 'Introduction to Model Context Protocol',
    issuer: 'Anthropic',
    year: 2026,
    accreditationId: '4mtuhtjke2id',
    verifyUrl: LINKEDIN_CERTS_URL,
  },
  {
    id: 'claude-code',
    name: 'Claude Code in Action',
    issuer: 'Anthropic',
    year: 2026,
    accreditationId: 'qb62youwnaqw',
    verifyUrl: LINKEDIN_CERTS_URL,
  },
  {
    id: 'agent-skills',
    name: 'Introduction to Agent Skills',
    issuer: 'Anthropic',
    year: 2026,
    accreditationId: 't2mdihgqpixt',
    verifyUrl: LINKEDIN_CERTS_URL,
  },
  {
    id: 'attractor-js',
    name: 'JavaScript',
    issuer: 'Attractor School',
    year: 2023,
    kind: {
      ru: 'Сертификат курса · Инженерная база',
      en: 'Course certificate · Engineering foundation',
    },
  },
];

/** The featured credential (Professional) — single source for badge, hero and JSON-LD. */
export const featuredCredential = credentials.find((c) => c.featured)!;
/** The secondary Claude credential (Foundations). */
export const foundationsCredential = credentials.find((c) => c.id === 'claude-architect')!;
