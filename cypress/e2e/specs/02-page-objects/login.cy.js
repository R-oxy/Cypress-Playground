/**
 * Concept 3 - Page Object Model
 * Login flow tests using page objects.
 */
import LoginPage from '../../pages/LoginPage';
import InventoryPage from '../../pages/InventoryPage';

describe('Login Page Object Tests', () => {
  const loginPage = new LoginPage();
  const inventoryPage = new InventoryPage();

  before(() => {
    // Hooks are explicit so the learning flow is easy to follow.
    cy.log('Starting login page object tests');
  });

  beforeEach(() => {
    loginPage.visit();
  });

  after(() => {
    cy.clearCookies();
    cy.clearLocalStorage();
  });

  it('Logs in successfully with a standard user', () => {
    const user = Cypress.env('standard_user');

    loginPage.login(user.username, user.password);
    inventoryPage.getTitle().should('contain', 'Products');
  });

  it('Shows an error for a locked user', () => {
    const user = Cypress.env('locked_user');

    loginPage.login(user.username, user.password);
    loginPage.verifyLoginFailed();
    loginPage.getErrorMessage().should('contain', 'locked out');
  });

  it('Validates empty submission on login form', () => {
    loginPage.submit();
    loginPage.verifyLoginFailed();
    loginPage.getErrorMessage().should('contain', 'Username is required');
  });
});
