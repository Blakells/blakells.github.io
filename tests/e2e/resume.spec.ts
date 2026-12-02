import { expect, test } from '@playwright/test';

const SECTIONS = [
  'Summary',
  'Certification & Education',
  'Technical Skills',
  'Technical Experience & Projects',
  'Security Practice & Activities',
];

test.describe('resume page', () => {
  test('shows every section, separates role title from org, omits Umbreonics, and links the PDF', async ({ page }) => {
    await page.goto('/resume/');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Blake Bailey');
    for (const name of SECTIONS) await expect(page.getByRole('heading', { level: 2, name })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Download the PDF' })).toHaveAttribute('href', '/blake-bailey-resume.pdf');
    await expect(page.locator('main')).toContainText('blake@blakells.dev');
    await expect(page.locator('main')).toContainText('linkedin.com/in/blakells');
    await expect(page.locator('main')).toContainText('US citizen');
    await expect(page.locator('main')).toContainText('CompTIA Security+');
    await expect(page.locator('main')).toContainText('Home Security & Infrastructure Lab');
    await expect(page.locator('main')).toContainText('ComputeDesk');
    await expect(page.locator('main')).toContainText('trackattack.us');
    await expect(page.locator('main')).not.toContainText(/Umbreonics/i);
    // Role titles in h3 should not be middot-joined with orgs.
    const h3Texts = await page.locator('.entry h3').allInnerTexts();
    for (const text of h3Texts) expect(text).not.toContain('·');
  });

  test('prints without the site header, footer or download link', async ({ page }) => {
    await page.goto('/resume/');
    await page.emulateMedia({ media: 'print' });
    await expect(page.locator('.site-header')).toBeHidden();
    await expect(page.locator('.site-footer')).toBeHidden();
    await expect(page.getByRole('link', { name: 'Download the PDF' })).toBeHidden();
  });

  test('serves the PDF and plain-text resume', async ({ request }) => {
    const pdfResponse = await request.get('/blake-bailey-resume.pdf');
    expect(pdfResponse.status()).toBe(200);
    expect(pdfResponse.headers()['content-type']).toBe('application/pdf');
    const txtResponse = await request.get('/blake-bailey-resume.txt');
    expect(txtResponse.status()).toBe(200);
    expect(await txtResponse.text()).toContain('CompTIA Security+');
  });
});
