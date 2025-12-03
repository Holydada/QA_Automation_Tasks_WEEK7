
const { defineConfig } = require('cypress');
const path = require('path');

module.exports = defineConfig({
  reporter: 'cypress-mochawesome-reporter',
  reporterOptions: {
    charts: true,
    reportPageTitle: 'Advanced Cypress Automation Report',
    embeddedScreenshots: true,
    inlineAssets: true,
    saveAllAttempts: true,
  },
  video: true,
  screenshotsFolder: 'cypress/screenshots',
  videosFolder: 'cypress/videos',
  downloadsFolder: 'cypress/downloads',
  e2e: {
    baseUrl: 'https://practice.expandtesting.com',
    setupNodeEvents(on, config) {
      // Mochawesome plugin
      require('cypress-mochawesome-reporter/plugin')(on);

      // Ensure Chrome downloads go to cypress/downloads
      on('before:browser:launch', (browser = {}, launchOptions) => {
        if (browser.family === 'chromium') {
          const downloadDir = path.join(__dirname, 'cypress', 'downloads');
          launchOptions.preferences ??= {};
          launchOptions.preferences.default ??= {};
          launchOptions.preferences.default['download'] = {
            default_directory: downloadDir,
            prompt_for_download: false,
            directory_upgrade: true,
          };
          return launchOptions;
        }
      });

      return config;
    },
    specPattern: 'cypress/e2e/**/*.cy.js',
    chromeWebSecurity: false,
  },
  retries: {
    runMode: 2,
    openMode: 0,
  },
});
