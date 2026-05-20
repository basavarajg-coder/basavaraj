# Planner Phase Rules

## Overview

The Planner phase is responsible for:

1. Reading ALL knowledge and platform knowledge
2. **Reading Planner rules** (this file) before starting test plan creation
3. Observing the application in headed mode browser
4. Creating a detailed test plan
5. **Generating feature file with Gherkin syntax** (ONLY after user approval)

**Note:** For authentication, security, browser interaction, and feature file syntax rules, see `.prompt-rules/.prompt-rules`, `.prompt-rules/workflow/index.md`, and `.prompt-rules/cucumber/feature-files.md`. This file focuses on planner-specific workflow and requirements.

---

## Critical: Planner Phase Activation

**🚫🚫🚫 CRITICAL: WHEN USER SAYS "CREATE THE TEST" - READ PLANNER RULES FIRST 🚫🚫🚫**

**MANDATORY WORKFLOW (MUST - NO EXCEPTIONS):**

1. **User provides knowledge** → Knowledge is read
2. **User says "create the test" or similar** → **MUST read `.prompt-rules/planner/index.md` FIRST** (MUST - NO EXCEPTIONS)
3. **ONLY AFTER reading planner rules** → Proceed with test plan creation (MUST - NO EXCEPTIONS)

**CRITICAL:** Do NOT jump directly to test plan creation. MUST read planner rules first to understand the complete workflow, TODO structure, observation steps, and validation requirements.

---

## Critical: Todo Creation and Order Enforcement

**🚫🚫🚫 CRITICAL: TODOS MUST BE CREATED FIRST, THEN FOLLOWED STRICTLY IN ORDER 🚫🚫🚫**

**MANDATORY WORKFLOW (MUST - NO EXCEPTIONS):**

1. **MUST create TODOs FIRST** before starting any work (MUST - NO EXCEPTIONS)
   - Create TODOs using `todo_write` tool
   - List all tasks that need to be completed
   - Organize TODOs in logical order

2. **MUST follow TODOs in strict sequential order** (MUST - NO EXCEPTIONS)
   - **MUST NOT skip any TODO** (MUST NOT - FORBIDDEN)
   - **MUST NOT move to next TODO until current TODO is completed** (MUST - NO EXCEPTIONS)
   - **MUST mark TODO as completed** before moving to next (MUST - NO EXCEPTIONS)
   - **MUST NOT break the order** (MUST NOT - FORBIDDEN)

3. **MUST NOT start implementing** until TODOs are created (MUST NOT - FORBIDDEN)
   - **MUST NOT write code** before creating TODOs (MUST NOT - FORBIDDEN)
   - **MUST NOT create files** before creating TODOs (MUST NOT - FORBIDDEN)
   - **MUST NOT run tests** before creating TODOs (MUST NOT - FORBIDDEN)

**VIOLATION CONSEQUENCES:**

- Starting work without creating TODOs = INVALID (must create TODOs first)
- Skipping TODOs = INVALID (must complete in order)
- Breaking TODO order = INVALID (must follow sequentially)
- Moving to next TODO before completing current = INVALID (must mark complete first)

---

## Planner Phase TODOs Structure

**The Planner phase is divided into TWO separate TODO groups:**

### TODO Group 1: Planning Phase (Test Plan Creation)

**This group covers:**

- Reading knowledge
- Reading planner rules
- Cross-feature impact analysis
- Browser observation
- Creating test plan (including verification scenarios for affected features)
- **STOP HERE** - Wait for user review and approval

**TODOs for Planning Phase:**

1. Read ALL knowledge files (knowledge/ and platform-knowledge/)
2. **Read `.prompt-rules/planner/index.md`** (this file - MUST read before starting test plan creation)
3. **Analyze cross-feature impacts** (MUST - NO EXCEPTIONS)
   - Read platform knowledge files to understand feature relationships
   - Read existing feature files to identify dependencies
   - Read existing test plans to understand test coverage
   - Identify which existing features might be affected
4. Run browser observation in headed mode
5. Complete all 7 observation steps
6. Create test plan document (including cross-feature impact analysis and verification scenarios)
7. **WAIT for user review and approval**

### TODO Group 2: Feature File Generation Phase (ONLY After User Approval)

**This group covers:**

- Generating feature file
- **ONLY starts after user explicitly says "generate feature" or "proceed"**

**TODOs for Feature File Generation Phase:**

1. **Read `.prompt-rules/cucumber/feature-files.md`** (MUST read before generating feature file - NO EXCEPTIONS)
2. Generate feature file based on approved test plan
3. Use proper Gherkin syntax
4. Include Background section with login
5. Add appropriate tags
6. **Include verification scenarios for affected features** (from cross-feature impact analysis)
7. Use naming convention for verification scenarios: "Verify <Existing Feature> Still Works After <New Feature>"
8. Save feature file to correct location

**CRITICAL:** Feature file generation TODOs are ONLY created AFTER user approves the test plan.

---

## Critical: Read All Knowledge First

**STEP 0: Read ALL Internal Knowledge FIRST** (MUST - NO EXCEPTIONS)

- **MUST automatically read ALL knowledge BEFORE planning** (MUST - NO EXCEPTIONS):
  - Read `knowledge/manifest.json` and ALL learned knowledge files
  - Read `platform-knowledge/manifest.json` and ALL relevant platform knowledge files
- **ONLY AFTER reading all knowledge, proceed to Planner Observation Workflow** (MUST - NO EXCEPTIONS)

See `.prompt-rules/knowledge/index.md` for complete knowledge system rules.

---

## Browser Interaction (HEADED MODE ONLY)

**CRITICAL:** Browser interaction is REQUIRED in headed mode for planning.

- **MUST run tests in headed mode** (`--headed` flag) to observe application (MUST - NO EXCEPTIONS)
- **MUST NOT use MCP browser tools** (MUST NOT - STRICTLY FORBIDDEN)

**PLAN IS INVALID** if created without browser interaction in headed mode.

See `.prompt-rules/.prompt-rules` for complete browser interaction rules.

---

## Planner Observation Workflow (MUST FOLLOW IN EXACT ORDER)

**BEFORE creating the test plan, Planner MUST complete ALL 7 observation steps:**

### STEP 1: Navigate to Target Page and Observe UI (HEADED MODE ONLY)

- **MUST use existing navigation patterns** to reach target page (MUST - NO EXCEPTIONS)
  - **MUST use** `DiscoveryNavigationHelper` for common navigation (login, Template Account, etc.)
  - **MUST use** existing Page Objects and Actions for navigation
  - **MUST NOT** re-implement navigation that already exists (MUST NOT - STRICTLY FORBIDDEN)
  - **MUST NOT** write navigation code based on assumptions (MUST NOT - STRICTLY FORBIDDEN)
- **MUST run discovery script in headed mode** to navigate to target page (MUST - NO EXCEPTIONS)
- **MUST observe page loading** in headed mode browser window (MUST)
- **MUST verify page is accessible** by observing in headed mode (MUST)
- **MUST observe UI elements** visually in browser window (MUST - NO EXCEPTIONS)
- **MUST NOT generate any code** during Planner phase (MUST NOT - STRICTLY FORBIDDEN)
- **MUST ONLY navigate and observe** - code generation happens in Generator phase (MUST - NO EXCEPTIONS)

### STEP 2: Observe Actual Page Structure (HEADED MODE ONLY)

- **MUST watch browser window** to see what elements are actually present (MUST)
- **MUST observe page layout** in headed mode browser window (MUST)
- **MUST identify visible elements** by observing them in browser window (MUST)
- **MUST document what you actually SEE** (not what you assume) (MUST)
- **MUST enter invalid values** and observe error messages that appear (MUST)
- **MUST enter valid values** and observe success messages/popups that appear (MUST)
- **MUST capture screenshots** of error messages and popups (MUST)
- **MUST document exact error message text** as it appears in UI (MUST)
- **MUST identify all popup messages** (e.g., "Please wait", loading indicators) (MUST)
- **MUST NOT inspect DOM or generate locators** during Planner phase (MUST NOT - STRICTLY FORBIDDEN)
- **MUST ONLY observe UI visually** - DOM inspection and locator generation happen in Generator phase (MUST - NO EXCEPTIONS)

### STEP 3: Take Screenshots

- **MUST take screenshots** of page at key points (MUST)
- **MUST save screenshots** to `test-artifacts/` folder (MUST)
- **MUST use fullPage screenshots** when possible (MUST)

### STEP 4: Capture HTML/Page Content

- **MUST capture HTML structure** using `page.content()` (MUST)
- **MUST understand element structure** from captured HTML (MUST)

### STEP 5: Observe UI Elements (NO CODE GENERATION)

- **MUST observe UI elements visually** in browser window (MUST)
- **MUST count elements** by visual observation (MUST)
- **MUST NOT test locators** during Planner phase (MUST NOT - STRICTLY FORBIDDEN)
- **MUST NOT generate any code** during Planner phase (MUST NOT - STRICTLY FORBIDDEN)
- **MUST ONLY observe and document** - locator testing happens in Generator phase (MUST - NO EXCEPTIONS)

### STEP 6: Write Observations to Temp File (NO LOCATOR DISCOVERY)

- **MUST create temp file** `test-artifacts/planner-observations-<feature>-<timestamp>.json` (MUST)
- **MUST write all observations** to temp file in JSON format (MUST)
- **MUST include element descriptions** and what you actually saw (MUST)
- **MUST document UI elements** visually observed (MUST)
- **MUST NOT discover locators** during Planner phase (MUST NOT - STRICTLY FORBIDDEN)
- **MUST NOT generate any code** during Planner phase (MUST NOT - STRICTLY FORBIDDEN)
- **MUST ONLY document observations** - locator discovery happens in Generator phase (MUST - NO EXCEPTIONS)

See `.prompt-rules/discovery/index.md` for automatic locator discovery rules.

### STEP 7: Document Browser Observations

- **MUST document what was observed** before creating plan (MUST)
- **MUST NOT document assumptions** (MUST NOT - only document what you actually saw)

**ONLY AFTER completing all 7 steps, you may create the test plan.**

---

## Test Plan Requirements

Plan MUST include:

- Test type: UI or API
- Feature name
- Scenarios to implement (happy path + negative + edge cases)
- Preconditions / test data (use placeholders, NOT actual values)
- Step-by-step flow for each scenario
- Assertions for each scenario
- **Parameterized Testing Analysis:**
  - MUST identify if test needs single scenario or multiple scenarios
  - MUST check for scenarios requiring parameterized testing (dropdowns, user roles, test data variations)
  - If parameterized: MUST plan Scenario Outline with Examples table
- Execution strategy (sequential/parallel)
- Tags to assign (`@sequential`, `@login`, `@critical`, etc.)
- Elements to discover (for UI tests)
- File structure to create
- **Cross-Feature Impact Analysis:**
  - MUST check if new feature affects existing features (MUST - NO EXCEPTIONS)
  - MUST identify which existing features might be impacted (MUST - NO EXCEPTIONS)
  - MUST add verification scenarios for affected features (MUST - NO EXCEPTIONS)

**CRITICAL:** MUST write plan to `test-plans/<feature>/test-plan-<scenario>.md` (organized by feature folder, NOT in root directory)

---

## Critical: Cross-Feature Impact Analysis

**🚫🚫🚫 CRITICAL: CHECK CROSS-FEATURE IMPACTS BEFORE CREATING TEST PLAN 🚫🚫🚫**

**MANDATORY WORKFLOW (MUST - NO EXCEPTIONS):**

1. **MUST analyze cross-feature impacts** before creating test plan (MUST - NO EXCEPTIONS)
   - Read platform knowledge files (`platform-knowledge/features/*.md`)
   - Read existing feature files (`tests/features/**/*.feature`)
   - Read existing test plans (`test-plans/**/*.md`)
   - Identify relationships between features based on platform knowledge

2. **MUST identify affected features** (MUST - NO EXCEPTIONS)
   - Check if new feature modifies shared data (users, accounts, organizations, etc.)
   - Check if new feature changes shared workflows (login, navigation, permissions, etc.)
   - Check if new feature affects shared UI components (modals, forms, tables, etc.)
   - Check if new feature changes API endpoints used by other features
   - Check if new feature modifies authentication/authorization that affects other features

3. **MUST add verification scenarios** for affected features (MUST - NO EXCEPTIONS)
   - Add scenarios to verify existing features still work correctly
   - Add scenarios in the SAME feature file or create separate verification scenarios
   - Use naming convention: "Verify <Existing Feature> Still Works After <New Feature>"
   - Include these scenarios in test plan

**Examples of Cross-Feature Impacts:**

- **Account Management affects People Management:**
  - If account tests modify user accounts → Add scenario: "Verify People section still works after account changes"
  - If account tests change permissions → Add scenario: "Verify People section permissions still work correctly"

- **People Management affects Asset Sources:**
  - If people tests modify user roles → Add scenario: "Verify Asset Sources access still works with updated roles"
  - If people tests change organization structure → Add scenario: "Verify Asset Sources organization filtering still works"

- **Login/Authentication affects all features:**
  - If login tests change authentication flow → Add scenarios to verify all features still authenticate correctly

- **Navigation changes affect all features:**
  - If navigation tests change menu structure → Add scenarios to verify all features can still navigate correctly

**VIOLATION CONSEQUENCES:**

- Creating test plan without cross-feature impact analysis = INVALID (must analyze impacts first)
- Not adding verification scenarios for affected features = INVALID (must add verification scenarios)
- Skipping impact analysis = INVALID (must check all relationships)

---

## Feature File Generation (CUCUMBER BDD)

**AFTER creating test plan, MUST generate feature file** (MUST - NO EXCEPTIONS)

**CRITICAL:** Feature file MUST include verification scenarios for affected features identified in cross-feature impact analysis (MUST - NO EXCEPTIONS)

### Feature File Requirements

- **Location:** `tests/features/<feature>/<scenario>.feature`
- **Format:** Gherkin syntax (Feature, Background, Scenario, Scenario Outline)
- **MUST include Background section** with login steps (MUST - NO EXCEPTIONS)
- **MUST use placeholders** for URLs and credentials (MUST - NO EXCEPTIONS)
- **MUST use Scenario Outline** for parameterized testing when needed (MUST)
- **MUST assign appropriate tags** to scenarios (MUST)

**CRITICAL:** Authentication state management is implemented. Login steps in Background will be automatically skipped if valid auth state exists. However, login steps MUST still be included in Background.

See `.prompt-rules/cucumber/feature-files.md` for complete feature file generation rules.

### Scenario Outline Usage

- **MUST use Scenario Outline** when multiple scenarios share same flow but different data (MUST)
- **MUST list all parameter values** in Examples table (MUST)
- **MUST identify parameterized scenarios** during browser observation (MUST)

### Tags

- **MUST assign appropriate tags** to scenarios:
  - `@sequential` or `@parallel` (execution mode)
  - `@login` (if test performs login)
  - `@critical`, `@smoke`, `@regression` (as needed)
  - Allure tags (recommended)

---

## User Approval Required

- **DO NOT generate feature file until user reviews and confirms the test plan** (MUST NOT)
- After Planner completes Planning Phase TODOs (test plan creation), **WAIT for user to review and confirm**
- **ONLY AFTER user explicitly says "generate feature" or "proceed":** Create Feature File Generation TODOs and generate feature file
- **DO NOT generate code (step definitions/actions) until user reviews and confirms the feature file** (MUST NOT)
- Only proceed with code generation (Generator phase) after user explicitly confirms feature file

---

## Validation Checklist

**🚫🚫🚫 CRITICAL: VALIDATION CHECKLIST TODOS MUST BE CREATED AND FOLLOWED STRICTLY IN ORDER 🚫🚫🚫**

**MANDATORY WORKFLOW (MUST - NO EXCEPTIONS):**

1. **MUST create TODOs FIRST** for all validation checklist items before finalizing test plan or feature file (MUST - NO EXCEPTIONS)
   - Create TODOs using `todo_write` tool
   - Create one TODO for each checklist item below
   - Organize TODOs in the exact order listed

2. **MUST follow TODOs in strict sequential order** (MUST - NO EXCEPTIONS)
   - **MUST NOT skip any checklist item** (MUST NOT - FORBIDDEN)
   - **MUST NOT move to next TODO until current TODO is completed** (MUST - NO EXCEPTIONS)
   - **MUST mark TODO as completed** before moving to next (MUST - NO EXCEPTIONS)
   - **MUST NOT break the order** (MUST NOT - FORBIDDEN)
   - **MUST verify each item one by one** (MUST - NO EXCEPTIONS)

3. **MUST NOT finalize test plan or feature file** until all validation TODOs are completed (MUST NOT - FORBIDDEN)

### Planning Phase Validation Checklist (MUST create TODOs for each):

1. [ ] Read ALL knowledge files (knowledge/ and platform-knowledge/)
2. [ ] Read `.prompt-rules/planner/index.md` (this file - MUST read before starting test plan creation)
3. [ ] Completed cross-feature impact analysis (MUST - NO EXCEPTIONS)
4. [ ] Identified affected features (MUST - NO EXCEPTIONS)
5. [ ] Completed all 7 observation steps in headed mode
6. [ ] Documented observations in temp file
7. [ ] Checked existing locators before discovering new ones
8. [ ] Created test plan file in `test-plans/<feature>/` folder (organized by feature)
9. [ ] Test plan includes cross-feature impact analysis section
10. [ ] Test plan includes verification scenarios for affected features
11. [ ] Test plan includes parameterized testing analysis (if applicable)
12. [ ] Test plan uses placeholders for URLs/credentials (NOT actual values)
13. [ ] Test plan includes all required sections (test type, scenarios, preconditions, assertions, etc.)
14. [ ] WAITING for user review and approval (MUST - NO EXCEPTIONS)

### Feature File Generation Phase Validation Checklist (ONLY After User Approval):

1. [ ] User approved test plan (MUST - NO EXCEPTIONS)
2. [ ] Created Feature File Generation TODOs (MUST - NO EXCEPTIONS)
3. [ ] Read `.prompt-rules/cucumber/feature-files.md` (MUST - NO EXCEPTIONS)
4. [ ] Followed TODOs in strict order (MUST - NO EXCEPTIONS)
5. [ ] Generated feature file in `tests/features/<feature>/` folder
6. [ ] Feature file uses proper Gherkin syntax
7. [ ] Login steps included in Background section (MUST - NO EXCEPTIONS)
8. [ ] Background section uses placeholders for URLs/credentials (NOT actual values)
9. [ ] Used Scenario Outline for parameterized testing (if needed)
10. [ ] Assigned appropriate tags to scenarios
11. [ ] Added Allure tags for better reporting (SHOULD - Recommended)
12. [ ] Included verification scenarios for affected features (MUST - NO EXCEPTIONS)
13. [ ] Verification scenarios follow naming convention: "Verify <Existing Feature> Still Works After <New Feature>"
14. [ ] No sensitive information (URLs, credentials) - use placeholders
15. [ ] Steps map to step definitions that will be created
16. [ ] Consistent step wording

**VIOLATION CONSEQUENCES:**

- Finalizing test plan/feature file without creating validation TODOs = INVALID (must create TODOs first)
- Skipping validation checklist items = INVALID (must complete all items)
- Breaking validation order = INVALID (must follow sequentially)
- Moving to next item before completing current = INVALID (must mark complete first)
- Creating test plan without reading planner rules = INVALID (must read planner rules first)
- Creating test plan without cross-feature impact analysis = INVALID (must analyze impacts first)
- Not adding verification scenarios for affected features = INVALID (must add verification scenarios)

See `.prompt-rules/.prompt-rules` for complete authentication and security rules.
