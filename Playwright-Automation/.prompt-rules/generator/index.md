# Generator Phase Rules

## Overview

The Generator phase is responsible for:

1. Reading feature file and test plan
2. **Reading Generator rules** (this file) before starting code generation
3. Observing application in headed mode browser
4. **Generating step definition files** (`tests/step-definitions/<feature>/<scenario>.steps.ts`)
5. **Generating action files** (`tests/actions/<feature>/<scenario>.actions.ts`)
6. Generating ONE scenario at a time, running it, waiting for it to pass

**Note:** For authentication, security, browser interaction, step definitions, action files, and Allure reporting rules, see `.prompt-rules/.prompt-rules`, `.prompt-rules/workflow/index.md`, `.prompt-rules/cucumber/step-definitions.md`, and `.prompt-rules/cucumber/action-files.md`. This file focuses on generator-specific workflow and requirements.

---

## Critical: Generator Phase Activation

**🚫🚫🚫 CRITICAL: WHEN USER APPROVES FEATURE FILE - READ GENERATOR RULES FIRST 🚫🚫🚫**

**MANDATORY WORKFLOW (MUST - NO EXCEPTIONS):**

1. **User approves feature file** → Feature file is ready
2. **User says "generate code" or "proceed"** → **MUST read `.prompt-rules/generator/index.md` FIRST** (MUST - NO EXCEPTIONS)
3. **MUST read `.prompt-rules/cucumber/step-definitions.md`** before generating step definitions (MUST - NO EXCEPTIONS)
4. **MUST read `.prompt-rules/cucumber/action-files.md`** before generating action files (MUST - NO EXCEPTIONS)
5. **ONLY AFTER reading all generator rules** → Proceed with code generation (MUST - NO EXCEPTIONS)

**CRITICAL:** Do NOT jump directly to code generation. MUST read generator rules first to understand the complete workflow, discovery process, validation requirements, and TODO structure.

---

## Critical: Todo Creation and Order Enforcement

**🚫🚫🚫 CRITICAL: TODOS MUST BE CREATED FIRST, THEN FOLLOWED STRICTLY IN ORDER 🚫🚫🚫**

**MANDATORY WORKFLOW (MUST - NO EXCEPTIONS):**

1. **MUST create TODOs FIRST** before starting any work (MUST - NO EXCEPTIONS)
   - Create TODOs using `todo_write` tool
   - List all tasks that need to be completed for the scenario
   - Organize TODOs in logical order (discovery → validation → code generation → testing)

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

## Generator Phase TODOs Structure

**For EACH scenario, create TODOs in this order:**

1. Read feature file and test plan
2. **Read `.prompt-rules/generator/index.md`** (this file - MUST read before starting code generation)
3. **Read `.prompt-rules/cucumber/step-definitions.md`** (MUST read before generating step definitions)
4. **Read `.prompt-rules/cucumber/action-files.md`** (MUST read before generating action files)
5. Create discovery script (if needed)
6. Run discovery script in headed mode
7. Complete discovery checklist (all 10 items)
8. Validate discovery completeness
9. Generate step definitions
10. Generate action files
11. Generate page objects (if new page)
12. Run test in headed mode
13. Verify test passes
14. Mark scenario complete, move to next scenario

**CRITICAL:** Generate ONE scenario at a time. Complete all TODOs for Scenario 1 before creating TODOs for Scenario 2.

---

## Sequential Test Generation (CRITICAL)

**🚫🚫🚫 CRITICAL: SEQUENTIAL TEST GENERATION (MUST - ONE BY ONE) 🚫🚫🚫**

**MANDATORY WORKFLOW FOR GENERATING MULTIPLE TEST SCENARIOS (MUST - NO EXCEPTIONS):**

- **MUST generate test cases ONE BY ONE** (MUST - NO EXCEPTIONS)
- **MUST NOT generate all test cases at once** (MUST NOT - STRICTLY FORBIDDEN)
- **MUST follow this exact workflow for EACH scenario** (MUST - NO EXCEPTIONS):
  1. **Generate step definitions and action files for Scenario 1 ONLY** (MUST)
  2. **Run the test** (`npm run test:cucumber -- tests/features/<feature>/<scenario>.feature --project=chromium --headed`) (MUST)
  3. **Wait for test to PASS** (MUST - verify test passes successfully)
  4. **ONLY AFTER Scenario 1 passes:** Generate Scenario 2 (MUST - do not proceed until Scenario 1 passes)
  5. **Continue this pattern** for all remaining scenarios (MUST - one by one, waiting for each to pass)

**VIOLATION CONSEQUENCES:**

- Generating multiple scenarios at once = INVALID (must be redone one by one)
- Generating Scenario 2 before Scenario 1 passes = INVALID (must wait)

---

## Browser Interaction (HEADED MODE ONLY)

**CRITICAL:** Browser interaction is REQUIRED in headed mode for code generation.

- **MUST run discovery scripts in headed mode** before generating code (MUST - NO EXCEPTIONS)
- **MUST run tests in headed mode** (`--headed` flag) to validate selectors (MUST - NO EXCEPTIONS)
- **MUST NOT use MCP browser tools** (MUST NOT - STRICTLY FORBIDDEN)

**CODE IS INVALID** if generated without discovery script execution and browser validation in headed mode.

See `.prompt-rules/.prompt-rules` for complete browser interaction rules.

---

## Generator Workflow

### Step 1: Read Feature File and Test Plan

- **MUST read feature file** from `tests/features/<feature>/<scenario>.feature` (MUST)
- **MUST read test plan** from `test-plans/<feature>/test-plan-<scenario>.md` (MUST)
- **MUST read planner observations** from `test-artifacts/planner-observations-<feature>-<timestamp>.json` (MUST)

### Step 2: Browser Observation (HEADED MODE ONLY)

**🚫🚫🚫 CRITICAL: MANDATORY DISCOVERY CHECKLIST - NO CODE GENERATION WITHOUT COMPLETION 🚫🚫🚫**

**BEFORE Creating ANY Code (Step Definitions, Actions, Page Objects):**

**MANDATORY DISCOVERY CHECKLIST (MUST COMPLETE ALL - NO EXCEPTIONS):**

- [ ] **Step 2.0:** Inspect DOM and Accessibility Tree (MUST - NO EXCEPTIONS)
  - [ ] **MUST inspect DOM structure** using browser DevTools (MUST - NO EXCEPTIONS)
  - [ ] **MUST inspect accessibility tree** using browser DevTools (MUST - NO EXCEPTIONS)
  - [ ] **MUST identify target elements** using Playwright's preferred locator strategies (MUST - NO EXCEPTIONS)
  - [ ] **MUST test locators** in browser console before using in code (MUST - NO EXCEPTIONS)
  - [ ] **MUST NOT use XPath** unless absolutely necessary (MUST NOT - STRICTLY FORBIDDEN)
  - [ ] **MUST NOT use brittle CSS selectors** (class names, IDs that may change) (MUST NOT - STRICTLY FORBIDDEN)
  - [ ] **MUST use locator priority order** (getByTestId → getByRole → getByLabel → getByText → scoped CSS) (MUST - NO EXCEPTIONS)
  - [ ] **MUST document locator strategy** for each element in temp file (MUST - NO EXCEPTIONS)

- [ ] **Step 2.1:** Check navigation strategy first (MUST - NO EXCEPTIONS)
  - [ ] Check target URL for query parameters or environment-specific values
  - [ ] Determine if direct navigation is possible
  - [ ] Use `getTargetUrlFromTags()` and `getNavigationStrategy()` from `src/utils/target-url.ts`
  - [ ] Document navigation strategy (direct vs indirect) in temp file

- [ ] **Step 2.2:** Run test in headed mode to navigate to target page (MUST - NO EXCEPTIONS)
  - [ ] **If direct navigation:** Use `page.goto(targetUrl)` directly
  - [ ] **If indirect navigation:** Navigate via UI (Login → Dashboard → Target page)
  - [ ] Verify page loads successfully
  - [ ] Document actual URL reached in temp file

- [ ] **Step 2.3:** Observe actual page structure in headed mode browser window (MUST - NO EXCEPTIONS)
  - [ ] Watch browser window to see actual page layout
  - [ ] Identify visible elements by observing them
  - [ ] Document what you actually SEE (not what you assume)
  - [ ] Note element positions, labels, and relationships

- [ ] **Step 2.4:** Take screenshots of page at key points (MUST - NO EXCEPTIONS)
  - [ ] Take full-page screenshot of target page
  - [ ] Take screenshots of key elements/interactions
  - [ ] Save screenshots to `test-artifacts/discovery/<feature>-<timestamp>-screenshots/`
  - [ ] Document screenshot paths in temp file

- [ ] **Step 2.5:** Capture HTML/page content (MUST - NO EXCEPTIONS)
  - [ ] Capture HTML structure using `page.content()`
  - [ ] Understand element structure from captured HTML
  - [ ] Save HTML to `test-artifacts/discovery/<feature>-<timestamp>.html`
  - [ ] Document HTML structure observations in temp file

- [ ] **Step 2.6:** Test locators manually using Playwright's preferred strategies (MUST - NO EXCEPTIONS)
  - [ ] **MUST inspect DOM and accessibility tree** for each target element (MUST - NO EXCEPTIONS)
  - [ ] **MUST test locators** in browser console or via simple test commands (MUST - NO EXCEPTIONS)
  - [ ] **MUST test getByTestId first** (if data-testid exists) (MUST - NO EXCEPTIONS)
  - [ ] **MUST test getByRole second** (button, textbox, heading, etc.) (MUST - NO EXCEPTIONS)
  - [ ] **MUST test getByLabel third** (for form inputs with labels) (MUST - NO EXCEPTIONS)
  - [ ] **MUST test getByText fourth** (for text content) (MUST - NO EXCEPTIONS)
  - [ ] **MUST use scoped CSS only as last resort** (MUST - NO EXCEPTIONS)
  - [ ] **MUST NOT use XPath** unless absolutely necessary (MUST NOT - STRICTLY FORBIDDEN)
  - [ ] **MUST NOT use brittle CSS selectors** (class names, IDs that may change) (MUST NOT - STRICTLY FORBIDDEN)
  - [ ] **MUST verify locators find correct elements** (MUST - NO EXCEPTIONS)
  - [ ] **MUST document which locator strategy works** for each element in temp file (MUST - NO EXCEPTIONS)

- [ ] **Step 2.7:** Test element behavior (MUST - NO EXCEPTIONS)
  - [ ] Enter invalid values and observe error messages
  - [ ] Enter valid values and observe success messages/popups
  - [ ] Test conditional elements (modals, warnings, etc.)
  - [ ] Document exact error/success message text as it appears in UI
  - [ ] Document conditional element behavior (when they appear/disappear)

- [ ] **Step 2.8:** Check network requests (MUST - NO EXCEPTIONS)
  - [ ] Observe network requests in browser DevTools
  - [ ] Identify API endpoints called during actions
  - [ ] Document actual API endpoint URLs
  - [ ] Document request/response patterns
  - [ ] Save network observations to temp file

- [ ] **Step 2.9:** Write discovered information to temp file (MUST - NO EXCEPTIONS)
  - [ ] Create temp file `test-artifacts/discovered-locators-<feature>-<timestamp>.json`
  - [ ] Write all discovered locators to temp file
  - [ ] Include navigation strategy in temp file
  - [ ] Include error/success messages in temp file
  - [ ] Include API endpoints in temp file
  - [ ] Include element behavior observations in temp file
  - [ ] Include screenshots paths in temp file

- [ ] **Step 2.10:** Validate discovery completeness (MUST - NO EXCEPTIONS)
  - [ ] Verify all required elements have locators
  - [ ] Verify all error messages documented
  - [ ] Verify all success messages documented
  - [ ] Verify navigation strategy documented
  - [ ] Verify API endpoints documented
  - [ ] Verify no assumptions made (everything observed)

**ONLY AFTER completing ALL checklist items above, proceed to create discovery script and generate code.**

**VIOLATION CONSEQUENCES:**

- Generating code without completing discovery checklist = INVALID (must be redone)
- Skipping any checklist item = INVALID (must complete all items)
- Making assumptions without observation = INVALID (must observe first)

**Discovery Script Creation (ONLY AFTER CHECKLIST COMPLETE):**

- [ ] Create discovery script in `tests/discovery/<feature>/` folder with correct locators from temp file (MUST - TEMPORARY FILE, CAN BE DELETED AFTER DISCOVERY)
- [ ] Use locators from temp file (not assumptions)
- [ ] Run discovery script in headed mode to validate
- [ ] Update temp file with validation results

### Step 3: Check Existing Locators First, Then Discover Only New Pages

**🚫🚫🚫 CRITICAL: CHECK EXISTING LOCATORS FIRST - DO NOT REDISCOVER (MUST - NO EXCEPTIONS) 🚫🚫🚫**

**BEFORE discovering locators for any page:**

1. **MUST check existing locators FIRST** (MUST - NO EXCEPTIONS):
   - Check `knowledge/selectors/<feature>-selectors.json` (MUST)
   - Check Page Object files (`pages/<feature>/<Feature>Page.ts`) (MUST)
   - Check `platform-knowledge/features/<feature>.md` (MUST)

2. **IF locators exist → USE THEM** (MUST - NO EXCEPTIONS):
   - **MUST NOT** rediscover locators for pages that already have locators (MUST NOT - STRICTLY FORBIDDEN)
   - **MUST use** existing locators to navigate through pages (MUST)
   - **MUST only discover** locators for the NEW page you're navigating to (MUST)

3. **IF locators do NOT exist → DISCOVER THEM** (MUST):
   - Only then automatically discover all locators on the NEW page
   - **MUST test multiple selector strategies** for each element (MUST)
   - **MUST follow locator priority order** (data-testid → getByRole → getByLabel → ARIA → scoped CSS) (MUST)
   - **MUST save discovered locators** to `knowledge/selectors/<feature>-selectors.json` immediately (MUST)

**Example:**

- Login page locators exist → Use them to login, DO NOT rediscover
- Navigate to ads page → Check if ads page locators exist
- If ads page locators exist → Use them, DO NOT rediscover
- Navigate to create ad page → Check if create ad page locators exist
- If create ad page locators do NOT exist → Discover them for this NEW page only

See `.prompt-rules/discovery/index.md` for complete automatic discovery rules.

### Step 4: Code Generation Validation (CRITICAL)

**🚫🚫🚫 CRITICAL: VALIDATE BEFORE GENERATING CODE 🚫🚫🚫**

**BEFORE generating ANY code (Step Definitions, Actions, Page Objects):**

**MANDATORY VALIDATION CHECKLIST (MUST COMPLETE ALL - NO EXCEPTIONS):**

- [ ] **Step 4.1:** Verify all locators exist in knowledge system (MUST - NO EXCEPTIONS)
  - [ ] Check `knowledge/selectors/<feature>-selectors.json` for required locators
  - [ ] Verify locators are documented with semantic IDs
  - [ ] Verify locators have `lastValidated` timestamp
  - [ ] If locators missing → MUST complete discovery first (Step 2 & 5.5)

- [ ] **Step 4.2:** Verify all URLs use environment config (MUST - NO EXCEPTIONS)
  - [ ] Check for hardcoded URLs in code to be generated
  - [ ] Replace with `envConfig.baseUrl` or `envConfig.loginUrl`
  - [ ] Verify navigation strategy uses `getTargetUrlFromTags()` and `getNavigationStrategy()`
  - [ ] Document URL source (environment config, not hardcoded)

- [ ] **Step 4.3:** Verify all error messages come from observation (MUST - NO EXCEPTIONS)
  - [ ] Check temp file for observed error messages
  - [ ] Verify error messages match exact text from UI
  - [ ] Verify no generic or guessed error messages
  - [ ] Document error message source (temp file, not assumptions)

- [ ] **Step 4.4:** Verify all success messages come from observation (MUST - NO EXCEPTIONS)
  - [ ] Check temp file for observed success messages
  - [ ] Verify success messages match exact text from UI
  - [ ] Verify no generic or guessed success messages
  - [ ] Document success message source (temp file, not assumptions)

- [ ] **Step 4.5:** Verify navigation strategy is correct (MUST - NO EXCEPTIONS)
  - [ ] Check temp file for navigation strategy (direct vs indirect)
  - [ ] Verify navigation strategy matches target URL requirements
  - [ ] Verify navigation uses correct helper functions
  - [ ] Document navigation strategy source (temp file, not assumptions)

- [ ] **Step 4.6:** Verify API endpoints come from observation (MUST - NO EXCEPTIONS)
  - [ ] Check temp file for observed API endpoints
  - [ ] Verify API endpoints match actual network requests
  - [ ] Verify no generic or guessed API endpoints
  - [ ] Document API endpoint source (temp file, not assumptions)

- [ ] **Step 4.7:** Verify element behavior comes from observation (MUST - NO EXCEPTIONS)
  - [ ] Check temp file for observed element behavior
  - [ ] Verify conditional elements documented (when they appear/disappear)
  - [ ] Verify element states documented (enabled/disabled, visible/hidden)
  - [ ] Document element behavior source (temp file, not assumptions)

- [ ] **Step 4.8:** Verify no assumptions made (MUST - NO EXCEPTIONS)
  - [ ] Verify all locators come from temp file or knowledge system
  - [ ] Verify all URLs come from environment config
  - [ ] Verify all error/success messages come from temp file
  - [ ] Verify navigation strategy comes from temp file
  - [ ] Verify API endpoints come from temp file
  - [ ] Verify element behavior comes from temp file
  - [ ] Document validation results in temp file

**ONLY AFTER completing ALL validation checklist items above, proceed to generate code.**

**VIOLATION CONSEQUENCES:**

- Generating code without completing validation checklist = INVALID (must be redone)
- Skipping any validation item = INVALID (must complete all items)
- Using assumptions instead of observations = INVALID (must observe first)

### Step 4.8: Generate Step Definitions

- **MUST use Cucumber decorators** (`@Given`, `@When`, `@Then`, `@And`, `@But`) (MUST)
- **MUST call action file methods** (MUST)
- **MUST NOT contain raw selectors** (MUST NOT)
- **MUST NOT contain Page Object logic** (MUST NOT - use action files)
- **MUST check `skipLogin` flag** before performing login/navigation (MUST - NO EXCEPTIONS)
- **MUST use singleton pattern** - Store action instances in World (MUST - NO EXCEPTIONS)

See `.prompt-rules/cucumber/step-definitions.md` for complete step definition rules.

### Step 5: Generate Action Files

- **MUST use Page Objects** for all interactions (MUST)
- **MUST NOT contain raw selectors** (MUST NOT)
- **MUST use validation logging** for all validations (MUST - NO EXCEPTIONS)
- **MUST NOT suppress test failures** in catch blocks (MUST NOT - STRICTLY FORBIDDEN)
- **MUST re-throw errors** if validation fails (MUST - NO EXCEPTIONS)

See `.prompt-rules/cucumber/action-files.md` for complete action file rules.

### Step 5.5: Discovery Script Requirements (CRITICAL)

**🚫🚫🚫 CRITICAL: DISCOVERY SCRIPTS MUST BE RUN BEFORE CODE GENERATION 🚫🚫🚫**

**MANDATORY WORKFLOW (MUST - NO EXCEPTIONS):**

1. **MUST create discovery script** if one doesn't exist (MUST - NO EXCEPTIONS)
   - Create discovery script in `tests/discovery/<feature>/discover-<purpose>.spec.ts`
   - **MUST use existing navigation patterns** in discovery script (MUST - NO EXCEPTIONS)
     - **MUST use** `DiscoveryNavigationHelper` for common navigation (login, Template Account, etc.)
     - **MUST use** existing Page Objects and Actions for navigation
     - **MUST NOT** re-implement navigation that already exists (MUST NOT - STRICTLY FORBIDDEN)
     - **MUST NOT** write navigation code based on assumptions (MUST NOT - STRICTLY FORBIDDEN)
   - Script MUST run in headed mode to observe actual behavior
   - Script MUST capture screenshots, error messages, and findings
   - Script MUST focus ONLY on discovering NEW elements/behaviors (not re-discovering navigation)

2. **MUST run discovery script in headed mode** before generating code (MUST - NO EXCEPTIONS)
   - Run script with `--headed` flag
   - Observe actual behavior in browser window
   - Capture all findings to temp file
   - Verify all required information is discovered

3. **MUST delete discovery script** after locators are saved to knowledge system (MUST - NO EXCEPTIONS)
   - Discovery scripts are TEMPORARY files
   - Delete after discovery is complete and locators are saved
   - Keep only the discovered information in knowledge system

**VIOLATION CONSEQUENCES:**

- Generating code without running discovery script = INVALID (must be redone)
- Re-implementing existing navigation = INVALID (must use existing patterns)
- Keeping discovery scripts after discovery = INVALID (must delete after saving)

### Step 6: Run Test and Validate

- **MUST run test** after generating step definitions and action files (MUST)
- **MUST wait for test to PASS** before proceeding to next scenario (MUST)
- **MUST use headed mode** to observe test execution (MUST)

---

## API Endpoint Discovery (CRITICAL)

**🚫🚫🚫 CRITICAL: DISCOVER ENDPOINTS FIRST - NO ASSUMPTIONS 🚫🚫🚫**

- ❌ **ABSOLUTELY FORBIDDEN:** Writing API endpoint patterns based on assumptions (MUST NOT - STRICTLY FORBIDDEN)
- ❌ **ABSOLUTELY FORBIDDEN:** Using generic patterns like `/login`, `/auth`, `/api` without verification (MUST NOT - STRICTLY FORBIDDEN)
- ✅ **MUST ALWAYS:** Create discovery script to capture actual API endpoints before writing code (MUST - NO EXCEPTIONS)
- ✅ **MUST ALWAYS:** Run discovery script in headed mode to observe network requests (MUST - NO EXCEPTIONS)
- ✅ **MUST ALWAYS:** Use actual discovered endpoints in code (MUST - NO EXCEPTIONS)
- ✅ **MUST ALWAYS:** Document discovered endpoints in discovery folder (MUST - NO EXCEPTIONS)

**Discovery Process:**

1. Create discovery script: `tests/discovery/<feature>/discover-<action>-api-endpoints.spec.ts`
2. Run script in headed mode to capture network requests
3. Identify actual API endpoint(s) called
4. Save results to `test-artifacts/discovery/<feature>-api-endpoints.json`
5. Update Page Object with actual endpoint
6. Document endpoint in discovery folder

---

## Error Handling Rules (CRITICAL - CI/CD RELIABILITY)

**🚫🚫🚫 CRITICAL: NO ERROR SUPPRESSION - FAIL NATURALLY 🚫🚫🚫**

- ❌ **ABSOLUTELY FORBIDDEN:** Suppressing or catching errors to force test pass (MUST NOT - STRICTLY FORBIDDEN)
- ❌ **ABSOLUTELY FORBIDDEN:** Using `.catch(() => {})` or `.catch(() => false)` to ignore errors (MUST NOT - STRICTLY FORBIDDEN)
- ❌ **ABSOLUTELY FORBIDDEN:** Adding logic like "element may appear later" or "ignore if not found" (MUST NOT - STRICTLY FORBIDDEN)
- ✅ **MUST ALWAYS:** Let tests fail naturally when errors occur (MUST - NO EXCEPTIONS)
- ✅ **MUST ALWAYS:** Focus on UI action success/failure (MUST - NO EXCEPTIONS)
- ✅ **MUST ALWAYS:** Monitor API calls in background and log failures to file (MUST - NO EXCEPTIONS)
- ✅ **MUST ALWAYS:** Pass test if UI action passes (even if API fails) (MUST - NO EXCEPTIONS)
- ✅ **MUST ALWAYS:** Fail test only if UI action fails (or both UI and API fail) (MUST - NO EXCEPTIONS)
- ✅ **MUST ALWAYS:** Use minimal retries (1-2 max) (MUST - NO EXCEPTIONS)
- ✅ **MUST ALWAYS:** Use proper waits only where necessary (MUST - NO EXCEPTIONS)
- ✅ **MUST ALWAYS:** Surface errors clearly with descriptive messages (MUST - NO EXCEPTIONS)

See `.prompt-rules/cucumber/action-files.md` for complete error handling rules and examples.

---

## Allure Reporting Integration

**Allure is fully integrated and initialized automatically in hooks:**

- Artifacts are attached automatically (screenshots, videos, traces, logs on failure)
- Performance metrics are tracked automatically (test duration, API times, page load times)
- Use Allure helper functions when generating code for key steps (recommended)
- Add Allure tags to feature files when generating (recommended)

**Allure Helper Functions Available:**

- `attachScreenshot(page, name)` - Attach screenshot at key steps
- `addStep(name, status)` - Add custom step for complex actions
- `addDescription(text, type)` - Add description for complex scenarios
- `addLink(url, name, type)` - Add links to requirements/bugs
- `addParameter(name, value)` - Add test data parameters
- `addMetric(name, value, unit)` - Add performance metrics

See `.prompt-rules/workflow/index.md` for complete Allure reporting rules.

---

## Code Generation Rules

### Authentication Rules (CRITICAL)

**CRITICAL:** Authentication state management is implemented. When generating code:

- **MUST generate step definitions** that check `this.skipLogin` flag (MUST - NO EXCEPTIONS)
- **MUST generate navigation steps** that skip if already on target page when `skipLogin === true` (MUST - NO EXCEPTIONS)
- **MUST use singleton pattern** - Store action instances in World (MUST - NO EXCEPTIONS)
- **MUST NOT use `.auth()` method** (MUST NOT - STRICTLY FORBIDDEN)
- **MUST NOT use cookie-based authentication directly** (MUST NOT - STRICTLY FORBIDDEN)

See `.prompt-rules/.prompt-rules` for complete authentication rules.

### Validation Logging (CRITICAL)

**When generating action files, MUST use validation logging for all validations:**

- **MUST use `logErrorValidation()`** when verifying error messages (MUST - NO EXCEPTIONS)
- **MUST use `logPopupValidation()`** when verifying popup messages (MUST - NO EXCEPTIONS)
- **MUST use `logStatusValidation()`** when verifying status/state (MUST - NO EXCEPTIONS)
- **MUST log both success and failure cases** (MUST - NO EXCEPTIONS)
- **MUST include page URL in log** (MUST - NO EXCEPTIONS)
- **MUST NOT log in catch blocks** (MUST NOT - STRICTLY FORBIDDEN)
- **MUST NOT suppress errors** - tests must FAIL if validation fails (MUST NOT - STRICTLY FORBIDDEN)

See `.prompt-rules/cucumber/action-files.md` for complete validation logging rules and examples.

### Parallel Execution Support

**For parallel execution across three browsers:**

- **MUST use `getBrowserCredentials()` utility** when generating login step definitions (MUST)
- **MUST access browser type** from Cucumber World (`this.browserType`) (MUST)
- **MUST generate step definitions** that use browser-specific credentials (MUST)

See `.prompt-rules/cucumber/step-definitions.md` for complete parallel execution rules.

### Page Objects

- **MUST use validated selectors only** (MUST)
- **MUST inspect DOM and accessibility tree** before creating locators (MUST - NO EXCEPTIONS)
- **MUST follow locator priority order** (getByTestId → getByRole → getByLabel → getByText → scoped CSS) (MUST - NO EXCEPTIONS)
- **MUST NOT use XPath** unless absolutely necessary (MUST NOT - STRICTLY FORBIDDEN)
- **MUST NOT use brittle CSS selectors** (class names, IDs that may change) (MUST NOT - STRICTLY FORBIDDEN)
- **MUST extend BasePage** (MUST)

---

## Chrome-First Testing Strategy

**CRITICAL:** Follow Chrome-first testing strategy for efficiency and quality.

- **Generator Phase:** Generate tests for Chromium ONLY initially, wait for user confirmation before expanding to Firefox/WebKit

See `.prompt-rules/workflow/chrome-first.md` for complete Chrome-first rules.

---

## Codegen-Generated Code Handling (CRITICAL)

**🚫🚫🚫 CRITICAL: CODEGEN CODE MUST BE VALIDATED AND REWRITTEN 🚫🚫🚫**

**If user provides Codegen-generated code, MUST follow this workflow:**

### Step 1: Analyze Codegen Output First (MUST - NO EXCEPTIONS)

- ✅ **MUST read and understand** the complete Codegen-generated code (MUST - NO EXCEPTIONS)
- ✅ **MUST identify** the workflow implemented in Codegen code (MUST - NO EXCEPTIONS)
- ✅ **MUST document** the navigation path used by Codegen (MUST - NO EXCEPTIONS)
- ✅ **MUST document** the locator strategies used by Codegen (MUST - NO EXCEPTIONS)
- ✅ **MUST document** the interaction patterns used by Codegen (MUST - NO EXCEPTIONS)
- ❌ **MUST NOT assume** Codegen code is correct by default (MUST NOT - STRICTLY FORBIDDEN)
- ❌ **MUST NOT use** Codegen code without validation (MUST NOT - STRICTLY FORBIDDEN)

### Step 2: Update Knowledge Based on Codegen Workflow (MUST - NO EXCEPTIONS)

- ✅ **MUST update** knowledge system with Codegen workflow observations (MUST - NO EXCEPTIONS)
- ✅ **MUST save** Codegen findings to `test-artifacts/discovery/` folder (MUST - NO EXCEPTIONS)

### Step 3: Validate Codegen Locators (MUST - NO EXCEPTIONS)

- ✅ **MUST validate** all Codegen locators in headed mode browser (MUST - NO EXCEPTIONS)
- ✅ **MUST test** each locator individually to verify it works (MUST - NO EXCEPTIONS)
- ❌ **MUST NOT assume** Codegen locators are correct by default (MUST NOT - STRICTLY FORBIDDEN)

### Step 4: Re-Create Discovery Process (MUST - NO EXCEPTIONS)

- ✅ **MUST follow** Planner phase discovery rules (MUST - NO EXCEPTIONS)
- ✅ **MUST complete** all 7 observation steps (MUST - NO EXCEPTIONS)
- ✅ **MUST create** discovery script if needed (MUST - NO EXCEPTIONS)

### Step 5: Apply Discovery Rules Consistently (MUST - NO EXCEPTIONS)

- ✅ **MUST evaluate** Codegen locators against our locator strategy (MUST - NO EXCEPTIONS)
- ✅ **MUST follow** locator priority order (MUST - NO EXCEPTIONS)
- ✅ **MUST replace** Codegen locators with higher-priority locators when possible (MUST - NO EXCEPTIONS)

### Step 6: Rewrite Using Standard Patterns (MUST - NO EXCEPTIONS)

- ✅ **MUST rewrite** Codegen code using our standard patterns (MUST - NO EXCEPTIONS)
- ✅ **MUST use** Page Objects, Action Files, Step Definitions structure (MUST - NO EXCEPTIONS)
- ✅ **MUST NOT** copy Codegen code directly (MUST NOT - STRICTLY FORBIDDEN)

### Step 7: Fix Locators Intelligently When Required (MUST - NO EXCEPTIONS)

- ✅ **MUST keep** working Codegen locators (MUST - NO EXCEPTIONS)
- ✅ **MUST replace** failing Codegen locators with working ones (MUST - NO EXCEPTIONS)
- ✅ **MUST test** replacement locators in headed mode (MUST - NO EXCEPTIONS)

**VIOLATION CONSEQUENCES:**

- Using Codegen code without validation = INVALID (must validate first)
- Skipping discovery process = INVALID (must create discovery script)
- Using Codegen locators without testing = INVALID (must test in headed mode)
- Copying Codegen code directly = INVALID (must rewrite using our patterns)

See `.prompt-rules/discovery/index.md` for complete discovery rules.

---

## Validation Checklist

**🚫🚫🚫 CRITICAL: VALIDATION CHECKLIST TODOS MUST BE CREATED AND FOLLOWED STRICTLY IN ORDER 🚫🚫🚫**

**MANDATORY WORKFLOW (MUST - NO EXCEPTIONS):**

1. **MUST create TODOs FIRST** for all validation checklist items before finalizing code generation (MUST - NO EXCEPTIONS)
   - Create TODOs using `todo_write` tool
   - Create one TODO for each checklist item below
   - Organize TODOs in the exact order listed

2. **MUST follow TODOs in strict sequential order** (MUST - NO EXCEPTIONS)
   - **MUST NOT skip any checklist item** (MUST NOT - FORBIDDEN)
   - **MUST NOT move to next TODO until current TODO is completed** (MUST - NO EXCEPTIONS)
   - **MUST mark TODO as completed** before moving to next (MUST - NO EXCEPTIONS)
   - **MUST NOT break the order** (MUST NOT - FORBIDDEN)
   - **MUST verify each item one by one** (MUST - NO EXCEPTIONS)

3. **MUST NOT finalize code generation** until all validation TODOs are completed (MUST NOT - FORBIDDEN)

**Validation Checklist Items (MUST create TODOs for each):**

1. [ ] Read feature file and test plan
2. [ ] Read `.prompt-rules/generator/index.md` (this file - MUST read before starting code generation)
3. [ ] Read `.prompt-rules/cucumber/step-definitions.md` (MUST read before generating step definitions)
4. [ ] Read `.prompt-rules/cucumber/action-files.md` (MUST read before generating action files)
5. [ ] Completed all 10 discovery checklist items (MUST - NO EXCEPTIONS)
6. [ ] Checked existing locators before discovering new ones (MUST - NO EXCEPTIONS)
7. [ ] Completed all 8 code generation validation checklist items (MUST - NO EXCEPTIONS)
8. [ ] Generated step definitions with `skipLogin` checks (MUST - NO EXCEPTIONS)
9. [ ] Generated step definitions using singleton pattern (MUST - NO EXCEPTIONS)
10. [ ] Generated action files with validation logging (MUST - NO EXCEPTIONS)
11. [ ] Generated action files without error suppression (MUST - NO EXCEPTIONS)
12. [ ] Error message validations logged using `logErrorValidation()` (MUST - NO EXCEPTIONS)
13. [ ] Popup message validations logged using `logPopupValidation()` (MUST - NO EXCEPTIONS)
14. [ ] Status validations logged using `logStatusValidation()` (MUST - NO EXCEPTIONS)
15. [ ] No hardcoded URLs - all use environment config (MUST - NO EXCEPTIONS)
16. [ ] No hardcoded error/success messages - all from observation (MUST - NO EXCEPTIONS)
17. [ ] Navigation strategy uses `getTargetUrlFromTags()` and `getNavigationStrategy()` (MUST - NO EXCEPTIONS)
18. [ ] API endpoints discovered and documented (MUST - NO EXCEPTIONS)
19. [ ] Ran test in headed mode (MUST - NO EXCEPTIONS)
20. [ ] Test passed (MUST - NO EXCEPTIONS)
21. [ ] Saved new locators to knowledge system (MUST - NO EXCEPTIONS)
22. [ ] Updated `target-url.ts` if new navigation pattern discovered (MUST - NO EXCEPTIONS)
23. [ ] If Codegen code provided: Analyzed Codegen output and workflow (MUST - NO EXCEPTIONS)
24. [ ] If Codegen code provided: Validated all Codegen locators in headed mode (MUST - NO EXCEPTIONS)
25. [ ] If Codegen code provided: Re-created discovery process following Planner phase rules (MUST - NO EXCEPTIONS)
26. [ ] If Codegen code provided: Rewrote Codegen code using standard patterns (MUST - NO EXCEPTIONS)

**VIOLATION CONSEQUENCES:**

- Finalizing code generation without creating validation TODOs = INVALID (must create TODOs first)
- Skipping validation checklist items = INVALID (must complete all items)
- Breaking validation order = INVALID (must follow sequentially)
- Moving to next item before completing current = INVALID (must mark complete first)
- Generating code without reading generator rules = INVALID (must read generator rules first)
- Generating code without completing discovery checklist = INVALID (must complete discovery first)
- Using assumptions instead of observations = INVALID (must observe first)

See `.prompt-rules/.prompt-rules` for complete authentication and security rules.
