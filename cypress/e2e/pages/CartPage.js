/**
 * Concept 3 - Page Object Model
 * Encapsulates cart page behavior.
 */
import { cartSelectors } from './selectors';

const page = {
  itemName: cartSelectors.itemName,
  itemPrice: cartSelectors.itemPrice,
  checkoutBtn: cartSelectors.checkoutBtn,
};

class CartPage {
  getItemNames() {
    return cy.get(page.itemName);
  }

  getItemCount() {
    return cy.get(page.itemName).its('length');
  }

  removeItem(name) {
    cy.contains('.cart_item', name).find('button').contains('Remove').click();
  }

  proceedToCheckout() {
    cy.get(page.checkoutBtn).click();
  }
}

export default CartPage;
