// The only site script of its own: the language switch keeps the #hash, the
// page behind the open phone menu is inert, a one-shot DevTools signature, and the below-the-fold sheets (Process fragments, About diagram) linked after load. Everything that moves comes from the kit
// (public/assets/system.js and its parts), which loads as plain files.
import { initConsoleSignature } from './console-sig';

function initLangSwitch() {
  document.querySelectorAll<HTMLAnchorElement>('[data-lang-switch]').forEach((a) => {
    a.addEventListener('click', () => {
      if (location.hash) a.href = a.href.split('#')[0] + location.hash;
    });
  });
}

// The kit opens the phone menu as a sheet over the page but leaves the page focusable under it. While
// the toggle says it is open, the content behind is inert. Every way of closing it (the toggle, Escape,
// a link, widening to desktop) goes through that attribute.
function initMenuInert() {
  const toggle = document.querySelector('.nav__toggle');
  if (!toggle) return;
  new MutationObserver(() => {
    const open = toggle.getAttribute('aria-expanded') === 'true';
    document.querySelectorAll<HTMLElement>('main, footer.closing').forEach((el) => {
      el.inert = open;
    });
  }).observe(toggle, { attributeFilter: ['aria-expanded'] });
}

// Stylesheets that serve only sections far below the fold are not linked in <head>, where they
// would block the first paint; this links them by the load event, when the page has the section.
// - #process: the kit's fragment sheets (Layout.astro has the noscript fallback). The kit's ui.js
//   links the ones a fragment needs when it starts it; this makes sure all three arrive either way.
// - diagram.css (About) is linked by mountDiagrams below, which also holds the drawing back until it loads.
// Order as the kit links them; one already present (by resolved href, as ui.js checks) is skipped.
const LATE_CSS = [
  {
    selector: '#process',
    hrefs: [
      '/assets/ui/base.css',
      '/assets/ui/window/fragment.css',
      '/assets/ui/pipeline-board/fragment.css',
    ],
  },
];

// The diagram is drawn only once its sheet is in: diagram.js lays out at the element's real size and
// records how tall the panel must be (--dg-min, which only grows), so a drawing built on the unstyled
// element would leave the panel and the drawing out of step. So the kit's mount.js is not a <script> in
// the page: it is imported here, after the sheet loads (the first paint is not held by either).
function mountDiagrams() {
  if (!document.querySelector('[data-diagram]')) return;
  const href = '/assets/diagrams/diagram.css';
  // a variable, not a literal: the kit's file is a plain asset, not a module TypeScript can resolve
  const MOUNT = '/assets/diagrams/mount.js';
  const mount = () => import(/* @vite-ignore */ MOUNT);
  const existing = document.querySelector<HTMLLinkElement>(`link[href="${href}"]`);
  const link = existing ?? document.createElement('link');
  if (link.sheet) return void mount();
  link.addEventListener('load', mount, { once: true });
  link.addEventListener('error', mount, { once: true });
  if (!existing) {
    link.rel = 'stylesheet';
    link.href = href;
    document.head.appendChild(link);
  }
}

function linkLateCss() {
  const present = new Set(
    [...document.querySelectorAll<HTMLLinkElement>('link[rel="stylesheet"]')].map((l) => l.href),
  );
  for (const { selector, hrefs } of LATE_CSS) {
    if (!document.querySelector(selector)) continue;
    for (const href of hrefs) {
      if (present.has(new URL(href, location.href).href)) continue;
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = href;
      document.head.appendChild(link);
    }
  }
}

function afterLoad(fn: () => void) {
  if (document.readyState === 'complete') fn();
  else addEventListener('load', fn, { once: true });
}

initLangSwitch();
initMenuInert();
afterLoad(linkLateCss);
afterLoad(mountDiagrams);
initConsoleSignature();
