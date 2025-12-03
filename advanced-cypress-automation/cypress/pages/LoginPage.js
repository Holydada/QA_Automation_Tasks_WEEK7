
class LoginPage {
  visit() {
    cy.visit('/login');
  }
  username() {
    // robust selector by label and placeholder
    return cy.get('input[name="username"], input#username').first();
  }
  password() {
    return cy.get('input[name="password"], input#password').first();
  }
  submit() {
    return cy.get('button[type="submit"], button:contains("Login"), .radius');
  }
  login(user, pass) {
    this.visit();
    this.username().clear().type(user);
    this.password().clear().type(pass);
    this.submit().click();
  }
  assertSuccess() {
    cy.url().should('include', '/secure');
    cy.contains('You logged into a secure area!', { matchCase: false }).should('be.visible');
    cy.contains('Logout', { matchCase: false }).should('be.visible');
  }
}

export default new LoginPage();
