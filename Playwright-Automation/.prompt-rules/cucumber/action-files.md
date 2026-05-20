# Action File Rules

## Overview

Action files contain reusable actions that step definitions call. They use Page Objects for all interactions and are generated during the Generator phase.

**Note:** For authentication, security, browser interaction, and Allure reporting rules, see `.prompt-rules/.prompt-rules` and `.prompt-rules/workflow/index.md`. This file focuses on action file structure and implementation.

---

## File Location and Naming

- **Location:** `tests/actions/<feature>/<scenario>.actions.ts`
- **Naming:** lowercase with hyphens, `.actions.ts` suffix (e.g., `login.actions.ts`)
- **Common actions:** `tests/actions/common/<category>.actions.ts`
- **MUST create folder structure** if it doesn't exist (MUST)

See `.prompt-rules/file-structure/index.md` for complete file structure rules.

---

## Action File Structure

```typescript
import { Page } from "playwright";
import { LoginPage } from "../../../pages/auth/LoginPage";
import { getEnvConfig } from "../../../src/utils/env-helper";

export class LoginActions {
  private page: Page;
  private loginPage: LoginPage;

  constructor(page: Page) {
    this.page = page;
    this.loginPage = new LoginPage(page);
  }

  async navigateToLoginPage(): Promise<void> {
    const envConfig = getEnvConfig();
    await this.loginPage.navigateToLoginPage(envConfig.baseUrl);
  }

  async fillEmail(email: string): Promise<void> {
    await this.loginPage.fillEmail(email);
  }

  async fillPassword(password: string): Promise<void> {
    await this.loginPage.fillPassword(password);
  }

  async clickSignIn(): Promise<void> {
    await this.loginPage.clickSignIn();
  }
}
```

---

## Action File Rules

### MUST Rules

- **MUST use Page Objects** for all interactions (MUST - NO EXCEPTIONS)
- **MUST NOT contain raw selectors** (MUST NOT - STRICTLY FORBIDDEN)
- **MUST accept Page instance** in constructor (MUST)
- **MUST create Page Object instance** in constructor (MUST)
- **MUST be reusable** across multiple step definitions (MUST)
- **MUST use `getEnvConfig()`** for environment configuration (MUST - NO EXCEPTIONS)

### Action Method Rules

- **MUST be async methods** (MUST)
- **MUST have descriptive names** (MUST)
- **MUST perform single actions** (MUST - one action per method)
- **MUST use Page Object methods** (MUST)

---

## Action File Organization

### Common Actions

- **MUST place common actions** in `tests/actions/common/` (MUST)
- **MUST reuse common actions** across features (MUST)

Example: `tests/actions/common/navigation.actions.ts`

### Feature-Specific Actions

- **MUST place feature-specific actions** in `tests/actions/<feature>/` (MUST)
- **MUST organize by feature** (MUST)

---

## Action File Patterns

### Navigation Actions

```typescript
export class NavigationActions {
  private page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async navigateTo(url: string): Promise<void> {
    await this.page.goto(url, {
      waitUntil: "domcontentloaded",
      timeout: 30000,
    });
  }
}
```

### Form Interaction Actions

```typescript
export class LoginActions {
  private loginPage: LoginPage;

  constructor(page: Page) {
    this.loginPage = new LoginPage(page);
  }

  async fillCredentials(email: string, password: string): Promise<void> {
    await this.loginPage.fillEmail(email);
    await this.loginPage.fillPassword(password);
  }

  async login(email: string, password: string): Promise<void> {
    await this.fillCredentials(email, password);
    await this.loginPage.clickSignIn();
  }
}
```

### Assertion Actions

```typescript
import { expect } from "@playwright/test";

export class AssertionActions {
  private page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async verifyTextVisible(text: string): Promise<void> {
    const locator = this.page.getByText(text);
    await expect(locator).toBeVisible();
  }
}
```

---

## Integration with Page Objects

- **MUST use Page Objects** for all element interactions (MUST)
- **MUST NOT access `page.locator()` directly** (MUST NOT)
- **MUST use Page Object methods** (MUST)

---

## Error Handling

- **MUST handle errors gracefully** (MUST)
- **MUST provide clear error messages** (MUST)
- **MUST use try-catch blocks** for error handling (MUST)
- **MUST NOT suppress test failures** in catch blocks (MUST NOT - STRICTLY FORBIDDEN)
- **MUST throw errors** if expected validations fail (MUST - NO EXCEPTIONS)
- **MUST NOT catch and suppress** validation errors (MUST NOT - STRICTLY FORBIDDEN)

**CRITICAL:** Catch blocks should be used for handling specific cases (e.g., cleanup, logging), but they MUST NOT suppress test failures. If an expected error message doesn't appear, the test MUST fail by throwing an error.

**Example - CORRECT (Test fails if validation fails):**

```typescript
async verifyErrorMessageDisplayed(expectedMessage: string): Promise<void> {
  try {
    const errorElement = await this.page.locator(".error-message").first();
    const actualMessage = await errorElement.textContent();

    if (actualMessage !== expectedMessage) {
      // Log validation BEFORE throwing error
      logErrorValidation(/* ... */);
      throw new Error(`Expected error message "${expectedMessage}" but got "${actualMessage}"`);
    }

    // Log successful validation
    logErrorValidation(/* ... */);
  } catch (error) {
    // Handle cleanup or additional logging, but RE-THROW the error
    // DO NOT suppress the error - test must fail
    throw error;
  }
}
```

**Example - INCORRECT (Test failure suppressed):**

```typescript
async verifyErrorMessageDisplayed(expectedMessage: string): Promise<void> {
  try {
    const errorElement = await this.page.locator(".error-message").first();
    const actualMessage = await errorElement.textContent();

    if (actualMessage !== expectedMessage) {
      throw new Error(`Expected error message "${expectedMessage}" but got "${actualMessage}"`);
    }
  } catch (error) {
    // ❌ WRONG: Suppressing error - test will pass even if validation fails
    console.log("Error occurred but test continues");
    // Missing: throw error;
  }
}
```

---

## Allure Reporting Integration

**Allure is fully integrated and initialized automatically in hooks:**

- Artifacts are attached automatically (screenshots, videos, traces, logs on failure)
- Performance metrics are tracked automatically
- Use Allure helper functions for key actions (recommended)

**Allure Helper Functions Available:**

- `attachScreenshot(page, name)` - Attach screenshot at key steps
- `addStep(name, status)` - Add custom step for complex actions
- `addDescription(text, type)` - Add description for complex scenarios
- `addLink(url, name, type)` - Add links to requirements/bugs
- `addParameter(name, value)` - Add test data parameters

**When to Use Allure in Action Files:**

1. **After Important Actions** - Attach screenshots
2. **For Validation Actions** - Attach screenshots
3. **For Complex Actions** - Add custom steps

See `.prompt-rules/workflow/index.md` for complete Allure reporting rules.

---

## Validation Logging Integration (CRITICAL)

**🚫🚫🚫 CRITICAL: VALIDATION LOGGING IS IMPLEMENTED - USE IT IN ACTION FILES 🚫🚫🚫**

**Validation logging is fully integrated into the framework. When generating action files, MUST use validation logging:**

### When to Use Validation Logging

**MUST use validation logging functions in action files when:**

1. **Verifying Error Messages** (MUST - NO EXCEPTIONS):
   - When checking validation error messages
   - When checking form field errors
   - When checking API error messages
   - Use: `logErrorValidation()` from `src/utils/validation-logger.ts`

2. **Verifying Popup Messages** (MUST - NO EXCEPTIONS):
   - When checking success popups
   - When checking error popups
   - When checking warning messages
   - Use: `logPopupValidation()` from `src/utils/validation-logger.ts`

3. **Verifying Status/State** (MUST - NO EXCEPTIONS):
   - When checking if form submission succeeded/failed
   - When checking navigation status
   - When checking element states
   - Use: `logStatusValidation()` from `src/utils/validation-logger.ts`

4. **Verifying Values** (SHOULD - Recommended):
   - When verifying text content matches expected
   - When verifying attribute values
   - Use: `logValueValidation()` from `src/utils/validation-logger.ts`

### Validation Logging Functions Available

**Import from `src/utils/validation-logger.ts`:**

```typescript
import {
  logErrorValidation, // Log error message validations
  logPopupValidation, // Log popup message validations
  logValueValidation, // Log value assertions
  logStatusValidation, // Log status/state validations
} from "../../../src/utils/validation-logger";
```

### Code Generation Examples with Validation Logging

**Example 1: Log Error Message Validation**

```typescript
import { logErrorValidation } from "../../../src/utils/validation-logger";

async verifyErrorMessageDisplayedForInvalidEmail(): Promise<void> {
  const errorMessage = this.page.locator("text=/Please enter a valid email/i");
  const errorCount = await errorMessage.count();

  if (errorCount === 0) {
    logErrorValidation(
      "Invalid email error message validation",
      "text=/Please enter a valid email/i",
      "Please enter a valid email",
      "Not found",
      "failed",
      this.page.url()
    );
    throw new Error("Error message not found");
  }

  const errorText = (await errorMessage.first().textContent()) || "";

  // Log successful validation
  logErrorValidation(
    "Invalid email error message validation",
    "text=/Please enter a valid email/i",
    "Please enter a valid email",
    errorText,
    "passed",
    this.page.url()
  );
}
```

**Example 2: Log Popup Message Validation**

```typescript
import { logPopupValidation } from "../../../src/utils/validation-logger";

async verifyCreateUserSuccessPopup(expectedMessage: string): Promise<void> {
  const popupMessage = await this.getPopupMessage();

  if (!popupMessage) {
    logPopupValidation(
      "Create user success popup",
      expectedMessage,
      "Not found",
      "failed",
      this.page.url()
    );
    throw new Error("Popup not found");
  }

  // Log successful validation
  logPopupValidation(
    "Create user success popup",
    expectedMessage,
    popupMessage,
    "passed",
    this.page.url()
  );
}
```

**Example 3: Log Status Validation**

```typescript
import { logStatusValidation } from "../../../src/utils/validation-logger";

async verifyUserCreatedSuccessfully(): Promise<void> {
  const currentUrl = this.page.url();
  const navigatedAway = !currentUrl.includes("/people/newperson");

  if (!navigatedAway) {
    logStatusValidation(
      "User creation status",
      "page.url()",
      "User created successfully (navigated away from form)",
      "Still on form page - no navigation occurred",
      "failed",
      currentUrl
    );
    throw new Error("User creation failed");
  }

  // Log successful validation
  logStatusValidation(
    "User creation status",
    "page.url()",
    "User created successfully (navigated away from form)",
    `Navigated to: ${currentUrl}`,
    "passed",
    currentUrl
  );
}
```

### Validation Logging Rules

- ✅ **MUST log validation BEFORE throwing error** (MUST - NO EXCEPTIONS)
- ✅ **MUST log both success and failure cases** (MUST - NO EXCEPTIONS)
- ✅ **MUST include page URL in log** (MUST - NO EXCEPTIONS)
- ✅ **MUST use exact error messages from discovery** (MUST - NO EXCEPTIONS)
- ❌ **MUST NOT log in catch blocks** (MUST NOT - STRICTLY FORBIDDEN)
- ❌ **MUST NOT suppress errors** - tests must FAIL if validation fails (MUST NOT - STRICTLY FORBIDDEN)

### Violation Consequences

- Not using validation logging in action files = INVALID (must add logging)
- Logging in catch blocks = INVALID (must log before throwing error)
- Not logging both success and failure cases = INVALID (must log both)

See `.prompt-rules/generator/index.md` for complete validation logging rules.

---

## Validation Checklist

**🚫🚫🚫 CRITICAL: VALIDATION CHECKLIST TODOS MUST BE CREATED AND FOLLOWED STRICTLY IN ORDER 🚫🚫🚫**

**MANDATORY WORKFLOW (MUST - NO EXCEPTIONS):**

1. **MUST create TODOs FIRST** for all validation checklist items before finalizing action files (MUST - NO EXCEPTIONS)
   - Create TODOs using `todo_write` tool
   - Create one TODO for each checklist item below
   - Organize TODOs in the exact order listed

2. **MUST follow TODOs in strict sequential order** (MUST - NO EXCEPTIONS)
   - **MUST NOT skip any checklist item** (MUST NOT - FORBIDDEN)
   - **MUST NOT move to next TODO until current TODO is completed** (MUST - NO EXCEPTIONS)
   - **MUST mark TODO as completed** before moving to next (MUST - NO EXCEPTIONS)
   - **MUST NOT break the order** (MUST NOT - FORBIDDEN)
   - **MUST verify each item one by one** (MUST - NO EXCEPTIONS)

3. **MUST NOT finalize action files** until all validation TODOs are completed (MUST NOT - FORBIDDEN)

**Validation Checklist Items (MUST create TODOs for each):**

1. [ ] All actions use Page Objects
2. [ ] No raw selectors in action files
3. [ ] Page instance passed to constructor
4. [ ] Page Object instance created in constructor
5. [ ] Methods are async
6. [ ] Methods have descriptive names
7. [ ] Methods perform single actions (one action per method)
8. [ ] `getEnvConfig()` used for environment configuration (MUST - NO EXCEPTIONS)
9. [ ] Error handling implemented with try-catch blocks
10. [ ] Catch blocks do NOT suppress test failures (MUST - NO EXCEPTIONS)
11. [ ] Errors are re-thrown in catch blocks if validation fails (MUST - NO EXCEPTIONS)
12. [ ] Validation logging used for all validations (MUST - NO EXCEPTIONS)
13. [ ] Error message validations logged (MUST - NO EXCEPTIONS)
14. [ ] Popup message validations logged (MUST - NO EXCEPTIONS)
15. [ ] Status validations logged (MUST - NO EXCEPTIONS)
16. [ ] Validation logged BEFORE throwing error (MUST - NO EXCEPTIONS)
17. [ ] Both success and failure cases logged (MUST - NO EXCEPTIONS)
18. [ ] Page URL included in validation logs (MUST - NO EXCEPTIONS)
19. [ ] Allure helper functions used where appropriate (SHOULD - Recommended)
20. [ ] Screenshots attached at key validation points (SHOULD - Recommended)

**VIOLATION CONSEQUENCES:**

- Finalizing action files without creating validation TODOs = INVALID (must create TODOs first)
- Skipping validation checklist items = INVALID (must complete all items)
- Breaking validation order = INVALID (must follow sequentially)
- Moving to next item before completing current = INVALID (must mark complete first)
- Not using validation logging = INVALID (must add logging)
- Not using `getEnvConfig()` = INVALID (must use helper function)
- Using raw selectors = INVALID (must use Page Objects)
- Suppressing test failures in catch blocks = INVALID (must re-throw errors)
- Not re-throwing errors in catch blocks = INVALID (test must fail if validation fails)

See `.prompt-rules/.prompt-rules` for complete authentication and security rules.
