/**
 * Concept 3 - Page Object Model
 * Shared selector maps for page objects only.
 */
export const loginSelectors = {
  username: '[data-test="username"]',
  password: '[data-test="password"]',
  loginBtn: '[data-test="login-button"]',
  errorMsg: '[data-test="error"]',
};

export const inventorySelectors = {
  title: '.title',
  productList: '.inventory_item',
  sortDropdown: '[data-test="product_sort_container"]',
  cartBadge: '.shopping_cart_badge',
  addToCartBtn: 'button.btn_inventory',
};

export const cartSelectors = {
  itemName: '.inventory_item_name',
  itemPrice: '.inventory_item_price',
  checkoutBtn: '[data-test="checkout"]',
};

export const checkoutSelectors = {
  firstName: '[data-test="firstName"]',
  lastName: '[data-test="lastName"]',
  zip: '[data-test="postalCode"]',
  continueBtn: '[data-test="continue"]',
  finishBtn: '[data-test="finish"]',
  confirmationHeader: '.complete-header',
};
