# Test Plan: Login and Logout Functionality

## Test Type

**UI Tests** - Tests will be placed in `tests/UI/login/` folder

## Feature Name

**Login and Logout**

## Overview

This test plan covers the complete login and logout functionality for the Jivox IQ platform, including successful login, invalid credentials, error handling, and logout scenarios.

## Preconditions / Test Data

### Environment Configuration

- **Environment:** QA3
- **Base URL:** `https://example.com/login.html` (TODO: Use actual URL from `config/environments/qa3.ts`)
- **Credentials:** From `config/environments/qa3.ts`
  - Valid Username: `TODO` (Use `qa3Env.credentials.username`)
  - Valid Password: `TODO` (Use `qa3Env.credentials.password`)
  - Invalid Username: `invalid@example.com`
  - Invalid Password: `WrongPassword123`

### Session Management

- **CRITICAL:** Platform uses server-side session storage
- Same credentials CANNOT be used from multiple browsers simultaneously
- Tests with login MUST run sequentially (`@sequential`, `@login` tags)
- Use primary `credentials` from environment config (NOT credentialsPool) for sequential tests

## Elements Discovered via Browser Exploration

### Login Page Elements

1. **Email Input Field**
   - Location: Login form
   - Type: Textbox with label "Email"
   - Selector Strategy: `page.getByLabel('Email')` or `page.locator('#loginEmail')`
   - Validated: ✅ Yes (via browser interaction)

2. **Password Input Field**
   - Location: Login form
   - Type: Textbox with label "Password"
   - Selector Strategy: `page.getByRole('textbox', { name: 'Password' })`
   - Validated: ✅ Yes (via browser interaction)

3. **Sign In Button**
   - Location: Login form
   - Type: Button
   - State: Disabled until email and password are filled
   - Selector Strategy: `page.getByRole('button', { name: 'Sign in' })`
   - Validated: ✅ Yes (via browser interaction)

4. **Forgot Password Link**
   - Location: Login form
   - Type: Link
   - Selector Strategy: `page.getByRole('link', { name: 'Forgot your password?' })`
   - Validated: ✅ Yes (via browser interaction)

5. **Welcome. Sign In Heading**
   - Location: Login form
   - Type: Heading level 1
   - Selector Strategy: `page.getByRole('heading', { name: 'Welcome. Sign In' })`
   - Validated: ✅ Yes (via browser interaction)

### Dashboard Elements (Post-Login)

1. **Profile Dropdown**
   - Location: Upper right navigation
   - Type: Clickable element with user name "vivek"
   - Selector Strategy: `page.locator('a').filter({ hasText: 'vivek' })` or profile image
   - Validated: ✅ Yes (via browser interaction)

2. **Log Out Option**
   - Location: Profile dropdown menu
   - Type: Menu item
   - Selector Strategy: `page.getByText('Log Out')`
   - Validated: ✅ Yes (via browser interaction)

3. **Settings Option**
   - Location: Profile dropdown menu
   - Type: Menu item
   - Selector Strategy: `page.getByText('Settings')`
   - Validated: ✅ Yes (via browser interaction)

4. **Dashboard Heading**
   - Location: Main content area
   - Type: Heading level 1
   - Selector Strategy: `page.getByRole('heading', { name: 'Dashboard' })`
   - Validated: ✅ Yes (via browser interaction)

5. **Recent Activities Section**
   - Location: Dashboard main content
   - Type: Section with heading
   - Selector Strategy: `page.getByRole('heading', { name: 'Recent Activities' })`
   - Validated: ✅ Yes (via browser interaction)

## Test Scenarios

### Scenario 1: Successful Login with Valid Credentials

**Tags:** `@sequential`, `@login`, `@critical`, `@smoke`

**Preconditions:**

- User is on login page
- Valid credentials are available from environment config

**Steps:**

1. Navigate to login page (use `qa3Env.baseUrl` from `config/environments/qa3.ts`)
2. Verify login page is loaded (check for "Welcome. Sign In" heading)
3. Fill email field with valid username
4. Fill password field with valid password
5. Verify Sign in button is enabled
6. Click Sign in button
7. Wait for navigation to dashboard
8. Verify redirect to dashboard URL (`/home/dashboard`)
9. Verify Dashboard heading is visible
10. Verify Recent Activities section is visible
11. Verify user profile dropdown is visible in upper right

**Assertions:**

- Login page heading "Welcome. Sign In" is visible
- Email field accepts input
- Password field accepts input
- Sign in button becomes enabled after filling both fields
- After clicking Sign in, URL changes to `/home/dashboard`
- Dashboard heading is visible
- Recent Activities section is visible
- User profile dropdown is visible

**Execution Strategy:** Sequential (mode: 'serial')

---

### Scenario 2: Login with Invalid Email

**Tags:** `@sequential`, `@login`, `@negative`

**Preconditions:**

- User is on login page
- Invalid email credentials available

**Steps:**

1. Navigate to login page
2. Fill email field with invalid email (e.g., `invalid@example.com`)
3. Fill password field with any password
4. Click Sign in button
5. Verify error message is displayed
6. Verify user remains on login page

**Assertions:**

- Error message is displayed (verify error message text/content)
- User is NOT redirected to dashboard
- User remains on login page
- Login form is still accessible

**Execution Strategy:** Sequential (mode: 'serial')

---

### Scenario 3: Login with Invalid Password

**Tags:** `@sequential`, `@login`, `@negative`

**Preconditions:**

- User is on login page
- Valid email but invalid password

**Steps:**

1. Navigate to login page
2. Fill email field with valid email
3. Fill password field with invalid password (e.g., `WrongPassword123`)
4. Click Sign in button
5. Verify error message is displayed
6. Verify user remains on login page

**Assertions:**

- Error message is displayed
- User is NOT redirected to dashboard
- User remains on login page
- Login form is still accessible

**Execution Strategy:** Sequential (mode: 'serial')

---

### Scenario 4: Login with Empty Email

**Tags:** `@sequential`, `@login`, `@negative`, `@validation`

**Preconditions:**

- User is on login page

**Steps:**

1. Navigate to login page
2. Leave email field empty
3. Fill password field with valid password
4. Verify Sign in button remains disabled
5. Attempt to click Sign in button (if possible)
6. Verify no navigation occurs

**Assertions:**

- Sign in button is disabled when email is empty
- User cannot submit form with empty email
- No navigation occurs
- User remains on login page

**Execution Strategy:** Sequential (mode: 'serial')

---

### Scenario 5: Login with Empty Password

**Tags:** `@sequential`, `@login`, `@negative`, `@validation`

**Preconditions:**

- User is on login page

**Steps:**

1. Navigate to login page
2. Fill email field with valid email
3. Leave password field empty
4. Verify Sign in button remains disabled
5. Attempt to click Sign in button (if possible)
6. Verify no navigation occurs

**Assertions:**

- Sign in button is disabled when password is empty
- User cannot submit form with empty password
- No navigation occurs
- User remains on login page

**Execution Strategy:** Sequential (mode: 'serial')

---

### Scenario 6: Successful Logout

**Tags:** `@sequential`, `@login`, `@critical`, `@smoke`

**Preconditions:**

- User is logged in and on dashboard

**Steps:**

1. Navigate to login page and login with valid credentials
2. Verify user is on dashboard
3. Click on profile dropdown (user name in upper right)
4. Verify dropdown menu is visible
5. Click on "Log Out" option
6. Wait for navigation
7. Verify redirect to login page
8. Verify login form is visible

**Assertions:**

- Profile dropdown opens when clicked
- Log Out option is visible in dropdown
- After clicking Log Out, user is redirected to login page
- Login form is visible after logout
- User is logged out (session terminated)

**Execution Strategy:** Sequential (mode: 'serial')

---

### Scenario 7: Logout and Verify Session Termination

**Tags:** `@sequential`, `@login`, `@critical`

**Preconditions:**

- User is logged in and on dashboard

**Steps:**

1. Navigate to login page and login with valid credentials
2. Verify user is on dashboard
3. Perform logout
4. Verify redirect to login page
5. Attempt to navigate directly to dashboard URL
6. Verify user is redirected back to login page (or access denied)

**Assertions:**

- After logout, user cannot access dashboard directly
- Session is terminated
- User must login again to access dashboard

**Execution Strategy:** Sequential (mode: 'serial')

---

### Scenario 8: Forgot Password Link Navigation

**Tags:** `@sequential`, `@login`, `@navigation`

**Preconditions:**

- User is on login page

**Steps:**

1. Navigate to login page
2. Click on "Forgot your password?" link
3. Verify forgot password form is displayed
4. Verify email input field is visible in forgot password form
5. Click "Log in" link to return to login form
6. Verify login form is displayed

**Assertions:**

- Forgot password link is clickable
- Forgot password form is displayed when link is clicked
- Email input field is visible in forgot password form
- "Log in" link returns to login form
- Login form is displayed correctly

**Execution Strategy:** Sequential (mode: 'serial')

---

## Parameterized Testing Analysis

**Does this test need single scenario or multiple scenarios?**

**Answer:** Multiple scenarios - Each test scenario is independent and tests different aspects of login/logout functionality.

**Parameterized Testing Required:** NO

**Reason:**

- Each scenario tests a different aspect (successful login, invalid email, invalid password, empty fields, logout, etc.)
- These are not variations of the same scenario with different data
- Each scenario has unique steps and assertions
- No dropdown options or user roles to parameterize for login/logout functionality

**Note:** If we were testing login with different user roles, that would require parameterized testing. However, for login/logout functionality, we test the authentication mechanism itself, not role-based access.

## Execution Strategy

### Sequential Execution (Required)

- **All login/logout tests MUST run sequentially** (mode: 'serial')
- **Reason:** Platform uses server-side session storage
- **Tag:** `@sequential` and `@login` for all tests
- **Configuration:** `test.describe.configure({ mode: 'serial' })`

### Test Execution Order

1. Invalid login tests (empty fields, invalid credentials) - can run first
2. Successful login test
3. Logout tests (require successful login first)

## Tags to Assign

### Test Suite Tags

- `@sequential` - All tests require sequential execution
- `@login` - All tests involve login/logout functionality
- `@critical` - Login/logout is critical functionality
- `@smoke` - Successful login and logout are smoke tests

### Individual Test Tags

- **Scenario 1 (Successful Login):** `@sequential`, `@login`, `@critical`, `@smoke`
- **Scenario 2 (Invalid Email):** `@sequential`, `@login`, `@negative`
- **Scenario 3 (Invalid Password):** `@sequential`, `@login`, `@negative`
- **Scenario 4 (Empty Email):** `@sequential`, `@login`, `@negative`, `@validation`
- **Scenario 5 (Empty Password):** `@sequential`, `@login`, `@negative`, `@validation`
- **Scenario 6 (Successful Logout):** `@sequential`, `@login`, `@critical`, `@smoke`
- **Scenario 7 (Session Termination):** `@sequential`, `@login`, `@critical`
- **Scenario 8 (Forgot Password):** `@sequential`, `@login`, `@navigation`

## File Structure to Create

```
tests/
  UI/
    login/
      login.spec.ts                    # Main login test file
      logout.spec.ts                   # Logout test file
      invalid-credentials.spec.ts     # Invalid credentials tests
      validation.spec.ts              # Form validation tests

pages/
  LoginPage.ts                         # Login page object
  DashboardPage.ts                     # Dashboard page object (for logout)

knowledge/
  selectors/
    login-selectors.json               # Learned selectors for login elements
```

## Page Objects to Create

### 1. LoginPage (`pages/LoginPage.ts`)

- **Extends:** `BasePage`
- **Methods:**
  - `async navigateToLoginPage()` - Navigate to login URL
  - `async fillEmail(email: string)` - Fill email field
  - `async fillPassword(password: string)` - Fill password field
  - `async clickSignIn()` - Click Sign in button
  - `async login(username: string, password: string)` - Complete login flow
  - `async isSignInButtonEnabled()` - Check if Sign in button is enabled
  - `async getErrorMessage()` - Get error message text (if any)
  - `async clickForgotPassword()` - Click Forgot password link
  - `async isLoginFormVisible()` - Verify login form is visible
  - `async isWelcomeHeadingVisible()` - Verify "Welcome. Sign In" heading

### 2. DashboardPage (`pages/DashboardPage.ts`)

- **Extends:** `BasePage`
- **Methods:**
  - `async isDashboardVisible()` - Verify dashboard is loaded
  - `async clickProfileDropdown()` - Click profile dropdown
  - `async clickLogOut()` - Click Log Out option
  - `async logout()` - Complete logout flow
  - `async isProfileDropdownVisible()` - Verify profile dropdown is visible
  - `async isDashboardHeadingVisible()` - Verify Dashboard heading

## Browser Validation Required

### Elements to Validate in Browser (Before Code Generation)

All elements have been validated via browser interaction:

- ✅ Email input field
- ✅ Password input field
- ✅ Sign in button
- ✅ Forgot password link
- ✅ Profile dropdown
- ✅ Log Out option
- ✅ Dashboard heading
- ✅ Recent Activities section

### Cross-Browser Validation Required

- **MUST validate all selectors across Chromium, Firefox, and WebKit**
- **MUST validate all interactions across all three browsers**
- **MUST ensure consistent behavior across browsers**

## Test Data

### Valid Credentials

- Username: `TODO` (Use `qa3Env.credentials.username` from `config/environments/qa3.ts`)
- Password: `TODO` (Use `qa3Env.credentials.password` from `config/environments/qa3.ts`)
- Source: `config/environments/qa3.ts`

### Invalid Test Data

- Invalid Email: `invalid@example.com`
- Invalid Password: `WrongPassword123`
- Empty String: `""`

## Dependencies

- Environment config: `config/environments/qa3.ts`
- Base Page: `src/framework/base-page.ts`
- Test Fixture: `Fixtures/test-base.ts`
- Session Management: Platform uses server-side session storage

## Related Features

- Account Navigation (after login)
- Personal Settings (accessible after login)
- User Authentication Workflow
- Session Management

## Notes

1. **Session Management:** Tests MUST run sequentially due to server-side session storage
2. **Error Messages:** Need to verify actual error message text during code generation
3. **Button State:** Sign in button is disabled until both email and password are filled
4. **Logout Flow:** Logout redirects to login page immediately
5. **Cross-Browser:** All selectors and interactions must work on Chromium, Firefox, and WebKit

## Browser Exploration Summary

### Login Page

- URL: `TODO` (Use `qa3Env.baseUrl` from `config/environments/qa3.ts`)
- Elements discovered: Email field, Password field, Sign in button, Forgot password link
- Button behavior: Disabled until both fields are filled

### Dashboard (Post-Login)

- URL: `TODO` (Use `qa3Env.baseUrl.replace('/login.html', '') + '/home/dashboard'` or construct from environment config)
- Elements discovered: Profile dropdown, Log Out option, Dashboard heading, Recent Activities section
- Logout behavior: Redirects to login page immediately

### Logout Flow

- Profile dropdown → Log Out → Redirects to login page
- Session is terminated on logout

---

**Plan Created:** 2025-01-XX  
**Browser Exploration Completed:** ✅ Yes  
**Ready for Code Generation:** ⏳ Waiting for user confirmation
