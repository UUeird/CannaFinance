import { defineConfig, devices } from '@playwright/test';

// Tests run against the built static site in dist/, the same files GitHub Pages serves.
export default defineConfig({
  testDir: 'tests',
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? [['github'], ['html', { open: 'never' }]] : 'list',
  use: { baseURL: 'http://localhost:4321', trace: 'on-first-retry' },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
  webServer: {
    command: 'npx http-server dist -p 4321 -s',
    url: 'http://localhost:4321',
    reuseExistingServer: !process.env.CI,
  },
});
