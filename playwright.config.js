import { defineConfig, devices } from "@playwright/test";

// Configure site URLs here; environment variables are optional overrides.
const referenceBaseURL = "http://host.docker.internal:6006";
const testBaseURL = "http://host.docker.internal:6006";

/**
 * @see https://playwright.dev/docs/test-configuration
 */
export default defineConfig({
  testDir: "./playwright/tests",
  outputDir: "./playwright/test-results",
  snapshotPathTemplate:
    "{testDir}/../reference_images/{testFilePath}/{arg}-{projectName}-{platform}{ext}",
  /* Run tests in files in parallel */
  fullyParallel: false,
  /* Fail the build on CI if you accidentally left test.only in the source code. */
  forbidOnly: !!process.env.CI,
  /* Timeouts. */
  timeout: 15000,
  expect: {
    timeout: 10000,
  },
  /* Retry on CI only */
  retries: 2,
  /* Opt out of parallel tests on CI. */
  workers: 1,
  /* Reporter to use. See https://playwright.dev/docs/test-reporters */
  reporter: [
    [
      "html",
      {
        open: "never",
        outputFolder: "playwright/report",
      },
    ],
  ],
  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
  use: {
    /* Base URL to use in actions like `await page.goto('')`. */
    baseURL:
      process.env.PLAYWRIGHT_USE_REFERENCE_URL === "true"
        ? referenceBaseURL
        : testBaseURL,

    /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
    trace: "on-first-retry",
    viewport: { width: 1920, height: 1080 },
  },
});
