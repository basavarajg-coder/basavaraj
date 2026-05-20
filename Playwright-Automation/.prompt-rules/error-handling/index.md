# Error Handling Rules (CRITICAL - CI/CD RELIABILITY)

## Overview

This file defines **STRICT error handling rules** for test automation code. These rules ensure tests fail naturally when errors occur, surface errors clearly, and verify API calls for reliability in CI/CD environments.

**Note:** For general error handling patterns in action files and step definitions, see `.prompt-rules/cucumber/action-files.md`. This file focuses on error handling principles, API monitoring, retry logic, and CI/CD reliability.

---

## Critical Rules

**🚫🚫🚫 CRITICAL: NO ERROR SUPPRESSION - FAIL NATURALLY 🚫🚫🚫**

- ❌ **ABSOLUTELY FORBIDDEN:** Suppressing or catching errors to force test pass (MUST NOT - STRICTLY FORBIDDEN)
- ❌ **ABSOLUTELY FORBIDDEN:** Using `.catch(() => {})` or `.catch(() => false)` to ignore errors (MUST NOT - STRICTLY FORBIDDEN)
- ❌ **ABSOLUTELY FORBIDDEN:** Adding logic like "element may appear later" or "ignore if not found" (MUST NOT - STRICTLY FORBIDDEN)
- ❌ **ABSOLUTELY FORBIDDEN:** Using `try-catch` blocks to suppress failures (MUST NOT - STRICTLY FORBIDDEN)
- ✅ **MUST ALWAYS:** Let tests fail naturally when errors occur (MUST - NO EXCEPTIONS)
- ✅ **MUST ALWAYS:** Surface errors clearly with descriptive messages (MUST - NO EXCEPTIONS)
- ✅ **MUST ALWAYS:** Focus on UI action success/failure (MUST - NO EXCEPTIONS)
- ✅ **MUST ALWAYS:** Monitor API calls in background and log failures to file (MUST - NO EXCEPTIONS)
- ✅ **MUST ALWAYS:** Pass test if UI action passes (even if API fails) (MUST - NO EXCEPTIONS)
- ✅ **MUST ALWAYS:** Fail test only if UI action fails (or both UI and API fail) (MUST - NO EXCEPTIONS)
- ✅ **MUST ALWAYS:** Use minimal retries (1-2 max) (MUST - NO EXCEPTIONS)

See `.prompt-rules/cucumber/action-files.md` for complete error handling patterns and examples.

---

## Error Handling Principles

### 1. No Error Suppression

**FORBIDDEN PATTERNS:**

```typescript
// ❌ FORBIDDEN: Suppressing errors
await element.click().catch(() => {});

// ❌ FORBIDDEN: Ignoring errors
const isVisible = await element.isVisible().catch(() => false);

// ❌ FORBIDDEN: "May appear later" logic
try {
  await element.click();
} catch {
  // Element may appear later, ignore
}

// ❌ FORBIDDEN: Forcing pass
try {
  await expect(element).toBeVisible();
} catch {
  // Test passes anyway
}
```

**REQUIRED PATTERNS:**

```typescript
// ✅ REQUIRED: Let errors fail naturally
await element.click();

// ✅ REQUIRED: Use proper waits
await expect(element).toBeVisible({ timeout: 10000 });

// ✅ REQUIRED: Assert explicitly
expect(await element.isVisible()).toBe(true);
```

### 2. Proper Waits (Only Where Necessary)

**FORBIDDEN PATTERNS:**

```typescript
// ❌ FORBIDDEN: Excessive waits everywhere
await page.waitForTimeout(5000); // After every action

// ❌ FORBIDDEN: Arbitrary waits
await page.waitForTimeout(3000); // Without reason
```

**REQUIRED PATTERNS:**

```typescript
// ✅ REQUIRED: Wait for specific conditions
await expect(element).toBeVisible({ timeout: 10000 });

// ✅ REQUIRED: Wait for network requests
await page.waitForResponse((response) => response.status() === 200);

// ✅ REQUIRED: Wait for navigation
await page.waitForURL("**/dashboard", { timeout: 15000 });

// ✅ REQUIRED: Wait for load state
await page.waitForLoadState("networkidle", { timeout: 10000 });
```

### 3. API Monitoring and Logging (MUST - NO EXCEPTIONS)

**CRITICAL:** When clicking buttons that trigger API calls, **MUST monitor API calls in background and log failures to file**. **DO NOT fail test if API fails but UI action passes**.

**Logic:**

- **Focus on UI action only** - Test passes/fails based on UI action success/failure
- **Monitor API in background** - API failures are logged but do not affect test result
- If UI action passes → Pass test (regardless of API status)
- If UI action fails → Fail test (regardless of API status)

**REQUIRED PATTERN:**

```typescript
import { logApiFailure, formatApiFailure } from '../../src/utils/api-failure-logger';

/**
 * Click button - UI action focused
 * - Performs UI action (click button)
 * - Checks if UI action passes (navigation, element appears, etc.)
 * - Monitors API calls in background (logging only, no test failure)
 * - If API fails, logs to file but doesn't fail test
 * - Only fails if UI action fails (focus on UI action only)
 */
async clickButton(retries: number = 1): Promise<void> {
  this.log('Click button');

  let lastError: Error | null = null;
  let apiFailureLogged = false;

  for (let attempt = 1; attempt <= retries; attempt++) {
    try {
      // Set up API response listener BEFORE clicking (monitor in background)
      let apiResponse: any = null;

      const responsePromise = this.page.waitForResponse(
        (response) => {
          const url = response.url();
          const isTargetAPI = url.includes('/api/target') || url.includes('/rest/target');
          return isTargetAPI;
        },
        { timeout: 15000 }
      ).then((response) => {
        apiResponse = response;
        return response;
      }).catch(() => {
        return null; // API monitoring failed - don't fail
      });

      // Click button (UI action)
      await this.buttonLocator().click();

      // Wait for API response (don't fail if API fails, just log it)
      try {
        await responsePromise;

        // Check API status if response received
        if (apiResponse && apiResponse.status() !== 200) {
          const responseBody = await apiResponse.text().catch(() => 'Unable to read response body');
          const failureInfo = formatApiFailure(
            'Test Name',
            'Click Button',
            apiResponse.url(),
            apiResponse.status(),
            200,
            responseBody.substring(0, 500)
          );
          logApiFailure(failureInfo);
          apiFailureLogged = true;
          this.log(`API failure logged: ${apiResponse.url()} returned ${apiResponse.status()}`);
        } else if (apiResponse) {
          this.log(`API call successful: ${apiResponse.url()} returned 200`);
        }
      } catch (apiErr) {
        // API monitoring failed - log but don't fail
        this.log(`API monitoring error (non-fatal): ${apiErr}`);
      }

      // Check if UI action passes (navigation, element appears, etc.)
      try {
        await this.page.waitForURL('**/target-page', { timeout: 15000 });

        // UI action passed - test passes even if API failed
        if (apiFailureLogged) {
          this.log('UI action passed but API failed - test passes, API failure logged');
        }
        return; // Success - UI action passed

      } catch (navError) {
        // UI action failed - fail test (focus on UI action only)
        const currentUrl = this.page.url();
        throw new Error(
          `Action failed: UI action failed. ` +
          `Current URL: ${currentUrl}. ` +
          `Attempt ${attempt}/${retries}`
        );
      }

    } catch (error) {
      lastError = error as Error;
      this.log(`Attempt ${attempt}/${retries} failed: ${lastError.message}`);

      if (attempt < retries) {
        const delay = 1000;
        await this.page.waitForTimeout(delay);
      }
    }
  }

  // All retries failed - throw error
  throw new Error(
    `Action failed after ${retries} attempts. ` +
    `Last error: ${lastError?.message}`
  );
}
```

### 4. Retry Logic (1-2 Retries Maximum)

**REQUIRED PATTERN:**

```typescript
/**
 * Retry action with exponential backoff
 *
 * @param action - Action to retry (async function)
 * @param retries - Number of retries (default: 1)
 * @param delayMs - Initial delay in milliseconds (default: 1000)
 */
async retryAction<T>(
  action: () => Promise<T>,
  retries: number = 1,
  delayMs: number = 1000
): Promise<T> {
  let lastError: Error | null = null;

  for (let attempt = 1; attempt <= retries; attempt++) {
    try {
      return await action();
    } catch (error) {
      lastError = error as Error;
      this.log(`Attempt ${attempt}/${retries} failed: ${lastError.message}`);

      if (attempt < retries) {
        // Exponential backoff
        const delay = delayMs * Math.pow(2, attempt - 1);
        await this.page.waitForTimeout(delay);
      }
    }
  }

  // All retries failed - throw error
  throw new Error(
    `Action failed after ${retries} attempts. ` +
    `Last error: ${lastError?.message}`
  );
}
```

**Example Usage:**

```typescript
// Retry button click
await this.retryAction(async () => {
  await this.submitButton().click();
  await expect(this.successMessage()).toBeVisible({ timeout: 5000 });
}, 2);
```

### 5. Clear Error Surfacing

**REQUIRED PATTERN:**

```typescript
// ✅ REQUIRED: Descriptive error messages
expect(
  await element.isVisible(),
  `Element "${elementDescription}" should be visible on page "${page.url()}"`
).toBe(true);

// ✅ REQUIRED: Include context in errors
throw new Error(
  `Failed to click button "${buttonText}" on page "${page.url()}". ` +
    `Element was ${(await element.isVisible()) ? "visible" : "not visible"}. ` +
    `Page title: "${await page.title()}"`
);
```

---

## Implementation Examples

### ✅ GOOD: Proper Error Handling with API Monitoring

```typescript
import { logApiFailure, formatApiFailure } from '../../src/utils/api-failure-logger';

async clickSubmitButton(): Promise<void> {
  // Set up API listener BEFORE clicking (monitor in background)
  let apiResponse: any = null;

  const responsePromise = this.page.waitForResponse(
    (response) => response.url().includes('/api/submit'),
    { timeout: 15000 }
  ).then((response) => {
    apiResponse = response;
    return response;
  }).catch(() => null);

  // Click button (UI action)
  await this.submitButton().click();

  // Monitor API (don't fail if API fails, just log it)
  try {
    await responsePromise;
    if (apiResponse && apiResponse.status() !== 200) {
      const failureInfo = formatApiFailure(
        'Test Name',
        'Click Submit Button',
        apiResponse.url(),
        apiResponse.status(),
        200
      );
      logApiFailure(failureInfo);
    }
  } catch (apiErr) {
    // API monitoring failed - log but don't fail
    this.log(`API monitoring error (non-fatal): ${apiErr}`);
  }

  // Check if UI action passes (success message appears)
  await expect(this.successMessage()).toBeVisible({ timeout: 10000 });
  // Test passes even if API failed, as long as UI action passes
}
```

### ❌ BAD: Error Suppression

```typescript
async clickSubmitButton(): Promise<void> {
  // ❌ BAD: Suppressing errors
  await this.submitButton().click().catch(() => {
    // Button may appear later, ignore error
  });

  // ❌ BAD: No API verification
  await this.page.waitForTimeout(3000);

  // ❌ BAD: Ignoring if element not found
  const isVisible = await this.successMessage().isVisible().catch(() => false);
  if (!isVisible) {
    // May appear later, continue anyway
  }
}
```

See `.prompt-rules/cucumber/action-files.md` for more error handling examples.

---

## Quality Checks

Before generating code, verify:

- [ ] **NO error suppression** - No `.catch(() => {})` or `.catch(() => false)`
- [ ] **NO "may appear later" logic** - No try-catch blocks that ignore errors
- [ ] **Proper waits only** - Waits are for specific conditions, not arbitrary timeouts
- [ ] **API monitoring** - All button clicks monitor API calls and log failures to file
- [ ] **UI action focus** - Tests pass if UI action passes (even if API fails)
- [ ] **Retry logic** - Actions retry 1-2 times maximum before failing
- [ ] **Clear error messages** - Errors include context (page URL, element description, etc.)
- [ ] **No forced passes** - Tests fail naturally when errors occur

---

## Violation Consequences

- Suppressing errors = **INVALID** (must remove suppression, let test fail)
- No API monitoring = **INVALID** (must add API monitoring and logging)
- Failing test when UI passes but API fails = **INVALID** (must log API failure and pass test)
- Too many retries (>2) = **INVALID** (must use 1-2 retries maximum)
- Arbitrary waits = **INVALID** (must use proper waits)
- "May appear later" logic = **INVALID** (must remove, let test fail)

---

## CI/CD Reliability

These rules ensure:

1. **Tests fail fast** - Errors are caught immediately, not hidden
2. **UI-focused testing** - Tests focus on UI actions, not API status
3. **API failure logging** - API failures are logged to `test-artifacts/api-failures/` for monitoring
4. **Retry resilience** - Temporary failures are retried (1-2 times), permanent failures fail fast
5. **Clear diagnostics** - Error messages provide context for debugging
6. **Consistent behavior** - Tests behave the same in CI/CD as locally
