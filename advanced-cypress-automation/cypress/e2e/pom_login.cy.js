
// 3) Login Automation Using POM on ExpandTesting
import LoginPage from '../pages/LoginPage';

describe('POM Login - practice.expandtesting.com', () => {
  it('logs in with valid credentials and verifies success', () => {
    LoginPage.login(Cypress.env('EXPAND_LOGIN_USER'), Cypress.env('EXPAND_LOGIN_PASS'));
    LoginPage.assertSuccess();
  });
});
