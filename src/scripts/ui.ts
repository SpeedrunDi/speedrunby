// The only site script of its own: the language switch keeps the #hash, and a
// one-shot DevTools signature. Everything that moves comes from the kit
// (public/assets/system.js and its parts), which loads as plain files.
import { initConsoleSignature } from './console-sig';

function initLangSwitch() {
  document.querySelectorAll<HTMLAnchorElement>('[data-lang-switch]').forEach((a) => {
    a.addEventListener('click', () => {
      if (location.hash) a.href = a.href.split('#')[0] + location.hash;
    });
  });
}

initLangSwitch();
initConsoleSignature();
