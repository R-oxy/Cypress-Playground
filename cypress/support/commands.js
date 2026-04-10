/**
 * Concept 4 - Custom Commands
 * Reusable Cypress commands for the portfolio.
 */

/**
 * Logs in using cy.session to cache the session by user key.
 * @param {string} userKey - Key of the user object in Cypress.env.
 * @returns {void}
 */
Cypress.Commands.add('loginAs', (userKey = 'standard_user') => {
  const user = Cypress.env(userKey);

  if (!user) {
    throw new Error(`No user found in Cypress.env for key: ${userKey}`);
  }

  // cy.session caches the login to speed up tests and keep them isolated.
  cy.session(
    userKey,
    () => {
      cy.visit('/');
      cy.get('[data-test="username"]').type(user.username);
      cy.get('[data-test="password"]').type(user.password, { log: false });
      cy.get('[data-test="login-button"]').click();
      cy.get('.inventory_item').should('be.visible');
    },
    {
      validate() {
        // Validate ensures the cached session is still valid after restore.
        cy.visit('/');
        cy.get('.inventory_item', { timeout: 15000 }).should('be.visible');
      },
    }
  );
});

/**
 * Navigates to the cart using the cart icon.
 * @returns {void}
 */
Cypress.Commands.add('goToCart', () => {
  cy.get('.shopping_cart_link').click();
});

/**
 * Asserts the visible page title on SauceDemo pages.
 * @param {string} title - Expected title text.
 * @returns {void}
 */
Cypress.Commands.add('assertPageTitle', (title) => {
  cy.get('.title').should('contain', title);
});

/**
 * Fills the checkout form fields.
 * @param {string} first - First name.
 * @param {string} last - Last name.
 * @param {string} zip - Postal code.
 * @returns {void}
 */
Cypress.Commands.add('fillCheckout', (first, last, zip) => {
  cy.get('[data-test="firstName"]').clear().type(first);
  cy.get('[data-test="lastName"]').clear().type(last);
  cy.get('[data-test="postalCode"]').clear().type(zip);
});

/**
 * Adds a specified number of items to the cart from the inventory page.
 * @param {number} count - Number of items to add.
 * @returns {void}
 */
Cypress.Commands.add('addItemsToCart', (count) => {
  cy.get('.inventory_item').then(($items) => {
    const max = Math.min(count, $items.length);

    cy.wrap($items).each(($item, index) => {
      if (index < max) {
        cy.wrap($item).find('button').contains('Add to cart').click();
      }
    });
  });
});
