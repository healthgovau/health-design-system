import { test, expect } from "@playwright/test";

/**
 * Waits for all images on the page to load, including lazy-loaded images.
 *
 * @param {object} page
 *   Instance of the Playwright page object.
 */
async function waitForImages(page) {
  await page.evaluate(async () => {
    const delay = (milliseconds) =>
      new Promise((resolve) => window.setTimeout(resolve, milliseconds));

    document
      .querySelectorAll("img")
      .forEach((image) => image.setAttribute("loading", "eager"));

    document.dispatchEvent(new CustomEvent("hds:lazyload:update"));

    const viewportHeight = window.innerHeight;
    let previousHeight = 0;

    do {
      previousHeight = document.documentElement.scrollHeight;

      for (
        let scrollPosition = 0;
        scrollPosition < previousHeight;
        scrollPosition += viewportHeight
      ) {
        window.scrollTo(0, scrollPosition);
        await delay(50);
      }

      window.scrollTo(0, document.documentElement.scrollHeight);
      await delay(100);
    } while (document.documentElement.scrollHeight > previousHeight);

    window.scrollTo(0, 0);
  });

  await page.waitForLoadState("networkidle");

  // Wait for all images to be fully processed. Note that an image is
  // considered processed if it is either loaded or has failed to load.
  await page.evaluate(async () => {
    await Promise.all(
      Array.from(document.images).map(async (image) => {
        if (!image.src && image.dataset.src) {
          image.src = image.dataset.src;
          image
            .closest(".image-outer")
            ?.querySelector(".image-placeholder")
            ?.remove();
          image
            .closest(".image-wrapper")
            ?.classList.remove("image-loading", "image-wrapper");
        }

        if (image.complete) {
          // Loading has finished so there is nothing more to do here.
          return;
        }

        // Image hasn't finished loading yet, so we wait for it to either load
        // or fail.
        await new Promise((resolve) => {
          image.addEventListener("load", resolve, { once: true });
          image.addEventListener("error", resolve, { once: true });
        });

        if (typeof image.decode === "function") {
          // Attempt to decode the image to ensure it is fully loaded and not
          // just downloaded.
          await image.decode().catch(() => {
            // Ignore decode errors so that the rest of the images can still be
            // processed.
          });
        }
      }),
    );
  });
}

/**
 * Performs visual regression testing for a given list of URLs.
 *
 * @param {array<{description: string, id: string, file: string, viewport?: object, hover?: string}>} urls
 */
function visualRegressionTest(urls) {
  urls.forEach(({
    description,
    id,
    file,
    viewport = null,
    click = null,
    hover = null,
  }) => {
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
        if (click) {
          await page.click(click);
        }
        await expect(page.locator("body")).toHaveClass(/\bsb-show-main\b/);
        await waitForImages(page);
        await expect(page).toHaveScreenshot(file, { fullPage: true });
      });
    });
  });
}

export default visualRegressionTest;
