
// 5) Cypress Retries for Flaky Tests

describe('Intentionally flaky test to validate retries', () => {
  it('sometimes fails due to random delay/condition', () => {
    // Simulate flakiness
    const pass = Math.random() > 0.5;
    expect(pass, 'randomized outcome').to.be.true;
  });
});
