import { test, expect } from '@playwright/test';

// The drawn figure (object-fit: contain) must stay inside the frame: at 1920 and 1024 the frame used to cut both arms.
for (const [width, height] of [
  [360, 640],
  [390, 844],
  [768, 1024],
  [1024, 768],
  [1440, 900],
  [1920, 1080],
]) {
  test(`hero portrait: whole figure inside its frame at ${width}x${height}`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.goto('/');
    const img = page.locator('.hero__portrait');
    await expect
      .poll(() => img.evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth))
      .toBeGreaterThan(0);
    const m = await img.evaluate((el: HTMLImageElement) => {
      const box = el.getBoundingClientRect();
      const frame = el.closest('.hero__art')!.getBoundingClientRect();
      const scale = Math.min(box.width / el.naturalWidth, box.height / el.naturalHeight);
      const drawn = el.naturalWidth * scale;
      const left = box.left + (box.width - drawn) / 2;
      return {
        fit: getComputedStyle(el).objectFit,
        left: left - frame.left,
        right: frame.right - (left + drawn),
        foot: Math.abs(frame.bottom - box.bottom),
        src: el.currentSrc,
      };
    });
    expect(m.fit).toBe('contain');
    expect(m.left).toBeGreaterThanOrEqual(0);
    expect(m.right).toBeGreaterThanOrEqual(0);
    expect(m.foot).toBeLessThanOrEqual(1);
    // a hashed name, so the year-long cache never holds an old portrait
    expect(m.src).toMatch(/\/_astro\/portrait-\d+\.[\w-]+\.(avif|webp)$/);
  });
}

for (const locale of ['ru', 'en']) {
  test(`OG card (${locale}) carries the portrait`, async ({ page, request }) => {
    const res = await request.get(`/og/og-${locale}.png`);
    expect(res.ok()).toBe(true);
    await page.goto('/404.html');
    // the card's dark ground against the forearm: skin tones at the portrait's place, not the empty text-only card
    const skin = await page.evaluate(async (src) => {
      const img = new Image();
      img.src = src;
      await img.decode();
      const c = document.createElement('canvas');
      c.width = img.width;
      c.height = img.height;
      const g = c.getContext('2d')!;
      g.drawImage(img, 0, 0);
      const d = g.getImageData(780, 440, 380, 100).data;
      let n = 0;
      for (let i = 0; i < d.length; i += 4) if (d[i] > 150 && d[i] - d[i + 2] > 30) n++;
      return n / (d.length / 4);
    }, `/og/og-${locale}.png`);
    expect(skin).toBeGreaterThan(0.3);
  });
}
