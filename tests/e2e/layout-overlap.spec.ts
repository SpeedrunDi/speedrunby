import { expect, test } from '@playwright/test';

// No section may spill past its own box, and boxes must not overlap each other.
// The design kit fixes `height: N*100svh` on desktop; content taller than that
// used to paint over the next section on short screens.
const viewports = [
  { width: 1920, height: 1080 },
  { width: 1600, height: 900 },
  { width: 1440, height: 900 },
  { width: 1440, height: 800 },
  { width: 1366, height: 768 },
  { width: 1280, height: 900 },
  { width: 1280, height: 720 },
  { width: 1024, height: 768 },
  { width: 390, height: 844 },
];
const paths = ['/', '/en/'];

interface Box {
  name: string;
  top: number;
  bottom: number;
  overflow: number;
  culprit: string;
}

for (const path of paths) {
  for (const vp of viewports) {
    test(`no section overlap ${path} @ ${vp.width}x${vp.height}`, async ({ page }) => {
      await page.setViewportSize(vp);
      await page.goto(path);
      await page.evaluate(() => document.fonts.ready);
      await page.waitForTimeout(300);

      const boxes: Box[] = await page.evaluate(() => {
        const els = Array.from(
          document.querySelectorAll<HTMLElement>('main > section, footer.closing'),
        );
        return els.map((el) => {
          const r = el.getBoundingClientRect();
          const top = r.top + window.scrollY;
          const bottom = r.bottom + window.scrollY;
          let maxBottom = bottom;
          let culprit = '';
          for (const d of Array.from(el.querySelectorAll<HTMLElement>('*'))) {
            const cs = getComputedStyle(d);
            if (cs.display === 'none' || cs.position === 'fixed' || cs.visibility === 'hidden')
              continue;
            const dr = d.getBoundingClientRect();
            if (dr.height === 0) continue;
            let clipped = false;
            for (let a = d.parentElement; a && a !== el; a = a.parentElement) {
              if (getComputedStyle(a).overflow !== 'visible') {
                clipped = true;
                break;
              }
            }
            if (clipped) continue;
            const b = dr.bottom + window.scrollY;
            if (b > maxBottom) {
              maxBottom = b;
              culprit = `${d.tagName.toLowerCase()}.${String(d.className).split(' ')[0]}`;
            }
          }
          const name = el.id ? `#${el.id}` : el.tagName.toLowerCase() + '.' + el.className;
          return { name, top, bottom, overflow: maxBottom - bottom, culprit };
        });
      });

      for (const b of boxes) {
        expect(
          b.overflow,
          `${b.name} content spills ${b.overflow.toFixed(0)}px below its box (${b.culprit})`,
        ).toBeLessThanOrEqual(1);
      }
      for (let i = 1; i < boxes.length; i++) {
        const prev = boxes[i - 1];
        const next = boxes[i];
        expect(
          next.top,
          `${next.name} overlaps ${prev.name} by ${(prev.bottom - next.top).toFixed(0)}px`,
        ).toBeGreaterThanOrEqual(prev.bottom - 1);
      }
    });
  }
}
