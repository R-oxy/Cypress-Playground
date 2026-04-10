/**
 * Concept 3 - Page Object Model
 * Encapsulates login page behavior.
 */
import { loginSelectors } from './selectors';

const page = {
  username: loginSelectors.username,
  password: loginSelectors.password,
  loginBtn: loginSelectors.loginBtn,
  errorMsg: loginSelectors.errorMsg,
};

class LoginPage {
  visit() {
    cy.visit('/');
  }

  enterUsername(username) {
    cy.get(page.username).clear().type(username);
  }

  enterPassword(password) {
    cy.get(page.password).clear().type(password, { log: false });
  }

  submit() {
    cy.get(page.loginBtn).click();
  }

  login(username, password) {
    this.enterUsername(username);
    this.enterPassword(password);
    this.submit();
  }

  getErrorMessage() {
    return cy.get(page.errorMsg);
  }

  verifyLoginFailed() {
    this.getErrorMessage().should('be.visible');
  }
}

export default LoginPage;
