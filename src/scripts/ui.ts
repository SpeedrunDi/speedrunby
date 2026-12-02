// The only site script of its own: the language switch keeps the #hash, a
// one-shot DevTools signature, and the Process frame's fragment CSS linked after load. Everything that moves comes from the kit
// (public/assets/system.js and its parts), which loads as plain files.
import { initConsoleSignature } from './console-sig';

function initLangSwitch() {
  document.querySelectorAll<HTMLAnchorElement>('[data-lang-switch]').forEach((a) => {
    a.addEventListener('click', () => {
      if (location.hash) a.href = a.href.split('#')[0] + location.hash;
    });
  });
}

// The kit's fragment stylesheets serve only #process, far below the fold, so they are not linked
// in <head> (Layout.astro has the noscript fallback). The kit's ui.js links the ones a fragment
// needs when it starts it; this makes sure all three arrive by the load event either way. Order
// as the kit links them; one already present (by resolved href, as ui.js checks) is skipped.
const FRAGMENT_CSS = [
  '/assets/ui/base.css',
  '/assets/ui/window/fragment.css',
  '/assets/ui/pipeline-board/fragment.css',
];

function linkFragmentCss() {
  if (!document.getElementById('process')) return;
  const present = new Set(
    [...document.querySelectorAll<HTMLLinkElement>('link[rel="stylesheet"]')].map((l) => l.href),
  );
  for (const href of FRAGMENT_CSS) {
    if (present.has(new URL(href, location.href).href)) continue;
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = href;
    document.head.appendChild(link);
  }
}

function afterLoad(fn: () => void) {
  if (document.readyState === 'complete') fn();
  else addEventListener('load', fn, { once: true });
}

initLangSwitch();
afterLoad(linkFragmentCss);
initConsoleSignature();
