import { expect, test } from '@playwright/test';

test.describe('home page', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('introduces Blake with unified positioning and Resume CTA', async ({ page }) => {
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Blake Bailey');
    await expect(page.getByText('Cybersecurity, Linux & Security-First Automation', { exact: true })).toBeVisible();
    await expect(page.getByText('CompTIA Security+ certified. I build, harden, and test Linux-first services and automation.')).toBeVisible();
    await expect(page.locator('.hero__actions').getByRole('link', { name: 'Resume' })).toHaveAttribute('href', '/resume/');
    await expect(page.locator('.hero__actions').getByRole('link', { name: 'View work' })).toHaveAttribute('href', '/work/');
    await expect(page.locator('.hero__actions').getByRole('link', { name: 'Get in touch' })).toHaveAttribute('href', '/contact/');
  });

  test('features ComputeDesk, Preflight, and TrackAttack', async ({ page }) => {
    const titles = page.locator('#featured article h3');
    await expect(titles).toHaveText(['ComputeDesk', 'Preflight', 'TrackAttack']);
    await expect(page.locator('#featured article').nth(0)).toContainText(/11 live feeds/);
    await expect(page.locator('#featured article').nth(1)).toContainText(/\d+ tests · CI on Linux \+ macOS/);
    await expect(page.locator('#featured article').nth(2)).toContainText(/35 circuits/);
  });

  test('demotes browser games to a compact secondary row and omits 2020 tutorials from home', async ({ page }) => {
    await expect(page.locator('#experiments li')).toHaveCount(2);
    await expect(page.locator('#experiments').getByRole('link', { name: 'Play Lantern Hollow' })).toHaveAttribute('href', '/lantern-hollow/');
    await expect(page.locator('#experiments').getByRole('link', { name: 'Play Tidewood Isle' })).toHaveAttribute('href', '/tidewood-isle/');
    await expect(page.locator('#earlier-strip')).toHaveCount(0);
    await expect(page.locator('main')).not.toContainText(/Umbreonics/i);
  });

  test('shows certification and shift availability in About', async ({ page }) => {
    await expect(page.locator('main')).toContainText('CompTIA Security+ (November 2026)');
    await expect(page.locator('main')).toContainText('24×7');
  });

  test('shows the latest posts', async ({ page }) => {
    await expect(page.locator('.posts li')).toHaveCount(2);
  });

  test('ends with domain email, GitHub, and LinkedIn', async ({ page }) => {
    await expect(page.locator('#contact').getByRole('link', { name: 'blake@blakells.dev' })).toHaveAttribute('href', 'mailto:blake@blakells.dev');
    await expect(page.locator('#contact').getByRole('link', { name: 'linkedin.com/in/blakells' })).toHaveAttribute('href', 'https://www.linkedin.com/in/blakells/');
  });
});
