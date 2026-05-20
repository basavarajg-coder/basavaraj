# Security Rules

## Overview

**CRITICAL: NEVER write sensitive information in any files** (MUST NOT - NO EXCEPTIONS)

## Forbidden Information

**MUST NOT write the following in ANY files** (MUST NOT - STRICTLY FORBIDDEN):

- ❌ Actual URLs (base URLs, domain names, environment-specific URLs)
- ❌ Actual credentials (usernames, email addresses, passwords)
- ❌ API keys, tokens, or secrets
- ❌ Any .env values
- ❌ Actual environment-specific values

## Allowed Locations for Sensitive Data

**ONLY these locations may contain sensitive data:**

- ✅ Environment config files: `config/environments/<env>.ts`
- ✅ `.env` file (gitignored)

## Required Placeholders

**MUST use placeholders** in all other files (MUST):

- ✅ `"TODO"` - For values that need to be filled
- ✅ `"Use qa3Env.baseUrl"` - Reference to environment config
- ✅ `"Use qa3Env.credentials.username"` - Reference to environment config
- ✅ `"YOUR_URL_HERE"` - Placeholder for URLs
- ✅ `"YOUR_CREDENTIALS_HERE"` - Placeholder for credentials
- ✅ `"https://example.com"` - Example URL (not actual)

## Files That Must Use Placeholders

- ❌ Feature files (`tests/features/**/*.feature`) - MUST use placeholders
- ❌ Step definitions (`tests/step-definitions/**/*.ts`) - MUST reference environment configs
- ❌ Action files (`tests/actions/**/*.ts`) - MUST reference environment configs
- ❌ Test plans (`test-plans/**/*.md`) - MUST use placeholders
- ❌ README files - MUST use placeholders
- ❌ Platform knowledge files (`platform-knowledge/**/*.md`) - MUST use placeholders
- ❌ Documentation files - MUST use placeholders

## Correct Usage Examples

### Feature File

```gherkin
Background:
  Given I navigate to "<Use qa3Env.baseUrl>/login"

Scenario: Login
  When I enter email "<Use qa3Env.credentials.username>"
  And I enter password "<Use qa3Env.credentials.password>"
```

### Step Definition

```typescript
import qa3Env from '../../../config/environments/qa3';

@Given('I navigate to {string}')
async function givenNavigateToUrl(url: string) {
  // Replace placeholder with actual value
  const actualUrl = url.replace('<Use qa3Env.baseUrl>', qa3Env.baseUrl);
  await page.goto(actualUrl);
}
```

### Action File

```typescript
import qa3Env from "../../../config/environments/qa3";

export class LoginActions {
  async navigateToLoginPage(): Promise<void> {
    await this.loginPage.navigateToLoginPage(qa3Env.baseUrl);
  }
}
```

## Violation Consequences

- Writing actual URLs/credentials in feature files = INVALID (must use placeholders)
- Writing actual URLs/credentials in test plans = INVALID (must use placeholders)
- Writing actual URLs/credentials in documentation = INVALID (must use placeholders)
