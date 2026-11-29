import type { L } from '../i18n/types';

/** "How I work with Claude" — the architect-process showcase section. */
export interface ProcessStep {
  n: 1 | 2 | 3 | 4 | 5;
  title: L;
  body: L;
  artifacts: string[];
}

export const process: ProcessStep[] = [
  {
    n: 1,
    title: { ru: 'Discovery и context engineering', en: 'Discovery & context engineering' },
    body: {
      ru: 'Начинаю с контекста, а не с промпта: CLAUDE.md как контракт проекта, документация как источник контекста, память для долгоживущих фактов. Агент хорош настолько, насколько хорош его контекст.',
      en: 'I start with context, not prompts: CLAUDE.md as the project contract, docs-as-context, persistent memory for long-lived facts. An agent is only as good as its context.',
    },
    artifacts: ['CLAUDE.md', 'docs-as-context', 'memory'],
  },
  {
    n: 2,
    title: { ru: 'Архитектура', en: 'Architecture' },
    body: {
      ru: 'Проектирую топологию: один агент или оркестрация, какие инструменты нужны, где границы MCP-серверов. Контракты интерфейсов инструментов — до кода.',
      en: 'I design the topology: single agent vs orchestration, which tools exist, where MCP server boundaries sit. Tool interface contracts come before code.',
    },
    artifacts: ['agent topology', 'MCP servers', 'tool contracts'],
  },
  {
    n: 3,
    title: { ru: 'Guardrails', en: 'Guardrails' },
    body: {
      ru: 'Надёжность закладывается заранее: схемы structured output, permission-режимы, поверхность prompt-injection, эвалы на ключевые сценарии. Два ревью-гейта обязательны: аудит плана до работ и ревью диффа до пуша.',
      en: 'Reliability is designed in: structured-output schemas, permission modes, the prompt-injection surface, evals for the critical paths. Two review gates are mandatory: a plan audit before work and a diff review before push.',
    },
    artifacts: ['plan audit', 'diff review', 'permission modes', 'evals'],
  },
  {
    n: 4,
    title: { ru: 'Сборка', en: 'Build' },
    body: {
      ru: 'Строю через Claude Code: параллельные потоки, каждый в своём worktree, сабагенты и хуки как гейты качества. До пуша автотесты и независимое AI-ревью кода и безопасности, мерж только после зелёного вердикта. Этот сайт собран так же, репозиторий открыт.',
      en: 'I build with Claude Code: parallel streams, each in its own worktree, with subagents and hooks as quality gates. Before the push come automated tests and an independent AI review of code and security; merge only on a green verdict. This site was built the same way, and the repo is open.',
    },
    artifacts: ['worktrees', 'subagents', 'hooks', 'AI review'],
  },
  {
    n: 5,
    title: { ru: 'Эксплуатация', en: 'Operate' },
    body: {
      ru: 'После запуска: трейсинг агентных прогонов, бюджеты стоимости и латентности, регрессионные эвалы при изменениях моделей и промптов.',
      en: 'After launch: tracing agent runs, cost and latency budgets, regression evals when models or prompts change.',
    },
    artifacts: ['tracing', 'cost budgets', 'regression evals'],
  },
];
