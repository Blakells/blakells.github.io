import { expect, test } from '@playwright/test';

test.describe('about page', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/about/');
  });

  test('tells the cybersecurity/Linux story and target roles without Umbreonics', async ({ page }) => {
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('About');
    await expect(page.locator('main')).toContainText('CompTIA Security+ certified');
    await expect(page.locator('main')).toContainText('ComputeDesk');
    await expect(page.locator('main')).toContainText('Preflight');
    await expect(page.locator('main')).toContainText('TrackAttack');
    await expect(page.locator('main')).toContainText('remote roles in the US');
    await expect(page.locator('main')).not.toContainText(/Umbreonics/i);
  });

  test('links Hack The Box study notes in the lab section', async ({ page }) => {
    await expect(page.getByRole('link', { name: 'github.com/Blakells/HTB-notes' })).toHaveAttribute('href', 'https://github.com/Blakells/HTB-notes');
  });

  test('covers racing and the data logger, without the brake-fade story', async ({ page }) => {
    await expect(page.locator('main')).toContainText('AiM Solo 2 DL');
    await expect(page.locator('main')).toContainText('Carolina Motorsports Park');
    await expect(page.locator('main')).not.toContainText(/brake/i);
  });

  test('mentions investing without any figures', async ({ page }) => {
    await expect(page.locator('main')).toContainText('Since 2017');
    await expect(page.locator('main')).not.toContainText(/\$\d|-figure/);
  });

  test('states Security+ certification and expected degree', async ({ page }) => {
    await expect(page.locator('main')).toContainText('CompTIA Security+ (November 2026)');
    await expect(page.locator('main')).toContainText('Thomas Edison State University (Expected March 2027)');
  });
});
