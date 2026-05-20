# Test Plan: Davinci Account Navigation and Campaigns Page

## Test Type

**UI Tests** - Tests will be placed in `tests/features/davinci-accounts/` folder

## Feature Name

**Davinci Account Navigation and Campaigns Page**

## Overview

This test plan covers comprehensive testing of Davinci Account navigation and Campaigns page functionality in Jivox IQ platform, including:

- Navigating to Davinci Account from All Accounts page (clicking highlighted icon)
- Verifying Campaigns page loads correctly
- Verifying campaign list table displays with all columns
- Verifying page elements (breadcrumbs, Create Campaign button, status filters, search, pagination)
- Verifying campaign actions (edit, download, copy, delete icons)
- Verifying navigation to Settings page

## Preconditions / Test Data

### Environment Configuration

- **Environment:** QA3
- **Base URL:** `TODO` (Use actual URL from `config/environments/qa3.ts`)
- **Credentials:** From `config/environments/qa3.ts`
  - Admin Username: `TODO` (Use `qa3Env.credentials.username` - must be Admin role)
  - Admin Password: `TODO` (Use `qa3Env.credentials.password`)
- **Davinci Account ID:** `TODO` (Use `qa3Env.davinciAccountId` from config - will be added to environment config)
- **Davinci Account Name:** `TODO` (Use `qa3Env.davinciAccountName` from config - will be added to environment config)
- **Organization:** `TODO` (Use actual organization name from environment, e.g., "IshanQA3")

### Session Management

- **CRITICAL:** Platform uses server-side session storage
- Same credentials CANNOT be used from multiple browsers simultaneously
- Tests with login MUST run sequentially (`@sequential`, `@login` tags)
- Use primary `credentials` from environment config (NOT credentialsPool) for sequential tests

## Cross-Feature Impact Analysis

### Affected Features

1. **Managing Accounts Feature**:
   - Davinci Account navigation uses All Accounts page
   - Clicking highlighted icon on account card is a new navigation method

## Elements to Discover (via Browser Observation)

### All Accounts Page - Davinci Account Card

1. **Search for Davinci Account**
   - Location: All Accounts page search field
   - Type: Text input
   - **Selector Strategy**: Uses same search field locator as Template Account search (already defined in `AllAccountsPage.ts`)
   - **Process**:
     - Use existing `searchField()` method from `AllAccountsPage`
     - Fill search field with Davinci Account name from config (`qa3Env.davinciAccountName`)
     - Click search button (second button, index 1) - same as Template Account search
     - Wait for search results to load
   - Validated: ✅ Uses existing search functionality and locator (same as Template Account)

2. **Davinci Account Card**
   - Location: All Accounts page (after search)
   - Type: Card component
   - Selector Strategy:
     - Primary: `page.locator('[id="${davinciAccountId}"]')` (using account ID from config, same pattern as Template Account)
     - Fallback: Find element with Davinci Account name text
   - **CRITICAL**: Uses account ID from config (`qa3Env.davinciAccountId`) to locate card, same pattern as Template Account search
   - Validated: ⚠️ Needs browser validation (but follows same pattern as Template Account)

3. **Highlighted Navigation Icon**
   - Location: On Davinci Account card
   - Type: Icon/Button (arrow or navigation icon)
   - Selector Strategy: Need to discover via browser observation
   - **Process**: After locating Davinci Account card by ID, find and click the highlighted icon on that card
   - Validated: ⚠️ Needs browser validation
   - **CRITICAL**: This is the primary navigation method to access Davinci Account

### Davinci Account Campaigns Page Elements

1. **Breadcrumbs**
   - Location: Top of main content area
   - Format: "All Advertisers >> [Account Name] >> Campaign"
   - Current section ("Campaign") highlighted in purple
   - Validated: ⚠️ Needs browser validation

2. **Page Title**
   - Location: Below breadcrumbs
   - Text: "Campaigns"
   - Type: Heading (h1 or h2)
   - Validated: ⚠️ Needs browser validation

3. **Create Campaign Button**
   - Location: Top right, above campaign list
   - Type: Button
   - Text: "Create Campaign"
   - Color: Purple
   - Icon: Plus icon
   - Selector Strategy: `page.getByRole('button', { name: 'Create Campaign' })`
   - Validated: ⚠️ Needs browser validation

4. **Campaign Status Filters**
   - Location: Row of text links below page title
   - Options: "Draft", "Activated", "In-Progress", "Failed", "Examine", "Ended", "All"
   - Type: Links/Buttons
   - Active filter is underlined
   - Validated: ⚠️ Needs browser validation

5. **Search Input**
   - Location: Right side, next to filters
   - Type: Text input
   - Label: "Search"
   - Icon: Magnifying glass
   - Selector Strategy: `page.getByPlaceholder('Search')` or `page.getByLabel('Search')`
   - Validated: ⚠️ Needs browser validation

6. **Filter by Media Channel Dropdown**
   - Location: Next to search input
   - Type: Dropdown/React Select
   - Label: "Filter by Media Channel"
   - Validated: ⚠️ Needs browser validation

7. **Campaign List Table**
   - Location: Main content area
   - Type: Table
   - Columns:
     - **Campaign Name** (purple header)
     - **Media Channel** (purple header)
     - **Date Created** (format: DD/MM/YYYY)
     - **Date Modified** (format: DD/MM/YYYY, sortable - has arrow icon)
     - **Status** (pill-shaped buttons with color coding: Draft/purple, Activated/green, In-Progress, Failed, Examine, Ended)
       - Status can be empty (shows tooltip on hover)
       - Tooltip for empty status: "No Tag/Creative Assets available to download. Please activate the Campaign to generate Tag/Creative Assets."
     - **Actions** (three grey icons: Edit/pencil, Download/arrow, Delete/trash)
       - Edit icon tooltip: "Edit Campaign"
       - Download icon tooltip: "Download Tag/Creative Assets"
       - **Note**: Copy icon is not available in Campaigns table - only Edit, Download, and Delete
   - Validated: ⚠️ Needs browser validation

8. **Pagination Controls**
   - Location: Bottom of table
   - Left: Dropdown to select number of campaigns (e.g., "5 Display Campaigns")
   - Center: Page navigation buttons (e.g., "< 1 2 3 4 5 6 7 ... 33 >")
     - Left arrow "<" and right arrow ">" for navigation
     - Ellipsis "..." indicates more pages when there are many pages
   - Right: Summary text (e.g., "Showing 1 to 5 of 163 Campaigns")
     - Format: "Showing {start} to {end} of {total} Campaigns"
   - Current page number highlighted in purple
   - Validated: ⚠️ Needs browser validation

9. **Left Navigation Sidebar**
   - Location: Left side of page
   - Elements:
     - Jivox Logo (purple stylized 'V')
     - Campaigns icon (purple megaphone/speaker - active)
     - Settings icon (gear/cog)
     - Help icon (question mark)
   - Validated: ⚠️ Needs browser validation

10. **Settings Navigation**
    - Location: Left sidebar (gear icon)
    - Type: Icon/Button
    - Validated: ⚠️ Needs browser validation

## Scenarios to Implement

### Happy Path Scenarios

1. **Navigate to Davinci Account from All Accounts Page**
   - Navigate to All Accounts page
   - Search for Davinci Account using account name from config (`qa3Env.davinciAccountName`)
   - Click search button
   - Locate Davinci Account card using account ID from config (`qa3Env.davinciAccountId`)
   - Click highlighted icon on Davinci Account card
   - Verify navigation to Campaigns page
   - Verify URL pattern: `/retailmedia/{accountId}/campaign`

2. **Verify Campaigns Page Loads Successfully**
   - Navigate to Davinci Account Campaigns page
   - Verify page title "Campaigns" is displayed
   - Verify breadcrumbs are displayed correctly
   - Verify Create Campaign button is visible
   - Verify campaign list table is displayed

3. **Verify Campaign List Table Displays Correctly**
   - Navigate to Davinci Account Campaigns page
   - Verify all table columns are displayed:
     - Campaign Name (purple header)
     - Media Channel (purple header)
     - Date Created
     - Date Modified (with upward sort arrow indicating ascending sort)
     - Status (pill-shaped buttons with color coding: Draft/purple, Activated/green)
     - Actions (three icons: Edit, Download, Delete)
   - Verify at least one campaign row is displayed (if campaigns exist)
   - Verify status tooltips appear on hover (for empty status or when applicable)
   - Verify action icon tooltips appear on hover (Edit Campaign, Download Tag/Creative Assets)

4. **Verify Campaign Status Filters**
   - Navigate to Davinci Account Campaigns page
   - Verify all status filter options are displayed: Draft, Activated, In-Progress, Failed, Examine, Ended, All
   - Verify "All" filter is active (underlined) by default
   - Click on a status filter (e.g., "Draft")
   - Verify filtered results are displayed

5. **Verify Search Functionality**
   - Navigate to Davinci Account Campaigns page
   - Verify search input is visible
   - Enter campaign name in search field
   - Verify filtered results are displayed
   - Clear search
   - Verify all campaigns are displayed again

6. **Verify Pagination Controls**
   - Navigate to Davinci Account Campaigns page
   - Verify pagination controls are displayed
   - Verify summary text shows correct count (e.g., "Showing 1 to 5 of 163 Campaigns")
   - Verify pagination format: "< 1 2 3 4 5 6 7 ... 33 >" (with ellipsis for many pages)
   - Verify current page number is highlighted in purple
   - Click next page button (">")
   - Verify page number updates
   - Verify different campaigns are displayed
   - Click previous page button ("<")
   - Verify navigation back works correctly

7. **Verify Navigation to Settings**
   - Navigate to Davinci Account Campaigns page
   - Click Settings icon in left sidebar
   - Verify navigation to Settings page
   - Verify Settings page elements are displayed

### Negative/Edge Case Scenarios

8. **Verify Invalid Search Handling**
   - Navigate to Davinci Account Campaigns page
   - Enter non-existent campaign name in search
   - Verify "No data found" message is displayed

## Parameterized Testing Analysis

### Scenarios Requiring Parameterized Testing

1. **Campaign Status Filter Testing**
   - **Use Scenario Outline**: Yes
   - **Parameters**: Status filter values (Draft, Activated, In-Progress, Failed, Examine, Ended)
   - **Reason**: Same flow for different status filters

2. **Campaign Search Testing**
   - **Use Scenario Outline**: Yes (optional)
   - **Parameters**: Different search terms (valid campaign names, partial matches, invalid names)
   - **Reason**: Same search flow with different inputs

3. **Pagination Testing**
   - **Use Scenario Outline**: Yes (optional)
   - **Parameters**: Different page numbers
   - **Reason**: Same pagination flow for different pages

## Execution Strategy

### Sequential Execution

- **All tests MUST run sequentially** (`@sequential` tag)
- **Reason**:
  - Requires login (session management)
  - Navigation state dependencies
  - Account-specific context

### Parallel Execution

- **NOT applicable** - All tests require sequential execution

## Tags to Assign

### Execution Tags

- `@sequential` - All tests (sequential execution required)
- `@login` - All tests (require login)

### Feature Tags

- `@davinci-account` - All tests (Davinci Account feature)
- `@critical` - Core navigation and page load tests (scenarios 1, 2, 3)
- `@smoke` - Core smoke tests (scenarios 1, 2, 3)
- `@regression` - All tests

### Additional Tags

- `@navigation` - Navigation-related tests (scenarios 1, 7)
- `@campaigns` - Campaigns page tests (scenarios 2, 3, 4, 5, 6, 8)

### Allure Tags (Recommended)

- `@allure.epic.Davinci_Account`
- `@allure.feature.Davinci_Account_Navigation`
- `@allure.severity.critical` (for core scenarios)
- `@allure.owner.QA_Team`

## File Structure

```
tests/features/davinci-accounts/
  davinci-account-navigation.feature          # Main feature file

tests/step-definitions/davinci-accounts/
  davinci-account-navigation.steps.ts         # Step definitions

tests/actions/davinci-accounts/
  davinci-account-navigation.actions.ts       # Action files

pages/davinci-accounts/
  DavinciCampaignsPage.ts                     # Campaigns page object
  DavinciSettingsPage.ts                      # Settings page object (if needed)

pages/accounts/
  AllAccountsPage.ts                           # Update to add Davinci navigation method
  AccountCardPage.ts                           # Update to add highlighted icon click method

knowledge/selectors/
  davinci-accounts-selectors.json              # Learned selectors for Davinci Account elements
```

## Page Objects to Create

### 1. DavinciCampaignsPage (`pages/davinci-accounts/DavinciCampaignsPage.ts`)

- **Extends:** `BasePage`
- **Methods:**
  - `waitForPageLoad()` - Wait for Campaigns page to load
  - `verifyPageTitle()` - Verify "Campaigns" title is displayed
  - `verifyBreadcrumbs(accountName)` - Verify breadcrumbs display correctly
  - `clickCreateCampaignButton()` - Click Create Campaign button
  - `verifyCreateCampaignButtonVisible()` - Verify Create Campaign button is visible
  - `getCampaignListTable()` - Get campaign list table locator
  - `verifyCampaignTableColumns()` - Verify all table columns are displayed
  - `getCampaignRows()` - Get all campaign rows
  - `getCampaignByName(campaignName)` - Get campaign row by name
  - `clickStatusFilter(status)` - Click status filter (Draft, Activated, etc.)
  - `verifyStatusFilterActive(status)` - Verify status filter is active
  - `searchCampaigns(searchTerm)` - Enter search term in search field
  - `clearSearch()` - Clear search field
  - `verifySearchResults(searchTerm)` - Verify search results
  - `clickPaginationNext()` - Click next page button (">")
  - `clickPaginationPrevious()` - Click previous page button ("<")
  - `clickPaginationPage(pageNumber)` - Click specific page number
  - `verifyPaginationSummary()` - Verify pagination summary text format ("Showing {start} to {end} of {total} Campaigns")
  - `getCampaignActions(campaignName)` - Get action icons for a campaign (Edit, Download, Delete)
  - `clickCampaignAction(campaignName, action)` - Click action icon (edit, download, delete)
  - `verifyCampaignActionTooltip(campaignName, action)` - Verify tooltip text for action icons
  - `verifyCampaignStatusTooltip(campaignName)` - Verify status tooltip (for empty status)
  - `verifyCampaignStatusColor(campaignName, status)` - Verify status color (Draft/purple, Activated/green)
  - `verifyCampaignActionTooltip(campaignName, action)` - Verify tooltip text for action icons
  - `verifyCampaignStatusTooltip(campaignName)` - Verify status tooltip (for empty status)
  - `clickSettingsIcon()` - Click Settings icon in left sidebar

### 2. Update AllAccountsPage (`pages/accounts/AllAccountsPage.ts`)

- **New Methods:**
  - `searchAndClickDavinciAccount()` - Search for Davinci Account using name from config and click highlighted icon
    - Uses `qa3Env.davinciAccountId` and `qa3Env.davinciAccountName` from config
    - Follows same pattern as `searchAndClickTemplateAccount()`
    - Steps:
      1. Fill search field with Davinci Account name from config
      2. Click search button (second button, index 1)
      3. Locate Davinci Account card using account ID from config (`page.locator('[id="${davinciAccountId}"]')`)
      4. Click highlighted icon on the card
  - `getDavinciAccountCard(accountId)` - Get Davinci Account card locator by account ID
  - `clickDavinciAccountIcon(accountId)` - Click highlighted icon on Davinci Account card (after card is located)
  - `verifyDavinciAccountIconVisible(accountId)` - Verify highlighted icon is visible on Davinci Account card

### 3. Update AccountCardPage (`pages/accounts/AccountCardPage.ts`)

- **New Methods:**
  - `clickHighlightedIcon(accountName)` - Click highlighted navigation icon on account card
  - `verifyHighlightedIconVisible(accountName)` - Verify highlighted icon is visible

## Test Data

### Davinci Account Test Data

- **Davinci Account ID**: From config (`qa3Env.davinciAccountId`) - will be added to environment config files
- **Davinci Account Name**: From config (`qa3Env.davinciAccountName`) - will be added to environment config files
- **Campaign Names**: Use existing campaign names from environment for search tests
- **Search Terms**:
  - Valid: Existing campaign names
  - Invalid: "NonExistentCampaign12345"
  - Partial: Partial campaign name matches

### Status Filter Test Data

- **Status Values**: "Draft", "Activated", "In-Progress", "Failed", "Examine", "Ended", "All"

## Dependencies

- Environment config: `config/environments/qa3.ts`
- Base Page: `src/framework/base-page.ts`
- Test Fixture: `Fixtures/test-base.ts`
- Login Page: `pages/auth/LoginPage.ts`
- Dashboard Page: `pages/dashboard/DashboardPage.ts`
- All Accounts Page: `pages/accounts/AllAccountsPage.ts` (needs update)
- Account Card Page: `pages/accounts/AccountCardPage.ts` (needs update)
- Session Management: Platform uses server-side session storage

## Related Features

- Managing Accounts (All Accounts page)
- Account Navigation
- Campaign Management (future feature)
- Template Account

## Notes

1. **Davinci Account Search Pattern**: Follows the same pattern as Template Account search:
   - Search for Davinci Account using account name from config (`qa3Env.davinciAccountName`)
   - Click search button
   - Locate account card using account ID from config (`qa3Env.davinciAccountId`)
   - Click highlighted icon on the account card to navigate

2. **Config Updates Required**:
   - Add `davinciAccountId` to environment config files (e.g., `qa3.ts`)
   - Add `davinciAccountName` to environment config files (e.g., `qa3.ts`)
   - Follow same pattern as `templateAccountId` in config

3. **Highlighted Icon Navigation**: After locating the Davinci Account card by ID, click the highlighted icon on the card to navigate to Campaigns page. This icon needs to be discovered via browser observation.

4. **URL Pattern**: Davinci Account Campaigns page URL follows pattern: `/retailmedia/{accountId}/campaign`

5. **React Select Components**: Filter by Media Channel dropdown uses React Select - follow section 2B locator strategy

6. **Session Management**: Tests MUST run sequentially due to server-side session storage

7. **Cross-Browser**: All selectors and interactions must work on Chromium, Firefox, and WebKit

8. **Campaign Status**: Status values are displayed as purple pill-shaped buttons

9. **Table Sorting**: Date Modified column is sortable (has arrow icon in header)

10. **Pagination**: Current page number is highlighted in purple

11. **Browser Observation Required**: All elements need to be discovered via headed mode browser observation before implementation

## Browser Observation Steps (MUST Complete Before Implementation)

### STEP 1: Navigate to Target Page (HEADED MODE ONLY)

- Navigate to All Accounts page
- Search for Davinci Account using account name from config
- Click search button
- Locate Davinci Account card using account ID from config
- Click highlighted icon on Davinci Account card
- Observe navigation to Campaigns page

### STEP 2: Observe Actual Page Structure (HEADED MODE ONLY)

- Observe Campaigns page layout
- Identify all visible elements
- Document breadcrumbs format
- Document table structure
- Document filter options
- Document pagination controls

### STEP 3: Take Screenshots

- Screenshot of All Accounts page with Davinci Account card
- Screenshot of highlighted icon on Davinci Account card
- Full page screenshot of Campaigns page
- Screenshot of campaign list table
- Screenshot of filters and search controls
- Screenshot of pagination controls

### STEP 4: Capture HTML/Page Content

- Capture HTML structure of Campaigns page
- Understand element structure from captured HTML

### STEP 5: Test Simple Locators

- Test locators for key elements
- Count elements to verify they exist
- Test highlighted icon locator

### STEP 6: Write Observations to Temp File

- Create temp file: `test-artifacts/planner-observations-davinci-accounts-<timestamp>.json`
- Write all observations in JSON format
- Include element descriptions
- Check existing locators in `knowledge/selectors/` first
- Save discovered locators to `knowledge/selectors/davinci-accounts-selectors.json`

### STEP 7: Document Browser Observations

- Document what was actually observed (not assumptions)
- Document highlighted icon appearance and location
- Document Campaigns page structure
- Document all interactive elements

**ONLY AFTER completing all 7 steps, proceed with test implementation.**
