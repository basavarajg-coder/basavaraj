# React-Select & Complex Dropdowns Rules

## Overview

**CRITICAL: The platform uses React Select and other complex dropdowns with dynamic IDs and CSS classes.**

**These components are NOT reliably addressable via IDs like "react-select-2-input" or hashed CSS classes.**

## Forbidden Locator Patterns for React-Select (MUST NOT)

- ❌ MUST NOT select React Select inputs by dynamic ID numbers ("#react-select-2-input", "#react-select-3-input") (MUST NOT)
- ❌ MUST NOT use hashed CSS classes (e.g., ".css-2b097c-container") as primary selectors (MUST NOT)
- ❌ MUST NOT use `.first()` or `.nth()` on generic containers to reach React Select elements (MUST NOT)

## Required Strategy for React-Select (MUST)

1. **Locate by Label First** (MUST):
   - MUST locate the field by its visible label or accessible name first (MUST)
   - Example: use `getByLabel('Search Organization')`
   - Or: `page.locator('label:has-text("Search Organization")')` and then navigate to its associated input

2. **Scope to Parent Container** (MUST):
   - MUST then search for the input/combobox inside the label's parent container only (MUST)
   - MUST NOT search the entire page for React Select elements (MUST NOT)

3. **Use Reusable Helper Methods** (MUST):
   - MUST implement React-Select interactions in reusable helper methods in `src/framework/` (MUST)
   - Example helpers:
     - `async selectFromReactSelectByLabel(label: string, optionText: string)`
     - `async clearAndSelectFromReactSelectByLabel(label: string, optionText: string)`
   - Page Objects and action files MUST call these helpers instead of writing raw selectors (MUST)

## Required Fallback Locators for React-Select (MUST)

1. **Primary:** Find combobox by label using `getByLabel(label)` (MUST)
2. **Fallback:** Find label by text, then locate `input[aria-autocomplete="list"]` inside the label's parent container (MUST)
3. **Last resort:** Find `input[id*="react-select"][aria-autocomplete="list"]` inside a scoped container (NOT the whole page) (MUST)

## Browser Validation for React-Select

- **INITIAL GENERATION/HEALING:** MUST validate React Select interactions in Chromium ONLY initially (MUST)
- **AFTER CHROME PASSES:** After all tests pass in Chromium, then validate on Firefox and WebKit (with user confirmation) (MUST)
- If a specific strategy fails on a browser, MUST update the shared helper method instead of individual tests (MUST)
- Helper methods MUST handle browser-specific differences internally (MUST)

