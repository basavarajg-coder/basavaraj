# Validation Rules

## Overview

This file defines rules for validating error messages, success messages, and popups during test generation.

## Critical Validation Workflow (MUST - NO EXCEPTIONS)

**🚫🚫🚫 CRITICAL: OBSERVE FIRST, THEN VALIDATE 🚫🚫🚫**

### Step 1: Observe Error Messages (MUST - NO EXCEPTIONS)

**BEFORE generating test code, you MUST:**

1. **Run test in headed mode** to observe actual UI behavior (MUST)
2. **Enter invalid values** and observe what error messages appear (MUST)
3. **Enter valid values** and observe what success messages/popups appear (MUST)
4. **Capture screenshots** of error messages and popups (MUST)
5. **Document exact error message text** as it appears in the UI (MUST)
6. **Identify all popup messages** (e.g., "Please wait", loading indicators, success messages) (MUST)

### Step 2: Generate Validation Code (MUST - NO EXCEPTIONS)

**AFTER observing, you MUST:**

1. **Validate exact error message text** as observed in UI (MUST)
2. **Validate popup messages** that appear during actions (MUST)
3. **Use exact text** from UI - do not guess or use generic messages (MUST)
4. **Include validation for all messages** - error messages, success messages, loading popups (MUST)

## Error Message Validation

### For Invalid Input Scenarios

**Example: Login with Invalid Credentials**

1. **Observe First:**

   ```bash
   # Run in headed mode to observe
   HEADED=true npm run test:cucumber -- tests/features/login/login.feature --tags "@negative"
   ```

2. **What to Observe:**
   - Exact error message text displayed (e.g., "The credentials entered are invalid")
   - Error message location (above form, below field, in popup, etc.)
   - Error message styling (red text, alert box, etc.)
   - Any popup messages that appear (e.g., "Please wait" before error)

3. **Capture Screenshot:**
   - Take screenshot showing error message
   - Save to `reports/test-results/screenshots/` or document in test plan

4. **Generate Validation Code:**
   ```typescript
   // Validate exact error message as observed
   const errorMessage = await loginPage.getErrorMessage();
   expect(errorMessage).toBe("The credentials entered are invalid");
   ```

### For Form Validation Scenarios

**Example: Empty Required Fields**

1. **Observe First:**
   - Enter empty values
   - Observe what error messages appear
   - Note field-level vs form-level errors

2. **Generate Validation Code:**

   ```typescript
   // Validate field-level error message
   const emailError = await loginPage.getEmailFieldError();
   expect(emailError).toBe("Email is required");

   // Or validate form-level error
   const formError = await loginPage.getFormError();
   expect(formError).toBe("Please fill in all required fields");
   ```

## Popup Message Validation

### Loading/Progress Popups

**Example: "Please wait" Popup**

1. **Observe First:**
   - Perform action (e.g., click Sign In)
   - Observe if "Please wait" or loading popup appears
   - Note when it appears and disappears

2. **Generate Validation Code:**

   ```typescript
   // Wait for loading popup to appear
   await expect(loginPage.getLoadingPopup()).toBeVisible();

   // Wait for loading popup to disappear
   await expect(loginPage.getLoadingPopup()).not.toBeVisible({ timeout: 10000 });
   ```

### Success Popups

**Example: Success Message After Action**

1. **Observe First:**
   - Perform successful action
   - Observe if success popup appears
   - Note exact success message text

2. **Generate Validation Code:**

   ```typescript
   // Validate success popup appears
   await expect(dashboardPage.getSuccessPopup()).toBeVisible();

   // Validate success message text
   const successMessage = await dashboardPage.getSuccessMessage();
   expect(successMessage).toBe("Login successful");
   ```

## Implementation Rules

### In Page Objects

```typescript
export class LoginPage extends BasePage {
  /**
   * Get error message text
   * Returns exact error message as displayed in UI
   */
  async getErrorMessage(): Promise<string> {
    // Try multiple error message selectors
    const errorSelectors = [
      this.page.locator('[role="alert"]'),
      this.page.locator(".error-message"),
      this.page.locator(".alert-danger"),
      this.page.locator("text=/invalid|error|incorrect/i"),
    ];

    for (const selector of errorSelectors) {
      const isVisible = await selector.isVisible({ timeout: 2000 }).catch(() => false);
      if (isVisible) {
        const text = await selector.textContent();
        if (text && text.trim()) {
          return text.trim();
        }
      }
    }

    return "";
  }

  /**
   * Get loading popup
   */
  getLoadingPopup() {
    return this.page.locator("text=/please wait|loading/i");
  }

  /**
   * Get success popup
   */
  getSuccessPopup() {
    return this.page.locator('[role="alert"]').filter({ hasText: /success/i });
  }
}
```

### In Action Files

```typescript
export class LoginActions {
  async verifyLoginFailure(): Promise<void> {
    // Wait for error message to appear
    await this.page.waitForTimeout(2000);

    // Validate exact error message as observed in UI
    const errorMessage = await this.loginPage.getErrorMessage();
    expect(errorMessage).toBe("The credentials entered are invalid");

    // Validate user remains on login page
    await expect(this.page).toHaveURL(/login\.html/);
  }

  async verifyLoginSuccess(): Promise<void> {
    // Wait for loading popup to disappear
    await expect(this.loginPage.getLoadingPopup()).not.toBeVisible({ timeout: 10000 });

    // Validate navigation to dashboard
    await this.page.waitForURL("**/dashboard", { timeout: 15000 });
  }
}
```

### In Step Definitions

```typescript
Then("I should see an error message", async function () {
  const loginActions = getLoginActions(this);

  // Validate exact error message as observed in UI
  await loginActions.verifyLoginFailure();

  // Store error message for potential use in other steps
  this.errorMessage = await loginActions.getErrorMessage();
});
```

## Validation Checklist

Before generating test code, verify:

- [ ] **Observed actual error messages** in headed mode browser
- [ ] **Captured screenshots** of error messages
- [ ] **Documented exact error message text** from UI
- [ ] **Identified all popup messages** (loading, success, error)
- [ ] **Generated validation code** using exact text from UI
- [ ] **Included validation for all messages** (error, success, loading)
- [ ] **No generic or guessed messages** - only exact text from UI

## Quality Checks

- ✅ **Error messages match exactly** what was observed in UI
- ✅ **Popup messages are validated** (loading, success, error)
- ✅ **Screenshots captured** for documentation
- ✅ **No generic messages** - only exact text from UI
- ✅ **All message types covered** - error, success, loading

## Examples

### Example 1: Invalid Credentials

**Observed in UI:**

- Error message: "The credentials entered are invalid"
- Location: Red text above login form
- No loading popup observed

**Generated Code:**

```typescript
Then("I should see an error message", async function () {
  const errorMessage = await loginPage.getErrorMessage();
  expect(errorMessage).toBe("The credentials entered are invalid");
});
```

### Example 2: Empty Required Field

**Observed in UI:**

- Error message: "Email is required"
- Location: Below email field
- Field highlighted in red

**Generated Code:**

```typescript
Then("I should see a field validation error", async function () {
  const emailError = await loginPage.getEmailFieldError();
  expect(emailError).toBe("Email is required");
});
```

### Example 3: Loading Popup

**Observed in UI:**

- "Please wait" popup appears when clicking Sign In
- Disappears after API call completes

**Generated Code:**

```typescript
When("I click the Sign In button", async function () {
  // Wait for loading popup to appear
  await expect(loginPage.getLoadingPopup()).toBeVisible();

  await loginActions.clickSignIn();

  // Wait for loading popup to disappear
  await expect(loginPage.getLoadingPopup()).not.toBeVisible({ timeout: 10000 });
});
```

## Violation Consequences

- Generating validation without observing UI = INVALID (must observe first)
- Using generic error messages = INVALID (must use exact text from UI)
- Missing popup validation = INVALID (must validate all popups)
- Not capturing screenshots = INVALID (must document with screenshots)
