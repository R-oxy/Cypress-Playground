/**
 * Concept 2 - Web Element Interactions
 * Raw Cypress commands demonstrating core element actions and traversal.
 */

describe('Web Element Interactions', () => {
  const standardUser = Cypress.env('standard_user');

  beforeEach(() => {
    cy.visit('/');
  });

  it('Selects inputs, types, clears, clicks, and asserts visibility', () => {
    cy.get('input[data-test="username"]').should('be.visible').type(standardUser.username);
    cy.get('input[placeholder="Username"]').clear().type(standardUser.username);
    cy.get('input[data-test="password"]').type(standardUser.password, { log: false });

    cy.get('[data-test="login-button"]').should('have.class', 'submit-button').click();
    cy.get('.title').should('contain', 'Products');

    // Negative assertion: error message should not appear on a successful login.
    cy.get('[data-test="error"]').should('not.exist');
  });

  it('Demonstrates check/uncheck, attribute reads, and invoke usage', () => {
    // SauceDemo has no native checkbox; inject one to demo check/uncheck.
    cy.get('body').then(($body) => {
      $body.append('<label id="demo-checkbox-label"><input type="checkbox" id="demo-checkbox" /> Demo</label>');
    });

    cy.get('#demo-checkbox').check({ force: true }).should('be.checked').uncheck({ force: true }).should('not.be.checked');

    // Use invoke on a non-checkbox input to show prop inspection.
    cy.get('input[data-test="username"]').invoke('prop', 'checked').should('be.false');

    cy.get('input[data-test="username"]').type(standardUser.username);
    cy.get('input[data-test="password"]').type(standardUser.password, { log: false });
    cy.get('[data-test="login-button"]').click();

    cy.get('.inventory_item').first().find('.inventory_item_name').parent().should('have.attr', 'href');
    cy.get('.inventory_item').first().find('img').invoke('attr', 'src').should('contain', '.jpg');
  });

  it('Traverses the DOM, uses aliases, dropdowns, and scrolls', () => {
    cy.get('input[data-test="username"]').type(standardUser.username);
    cy.get('input[data-test="password"]').type(standardUser.password, { log: false });
    cy.get('[data-test="login-button"]').click();

    cy.get('.inventory_item').as('products');

    cy.get('@products').first().find('.inventory_item_name').invoke('text').then((name) => {
      cy.wrap(name.trim()).should('not.be.empty');
    });

    cy.get('@products')
      .first()
      .find('.inventory_item_name')
      .parent()
      .find('.inventory_item_price')
      .invoke('text')
      .then((priceText) => {
        cy.wrap(priceText.trim()).should('contain', '$');
      });

    cy.get('@products').eq(0).find('.inventory_item_price').should('contain', '$');

    cy.get('.shopping_cart_container').within(() => {
      cy.get('.shopping_cart_link').should('have.attr', 'href');
    });

    cy.get('@products').then(($items) => {
      const count = $items.length;
      cy.wrap(count).should('be.greaterThan', 0);
    });

    cy.get('@products').first().find('.inventory_item_price').invoke('text').then((priceBefore) => {
      cy.get('[data-test="product_sort_container"]').select('Price (low to high)');

      cy.get('.inventory_item').first().find('.inventory_item_price').invoke('text').then((priceAfter) => {
        cy.wrap(priceAfter).should('not.eq', priceBefore);
      });
    });

    cy.get('@products').last().scrollIntoView().should('be.visible');
  });
});
