
# Advanced Automation Techniques with Cypress

This repo implements tasks 1–7 with real web apps and modern Cypress features.

## Prerequisites
- Node.js 16+ and npm
- Update credentials in `cypress.env.json` for Evangadi (task #1).

## Install & Run
```bash
npm i
# run all specs headless (HTML report generated automatically)
npx cypress run
# open interactive runner
npx cypress open
```

## Tasks Covered

1. **Authentication Flow (before/after hooks)** — `cypress/e2e/auth_flow.cy.js` logs in at `https://evangadi.com/auth/login` in `before()` and logs out in `after()`. Update `EVANGADI_EMAIL` and `EVANGADI_PASSWORD` in `cypress.env.json`.
2. **Bookstore Cart State (beforeEach)** — `cypress/e2e/bookstore_cart.cy.js` uses `beforeEach` to reset localStorage and navigates to `/bookstore` (then cart) on [ExpandTesting Bookstore](https://practice.expandtesting.com/bookstore). Verifies empty state and item count after adding a book.
3. **Login via POM** — `cypress/e2e/pom_login.cy.js` with `cypress/pages/LoginPage.js` logs into [ExpandTesting Login](https://practice.expandtesting.com/login) with `practice` / `SuperSecretPassword!` and asserts redirect to `/secure` with success banner.
4. **File Upload & Download** — `cypress/e2e/file_ops.cy.js` uploads `cypress/fixtures/example.jpg` to [Upload](https://practice.expandtesting.com/upload) via `cy.selectFile()`, then downloads `some-file.txt` from [Download](https://practice.expandtesting.com/download) and verifies existence under `cypress/downloads`.
5. **Retries** — Configured in `cypress.config.js` via `retries: { runMode: 2 }`. `cypress/e2e/flaky_retries.cy.js` contains an intentionally flaky assertion to demonstrate automatic retries.
6. **Mochawesome HTML Reporting** — Configured reporter `cypress-mochawesome-reporter`. After `npx cypress run`, open `mochawesome-report/index.html`.
7. **Cypress Cloud Dashboard** — After creating a Cloud project and adding `projectId` in `cypress.config.js`, run:
```bash
npx cypress run --record --key <CYPRESS_RECORD_KEY>
```
All specs (1–5) will be recorded with videos/screenshots.

### Notes
- The upload test uses Cypress built-in `cy.selectFile()` (no 3rd‑party plugin).
- The download test configures Chrome to save files under `cypress/downloads` via `before:browser:launch` hook.

## References
- Cypress `selectFile()` API (for uploads): https://docs.cypress.io/api/commands/selectfile
- ExpandTesting Login page and credentials: https://practice.expandtesting.com/login
- ExpandTesting Bookstore: https://practice.expandtesting.com/bookstore
- ExpandTesting Upload & Download pages: https://practice.expandtesting.com/upload , https://practice.expandtesting.com/download
- Cypress Configuration & Retries: https://docs.cypress.io/app/references/configuration , https://docs.cypress.io/app/guides/test-retries
- Mochawesome Reporter setup: https://www.npmjs.com/package/cypress-mochawesome-reporter

## Structure
```
.
├── cypress.config.js
├── cypress.env.json
├── cypress/
│   ├── e2e/
│   │   ├── auth_flow.cy.js
│   │   ├── bookstore_cart.cy.js
│   │   ├── pom_login.cy.js
│   │   ├── file_ops.cy.js
│   │   └── flaky_retries.cy.js
│   ├── fixtures/
│   │   └── example.jpg
│   ├── pages/
│   │   └── LoginPage.js
│   └── support/
│       └── e2e.js
└── package.json
```
