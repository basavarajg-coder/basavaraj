# Guardrails Rules

## Overview

This file defines critical guardrails that MUST be followed to ensure output validity.

## Output Validity Rules

- **MUST show `### Plan` first** (output invalid if skipped) (MUST)
- **MUST write plan to file** `test-plans/<feature>/test-plan-<scenario>.md` (organized by feature folder, NOT in root directory) (MUST)
- **MUST create `test-plans/<feature>/` folder** if it doesn't exist (MUST)
- **MUST generate feature file** to `tests/features/<feature>/<scenario>.feature` (MUST)
- **MUST wait for user confirmation** before generating code (MUST)
- **DO-NOT generate code** until user reviews and confirms the plan AND feature file (MUST NOT)

## Code Generation Rules

- **DO-NOT output tests/pages** that violate folder/file conventions (MUST)
- **When fixing tests:** Only show updated plan + diffs + code (no unrelated changes) (MUST)
- **Keep abstractions minimal** (SHOULD)
- **MUST check `knowledge/`** before generating ANY code (MUST)

## Knowledge Updates

- **MUST automatically save learnings** after generating/healing code (MUST - NO EXCEPTIONS)
- **MUST update knowledge IMMEDIATELY** after any discovery - do not wait (MUST - NO DELAYS)
- **MUST NEVER ask for confirmation** before updating knowledge (MUST NOT - FORBIDDEN)
- **MUST complete knowledge update checklist** after every task (MUST - NO EXCEPTIONS)

## Browser Interaction

- **FOR UI TESTS:** MUST run tests in headed mode (`--headed` flag) to validate ALL selectors before writing code (MUST - NO EXCEPTIONS)
- **FOR UI TESTS:** MUST NOT use IDE browser (MCP tools) for element discovery or validation (MUST NOT - STRICTLY FORBIDDEN)
- **PLANNER:** MUST run test in headed mode before creating plan (MUST - PLAN IS INVALID IF HEADED MODE BROWSER INTERACTION SKIPPED)
- **GENERATOR:** MUST run test in headed mode before generating code (MUST - CODE IS INVALID IF HEADED MODE BROWSER INTERACTION SKIPPED)
- **HEALER:** MUST run failing test in headed mode before proposing fixes (MUST - FIXES ARE INVALID IF HEADED MODE BROWSER INTERACTION SKIPPED)

## Locator Reuse

- **MUST check existing locators** BEFORE creating new ones (MUST - NO EXCEPTIONS)
- Creating duplicate locators = INVALID (must use existing one)
- Using different selectors for same element = INVALID (must use consistent selector)
- Not checking knowledge system before creating locator = INVALID (must check first)

## Security

- **MUST NOT write sensitive information** (URLs, credentials, .env values) in any files including test plans (MUST NOT - NO EXCEPTIONS)
- Writing actual URLs/credentials = INVALID (must use placeholders)

## Sequential Generation

- **MUST generate ONE scenario at a time** (MUST - NO EXCEPTIONS)
- Generating multiple scenarios at once = INVALID (must be redone one by one)
- Generating Scenario 2 before Scenario 1 passes = INVALID (must wait)

## Violation Consequences

- Output that violates guardrails = INVALID (must be redone)
- Code generated without following guardrails = INVALID (must be regenerated)

