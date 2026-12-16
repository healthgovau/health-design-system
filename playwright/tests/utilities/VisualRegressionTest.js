import { test, expect } from "@playwright/test";

function visualRegressionTest(urls) {
  urls.forEach(({ description, id, file, viewport = null, hover = null }) => {
    test.describe(description, () => {
      test(`successfully loads`, async ({ page }) => {
        const path = `/iframe.html?id=${id}&viewMode=story`;
        if (viewport) {
          await page.setViewportSize(viewport);
        }
        await page.goto(path);
        if (hover) {
          await page.hover(hover);
        }
        await expect(page.locator("body")).toHaveClass(/\bsb-show-main\b/);
        await expect(page).toHaveScreenshot(file, { fullPage: true });
      });
    });
  });
}

export default visualRegressionTest;
