import { expect, test } from '@playwright/test';

const routes = [
  '/', '/about/', '/services/', '/photogrammetry/', '/lidar-processing/', '/tlsmls/',
  '/3d-modeling/', '/gis/', '/bimcad/', '/products/', '/contact/', '/unmapped-place/',
];
const viewportWidths = [320, 360, 375, 390, 425, 430, 768, 1024, 1280, 1440, 1920];

test('all routes fit supported desktop and mobile widths', async ({ page }, testInfo) => {
  test.setTimeout(180_000);
  const pageErrors = [];
  page.on('pageerror', error => pageErrors.push(error.message));
  await page.addInitScript(() => sessionStorage.setItem('vemsio-intro-seen', '1'));

  for (const route of routes) {
    const routeName = route.replaceAll('/', '-') || 'home';
    await page.setViewportSize({ width: 1440, height: 1000 });
    await page.goto(route);
    await expect(page.locator('#main h1').first(), `${route} should render its main heading`).toBeVisible();
    await page.locator('img[src^="/images/"]').evaluateAll(images => images.forEach(image => { image.loading = 'eager'; }));
    await page.locator('img[src^="/images/"]').evaluateAll(images => Promise.all(images.map(image => image.decode().catch(() => {}))));
    const brokenLocalImages = await page.locator('img[src^="/images/"]').evaluateAll(images => images.filter(image => !image.hidden && image.complete && image.naturalWidth === 0).map(image => image.currentSrc));
    expect(brokenLocalImages, `${route} should not have broken local images`).toEqual([]);
    const pageHeight = await page.evaluate(() => document.documentElement.scrollHeight);
    for (let y = 0; y < pageHeight; y += 800) {
      await page.evaluate(scrollY => window.scrollTo(0, scrollY), y);
      await page.waitForTimeout(70);
    }
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(650);
    await page.screenshot({ path: testInfo.outputPath(`${routeName}-1440.png`), fullPage: true, animations: 'disabled' });

    for (const width of viewportWidths) {
      await page.setViewportSize({ width, height: width <= 430 ? 850 : 1000 });
      const dimensions = await page.evaluate(() => ({
        viewport: document.documentElement.clientWidth,
        document: document.documentElement.scrollWidth,
      }));
      expect(dimensions.document, `${route} overflows at ${width}px: ${JSON.stringify(dimensions)}`).toBeLessThanOrEqual(dimensions.viewport + 1);
      if (width === 375) await page.screenshot({ path: testInfo.outputPath(`${routeName}-375.png`), fullPage: true, animations: 'disabled' });
    }
  }
  expect(pageErrors, 'No uncaught browser errors across route checks').toEqual([]);
});
