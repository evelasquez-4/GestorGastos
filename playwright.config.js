import { defineConfig } from "@playwright/test";
export default defineConfig({
  testDir: "./e2e",
  use: { baseURL: "http://127.0.0.1:8010", browserName: "chromium", },
  launchOptions: {
    executablePath:
        "/Applications/Brave Browser.app/Contents/MacOS/Brave Browser"
    },
  webServer: {
    command: "python3 -m http.server 8010 --bind 127.0.0.1",
    url: "http://127.0.0.1:8010",
    reuseExistingServer: false,
  },
});
