
# Playwright Practice - SauceDemo Automation

## Project Overview

This project demonstrates end-to-end test automation
of the SauceDemo application using Playwright and
TypeScript.

Application URL: https://www.saucedemo.com/

## Prerequisites

- Node.js
- npm
- Git
- Visual Studio Code

## 1. Playwright Setup

Initialize a new Playwright project:

    npm init playwright@latest

Select the following options:

- Language: TypeScript
- Test folder: tests
- Install Playwright browsers: Yes

For an existing project, install dependencies:

    npm install

Install Playwright browsers:

    npx playwright install

Verify the Playwright installation:

    npx playwright --version

If Node.js type definitions are missing:

    npm install --save-dev @types/node

## 2. Clone the Repository

    git clone https://github.com/nf1akhil/playwright-practice.git

    cd playwright-practice

    npm install

    npx playwright install

## 3. Project Structure

    playwright-practice/
    ├── tests/
    │   ├── login.spec.ts
    │   └── saucedemo.spec.ts
    ├── .gitignore
    ├── package.json
    ├── package-lock.json
    ├── playwright.config.ts
    └── README.md

## 4. Playwright Configuration

The playwright.config.ts file is configured with:

- Test directory: ./tests
- Base URL: https://www.saucedemo.com
- Test ID attribute: data-test
- Browser: Chromium
- Reporter: HTML
- Parallel test execution
- Screenshots on failure
- Traces retained on failure

The baseURL allows navigation using page.goto('/').

The testIdAttribute configuration allows SauceDemo
elements to be located using getByTestId().

## 5. Test Credentials

Public SauceDemo demonstration credentials:

- Username: standard_user
- Password: secret_sauce

## 6. Test Scenarios

### Login Module

#### Test Case 1: Valid Login

- Navigate to SauceDemo.
- Enter valid username and password.
- Click the Login button.
- Verify the Products page title.
- Verify the inventory page URL.

#### Test Case 2: Invalid Login

- Navigate to SauceDemo.
- Enter a valid username and incorrect password.
- Click the Login button.
- Verify the error message is visible.
- Verify the expected error message.

### E2E Scenario 1: Successful Purchase

- Login using valid credentials.
- Verify successful navigation to the Products page.
- Add Sauce Labs Backpack to the cart.
- Verify the cart count is 1.
- Open the shopping cart.
- Verify the selected product.
- Proceed to checkout.
- Enter customer information.
- Verify the checkout overview.
- Verify item total: $29.99.
- Verify tax: $2.40.
- Verify final total: $32.39.
- Complete the purchase.
- Verify the order confirmation message.

### E2E Scenario 2: Cart Management and Purchase

- Login using valid credentials.
- Add Sauce Labs Backpack and Bike Light.
- Verify the cart count is 2.
- Open the shopping cart.
- Remove Sauce Labs Backpack.
- Verify the updated cart count is 1.
- Verify Sauce Labs Bike Light remains in the cart.
- Proceed to checkout.
- Enter customer information.
- Verify the remaining product.
- Verify item total: $9.99.
- Verify tax: $0.80.
- Verify final total: $10.79.
- Complete the purchase.
- Verify the order confirmation message.

## 7. Commands to Execute Test Scripts

Run all test cases:

    npx playwright test

Run tests in headed mode:

    npx playwright test --headed

Run only login test cases:

    npx playwright test tests/login.spec.ts

Run only E2E test scenarios:

    npx playwright test tests/saucedemo.spec.ts

Run tests in UI mode:

    npx playwright test --ui

Run tests in debug mode:

    npx playwright test --debug

Run tests on Chromium:

    npx playwright test --project=chromium

## 8. Steps to Configure and Run Test Cases

1. Clone the repository.
2. Install the project dependencies using npm install.
3. Install the Playwright browsers.
4. Verify the settings in playwright.config.ts.
5. Create test files inside the tests directory.
6. Import test and expect from @playwright/test.
7. Define test cases using test() and test.describe().
8. Use locators to interact with application elements.
9. Add assertions to verify expected results.
10. Execute the tests using npx playwright test.
11. Review the generated HTML report.

## 9. Assertions Used

- toHaveURL()
- toHaveText()
- toBeVisible()
- toContainText()
- toHaveCount()

## 10. Test Report

Open the HTML execution report:

    npx playwright show-report

The report displays test execution status,
duration, assertions and failure details.

## 11. Test Execution Results

| Test Case | Status |
| --- | --- |
| Valid Login | Passed |
| Invalid Login | Passed |
| Successful Purchase | Passed |
| Cart Management and Purchase | Passed |

- Total Tests: 4
- Passed: 4
- Failed: 0
- Execution Time: 7.0 seconds
- Pass Percentage: 100%

## 12. Technologies Used

- Playwright
- TypeScript
- Node.js
- npm
- Git
- GitHub
- Visual Studio Code

## Author

Akhil Nallapu
