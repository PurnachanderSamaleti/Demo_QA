// @ts-check
import { defineConfig, devices } from "@playwright/test";

/**
 * For documentation: https://playwright.dev/docs/test-configuration
 */
export default defineConfig({
  testDir: "./src/tests",
  reporter: [["list"], ["allure-playwright"]],

  use: {
    screenshot: "only-on-failure",
    video: "retain-on-failure",
    trace: "on-first-retry",
  },

  // Configure browsers
  projects: [
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"] },
    },
    {
      name: "firefox",
      use: { ...devices["Desktop Firefox"] },
    },
    {
      name: "webkit",
      use: { ...devices["Desktop Safari"] },
    },
  ],
});
