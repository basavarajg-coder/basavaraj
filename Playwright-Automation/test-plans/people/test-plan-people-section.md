# Test Plan: People Section

## Test Type

**UI Test** - Goes in `tests/UI/people/`

## Feature Name

People Section Management

## Overview

Managing People in Jivox IQ means creating and maintaining your team's user profile and managing their account access, role, and permission. The People section is located in the left navigation menu with two sub-options: "People" (manage user profiles) and "Generate API key".

## Reference Documentation

- Managing People: https://docs.jivox.com/jivox-documentation/managing-people
- People API: https://docs.jivox.com/jivox-documentation/people
- Generate API Key: https://docs.jivox.com/jivox-documentation/generate-api-key

## Preconditions / Test Data

- **Environment:** Use `qa3Env` from `config/environments/qa3.ts`
- **Base URL:** Use `qa3Env.baseUrl` (DO NOT write actual URL)
- **Admin Credentials:** Use `qa3Env.credentials.username` and `qa3Env.credentials.password` (DO NOT write actual credentials)
- **Non-Admin Credentials:** Use `qa3Env.nonAdminCredentials.username` and `qa3Env.nonAdminCredentials.password` (DO NOT write actual credentials)
- **User Roles:**
  - Admin role: Required for People management (create, edit, delete users)
  - Non-admin roles: For testing access restrictions (Advertiser, Observer, etc.)
- **Test Data:**
  - User email format: `vivekkumar.jha+testuser_${timestamp}@jivox.com`
  - User name: `TestUser${timestamp}`
  - Default role: Retail Admin
  - Default organization: IshanQA3
  - Available roles: Observer, Retail Admin, Analyst, Campaign Builder, Creative Designer, Trafficker, Admin, Support, Clone User

## Scenarios to Implement

### Scenario 1: Navigate to People Section

**Type:** Happy Path  
**Description:** Verify user can navigate to People section from left navigation menu

**Steps:**

1. Log in to Jivox platform
2. Wait for dashboard to load
3. Locate "People" section in left navigation menu
4. Click on "People" option (sub-option under People section)
5. Verify People management page loads
6. Verify page displays user list/table

**Assertions:**

- People section is visible in left navigation
- People option is clickable
- People management page loads successfully
- User list/table is displayed

**Execution Strategy:** Sequential (`@sequential`, `@login`)

---

### Scenario 2: View People List

**Type:** Happy Path  
**Description:** Verify People page displays list of users

**Steps:**

1. Navigate to People section (from Scenario 1)
2. Wait for People page to load
3. Verify user list/table is displayed
4. Verify list shows user information (email, name, role, etc.)

**Assertions:**

- User list/table is visible
- List contains at least one user (current user)
- User information columns are displayed correctly

**Execution Strategy:** Sequential (`@sequential`, `@login`)

---

### Scenario 3: Navigate to Generate API Key Section

**Type:** Happy Path  
**Description:** Verify user can navigate to Generate API Key section

**Steps:**

1. Log in to Jivox platform
2. Wait for dashboard to load
3. Locate "People" section in left navigation menu
4. Click on "Generate API key" option (sub-option under People section)
5. Verify Generate API Key page loads

**Assertions:**

- Generate API key option is visible under People section
- Generate API key option is clickable
- Generate API Key page loads successfully

**Execution Strategy:** Sequential (`@sequential`, `@login`)

---

### Scenario 4: Create New User (Happy Path)

**Type:** Happy Path  
**Description:** Verify Admin can create a new user with valid data

**Preconditions:**

- User must have Admin role
- User must be on People management page

**Steps:**

1. Navigate to People section
2. Click "Add User" or "Create User" button (to be discovered)
3. Fill in user details:
   - Email: `testuser_${timestamp}@example.com`
   - Name: `Test User ${timestamp}`
   - Role: Select a role (e.g., Observer)
4. Click "Save" or "Create" button
5. Verify user is created successfully
6. Verify user appears in People list

**Assertions:**

- Add User button is visible and clickable
- User creation form is displayed
- Form accepts valid email and name
- User is created successfully
- Success message is displayed (if applicable)
- New user appears in People list

**Execution Strategy:** Sequential (`@sequential`, `@login`, `@critical`)

---

### Scenario 5: Create User with Invalid Email (Negative)

**Type:** Negative  
**Description:** Verify system rejects user creation with invalid email

**Steps:**

1. Navigate to People section
2. Click "Add User" button
3. Fill in user details:
   - Email: `invalid-email` (invalid format)
   - Name: `Test User`
   - Role: Select a role
4. Click "Save" button
5. Verify error message is displayed

**Assertions:**

- Error message is displayed for invalid email
- User is not created
- Form remains open with error indication

**Execution Strategy:** Sequential (`@sequential`, `@login`)

---

### Scenario 6: Assign Role to User

**Type:** Happy Path  
**Description:** Verify Admin can assign role to existing user

**Preconditions:**

- User exists in People list
- User must have Admin role

**Steps:**

1. Navigate to People section
2. Locate existing user in list
3. Click "Edit" or role assignment option (to be discovered)
4. Select a role from dropdown (e.g., Analyst)
5. Save changes
6. Verify role is assigned successfully

**Assertions:**

- Edit option is available for user
- Role dropdown is displayed
- Role can be selected
- Role assignment is saved successfully
- Updated role is displayed in user list

**Execution Strategy:** Sequential (`@sequential`, `@login`)

**Parameterized Testing:** This scenario should test with different roles:

- Observer
- Analyst
- Campaign Builder
- Creative Designer
- Trafficker
- Admin
- Support
- Clone User

---

### Scenario 7: View User Details

**Type:** Happy Path  
**Description:** Verify user can view details of existing user

**Steps:**

1. Navigate to People section
2. Locate user in list
3. Click on user name or "View" option (to be discovered)
4. Verify user details page/form is displayed
5. Verify user information is displayed correctly

**Assertions:**

- User details page/form is displayed
- User email is displayed
- User name is displayed
- User role is displayed
- Other user information is displayed (if applicable)

**Execution Strategy:** Sequential (`@sequential`, `@login`)

---

### Scenario 8: Non-Admin User Cannot Access People Management (Access Control)

**Type:** Negative / Access Control  
**Description:** Verify non-admin users cannot access People management features

**Preconditions:**

- User must have non-admin role (e.g., Advertiser, Observer)
- Use non-admin credentials from `qa3Env.nonAdminCredentials`

**Steps:**

1. Log in with non-admin credentials
2. Wait for dashboard to load
3. Attempt to navigate to People section
4. Verify access restrictions (People section may not be visible OR visible but restricted)

**Assertions:**

- People section may not be visible in navigation (if role doesn't have access)
- OR People section is visible but "Add New Person" option is disabled/hidden
- OR Attempting to access `/people/allpeople` redirects or shows access denied
- Non-admin user cannot create new users
- Non-admin user cannot edit user roles

**Execution Strategy:** Sequential (`@sequential`, `@login`, `@access-control`)

---

### Scenario 9: Non-Admin User Can View People List (Read-Only Access)

**Type:** Happy Path / Access Control  
**Description:** Verify non-admin users can view People list but cannot modify

**Preconditions:**

- User must have non-admin role with read access
- Use non-admin credentials from `qa3Env.nonAdminCredentials`

**Steps:**

1. Log in with non-admin credentials
2. Navigate to People section (if accessible)
3. Verify People list is displayed
4. Verify user information is visible
5. Attempt to click "Add New Person" button (if visible)
6. Verify "Add New Person" button is disabled or not visible

**Assertions:**

- People list is displayed (read-only access)
- User information is visible
- "Add New Person" button is disabled or not visible
- Edit/Delete actions are not available for non-admin users

**Execution Strategy:** Sequential (`@sequential`, `@login`, `@access-control`)

---

### Scenario 10: Search for User in People List

**Type:** Happy Path  
**Description:** Verify user can search for users in People list

**Steps:**

1. Navigate to People section
2. Locate search input field
3. Enter search term (user email or name)
4. Verify search results are filtered
5. Clear search and verify all users are displayed again

**Assertions:**

- Search input field is visible and functional
- Search filters results correctly
- Search results match the search term
- Clearing search shows all users again

**Execution Strategy:** Sequential (`@sequential`, `@login`)

---

### Scenario 11: Pagination in People List

**Type:** Happy Path  
**Description:** Verify pagination works correctly in People list

**Preconditions:**

- People list must have more users than displayed per page

**Steps:**

1. Navigate to People section
2. Verify pagination controls are displayed
3. Click "Next" or page number
4. Verify next page of users is displayed
5. Click "Previous" or page number
6. Verify previous page is displayed

**Assertions:**

- Pagination controls are visible
- Pagination text shows correct count (e.g., "1 to 10 of 25 People")
- Next page navigation works
- Previous page navigation works
- Page numbers are clickable

**Execution Strategy:** Sequential (`@sequential`, `@login`)

---

### Scenario 12: Edit User Details

**Type:** Happy Path  
**Description:** Verify Admin can edit existing user details

**Preconditions:**

- User exists in People list
- User must have Admin role

**Steps:**

1. Navigate to People section
2. Locate existing user in list
3. Click "Edit" button/icon for the user
4. Verify edit form is displayed with user's current information
5. Modify user details (e.g., name, role)
6. Click "Save" button
7. Verify changes are saved successfully
8. Verify updated information is displayed in People list

**Assertions:**

- Edit button/icon is visible and clickable
- Edit form is displayed with pre-filled user data
- Form fields are editable
- Changes are saved successfully
- Updated information is reflected in People list

**Execution Strategy:** Sequential (`@sequential`, `@login`, `@admin`)

---

### Scenario 13: Delete User

**Type:** Happy Path / Destructive  
**Description:** Verify Admin can delete a user

**Preconditions:**

- User exists in People list (test user created for this purpose)
- User must have Admin role
- User to delete should not be the current logged-in user

**Steps:**

1. Navigate to People section
2. Create a test user (for deletion)
3. Locate the test user in list
4. Click "Delete" button/icon for the user
5. Confirm deletion (if confirmation dialog appears)
6. Verify user is removed from People list
7. Verify user no longer appears in search results

**Assertions:**

- Delete button/icon is visible and clickable
- Confirmation dialog appears (if applicable)
- User is deleted successfully
- User is removed from People list
- User no longer appears in search results

**Execution Strategy:** Sequential (`@sequential`, `@login`, `@admin`, `@destructive`)

---

### Scenario 14: Copy/Duplicate User

**Type:** Happy Path  
**Description:** Verify Admin can copy/duplicate an existing user

**Preconditions:**

- User exists in People list
- User must have Admin role

**Steps:**

1. Navigate to People section
2. Locate existing user in list
3. Click "Copy" or "Duplicate" button/icon
4. Verify new user form is opened with pre-filled data from original user
5. Modify email (must be unique)
6. Modify other details if needed
7. Click "Add Person" or "Save" button
8. Verify new user is created successfully

**Assertions:**

- Copy/Duplicate button/icon is visible and clickable
- New user form is opened with pre-filled data
- Email field can be modified (must be unique)
- New user is created successfully
- Both original and copied users exist in People list

**Execution Strategy:** Sequential (`@sequential`, `@login`, `@admin`)

---

### Scenario 15: Filter Users by Role

**Type:** Happy Path  
**Description:** Verify user can filter People list by role

**Steps:**

1. Navigate to People section
2. Locate role filter dropdown (if available)
3. Select a role from filter dropdown
4. Verify People list shows only users with selected role
5. Clear filter or select "All"
6. Verify all users are displayed again

**Assertions:**

- Role filter dropdown is visible (if available)
- Filtering by role works correctly
- Filtered results show only users with selected role
- Clearing filter shows all users

**Execution Strategy:** Sequential (`@sequential`, `@login`)

---

### Scenario 16: Verify User Count Display

**Type:** Happy Path  
**Description:** Verify People list displays correct user count

**Steps:**

1. Navigate to People section
2. Wait for People list to load
3. Verify pagination text displays user count (e.g., "1 to 10 of 25 People")
4. Count visible user cards
5. Verify count matches pagination text

**Assertions:**

- Pagination text is displayed
- User count is accurate
- Count matches number of user cards displayed
- Pagination text format is correct

**Execution Strategy:** Sequential (`@sequential`, `@login`)

---

### Scenario 17: Create User with Duplicate Email (Negative)

**Type:** Negative  
**Description:** Verify system rejects user creation with duplicate email

**Preconditions:**

- User with email already exists in People list

**Steps:**

1. Navigate to People section
2. Note an existing user's email
3. Click "Add New Person" button
4. Fill in user details with duplicate email:
   - Email: Use existing user's email
   - Name: `Test User`
   - Role: Select a role
   - Organization: Select organization
5. Click "Add Person" button
6. Verify error message is displayed

**Assertions:**

- Error message is displayed for duplicate email
- User is not created
- Form remains open with error indication
- Error message indicates email already exists

**Execution Strategy:** Sequential (`@sequential`, `@login`)

---

### Scenario 18: Create User with Missing Organization (Negative)

**Type:** Negative  
**Description:** Verify system rejects user creation when organization is not selected

**Steps:**

1. Navigate to People section
2. Click "Add New Person" button
3. Fill in user details:
   - Email: `vivekkumar.jha+testuser_${timestamp}@jivox.com`
   - First Name: `TestUser${timestamp}`
   - Last Name: `TestLastName`
   - Role: Select a role
   - Organization: Leave empty (do not select)
4. Click "Add Person" button
5. Verify form validation prevents submission

**Assertions:**

- Form validation prevents submission
- Form remains on same page
- Error indication for missing organization (if visible)
- User is not created

**Execution Strategy:** Sequential (`@sequential`, `@login`)

---

### Scenario 19: Create User with Missing Role (Negative)

**Type:** Negative  
**Description:** Verify system rejects user creation when role is not selected

**Steps:**

1. Navigate to People section
2. Click "Add New Person" button
3. Fill in user details:
   - Email: `vivekkumar.jha+testuser_${timestamp}@jivox.com`
   - First Name: `TestUser${timestamp}`
   - Last Name: `TestLastName`
   - Organization: Select organization
   - Role: Leave empty (do not select)
4. Click "Add Person" button
5. Verify form validation prevents submission

**Assertions:**

- Form validation prevents submission
- Form remains on same page
- Error indication for missing role (if visible)
- User is not created

**Execution Strategy:** Sequential (`@sequential`, `@login`)

---

### Scenario 20: Cancel User Creation

**Type:** Happy Path  
**Description:** Verify user can cancel user creation form

**Steps:**

1. Navigate to People section
2. Click "Add New Person" button
3. Fill in some form fields (email, name)
4. Click "Cancel" button
5. Verify form is closed
6. Verify navigation returns to People list
7. Verify no user was created

**Assertions:**

- Cancel button is visible and clickable
- Form is closed when Cancel is clicked
- Navigation returns to People list
- No user was created
- Form data is not saved

**Execution Strategy:** Sequential (`@sequential`, `@login`)

---

## Elements to Discover (via Browser Interaction)

### Navigation Elements

- People section in left navigation menu
- "People" link/option (sub-option under People section)
- "Generate API key" link/option (sub-option under People section)

### People Management Page Elements

- User list/table
- Add User button
- Edit User button/icon
- View User button/icon
- User email column
- User name column
- User role column
- Search/filter input (if available)
- Pagination controls (if available)

### User Creation Form Elements

- Email input field
- Name input field
- Role dropdown/select
- Save/Create button
- Cancel button
- Error message container

### Generate API Key Page Elements

- Generate API Key button
- API Key display field
- Copy API Key button
- Regenerate API Key option (if available)

## Browser Interactions Required

1. **Navigate to People Section:**
   - Log in to platform
   - Observe left navigation menu
   - Locate People section
   - Click People option
   - Observe People management page

2. **Observe User List:**
   - Navigate to People page
   - Observe user list/table structure
   - Identify columns and data displayed
   - Identify action buttons/icons

3. **Observe User Creation Form:**
   - Click Add User button
   - Observe form fields
   - Test form validation
   - Observe success/error messages

4. **Observe Role Assignment:**
   - Click Edit on existing user
   - Observe role dropdown options
   - Test role selection
   - Observe save behavior

5. **Observe Generate API Key Page:**
   - Navigate to Generate API Key
   - Observe API key generation UI
   - Test API key generation
   - Observe API key display

## File Structure to Create

```
pages/
  └── PeoplePage.ts                    # Page Object for People management

tests/UI/people/
  └── people-section.spec.ts           # Main test file
```

## Page Objects to Create

### PeoplePage.ts

- Locators for:
  - People section navigation
  - People option link
  - Generate API key option link
  - User list/table
  - Add User button
  - Edit User button
  - View User button
  - User form fields (email, name, role)
  - Save/Cancel buttons
  - Error message containers
- Methods:
  - `navigateToPeople()` - Navigate to People section
  - `navigateToGenerateAPIKey()` - Navigate to Generate API Key
  - `clickAddUser()` - Click Add User button
  - `fillUserForm(email, name, role)` - Fill user creation form
  - `saveUser()` - Save user
  - `getUserList()` - Get user list
  - `editUser(email)` - Edit user by email
  - `viewUser(email)` - View user details
  - `assignRole(email, role)` - Assign role to user
  - `verifyUserExists(email)` - Verify user exists in list
  - `verifyPageLoaded()` - Verify People page loaded

## Execution Strategy

- **Sequential Execution:** All tests require login and navigation, so they must run sequentially
- **Tags:**
  - `@sequential` - All tests (require login and navigation)
  - `@login` - All tests (require login)
  - `@critical` - Scenario 4 (Create New User), Scenario 6 (Generate API Key)
  - `@people` - All tests
  - `@admin` - Tests requiring Admin role (Scenarios 4, 6, 12, 13, 14)
  - `@access-control` - Tests for access control and permissions (Scenarios 8, 9)
  - `@destructive` - Tests that delete data (Scenario 13)
  - `@negative` - Negative test scenarios (Scenarios 5, 7, 8, 17, 18, 19)

## Parameterized Testing Analysis

### Scenario 6: Assign Role to User

**Requires Parameterized Testing:** YES

**Reason:** Need to test role assignment with different roles

**Parameter Values:**

```typescript
const roles = [
  "Observer",
  "Analyst",
  "Campaign Builder",
  "Creative Designer",
  "Trafficker",
  "Admin",
  "Support",
  "Clone User",
];
```

**Test Pattern:** Use `test.each(roles)` to test each role assignment separately

## Notes

- Admin role is required for People management (based on user roles documentation)
- People section has two sub-options: "People" and "Generate API key"
- User roles available: Observer, Analyst, Campaign Builder, Creative Designer, Trafficker, Admin, Support, Clone User
- All UI elements need to be discovered via browser interaction in headed mode
- Use Chrome-first approach: Test in Chromium initially, then expand to Firefox/WebKit after user confirmation

## Next Steps

1. Run discovery script in headed mode to locate all elements
2. Create PeoplePage.ts with discovered locators
3. Generate test file with all scenarios
4. Run tests in Chromium first
5. After Chromium passes, expand to Firefox and WebKit (with user confirmation)
