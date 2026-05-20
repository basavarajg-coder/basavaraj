# Step Definition Rules

## Overview

Step definitions map Gherkin steps from feature files to executable code. They call action files for reusable actions and are generated during the Generator phase.

**Note:** For authentication, security, browser interaction, and Allure reporting rules, see `.prompt-rules/.prompt-rules` and `.prompt-rules/workflow/index.md`. This file focuses on step definition structure and implementation.

---

## File Location and Naming

- **Location:** `tests/step-definitions/<feature>/<scenario>.steps.ts`
- **Naming:** lowercase with hyphens, `.steps.ts` suffix (e.g., `login.steps.ts`)
- **Common steps:** `tests/step-definitions/common/<category>.steps.ts`
- **MUST create folder structure** if it doesn't exist (MUST)

See `.prompt-rules/file-structure/index.md` for complete file structure rules.

---

## Import Requirements

```typescript
import { Given, When, Then, And, But, Before, After } from '@cucumber/cucumber';
import { Page, BrowserContext } from 'playwright';
import { <ActionFile> } from '../../actions/<feature>/<scenario>.actions';
import { getEnvConfig } from '../../../src/utils/env-helper';
```

**CRITICAL:** MUST use `getEnvConfig()` from `src/utils/env-helper` for environment configuration (MUST - NO EXCEPTIONS). See `.prompt-rules/code-style/index.md` for complete import rules.

---

## Step Definition Structure

### Basic Step Definition

```typescript
@Given('I am on the login page')
async function givenIAmOnLoginPage() {
  const actions = new LoginActions(this.page);
  await actions.navigateToLoginPage();
}
```

### Step Definition with Parameters

```typescript
@When('I enter email {string} and password {string}')
async function whenIEnterCredentials(email: string, password: string) {
  const actions = new LoginActions(this.page);
  await actions.fillCredentials(email, password);
}
```

### Step Definition with Data Tables

```typescript
import { DataTable } from '@cucumber/cucumber';

@Given('I have the following user data:')
async function givenIHaveUserData(dataTable: DataTable) {
  const actions = new UserActions(this.page);
  const userData = dataTable.hashes();
  await actions.createUsers(userData);
}
```

---

## Authentication State Management (CRITICAL)

**✅ CRITICAL: STEP DEFINITIONS MUST CHECK `skipLogin` FLAG ✅**

**AUTHENTICATION STATE MANAGEMENT REQUIREMENTS (MUST - NO EXCEPTIONS):**

- ✅ **MUST ALWAYS:** Check `this.skipLogin` flag before performing login actions (MUST - NO EXCEPTIONS)
- ✅ **MUST ALWAYS:** Skip login steps if `this.skipLogin === true` (MUST - NO EXCEPTIONS)
- ✅ **MUST ALWAYS:** Skip navigation steps if already on target page when `skipLogin === true` (MUST - NO EXCEPTIONS)

**Implementation Pattern:**

```typescript
When("I enter valid email", async function () {
  // Check if we're using existing authentication state
  if (this.skipLogin) {
    console.log("⏭️ Skipping email entry - using existing auth state");
    return; // Skip email entry, we're already authenticated
  }

  // Normal flow: Fill email
  const envConfig = getEnvConfig();
  const email = envConfig.credentials.username;
  const loginActions = new LoginActions(this.page);
  await loginActions.fillEmail(email);
});
```

**For Navigation Steps:**

```typescript
Given("I navigate to the login page", async function () {
  // Check if we're using existing authentication state
  if (this.skipLogin) {
    console.log(
      "⏭️ Skipping login page navigation - using existing auth state"
    );
    return; // Skip navigation, we're already authenticated
  }

  // Normal flow: Navigate to login page
  const envConfig = getEnvConfig();
  await this.page.goto(`${envConfig.baseUrl}/login`);
});
```

See `.prompt-rules/.prompt-rules` for complete authentication state management rules.

---

## Step Definition Rules

### MUST Rules

- **MUST use Cucumber decorators** (`@Given`, `@When`, `@Then`, `@And`, `@But`) (MUST)
- **MUST call action file methods** for all interactions (MUST)
- **MUST NOT contain raw selectors** (MUST NOT - STRICTLY FORBIDDEN)
- **MUST NOT contain Page Object logic** (MUST NOT - use action files)
- **MUST use consistent step wording** matching feature file (MUST)
- **MUST handle parameters** from feature file steps (MUST)
- **MUST check `this.skipLogin` flag** before login/navigation steps (MUST - NO EXCEPTIONS)
- **MUST use `getEnvConfig()`** for environment configuration (MUST - NO EXCEPTIONS)

### Browser Instance Management

- **MUST NOT create browser instance** in step definitions (MUST NOT - handled in hooks)
- **MUST use `this.page`** from Cucumber World (MUST)
- **MUST pass `this.page`** to action files (MUST)
- **MUST store browser type** in Cucumber World (`this.browserType`) for credential selection (MUST)

**Note:** Browser instance is managed automatically in `tests/step-definitions/hooks/browser.hooks.ts`. Do not create browser instances in step definitions.

---

## Step Definition Organization

### Common Steps

- **MUST place common steps** in `tests/step-definitions/common/` (MUST)
- **MUST reuse common steps** across features (MUST)
- **Examples:** `navigation.steps.ts`, `assertions.steps.ts`

### Feature-Specific Steps

- **MUST place feature-specific steps** in `tests/step-definitions/<feature>/` (MUST)
- **MUST organize by feature** (MUST)

---

## Step Definition Patterns

### Navigation Steps

```typescript
@Given('I navigate to {string}')
async function givenNavigateToUrl(url: string) {
  // Check skipLogin flag if applicable
  if (this.skipLogin && /* already on target page */) {
    return;
  }

  const actions = new NavigationActions(this.page);
  await actions.navigateTo(url);
}
```

### Form Interaction Steps

```typescript
@When('I enter email {string}')
async function whenEnterEmail(email: string) {
  const actions = new LoginActions(this.page);
  await actions.fillEmail(email);
}
```

### Assertion Steps

```typescript
@Then('I should see {string}')
async function thenShouldSeeText(text: string) {
  const actions = new AssertionActions(this.page);
  await actions.verifyTextVisible(text);
}
```

### Scenario Outline Steps

```typescript
@When('I login with email {string} and password {string}')
async function whenLoginWithCredentials(email: string, password: string) {
  const actions = new LoginActions(this.page);
  await actions.login(email, password);
}
```

---

## Error Handling

- **MUST handle errors gracefully** (MUST)
- **MUST provide clear error messages** (MUST)
- **MUST use try-catch blocks** for error handling (MUST)

---

## Allure Reporting Integration

**Allure is fully integrated and initialized automatically in hooks:**

- Artifacts are attached automatically (screenshots, videos, traces, logs on failure)
- Performance metrics are tracked automatically
- Use Allure helper functions for key steps (recommended)

**Allure Helper Functions Available:**

- `attachScreenshot(page, name)` - Attach screenshot at key steps
- `addStep(name, status)` - Add custom step for complex actions
- `addDescription(text, type)` - Add description for complex scenarios
- `addLink(url, name, type)` - Add links to requirements/bugs
- `addParameter(name, value)` - Add test data parameters

**When to Use Allure in Step Definitions:**

1. **For Complex Scenarios** - Add descriptions
2. **For Requirements Links** - Add links
3. **For Scenario Outlines** - Add parameters
4. **For Important Validations** - Attach screenshots

See `.prompt-rules/workflow/index.md` for complete Allure reporting rules.

---

## Validation Checklist

**🚫🚫🚫 CRITICAL: VALIDATION CHECKLIST TODOS MUST BE CREATED AND FOLLOWED STRICTLY IN ORDER 🚫🚫🚫**

**MANDATORY WORKFLOW (MUST - NO EXCEPTIONS):**

1. **MUST create TODOs FIRST** for all validation checklist items before finalizing step definitions (MUST - NO EXCEPTIONS)
   - Create TODOs using `todo_write` tool
   - Create one TODO for each checklist item below
   - Organize TODOs in the exact order listed

2. **MUST follow TODOs in strict sequential order** (MUST - NO EXCEPTIONS)
   - **MUST NOT skip any checklist item** (MUST NOT - FORBIDDEN)
   - **MUST NOT move to next TODO until current TODO is completed** (MUST - NO EXCEPTIONS)
   - **MUST mark TODO as completed** before moving to next (MUST - NO EXCEPTIONS)
   - **MUST NOT break the order** (MUST NOT - FORBIDDEN)
   - **MUST verify each item one by one** (MUST - NO EXCEPTIONS)

3. **MUST NOT finalize step definitions** until all validation TODOs are completed (MUST NOT - FORBIDDEN)

**Validation Checklist Items (MUST create TODOs for each):**

1. [ ] All feature file steps have corresponding step definitions
2. [ ] Step definitions call action file methods
3. [ ] No raw selectors in step definitions
4. [ ] No Page Object logic in step definitions
5. [ ] `skipLogin` flag checked before login/navigation steps (MUST - NO EXCEPTIONS)
6. [ ] Parameters handled correctly from feature file steps
7. [ ] Error handling implemented with try-catch blocks
8. [ ] `getEnvConfig()` used for environment configuration (MUST - NO EXCEPTIONS)
9. [ ] Allure helper functions used where appropriate (SHOULD - Recommended)
10. [ ] Consistent step wording matching feature file
11. [ ] Common steps reused where applicable

**VIOLATION CONSEQUENCES:**

- Finalizing step definitions without creating validation TODOs = INVALID (must create TODOs first)
- Skipping validation checklist items = INVALID (must complete all items)
- Breaking validation order = INVALID (must follow sequentially)
- Moving to next item before completing current = INVALID (must mark complete first)
- Not checking `skipLogin` flag = INVALID (must add check)
- Using raw selectors = INVALID (must use action files)
- Not using `getEnvConfig()` = INVALID (must use helper function)

See `.prompt-rules/.prompt-rules` for complete authentication and security rules.
