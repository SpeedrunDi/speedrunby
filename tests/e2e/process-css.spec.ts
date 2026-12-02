import { test, expect } from '@playwright/test';

// The Process frame's fragment CSS (kit ui/base, window, pipeline-board) is linked after the load
// event by src/scripts/ui.ts, so it never blocks the first paint; noscript covers a page without
// scripts. The kit's ui.js may link the same sheets when it starts a fragment (with an absolute
// href), so links are matched by the end of the href. The page's overrides must still win, now by
// specificity instead of source order.

const SHEETS = ['ui/base.css', 'ui/window/fragment.css', 'ui/pipeline-board/fragment.css'];

for (const path of ['/', '/en/']) {
  test(`fragment CSS ${path}: off the head, linked once after load, applied`, async ({ page }) => {
    const statuses = new Map<string, number>();
    page.on('response', (r) => {
      const hit = SHEETS.find((s) => r.url().endsWith(`/assets/${s}`));
      if (hit) statuses.set(hit, r.status());
    });
    await page.goto(path);
    for (const s of SHEETS) {
      // linked once after load, by ui.ts or by the kit, never twice
      await expect(page.locator(`link[rel="stylesheet"][href$="/assets/${s}"]`)).toHaveCount(1);
    }
    const raw = await (await page.request.get(path)).text();
    const head = raw.slice(0, raw.indexOf('</head>'));
    for (const s of SHEETS) {
      expect(head.replace(/<noscript>[\s\S]*?<\/noscript>/g, '')).not.toContain(`/assets/${s}`);
    }
    await expect.poll(() => SHEETS.every((s) => statuses.get(s) === 200)).toBe(true);

    const app = page.locator('#process .app.ui');
    await app.scrollIntoViewIfNeeded();
    // fragment rules applied
    await expect(page.locator('#process .ui-win')).toHaveCSS('container-type', 'inline-size');
    await expect(page.locator('#process .ui-pipe__step').first()).toHaveCSS('display', 'grid');
    expect(await app.evaluate((el) => getComputedStyle(el).backgroundColor)).not.toMatch(
      /rgba\(0, 0, 0, 0\)|transparent/,
    );
    // the page's override beats the fragment's 14px
    const brand = page.locator('#process .ui-win__crumb .ui-brand').first();
    await expect(brand).toHaveCSS('width', '16px');
    await expect(brand).toHaveCSS('height', '16px');
  });
}

test('fragment CSS: page overrides hold at tablet and phone widths', async ({ page }) => {
  await page.setViewportSize({ width: 900, height: 1000 });
  await page.goto('/');
  await page.waitForLoadState('load');
  await expect(page.locator('link[href$="/assets/ui/window/fragment.css"]')).toHaveCount(1);
  await page.locator('#process .app.ui').scrollIntoViewIfNeeded();
  await expect(page.locator('#process .ui-win__side').first()).toBeHidden();
  const cols = await page
    .locator('#process .app .ui-win__body')
    .first()
    .evaluate((el) => getComputedStyle(el).gridTemplateColumns.trim().split(/\s+/).length);
  expect(cols).toBe(1);
  await page.setViewportSize({ width: 390, height: 844 });
  await expect(page.locator('#process .app__pane--list')).toBeHidden();
});

test('fragment CSS: the first screen paints without waiting for it', async ({ page }) => {
  let release!: () => void;
  const held = new Promise<void>((r) => (release = r));
  await page.route('**/assets/ui/window/fragment.css', async (route) => {
    await held;
    await route.continue();
  });
  // not 'load': the held sheet may be linked before it (the kit starts the fragment early)
  await page.goto('/', { waitUntil: 'domcontentloaded' });
  await expect(page.locator('.hero h1')).toBeVisible();
  await expect
    .poll(() => page.evaluate(() => performance.getEntriesByName('first-contentful-paint').length))
    .toBe(1);
  const fcp = await page.evaluate(
    () => performance.getEntriesByName('first-contentful-paint')[0]?.startTime ?? -1,
  );
  expect(fcp).toBeGreaterThan(0);
  release();
  await expect(page.locator('#process .ui-win')).toHaveCSS('container-type', 'inline-size');
});

test.describe('without scripts', () => {
  test.use({ javaScriptEnabled: false });
  test('fragment CSS: the noscript links style the Process frame', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('#process .ui-win')).toHaveCSS('container-type', 'inline-size');
    await expect(page.locator('#process .ui-win__crumb .ui-brand').first()).toHaveCSS(
      'width',
      '16px',
    );
  });
});

// Phones and tablets: sections below the hero are declared content-visibility: auto (style and layout
// skipped while off screen); a desktop section keeps its fixed height and is never contained (clipping).
test('below-the-fold sections: contained below 1280px only, anchors still land', async ({
  page,
}) => {
  const cv = (sel: string) =>
    page.locator(sel).evaluate((el) => getComputedStyle(el).contentVisibility);
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  for (const id of ['#credentials', '#experience', '#projects', '#contact']) {
    expect(await cv(id)).toBe('auto');
  }
  expect(await cv('.hero')).toBe('visible');
  // a moment measures its section on mount: never contained
  expect(await cv('#process')).toBe('visible');
  expect(await cv('#about')).toBe('visible');
  // an in-page link lands its section at the top, though the sections above were never drawn
  await page.evaluate(() => {
    location.hash = '#contact';
  });
  await expect
    .poll(() => page.locator('#contact').evaluate((el) => Math.abs(el.getBoundingClientRect().top)))
    .toBeLessThan(2);
  // drawn on the way back up, a section takes its true height, not the placeholder's
  await page.locator('#projects').evaluate((el) => el.scrollIntoView({ block: 'start' }));
  await expect
    .poll(() =>
      page
        .locator('#projects')
        .evaluate((el) => el.getBoundingClientRect().height >= el.scrollHeight - 1),
    )
    .toBe(true);

  for (const [width, want] of [
    [768, 'auto'],
    [1279, 'auto'],
    [1280, 'visible'],
    [1440, 'visible'],
  ] as const) {
    await page.setViewportSize({ width, height: 900 });
    expect(await cv('#projects'), `at ${width}px`).toBe(want);
  }
});
