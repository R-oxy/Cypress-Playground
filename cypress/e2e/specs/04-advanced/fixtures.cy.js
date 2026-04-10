/**
 * Concept 7 - Fixtures
 * Loading, aliasing, and modifying fixture data.
 */

describe('Fixture Usage', () => {
  beforeEach(function () {
    // Use function() to access Mocha's `this` context for aliased fixtures.
    cy.fixture('checkout').as('checkout');
  });

  it('Loads users fixture with cy.fixture().then()', () => {
    cy.fixture('users').then((users) => {
      cy.visit('/');
      cy.get('[data-test="username"]').type(users.valid.username);
      cy.get('[data-test="password"]').type(users.valid.password, { log: false });
      cy.get('[data-test="login-button"]').click();
      cy.get('.title').should('contain', 'Products');
    });
  });

  it('Uses aliased checkout fixture via this.checkout', function () {
    cy.loginAs();
    cy.addItemsToCart(1);
    cy.goToCart();
    cy.get('[data-test="checkout"]').click();

    cy.fillCheckout(
      this.checkout.valid.firstName,
      this.checkout.valid.lastName,
      this.checkout.valid.zip
    );

    cy.get('[data-test="continue"]').click();
    cy.get('.title').should('contain', 'Checkout');
  });

  it('Uses fixture as request body and modifies it at runtime', () => {
    cy.fixture('users').then((users) => {
      const timestamp = Date.now();
      const dynamicUser = {
        ...users.valid,
        username: `${users.valid.username}-${timestamp}`,
      };

      cy.request({
        method: 'POST',
        url: 'https://reqres.in/api/users',
        body: dynamicUser,
      }).then((response) => {
        expect(response.status).to.eq(201);
        cy.wrap(response.body.username).should('contain', users.valid.username);
      });
    });
  });
});
