import { expect, test } from '@playwright/test';

test('service routes load directly and refresh', async ({ page }) => {
  await page.goto('/lidar-processing/');
  await expect(page.getByRole('heading', { name: 'LiDAR Processing', exact: true })).toBeVisible();
  await page.reload();
  await expect(page.getByRole('heading', { name: 'LiDAR Processing', exact: true })).toBeVisible();
});

test('mobile navigation opens and links to contact', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto('/');
  await page.getByRole('button', { name: 'Open navigation' }).click();
  await page.getByRole('navigation', { name: 'Mobile navigation' }).getByRole('link', { name: 'Contact' }).click();
  await expect(page.getByRole('heading', { name: /Let.s get/ })).toBeVisible();
});

test('contact form returns an honest unavailable state without MongoDB', async ({ page }) => {
  await page.route('**/api/contact', route => route.fulfill({ status: 503, contentType: 'application/json', body: JSON.stringify({ error: 'Contact submissions are temporarily unavailable.' }) }));
  await page.goto('/contact/');
  await page.getByLabel('Name').fill('Test Person');
  await page.getByLabel('Email').fill('test@example.com');
  await page.getByLabel('Mobile number').fill('+91 9876543210');
  await page.getByLabel('Comment or message').fill('Please contact me about mapping.');
  await page.getByRole('checkbox').check();
  await page.getByRole('button', { name: /Submit enquiry/ }).click();
  await expect(page.getByRole('status')).toContainText(/temporarily unavailable/i);
  await expect(page.getByRole('status')).toContainText(/email info@vemsio.com/i);
});
