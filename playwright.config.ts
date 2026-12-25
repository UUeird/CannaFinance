import { defineConfig, devices } from '@playwright/test';

// Tests run against the built static site in dist/, the same files GitHub Pages serves.
// Set BASE_PATH (for example /CannaFinance) for both the build and the tests to check
// the site under a GitHub Pages project address. Tests use relative paths such as './compare/'.
const base = (process.env.BASE_PATH || '').replace(/\/$/, '');
const siteURL = `http://localhost:4321${base}/`;

export default defineConfig({
  testDir: 'tests',
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? [['github'], ['html', { open: 'never' }]] : 'list',
  use: { baseURL: siteURL, trace: 'on-first-retry' },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
  webServer: {
    command: 'npm run preview -- --port 4321 --ignore-lock',
    url: siteURL,
    reuseExistingServer: !process.env.CI,
  },
});
