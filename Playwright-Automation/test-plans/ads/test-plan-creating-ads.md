# Test Plan: Creating Ads in Template Account

## Test Type

**UI Tests** - Tests will be placed in `tests/UI/template-account/` folder

## Feature Name

**Creating Ads in Template Account**

## Overview

This test plan covers comprehensive testing of ad creation functionality in Template Account, including:

- Navigation to Template Account Ads page
- Ads list page functionality (search, display options, pagination)
- Clicking "+ Create new Ad" button
- Ad Unit Type selection (Banner, Video, Mobile, Social, Native)
- Studio selection (Dynamic Canvas Studio, Creative Design Studio)
- Creative Master selection from collections
- Creative Asset Source configuration
- Ad creation form/wizard (to be expanded after user provides workflow details)

## Preconditions / Test Data

### Environment Configuration

- **Environment:** QA3
- **Base URL:** Use `qa3Env.baseUrl` from `config/environments/qa3.ts`
- **Credentials:** From `config/environments/qa3.ts`
  - Username: Use `qa3Env.credentials.username`
  - Password: Use `qa3Env.credentials.password`
- **Template Account ID:** `14771` (example - may vary by environment)
- **Organization:** Use actual organization name from environment (e.g., "IshanQA3")

### Session Management

- **CRITICAL:** Platform uses server-side session storage
- Same credentials CANNOT be used from multiple browsers simultaneously
- Tests with login MUST run sequentially (`@sequential`, `@login` tags)
- Use primary `credentials` from environment config (NOT credentialsPool) for sequential tests

## Elements Discovered via Browser Exploration

### Ads Page Elements

1. **Create new Ad Button**
   - Location: Top section of Ads page, right side of heading
   - Type: Button
   - Selector Strategy: `page.getByRole('button', { name: 'Create new Ad' })` or `page.getByRole('button', { name: '+ Create new Ad' })`
   - Validated: ✅ Validated via headed mode browser interaction

2. **Page Heading**
   - Text: "Create a new Advertisement."
   - Type: Heading
   - Selector Strategy: `page.getByRole('heading', { name: /Create a new Advertisement/i })`
   - Validated: ✅ Validated via headed mode browser interaction

3. **Page Description**
   - Text: "Creating an online ad is easy with our step-by-step builder and drag-and-drop studio. Select Create new Ad to get started."
   - Type: Text/Paragraph
   - Validated: ✅ Validated via headed mode browser interaction

4. **Search Ads Input**
   - Placeholder: "Search Ads"
   - Type: Text input
   - Selector Strategy: `page.getByPlaceholder('Search Ads')` or `page.getByRole('textbox', { name: 'Search Ads' })`
   - Validated: ✅ Validated via headed mode browser interaction

5. **Display Options Dropdown**
   - Label: "Display 10 Ads" (or similar)
   - Type: Dropdown/Select
   - Validated: ✅ Validated via headed mode browser interaction

6. **Ads List Table**
   - Columns: Ad Name, Ad Unit, Date Created, Date Modified, Status, Options
   - Type: Table/Grid
   - Selector Strategy: `page.locator('table')` or `page.locator('[role="table"]')` or `page.locator('[role="grid"]')`
   - Validated: ✅ Validated via headed mode browser interaction

7. **Ad Actions (per row)**
   - Edit: Pencil icon
   - Delete: Trash icon
   - View: Picture frame icon
   - Download: Arrow icon
   - Validated: ✅ Validated via headed mode browser interaction

8. **Pagination**
   - Shows total ads and page numbers
   - Navigation: Previous, Next, Page numbers
   - Validated: ✅ Validated via headed mode browser interaction

### Create Ad Page Elements

1. **Ad Unit Type Options**
   - Banner (default selection)
   - Video
   - Mobile
   - Social
   - Native
   - Type: Headings or buttons
   - Selector Strategy: `page.getByRole('heading', { name: 'Banner' })` or `page.getByRole('button', { name: 'Banner' })`
   - Validated: ✅ Validated via headed mode browser interaction

2. **Studio Selection Buttons**
   - Dynamic Canvas Studio
   - Creative Design Studio
   - Type: Buttons
   - Selector Strategy: `page.getByRole('button', { name: 'Dynamic Canvas Studio' })` or `page.getByRole('button', { name: 'Creative Design Studio' })`
   - Validated: ✅ Validated via headed mode browser interaction

3. **Creative Master Section**
   - Heading: "Choose From Creative Master Collections"
   - Type: Heading
   - Selector Strategy: `page.getByRole('heading', { name: /Choose From Creative Master Collections/i })`
   - Validated: ✅ Validated via headed mode browser interaction

4. **Creative Master Search Input**
   - Placeholder: "Search"
   - Aria-label: "search"
   - Type: Text input
   - Selector Strategy: `page.getByPlaceholder('Search')` or `page.getByRole('textbox', { name: 'search' })`
   - Validated: ✅ Validated via headed mode browser interaction

5. **Select Master Button**
   - Text: "Select Master"
   - Type: Button
   - Selector Strategy: `page.getByRole('button', { name: 'Select Master' })`
   - Validated: ✅ Validated via headed mode browser interaction

6. **Enable Creative Asset Source Checkbox**
   - Label: "Enable Creative Asset Source"
   - Name: "offerFeedToggle"
   - Type: Checkbox
   - Selector Strategy: `page.getByLabel('Enable Creative Asset Source')` or `page.locator('input[name="offerFeedToggle"]')`
   - Validated: ✅ Validated via headed mode browser interaction

7. **Navigation Buttons**
   - Cancel
   - Quit
   - Ok (multiple instances)
   - Type: Buttons
   - Selector Strategy: `page.getByRole('button', { name: 'Cancel' })`, `page.getByRole('button', { name: 'Quit' })`, `page.getByRole('button', { name: 'Ok' })`
   - Validated: ✅ Validated via headed mode browser interaction

## Test Scenarios

### 1. Navigation to Ads Page

**Scenario:** User should be able to navigate to Template Account Ads page

**Steps:**

1. Login to application
2. Navigate to "All Accounts" page
3. Search for "Template" account
4. Click on Template Account card
5. Verify user is on Ads page (URL contains `/ads`)

**Expected Result:**

- User successfully navigates to Template Account Ads page
- Ads page displays with heading "Create a new Advertisement."
- "+ Create new Ad" button is visible
- Ads list table is displayed (if ads exist)

**Tags:** `@sequential`, `@login`, `@navigation`, `@smoke`

### 2. Ads Page Display

**Scenario:** Ads page should display all UI elements correctly

**Steps:**

1. Navigate to Template Account Ads page
2. Verify page heading is visible
3. Verify page description is visible
4. Verify "+ Create new Ad" button is visible
5. Verify search input is visible
6. Verify display options dropdown is visible
7. Verify ads list table is visible (if ads exist)

**Expected Result:**

- All UI elements are displayed correctly
- Page structure matches expected layout

**Tags:** `@sequential`, `@login`, `@ui`, `@smoke`

### 3. Click Create new Ad Button

**Scenario:** User should be able to click "+ Create new Ad" button and navigate to ad creation page

**Steps:**

1. Navigate to Template Account Ads page
2. Click "+ Create new Ad" button
3. **Conditionally handle draft modal** (if appears - depends on existing draft)
   - If draft modal appears: Click "Discard Draft" button
   - If draft modal does not appear: Continue normally
4. Wait for page to load
5. Verify URL contains `/ads/new/banner/new`
6. Verify ad creation page is displayed

**Expected Result:**

- Button click is successful
- Draft modal is handled if it appears
- User navigates to ad creation selection page
- Ad creation page displays with ad unit type options

**Tags:** `@sequential`, `@login`, `@critical`, `@smoke`

### 4. Ad Unit Type Selection - Banner

**Scenario:** User should be able to see Banner ad unit type (default selection)

**Steps:**

1. Navigate to Create Ad page (by clicking "+ Create new Ad")
2. Verify Banner option is visible
3. Verify Banner is selected by default (URL contains `/banner/`)

**Expected Result:**

- Banner ad unit type is visible
- Banner is selected by default
- URL reflects Banner selection

**Tags:** `@sequential`, `@login`, `@ad-unit-type`, `@smoke`

### 5. Ad Unit Type Selection - Video

**Scenario:** User should be able to select Video ad unit type

**Steps:**

1. Navigate to Create Ad page
2. Click on "Video" ad unit type option
3. Verify Video selection is reflected
4. Verify URL or page state changes to Video

**Expected Result:**

- Video ad unit type can be selected
- Selection is reflected in UI
- Page updates to show Video-specific options

**Tags:** `@sequential`, `@login`, `@ad-unit-type`

### 6. Ad Unit Type Selection - Mobile

**Scenario:** User should be able to select Mobile ad unit type

**Steps:**

1. Navigate to Create Ad page
2. Click on "Mobile" ad unit type option
3. Verify Mobile selection is reflected
4. Verify URL or page state changes to Mobile

**Expected Result:**

- Mobile ad unit type can be selected
- Selection is reflected in UI
- Page updates to show Mobile-specific options

**Tags:** `@sequential`, `@login`, `@ad-unit-type`

### 7. Ad Unit Type Selection - Social

**Scenario:** User should be able to select Social ad unit type

**Steps:**

1. Navigate to Create Ad page
2. Click on "Social" ad unit type option
3. Verify Social selection is reflected
4. Verify URL or page state changes to Social

**Expected Result:**

- Social ad unit type can be selected
- Selection is reflected in UI
- Page updates to show Social-specific options

**Tags:** `@sequential`, `@login`, `@ad-unit-type`

### 8. Ad Unit Type Selection - Native

**Scenario:** User should be able to select Native ad unit type

**Steps:**

1. Navigate to Create Ad page
2. Click on "Native" ad unit type option
3. Verify Native selection is reflected
4. Verify URL or page state changes to Native

**Expected Result:**

- Native ad unit type can be selected
- Selection is reflected in UI
- Page updates to show Native-specific options

**Tags:** `@sequential`, `@login`, `@ad-unit-type`

### 9. Studio Selection - Dynamic Canvas Studio

**Scenario:** User should be able to select Dynamic Canvas Studio

**Steps:**

1. Navigate to Create Ad page
2. Verify "Dynamic Canvas Studio" button is visible
3. Click on "Dynamic Canvas Studio" button
4. Verify studio selection is reflected

**Expected Result:**

- Dynamic Canvas Studio button is clickable
- Selection is reflected in UI
- User proceeds to Dynamic Canvas Studio workflow

**Tags:** `@sequential`, `@login`, `@studio`, `@critical`

### 10. Studio Selection - Creative Design Studio

**Scenario:** User should be able to select Creative Design Studio

**Steps:**

1. Navigate to Create Ad page
2. Verify "Creative Design Studio" button is visible
3. Click on "Creative Design Studio" button
4. Verify studio selection is reflected

**Expected Result:**

- Creative Design Studio button is clickable
- Selection is reflected in UI
- User proceeds to Creative Design Studio workflow

**Tags:** `@sequential`, `@login`, `@studio`, `@critical`

### 11. Creative Master Search

**Scenario:** User should be able to search for Creative Masters

**Steps:**

1. Navigate to Create Ad page
2. Verify "Choose From Creative Master Collections" heading is visible
3. Verify search input is visible
4. Type in search input
5. Verify search results are displayed (if any)

**Expected Result:**

- Search input is functional
- User can type in search field
- Search results are displayed (if Creative Masters exist)

**Tags:** `@sequential`, `@login`, `@creative-master`

### 12. Creative Master Selection

**Scenario:** User should be able to select a Creative Master from collections

**Steps:**

1. Navigate to Create Ad page
2. Search for Creative Master (if needed)
3. Click "Select Master" button
4. Verify Creative Master selection dialog/modal opens
5. Select a Creative Master from the list
6. Verify Creative Master is selected

**Expected Result:**

- "Select Master" button is clickable
- Creative Master selection dialog/modal opens
- User can select a Creative Master
- Selection is confirmed

**Tags:** `@sequential`, `@login`, `@creative-master`, `@critical`

### 13. Enable Creative Asset Source

**Scenario:** User should be able to enable/disable Creative Asset Source checkbox

**Steps:**

1. Navigate to Create Ad page
2. Verify "Enable Creative Asset Source" checkbox is visible
3. Click checkbox to enable
4. Verify checkbox is checked
5. Click checkbox to disable
6. Verify checkbox is unchecked

**Expected Result:**

- Checkbox is clickable
- Checkbox state changes correctly
- Enabling/disabling works as expected

**Tags:** `@sequential`, `@login`, `@asset-source`

### 14. Cancel Ad Creation

**Scenario:** User should be able to cancel ad creation and return to Ads page

**Steps:**

1. Navigate to Create Ad page
2. Click "Cancel" button
3. Verify user returns to Ads page
4. Verify URL contains `/ads` (not `/ads/new`)

**Expected Result:**

- Cancel button works correctly
- User returns to Ads page
- No ad is created

**Tags:** `@sequential`, `@login`, `@navigation`

### 15. Search Ads Functionality

**Scenario:** User should be able to search for ads on Ads page

**Steps:**

1. Navigate to Template Account Ads page
2. Verify search input is visible
3. Type search term in search input
4. Verify search results are filtered
5. Clear search
6. Verify all ads are displayed again

**Expected Result:**

- Search input is functional
- Search filters ads correctly
- Clearing search restores full list

**Tags:** `@sequential`, `@login`, `@search`, `@ads-list`

### 16. Ads List Pagination

**Scenario:** User should be able to navigate through pages of ads

**Steps:**

1. Navigate to Template Account Ads page
2. Verify pagination controls are visible (if multiple pages exist)
3. Click on next page
4. Verify page changes
5. Click on previous page
6. Verify page changes back

**Expected Result:**

- Pagination controls work correctly
- Page navigation is functional
- Correct ads are displayed per page

**Tags:** `@sequential`, `@login`, `@pagination`, `@ads-list`

### 17. Display Options - Change Items Per Page

**Scenario:** User should be able to change number of ads displayed per page

**Steps:**

1. Navigate to Template Account Ads page
2. Verify display options dropdown is visible
3. Click dropdown
4. Select different number (e.g., 20, 50)
5. Verify number of ads displayed changes

**Expected Result:**

- Display options dropdown is functional
- User can change items per page
- Correct number of ads are displayed

**Tags:** `@sequential`, `@login`, `@display-options`, `@ads-list`

### 18. Ad Actions - View Ad

**Scenario:** User should be able to view an existing ad

**Steps:**

1. Navigate to Template Account Ads page
2. Verify ads list is displayed
3. Click view icon (picture frame) on an ad
4. Verify ad preview/view opens

**Expected Result:**

- View action is functional
- Ad preview/view is displayed
- User can see ad details

**Tags:** `@sequential`, `@login`, `@ad-actions`, `@ads-list`

### 19. Ad Actions - Edit Ad

**Scenario:** User should be able to edit an existing ad

**Steps:**

1. Navigate to Template Account Ads page
2. Verify ads list is displayed
3. Click edit icon (pencil) on an ad
4. Verify edit page/form opens

**Expected Result:**

- Edit action is functional
- Edit page/form is displayed
- User can modify ad

**Tags:** `@sequential`, `@login`, `@ad-actions`, `@ads-list`

### 20. Ad Actions - Delete Ad

**Scenario:** User should be able to delete an existing ad

**Steps:**

1. Navigate to Template Account Ads page
2. Verify ads list is displayed
3. Click delete icon (trash) on an ad
4. Confirm deletion (if confirmation dialog appears)
5. Verify ad is removed from list

**Expected Result:**

- Delete action is functional
- Confirmation dialog appears (if applicable)
- Ad is removed from list after deletion

**Tags:** `@sequential`, `@login`, `@ad-actions`, `@ads-list`, `@destructive`

### 21. Ad Actions - Download Ad

**Scenario:** User should be able to download an existing ad

**Steps:**

1. Navigate to Template Account Ads page
2. Verify ads list is displayed
3. Click download icon (arrow) on an ad
4. Verify download is initiated

**Expected Result:**

- Download action is functional
- File download is initiated
- Download completes successfully

**Tags:** `@sequential`, `@login`, `@ad-actions`, `@ads-list`

### 22. Parameterized Test - All Ad Unit Types

**Scenario:** Test ad unit type selection for all types

**Test Data:**

- Ad Unit Types: ["Banner", "Video", "Mobile", "Social", "Native"]

**Steps:**

1. Navigate to Create Ad page
2. For each ad unit type:
   - Click on ad unit type option
   - Verify selection is reflected
   - Verify URL or page state changes

**Expected Result:**

- All ad unit types can be selected
- Each selection is reflected correctly
- Page updates appropriately for each type

**Tags:** `@sequential`, `@login`, `@ad-unit-type`, `@parameterized`

### 23. Parameterized Test - All Studios

**Scenario:** Test studio selection for both studios

**Test Data:**

- Studios: ["Dynamic Canvas Studio", "Creative Design Studio"]

**Steps:**

1. Navigate to Create Ad page
2. For each studio:
   - Click on studio button
   - Verify selection is reflected
   - Verify user proceeds to studio workflow

**Expected Result:**

- Both studios can be selected
- Each selection is reflected correctly
- User proceeds to appropriate studio workflow

**Tags:** `@sequential`, `@login`, `@studio`, `@parameterized`

## Execution Strategy

### Sequential Execution Required

- All tests require login and navigation to Template Account
- Tests must run sequentially to avoid session conflicts
- Use `test.describe.configure({ mode: 'serial' })` for test suite

### Tags to Assign

- **Execution Mode:**
  - `@sequential` - All tests (require sequential execution)
  - `@login` - All tests (require login)
- **Test Type:**
  - `@critical` - Critical path tests (Create Ad button, Studio selection)
  - `@smoke` - Smoke tests (basic navigation and display)
  - `@ad-unit-type` - Ad unit type selection tests
  - `@studio` - Studio selection tests
  - `@creative-master` - Creative Master selection tests
  - `@asset-source` - Asset Source configuration tests
  - `@navigation` - Navigation tests
  - `@ads-list` - Ads list page tests
  - `@ad-actions` - Ad action tests
  - `@search` - Search functionality tests
  - `@pagination` - Pagination tests
  - `@display-options` - Display options tests
  - `@parameterized` - Parameterized tests
  - `@destructive` - Destructive tests (delete)

## Planned Page Objects

### 1. AdsPage.ts

**Location:** `pages/AdsPage.ts`

**Methods:**

- `navigateToAdsPage()` - Navigate to Template Account Ads page
- `clickCreateNewAdButton()` - Click "+ Create new Ad" button
- `isCreateAdButtonVisible()` - Check if Create Ad button is visible
- `searchAds(searchTerm: string)` - Search for ads
- `getAdsList()` - Get list of ads from table
- `getAdCount()` - Get total number of ads
- `clickAdAction(adName: string, action: 'edit' | 'delete' | 'view' | 'download')` - Click action on specific ad
- `changeDisplayOptions(itemsPerPage: number)` - Change items per page
- `navigateToPage(pageNumber: number)` - Navigate to specific page
- `isAdVisible(adName: string)` - Check if ad is visible in list
- `waitForAdsList()` - Wait for ads list to load

**Locators:**

- `createNewAdButton` - "+ Create new Ad" button
- `searchInput` - Search ads input field
- `displayOptionsDropdown` - Display options dropdown
- `adsTable` - Ads list table
- `pageHeading` - Page heading
- `pageDescription` - Page description

### 2. CreateAdPage.ts

**Location:** `pages/CreateAdPage.ts`

**Methods:**

- `selectAdUnitType(adUnitType: 'Banner' | 'Video' | 'Mobile' | 'Social' | 'Native')` - Select ad unit type
- `selectStudio(studio: 'Dynamic Canvas Studio' | 'Creative Design Studio')` - Select studio
- `searchCreativeMaster(searchTerm: string)` - Search for Creative Master
- `clickSelectMasterButton()` - Click "Select Master" button
- `selectCreativeMaster(masterName: string)` - Select a Creative Master from list
- `enableCreativeAssetSource()` - Enable Creative Asset Source checkbox
- `disableCreativeAssetSource()` - Disable Creative Asset Source checkbox
- `isCreativeAssetSourceEnabled()` - Check if Creative Asset Source is enabled
- `clickCancel()` - Click Cancel button
- `clickQuit()` - Click Quit button
- `clickOk()` - Click Ok button
- `waitForPageLoad()` - Wait for page to load

**Locators:**

- `adUnitTypeOptions` - Ad unit type selection options
- `dynamicCanvasStudioButton` - Dynamic Canvas Studio button
- `creativeDesignStudioButton` - Creative Design Studio button
- `creativeMasterSearchInput` - Creative Master search input
- `selectMasterButton` - Select Master button
- `creativeAssetSourceCheckbox` - Enable Creative Asset Source checkbox
- `cancelButton` - Cancel button
- `quitButton` - Quit button
- `okButton` - Ok button

## File Structure

```
tests/UI/template-account/
├── ads-page-navigation.spec.ts          # Navigation and display tests
├── create-ad-button.spec.ts              # Create Ad button tests
├── ad-unit-type-selection.spec.ts        # Ad unit type selection tests
├── studio-selection.spec.ts              # Studio selection tests
├── creative-master-selection.spec.ts     # Creative Master selection tests
├── creative-asset-source.spec.ts         # Creative Asset Source tests
├── ads-list-functionality.spec.ts        # Ads list page tests (search, pagination, display options)
└── ad-actions.spec.ts                     # Ad action tests (view, edit, delete, download)

pages/
├── AdsPage.ts                            # Page Object for Ads page
└── CreateAdPage.ts                       # Page Object for Create Ad page
```

## Features Covered

- Navigation to Template Account Ads page
- Ads page UI display
- Create Ad button functionality
- Ad Unit Type selection (Banner, Video, Mobile, Social, Native)
- Studio selection (Dynamic Canvas Studio, Creative Design Studio)
- Creative Master search and selection
- Creative Asset Source configuration
- Ads list functionality (search, pagination, display options)
- Ad actions (view, edit, delete, download)
- Cancel/Quit functionality

## Next Steps

After user provides workflow details for creating ad with multiple masters after uploading file:

- Expand test scenarios for actual ad creation form/wizard
- Add test cases for file upload functionality
- Add test cases for multiple Creative Master selection
- Add test cases for complete ad creation workflow
- Add test cases for ad creation with different configurations

## How to Run

**Initial (Chromium only):**

```bash
# Run all ad creation tests
npx playwright test tests/UI/template-account/ --project=chromium --headed --workers=1

# Run specific test file
npx playwright test tests/UI/template-account/ads-page-navigation.spec.ts --project=chromium --headed --workers=1

# Run tests with specific tag
npx playwright test tests/UI/template-account/ --project=chromium --headed --workers=1 --grep "@critical"
```

**After Chrome passes (all browsers):**

```bash
# Run all ad creation tests in all browsers
npx playwright test tests/UI/template-account/ --headed --workers=1
```

Last Updated: 2025-12-02
