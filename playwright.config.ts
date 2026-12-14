import { defineConfig, devices } from '@playwright/test';

const baseURL = 'http://127.0.0.1:4322';
const executablePath = process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH;
const browsers = [
  {
    name: 'chromium',
    use: { ...devices['Desktop Chrome'], launchOptions: { executablePath } },
  },
  { name: 'firefox', use: devices['Desktop Firefox'] },
  { name: 'webkit', use: devices['Desktop Safari'] },
];

export default defineConfig({
  testDir: './tests',
  projects: process.env.PLAYWRIGHT_ALL_BROWSERS === '1' ? browsers : [browsers[0]],
  workers: process.env.CI ? 2 : undefined,
  reporter: process.env.GITHUB_ACTIONS ? [['github'], ['list']] : 'list',
  use: { baseURL },
  webServer: {
    // Rebuild before previewing. Keep the server in the foreground for Playwright.
    command: 'npm run build && npm run preview -- --ignore-lock --host 127.0.0.1 --port 4322',
    url: baseURL,
    reuseExistingServer: false,
  },
});
