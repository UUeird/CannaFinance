import { test, expect } from '@playwright/test';

test('shared link opens with the same companies', async ({ page }) => {
  await page.goto('./compare/?c=curaleaf,canopy-growth,trulieve');
  await expect(page.getByRole('button', { name: 'Canopy Growth' })).toHaveAttribute('aria-pressed', 'true');
  await expect(page.getByRole('status')).toHaveText('3 of 8 companies');
  await expect(page.getByTestId('chart').locator('[data-panel]')).toHaveCount(1);
});

test('non-USD companies show the conversion rate used', async ({ page }) => {
  await page.goto('./compare/?c=curaleaf,canopy-growth');
  await expect(page.getByTestId('fx-note')).toContainText('1 CAD = 0.72 USD (2026-12-01)');
});

test('adding a company updates the shareable address', async ({ page }) => {
  await page.goto('./compare/?c=curaleaf,trulieve');
  await page.getByRole('button', { name: 'Organigram' }).click();
  await expect(page).toHaveURL(/c=curaleaf%2Ctrulieve%2Corganigram|c=curaleaf,trulieve,organigram/);
});

test('more than four companies switch to small multiples', async ({ page }) => {
  await page.goto('./compare/?c=curaleaf,trulieve,green-thumb,verano,tilray');
  await expect(page.getByTestId('chart')).toHaveClass(/multiples/);
  await expect(page.getByTestId('chart').locator('[data-panel]')).toHaveCount(5);
});

test('cannot pick more than eight', async ({ page }) => {
  await page.goto('./compare/?c=curaleaf,trulieve,green-thumb,verano,tilray,cresco,organigram,intercure');
  await page.getByRole('button', { name: 'Canopy Growth' }).click();
  await expect(page.getByRole('button', { name: 'Canopy Growth' })).toHaveAttribute('aria-pressed', 'false');
});

test('every company gets its own static page', async ({ page }) => {
  await page.goto('./companies/canopy-growth/');
  await expect(page.getByTestId('currency')).toHaveText('CAD');
});
