import { expect, test, type Page } from '@playwright/test';

const locales = [
  { path: '/', lang: 'en', dir: 'ltr', heading: 'Ebrahim Awad Portfolio', label: 'English' },
  { path: '/ar/', lang: 'ar', dir: 'rtl', heading: 'الموقع الشخصي لإبراهيم عوض', label: 'العربية' },
] as const;

for (const { path, lang, dir, heading } of locales) {
  test(`${lang} uses ${dir} and renders the foundation`, async ({ page }) => {
    const response = await page.goto(path);
    expect(response?.status()).toBe(200);
    await expect(page.locator('html')).toHaveAttribute('lang', lang);
    await expect(page.locator('html')).toHaveAttribute('dir', dir);

    const main = page.getByRole('main');
    await expect(main).toHaveCSS('direction', dir);
    await expect(main).toHaveCSS('text-align', 'start');
    await expect(main.getByRole('heading', { level: 1, name: heading })).toBeVisible();
  });
}

test.describe('with JavaScript disabled', () => {
  test.use({ javaScriptEnabled: false });

  test('language links navigate in both directions', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('link', { name: 'العربية' }).click();
    await expect(page).toHaveURL('/ar/');
    await page.getByRole('link', { name: 'English' }).click();
    await expect(page).toHaveURL('/');
  });
});

async function expectNoHorizontalOverflow(page: Page, viewportWidth: number) {
  const { innerWidth, layoutWidth, contentWidth } = await page.evaluate(() => ({
    innerWidth: window.innerWidth,
    layoutWidth: document.documentElement.clientWidth,
    contentWidth: document.documentElement.scrollWidth,
  }));

  expect(innerWidth).toBe(viewportWidth);
  expect(contentWidth).toBeLessThanOrEqual(layoutWidth);
}

for (const width of [320, 390]) {
  test.describe(`mobile at ${width}px`, () => {
    test.use({ viewport: { width, height: 800 }, isMobile: true, hasTouch: true });

    test('switches languages in both directions without horizontal overflow', async ({ page }) => {
      const [english, arabic] = locales;
      await page.goto(english.path);
      await expect(page.getByRole('heading', { level: 1, name: english.heading })).toBeVisible();
      await expectNoHorizontalOverflow(page, width);

      await page.getByRole('link', { name: arabic.label }).tap();
      await expect(page).toHaveURL(arabic.path);
      await expect(page.getByRole('heading', { level: 1, name: arabic.heading })).toBeVisible();
      await expectNoHorizontalOverflow(page, width);

      await page.getByRole('link', { name: english.label }).tap();
      await expect(page).toHaveURL(english.path);
      await expect(page.getByRole('heading', { level: 1, name: english.heading })).toBeVisible();
    });
  });
}

for (const [source, target] of [locales, [locales[1], locales[0]]] as const) {
  test(`${source.lang} language link can be focused and activated by keyboard`, async ({ page }) => {
    await page.goto(source.path);
    const languageLink = page.getByRole('link', { name: target.label });

    await page.keyboard.press('Tab');
    await expect(languageLink).toBeFocused();
    await expect(page.locator(':focus-visible')).toHaveAccessibleName(target.label);

    await page.keyboard.press('Enter');
    await expect(page).toHaveURL(target.path);
    await expect(page.locator('html')).toHaveAttribute('lang', target.lang);
  });
}
