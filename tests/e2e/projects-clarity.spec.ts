import { execFileSync } from 'node:child_process';
import { test, expect } from '@playwright/test';
import { codeUrl, projects, type Project } from '../../src/data/projects';

// What a visitor takes from the page in ten seconds: what each project is, the AI work first,
// the code of the public ones, and that the author is open to offers.

const locales = [
  ['ru', '/'],
  ['en', '/en/'],
] as const;

const order = [
  'dev-analytics',
  'crm-agent-bot',
  'park-operations',
  'sme-accounting',
  'erp-offline-pos',
  'fuel-support-desk',
  'hr-payroll',
  'hotel-automation',
  'oidc-sso',
  'infra-monitoring',
  'akkuu-landing',
  'vtb-group',
  'job-search',
  'meeting-app',
  'erudit',
  'autocanada',
  'ifarmer',
  'eduspace',
  'freelance',
];
const byId = (id: string) => projects.find((p) => p.id === id)!;

const copy = {
  ru: {
    title: 'AI, финтех и системы для бизнеса.',
    lede: 'Корпоративные проекты обезличены по NDA.',
    source: 'Код на GitHub',
    availability: 'Открыт к работе и проектам · удалённо или гибрид',
  },
  en: {
    title: 'AI, fintech and business systems.',
    lede: 'Corporate projects are anonymized under NDA.',
    source: 'Code on GitHub',
    availability: 'Open to roles and projects · remote or hybrid',
  },
};

test('a confidential project has no code link, whatever its data says', () => {
  const base = { links: { github: 'https://github.com/x/y' } } as Project;
  expect(codeUrl(base)).toBe('https://github.com/x/y');
  expect(codeUrl({ ...base, confidential: true })).toBeUndefined();
});

test('the list reads back to the first commercial work of 2021', () => {
  const start = (id: string) => Number(byId(id).years.slice(0, 4));
  const earlier = order.slice(order.indexOf('job-search'));
  expect(earlier.map(start)).toEqual([...earlier.map(start)].sort((a, b) => b - a));
  expect(start(order.at(-1)!)).toBe(2021);
});

for (const [locale, path] of locales) {
  test(`${locale}: all projects in order, the AI work first, each named by an h3`, async ({
    page,
  }) => {
    await page.goto(path);
    await expect(page.locator('#projects h3')).toHaveText(order.map((id) => byId(id).name));
    await expect(page.locator('#projects .proj__row h3')).toHaveText(
      order.slice(0, 4).map((id) => byId(id).name),
    );
    await expect(page.locator('#projects h2')).toContainText(copy[locale].title);
    // the NDA note is small print under the title, never part of it
    await expect(page.locator('#projects h2')).not.toContainText('NDA');
    await expect(page.locator('#projects .proj__nda')).toHaveText(copy[locale].lede);
    const size = (sel: string) =>
      page.locator(sel).evaluate((el) => parseFloat(getComputedStyle(el).fontSize));
    expect(await size('#projects .proj__nda')).toBeLessThanOrEqual(16);
    await expect(page.locator('.footer__legal')).toContainText(
      copy[locale].lede.replace(/\.$/, ''),
    );
  });

  test(`${locale}: the projects built on Claude carry its mark first`, async ({ page }) => {
    await page.goto(path);
    for (const i of [0, 1, 2]) {
      await expect(
        page.locator('#projects .proj__row').nth(i).locator('.proj__icons img').first(),
      ).toHaveAttribute('src', /\/claude(-code)?\.svg$/);
    }
  });

  for (const width of [390, 1440]) {
    test(`${locale}: every project says what it is at ${width}`, async ({ page }) => {
      await page.setViewportSize({ width, height: 844 });
      await page.goto(path);
      const rows = page.locator('#projects li');
      await expect(rows).toHaveCount(order.length);
      for (const [i, id] of order.entries()) {
        const p = byId(id);
        const summary = rows.nth(i).locator('.proj__summary');
        await expect(summary).toBeVisible();
        await expect(summary).toHaveText(p.summary[locale]);
        if (p.flagship) {
          await expect(rows.nth(i).locator('.proj__outcome')).toHaveText(p.outcome![locale]);
        }
      }
    });
  }

  test(`${locale}: code links for exactly the public repositories`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(path);
    const linked = projects.filter((p) => p.links?.github && !p.confidential);
    expect(linked.length).toBeGreaterThan(0);
    const links = page.locator('#projects a');
    await expect(links).toHaveCount(linked.length);
    for (const [i, id] of order.entries()) {
      const p = byId(id);
      const link = page.locator('#projects li').nth(i).locator('a');
      if (p.confidential || !p.links?.github) {
        await expect(link, p.name).toHaveCount(0);
        continue;
      }
      await expect(link).toHaveText(copy[locale].source);
      await expect(link).toHaveAttribute('href', p.links.github);
      await expect(link).toHaveAttribute('target', '_blank');
      await expect(link).toHaveAttribute('rel', 'noopener noreferrer');
      await expect(link).toHaveAccessibleName(`${copy[locale].source}: ${p.name}`);
      expect((await link.boundingBox())!.height, p.name).toBeGreaterThanOrEqual(44);
    }
  });

  test(`${locale}: open to offers, said by the hero buttons and by the closing call`, async ({
    page,
  }) => {
    await page.goto(path);
    for (const at of ['.hero__availability', '.closing__availability']) {
      await expect(page.locator(at)).toBeVisible();
      await expect(page.locator(at)).toHaveText(copy[locale].availability);
    }
  });

  for (const width of [768, 1280, 1440, 1920]) {
    test(`${locale}: the other projects follow the flagships at ${width}`, async ({ page }) => {
      await page.setViewportSize({ width, height: 1000 });
      await page.goto(path);
      await page.evaluate(() => document.fonts.ready);
      const gap = await page
        .locator('#projects')
        .evaluate(
          (s) =>
            s.querySelector('.proj-more__title')!.getBoundingClientRect().top -
            s.querySelector('.proj')!.getBoundingClientRect().bottom,
        );
      expect(gap).toBeGreaterThanOrEqual(16);
      expect(gap).toBeLessThanOrEqual(96);
    });
  }

  for (const width of [320, 390]) {
    test(`${locale}: projects cause no horizontal scroll at ${width}`, async ({ page }) => {
      await page.setViewportSize({ width, height: 700 });
      await page.goto(path);
      await page.locator('#projects').scrollIntoViewIfNeeded();
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
        ),
      ).toBeLessThanOrEqual(0);
    });
  }

  test(`${locale}: the console signature gives the personal address`, async ({ page }) => {
    const lines: string[] = [];
    page.on('console', (m) => lines.push(m.text()));
    await page.goto(path);
    await expect.poll(() => lines.join('\n')).toContain('amanmaksat0@gmail.com');
    expect(lines.join('\n')).not.toContain('evogroup.ai');
  });
}

const cv = {
  ru: {
    headings: [
      'О СЕБЕ',
      'КЛЮЧЕВЫЕ КОМПЕТЕНЦИИ',
      'ОПЫТ РАБОТЫ',
      'СЕРТИФИКАТЫ',
      'ОБРАЗОВАНИЕ',
      'ЯЗЫКИ',
    ],
    availability: 'Открыт к работе и проектам · удалённо или гибрид',
  },
  en: {
    headings: [
      'ABOUT',
      'KEY SKILLS',
      'WORK EXPERIENCE',
      'CERTIFICATIONS',
      'EDUCATION',
      'LANGUAGES',
    ],
    availability: 'Open to roles and projects · remote or hybrid',
  },
};

const hasPoppler = (() => {
  try {
    execFileSync('pdftotext', ['-v'], { stdio: 'ignore' });
    return true;
  } catch {
    return false;
  }
})();

for (const [locale] of locales) {
  test(`${locale}: CV PDF has whole headings, the availability and two pages`, () => {
    test.skip(!hasPoppler && !process.env.CI, 'pdftotext (poppler-utils) is not installed');
    const text = execFileSync(
      'pdftotext',
      ['-layout', `public/cv/Kydyraliev_CV_${locale}.pdf`, '-'],
      { encoding: 'utf8' },
    );
    for (const h of cv[locale].headings) expect(text).toContain(h);
    expect(text).toContain(cv[locale].availability);
    // pdftotext ends every page with a form feed
    expect(text.split('\f').length - 1).toBe(2);
  });
}
