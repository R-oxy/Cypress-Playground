/**
 * Concept 1 - Installation & Configuration
 * Cypress configuration for the learning portfolio.
 */
const { defineConfig } = require('cypress');
const registerGrep = require('@cypress/grep/src/plugin');

module.exports = defineConfig({
  e2e: {
    baseUrl: 'https://www.saucedemo.com',
    viewportWidth: 1280,
    viewportHeight: 720,
    defaultCommandTimeout: 8000,
    pageLoadTimeout: 60000,
    retries: {
      runMode: 2,
      openMode: 0,
    },
    video: false,
    env: {
      standard_user: {
        username: 'standard_user',
        password: 'secret_sauce',
      },
      locked_user: {
        username: 'locked_out_user',
        password: 'secret_sauce',
      },
      problem_user: {
        username: 'problem_user',
        password: 'secret_sauce',
      },
      reqres_user: {
        email: 'eve.holt@reqres.in',
        password: 'cityslicka',
      },
      reqres_bad_user: {
        email: 'peter@klaven',
        password: '',
      },
      grepFilterSpecs: true,
      grepOmitFiltered: true,
    },
    setupNodeEvents(on, config) {
      on('task', {
        generateTimestamp() {
          return new Date().toISOString();
        },
      });

      registerGrep(config);

      return config;
    },
  },
});
