
import 'cypress-mochawesome-reporter/register';

// Custom command to reset bookstore cart state via localStorage
Cypress.Commands.add('resetBookstoreCart', () => {
  // Clear localStorage keys that may store cart
  cy.window({ log: false }).then((win) => {
    try { win.localStorage.clear(); } catch(e) {}
  });
});
