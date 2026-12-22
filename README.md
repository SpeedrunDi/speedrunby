# speedrunby

> Personal portfolio of **Amankeldi Kydyraliev** — AI architect, Claude Certified Architect – Professional.
> **Live: [speedrunby.pages.dev](https://speedrunby.pages.dev)**

Bilingual (RU default / EN), dark-only, built on a plain-CSS design kit
(no CSS framework, no animation library) with a hard performance budget — a
portfolio artifact in itself: this repository is meant to be read.

![Hero](.github/assets/hero-dark.webp)

## Highlights

- **One design kit, loaded as plain files** — `public/assets/` holds the kit
  (CSS, small ES modules, icons) unchanged; the layout links it in the head and
  a grain-gradient ground, an app-frame pipeline board and a word-highlight
  statement are its only motion. Everything is static under `prefers-reduced-motion`
- **Process section as a live pipeline** — plan audit → branches → tests →
  independent AI review → merge, drawn as the kit's window list + pipeline board
- **i18n without runtime JS** — RU at `/`, EN at `/en/`; every string statically
  rendered from typed `L<ru,en>` data modules, hreflang pair + sitemap alternates
- **Zero third-party requests** — fonts self-hosted, CSP `script-src 'self'`
  (the kit's inline head scripts are external files), HSTS preload, immutable
  asset caching
- **Confidentiality as a CI invariant** — a post-build grep over the whole tree
  - dist with needles sourced only from a secret (never stored in the repo)

## Architecture

```mermaid
flowchart LR
    subgraph repo [GitHub SpeedrunDi/speedrunby]
      data[src/data — typed RU/EN content] --> pages[Astro static pages / + /en/]
      ui[ui.ts — copy, header, console signature] --> pages
      kit[public/assets — design kit, plain files] --> pages
    end
    repo -- PR --> ci[CI: gates]
    ci -- preview per PR --> cf[Cloudflare Pages]
    repo -- merge to main --> cf
    cf --> live[speedrunby.pages.dev]
```

## Quality gates (every PR)

| Gate                            | Enforced by                                         |
| ------------------------------- | --------------------------------------------------- |
| Types & content schemas         | `astro check`, `tsc`, zod (`validate-content.mjs`)  |
| Lint & format                   | ESLint 9 flat (astro + jsx-a11y), Prettier          |
| Performance / a11y / SEO ≥ 0.95 | Lighthouse CI on `/` and `/en/`, 3 runs             |
| Resource budgets                | script ≤ 350 KB, total ≤ 1 MB (LHCI assertions)     |
| E2E smoke                       | Playwright on chromium + **firefox**                |
| Internal links                  | lychee offline over `dist/`                         |
| Dependencies                    | `pnpm audit` (critical blocks) + grouped Dependabot |
| Confidentiality                 | post-build grep, fail-closed in CI                  |

## Getting started

```sh
pnpm install
pnpm dev       # local dev server
pnpm build     # production build to dist/
pnpm og        # redraw the OG cards, then commit public/og/
pnpm preview   # serve the production build
pnpm test:e2e  # Playwright smoke
pnpm lhci      # local Lighthouse CI run
```

Requires Node ≥ 22 (`.node-version`) and pnpm 10 (`packageManager`).
Ops details live in [`docs/RUNBOOK.md`](docs/RUNBOOK.md).

## Stack

Astro (static) · plain-CSS design kit · TypeScript strict · pnpm
· Cloudflare Pages (native Git integration, PR previews)

## License

Source code is MIT-licensed (see `LICENSE`). Site content — texts, images,
photos, CV data, personal branding — is © the author, all rights reserved.

---

## По-русски (кратко)

Личное портфолио: AI-архитектор, Claude Certified Architect – Professional. Двуязычный
тёмный статический сайт на Astro на плоском CSS-ките (без CSS-фреймворка и
анимационных библиотек) с жёсткими бюджетами производительности
(Lighthouse ≥ 95 на каждый PR). Репозиторий — сам по себе часть портфолио:
CI из 8 гейтов, конфиденциальность как инвариант сборки, полная поддержка
reduced-motion. Код — MIT; контент — все права защищены.
