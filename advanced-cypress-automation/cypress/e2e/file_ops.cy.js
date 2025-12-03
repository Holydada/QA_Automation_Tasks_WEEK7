
// 4) File Upload & Download Functionality

describe('File operations: upload & download', () => {
  it('uploads a sample file and confirms success', () => {
    cy.visit('https://practice.expandtesting.com/upload');
    // Upload via built-in selectFile
    cy.get('input[type="file"]').selectFile('cypress/fixtures/example.jpg');
    cy.contains(/Upload/i).click();
    // Assert a confirmation or uploaded file name appears
    cy.contains(/uploaded|success|example.jpg/i).should('exist');
  });

  it('downloads a known file and verifies it exists locally', () => {
    cy.visit('https://practice.expandtesting.com/download');
    // Choose a stable file link, e.g., some-file.txt
    cy.contains('some-file.txt').then($a => {
      const href = $a.prop('href');
      // Trigger download via visiting href (Chrome will save to downloadsFolder)
      cy.visit(href);
    });
    // Verify file exists in Cypress downloads folder
    cy.readFile('cypress/downloads/some-file.txt', { timeout: 15000 }).should('exist');
  });
});
