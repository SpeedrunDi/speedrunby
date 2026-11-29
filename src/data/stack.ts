import type { L } from '../i18n/types';

export interface StackGroup {
  id: string;
  title: L;
  items: string[];
}

export const stack: StackGroup[] = [
  {
    id: 'backend',
    title: { ru: 'Бэкенд', en: 'Backend' },
    items: ['Java 21', 'Spring Boot', 'Spring Cloud', 'PostgreSQL', 'Node.js'],
  },
  {
    id: 'frontend',
    title: { ru: 'Фронтенд и десктоп', en: 'Frontend & Desktop' },
    items: ['React', 'Next.js', 'TypeScript', 'Rust', 'Tauri 2'],
  },
  {
    id: 'ai',
    title: { ru: 'AI и агентные', en: 'AI & Agentic' },
    items: ['Claude Code', 'Claude Agent SDK', 'Claude API', 'MCP', 'Agent Skills'],
  },
  {
    id: 'infra',
    title: { ru: 'Инфра и качество', en: 'Infra & Quality' },
    items: ['Docker', 'Coolify', 'Forgejo Actions', 'Prometheus', 'Playwright'],
  },
  {
    id: 'hardware',
    title: { ru: 'Оборудование', en: 'Hardware' },
    items: ['Raspberry Pi 5', 'Modbus TCP', 'Advantech ADAM'],
  },
];
