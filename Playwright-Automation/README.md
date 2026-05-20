# Playwright Test Automation Framework

> A production-ready end-to-end test automation framework built with Playwright, TypeScript, and Cucumber BDD, optimized for AI-assisted test generation using Cursor.

---

## 📋 Table of Contents

1. [Installation and Setup](#-installation-and-setup)
2. [Cursor with Playwright MCP Setup](#-cursor-with-playwright-mcp-setup)
3. [Running Tests](#-running-tests)
4. [Writing Tests with Cursor](#-writing-tests-with-cursor)
5. [Writing Tests Manually](#-writing-tests-manually)
6. [Configuration Files](#-configuration-files)
7. [Test Architecture](#-test-architecture)
8. [Logging and Debugging](#-logging-and-debugging)

---

## 🚀 Installation and Setup

### Prerequisites

- **Node.js** (v18 or higher)
- **npm** package manager
- **Git** for version control
- **Cursor IDE** (for AI-assisted test generation)

### Step-by-Step Setup

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd AI_Automation_Playwright_Cucumber
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Install Playwright browsers**

   ```bash
   npx playwright install
   ```

4. **Configure environment**
   - Copy `.env.example` to `.env`
   - Update environment variables in `.env` file (credentials, URLs, etc.)

5. **Verify installation**
   ```bash
   npm run test:cucumber -- features/login/login.feature
   ```

**That's it! You're ready to start writing tests.** 🎉

---

## 🎯 Cursor with Playwright MCP Setup

### What is Playwright MCP?

Playwright MCP (Model Context Protocol) allows Cursor to interact with browsers directly, enabling AI to observe real application behavior and generate accurate test code.

### Setting Up Playwright MCP in Cursor

1. **No Installation Required**
   - Playwright MCP server runs via `npx`, so no global installation is needed

2. **Configure Cursor Settings**
   - Open Cursor Settings (Cmd/Ctrl + ,)
   - Navigate to "Features" → "Model Context Protocol"
   - Add Playwright MCP server configuration:
     ```json
     {
       "mcpServers": {
         "playwright": {
           "command": "npx",
           "args": ["-y", "@playwright/mcp@latest"]
         }
       }
     }
     ```
   - **Note:** The package name is `@playwright/mcp` (not `@playwright/mcp-server`)

3. **Verify MCP Connection**
   - Open Cursor Command Palette (Cmd/Ctrl + Shift + P)
   - Type "MCP" and check if Playwright MCP is connected
   - You should see Playwright tools available in Cursor

### Using Playwright MCP with This Framework

**Important:** This framework uses **headed mode browser execution** (`HEADED=true`) for test generation and healing.

**Note:** While Playwright MCP can be used for AI-assisted browser interaction, this framework's test execution uses Playwright's standard headed mode to observe actual browser behavior. MCP is optional and primarily useful for initial exploration and understanding of the application structure.

**When to use MCP:**

- Initial feature exploration and understanding
- Quick browser interaction for planning
- Observing application behavior before writing tests

**When to use framework's headed mode:**

- Actual test execution and validation
- Test generation (Planner phase)
- Test healing (Healer phase)
- All production test runs

---

## 🏃 Running Tests

### Run All Tests

```bash
npm run test:cucumber
```

### Run Specific Test File

```bash
npm run test:cucumber -- features/people/navigate-to-people.feature
```

### Run Tests with Tags

```bash
npm run test:cucumber -- --tags "@smoke"
npm run test:cucumber -- --tags "@critical and @validation"
```

### Run Tests in Headed Mode

```bash
HEADED=true npm run test:cucumber
```

### Run Tests with Environment Variables

```bash
TEST_ENV=qa1 BROWSER=chromium HEADED=true npm run test:cucumber
```

### Common Environment Variables

| Variable   | Values                          | Purpose                     |
| ---------- | ------------------------------- | --------------------------- |
| `TEST_ENV` | `qa1`, `qa2`, `qa3`, `qa4`      | Select test environment     |
| `BROWSER`  | `chromium`, `firefox`, `webkit` | Select browser              |
| `HEADED`   | `true`, `false`                 | Run in headed/headless mode |
| `PARALLEL` | `true`, `false`                 | Enable parallel execution   |

---

## ✍️ Writing Tests with Cursor

### Step 1: Provide Platform/Feature Knowledge

Before generating tests, provide Cursor with context about the feature:

**Example:**

```
I want to test the "Create User" feature in the People section.
The feature allows admins to create new users with:
- Email (required, must be valid email format)
- First Name (required)
- Last Name (required)
- Organization (required, dropdown selection)
- Role (required, dropdown: Admin, Observer, Editor)

Validation rules:
- Email must be unique
- All required fields must be filled
- Organization must be selected from dropdown
```

### Step 2: Update Knowledge

Instruct Cursor to update its knowledge:

**Prompt:**

```
Please read and update your knowledge about the People section:
1. Read all knowledge files in knowledge/ and platform-knowledge/ directories
2. Update platform-knowledge with the information I provided about the Create User feature
3. Store any stable selectors or patterns you discover
```

### Step 3: Generate Test Cases

Use this prompt template to generate tests:

**Prompt Template:**

```
Generate test cases for [FEATURE_NAME] following the Planner → Generator → Healer pattern:

1. **Planner Phase:**
   - Read ALL knowledge files first
   - Run a test in headed mode to observe the actual page
   - Create a detailed test plan in test-plans/[feature]/test-plan-[scenario].md
   - Generate feature file in features/[feature]/[scenario].feature
   - Use Gherkin syntax with Background section for login
   - Include both happy path and validation scenarios

2. **Generator Phase:**
   - Generate step definitions in step-definitions/[feature]/[scenario].steps.ts
   - Generate action files in actions/[feature]/[scenario].actions.ts
   - Use Page Object Model pattern
   - Follow all framework rules in .prompt-rules/
   - Generate ONE scenario at a time, run it, wait for it to pass before proceeding

3. **Important Rules:**
   - MUST run tests in headed mode (HEADED=true)
   - MUST observe actual browser behavior before writing code
   - MUST use Background section for login (no .auth or cookies)
   - MUST follow file structure conventions
   - MUST add Allure reporting tags and metadata
   - MUST use validation logging for assertions

Please start with the Planner phase and wait for my confirmation before proceeding to Generator phase.
```

### Step 4: Handle Test Failures (Healer Pattern)

When a test fails, use this prompt to trigger automatic healing:

**Prompt:**

```
The test [SCENARIO_NAME] in features/[feature]/[scenario].feature is failing.

Please follow the Healer pattern:
1. Run the failing test in headed mode to observe the actual failure
2. Complete the discovery checklist:
   - Capture screenshot of the failure
   - Capture page HTML
   - Test locators in browser console
   - Document actual error messages
3. Identify the root cause
4. Fix the code based on actual observations (not assumptions)
5. Update knowledge if new patterns are discovered
6. Re-run the test to verify the fix

Please start by running the test in headed mode and observing the failure.
```

**Alternative Short Prompt:**

```
Fix the failing test: [SCENARIO_NAME]
```

The framework will automatically detect that browser interaction is required and follow the Healer pattern.

---

## 📝 Writing Tests Manually

If you prefer to write tests manually, follow these guidelines:

### Feature Files (`features/**/*.feature`)

- ✅ Use Gherkin syntax (Given-When-Then)
- ✅ Include Background section for login (required)
- ✅ Use descriptive scenario names
- ✅ Add tags: `@allure.feature`, `@allure.story`, `@severity`
- ✅ Use Scenario Outlines for parameterized tests
- ❌ Don't use `.auth()` or cookie-based authentication
- ❌ Don't hardcode URLs or credentials

### Step Definitions (`step-definitions/**/*.steps.ts`)

- ✅ Map each Gherkin step to a function
- ✅ Use `this.page` from Cucumber World
- ✅ Call action methods from `actions/` directory
- ✅ Add Allure metadata (description, parameters, links)
- ✅ Attach screenshots on failure
- ❌ Don't write page interaction logic directly in steps
- ❌ Don't duplicate code (use action files)

### Action Files (`actions/**/*.actions.ts`)

- ✅ Encapsulate reusable actions
- ✅ Use Page Object Model (call methods from `pages/`)
- ✅ Return meaningful values
- ✅ Use validation logging (`logErrorValidation`, `logPopupValidation`)
- ✅ Add Allure custom steps
- ❌ Don't access `this.page` directly (use page objects)
- ❌ Don't hardcode selectors (use page object methods)

### Page Objects (`pages/**/*.ts`)

- ✅ Extend `BasePage` class
- ✅ Use stable locators (data-testid, role, text)
- ✅ Implement methods for page interactions
- ✅ Handle waiting and error cases
- ✅ Use helper methods from `BasePage`
- ❌ Don't use brittle selectors (CSS classes, XPath)
- ❌ Don't mix page logic with test logic

---

## ⚙️ Configuration Files

| File                       | Purpose                                                                 |
| -------------------------- | ----------------------------------------------------------------------- |
| `.config/cucumber.config.js` | Cucumber BDD configuration (feature files, step definitions, reporters) |
| `playwright.config.ts`     | Playwright configuration for discovery scripts only                     |
| `.config/allure.config.js` | Allure reporting configuration                                          |
| `tsconfig.json`            | TypeScript compiler settings                                            |
| `.config/eslint.config.js` | Code quality and linting rules                                          |
| `.prettierrc`              | Code formatting rules                                                   |
| `.env`                     | Environment variables (credentials, URLs, logger settings)              |
| `config/environments/*.ts` | Environment-specific configurations (QA1, QA2, QA3, QA4)                |

---

## 🏗️ Test Architecture

### How Feature Files, Step Definitions, and Actions Interact

```
┌─────────────────────────────────────────────────────────────┐
│                    Feature File (.feature)                  │
│  ┌───────────────────────────────────────────────────────┐  │
│  │ Background:                                           │  │
│  │   Given I am logged in                                │  │
│  │                                                         │  │
│  │ Scenario: Create User                                  │  │
│  │   When I fill the user form                            │  │
│  │   And I submit the form                                │  │
│  │   Then I should see success message                    │  │
│  └───────────────────────────────────────────────────────┘  │
└───────────────────────┬─────────────────────────────────────┘
                        │
                        │ Maps to
                        ▼
┌─────────────────────────────────────────────────────────────┐
│              Step Definitions (.steps.ts)                   │
│  ┌───────────────────────────────────────────────────────┐  │
│  │ When('I fill the user form', async function() {       │  │
│  │   await fillUserForm(this.page, userData);            │  │
│  │ });                                                    │  │
│  │                                                         │  │
│  │ Then('I should see success message', async function() { │  │
│  │   await verifySuccessMessage(this.page);               │  │
│  │ });                                                    │  │
│  └───────────────────────────────────────────────────────┘  │
└───────────────────────┬─────────────────────────────────────┘
                        │
                        │ Calls
                        ▼
┌─────────────────────────────────────────────────────────────┐
│                  Action Files (.actions.ts)                │
│  ┌───────────────────────────────────────────────────────┐  │
│  │ async function fillUserForm(page, userData) {         │  │
│  │   const peoplePage = new PeoplePage(page);            │  │
│  │   await peoplePage.fillAddPersonForm(userData);        │  │
│  │ }                                                      │  │
│  │                                                         │  │
│  │ async function verifySuccessMessage(page) {            │  │
│  │   const peoplePage = new PeoplePage(page);            │  │
│  │   await peoplePage.verifySuccessPopup();              │  │
│  │ }                                                      │  │
│  └───────────────────────────────────────────────────────┘  │
└───────────────────────┬─────────────────────────────────────┘
                        │
                        │ Uses
                        ▼
┌─────────────────────────────────────────────────────────────┐
│                   Page Objects (.ts)                        │
│  ┌───────────────────────────────────────────────────────┐  │
│  │ class PeoplePage extends BasePage {                    │  │
│  │   async fillAddPersonForm(userData) {                 │  │
│  │     await this.page.fill('[name="email"]', ...);      │  │
│  │     await this.selectFromDropdown(...);               │  │
│  │   }                                                    │  │
│  │                                                         │  │
│  │   async verifySuccessPopup() {                        │  │
│  │     await this.page.waitForSelector(...);             │  │
│  │   }                                                    │  │
│  │ }                                                      │  │
│  └───────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
```

**Key Points:**

- Feature files define **what** to test (Gherkin scenarios)
- Step definitions map **Gherkin steps** to **action functions**
- Action files contain **reusable test logic** (form filling, verification)
- Page objects contain **page interaction methods** (locators, element interactions)

---

## 📊 Logging and Debugging

### When a Test Fails

Check these logs in order:

#### 1. **Failure Log** (`test-artifacts/failures/`)

- **What it contains:** Complete failure context (error message, stack trace, page URL, browser type, artifacts paths)
- **When to check:** Always check first for quick failure overview
- **File format:** `failure-[scenario-name]-[timestamp].json`

#### 2. **Test Execution Log** (`test-artifacts/logs/`)

- **What it contains:** Step-by-step execution log with timings, actions performed, page navigations
- **When to check:** To understand what happened before the failure
- **File format:** `test-execution-[timestamp].log`
- **Note:** Auto-deleted if test passes, kept if test fails

#### 3. **Validation Log** (`test-artifacts/validation-logs/`)

- **What it contains:** All validation assertions (expected vs actual values, status, page URL)
- **When to check:** When validation assertions fail or to verify expected behavior
- **File format:** `validation-[scenario-name]-[timestamp].json` and `.txt`

#### 4. **Network Log** (`test-artifacts/network-logs/`)

- **What it contains:** All network requests/responses, API endpoints, response times, HAR file
- **When to check:** When API calls fail or to debug network issues
- **File format:** `network-[scenario-name]-[timestamp].json`, `api-endpoints-[scenario-name]-[timestamp].json`, `network-[scenario-name]-[timestamp].har`

#### 5. **Screenshots and Traces** (`test-artifacts/screenshots/`, `test-artifacts/traces/`)

- **What it contains:** Visual evidence of failure state, interactive trace file
- **When to check:** To see what the page looked like when test failed
- **File format:** `screenshot-[scenario-name]-[timestamp].png`, `trace-[scenario-name]-[timestamp].zip`

### Enabling/Disabling Logs

Control logging via environment variables in `.env`:

```bash
ENABLE_VALIDATION_LOG=true   # Enable validation logging
ENABLE_NETWORK_LOG=true       # Enable network logging
ENABLE_TEST_LOG=true          # Enable test execution logging
ENABLE_FAILURE_LOG=true       # Enable failure logging
ENABLE_API_LOG=true           # Enable API endpoint logging
ENABLE_CONSOLE_LOG=true       # Enable console logging
```

Set to `false` to disable specific loggers (useful for CI/CD or performance testing).

### Allure Report

For comprehensive test reporting:

```bash
# Generate Allure report
npm run allure:generate

# Open Allure report
npm run allure:open

# Serve Allure report (live updates)
npm run allure:serve
```

The Allure report includes:

- Test execution history and trends
- Performance metrics (test duration, API response times, page load times)
- Screenshots, traces, and logs attached to failed tests
- Custom categories and labels
- Environment information

---

## 🎓 Quick Reference

### Essential Commands

```bash
# Run all tests
npm run test:cucumber

# Run specific feature
npm run test:cucumber -- features/login/login.feature

# Run with tags
npm run test:cucumber -- --tags "@smoke"

# Run in headed mode
HEADED=true npm run test:cucumber

# Run with environment
TEST_ENV=qa1 BROWSER=chromium npm run test:cucumber

# Generate Allure report
npm run allure:generate && npm run allure:open
```

### Cursor Prompts

**Generate Tests:**

```
Generate test cases for [FEATURE] following Planner → Generator → Healer pattern.
Start with Planner phase and wait for confirmation.
```

**Fix Failing Test:**

```
Fix the failing test: [SCENARIO_NAME]
```

**Update Knowledge:**

```
Read and update knowledge about [FEATURE] from knowledge/ and platform-knowledge/ directories.
```

---

## 📚 Additional Resources

- **Framework Rules:** `.prompt-rules/` directory contains all framework conventions
- **Environment Variables:** See `docs/ENVIRONMENT_VARIABLES.md` for complete reference
- **Logger Configuration:** See `docs/LOGGER_CONFIGURATION.md` for logging setup

---

## 🤝 Contributing

When contributing to this framework:

1. Follow the **Planner → Generator → Healer** pattern
2. Read all rules in `.prompt-rules/` before making changes
3. Run tests in **headed mode** (`HEADED=true`) to observe behavior
4. Use **validation logging** for all assertions
5. Add **Allure metadata** to all tests
6. Update **knowledge files** when discovering new patterns

---

**Happy Testing!** 🚀
