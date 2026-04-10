/**
 * Concept 3 - Page Object Model
 * Encapsulates checkout page behavior.
 */
import { checkoutSelectors } from './selectors';

const page = {
  firstName: checkoutSelectors.firstName,
  lastName: checkoutSelectors.lastName,
  zip: checkoutSelectors.zip,
  continueBtn: checkoutSelectors.continueBtn,
  finishBtn: checkoutSelectors.finishBtn,
  confirmationHeader: checkoutSelectors.confirmationHeader,
};

class CheckoutPage {
  fillDetails(firstName, lastName, zip) {
    cy.get(page.firstName).clear().type(firstName);
    cy.get(page.lastName).clear().type(lastName);
    cy.get(page.zip).clear().type(zip);
  }

  continue() {
    cy.get(page.continueBtn).click();
  }

  getTotal() {
    return cy.get('.summary_total_label');
  }

  finish() {
    cy.get(page.finishBtn).click();
  }

  getConfirmationMessage() {
    return cy.get(page.confirmationHeader);
  }
}

export default CheckoutPage;
