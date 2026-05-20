# Test Plan: Happy Path Flow - Complete Ad Creation

## Test Type

**UI Tests** - Tests will be placed in `features/ads/` folder

## Feature Name

**Complete Ad Creation - Happy Path Flow**

## Overview

This test plan covers the complete happy path workflow for creating an HTML ad in Template Account from start to finish, including:

- Navigation to Template Account Ads page
- Clicking "+ Create new Ad" button
- Selecting Banner ad unit type
- Selecting Dynamic Canvas Studio
- Uploading HTML ZIP file
- Discovering and mapping dynamic assets
- Completing ad configuration (ad name, labels, etc.)
- Saving the ad
- Verifying ad is created successfully

## Preconditions / Test Data

### Environment Configuration

- **Environment:** QA3
- **Base URL:** Use `qa3Env.baseUrl` from `config/environments/qa3.ts`
- **Credentials:** From `config/environments/qa3.ts`
  - Username: Use `qa3Env.credentials.username`
  - Password: Use `qa3Env.credentials.password`
- **Template Account ID:** `14771` (example - may vary by environment)
- **Organization:** Use actual organization name from environment (e.g., "IshanQA3")

### Test Data

- **HTML File:** `config/test_data/html-ads/ad1/300x250.zip`
- **Ad Unit Type:** "IAB Medium Rectangle (300x250)"
- **Ad Name:** Dynamic name with timestamp (e.g., "Test Ad - {timestamp}")
- **Asset Mappings:**
  - Productimage → Product Image
  - BrandLogo → Brand Logo
  - RetailerLogo → Retailer Logo
  - ProductName → Product Name
  - CTACopy → CTA Copy
  - product-name-color → Product Name Color
  - CTACopy.color → CTA Copy Color
  - BackgroundImage → Background Image
  - Price → Price
  - Discount → Discount

### Session Management

- **CRITICAL:** Platform uses server-side session storage
- Same credentials CANNOT be used from multiple browsers simultaneously
- Tests with login MUST run sequentially (`@sequential`, `@login` tags)
- Use primary `credentials` from environment config (NOT credentialsPool) for sequential tests

## Complete Workflow Steps

### Phase 1: Navigation and Setup

1. **Login to Application**
   - Navigate to login page
   - Enter valid email
   - Enter valid password
   - Click Sign In button
   - Verify redirect to dashboard

2. **Navigate to Template Account Ads Page**
   - Navigate to All Accounts page
   - Search for Template account
   - Click on Template Account card
   - Verify user is on Ads page

### Phase 2: Ad Creation Initiation

3. **Click Create New Ad Button**
   - Click "+ Create new Ad" button
   - **Conditionally handle draft modal** (modal appears sometimes - depends on whether there's an existing draft)
     - If draft modal appears: Click "Discard Draft" button to proceed
     - If draft modal does not appear: Continue normally
   - Verify navigation to Create Ad page
   - Verify URL contains `/ads/new/banner/new`

4. **Select Ad Unit Type**
   - Verify Banner is selected by default
   - Verify URL contains `/banner/`

5. **Select Studio**
   - Click "Dynamic Canvas Studio" button
   - Verify "Select Creative Master" modal opens

### Phase 3: File Upload and Asset Discovery

6. **Select Upload Option**
   - Click "Upload from Local" option in modal
   - Verify upload area is visible

7. **Upload HTML File**
   - Upload HTML ZIP file (`config/test_data/html-ads/ad1/300x250.zip`)
   - **Conditionally handle file size warning** (warning appears only if file exceeds 400KB - depends on master file size)
     - If warning appears: Click anywhere on screen (not just OK button) to dismiss
     - If warning does not appear: Continue normally
   - Wait for file processing
   - Verify ad configuration page loads
   - Verify URL contains `/customAsset.` or `/edit`

8. **Verify Asset Parsing**
   - Verify Assets section is visible
   - Verify asset count is displayed (e.g., "Assets (8)")
   - Verify assets appear in carousel
   - Verify "Create New Asset source" table is visible
   - Verify Action Buttons Bar is visible above the table

### Phase 4: Asset Mapping

9. **Open Map Assets Modal**
   - **Click Connect/Map icon button** (highlighted with orange border) in Action Buttons Bar above Asset Source Table
   - This is the PRIMARY button to open "Map Assets with Asset Source Columns" modal
   - Verify "Map Assets with Asset Source Columns" modal opens
   - Verify modal displays asset mapping table
   - **Note**: Alternative methods (gear icons in table cells) can be used as fallback

10. **Discover Dynamic Assets**
    - Extract all asset names from modal table
    - Verify assets are discovered correctly
    - Log discovered assets

11. **Map Static Fields (Pink Background Section)**
    - **CRITICAL**: Map static fields that are ALWAYS present:
      - Creative Name → Column from feature file example (if provided)
      - Creative Group → Column from feature file example (if provided)
      - Reporting Key → Column from feature file example (if provided)
      - Other static fields (Clickthrough URL, Asset Variant, Placement, Latitude, Longitude, Weightage, Activation Start Date, Activation End Date) → Columns from feature file examples (if provided)
    - **Locator Strategy**: Find each field by label text, locate dropdown, select column
    - **Flexible Implementation**: Must work with any column name provided in examples
    - **Note**: If column not provided in example, leave dropdown as-is

12. **Map Dynamic Assets to Columns**
    - **CRITICAL**: Assets are dynamically parsed when master is uploaded - number can vary (10, 12, 13, etc.)
    - **CRITICAL**: Asset names are provided at runtime via feature file examples - NOT hardcoded
    - **Dynamic Locator Strategy**:
      1. For each asset name provided in feature file example:
         - Find table row by matching Creative Asset Name (first column) case-insensitively
         - Locator must iterate through all rows (works for any count: 10, 12, 13, etc.)
         - Match asset name: `cellText.toLowerCase() === assetName.toLowerCase()`
      2. Once row is found, locate dropdown in second cell (Asset Source Column)
      3. Select column name from feature file example
    - **Key Requirement**: Locator must work regardless of how many assets are present (variable count)
    - **Key Requirement**: Asset names are passed at runtime from feature file - NOT hardcoded
    - Use case-insensitive matching for asset names
    - Verify mappings are applied correctly

13. **Save Asset Mappings**
    - Click "Save" button in modal
    - Verify modal closes
    - Verify mappings are saved

### Phase 5: Complete Ad Configuration

13. **Fill Ad Name** (if required)
    - Locate ad name field (if present)
    - Fill with dynamic name (e.g., "Test Ad - {timestamp}")
    - Verify ad name is filled

14. **Attach Labels** (optional)
    - Locate "Attach Labels" field
    - Fill with test labels (if required)
    - Verify labels are attached

15. **Configure Additional Settings** (if required)
    - Configure Default Creative Master toggle (if needed)
    - Configure Layout Settings (if needed)
    - Verify settings are configured

### Phase 6: Save Ad

16. **Save the Ad**
    - Locate "Save Ad" or "Save" button on ad configuration page
    - Click Save button
    - Wait for save to complete
    - Verify success message appears (if applicable)

17. **Verify Ad Creation Success**
    - Verify navigation to Ads list page (or ad detail page)
    - Verify URL contains `/ads` (not `/ads/new`)
    - Verify ad appears in ads list (if on list page)
    - Verify ad name matches expected name
    - Verify success popup/message appears (if applicable)

## Test Scenarios

### Scenario 1: Complete Happy Path - Create HTML Ad with Single Size

**Scenario:** User successfully creates an HTML ad with single ad size following the complete workflow

**Steps:**

1. Login to application
2. Navigate to Template Account Ads page
3. Click "+ Create new Ad" button
4. Handle draft modal conditionally (if appears - depends on existing draft)
5. Verify Banner ad unit type is selected
6. Select Dynamic Canvas Studio
7. Select "Upload from Local" option
8. Upload HTML file for ad size "IAB Medium Rectangle (300x250)"
   - Handle file size warning conditionally (if appears - depends on master file size)
9. Verify ad configuration page loads
10. Verify assets are parsed and displayed
11. Click Connect/Map icon button (orange border) in Action Buttons Bar to open Map Assets modal
12. Discover dynamic assets from modal
13. Map all dynamic assets with provided mappings
14. Save asset mappings
15. Fill ad name (if required)
16. Attach labels (optional)
17. Save the ad
18. Verify ad is created successfully
19. Verify success message appears

**Expected Result:**

- Ad is created successfully
- User is redirected to Ads list page or ad detail page
- Ad appears in ads list with correct name
- Success message/popup appears
- All asset mappings are saved correctly

**Tags:** `@sequential`, `@login`, `@critical`, `@smoke`, `@happy-path`, `@ad-creation`

## Elements to Discover

### Ad Configuration Page Elements

1. **Ad Name Field**
   - Location: Top section of ad configuration page
   - Type: Text input
   - Selector Strategy: `page.getByLabel('Ad Name')` or `page.locator('input[name*="adName"]')`
   - Validation: Required - discover via browser interaction

2. **Attach Labels Field**
   - Location: Top section, near ad name
   - Type: Text input or multi-select
   - Selector Strategy: `page.getByLabel('Attach Labels')` or `page.locator('input[name*="label"]')`
   - Validation: Optional - discover via browser interaction

3. **Save Ad Button**
   - Location: Bottom of page or top right
   - Type: Button
   - Selector Strategy: `page.getByRole('button', { name: /Save Ad|Save/i })`
   - Validation: Required - discover via browser interaction

4. **Success Message/Popup**
   - Location: Top of page or modal
   - Type: Toast notification or modal
   - Selector Strategy: `page.locator('text=/success|created successfully/i')`
   - Validation: Required - discover via browser interaction

5. **Default Creative Master Toggle**
   - Location: Top section
   - Type: Toggle switch
   - Selector Strategy: `page.getByLabel('Default Creative Master')`
   - Validation: Optional - discover via browser interaction

6. **Layout Settings Dropdown**
   - Location: Top section
   - Type: Dropdown
   - Selector Strategy: `page.getByLabel('Layout Settings')` or `page.locator('select[name*="layout"]')`
   - Validation: Optional - discover via browser interaction

7. **Connect/Map Icon Button (Action Buttons Bar)**
   - Location: Action Buttons Bar above "Create New Asset source" table
   - Type: Icon button (connect/map icon)
   - Visual Indicator: Highlighted with orange border
   - Purpose: Opens "Map Assets with Asset Source Columns" modal
   - Selector Strategy: Discover via browser interaction - button with orange border in action buttons bar
   - Validation: Required - discover via browser interaction
   - **CRITICAL**: This is the PRIMARY button to open Map Assets modal after uploading master file

8. **Static Fields in Map Assets Modal (Pink Background Section)**
   - Location: "Map Assets with Asset Source Columns" modal - pink background/red border section
   - Type: Field labels with dropdown selectors
   - **CRITICAL**: These fields are STATIC and ALWAYS present for every master
   - **Static Fields**:
     - Creative Name (label + dropdown)
     - Creative Group (label + dropdown)
     - Reporting Key (label + dropdown)
     - Clickthrough URL (label + dropdown)
     - Asset Variant (label + dropdown)
     - Placement (label + dropdown)
     - Latitude (label + dropdown)
     - Longitude (label + dropdown)
     - Weightage (label + dropdown)
     - Activation Start Date (label + dropdown)
     - Activation End Date (label + dropdown)
   - Selector Strategy: Find field by label text (e.g., "Creative Name"), locate dropdown within field container, select column from feature file example
   - **Mapping Rules**:
     - If column provided in feature file example: Map to that column
     - If column NOT provided: Leave dropdown as-is (don't force selection)
   - Validation: Required - discover via browser interaction
   - **CRITICAL**: Must support dynamic mapping based on any column name provided in feature file examples

## Execution Strategy

### Sequential Execution Required

- All tests require login and navigation to Template Account
- Tests must run sequentially to avoid session conflicts
- Use `@sequential`, `@login` tags

### Tags to Assign

- **Execution Mode:**
  - `@sequential` - All tests (require sequential execution)
  - `@login` - All tests (require login)
- **Test Type:**
  - `@critical` - Critical path tests
  - `@smoke` - Smoke tests
  - `@happy-path` - Happy path flow tests
  - `@ad-creation` - Ad creation tests

## File Structure

```
features/ads/
├── create-html-ad-complete-happy-path.feature    # Complete happy path scenario

step-definitions/ads/
├── html-ad-creation.steps.ts                     # Existing step definitions (to be extended)

actions/ads/
├── html-ad-creation.actions.ts                   # Existing actions (to be extended)

pages/ads/
├── CreateHTMLAdPage.ts                           # Existing page object (to be extended)
```

## Next Steps

1. **Browser Exploration** (MUST DO FIRST):
   - Run test in headed mode to discover:
     - Ad name field location and selector
     - Save Ad button location and selector
     - Success message/popup location and selector
     - Any additional required fields

2. **Extend Page Object** (`CreateHTMLAdPage.ts`):
   - Add methods for:
     - Filling ad name
     - Attaching labels
     - Clicking Save Ad button
     - Verifying success message

3. **Extend Actions** (`html-ad-creation.actions.ts`):
   - Add action methods for:
     - Completing ad configuration
     - Saving the ad
     - Verifying ad creation success

4. **Extend Step Definitions** (`html-ad-creation.steps.ts`):
   - Add step definitions for:
     - Filling ad name
     - Attaching labels
     - Saving the ad
     - Verifying success

5. **Create Feature File** (`create-html-ad-complete-happy-path.feature`):
   - Create feature file with complete happy path scenario
   - Use Scenario Outline for parameterized testing

6. **Run and Validate**:
   - Run test in headed mode
   - Verify all steps execute correctly
   - Fix any issues discovered

## Important Notes

### Draft Modal Handling

- **Conditional Appearance**: Draft modal appears sometimes when clicking "Create new Ad" button
- **Depends on Existing Draft**: Modal appears only if there's an existing draft advertisement
- **Modal Content**:
  - Title: "Advertisement Draft" or "A draft of your new advertisement"
  - Message: Indicates there's a draft that needs to be handled
- **Action Required**:
  - Click "Discard Draft" button to proceed with new ad creation
  - If modal does not appear, continue normally
- **Implementation**: Handle conditionally - check if modal exists, if yes then click "Discard Draft" button

### File Size Warning Handling

- **Conditional Appearance**: File size warning appears ONLY when uploaded Creative Master exceeds 400KB
- **Depends on Master File**: Warning appearance depends on the specific master file size being uploaded
- **Dismissal Method**:
  - **Can click anywhere on screen** to dismiss the warning (not just OK button)
  - Clicking anywhere on the modal or page will close the warning
  - OK button is available but not required - clicking anywhere works
- **Implementation**: Handle conditionally - check if warning exists, if yes then click anywhere to dismiss

## Known Gaps

- **Ad Name Field**: Need to discover exact location and selector
- **Save Ad Button**: Need to discover exact location and selector
- **Success Message**: Need to discover format and location
- **Additional Required Fields**: Need to discover if any other fields are required

## References

- UYOA Display Template Workflow: `platform-knowledge/workflows/uyoa-display-template-workflow.md`
- UYOA Banner Ad Creation UI: `platform-knowledge/ui-patterns/uyoa-banner-ad-creation-ui.md`
- HTML Ad Creation Test Plan: `test-plans/ads/test-plan-html-ad-creation-dynamic-assets.md`

Last Updated: 2025-01-XX
