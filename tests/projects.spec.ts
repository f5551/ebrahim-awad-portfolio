import { expect, test } from '@playwright/test';

const cases = [
  { slug: 'retailmind-ai', name: 'RetailMind AI', repository: 'RetailMind-AI', demo: 'https://retailmind-ai-skwq.onrender.com/?view=agent' },
  { slug: 'qiso-ai', name: 'QISO AI', repository: 'your-rag-capstone', demo: 'https://qiso-ai.streamlit.app/' },
  { slug: 'smartsupport-ai', name: 'SmartSupport AI', repository: 'smartsupport-ai', demo: 'https://smartsupport-ai.fly.dev/' },
  { slug: 'path-to-opportunities', name: 'Path to Opportunities', repository: 'path-to-opportunities', demo: 'https://f5551.github.io/path-to-opportunities/' },
];

for (const lang of ['en', 'ar']) {
  const home = lang === 'ar' ? '/ar/' : '/';
  const other = lang === 'ar' ? '/' : '/ar/';
  for (const project of cases) {
    test(`${lang} opens ${project.name} and switches to the same study`, async ({ page }) => {
      const errors: string[] = [];
      page.on('pageerror', error => errors.push(error.message));
      page.on('console', message => {
        if (message.type() === 'error') errors.push(message.text());
      });
      await page.goto(home);
      const path = 'work/' + project.slug + '/';
      const preview = page.locator('#work').getByRole('link').filter({
        has: page.getByRole('heading', { name: project.name, exact: true }),
      });
      await expect(preview).toHaveAccessibleName(new RegExp(project.name + '$'));
      await preview.click();
      await expect(page).toHaveURL(home + path);
      await expect(page.getByRole('heading', { level: 1 })).toHaveText(project.name);
      await expect(page.locator('article li').first()).toBeVisible();
      await expect(page.locator('meta[property="og:title"]')).toHaveAttribute('content', new RegExp(project.name));
      const links = page.locator('article .actions a');
      await expect(links.last()).toHaveAttribute('href', 'https://github.com/f5551/' + project.repository);
      await expect(links.first()).toHaveAttribute('href', project.demo);
      await expect.poll(() => page.locator('article img').evaluate(img => (img as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
      await page.locator('header a[hreflang]').click();
      await expect(page).toHaveURL(other + path);
      await expect(page.locator('html')).toHaveAttribute('dir', lang === 'ar' ? 'ltr' : 'rtl');
      await page.locator('.back').click();
      await expect(page).toHaveURL(other + '#work');
      expect(errors).toEqual([]);
    });
  }
}

for (const home of ['/', '/ar/']) {
  for (const path of [home, ...cases.map(project => home + 'work/' + project.slug + '/')]) {
    test(`${path} fits all review widths with reduced motion`, async ({ page }) => {
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await page.goto(path);
      await page.evaluate(() => document.fonts.ready);
      for (const width of [320, 360, 390, 430, 768, 1024, 1440]) {
        await page.setViewportSize({ width, height: 844 });
        const overflow = await page.evaluate(() => {
          const doc = document.documentElement;
          return doc.scrollWidth - doc.clientWidth;
        });
        expect(overflow, `${path} at ${width}px`).toBeLessThanOrEqual(0);
      }
      await expect(page.locator('h1')).toHaveCSS('animation-name', 'none');
    });
  }
}
