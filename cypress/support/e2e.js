/**
 * Concept 1 - Installation & Configuration
 * Global Cypress support setup.
 */
import '@cypress/grep';
import './commands';

Cypress.on('uncaught:exception', () => false);
Cypress.config('keystrokeDelay', 0);
