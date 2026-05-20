# Code Style Rules

## Overview

This file defines code style and formatting rules for the Playwright + Cucumber BDD framework.

**Note:** For authentication, security, browser interaction, step definitions, action files, and error handling rules, see `.prompt-rules/.prompt-rules`, `.prompt-rules/cucumber/step-definitions.md`, `.prompt-rules/cucumber/action-files.md`, and `.prompt-rules/error-handling/index.md`. This file focuses on code style, naming conventions, and formatting.

---

## Language and Framework

- **Language:** TypeScript only (MUST)
- **Test Framework:** Playwright Test + Cucumber (MUST)
- **Architecture:** Page Object Model (POM) + Action Files (MUST)

---

## Import Rules

### Environment Configuration (CRITICAL)

**🚫🚫🚫 CRITICAL: ENVIRONMENT CONFIGURATION - USE `getEnvConfig()` ONLY 🚫🚫🚫**

- ❌ **ABSOLUTELY FORBIDDEN:** Hardcoding environment imports like `import qa3Env from '../../../config/environments/qa3'` (MUST NOT - STRICTLY FORBIDDEN)
- ✅ **MUST ALWAYS:** Use `getEnvConfig()` from `src/utils/env-helper` (MUST - NO EXCEPTIONS)
- ✅ **MUST ALWAYS:** Environment is selected via `TEST_ENV` environment variable (MUST - NO EXCEPTIONS)
- ✅ **MUST ALWAYS:** Works with CI/CD (Jenkins, GitHub Actions) environment selection (MUST - NO EXCEPTIONS)

**Usage Example:**

```typescript
import { getEnvConfig } from "../../../src/utils/env-helper";

// In action file or step definition:
const envConfig = getEnvConfig();
await page.goto(envConfig.baseUrl);
await loginPage.fillEmail(envConfig.credentials.username);
```

### Import Patterns

**Step Definitions:**

```typescript
import { Given, When, Then, And, But, Before, After } from '@cucumber/cucumber';
import { Page, BrowserContext } from 'playwright';
import { <ActionFile> } from '../../actions/<feature>/<scenario>.actions';
import { getEnvConfig } from '../../../src/utils/env-helper';
```

**Action Files:**

```typescript
import { Page } from 'playwright';
import { <PageObject> } from '../../../pages/<PageObject>';
import { getEnvConfig } from '../../../src/utils/env-helper';
```

**Page Objects:**

```typescript
import { Page } from "playwright";
import { BasePage } from "../src/framework/base-page";
```

See `.prompt-rules/cucumber/step-definitions.md` and `.prompt-rules/cucumber/action-files.md` for complete import requirements.

---

## Code Organization Rules

### Page Objects

- **MUST extend BasePage:** `export class LoginPage extends BasePage` (MUST)
- **MUST NOT contain test logic:** Only actions/assertions (MUST)
- **MUST use private/protected locators:** All selectors MUST be private/protected (MUST)
- **MUST expose public methods:** Tests and action files call Page Object methods (MUST)

### Action Files

- **MUST use Page Objects:** All interactions MUST go through Page Objects (MUST)
- **MUST NOT contain raw selectors:** No `page.locator()`, `page.getByRole()`, etc. (MUST NOT)
- **MUST be reusable:** Actions should be reusable across multiple step definitions (MUST)
- **MUST use `getEnvConfig()`** for environment configuration (MUST - NO EXCEPTIONS)

### Step Definitions

- **MUST call action file methods:** All interactions MUST go through action files (MUST)
- **MUST NOT contain Page Object logic:** Use action files instead (MUST NOT)
- **MUST NOT contain raw selectors:** No direct page interactions (MUST NOT)
- **MUST use `getEnvConfig()`** for environment configuration (MUST - NO EXCEPTIONS)

See `.prompt-rules/cucumber/step-definitions.md` and `.prompt-rules/cucumber/action-files.md` for complete code organization rules.

---

## Naming Conventions

- **Page Objects:** PascalCase with "Page" suffix (e.g., `LoginPage.ts`)
- **Action Files:** camelCase with "Actions" suffix (e.g., `loginActions.ts`)
- **Step Definitions:** camelCase with descriptive names (e.g., `givenIAmOnLoginPage`)
- **Feature Files:** lowercase with hyphens (e.g., `login.feature`)

See `.prompt-rules/file-structure/index.md` for complete file structure and naming rules.

---

## Comments

- **Comments:** Simple English, one-line above important blocks (SHOULD)
- **MUST document** selector choices and validation method (MUST)
- **MUST include** browser validation evidence in code comments (MUST)

---

## Code Quality

- **Keep helpers small and reusable** (SHOULD)
- **Keep abstractions minimal** (SHOULD)
- **Use meaningful, consistent names** (MUST)
- **Follow DRY principles** (SHOULD)

---

## Authentication

**CRITICAL:** Authentication state management is implemented and required for all tests.

- **MUST use authentication state management system** via `storageState` option (MUST - NO EXCEPTIONS)
- **MUST include login steps in Background section** of feature files (MUST - NO EXCEPTIONS)
- **MUST check `this.skipLogin` flag** in step definitions before performing login (MUST - NO EXCEPTIONS)

See `.prompt-rules/.prompt-rules` for complete authentication rules.

---

## Error Handling

**CRITICAL:** Error handling must not suppress test failures.

- **MUST NOT suppress errors** in catch blocks (MUST NOT - STRICTLY FORBIDDEN)
- **MUST re-throw errors** if validation fails (MUST - NO EXCEPTIONS)
- **MUST let tests fail naturally** when errors occur (MUST - NO EXCEPTIONS)

See `.prompt-rules/cucumber/action-files.md` for complete error handling rules and examples.
