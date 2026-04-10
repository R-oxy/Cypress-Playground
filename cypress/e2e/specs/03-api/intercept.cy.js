/**
 * Concept 6 - cy.intercept and Route Matching
 * Spies, stubs, and response manipulation across SauceDemo and ReqRes.
 */

describe('Intercept Tests', () => {
  const standardUser = Cypress.env('standard_user');

  it('Spy: verify page load triggers no failed network requests', () => {
    const failures = [];

    cy.intercept('GET', '**', (req) => {
      req.on('response', (res) => {
        if (res.statusCode >= 400) {
          failures.push({ url: req.url, status: res.statusCode });
        }
      });
    }).as('pageLoad');

    cy.visit('/');
    cy.wait('@pageLoad');

    cy.wrap(failures).should('have.length', 0);
  });

  it('Spy: intercept and log all XHR on page load using cy.intercept("**")', () => {
    cy.intercept('**', (req) => {
      if (req.resourceType === 'xhr' || req.resourceType === 'fetch') {
        Cypress.log({ name: 'XHR', message: req.url });
      }
    }).as('xhrAll');

    cy.visit('/');
    cy.get('.login_logo').should('be.visible');
  });

  it('Stub: mock the sort order to return custom product order', () => {
    let products;
    let expectedFirstName = '';

    // Load and process fixture first
    cy.fixture('products').then((prod) => {
      products = prod;
      const sortedByPrice = [...products].sort((a, b) => {
        const priceA = Number(a.price.replace('$', ''));
        const priceB = Number(b.price.replace('$', ''));
        return priceA - priceB;
      });
      expectedFirstName = sortedByPrice[0].name;

      // Set up intercept with loaded data
      cy.intercept('GET', '**/inventory.json', {
        statusCode: 200,
        body: products,
      }).as('inventory');
    });

    cy.visit('/');
    cy.get('[data-test="username"]').type(standardUser.username);
    cy.get('[data-test="password"]').type(standardUser.password, { log: false });
    cy.get('[data-test="login-button"]').click();

    cy.wait('@inventory');
    cy.get('[data-test="product_sort_container"]').select('Price (low to high)');
    cy.get('.inventory_item_name').first().should('contain', expectedFirstName);
  });

  it('Wait: intercept login POST and assert request body and response', () => {
    const creds = Cypress.env('reqres_user');

    cy.visit('https://reqres.in/');

    // Glob pattern example for /api/ routes.
    cy.intercept('GET', '/api/**').as('apiGlob');
    cy.intercept('POST', '/api/login').as('loginReq');

    cy.window().then((win) => {
      win.fetch('/api/users/2');
      return win.fetch('/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(creds),
      });
    });

    cy.wait('@apiGlob').its('response.statusCode').should('eq', 200);

    cy.wait('@loginReq').then(({ request, response }) => {
      const requestBody = typeof request.body === 'string' ? JSON.parse(request.body) : request.body;
      expect(requestBody).to.deep.equal(creds);
      expect(response.statusCode).to.eq(200);
    });
  });

  it('Modify response: intercept and modify the error message on failed login', () => {
    const creds = Cypress.env('reqres_bad_user');

    cy.visit('https://reqres.in/');

    cy.intercept('POST', '/api/login', {
      statusCode: 401,
      body: { error: 'Custom error' },
    }).as('loginFail');

    cy.window().then((win) =>
      win.fetch('/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(creds),
      })
    );

    cy.wait('@loginFail').then(({ response }) => {
      expect(response.statusCode).to.eq(401);
      expect(response.body.error).to.eq('Custom error');
    });
  });
});
