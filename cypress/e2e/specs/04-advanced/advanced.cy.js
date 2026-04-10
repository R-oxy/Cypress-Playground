/**
 * Concept 9 - Advanced Cypress Features
 * Tags, sessions, tasks, hooks, and skipped tests.
 */
import InventoryPage from '../../pages/InventoryPage';

describe('Advanced Cypress Features', { tags: ['@smoke', '@regression'] }, () => {
  context('Session caching with cy.session', { tags: ['@smoke', '@login'] }, () => {
    it('Creates a cached session via custom command', () => {
      cy.loginAs();
      cy.assertPageTitle('Products');
    });

    it('Reuses the cached session without repeating the login UI', () => {
      // The second call restores the cached session created by cy.session.
      cy.loginAs();
      cy.assertPageTitle('Products');
    });
  });

  context('Tasks and dynamic data', { tags: ['@e2e', '@regression'] }, () => {
    it('Uses cy.task to generate a timestamp for form input', () => {
      cy.task('generateTimestamp').then((timestamp) => {
        cy.loginAs();
        cy.addItemsToCart(1);
        cy.goToCart();
        cy.get('[data-test="checkout"]').click();

        cy.fillCheckout('Test', `User-${timestamp}`, '10001');
        cy.get('[data-test="continue"]').click();
        cy.get('.summary_info').should('be.visible');
      });
    });

    it.skip('Shows the new wishlist feature (WIP - known bug in app)', () => {
      // Skipped until the feature is available in SauceDemo.
      cy.loginAs();
    });
  });
});

describe('Hooks With Cleanup', { tags: ['@e2e', '@cart'] }, () => {
  const inventoryPage = new InventoryPage();

  before(() => {
    cy.loginAs();
    inventoryPage.addFirstItemToCart();
  });

  beforeEach(() => {
    cy.loginAs();
  });

  after(() => {
    // Clear the cart at the end so future runs start clean.
    cy.loginAs();
    cy.visit('/cart.html');

    cy.get('.cart_item').then(($items) => {
      if ($items.length) {
        cy.wrap($items).each(($item) => {
          cy.wrap($item).find('button').contains('Remove').click();
        });
      }
    });
  });

  it('Adds multiple items and verifies cart badge', () => {
    cy.addItemsToCart(2);
    cy.get('.shopping_cart_badge').should('contain', '2');
  });

  it('Uses page object loop to add named products', () => {
    const itemsToAdd = ['Sauce Labs Backpack', 'Sauce Labs Bike Light'];

    inventoryPage.addMultipleItemsToCart(itemsToAdd);
    cy.get('.shopping_cart_badge').should('contain', itemsToAdd.length.toString());
  });

  it('Navigates to cart and asserts title with custom command', () => {
    cy.addItemsToCart(1);
    cy.goToCart();
    cy.assertPageTitle('Your Cart');
  });
});
