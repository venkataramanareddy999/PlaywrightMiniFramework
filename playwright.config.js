const { defineConfig } = require("@playwright/test");

const browserName = process.env.BROWSER || "chromium";

module.exports = defineConfig({
  testDir: "./src/tests",

  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 2 : 4,

  reporter: [["html"], ["list"]],

  projects: [
    {
      name: browserName,
      use: {
        browserName,
        baseURL: process.env.BASE_URL || "https://www.saucedemo.com",
        trace: "on-first-retry",
        screenshot: "only-on-failure",
        video: "retain-on-failure",
        headless: false,
      },
    },
  ],
});
