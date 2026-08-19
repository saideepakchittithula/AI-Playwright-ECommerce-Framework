# 🎭 AI-Powered Playwright E-Commerce Automation Framework

An advanced **Playwright + TypeScript automation framework** created to test an e-commerce web application.

This project demonstrates how a QA Automation Engineer can build a **reusable, maintainable and scalable automation framework** using:

- Playwright
- TypeScript
- Page Object Model
- Fixtures
- Smoke Testing
- Regression Testing
- Negative Testing
- API Testing
- Visual Regression Testing
- Network Mocking
- AI-assisted testing utilities
- GitHub Actions CI/CD
- HTML Reports
- Screenshots, Videos and Traces

The UI automation uses **SauceDemo** as the application under test.

For API automation, **JSONPlaceholder** is used as a separate public REST API testing target because SauceDemo does not provide a suitable public API for this project.

---

## 📌 Project Overview

The main goal of this project is to create a **reusable and maintainable Playwright automation framework** instead of writing all test cases in a single file.

The framework separates:

```text
Test Cases
    ↓
Page Objects
    ↓
Reusable Methods
    ↓
Application
```

This makes the automation code easier to read, maintain, reuse, debug, and extend.

---

# 🚀 Main Features

- 🎭 Playwright + TypeScript
- 🏗️ Page Object Model
- 🧩 Reusable Playwright fixtures
- 📊 Data-driven testing
- 🧪 Smoke and regression test suites
- ❌ Negative test scenarios
- 🔌 REST API testing
- 📸 Visual regression testing
- 🌐 Network request mocking
- 🤖 AI-assisted testing utilities
- 🔍 AI failure analysis
- 🎯 AI locator advisor
- 🧠 AI test-data generation
- 📝 AI test-case generation
- 📊 HTML test reporting
- 🎥 Screenshots, videos and traces
- 🔄 GitHub Actions CI/CD
- 🌐 Chromium/Chrome-focused execution
- ✨ ESLint + Prettier

---

# 🏗️ Framework Architecture

```text
                    TEST AUTOMATION FRAMEWORK
                              │
             ┌────────────────┼────────────────┐
             │                │                │
             ▼                ▼                ▼
        UI Testing       API Testing       AI Utilities
             │                │                │
             ▼                ▼                ▼
         SauceDemo       JSONPlaceholder    AI Tools
             │
             ▼
       Page Objects
             │
             ▼
          Fixtures
             │
             ▼
        Test Utilities
             │
             ▼
         Test Suites
```

---

# 📁 Project Structure

```text
AI-Playwright-ECommerce-Framework/
│
├── .github/
│   └── workflows/
│       └── playwright.yml
│
├── ai/
│   ├── aiFailureAnalyzer.ts
│   ├── aiLocatorAdvisor.ts
│   ├── aiTestDataGenerator.ts
│   └── aiTestGenerator.ts
│
├── config/
│   └── environment.ts
│
├── fixtures/
│   └── testFixtures.ts
│
├── pages/
│   ├── CartPage.ts
│   ├── CheckoutPage.ts
│   ├── LoginPage.ts
│   ├── ProductDetailsPage.ts
│   └── ProductsPage.ts
│
├── test-data/
│   ├── products.json
│   └── users.json
│
├── tests/
│   ├── ai/
│   ├── api/
│   │   └── repository.spec.ts
│   ├── regression/
│   └── smoke/
│
├── utils/
│   ├── constants.ts
│   ├── helpers.ts
│   ├── logger.ts
│   └── testData.ts
│
├── .env.example
├── .gitignore
├── .prettierrc
├── eslint.config.js
├── package.json
├── playwright.config.ts
├── tsconfig.json
└── README.md
```

---

# 🧪 Test Types

The framework contains different types of automated tests:

```text
tests/
├── smoke/
├── regression/
├── ai/
└── api/
```

---

# 🔥 Smoke Testing

Smoke tests verify the most important application flows.

### Login

- Valid user can log in
- Locked-out user cannot log in

### Purchase

- User can log in
- Add a product to cart
- Open cart
- Complete checkout
- Verify order completion

Run:

```bash
npm run test:smoke
```

---

# 🔄 Regression Testing

Regression testing verifies that important application functionality continues to work after changes.

### Login

- Invalid username
- Invalid password
- Empty username
- Empty password
- Locked user

### Products

- Products page loads
- Product names are displayed
- Product prices are displayed
- Sort A-Z
- Sort Z-A
- Sort price low-to-high
- Sort price high-to-low
- Open product details

### Cart

- Add one product
- Add multiple products
- Remove product
- Verify cart badge
- Verify cart contents
- Verify cart persistence

### Checkout

- Valid checkout
- Missing first name
- Missing last name
- Missing postal code
- Order summary
- Complete order
- Cancel checkout
- Return to products page

Run:

```bash
npm run test:regression
```

---

# 🤖 AI-Assisted Testing

The framework contains a dedicated AI utility layer:

```text
ai/
├── aiFailureAnalyzer.ts
├── aiLocatorAdvisor.ts
├── aiTestDataGenerator.ts
└── aiTestGenerator.ts
```

## AI Failure Analyzer

Helps classify common automation failures such as:

- Locator failures
- Timeout failures
- Assertion failures
- Severity
- Possible cause
- Suggested fix

```text
Test Failure
     ↓
Failure Analyzer
     ↓
Failure Type
     ↓
Severity
     ↓
Possible Cause
     ↓
Suggested Fix
```

## AI Locator Advisor

Helps recommend maintainable Playwright locators.

Preferred strategies include:

```typescript
page.getByRole()
page.getByLabel()
page.getByText()
page.getByTestId()
```

## AI Test Data Generator

Provides structured test data for scenarios such as:

- Login
- Checkout
- Negative testing
- Form validation

## AI Test Generator

Demonstrates how AI can assist in converting feature descriptions into structured test scenarios.

The AI layer is optional. The core Playwright framework can run without requiring an external AI API.

Run:

```bash
npm run test:ai
```

---

# 🔌 API Testing

The framework contains an independent API testing layer using Playwright's API request functionality.

API tests are located in:

```text
tests/
└── api/
    └── repository.spec.ts
```

The UI automation targets SauceDemo. Since SauceDemo does not expose a suitable public backend API for this project, JSONPlaceholder is used as a separate REST API testing target.

### API Coverage

- GET single resource
- GET collection
- HTTP status validation
- Response header validation
- Response body validation
- 404 negative testing
- Query parameter testing

Example:

```typescript
const response = await request.get(
  'https://jsonplaceholder.typicode.com/posts/1'
);

expect(response.status()).toBe(200);
```

Run API tests:

```bash
npm run test:api
```

Or:

```bash
npx playwright test tests/api
```

API tests do not require a browser.

---

# 📸 Visual Regression Testing

The framework uses Playwright screenshot assertions to detect unexpected UI changes.

Current visual coverage includes:

- Login page
- Products page

Example:

```typescript
await expect(page).toHaveScreenshot(
  'products-page.png'
);
```

If the current screenshot differs from the approved baseline, Playwright reports a visual test failure.

Update snapshots only when the UI change is intentional:

```bash
npx playwright test tests/regression/visual.spec.ts --update-snapshots
```

---

# 🌐 Network Mocking

The framework demonstrates Playwright network interception using:

```typescript
page.route()
```

This can be used to simulate:

- Mocked responses
- Failed resources
- Unavailable resources
- Controlled network behavior

Network mocking allows QA engineers to test application behavior under controlled network conditions.

---

# 🏗️ Page Object Model

The framework uses Page Object Model to separate test logic from page-specific locators and actions.

Example:

```typescript
await loginPage.login(username, password);

await productsPage.addProductToCart(
  'Sauce Labs Backpack'
);

await productsPage.openCart();
```

Benefits:

- Reusable code
- Easier maintenance
- Better readability
- Centralized locators
- Reduced duplication

---

# 🧩 Fixtures

Reusable Playwright fixtures are maintained in:

```text
fixtures/testFixtures.ts
```

Fixtures help centralize common setup and reusable test functionality.

---

# ⚙️ Installation

## Prerequisites

Install:

- Node.js 20+
- npm
- Git

Verify:

```bash
node --version
npm --version
git --version
```

## Clone the Repository

```bash
git clone https://github.com/saideepakchittithula/AI-Playwright-ECommerce-Framework.git
```

Navigate to the project:

```bash
cd AI-Playwright-ECommerce-Framework
```

Install dependencies:

```bash
npm ci
```

Install Chromium:

```bash
npx playwright install chromium
```

---

# ▶️ Running Tests

## Run All Tests

```bash
npm test
```

## Smoke Tests

```bash
npm run test:smoke
```

## Regression Tests

```bash
npm run test:regression
```

## AI Tests

```bash
npm run test:ai
```

## API Tests

```bash
npm run test:api
```

## Visual Tests

```bash
npm run test:visual
```

## Headed Mode

```bash
npx playwright test --headed
```

## Debug Mode

```bash
npx playwright test --debug
```

## Run a Specific Test

```bash
npx playwright test tests/smoke/login.spec.ts
```

---

# 🏷️ Test Tags

Tests can be organized using tags such as:

```text
@smoke
@critical
@regression
@negative
@visual
@ai
@api
```

Examples:

```bash
npx playwright test --grep @smoke
```

```bash
npx playwright test --grep @regression
```

```bash
npx playwright test --grep @api
```

---

# 📊 HTML Reports

Open the latest Playwright HTML report:

```bash
npx playwright show-report
```

Reports help identify:

- Passed tests
- Failed tests
- Test duration
- Screenshots
- Videos
- Traces
- Error messages

---

# 📦 Test Artifacts

Failed tests can produce:

- Screenshots
- Videos
- Traces
- HTML reports

These artifacts make debugging automation failures easier.

---

# 🔄 GitHub Actions CI/CD

The project uses GitHub Actions for continuous integration.

Workflow:

```text
Git Push
   ↓
GitHub Actions
   ↓
Windows Runner
   ↓
Node.js 20
   ↓
npm ci
   ↓
Install Chromium
   ↓
Smoke Tests
   ↓
Regression Tests
   ↓
AI Tests
   ↓
Generate Reports
   ↓
Upload Artifacts
```

Workflow file:

```text
.github/workflows/playwright.yml
```

The CI environment uses Windows because the visual regression snapshots in this project are generated for the Windows environment.

---

# 🛠️ Technology Stack

| Technology | Purpose |
|---|---|
| Playwright | UI and API automation |
| TypeScript | Programming language |
| Node.js | Runtime environment |
| Chromium | Browser automation |
| JSON | Test data |
| Git | Version control |
| GitHub | Source code management |
| GitHub Actions | CI/CD |
| ESLint | Code quality |
| Prettier | Code formatting |

---

# 🎯 Framework Design Principles

## Maintainability

Locators and page-specific actions are kept inside Page Object classes.

## Reusability

Common actions, fixtures and utilities are reused across tests.

## Reliability

The framework prefers Playwright auto-waiting and web-first assertions instead of arbitrary waits.

Avoid unnecessary:

```typescript
await page.waitForTimeout();
```

## Readability

Test cases should describe business behavior clearly.

## Scalability

New pages, tests, API scenarios and utilities can be added without redesigning the entire framework.

---

# 📈 What This Project Demonstrates

This project demonstrates practical knowledge of:

### Playwright

- Browser automation
- Locators
- Assertions
- Fixtures
- Page Objects
- Screenshots
- Videos
- Traces
- Network interception
- API testing

### TypeScript

- Classes
- Types
- Interfaces
- Async/await
- Reusable functions
- Strong typing

### QA Automation

- Smoke testing
- Regression testing
- Negative testing
- Data-driven testing
- Visual testing
- API testing
- Test reporting
- Failure analysis

### CI/CD

- Git
- GitHub
- GitHub Actions
- Automated test execution
- Test artifacts

### AI-Assisted QA

- Failure analysis
- Locator recommendations
- Test data generation
- Test scenario generation

---

# 🔐 Environment Variables

Environment-specific configuration can be managed using environment variables.

A sample file is provided:

```text
.env.example
```

Never commit passwords, API keys, access tokens, or other secrets to GitHub.

---

# 🔮 Future Enhancements

Possible future improvements include:

- Advanced API schema validation
- Authentication/API token testing
- Database validation
- Allure reporting
- Docker execution
- Parallel execution optimization
- Cross-browser CI testing
- Test dashboards
- Test management integration
- Advanced AI failure analysis
- Automatic test generation from requirements

---

# 🌐 Application Under Test

## SauceDemo

The UI automation uses SauceDemo as the e-commerce application under test.

Main business flow:

```text
Login
  ↓
Products
  ↓
Product Details
  ↓
Cart
  ↓
Checkout
  ↓
Order Confirmation
```

---

# 🔌 API Application

The API automation uses JSONPlaceholder as an independent REST API testing target.

Main API flow:

```text
API Request
    ↓
REST Endpoint
    ↓
HTTP Response
    ↓
Status Validation
    ↓
Response Validation
```

---

# ⭐ Why I Built This Project

This project was created to demonstrate how a QA Automation Engineer can build a professional automation framework instead of simply writing individual automation scripts.

The framework combines:

```text
Playwright
+
TypeScript
+
Page Object Model
+
Fixtures
+
UI Automation
+
API Testing
+
Visual Testing
+
Network Mocking
+
AI-Assisted Testing
+
CI/CD
```

The main focus is on creating automation that is:

- Reusable
- Maintainable
- Reliable
- Readable
- Scalable
- CI/CD ready

---

# 👨‍💻 Author

## Sai Deepak

QA Automation Engineer

### GitHub

https://github.com/saideepakchittithula

### Project Repository

https://github.com/saideepakchittithula/AI-Playwright-ECommerce-Framework

---

# 📄 License

This project is created for learning, demonstration and portfolio purposes.
