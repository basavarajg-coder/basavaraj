# Test Plan: BrandStore Basics

## Overview

| Field | Value |
|---|---|
| **Feature** | BrandStore Studio – BrandStore Creation (Step 1: BrandStore Basics) |
| **Test Type** | UI – Functional |
| **Environment** | QA5 |
| **User** | `soumya` (credentials from `qa5Env.credentials.soumya`) |
| **Product** | BrandStore Studio |
| **Target Account** | BrandStore Automation |
| **Priority** | Critical |
| **Execution Mode** | Sequential |

---

## Scope

Tests cover **Step 1 (BrandStore Basics)** of the BrandStore creation wizard:

- Navigating from Home → BrandStore Studio → Account → Create new BrandStore
- Verifying all dropdown options (Industry, Category, Behavior Style, Purpose)
- Category values that load dynamically based on selected Industry
- Filling all required and optional fields
- Clicking "Continue" to proceed to Step 2

---

## Preconditions

- User `soumya` exists in QA5 with valid credentials
- Account named **"BrandStore Automation"** exists under the organization in QA5
- User has at least **Builder** role access on that account
- BrandStore Studio is accessible from the DaVinci Commerce home page

---

## Test Data

| Field | Value |
|---|---|
| **Environment** | Use `qa5Env.baseUrl` |
| **Username** | Use `qa5Env.credentials.soumya.chromiumCredentials.username` |
| **Password** | Use `qa5Env.credentials.soumya.chromiumCredentials.password` |
| **Product to open** | `BrandStore Studio` |
| **Account to search** | `BrandStore Automation` |
| **BrandStore Name** | Random generated name (e.g., `AutoBrandStore_<timestamp>`) |
| **Industry** | `Personal Care & Household` |
| **Category** | `Personal Care Products` |
| **Behavior Style** | `Friendly & Conversational` |
| **Purpose** | `Brand Awareness`, `Product Comparison`, `Help Users Find Retailers / Stores` |
| **Brand Website** | `https://davincicommerce.ai/` |
| **Description** | `quality cookware products and desire to bring good cooking home` |

---

## Scenarios

### Scenario 1: Happy Path – Fill BrandStore Basics and Continue (Primary)

**Goal:** Verify that a user can successfully fill all fields in the BrandStore Basics step and proceed to Step 2.

**Steps:**
1. Navigate to the login page and log in as `soumya` on QA5
2. From the Home page, open the **BrandStore Studio** product card
3. On the All Accounts page, search for **"BrandStore Automation"**
4. Click on the **"BrandStore Automation"** account card
5. Click **"Generate your new Agentic BrandStore"** (or "Create New Brandstore" CTA)
6. Verify the BrandStore Basics form is displayed (Step 1 of 6)
7. Enter a **random BrandStore name** in the "What is your BrandStore called?" field
8. Click on the **Industry dropdown** ("What type of BrandStore is this?")
9. Verify all 9 industry options are present (see Dropdown Verification below)
10. Select **"Personal Care & Household"**
11. Click on the **Category dropdown**
12. Verify the 6 category options for Personal Care & Household (see Dropdown Verification)
13. Select **"Personal Care Products"**
14. Click on the **Behavior Style dropdown** ("How should your BrandStore behave?")
15. Verify all 5 behavior style options are present (see Dropdown Verification)
16. Select **"Friendly & Conversational"**
17. Click on the **Purpose dropdown** ("BrandStore purpose")
18. Select **"Brand Awareness"**, **"Product Comparison"**, and **"Help Users Find Retailers / Stores"** (multi-select)
19. Enter `https://davincicommerce.ai/` in the **Brand Website** field
20. Enter `quality cookware products and desire to bring good cooking home` in the **Describe your BrandStore** field
21. Click the **Continue** button
22. Verify navigation to **Step 2 (Tools & UI)**

**Expected Result:**
- All dropdowns open and show the correct values
- Category dropdown updates based on Industry selection
- Multiple purposes can be selected simultaneously
- Clicking Continue moves the user to Step 2 (Tools & UI)

---

### Scenario 2: Verify Industry Dropdown Values

**Goal:** Verify that the Industry dropdown contains exactly the expected options.

**Steps:**
1. Login and navigate to BrandStore Basics (Steps 1–6 from Scenario 1)
2. Click the Industry dropdown
3. Assert the following options are present:
   - `Food & Beverage`
   - `Personal Care & Household`
   - `Beauty & Cosmetics`
   - `Healthcare`
   - `Consumer Electronics`
   - `Sports & Apparel`
   - `Furniture & Home`
   - `Automotive`
   - `Toys & Games`

**Expected Result:** All 9 industry options are visible and selectable.

---

### Scenario 3: Verify Category Dropdown Values for "Personal Care & Household"

**Goal:** Verify that category options change dynamically when "Personal Care & Household" is selected as Industry.

**Steps:**
1. Login and navigate to BrandStore Basics
2. Select **"Personal Care & Household"** from Industry dropdown
3. Click the Category dropdown
4. Assert the following options are present:
   - `Personal Care Products`
   - `Home Care & Cleaning`
   - `Paper Products`
   - `Laundry Products`
   - `Air Care & Fresheners`
   - `Other`

**Expected Result:** All 6 category options for "Personal Care & Household" are visible.

---

### Scenario 4: Verify Behavior Style Dropdown Values

**Goal:** Verify that the Behavior Style dropdown contains exactly the expected options.

**Steps:**
1. Login and navigate to BrandStore Basics
2. Click the "How should your BrandStore behave?" dropdown
3. Assert the following options are present:
   - `Friendly & Conversational`
   - `Professional & Formal`
   - `Fast & Direct`
   - `Educational & Detailed`
   - `Creative & Explorative`

**Expected Result:** All 5 behavior style options are visible.

---

### Scenario 5: Negative – Try to Continue Without BrandStore Name (Required Field Validation)

**Goal:** Verify that the Continue button is blocked if the BrandStore name (required field) is not provided.

**Steps:**
1. Login and navigate to BrandStore Basics
2. Leave the BrandStore name field **empty**
3. Fill all other fields (Industry, Category, Behavior Style)
4. Click **Continue**
5. Observe the validation message

**Expected Result:**
- Continue button is disabled OR a validation error is displayed
- User remains on Step 1

---

### Scenario 6: Verify Purpose Dropdown Multi-Select

**Goal:** Verify that multiple purposes can be selected simultaneously from the Purpose dropdown.

**Steps:**
1. Login and navigate to BrandStore Basics
2. Click on the Purpose dropdown
3. Select **"Brand Awareness"**
4. Select **"Product Comparison"**
5. Select **"Help Users Find Retailers / Stores"**
6. Verify all 3 selections are reflected (chips, tags, or multi-select indicators)

**Expected Result:** Multiple purpose values can be selected and are all shown as selected.

---

## Parameterized Testing Analysis

| Field | Type | Parameterized? | Reason |
|---|---|---|---|
| BrandStore Name | Text | No | Random value sufficient for happy path |
| Industry | Dropdown | No – single selection tested | Industry-to-Category relationship requires specific pair |
| Category | Dropdown | No | Dependent on Industry selection |
| Behavior Style | Dropdown | No | Single selection in happy path |
| Purpose | Dropdown | No – multiple selections in one scenario | Multi-select tested inline |

> **Decision:** No Scenario Outline needed for the primary happy path. Dropdown value verification is done within the same scenario or as focused separate scenarios.

---

## Cross-Feature Impact Analysis

| Area | Impact | Verification Needed? |
|---|---|---|
| **Login / Authentication** | Uses same QA5 login flow as all other products | No – existing login tests cover this |
| **BrandStore Studio – Account Navigation** | Account search and selection shared with account management module | No new impact – account management is read-only here |
| **Commerce Content Studio** | Separate product, different auth state | No impact |
| **Commerce Media Campaign Manager** | Separate product, different auth state | No impact |
| **BrandStore Creation Steps 2–6** | This test stops at Step 1 (clicks Continue to reach Step 2 but does not test Step 2) | No impact on Steps 2–6 tests |

**Conclusion:** BrandStore Basics (Step 1) is a self-contained form within its own wizard. No existing features are impacted by creating a BrandStore in Step 1. No verification scenarios for other features are required.

---

## Assertions Summary

| Assertion | Type |
|---|---|
| BrandStore Studio product card is visible on Home page | UI visibility |
| All Accounts page loads and search works | UI functional |
| "BrandStore Automation" account card is present and clickable | UI functional |
| "Generate your new Agentic BrandStore" CTA is visible | UI visibility |
| BrandStore Basics form (Step 1) is displayed | UI visibility |
| Industry dropdown contains exactly 9 options | Data assertion |
| Category dropdown loads 6 values after "Personal Care & Household" is selected | Data assertion (dynamic) |
| Behavior style dropdown contains exactly 5 options | Data assertion |
| Purpose dropdown supports multi-select | Functional |
| Brand website field accepts URL input | Input validation |
| Description field accepts text input | Input validation |
| Continue button navigates to Step 2 (Tools & UI) | Navigation |
| Required field validation fires when name is empty | Validation |

---

## File Structure to Create

```
test-plans/brandstore-studio/
  test-plan-brandstore-basics.md          ← this file

tests/brandstore-studio/
  features/
    brandstore-basics.feature             ← to be created after approval
  step-definitions/
    brandstore-basics.steps.ts            ← Generator phase
  actions/
    brandstore-basics.actions.ts          ← Generator phase
```

---

## Tags

- `@sequential` – wizard steps must run in order
- `@login` – test requires authenticated session
- `@critical` – core BrandStore creation flow
- `@smoke` – happy path is a smoke test
- `@brandstore-basics` – feature-specific tag
- Allure: `@allure.epic.BrandStore_Studio`, `@allure.feature.BrandStore_Creation`, `@allure.severity.critical`

---

## How to Run (After Code Generation)

```bash
npm run test:cucumber -- tests/brandstore-studio/features/brandstore-basics.feature --project=chromium --headed
```

Last updated: 2026-04-22
