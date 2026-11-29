import type { L } from '../i18n/types';

/**
 * How I ship with Claude: the owner's real pipeline, one entry per stage.
 * The Process section draws these as the steps of one pipeline run.
 */
export interface ProcessStep {
  n: 1 | 2 | 3 | 4 | 5;
  /** step name in the run, one or two words */
  title: L;
  /** the command line shown beside the step */
  cmd: string;
  /** the kit icon of the tool that runs it (public/assets/icons/<id>.svg) */
  icon: string;
  /** time of the step in the drawn run, as the board prints it */
  time: string;
  /** log lines of the step */
  log: L[];
}

export const process: ProcessStep[] = [
  {
    n: 1,
    title: { ru: 'Аудит', en: 'Audit' },
    cmd: 'plan-review',
    icon: 'claude',
    time: '6s',
    log: [
      { ru: 'независимые агенты читают план', en: 'independent agents read the plan' },
      {
        ru: 'дрейф, дыры, риски, порядок: 9 замечаний',
        en: 'drift, gaps, risks, order: 9 findings',
      },
    ],
  },
  {
    n: 2,
    title: { ru: 'Ветки', en: 'Branches' },
    cmd: 'git worktree add',
    icon: 'git',
    time: '4s',
    log: [
      { ru: '3 задачи, 3 worktree', en: '3 tasks, 3 worktrees' },
      { ru: 'агенты работают параллельно', en: 'agents work in parallel' },
    ],
  },
  {
    n: 3,
    title: { ru: 'Тесты', en: 'Tests' },
    cmd: 'mvn verify',
    icon: 'java',
    time: '38s',
    log: [
      { ru: 'тесты в каждом потоке', en: 'tests in every stream' },
      { ru: 'покрытие проверяет CI', en: 'CI checks the coverage' },
    ],
  },
  {
    n: 4,
    title: { ru: 'Ревью', en: 'Review' },
    cmd: 'review: code + security',
    icon: 'claude-code',
    time: '1m 06s',
    log: [
      { ru: 'свежий контекст, другой агент', en: 'fresh context, a different agent' },
      { ru: 'код и безопасность отдельно', en: 'code and security apart' },
    ],
  },
  {
    n: 5,
    title: { ru: 'Мерж', en: 'Merge' },
    cmd: 'gh pr merge',
    icon: 'github',
    time: '5s',
    log: [
      { ru: 'без зелёного вердикта нет мержа', en: 'no green verdict, no merge' },
      { ru: 'бэкап БД и план отката готовы', en: 'database backup and rollback plan ready' },
    ],
  },
];

/** Role words of the work queue, the vocabulary of the agent roles. */
export type Role = 'orchestrator' | 'research' | 'code' | 'mcp tools' | 'review gate' | 'operate';

/** One row of the queue beside the run: who works on what, and its state. */
export interface QueueRow {
  role: Role;
  task: L;
  state: 'done' | 'work' | 'open';
  age: string;
  tone: 1 | 2 | 3 | 4 | 5;
}

export const queue: QueueRow[] = [
  {
    role: 'orchestrator',
    task: { ru: 'План: новый контракт отчётности', en: 'Plan: the new reporting contract' },
    state: 'done',
    age: '4m',
    tone: 1,
  },
  {
    role: 'review gate',
    task: { ru: 'Аудит плана · 9 замечаний', en: 'Plan audit · 9 findings' },
    state: 'done',
    age: '9m',
    tone: 2,
  },
  {
    role: 'research',
    task: { ru: 'Схема шины обмена · 14 методов', en: 'Exchange bus schema · 14 methods' },
    state: 'done',
    age: '15m',
    tone: 3,
  },
  {
    role: 'code',
    task: { ru: 'feat/report-contract · +212 −48', en: 'feat/report-contract · +212 −48' },
    state: 'work',
    age: '21m',
    tone: 4,
  },
  {
    role: 'code',
    task: { ru: 'feat/tenant-guard · +96 −12', en: 'feat/tenant-guard · +96 −12' },
    state: 'work',
    age: '21m',
    tone: 4,
  },
  {
    role: 'mcp tools',
    task: { ru: 'Прогон интеграций на стенде', en: 'Integration run on the test stand' },
    state: 'open',
    age: '26m',
    tone: 5,
  },
  {
    role: 'review gate',
    task: { ru: 'Код и безопасность · свежий контекст', en: 'Code and security · fresh context' },
    state: 'open',
    age: '31m',
    tone: 2,
  },
  {
    role: 'code',
    task: { ru: 'fix/flyway-order · +18 −6', en: 'fix/flyway-order · +18 −6' },
    state: 'open',
    age: '38m',
    tone: 4,
  },
  {
    role: 'operate',
    task: { ru: 'Бэкап БД и план отката', en: 'Database backup and rollback plan' },
    state: 'open',
    age: '44m',
    tone: 1,
  },
  {
    role: 'operate',
    task: { ru: 'Релиз 8 сервисов в одно окно', en: 'Release of 8 services in one window' },
    state: 'open',
    age: '52m',
    tone: 1,
  },
];
