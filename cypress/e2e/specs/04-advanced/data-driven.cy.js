/**
 * Concept 8 - Data-Driven Testing
 * Multiple patterns for generating tests from data sets.
 */
import users from '../../../fixtures/users.json';

describe('Data-Driven Testing Patterns', () => {
  const scenarios = [
    { user: users.valid.username, password: users.valid.password, expectSuccess: true },
    {
      user: users.locked.username,
      password: users.locked.password,
      expectSuccess: false,
      error: 'locked out',
    },
    {
      user: users.invalidPassword.username,
      password: users.invalidPassword.password,
      expectSuccess: false,
      error: 'do not match',
    },
  ];

  scenarios.forEach(({ user, password, expectSuccess, error }) => {
    it(`Login as ${user} - should ${expectSuccess ? 'succeed' : 'fail'}`, () => {
      cy.visit('/');
      cy.get('[data-test="username"]').type(user);
      cy.get('[data-test="password"]').type(password, { log: false });
      cy.get('[data-test="login-button"]').click();

      if (expectSuccess) {
        cy.get('.title').should('contain', 'Products');
      } else {
        cy.get('[data-test="error"]').should('contain', error);
      }
    });
  });

  const sortOptions = {
    'Name (A to Z)': { value: 'az', firstProduct: 'Sauce Labs Backpack' },
    'Name (Z to A)': { value: 'za', firstProduct: 'Test.allTheThings()' },
    'Price (low to high)': { value: 'lohi', firstProduct: 'Sauce Labs Onesie' },
  };

  for (const [label, config] of Object.entries(sortOptions)) {
    it(`Sort by: ${label}`, () => {
      cy.loginAs();
      cy.get('
  }

  const checkoutValidation = {
    missingFirstName: {
      input: { firstName: '', lastName: 'Doe', zip: '10001' },
      error: 'First Name is required',
    },
    missingLastName: {
      input: { firstName: 'John', lastName: '', zip: '10001' },
      error: 'Last Name is required',
    },
    missingZip: {
      input: { firstName: 'John', lastName: 'Doe', zip: '' },
      error: 'Postal Code is required',
    },
  };

  Object.entries(checkoutValidation).forEach(([scenario, { input, error }]) => {
    it(`Checkout validation: ${scenario}`, () => {
      cy.loginAs();
      cy.addItemsToCart(1);
      cy.goToCart();
      cy.fillCheckout(input.firstName, input.lastName, input.zip);
      cy.get('[data-test="continue"]').click();
      cy.get('[data-test="error"]').should('contain', error);
    });
  });
});
