// Renders the CV print pages (dist/cv/index.html, dist/en/cv/index.html) to
// PDF with Playwright's Chromium. Run after `astro build`:
//   pnpm build && pnpm cv
// Output: dist/cv/Kydyraliev_CV_{ru,en}.pdf, mirrored to public/cv/ which is
// committed: Cloudflare Pages runs only `pnpm build`, so the PDFs must ship from
// public/. CI regenerates them and fails if the committed text is stale.
import { createServer } from 'node:http';
import { copyFileSync, createReadStream, existsSync, mkdirSync, statSync } from 'node:fs';
import { extname, join, normalize, resolve, sep } from 'node:path';
import { chromium } from '@playwright/test';

const DIST = resolve('dist');
if (
  !existsSync(join(DIST, 'cv', 'index.html')) ||
  !existsSync(join(DIST, 'en', 'cv', 'index.html'))
) {
  console.error('build-cv: dist/cv pages missing — run `pnpm build` first.');
  process.exit(1);
}

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.webp': 'image/webp',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
};

// tiny static server over dist/ (directory URLs resolve to index.html)
const server = createServer((req, res) => {
  const path = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  let file = normalize(join(DIST, path));
  if (file !== DIST && !file.startsWith(DIST + sep)) {
    res.writeHead(403).end();
    return;
  }
  if (existsSync(file) && statSync(file).isDirectory()) file = join(file, 'index.html');
  if (!existsSync(file)) {
    res.writeHead(404).end();
    return;
  }
  res.writeHead(200, { 'content-type': MIME[extname(file)] ?? 'application/octet-stream' });
  createReadStream(file).pipe(res);
});
await new Promise((ok) => server.listen(0, '127.0.0.1', ok));
const { port } = server.address();

const jobs = [
  { path: '/cv/', out: 'Kydyraliev_CV_ru.pdf' },
  { path: '/en/cv/', out: 'Kydyraliev_CV_en.pdf' },
];

const browser = await chromium.launch();
try {
  mkdirSync(join(DIST, 'cv'), { recursive: true });
  mkdirSync(resolve('public', 'cv'), { recursive: true });
  for (const job of jobs) {
    const page = await browser.newPage();
    await page.goto(`http://127.0.0.1:${port}${job.path}`, { waitUntil: 'networkidle' });
    await page.evaluate('document.fonts.ready');
    const out = join(DIST, 'cv', job.out);
    await page.pdf({ path: out, format: 'A4', printBackground: true, preferCSSPageSize: true });
    await page.close();
    copyFileSync(out, resolve('public', 'cv', job.out));
    console.log('cv:', out);
  }
} finally {
  await browser.close();
  server.close();
}
