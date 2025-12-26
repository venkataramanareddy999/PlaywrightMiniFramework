const { defineConfig } = require("@playwright/test");

const browserName = process.env.BROWSER || "chromium";
const isCI = !!process.env.CI;

module.exports = defineConfig({
  testDir: "./src/tests",

  retries: isCI ? 2 : 0,
  workers: isCI ? 2 : 4,

  reporter: [["html"], ["list"]],

  projects: [
    {
      name: browserName,
      use: {
        browserName,
        baseURL: process.env.BASE_URL || "https://www.saucedemo.com",
        headless: isCI,
        trace: "on-first-retry",
        screenshot: "only-on-failure",
        video: "retain-on-failure",
      },
    },
  ],
});
