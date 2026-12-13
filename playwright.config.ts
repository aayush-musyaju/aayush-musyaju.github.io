import { defineConfig } from "@playwright/test";
import { resolve } from "node:path";

const port = 4173;

export default defineConfig({
  testDir: "./tests",
  use: {
    baseURL: `http://127.0.0.1:${port}`,
    launchOptions: { executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE },
  },
  webServer: {
    command: `python3 -m http.server ${port} --bind 127.0.0.1`,
    cwd: resolve(process.env.PORTFOLIO_BUILD_DIR || "build"),
    url: `http://127.0.0.1:${port}`,
    reuseExistingServer: false,
  },
});
