# SauceDemo – Katalon to Playwright (TypeScript)

This project translates the test cases and checkout price oracle in the supplied
`SaucedemoKatalon` project into Playwright Test.

## Requirements

- Node.js LTS (Node 22 LTS recommended)
- npm

## Install

```bash
npm install
npx playwright install
```

The project was scaffolded for Playwright Test with TypeScript. To create a fresh
project instead, run:

```bash
npm init playwright@latest
```

Choose TypeScript when prompted, then copy the configuration and `tests/` files
from this project.

## Run tests

```bash
npm test
npm run test:smoke
npm run test:regression
npm run test:headed
npm run test:report
```

## Design decisions

- `testIdAttribute: 'data-test'` is configured globally.
- Locators use `getByTestId()` for SauceDemo's `data-test` attributes.
- No fixed sleeps or `waitForTimeout()` calls. Playwright actions and web-first
  assertions wait for the required state automatically.
- Tests are independent. `authenticatedPage` logs in for each test using a
  fresh test context; no test calls another test.
- Test titles retain the Katalon TC IDs and use `@smoke` / `@regression` tags.
- Checkout expected values come from `tests/data/catalog.ts`, not from the
  displayed product prices. Prices are represented as integer cents to avoid
  floating-point calculation errors.
- The original Katalon `TC-CHK-003` checks the Last Name validation but its
  assertion targets an object named for the First Name error. This conversion
  checks the actual error message text (`Last Name is required`), matching the
  test's apparent intent.

## Test mapping

| Katalon ID | Playwright coverage |
|---|---|
| TC-LOG-001, 002, 004, 005, 007, 015, 016 | `tests/auth.spec.ts` |
| TC-CRT-001, 004, 005 | `tests/cart.spec.ts` |
| TC-CHK-001, 002, 003, 004, 009, 010, 013 | `tests/checkout.spec.ts` |
| TC-E2E-001 | `tests/e2e.spec.ts` |

`TC-INS-USER` and `TC-E2E-VRF` are converted into reusable helper steps and
assertions inside checkout/E2E tests rather than standalone tests, because
they are Katalon called test cases, not independent business scenarios.

## Credentials

SauceDemo's public demo credentials are used:
- `standard_user`
- `secret_sauce`

The encrypted password strings in the Katalon data file are Katalon-specific
encrypted values, so they are not copied as plaintext credentials.
