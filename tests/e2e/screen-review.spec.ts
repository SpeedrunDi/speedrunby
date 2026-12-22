import { test, expect, type Locator, type Page } from '@playwright/test';
import sharp from 'sharp';

// What the screen review found on real viewports: clipped or half-empty frames, unreadable panels,
// focus under the phone menu, Russian number and date forms, unlabelled diagram, uneven stack grid.

const locales = [
  ['ru', '/'],
  ['en', '/en/'],
] as const;

async function openProcess(page: Page) {
  await page.locator('#process .app.ui').scrollIntoViewIfNeeded();
  // the frame's fragment sheets arrive after load
  await expect(page.locator('#process .ui-pipe__step').first()).toHaveCSS('display', 'grid');
  await page.evaluate(() => document.fonts.ready);
}

/** How far each pipeline step sticks out of what the frame lets through (0 = fully readable). */
const hiddenSteps = (page: Page) =>
  page.locator('#process .app__pane--open').evaluate((pane) => {
    const clip = [pane, pane.closest('.app')!, pane.querySelector('.ui-pipe')!].map((e) =>
      e.getBoundingClientRect(),
    );
    const fade = getComputedStyle(pane, '::after');
    const fadeH = fade.display === 'none' || fade.content === 'none' ? 0 : parseFloat(fade.height);
    const bottom = Math.min(...clip.map((r) => r.bottom), clip[0].bottom - fadeH);
    const top = Math.max(...clip.map((r) => r.top));
    const left = Math.max(...clip.map((r) => r.left));
    const right = Math.min(...clip.map((r) => r.right));
    return [...pane.querySelectorAll('.ui-pipe__step')].map((s) => {
      const r = s.getBoundingClientRect();
      if (!r.height) return 9999;
      return Math.max(0, r.bottom - bottom, top - r.top, left - r.left, r.right - right);
    });
  });

for (const [locale, path] of locales) {
  for (const [width, height] of [
    [320, 640],
    [360, 640],
    [375, 667],
    [390, 844],
    [768, 1024],
    [1024, 768],
  ]) {
    test(`${locale}: all five process steps are readable at ${width}x${height}`, async ({
      page,
    }) => {
      await page.setViewportSize({ width, height });
      await page.goto(path);
      await openProcess(page);
      await expect(page.locator('#process .ui-pipe__step')).toHaveCount(5);
      await expect.poll(async () => Math.max(...(await hiddenSteps(page)))).toBeLessThan(1);
    });
  }

  for (const [width, height] of [
    [1440, 900],
    [1920, 1080],
  ]) {
    test(`${locale}: the process run fills its pane at ${width}x${height}`, async ({ page }) => {
      await page.setViewportSize({ width, height });
      await page.goto(path);
      await openProcess(page);
      await expect.poll(async () => Math.max(...(await hiddenSteps(page)))).toBeLessThan(1);
      // every step keeps its whole name
      expect(
        await page
          .locator('#process .ui-pipe__nm')
          .evaluateAll((els) =>
            els.filter((el) => el.scrollWidth > el.clientWidth).map((el) => el.textContent),
          ),
      ).toEqual([]);
      const gap = () =>
        page.locator('#process .app__pane--open').evaluate((pane) => {
          const log = pane.querySelector('.ui-pipe__log')!.getBoundingClientRect();
          // the log box reaches the pane's foot, and its lines take most of the box
          const lines = [...pane.querySelectorAll('.ui-pipe__line')]
            .map((l) => l.getBoundingClientRect())
            .filter((r) => r.height);
          const last = Math.max(...lines.map((r) => r.bottom));
          return {
            foot: pane.getBoundingClientRect().bottom - log.bottom,
            blank: log.bottom - last,
          };
        });
      await expect.poll(async () => (await gap()).foot).toBeLessThan(32);
      await expect.poll(async () => (await gap()).foot).toBeGreaterThanOrEqual(0);
      await expect.poll(async () => (await gap()).blank).toBeLessThan(140);
    });
  }

  for (const width of [320, 390]) {
    test(`${locale}: no horizontal scroll at ${width}`, async ({ page }) => {
      await page.setViewportSize({ width, height: 700 });
      await page.goto(path);
      await page.waitForLoadState('load');
      await openProcess(page);
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
        ),
      ).toBeLessThanOrEqual(0);
    });
  }
}

for (const [locale, path] of locales) {
  for (const width of [390, 900]) {
    test(`${locale}: the open menu at ${width} keeps focus out from under it`, async ({ page }) => {
      await page.setViewportSize({ width, height: 800 });
      await page.goto(path);
      await page.waitForLoadState('load');
      const toggle = page.locator('.nav__toggle');
      await toggle.click();
      await expect(toggle).toHaveAttribute('aria-expanded', 'true');

      const links = page.locator('.nav__links a.nav__link');
      await expect(links).toHaveCount(5);
      for (const link of await links.all()) await expect(link).toBeVisible();
      await expect(page.locator('[data-lang-switch]')).toBeVisible();
      await expect(page.locator('main')).toHaveAttribute('inert', '');
      await expect(page.locator('footer.closing')).toHaveAttribute('inert', '');

      const underMenu = () =>
        page.evaluate(() => !!document.activeElement?.closest('main, footer.closing'));
      for (const key of ['Tab', 'Shift+Tab']) {
        for (let i = 0; i < 16; i++) {
          await page.keyboard.press(key);
          expect(await underMenu(), `${key} #${i + 1}`).toBe(false);
        }
      }

      await page.keyboard.press('Escape');
      await expect(toggle).toHaveAttribute('aria-expanded', 'false');
      await expect(toggle).toBeFocused();
      await expect(page.locator('main')).not.toHaveAttribute('inert', '');
      await expect(page.locator('footer.closing')).not.toHaveAttribute('inert', '');
    });
  }

  test(`${locale}: a menu link scrolls to its section and frees the page`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(path);
    await page.waitForLoadState('load');
    await page.locator('.nav__toggle').click();
    await page.locator('.nav__links a[href="#projects"]').click();
    await expect(page.locator('main')).not.toHaveAttribute('inert', '');
    await expect
      .poll(() => page.locator('#projects').evaluate((el) => el.getBoundingClientRect().top))
      .toBeLessThan(200);
    await expect(page).toHaveURL(/#projects$/);
  });

  test(`${locale}: widening to desktop closes the menu and frees the page`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(path);
    await page.waitForLoadState('load');
    await page.locator('.nav__toggle').click();
    await expect(page.locator('main')).toHaveAttribute('inert', '');
    await page.setViewportSize({ width: 1280, height: 800 });
    await expect(page.locator('main')).not.toHaveAttribute('inert', '');
  });
}

/** WCAG contrast of the tags' ink against the worst pixel actually painted behind them. */
async function tagsContrast(tags: Locator) {
  await tags.scrollIntoViewIfNeeded();
  const ink = await tags.evaluate((el) => {
    const canvas = document.createElement('canvas').getContext('2d')!;
    canvas.fillStyle = getComputedStyle(el).color;
    canvas.fillRect(0, 0, 1, 1);
    return [...canvas.getImageData(0, 0, 1, 1).data].slice(0, 3);
  });
  await tags.evaluate((el: HTMLElement) => (el.style.color = 'transparent'));
  const { data, info } = await sharp(await tags.screenshot({ animations: 'disabled' }))
    .removeAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  await tags.evaluate((el: HTMLElement) => (el.style.color = ''));
  const lum = (r: number, g: number, b: number) => {
    const [x, y, z] = [r, g, b].map((v) => {
      const c = v / 255;
      return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * x + 0.7152 * y + 0.0722 * z;
  };
  const fg = lum(ink[0], ink[1], ink[2]);
  let worst = 21;
  for (let i = 0; i < data.length; i += info.channels) {
    const bg = lum(data[i], data[i + 1], data[i + 2]);
    worst = Math.min(worst, (Math.max(fg, bg) + 0.05) / (Math.min(fg, bg) + 0.05));
  }
  return worst;
}

async function expectReadablePanels(page: Page) {
  const tags = page.locator('#projects .proj__tags');
  expect(await tags.count()).toBeGreaterThan(0);
  for (let i = 0; i < (await tags.count()); i++) {
    expect(await tagsContrast(tags.nth(i)), `panel tags ${i}`).toBeGreaterThanOrEqual(4.5);
  }
}

for (const [locale, path] of locales) {
  test(`${locale}: stack panels are readable without JavaScript`, async ({ browser }) => {
    const context = await browser.newContext({ javaScriptEnabled: false });
    const page = await context.newPage();
    await page.goto(path);
    await expectReadablePanels(page);
    await context.close();
  });

  test(`${locale}: stack panels are readable before the ground mounts`, async ({ page }) => {
    await page.route('**/assets/effects/**', (r) => r.abort());
    await page.goto(path);
    await expectReadablePanels(page);
  });

  test(`${locale}: stack panels are readable after the ground mounts`, async ({ page }) => {
    await page.goto(path);
    // a ground is drawn when its panel comes near the screen
    for (const panel of await page.locator('#projects .proj__panel').all()) {
      await panel.scrollIntoViewIfNeeded();
      await expect(panel).toHaveAttribute('data-fx-mounted', /.+/, {
        timeout: 15_000,
      });
    }
    await expectReadablePanels(page);
  });
}

test('RU credential line, stats and number spacing', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('#credentials .creds__pro > p')).toContainText(
    'Экзамен с прокторингом · 996/1000. Выдан в ноябре 2026, действует до ноября 2027.',
    { useInnerText: true },
  );
  const stats = page.locator('#about .about__stats dt');
  await expect(stats.nth(1)).toHaveText('1800+');
  const raw = await page.locator('main').evaluate((el) => el.textContent ?? '');
  expect(raw).toContain('9\u00a0600+');
  expect(raw).toContain('7\u00a0100+');
  expect(raw).not.toMatch(/\d \d{3}\+/);
  expect(raw).toContain('н.\u00a0в.');
  expect(raw).not.toMatch(/н\.в\.|н\. в\./);
  expect(raw).not.toContain('Проктор-');
});

test('EN credential line and stats', async ({ page }) => {
  await page.goto('/en/');
  await expect(page.locator('#credentials .creds__pro > p')).toContainText(
    'Proctored exam · 996/1000. Issued November 2026, valid to November 2027.',
  );
  await expect(page.locator('#about .about__stats dt').nth(1)).toHaveText('1,800+');
  const main = page.locator('main');
  await expect(main).toContainText('present');
  await expect(main).not.toContainText('н.');
});

const branches = {
  ru: ['Claude', 'Исследование', 'Код', 'MCP-инструменты', 'Ревью-гейт'],
  en: ['Claude', 'Research', 'Code', 'MCP tools', 'Review gate'],
};

for (const [locale, path] of locales) {
  for (const width of [320, 390]) {
    test(`${locale}: the diagram names its nodes at ${width}`, async ({ page }) => {
      await page.setViewportSize({ width, height: 844 });
      await page.goto(path);
      const dg = page.locator('#about .dg');
      await dg.scrollIntoViewIfNeeded();
      await expect(dg.locator('.dg-node')).toHaveCount(5);
      for (const name of branches[locale].slice(1)) {
        await expect(dg.getByText(name, { exact: true })).toBeVisible();
      }
      const core = dg.locator('.dg-node--core');
      expect(
        await core.locator('.dg-ic').evaluate((el) => getComputedStyle(el, '::after').content),
      ).toBe('"Claude"');
      for (const cap of await dg.locator('.dg-node > .dg-cap').all()) {
        expect(await tagsContrast(cap), await cap.innerText()).toBeGreaterThanOrEqual(4.5);
      }
      // every name is inside the drawing, and no two boxes (tiles and names) lie on each other
      const problems = await dg.evaluate((el) => {
        const box = el.getBoundingClientRect();
        const parts = [...el.querySelectorAll('.dg-node, .dg-cap')].map((n) => ({
          owner: n.closest('.dg-node'),
          r: n.getBoundingClientRect(),
        }));
        let bad = 0;
        parts.forEach((a, i) => {
          if (a.r.left < box.left - 1 || a.r.right > box.right + 1) bad++;
          if (a.r.top < box.top - 1 || a.r.bottom > box.bottom + 1) bad++;
          for (const b of parts.slice(i + 1)) {
            if (a.owner === b.owner) continue;
            const x = Math.min(a.r.right, b.r.right) - Math.max(a.r.left, b.r.left);
            const y = Math.min(a.r.bottom, b.r.bottom) - Math.max(a.r.top, b.r.top);
            if (x > 1 && y > 1) bad++;
          }
        });
        return bad;
      });
      expect(problems).toBe(0);
    });
  }

  for (const width of [390, 1440]) {
    test(`${locale}: without JavaScript the diagram is a legend at ${width}`, async ({
      browser,
    }) => {
      const context = await browser.newContext({
        javaScriptEnabled: false,
        viewport: { width, height: 844 },
      });
      const page = await context.newPage();
      await page.goto(path);
      const items = page.locator('#about .about__legend li');
      await expect(items).toHaveText(branches[locale]);
      for (const li of await items.all()) await expect(li).toBeVisible();
      await expect(page.locator('#about .about__diagram .panel')).toBeHidden();
      await context.close();
    });
  }

  test(`${locale}: with JavaScript the legend is not there to be read twice`, async ({ page }) => {
    await page.goto(path);
    await expect(page.locator('#about .about__legend')).toHaveCount(0);
  });

  test(`${locale}: About on a phone ends with its content`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(path);
    await page.locator('#about .dg').scrollIntoViewIfNeeded();
    await expect(page.locator('#about .dg-node')).toHaveCount(5);
    const empty = await page.locator('#about').evaluate((el) => {
      const last = el.querySelector('.about__expertise')!.getBoundingClientRect().bottom;
      return el.getBoundingClientRect().bottom - last;
    });
    expect(empty).toBeLessThan(160);
  });

  test(`${locale}: experience highlights use the full width on a phone`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(path);
    const rows = page.locator('#experience ol.exp > li');
    for (const row of await rows.all()) {
      const share = await row.evaluate(
        (li) => li.querySelector('p')!.getBoundingClientRect().width / li.clientWidth,
      );
      expect(share).toBeGreaterThan(0.9);
    }
  });

  for (const width of [390, 768, 1024, 1160, 1280, 1366, 1440]) {
    test(`${locale}: stack icons and labels line up at ${width}`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(path);
      await page.evaluate(() => document.fonts.ready);
      const skew = await page.locator('#experience .exp__strip').evaluate((ul) => {
        const rows = new Map<number, { icon: number[]; label: number[] }>();
        for (const li of ul.querySelectorAll('li')) {
          if (!li.getBoundingClientRect().height) continue;
          const key = Math.round(li.getBoundingClientRect().top);
          const row = rows.get(key) ?? { icon: [], label: [] };
          row.icon.push(li.querySelector('.ic-tile')!.getBoundingClientRect().top);
          const label = li.querySelector<HTMLElement>(':scope > .t-small')!.getBoundingClientRect();
          if (label.height) row.label.push(label.top);
          rows.set(key, row);
        }
        const spread = (v: number[]) => (v.length ? Math.max(...v) - Math.min(...v) : 0);
        return Math.max(...[...rows.values()].flatMap((r) => [spread(r.icon), spread(r.label)]));
      });
      expect(skew).toBeLessThan(1);
      // and no word runs out of its cell into the next one
      const spill = await page.locator('#experience .exp__strip li').evaluateAll((items) =>
        items.flatMap((li) => {
          const label = li.querySelector<HTMLElement>(':scope > .t-small')!;
          const range = document.createRange();
          range.selectNodeContents(label);
          const over = range.getBoundingClientRect().right - li.getBoundingClientRect().right;
          return over > 1 ? [`${label.textContent} +${Math.round(over)}`] : [];
        }),
      );
      expect(spill).toEqual([]);
    });
  }

  test(`${locale}: the stack shows MCP and names it in full`, async ({ page }) => {
    await page.goto(path);
    await expect(page.locator('#experience .exp__strip')).toContainText('MCP');
    await expect(page.locator('#experience .exp__strip')).not.toContainText('Model Context');
    await expect(page.locator('#experience .exp__panel')).toHaveAttribute(
      'aria-label',
      /Model Context Protocol/,
    );
  });
}

for (const width of [390, 1440]) {
  test(`process: every step's words keep their contrast at ${width}`, async ({ page }) => {
    // reduced motion holds the board on its resting picture: two done, one running, two queued
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/');
    await openProcess(page);
    const words = page.locator('#process').locator('.ui-pipe__nm, .ui-pipe__cmd, .ui-pipe__time');
    let seen = 0;
    for (const word of await words.all()) {
      if (!(await word.isVisible())) continue;
      seen++;
      expect(await tagsContrast(word), await word.innerText()).toBeGreaterThanOrEqual(4.5);
    }
    expect(seen).toBeGreaterThanOrEqual(10);
  });
}

test('contacts: a channel icon does not repeat the name written beside it', async ({ page }) => {
  await page.goto('/');
  const icons = page.locator('.contact__rows img');
  expect(await icons.count()).toBeGreaterThanOrEqual(3);
  for (const icon of await icons.all()) await expect(icon).toHaveAttribute('alt', '');
});
