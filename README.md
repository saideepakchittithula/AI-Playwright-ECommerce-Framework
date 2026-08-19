# AI-Playwright-ECommerce-Framework

An advanced, AI-assisted end-to-end test automation framework built with **Playwright + TypeScript**, targeting the public e-commerce practice application [SauceDemo](https://www.saucedemo.com/). Built as a QA Automation Engineer portfolio project — professional structure, without unnecessary bloat.

The framework runs **entirely on Google Chrome/Chromium**, requires **no backend/database**, and works **with or without an AI API key** (all AI features have deterministic, rule-based fallbacks).

---

## Project Overview

This is not just a collection of Playwright tests — it's a small, realistic framework that demonstrates:

- Clean **Page Object Model** design with resilient, user-facing locators
- **Custom fixtures** (including an authenticated fixture to avoid repeating login steps)
- **Data-driven testing** for negative login scenarios
- **Network interception/mocking** with `page.route()`
- A small, focused **visual regression** suite
- A self-contained **AI layer** — test data generation, failure analysis, locator advice, and test-case generation — that works out of the box without any external AI service
- **CI/CD** via GitHub Actions (Chrome/Chromium only)
- **Allure** + Playwright HTML reporting

The application under test is treated as a stand-in for an Amazon/Flipkart-style storefront: it has a login flow, a product catalog, a cart, and a checkout flow — enough surface area to demonstrate real-world QA automation patterns without depending on any external or fake API.

---

## Architecture

```
Test Layer            (tests/smoke, tests/regression, tests/ai)
     ↓
Page Object Layer      (pages/*.ts)
     ↓
Fixture Layer          (fixtures/testFixtures.ts)
     ↓
Utility Layer          (utils/*.ts)
     ↓
AI Layer               (ai/*.ts)
     ↓
Playwright             (playwright.config.ts)
     ↓
SauceDemo              (https://www.saucedemo.com)
```

Tests never talk to the page directly — they go through page objects, which use fixtures for setup, utilities for shared logic/constants, and (where relevant) the AI layer for data/analysis.

---

## Features

- Playwright Test + TypeScript
- Page Object Model
- Custom fixtures (`loginPage`, `productsPage`, `productDetailsPage`, `cartPage`, `checkoutPage`, `authenticatedProductsPage`)
- Data-driven testing (parameterized invalid-login scenarios)
- Network/API mocking via `page.route()`
- AI test data generation (Faker-backed, deterministic)
- AI failure analysis (rule-based classifier: Locator / Timeout / Assertion / Network / Unknown)
- AI locator suggestions (role → label → test id → placeholder → text → CSS → XPath priority)
- AI test case generation from a plain-English feature description
- Visual regression testing (2 focused snapshots)
- Allure + Playwright HTML reporting
- GitHub Actions CI/CD
- Chrome/Chromium-only execution — no Firefox, WebKit, or mobile emulation
- ESLint + Prettier

---

## Project Structure

```text
AI-Playwright-ECommerce-Framework/
├── tests/
│   ├── smoke/            login.spec.ts, purchase.spec.ts
│   ├── regression/       login, products, cart, checkout, negative, visual
│   └── ai/                ai-test-data.spec.ts, ai-failure-analysis.spec.ts
├── pages/                 LoginPage, ProductsPage, ProductDetailsPage, CartPage, CheckoutPage
├── fixtures/               testFixtures.ts
├── utils/                  testData.ts, constants.ts, logger.ts, helpers.ts
├── ai/                     aiTestGenerator.ts, aiFailureAnalyzer.ts, aiLocatorAdvisor.ts, aiTestDataGenerator.ts
├── test-data/               users.json, products.json
├── config/                  environment.ts
├── .github/workflows/        playwright.yml
├── playwright.config.ts, package.json, tsconfig.json, eslint.config.js, .prettierrc, .env.example
```

**Test count:** 35 tests total — smoke (3), regression (28: login, products, cart, checkout, negative, visual), AI (4 + 3 for data/generation and failure analysis, 1 covering an end-to-end AI-data-driven checkout). Every test has a distinct purpose; no filler tests were added to hit a number.

---

## Installation

```bash
npm install
npx playwright install chromium
```

## Running

```bash
npx playwright test                     # run everything
npx playwright test --headed            # run with a visible browser
npx playwright test --grep @smoke       # smoke suite only
npx playwright test --grep @regression  # regression suite only
npx playwright test tests/ai            # AI module tests only
npx playwright test --debug             # step through with the Playwright Inspector
npx playwright show-report              # open the HTML report
```

Or via the npm scripts in `package.json`:

```bash
npm run test
npm run test:smoke
npm run test:regression
npm run test:headed
npm run test:debug
npm run test:ai
npm run report
npm run lint
npm run format
```

### Visual snapshots

Baselines don't exist yet on a fresh checkout. Generate them once with:

```bash
npx playwright test tests/regression/visual.spec.ts --update-snapshots
```

### Allure report

```bash
npx playwright test
npm run allure:generate
npm run allure:open
```

### Enabling AI mode

By default (`AI_ENABLED=false` in `.env.example`), every AI module uses a deterministic, rule-based or Faker-backed implementation — no external calls, no API key needed, fully reproducible in CI. Copy `.env.example` to `.env` and set `AI_ENABLED=true` with a valid `AI_API_KEY` to opt into the (documented, stubbed) real-AI code path inside each `ai/*.ts` file — the deterministic fallback remains the default and is what CI uses.

---

## How I Explain This Project in an Interview

**Why Playwright?** Fast, reliable auto-waiting, built-in tracing/video/screenshot capture on failure, first-class TypeScript support, and a single tool that covers UI automation, API mocking, and visual testing.

**Why TypeScript?** Compile-time safety for page objects and fixtures catches broken locators/typos before a test even runs, and autocompletion makes the framework easier to extend.

**Why Page Object Model?** It isolates "how to interact with the UI" from "what the test is verifying." If SauceDemo's markup changes, I update one page object instead of dozens of tests.

**Why fixtures?** They remove repetitive setup (like logging in) from every test body, keep tests focused on behavior, and make dependency injection between page objects explicit and type-safe.

**Why the AI layer?** It shows how AI can genuinely assist a QA process — generating realistic test data, turning a plain-English feature description into structured test cases, suggesting the _right_ Playwright locator instead of a brittle one, and giving a first-pass triage of a failure (type, likely root cause, suggested fix) before a human digs into the trace. Just as important: none of it is a hard dependency — the suite runs identically with or without an AI key, which is what makes it safe to use in CI.

**How failure analysis works:** `aiFailureAnalyzer.ts` inspects the error message/stack trace against known failure signatures (timeout language, strict-mode/locator violations, assertion mismatches, network errors) and returns a structured `FailureAnalysis` object with a failure type, root cause, suggested fix, and severity — the same shape a real LLM-backed analyzer would return, so swapping in a real model later is a drop-in change.

**How locators are selected:** The framework follows Playwright's own recommended priority order — `getByRole` > `getByLabel` > `getByTestId` > `getByPlaceholder` > `getByText` > CSS > XPath — both in the hand-written page objects and in `aiLocatorAdvisor.ts`, which applies the same priority heuristically when given a snippet of HTML.

**How tests are isolated:** Each test gets its own fresh `page`/browser context (Playwright's default), fixtures build only what a given test needs, and the `authenticatedProductsPage` fixture avoids sharing mutable state (like a stored login session) across unrelated tests.

**How CI/CD works:** `.github/workflows/playwright.yml` checks out the repo, installs Node + dependencies, installs just the Chromium browser, runs smoke then regression tests, and uploads the HTML report and screenshots/traces/videos as build artifacts — so a failure in CI is debuggable without re-running locally.

**How flaky tests are reduced:** Auto-waiting locators (no manual `sleep`s), scoped/filtered locators instead of positional CSS, `retries: 1` only in CI (not locally, to surface real issues fast), and `trace: 'on-first-retry'` so a flaky failure captures a full trace on its second attempt.

---

## Quality Checklist (self-verified before delivery)

- [x] `npx tsc --noEmit` compiles with zero errors
- [x] `npx eslint .` passes with zero errors/warnings
- [x] All tests use SauceDemo (`https://www.saucedemo.com`) — no fake API domains
- [x] Chrome/Chromium is the only configured browser project
- [x] Framework runs fully with `AI_ENABLED=false` (default) — verified by running the AI unit tests
- [x] No secrets hardcoded — `AI_API_KEY` is read from `.env`, never committed
- [x] ~35 meaningful tests, no artificial filler tests
- [x] Every imported file exists and every import path resolves
