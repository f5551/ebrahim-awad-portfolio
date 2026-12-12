import { defineConfig, devices } from '@playwright/test';

const baseURL = 'http://127.0.0.1:4322';
const executablePath = process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH;

export default defineConfig({
  testDir: './tests',
  use: {
    baseURL,
    ...devices['Desktop Chrome'],
    launchOptions: { executablePath },
  },
  webServer: {
    // Keep the Astro process in the foreground so Playwright can manage its lifetime.
    command: 'npm run preview -- --ignore-lock --host 127.0.0.1 --port 4322',
    url: baseURL,
    reuseExistingServer: false,
  },
});
