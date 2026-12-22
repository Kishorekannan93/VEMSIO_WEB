import { expect, test } from '@playwright/test';

test('About storytelling, scroll-driven 3D and responsive layouts work', async ({ page }, testInfo) => {
  test.setTimeout(120_000);
  const pageErrors = [];
  const failedLocalRequests = [];
  page.on('pageerror', error => pageErrors.push(error.message));
  page.on('requestfailed', request => { if (request.url().startsWith('http://127.0.0.1:5173/')) failedLocalRequests.push(request.url()); });
  await page.addInitScript(() => sessionStorage.setItem('vemsio-intro-seen', '1'));
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto('/about/');

  await expect(page.getByRole('heading', { name: 'Mapping Reality. Creating Possibilities.' })).toBeVisible();
  await page.locator('.about-who-new').scrollIntoViewIfNeeded();
  await expect(page.locator('.who-copy h2')).toContainText('Vision Come True');
  await expect(page.locator('.who-copy h2')).toBeVisible();
  await page.locator('.about-mission-new').scrollIntoViewIfNeeded();
  await expect(page.getByText(/To operate as a catalyst for information sharing/)).toBeVisible();
  for (const title of ['Aerial Imaging', 'Photogrammetry', 'LiDAR Surveys', '3D Modelling']) await expect(page.getByRole('heading', { name: title }).last()).toBeAttached();
  const highlights = page.locator('.about-highlights');
  await highlights.scrollIntoViewIfNeeded();
  await expect(page.locator('.highlight-value').nth(0)).toContainText('20+');
  await expect(page.locator('.highlight-value').nth(1)).toContainText('1000+');

  const journey = page.locator('.geospatial-journey');
  await journey.scrollIntoViewIfNeeded();
  await expect(page.locator('.journey-stage')).toHaveClass(/journey-webgl-ready/, { timeout: 15000 });
  await expect(page.locator('.journey-three canvas')).toHaveCount(1);
  const progressAt = async (fraction, screenshotName) => {
    const bounds = await journey.boundingBox();
    const scrollY = await page.evaluate(() => window.scrollY);
    const destination = bounds.y + scrollY + (await page.evaluate(() => window.innerHeight)) * fraction;
    await page.evaluate(y => window.scrollTo(0, y), destination);
    await page.waitForTimeout(450);
    if (screenshotName) await page.screenshot({ path: testInfo.outputPath(screenshotName), animations: 'disabled' });
    return Number(await journey.getAttribute('data-scene-progress'));
  };
  const startProgress = await progressAt(0.45, 'journey-start.png');
  const midProgress = await progressAt(1.45, 'journey-mid.png');
  const endProgress = await progressAt(2.65, 'journey-end.png');
  expect(midProgress).toBeGreaterThan(startProgress);
  expect(endProgress).toBeGreaterThan(midProgress);
  const reverseProgress = await progressAt(1.45);
  expect(reverseProgress).toBeLessThan(endProgress);

  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(500);
  const widths = [1920, 1440, 1024, 768, 390, 360];
  for (const width of widths) {
    await page.setViewportSize({ width, height: width <= 390 ? 844 : 1000 });
    const dimensions = await page.evaluate(() => ({ viewport: document.documentElement.clientWidth, document: document.documentElement.scrollWidth }));
    expect(dimensions.document, `About overflows at ${width}px: ${JSON.stringify(dimensions)}`).toBeLessThanOrEqual(dimensions.viewport + 1);
    if ([1920, 390, 360].includes(width)) await page.screenshot({ path: testInfo.outputPath(`about-${width}.png`), fullPage: true, animations: 'disabled' });
  }

  await page.setViewportSize({ width: 390, height: 844 });
  await page.locator('.about-closing').scrollIntoViewIfNeeded();
  await expect(page.getByRole('link', { name: 'info@vemsio.com' }).last()).toHaveAttribute('href', 'mailto:info@vemsio.com');
  await expect(page.getByRole('link', { name: '+91 4447697335' }).last()).toHaveAttribute('href', 'tel:+914447697335');
  await expect(page.getByText(/Alpha city SSPDL Navalur/).last()).toBeVisible();
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.reload();
  await page.locator('.geospatial-journey').scrollIntoViewIfNeeded();
  await expect(page.locator('.journey-three canvas')).toHaveCount(0);
  await expect(page.locator('.journey-copy').first()).toBeVisible();
  expect(pageErrors).toEqual([]);
  expect(failedLocalRequests).toEqual([]);
});
