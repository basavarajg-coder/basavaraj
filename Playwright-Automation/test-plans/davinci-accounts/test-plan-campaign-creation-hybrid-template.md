# Test Plan: Campaign Creation by Selecting Hybrid Template

## Test Type

**UI Tests** – Tests will be placed in `tests/features/davinci-accounts/` folder.

## Feature Name

**Campaign Creation with Hybrid Template** – Creating a campaign in Davinci Account and selecting a Hybrid Display Template (created in Template Account) as the campaign template.

## Overview

This test plan covers **campaign creation in Davinci Account when the user selects a Hybrid template** during the Create Campaign flow. Hybrid templates are created in Template Account from Hybrid ads (product feed + Creative Asset Source). Once created, they appear in Davinci Account and can be selected when creating a new campaign.

**References:**

- `platform-knowledge/features/davinci-account.md` – Campaign creation flow, template selection
- `platform-knowledge/workflows/hybrid-display-template-workflow.md` – Hybrid template definition and integration with campaign creation
- `test-plans/templates/test-plan-hybrid-template-creation.md` – Hybrid template creation (prerequisite)

**High-level flow:**

1. **Prerequisite:** A Hybrid template exists in Template Account (created from a Hybrid ad).
2. User navigates to **Davinci Account** → Campaigns page.
3. User clicks **Create Campaign**.
4. In the campaign creation flow, user **selects the Hybrid template** (from templates available from Template Account).
5. User configures campaign settings (name, media channel, and other options as per UI).
6. User saves as Draft or activates/launches the campaign.
7. Campaign appears in the campaign list and uses the Hybrid template.

**Note:** Exact UI steps for the Create Campaign wizard (template selection step, dropdown/modal, and required fields) must be discovered in **headed mode** and documented. This plan defines scenarios and assertions; selectors and step order may be refined after discovery.

## Preconditions / Test Data

### Environment Configuration

- **Environment:** Set via `TEST_ENV` (defaults to `qa3`).
- **Base URL / Credentials:** Use `getEnvConfig()` from `src/utils/env-helper`; values from `config/environments/<env>.ts`.
- **Davinci Account:** Use `envConfig.davinciAccountId` and `envConfig.davinciAccountName` for navigation and direct URL (`/retailmedia/{davinciAccountId}/campaign`).

### Test Data Requirements

**Prerequisites (must exist before test run):**

- **Hybrid template:** At least one Hybrid template created in Template Account (e.g. via flow in `test-plan-hybrid-template-creation.md`). Template name is environment-specific (e.g. from `config/test-data/template-creation.ts` or a known Hybrid template name for the env).
- **Media channel:** At least one media channel synced to the Davinci Account (required for campaign activation in many setups; see `platform-knowledge/features/davinci-account.md` – Settings → Media Channel Setting). For draft-only scenarios, confirm if media channel is mandatory.

**Campaign creation test data (use placeholders; load from config or test data file):**

- **Hybrid template name:** Name of the Hybrid template to select (environment-specific; e.g. from test data or config).
- **Campaign name:** Unique per run (e.g. prefix + timestamp) to avoid duplicates.
- **Media channel:** If required in UI, select from synced channels (option name/label to be discovered in headed mode).
- **Other required fields:** Any additional mandatory fields in the Create Campaign wizard (to be discovered and documented).

**Suggested test data structure:**

- Add campaign-creation test data to a dedicated file (e.g. `config/test-data/campaign-creation.ts`) or extend an existing config:
  - `hybridTemplateName` (or template name prefix) per environment
  - `campaignNamePrefix` per environment for unique campaign names
  - Optional: media channel name/label per environment if needed for parameterized tests

### Session Management

- Tests that perform login MUST run sequentially (`@sequential`, `@login`).
- Use primary `credentials` from environment config. Auth state reuse is supported via existing hooks.

## Cross-Feature Impact Analysis

### Features Affected by Campaign Creation with Hybrid Template

1. **Template Account – Hybrid template creation**
   - Hybrid template must exist before this flow. Campaign creation validates that the template appears in Davinci and can be used.
   - **Verification scenario:** After creating a Hybrid template in Template Account, navigate to Davinci Account, start Create Campaign, and verify that template appears in template selection.

2. **Davinci Account – Campaign list and management**
   - New campaign appears in the campaign list; status (Draft/Activated/etc.) and actions (Edit, Download, Delete) apply.
   - **Verification scenario:** After creating a campaign with Hybrid template, verify campaign appears in list with expected name and status.

3. **Media channels**
   - Campaign creation may require or offer media channel selection; channels are synced in Settings.
   - **Verification scenario:** If media channel is required, verify only synced channels are available (or error is clear when none exist).

### Verification Scenarios for Affected Features

- **Verify Hybrid template appears in campaign creation template selection**
  - Create or identify a Hybrid template in Template Account → Navigate to Davinci Account → Click Create Campaign → In template selection step, verify the Hybrid template is listed and selectable.
  - Tags: `@verification`, `@cross-feature`, `@davinci-account`, `@hybrid`, `@templates`

- **Verify campaign created with Hybrid template appears in campaign list**
  - Create campaign with Hybrid template (draft or activated as per env) → Return to Campaigns list → Verify campaign name and status.
  - Tags: `@verification`, `@cross-feature`, `@davinci-account`, `@campaigns`

## Test Scenarios

### 1. Happy path: Create campaign by selecting Hybrid template (parameterized where applicable)

**Scenario:** User creates a new campaign in Davinci Account and selects the Hybrid template during the Create Campaign flow; campaign is saved (Draft or Activated as per configuration/discovery).

**Purpose:** Validate end-to-end campaign creation with Hybrid template selection.

**Steps:**

1. Given I navigate to the login page (or use auth state)
2. And I am on the dashboard
3. When I navigate to Davinci Account Campaigns page
4. Then the Campaigns page should load successfully
5. And the Create Campaign button should be visible
6. When I click the Create Campaign button
7. Then the campaign creation flow (wizard/page) should be displayed
8. When I reach the template selection step (or equivalent – to be refined after discovery)
9. Then available templates from Template Account should be displayed
10. And the Hybrid template "<Hybrid Template Name>" should be present in the template list (or searchable/selectable)
11. When I select the Hybrid template "<Hybrid Template Name>"
12. And I complete any required campaign configuration (campaign name, media channel if required, and other mandatory fields – to be refined after discovery)
13. And I save or submit the campaign (Save as Draft / Activate / equivalent)
14. Then I should be returned to the Campaigns list (or see success confirmation)
15. And the new campaign "<Campaign Name>" should appear in the campaign list
16. And the campaign status should be as expected (e.g. Draft or Activated)

**Expected result:**

- Campaign is created successfully using the selected Hybrid template.
- Campaign appears in the campaign list with correct name and status.
- Campaign can be edited/managed (Edit, Download, Delete) as per existing Davinci behavior.

**Parameterized:** Hybrid Template Name, Campaign Name (and optionally Media Channel, other fields) – from test data. Examples table can be populated from config/test data.

**Tags:** `@sequential`, `@login`, `@davinci-account`, `@campaign-creation`, `@hybrid`, `@critical`, `@smoke`, `@happy-path`, `@allure.epic.Campaign_Management`, `@allure.feature.Campaign_Creation_Hybrid_Template`

---

### 2. Verify Hybrid template is available in campaign creation template selection

**Scenario:** When user starts Create Campaign, the Hybrid template created in Template Account is available in the template selection step.

**Purpose:** Ensure Hybrid templates flow from Template Account to Davinci Account and are offered during campaign creation.

**Steps:**

1. Given a Hybrid template exists in Template Account (by name from test data or prior step)
2. And I am on the dashboard
3. When I navigate to Davinci Account Campaigns page
4. And I click the Create Campaign button
5. Then the campaign creation flow should be displayed
6. When I reach the step where template is selected (dropdown, list, or search – to be discovered)
7. Then the Hybrid template "<Hybrid Template Name>" should be visible/selectable in the template selection
8. And I can select the Hybrid template successfully

**Expected result:**

- Hybrid template appears in template selection; user can select it.

**Tags:** `@sequential`, `@login`, `@davinci-account`, `@campaign-creation`, `@hybrid`, `@verification`, `@templates`

---

### 3. Create campaign with Hybrid template – Draft only (minimal required fields)

**Scenario:** User creates a campaign with Hybrid template by filling only the minimum required fields and saves as Draft (if supported).

**Steps:**

1. Navigate to Davinci Account Campaigns page
2. Click Create Campaign
3. Select the Hybrid template (from test data)
4. Fill only mandatory fields (e.g. campaign name; other required fields to be discovered)
5. Save as Draft (or equivalent)
6. Verify redirect to campaign list and campaign appears with status Draft
7. Verify campaign name and template association (if visible in list or detail)

**Expected result:**

- Campaign is created in Draft state with Hybrid template; minimal required fields are sufficient.

**Tags:** `@sequential`, `@login`, `@davinci-account`, `@campaign-creation`, `@hybrid`, `@draft`, `@validation`

---

### 4. Search or filter for Hybrid template in template selection (if UI supports search/filter)

**Scenario:** If the campaign creation template selection supports search or filter, user can find the Hybrid template by name.

**Steps:**

1. Navigate to Davinci Account → Create Campaign
2. Reach template selection step
3. If search/filter exists: Enter Hybrid template name (or partial name) in search/filter
4. Verify results show the Hybrid template
5. Select the Hybrid template and proceed
6. Complete and save campaign (or cancel after selection verification)

**Expected result:**

- Search/filter narrows to the Hybrid template; selection works.

**Tags:** `@sequential`, `@login`, `@davinci-account`, `@campaign-creation`, `@hybrid`, `@ui`, `@search`

**Note:** Run only if discovery confirms search/filter on template selection.

---

### 5. Campaign list shows campaign created with Hybrid template

**Scenario:** After creating a campaign with Hybrid template, the campaign appears in the Campaigns list with correct name, status, and optional template indicator (if shown).

**Steps:**

1. Create a campaign with Hybrid template (use scenario 1 or 3)
2. Return to Campaigns list (if not already there)
3. Verify campaign name is present in the table
4. Verify status (Draft/Activated as applicable)
5. Verify columns (Campaign Name, Media Channel, Date Created, Date Modified, Status, Actions) display as expected
6. Optionally: Open Edit or view detail and confirm template (Hybrid) is reflected if UI exposes it

**Expected result:**

- Campaign is listed correctly and can be managed from the list.

**Tags:** `@sequential`, `@login`, `@davinci-account`, `@campaigns`, `@hybrid`, `@regression`

---

### 6. Navigate to Create Campaign from Davinci Campaigns page

**Scenario:** User can open the Create Campaign flow from the Davinci Account Campaigns page.

**Steps:**

1. Navigate to Davinci Account Campaigns page
2. Verify Create Campaign button is visible and enabled
3. Click Create Campaign
4. Verify campaign creation flow (wizard or page) opens
5. Verify at least one step (e.g. template selection or campaign name) is visible

**Expected result:**

- Create Campaign entry point works; flow starts successfully.

**Tags:** `@sequential`, `@login`, `@davinci-account`, `@campaign-creation`, `@ui`, `@navigation`

---

## Parameterized Testing Analysis

- **Scenario 1:** Use Scenario Outline if multiple Hybrid template names or campaign name variants are tested; load from `config/test-data/` (e.g. `campaign-creation.ts` or `template-creation.ts` for template names).
- **Scenarios 2–5:** Single scenarios or parameterized by environment (template name, campaign name prefix).
- **Examples table:** Populate from test data; use `generateUniqueCampaignName(prefix)` or equivalent for unique campaign names; no hardcoded credentials or URLs.

## Execution Strategy

- **Sequential:** All scenarios use `@sequential`, `@login`.
- **Chrome-first:** Implement and stabilize on Chromium; then expand to other browsers if needed.
- **Run command (example):**  
  `npm run test:cucumber -- tests/features/davinci-accounts/campaign-creation-hybrid-template.feature --project=chromium --headed`

## Tags to Assign

- `@sequential`, `@login` – all scenarios
- `@davinci-account`, `@campaign-creation`, `@hybrid` – all scenarios
- `@critical`, `@smoke` – happy path (scenario 1)
- `@verification`, `@cross-feature`, `@templates` – scenario 2
- `@validation`, `@draft` – scenario 3
- `@ui`, `@search`, `@navigation`, `@regression` – as indicated per scenario
- Allure: `@allure.epic.Campaign_Management`, `@allure.feature.Campaign_Creation_Hybrid_Template`, `@allure.severity.critical` (happy path), `@allure.severity.normal` (others as appropriate)

## Elements to Discover (Headed Mode – Mandatory)

Discovery must be done in **headed mode** before or during implementation. Document:

1. **Campaigns page**
   - Create Campaign button (existing locators in `davinci-account.md` / `DavinciCampaignsPage` may be reused).

2. **Create Campaign flow (wizard or multi-step form)**
   - Entry point after clicking Create Campaign (URL change, modal, or new page).
   - Steps/sections: e.g. Template selection → Campaign name → Media channel → Other settings → Save/Activate.
   - Template selection UI: dropdown, list, search, or modal; exact labels and structure.
   - How to identify/select a template by name (e.g. Hybrid template name).
   - Required vs optional fields per step.
   - Buttons: Next, Back, Save as Draft, Activate, Cancel.

3. **Template selection step**
   - Locator for template list/dropdown/search.
   - How Hybrid template name appears (exact text or pattern).
   - Selection control (click row, radio, dropdown option).

4. **Campaign name and other mandatory fields**
   - Campaign name field label and locator.
   - Media channel selector (if required) and options.
   - Any other mandatory fields and validation messages.

5. **Success and list**
   - Success message or redirect after save/activate.
   - Campaign list table and how new campaign appears (name, status column).

**Locator priority:** getByTestId → getByRole → getByLabel → getByText → scoped CSS. Avoid XPath and brittle class-based selectors.

## File Structure to Create

- **Feature file:** `tests/features/davinci-accounts/campaign-creation-hybrid-template.feature`
- **Step definitions:** `tests/step-definitions/davinci-accounts/create-Nonint-HybridCampain.steps.ts`
- **Action file:** `tests/actions/davinci-accounts/create-Nonint-HybridCampain.actions.ts`
- **Page objects:** Extend or reuse `pages/davinci-accounts/DavinciCampaignsPage.ts`; add methods for Create Campaign flow (template selection, campaign name, save/activate) as discovered. New page class for campaign creation wizard if flow is multi-page or complex.
- **Test data:** Add `config/test-data/campaign-creation.ts` (or equivalent) with `hybridTemplateName`, `campaignNamePrefix` per environment; or reuse/expand `template-creation.ts` for Hybrid template names.

## Dependencies

- **Existing:** Davinci Account navigation and Campaigns page (see `davinci-account-navigation.feature` and `test-plan-davinci-account-navigation.md`).
- **Prerequisite:** At least one Hybrid template created in Template Account (see `test-plan-hybrid-template-creation.md` and Hybrid template creation feature).
- **Optional:** Media channel synced to Davinci Account (confirm during discovery if required for Create Campaign).

## References

- **Platform knowledge:** `platform-knowledge/features/davinci-account.md`, `platform-knowledge/workflows/hybrid-display-template-workflow.md`
- **Test plans:** `test-plans/templates/test-plan-hybrid-template-creation.md`, `test-plans/davinci-accounts/test-plan-davinci-account-navigation.md`
- **Existing feature:** `tests/features/davinci-accounts/davinci-account-navigation.feature`
- **Jivox docs:** DaVinci Commerce campaign creation and template usage (links in davinci-account.md)

---

**Document version:** 1.0  
**Last updated:** 2025-02-12
