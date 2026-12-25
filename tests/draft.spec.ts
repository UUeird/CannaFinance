import { test, expect } from '@playwright/test';

for (const path of ['./', './compare/', './companies/canopy-growth/']) {
  test(`${path} is marked as a draft and kept out of search`, async ({ page }) => {
    await page.goto(path);
    await expect(page.getByTestId('draft-banner')).toContainText('made-up sample data');
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/);
  });
}

// These links break first when the site moves between a project path and a domain root.
test('links between pages work at the address the site is served from', async ({ page, baseURL }) => {
  await page.goto('./');
  await page.getByRole('link', { name: 'Canopy Growth' }).click();
  await expect(page).toHaveURL(`${baseURL}companies/canopy-growth/`);
  await expect(page.getByRole('heading', { name: 'Canopy Growth' })).toBeVisible();
  await page.getByRole('link', { name: 'All companies' }).click();
  await expect(page).toHaveURL(baseURL!);
  await page.getByRole('link', { name: 'Compare three companies' }).click();
  await expect(page.getByTestId('chart').locator('[data-panel]')).toHaveCount(1);
});
