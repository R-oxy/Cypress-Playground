/**
 * Concept 5 - API Testing with cy.request
 * ReqRes API coverage using multiple HTTP methods.
 */

describe('ReqRes API Tests', { tags: ['@api', '@regression'] }, () => {
  let authToken;

  before(() => {
    Cypress.config('baseUrl', 'https://reqres.in');

    const creds = Cypress.env('reqres_user');

    cy.request({
      method: 'POST',
      url: '/api/login',
      body: creds,
    }).then((response) => {
      authToken = response.body.token;
    });
  });

  context('GET Requests', () => {
    it('Get list of users - verify pagination fields', () => {
      cy.request({
        method: 'GET',
        url: '/api/users?page=1',
      }).then((response) => {
        expect(response.status).to.eq(200);
        expect(response.body).to.have.property('page', 1);

        cy.wrap(response.body.data).should('be.an', 'array');
      });
    });

    it('Get single user - verify user data shape', () => {
      cy.request({
        method: 'GET',
        url: '/api/users/2',
      }).then((response) => {
        expect(response.status).to.eq(200);
        expect(response.body.data).to.have.keys('id', 'email', 'first_name', 'last_name', 'avatar');

        cy.wrap(response.body.data.email).should('contain', '@');
      });
    });

    it('Get non-existent user - expect 404', () => {
      cy.request({
        method: 'GET',
        url: '/api/users/23',
        // failOnStatusCode is false so we can assert the 404 response body.
        failOnStatusCode: false,
      }).then((response) => {
        expect(response.status).to.eq(404);
        cy.wrap(response.body).should('deep.equal', {});
      });
    });
  });

  context('POST Requests', () => {
    it('Login with valid credentials - returns token', () => {
      const creds = Cypress.env('reqres_user');

      cy.request({
        method: 'POST',
        url: '/api/login',
        body: creds,
      }).as('loginResponse');

      cy.get('@loginResponse').its('status').should('eq', 200);

      cy.get('@loginResponse').then((response) => {
        expect(response.body).to.have.property('token');
        cy.wrap(response.body.token).should('be.a', 'string');
      });
    });

    it('Login with invalid credentials - returns 400 with error', () => {
      const creds = Cypress.env('reqres_bad_user');

      cy.request({
        method: 'POST',
        url: '/api/login',
        body: creds,
        // failOnStatusCode is false so we can assert the error payload.
        failOnStatusCode: false,
      }).then((response) => {
        expect(response.status).to.eq(400);
        cy.wrap(response.body).should('have.property', 'error');
      });
    });

    it('Create a new user - returns 201 with id and createdAt', () => {
      cy.request({
        method: 'POST',
        url: '/api/users',
        body: {
          name: 'morpheus',
          job: 'leader',
        },
        headers: {
          Authorization: `Bearer ${authToken}`,
        },
      }).then((response) => {
        expect(response.status).to.eq(201);
        expect(response.body).to.have.property('id');
        cy.wrap(response.body.createdAt).should('contain', 'T');
      });
    });
  });

  context('PUT / DELETE Requests', () => {
    it('Update user - returns 200 with updatedAt field', () => {
      cy.request({
        method: 'PUT',
        url: '/api/users/2',
        body: {
          name: 'neo',
          job: 'the one',
        },
        headers: {
          Authorization: `Bearer ${authToken}`,
        },
      }).then((response) => {
        expect(response.status).to.eq(200);
        expect(response.body).to.have.property('updatedAt');
        cy.wrap(response.body.job).should('eq', 'the one');
      });
    });

    it('Delete user - returns 204', () => {
      cy.request({
        method: 'DELETE',
        url: '/api/users/2',
        headers: {
          Authorization: `Bearer ${authToken}`,
        },
      }).then((response) => {
        expect(response.status).to.eq(204);
        cy.wrap(response.body).should('deep.equal', {});
      });
    });
  });
});
