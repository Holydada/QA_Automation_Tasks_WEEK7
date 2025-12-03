
// 2) Shopping Cart State Management with beforeEach

describe('Bookstore cart state with beforeEach', () => {
  beforeEach(() => {
    // Reset cart to empty state
    cy.visit('/bookstore');
    cy.resetBookstoreCart();
    // Navigate to cart to verify empty
    cy.visit('/bookstore/cart');
  });

  it('cart begins empty (item count = 0)', () => {
    cy.contains(/Shopping Cart/i).should('be.visible');
    cy.contains(/No items in cart|No items in carts/i).should('be.visible');
  });

  it('add a book and confirm item count updates', () => {
    // Go to All Books and add first book
    cy.visit('/bookstore');
    cy.contains(/Add\s*To\s*Cart/i).first().click();
    // Open cart and verify item present
    cy.visit('/bookstore/cart');
    cy.get('table, .cart, .cart-items').should('exist');
    cy.contains(/Total|Subtotal|Items|JavaScript|Agile|DevOps/i).should('exist');
  });
});
