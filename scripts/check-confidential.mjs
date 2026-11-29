// Post-build confidentiality invariant (CI job: build, after `astro build`).
//
// Greps the ENTIRE commit tree (`git ls-files` — including scripts/, README,
// docs) plus the built dist/ for forbidden terms. The needle list is NEVER
// stored in the repo — a public repo would otherwise leak the very strings
// it is protecting. Sources, in priority order:
//   1. FORBIDDEN_TERMS env (comma-separated) — GitHub Actions secret in CI
//   2. .forbidden-terms.local — git-ignored local file
// Fail-closed: in CI (CI=true) a missing needle source is an error.
import { execSync } from 'node:child_process';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

let raw = process.env.FORBIDDEN_TERMS ?? '';
if (!raw && existsSync('.forbidden-terms.local')) {
  raw = readFileSync('.forbidden-terms.local', 'utf8');
}
const needles = raw
  .split(/[,\n]/)
  .map((s) => s.trim().toLowerCase())
  .filter(Boolean);

if (needles.length === 0) {
  const msg =
    'check-confidential: no needle source (FORBIDDEN_TERMS env or .forbidden-terms.local).';
  if (process.env.CI) {
    console.error(`✗ ${msg} Failing closed in CI.`);
    process.exit(1);
  }
  console.warn(`⚠ ${msg} Skipping locally.`);
  process.exit(0);
}

const files = [];
// 1) every tracked file (checks the tree AND this script itself)
execSync('git ls-files', { encoding: 'utf8' })
  .split('\n')
  .filter(Boolean)
  .forEach((f) => files.push(f));
// 2) the built output
const walk = (dir) => {
  for (const entry of readdirSync(dir)) {
    const p = join(dir, entry);
    const st = statSync(p);
    if (st.isDirectory()) walk(p);
    else files.push(p);
  }
};
if (existsSync('dist')) walk('dist');

// 3) text of the generated CV PDFs (dist/cv/*.pdf, built by scripts/build-cv.mjs).
//    Needs `pdftotext` (poppler-utils); CI installs it, locally we warn & skip.
const pdfs = existsSync('dist/cv')
  ? readdirSync('dist/cv')
      .filter((f) => f.endsWith('.pdf'))
      .map((f) => join('dist/cv', f))
  : [];
if (process.env.CI && pdfs.length === 0) {
  console.error('✗ no CV PDFs in dist/cv — run `pnpm cv` before this check. Failing closed in CI.');
  process.exit(1);
}
let hasPdftotext = true;
if (pdfs.length > 0) {
  try {
    execSync('pdftotext -v', { stdio: 'ignore' });
  } catch {
    hasPdftotext = false;
    const msg = 'pdftotext not found — CV PDF text not scanned.';
    if (process.env.CI) {
      console.error(`✗ ${msg} Failing closed in CI.`);
      process.exit(1);
    }
    console.warn(`⚠ ${msg} Install poppler-utils to scan locally.`);
  }
}

const TEXT_EXT = /\.(astro|ts|tsx|js|mjs|cjs|json|md|css|html|xml|txt|yml|yaml|svg|webmanifest)$/i;
let hits = 0;
for (const file of files) {
  if (!TEXT_EXT.test(file)) continue;
  let content;
  try {
    content = readFileSync(file, 'utf8').toLowerCase();
  } catch {
    continue;
  }
  for (const needle of needles) {
    if (content.includes(needle)) {
      // never print the needle itself — index only
      console.error(`✗ forbidden term #${needles.indexOf(needle)} found in: ${file}`);
      hits++;
    }
  }
}

if (hasPdftotext) {
  for (const pdf of pdfs) {
    // collapse whitespace so a needle split across a line break still matches
    const text = execSync(`pdftotext -layout "${pdf}" -`, { encoding: 'utf8', maxBuffer: 1 << 26 })
      .toLowerCase()
      .replace(/\s+/g, ' ');
    files.push(pdf);
    for (const needle of needles) {
      if (text.includes(needle.replace(/\s+/g, ' '))) {
        console.error(`✗ forbidden term #${needles.indexOf(needle)} found in: ${pdf} (text)`);
        hits++;
      }
    }
  }
}

if (hits > 0) {
  console.error(`check-confidential FAILED: ${hits} hit(s).`);
  process.exit(1);
}
console.log(
  `check-confidential passed (${files.length} files scanned, ${needles.length} needles).`,
);
