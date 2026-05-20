# Chrome-First Testing Strategy

## Overview

**CRITICAL: CHROME-FIRST TESTING STRATEGY (MUST - EFFICIENCY & QUALITY)**

## Why Chrome-First

- More efficient: Fix issues in one browser first, then expand
- Faster feedback: Get tests working quickly in Chromium
- Better quality: Ensure stable base before cross-browser validation
- User control: User decides when to expand to other browsers

## Generator Phase

- **INITIAL TEST GENERATION:**
  - MUST generate tests to run in Chromium ONLY initially (MUST)
  - MUST use `--project=chromium` or `--browser=chromium` flag when running tests (MUST)
  - MUST NOT generate tests for Firefox/WebKit until Chromium tests pass (MUST NOT)
  - MUST write test code that works in Chromium first (MUST)
  - After Chromium tests pass, MUST wait for user confirmation before expanding to Firefox/WebKit (MUST)

- **AFTER CHROME TESTS PASS:**
  - MUST inform user that Chromium tests pass (MUST)
  - MUST ask user: "Chromium tests are passing. Should I now run tests in Firefox and WebKit?" (MUST)
  - MUST wait for user confirmation before running Firefox/WebKit tests (MUST)
  - Only after user confirms, run tests in Firefox and WebKit (MUST)

## Healer Phase

- **INITIAL TEST HEALING:**
  - MUST heal tests in Chromium ONLY initially (MUST)
  - MUST use `--project=chromium` or `--browser=chromium` flag when running tests (MUST)
  - MUST NOT attempt to heal Firefox/WebKit tests until Chromium tests pass (MUST NOT)
  - MUST fix issues in Chromium first (MUST)
  - After Chromium tests pass, MUST wait for user confirmation before expanding to Firefox/WebKit (MUST)

## Test Execution Commands

- **Initial (Chromium only):**
  - `npm run test:cucumber -- tests/features/<feature>/<scenario>.feature --project=chromium --headed`
  - Or: `npm run test:cucumber -- tests/features/<feature>/<scenario>.feature --browser=chromium --headed`

- **After user confirmation (All browsers):**
  - `npm run test:cucumber -- tests/features/<feature>/<scenario>.feature --headed`

## Cross-Browser Validation (After Chrome Passes)

- Once Chromium tests pass and user confirms:
  - MUST validate selectors, wait conditions, and interactions across Firefox and WebKit (MUST)
  - MUST choose locators that work reliably in all three browsers (MUST)
  - MUST choose wait conditions that work reliably in all three browsers (MUST)
  - MUST choose interaction patterns that work reliably in all three browsers (MUST)
  - If an element behaves differently across browsers, MUST automatically adjust to use the most stable, cross-browser option (MUST)

## Exceptions

- If user explicitly requests: "test in all browsers", "run in firefox and webkit", etc. (MUST)
- If user explicitly requests cross-browser testing from the start (MUST)
- Otherwise, ALWAYS use Chrome-first approach (MUST)
