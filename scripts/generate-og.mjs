// Draws the per-locale OG cards (1200x630) into public/og/. Run `pnpm og` by hand and commit
// the result: the build does not redraw them, because the deploy host has other fonts.
import sharp from 'sharp';
import { mkdirSync } from 'node:fs';

const W = 1200;
const H = 630;
const PORTRAIT = 'src/images/portrait-1247.webp';

const LOCALES = {
  ru: {
    file: 'public/og/og-ru.png',
    eyebrow: 'CLAUDE CERTIFIED ARCHITECT – PROFESSIONAL',
    name1: 'Amankeldi',
    name2: 'Kydyraliev',
    sub1: 'Claude AI-архитектор',
    sub2: 'В разработке с 2021 года',
    url: 'speedrunby.pages.dev',
  },
  en: {
    file: 'public/og/og-en.png',
    eyebrow: 'CLAUDE CERTIFIED ARCHITECT – PROFESSIONAL',
    name1: 'Amankeldi',
    name2: 'Kydyraliev',
    sub1: 'Claude AI Architect',
    sub2: 'In development since 2021',
    url: 'speedrunby.pages.dev',
  },
};

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');

function svg({ eyebrow, name1, name2, sub1, sub2, url }) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
  <rect width="${W}" height="${H}" fill="#161311"/>
  <!-- warm glow behind the portrait side -->
  <ellipse cx="980" cy="330" rx="420" ry="380" fill="#e0855c" fill-opacity="0.10"/>
  <!-- constellation motif -->
  <g stroke="#e0855c" stroke-opacity="0.4" stroke-width="2" fill="none">
    <path d="M700 120 L830 70"/>
    <path d="M830 70 L900 170"/>
    <path d="M700 120 L900 170"/>
    <path d="M830 70 L950 40"/>
    <path d="M900 170 L1050 140"/>
  </g>
  <circle cx="700" cy="120" r="9" fill="#e0855c" fill-opacity="0.9"/>
  <circle cx="830" cy="70" r="13" fill="#f0a077"/>
  <circle cx="900" cy="170" r="7" fill="#e0855c" fill-opacity="0.7"/>
  <circle cx="950" cy="40" r="5" fill="#e0855c" fill-opacity="0.5"/>
  <circle cx="1050" cy="140" r="6" fill="#e0855c" fill-opacity="0.6"/>

  <g font-family="DejaVu Sans, Arial, sans-serif">
    <text x="96" y="178" fill="#e0855c" font-size="20" letter-spacing="2" font-weight="600">${esc(eyebrow)}</text>
    <text x="92" y="296" fill="#f3ede4" font-size="100" font-weight="800">${esc(name1)}</text>
    <text x="92" y="400" fill="#e0855c" font-size="100" font-weight="800">${esc(name2)}</text>
    <text x="96" y="470" fill="#bcb2a3" font-size="35">${esc(sub1)}</text>
    <text x="96" y="516" fill="#bcb2a3" font-size="35">${esc(sub2)}</text>
    <text x="96" y="576" fill="#93897b" font-size="28" font-family="DejaVu Sans Mono, monospace">${esc(url)}</text>
  </g>
  <rect x="0" y="622" width="${W}" height="8" fill="#e0855c"/>
</svg>`;
}

mkdirSync('public/og', { recursive: true });

// right-aligned, standing on the accent line at the foot of the card
const portrait = await sharp(PORTRAIT)
  .resize({ height: 568 })
  .png()
  .toBuffer({ resolveWithObject: true });

for (const cfg of Object.values(LOCALES)) {
  await sharp(Buffer.from(svg(cfg)))
    .composite([
      {
        input: portrait.data,
        top: H - 8 - portrait.info.height,
        left: W - portrait.info.width - 32,
      },
    ])
    .png({ compressionLevel: 9 })
    .toFile(cfg.file);
  console.log('og:', cfg.file);
}
