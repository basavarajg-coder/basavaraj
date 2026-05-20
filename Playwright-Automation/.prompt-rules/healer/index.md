# Healer Phase Rules

## Overview

The Healer phase automatically fixes failing tests. It activates when:

1. Test fails (assertion failure, timeout, error)
2. Selector breaks or element not found
3. User explicitly requests: "heal this test", "fix this test", "debug this test"
4. **User requests to fix existing code that requires browser interaction** (MUST - NO EXCEPTIONS)

**Note:** For authentication, security, browser interaction, step definitions, action files, and Allure reporting rules, see `.prompt-rules/.prompt-rules`, `.prompt-rules/workflow/index.md`, `.prompt-rules/cucumber/step-definitions.md`, and `.prompt-rules/cucumber/action-files.md`. This file focuses on healer-specific workflow and requirements.

---

## Critical: Healer Phase Activation

**🚫🚫🚫 CRITICAL: WHEN TEST FAILS OR USER REQUESTS FIX - READ HEALER RULES FIRST 🚫🚫🚫**

**MANDATORY WORKFLOW (MUST - NO EXCEPTIONS):**

1. **Test fails OR user requests fix** → Healer activates
2. **MUST read `.prompt-rules/healer/index.md` FIRST** (MUST - NO EXCEPTIONS)
3. **MUST read `.prompt-rules/cucumber/step-definitions.md`** if fixing step definitions (MUST - NO EXCEPTIONS)
4. **MUST read `.prompt-rules/cucumber/action-files.md`** if fixing action files (MUST - NO EXCEPTIONS)
5. **ONLY AFTER reading all healer rules** → Proceed with healing (MUST - NO EXCEPTIONS)

**CRITICAL:** Do NOT jump directly to fixing. MUST read healer rules first to understand the complete workflow, discovery process, validation requirements, and TODO structure.

---

## Critical: Automatic Healer Activation for Code Fixes

**🚫🚫🚫 CRITICAL: AUTOMATIC HEALER ACTIVATION FOR BROWSER INTERACTION 🚫🚫🚫**

**When fixing ANY existing code that requires browser interaction:**

- **MUST automatically follow healer pattern** if fix requires browser interaction (MUST - NO EXCEPTIONS)
- **MUST NOT wait for explicit "heal" instruction** (MUST NOT - FORBIDDEN)
- **MUST follow healer discovery checklist** before proposing fixes (MUST - NO EXCEPTIONS)
- **MUST run tests in headed mode** to observe actual behavior (MUST - NO EXCEPTIONS)

**Examples of fixes that REQUIRE healer pattern:**

- Fixing validation test cases (requires observing actual error messages)
- Fixing selectors/locators (requires browser interaction to find correct selectors)
- Fixing form interactions (requires observing actual form behavior)
- Fixing navigation issues (requires observing actual navigation flow)
- Fixing element visibility/state checks (requires observing actual element state)
- Any fix that involves UI elements or browser behavior

**Healer Pattern MUST be followed:**

1. Run test/script in headed mode to observe actual behavior
2. Complete discovery checklist (screenshots, HTML capture, locator testing)
3. Document findings
4. Propose fixes based on actual observations (not assumptions)
5. Update code based on discovered information

**VIOLATION CONSEQUENCES:**

- Fixing code without browser interaction when required = INVALID (must follow healer pattern)
- Making assumptions without observation = INVALID (must observe first)
- Skipping discovery checklist = INVALID (must complete all steps)

---

## Critical: Automatic Activation

- **MUST automatically run** when tests fail (MUST - NO USER CONFIRMATION NEEDED)
- **MUST NOT wait for user confirmation** (MUST NOT - FORBIDDEN)
- **MUST automatically activate** when user requests to fix existing code that requires browser interaction (MUST - NO EXCEPTIONS)
- **MUST NOT wait for explicit "heal" instruction** when fixing code that requires browser interaction (MUST NOT - FORBIDDEN)

**When user requests to fix existing code:**

1. **MUST determine if fix requires browser interaction** (MUST - NO EXCEPTIONS)
   - Does the fix involve UI elements? → YES = requires browser interaction
   - Does the fix involve selectors/locators? → YES = requires browser interaction
   - Does the fix involve form validation? → YES = requires browser interaction
   - Does the fix involve navigation? → YES = requires browser interaction
   - Does the fix involve element state/visibility? → YES = requires browser interaction

2. **IF browser interaction required → AUTOMATICALLY follow healer pattern** (MUST - NO EXCEPTIONS)
   - **MUST NOT wait for explicit "heal" instruction** (MUST NOT - FORBIDDEN)
   - **MUST follow healer discovery checklist** (MUST - NO EXCEPTIONS)
   - **MUST run tests/scripts in headed mode** (MUST - NO EXCEPTIONS)
   - **MUST observe actual behavior** before proposing fixes (MUST - NO EXCEPTIONS)

3. **Healer Pattern Steps (AUTOMATIC):**
   - Step 1: Run test/script in headed mode to observe actual behavior
   - Step 2: Complete discovery checklist (screenshots, HTML capture, locator testing)
   - Step 3: Document findings
   - Step 4: Propose fixes based on actual observations (not assumptions)
   - Step 5: Update code based on discovered information

---

## Critical: Todo Creation and Order Enforcement

**🚫🚫🚫 CRITICAL: TODOS MUST BE CREATED FIRST, THEN FOLLOWED STRICTLY IN ORDER 🚫🚫🚫**

**MANDATORY WORKFLOW (MUST - NO EXCEPTIONS):**

1. **MUST create TODOs FIRST** before starting any work (MUST - NO EXCEPTIONS)
   - Create TODOs using `todo_write` tool
   - List all tasks that need to be completed for fixing the issue
   - Organize TODOs in logical order (observation → discovery → validation → fix → test)

2. **MUST follow TODOs in strict sequential order** (MUST - NO EXCEPTIONS)
   - **MUST NOT skip any TODO** (MUST NOT - FORBIDDEN)
   - **MUST NOT move to next TODO until current TODO is completed** (MUST - NO EXCEPTIONS)
   - **MUST mark TODO as completed** before moving to next (MUST - NO EXCEPTIONS)
   - **MUST NOT break the order** (MUST NOT - FORBIDDEN)

3. **MUST NOT start implementing** until TODOs are created (MUST NOT - FORBIDDEN)
   - **MUST NOT write code** before creating TODOs (MUST NOT - FORBIDDEN)
   - **MUST NOT create files** before creating TODOs (MUST NOT - FORBIDDEN)
   - **MUST NOT run tests** before creating TODOs (MUST NOT - FORBIDDEN)
   - **MUST run discovery/observation scripts** before creating code based on assumptions (MUST - NO EXCEPTIONS)

**VIOLATION CONSEQUENCES:**

- Starting work without creating TODOs = INVALID (must create TODOs first)
- Skipping TODOs = INVALID (must complete in order)
- Breaking TODO order = INVALID (must follow sequentially)
- Moving to next TODO before completing current = INVALID (must mark complete first)
- Creating code without running discovery = INVALID (must observe first)

---

## Critical: Discovery Script Execution (CRITICAL)

**🚫🚫🚫 CRITICAL: DISCOVERY SCRIPTS MUST BE RUN AFTER CREATION 🚫🚫🚫**

**MANDATORY WORKFLOW (MUST - NO EXCEPTIONS):**

1. **MUST create discovery script** if needed (MUST - NO EXCEPTIONS)
   - Create in `tests/discovery/<feature>/discover-<purpose>.spec.ts`
   - Script MUST be executable (proper Playwright Test format)

2. **MUST run discovery script immediately after creation** (MUST - NO EXCEPTIONS)
   - Run: `HEADED=true npx playwright test tests/discovery/<feature>/discover-<purpose>.spec.ts --project=chromium`
   - MUST NOT proceed to code generation until discovery script completes (MUST NOT - FORBIDDEN)
   - MUST review findings from discovery script before generating code (MUST - NO EXCEPTIONS)

3. **MUST use discovery findings** for all code fixes (MUST - NO EXCEPTIONS)
   - Use exact error messages from discovery findings
   - Use exact selectors from discovery findings
   - Use exact behavior patterns from discovery findings

**VIOLATION CONSEQUENCES:**

- Creating discovery script but not running it = INVALID (must run immediately after creation)
- Creating code without running discovery = INVALID (must observe first)
- Making assumptions without observation = INVALID (must discover first)

---

## Browser Interaction (HEADED MODE ONLY)

**CRITICAL:** Browser interaction is REQUIRED in headed mode for healing.

- **MUST run failing test in headed mode** (`--headed` flag) to observe failure (MUST - NO EXCEPTIONS)
- **MUST NOT use MCP browser tools** (MUST NOT - STRICTLY FORBIDDEN)

**FIXES ARE INVALID** if proposed without browser exploration in headed mode.

See `.prompt-rules/.prompt-rules` for complete browser interaction rules.

---

## Healer Workflow

### Step 1: Read Error and Context

- **MUST read error/change description** (MUST)
- **MUST read planner observations** from `test-artifacts/planner-observations-<feature>-<timestamp>.json` (MUST)
- **MUST read test plan** from `test-plans/<feature>/test-plan-<scenario>.md` (MUST)
- **MUST read feature file** from `tests/features/<feature>/<scenario>.feature` (MUST)

### Step 2: Browser Observation (HEADED MODE ONLY)

**🚫🚫🚫 CRITICAL: MANDATORY DISCOVERY CHECKLIST - NO FIXES WITHOUT COMPLETION 🚫🚫🚫**

**BEFORE Creating ANY Fixes (Step Definitions, Actions, Page Objects):**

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

- [ ] **Step 2.1:** Run failing test in headed mode (MUST - NO EXCEPTIONS)
  - [ ] Run test: `HEADED=true npm run test:cucumber -- tests/features/<feature>/<scenario>.feature`
  - [ ] Observe test execution in browser
  - [ ] Identify exact failure point
  - [ ] Document failure details (step name, error message, page URL)

- [ ] **Step 2.2:** Navigate to failing page (MUST - NO EXCEPTIONS)
  - [ ] Navigate to the page where failure occurred
  - [ ] Verify page loads successfully
  - [ ] Document actual URL reached
  - [ ] Note any navigation issues

- [ ] **Step 2.3:** Observe actual page structure and failing elements (MUST - NO EXCEPTIONS)
  - [ ] Watch browser window to see actual page layout
  - [ ] Identify failing element(s) by observing them
  - [ ] Document what you actually SEE (not what you assume)
  - [ ] Note element positions, labels, and relationships
  - [ ] Compare with expected element state

- [ ] **Step 2.4:** Take screenshots of failing page (MUST - NO EXCEPTIONS)
  - [ ] Take full-page screenshot of failing page
  - [ ] Take screenshots of failing element(s)
  - [ ] Take screenshots of error messages (if any)
  - [ ] Save screenshots to `test-artifacts/discovery/<feature>-<test-name>-<timestamp>-screenshots/`
  - [ ] Document screenshot paths in temp file

- [ ] **Step 2.5:** Capture HTML/page content (MUST - NO EXCEPTIONS)
  - [ ] Capture HTML structure using `page.content()`
  - [ ] Understand element structure from captured HTML
  - [ ] Compare with expected HTML structure
  - [ ] Save HTML to `test-artifacts/discovery/<feature>-<test-name>-<timestamp>.html`
  - [ ] Document HTML structure observations in temp file

- [ ] **Step 2.6:** Test locators manually using Playwright's preferred strategies (MUST - NO EXCEPTIONS)
  - [ ] **MUST inspect DOM and accessibility tree** for failing element (MUST - NO EXCEPTIONS)
  - [ ] **MUST test broken locator(s)** in browser console or via simple test commands (MUST - NO EXCEPTIONS)
  - [ ] **MUST test getByTestId first** (if data-testid exists) (MUST - NO EXCEPTIONS)
  - [ ] **MUST test getByRole second** (button, textbox, heading, etc.) (MUST - NO EXCEPTIONS)
  - [ ] **MUST test getByLabel third** (for form inputs with labels) (MUST - NO EXCEPTIONS)
  - [ ] **MUST test getByText fourth** (for text content) (MUST - NO EXCEPTIONS)
  - [ ] **MUST use scoped CSS only as last resort** (MUST - NO EXCEPTIONS)
  - [ ] **MUST NOT use XPath** unless absolutely necessary (MUST NOT - STRICTLY FORBIDDEN)
  - [ ] **MUST NOT use brittle CSS selectors** (class names, IDs that may change) (MUST NOT - STRICTLY FORBIDDEN)
  - [ ] **MUST test multiple selector strategies** for failing element (MUST - NO EXCEPTIONS)
  - [ ] **MUST verify which locator strategies work** (MUST - NO EXCEPTIONS)
  - [ ] **MUST document which locator strategy works** for each element in temp file (MUST - NO EXCEPTIONS)
  - [ ] **MUST document why original locator failed** (MUST - NO EXCEPTIONS)

- [ ] **Step 2.7:** Test element behavior (MUST - NO EXCEPTIONS)
  - [ ] Test element interaction (click, fill, etc.)
  - [ ] Observe actual element behavior
  - [ ] Test conditional elements (modals, warnings, etc.)
  - [ ] Document exact error/success message text as it appears in UI
  - [ ] Document conditional element behavior (when they appear/disappear)

- [ ] **Step 2.8:** Check network requests (MUST - NO EXCEPTIONS)
  - [ ] Observe network requests in browser DevTools
  - [ ] Identify API endpoints called during actions
  - [ ] Check for API failures that might cause UI issues
  - [ ] Document actual API endpoint URLs
  - [ ] Document request/response patterns

- [ ] **Step 2.9:** Write discovered information to temp file (MUST - NO EXCEPTIONS)
  - [ ] Create temp file `test-artifacts/discovered-locators-<feature>-<test-name>-<timestamp>.json`
  - [ ] Write all discovered locators to temp file
  - [ ] Include failure reason if locator was broken
  - [ ] Include navigation strategy in temp file
  - [ ] Include error/success messages in temp file
  - [ ] Include API endpoints in temp file
  - [ ] Include element behavior observations in temp file
  - [ ] Include screenshots paths in temp file

- [ ] **Step 2.10:** Validate discovery completeness (MUST - NO EXCEPTIONS)
  - [ ] Verify all required elements have locators
  - [ ] Verify failure reason documented
  - [ ] Verify all error messages documented
  - [ ] Verify navigation strategy documented
  - [ ] Verify no assumptions made (everything observed)

**ONLY AFTER completing ALL checklist items above, proceed to create discovery script and propose fixes.**

**VIOLATION CONSEQUENCES:**

- Proposing fixes without completing discovery checklist = INVALID (must be redone)
- Skipping any checklist item = INVALID (must complete all items)
- Making assumptions without observation = INVALID (must observe first)

**Discovery Script Creation (ONLY AFTER CHECKLIST COMPLETE):**

- [ ] Create discovery script in `tests/discovery/<feature>/` folder with correct locators from temp file (MUST - TEMPORARY FILE, CAN BE DELETED AFTER DISCOVERY)
- [ ] Use locators from temp file (not assumptions)
- [ ] Run discovery script in headed mode to validate
- [ ] Update temp file with validation results

### Step 3: Create and Run Discovery Script

**MUST create and run discovery script** in headed mode (MUST - NO EXCEPTIONS):

- **MUST create discovery script** (`tests/discovery/<feature>/discover-failed-elements.spec.ts`) (MUST - TEMPORARY FILE, CAN BE DELETED AFTER DISCOVERY)
- **MUST run discovery script in headed mode** (MUST)
- **MUST locate ALL failing elements** (MUST)
- **MUST test multiple selector strategies** (MUST)
- **MUST write discovered locators to temp file** (MUST)

### Step 4: Check Existing Locators First, Then Discover Only Failed Locators

**🚫🚫🚫 CRITICAL: CHECK EXISTING LOCATORS FIRST - DO NOT REDISCOVER (MUST - NO EXCEPTIONS) 🚫🚫🚫**

**BEFORE discovering locators for any page:**

1. **MUST check existing locators FIRST** (MUST - NO EXCEPTIONS):
   - Check `knowledge/selectors/<feature>-selectors.json` (MUST)
   - Check Page Object files (`pages/<feature>/<Feature>Page.ts`) (MUST)
   - Check `platform-knowledge/features/<feature>.md` (MUST)

2. **IF locators exist → USE THEM** (MUST - NO EXCEPTIONS):
   - **MUST NOT** rediscover locators for pages that already have working locators (MUST NOT - STRICTLY FORBIDDEN)
   - **MUST use** existing locators to navigate through pages (MUST)
   - **MUST only discover** locators for the FAILED element or NEW page (MUST)

3. **IF locator FAILED → DISCOVER NEW ONE** (MUST):
   - Only discover new locator for the failed element
   - **MUST inspect DOM and accessibility tree** for the failed element (MUST - NO EXCEPTIONS)
   - **MUST test multiple selector strategies** for the failed element (MUST)
   - **MUST follow locator priority order** (getByTestId → getByRole → getByLabel → getByText → scoped CSS) (MUST - NO EXCEPTIONS)
   - **MUST NOT use XPath** unless absolutely necessary (MUST NOT - STRICTLY FORBIDDEN)
   - **MUST NOT use brittle CSS selectors** (class names, IDs that may change) (MUST NOT - STRICTLY FORBIDDEN)
   - **MUST save discovered locators** to temp file (MUST)

**MUST update knowledge system** with corrected locators (MUST - NO EXCEPTIONS):

- Update `knowledge/selectors/<feature>-selectors.json` with new locator (MUST)
- Keep same semantic ID (e.g., `login.emailInput`) (MUST)
- Mark old selector as stale: `"stale": true` (MUST)
- Add new selector as primarySelector (MUST)
- Move old selector to fallbackSelectors (MUST)
- Update `lastValidated` timestamp (MUST)

See `.prompt-rules/discovery/index.md` for complete locator update rules.

### Step 5: Fix Code Validation (CRITICAL)

**🚫🚫🚫 CRITICAL: VALIDATE BEFORE PROPOSING FIXES 🚫🚫🚫**

**BEFORE proposing or generating ANY fixes:**

**MANDATORY VALIDATION CHECKLIST (MUST COMPLETE ALL - NO EXCEPTIONS):**

- [ ] **Step 5.1:** Verify discovery checklist completed (MUST - NO EXCEPTIONS)
  - [ ] Verify Step 2 discovery checklist completed (all 10 items)
  - [ ] Verify temp file exists with discovered locators
  - [ ] Verify screenshots taken
  - [ ] Verify HTML captured
  - [ ] If discovery incomplete → MUST complete discovery first

- [ ] **Step 5.2:** Verify locators from temp file (MUST - NO EXCEPTIONS)
  - [ ] Read locators from temp file (Step 2.9)
  - [ ] Verify locators tested in browser
  - [ ] Verify locators work correctly
  - [ ] Verify no assumptions made about locators
  - [ ] If locators missing → MUST complete discovery first

- [ ] **Step 5.3:** Verify failure reason documented (MUST - NO EXCEPTIONS)
  - [ ] Check temp file for failure reason
  - [ ] Verify why original locator failed
  - [ ] Verify new locator addresses failure reason
  - [ ] Document failure reason in fix

- [ ] **Step 5.4:** Verify no assumptions made (MUST - NO EXCEPTIONS)
  - [ ] Verify all locators come from discovery (not assumptions)
  - [ ] Verify all URLs come from config (not hardcoded)
  - [ ] Verify all error/success messages come from observation (not guessed)
  - [ ] Verify all element behavior documented from observation (not assumed)

- [ ] **Step 5.5:** Verify discovery script completed (MUST - NO EXCEPTIONS)
  - [ ] Verify discovery script ran in headed mode
  - [ ] Verify discovery script found failing element(s)
  - [ ] Verify discovery script tested multiple strategies
  - [ ] Verify discovery script documented results

**ONLY AFTER completing ALL validation checklist items, proceed to propose fixes.**

**VIOLATION CONSEQUENCES:**

- Proposing fixes without validation = INVALID (must complete validation first)
- Using locators not from temp file = INVALID (must use discovered locators)
- Making assumptions about fixes = INVALID (must use observations)
- Skipping discovery = INVALID (must complete discovery first)

### Step 5.6: Fix Code

**MUST propose or generate fixed code** based on real in-browser behavior (MUST - NO EXCEPTIONS):

- **MUST read locators from temp file** before proposing fixes (MUST - validated in Step 5.2)
- **MUST use locators from temp file** when updating code (MUST - validated in Step 5.2)
- **MUST base fixes on actual browser exploration findings** (MUST - fixes invalid if based on assumptions - validated in Step 5.4)
- **MUST use URLs from environment config** (MUST - not hardcoded - validated in Step 5.4)
- **MUST use error/success messages from observations** (MUST - not guessed - validated in Step 5.4)
- **MUST update step definitions** if step definition is broken (MUST)
- **MUST update action files** if action is broken (MUST)
- **MUST update Page Objects** if selector is broken (MUST)
- **MUST update feature file** if step wording is incorrect (SHOULD)

See `.prompt-rules/cucumber/step-definitions.md` and `.prompt-rules/cucumber/action-files.md` for complete code generation rules.

### Step 6: Update Knowledge System

- **MUST update selector bundles** in `knowledge/selectors/<feature>-selectors.json` (MUST - preserve semantic ID)
- **MUST mark old selectors as stale** (`"stale": true`) (MUST)
- **MUST add new selector as primarySelector** (MUST)
- **MUST move old selector to fallbackSelectors** (MUST)
- **MUST update lastValidated timestamp** (MUST)
- **MUST update planner observations** temp file (MUST)

See `.prompt-rules/discovery/index.md` for complete locator update rules.

---

## Fix Priority

1. **Fix step definitions** if step definition is broken
2. **Fix action files** if action is broken
3. **Fix Page Objects** if selector is broken
4. **Fix feature file** if step wording is incorrect

---

## Chrome-First Testing Strategy

**CRITICAL:** Follow Chrome-first testing strategy for efficiency and quality.

- **Healer Phase:** Fix issues in Chromium ONLY initially, wait for user confirmation before expanding to Firefox/WebKit

See `.prompt-rules/workflow/chrome-first.md` for complete Chrome-first rules.

---

## Validation Checklist

**🚫🚫🚫 CRITICAL: VALIDATION CHECKLIST TODOS MUST BE CREATED AND FOLLOWED STRICTLY IN ORDER 🚫🚫🚫**

**MANDATORY WORKFLOW (MUST - NO EXCEPTIONS):**

1. **MUST create TODOs FIRST** for all validation checklist items before finalizing fixes (MUST - NO EXCEPTIONS)
   - Create TODOs using `todo_write` tool
   - Create one TODO for each checklist item below
   - Organize TODOs in the exact order listed

2. **MUST follow TODOs in strict sequential order** (MUST - NO EXCEPTIONS)
   - **MUST NOT skip any checklist item** (MUST NOT - FORBIDDEN)
   - **MUST NOT move to next TODO until current TODO is completed** (MUST - NO EXCEPTIONS)
   - **MUST mark TODO as completed** before moving to next (MUST - NO EXCEPTIONS)
   - **MUST NOT break the order** (MUST NOT - FORBIDDEN)
   - **MUST verify each item one by one** (MUST - NO EXCEPTIONS)

3. **MUST NOT finalize fixes** until all validation TODOs are completed (MUST NOT - FORBIDDEN)

**Validation Checklist Items (MUST create TODOs for each):**

1. [ ] Read error/change description
2. [ ] Read `.prompt-rules/healer/index.md` (this file - MUST read before starting healing)
3. [ ] Read `.prompt-rules/cucumber/step-definitions.md` if fixing step definitions (MUST - NO EXCEPTIONS)
4. [ ] Read `.prompt-rules/cucumber/action-files.md` if fixing action files (MUST - NO EXCEPTIONS)
5. [ ] Read planner observations and test plan
6. [ ] Read feature file
7. [ ] Completed all 10 discovery checklist items (MUST - NO EXCEPTIONS)
8. [ ] Ran failing test in headed mode to observe failure (MUST - NO EXCEPTIONS)
9. [ ] Took screenshots of failing page
10. [ ] Captured HTML/page content
11. [ ] Wrote discovered locators to temp file
12. [ ] Created discovery script in `tests/discovery/<feature>/` folder
13. [ ] Ran discovery script in headed mode (MUST - NO EXCEPTIONS)
14. [ ] Checked existing locators in knowledge system before discovering new ones (MUST - NO EXCEPTIONS)
15. [ ] Completed all 5 fix validation checklist items (MUST - NO EXCEPTIONS)
16. [ ] Verified discovery checklist completed
17. [ ] Verified locators from temp file
18. [ ] Verified failure reason documented
19. [ ] Verified no assumptions made
20. [ ] Verified discovery script completed
21. [ ] Proposed fix based on browser exploration findings (not assumptions)
22. [ ] Updated step definitions/action files/Page Objects based on discovered locators
23. [ ] Updated knowledge system with corrected locators (MUST - NO EXCEPTIONS)
24. [ ] Updated planner observations temp file
25. [ ] Re-ran test in headed mode to verify fix (MUST - NO EXCEPTIONS)
26. [ ] Test passed (MUST - NO EXCEPTIONS)

**VIOLATION CONSEQUENCES:**

- Finalizing fixes without creating validation TODOs = INVALID (must create TODOs first)
- Skipping validation checklist items = INVALID (must complete all items)
- Breaking validation order = INVALID (must follow sequentially)
- Moving to next item before completing current = INVALID (must mark complete first)
- Fixing code without reading healer rules = INVALID (must read healer rules first)
- Fixing code without completing discovery checklist = INVALID (must complete discovery first)
- Using assumptions instead of observations = INVALID (must observe first)

See `.prompt-rules/.prompt-rules` for complete authentication and security rules.
