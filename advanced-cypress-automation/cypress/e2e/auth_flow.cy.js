
// 1) Authentication Flow Using before/after hooks on Evangadi
// NOTE: set EVANGADI_EMAIL and EVANGADI_PASSWORD in cypress.env.json

describe('Evangadi Auth flow with hooks', () => {
  before(() => {
    cy.visit('https://evangadi.com/auth/login');
    // Enter credentials (robust selectors)
    cy.get('input[type="email"], input[name="email"], input#email').first().type(Cypress.env('EVANGADI_EMAIL'));
    cy.get('input[type="password"], input[name="password"], input#password').first().type(Cypress.env('EVANGADI_PASSWORD'), { log: false });
    cy.get('button[type="submit"], button:contains("Login"), button:contains("Sign in")').first().click();
  });

  it('should show authenticated area', () => {
    // Verify user is authenticated by presence of Logout / profile or restricted content
    cy.contains(/logout|profile|dashboard/i).should('exist');
  });

  it('can navigate around while signed in', () => {
    cy.contains(/dashboard|academy|networks|class/i).first().click();
    cy.location('href').should('include', 'evangadi.com');
  });

  after(() => {
    // Log out and ensure session terminated
    cy.contains(/logout/i).first().click({ force: true });
    cy.contains(/login|sign in/i).should('exist');
  });
});
