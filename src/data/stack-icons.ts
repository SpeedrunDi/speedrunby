/**
 * Real tool logos for the stack tiles. Files are written by the kit's
 * `icons.mjs scan` into public/assets/icons; `cls` and the box are the
 * values `icons.mjs fetch` prints for each mark.
 */
export interface StackIcon {
  icon: string;
  alt: string;
  /** the word under the tile in the stack grid, when the full name is too long for a cell */
  label?: string;
  cls?: string;
  w: number;
  h: number;
}

export const stackIcons: Record<string, StackIcon> = {
  'Claude Code': { icon: 'claude-code', alt: 'Claude Code', cls: 'ic-land', w: 40, h: 25 },
  // not an item of the stack list: the mark of the Claude models and API on project panels
  Claude: { icon: 'claude', alt: 'Claude', w: 40, h: 40 },
  MCP: { icon: 'mcp', alt: 'Model Context Protocol', label: 'MCP', cls: 'ic-ink', w: 36, h: 40 },
  'Java 21': { icon: 'java', alt: 'Java', cls: 'ic-tall', w: 30, h: 40 },
  'Spring Boot': { icon: 'spring', alt: 'Spring', w: 40, h: 40 },
  PostgreSQL: { icon: 'postgres', alt: 'PostgreSQL', w: 39, h: 40 },
  'Node.js': { icon: 'nodejs', alt: 'Node.js', w: 35, h: 40 },
  React: { icon: 'react', alt: 'React', w: 40, h: 36 },
  'Next.js': { icon: 'nextjs', alt: 'Next.js', w: 40, h: 40 },
  TypeScript: { icon: 'typescript', alt: 'TypeScript', w: 40, h: 40 },
  Rust: { icon: 'rust', alt: 'Rust', cls: 'ic-ink', w: 40, h: 40 },
  'Tauri 2': { icon: 'tauri', alt: 'Tauri', w: 35, h: 40 },
  Docker: { icon: 'docker', alt: 'Docker', cls: 'ic-land', w: 40, h: 29 },
  Playwright: { icon: 'playwright', alt: 'Playwright', cls: 'ic-land', w: 40, h: 30 },
  Prometheus: { icon: 'prometheus', alt: 'Prometheus', w: 40, h: 40 },
  'Raspberry Pi 5': { icon: 'raspberry-pi', alt: 'Raspberry Pi', cls: 'ic-tall', w: 31, h: 40 },
};

/** Project tags and CV words that name a tool by a shorter label. */
const aliases: Record<string, string> = {
  Java: 'Java 21',
  'Next.js': 'Next.js',
  'Claude API': 'Claude',
  'Claude Haiku': 'Claude',
};

/** The icon entry for a tag of a project, if the tool has a real mark. */
export const iconKey = (tag: string): string | undefined => {
  const name = aliases[tag] ?? tag;
  return stackIcons[name] ? name : undefined;
};

/** Contact channels: real marks of the services. */
export const channelIcons: Record<string, StackIcon> = {
  Telegram: { icon: 'telegram', alt: 'Telegram', w: 40, h: 40 },
  LinkedIn: { icon: 'linkedin', alt: 'LinkedIn', w: 40, h: 40 },
  GitHub: { icon: 'github', alt: 'GitHub', cls: 'ic-ink', w: 40, h: 39 },
  Email: { icon: 'gmail', alt: 'Gmail', cls: 'ic-land', w: 40, h: 32 },
  CV: { icon: 'pdf', alt: 'PDF', w: 40, h: 40 },
};
