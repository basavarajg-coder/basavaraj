# Discovery Script Rules

## Overview

This file defines rules for automatic locator discovery when pages are opened, and how discovered locators are stored and used in the knowledge system.

**CRITICAL PRINCIPLE:** Discovery behavior must be governed strictly by rules and implemented directly inside each discovery script, without creating or relying on any additional discovery utility or helper classes, because discovery scripts can vary dynamically depending on the page and feature being analyzed and may include elements belonging to multiple features or pages.

## Discovery Script Location

**CRITICAL:** Discovery scripts MUST be placed in `tests/discovery/<feature>/` folder (MUST - NO EXCEPTIONS)

- **Location:** `tests/discovery/<feature>/discover-<purpose>.spec.ts`
- **Purpose:** Temporary scripts for discovering locators
- **CAN BE DELETED:** After discovery is complete and locators are saved to knowledge system (MUST DELETE - unless retained temporarily for audit or comparison purposes)
- **MUST NOT:** Create discovery utility classes or helper classes (MUST NOT - discovery logic must be in script itself)
- **Example:** `tests/discovery/login/discover-failed-elements.spec.ts`

## Critical: DOM Inspection and Locator Strategy (MUST - NO EXCEPTIONS)

**🚫🚫🚫 CRITICAL: INSPECT DOM AND ACCESSIBILITY TREE BEFORE GENERATING LOCATORS 🚫🚫🚫**

**MANDATORY WORKFLOW FOR ALL LOCATOR DISCOVERY (MUST - NO EXCEPTIONS):**

1. **MUST inspect DOM structure** using browser DevTools (MUST - NO EXCEPTIONS)
   - Open browser DevTools (F12 or right-click → Inspect)
   - Navigate to Elements/Inspector tab
   - Identify target element in DOM tree
   - Understand element hierarchy and relationships

2. **MUST inspect accessibility tree** using browser DevTools (MUST - NO EXCEPTIONS)
   - Open browser DevTools Accessibility panel
   - Check element roles, labels, and ARIA attributes
   - Verify accessibility properties (name, role, state)
   - Use accessibility information to create better locators

3. **MUST use Playwright's preferred locator strategies** in priority order (MUST - NO EXCEPTIONS):
   - **Priority 1: `getByTestId()`** - If `data-testid` attribute exists (MUST use first)
   - **Priority 2: `getByRole()`** - For semantic HTML elements (button, textbox, heading, etc.) (MUST use second)
   - **Priority 3: `getByLabel()`** - For form inputs with associated labels (MUST use third)
   - **Priority 4: `getByText()`** - For text content (MUST use fourth)
   - **Priority 5: Scoped CSS** - Only as last resort, must be scoped to specific container (MUST use last)

4. **MUST NOT use XPath** unless absolutely necessary (MUST NOT - STRICTLY FORBIDDEN)
   - XPath is brittle and hard to maintain
   - Only use XPath if no other locator strategy works
   - Must document why XPath was necessary

5. **MUST NOT use brittle CSS selectors** (MUST NOT - STRICTLY FORBIDDEN)
   - Avoid class names that may change (e.g., `.sc-abc123`, `.MuiButton-root`)
   - Avoid IDs that are auto-generated or may change
   - Avoid deeply nested selectors that break easily
   - Prefer semantic selectors (data-testid, role, label, text)

6. **MUST test locators in browser console** before using in code (MUST - NO EXCEPTIONS)
   - Test each locator strategy in browser console
   - Verify locator finds correct element
   - Verify locator is unique (doesn't match multiple elements)
   - Document which locator strategy works

**Example Locator Discovery Process:**

```typescript
// STEP 1: Inspect DOM and Accessibility Tree
// Open DevTools → Elements tab → Find target element
// Open DevTools → Accessibility panel → Check role, label, ARIA

// STEP 2: Try locator strategies in priority order
// Priority 1: getByTestId (if data-testid exists)
const byTestId = page.getByTestId("submit-button");
await byTestId.waitFor({ state: "visible" }); // Test in console

// Priority 2: getByRole (if semantic element)
const byRole = page.getByRole("button", { name: "Submit" });
await byRole.waitFor({ state: "visible" }); // Test in console

// Priority 3: getByLabel (if form input with label)
const byLabel = page.getByLabel("Email Address");
await byLabel.waitFor({ state: "visible" }); // Test in console

// Priority 4: getByText (if text content)
const byText = page.getByText("Submit Form");
await byText.waitFor({ state: "visible" }); // Test in console

// Priority 5: Scoped CSS (last resort, must be scoped)
const byCss = page.locator('#form-container button[type="submit"]');
await byCss.waitFor({ state: "visible" }); // Test in console

// STEP 3: Document which locator strategy works
// Use the first working locator from priority order
```

**VIOLATION CONSEQUENCES:**

- Creating locators without DOM inspection = INVALID (must inspect first)
- Using XPath without trying other strategies = INVALID (must try preferred strategies first)
- Using brittle CSS selectors = INVALID (must use semantic selectors)
- Not testing locators in browser console = INVALID (must test before using)

---

## Critical: Reuse Existing Navigation Patterns (MUST - NO EXCEPTIONS)

**🚫🚫🚫 CRITICAL: REUSE EXISTING NAVIGATION PATTERNS - DO NOT RE-IMPLEMENT 🚫🚫🚫**

**MANDATORY WORKFLOW FOR DISCOVERY SCRIPTS (MUST - NO EXCEPTIONS):**

1. **MUST check existing navigation patterns FIRST** before writing discovery script (MUST - NO EXCEPTIONS)
   - Check existing Page Objects (`pages/<feature>/<Feature>Page.ts`)
   - Check existing Actions (`tests/actions/<feature>/<feature>.actions.ts`)
   - Check existing Step Definitions (`tests/step-definitions/<feature>/<feature>.steps.ts`)
   - Check existing navigation helpers (`tests/discovery/shared/discovery-navigation.helper.ts`)

2. **MUST reuse existing navigation code** if it exists (MUST - NO EXCEPTIONS)
   - **MUST use** `DiscoveryNavigationHelper` for common navigation (login, Template Account, etc.)
   - **MUST use** existing Page Objects for navigation (LoginPage, DashboardPage, etc.)
   - **MUST use** existing Actions for navigation (LoginActions, AdsNavigationActions, etc.)
   - **MUST use** existing locators from knowledge system for navigation
   - **MUST NOT** re-implement login flow if login tests exist (MUST NOT - STRICTLY FORBIDDEN)
   - **MUST NOT** re-implement Template Account navigation if it exists (MUST NOT - STRICTLY FORBIDDEN)
   - **MUST NOT** write navigation code based on assumptions (MUST NOT - STRICTLY FORBIDDEN)

3. **MUST start discovery ONLY after reaching target page** using existing patterns (MUST - NO EXCEPTIONS)
   - Discovery script should focus ONLY on discovering NEW elements/behaviors
   - Discovery script should NOT rediscover navigation that already works
   - Discovery script should use proven navigation patterns from codebase

## Critical: Discovery Scope Declaration (MUST - NO EXCEPTIONS)

**🚫🚫🚫 CRITICAL: DECLARE DISCOVERY SCOPE AT TOP OF SCRIPT (MUST - NO EXCEPTIONS) 🚫🚫🚫**

Each discovery script MUST clearly declare its discovery scope at the top as comments, describing:

- **Target page:** The specific page being analyzed
- **Primary feature:** The main feature being discovered (if known)
- **Included containers:** Specific DOM containers or sections to include
- **Excluded areas:** Global headers, sidebars, footers, or other areas to explicitly ignore

**Purpose:** Prevents cross-feature pollution and ensures discovery focuses on the correct page boundaries.

**Example Discovery Scope Declaration:**

```typescript
/**
 * ============================================================================
 * DISCOVERY SCOPE DECLARATION
 * ============================================================================
 *
 * Target Page: /apps/accounts/{accountId}/ads
 * Primary Feature: Ads Management
 *
 * Included Containers:
 * - #ads-list-container (main ads list)
 * - .ad-item (individual ad items)
 * - #create-ad-form (ad creation form)
 *
 * Excluded Areas:
 * - Global header navigation (header nav, user menu)
 * - Sidebar navigation (left sidebar menu)
 * - Footer (page footer)
 * - Global modals (notifications, alerts outside ads context)
 *
 * Discovery Boundary: #ads-page-root (root container for ads page)
 * ============================================================================
 */
```

## Critical: DOM Boundary Restriction (MUST - NO EXCEPTIONS)

**🚫🚫🚫 CRITICAL: RESTRICT DISCOVERY TO DOM BOUNDARY (MUST - NO EXCEPTIONS) 🚫🚫🚫**

Discovery MUST be restricted to the DOM boundary of the target page by identifying a root container and discovering elements only within that container, explicitly ignoring elements outside it.

**Rules:**

- ✅ **MUST identify root container** for target page (MUST - NO EXCEPTIONS)
- ✅ **MUST discover elements only within root container** (MUST - NO EXCEPTIONS)
- ✅ **MUST explicitly ignore elements outside root container** (MUST - NO EXCEPTIONS)
- ❌ **MUST NOT discover elements in global headers, sidebars, or footers** (MUST NOT - STRICTLY FORBIDDEN)
- ❌ **MUST NOT discover elements from other features/pages** (MUST NOT - STRICTLY FORBIDDEN)

**Example DOM Boundary Restriction:**

```typescript
// STEP 2: DISCOVERY STARTS HERE - We're now on target page
// Identify root container for target page
const rootContainer = page.locator("#ads-page-root"); // Root container for ads page
await rootContainer.waitFor({ state: "visible" });

// Discover elements ONLY within root container
const elementsWithinBoundary = await rootContainer.locator("*").all();

// Explicitly ignore elements outside root container
// Global header, sidebar, footer are OUTSIDE root container - DO NOT discover
```

**Discovery Script Structure:**

```typescript
/**
 * ============================================================================
 * DISCOVERY SCOPE DECLARATION
 * ============================================================================
 *
 * Target Page: /apps/accounts/{accountId}/ads
 * Primary Feature: Ads Management
 * Included Containers: #ads-list-container, .ad-item, #create-ad-form
 * Excluded Areas: Global header, sidebar, footer
 * Discovery Boundary: #ads-page-root
 * ============================================================================
 */

import { test } from "@playwright/test";
import { DiscoveryNavigationHelper } from "../shared/discovery-navigation.helper";

test.describe("Feature Discovery", () => {
  test("Discover new feature elements", async ({ page }) => {
    const navHelper = new DiscoveryNavigationHelper(page);

    // STEP 1: REUSE EXISTING NAVIGATION (MUST - NO EXCEPTIONS)
    // Use existing login pattern (DO NOT re-implement)
    await navHelper.login();

    // Use existing Template Account navigation (DO NOT re-implement)
    await navHelper.navigateToTemplateAccount();

    // Use existing navigation to reach target page (DO NOT re-implement)
    await navHelper.navigateToTargetPage(); // Uses existing patterns

    // STEP 2: DISCOVERY STARTS HERE - We're now on target page
    // Identify root container for target page
    const rootContainer = page.locator("#ads-page-root");
    await rootContainer.waitFor({ state: "visible" });

    // STEP 3: Discover elements ONLY within root container
    // Discovery logic implemented directly in script (no utility classes)
    await discoverElementsWithinBoundary(page, rootContainer);
  });
});
```

**Common Navigation Patterns (REUSE THESE):**

- **Login:** Use `DiscoveryNavigationHelper.login()` - REUSES LoginPage and proven locators
- **Template Account:** Use `DiscoveryNavigationHelper.navigateToTemplateAccount()` - REUSES AdsNavigationActions
- **Ads Page:** Use `DiscoveryNavigationHelper.navigateToAdsPage()` - REUSES AdsNavigationActions
- **Templates Page:** Use `DiscoveryNavigationHelper.navigateToTemplatesPage()` - REUSES existing navigation

**Discovery Navigation Helper:**

- **Location:** `tests/discovery/shared/discovery-navigation.helper.ts`
- **Purpose:** Centralized navigation utilities that REUSE existing working flows
- **Usage:** All discovery scripts MUST use this helper for common navigation
- **Benefits:**
  - Ensures consistency across all discovery scripts
  - Reuses proven navigation patterns
  - Avoids re-implementing working code
  - Focuses discovery scripts on NEW elements only

**VIOLATION CONSEQUENCES:**

- Re-implementing login flow in discovery script = INVALID (must use DiscoveryNavigationHelper.login())
- Re-implementing Template Account navigation = INVALID (must use DiscoveryNavigationHelper.navigateToTemplateAccount())
- Writing navigation code based on assumptions = INVALID (must use existing proven patterns)
- Not checking existing navigation patterns before writing discovery script = INVALID (must check first)
- Starting discovery before reaching target page using existing patterns = INVALID (must use existing navigation first)

## Navigation Strategy Check (CRITICAL)

**🚫🚫🚫 CRITICAL: CHECK NAVIGATION STRATEGY BEFORE DISCOVERY (MUST - NO EXCEPTIONS) 🚫🚫🚫**

**BEFORE creating discovery script, MUST check navigation strategy:**

1. **MUST check target URL** for query parameters or environment-specific values (MUST - NO EXCEPTIONS)
2. **MUST determine** if direct navigation is possible (MUST - NO EXCEPTIONS)
3. **MUST use direct navigation** if URL has no query parameters and is environment-agnostic (MUST)
4. **MUST use indirect navigation** if URL has query parameters or environment-specific values (MUST)

**Navigation Strategy Rules:**

- ✅ **Direct Navigation:** Use when URL is simple and has no query parameters
  - Example: `/apps/accounts/{templateAccountId}/ads` → Direct navigation ✅
  - Example: `/people/allpeople` → Direct navigation ✅
  - Example: `/accounts/allaccounts` → Direct navigation ✅

- ❌ **Indirect Navigation:** Use when URL has query parameters or environment-specific values
  - Example: `/assets/manageAssets.php?id={dynamicId}&param={value}` → Indirect navigation ❌
  - Example: URLs with query parameters that change per environment → Indirect navigation ❌
  - Example: URLs that require UI navigation to reach → Indirect navigation ❌

**Discovery Script Pattern:**

```typescript
// Step 1: Check if direct navigation is possible
const targetUrl = `${baseUrl}/apps/accounts/${templateAccountId}/ads`;
const hasQueryParams = targetUrl.includes("?") || targetUrl.includes("&");
const hasDynamicValues = targetUrl.includes("{") || targetUrl.includes("${");

if (hasQueryParams || hasDynamicValues) {
  // ❌ Use indirect navigation
  console.log(
    "⚠️ URL has query parameters or dynamic values - using indirect navigation"
  );
  // Navigate via UI: Dashboard → Ads page → Target page
  await navigateViaUI();
} else {
  // ✅ Use direct navigation
  console.log("✅ URL is simple - using direct navigation");
  await page.goto(targetUrl);
}
```

**When Writing Discovery Scripts:**

1. **MUST check** target URL structure first (MUST - NO EXCEPTIONS)
2. **MUST determine** navigation strategy (direct vs indirect) (MUST - NO EXCEPTIONS)
3. **MUST document** navigation strategy in discovery script comments (MUST - NO EXCEPTIONS)
4. **MUST use** `getTargetUrlFromTags()` and `getNavigationStrategy()` from `src/utils/target-url.ts` (MUST - NO EXCEPTIONS)
5. **MUST update** `target-url.ts` if new navigation pattern is discovered (MUST - NO EXCEPTIONS)

**Example Discovery Script with Navigation Check:**

```typescript
import { test, expect } from "@playwright/test";
import { getEnvConfig } from "../../src/utils/env-helper";
import {
  getTargetUrlFromTags,
  getNavigationStrategy,
} from "../../src/utils/target-url";

test("Discover locators for target page", async ({ page }) => {
  const envConfig = getEnvConfig();
  const baseUrl = envConfig.baseUrl;

  // Step 1: Determine navigation strategy
  const scenarioTags = [{ name: "@ads" }, { name: "@smoke" }];
  const targetUrl = getTargetUrlFromTags({ tags: scenarioTags } as any);
  const strategy = getNavigationStrategy({ tags: scenarioTags } as any);

  console.log(`🎯 Target URL: ${targetUrl}`);
  console.log(`🧭 Navigation Strategy: ${strategy.type}`);

  // Step 2: Navigate based on strategy
  if (strategy.type === "direct") {
    // ✅ Direct navigation - no query parameters
    console.log("✅ Using direct navigation");
    await page.goto(targetUrl);
  } else {
    // ❌ Indirect navigation - has query parameters or requires UI navigation
    console.log("⚠️ Using indirect navigation");
    // Navigate via UI: Login → Dashboard → Target page
    await navigateViaUI(page);
  }

  // Step 3: Discover locators on target page
  await discoverLocators(page);
});
```

## Critical: Check Existing Locators First

**🚫🚫🚫 CRITICAL: CHECK EXISTING LOCATORS FIRST - DO NOT REDISCOVER (MUST - NO EXCEPTIONS) 🚫🚫🚫**

- ✅ **MUST ALWAYS:** Check existing locators FIRST before discovering new ones (MUST - NO EXCEPTIONS)
- ✅ **MUST ALWAYS:** Use existing locators if they exist (MUST - DO NOT REDISCOVER)
- ✅ **MUST ALWAYS:** Only discover locators for NEW pages that don't have locators (MUST - NO EXCEPTIONS)
- ✅ **MUST ALWAYS:** Use existing locators to navigate through pages (MUST - NO EXCEPTIONS)
- ✅ **MUST ALWAYS:** Save discovered locators to `knowledge/selectors/<feature>-selectors.json` immediately (MUST - NO EXCEPTIONS)
- ✅ **MUST ALWAYS:** Use discovered locators when generating test cases (MUST - NO EXCEPTIONS)
- ✅ **MUST ALWAYS:** Update locator files after healing if locators change (MUST - NO EXCEPTIONS)
- ❌ **MUST NOT:** Search for locators that were previously discovered (MUST NOT - STRICTLY FORBIDDEN)
- ❌ **MUST NOT:** Rediscover locators for pages that already have locators (MUST NOT - STRICTLY FORBIDDEN)

## Critical: Reuse Existing Navigation Code (MUST - NO EXCEPTIONS)

**🚫🚫🚫 CRITICAL: REUSE EXISTING NAVIGATION CODE - DO NOT RE-IMPLEMENT 🚫🚫🚫**

**BEFORE writing discovery script navigation code:**

1. **MUST check** if navigation code already exists (MUST - NO EXCEPTIONS):
   - Check `tests/discovery/shared/discovery-navigation.helper.ts` (MUST)
   - Check existing Page Objects (`pages/<feature>/<Feature>Page.ts`) (MUST)
   - Check existing Actions (`tests/actions/<feature>/<feature>.actions.ts`) (MUST)
   - Check existing Step Definitions (`tests/step-definitions/<feature>/<feature>.steps.ts`) (MUST)

2. **IF navigation code exists → USE IT** (MUST - NO EXCEPTIONS):
   - **MUST use** `DiscoveryNavigationHelper` for common navigation (MUST)
   - **MUST use** existing Page Objects for navigation (MUST)
   - **MUST use** existing Actions for navigation (MUST)
   - **MUST NOT** re-implement navigation that already works (MUST NOT - STRICTLY FORBIDDEN)
   - **MUST NOT** write navigation code based on assumptions (MUST NOT - STRICTLY FORBIDDEN)

3. **IF navigation code does NOT exist → CREATE IT IN HELPER** (MUST):
   - Add new navigation method to `DiscoveryNavigationHelper`
   - Reuse existing Page Objects and Actions within the helper
   - Make it reusable for future discovery scripts

**Example - CORRECT Discovery Script:**

```typescript
import { test } from "@playwright/test";
import { DiscoveryNavigationHelper } from "../shared/discovery-navigation.helper";

test("Discover template creation", async ({ page }) => {
  const navHelper = new DiscoveryNavigationHelper(page);

  // ✅ CORRECT: Reuse existing navigation patterns
  await navHelper.loginAndNavigateToTemplatesPage();

  // ✅ CORRECT: Discovery starts here - we're on target page
  // Now discover NEW elements only
  await discoverTemplateCreationElements(page);
});
```

**Example - INCORRECT Discovery Script:**

```typescript
import { test } from "@playwright/test";
import { getEnvConfig } from "../../../src/utils/env-helper";

test("Discover template creation", async ({ page }) => {
  const envConfig = getEnvConfig();

  // ❌ INCORRECT: Re-implementing login (login tests already exist!)
  await page.goto(envConfig.loginUrl);
  await page.fill('input[type="email"]', envConfig.credentials.username); // Wrong locator!
  await page.fill('input[type="password"]', envConfig.credentials.password); // Wrong locator!
  await page.click('button:has-text("Sign In")'); // Wrong locator!

  // ❌ INCORRECT: Re-implementing Template Account navigation (already exists!)
  await page.goto(
    `${envConfig.baseUrl}/apps/accounts/${envConfig.templateAccountId}`
  );

  // Discovery starts here - but we used wrong navigation patterns!
});
```

**VIOLATION CONSEQUENCES:**

- Re-implementing login flow = INVALID (must use DiscoveryNavigationHelper.login())
- Re-implementing Template Account navigation = INVALID (must use DiscoveryNavigationHelper.navigateToTemplateAccount())
- Writing navigation code based on assumptions = INVALID (must use existing proven patterns)
- Not checking existing navigation patterns = INVALID (must check first)

## Automatic Discovery Workflow

### Critical: Check Existing Locators First (MUST - NO EXCEPTIONS)

**🚫🚫🚫 CRITICAL: CHECK EXISTING LOCATORS BEFORE DISCOVERING NEW ONES (MUST - NO EXCEPTIONS) 🚫🚫🚫**

**BEFORE discovering locators for any page:**

1. **MUST check** if locators for this page already exist in knowledge system (MUST - NO EXCEPTIONS):
   - Check `knowledge/selectors/<feature>-selectors.json` (MUST)
   - Check Page Object files (`pages/<feature>/<Feature>Page.ts`) (MUST)
   - Check `platform-knowledge/features/<feature>.md` (MUST)

2. **IF locators exist → USE THEM** (MUST - NO EXCEPTIONS):
   - **MUST NOT** rediscover locators for pages that already have locators (MUST NOT - STRICTLY FORBIDDEN)
   - **MUST use** existing locators to navigate to target page (MUST)
   - **MUST only discover** locators for the NEW page you're navigating to (MUST)

3. **IF locators do NOT exist → DISCOVER THEM** (MUST):
   - Only then discover locators for the new page
   - Save discovered locators to knowledge system

**Example Workflow:**

```typescript
// Scenario: Create Ad (requires login → navigate to ads → create ad)

// Step 1: Check if login page locators exist
const loginSelectors = checkKnowledgeSystem("login");
if (loginSelectors.exists) {
  // ✅ USE EXISTING LOCATORS - DO NOT REDISCOVER
  await useExistingLocators(loginSelectors);
  await navigateToAdsPage(); // Use existing locators to navigate
} else {
  // ❌ Only discover if they don't exist
  await discoverLoginLocators();
}

// Step 2: Check if ads page locators exist
const adsSelectors = checkKnowledgeSystem("ads");
if (adsSelectors.exists) {
  // ✅ USE EXISTING LOCATORS - DO NOT REDISCOVER
  await useExistingLocators(adsSelectors);
  await navigateToCreateAdPage(); // Use existing locators to navigate
} else {
  // ❌ Only discover if they don't exist
  await discoverAdsLocators();
}

// Step 3: Check if create ad page locators exist
const createAdSelectors = checkKnowledgeSystem("create-ad");
if (createAdSelectors.exists) {
  // ✅ USE EXISTING LOCATORS - DO NOT REDISCOVER
  await useExistingLocators(createAdSelectors);
} else {
  // ❌ Only discover if they don't exist
  await discoverCreateAdLocators();
}
```

### When Page is Opened (MUST - AUTOMATIC)

**WHEN ANY PAGE IS OPENED (Planner, Generator, or Healer phase):**

**STEP 1: Check Existing Locators FIRST** (MUST - NO EXCEPTIONS):

- **MUST check** `knowledge/selectors/<feature>-selectors.json` (MUST)
- **MUST check** Page Object files (`pages/<feature>/<Feature>Page.ts`) (MUST)
- **MUST check** `platform-knowledge/features/<feature>.md` (MUST)
- **IF locators exist → USE THEM** (MUST - DO NOT REDISCOVER)
- **IF locators do NOT exist → DISCOVER THEM** (MUST)

**STEP 2: Discover Locators ONLY for New Pages** (MUST):

1. **MUST discover all relevant DOM elements** on the NEW page only within root container (MUST):
   - **Action elements:** Buttons, links, clickable icons, interactive controls
   - **Input elements:** Text inputs, email inputs, password inputs, textareas, selects, checkboxes, radio buttons
   - **Container elements:** Divs, sections, forms, lists, tables, cards, modals
   - **Data-display elements:** Tables, rows, cells, lists, spans with data, labels
   - **Decorative elements:** SVGs, icons, images, decorative divs (MUST classify but NEVER use as primary locators)
   - **Other interactive elements:** Dropdowns, tooltips, modals, popovers

2. **MUST classify each discovered element by intent** (MUST - NO EXCEPTIONS):
   - **action:** Elements that trigger actions (buttons, links, clickable controls)
   - **input:** Elements that accept user input (text fields, selects, checkboxes)
   - **container:** Elements that contain other elements (divs, sections, forms)
   - **data-display:** Elements that display data (tables, cells, labels, spans with data)
   - **decorative:** Elements that are purely visual (SVGs, icons, decorative divs)
   - **MUST NOT use decorative elements as primary locators** (MUST NOT - STRICTLY FORBIDDEN)

3. **MUST account for dynamic content** (MUST - NO EXCEPTIONS):
   - Discover elements visible at initial page load
   - Discover elements that appear after user interactions (modals, dropdowns, tooltips)
   - **MUST document which action revealed those elements** (MUST - NO EXCEPTIONS)
   - Example: "Element discovered after clicking 'Create Ad' button - appears in modal"

4. **MUST validate every discovered selector** (MUST - NO EXCEPTIONS):
   - **MUST ensure selector uniquely resolves to exactly one element** (MUST - NO EXCEPTIONS)
   - Selectors that match zero elements = INVALID (must retry with different strategy)
   - Selectors that match multiple elements = INVALID (must retry with different strategy)
   - Only selectors that match exactly one element = VALID

5. **MUST test multiple selector strategies** for each element (MUST):
   - Follow locator priority order (data-testid → getByRole → getByLabel → ARIA → scoped CSS)
   - Test each strategy and record which works
   - Validate each strategy to ensure it matches exactly one element
   - Save primary selector and fallback selectors

6. **MUST save to knowledge system** immediately (MUST):
   - File: `knowledge/selectors/<feature>-selectors.json`
   - Format: Selector bundle with semantic ID
   - Include: primarySelector, fallbackSelectors, validation status, timestamp, element intent, dynamic content info

7. **MUST update manifest.json** if new file created (MUST)

### Locator Discovery Process

**CRITICAL:** Discovery logic MUST be implemented directly in each discovery script, NOT in utility classes. Each script can vary dynamically depending on the page and feature being analyzed.

**Example Discovery Implementation (Directly in Script):**

```typescript
/**
 * ============================================================================
 * DISCOVERY SCOPE DECLARATION
 * ============================================================================
 *
 * Target Page: /apps/accounts/{accountId}/ads
 * Primary Feature: Ads Management
 * Included Containers: #ads-list-container, .ad-item, #create-ad-form
 * Excluded Areas: Global header, sidebar, footer
 * Discovery Boundary: #ads-page-root
 * ============================================================================
 */

import { test, Page, Locator } from "@playwright/test";
import { DiscoveryNavigationHelper } from "../shared/discovery-navigation.helper";
import * as fs from "fs";
import * as path from "path";

test.describe("Ads Page Discovery", () => {
  test("Discover ads page locators", async ({ page }) => {
    const navHelper = new DiscoveryNavigationHelper(page);
    const feature = "ads";

    // STEP 1: CHECK EXISTING LOCATORS FIRST (MUST - NO EXCEPTIONS)
    const existingLocators = await checkKnowledgeSystem(feature);
    if (existingLocators.exists) {
      console.log(
        `✅ Locators for ${feature} already exist. Using existing locators.`
      );
      return;
    }

    // STEP 2: REUSE EXISTING NAVIGATION (MUST - NO EXCEPTIONS)
    await navHelper.login();
    await navHelper.navigateToTemplateAccount();
    await navHelper.navigateToAdsPage();

    // STEP 3: IDENTIFY ROOT CONTAINER (MUST - NO EXCEPTIONS)
    const rootContainer = page.locator("#ads-page-root");
    await rootContainer.waitFor({ state: "visible" });

    // STEP 4: DISCOVER ELEMENTS WITHIN BOUNDARY (Discovery logic directly in script)
    const discoveredLocators = {};

    // Discover action elements (buttons, links, clickable controls)
    const buttons = await rootContainer.locator("button").all();
    for (const button of buttons) {
      const elementData = await discoverElement(
        button,
        feature,
        "action",
        page
      );
      if (elementData) {
        discoveredLocators[elementData.id] = elementData;
      }
    }

    // Discover input elements
    const inputs = await rootContainer.locator("input, textarea, select").all();
    for (const input of inputs) {
      const elementData = await discoverElement(input, feature, "input", page);
      if (elementData) {
        discoveredLocators[elementData.id] = elementData;
      }
    }

    // Discover container elements
    const containers = await rootContainer
      .locator('div[class*="container"], section, form')
      .all();
    for (const container of containers) {
      const elementData = await discoverElement(
        container,
        feature,
        "container",
        page
      );
      if (elementData) {
        discoveredLocators[elementData.id] = elementData;
      }
    }

    // Discover data-display elements
    const tables = await rootContainer.locator("table, tr, td, th").all();
    for (const table of tables) {
      const elementData = await discoverElement(
        table,
        feature,
        "data-display",
        page
      );
      if (elementData) {
        discoveredLocators[elementData.id] = elementData;
      }
    }

    // Discover dynamic content (modals, dropdowns, tooltips)
    // Click actions that reveal dynamic content
    const createButton = rootContainer.locator('button:has-text("Create Ad")');
    if (await createButton.isVisible()) {
      await createButton.click();
      await page.waitForTimeout(500); // Wait for modal/dropdown to appear

      // Discover elements in modal/dropdown
      const modal = page.locator('[role="dialog"], .modal, [class*="modal"]');
      if (await modal.isVisible()) {
        const modalElements = await modal.locator("*").all();
        for (const element of modalElements) {
          const elementData = await discoverElement(
            element,
            feature,
            "action",
            page,
            "Discovered after clicking Create Ad button"
          );
          if (elementData) {
            discoveredLocators[elementData.id] = elementData;
          }
        }
      }
    }

    // STEP 5: SAVE TO KNOWLEDGE SYSTEM IMMEDIATELY (MUST - NO EXCEPTIONS)
    await saveToKnowledgeSystem(feature, discoveredLocators);
  });
});

// Helper function to discover single element (implemented directly in script)
async function discoverElement(
  element: Locator,
  feature: string,
  intent: "action" | "input" | "container" | "data-display" | "decorative",
  page: Page,
  dynamicContentNote?: string
): Promise<any | null> {
  // Skip decorative elements as primary locators
  if (intent === "decorative") {
    return null; // Decorative elements should never be used as primary locators
  }

  const text = await element.textContent();
  const tagName = await element.evaluate((el) => el.tagName.toLowerCase());
  const testId = await element.getAttribute("data-testid");
  const role = await element.getAttribute("role");
  const label = await element.getAttribute("aria-label");
  const id = await element.getAttribute("id");

  // Test selector strategies in priority order
  const strategies = [];

  // Priority 1: data-testid
  if (testId) {
    const selector = `page.getByTestId('${testId}')`;
    const count = await page.locator(`[data-testid="${testId}"]`).count();
    if (count === 1) {
      strategies.push({
        selector,
        type: "testid",
        confidence: 0.95,
        valid: true,
      });
    }
  }

  // Priority 2: getByRole
  if (role && text) {
    const selector = `page.getByRole('${role}', { name: '${text.trim()}' })`;
    const count = await page
      .locator(`[role="${role}"]:has-text("${text.trim()}")`)
      .count();
    if (count === 1) {
      strategies.push({ selector, type: "role", confidence: 0.9, valid: true });
    }
  }

  // Priority 3: getByLabel (for inputs)
  if (intent === "input" && label) {
    const selector = `page.getByLabel('${label}')`;
    const count = await page.locator(`[aria-label="${label}"]`).count();
    if (count === 1) {
      strategies.push({
        selector,
        type: "label",
        confidence: 0.85,
        valid: true,
      });
    }
  }

  // Priority 4: ID
  if (id) {
    const selector = `page.locator('#${id}')`;
    const count = await page.locator(`#${id}`).count();
    if (count === 1) {
      strategies.push({ selector, type: "id", confidence: 0.8, valid: true });
    }
  }

  // Priority 5: Scoped CSS (last resort)
  if (strategies.length === 0) {
    // Try scoped CSS within root container
    const scopedSelector = generateScopedSelector(element, page);
    if (scopedSelector) {
      const count = await page.locator(scopedSelector).count();
      if (count === 1) {
        strategies.push({
          selector: `page.locator('${scopedSelector}')`,
          type: "css",
          confidence: 0.7,
          valid: true,
        });
      }
    }
  }

  // VALIDATION: Selector must match exactly one element
  if (strategies.length === 0 || !strategies[0].valid) {
    console.log(
      `⚠️  Could not find valid selector for element: ${text || tagName}`
    );
    return null; // Invalid - selector doesn't match exactly one element
  }

  // Generate semantic ID
  const semanticId = generateSemanticId(feature, intent, text, tagName);

  return {
    id: semanticId,
    feature: feature,
    intent: intent,
    primarySelector: {
      selector: strategies[0].selector,
      type: strategies[0].type,
      confidence: strategies[0].confidence,
      source: "discovery-script",
      validated: true,
      matchesExactlyOne: true,
    },
    fallbackSelectors: strategies.slice(1).map((s) => ({
      selector: s.selector,
      type: s.type,
      confidence: s.confidence,
      source: "discovery-script",
      validated: true,
      matchesExactlyOne: true,
    })),
    lastValidated: new Date().toISOString(),
    stale: false,
    notes: dynamicContentNote || `Discovered on ${feature} page`,
    dynamicContent: dynamicContentNote ? true : false,
  };
}

// Helper function to check knowledge system (implemented directly in script)
async function checkKnowledgeSystem(feature: string) {
  const selectorFile = path.join(
    process.cwd(),
    `knowledge/selectors/${feature}-selectors.json`
  );

  if (fs.existsSync(selectorFile)) {
    const content = fs.readFileSync(selectorFile, "utf-8");
    const selectors = JSON.parse(content);
    if (selectors.selectors && Object.keys(selectors.selectors).length > 0) {
      return { exists: true, source: "knowledge-system", selectors };
    }
  }

  return { exists: false };
}

// Helper function to save to knowledge system (implemented directly in script)
async function saveToKnowledgeSystem(feature: string, discoveredLocators: any) {
  const selectorFile = path.join(
    process.cwd(),
    `knowledge/selectors/${feature}-selectors.json`
  );
  const manifestFile = path.join(process.cwd(), "knowledge/manifest.json");

  const selectorData = {
    version: "1.0.0",
    lastUpdated: new Date().toISOString(),
    feature: feature,
    description: `Learned selectors for ${feature} page - automatically discovered`,
    selectors: discoveredLocators,
  };

  // Save selector file
  fs.writeFileSync(selectorFile, JSON.stringify(selectorData, null, 2));

  // Update manifest
  let manifest = { files: [] };
  if (fs.existsSync(manifestFile)) {
    manifest = JSON.parse(fs.readFileSync(manifestFile, "utf-8"));
  }

  if (!manifest.files.includes(`${feature}-selectors.json`)) {
    manifest.files.push(`${feature}-selectors.json`);
    fs.writeFileSync(manifestFile, JSON.stringify(manifest, null, 2));
  }

  console.log(
    `✅ Saved ${Object.keys(discoveredLocators).length} locators to knowledge system`
  );
}

// Helper functions (implemented directly in script)
function generateSemanticId(
  feature: string,
  intent: string,
  text: string | null,
  tagName: string
): string {
  const sanitizedText = text
    ? text
        .trim()
        .toLowerCase()
        .replace(/[^a-z0-9]/g, "")
    : tagName;
  return `${feature}.${intent}.${sanitizedText}`;
}

function generateScopedSelector(element: Locator, page: Page): string | null {
  // Implementation for scoped CSS selector generation
  // This is a simplified example - actual implementation would be more complex
  return null;
}
```

// Helper function to check if locators exist
async function checkKnowledgeSystem(feature: string) {
const selectorFile = `knowledge/selectors/${feature}-selectors.json`;
const pageObjectFile = `pages/${feature}/${capitalize(feature)}Page.ts`;

// Check selector file
if (fs.existsSync(selectorFile)) {
const selectors = JSON.parse(fs.readFileSync(selectorFile, "utf-8"));
if (selectors.selectors && Object.keys(selectors.selectors).length > 0) {
return { exists: true, source: "knowledge-system", selectors };
}
}

// Check Page Object file
if (fs.existsSync(pageObjectFile)) {
// Parse Page Object to check for locators
return { exists: true, source: "page-object", selectors: null };
}

return { exists: false };
}

````

### Example: Create Ad Workflow

**Scenario: Create Ad (requires login → navigate to ads → create ad)**

```typescript
// Step 1: Check login page locators
const loginSelectors = await checkKnowledgeSystem("login");
if (loginSelectors.exists) {
  // ✅ USE EXISTING LOCATORS - DO NOT REDISCOVER
  console.log("✅ Login page locators exist. Using existing locators.");
  await useExistingLocators(loginSelectors);
  await login(); // Use existing locators to login
} else {
  // ❌ Only discover if they don't exist
  console.log("⚠️  Login page locators do not exist. Discovering...");
  await discoverLoginLocators();
}

// Step 2: Navigate to ads page using existing locators
await navigateToAdsPage(); // Uses existing locators

// Step 3: Check ads page locators
const adsSelectors = await checkKnowledgeSystem("ads");
if (adsSelectors.exists) {
  // ✅ USE EXISTING LOCATORS - DO NOT REDISCOVER
  console.log("✅ Ads page locators exist. Using existing locators.");
  await useExistingLocators(adsSelectors);
  await navigateToCreateAdPage(); // Use existing locators to navigate
} else {
  // ❌ Only discover if they don't exist
  console.log("⚠️  Ads page locators do not exist. Discovering...");
  await discoverAdsLocators();
}

// Step 4: Check create ad page locators
const createAdSelectors = await checkKnowledgeSystem("create-ad");
if (createAdSelectors.exists) {
  // ✅ USE EXISTING LOCATORS - DO NOT REDISCOVER
  console.log("✅ Create ad page locators exist. Using existing locators.");
  await useExistingLocators(createAdSelectors);
} else {
  // ❌ Only discover if they don't exist
  console.log("⚠️  Create ad page locators do not exist. Discovering...");
  await discoverCreateAdLocators();
}
````

## File Structure for Locators

### Knowledge Folder Structure

```
knowledge/
├── selectors/
│   ├── login-selectors.json          # Login page locators
│   ├── dashboard-selectors.json      # Dashboard page locators
│   ├── accounts-selectors.json       # Accounts pages locators
│   ├── ads-selectors.json            # Ads pages locators
│   ├── people-selectors.json         # People page locators
│   └── assets-selectors.json         # Asset source pages locators
├── rules/
└── manifest.json                      # Index of all selector files
```

### File Naming Convention

- **Format:** `<feature>-selectors.json`
- **Examples:**
  - `login-selectors.json` - Login page locators
  - `dashboard-selectors.json` - Dashboard page locators
  - `accounts-selectors.json` - All accounts-related pages
  - `ads-selectors.json` - All ads-related pages
  - `people-selectors.json` - People management page locators
  - `assets-selectors.json` - Asset source pages locators

## Critical: Attributes Storage (MUST - NO EXCEPTIONS)

**🚫🚫🚫 CRITICAL: STORE ONLY PRESENT ELEMENT ATTRIBUTES FOR FALLBACK SELECTORS (MUST - NO EXCEPTIONS) 🚫🚫🚫**

**WHEN DISCOVERING ELEMENTS:**

- ✅ **MUST ALWAYS:** Capture and store ONLY attributes that are actually present on the element (MUST - NO EXCEPTIONS)
- ✅ **MUST ALWAYS:** Store attributes that exist: `id`, `className`, `name`, `type`, `placeholder`, `ariaLabel`, `title`, `href`, `value`, `role` (only if present) (MUST - NO EXCEPTIONS)
- ✅ **MUST ALWAYS:** Store `dataTestId` only if `data-testid` attribute exists (MUST - NO EXCEPTIONS)
- ✅ **MUST ALWAYS:** Store all `data-*` attributes (except `data-testid`) in `dataAttributes` object only if they exist (MUST - NO EXCEPTIONS)
- ✅ **MUST ALWAYS:** Store `tagName` for element identification (MUST - NO EXCEPTIONS)
- ✅ **MUST ALWAYS:** Store complete `allAttributes` object as ultimate fallback only if attributes exist (MUST - NO EXCEPTIONS)
- ✅ **MUST ALWAYS:** Use attributes to generate attribute-based fallback selectors (Priority 7) (MUST - NO EXCEPTIONS)
- ❌ **MUST NOT:** Store null values for attributes that don't exist (MUST NOT - STRICTLY FORBIDDEN)
- ❌ **MUST NOT:** Store empty attributes object if no attributes exist (MUST NOT - STRICTLY FORBIDDEN)
- ❌ **MUST NOT:** Skip storing attributes even if primary selector works (MUST NOT - STRICTLY FORBIDDEN)

**Purpose:** When primary selectors fail, attributes provide fallback options to build alternative selectors.

**Important:** Only store attributes that actually exist on the element. Do NOT store null values for missing attributes. If an element has `data-testid`, only store `dataTestId`. If an element has `class` and `id`, only store those. Omit the `attributes` key entirely if no attributes exist.

**Attribute-Based Fallback Selectors (Priority 7):**

- ✅ **MUST generate** class-based selectors if class is unique (MUST)
- ✅ **MUST generate** data-\* attribute selectors (except data-testid) (MUST)
- ✅ **MUST generate** title attribute selectors (MUST)
- ✅ **MUST generate** href attribute selectors for links (MUST)
- ✅ **MUST generate** type attribute selectors for inputs (MUST)
- ✅ **MUST add** all attribute-based selectors to `fallbackSelectors` array (MUST)

**VIOLATION CONSEQUENCES:**

- Not storing attributes key = **INVALID** (must add attributes to all discovered elements)
- Not generating attribute-based fallback selectors = **INVALID** (must generate Priority 7 selectors)
- Skipping attributes because primary selector works = **INVALID** (must always store attributes)

## Critical: Interactive Discovery (MUST - NO EXCEPTIONS)

**🚫🚫🚫 CRITICAL: CLICK BUTTONS/ICONS TO DISCOVER ELEMENTS ON NEW PAGES (MUST - NO EXCEPTIONS) 🚫🚫🚫**

**WHEN DISCOVERING ACTION ELEMENTS (BUTTONS/ICONS):**

- ✅ **MUST ALWAYS:** Identify clickable buttons/icons during discovery (MUST - NO EXCEPTIONS)
- ✅ **MUST ALWAYS:** Click buttons/icons to check behavior (MUST - NO EXCEPTIONS)
- ✅ **MUST ALWAYS:** Limit interactive discovery to first 10 buttons/icons to avoid excessive clicking (MUST - NO EXCEPTIONS)
- ✅ **MUST ALWAYS:** Check if navigation occurred after clicking (MUST - NO EXCEPTIONS)
- ✅ **MUST ALWAYS:** If navigation occurred: discover elements on new page, then navigate back (MUST - NO EXCEPTIONS)
- ✅ **MUST ALWAYS:** If modal/dropdown appeared: discover elements within modal/dropdown, then close it (MUST - NO EXCEPTIONS)
- ✅ **MUST ALWAYS:** Document discovered elements with note indicating they were discovered after clicking (MUST - NO EXCEPTIONS)
- ❌ **MUST NOT:** Skip interactive discovery even if static elements are found (MUST NOT - STRICTLY FORBIDDEN)
- ❌ **MUST NOT:** Click more than 10 buttons/icons per page (MUST NOT - STRICTLY FORBIDDEN)

**Navigation Detection:**

- ✅ **MUST check** URL before and after clicking (MUST - NO EXCEPTIONS)
- ✅ **MUST discover** elements on new page if URL changed (MUST - NO EXCEPTIONS)
- ✅ **MUST navigate back** after discovering elements on new page (MUST - NO EXCEPTIONS)
- ✅ **MUST wait** for page load before discovering elements on new page (MUST - NO EXCEPTIONS)

**Modal/Dropdown Detection:**

- ✅ **MUST check** for modal/dropdown after clicking (MUST - NO EXCEPTIONS)
- ✅ **MUST discover** elements within modal/dropdown if it appeared (MUST - NO EXCEPTIONS)
- ✅ **MUST close** modal/dropdown after discovery (MUST - NO EXCEPTIONS)
- ✅ **MUST try** multiple close methods: Close button, Cancel button, Escape key (MUST - NO EXCEPTIONS)

**VIOLATION CONSEQUENCES:**

- Not clicking buttons/icons to discover new pages = **INVALID** (must perform interactive discovery)
- Not discovering elements on new pages after navigation = **INVALID** (must discover elements on navigated pages)
- Not closing modals/dropdowns after discovery = **INVALID** (must close modals/dropdowns)
- Clicking more than 10 buttons/icons = **INVALID** (must limit to 10)

## Critical: Hover Discovery (MUST - NO EXCEPTIONS)

**🚫🚫🚫 CRITICAL: HOVER OVER ICONS TO DISCOVER TOOLTIPS/INFO ELEMENTS (MUST - NO EXCEPTIONS) 🚫🚫🚫**

**WHEN DISCOVERING ACTION ELEMENTS (BUTTONS/ICONS):**

- ✅ **MUST ALWAYS:** Hover over buttons/icons before clicking them (MUST - NO EXCEPTIONS)
- ✅ **MUST ALWAYS:** Take screenshot after hovering (MUST - NO EXCEPTIONS)
- ✅ **MUST ALWAYS:** Check for tooltips/info popups that appear on hover (MUST - NO EXCEPTIONS)
- ✅ **MUST ALWAYS:** Discover elements within tooltips/info popups if they appear (MUST - NO EXCEPTIONS)
- ✅ **MUST ALWAYS:** Move mouse away to close tooltip after discovery (MUST - NO EXCEPTIONS)
- ✅ **MUST ALWAYS:** Document discovered elements with note indicating they were discovered in tooltip (MUST - NO EXCEPTIONS)
- ❌ **MUST NOT:** Skip hover discovery even if tooltips are not immediately visible (MUST NOT - STRICTLY FORBIDDEN)

**Tooltip Detection:**

- ✅ **MUST check** for tooltip selectors: `[role="tooltip"]`, `[class*="tooltip"]`, `[class*="Tooltip"]`, `[class*="info"]`, `[class*="Info"]` (MUST - NO EXCEPTIONS)
- ✅ **MUST wait** for tooltip to appear after hover (MUST - NO EXCEPTIONS)
- ✅ **MUST discover** all elements within tooltip if it appears (MUST - NO EXCEPTIONS)
- ✅ **MUST close** tooltip by moving mouse away after discovery (MUST - NO EXCEPTIONS)

**VIOLATION CONSEQUENCES:**

- Not hovering over buttons/icons = **INVALID** (must hover before clicking)
- Not taking screenshot after hover = **INVALID** (must take screenshot)
- Not discovering elements in tooltips = **INVALID** (must discover tooltip elements)
- Not closing tooltips after discovery = **INVALID** (must close tooltips)

## Critical: Screenshot-Based Discovery (MUST - NO EXCEPTIONS)

**🚫🚫🚫 CRITICAL: TAKE SCREENSHOTS DURING DISCOVERY TO VERIFY UI AND IMPROVE ELEMENT DETECTION (MUST - NO EXCEPTIONS) 🚫🚫🚫**

**WHEN DISCOVERING ELEMENTS:**

- ✅ **MUST ALWAYS:** Take initial screenshot of target page after navigation (MUST - NO EXCEPTIONS)
- ✅ **MUST ALWAYS:** Take screenshot after hovering over each button/icon (MUST - NO EXCEPTIONS)
- ✅ **MUST ALWAYS:** Take screenshot after clicking each button/icon (MUST - NO EXCEPTIONS)
- ✅ **MUST ALWAYS:** Take screenshot when navigation occurs (new page) (MUST - NO EXCEPTIONS)
- ✅ **MUST ALWAYS:** Take screenshot when modal/dropdown appears (MUST - NO EXCEPTIONS)
- ✅ **MUST ALWAYS:** Take final screenshot before saving locators (MUST - NO EXCEPTIONS)
- ✅ **MUST ALWAYS:** Store screenshots in `test-artifacts/discovery/screenshots/` folder (MUST - NO EXCEPTIONS)
- ✅ **MUST ALWAYS:** Use descriptive filenames: `<feature>-<action>-<identifier>-<timestamp>.png` (MUST - NO EXCEPTIONS)
- ✅ **MUST ALWAYS:** Reference screenshots in selector JSON file (MUST - NO EXCEPTIONS)
- ✅ **MUST ALWAYS:** Use screenshots to verify UI and improve element detection (MUST - NO EXCEPTIONS)
- ❌ **MUST NOT:** Skip screenshots even if discovery works without them (MUST NOT - STRICTLY FORBIDDEN)

**Screenshot Naming Convention:**

- Initial page: `<feature>-initial-page-<timestamp>.png`
- After hover: `<feature>-hover-<button-identifier>-<timestamp>.png`
- After click: `<feature>-click-<button-identifier>-<timestamp>.png`
- New page: `<feature>-new-page-<button-identifier>-<timestamp>.png`
- Modal: `<feature>-modal-<button-identifier>-<timestamp>.png`
- Final: `<feature>-final-page-<timestamp>.png`

**Screenshot Usage:**

- ✅ **MUST use** screenshots to visually verify UI state (MUST - NO EXCEPTIONS)
- ✅ **MUST use** screenshots to identify elements that might be missed programmatically (MUST - NO EXCEPTIONS)
- ✅ **MUST use** screenshots to improve locator strategies (MUST - NO EXCEPTIONS)
- ✅ **MUST use** screenshots when generating tests to understand UI context (MUST - NO EXCEPTIONS)

**Screenshot Storage in Selector JSON:**

- ✅ **MUST include** `screenshots` array in selector JSON file (MUST - NO EXCEPTIONS)
- ✅ **MUST include** `screenshotDirectory` path in selector JSON file (MUST - NO EXCEPTIONS)
- ✅ **MUST reference** screenshots by relative path from project root (MUST - NO EXCEPTIONS)

**VIOLATION CONSEQUENCES:**

- Not taking initial screenshot = **INVALID** (must take screenshot after navigation)
- Not taking screenshot after hover = **INVALID** (must take screenshot after hover)
- Not taking screenshot after click = **INVALID** (must take screenshot after click)
- Not storing screenshots in correct folder = **INVALID** (must store in test-artifacts/discovery/screenshots/)
- Not referencing screenshots in selector JSON = **INVALID** (must include screenshots array)
- Not using screenshots to improve discovery = **INVALID** (must use screenshots to verify UI)

### Selector Bundle Schema

```json
{
  "version": "1.0.0",
  "lastUpdated": "2025-12-16T10:30:00Z",
  "feature": "login",
  "description": "Learned selectors for login page - automatically discovered",
  "selectors": {
    "login.emailInput": {
      "id": "login.emailInput",
      "feature": "login",
      "intent": "input",
      "primarySelector": {
        "selector": "page.getByLabel('Email Address')",
        "type": "label",
        "confidence": 0.95,
        "source": "discovery-script",
        "validated": true,
        "matchesExactlyOne": true
      },
      "fallbackSelectors": [
        {
          "selector": "page.locator('#loginEmail')",
          "type": "id",
          "confidence": 0.8,
          "source": "discovery-script",
          "validated": true,
          "matchesExactlyOne": true
        },
        {
          "selector": "page.locator('.email-input')",
          "type": "class",
          "confidence": 0.65,
          "source": "discovery-script",
          "validated": true,
          "matchesExactlyOne": true
        }
      ],
      "attributes": {
        "id": "loginEmail",
        "className": "email-input form-control",
        "name": "email",
        "type": "email",
        "ariaLabel": "Email Address",
        "dataAttributes": {
          "data-cy": "email-input"
        },
        "tagName": "input",
        "allAttributes": {
          "id": "loginEmail",
          "class": "email-input form-control",
          "name": "email",
          "type": "email",
          "aria-label": "Email Address",
          "data-cy": "email-input"
        }
      },
      "lastValidated": "2025-12-16T10:30:00Z",
      "stale": false,
      "notes": "Email input field - automatically discovered when login page opened",
      "dynamicContent": false
    },
    "login.paragraph": {
      "id": "login.paragraph",
      "feature": "login",
      "intent": "data-display",
      "primarySelector": {
        "selector": "page.getByTestId('welcome-text')",
        "type": "testid",
        "confidence": 0.95,
        "source": "discovery-script",
        "validated": true,
        "matchesExactlyOne": true
      },
      "fallbackSelectors": [],
      "attributes": {
        "dataTestId": "welcome-text",
        "tagName": "p",
        "allAttributes": {
          "data-testid": "welcome-text"
        }
      },
      "lastValidated": "2025-12-16T10:30:00Z",
      "stale": false,
      "notes": "Welcome paragraph - only has data-testid attribute",
      "dynamicContent": false
    }
  },
  "screenshots": [
    "test-artifacts/discovery/screenshots/login-initial-page-1234567890.png",
    "test-artifacts/discovery/screenshots/login-hover-signin-button-1234567891.png",
    "test-artifacts/discovery/screenshots/login-click-signin-button-1234567892.png",
    "test-artifacts/discovery/screenshots/login-final-page-1234567893.png"
  ],
  "screenshotDirectory": "test-artifacts/discovery/screenshots"
}
```

## Using Discovered Locators

### When Generating Test Cases

- **MUST check** `knowledge/selectors/<feature>-selectors.json` first (MUST - NO EXCEPTIONS)
- **MUST check** Page Object files (`pages/<feature>/<Feature>Page.ts`) (MUST)
- **MUST check** `platform-knowledge/features/<feature>.md` (MUST)
- **MUST use** existing locators from knowledge system if they exist (MUST - NO EXCEPTIONS)
- **MUST use** existing locators to navigate through pages (MUST)
- **MUST NOT** create new locators if one exists in knowledge system (MUST NOT - STRICTLY FORBIDDEN)
- **MUST NOT** search for locators that were previously discovered (MUST NOT - STRICTLY FORBIDDEN)
- **MUST only discover** locators for NEW pages that don't have locators (MUST)
- **MUST reference** selector by semantic ID (e.g., `login.emailInput`)

### Example Usage

```typescript
// In Page Object
import loginSelectors from "../../../knowledge/selectors/login-selectors.json";

export class LoginPage extends BasePage {
  private get emailInput() {
    // Use discovered locator from knowledge system
    return this.page.locator(
      loginSelectors.selectors["login.emailInput"].primarySelector.selector
    );
  }
}
```

## Updating Locators After Healing

### When Locator Fails

**IF LOCATOR FAILS (Healer phase):**

1. **MUST discover new locator** using same discovery process (MUST)
2. **MUST test multiple strategies** to find working locator (MUST)
3. **MUST update knowledge file** with new locator (MUST):
   - Keep same semantic ID (e.g., `login.emailInput`)
   - Mark old selector as stale: `"stale": true`
   - Add new selector as primarySelector
   - Move old selector to fallbackSelectors
   - Update `lastValidated` timestamp

### Update Process

```json
{
  "login.emailInput": {
    "id": "login.emailInput",
    "feature": "login",
    "primarySelector": {
      "selector": "page.getByRole('textbox', { name: 'Email' })",
      "type": "role",
      "confidence": 0.95,
      "source": "healer-update-2025-12-16"
    },
    "fallbackSelectors": [
      {
        "selector": "page.getByLabel('Email Address')",
        "type": "label",
        "confidence": 0.85,
        "source": "automatic-discovery-2025-12-16",
        "stale": true,
        "staleReason": "Selector failed, replaced by healer"
      }
    ],
    "lastValidated": "2025-12-16T11:00:00Z",
    "stale": false,
    "notes": "Updated by healer after original selector failed"
  }
}
```

## Integration with Workflow Phases

### Planner Phase

- **MUST check** existing locators FIRST before discovering (MUST)
- **MUST use** existing locators if they exist (MUST - DO NOT REDISCOVER)
- **MUST discover** locators only for NEW pages (MUST)
- **MUST save** discovered locators to knowledge system (MUST)
- **MUST reference** discovered locators in test plan (MUST)

### Generator Phase

- **MUST check** knowledge system for existing locators FIRST (MUST - NO EXCEPTIONS)
- **MUST use** existing locators from knowledge system (MUST - DO NOT REDISCOVER)
- **MUST use** existing locators to navigate through pages (MUST)
- **MUST discover** new locators ONLY for NEW pages not in knowledge system (MUST)
- **MUST save** newly discovered locators immediately (MUST)

**Example Workflow:**

- Login page locators exist → Use them to login, DO NOT rediscover login locators
- Navigate to ads page → Check if ads page locators exist
- Ads page locators exist → Use them, DO NOT rediscover ads locators
- Navigate to create ad page → Check if create ad page locators exist
- Create ad page locators do NOT exist → Discover them for this NEW page only

### Healer Phase

- **MUST check** existing locators FIRST before discovering (MUST)
- **MUST use** existing locators if they work (MUST - DO NOT REDISCOVER)
- **MUST discover** new locators ONLY for FAILED elements or NEW pages (MUST)
- **MUST update** knowledge system with corrected locators (MUST)
- **MUST preserve** semantic IDs when updating (MUST)
- **MUST mark** old selectors as stale (MUST)

## Locator Priority Order (MUST FOLLOW)

**MUST test selectors in this exact order:**

1. **Priority 1:** `data-testid` / `getByTestId` (MUST try first)
2. **Priority 2:** `getByRole` with accessible name (MUST try second)
3. **Priority 3:** `getByLabel` / `getByPlaceholder` for form inputs (MUST try third)
4. **Priority 4:** ID selector (MUST try fourth)
5. **Priority 5:** Name attribute selector (for inputs) (MUST try fifth)
6. **Priority 6:** Scoped CSS with text (MUST try sixth)
7. **Priority 7:** Attribute-based selectors (MUST try last):
   - Class-based selectors (if unique)
   - Data-\* attributes (except data-testid)
   - Title attribute
   - Href attribute (for links)
   - Type attribute (for inputs)

## Discovery Script Checklist

**BEFORE WRITING DISCOVERY SCRIPT:**

- [ ] **CHECK EXISTING NAVIGATION PATTERNS FIRST** - Check `tests/discovery/shared/discovery-navigation.helper.ts`
- [ ] **CHECK EXISTING PAGE OBJECTS** - Check `pages/<feature>/<Feature>Page.ts` for navigation methods
- [ ] **CHECK EXISTING ACTIONS** - Check `tests/actions/<feature>/<feature>.actions.ts` for navigation methods
- [ ] **CHECK EXISTING STEP DEFINITIONS** - Check `tests/step-definitions/<feature>/<feature>.steps.ts` for navigation patterns
- [ ] **IF NAVIGATION EXISTS → USE IT** - Use `DiscoveryNavigationHelper` or existing Page Objects/Actions
- [ ] **IF NAVIGATION DOES NOT EXIST → ADD TO HELPER** - Add new navigation method to `DiscoveryNavigationHelper`
- [ ] **DO NOT RE-IMPLEMENT** - Do NOT write navigation code that already exists
- [ ] **DO NOT USE ASSUMPTIONS** - Do NOT write navigation code based on assumptions

**WHEN WRITING DISCOVERY SCRIPT:**

- [ ] **DECLARE DISCOVERY SCOPE** - Add scope declaration at top of script (target page, primary feature, included containers, excluded areas)
- [ ] **IMPLEMENT DISCOVERY IN SCRIPT** - Implement discovery logic directly in script (NO utility classes)
- [ ] **USE DISCOVERY NAVIGATION HELPER** - Use `DiscoveryNavigationHelper` for common navigation
- [ ] **REUSE EXISTING LOGIN** - Use `navHelper.login()` (DO NOT re-implement login)
- [ ] **REUSE EXISTING NAVIGATION** - Use existing Page Objects/Actions for navigation
- [ ] **START DISCOVERY AFTER NAVIGATION** - Only discover NEW elements after reaching target page
- [ ] **IDENTIFY ROOT CONTAINER** - Identify root container for target page
- [ ] **RESTRICT TO DOM BOUNDARY** - Discover elements only within root container
- [ ] **EXCLUDE GLOBAL ELEMENTS** - Explicitly ignore global headers, sidebars, footers
- [ ] **CLASSIFY ELEMENTS BY INTENT** - Classify each element as: action, input, container, data-display, or decorative
- [ ] **SKIP DECORATIVE AS PRIMARY** - Never use decorative elements as primary locators
- [ ] **DISCOVER DYNAMIC CONTENT** - Discover elements that appear after interactions (modals, dropdowns, tooltips)
- [ ] **DOCUMENT DYNAMIC CONTENT** - Document which action revealed dynamic elements
- [ ] **VALIDATE SELECTORS** - Ensure each selector uniquely resolves to exactly one element
- [ ] **RETRY INVALID SELECTORS** - Retry with different strategy if selector matches zero or multiple elements
- [ ] **STORE ALL ATTRIBUTES** - Capture and store ALL element attributes in `attributes` key (MUST - NO EXCEPTIONS)
- [ ] **GENERATE ATTRIBUTE FALLBACKS** - Generate attribute-based fallback selectors (Priority 7) (MUST - NO EXCEPTIONS)
- [ ] **INTERACTIVE DISCOVERY** - Click buttons/icons to discover elements on new pages (MUST - NO EXCEPTIONS)
- [ ] **HOVER DISCOVERY** - Hover over icons to discover tooltips/info elements (MUST - NO EXCEPTIONS)
- [ ] **LIMIT INTERACTIVE CLICKS** - Limit interactive discovery to first 10 buttons/icons (MUST - NO EXCEPTIONS)
- [ ] **NAVIGATE BACK** - Navigate back after discovering elements on new pages (MUST - NO EXCEPTIONS)
- [ ] **CLOSE MODALS** - Close modals/dropdowns after discovering elements within them (MUST - NO EXCEPTIONS)
- [ ] **TAKE INITIAL SCREENSHOT** - Take screenshot of target page after navigation (MUST - NO EXCEPTIONS)
- [ ] **TAKE HOVER SCREENSHOTS** - Take screenshot after hovering over each button/icon (MUST - NO EXCEPTIONS)
- [ ] **TAKE CLICK SCREENSHOTS** - Take screenshot after clicking each button/icon (MUST - NO EXCEPTIONS)
- [ ] **TAKE NEW PAGE SCREENSHOTS** - Take screenshot when navigation occurs (MUST - NO EXCEPTIONS)
- [ ] **TAKE MODAL SCREENSHOTS** - Take screenshot when modal/dropdown appears (MUST - NO EXCEPTIONS)
- [ ] **TAKE FINAL SCREENSHOT** - Take final screenshot before saving locators (MUST - NO EXCEPTIONS)
- [ ] **STORE SCREENSHOTS** - Store screenshots in test-artifacts/discovery/screenshots/ folder (MUST - NO EXCEPTIONS)
- [ ] **REFERENCE SCREENSHOTS** - Reference screenshots in selector JSON file (MUST - NO EXCEPTIONS)
- [ ] **USE SCREENSHOTS** - Use screenshots to verify UI and improve element detection (MUST - NO EXCEPTIONS)
- [ ] **FOCUS ON NEW ELEMENTS** - Discovery script should focus ONLY on discovering NEW elements/behaviors

**WHEN PAGE IS OPENED:**

- [ ] **CHECK EXISTING LOCATORS FIRST** - Check `knowledge/selectors/<feature>-selectors.json`
- [ ] **CHECK PAGE OBJECTS** - Check `pages/<feature>/<Feature>Page.ts` for existing locators
- [ ] **CHECK PLATFORM KNOWLEDGE** - Check `platform-knowledge/features/<feature>.md`
- [ ] **IF LOCATORS EXIST → USE THEM** - Do NOT rediscover, use existing locators
- [ ] **IF LOCATORS DO NOT EXIST → DISCOVER THEM** - Only discover for new pages
- [ ] **IDENTIFY ROOT CONTAINER** - Identify root container for target page
- [ ] **RESTRICT TO DOM BOUNDARY** - Discover elements only within root container
- [ ] **EXCLUDE GLOBAL ELEMENTS** - Explicitly ignore global headers, sidebars, footers
- [ ] Discover all action elements (buttons, links, clickable controls) on NEW page only
- [ ] Discover all input elements (text fields, selects, checkboxes) on NEW page only
- [ ] Discover all container elements (divs, sections, forms) on NEW page only
- [ ] Discover all data-display elements (tables, cells, labels) on NEW page only
- [ ] Discover all decorative elements (SVGs, icons) but classify them (never use as primary locators)
- [ ] Discover dynamic content (modals, dropdowns, tooltips) after user interactions
- [ ] Document which action revealed dynamic elements
- [ ] Classify each element by intent (action, input, container, data-display, decorative)
- [ ] Test multiple selector strategies for each element (Priority 1-7)
- [ ] **STORE ALL ATTRIBUTES** - Capture and store ALL element attributes in `attributes` key (MUST - NO EXCEPTIONS)
- [ ] **GENERATE ATTRIBUTE FALLBACKS** - Generate attribute-based fallback selectors (Priority 7) (MUST - NO EXCEPTIONS)
- [ ] Validate each selector to ensure it matches exactly one element
- [ ] Retry with different strategy if selector is invalid
- [ ] **INTERACTIVE DISCOVERY** - Click buttons/icons to discover elements on new pages (MUST - NO EXCEPTIONS)
- [ ] **HOVER DISCOVERY** - Hover over icons to discover tooltips/info elements (MUST - NO EXCEPTIONS)
- [ ] **LIMIT INTERACTIVE CLICKS** - Limit interactive discovery to first 10 buttons/icons (MUST - NO EXCEPTIONS)
- [ ] **NAVIGATE BACK** - Navigate back after discovering elements on new pages (MUST - NO EXCEPTIONS)
- [ ] **CLOSE MODALS** - Close modals/dropdowns after discovering elements within them (MUST - NO EXCEPTIONS)
- [ ] **TAKE INITIAL SCREENSHOT** - Take screenshot of target page after navigation (MUST - NO EXCEPTIONS)
- [ ] **TAKE HOVER SCREENSHOTS** - Take screenshot after hovering over each button/icon (MUST - NO EXCEPTIONS)
- [ ] **TAKE CLICK SCREENSHOTS** - Take screenshot after clicking each button/icon (MUST - NO EXCEPTIONS)
- [ ] **TAKE NEW PAGE SCREENSHOTS** - Take screenshot when navigation occurs (MUST - NO EXCEPTIONS)
- [ ] **TAKE MODAL SCREENSHOTS** - Take screenshot when modal/dropdown appears (MUST - NO EXCEPTIONS)
- [ ] **TAKE FINAL SCREENSHOT** - Take final screenshot before saving locators (MUST - NO EXCEPTIONS)
- [ ] **STORE SCREENSHOTS** - Store screenshots in test-artifacts/discovery/screenshots/ folder (MUST - NO EXCEPTIONS)
- [ ] **REFERENCE SCREENSHOTS** - Reference screenshots in selector JSON file (MUST - NO EXCEPTIONS)
- [ ] **USE SCREENSHOTS** - Use screenshots to verify UI and improve element detection (MUST - NO EXCEPTIONS)
- [ ] Save discovered locators to `knowledge/selectors/<feature>-selectors.json` immediately
- [ ] Update `knowledge/manifest.json` if new file created
- [ ] Delete discovery script after knowledge is saved (unless retained for audit)
- [ ] Use discovered locators when generating test cases

**WHEN LOCATOR FAILS:**

- [ ] Discover new working locator
- [ ] Test multiple strategies
- [ ] Update knowledge file with new locator
- [ ] Mark old selector as stale
- [ ] Preserve semantic ID
- [ ] Update timestamp

## File Size Management

- **Maximum file size:** 100KB per selector file
- **If file exceeds 80KB:** Create new file with incremental naming
- **Example:** `login-selectors.json` → `login-selectors-v2.json`
- **Or split by page:** `login-form-selectors.json`, `login-error-selectors.json`

## Critical: Discovery Implementation Rules (MUST - NO EXCEPTIONS)

**🚫🚫🚫 CRITICAL: DISCOVERY LOGIC IN SCRIPT - NO UTILITY CLASSES (MUST - NO EXCEPTIONS) 🚫🚫🚫**

- ✅ **MUST:** Implement discovery logic directly in each discovery script (MUST - NO EXCEPTIONS)
- ✅ **MUST:** Vary discovery logic dynamically based on page and feature (MUST - NO EXCEPTIONS)
- ❌ **MUST NOT:** Create discovery utility classes or helper classes (MUST NOT - STRICTLY FORBIDDEN)
- ❌ **MUST NOT:** Rely on additional discovery utilities (MUST NOT - STRICTLY FORBIDDEN)
- ✅ **MUST:** Reuse existing navigation helper class (`DiscoveryNavigationHelper`) for login and navigation (MUST - NO EXCEPTIONS)
- ✅ **MUST:** Begin discovery only after target page is reached using existing navigation flows (MUST - NO EXCEPTIONS)

**Discovery Scope Declaration Rules:**

- ✅ **MUST:** Declare discovery scope at top of script as comments (MUST - NO EXCEPTIONS)
- ✅ **MUST:** Describe target page, primary feature, included containers, excluded areas (MUST - NO EXCEPTIONS)
- ✅ **MUST:** Explicitly exclude global headers, sidebars, footers to prevent cross-feature pollution (MUST - NO EXCEPTIONS)

**DOM Boundary Restriction Rules:**

- ✅ **MUST:** Identify root container for target page (MUST - NO EXCEPTIONS)
- ✅ **MUST:** Discover elements only within root container (MUST - NO EXCEPTIONS)
- ✅ **MUST:** Explicitly ignore elements outside root container (MUST - NO EXCEPTIONS)
- ❌ **MUST NOT:** Discover elements in global headers, sidebars, or footers (MUST NOT - STRICTLY FORBIDDEN)
- ❌ **MUST NOT:** Discover elements from other features/pages (MUST NOT - STRICTLY FORBIDDEN)

**Element Classification Rules:**

- ✅ **MUST:** Classify each discovered element by intent (MUST - NO EXCEPTIONS)
- ✅ **MUST:** Classify as: action, input, container, data-display, or decorative (MUST - NO EXCEPTIONS)
- ❌ **MUST NOT:** Use decorative elements as primary locators (MUST NOT - STRICTLY FORBIDDEN)
- ✅ **MUST:** Discover all relevant DOM elements: divs, spans, SVGs, icons, tables, rows, cells, lists, buttons, inputs, dropdowns, links, etc. (MUST - NO EXCEPTIONS)

**Dynamic Content Discovery Rules:**

- ✅ **MUST:** Discover elements visible at initial page load (MUST - NO EXCEPTIONS)
- ✅ **MUST:** Discover elements that appear after user interactions (modals, dropdowns, tooltips) (MUST - NO EXCEPTIONS)
- ✅ **MUST:** Document which action revealed those elements (MUST - NO EXCEPTIONS)

**Selector Validation Rules:**

- ✅ **MUST:** Validate every discovered selector to ensure it uniquely resolves to exactly one element (MUST - NO EXCEPTIONS)
- ❌ **MUST NOT:** Accept selectors that match zero elements (MUST NOT - STRICTLY FORBIDDEN)
- ❌ **MUST NOT:** Accept selectors that match multiple elements (MUST NOT - STRICTLY FORBIDDEN)
- ✅ **MUST:** Retry with different strategy if selector is invalid (MUST - NO EXCEPTIONS)

**Attributes Storage Rules:**

- ✅ **MUST:** Capture and store ALL element attributes in `attributes` key (MUST - NO EXCEPTIONS)
- ✅ **MUST:** Store common attributes: `id`, `className`, `name`, `type`, `placeholder`, `ariaLabel`, `title`, `href`, `value`, `role` (MUST - NO EXCEPTIONS)
- ✅ **MUST:** Store `dataTestId` separately (MUST - NO EXCEPTIONS)
- ✅ **MUST:** Store all `data-*` attributes (except `data-testid`) in `dataAttributes` object (MUST - NO EXCEPTIONS)
- ✅ **MUST:** Store `tagName` for element identification (MUST - NO EXCEPTIONS)
- ✅ **MUST:** Store complete `allAttributes` object as ultimate fallback (MUST - NO EXCEPTIONS)
- ✅ **MUST:** Generate attribute-based fallback selectors (Priority 7) (MUST - NO EXCEPTIONS)
- ❌ **MUST NOT:** Skip storing attributes even if primary selector works (MUST NOT - STRICTLY FORBIDDEN)

**Interactive Discovery Rules:**

- ✅ **MUST:** Click buttons/icons to check behavior and discover elements on new pages (MUST - NO EXCEPTIONS)
- ✅ **MUST:** Limit interactive discovery to first 10 buttons/icons (MUST - NO EXCEPTIONS)
- ✅ **MUST:** Check if navigation occurred after clicking (MUST - NO EXCEPTIONS)
- ✅ **MUST:** Discover elements on new page if navigation occurred, then navigate back (MUST - NO EXCEPTIONS)
- ✅ **MUST:** Discover elements within modal/dropdown if it appeared, then close it (MUST - NO EXCEPTIONS)
- ✅ **MUST:** Document discovered elements with note indicating they were discovered after clicking (MUST - NO EXCEPTIONS)
- ❌ **MUST NOT:** Skip interactive discovery even if static elements are found (MUST NOT - STRICTLY FORBIDDEN)
- ❌ **MUST NOT:** Click more than 10 buttons/icons per page (MUST NOT - STRICTLY FORBIDDEN)

**Hover Discovery Rules:**

- ✅ **MUST:** Hover over buttons/icons before clicking them (MUST - NO EXCEPTIONS)
- ✅ **MUST:** Check for tooltips/info popups that appear on hover (MUST - NO EXCEPTIONS)
- ✅ **MUST:** Discover elements within tooltips/info popups if they appear (MUST - NO EXCEPTIONS)
- ✅ **MUST:** Move mouse away to close tooltip after discovery (MUST - NO EXCEPTIONS)
- ✅ **MUST:** Document discovered elements with note indicating they were discovered in tooltip (MUST - NO EXCEPTIONS)
- ❌ **MUST NOT:** Skip hover discovery even if tooltips are not immediately visible (MUST NOT - STRICTLY FORBIDDEN)

**Knowledge System Rules:**

- ✅ **MUST:** Check existing locators in knowledge system first (MUST - NO EXCEPTIONS)
- ✅ **MUST:** Reuse existing locators if present (MUST - NO EXCEPTIONS)
- ✅ **MUST:** Discover new locators only for pages or elements that don't exist in knowledge base (MUST - NO EXCEPTIONS)
- ✅ **MUST:** Save all discovered locators immediately to knowledge system (MUST - NO EXCEPTIONS)
- ✅ **MUST:** Follow defined schema and rules when saving (MUST - NO EXCEPTIONS)

**Discovery Script Lifecycle Rules:**

- ✅ **MUST:** Delete discovery scripts after knowledge is saved (MUST - NO EXCEPTIONS)
- ✅ **MAY:** Retain discovery scripts temporarily for audit or comparison purposes (MAY - Optional)
- ✅ **MUST:** Focus on saving knowledge, not retaining scripts (MUST - NO EXCEPTIONS)

## Critical Rules

**Navigation Rules:**

- ✅ **MUST:** Check existing navigation patterns FIRST before writing discovery script (MUST - NO EXCEPTIONS)
- ✅ **MUST:** Use `DiscoveryNavigationHelper` for common navigation (MUST - NO EXCEPTIONS)
- ✅ **MUST:** Use existing Page Objects and Actions for navigation (MUST - NO EXCEPTIONS)
- ✅ **MUST:** Reuse existing login implementation (MUST - NO EXCEPTIONS)
- ✅ **MUST:** Start discovery ONLY after reaching target page using existing patterns (MUST - NO EXCEPTIONS)
- ✅ **MUST:** Focus discovery script on NEW elements/behaviors only (MUST - NO EXCEPTIONS)
- ❌ **MUST NOT:** Re-implement navigation that already exists (MUST NOT - STRICTLY FORBIDDEN)
- ❌ **MUST NOT:** Write navigation code based on assumptions (MUST NOT - STRICTLY FORBIDDEN)
- ❌ **MUST NOT:** Re-implement login flow if login tests exist (MUST NOT - STRICTLY FORBIDDEN)
- ❌ **MUST NOT:** Re-implement Template Account navigation if it exists (MUST NOT - STRICTLY FORBIDDEN)

**Locator Discovery Rules:**

- ✅ **MUST:** Check existing locators FIRST before discovering new ones (MUST - NO EXCEPTIONS)
- ✅ **MUST:** Use existing locators if they exist (MUST - DO NOT REDISCOVER)
- ✅ **MUST:** Use existing locators to navigate through pages (MUST)
- ✅ **MUST:** Only discover locators for NEW pages that don't have locators (MUST)
- ✅ **MUST:** Automatically discover locators when NEW page opens (MUST)
- ✅ **MUST:** Save to `knowledge/selectors/<feature>-selectors.json` (MUST)
- ✅ **MUST:** Use discovered locators when generating tests (MUST)
- ✅ **MUST:** Update locators after healing (MUST)
- ✅ **MUST:** Preserve semantic IDs when updating (MUST)
- ✅ **MUST:** Mark old selectors as stale when replaced (MUST)
- ❌ **MUST NOT:** Rediscover locators for pages that already have locators (MUST NOT - STRICTLY FORBIDDEN)
- ❌ **MUST NOT:** Search for locators that were previously discovered (MUST NOT - STRICTLY FORBIDDEN)
- ❌ **MUST NOT:** Create duplicate locators (MUST NOT)
- ❌ **MUST NOT:** Skip checking existing locators (MUST NOT)
- ❌ **MUST NOT:** Skip saving to knowledge system (MUST NOT)

## Violation Consequences

**Discovery Implementation Violations:**

- Creating discovery utility classes or helper classes = **INVALID** (must implement discovery logic directly in script)
- Relying on additional discovery utilities = **INVALID** (must implement discovery logic directly in script)
- Not declaring discovery scope at top of script = **INVALID** (must declare scope with target page, feature, containers, excluded areas)
- Not identifying root container = **INVALID** (must identify root container for DOM boundary restriction)
- Discovering elements outside root container = **INVALID** (must restrict discovery to root container only)
- Not excluding global headers, sidebars, footers = **INVALID** (must explicitly exclude to prevent cross-feature pollution)

**Element Classification Violations:**

- Not classifying elements by intent = **INVALID** (must classify as: action, input, container, data-display, or decorative)
- Using decorative elements as primary locators = **INVALID** (decorative elements should never be used as primary locators)
- Not discovering all relevant DOM elements = **INVALID** (must discover divs, spans, SVGs, icons, tables, rows, cells, lists, buttons, inputs, dropdowns, links, etc.)

**Dynamic Content Violations:**

- Not discovering dynamic content = **INVALID** (must discover elements that appear after interactions)
- Not documenting which action revealed dynamic elements = **INVALID** (must document action that revealed elements)

**Selector Validation Violations:**

- Accepting selectors that match zero elements = **INVALID** (must retry with different strategy)
- Accepting selectors that match multiple elements = **INVALID** (must retry with different strategy)
- Not validating selectors to ensure they match exactly one element = **INVALID** (must validate every selector)

**Knowledge System Violations:**

- Not checking existing locators first = **INVALID** (must check knowledge system first)
- Not reusing existing locators = **INVALID** (must reuse if present)
- Not saving discovered locators immediately = **INVALID** (must save immediately to knowledge system)
- Not following defined schema = **INVALID** (must follow schema and rules when saving)

**Attributes Storage Violations:**

- Not storing attributes key = **INVALID** (must add attributes to discovered elements if they exist)
- Storing null values for attributes that don't exist = **INVALID** (must only store present attributes)
- Storing empty attributes object = **INVALID** (must omit attributes key if no attributes exist)
- Not generating attribute-based fallback selectors = **INVALID** (must generate Priority 7 selectors)
- Skipping attributes because primary selector works = **INVALID** (must always store present attributes)
- Storing placeholder: null, title: null, etc. = **INVALID** (must only store attributes that exist)

**Interactive Discovery Violations:**

- Not clicking buttons/icons to discover new pages = **INVALID** (must perform interactive discovery)
- Not discovering elements on new pages after navigation = **INVALID** (must discover elements on navigated pages)
- Not navigating back after discovering elements on new page = **INVALID** (must navigate back)
- Not closing modals/dropdowns after discovery = **INVALID** (must close modals/dropdowns)
- Clicking more than 10 buttons/icons = **INVALID** (must limit to 10)
- Not documenting elements discovered after clicking = **INVALID** (must document with note)

**Hover Discovery Violations:**

- Not hovering over buttons/icons = **INVALID** (must hover before clicking)
- Not taking screenshot after hover = **INVALID** (must take screenshot)
- Not discovering elements in tooltips = **INVALID** (must discover tooltip elements)
- Not closing tooltips after discovery = **INVALID** (must close tooltips)
- Not documenting elements discovered in tooltips = **INVALID** (must document with note)

**Screenshot-Based Discovery Violations:**

- Not taking initial screenshot = **INVALID** (must take screenshot after navigation)
- Not taking screenshot after hover = **INVALID** (must take screenshot after hover)
- Not taking screenshot after click = **INVALID** (must take screenshot after click)
- Not taking screenshot of new page = **INVALID** (must take screenshot when navigation occurs)
- Not taking screenshot of modal = **INVALID** (must take screenshot when modal appears)
- Not taking final screenshot = **INVALID** (must take final screenshot before saving)
- Not storing screenshots in correct folder = **INVALID** (must store in test-artifacts/discovery/screenshots/)
- Not using descriptive filenames = **INVALID** (must use <feature>-<action>-<identifier>-<timestamp>.png format)
- Not referencing screenshots in selector JSON = **INVALID** (must include screenshots array)
- Not using screenshots to improve discovery = **INVALID** (must use screenshots to verify UI)

**Discovery Script Lifecycle Violations:**

- Not deleting discovery script after knowledge is saved = **INVALID** (must delete after saving, unless retained for audit)

**Navigation Violations:**

- Re-implementing login flow in discovery script = **INVALID** (must use DiscoveryNavigationHelper.login())
- Re-implementing Template Account navigation = **INVALID** (must use DiscoveryNavigationHelper.navigateToTemplateAccount())
- Writing navigation code based on assumptions = **INVALID** (must use existing proven patterns)
- Not checking existing navigation patterns before writing discovery script = **INVALID** (must check first)
- Starting discovery before reaching target page using existing patterns = **INVALID** (must use existing navigation first)

**Locator Discovery Violations:**

- Rediscovering locators for pages that already have locators = **INVALID** (must use existing locators)
- Not checking existing locators before discovering = **INVALID** (must check first)
- Searching for locators that were previously discovered = **INVALID** (must use existing locators)

## Integration with Other Rules

This file must be read along with:

- `.prompt-rules/knowledge/index.md` - Knowledge system rules
- `.prompt-rules/locators/index.md` - Locator strategy rules
- `.prompt-rules/generator/index.md` - Generator phase rules
- `.prompt-rules/healer/index.md` - Healer phase rules
