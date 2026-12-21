# Playwright Automation Framework

## Overview

This project is an end-to-end test automation framework developed using **Playwright with TypeScript**.

It follows the Page Object Model (POM) design pattern and supports multiple test environments and cross-browser testing.

## Tech Stack

- **Automation Tool:** Playwright
- **Programming Language:** TypeScript
- **Test Runner:** Playwright Test
- **Design Pattern:** Page Object Model (POM)
- **Environment Management:** dotenv
- **Cross-platform Environment Variables:** cross-env
- **Browsers:** Chromium, Firefox, WebKit
- **Package Manager:** npm

## Project Structure

```text
checkmcp/
│
├── env/
│   ├── .env.local
│   ├── .env.staging
│   └── .env.example
│
├── pages/
│   └── login.page.ts
│
├── tests/
│   └── admin-login.spec.ts
│
├── test-results/
├── playwright-report/
│
├── .gitignore
├── package.json
├── package-lock.json
├── playwright.config.ts
└── README.md
```

## Prerequisites

Make sure the following are installed:

- Node.js
- npm
- Git

## Installation

Clone the repository:

```bash
git clone <repository-url>
```

Navigate to the project directory:

```bash
cd checkmcp
```

Install dependencies:

```bash
npm install
```

Install Playwright browsers:

```bash
npx playwright install
```

## Environment Configuration

This framework supports multiple environments, such as Local and Staging.

Environment variables are managed using `dotenv` and `cross-env`.

### Environment Files

Create the following files inside the `env` directory:

- `.env.local`
- `.env.staging`

Use `.env.example` as a reference for the required environment variables.

Example:

```env
BASE_URL=
ADMIN_EMAIL=
ADMIN_PASSWORD=
```

Add the appropriate values to your local environment files.

**Note:** Actual environment files containing credentials are excluded from Git using `.gitignore`.

## Running Tests

### Run tests in Local environment

```bash
npm run test:local
```

### Run tests in Staging environment

```bash
npm run test:staging
```

### Run tests on a specific browser

Staging - Chromium:

```bash
npm run test:staging -- --project=chromium
```

Staging - Firefox:

```bash
npm run test:staging -- --project=firefox
```

Staging - WebKit:

```bash
npm run test:staging -- --project=webkit
```

### Run tests in headed mode

```bash
npm run test:staging -- --headed
```

### Run tests in UI mode

```bash
npm run test:staging -- --ui
```

## Page Object Model (POM)

This framework follows the Page Object Model design pattern.

Page locators and reusable page actions are maintained separately from test files.

Example:

- `pages/login.page.ts` – Contains login page locators and login functionality.
- `tests/admin-login.spec.ts` – Contains admin login test scenarios and assertions.

This approach improves code reusability, maintainability, and readability.

## Cross-Browser Testing

The framework supports the following browsers:

- Chromium
- Firefox
- WebKit

Tests can be executed across all configured browsers or against an individual browser using the `--project` option.

## Test Reports

After test execution, generate and view the HTML report:

```bash
npx playwright show-report
```

The report provides test execution details, including passed tests, failed tests, execution time, and error information.

## Git Ignore

Sensitive environment files and generated test artifacts are excluded from Git.

Example `.gitignore`:

```gitignore
env/*
!env/.env.example

node_modules/
test-results/
playwright-report/
playwright/.cache/
```

## Best Practices

- Follow the Page Object Model design pattern.
- Keep environment-specific configurations separate.
- Never commit passwords, API keys, or sensitive credentials.
- Use reusable methods for common actions.
- Maintain independent and reliable test cases.
- Use cross-browser testing to improve browser compatibility.
- Review HTML reports to investigate test failures.

## Author

QA Automation Engineer

**Technologies:** Playwright | TypeScript | Selenium | Java
