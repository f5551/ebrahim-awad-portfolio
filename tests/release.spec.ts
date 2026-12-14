import { expect, test } from '@playwright/test';

for (const scenario of ['mobile', 'reduced motion', 'limited CPU', 'limited memory', 'save data', 'no WebGL']) {
  test(`static artwork and usable lab with ${scenario}`, async ({ page }) => {
    const sceneRequests: string[] = [];
    const errors: string[] = [];
    page.on('request', request => {
      if (/\/paths\.[^/]+\.js$/.test(request.url())) sceneRequests.push(request.url());
    });
    page.on('pageerror', error => errors.push(error.message));

    await page.setViewportSize({ width: scenario === 'mobile' ? 390 : 1280, height: 844 });
    await page.emulateMedia({ reducedMotion: scenario === 'reduced motion' ? 'reduce' : 'no-preference' });
    await page.addInitScript(mode => {
      // Isolate each guard independently of the CI runner's core count.
      Object.defineProperties(navigator, {
        hardwareConcurrency: { value: mode === 'limited CPU' ? 2 : 8 },
        deviceMemory: { value: mode === 'limited memory' ? 2 : 8 },
        connection: { value: { saveData: mode === 'save data' } },
      });
      if (mode === 'no WebGL') Reflect.deleteProperty(window, 'WebGL2RenderingContext');
    }, scenario);
    await page.goto('/');
    await page.locator('.sculpture img').evaluate(image => (image as HTMLImageElement).decode());
    await expect(page.locator('.sculpture img')).toBeInViewport();
    await expect(page.locator('main')).not.toHaveClass(/initial-layout/);
    await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
    await page.locator('#lab button:visible').click();
    await expect(page.locator('#lab [role=status]')).toContainText('returns policy');
    expect(sceneRequests).toEqual([]);
    expect(errors).toEqual([]);
  });
}

for (const route of ['/', '/ar/']) {
  test(`mobile layout paints all sections and preserves a direct lab link on ${route}`, async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 740 });
    await page.goto(route);
    for (const section of ['work', 'services', 'lab', 'about', 'process']) {
      await expect(page.locator('#' + section)).toHaveCSS('content-visibility', 'visible');
    }
    await page.goto('about:blank');
    await page.goto(route + '#lab');
    await expect(page.locator('#lab-title')).toBeInViewport();
  });
}
