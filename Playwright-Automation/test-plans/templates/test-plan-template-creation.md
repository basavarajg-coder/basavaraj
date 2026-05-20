# Test Plan: Template Creation

## Test Type

**UI Tests** - Tests will be placed in `features/templates/` folder

## Feature Name

**Template Creation**

## Overview

This test plan covers comprehensive testing of template creation functionality in Template Account. Templates are created using existing ads and are used by Davinci Account for campaign creation.

**Key Flow:**

1. Search for an ad (by name)
2. Select the ad from search results
3. Create a template using that selected ad
4. Configure template details
5. Save the template

## Preconditions / Test Data

### Environment Configuration

**CRITICAL:** Tests are designed to run across ALL environments (qa1, qa2, qa3, qa4, qa5, etc.)

- **Environment:** Determined by `TEST_ENV` environment variable (defaults to `qa3`)
- **Base URL:** Use `loadEnvironmentConfig(envName).baseUrl` from `src/framework/env-loader.ts`
- **Credentials:** From `config/environments/<env>.ts`
  - Username: Use `envConfig.credentials.username`
  - Password: Use `envConfig.credentials.password`
- **Template Account ID:** Use `envConfig.templateAccountId` from environment config
- **Organization:** Each environment has multiple organizations (retailers) with vanity URLs
  - Example QA5 organizations:
    - `https://abhishekqa5-retailer-alw8390.app.qa5.jivox.com`
    - `https://vivekkumar-jrf1890.app.qa5.jivox.com`
  - Each organization acts as a separate application instance

**Environment Selection:**

- Set `TEST_ENV` environment variable: `TEST_ENV=qa5 npm run test:cucumber`
- Defaults to `qa3` if not specified
- Tests automatically use environment-specific configuration

### Test Data Requirements

**CRITICAL:** Test data is environment-specific and organization-specific.

**Test Data Source:** `config/test-data/template-creation.ts`

**Loading Test Data:**

```typescript
import {
  getTemplateCreationTestData,
  generateUniqueTemplateName,
} from "config/test-data/template-creation";

// Get test data for current environment
const testData = getTemplateCreationTestData();

// Get test data for specific environment and organization
const testData = getTemplateCreationTestData("qa5", "vivekkumar-jrf1890");

// Generate unique template name
const templateName = generateUniqueTemplateName(testData.templateNamePrefix);
```

**Test Data Structure:**

- **Ad Name:** Ad must exist in Template Account before template creation
  - Environment-specific: Each environment has its own ad names
  - Organization-specific: Each organization can have its own ad names
  - Example QA3: "Havas | RPF | ProductURL | ByVivek"
  - Example QA5: Organization-specific ads
  - Ad should be created and saved successfully
  - Ad should be visible in Ads list
- **Product Selection Method:** Method to select for template creation
  - Options: "Fixed Product Selection", "Dynamic Product Selection"
  - Stored per environment in test data
- **Template Name:** Unique template name for each test
  - Generated with timestamp: `generateUniqueTemplateName(prefix)`
  - Prefix is environment-specific (e.g., "QA3 Template", "QA5 Template")
  - Example: "QA3 Template 2025-12-26T10-30-45"
- **Ad with Different Asset Source Mappings:** Ad that has different asset source mappings across ad units (for validation testing)
  - Environment-specific: Each environment has its own ad for this scenario
  - Ad should have multiple ad units with inconsistent asset source mappings
  - Used for testing asset source mapping validation error
- **Template Description:** Optional description text
  - Environment-specific description
- **Ad Format:** Ad format value (e.g., "Banner")
  - Pre-filled in Template Details accordion (DISABLED field)
  - Verify value is present and correct
  - Stored in test data for verification
- **Ad Sizes:** Ad sizes value (e.g., "IAB Medium Rectangle (160x600)")
  - Pre-filled in Template Details accordion (DISABLED field)
  - Verify value is present and correct
  - Stored in test data for verification
- **Retailer:** Retailer selection (required dropdown)
  - Selected from dropdown options
  - Stored in test data per environment
- **Inventory Type:** Inventory Type selection (required dropdown)
  - Selected from dropdown options
  - Stored in test data per environment
- **Creative Style:** Creative Style selection (required dropdown)
  - Selected from dropdown options
  - Stored in test data per environment
- **Click-Through URL:** Click-through URL (required input)
  - User-entered URL
  - Stored in test data per environment
- **Template Category:** Template Category selection (optional dropdown)
  - Selected from dropdown options
  - Stored in test data per environment

**Environment-Specific Test Data:**

- **QA1:** Test data stored in `testDataByEnvironment.qa1`
- **QA2:** Test data stored in `testDataByEnvironment.qa2`
- **QA3:** Test data stored in `testDataByEnvironment.qa3`
- **QA4:** Test data stored in `testDataByEnvironment.qa4`
- **QA5:** Test data stored in `testDataByEnvironment.qa5` (with organization-specific data)

**Fallback Logic:**

1. Try organization-specific data (if orgId provided)
2. Fall back to environment default data
3. Fall back to qa3 default data
4. Fall back to hardcoded defaults

**Adding Test Data for New Environments:**

1. Add environment object to `testDataByEnvironment` in `config/test-data/template-creation.ts`
2. Provide ad names that exist in that environment
3. Provide organization-specific data if needed
4. Update Examples tables in feature files to use dynamic test data

### Session Management

- **CRITICAL:** Platform uses server-side session storage
- Same credentials CANNOT be used from multiple browsers simultaneously
- Tests with login MUST run sequentially (`@sequential`, `@login` tags)
- Use primary `credentials` from environment config (NOT credentialsPool) for sequential tests

## Cross-Feature Impact Analysis

### Features Affected by Template Creation

1. **Davinci Account Campaign Creation:**
   - Templates created in Template Account become available in Davinci Account
   - Davinci Account uses templates when creating campaigns
   - **Verification Scenario:** Verify template appears in Davinci Account template selection dropdown

2. **Ads Management:**
   - Template creation depends on existing ads
   - Ads must be created before templates can be created
   - **Verification Scenario:** Verify ad selection works correctly in template creation form

3. **Asset Sources (Feeds):**
   - Templates may use asset sources configured in Template Account
   - Product Asset Source is auto-generated for UYOA templates
   - Product/Offer feeds are used for RPF and Hybrid templates
   - **Verification Scenario:** Verify asset source information displays correctly in template creation form

### Verification Scenarios for Affected Features

**Scenario:** Verify Template Appears in Davinci Account After Creation

- **Purpose:** Ensure templates created in Template Account are available for use in Davinci Account
- **Steps:**
  1. Create template in Template Account
  2. Navigate to Davinci Account
  3. Navigate to campaign creation
  4. Verify template appears in template selection dropdown
- **Tags:** `@verification`, `@cross-feature`, `@davinci-account`

**Scenario:** Verify Ad Selection Works Correctly in Template Creation

- **Purpose:** Ensure ads created in Template Account are available for template creation
- **Steps:**
  1. Create ad in Template Account
  2. Navigate to template creation page
  3. Search for created ad
  4. Verify ad appears in search results
  5. Select ad
  6. Verify ad is selected correctly
- **Tags:** `@verification`, `@cross-feature`, `@ads`

## Test Scenarios

### 1. Happy Path: Create Template from Ad (Parameterized)

**Scenario Outline:** User should be able to create a template by searching for an ad, selecting it, and configuring template details

**Purpose:** Test template creation with different ads, product selection methods, and template names (parameterized for easy extension)

**Steps:**

1. Given I navigate to Template Account
2. And I navigate to Templates page
3. When I click "Create DaVinci Commerce Template" button
4. Then Template Configuration accordion should be open by default
5. When I click on "Choose Ad" field
6. Then "Select Ad" modal should be displayed
7. When I enter ad name "<Ad Name>" in "Search Ads" input field
8. And ad "<Ad Name>" appears in search results table
9. And I click radio button next to ad "<Ad Name>"
10. When I click "Ok" button in "Select Ad" modal
11. And I handle "Change Template Ad" warning dialog if it appears
12. And selected ad name "<Ad Name>" should appear in "Choose Ad" field
13. And "Review Source of Product Information" field should be visible and disabled
14. And "Choose Product Selection Method" field should show "Fixed Product Selection" as default
15. When I select Product Selection Method "<Product Selection Method>"
16. And I click "Update" button in Template Configuration section
17. Then "Product Selection Method" confirmation modal should appear
18. And modal message should show selected method "<Product Selection Method>"
19. When I click "Proceed" button in confirmation modal
20. And Template Details accordion should open automatically
21. And Template Details accordion should be expanded
22. And "Selected Ad(s)" field should be disabled and show selected ad name
23. And "Ad Format" field should be disabled and show "<Ad Format>"
24. And "Ad Sizes" field should be disabled and show "<Ad Sizes>"
25. When I enter Template Name "<Template Name>" in Template Details section
26. And I select Template Category "<Template Category>"
27. And I select Retailer "<Retailer>"
28. And I select Inventory Type "<Inventory Type>"
29. And I select Creative Style "<Creative Style>"
30. And I enter Click-Through URL "<Click-Through URL>"
31. And I enter Template Description "<Template Description>"
32. And I click "Update" button in Template Details section
33. Then "Review Template Attributes" accordion should open automatically
34. And "Save Template" button should become enabled
35. When I click "Save Template" button
36. Then I should be redirected to Templates list page
37. And created template "<Template Name>" should appear in templates list

**Expected Result:**

- Template is created successfully
- User is redirected to Templates list page
- Created template appears in templates list
- Template can be used in Davinci Account

**Examples:**

**CRITICAL:** Examples are loaded dynamically from environment-specific test data.

**Implementation Approach:**

- Examples table is populated from `config/test-data/template-creation.ts`
- Test data is loaded based on current environment (`TEST_ENV`)
- Multiple examples can be defined per environment (example1, example2, example3, etc.)
- Template names are generated with timestamps for uniqueness
- Ad names are environment-specific (ads that exist in that environment)

**Example Structure (Dynamic):**

```typescript
// In step definitions or action files:
import {
  getTemplateCreationTestData,
  getAllTemplateCreationTestData,
  generateUniqueTemplateName,
} from "config/test-data/template-creation";

// Get all examples for current environment
const allExamples = getAllTemplateCreationTestData();

// Or get specific example
const testData = getTemplateCreationTestData(undefined, "example1");
const templateName = generateUniqueTemplateName(testData.templateNamePrefix);

// Use in test:
// Ad Name: testData.adName
// Product Selection Method: testData.productSelectionMethod
// Template Name: templateName
// Ad Format: testData.adFormat
// Ad Sizes: testData.adSizes
// Retailer: testData.retailer
// Inventory Type: testData.inventoryType
// Creative Style: testData.creativeStyle
// Click-Through URL: testData.clickThroughUrl
// Template Category: testData.templateCategory
```

**Examples Table Structure (Dynamic - populated from test data):**

Each environment can have multiple examples (example1, example2, etc.) which are used as Examples in the feature file.

**Note:**

- This scenario is designed to work across all environments
- Test data is automatically loaded based on current environment
- Multiple examples can be added per environment (example1, example2, example3, etc.)
- To add more examples, add new objects to `testDataByEnvironment.<env>` in `config/test-data/template-creation.ts`
- Example keys should be descriptive (example1, example2, or organization-specific names)
- No code changes needed when adding new examples - just add test data objects

**Tags:** `@sequential`, `@login`, `@templates`, `@critical`, `@smoke`, `@happy-path`, `@parameterized`

### 2. Search for Ad by Name in Select Ad Modal

**Scenario:** User should be able to search for an ad by name in "Select Ad" modal

**Steps:**

1. Navigate to Template Account Templates page
2. Click "Create DaVinci Commerce Template" button
3. Click on "Select Ad" field (opens "Select Ad" modal)
4. Verify "Select Ad" modal is displayed
5. Verify modal title "Select Ad" is visible
6. Verify "Search Ads" input field is visible in modal
7. Verify "Display 10 Ads" dropdown is visible in modal
8. Verify ad list table is visible with columns: Ad Name, Date Created, Date Modified
9. Enter ad name in "Search Ads" input field
10. Verify search filters the ad list table
11. Verify matching ads are displayed in table
12. Verify ad name, Date Created, and Date Modified are shown for each ad
13. Verify pagination updates based on search results (if applicable)

**Expected Result:**

- "Select Ad" modal opens when clicking "Select Ad" field
- Modal displays all required UI elements
- Search field filters ads in real-time
- Matching ads are displayed correctly in table
- Ad details (name, dates) are shown in table
- Pagination works correctly with search results

**Tags:** `@sequential`, `@login`, `@templates`, `@ui`, `@search`, `@modal`

### 3. Select Ad from Select Ad Modal

**Scenario:** User should be able to select an ad from "Select Ad" modal using radio button

**Steps:**

1. Navigate to template creation page
2. Click on "Select Ad" field (opens "Select Ad" modal)
3. Search for an ad by name in "Search Ads" field (optional)
4. Verify ad appears in ad list table
5. Click radio button next to desired ad in the table
6. Verify radio button is selected (purple filled circle)
7. Click "Ok" button in modal (or close modal)
8. **Conditionally handle "Change Template Ad" warning dialog** (if appears - depends on whether ad was previously selected)
   - If warning dialog appears: Verify warning message is displayed
   - If warning dialog appears: Click "Ok" button to confirm
   - If warning dialog does not appear: Continue normally
9. Verify "Select Ad" modal closes
10. Verify selected ad name appears in "Select Ad" field on template creation page
11. Verify ad details are displayed (if shown)

**Expected Result:**

- Radio button selection works correctly
- Selected ad is visually indicated (purple filled radio button)
- Modal closes after selection
- Selected ad name appears in "Select Ad" field
- Warning dialog appears when changing ad selection (if applicable)
- Ad selection is confirmed correctly

**Tags:** `@sequential`, `@login`, `@templates`, `@ui`, `@selection`, `@modal`

### 4. Template Creation with Required Fields Only

**Scenario:** User should be able to create template with only required fields filled

**Steps:**

1. Navigate to template creation page
2. Click on "Choose Ad" field and select an ad
3. Select Product Selection Method
4. Click "Update" button in Template Configuration section
5. Click "Proceed" in confirmation modal
6. Verify Template Details accordion opens
7. Enter Template Name (required)
8. Select Template Category (required)
9. Select Retailer (required)
10. Select Inventory Type (required)
11. Select Creative Style (required)
12. Enter Click-Through URL (required)
13. Click "Update" button in Template Details section
14. Verify "Review Template Attributes" accordion opens
15. Click "Save Template" button
16. Verify redirect to Templates list page
17. Verify created template appears in templates list

**Expected Result:**

- Template is created with only required fields
- Optional fields (like description) are not required
- User is redirected to Templates list
- Template appears in templates list

**Tags:** `@sequential`, `@login`, `@templates`, `@validation`

### 5. Template Creation with All Fields

**Scenario:** User should be able to create template with all fields filled

**Steps:**

1. Navigate to template creation page
2. Click on "Choose Ad" field and select an ad
3. Select Product Selection Method
4. Click "Update" button in Template Configuration section
5. Click "Proceed" in confirmation modal
6. Verify Template Details accordion opens
7. Enter Template Name
8. Select Template Category
9. Select Retailer
10. Select Inventory Type
11. Select Creative Style
12. Enter Click-Through URL
13. Enter Template Description (optional)
14. Click "Update" button in Template Details section
15. Verify "Review Template Attributes" accordion opens
16. Click "Save Template" button
17. Verify redirect to Templates list page
18. Verify created template appears in templates list
19. Verify all entered information is saved correctly

**Expected Result:**

- Template is created with all fields filled
- All information is saved correctly
- Template details match entered information
- User is redirected to Templates list
- Template appears in templates list

**Tags:** `@sequential`, `@login`, `@templates`, `@validation`

### 6. Validation: Ad Selection Required

**Scenario:** User should see validation error if ad is not selected

**Steps:**

1. Navigate to template creation page
2. Do NOT select an ad (leave "Choose Ad" field empty)
3. Select Product Selection Method
4. Click "Update" button in Template Configuration section
5. Verify validation error message appears
6. Verify error message indicates ad selection is required
7. Verify form is not submitted
8. Verify Template Details accordion does not open

**Expected Result:**

- Validation error appears when ad is not selected
- Error message clearly indicates ad selection is required
- Form submission is prevented
- Template Details accordion does not open until ad is selected

**Tags:** `@sequential`, `@login`, `@templates`, `@validation`, `@negative`

### 7. Validation: Template Name Required

**Scenario:** User should see validation error if template name is not entered

**Steps:**

1. Navigate to template creation page
2. Click on "Choose Ad" field and select an ad
3. Select Product Selection Method
4. Click "Update" button and confirm modal
5. Verify Template Details accordion opens
6. Do NOT enter Template Name
7. Fill other required fields (Template Category, Retailer, Inventory Type, Creative Style, Click-Through URL)
8. Click "Update" button in Template Details section
9. Verify red error banner appears at the top of the form
10. Verify error banner contains warning icon (triangle with exclamation mark)
11. Verify error message text: "Please provide Template Name"
12. Verify error banner has "X" button to dismiss
13. Verify form is not submitted
14. Verify "Review Template Attributes" accordion does not open
15. Click "X" button on error banner
16. Verify error banner is dismissed
17. Enter Template Name
18. Click "Update" button again
19. Verify error banner does not appear
20. Verify "Review Template Attributes" accordion opens

**Expected Result:**

- Red error banner appears at top when template name is empty
- Error message clearly states: "Please provide Template Name"
- Error banner can be dismissed with X button
- Form submission is prevented
- Review Template Attributes accordion does not open until template name is entered
- After fixing error, Update button works correctly

**Tags:** `@sequential`, `@login`, `@templates`, `@validation`, `@negative`, `@error-banner`

### 8. Validation: Product Selection Method Required

**Scenario:** User should see validation error if product selection method is not selected

**Steps:**

1. Navigate to template creation page
2. Click on "Choose Ad" field and select an ad
3. Do NOT select Product Selection Method
4. Click "Update" button in Template Configuration section
5. Verify validation error message appears
6. Verify error message indicates product selection method is required
7. Verify form is not submitted
8. Verify Template Details accordion does not open

**Expected Result:**

- Validation error appears when product selection method is not selected
- Error message clearly indicates product selection method is required
- Form submission is prevented
- Template Details accordion does not open until product selection method is selected

**Tags:** `@sequential`, `@login`, `@templates`, `@validation`, `@negative`

### 9. Search: Ad Not Found

**Scenario:** User should see appropriate message when searched ad does not exist

**Steps:**

1. Navigate to template creation page
2. Click on "Choose Ad" field (opens "Select Ad" modal)
3. Enter non-existent ad name in "Search Ads" field
4. Verify "No results found" or similar message appears
5. Verify no ads are displayed in search results table
6. Verify user can still search for other ads
7. Verify user can close modal and try again

**Expected Result:**

- Appropriate message appears when ad is not found
- No ads are displayed in table
- User can continue searching
- Modal can be closed

**Tags:** `@sequential`, `@login`, `@templates`, `@search`, `@negative`, `@modal`

### 10. Search: Multiple Ads with Same Name

**Scenario:** User should be able to distinguish between multiple ads with similar names

**Steps:**

1. Navigate to template creation page
2. Click on "Choose Ad" field (opens "Select Ad" modal)
3. Enter ad name that matches multiple ads in "Search Ads" field
4. Verify all matching ads appear in search results table
5. Verify ad details (Date Created, Date Modified) are shown to distinguish them
6. Click radio button next to one of the matching ads
7. Click "Ok" button in modal
8. Verify correct ad is selected and appears in "Choose Ad" field

**Expected Result:**

- All matching ads appear in search results table
- Ad details (dates) help distinguish between similar ads
- Correct ad can be selected
- Selected ad name appears in "Choose Ad" field

**Tags:** `@sequential`, `@login`, `@templates`, `@search`, `@edge-case`, `@modal`

### 11. Search: Empty Ad List

**Scenario:** User should see appropriate message when no ads exist

**Steps:**

1. Navigate to template creation page (in account with no ads)
2. Click on "Choose Ad" field (opens "Select Ad" modal)
3. Verify "Select Ad" modal opens
4. Verify message indicating no ads available (if applicable)
5. Verify ad list table is empty or shows "No ads found" message
6. Verify user cannot proceed without ads
7. Verify "Ok" button is disabled or modal cannot be closed without selecting an ad

**Expected Result:**

- Appropriate message appears when no ads exist
- User cannot create template without ads
- Clear indication that ads must be created first
- Modal behavior reflects empty ad list

**Tags:** `@sequential`, `@login`, `@templates`, `@edge-case`, `@negative`, `@modal`

### 12. Cancel Template Creation

**Scenario:** User should be able to cancel template creation and return to templates list

**Steps:**

1. Navigate to template creation page
2. Fill some form fields (ad selection, product selection method, template name, etc.)
3. Click "Cancel" button
4. Verify confirmation dialog appears (if applicable)
5. Confirm cancellation (if dialog appears)
6. Verify redirect to Templates list page
7. Verify no template was created
8. Verify form data is not saved

**Expected Result:**

- Cancel button works correctly
- User is redirected to Templates list
- No template is created
- Form data is discarded

**Tags:** `@sequential`, `@login`, `@templates`, `@ui`, `@cancel`

### 13. Product Selection Method Options

**Scenario:** User should see all available product selection method options

**Steps:**

1. Navigate to template creation page
2. Verify Template Configuration accordion is open
3. Verify "Choose Product Selection Method" field is visible
4. Verify "Fixed Product Selection" is selected by default (grey background)
5. Verify "Fixed Product Selection" description is displayed: "Products can be selected manually in the DaVinci activation process."
6. Verify "Dynamic Product Selection" option is visible
7. Verify "Dynamic Product Selection" description is displayed: "Logic can be defined to automatically populate products based on data points. Please note this will need to be configured via the DecisionGraph under Edit Campaign."
8. Click on "Dynamic Product Selection" option
9. Verify option is selected (purple/magenta highlight)
10. Verify "Fixed Product Selection" is deselected

**Expected Result:**

- Both product selection method options are displayed
- "Fixed Product Selection" is selected by default
- Options are selectable
- Descriptions are displayed for each option
- Selected option is visually indicated

**Tags:** `@sequential`, `@login`, `@templates`, `@ui`, `@dropdown`

### 14. Product Information Source Display - Disabled Field

**Scenario:** User should see product information source field is disabled (read-only)

**Steps:**

1. Navigate to template creation page
2. Verify Template Configuration accordion is open
3. Verify "Review Source of Product Information" field is visible
4. Verify field is DISABLED (read-only, cannot be edited)
5. Verify field is not clickable/editable
6. Verify field cannot be focused or modified
7. Note: Field displays product information source but values are not verified (may vary)

**Expected Result:**

- "Review Source of Product Information" field is visible
- Field is DISABLED (read-only)
- Field cannot be edited or modified
- Field displays product information source (values not verified)

**Tags:** `@sequential`, `@login`, `@templates`, `@ui`, `@information`, `@disabled-field`

### 25. Choose Ad Field Opens Select Ad Modal

**Scenario:** User should be able to click "Choose Ad" field to open Select Ad modal

**Steps:**

1. Navigate to template creation page
2. Verify Template Configuration accordion is open by default
3. Verify "Choose Ad" field is visible
4. Click on "Choose Ad" field
5. Verify "Select Ad" modal opens
6. Verify modal displays ad list table
7. Verify user can search and select an ad
8. Note: Default ad selection is not verified (default ad can change)

**Expected Result:**

- Template Configuration accordion is open by default
- "Choose Ad" field is clickable
- Clicking field opens "Select Ad" modal
- User can select an ad from modal

**Tags:** `@sequential`, `@login`, `@templates`, `@ui`, `@modal`

### 26. Product Selection Method Confirmation Modal

**Scenario:** User should see confirmation modal when clicking Update button in Template Configuration

**Steps:**

1. Navigate to template creation page
2. Verify Template Configuration accordion is open
3. Click on "Choose Ad" field and select an ad
4. Select Product Selection Method (e.g., "Fixed Product Selection" or "Dynamic Product Selection")
5. Click "Update" button in Template Configuration section
6. Verify "Product Selection Method" confirmation modal appears
7. Verify modal title is "Product Selection Method"
8. Verify info icon (lowercase 'i' in circle) is visible
9. Verify confirmation message is displayed: "The product selection method of this template will be **<Selected Method>**. Click on Proceed to confirm."
10. Verify selected method name is bolded in message
11. Verify "Cancel" button (black) is visible
12. Verify "Proceed" button (purple) is visible
13. Click "Proceed" button
14. Verify modal closes
15. Verify Template Details accordion opens automatically

**Expected Result:**

- Modal appears when clicking Update button
- Modal shows correct confirmation message with selected method
- Selected method is bolded in message
- Clicking Proceed closes modal and opens Template Details accordion
- Template Details accordion opens automatically after confirmation

**Tags:** `@sequential`, `@login`, `@templates`, `@ui`, `@modal`, `@confirmation-dialog`

### 27. Product Selection Method Confirmation Modal - Cancel

**Scenario:** User should be able to cancel Product Selection Method confirmation

**Steps:**

1. Navigate to template creation page
2. Verify Template Configuration accordion is open
3. Select Product Selection Method
4. Click "Update" button
5. Verify "Product Selection Method" confirmation modal appears
6. Click "Cancel" button (or close button X)
7. Verify modal closes
8. Verify Template Details accordion remains closed
9. Verify Template Configuration section remains open
10. Verify user can modify selection and try again

**Expected Result:**

- Modal closes when clicking Cancel
- Template Details accordion does not open
- User can modify Product Selection Method and try again
- Template Configuration section remains accessible

**Tags:** `@sequential`, `@login`, `@templates`, `@ui`, `@modal`, `@cancel`

### 28. Template Details Accordion Opens After Update

**Scenario:** Template Details accordion should open automatically after confirming Product Selection Method

**Steps:**

1. Navigate to template creation page
2. Verify Template Configuration accordion is open
3. Verify Template Details accordion is closed (collapsed)
4. Select Product Selection Method
5. Click "Update" button in Template Configuration section
6. Click "Proceed" in confirmation modal
7. Verify Template Details accordion opens automatically
8. Verify Template Details section is expanded
9. Verify Template Configuration section remains open
10. Verify pre-filled disabled fields are visible (Selected Ad(s), Ad Format, Ad Sizes)
11. Verify user can now fill Template Details fields

**Expected Result:**

- Template Details accordion opens automatically after Update confirmation
- Template Details section is expanded
- Template Configuration section remains open
- Pre-filled disabled fields are visible and show correct values
- User can proceed to fill template details

**Tags:** `@sequential`, `@login`, `@templates`, `@ui`, `@accordion`

### 30. Template Details - Pre-filled Disabled Fields Verification

**Scenario:** User should see pre-filled disabled fields in Template Details accordion with correct values

**Steps:**

1. Navigate to template creation page
2. Complete Template Configuration (select ad, product selection method)
3. Click "Update" button and confirm Product Selection Method modal
4. Verify Template Details accordion opens
5. Verify "Selected Ad(s)" field is visible and DISABLED (read-only)
6. Verify selected ad name is displayed correctly
7. Verify "Ad Format" field is visible and DISABLED (read-only)
8. Verify ad format value is displayed correctly (e.g., "Banner")
9. Verify "Ad Sizes" field is visible and DISABLED (read-only)
10. Verify ad sizes value is displayed correctly (e.g., "IAB Medium Rectangle (160x600)")
11. Verify all three fields cannot be edited or focused

**Expected Result:**

- Pre-filled disabled fields are visible
- Fields show correct values from selected ad
- Fields are DISABLED (read-only, cannot be edited)
- Values match test data expectations

**Tags:** `@sequential`, `@login`, `@templates`, `@ui`, `@disabled-field`, `@verification`

### 31. Template Details - Fill All Required Fields

**Scenario:** User should be able to fill all required fields in Template Details accordion

**Steps:**

1. Navigate to template creation page
2. Complete Template Configuration (select ad, product selection method)
3. Click "Update" button and confirm modal
4. Verify Template Details accordion is open
5. Enter Template Name (required)
6. Select Template Category from dropdown (required)
7. Select Retailer from dropdown (required)
8. Select Inventory Type from dropdown (required)
9. Select Creative Style from dropdown (required)
10. Enter Click-Through URL (required)
11. Enter Template Description (optional)
12. Verify all required fields are filled correctly
13. Verify required fields are marked with asterisk (\*)

**Expected Result:**

- All required fields can be filled
- Required fields are marked with asterisk (\*)
- Template Category is required (not optional)
- Optional fields (like description) can be left empty
- Dropdown selections work correctly
- Input fields accept text/URL values

**Tags:** `@sequential`, `@login`, `@templates`, `@ui`, `@form-filling`

### 32. Review Template Attributes Accordion Opens After Update

**Scenario:** Review Template Attributes accordion should open automatically after clicking Update in Template Details

**Steps:**

1. Navigate to template creation page
2. Complete Template Configuration
3. Fill Template Details (all required fields)
4. Click "Update" button in Template Details section
5. Verify "Review Template Attributes" accordion opens automatically
6. Verify Template Configuration and Template Details sections remain open
7. Verify "Save Template" button is enabled (after all required fields filled)

**Expected Result:**

- Review Template Attributes accordion opens automatically
- All previous sections remain open
- Save Template button is enabled (ready to save)

**Tags:** `@sequential`, `@login`, `@templates`, `@ui`, `@accordion`, `@review`

### 33. Save Template Button Enabled After All Required Fields Filled

**Scenario:** Save Template button should be enabled after all required fields are filled

**Steps:**

1. Navigate to template creation page
2. Complete Template Configuration
3. Fill Template Details (all required fields: Template Name, Template Category, Retailer, Inventory Type, Creative Style, Click-Through URL)
4. Click "Update" button in Template Details section
5. Verify "Review Template Attributes" accordion opens
6. Verify "Save Template" button is enabled
7. Verify button is clickable
8. Click "Save Template" button
9. Verify redirect to Templates list page
10. Verify created template appears in templates list

**Expected Result:**

- Save Template button is enabled after all required fields are filled
- Button is clickable when enabled
- Clicking Save redirects to Templates list
- Template appears in templates list

**Tags:** `@sequential`, `@login`, `@templates`, `@ui`, `@button-state`, `@validation`

### 29. Save Template Button Disabled Until All Required Fields Filled

**Scenario:** Save Template button should be disabled until all required details are filled

**Steps:**

1. Navigate to template creation page
2. Verify Template Configuration accordion is open
3. Verify Template Details accordion is closed
4. Verify "Save Template" button is disabled (greyed out)
5. Fill Template Configuration (ad selection, product selection method)
6. Click "Update" button
7. Click "Proceed" in confirmation modal
8. Verify Template Details accordion opens
9. Verify "Save Template" button is still disabled
10. Enter Template Name (required)
11. Verify "Save Template" button is still disabled
12. Select Template Category (required)
13. Select Retailer (required)
14. Select Inventory Type (required)
15. Select Creative Style (required)
16. Enter Click-Through URL (required)
17. Verify "Save Template" button becomes enabled
18. Verify button is clickable

**Expected Result:**

- Save Template button is disabled initially
- Button remains disabled until Template Details accordion opens
- Button becomes enabled only after ALL required fields are filled
- Button is clickable when enabled

**Tags:** `@sequential`, `@login`, `@templates`, `@ui`, `@validation`, `@button-state`

### 15. Template Name Validation: Special Characters

**Scenario:** User should see validation for template name with special characters

**Steps:**

1. Navigate to template creation page
2. Click on "Choose Ad" field and select an ad
3. Select Product Selection Method
4. Click "Update" button and confirm modal
5. Verify Template Details accordion opens
6. Enter template name with special characters (e.g., "Test@Template#1")
7. Fill other required fields
8. Click "Update" button in Template Details section
9. Verify validation (accept or reject based on platform rules)
10. Verify appropriate message appears (if validation fails)

**Expected Result:**

- Template name validation works correctly
- Appropriate message appears for invalid characters (if validation fails)
- Form submission follows platform rules

**Tags:** `@sequential`, `@login`, `@templates`, `@validation`, `@edge-case`

### 16. Template Name Validation: Maximum Length

**Scenario:** User should see validation for template name exceeding maximum length

**Steps:**

1. Navigate to template creation page
2. Click on "Choose Ad" field and select an ad
3. Select Product Selection Method
4. Click "Update" button and confirm modal
5. Verify Template Details accordion opens
6. Enter template name exceeding maximum length (e.g., 256+ characters)
7. Verify character count indicator (if present)
8. Fill other required fields
9. Click "Update" button in Template Details section
10. Verify validation error appears
11. Verify error message indicates maximum length exceeded

**Expected Result:**

- Character count is tracked (if indicator present)
- Validation error appears for names exceeding maximum length
- Error message clearly indicates maximum length

**Tags:** `@sequential`, `@login`, `@templates`, `@validation`, `@edge-case`

### 17. Template Name Validation: Duplicate Name

**Scenario:** User should see validation error when template name already exists

**Steps:**

1. Create a template with name "Test Template 1"
2. Navigate to template creation page again
3. Click on "Choose Ad" field and select an ad
4. Select Product Selection Method
5. Click "Update" button and confirm modal
6. Verify Template Details accordion opens
7. Enter template name "Test Template 1" (duplicate)
8. Fill other required fields
9. Click "Update" button in Template Details section
10. Click "Save Template" button
11. Verify validation error appears
12. Verify error message indicates duplicate name
13. Verify form submission is prevented

**Expected Result:**

- Validation error appears for duplicate template names
- Error message clearly indicates duplicate name
- Form submission is prevented
- User can correct template name and retry

**Tags:** `@sequential`, `@login`, `@templates`, `@validation`, `@negative`

### 20. Validation: Asset Source Mapping Different Across Ad Units

**Scenario:** User should see validation error when selected ad has different asset source mappings across ad units

**Steps:**

1. Navigate to template creation page
2. Click on "Choose Ad" field and search for an ad that has different asset source mappings across ad units
3. Select the ad from search results
4. Verify ad is selected
5. Select Product Selection Method
6. Click "Update" button and confirm modal
7. Verify Template Details accordion opens
8. Fill all required fields (Template Name, Template Category, Retailer, Inventory Type, Creative Style, Click-Through URL)
9. Click "Update" button in Template Details section
10. Verify "Review Template Attributes" accordion opens
11. Click "Save Template" button
12. Verify error message appears
13. Verify error message text: "The asset source mapping is different among the ad units present within the selected ad. Please map the same asset sources across all ad units."
14. Click Ok button on error dialog
15. Verify user is routed back to Template Configuration tab
16. Verify form fields are still populated (ad selection, template name, etc.)
17. Verify user can correct the issue or select a different ad

**Expected Result:**

- Error message appears when ad has different asset source mappings across ad units
- Error message clearly indicates the issue
- Clicking Ok routes user back to Template Configuration tab
- Form state is preserved (user can correct issue)
- User cannot proceed until asset source mappings are consistent

**Tags:** `@sequential`, `@login`, `@templates`, `@validation`, `@negative`, `@asset-source-mapping`

### 18. Verify Template in Templates List

**Scenario:** Created template should appear in templates list with correct details

**Steps:**

1. Create a template with known name and details (complete full template creation flow)
2. Verify redirect to Templates list page after Save Template
3. Verify URL pattern: `/apps/accounts/<account_id>/templates`
4. Verify "DaVinci Templates" tab is selected (default)
5. Verify templates table is visible
6. Verify table columns are displayed: Template Name, Product Selection Method, Date Created, Date Modified, Status, Action
7. Search for created template by name in search bar (if needed)
8. Verify template appears in table rows
9. Verify template name is displayed correctly (matches created template name)
10. Verify Product Selection Method is displayed correctly (e.g., "Fixed" in blue label)
11. Verify Date Created is displayed (format: "Dec 17 2025 10:44")
12. Verify Date Modified is displayed (format: "Dec 17 2025 10:44")
13. Verify Status is displayed (e.g., "Ready for DaVinci" in green label)
14. Verify Action icons are visible (edit, copy, view, delete, duplicate)
15. Verify template details match creation details

**Expected Result:**

- User is redirected to Templates list page after Save Template
- Template appears in templates table
- Template name matches created template name
- Product Selection Method matches selected method
- Date Created and Date Modified show current date/time
- Status shows appropriate status (e.g., "Ready for DaVinci")
- Action icons are visible and clickable
- Template information matches creation details

**Tags:** `@sequential`, `@login`, `@templates`, `@verification`, `@list`

### 19. Verify Template Available in Davinci Account

**Scenario:** Created template should be available for use in Davinci Account

**Steps:**

1. Create a template in Template Account
2. Navigate to Davinci Account
3. Navigate to campaign creation (or template selection)
4. Verify template appears in template selection dropdown/list
5. Verify template name is displayed correctly
6. Verify template can be selected

**Expected Result:**

- Template appears in Davinci Account template selection
- Template name is displayed correctly
- Template can be selected for campaign creation

**Tags:** `@sequential`, `@login`, `@templates`, `@verification`, `@cross-feature`, `@davinci-account`

### 21. Change Template Ad Warning Dialog

**Scenario:** User should see warning dialog when changing ad selection after already selecting an ad

**Steps:**

1. Navigate to template creation page
2. Click on "Choose Ad" field (opens "Select Ad" modal)
3. Search for and select an ad (e.g., "Ad 1")
4. Verify ad is selected and modal closes
5. Verify selected ad name appears in "Choose Ad" field
6. Click on "Choose Ad" field again (opens modal again)
7. Search for and select a different ad (e.g., "Ad 2")
8. Click radio button next to different ad
9. Click Ok button in modal
10. Verify "Change Template Ad" warning dialog appears
11. Verify dialog title is "Change Template Ad"
12. Verify warning icon (yellow triangle with exclamation mark) is visible
13. Verify warning message text: "Configuration updated for the existing ad may be lost. Are you sure you want to change the ad for this template?"
14. Click Ok button on warning dialog
15. Verify warning dialog closes
16. Verify new ad is selected (new ad name appears in "Choose Ad" field)
17. Verify previous ad configuration is lost (if applicable)

**Expected Result:**

- Warning dialog appears when changing ad selection
- Warning message clearly indicates potential data loss
- Clicking Ok confirms ad change
- Clicking Cancel keeps previous ad selection
- New ad is selected after confirmation

**Tags:** `@sequential`, `@login`, `@templates`, `@ui`, `@warning-dialog`, `@modal`

### 22. Change Template Ad Warning Dialog - Cancel

**Scenario:** User should be able to cancel ad change when warning dialog appears

**Steps:**

1. Navigate to template creation page
2. Click on "Choose Ad" field (opens "Select Ad" modal)
3. Search for and select an ad (e.g., "Ad 1")
4. Verify ad is selected
5. Click on "Choose Ad" field again
6. Search for and select a different ad (e.g., "Ad 2")
7. Click radio button next to different ad
8. Click Ok button in modal
9. Verify "Change Template Ad" warning dialog appears
10. Click Cancel button on warning dialog
11. Verify warning dialog closes
12. Verify previous ad selection is maintained (original ad name still appears in "Choose Ad" field)
13. Verify ad change is cancelled

**Expected Result:**

- Warning dialog appears when changing ad selection
- Clicking Cancel keeps previous ad selection
- Previous ad configuration is preserved
- Ad change is cancelled

**Tags:** `@sequential`, `@login`, `@templates`, `@ui`, `@warning-dialog`, `@modal`, `@cancel`

### 23. Select Ad Modal Pagination

**Scenario:** User should be able to navigate through multiple pages of ads in Select Ad modal

**Steps:**

1. Navigate to template creation page
2. Click on "Choose Ad" field (opens "Select Ad" modal)
3. Verify modal displays "Showing 1 to 10 of X Ads" (where X > 10)
4. Verify pagination controls are visible (`< 1 2 3 ... N >`)
5. Click Next button (`>`) or page number 2
6. Verify page changes to show next set of ads
7. Verify pagination text updates (e.g., "Showing 11 to 20 of X Ads")
8. Click Previous button (`<`) or page number 1
9. Verify page changes back to first set of ads
10. Verify pagination text updates (e.g., "Showing 1 to 10 of X Ads")
11. Click on a different page number (e.g., page 3)
12. Verify page changes to show that page's ads
13. Verify pagination text updates correctly

**Expected Result:**

- Pagination controls work correctly
- Page navigation updates ad list
- Pagination text reflects current page range
- Ads are displayed correctly for each page

**Tags:** `@sequential`, `@login`, `@templates`, `@ui`, `@modal`, `@pagination`

### 24. Select Ad Modal Display Options

**Scenario:** User should be able to change number of ads displayed per page in Select Ad modal

**Steps:**

1. Navigate to template creation page
2. Click on "Choose Ad" field (opens "Select Ad" modal)
3. Verify "Display 10 Ads" dropdown is visible
4. Click on "Display 10 Ads" dropdown
5. Verify dropdown options are displayed (e.g., 10, 20, 50, 100)
6. Select a different option (e.g., "Display 20 Ads")
7. Verify number of ads displayed changes
8. Verify pagination updates based on new display count
9. Verify pagination text updates (e.g., "Showing 1 to 20 of X Ads")
10. Select another option (e.g., "Display 50 Ads")
11. Verify number of ads displayed changes again
12. Verify pagination updates accordingly

**Expected Result:**

- Display options dropdown works correctly
- Number of ads displayed changes based on selection
- Pagination updates based on display count
- Pagination text reflects current display count

**Tags:** `@sequential`, `@login`, `@templates`, `@ui`, `@modal`, `@dropdown`

### 40. Validation: Multiple Fields Empty - Shows First Empty Field Error

**Scenario:** When multiple required fields are empty, error banner should show error for first empty field (top to bottom)

**Steps:**

1. Navigate to template creation page
2. Click on "Choose Ad" field and select an ad
3. Select Product Selection Method
4. Click "Update" button and confirm modal
5. Verify Template Details accordion opens
6. Do NOT enter Template Name (first field)
7. Do NOT select Template Category (second field)
8. Fill other required fields (Retailer, Inventory Type, Creative Style, Click-Through URL)
9. Click "Update" button in Template Details section
10. Verify red error banner appears at the top of the form
11. Verify error message text: "Please provide Template Name" (first empty field)
12. Verify error message does NOT mention Template Category (second empty field)
13. Verify "Review Template Attributes" accordion does not open
14. Enter Template Name
15. Click "Update" button again
16. Verify red error banner appears again
17. Verify error message text: "Please select Template Category" (now first empty field)
18. Verify error message does NOT mention Template Name (now filled)
19. Select Template Category
20. Click "Update" button again
21. Verify error banner does not appear
22. Verify "Review Template Attributes" accordion opens

**Expected Result:**

- When multiple fields are empty, error shows for first empty field only
- Error message follows top-to-bottom field order
- After fixing first error, next empty field error appears
- Only one error message shown at a time
- User must fix errors sequentially (top to bottom)

**Tags:** `@sequential`, `@login`, `@templates`, `@validation`, `@negative`, `@error-banner`, `@multiple-errors`

### 41. Validation: Error Banner Dismissal

**Scenario:** User should be able to dismiss error banner by clicking X button

**Steps:**

1. Navigate to template creation page
2. Click on "Choose Ad" field and select an ad
3. Select Product Selection Method
4. Click "Update" button and confirm modal
5. Verify Template Details accordion opens
6. Do NOT enter Template Name
7. Fill other required fields
8. Click "Update" button in Template Details section
9. Verify red error banner appears
10. Verify error message: "Please provide Template Name"
11. Verify "X" button is visible on error banner
12. Click "X" button on error banner
13. Verify error banner is dismissed (disappears)
14. Verify form fields remain unchanged
15. Verify "Review Template Attributes" accordion still does not open
16. Enter Template Name
17. Click "Update" button again
18. Verify error banner does not appear
19. Verify "Review Template Attributes" accordion opens

**Expected Result:**

- Error banner can be dismissed with X button
- Dismissing banner does not fix validation issue
- Form state remains unchanged after dismissal
- User must still fix error before proceeding
- After fixing error, Update button works correctly

**Tags:** `@sequential`, `@login`, `@templates`, `@validation`, `@negative`, `@error-banner`, `@ui`

### 42. Validation: Error Banner Field-Specific Messages

**Scenario:** Error banner should show field-specific error messages for each required field

**Steps:**

1. Navigate to template creation page
2. Click on "Choose Ad" field and select an ad
3. Select Product Selection Method
4. Click "Update" button and confirm modal
5. Verify Template Details accordion opens
6. Test Template Name error:
   - Clear Template Name field
   - Fill all other required fields
   - Click "Update" button
   - Verify error message: "Please provide Template Name"
   - Enter Template Name
7. Test Template Category error:
   - Clear Template Category selection
   - Fill all other required fields
   - Click "Update" button
   - Verify error message: "Please select Template Category"
   - Select Template Category
8. Test Click-Through URL error:
   - Clear Click-Through URL field
   - Fill all other required fields
   - Click "Update" button
   - Verify error message: "Please provide Click-Through URL"
   - Enter Click-Through URL
9. Verify all fields filled correctly
10. Click "Update" button
11. Verify error banner does not appear
12. Verify "Review Template Attributes" accordion opens

**Expected Result:**

- Each required field has its own specific error message
- Template Name: "Please provide Template Name"
- Template Category: "Please select Template Category"
- Click-Through URL: "Please provide Click-Through URL"
- Error messages are clear and field-specific
- After fixing each error, next error (if any) appears

**Tags:** `@sequential`, `@login`, `@templates`, `@validation`, `@negative`, `@error-banner`

### 43. Templates List Page - Search Functionality

**Scenario:** User should be able to search for templates by name in Templates list page

**Steps:**

1. Navigate to Templates list page
2. Verify templates table is visible
3. Verify search bar is visible with magnifying glass icon
4. Enter template name in search bar
5. Verify table filters to show matching templates
6. Verify only matching templates are displayed
7. Clear search input
8. Verify all templates are displayed again

**Expected Result:**

- Search bar filters templates by name
- Search works in real-time (as user types)
- Matching templates are displayed
- Clearing search shows all templates

**Tags:** `@sequential`, `@login`, `@templates`, `@ui`, `@search`, `@list`

### 44. Templates List Page - Sort by Template Name

**Scenario:** User should be able to sort templates by Template Name

**Steps:**

1. Navigate to Templates list page
2. Verify templates table is visible
3. Verify "Template Name" column header has sort arrows (up/down)
4. Click on "Template Name" column header to sort ascending
5. Verify templates are sorted alphabetically (A-Z)
6. Click on "Template Name" column header again to sort descending
7. Verify templates are sorted reverse alphabetically (Z-A)
8. Verify sort indicator (arrow) changes direction

**Expected Result:**

- Template Name column is sortable
- Clicking header sorts templates alphabetically
- Second click reverses sort order
- Sort indicator shows current sort direction

**Tags:** `@sequential`, `@login`, `@templates`, `@ui`, `@sorting`, `@list`

### 45. Templates List Page - Sort by Date Created

**Scenario:** User should be able to sort templates by Date Created

**Steps:**

1. Navigate to Templates list page
2. Verify templates table is visible
3. Verify "Date Created" column header has sort arrows (up/down)
4. Click on "Date Created" column header to sort ascending
5. Verify templates are sorted by date (oldest first)
6. Click on "Date Created" column header again to sort descending
7. Verify templates are sorted by date (newest first)
8. Verify sort indicator (arrow) changes direction

**Expected Result:**

- Date Created column is sortable
- Clicking header sorts templates by date
- Second click reverses sort order
- Sort indicator shows current sort direction

**Tags:** `@sequential`, `@login`, `@templates`, `@ui`, `@sorting`, `@list`

### 46. Templates List Page - Sort by Date Modified

**Scenario:** User should be able to sort templates by Date Modified

**Steps:**

1. Navigate to Templates list page
2. Verify templates table is visible
3. Verify "Date Modified" column header has sort arrows (up/down)
4. Click on "Date Modified" column header to sort ascending
5. Verify templates are sorted by modification date (oldest first)
6. Click on "Date Modified" column header again to sort descending
7. Verify templates are sorted by modification date (newest first)
8. Verify sort indicator (arrow) changes direction

**Expected Result:**

- Date Modified column is sortable
- Clicking header sorts templates by modification date
- Second click reverses sort order
- Sort indicator shows current sort direction

**Tags:** `@sequential`, `@login`, `@templates`, `@ui`, `@sorting`, `@list`

### 47. Templates List Page - Action Icons Visibility

**Scenario:** User should see action icons for each template in the table

**Steps:**

1. Navigate to Templates list page
2. Verify templates table is visible
3. Verify at least one template row exists
4. Verify Action column is visible
5. Verify action icons are visible for each template row:
   - Edit icon (pencil)
   - Copy icon (two overlapping squares)
   - View icon (eye)
   - Delete icon (trash can)
   - Duplicate icon (two rectangles with arrow)
6. Verify icons are clickable (hover effect or cursor change)

**Expected Result:**

- Action column displays action icons for each template
- All five action icons are visible
- Icons are clickable
- Icons are properly aligned in Action column

**Tags:** `@sequential`, `@login`, `@templates`, `@ui`, `@list`, `@actions`

### 48. Templates List Page - Tab Navigation

**Scenario:** User should be able to switch between DaVinci Templates and DCO Campaigns tabs

**Steps:**

1. Navigate to Templates list page
2. Verify "DaVinci Templates" tab is selected by default
3. Verify templates table shows DaVinci templates
4. Click on "DCO Campaigns" tab
5. Verify "DCO Campaigns" tab becomes selected
6. Verify templates table updates to show DCO campaigns (if any)
7. Click on "DaVinci Templates" tab again
8. Verify "DaVinci Templates" tab becomes selected
9. Verify templates table updates to show DaVinci templates

**Expected Result:**

- Two tabs are visible: "DaVinci Templates" and "DCO Campaigns"
- "DaVinci Templates" tab is selected by default
- Clicking tabs switches between views
- Table content updates based on selected tab

**Tags:** `@sequential`, `@login`, `@templates`, `@ui`, `@tabs`, `@list`

### 49. Templates List Page - Create DaVinci Commerce Template Button

**Scenario:** User should be able to navigate to template creation page from Templates list

**Steps:**

1. Navigate to Templates list page
2. Verify "Build a DaVinci Template" card is visible (left card)
3. Verify card shows orange icon (wrench and pencil)
4. Verify card description is displayed: "Take an existing ad and add to the DaVinci Commerce template library so you can get started launching commerce media campaigns quickly."
5. Verify "Create DaVinci Commerce Template" button is visible (purple button)
6. Click "Create DaVinci Commerce Template" button
7. Verify redirect to template creation page
8. Verify URL pattern: `/apps/accounts/<account_id>/templates/new`
9. Verify template creation form is displayed

**Expected Result:**

- "Build a DaVinci Template" card is visible
- Card contains description and button
- Clicking button navigates to template creation page
- Template creation page loads correctly

**Tags:** `@sequential`, `@login`, `@templates`, `@ui`, `@navigation`

## Parameterized Testing Analysis

### Scenario Outline: Create Template with Different Product Selection Methods

**Purpose:** Test template creation with different product selection method options

**Parameters:**

- Product Selection Method (dropdown options to be discovered)
- Template Name (variations)
- Ad Name (different ads)

**Examples Table:**

- To be populated after discovering available Product Selection Method options

**Tags:** `@sequential`, `@login`, `@templates`, `@parameterized`

### Scenario Outline: Create Template from Different Ad Types

**Purpose:** Test template creation using ads of different types (Banner, Video, Mobile, Social, Native)

**Parameters:**

- Ad Unit Type (Banner, Video, Mobile, Social, Native)
- Ad Name
- Template Name

**Examples Table:**

- To be populated with different ad types

**Tags:** `@sequential`, `@login`, `@templates`, `@parameterized`, `@ad-types`

### Scenario Outline: Validation - Asset Source Mapping Different Across Ad Units

**Purpose:** Test validation error when ads have different asset source mappings across ad units (parameterized for multiple ad examples)

**Parameters:**

- Ad Name (ad with different asset source mappings across ad units)
- Template Name
- Product Selection Method

**Expected Error Message:**
"The asset source mapping is different among the ad units present within the selected ad. Please map the same asset sources across all ad units."

**Steps:**

1. Navigate to template creation page
2. Click on "Choose Ad" field and search for ad "<Ad Name>"
3. Select the ad from search results
4. Select Product Selection Method "<Product Selection Method>"
5. Click "Update" button and confirm modal
6. Verify Template Details accordion opens
7. Enter Template Name "<Template Name>"
8. Fill all other required fields (Template Category, Retailer, Inventory Type, Creative Style, Click-Through URL)
9. Click "Update" button in Template Details section
10. Verify "Review Template Attributes" accordion opens
11. Click "Save Template" button
12. Verify error message appears with exact text: "The asset source mapping is different among the ad units present within the selected ad. Please map the same asset sources across all ad units."
13. Click Ok button on error dialog
14. Verify user is routed back to Template Configuration tab
15. Verify form fields are still populated

**Examples Table:**

- To be populated with ad examples that have different asset source mappings across ad units
- Example format:
  | Ad Name | Template Name | Product Selection Method |
  |---------|---------------|-------------------------|
  | Ad Example 1 | Test Template 1 | Method 1 |
  | Ad Example 2 | Test Template 2 | Method 2 |

**Note:** This scenario is designed to be easily extensible. To add more ad examples, simply add new rows to the Examples table without changing the step definitions or action files.

**Tags:** `@sequential`, `@login`, `@templates`, `@parameterized`, `@validation`, `@negative`, `@asset-source-mapping`

## Execution Strategy

- **Sequential Execution:** All tests MUST run sequentially (`@sequential` tag)
- **Login Required:** All tests require login (`@login` tag)
- **Execution Order:**
  1. Happy path scenarios first
  2. Validation scenarios
  3. Edge cases
  4. Cross-feature verification scenarios

## Tags to Assign

### Execution Tags

- `@sequential` - All tests (sequential execution required)
- `@login` - All tests (login required)

### Feature Tags

- `@templates` - All tests (template creation feature)
- `@template-creation` - All tests (specific to template creation)

### Priority Tags

- `@critical` - Happy path scenarios
- `@smoke` - Happy path scenarios
- `@regression` - All scenarios

### Type Tags

- `@happy-path` - Happy path scenarios
- `@negative` - Negative/validation scenarios
- `@edge-case` - Edge case scenarios
- `@verification` - Verification scenarios
- `@cross-feature` - Cross-feature verification scenarios
- `@ui` - UI interaction scenarios
- `@search` - Search-related scenarios
- `@validation` - Validation scenarios
- `@selection` - Selection-related scenarios
- `@dropdown` - Dropdown interaction scenarios
- `@information` - Information display scenarios
- `@list` - List display scenarios
- `@cancel` - Cancel action scenarios
- `@davinci-account` - Davinci Account related scenarios
- `@ads` - Ads related scenarios
- `@parameterized` - Parameterized test scenarios
- `@ad-types` - Ad type variations
- `@asset-source-mapping` - Asset source mapping validation scenarios
- `@modal` - Modal dialog scenarios
- `@warning-dialog` - Warning dialog scenarios
- `@confirmation-dialog` - Confirmation dialog scenarios
- `@accordion` - Accordion section scenarios
- `@disabled-field` - Disabled/read-only field scenarios
- `@button-state` - Button enabled/disabled state scenarios
- `@default-selection` - Default selection scenarios
- `@error-banner` - Error banner validation scenarios
- `@multiple-errors` - Multiple field validation scenarios
- `@sorting` - Table sorting scenarios
- `@tabs` - Tab navigation scenarios
- `@actions` - Action icons scenarios

## Elements to Discover

### Templates Page Elements

**Page Structure:**

- **URL Pattern:** `/apps/accounts/<account_id>/templates`
- **Page Title:** Templates page
- **Navigation:** Left sidebar → Templates → Templates (sub-menu)

**Top Call-to-Action Cards:**

1. **"Build a DaVinci Template" Card (Left):**
   - Orange icon (wrench and pencil)
   - Description: "Take an existing ad and add to the DaVinci Commerce template library so you can get started launching commerce media campaigns quickly."
   - Button: "Create DaVinci Commerce Template" (purple button)
   - Clicking button navigates to template creation page

2. **"Build an IQ Campaign" Card (Right):**
   - Green icon (four interconnected arrows/stylized snowflake)
   - Description: "Once you have created your ad, create an omni-channel personalized marketing campaign here."
   - Button: "Create IQ DCO Campaign" (grey button)
   - Clicking button navigates to IQ campaign creation

**Templates Table:**

- **Tabs:**
  - "DaVinci Templates" tab (default selected)
  - "DCO Campaigns" tab
- **Search Bar:**
  - Search input field with magnifying glass icon on the right
  - Used to filter/search templates by name
- **Table Columns:**
  1. **Template Name** (sortable, up/down arrows)
     - Displays template name
     - Long names truncated with "..." (e.g., "Amazon_OffSite_DaVinci_Template_2025-1...")
  2. **Product Selection Method** (not sortable)
     - Displays method as blue button-like label
     - Example: "Fixed" (for "Fixed Product Selection")
  3. **Date Created** (sortable, up/down arrows)
     - Format: "Dec 17 2025 10:44" (Month DD YYYY HH:MM)
  4. **Date Modified** (sortable, up/down arrows)
     - Format: "Dec 17 2025 10:44" (Month DD YYYY HH:MM)
  5. **Status** (not sortable)
     - Displays status as colored button-like label
     - Example: "Ready for DaVinci" (green label)
  6. **Action** (not sortable)
     - Contains action icons for each template row:
       - Edit icon (pencil)
       - Copy icon (two overlapping squares)
       - View icon (eye)
       - Delete icon (trash can)
       - Duplicate icon (two rectangles with arrow)

**Table Row Data:**

Each row displays:

- Template Name (full or truncated)
- Product Selection Method (e.g., "Fixed")
- Date Created (formatted date)
- Date Modified (formatted date)
- Status (e.g., "Ready for DaVinci")
- Action icons (edit, copy, view, delete, duplicate)

**Locators to Discover:**

- Templates page container
- "Build a DaVinci Template" card selector
- "Create DaVinci Commerce Template" button selector
- "Build an IQ Campaign" card selector
- "Create IQ DCO Campaign" button selector
- Tabs container selector
- "DaVinci Templates" tab selector
- "DCO Campaigns" tab selector
- Search bar input field selector
- Search bar magnifying glass icon selector
- Templates table container selector
- Table header selectors (Template Name, Product Selection Method, Date Created, Date Modified, Status, Action)
- Sort arrows (up/down) for sortable columns
- Table row selectors
- Template name cell selectors
- Product Selection Method cell selectors (blue label)
- Date Created cell selectors
- Date Modified cell selectors
- Status cell selectors (green label)
- Action icons selectors (edit, copy, view, delete, duplicate)

### Template Creation Page Elements

**Page Structure:**

- Page title: "Build a DaVinci Template"
- Page description: "Take an existing ad and add to the DaVinci Commerce template library so you can get started launching commerce media campaigns quickly."
- Breadcrumbs: "All Accounts >> <Template_Account_Name> >> Templates >> Create Template"

**Template Configuration Accordion (Expanded by Default):**

- Accordion title: "Template Configuration"
- Expand/collapse icon (minus when expanded, plus when collapsed)
- "Choose Ad" field:
  - Label: "Choose Ad"
  - Shows selected ad name (default: recently created ad)
  - Clickable to open "Select Ad" modal
- "Review Source of Product Information" field:
  - Label: "Review Source of Product Information"
  - Shows product information source name (e.g., "ADSP-JBL-160x600")
  - **CRITICAL:** Field is DISABLED (read-only, cannot be edited)
  - "Product Asset Source" tag/button displayed next to source name
- "Choose Product Selection Method" field:
  - Label: "Choose Product Selection Method"
  - Default selection: "Fixed Product Selection"
  - Options displayed as radio buttons:
    - **Fixed Product Selection** (default, grey background when selected)
      - Description: "Products can be selected manually in the DaVinci activation process."
    - **Dynamic Product Selection** (purple/magenta when selected)
      - Description: "Logic can be defined to automatically populate products based on data points. Please note this will need to be configured via the DecisionGraph under Edit Campaign."
- "Update" button (purple, in Template Configuration section)

**Template Details Accordion (Collapsed Initially):**

- Accordion title: "Template Details"
- Expand/collapse icon (plus when collapsed)
- Opens automatically after clicking Update and confirming Product Selection Method modal
- **Pre-filled Disabled Fields (Read-Only):**
  - Selected Ad(s) field (DISABLED, shows selected ad name)
  - Ad Format field (DISABLED, shows ad format e.g., "Banner")
  - Ad Sizes field (DISABLED, shows ad sizes e.g., "IAB Medium Rectangle (160x600)")
- **Required Fields:**
  - Enter Template Name input field (required, marked with \*)
  - Choose Template Category dropdown (required, marked with \*)
  - Choose Retailer dropdown (required, marked with \*)
  - Choose Inventory Type dropdown (required, marked with \*)
  - Choose Creative Style dropdown (required, marked with \*)
  - Click-Through URL input field (required, marked with \*)
- **Optional Fields:**
  - Enter Template Description textarea (optional)
- **Action Buttons:**
  - Go Back button (dark grey)
  - Update button (purple)

**Review Template Attributes Accordion (Opens After Template Details Update):**

- Accordion title: "Review Template Attributes"
- Expand/collapse icon
- Opens automatically after clicking Update in Template Details accordion
- Template Name/Identifier display
- Tags/Categories display (purple tags)
- Ad Format display
- Retailer display
- Source of Product Information display
- Template Type display (e.g., "Standard" in green)
- Template Description display
- Template Element table (if applicable)
- Available Dimensions display
- Creative Master section
- Ad preview (if applicable)

**Action Buttons:**

- Cancel button (black background, white text)
- Save Template button (disabled initially, becomes enabled after filling details)

**Product Selection Method Confirmation Modal:**

- Modal title: "Product Selection Method"
- Info icon (lowercase 'i' in circle)
- Confirmation message: "The product selection method of this template will be **<Selected Method>**. Click on Proceed to confirm."
- Cancel button (black background, white text)
- Proceed button (purple background, white text)
- Close button (X) in top right corner

**Form Validation:**

- **Error Banner (Template Details Validation):**
  - Red banner at top of form
  - Warning icon (triangle with exclamation mark)
  - Field-specific error messages:
    - "Please provide Template Name"
    - "Please select Template Category"
    - "Please provide Click-Through URL"
    - "Please provide Template Description" (if required)
  - Dismiss button (X) on error banner
  - Appears when clicking "Update" button in Template Details section
  - Shows error for first empty field if multiple fields empty
- Asset source mapping validation error dialog/message
- Ok button on error dialog

### Select Ad Modal Elements

**Modal Structure:**

- Modal title: "Select Ad"
- Close button (X) in top right corner
- "Display 10 Ads" dropdown (allows changing items per page: 10, 20, 50, etc.)
- "Search Ads" input field (for filtering/searching ads)
- Ad list table with columns:
  - **Ad Name** (sortable column header)
  - **Date Created** (sortable column header, format: "YYYY-MM-DD HH:MM:SS")
  - **Date Modified** (sortable column header, format: "YYYY-MM-DD HH:MM:SS")
- Radio buttons for each ad row (for selection)
- Pagination section:
  - "Showing X to Y of Z Ads" text (e.g., "Showing 1 to 10 of 105 Ads")
  - Previous button (`<`)
  - Page number buttons (1, 2, 3, 4, 5, 6, 7, ... 11)
  - Next button (`>`)
- Ok button (to confirm ad selection)
- Cancel button (to cancel selection)

**Locators to Discover:**

- Modal container/dialog
- Modal title: "Select Ad"
- Close button (X)
- "Display 10 Ads" dropdown
- "Search Ads" input field
- Table container
- Table headers (Ad Name, Date Created, Date Modified)
- Radio buttons (for each ad row)
- Ad name cells
- Date Created cells
- Date Modified cells
- Pagination text ("Showing X to Y of Z Ads")
- Pagination controls (Previous, page numbers, Next)
- Ok button
- Cancel button

### Change Template Ad Warning Dialog Elements

**Dialog Structure:**

- Dialog title: "Change Template Ad"
- Warning icon (yellow triangle with black exclamation mark)
- Warning message: "Configuration updated for the existing ad may be lost. Are you sure you want to change the ad for this template?"
- Cancel button (black background, white text)
- Ok button (purple background, white text)
- Close button (X) in top right corner

**When It Appears:**

- When user selects a different ad after already selecting one
- When user changes ad selection on template creation page

**Locators to Discover:**

- Dialog container/modal
- Dialog title: "Change Template Ad"
- Warning icon (yellow triangle with exclamation mark)
- Warning message text
- Cancel button
- Ok button
- Close button (X)

### Navigation Elements

- Templates menu item in left sidebar
- Breadcrumbs
- Back button (if present)

## File Structure to Create

### Feature Files

- `features/templates/template-creation.feature` - Main template creation feature file

### Step Definitions

- `step-definitions/templates/template-creation.steps.ts` - Step definitions for template creation

### Action Files

- `actions/templates/template-creation.actions.ts` - Action methods for template creation

### Page Objects

- `pages/templates/TemplatesPage.ts` - Templates list page
- `pages/templates/CreateTemplatePage.ts` - Template creation page

### Test Plans

- `test-plans/templates/test-plan-template-creation.md` - This test plan

## Browser Observation Requirements

### Required Observations

1. **Navigate to Templates Page:**
   - Verify navigation path
   - Verify URL pattern
   - Verify page loads correctly

2. **Observe Templates Page Structure:**
   - Identify all UI elements
   - Identify "Build a DaVinci Template" card and "Create DaVinci Commerce Template" button
   - Identify "Build an IQ Campaign" card and "Create IQ DCO Campaign" button
   - Identify tabs: "DaVinci Templates" and "DCO Campaigns"
   - Identify search bar with magnifying glass icon
   - Identify templates table structure
   - Identify table columns: Template Name, Product Selection Method, Date Created, Date Modified, Status, Action
   - Identify sortable columns (Template Name, Date Created, Date Modified)
   - Identify sort arrows (up/down) on sortable columns
   - Identify action icons (edit, copy, view, delete, duplicate)
   - Identify table row structure and data display

3. **Observe Template Creation Page:**
   - Identify "Select Ad" field/button
   - Identify all form fields
   - Identify validation error messages
   - Identify success messages

4. **Observe Select Ad Modal:**
   - Identify modal container/dialog
   - Identify modal title "Select Ad"
   - Identify close button (X)
   - Identify "Display 10 Ads" dropdown
   - Identify "Search Ads" input field
   - Identify ad list table structure
   - Identify table columns (Ad Name, Date Created, Date Modified)
   - Identify radio buttons for selection
   - Identify pagination controls
   - Identify Ok and Cancel buttons

5. **Test Ad Search Functionality in Modal:**
   - Test opening "Select Ad" modal
   - Test searching for existing ad in "Search Ads" field
   - Test searching for non-existent ad
   - Test search results filtering in table
   - Test ad selection using radio buttons
   - Test pagination navigation
   - Test "Display 10 Ads" dropdown functionality

6. **Observe Change Template Ad Warning Dialog:**
   - Identify dialog container/modal
   - Identify dialog title "Change Template Ad"
   - Identify warning icon (yellow triangle with exclamation mark)
   - Identify warning message text
   - Identify Cancel and Ok buttons
   - Identify close button (X)

7. **Test Change Template Ad Warning:**
   - Test warning dialog appears when changing ad selection
   - Test Ok button confirms ad change
   - Test Cancel button keeps previous selection
   - Test close button (X) behavior

8. **Test Form Validation:**
   - Test required field validation
   - Test template name validation (special characters, length, duplicates)
   - Test error banner display (red banner at top)
   - Test error banner dismissal (X button)
   - Test multiple fields empty (shows first empty field error)
   - Test field-specific error messages

9. **Test Template Creation:**
   - Test successful template creation
   - Test redirect to Templates list page after creation
   - Test template appears in templates list

10. **Observe Templates List Page:**
    - Identify templates table structure
    - Identify table columns and headers
    - Identify search functionality
    - Identify sorting functionality
    - Identify action icons
    - Identify tab navigation
    - Identify call-to-action cards

11. **Capture Screenshots:**
    - Templates list page (full page)
    - "Build a DaVinci Template" card
    - "Build an IQ Campaign" card
    - Templates table with data
    - Search bar
    - Table columns and headers
    - Action icons
    - Tab navigation
    - Template creation page
    - "Select Ad" modal (opened)
    - Ad search results in modal
    - Ad list table with pagination
    - Radio button selection
    - "Change Template Ad" warning dialog
    - Validation errors
    - Templates list page after creation (with new template)

## Knowledge Updates Required

### Selectors to Discover and Save

- Templates page selectors → `knowledge/selectors/templates-selectors.json`
- Template creation page selectors → `knowledge/selectors/template-creation-selectors.json`

### Platform Knowledge to Update

- Template creation workflow → `platform-knowledge/workflows/template-creation-workflow.md`
- Templates page UI patterns → `platform-knowledge/ui-patterns/templates-page-patterns.md`

## Notes

- **Ad Dependency:** Templates require existing ads - ensure ads are created before template creation tests
- **Template Naming:** Use unique template names for each test to avoid conflicts
- **Cross-Feature Testing:** Verify templates appear in Davinci Account after creation
- **Select Ad Modal:** Ad selection happens through a modal dialog, not inline search - modal must be opened first
- **Ad Selection Flow:** Click "Select Ad" field → Modal opens → Search/Filter ads → Select radio button → Click Ok → Warning dialog may appear → Click Ok on warning → Ad selected
- **Change Template Ad Warning:** Warning dialog appears when changing ad selection after already selecting one - must click Ok to confirm
- **Product Selection Method:** Options may vary based on template type/workflow - discover available options
- **Product Information Source:** May be auto-generated (UYOA) or use configured feeds (RPF/Hybrid) - verify based on ad type
- **Asset Source Mapping Validation:** Ads with different asset source mappings across ad units will trigger validation error - test with parameterized examples for easy extension
- **Modal Pagination:** "Select Ad" modal supports pagination - test with accounts having many ads (>10)
- **Environment-Specific Test Data:** Tests use environment-specific test data from `config/test-data/template-creation.ts`
- **Multi-Environment Support:** Tests run across all environments (qa1, qa2, qa3, qa4, qa5, etc.) using environment-specific data
- **Organization-Specific Data:** Each organization within an environment can have its own test data
- **Dynamic Test Data Loading:** Test data is loaded automatically based on `TEST_ENV` environment variable
- **Fallback Logic:** If test data doesn't exist for an environment, tests use fallback data (qa3 → defaults)
- **Template Configuration Accordion:** Open by default, cannot be collapsed until Update is clicked
- **Ad Selection:** User must always select an ad (no default ad verification - default ad can change)
- **Review Source of Product Information:** Field is DISABLED (read-only) - only verify it's disabled, cannot be edited, do not verify values
- **Product Selection Method:** "Fixed Product Selection" is default, but must select from examples provided
- **Template Category:** Required field (marked with \*), not optional
- **Template Details Accordion:** Cannot be opened until "Update" button is clicked and Product Selection Method modal is confirmed
- **Save Template Button:** Enabled after all required fields are filled (after Template Details accordion opens)
- **Update Button Flow:** Click Update → Product Selection Method modal opens → Click Proceed → Template Details opens automatically
- **Final Flow:** Click Save Template → Redirect to Templates list → Verify template appears in list (no success message verification)
- **Template Details Validation Error Banner:** Red banner appears at top when clicking "Update" button in Template Details section if required fields are empty
- **Error Banner Behavior:** Shows field-specific error message for first empty field (top to bottom order), can be dismissed with X button, validation issue remains until fixed
- **Error Messages:** "Please provide Template Name", "Please select Template Category", "Please provide Click-Through URL", etc.
- **Templates List Page:** After saving template, user is redirected to Templates list page (`/apps/accounts/<account_id>/templates`)
- **Templates Table:** Shows templates in table format with columns: Template Name, Product Selection Method, Date Created, Date Modified, Status, Action
- **Template Verification:** Verify template appears in "DaVinci Templates" tab with correct name, Product Selection Method ("Fixed"), dates, status ("Ready for DaVinci"), and action icons
- **Templates Table Features:** Search functionality, sorting by Template Name/Date Created/Date Modified, tab navigation (DaVinci Templates/DCO Campaigns), action icons (edit, copy, view, delete, duplicate)

## Related Features

- Ad Creation (prerequisite)
- Templates Management
- Davinci Account Campaign Creation
- Asset Sources (Feeds)
- Creative Masters

## References

- Platform Knowledge: `platform-knowledge/features/template-account.md`
- Platform Knowledge: `platform-knowledge/workflows/uyoa-display-template-workflow.md`
- Platform Knowledge: `platform-knowledge/workflows/rpf-display-template-workflow.md`
- Platform Knowledge: `platform-knowledge/workflows/hybrid-display-template-workflow.md`
- Platform Knowledge: `platform-knowledge/workflows/template-creation-workflow.md`
- Platform Knowledge: `platform-knowledge/features/creating-ads-in-template-account.md`
