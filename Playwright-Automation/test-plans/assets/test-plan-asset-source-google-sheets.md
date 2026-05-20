# Test Plan: Adding Asset Source with Google Sheets

## Overview

This test plan covers the functionality of adding an asset source (feed) using Google Sheets in the Template Account. Asset sources are created in Template Account and can be used by Davinci Account for campaign creation.

**Test Type:** UI Tests  
**Feature:** Asset Source Management - Google Sheets Integration  
**Account Context:** Template Account (feeds are added in Template Account only)  
**Environment:** Use `qa3Env.baseUrl` (DO NOT hardcode actual URLs)

## Preconditions

- User must be logged in to the application
- User must have access to Template Account
- User must have permissions to add asset sources
- Google Sheets URL must be accessible and properly formatted
- **CRITICAL SECURITY:** Use environment config for URLs and credentials:
  - Base URL: `qa3Env.baseUrl`
  - Credentials: `qa3Env.credentials.username`, `qa3Env.credentials.password`
  - DO NOT hardcode actual URLs or credentials in test files

## Test Data

### Valid Test Data

- **Service Name:** `TestAsset1`, `TestAsset2`, `TestAsset_GoogleSheets_001`
- **Feed Type:** `Feed`
- **Protocol:** `Google Sheets/Drive`
- **Google Sheets URL:**
  - Valid URL format: `https://docs.google.com/spreadsheets/d/{SPREADSHEET_ID}/edit?gid=0#gid=0`
  - Example: `https://docs.google.com/spreadsheets/d/1hrm88l0-I0_rkDuCoDLTJ5VGK9sbzcvxBtcF3YbQu5o/edit?gid=0#gid=0`
- **Column Mappings:**
  - Reporting Column: `Cate` (Category)
  - Asset Group Column: `br` (Brand)
  - Click Through URL Column: `Cli` (Click)
  - Brand Column: `Br` (Brand)
  - Product Column: `Pro` (Product)
  - Category Column: `Cate` (Category)
  - SubCategory Column: `Sub` (SubCategory)
  - Product Image Column: `Pro` (Product Image)
  - Product ID Column: `Pro` (Product ID)

### Invalid Test Data

- **Invalid Service Name:** Empty, special characters only, very long names (>255 characters)
- **Invalid Google Sheets URL:**
  - Empty URL
  - Invalid format (not a Google Sheets URL)
  - Non-existent spreadsheet
  - Private/inaccessible spreadsheet
  - Malformed URL

## Test Scenarios

### Scenario 1: Successfully Add Asset Source with Google Sheets (Happy Path)

**Description:** Verify that a user can successfully add an asset source using Google Sheets with all required fields and column mappings.

**Steps:**

1. Navigate to login page (use `qa3Env.baseUrl`)
2. Login with valid credentials (use `qa3Env.credentials`)
3. Navigate to Accounts → All Accounts
4. Search for "Template" account
5. Click on Template account card
6. Navigate to Assets menu in left navigation
7. Click "+ Add Asset Source" button
8. Fill in service name: `TestAsset1`
9. Select "Feed" type
10. Select protocol: "Google Sheets/Drive"
11. Enter valid Google Sheets URL
12. Click "Continue" button
13. Map columns:
    - Reporting Column: `Cate`
    - Asset Group Column: `Brand`
    - Click Through URL Column: `Cli`
    - Brand Column: `Br`
    - Product Column: `Pro`
    - Category Column: `Cate`
    - SubCategory Column: `Sub`
    - Product Image Column: `Pro`
    - Product ID Column: `Pro`
14. Click "+ Save" button
15. Verify success message appears
16. Verify asset source appears in Asset Sources list
17. Verify asset source name is `TestAsset1`

**Expected Results:**

- Asset source is created successfully
- Success message is displayed
- Asset source appears in the Asset Sources tab
- Asset source name matches the entered value
- Asset source can be viewed and edited

**Tags:** `@sequential`, `@login`, `@critical`, `@smoke`, `@asset-source`, `@google-sheets`

**Execution Strategy:** Sequential (requires login and navigation)

---

### Scenario 2: Add Asset Source with Required Fields Only

**Description:** Verify that a user can add an asset source with only required fields (service name, feed type, protocol, URL).

**Steps:**

1. Navigate to login page
2. Login with valid credentials
3. Navigate to Template Account (via Accounts → All Accounts → Search "Template")
4. Navigate to Assets → Manage Asset Source
5. Click "+ Add Asset Source" button
6. Fill in service name: `TestAsset_Minimal`
7. Select "Feed" type
8. Select protocol: "Google Sheets/Drive"
9. Enter valid Google Sheets URL
10. Click "Continue" button
11. Skip optional column mappings (or leave empty)
12. Click "+ Save" button
13. Verify asset source is created

**Expected Results:**

- Asset source is created with minimal required fields
- Success message is displayed
- Asset source appears in Asset Sources list

**Tags:** `@sequential`, `@login`, `@asset-source`, `@google-sheets`

**Execution Strategy:** Sequential

---

### Scenario 3: Validation Error - Empty Service Name

**Description:** Verify that validation error is shown when service name is empty.

**Steps:**

1. Navigate to login page
2. Login with valid credentials
3. Navigate to Template Account
4. Navigate to Assets → Manage Asset Source
5. Click "+ Add Asset Source" button
6. Leave service name empty
7. Select "Feed" type
8. Select protocol: "Google Sheets/Drive"
9. Enter valid Google Sheets URL
10. Click "Continue" button
11. Verify validation error for service name

**Expected Results:**

- Validation error is shown for empty service name
- User cannot proceed without entering service name
- Error message is clear and descriptive

**Tags:** `@sequential`, `@login`, `@negative`, `@validation`, `@asset-source`

**Execution Strategy:** Sequential

---

### Scenario 4: Validation Error - Empty Google Sheets URL

**Description:** Verify that validation error is shown when Google Sheets URL is empty.

**Steps:**

1. Navigate to login page
2. Login with valid credentials
3. Navigate to Template Account
4. Navigate to Assets → Manage Asset Source
5. Click "+ Add Asset Source" button
6. Fill in service name: `TestAsset_NoURL`
7. Select "Feed" type
8. Select protocol: "Google Sheets/Drive"
9. Leave Google Sheets URL empty
10. Click "Continue" button
11. Verify validation error for URL

**Expected Results:**

- Validation error is shown for empty URL
- User cannot proceed without entering URL
- Error message is clear and descriptive

**Tags:** `@sequential`, `@login`, `@negative`, `@validation`, `@asset-source`

**Execution Strategy:** Sequential

---

### Scenario 5: Validation Error - Invalid Google Sheets URL Format

**Description:** Verify that validation error is shown when Google Sheets URL format is invalid.

**Steps:**

1. Navigate to login page
2. Login with valid credentials
3. Navigate to Template Account
4. Navigate to Assets → Manage Asset Source
5. Click "+ Add Asset Source" button
6. Fill in service name: `TestAsset_InvalidURL`
7. Select "Feed" type
8. Select protocol: "Google Sheets/Drive"
9. Enter invalid URL: `https://example.com/invalid-url`
10. Click "Continue" button
11. Verify validation error for invalid URL format

**Expected Results:**

- Validation error is shown for invalid URL format
- Error message indicates that URL must be a valid Google Sheets URL
- User cannot proceed with invalid URL

**Tags:** `@sequential`, `@login`, `@negative`, `@validation`, `@asset-source`

**Execution Strategy:** Sequential

---

### Scenario 6: Column Mapping - Map All Available Columns

**Description:** Verify that all available columns can be mapped correctly.

**Steps:**

1. Navigate to login page
2. Login with valid credentials
3. Navigate to Template Account
4. Navigate to Assets → Manage Asset Source
5. Click "+ Add Asset Source" button
6. Fill in service name: `TestAsset_FullMapping`
7. Select "Feed" type
8. Select protocol: "Google Sheets/Drive"
9. Enter valid Google Sheets URL
10. Click "Continue" button
11. Map all available columns:
    - Reporting Column
    - Asset Group Column
    - Click Through URL Column
    - Brand Column
    - Product Column
    - Category Column
    - SubCategory Column
    - Product Image Column
    - Product ID Column
12. Click "+ Save" button
13. Verify asset source is created with all column mappings

**Expected Results:**

- All columns are mapped successfully
- Asset source is created with complete column mappings
- Column mappings are saved correctly

**Tags:** `@sequential`, `@login`, `@asset-source`, `@google-sheets`, `@column-mapping`

**Execution Strategy:** Sequential

---

### Scenario 7: Column Mapping - Partial Column Mapping

**Description:** Verify that user can map only some columns (partial mapping).

**Steps:**

1. Navigate to login page
2. Login with valid credentials
3. Navigate to Template Account
4. Navigate to Assets → Manage Asset Source
5. Click "+ Add Asset Source" button
6. Fill in service name: `TestAsset_PartialMapping`
7. Select "Feed" type
8. Select protocol: "Google Sheets/Drive"
9. Enter valid Google Sheets URL
10. Click "Continue" button
11. Map only some columns (e.g., Brand, Product, Product ID)
12. Leave other columns unmapped
13. Click "+ Save" button
14. Verify asset source is created with partial mappings

**Expected Results:**

- Asset source is created with partial column mappings
- Unmapped columns are optional
- Asset source is saved successfully

**Tags:** `@sequential`, `@login`, `@asset-source`, `@google-sheets`, `@column-mapping`

**Execution Strategy:** Sequential

---

### Scenario 8: Cancel Asset Source Creation

**Description:** Verify that user can cancel the asset source creation process.

**Steps:**

1. Navigate to login page
2. Login with valid credentials
3. Navigate to Template Account
4. Navigate to Assets → Manage Asset Source
5. Click "+ Add Asset Source" button
6. Fill in service name: `TestAsset_Cancel`
7. Select "Feed" type
8. Select protocol: "Google Sheets/Drive"
9. Enter valid Google Sheets URL
10. Click "Cancel" or close button (if available)
11. Verify user is returned to Asset Sources list
12. Verify asset source is not created

**Expected Results:**

- User can cancel the creation process
- No asset source is created
- User is returned to Asset Sources list

**Tags:** `@sequential`, `@login`, `@asset-source`, `@google-sheets`

**Execution Strategy:** Sequential

---

### Scenario 9: Navigate to Add Asset Source from Template Account

**Description:** Verify navigation flow from Template Account to Add Asset Source page.

**Steps:**

1. Navigate to login page
2. Login with valid credentials
3. Navigate to Accounts → All Accounts
4. Search for "Template" account
5. Click on Template account card
6. Verify user is in Template Account
7. Navigate to Assets menu in left navigation
8. Click "+ Add Asset Source" button
9. Verify Add Asset Source form is displayed
10. Verify form fields are visible and accessible

**Expected Results:**

- Navigation to Add Asset Source page is successful
- Form is displayed correctly
- All form fields are accessible

**Tags:** `@sequential`, `@login`, `@navigation`, `@asset-source`

**Execution Strategy:** Sequential

---

### Scenario 10: Verify Asset Source Appears in Asset Sources List

**Description:** Verify that newly created asset source appears in the Asset Sources tab.

**Steps:**

1. Navigate to login page
2. Login with valid credentials
3. Navigate to Template Account
4. Navigate to Assets → Manage Asset Source
5. Click "+ Add Asset Source" button
6. Create asset source with Google Sheets (from Scenario 1)
7. After successful creation, verify user is on Asset Sources tab
8. Verify asset source name appears in the list
9. Verify asset source details are correct
10. Click on asset source name to view details

**Expected Results:**

- Asset source appears in Asset Sources list
- Asset source name is displayed correctly
- Asset source can be clicked to view details
- Asset source details match the entered values

**Tags:** `@sequential`, `@login`, `@asset-source`, `@google-sheets`, `@verification`

**Execution Strategy:** Sequential

---

## Elements to Discover (Browser Validation Required)

### Navigation Elements

- Login page elements (email, password, sign in button)
- Accounts menu in left navigation
- "All Accounts" link
- Search field for accounts
- Template account card/identifier
- Assets menu in left navigation
- "+ Add Asset Source" button

### Add Asset Source Form Elements

- Service name input field (`input[name="serviceName"]`)
- Feed type selector (listitem with "Feed" text)
- Protocol dropdown (`#feedUrlProtocolSelectBoxIt`)
- Google Sheets/Drive option in protocol dropdown
- Google Sheets URL textbox (`textbox` with name containing "https://docs.google.com")
- Continue button
- Column mapping fields:
  - Reporting Column (`#feedReportingColumn`)
  - Asset Group Column (`#feedAssetGroupColumn`)
  - Click Through URL Column (`#feedClickThroughURLColumn`)
  - Brand Column (`#feedBrandColumn`)
  - Product Column (`#feedProductColumn`)
  - Category Column (`#feedCategoryColumn`)
  - SubCategory Column (`#feedSubCategoryColumn`)
  - Product Image Column (`#feedProductImageColumn`)
  - Product ID Column (`#feedProductIdColumn`)
- Save button (`button` with name "+ Save")
- Cancel button (if available)

### Asset Sources List Elements

- Asset Sources tab
- Asset source list/grid
- Asset source name/identifier
- Asset source actions (view, edit, delete, archive)

### Validation Elements

- Error messages for empty fields
- Error messages for invalid URL format
- Required field indicators
- Validation error containers

## Browser Interactions Required

1. **Navigate to login page** - Use `qa3Env.baseUrl`
2. **Login** - Fill credentials and click sign in
3. **Navigate to All Accounts** - Click Accounts → All Accounts
4. **Search Template Account** - Use search field to find Template account
5. **Click Template Account** - Click on Template account card
6. **Navigate to Assets** - Click Assets menu in left navigation
7. **Click Add Asset Source** - Click "+ Add Asset Source" button
8. **Inspect form elements** - Validate all form fields and selectors
9. **Test dropdown interactions** - Validate protocol dropdown and feed type selection
10. **Inspect column mapping fields** - Validate autocomplete/autofill behavior
11. **Test validation** - Trigger validation errors and verify error messages
12. **Verify success flow** - Complete asset source creation and verify it appears in list

## File Structure

### Page Objects

- `pages/AllAccountsPage.ts` - Already exists (for navigating to Template Account)
- `pages/AddAssetSourcePage.ts` - New Page Object for Add Asset Source functionality
- `pages/ManageAssetSourcePage.ts` - New Page Object for Asset Sources list and management

### Test Files

- `tests/UI/asset-sources/add-google-sheets-asset-source.spec.ts` - Main test file for Google Sheets asset source scenarios
- `tests/UI/asset-sources/add-google-sheets-asset-source-validation.spec.ts` - Validation test scenarios

### Helper Files

- Update `src/framework/base-page.ts` if needed for common asset source interactions

## Execution Strategy

### Test Tags

- `@sequential` - All tests require login and navigation (sequential execution)
- `@login` - All tests require authentication
- `@asset-source` - Asset source related tests
- `@google-sheets` - Google Sheets specific tests
- `@critical` - Critical path tests (Scenario 1)
- `@smoke` - Smoke tests (Scenario 1)
- `@negative` - Negative test scenarios (validation errors)
- `@validation` - Validation test scenarios
- `@column-mapping` - Column mapping related tests
- `@navigation` - Navigation related tests
- `@verification` - Verification related tests

### Execution Mode

- **Mode:** Sequential (`mode: 'serial'`)
- **Reason:** All tests require login and navigation through Template Account
- **Workers:** 1 (sequential execution)

### Test Execution Commands

**Initial (Chromium only):**

```bash
npx playwright test tests/UI/asset-sources/add-google-sheets-asset-source.spec.ts --project=chromium --headed --workers=1
```

**After Chrome passes (all browsers):**

```bash
npx playwright test tests/UI/asset-sources/add-google-sheets-asset-source.spec.ts --headed --workers=1
```

## Parameterized Testing Analysis

### Single Scenario Tests

Most scenarios are single test cases with specific data:

- Scenario 1: Happy path with specific column mappings
- Scenario 2: Minimal required fields
- Scenarios 3-5: Validation errors (specific error conditions)
- Scenarios 6-7: Column mapping variations
- Scenario 8: Cancel flow
- Scenarios 9-10: Navigation and verification

### Potential Parameterization

**Column Mapping Combinations (Future Enhancement):**

- Different column mapping combinations could be parameterized
- For now, test with specific mappings as per codegen flow

## Dependencies

- Login functionality (uses existing `LoginPage`)
- All Accounts navigation (uses existing `AllAccountsPage`)
- Template Account access
- Assets menu navigation

## Notes

- Asset sources are created in **Template Account only** (not in Davinci Account)
- Google Sheets URL must be accessible and properly formatted
- Column mappings use autocomplete/autofill functionality (type partial text and select from dropdown)
- Protocol dropdown uses SelectBoxIt component (`#feedUrlProtocolSelectBoxIt`)
- Column mapping fields use autocomplete with UI IDs (e.g., `#ui-id-43`, `#ui-id-52`)
- After saving, asset source appears in Asset Sources tab
- Asset source name is clickable and navigates to asset source details

## Security Notes

**CRITICAL:** This test plan follows security best practices:

- ✅ Uses environment config (`qa3Env.baseUrl`, `qa3Env.credentials`)
- ✅ Uses placeholders for test data (service names, URLs)
- ✅ No hardcoded credentials or sensitive URLs
- ✅ References environment config instead of actual values

## Next Steps

1. **Browser Exploration:** Explore the application via browser to validate all selectors
2. **Page Object Creation:** Create `AddAssetSourcePage.ts` and `ManageAssetSourcePage.ts`
3. **Test Generation:** Generate test files based on this plan
4. **Knowledge Update:** Update knowledge system with learned selectors and patterns
5. **Test Execution:** Run tests in Chromium first, then expand to other browsers after user confirmation

---

**Created:** 2025-12-02  
**Last Updated:** 2025-12-02  
**Status:** Ready for Review
