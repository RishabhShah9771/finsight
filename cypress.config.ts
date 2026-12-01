import { defineConfig } from "cypress";

export default defineConfig({
  e2e: {
    baseUrl: "http://localhost:3000",
    specPattern: "cypress/e2e/**/*.cy.ts",
    supportFile: false,
    testIsolation: true,
  },

  viewportWidth: 1280,
  viewportHeight: 720,

  screenshotOnRunFailure: true,
  video: false,

  retries: {
    runMode: 2,
    openMode: 0,
  },
});
