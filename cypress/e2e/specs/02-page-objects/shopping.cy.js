/**
 * Concept 3 - Page Object Model
 * End-to-end shopping flow using page objects.
 */
import LoginPage from '../../pages/LoginPage';
import InventoryPage from '../../pages/InventoryPage';
import CartPage from '../../pages/CartPage';
import CheckoutPage from '../../pages/CheckoutPage';

describe('Shopping Flow with Page Objects', () => {
  const loginPage = new LoginPage();
  const inventoryPage = new InventoryPage();
  const cartPage = new CartPage();
  const checkoutPage = new CheckoutPage();

  beforeEach(() => {
    cy.loginAs(); // cy.loginAs() now ensures we're on authenticated inventory page
  });

  it('@wip Completes a full checkout flow', () => {
    inventoryPage.addFirstItemToCart();
    inventoryPage.getCartCount().should('contain', '1');

    inventoryPage.navigateToCart();
    cartPage.getItemCount().should('eq', 1);
    cartPage.proceedToCheckout();

    cy.fixture('checkout').then((checkout) => {
      checkoutPage.fillDetails(
        checkout.valid.firstName,
        checkout.valid.lastName,
        checkout.valid.zip
      );
    });

    checkoutPage.continue();
    checkoutPage.finish();
    checkoutPage.getConfirmationMessage().should('contain', 'THANK YOU FOR YOUR ORDER');
  });

  it('Adds multiple items and verifies cart contents', () => {
    const itemsToAdd = ['Sauce Labs Backpack', 'Sauce Labs Bike Light'];

    inventoryPage.addMultipleItemsToCart(itemsToAdd);
    inventoryPage.getCartCount().should('contain', itemsToAdd.length.toString());

    inventoryPage.navigateToCart();
    cartPage.getItemNames().should('have.length', itemsToAdd.length);
  });

  it('Reads the first product name and price from the inventory', () => {
    inventoryPage.getFirstProductName().should('be.visible');
    inventoryPage.getFirstProductPrice().should('contain', '$');
  });
});
