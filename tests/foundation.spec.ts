import { expect, test } from '@playwright/test';

const locales = [
  { path: '/', lang: 'en', dir: 'ltr', heading: 'Ebrahim Awad Portfolio' },
  { path: '/ar/', lang: 'ar', dir: 'rtl', heading: 'الموقع الشخصي لإبراهيم عوض' },
];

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
