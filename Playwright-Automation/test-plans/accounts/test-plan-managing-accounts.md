# Test Plan: Managing Accounts

## Test Type

**UI Tests** - Tests will be placed in `tests/UI/managing-accounts/` folder

## Feature Name

**Managing Accounts**

## Overview

This test plan covers comprehensive testing of account management functionality in Jivox IQ platform, including:
- All Accounts page (search, cards, permissions)
- Add New Account (Standard and Davinci accounts)
- Account card options (Favourite, Delete, Modify, Add People)
- Account permissions (Inherited and Explicit)

## Preconditions / Test Data

### Environment Configuration

- **Environment:** QA3
- **Base URL:** `TODO` (Use actual URL from `config/environments/qa3.ts`)
- **Credentials:** From `config/environments/qa3.ts`
  - Admin Username: `TODO` (Use `qa3Env.credentials.username` - must be Admin role)
  - Admin Password: `TODO` (Use `qa3Env.credentials.password`)
- **Test Account Email (IQ):** `vivekkumar.jha+automationtesting2@jivox.com`
- **Test Account Email (Davinci):** `vivekkumar.jha+automationtesting2@jivox.com`
- **Organization:** `TODO` (Use actual organization name from environment, e.g., "IshanQA3")
- **Brand:** `TODO` (Use actual brand name from environment)
- **Retailer:** `TODO` (Use actual retailer name for Davinci accounts)

### Session Management

- **CRITICAL:** Platform uses server-side session storage
- Same credentials CANNOT be used from multiple browsers simultaneously
- Tests with login MUST run sequentially (`@sequential`, `@login` tags)
- Use primary `credentials` from environment config (NOT credentialsPool) for sequential tests

## Elements Discovered via Browser Exploration

### All Accounts Page Elements

1. **Add New Account Button**
   - Location: Top of All Accounts page
   - Type: Button
   - Selector Strategy: `page.getByRole('button', { name: 'Add New Account' })` or `page.getByRole('link', { name: 'Add New Account' })`
   - Validated: ⚠️ Needs browser validation

2. **Search for Account Field**
   - Location: Search section
   - Type: Textbox
   - Selector Strategy: `page.getByLabel('Search for Account')` or `page.locator('input[placeholder*="Search for Account"]')`
   - Validated: ⚠️ Needs browser validation

3. **Search Icon/Button**
   - Location: Next to search field
   - Type: Button
   - Selector Strategy: `page.getByRole('button', { name: 'Search' })` or icon-based locator
   - Validated: ⚠️ Needs browser validation

4. **Advanced Search Arrow Icon**
   - Location: Next to search field
   - Type: Button/Icon
   - Selector Strategy: Icon-based locator or button with aria-label
   - Validated: ⚠️ Needs browser validation

5. **Advanced Search Options**
   - Show Deleted Account Toggle
   - Brand Name Field
   - Organization Name Field
   - Validated: ⚠️ Needs browser validation

6. **Account Cards**
   - Location: Main content area
   - Type: Card components
   - Selector Strategy: `page.locator('[data-testid*="account-card"]')` or card container locator
   - Validated: ⚠️ Needs browser validation

7. **Account Card Options**
   - Favourite Account button
   - Delete Account button
   - Modify Account button
   - Add People button
   - More Options menu
   - Validated: ⚠️ Needs browser validation

8. **People Icon**
   - Location: On account cards
   - Type: Icon/Button
   - Selector Strategy: Icon-based locator
   - Validated: ⚠️ Needs browser validation

### Add New Account Page Elements

1. **Account Name Field**
   - Location: Account creation form
   - Type: Text input
   - Selector Strategy: `page.getByLabel('Account Name')` or `page.locator('input[name*="accountName"]')`
   - Validated: ⚠️ Needs browser validation

2. **Search Organization Field (React Select)**
   - Location: Account creation form
   - Type: React Select dropdown
   - Selector Strategy: Follow section 2B - `page.getByLabel('Search Organization')` then locate input inside
   - Validated: ⚠️ Needs browser validation

3. **Search Brand Field (React Select)**
   - Location: Account creation form
   - Type: React Select dropdown
   - Selector Strategy: Follow section 2B - `page.getByLabel('Search Brand')` then locate input inside
   - Validated: ⚠️ Needs browser validation

4. **Search Label Field (React Select)**
   - Location: Account creation form
   - Type: React Select dropdown (optional)
   - Selector Strategy: Follow section 2B - `page.getByLabel('Search Label')` then locate input inside
   - Validated: ⚠️ Needs browser validation

5. **Select Prefix Field**
   - Location: Account creation form
   - Type: Dropdown/Select (optional)
   - Selector Strategy: `page.getByLabel('Select Prefix')` or standard select locator
   - Validated: ⚠️ Needs browser validation

6. **Search and Select Brand Data Field (React Select)**
   - Location: Account creation form
   - Type: React Select dropdown (optional)
   - Selector Strategy: Follow section 2B - `page.getByLabel('Search and Select Brand Data')` then locate input inside
   - Validated: ⚠️ Needs browser validation

7. **Add Account Button**
   - Location: Account creation form
   - Type: Button
   - Selector Strategy: `page.getByRole('button', { name: 'Add Account' })`
   - Validated: ⚠️ Needs browser validation

8. **Success Message**
   - Location: After account creation
   - Type: Notification/Message
   - Text: "Account created Successfully"
   - Selector Strategy: `page.getByText('Account created Successfully')` or notification container
   - Validated: ⚠️ Needs browser validation

### Davinci Account Elements

1. **Advertiser Account Name Field**
   - Location: Davinci account creation form
   - Type: Text input
   - Selector Strategy: `page.getByLabel('Advertiser Account Name')` or similar
   - Validated: ⚠️ Needs browser validation

2. **Search Retailer Field (React Select)**
   - Location: Davinci account creation form
   - Type: React Select dropdown
   - Selector Strategy: Follow section 2B - `page.getByLabel('Search Retailer')` then locate input inside
   - Validated: ⚠️ Needs browser validation

## Scenarios to Implement

### 1. All Accounts Page - Basic Search

**Scenario:** User can search for accounts by name

**Steps:**
1. Login as Admin user
2. Navigate to All Accounts page (Account → All Account)
3. Enter account name in "Search for Account" field
4. Click search icon
5. Verify matching accounts are displayed

**Assertions:**
- Search field is visible and accessible
- Search results show matching accounts
- Account cards display correctly

**Tags:** `@sequential`, `@login`, `@critical`

---

### 2. All Accounts Page - Advanced Search

**Scenario:** User can use advanced search filters

**Steps:**
1. Login as Admin user
2. Navigate to All Accounts page
3. Click advanced search arrow icon
4. Configure advanced search options:
   - Toggle "Show Deleted Account" (if needed)
   - Enter Brand Name (if searching by brand)
   - Enter Organization Name (if searching by organization)
5. Click search icon
6. Verify filtered results are displayed

**Assertions:**
- Advanced search options are visible
- Filters work correctly
- Results match filter criteria

**Tags:** `@sequential`, `@login`, `@critical`

---

### 3. All Accounts Page - Search Error Handling

**Scenario:** Error message displayed when no results found

**Steps:**
1. Login as Admin user
2. Navigate to All Accounts page
3. Enter non-existent account name in search field
4. Click search icon
5. Verify error message is displayed

**Assertions:**
- Error message: "Sorry, we couldn't find any account matching your search!"
- Error message is clearly visible

**Tags:** `@sequential`, `@login`, `@critical`

---

### 4. All Accounts Page - Account Card Display

**Scenario:** Account cards are displayed correctly

**Steps:**
1. Login as Admin user
2. Navigate to All Accounts page
3. Verify account cards are displayed
4. Verify account name is visible on each card
5. Hover over People icon on a card
6. Verify user count with Inherited Permissions is displayed

**Assertions:**
- Account cards are visible
- Account names are displayed correctly
- People icon shows user count on hover

**Tags:** `@sequential`, `@login`, `@critical`

---

### 5. All Accounts Page - Access Account via Card

**Scenario:** User can access account by clicking on card

**Steps:**
1. Login as Admin user
2. Navigate to All Accounts page
3. Click on account name on a card
4. Verify navigation to account page

**Alternative:** Click on arrow icon on card

**Assertions:**
- Account is accessible via card click
- Navigation to account page is successful

**Tags:** `@sequential`, `@login`, `@critical`

---

### 6. All Accounts Page - Favourite Account

**Scenario:** User can add account to favourites

**Steps:**
1. Login as Admin user
2. Navigate to All Accounts page
3. Click "Favourite Account" option on an account card
4. Verify account is added to favourites

**Assertions:**
- Favourite option is accessible
- Account is successfully added to favourites
- Favourite status is visible

**Tags:** `@sequential`, `@login`, `@critical`

---

### 7. All Accounts Page - Delete Account (Admin Only)

**Scenario:** Admin user can delete an account

**Steps:**
1. Login as Admin user
2. Navigate to All Accounts page
3. Click "Delete Account" option on an account card
4. Confirm deletion (if confirmation dialog appears)
5. Verify account is deleted
6. Verify account no longer appears in list (or appears in deleted accounts if search toggle enabled)

**Assertions:**
- Delete option is accessible to Admin users
- Account is successfully deleted
- Account is removed from active accounts list

**Tags:** `@sequential`, `@login`, `@critical`, `@admin`

---

### 8. All Accounts Page - Modify Account (Admin Only)

**Scenario:** Admin user can modify account details

**Steps:**
1. Login as Admin user
2. Navigate to All Accounts page
3. Click "Modify Account" option on an account card
4. Verify Edit window opens
5. Navigate to Permissions tab
6. Verify permissions can be modified

**Assertions:**
- Modify option is accessible to Admin users
- Edit window opens correctly
- Permissions tab is accessible
- Permissions can be modified

**Tags:** `@sequential`, `@login`, `@critical`, `@admin`

---

### 9. All Accounts Page - Add People to Account

**Scenario:** User can add people to an account

**Steps:**
1. Login as Admin user
2. Navigate to All Accounts page
3. Click "Add People" option on an account card
4. Verify Add People dialog/form opens
5. Add user with explicit permissions
6. Verify user is added to account

**Assertions:**
- Add People option is accessible
- Dialog/form opens correctly
- User can be added with explicit permissions
- User appears in account people list

**Tags:** `@sequential`, `@login`, `@critical`, `@admin`

---

### 10. Add New Account - Standard Account (Required Fields Only)

**Scenario:** Admin user can create standard account with required fields only

**Steps:**
1. Login as Admin user
2. Navigate to Add New Account (Account → Add New Account)
3. Enter Account Name
4. Select Organization (React Select)
5. Select Brand (React Select)
6. Click "Add Account" button
7. Verify success message: "Account created Successfully"
8. Navigate to All Accounts
9. Verify new account appears in account list

**Assertions:**
- Account creation form is accessible
- Required fields are validated
- Account is created successfully
- Success message is displayed
- Account appears in All Accounts list

**Tags:** `@sequential`, `@login`, `@critical`, `@admin`

---

### 11. Add New Account - Standard Account (All Fields)

**Scenario:** Admin user can create standard account with all fields

**Steps:**
1. Login as Admin user
2. Navigate to Add New Account
3. Enter Account Name
4. Select Organization (React Select)
5. Select Brand (React Select)
6. Select Label (React Select, optional)
7. Select Prefix (optional)
8. Select Brand Data (React Select, optional)
9. Click "Add Account" button
10. Verify success message: "Account created Successfully"
11. Navigate to All Accounts
12. Verify new account appears with all details

**Assertions:**
- All fields can be filled
- Optional fields work correctly
- Account is created with all details
- Account details are saved correctly

**Tags:** `@sequential`, `@login`, `@critical`, `@admin`

---

### 12. Add New Account - Standard Account Validation

**Scenario:** Form validation prevents submission with missing required fields

**Steps:**
1. Login as Admin user
2. Navigate to Add New Account
3. Leave Account Name empty
4. Click "Add Account" button
5. Verify validation error is displayed

**Test Variations:**
- Empty Account Name
- Empty Organization
- Empty Brand

**Assertions:**
- Validation errors are displayed for missing required fields
- Form cannot be submitted with missing required fields

**Tags:** `@sequential`, `@login`, `@critical`, `@admin`, `@validation`

---

### 13. Add New Account - Davinci Account

**Scenario:** Admin user can create Davinci account

**Steps:**
1. Login as Admin user
2. Navigate to Add New Account
3. Select/create Davinci account option (if separate flow)
4. Enter Advertiser Account Name
5. Select Retailer (React Select)
6. Click "Add Account" button
7. Verify success message: "Account created Successfully"
8. Navigate to All Accounts
9. Verify new Davinci account appears in account list

**Assertions:**
- Davinci account creation form is accessible
- Required fields work correctly
- Davinci account is created successfully
- Account appears in All Accounts list

**Tags:** `@sequential`, `@login`, `@critical`, `@admin`

---

### 14. Add New Account - Non-Admin Access Restriction

**Scenario:** Non-Admin user cannot access Add New Account

**Steps:**
1. Login as non-Admin user
2. Navigate to Account section
3. Verify "Add New Account" option is not visible or disabled
4. If accessible, verify account creation is restricted

**Assertions:**
- Non-Admin users cannot access Add New Account
- Access is properly restricted

**Tags:** `@sequential`, `@login`, `@critical`, `@access-control`

---

### 15. Account Permissions - Inherited Permissions Display

**Scenario:** Inherited permissions are displayed correctly

**Steps:**
1. Login as Admin user
2. Navigate to All Accounts page
3. Hover over People icon on an account card
4. Verify number of users with Inherited Permissions is displayed
5. Verify inherited permissions information is correct

**Assertions:**
- People icon shows user count on hover
- Inherited permissions count is accurate
- Information is displayed correctly

**Tags:** `@sequential`, `@login`, `@critical`

---

### 16. Account Permissions - Explicit Permissions Assignment

**Scenario:** Admin can assign explicit permissions to users

**Steps:**
1. Login as Admin user
2. Navigate to All Accounts page
3. Click "Add People" on an account card
4. Add user from different organization (if applicable)
5. Assign explicit role and permissions
6. Verify user is added with explicit permissions
7. Verify explicit permissions override inherited permissions (if applicable)

**Assertions:**
- Explicit permissions can be assigned
- User is added with explicit permissions
- Permissions are correctly applied

**Tags:** `@sequential`, `@login`, `@critical`, `@admin`

---

### 17. Account Permissions - Modify Permissions (Admin Only)

**Scenario:** Admin can modify account permissions

**Steps:**
1. Login as Admin user
2. Navigate to All Accounts page
3. Click "Modify Account" on an account card
4. Navigate to Permissions tab
5. Modify permissions for existing users
6. Save changes
7. Verify permissions are updated

**Assertions:**
- Modify Account opens Edit window
- Permissions tab is accessible
- Permissions can be modified
- Changes are saved correctly

**Tags:** `@sequential`, `@login`, `@critical`, `@admin`

---

### 18. Account Permissions - Non-Admin Restriction

**Scenario:** Non-Admin users cannot modify account permissions

**Steps:**
1. Login as non-Admin user
2. Navigate to All Accounts page
3. Verify "Modify Account" option is not visible or disabled
4. If accessible, verify permission modification is restricted

**Assertions:**
- Non-Admin users cannot modify account permissions
- Access is properly restricted

**Tags:** `@sequential`, `@login`, `@critical`, `@access-control`

## Parameterized Testing Analysis

### Scenarios Requiring Parameterized Testing

1. **Account Types:**
   - Standard Account
   - Davinci Account
   - **Test Data:** `[{ type: 'standard' }, { type: 'davinci' }]`

2. **Search Types:**
   - Basic search (by account name)
   - Advanced search (by brand name)
   - Advanced search (by organization name)
   - **Test Data:** `[{ searchType: 'name' }, { searchType: 'brand' }, { searchType: 'organization' }]`

3. **Field Combinations (Add New Account):**
   - Required fields only
   - All fields filled
   - **Test Data:** `[{ fields: 'required' }, { fields: 'all' }]`

4. **User Roles:**
   - Admin user
   - Non-Admin user
   - **Test Data:** `[{ role: 'admin' }, { role: 'non-admin' }]`

## Execution Strategy

### Sequential Execution Required

All tests require sequential execution because:
- Tests require login (Admin role)
- Tests create/modify/delete accounts (state changes)
- Tests depend on account state from previous tests

**Tags:** All tests tagged with `@sequential` and `@login`

### Parallel Execution

No parallel execution for these tests due to:
- Account state dependencies
- Admin role requirements
- Account creation/modification operations

## Tags to Assign

### Execution Tags
- `@sequential` - All tests (sequential execution required)
- `@login` - All tests (require login)

### Feature Tags
- `@critical` - All tests (critical functionality)
- `@admin` - Tests requiring Admin role
- `@access-control` - Access control tests
- `@validation` - Form validation tests

### Additional Tags
- `@smoke` - Core smoke tests (scenarios 1, 10, 13)
- `@regression` - All tests

## File Structure

```
tests/UI/managing-accounts/
  all-accounts-search.spec.ts          # Search functionality tests
  all-accounts-cards.spec.ts            # Account card interactions
  all-accounts-options.spec.ts          # Card options (Favourite, Delete, Modify, Add People)
  add-new-account-standard.spec.ts      # Standard account creation
  add-new-account-davinci.spec.ts       # Davinci account creation
  add-new-account-validation.spec.ts   # Form validation tests
  account-permissions.spec.ts           # Permission management tests
  account-access-control.spec.ts        # Access control tests

pages/
  AllAccountsPage.ts                    # All Accounts page object
  AddNewAccountPage.ts                  # Add New Account page object
  AccountCardPage.ts                    # Account card component page object

knowledge/
  selectors/
    managing-accounts-selectors.json    # Learned selectors for account management elements
```

## Page Objects to Create

### 1. AllAccountsPage (`pages/AllAccountsPage.ts`)

- **Extends:** `BasePage`
- **Methods:**
  - `async navigateToAllAccounts()` - Navigate to All Accounts page
  - `async searchAccount(accountName: string)` - Basic search by account name
  - `async openAdvancedSearch()` - Open advanced search options
  - `async searchByBrand(brandName: string)` - Search by brand name
  - `async searchByOrganization(orgName: string)` - Search by organization name
  - `async toggleShowDeletedAccounts()` - Toggle show deleted accounts
  - `async clickAddNewAccountButton()` - Click Add New Account button
  - `async getAccountCards()` - Get all account cards
  - `async clickAccountCard(accountName: string)` - Click on account card
  - `async hoverPeopleIcon(accountName: string)` - Hover over People icon
  - `async getInheritedPermissionsCount(accountName: string)` - Get inherited permissions count
  - `async clickFavouriteAccount(accountName: string)` - Add account to favourites
  - `async clickDeleteAccount(accountName: string)` - Delete account
  - `async clickModifyAccount(accountName: string)` - Modify account
  - `async clickAddPeople(accountName: string)` - Add people to account
  - `async isAccountVisible(accountName: string)` - Check if account is visible
  - `async getErrorMessage()` - Get error message text
  - `async waitForAccountCards()` - Wait for account cards to load

### 2. AddNewAccountPage (`pages/AddNewAccountPage.ts`)

- **Extends:** `BasePage`
- **Methods:**
  - `async navigateToAddNewAccount()` - Navigate to Add New Account page
  - `async fillAccountName(accountName: string)` - Fill account name field
  - `async selectOrganization(orgName: string)` - Select organization (React Select)
  - `async selectBrand(brandName: string)` - Select brand (React Select)
  - `async selectLabel(labelName: string)` - Select label (React Select, optional)
  - `async selectPrefix(prefix: string)` - Select prefix (optional)
  - `async selectBrandData(brandData: string)` - Select brand data (React Select, optional)
  - `async clickAddAccountButton()` - Click Add Account button
  - `async isSuccessMessageVisible()` - Check if success message is visible
  - `async getSuccessMessage()` - Get success message text
  - `async createStandardAccount(accountData: StandardAccountData)` - Complete standard account creation
  - `async fillAdvertiserAccountName(accountName: string)` - Fill advertiser account name (Davinci)
  - `async selectRetailer(retailerName: string)` - Select retailer (React Select, Davinci)
  - `async createDavinciAccount(accountData: DavinciAccountData)` - Complete Davinci account creation
  - `async isFormVisible()` - Check if form is visible
  - `async getValidationErrors()` - Get validation error messages

### 3. AccountCardPage (`pages/AccountCardPage.ts`)

- **Extends:** `BasePage`
- **Methods:**
  - `async getAccountCard(accountName: string)` - Get account card element
  - `async getAccountName(accountName: string)` - Get account name from card
  - `async clickAccountName(accountName: string)` - Click account name
  - `async clickArrowIcon(accountName: string)` - Click arrow icon
  - `async hoverPeopleIcon(accountName: string)` - Hover over People icon
  - `async getPeopleCount(accountName: string)` - Get people count from hover
  - `async clickFavourite(accountName: string)` - Click Favourite option
  - `async clickDelete(accountName: string)` - Click Delete option
  - `async clickModify(accountName: string)` - Click Modify option
  - `async clickAddPeople(accountName: string)` - Click Add People option
  - `async clickMoreOptions(accountName: string)` - Click More Options

## Browser Validation Required

### Elements to Validate in Browser (Before Code Generation)

All elements need browser validation:

- ⚠️ Add New Account button
- ⚠️ Search for Account field
- ⚠️ Search icon/button
- ⚠️ Advanced search arrow icon
- ⚠️ Advanced search options (toggle, brand, organization fields)
- ⚠️ Account cards
- ⚠️ Account card options (Favourite, Delete, Modify, Add People, More Options)
- ⚠️ People icon
- ⚠️ Account Name field
- ⚠️ Search Organization field (React Select)
- ⚠️ Search Brand field (React Select)
- ⚠️ Search Label field (React Select)
- ⚠️ Select Prefix field
- ⚠️ Search and Select Brand Data field (React Select)
- ⚠️ Add Account button
- ⚠️ Success message
- ⚠️ Advertiser Account Name field (Davinci)
- ⚠️ Search Retailer field (React Select, Davinci)

### Cross-Browser Validation Required

- **MUST validate all selectors across Chromium, Firefox, and WebKit**
- **MUST validate all interactions across all three browsers**
- **MUST validate React Select interactions across all browsers**
- **MUST ensure consistent behavior across browsers**

## Test Data

### Standard Account Test Data

- Account Name: `"Test Account ${Date.now()}"` (dynamic to avoid duplicates)
- Organization: Use from environment config
- Brand: Use from environment config
- Label: Optional - use existing label from environment
- Prefix: Optional - use existing prefix from environment
- Brand Data: Optional - use existing brand data from environment

### Davinci Account Test Data

- Advertiser Account Name: `"Test Davinci Account ${Date.now()}"` (dynamic)
- Retailer: Use from environment config

### Search Test Data

- Valid Account Name: Use existing account name from environment
- Invalid Account Name: `"NonExistentAccount${Date.now()}"`
- Brand Name: Use existing brand name from environment
- Organization Name: Use existing organization name from environment

## Dependencies

- Environment config: `config/environments/qa3.ts`
- Base Page: `src/framework/base-page.ts`
- Test Fixture: `Fixtures/test-base.ts`
- Login Page: `pages/LoginPage.ts`
- Dashboard Page: `pages/DashboardPage.ts`
- Session Management: Platform uses server-side session storage

## Related Features

- Account Navigation
- User Roles and Permissions
- Managing People
- Organization Structure
- Template Account
- Davinci Account

## Notes

1. **Admin Role Required:** Most tests require Admin role - ensure test user has Admin permissions
2. **React Select Components:** All search/select fields use React Select - follow section 2B locator strategy
3. **Session Management:** Tests MUST run sequentially due to server-side session storage
4. **Account State:** Tests create/modify/delete accounts - ensure proper cleanup or use unique account names
5. **Cross-Browser:** All selectors and interactions must work on Chromium, Firefox, and WebKit
6. **Dynamic Test Data:** Use timestamps or unique identifiers for account names to avoid conflicts
7. **Error Messages:** Verify actual error message text during code generation
8. **Success Messages:** Verify actual success message text: "Account created Successfully"

## Browser Exploration Summary

### All Accounts Page
- URL: `TODO` (Use `qa3Env.baseUrl.replace('/login.html', '') + '/accounts/allaccounts'`)
- Elements: Search field, account cards, card options
- Search: Basic and advanced search functionality
- Cards: Visual representation with hover details

### Add New Account Page
- URL: `TODO` (Use `qa3Env.baseUrl.replace('/login.html', '') + '/accounts/addnewaccount'` or navigation path)
- Elements: Form fields, React Select components, submit button
- Account Types: Standard and Davinci account creation

---

**Plan Created:** 2025-12-01  
**Browser Exploration Completed:** ⚠️ Partial (needs completion before code generation)  
**Ready for Code Generation:** ⚠️ No (browser validation required)

