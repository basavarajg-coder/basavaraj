# Feature File Generation Rules

## Overview

Feature files contain Gherkin syntax test scenarios. They are the source of truth for BDD tests and are generated during the Planner phase.

**Note:** For authentication, security, and Allure reporting rules, see `.prompt-rules/.prompt-rules` and `.prompt-rules/workflow/index.md`. This file focuses on Gherkin syntax and feature file structure.

---

## File Location and Naming

- **Location:** `tests/features/<feature>/<scenario>.feature`
- **Naming:** lowercase with hyphens (e.g., `login.feature`, `invalid-credentials.feature`)
- **MUST create folder structure** if it doesn't exist (MUST)

See `.prompt-rules/file-structure/index.md` for complete file structure rules.

---

## Gherkin Syntax Requirements

### Feature Declaration

```gherkin
Feature: <Feature Name>
  As a <user type>
  I want to <action>
  So that <benefit>
```

### Background Section

**MUST include Background** for common setup steps (MUST):

- Browser instance setup
- Navigation (use placeholders, NOT actual URLs)
- **Login steps for EVERY scenario** (MUST - NO EXCEPTIONS)

**CRITICAL:** Authentication state management is implemented. Login steps in Background will be automatically skipped if valid auth state exists. However, login steps MUST still be included in Background.

See `.prompt-rules/.prompt-rules` for complete authentication rules.

**Example:**

```gherkin
Background:
  Given I navigate to the login page
  When I enter valid email
  And I enter valid password
  And I click the Sign In button
  Then I should be redirected to the dashboard
```

**Security:** MUST use placeholders for URLs and credentials (e.g., `"<Use qa3Env.baseUrl>"`, `"<Use qa3Env.credentials.username>"`). See `.prompt-rules/security/index.md` for complete security rules.

### Scenario Structure

```gherkin
@tag1 @tag2
Scenario: <Scenario Name>
  Given <precondition>
  When <action>
  Then <expected result>
  And <additional assertion>
```

### Scenario Outline (Parameterized Testing)

**MUST use Scenario Outline** when:

- Testing with multiple user roles
- Testing with different input values
- Testing with different data combinations
- Any scenario where same logic needs different parameters

```gherkin
Scenario Outline: <Parameterized Scenario Name>
  Given <precondition with <parameter1>>
  When <action with <parameter2>>
  Then <expected result with <parameter3>>

  Examples:
    | parameter1 | parameter2 | parameter3 |
    | value1     | value2     | result1    |
    | value3     | value4     | result2    |
```

---

## Tags

**MUST assign appropriate tags** to every scenario (MUST):

- `@sequential` - For tests requiring sequential execution
- `@parallel` - For tests that can run in parallel
- `@login` - For tests that perform login
- `@assertion` - For assertion-only tests
- `@critical` - For critical path tests
- `@smoke` - For smoke tests
- `@regression` - For regression tests

**SHOULD use Allure tags** for better reporting (SHOULD - Recommended):

- `@allure.epic.Epic_Name` - Epic label for grouping related features (use underscores for spaces)
- `@allure.feature.Feature_Name` - Feature label (use underscores for spaces)
- `@allure.severity.critical` - Severity label (values: `critical`, `normal`, `minor`, `trivial`, `blocker`)
- `@allure.owner.Owner_Name` - Owner label (use underscores for spaces)

**Syntax:** Use dot notation without parentheses or quotes. Replace spaces with underscores.

**Example:**

```gherkin
@allure.epic.Template_Management
@allure.feature.Template_Creation
Feature: Template Creation
  ...

  @allure.severity.critical
  @allure.owner.QA_Team
  Scenario: ...
```

See `.prompt-rules/workflow/index.md` for complete Allure reporting rules.

---

## Step Definition Mapping

- **MUST ensure steps map to step definitions** that will be created (MUST)
- **MUST use consistent step wording** across scenarios (MUST)
- **MUST reuse common steps** (Given/When/Then) across scenarios (MUST)

---

## Examples

### Simple Scenario

```gherkin
Feature: Login Functionality
  As a user
  I want to login to the application
  So that I can access my dashboard

  Background:
    Given I navigate to the login page
    When I enter valid email
    And I enter valid password
    And I click the Sign In button
    Then I should be redirected to the dashboard

  @smoke @critical @sequential @login
  Scenario: Successful login with valid credentials
    Given I am on the dashboard
    When I verify dashboard elements
    Then I should see the dashboard heading
```

### Scenario Outline

```gherkin
Feature: User Role Testing
  As a system administrator
  I want to test different user roles
  So that I can verify role-based access

  Background:
    Given I navigate to the login page
    When I enter valid email
    And I enter valid password
    And I click the Sign In button
    Then I should be redirected to the dashboard

  @regression @sequential @login
  Scenario Outline: Verify dashboard for different user roles
    Given I am on the dashboard
    When I verify user role
    Then I should see "<expected_dashboard>"

    Examples:
      | expected_dashboard |
      | Admin dashboard    |
      | User dashboard     |
```

---

## Validation Checklist

**🚫🚫🚫 CRITICAL: VALIDATION CHECKLIST TODOS MUST BE CREATED AND FOLLOWED STRICTLY IN ORDER 🚫🚫🚫**

**MANDATORY WORKFLOW (MUST - NO EXCEPTIONS):**

1. **MUST create TODOs FIRST** for all validation checklist items before finalizing feature file (MUST - NO EXCEPTIONS)
   - Create TODOs using `todo_write` tool
   - Create one TODO for each checklist item below
   - Organize TODOs in the exact order listed

2. **MUST follow TODOs in strict sequential order** (MUST - NO EXCEPTIONS)
   - **MUST NOT skip any checklist item** (MUST NOT - FORBIDDEN)
   - **MUST NOT move to next TODO until current TODO is completed** (MUST - NO EXCEPTIONS)
   - **MUST mark TODO as completed** before moving to next (MUST - NO EXCEPTIONS)
   - **MUST NOT break the order** (MUST NOT - FORBIDDEN)
   - **MUST verify each item one by one** (MUST - NO EXCEPTIONS)

3. **MUST NOT finalize feature file** until all validation TODOs are completed (MUST NOT - FORBIDDEN)

**Validation Checklist Items (MUST create TODOs for each):**

1. [ ] Proper Gherkin syntax
2. [ ] Background section included
3. [ ] Login steps included in Background (MUST - NO EXCEPTIONS)
4. [ ] Tags assigned to scenarios
5. [ ] Allure tags added for better reporting (SHOULD - Recommended)
6. [ ] Scenario Outline used for parameterized testing (if needed)
7. [ ] No sensitive information (URLs, credentials) - use placeholders
8. [ ] Steps map to step definitions that will be created
9. [ ] Consistent step wording

**VIOLATION CONSEQUENCES:**

- Finalizing feature file without creating validation TODOs = INVALID (must create TODOs first)
- Skipping validation checklist items = INVALID (must complete all items)
- Breaking validation order = INVALID (must follow sequentially)
- Moving to next item before completing current = INVALID (must mark complete first)

See `.prompt-rules/.prompt-rules` for complete authentication and security rules.
