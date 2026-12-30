import { defineConfig } from "@playwright/test";
export default defineConfig({
  testDir: "tests",
  workers: 2,
  timeout: 60000,
  use: {
    baseURL: "http://127.0.0.1:3220",
    channel: process.env.CI ? undefined : "chrome",
    reducedMotion: "reduce",
    launchOptions: { args: ["--enable-unsafe-swiftshader"] },
  },
  webServer: {
    command: "npm start -- --hostname 127.0.0.1 --port 3220",
    url: "http://127.0.0.1:3220",
    reuseExistingServer: !process.env.CI,
  },
});
