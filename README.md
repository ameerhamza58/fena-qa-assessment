# FENA QA Automation Assessment

## Overview

This project demonstrates automated functional and responsive
testing of the FENA web platform using Playwright and TypeScript.

## Technologies

- Playwright Test
- TypeScript
- Node.js
- Git and GitHub
- GitHub Actions

## Automated Test Coverage

| Test Case | Testing Type | Result |
|---|---|---|
| Pricing page navigation | Functional | Pass |
| Login required-field validation | Negative | Pass |
| Mobile horizontal overflow | Responsive | Fail - Defect detected |

## Installation

```bash
npm ci
npx playwright install chromium
```

## Run Tests

```bash
npx playwright test tests/fena.spec.ts --project=chromium
```

## View Test Report

```bash
npx playwright show-report
```

## Observed Defect

The responsive test identifies horizontal document overflow
when the homepage is displayed at a 320 px configured viewport.

The test intentionally retains the expected behaviour assertion
so that the defect can be detected again during regression testing.

## Testing Scope

- Public website navigation
- Login form validation
- Mobile responsiveness

No real payments, account creation, or sales enquiry submissions
are performed by the automated tests.

## Author

Ameer Hamza

Software Engineering Graduate