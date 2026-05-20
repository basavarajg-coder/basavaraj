# Test Plan: Asset Source - Upload Mode and Geo Feed

## Test Type

**UI Tests** - Tests will be placed in `tests/UI/asset-sources/` folder

## Feature Name

**Asset Source - Upload Mode and Geo Feed**

## Overview

This test plan covers comprehensive testing of asset source creation using:

1. **Upload Mode**: Upload Excel/CSV files and provide column mappings
2. **Geo Feed Mode**: Select Geo Feed checkbox, then upload file and provide column mappings (with Latitude and Longitude columns enabled)

## Preconditions / Test Data

### Environment Configuration

- **Environment:** QA3
- **Base URL:** Use `qa3Env.baseUrl` from `config/environments/qa3.ts`
- **Credentials:** From `config/environments/qa3.ts`
  - Username: Use `qa3Env.credentials.username`
  - Password: Use `qa3Env.credentials.password`
- **Template Account ID:** `14771` (example - may vary by environment)
- **Test Files:** Excel/CSV files for upload (to be provided or created)

### Session Management

- **CRITICAL:** Platform uses server-side session storage
- Same credentials CANNOT be used from multiple browsers simultaneously
- Tests with login MUST run sequentially (`@sequential`, `@login` tags)
- Use primary `credentials` from environment config (NOT credentialsPool) for sequential tests

## Elements Discovered via Browser Exploration

### Upload Mode Elements

1. **Mode Selection Radio Buttons**
   - Upload (default selection)
   - Feed
   - Real-time Lookup
   - Type: Radio buttons
   - Selector Strategy: `page.getByRole('radio', { name: 'Upload' })` or `page.getByLabel('Upload')`
   - Validated: ⚠️ Needs browser validation

2. **Geo Feed Checkbox**
   - Label: "Geo Feed"
   - Type: Checkbox
   - Selector Strategy: `page.getByLabel('Geo Feed')` or `page.locator('input[name*="geo" i]')`
   - Validated: ⚠️ Needs browser validation
   - **Behavior:** When checked, enables Latitude and Longitude columns

3. **Asset Source Name Input**
   - Label: "Asset Source Name:"
   - Type: Text input
   - Selector Strategy: `page.getByLabel('Asset Source Name')` or `page.locator('input[name*="assetSourceName" i]')`
   - Validated: ⚠️ Needs browser validation

4. **Upload File Button**
   - Text: "Upload File"
   - Type: Button (may trigger file input)
   - Selector Strategy: `page.getByRole('button', { name: /Upload File/i })` or `page.locator('input[type="file"]')`
   - Validated: ⚠️ Needs browser validation

5. **Update Mode Radio Buttons**
   - Replace (default selection)
   - Append
   - Type: Radio buttons
   - Selector Strategy: `page.getByRole('radio', { name: 'Replace' })` or `page.getByLabel('Replace')`
   - Validated: ⚠️ Needs browser validation

6. **First Row is Title Checkbox**
   - Label: "First Row is Title"
   - Type: Checkbox
   - Selector Strategy: `page.getByLabel('First Row is Title')` or `page.getByText('First Row is Title')`
   - Validated: ⚠️ Needs browser validation

7. **Column Mapping Fields** (Same as Google Sheets, but for uploaded file)
   - Creative Name Column
   - Reporting Key Column
   - Latitude Column (enabled when Geo Feed is checked)
   - Longitude Column (enabled when Geo Feed is checked)
   - Asset Variant Column
   - Creative Group Column
   - Weightage Column
   - Activation Start Date Column
   - Activation End Date Column
   - Clickthrough URL
   - Offer Id
   - Brand Column
   - Product Name Column
   - Category Column
   - Sub Category Column
   - Product Image Column
   - Product ID Column
   - Type: Autocomplete inputs (type-then-select pattern)
   - Selector Strategy: Same as Google Sheets (using field IDs like `#feedKeyColumn`, `#feedReportingColumn`, etc.)
   - Validated: ✅ Already validated for Google Sheets mode

8. **Create & Validate Button**
   - Text: "+ Create & Validate"
   - Type: Button
   - Selector Strategy: `page.getByRole('button', { name: /Create.*Validate|Validate/i })`
   - Validated: ⚠️ Needs browser validation

9. **Cancel Button**
   - Text: "X Cancel"
   - Type: Button
   - Selector Strategy: `page.getByRole('button', { name: /Cancel/i })`
   - Validated: ⚠️ Needs browser validation

## Test Scenarios

### Upload Mode Tests

#### 1. Upload Excel File with Column Mappings

**Scenario:** User should be able to upload an Excel file and map columns

**Steps:**

1. Navigate to Add Asset Source page
2. Select "Upload" mode (default)
3. Enter asset source name
4. Click "Upload File" button
5. Select Excel file from local system
6. Select "Replace" update mode (default)
7. Check "First Row is Title" checkbox (if needed)
8. Map all required columns (Creative Name, Reporting Key, etc.)
9. Click "+ Create & Validate" button
10. Verify asset source is created successfully

**Expected Result:**

- File uploads successfully
- Column mappings are applied correctly
- Asset source is created and validated
- Success message is displayed

**Tags:** `@sequential`, `@login`, `@critical`, `@smoke`, `@asset-source`, `@upload-mode`

#### 2. Upload CSV File with Column Mappings

**Scenario:** User should be able to upload a CSV file and map columns

**Steps:**

1. Navigate to Add Asset Source page
2. Select "Upload" mode
3. Enter asset source name
4. Click "Upload File" button
5. Select CSV file from local system
6. Select "Append" update mode
7. Check "First Row is Title" checkbox
8. Map all required columns
9. Click "+ Create & Validate" button
10. Verify asset source is created successfully

**Expected Result:**

- CSV file uploads successfully
- Column mappings are applied correctly
- Asset source is created with Append mode
- Success message is displayed

**Tags:** `@sequential`, `@login`, `@asset-source`, `@upload-mode`

#### 3. Upload File with All Column Mappings

**Scenario:** User should be able to upload file and map all available columns

**Steps:**

1. Navigate to Add Asset Source page
2. Select "Upload" mode
3. Enter asset source name
4. Upload Excel/CSV file
5. Map all available columns:
   - Creative Name Column
   - Reporting Key Column
   - Asset Variant Column
   - Creative Group Column
   - Weightage Column
   - Activation Start Date Column
   - Activation End Date Column
   - Clickthrough URL
   - Offer Id
   - Brand Column
   - Product Name Column
   - Category Column
   - Sub Category Column
   - Product Image Column
   - Product ID Column
6. Click "+ Create & Validate" button
7. Verify asset source is created with all mappings

**Expected Result:**

- All column mappings are applied correctly
- Asset source is created successfully
- All mapped columns are validated

**Tags:** `@sequential`, `@login`, `@asset-source`, `@upload-mode`, `@parameterized`

#### 4. Upload File with Minimal Column Mappings

**Scenario:** User should be able to upload file with only required column mappings

**Steps:**

1. Navigate to Add Asset Source page
2. Select "Upload" mode
3. Enter asset source name
4. Upload Excel/CSV file
5. Map only required columns (Creative Name, Reporting Key)
6. Click "+ Create & Validate" button
7. Verify asset source is created

**Expected Result:**

- Asset source is created with minimal mappings
- Only provided columns are mapped
- Success message is displayed

**Tags:** `@sequential`, `@login`, `@asset-source`, `@upload-mode`

#### 5. Upload File Validation - Empty Asset Source Name

**Scenario:** User should see validation error when asset source name is empty

**Steps:**

1. Navigate to Add Asset Source page
2. Select "Upload" mode
3. Leave asset source name empty
4. Upload file
5. Try to click "+ Create & Validate" button
6. Verify validation error is displayed

**Expected Result:**

- Validation error is shown for empty asset source name
- Form does not submit
- Error message is displayed

**Tags:** `@sequential`, `@login`, `@asset-source`, `@upload-mode`, `@validation`

#### 6. Upload File Validation - No File Selected

**Scenario:** User should see validation error when no file is selected

**Steps:**

1. Navigate to Add Asset Source page
2. Select "Upload" mode
3. Enter asset source name
4. Do not upload file
5. Try to click "+ Create & Validate" button
6. Verify validation error is displayed

**Expected Result:**

- Validation error is shown for missing file
- Form does not submit
- Error message is displayed

**Tags:** `@sequential`, `@login`, `@asset-source`, `@upload-mode`, `@validation`

### Geo Feed Mode Tests

#### 7. Upload File with Geo Feed Enabled

**Scenario:** User should be able to upload file with Geo Feed enabled, and Latitude/Longitude columns should be enabled

**Steps:**

1. Navigate to Add Asset Source page
2. Select "Upload" mode
3. Check "Geo Feed" checkbox
4. Enter asset source name
5. Upload Excel/CSV file
6. Verify Latitude and Longitude columns are enabled
7. Map Latitude and Longitude columns
8. Map other required columns
9. Click "+ Create & Validate" button
10. Verify asset source is created successfully

**Expected Result:**

- Geo Feed checkbox is checked
- Latitude and Longitude columns are enabled (not disabled)
- Column mappings are applied correctly
- Asset source is created successfully

**Tags:** `@sequential`, `@login`, `@critical`, `@smoke`, `@asset-source`, `@upload-mode`, `@geo-feed`

#### 8. Upload File with Geo Feed - All Location Columns

**Scenario:** User should be able to map all location-related columns when Geo Feed is enabled

**Steps:**

1. Navigate to Add Asset Source page
2. Select "Upload" mode
3. Check "Geo Feed" checkbox
4. Enter asset source name
5. Upload Excel/CSV file
6. Map Latitude column
7. Map Longitude column
8. Map other columns (Creative Name, Reporting Key, etc.)
9. Click "+ Create & Validate" button
10. Verify asset source is created with location data

**Expected Result:**

- Latitude and Longitude columns are mapped correctly
- Asset source is created with geo feed data
- Location columns are validated

**Tags:** `@sequential`, `@login`, `@asset-source`, `@upload-mode`, `@geo-feed`

#### 9. Geo Feed Toggle - Enable/Disable

**Scenario:** User should be able to toggle Geo Feed checkbox and see Latitude/Longitude columns enable/disable

**Steps:**

1. Navigate to Add Asset Source page
2. Select "Upload" mode
3. Verify Latitude and Longitude columns are disabled initially
4. Check "Geo Feed" checkbox
5. Verify Latitude and Longitude columns are enabled
6. Uncheck "Geo Feed" checkbox
7. Verify Latitude and Longitude columns are disabled again

**Expected Result:**

- Geo Feed checkbox toggles correctly
- Latitude and Longitude columns enable/disable based on checkbox state
- UI updates correctly

**Tags:** `@sequential`, `@login`, `@asset-source`, `@upload-mode`, `@geo-feed`

#### 10. Upload File with Geo Feed - Replace Mode

**Scenario:** User should be able to upload file with Geo Feed using Replace update mode

**Steps:**

1. Navigate to Add Asset Source page
2. Select "Upload" mode
3. Check "Geo Feed" checkbox
4. Enter asset source name
5. Upload Excel/CSV file
6. Select "Replace" update mode
7. Map Latitude and Longitude columns
8. Map other columns
9. Click "+ Create & Validate" button
10. Verify asset source is created with Replace mode

**Expected Result:**

- Asset source is created with Replace mode
- Geo feed data is replaced correctly
- Success message is displayed

**Tags:** `@sequential`, `@login`, `@asset-source`, `@upload-mode`, `@geo-feed`

#### 11. Upload File with Geo Feed - Append Mode

**Scenario:** User should be able to upload file with Geo Feed using Append update mode

**Steps:**

1. Navigate to Add Asset Source page
2. Select "Upload" mode
3. Check "Geo Feed" checkbox
4. Enter asset source name
5. Upload Excel/CSV file
6. Select "Append" update mode
7. Map Latitude and Longitude columns
8. Map other columns
9. Click "+ Create & Validate" button
10. Verify asset source is created with Append mode

**Expected Result:**

- Asset source is created with Append mode
- Geo feed data is appended correctly
- Success message is displayed

**Tags:** `@sequential`, `@login`, `@asset-source`, `@upload-mode`, `@geo-feed`

#### 12. Parameterized Test - Upload Mode with Different Configurations

**Scenario:** Test upload mode with different file types and configurations

**Test Data:**

- File Types: ["Excel", "CSV"]
- Update Modes: ["Replace", "Append"]
- First Row is Title: [true, false]

**Steps:**

1. Navigate to Add Asset Source page
2. Select "Upload" mode
3. For each configuration:
   - Enter asset source name
   - Upload file (Excel or CSV)
   - Select update mode (Replace or Append)
   - Set "First Row is Title" checkbox
   - Map required columns
   - Click "+ Create & Validate" button
   - Verify asset source is created

**Expected Result:**

- All configurations work correctly
- Asset source is created for each combination
- Column mappings are applied correctly

**Tags:** `@sequential`, `@login`, `@asset-source`, `@upload-mode`, `@parameterized`

#### 13. Parameterized Test - Geo Feed with Different Configurations

**Scenario:** Test Geo Feed mode with different file types and update modes

**Test Data:**

- File Types: ["Excel", "CSV"]
- Update Modes: ["Replace", "Append"]
- Geo Feed: [true] (always enabled for this test)

**Steps:**

1. Navigate to Add Asset Source page
2. Select "Upload" mode
3. Check "Geo Feed" checkbox
4. For each configuration:
   - Enter asset source name
   - Upload file (Excel or CSV)
   - Select update mode (Replace or Append)
   - Map Latitude and Longitude columns
   - Map other required columns
   - Click "+ Create & Validate" button
   - Verify asset source is created

**Expected Result:**

- All configurations work correctly with Geo Feed
- Latitude and Longitude columns are mapped correctly
- Asset source is created for each combination

**Tags:** `@sequential`, `@login`, `@asset-source`, `@upload-mode`, `@geo-feed`, `@parameterized`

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
  - `@critical` - Critical path tests (basic upload, geo feed)
  - `@smoke` - Smoke tests (basic functionality)
  - `@asset-source` - Asset source tests
  - `@upload-mode` - Upload mode specific tests
  - `@geo-feed` - Geo Feed specific tests
  - `@validation` - Validation tests
  - `@parameterized` - Parameterized tests

## Planned Page Objects

### Update AddAssetSourcePage.ts

**New Methods:**

- `selectMode(mode: 'Upload' | 'Feed' | 'Real-time Lookup')` - Select mode radio button
- `enableGeoFeed()` - Enable Geo Feed checkbox
- `disableGeoFeed()` - Disable Geo Feed checkbox
- `isGeoFeedEnabled()` - Check if Geo Feed is enabled
- `uploadFile(filePath: string)` - Upload Excel/CSV file
- `selectUpdateMode(mode: 'Replace' | 'Append')` - Select update mode
- `checkFirstRowIsTitle()` - Check "First Row is Title" checkbox
- `uncheckFirstRowIsTitle()` - Uncheck "First Row is Title" checkbox
- `clickCreateAndValidate()` - Click "+ Create & Validate" button
- `createUploadAssetSource(serviceName: string, filePath: string, columnMappings: ColumnMapping, options?: { updateMode?: 'Replace' | 'Append', firstRowIsTitle?: boolean })` - Complete upload flow
- `createGeoFeedAssetSource(serviceName: string, filePath: string, columnMappings: ColumnMapping, options?: { updateMode?: 'Replace' | 'Append', firstRowIsTitle?: boolean })` - Complete geo feed flow

**New Locators:**

- `uploadModeRadio` - Upload mode radio button
- `feedModeRadio` - Feed mode radio button
- `realtimeLookupModeRadio` - Real-time Lookup mode radio button
- `geoFeedCheckbox` - Geo Feed checkbox
- `uploadFileButton` - Upload File button
- `fileInput` - File input element
- `replaceModeRadio` - Replace update mode radio button
- `appendModeRadio` - Append update mode radio button
- `firstRowIsTitleCheckbox` - First Row is Title checkbox
- `createAndValidateButton` - Create & Validate button

## File Structure

```
tests/UI/asset-sources/
├── add-upload-asset-source.spec.ts          # Upload mode tests
├── add-geo-feed-asset-source.spec.ts         # Geo Feed mode tests
└── add-upload-asset-source-validation.spec.ts  # Upload mode validation tests

pages/
└── AddAssetSourcePage.ts                    # Updated with Upload and Geo Feed methods
```

## Features Covered

- Upload mode selection
- File upload (Excel/CSV)
- Update mode selection (Replace/Append)
- First Row is Title checkbox
- Column mapping for uploaded files
- Geo Feed checkbox
- Latitude and Longitude column enabling/disabling
- Create & Validate functionality
- Validation errors

## Next Steps

1. Run discovery script to validate all locators in headed mode
2. Update AddAssetSourcePage.ts with Upload and Geo Feed methods
3. Create test files for Upload mode
4. Create test files for Geo Feed mode
5. Run tests in headed mode to validate
6. Update platform knowledge with findings

## How to Run

**Initial (Chromium only):**

```bash
# Run all upload mode tests
npx playwright test tests/UI/asset-sources/add-upload-asset-source.spec.ts --project=chromium --headed --workers=1

# Run all geo feed tests
npx playwright test tests/UI/asset-sources/add-geo-feed-asset-source.spec.ts --project=chromium --headed --workers=1

# Run all upload and geo feed tests
npx playwright test tests/UI/asset-sources/add-upload-asset-source.spec.ts tests/UI/asset-sources/add-geo-feed-asset-source.spec.ts --project=chromium --headed --workers=1
```

**After Chrome passes (all browsers):**

```bash
# Run all upload and geo feed tests in all browsers
npx playwright test tests/UI/asset-sources/add-upload-asset-source.spec.ts tests/UI/asset-sources/add-geo-feed-asset-source.spec.ts --headed --workers=1
```

Last Updated: 2025-12-02
