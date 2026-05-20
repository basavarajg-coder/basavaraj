# Test Cases: Creating DaVinci Commerce Accounts

**Test plan:** [test-plan-creating-davinci-accounts.md](./test-plan-creating-davinci-accounts.md)  
**Source documentation:** [Creating DaVinci Accounts](https://docs.davincicommerce.ai/commerce-media-campaign-manager/Creating-DaVinci-Accounts)  
**User roles:** [User Roles](https://docs.davincicommerce.ai/commerce-media-campaign-manager/user-roles)  
**Feature file:** `tests/commerce-media-campaign-manager/features/Accounts/creating-davinci-account.feature`  
**Last updated:** 2026-05-20

---

## Test case summary

| Test Case ID | Title | Priority | Type | Doc section | Automated |
|--------------|-------|----------|------|-------------|-----------|
| TC-DAV-ACC-001 | Create Campaign Manager account — happy path | P0 | Functional | Steps 1–5 | Yes |
| TC-DAV-ACC-002 | Verify account in CMCM advertisers hub | P0 | Functional | Post Step 5 | Yes* |
| TC-DAV-ACC-003 | Open Retail Media campaigns from new account | P0 | Functional | Navigation | Yes |
| TC-DAV-ACC-004 | Add people to Campaign Manager account | P0 | Functional | Adding People | No |
| TC-DAV-ACC-005 | Cancel account creation — no account created | P1 | Functional | — | Yes |
| TC-DAV-ACC-006 | Validation — all required fields empty | P1 | Negative | Steps 3–4 | Yes |
| TC-DAV-ACC-007 | Validation — missing Advertiser Account Name | P1 | Negative | Step 3 | Yes |
| TC-DAV-ACC-008 | Validation — missing Select Retailer | P1 | Negative | Step 4 | Yes |
| TC-DAV-ACC-009 | Account type switches form fields | P1 | UI | Step 2 | Yes |
| TC-DAV-ACC-010 | Duplicate advertiser account name | P2 | Negative | Multiple accounts | No |
| TC-DAV-ACC-011 | Non-admin cannot create account | P0 | Security | Admin only | No |
| TC-DAV-ACC-012 | Non-admin cannot add people | P1 | Security | Admin only | No |
| TC-DAV-ACC-013 | Multiple accounts under same retailer | P2 | Functional | Multiple accounts | No |
| TC-DAV-ACC-014 | Add people — invalid email | P1 | Negative | Adding People | No |
| TC-DAV-ACC-015 | Add people — duplicate user | P2 | Negative | Adding People | No |
| TC-DAV-ACC-016 | Help tooltips on Add New Account form | P3 | UI | — | No |

\*TC-DAV-ACC-002 is asserted in automation within `TC-DAV-ACC-001` scenario (`Then the created DaVinci account should appear in Commerce Media Campaign Manager`).

---

## Quick reference (steps and expected results)

| ID | Steps (summary) | Expected result (summary) |
|----|-----------------|---------------------------|
| **001** | Login admin → All Accounts → Add New Account → Campaign Manager → name + retailer → submit | Success message; account in CMCM |
| **002** | Open CMCM → `/retailmedia/advertisers` → search account name | Advertiser card visible |
| **003** | CMCM → search account → click card | URL `/retailmedia/{id}/campaign`; Create Campaign visible |
| **004** | Account card → Add People → email + role → submit | User added; confirmation shown |
| **005** | Add New Account → fill form → Cancel → search CMCM | Account not in CMCM |
| **006** | Campaign Manager → leave name + retailer empty → submit | Validation; no account created |
| **007** | Campaign Manager → retailer set → name empty → submit | Name validation; no account |
| **008** | Campaign Manager → name set → retailer empty → submit | Retailer validation; no account |
| **009** | Toggle Content Studio vs Campaign Manager | Correct fields + submit label per type |
| **010** | Create same name twice (same retailer) | Document duplicate policy (error or allow) |
| **011** | Non-admin → Add New Account / direct URL | No create; access blocked |
| **012** | Non-admin → Add People on card | Action blocked or rejected |
| **013** | Create two accounts, same retailer, different names | Both in CMCM; both open campaigns |
| **014** | Add People → `not-an-email` → submit | Email validation error |
| **015** | Add same user twice | Error or idempotent — document behavior |
| **016** | Click **?** help on form fields | Tooltips / help text shown |

---

## UI reference (documentation vs live UI)

| Documentation | Typical UI label |
|---------------|------------------|
| Campaign Manager | **Campaign Manager** radio on Add New Account |
| Content Studio (comparison) | **Content Studio** radio |
| Add Campaign Manager Account | **Add DaVinci Commerce Account** / **+ Add DaVinci Account** |
| Retailer Organisation | **Select Retailer** (searchable dropdown) |

**Listing after save:** Campaign Manager accounts appear in **Commerce Media Campaign Manager** (`/retailmedia/advertisers`), **not** Content Studio **All Accounts**.

---

## TC-DAV-ACC-001 — Create Campaign Manager account (happy path)

| Field | Value |
|-------|--------|
| **Priority** | P0 |
| **Type** | Functional |
| **Module** | Commerce Content Studio → Add New Account |
| **Doc reference** | [Creating a New Campaign Manager Account](https://docs.davincicommerce.ai/commerce-media-campaign-manager/Creating-DaVinci-Accounts#creating-a-new-campaign-manager-account) — Steps 1–5 |
| **Automation** | `Scenario: TC-DAV-ACC-001 Admin creates a DaVinci Commerce account with required fields` |

### Objective

Verify an admin completes documentation Steps 1–5 and creates a new Campaign Manager (DaVinci Commerce) advertiser account with required fields only.

### Preconditions

1. User has **Admin** role with permission to create accounts.
2. User can log in to DaVinci Commerce platform.
3. Target **retailer organisation** exists in **Select Retailer**.
4. Tests run **sequentially** (`@sequential`, `@login`) — no parallel session for same user.

### Test data

| Field | Value |
|-------|--------|
| Account type | **Campaign Manager** |
| Advertiser Account Name | `AutoDaVinci<timestamp>` (unique per run) |
| Select Retailer | `DaVinciAutomation` or env `organization` (`<from-config>`) |
| Link GCM Advertiser Account | Not set (optional) |

### Test steps

| Step | Doc | Action |
|------|-----|--------|
| 1 | Step 1 | Log in as **admin**. Open **Commerce Content Studio** from `/home`. Navigate to **All Accounts** (`/accounts/allaccounts`). Click **Add New Account** (top right). |
| 2 | — | Verify URL contains `/accounts/newaccount` and heading **Add New Account** is visible. |
| 3 | Step 2 | Under **Select Account Type**, select **Campaign Manager**. |
| 4 | Step 3 | Enter unique value in **Advertiser Account Name** \*. |
| 5 | Step 4 | Open **Select Retailer** and select the test **retailer organisation**. |
| 6 | Step 5 | Click **Add Campaign Manager Account** / **Add DaVinci Commerce Account**. |

### Expected results

| # | Expected result |
|---|-----------------|
| E1 | Success notification for account creation is displayed. |
| E2 | No error banner remains on the form. |
| E3 | Account is persisted and discoverable in CMCM (TC-DAV-ACC-002). |

### Post-conditions

- New Campaign Manager account exists under selected retailer.
- Account available for CMCM workflows after media channel setup.

---

## TC-DAV-ACC-002 — Verify new account in CMCM advertisers hub

| Field | Value |
|-------|--------|
| **Priority** | P0 |
| **Type** | Functional |
| **Module** | Commerce Media Campaign Manager → Advertisers |
| **Doc reference** | Post–Step 5 listing behaviour |
| **Depends on** | TC-DAV-ACC-001 |
| **Automation** | Included in TC-DAV-ACC-001 (`Then the created DaVinci account should appear in Commerce Media Campaign Manager`) |

### Objective

Confirm the newly created Campaign Manager account appears on the **CMCM advertisers hub**, not Content Studio All Accounts.

### Preconditions

1. TC-DAV-ACC-001 completed successfully.
2. **Advertiser Account Name** from TC-DAV-ACC-001 is known.

### Test data

| Field | Value |
|-------|--------|
| Search term | Advertiser Account Name from TC-DAV-ACC-001 |
| Account key | Name with spaces removed (e.g. `AutoDaVinci1779...`) for `data-testid` |

### Test steps

| Step | Action |
|------|--------|
| 1 | From home, open **Commerce Media Campaign Manager**. |
| 2 | Land on advertisers hub (`/retailmedia/advertisers`). |
| 3 | Enter account name in **Search** and submit. |
| 4 | Locate advertiser card for the created account. |

### Expected results

| # | Expected result |
|---|-----------------|
| E1 | Advertisers page header loads (`advertisers-page-header` or equivalent). |
| E2 | Search returns card matching account name (`advertiser-name-{key}` or display name). |
| E3 | Card is clickable and represents the new advertiser instance. |
| E4 | Account does **not** need to appear on Content Studio **All Accounts** list. |

---

## TC-DAV-ACC-003 — Navigate to Retail Media campaigns from new account

| Field | Value |
|-------|--------|
| **Priority** | P0 |
| **Type** | Functional |
| **Module** | CMCM → Retail Media Campaigns |
| **Doc reference** | Open DaVinci Commerce / campaigns |
| **Automation** | `Scenario: TC-DAV-ACC-003 Open DaVinci Commerce campaigns from newly created account` |
| **Depends on** | TC-DAV-ACC-001 |

### Objective

Verify user can open the campaign execution environment for a newly created Campaign Manager account.

### Preconditions

1. Account from TC-DAV-ACC-001 exists and is visible on CMCM advertisers page.

### Test data

| Field | Value |
|-------|--------|
| Advertiser Account Name | `AutoDaVinciNav<timestamp>` (unique per scenario run) |

### Test steps

| Step | Action |
|------|--------|
| 1 | Create account per TC-DAV-ACC-001 steps (or reuse existing). |
| 2 | Open **Commerce Media Campaign Manager**. |
| 3 | Search for the created account and submit. |
| 4 | Click the **advertiser card** / navigation control. |
| 5 | If a new browser tab opens, switch to it. |

### Expected results

| # | Expected result |
|---|-----------------|
| E1 | URL matches `/retailmedia/{accountId}/campaign`. |
| E2 | Breadcrumb or title indicates **Campaigns**. |
| E3 | **Create Campaign** control is visible (`create-campaign` or equivalent). |
| E4 | Campaign list shell loads (table/grid or empty state). |

---

## TC-DAV-ACC-004 — Add people to Campaign Manager account

| Field | Value |
|-------|--------|
| **Priority** | P0 |
| **Type** | Functional |
| **Module** | Account card → Add People |
| **Doc reference** | [Adding People to a Campaign Manager Account](https://docs.davincicommerce.ai/commerce-media-campaign-manager/Creating-DaVinci-Accounts#adding-people-to-a-campaign-manager-account) |
| **Automation** | Not automated |

### Objective

Verify **admin** can invite a user to the Campaign Manager account with email and role per documentation.

### Preconditions

1. Campaign Manager account exists (from TC-DAV-ACC-001).
2. Logged in as **Admin** (documentation: only admin can add people).
3. Invitee email exists in organization and is not already on the account.

### Test data

| Field | Value |
|-------|--------|
| User email | Valid org user email (e.g. `testuser+<id>@jivox.com`) |
| User role | Valid role from dropdown per [User Roles](https://docs.davincicommerce.ai/commerce-media-campaign-manager/user-roles) |

### Test steps

| Step | Doc | Action |
|------|-----|--------|
| 1 | — | Locate Campaign Manager account card (All Accounts or CMCM per UI). |
| 2 | — | Click **Add People** icon on the account card. |
| 3 | — | Enter user **email address** in the input field. |
| 4 | — | Select **user role** from dropdown. |
| 5 | — | Submit / confirm invitation. |

### Expected results

| # | Expected result |
|---|-----------------|
| E1 | Confirmation message indicates user was added successfully. |
| E2 | People count on card updates (if displayed). |
| E3 | (Optional) Invitee can access account per assigned role after login. |

---

## TC-DAV-ACC-005 — Cancel account creation

| Field | Value |
|-------|--------|
| **Priority** | P1 |
| **Type** | Functional |
| **Module** | Add New Account |
| **Automation** | `Scenario: TC-DAV-ACC-005 Cancel does not create a DaVinci Commerce account` |

### Objective

Verify **Cancel** abandons the form without creating an account.

### Test data

| Field | Value |
|-------|--------|
| Advertiser Account Name | `AutoDaVinciCancel<timestamp>` |
| Select Retailer | Test retailer from config |

### Test steps

| Step | Action |
|------|--------|
| 1 | Open **Add New Account** from All Accounts. |
| 2 | Select **Campaign Manager**. |
| 3 | Enter advertiser name and select retailer. |
| 4 | Click **× Cancel** / **Cancel**. |
| 5 | Open CMCM advertisers hub and search for the entered name. |

### Expected results

| # | Expected result |
|---|-----------------|
| E1 | User returns to previous view (e.g. All Accounts). |
| E2 | Account name does **not** appear in CMCM search. |
| E3 | No success toast for account creation. |

---

## TC-DAV-ACC-006 — Validation when all required fields are empty

| Field | Value |
|-------|--------|
| **Priority** | P1 |
| **Type** | Negative |
| **Doc reference** | Steps 3–4 (required fields) |
| **Automation** | `Scenario: TC-DAV-ACC-006 Validation when required fields are empty` |

### Objective

Verify submit is blocked when **Advertiser Account Name** and **Select Retailer** are empty.

### Test steps

| Step | Action |
|------|--------|
| 1 | Open **Add New Account** (`/accounts/newaccount`). |
| 2 | Select **Campaign Manager** account type. |
| 3 | Leave **Advertiser Account Name** and **Select Retailer** empty. |
| 4 | Click **Add DaVinci Commerce Account**. |

### Expected results

| # | Expected result |
|---|-----------------|
| E1 | Account is **not** created. |
| E2 | Required-field validation is shown (inline, banner, or `required` state). |
| E3 | User remains on `/accounts/newaccount`. |

---

## TC-DAV-ACC-007 — Validation when Advertiser Account Name is missing

| Field | Value |
|-------|--------|
| **Priority** | P1 |
| **Type** | Negative |
| **Doc reference** | Step 3 |
| **Automation** | `Scenario: TC-DAV-ACC-007 Validation when Advertiser Account Name is missing` |

### Test steps

| Step | Action |
|------|--------|
| 1 | Open Add New Account; select **Campaign Manager**. |
| 2 | Leave **Advertiser Account Name** empty. |
| 3 | Select **Select Retailer**. |
| 4 | Click **Add DaVinci Commerce Account**. |

### Expected results

| # | Expected result |
|---|-----------------|
| E1 | Validation targets **Advertiser Account Name**. |
| E2 | No account created. |
| E3 | Form remains on new account page. |

---

## TC-DAV-ACC-008 — Validation when Select Retailer is missing

| Field | Value |
|-------|--------|
| **Priority** | P1 |
| **Type** | Negative |
| **Doc reference** | Step 4 |
| **Automation** | `Scenario: TC-DAV-ACC-008 Validation when Select Retailer is missing` |

### Test data

| Field | Value |
|-------|--------|
| Advertiser Account Name | `AutoDaVinciNoRetailer<timestamp>` |

### Test steps

| Step | Action |
|------|--------|
| 1 | Open Add New Account; select **Campaign Manager**. |
| 2 | Enter **Advertiser Account Name** (unique). |
| 3 | Leave **Select Retailer** empty. |
| 4 | Click **Add DaVinci Commerce Account**. |

### Expected results

| # | Expected result |
|---|-----------------|
| E1 | Validation targets **Select Retailer**. |
| E2 | No account created. |

---

## TC-DAV-ACC-009 — Account type switches form fields

| Field | Value |
|-------|--------|
| **Priority** | P1 |
| **Type** | UI |
| **Doc reference** | Step 2 — Select Account Type |
| **Automation** | `Scenario: TC-DAV-ACC-009 Account type switches form between Content Studio and Campaign Manager` |

### Objective

Verify form fields and submit label change when account type radio changes.

### Test steps

| Step | Action |
|------|--------|
| 1 | Open **Add New Account**. |
| 2 | Select **Content Studio** — observe fields. |
| 3 | Select **Campaign Manager** — observe fields. |

### Expected results

| Account type | Fields visible | Submit button |
|--------------|----------------|---------------|
| Content Studio | Account Name, Search Organization, Search Brand, etc. | **+ Add Account** |
| Campaign Manager | Advertiser Account Name, Select Retailer, optional GCM toggle | **Add DaVinci Commerce Account** / **+ Add DaVinci Account** |

---

## TC-DAV-ACC-010 — Duplicate advertiser account name

| Field | Value |
|-------|--------|
| **Priority** | P2 |
| **Type** | Negative |
| **Doc reference** | Multiple accounts per retailer (name uniqueness TBD) |
| **Automation** | No |

### Objective

Document and verify product behavior when the same advertiser name is used twice under the same retailer.

### Test data

| Field | Value |
|-------|--------|
| Advertiser Account Name | `Duplicate_Test_Account` (fixed name) |
| Select Retailer | Same retailer for both attempts |

### Test steps

| Step | Action |
|------|--------|
| 1 | Create account with `Duplicate_Test_Account` + retailer A. |
| 2 | Repeat create with same name + same retailer. |
| 3 | Search CMCM for the name. |

### Expected results

**Document one of:**

| Option | Expected result |
|--------|-----------------|
| A | Second attempt shows duplicate-name error; only one account exists. |
| B | Both accounts created with distinct IDs (duplicates allowed). |

Record actual behavior in test report and align future automation.

---

## TC-DAV-ACC-011 — Non-admin cannot create Campaign Manager account

| Field | Value |
|-------|--------|
| **Priority** | P0 |
| **Type** | Security / Access control |
| **Doc reference** | Admin prerequisite; Step 1 |
| **Automation** | No |

### Objective

Ensure only **admin** users can create Campaign Manager accounts.

### Preconditions

Logged in as **non-admin** user (no account-creation permission).

### Test steps

| Step | Action |
|------|--------|
| 1 | Navigate to Accounts area. |
| 2 | Verify **Add New Account** visibility. |
| 3 | Attempt direct navigation to `/accounts/newaccount`. |
| 4 | If form loads, attempt submit with valid Campaign Manager data. |
| 5 | Search CMCM for any new account name used in attempt. |

### Expected results

| # | Expected result |
|---|-----------------|
| E1 | **Add New Account** hidden, disabled, or access denied. |
| E2 | No new account created in CMCM. |

---

## TC-DAV-ACC-012 — Non-admin cannot add people

| Field | Value |
|-------|--------|
| **Priority** | P1 |
| **Type** | Security |
| **Doc reference** | Adding People — admin only |
| **Automation** | No |

### Preconditions

Non-admin logged in; existing Campaign Manager account visible.

### Test steps

| Step | Action |
|------|--------|
| 1 | Locate Campaign Manager account card. |
| 2 | Attempt **Add People**. |

### Expected results

| # | Expected result |
|---|-----------------|
| E1 | **Add People** not available, or action rejected with permission error. |
| E2 | No user added to account. |

---

## TC-DAV-ACC-013 — Multiple Campaign Manager accounts under same retailer

| Field | Value |
|-------|--------|
| **Priority** | P2 |
| **Type** | Functional |
| **Doc reference** | Multiple Campaign Manager accounts within retailer organisation |
| **Automation** | No |

### Objective

Verify documentation: multiple Campaign Manager accounts allowed per retailer organisation.

### Test data

| Account | Advertiser Account Name | Retailer |
|---------|-------------------------|----------|
| 1 | `MultiDavinci_A<timestamp>` | Same retailer |
| 2 | `MultiDavinci_B<timestamp>` | Same retailer |

### Test steps

| Step | Action |
|------|--------|
| 1 | Create account 1 under retailer R (TC-DAV-ACC-001 flow). |
| 2 | Create account 2 under retailer R. |
| 3 | Search CMCM for each name. |
| 4 | Open campaigns for each account (TC-DAV-ACC-003 flow). |

### Expected results

| # | Expected result |
|---|-----------------|
| E1 | Both accounts appear in CMCM search. |
| E2 | Distinct account IDs in URLs (`/retailmedia/{id}/campaign`). |
| E3 | Both campaigns pages load successfully. |

---

## TC-DAV-ACC-014 — Add people with invalid email

| Field | Value |
|-------|--------|
| **Priority** | P1 |
| **Type** | Negative |
| **Doc reference** | Adding People |
| **Automation** | No |

### Preconditions

Admin logged in; Campaign Manager account exists.

### Test data

| Field | Value |
|-------|--------|
| Email | `not-an-email` |
| Role | Any valid role from dropdown |

### Test steps

| Step | Action |
|------|--------|
| 1 | Open **Add People** on account card. |
| 2 | Enter `not-an-email`. |
| 3 | Select role and submit. |

### Expected results

| # | Expected result |
|---|-----------------|
| E1 | Email validation error displayed. |
| E2 | User not added to account. |

---

## TC-DAV-ACC-015 — Add duplicate user to account

| Field | Value |
|-------|--------|
| **Priority** | P2 |
| **Type** | Negative |
| **Doc reference** | Adding People |
| **Automation** | No |

### Test data

| Field | Value |
|-------|--------|
| Email | `user@example.com` (valid format) |
| Role | Fixed role R |

### Test steps

| Step | Action |
|------|--------|
| 1 | Add `user@example.com` with role R to account. |
| 2 | Repeat **Add People** with same email and role. |

### Expected results

| # | Expected result |
|---|-----------------|
| E1 | Second add shows error **or** is ignored (idempotent) — document actual behavior. |

---

## TC-DAV-ACC-016 — Help tooltips on Add New Account form

| Field | Value |
|-------|--------|
| **Priority** | P3 |
| **Type** | UI |
| **Automation** | No |

### Test steps

| Step | Action |
|------|--------|
| 1 | Open Add New Account. |
| 2 | Hover/click **?** next to **Select Account Type**. |
| 3 | Repeat for **Advertiser Account Name** and **Select Retailer** (if icons exist). |

### Expected results

| # | Expected result |
|---|-----------------|
| E1 | Contextual help text or tooltip appears for each field. |

---

## Traceability matrix

| [Documentation section](https://docs.davincicommerce.ai/commerce-media-campaign-manager/Creating-DaVinci-Accounts) | Test case IDs |
|------------------------------------------------------------------------------------------------------------------------|---------------|
| Prerequisites — admin login | TC-DAV-ACC-001, 011 |
| Step 1 — Add New Account | TC-DAV-ACC-001, 005 |
| Step 2 — Select Campaign Manager | TC-DAV-ACC-001, 009 |
| Step 3 — Advertiser Account Name | TC-DAV-ACC-001, 006, 007, 010 |
| Step 4 — Select Retailer Organisation | TC-DAV-ACC-001, 006, 008, 013 |
| Step 5 — Add Campaign Manager Account | TC-DAV-ACC-001, 002 |
| Multiple accounts per retailer | TC-DAV-ACC-013 |
| Adding People — icon, email, role | TC-DAV-ACC-004, 014, 015 |
| Adding People — admin only | TC-DAV-ACC-011, 012 |
| Open campaigns / DaVinci Commerce | TC-DAV-ACC-003 |
| Cancel | TC-DAV-ACC-005 |
| Help / UX | TC-DAV-ACC-016 |

---

## Automation coverage map

| Test Case ID | Cucumber scenario | Status |
|--------------|-------------------|--------|
| TC-DAV-ACC-001 | `TC-DAV-ACC-001 Admin creates a DaVinci Commerce account with required fields` | Implemented |
| TC-DAV-ACC-002 | (within TC-DAV-ACC-001) `the created DaVinci account should appear in Commerce Media Campaign Manager` | Implemented |
| TC-DAV-ACC-003 | `TC-DAV-ACC-003 Open DaVinci Commerce campaigns from newly created account` | Implemented |
| TC-DAV-ACC-004 | — | Not implemented |
| TC-DAV-ACC-005 | `TC-DAV-ACC-005 Cancel does not create a DaVinci Commerce account` | Implemented |
| TC-DAV-ACC-006 | `TC-DAV-ACC-006 Validation when required fields are empty` | Implemented |
| TC-DAV-ACC-007 | `TC-DAV-ACC-007 Validation when Advertiser Account Name is missing` | Implemented |
| TC-DAV-ACC-008 | `TC-DAV-ACC-008 Validation when Select Retailer is missing` | Implemented |
| TC-DAV-ACC-009 | `TC-DAV-ACC-009 Account type switches form between Content Studio and Campaign Manager` | Implemented |
| TC-DAV-ACC-010–016 | — | Manual / backlog |

---

## Execution checklist (manual / QA sign-off)

| Test Case ID | QA3 | QA4 | Pass/Fail | Tester | Notes |
|--------------|-----|-----|-----------|--------|-------|
| TC-DAV-ACC-001 | ☐ | ☐ | | | |
| TC-DAV-ACC-002 | ☐ | ☐ | | | |
| TC-DAV-ACC-003 | ☐ | ☐ | | | |
| TC-DAV-ACC-004 | ☐ | ☐ | | | |
| TC-DAV-ACC-005 | ☐ | ☐ | | | |
| TC-DAV-ACC-006 | ☐ | ☐ | | | |
| TC-DAV-ACC-007 | ☐ | ☐ | | | |
| TC-DAV-ACC-008 | ☐ | ☐ | | | |
| TC-DAV-ACC-009 | ☐ | ☐ | | | |
| TC-DAV-ACC-010 | ☐ | ☐ | | | |
| TC-DAV-ACC-011 | ☐ | ☐ | | | |
| TC-DAV-ACC-012 | ☐ | ☐ | | | |
| TC-DAV-ACC-013 | ☐ | ☐ | | | |
| TC-DAV-ACC-014 | ☐ | ☐ | | | |
| TC-DAV-ACC-015 | ☐ | ☐ | | | |
| TC-DAV-ACC-016 | ☐ | ☐ | | | |

---

## How to run automated cases

```bash
cd Playwright-Automation
npm run test:cucumber -- tests/commerce-media-campaign-manager/features/Accounts/creating-davinci-account.feature
```

Headed:

```bash
HEADED=true npm run test:cucumber -- tests/commerce-media-campaign-manager/features/Accounts/creating-davinci-account.feature
```

---

## Related follow-on test suites (out of scope)

| Area | Test plan |
|------|-----------|
| Media channel create/sync | `test-plans/davinci-accounts/test-plan-media-channel-creation.md` |
| CMCM advertisers hub | `test-plans/commerce-media-campaign-manager/test-plan-managing-accounts.md` |
| Campaign creation | `test-plans/davinci-accounts/test-plan-campaign-creation-*.md` |
