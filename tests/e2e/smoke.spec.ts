import { existsSync } from 'node:fs';
import { test, expect } from '@playwright/test';
import { projects } from '../../src/data/projects';

const locales = [
  ['ru', '/'],
  ['en', '/en/'],
] as const;

test('RU home renders with correct lang', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('html')).toHaveAttribute('lang', 'ru');
  await expect(page.locator('h1')).toContainText('Аманкелди');
});

test('EN home renders with correct lang', async ({ page }) => {
  await page.goto('/en/');
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(page.locator('h1')).toContainText('Amankeldi');
});

test('the site is dark-only: no theme toggle, no light override', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light' });
  await page.goto('/');
  await expect(page.locator('html')).not.toHaveAttribute('data-theme', /.+/);
  await expect(page.locator('#theme-toggle, [data-theme-toggle]')).toHaveCount(0);
  const bg = await page.locator('body').evaluate((el) => getComputedStyle(el).backgroundColor);
  const [r, g, b] = bg.match(/\d+/g)!.map(Number);
  expect(r + g + b).toBeLessThan(150);
});

test('404 page is served and bilingual', async ({ page }) => {
  const response = await page.goto('/no-such-page/');
  expect(response?.status()).toBe(404);
  await expect(page.locator('h1')).toContainText('Страница не найдена');
  await expect(page.locator('h2')).toContainText('Page not found');
});

test('reduced motion still shows all content', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await expect(page.locator('h1')).toBeVisible();
  await expect(page.locator('#about h2')).toBeAttached();
});

for (const [locale, path] of locales) {
  test(`${locale}: content is readable without JavaScript`, async ({ browser }) => {
    const context = await browser.newContext({ javaScriptEnabled: false });
    const page = await context.newPage();
    await page.goto(path);
    for (const id of ['credentials', 'experience', 'projects', 'process', 'about', 'contact']) {
      const h2 = page.locator(`#${id} h2`).first();
      await expect(h2).toBeVisible();
      expect(await h2.evaluate((el) => Number(getComputedStyle(el).opacity))).toBe(1);
    }
    await expect(page.locator('h1')).toBeVisible();
    await context.close();
  });

  test(`${locale}: no tilt, magnet or scroll-reveal hooks left in the page`, async ({ page }) => {
    await page.goto(path);
    await expect(page.locator('[data-tilt], [data-magnet], .fade-up, .reveal-group')).toHaveCount(
      0,
    );
  });

  test(`${locale}: header links reach their sections and the heading clears the header`, async ({
    page,
  }) => {
    await page.goto(path);
    const links = page.locator('.nav__links a.nav__link');
    expect(await links.count()).toBeGreaterThanOrEqual(5);
    const ids = await links.evaluateAll((els) =>
      els.map((el) => (el as HTMLAnchorElement).getAttribute('href')!.replace('#', '')),
    );
    for (const id of ids) {
      await expect(page.locator(`section#${id}`)).toBeAttached();
      await page.locator(`.nav__links a[href="#${id}"]`).click();
      await expect
        .poll(() => page.locator(`#${id}`).evaluate((el) => el.getBoundingClientRect().top), {
          timeout: 6_000,
        })
        .toBeLessThan(200);
      const headerBottom = await page
        .locator('header.nav')
        .evaluate((el) => el.getBoundingClientRect().bottom);
      const headingTop = await page
        .locator(`#${id} h2`)
        .first()
        .evaluate((el) => el.getBoundingClientRect().top);
      expect(headingTop).toBeGreaterThanOrEqual(headerBottom - 1);
    }
  });

  test(`${locale}: Professional credential, since 2021, no counted years`, async ({ page }) => {
    await page.goto(path);
    const text = await page.locator('body').innerText();
    expect(text).toContain(
      locale === 'ru'
        ? 'В коммерческой разработке с 2021 года'
        : 'In commercial development since 2021',
    );
    expect(text).not.toMatch(/\b5\+/);
    expect(text).toContain('Professional');
    expect(text).not.toContain('4+');
    expect(text).toContain('996/1000');
    // the badge must point at the Professional Credly record
    const badge = page.locator('a.hero__badge');
    await expect(badge).toHaveAttribute(
      'href',
      /credly\.com\/badges\/dd60585a-58e3-4f44-b569-cc3899dbed8f/,
    );
  });

  test(`${locale}: experience section lists five entries`, async ({ page }) => {
    await page.goto(path);
    await expect(page.locator('#experience')).toBeAttached();
    expect(await page.locator('#experience ol > li').count()).toBe(5);
    await expect(page.locator('#experience')).toContainText('Odigital');
  });

  test(`${locale}: projects: flagships, then the rest, without a click`, async ({ page }) => {
    await page.goto(path);
    const section = page.locator('#projects');
    const flagships = projects.filter((p) => p.flagship).length;
    await expect(section.locator('.proj__row')).toHaveCount(flagships);
    await expect(section.locator('.proj-more__rows > li')).toHaveCount(projects.length - flagships);
    await expect(section.locator('details')).toHaveCount(0);
  });

  test(`${locale}: process app frame is static under reduced motion`, async ({ browser }) => {
    const context = await browser.newContext({ reducedMotion: 'reduce' });
    const page = await context.newPage();
    await page.goto(path);
    const frame = page.locator('#process .app');
    await frame.scrollIntoViewIfNeeded();
    const snapshot = () => frame.evaluate((el) => el.innerHTML);
    const before = await snapshot();
    await page.waitForTimeout(4_500);
    expect(await snapshot()).toBe(before);
    await expect(frame.locator('.loop-pause')).toHaveCount(0);
    await context.close();
  });

  test(`${locale}: about diagram renders and is static under reduced motion`, async ({
    browser,
  }) => {
    const context = await browser.newContext({ reducedMotion: 'reduce' });
    const page = await context.newPage();
    await page.goto(path);
    const diagram = page.locator('#about .dg');
    await diagram.scrollIntoViewIfNeeded();
    // the hub and its four branches are drawn
    await expect(diagram.locator('.dg-node')).toHaveCount(5);
    const snapshot = () => diagram.evaluate((el) => el.innerHTML);
    const before = await snapshot();
    await page.waitForTimeout(4_500);
    expect(await snapshot()).toBe(before);
    await expect(page.locator('#about .loop-pause')).toHaveCount(0);
    await context.close();
  });

  test(`${locale}: CV link and hero actions`, async ({ page }) => {
    await page.goto(path);
    await expect(page.locator('.hero a[href^="mailto:"]')).toBeVisible();
    await expect(page.locator('.hero a[href$=".pdf"]')).toBeVisible();
    expect(await page.locator('body').innerText()).not.toMatch(/\+\d[\d\s()-]{8,}/);
  });
}

test('CV PDFs are served as application/pdf from both locales links', async ({ page, request }) => {
  test.skip(
    !existsSync('dist/cv/Kydyraliev_CV_ru.pdf'),
    'dist/cv missing — run `pnpm build` (public/cv is copied)',
  );
  for (const [locale, path] of locales) {
    await page.goto(path);
    const hrefs = await page
      .locator('a[href$=".pdf"]')
      .evaluateAll((els) => [...new Set(els.map((el) => (el as HTMLAnchorElement).href))]);
    expect(hrefs.length).toBeGreaterThan(0);
    for (const href of hrefs) {
      expect(href, `${locale} links its own CV`).toContain(`_${locale}.pdf`);
      const res = await request.get(href);
      expect(res.status(), `${locale} ${href}`).toBe(200);
      expect(res.headers()['content-type']).toContain('application/pdf');
    }
  }
});

test('CV print pages are noindex', async ({ page }) => {
  await page.goto('/cv/');
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex');
});

for (const [locale, path] of locales) {
  test(`${locale}: icon tiles sit on the kit's dark-ground variant`, async ({ page }) => {
    await page.goto(path);
    for (const id of ['experience', 'projects', 'contact']) {
      expect(await page.locator(`#${id} .ic-dark`).count(), `#${id}`).toBeGreaterThan(0);
    }
  });
}

for (const [locale, path] of locales) {
  test(`${locale}: the full stack lives in Experience, not in About`, async ({ page }) => {
    await page.goto(path);
    expect(await page.locator('#experience .ic-tile').count()).toBeGreaterThanOrEqual(10);
    await expect(page.locator('#about .ic-tile')).toHaveCount(0);
  });
}

for (const [locale, path] of locales) {
  test(`${locale}: the dash never starts a line and AI-words never break`, async ({ page }) => {
    await page.goto(path);
    // toContainText normalises whitespace, so read the raw text to prove U+00A0 (not a plain space)
    expect(await page.locator('#hero-h').textContent()).toMatch(/\u00a0—/);
    if (locale === 'ru') expect(await page.locator('#contact-h').textContent()).toMatch(/\u00a0—/);
    if (locale === 'ru') await expect(page.locator('#about h2 .nw')).toContainText('AI-ревью');
  });

  test(`${locale}: credentials lede is short and the stats do not repeat the hero`, async ({
    page,
  }) => {
    await page.goto(path);
    const lede = locale === 'ru' ? 'проверяется на Credly' : 'verifiable on Credly';
    await expect(page.locator('#credentials h2')).toContainText(lede);
    await expect(page.locator('#about .about__stats')).not.toContainText('5+');
    await expect(page.locator('#about .about__stats')).toContainText('13');
  });
}

for (const [locale, path] of locales) {
  test(`${locale}: projects name each tool once, closing offers Telegram beside email`, async ({
    page,
  }) => {
    await page.goto(path);
    const rows = page.locator('#projects .proj__row');
    for (let i = 0; i < (await rows.count()); i++) {
      const row = rows.nth(i);
      const alts = await row
        .locator('.proj__icons img')
        .evaluateAll((els) => els.map((el) => (el as HTMLImageElement).alt.toLowerCase()));
      const tags = row.locator('.proj__tags');
      if ((await tags.count()) === 0) continue;
      const words = (await tags.innerText()).split('·').map((w) => w.trim().toLowerCase());
      for (const w of words) expect(alts, `row ${i}: ${w}`).not.toContain(w);
    }
    await expect(page.locator('.closing__cta a[href*="t.me/speedrunby"]')).toBeVisible();
    await expect(page.locator('.closing__cta a[href^="mailto:"]')).toBeVisible();
  });
}
