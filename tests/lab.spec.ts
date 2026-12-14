import { expect, test } from '@playwright/test';
import { labCopy } from '../src/content/lab';

for (const locale of ['en', 'ar'] as const) {
  const path = locale === 'en' ? '/' : '/ar/';
  const copy = labCopy[locale];

  for (const simulation of Object.values(copy.simulations)) {
    test(`${locale} ${simulation.name} shows both traces and resets`, async ({ page }) => {
      await page.goto(path);
      const lab = page.locator('#lab');
      const button = lab.getByRole('button');
      const results = lab.getByRole('status');

      await lab.getByText(simulation.name, { exact: true }).click();
      await expect(lab.getByRole('heading', { level: 3 })).toHaveText(simulation.prompt);

      for (const example of simulation.examples) {
        await lab.getByText(example.input, { exact: true }).click();
        await expect(button).toHaveAccessibleName(copy.controls[0]);
        for (const [index, output] of example.outputs.entries()) {
          await button.click();
          await expect(lab.getByText(output, { exact: true })).toBeVisible();
          await expect(results).toContainText(output);
          await expect(button).toHaveAccessibleName(copy.controls[index + 1]);
        }
        await button.click();
        await expect(lab.getByText(example.outputs[0], { exact: true })).toBeHidden();
        await expect(results).toBeEmpty();
      }
    });
  }
}

test('changing the task with a keyboard clears the previous trace', async ({ page }) => {
  await page.goto('/');
  const lab = page.locator('#lab');
  const run = lab.getByRole('button');
  await lab.getByRole('radio', { name: 'RAG pipeline' }).press('ArrowRight');
  await expect(lab.getByRole('radio', { name: 'AI agent' })).toBeChecked();
  await page.keyboard.press('Tab');
  await expect(lab.getByRole('radio', { name: 'Track order 104' })).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(run).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(lab.getByRole('status')).toContainText('shipment tracking');
  await page.keyboard.press('Shift+Tab');
  await page.keyboard.press('ArrowDown');
  await expect(lab.getByRole('status')).toBeEmpty();
  await expect(run).toHaveAccessibleName('Start simulation');
});

test.describe('static lab', () => {
  test.use({ javaScriptEnabled: false });

  test('full sample traces remain readable without scripts', async ({ page }) => {
    await page.goto('/');
    const lab = page.locator('#lab');
    await expect(lab.getByRole('button')).toHaveCount(0);
    for (const simulation of Object.values(labCopy.en.simulations)) {
      await lab.getByText(simulation.name, { exact: true }).click();
      await expect(lab.getByText(simulation.examples[0].outputs[2], { exact: true })).toBeVisible();
    }
  });
});
