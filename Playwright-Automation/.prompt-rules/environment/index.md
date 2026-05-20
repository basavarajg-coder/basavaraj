# Environment & Organization Rules

## Overview

This file defines environment configuration and session management rules.

## Environment Configuration

- **All environment-specific values MUST come from** `config/environments/<env>.ts` (MUST)
- **Each environment file MUST export** a typed object with:
  - `name`: Environment name (e.g., "qa1", "qa2", "qa3")
  - `baseUrl`: Base URL (use placeholders in examples)
  - `orgId`: Organization identifier
  - `credentials`: Primary credentials object (for sequential tests)
  - `chromiumCredentials`: Credentials for Chromium browser (for parallel execution)
  - `firefoxCredentials`: Credentials for Firefox browser (for parallel execution)
  - `webkitCredentials`: Credentials for WebKit browser (for parallel execution)

## Session Management (CRITICAL)

**Platform uses server-side session storage** (MUST):

- Same credentials CANNOT be used to log in from multiple browsers simultaneously (MUST NOT)
- Each browser instance MUST use separate credentials (chromiumCredentials, firefoxCredentials, webkitCredentials) (MUST)
- For parallel execution across three browsers (Chromium, Firefox, WebKit), each browser MUST have its own credentials (MUST)
- Use `getBrowserCredentials()` utility to get browser-specific credentials (MUST)
- Tests with login CAN run in parallel IF each browser uses different credentials (MUST)
- Tests without login (assertion-only) MAY run in parallel (SHOULD)

## Credentials Usage

### Sequential Login Tests (RECOMMENDED)

- Use primary `credentials` from environment config (NOT credentialsPool)
- Sequential tests run with only ONE worker - no conflicts possible
- Example: `await loginPage.login(qa1Env.credentials.username, qa1Env.credentials.password)`

### Parallel Non-Login Tests

- No credentials needed (tests don't perform login)
- Can run in parallel without session conflicts

### Parallel Login Tests Across Multiple Browsers (SUPPORTED)

- **SUPPORTED:** Parallel execution across three browsers (Chromium, Firefox, WebKit) is supported
- **CRITICAL:** Each browser MUST use different credentials (chromiumCredentials, firefoxCredentials, webkitCredentials) (MUST)
- **CRITICAL:** Use `getBrowserCredentials(browserType, envConfig)` utility to get browser-specific credentials (MUST)
- **CRITICAL:** Environment config MUST have separate credential objects: `chromiumCredentials`, `firefoxCredentials`, `webkitCredentials` (MUST)
- **CRITICAL:** Ensure all three credential objects are configured in environment config (MUST)
- **Example:**

  ```typescript
  import { getBrowserCredentials } from "src/utils/browser-credentials";
  import qa3Env from "config/environments/qa3";

  const creds = getBrowserCredentials(this.browserType, qa3Env);
  await loginPage.login(creds.username, creds.password);
  ```

## Environment File Structure

### For Sequential Execution (Single Browser)

```typescript
export default {
  name: "qa1",
  baseUrl: "https://qa1.example.com", // generator should not hardcode — this is an example shape only
  orgId: "org-abc",
  credentials: {
    username: "TODO",
    password: "TODO",
  },
  credentialsPool: [], // Not needed for sequential execution
};
```

### For Parallel Execution (Three Browsers)

```typescript
export default {
  name: "qa3",
  baseUrl: "https://qa3.example.com", // generator should not hardcode — this is an example shape only
  orgId: "org-qa3",
  credentials: {
    username: "TODO", // Primary credentials for sequential tests
    password: "TODO",
  },
  // Browser-specific credentials for parallel execution across three browsers
  // CRITICAL: Each browser MUST use different credentials to avoid session conflicts
  chromiumCredentials: {
    username: "user1@example.com", // Chromium browser credentials
    password: "password1",
  },
  firefoxCredentials: {
    username: "user2@example.com", // Firefox browser credentials
    password: "password2",
  },
  webkitCredentials: {
    username: "user3@example.com", // WebKit browser credentials
    password: "password3",
  },
};
```

### Using Browser-Specific Credentials in Step Definitions

```typescript
import { Given } from "@cucumber/cucumber";
import { getBrowserCredentials } from "../../../src/utils/browser-credentials";
import qa3Env from "../../../config/environments/qa3";

Given("I login with browser-specific credentials", async function () {
  // Get browser type from world (set in navigation.steps.ts)
  const browserType = this.browserType || "chromium";

  // Get browser-specific credentials
  const creds = getBrowserCredentials(browserType, qa3Env);

  // Use credentials for login
  const loginActions = new LoginActions(this.page);
  await loginActions.login(creds.username, creds.password);
});
```

## Parallel Execution

- **SUPPORTED:** Parallel execution across three browsers (Chromium, Firefox, WebKit) is supported
- **REQUIRED:** Each browser MUST have its own credentials in `credentialsPool` (MUST)
- **REQUIRED:** Use `getBrowserCredentials()` utility to get browser-specific credentials (MUST)
- See `.prompt-rules/environment/parallel-execution.md` for complete parallel execution guide

## Security

- **MUST NOT** write actual URLs or credentials in environment files (use placeholders or .env) (MUST NOT)
- **MUST** reference `.env` file for sensitive values (MUST)
- See `.prompt-rules/security/index.md` for complete security rules
