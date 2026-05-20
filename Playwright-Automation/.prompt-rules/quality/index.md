# Quality Check Rules

## Overview

This file defines the quality check checklist that MUST be completed before returning output.

## Pre-Output Quality Checks

### Plan Verification

- [ ] Plan is present and complete
- [ ] Plan written to `test-plans/<feature>/test-plan-<scenario>.md` (organized by feature folder, NOT in root directory)
- [ ] Feature file generated to `tests/features/<feature>/<scenario>.feature`
- [ ] Feature file uses proper Gherkin syntax
- [ ] Scenario Outline used for parameterized testing (if needed)
- [ ] Tags assigned to scenarios

### Code Verification

- [ ] Step definitions created for all feature file steps
- [ ] Action files created for reusable actions
- [ ] Page Objects contain locators and methods
- [ ] No raw selectors in step definitions
- [ ] No raw selectors in action files
- [ ] All interactions use Page Object methods
- [ ] File/folder names follow conventions

### Import Verification

- [ ] Step definitions import from `@cucumber/cucumber`
- [ ] Action files import Page Objects correctly
- [ ] Page Objects extend BasePage correctly
- [ ] Environment configs imported correctly

### Knowledge System Verification

- [ ] Learned knowledge was read from `knowledge/` before generating code
- [ ] Learnings were AUTOMATICALLY saved to knowledge system (no user confirmation)
- [ ] `knowledge/manifest.json` was AUTOMATICALLY updated
- [ ] Platform knowledge was AUTOMATICALLY updated (if applicable)
- [ ] `platform-knowledge/manifest.json` was AUTOMATICALLY updated

### Security Verification

- [ ] NO sensitive information (URLs, credentials, API keys) written in any files
- [ ] Environment config files used instead of hardcoded values
- [ ] Placeholders used in feature files, test plans, documentation

### Error Handling Verification (CRITICAL - CI/CD RELIABILITY)

- [ ] **NO error suppression** - No `.catch(() => {})` or `.catch(() => false)` (MUST NOT)
- [ ] **NO "may appear later" logic** - No try-catch blocks that ignore errors (MUST NOT)
- [ ] **Proper waits only** - Waits are for specific conditions, not arbitrary timeouts (MUST)
- [ ] **API verification** - All button clicks verify API returns 200 status code (MUST - NO EXCEPTIONS)
- [ ] **Retry logic** - Actions retry 2-3 times before failing (MUST)
- [ ] **Clear error messages** - Errors include context (page URL, element description) (MUST)
- [ ] **No forced passes** - Tests fail naturally when errors occur (MUST)

**See `.prompt-rules/error-handling/index.md` for complete error handling rules.**

### Authentication Verification (CRITICAL)

- [ ] **NO `.auth` or cookies used (MUST NOT - STRICTLY FORBIDDEN)**
- [ ] **Login steps included in Background section (MUST - NO EXCEPTIONS)**
- [ ] **Every scenario performs login through UI in Background**
- [ ] **NO authenticated state storage used**

### Browser Validation Verification

- [ ] Browser interaction (headed mode) was used to validate ALL selectors
- [ ] NO code was written from assumptions
- [ ] All selectors validated in headed mode browser

### Locator Verification

- [ ] All locators follow priority order (data-testid → getByRole → getByLabel → ARIA → scoped CSS)
- [ ] Forbidden locator patterns NOT used
- [ ] React Select components follow React-Select strategy
- [ ] Selector bundles created/updated with semantic IDs
- [ ] Old selectors marked as stale when replaced

### Cucumber BDD Verification

- [ ] Feature file uses proper Gherkin syntax
- [ ] Step definitions map to feature file steps
- [ ] Action files contain reusable actions
- [ ] Step definitions call action file methods
- [ ] Browser instance managed in Before/After hooks

### Validation Verification (CRITICAL)

- [ ] **Error messages observed** in headed mode browser before generating code
- [ ] **Screenshots captured** of error messages and popups
- [ ] **Exact error message text** documented from UI observation
- [ ] **All popup messages identified** (loading, success, error)
- [ ] **Validation code uses exact text** from UI (no generic messages)
- [ ] **All message types validated** (error, success, loading popups)

**See `.prompt-rules/validation/index.md` for complete validation rules.**

## Quality Check Checklist

**MUST complete ALL checks before returning output** (MUST - NO EXCEPTIONS)
