# Locator Strategy Rules

## Overview

This file defines the locator priority order and forbidden patterns for element selection.

## Critical: Locator Reuse Rule

**🚫🚫🚫 CRITICAL: LOCATOR REUSE RULE (MUST - STRICTLY ENFORCED) 🚫🚫🚫**

**BEFORE CREATING OR USING ANY LOCATOR, MUST CHECK IF IT ALREADY EXISTS (MUST - NO EXCEPTIONS):**

1. **CHECK EXISTING LOCATORS FIRST** (MUST - BEFORE CREATING NEW ONES):
   - **MUST check `knowledge/selectors/` files** for existing locators (MUST - NO EXCEPTIONS)
   - **MUST check Page Object files** (`pages/*.ts`) for existing locators (MUST - NO EXCEPTIONS)
   - **MUST check `platform-knowledge/features/`** for documented selectors (MUST - NO EXCEPTIONS)
   - **MUST use existing locator if found** instead of creating a new one (MUST - NO EXCEPTIONS)
   - **MUST NOT create duplicate locators** (MUST NOT - STRICTLY FORBIDDEN)

2. **LOCATOR REUSE WORKFLOW:**
   - Step 1: Check `knowledge/selectors/<feature>-selectors.json` (MUST)
   - Step 2: Check Page Object files (`pages/<Feature>Page.ts`) (MUST)
   - Step 3: Check `platform-knowledge/features/<feature>.md` (MUST)
   - Step 4: If locator exists → USE IT (MUST - NO EXCEPTIONS)
   - Step 5: If locator does NOT exist → Create new locator following priority order (MUST)
   - Step 6: After creating new locator → Save to `knowledge/selectors/` immediately (MUST - AUTOMATICALLY)

## Locator Priority Order (MUST follow in this exact order)

1. **data-testid (PREFERRED)** (MUST):
   - MUST prefer `getByTestId` / `locator('[data-testid="..."]')` when available (MUST)
   - Example: `page.getByTestId('login-button')`

2. **getByRole with accessible name** (MUST):
   - MUST prefer `getByRole` with `name` for buttons, links, checkboxes, radios, etc. (MUST)
   - Example: `page.getByRole('button', { name: 'Login' })`

3. **getByLabel / label relationships** (MUST):
   - MUST prefer `getByLabel` (or label → input relationship) for form inputs (MUST)
   - Example: `page.getByLabel('Email Address')`

4. **ARIA attributes** (MUST):
   - Use aria-label, aria-labelledby, aria-describedby when available
   - Example: `page.locator('[aria-label="Close dialog"]')`

5. **Scoped CSS / DOM-relative locators** (ONLY as last resort) (MUST):
   - MUST always scope CSS/DOM locators under a stable container (MUST)
   - Example: `page.locator('form.login-form').locator('input[type="email"]')`
   - MUST NOT use broad selectors without a stable parent container (MUST NOT)

## Forbidden Locator Patterns (MUST NOT)

- ❌ MUST NOT use hashed/obfuscated CSS classes such as ".css-xxxxxx" (MUST NOT)
- ❌ MUST NOT use ".first()" or ".nth()" directly on broad selectors like 'div', '*' or hashed classes (MUST NOT)
- ❌ MUST NOT rely on dynamic IDs like "react-select-2-input" where numeric suffix can change (MUST NOT)
- ❌ MUST NOT use position-only selectors (e.g., :nth-child(3)) without a stable parent container (MUST NOT)

## Required Locator Practices

- MUST create at least 1 primary locator + up to 2 fallback locators for critical elements (MUST)
- MUST document all final selectors in `knowledge/selectors/<feature>-selectors.json` (MUST)
- MUST validate all locators in browser before using them in code (MUST)
- MUST use semantic IDs consistently (MUST)

## Selector Bundle Structure

See `.prompt-rules/knowledge/index.md` for complete selector bundle schema.

