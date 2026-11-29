import { test, expect } from '@playwright/test';

// The hero effect (the kit's grain-gradient, mounted by the layout script),
// the DevTools console signature and the Process loop: none may put an error
// in the console, and the loop has to stop when asked.

test('console signature: one info, and our code logs no errors', async ({ page }) => {
  const infos: string[] = [];
  const errors: string[] = [];
  page.on('console', (m) => {
    if (m.type() === 'info') infos.push(m.text());
    if (m.type() === 'error') errors.push(m.text());
  });
  page.on('pageerror', (e) => errors.push(`pageerror: ${e.message}`));

  await page.goto('/');
  // signature fires at requestIdleCallback (timeout 3000) / setTimeout(400)
  await expect.poll(() => infos.length, { timeout: 6000 }).toBeGreaterThan(0);
  expect(infos.some((t) => /evogroup\.ai|Astro/i.test(t))).toBe(true);
  expect(errors).toEqual([]);
});

test('hero effect: the mesh ground mounts and survives pointer + visibility changes', async ({
  page,
}) => {
  const errors: string[] = [];
  page.on('console', (m) => (m.type() === 'error' ? errors.push(m.text()) : null));
  page.on('pageerror', (e) => errors.push(e.message));

  await page.goto('/');
  const art = page.locator('.hero__art[data-fx="grain-gradient"]');
  await expect(art).toBeVisible();
  await page.mouse.move(1000, 400);
  await page.mouse.move(1100, 500);
  await page.evaluate(() => {
    Object.defineProperty(document, 'visibilityState', { value: 'hidden', configurable: true });
    document.dispatchEvent(new Event('visibilitychange'));
    Object.defineProperty(document, 'visibilityState', { value: 'visible', configurable: true });
    document.dispatchEvent(new Event('visibilitychange'));
  });
  await page.waitForTimeout(1200);
  // the portrait and the badge stay on top of the ground whatever it does
  await expect(art.locator('.hero__portrait')).toBeVisible();
  await expect(art.locator('a.hero__badge')).toBeVisible();
  expect(errors).toEqual([]);
});

test('process loop: advances on its own and stops on the pause button', async ({ page }) => {
  await page.goto('/');
  const frame = page.locator('#process .app');
  await frame.scrollIntoViewIfNeeded();
  const pause = frame.locator('.loop-pause');
  await expect(pause).toBeVisible({ timeout: 8_000 });
  const snapshot = () => frame.locator('.ui-pipe').evaluate((el) => el.innerHTML);
  const first = await snapshot();
  await expect.poll(snapshot, { timeout: 10_000 }).not.toBe(first);
  await pause.click();
  const held = await snapshot();
  await page.waitForTimeout(3_500);
  expect(await snapshot()).toBe(held);
});
