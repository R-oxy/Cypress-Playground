<!-- Concept Overview: Cypress Learning Portfolio -->

# Cypress-Playground

This project is a learning portfolio that demonstrates core Cypress concepts across UI and API testing using SauceDemo and ReqRes.

## Concept Map

1. Concept 1 - Installation & Configuration
`package.json`
`cypress.config.js`
`cypress/support/e2e.js`

2. Concept 2 - Web Element Interactions
`cypress/e2e/specs/01-web-elements/elements.cy.js`

3. Concept 3 - Page Object Model
`cypress/e2e/pages/selectors.js`
`cypress/e2e/pages/LoginPage.js`
`cypress/e2e/pages/InventoryPage.js`
`cypress/e2e/pages/CartPage.js`
`cypress/e2e/pages/CheckoutPage.js`
`cypress/e2e/specs/02-page-objects/login.cy.js`
`cypress/e2e/specs/02-page-objects/shopping.cy.js`

4. Concept 4 - Custom Commands
`cypress/support/commands.js`
`cypress/e2e/specs/04-advanced/fixtures.cy.js`
`cypress/e2e/specs/04-advanced/data-driven.cy.js`
`cypress/e2e/specs/04-advanced/advanced.cy.js`

5. Concept 5 - API Testing with cy.request
`cypress/e2e/specs/03-api/reqres-api.cy.js`

6. Concept 6 - cy.intercept and Route Matching
`cypress/e2e/specs/03-api/intercept.cy.js`

7. Concept 7 - Fixtures
`cypress/fixtures/users.json`
`cypress/fixtures/products.json`
`cypress/fixtures/checkout.json`
`cypress/e2e/specs/04-advanced/fixtures.cy.js`

8. Concept 8 - Data-Driven Testing
`cypress/e2e/specs/04-advanced/data-driven.cy.js`

9. Concept 9 - Advanced Features
`cypress/e2e/specs/04-advanced/advanced.cy.js`

## Useful Scripts

1. `npm run cy:open`
2. `npm run cy:run`
3. `npm run cy:run:smoke`
4. `npm run cy:run:api`
5. `npm run cy:run:e2e`
