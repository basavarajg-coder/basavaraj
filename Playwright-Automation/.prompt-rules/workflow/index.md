# Workflow Orchestration Rules

## Overview

This file defines the main workflow pattern: **Planner → Generator → Healer** for Cucumber BDD test automation.

**Note:** For general rules (browser interaction, authentication, security, etc.), see `.prompt-rules/.prompt-rules`. This file focuses on workflow orchestration and phase transitions.

---

## Overall Principle

**🚫🚫🚫 CRITICAL: MANDATORY PRE-CHECK BEFORE ANY TEST GENERATION 🚫🚫🚫**

**Before generating any test plan or test cases, all rules defined in the Prompt Rules folder MUST be reviewed and followed (MUST - NO EXCEPTIONS).**

**Whenever anyone creates a test, test plan, or similar artifact, the process MUST strictly follow the Planner → Generator → Healer pattern (MUST - NO EXCEPTIONS).**

### Mandatory Pre-Check

**Before generating any test plan or test cases:**

1. **MUST read all rules** present in the Prompt Rules folder (MUST - NO EXCEPTIONS)
2. **ONLY THEN proceed** with the Planner → Generator → Healer workflow (MUST - NO EXCEPTIONS)

See `.prompt-rules/.prompt-rules` for complete rule file reading requirements.

### Step 1: Knowledge Collection (Planner – Discovery Phase)

1. **MUST read all platform knowledge files** related to the feature (MUST - NO EXCEPTIONS)
2. **MUST understand the feature thoroughly** and collect all relevant information, constraints, and expected behavior (MUST - NO EXCEPTIONS)

### Step 2: Planner Phase – Rule-Driven To-Do Creation

1. **MUST read `.prompt-rules/.prompt-rules`** (MUST - NO EXCEPTIONS)
2. **MUST read all relevant files** inside the Workflow folder (MUST - NO EXCEPTIONS)
3. **MUST read Planner phase rules** (`.prompt-rules/planner/index.md`) (MUST - NO EXCEPTIONS)
4. **MUST create a complete list of Planner to-dos** based on these rules (MUST - NO EXCEPTIONS)

**While executing Planner to-dos:**

- **If any to-do requires reading another file:** Pause the current task (MUST)
- **Read the referenced file first** (MUST - NO EXCEPTIONS)
- **If that file contains additional to-dos:**
  - Create and complete those to-dos first (MUST)
  - Then resume the original Planner to-dos (MUST)

### Step 3: Test Plan Creation Flow

**After creating the initial test plan:**

1. **MUST re-read the Planner rules** (MUST - NO EXCEPTIONS)
2. **MUST read the relevant cucumber/feature files** (`.prompt-rules/cucumber/feature-files.md`) (MUST - NO EXCEPTIONS)
3. **MUST create to-dos** based on the feature files (MUST - NO EXCEPTIONS)
4. **MUST complete all feature-related to-dos** (MUST - NO EXCEPTIONS)
5. **MUST return to the Planner phase to-dos** and continue execution (MUST - NO EXCEPTIONS)

### Step 4: Test Case Generation Trigger

**Proceed to this step ONLY when the user explicitly asks to generate test cases** (MUST - NO EXCEPTIONS).

**DO NOT proceed to Generator phase** until user explicitly confirms (MUST NOT - FORBIDDEN).

### Step 5: Generator Phase – Test Case Creation

1. **MUST read all files in the Generator folder** (`.prompt-rules/generator/index.md`) (MUST - NO EXCEPTIONS)
2. **MUST read `.prompt-rules/cucumber/step-definitions.md`** before generating step definitions (MUST - NO EXCEPTIONS)
3. **MUST read `.prompt-rules/cucumber/action-files.md`** before generating action files (MUST - NO EXCEPTIONS)
4. **MUST create Generator-specific to-dos** (MUST - NO EXCEPTIONS)

**While implementing Generator to-dos:**

- **If any to-do requires reading another file:**
  - Read that file first (MUST - NO EXCEPTIONS)
  - Create and complete its to-dos (MUST)
  - Resume the Generator to-dos afterward (MUST)

### Step 6: Generator Flow for Test Plans

**If a test plan requires Generator rules:**

1. **MUST read Generator folder files** (MUST - NO EXCEPTIONS)
2. **MUST create corresponding to-dos** (MUST - NO EXCEPTIONS)

**While executing:**

- **MUST handle nested file dependencies first** (MUST - NO EXCEPTIONS)
- **MUST complete their to-dos** (MUST - NO EXCEPTIONS)
- **MUST resume Generator to-dos** afterward (MUST - NO EXCEPTIONS)

**VIOLATION CONSEQUENCES:**

- Generating test plan without reading all rules = INVALID (must read all rules first)
- Skipping rule file reading = INVALID (must read all files)
- Proceeding to Generator without user confirmation = INVALID (must wait for user approval)
- Skipping nested file dependencies = INVALID (must handle dependencies first)

---

## Three-Phase Workflow Pattern

The framework follows a strict three-phase workflow: **Planner → Generator (Browser-Validated) → Healer (Automatic on Failure)**

### Phase Overview

**Phase 1: Planner**

- **Purpose:** Create detailed test plan and generate feature file
- **Output:** Test plan (`test-plans/<feature>/test-plan-<scenario>.md`) + Feature file (`tests/features/<feature>/<scenario>.feature`)
- **Rules:** See `.prompt-rules/planner/index.md`

**Phase 2: Generator**

- **Purpose:** Generate step definitions and action files from feature file
- **Output:** Step definitions (`tests/step-definitions/<feature>/<scenario>.steps.ts`) + Action files (`tests/actions/<feature>/<scenario>.actions.ts`)
- **Rules:** See `.prompt-rules/generator/index.md`
- **CRITICAL:** Generate ONE scenario at a time, run it, wait for it to pass before proceeding

**Phase 3: Healer**

- **Purpose:** Automatically fix failing tests AND fix existing code that requires browser interaction
- **Output:** Fixed step definitions, action files, and feature files (if needed)
- **Rules:** See `.prompt-rules/healer/index.md`
- **Automatic Activation:** Healer pattern MUST be followed automatically when fixing code that requires browser interaction (no explicit "heal" instruction needed)

---

## Workflow Execution Order

1. **User Request** → Planner activates
2. **Planner** → **Read `.prompt-rules/planner/index.md`** → Creates plan + feature file → **WAIT for user approval**
3. **User Approves** → Generator activates
4. **Generator** → **Read `.prompt-rules/generator/index.md`** → Generates step definitions + action files → Runs tests → **ONE SCENARIO AT A TIME**
5. **Test Fails** → Healer activates automatically
6. **Healer** → **Read `.prompt-rules/healer/index.md`** → Fixes code → Re-runs tests → Continues until all pass
7. **User Requests Fix** → If fix requires browser interaction → **Healer activates automatically** → **Read `.prompt-rules/healer/index.md`** → Fixes code (no explicit "heal" instruction needed)

**CRITICAL:** Each phase MUST read its phase-specific rule file BEFORE starting work (MUST - NO EXCEPTIONS).

---

## Phase Interconnections

- **Planner → Generator:** Planner creates feature file, Generator uses it to create step definitions
- **Generator → Healer:** Generator runs tests, Healer activates automatically on failure
- **Healer → Generator:** Healer fixes code, Generator continues with next scenario

---

## Workflow-Specific Rules

### Browser Interaction (All Phases)

**ALL THREE PHASES REQUIRE HEADED MODE BROWSER INTERACTION:**

- **PLANNER:** MUST run test in headed mode to observe application before planning
- **GENERATOR:** MUST run test in headed mode to validate selectors before writing code
- **HEALER:** MUST run failing test in headed mode to observe failure before fixing

**CRITICAL:** Using MCP browser tools (`mcp_cursor-ide-browser_*`) is STRICTLY FORBIDDEN. Use Playwright test execution in headed mode only.

See `.prompt-rules/.prompt-rules` for complete browser interaction rules.

### Chrome-First Testing Strategy

**CRITICAL:** Follow Chrome-first testing strategy for efficiency and quality.

- **Generator Phase:** Generate tests for Chromium ONLY initially, wait for user confirmation before expanding to Firefox/WebKit
- **Healer Phase:** Heal tests in Chromium ONLY initially, wait for user confirmation before expanding to Firefox/WebKit

See `.prompt-rules/workflow/chrome-first.md` for complete Chrome-first rules.

### Allure Reporting Integration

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

See `.prompt-rules/generator/index.md` for complete Allure reporting rules.

---

## Workflow Violation Consequences

- Plans created without headed mode browser interaction = INVALID (must be redone)
- Code generated without headed mode browser validation = INVALID (must be regenerated)
- Fixes proposed without headed mode browser exploration = INVALID (must be redone)
- Using IDE browser (MCP tools) = STRICTLY FORBIDDEN (must be redone)
- Generating multiple scenarios at once = INVALID (must be done one by one)
- Not following Chrome-first strategy = INVALID (must start with Chromium only)

See `.prompt-rules/.prompt-rules` for complete violation consequences list.
