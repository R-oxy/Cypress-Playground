/**
 * Concept 3 - Page Object Model
 * Encapsulates inventory page behavior.
 */
import { inventorySelectors } from './selectors';

const page = {
  title: inventorySelectors.title,
  productList: inventorySelectors.productList,
  sortDropdown: inventorySelectors.sortDropdown,
  cartBadge: inventorySelectors.cartBadge,
  addToCartBtn: inventorySelectors.addToCartBtn,
};

class InventoryPage {
  getTitle() {
    return cy.get(page.title);
  }

  getProductCount() {
    return cy.get(page.productList).its('length');
  }

  sortBy(option) {
    cy.get(page.sortDropdown).select(option);
  }

  getFirstProductName() {
    return cy.get(page.productList).first().find('.inventory_item_name');
  }

  getFirstProductPrice() {
    return cy.get(page.productList).first().find('.inventory_item_price');
  }

  addFirstItemToCart() {
    cy.get(page.productList).first().find(page.addToCartBtn).click();
  }

  getCartCount() {
    return cy.get(page.cartBadge);
  }

  navigateToCart() {
    cy.get('.shopping_cart_link').click();
  }

  addMultipleItemsToCart(names) {
    // Looping here keeps product targeting encapsulated inside the page object.
    names.forEach((name) => {
      cy.contains(page.productList, name).find('button').contains('Add to cart').click();
    });
  }
}

export default InventoryPage;
